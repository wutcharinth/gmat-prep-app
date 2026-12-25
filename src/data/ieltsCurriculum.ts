import type { IeltsLesson, IeltsTrack } from '../types/ielts';
import { IELTS_LR_LESSONS } from './ieltsCurriculumListeningReading';
import { IELTS_WS_LESSONS } from './ieltsCurriculumWritingSpeaking';

export const IELTS_LESSONS: IeltsLesson[] = [
  ...IELTS_LR_LESSONS,
  ...IELTS_WS_LESSONS
];

export function getIeltsLessonsForTrack(track: IeltsTrack): IeltsLesson[] {
  return IELTS_LESSONS.filter((lesson) => {
    if (lesson.trackScope === 'SHARED') return true;
    return track === 'ACADEMIC'
      ? lesson.trackScope === 'ACADEMIC_ONLY'
      : lesson.trackScope === 'GT_ONLY';
  });
}

export function getIeltsLessonById(id: string): IeltsLesson | undefined {
  return IELTS_LESSONS.find((l) => l.id === id);
}
