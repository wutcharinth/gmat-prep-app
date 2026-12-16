// Run with Node 24+ using node --test scripts/test-missions.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { getDefaultUserState } from '../src/utils/storage.ts';
import { exercise, skills } from '../src/data/missions.ts';
import {
  localDay, offsetDay, recommend, recordAnswer, sections, sessionSize,
  totalXP, updateMission, weekProgress
} from '../src/utils/missions.ts';

const day = '2026-12-16';
const run = (state, date, ...actions) => actions.reduce((prev, a) =>
  updateMission(prev, typeof a === 'string' ? { type: a } : a, Date.parse(date + 'T12:00:00')), state);
const start = { type: 'start', minutes: 5 };
const pick = choice => ({ type: 'pick', choice });
const submit = { type: 'submit', seconds: 30 };

test('New learners start with zero activity, and missed topics influence the recommendation', () => {
  const state = getDefaultUserState();
  assert.equal(totalXP(state), 0);
  assert.equal(weekProgress(state, day).count, 0);
  assert.equal(recommend(state, day).next.section, 'QR');
  state.attempts = [{ section: 'VR', subtopicId: 'vr-cr-core', isCorrect: false }];
  assert.equal(recommend(state, day).next.section, 'VR');
  assert.equal(totalXP(state), 5); // legacy credit
});

for (const minutes of [5, 10, 20]) {
  test(`${minutes} min mission saves and resumes without duplicate rewards`, () => {
    let state = run(getDefaultUserState(), day, { ...start, minutes }, 'next');
    for (let i = 0; i < sessionSize[minutes]; i++) {
      state = run(state, day, pick(exercise('QR', i, false).answer), submit);
      state = run(JSON.parse(JSON.stringify(state)), day, start, submit, 'next');
      assert.equal(totalXP(state), (i + 1) * 10);
    }
    state = run(state, day, pick(0), 'finish');
    assert.ok(state.mission);
    state = run(state, day, pick(skills.QR.answer), 'finish', 'finish', start);
    assert.equal(state.mission, undefined);
    assert.equal(state.missionHistory.length, 1);
    assert.equal(totalXP(state), sessionSize[minutes] * 10 + 5);
  });
}

test('Hints defer the medal, retries use fresh questions and later drills keep the weekly review due', () => {
  let state = run({ ...getDefaultUserState(), weeklyDays: 2 }, day, start, 'next', pick(2), submit, 'next', pick(1), 'finish');
  assert.equal(totalXP(state), 5);
  const tomorrow = offsetDay(day, 1);
  state = run(state, tomorrow, start, 'hint', pick(3), submit, 'next');
  assert.equal(state.missionHistory[0].xp, 0);
  assert.equal(state.missionHistory[0].weeklyWin, true);
  const retry = offsetDay(day, 2);
  state = run(state, retry, start, pick(exercise('QR', 1, true).answer), submit, 'next');
  assert.equal(totalXP(state), 25);
  assert.equal(state.missionHistory[0].xp, 20);
  assert.equal(new Set(state.attempts.map(a => a.questionId)).size, 3);
  assert.equal(weekProgress(state, retry).count, 3);
  state.missionHistory.unshift({ section: 'QR', day: offsetDay(day, 5), recall: false, xp: 5 });
  assert.equal(recommend(state, offsetDay(retry, 6)).due.length, 0);
  assert.equal(recommend(state, offsetDay(retry, 7)).due[0].section, 'QR');
});

test('The week starts on local Monday and counts each date once', () => {
  const history = ['2026-12-13','2026-12-14','2026-12-14'].map(day => ({ day }));
  const state = { missionHistory: history };
  assert.equal(weekProgress(state, day).count, 1);
  assert.equal(localDay(new Date(2026, 11, 16, 0, 1)), day);
  assert.equal(offsetDay('2026-12-31', 1), '2027-01-01');
});

test('Practice repeats and regenerated identical stems cannot earn XP twice', () => {
  const answer = { questionId: 'a', contentKey: 'same', isCorrect: true, timeSec: 30 };
  let state = recordAnswer(getDefaultUserState(), answer);
  state = recordAnswer(state, answer);
  state = recordAnswer(state, { ...answer, questionId: 'b' });
  assert.equal(totalXP(state), 10);
});

test('Every skill has distinct drill and recall prompts, five different options and one answer', () => {
  for (const section of sections) {
    const seen = new Set();
    for (let i = 0; i < 50; i++) {
      for (const recall of [true, false]) {
        const q = exercise(section, i, recall);
        assert.ok(!seen.has(q.prompt), q.prompt);
        seen.add(q.prompt);
        assert.equal(new Set(q.choices).size, 5);
        assert.ok(q.choices[q.answer]);
      }
    }
  }
});

test('Daily mix resumes once per section and reserves new questions for the next drill and review', async () => {
  const {mixedSet}=await import('../src/utils/missions.ts');
  let state=getDefaultUserState();
  for(const section of sections){
    const {question}=mixedSet(state,day);
    const action={type:'mixed',day,section,choice:question.answer,seconds:45};
    state=run(state,day,action,action);
  }
  assert.equal(totalXP(state),30);
  assert.equal(mixedSet(state,day).question,null);
  state=run(state,day,start);
  assert.equal(state.mission.sequence,1);
  assert.equal(mixedSet(state,offsetDay(day,1)).answers.length,0);
});

test('Only a delayed, unaided follow-up earns a seven-day pass',()=>{
  const date=offsetDay(day,7);
  const prior={...getDefaultUserState(),missionHistory:[{day,section:'DI',recall:true,count:1,xp:20}]};
  const state=run(prior,date,start,pick(exercise('DI',1,true).answer),submit,'next');
  assert.equal(state.missionHistory[0].weeklyCheck,true);
  assert.equal(state.missionHistory[0].xp,20);
  assert.equal(recommend(state,date).rankings[2].due,offsetDay(date,7));
});
