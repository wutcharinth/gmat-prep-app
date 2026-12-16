import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { onRequest } from '../functions/api/community.ts';
import { createSessionCookie } from '../functions/api/auth/_session.ts';

test('Shared discussions, private flags, votes, author actions and moderation', async () => {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../migrations/0001_community.sql',import.meta.url),'utf8'));
  const env = { AUTH_SESSION_SECRET: 'local test only', COMMUNITY_ADMIN_SUB:'google:admin',
    COMMUNITY: {prepare(sql) {
      const stmt = db.prepare(sql);
      return {bind(...args) {
        const params = /\?1/.test(sql) ? [Object.fromEntries(args.map((arg,i)=>['?'+(i+1),arg]))] : args;
        return { first:()=>stmt.get(...params), all:()=>({results:stmt.all(...params)}), run:()=>({meta:stmt.run(...params)}) };
      }};
    }}};
  async function request(name, action, id, status=200, origin='https://example.test') {
    const headers={'Content-Type':'application/json',Origin:origin};
    if(name) headers.Cookie=await createSessionCookie({provider:'google',sub:'google:'+name,email:name+'@example.org'},env.AUTH_SESSION_SECRET);
    const req=new Request('https://example.test/api/community',{headers,method:action?'POST':'GET',body:action?JSON.stringify({action,id,body:'How do I calculate this?',lesson:'qr-ratios-percents'}):undefined});
    const response=await onRequest({request:req,env});
    assert.equal(response.status,status,action);
    return response.json();
  }
  await request('', 'question',null,401);
  await request('one','feedback',null,403,'https://another.test');
  const root=(await request('one','question')).post.id;
  const answer=(await request('two','reply',root)).post.id;
  await request('two','accept',answer,403);
  await request('one','accept',answer);
  await request('two','vote',root);
  await request('two','vote',root);
  await request('two','report',root);
  const guest=await request('');
  assert.equal(guest.posts[1].votes,1);
  assert.equal(guest.posts[1].accepted,answer);
  assert.equal(guest.posts[1].reported,0);
  assert.doesNotMatch(JSON.stringify(guest),/google:|example.org/);
  assert.equal((await request('admin')).posts[1].reported,1);
  await request('two','unvote',root);
  await request('two','hide',root,403);
  await request('admin','dismiss',root);
  await request('admin','hide',answer);
  assert.equal((await request('one')).posts.length,1);
  await request('one','hide',root);
  assert.equal((await request('')).posts.length,0);
  const feedback=(await request('one','feedback')).post;
  assert.equal(feedback.lesson,'');
  assert.equal(feedback.kind,'feedback');
  db.close();
});
