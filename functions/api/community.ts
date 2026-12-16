import { readSessionFromRequest } from './auth/_session.ts';

interface Statement {
  bind(...args: (number | string)[]): Statement;
  first<T>(): Promise<T | null>;
  all<T>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number } }>;
}
type Env = {
  COMMUNITY?: { prepare(sql: string): Statement };
  AUTH_SESSION_SECRET?: string;
  COMMUNITY_ADMIN_SUB?: string;
};
const json = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'private, no-store' }
});
const fail = (status: number) => json({ ok: false }, status);

export async function onRequest({ request, env }: { request: Request; env: Env }) {
  const db = env.COMMUNITY;
  if (!db || !env.AUTH_SESSION_SECRET) return fail(503);
  const url = new URL(request.url);
  const user = await readSessionFromRequest(request, env.AUTH_SESSION_SECRET);
  const admin = user?.provider === 'google' && user.sub === env.COMMUNITY_ADMIN_SUB;
  // Stable pseudonyms keep emails, Google IDs and real names off the board.
  const author = user ? Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',
    new TextEncoder().encode(env.AUTH_SESSION_SECRET + ':board:' + user.sub))),
    n => n.toString(16).padStart(2, '0')).join('') : '';
  if (request.method === 'GET') {
    const before = Number(url.searchParams.get('before') || Number.MAX_SAFE_INTEGER);
    if (!Number.isSafeInteger(before) || before < 1) return fail(400);
    const { results } = await db.prepare(`
      WITH threads AS (SELECT id FROM posts WHERE parent IS NULL AND hidden=0 AND id<?1 ORDER BY id DESC LIMIT 30)
      SELECT p.id,parent,p.kind,lesson,body,created,accepted,substr(p.author,1,8) AS alias,p.author=?2 AS mine,
        (SELECT count(*) FROM reactions WHERE post=p.id AND kind='vote') AS votes,
        EXISTS(SELECT 1 FROM reactions WHERE post=p.id AND kind='vote' AND author=?2) AS voted,
        EXISTS(SELECT 1 FROM reactions WHERE post=p.id AND kind='report' AND (?3 OR author=?2)) AS reported
      FROM posts p WHERE hidden=0 AND coalesce(parent,id) IN threads ORDER BY p.id DESC
    `).bind(before, author, Number(admin)).all();
    return json({ posts: results, admin });
  }
  if (request.method !== 'POST') return fail(405);
  if (!user) return fail(401);
  if (request.headers.get('Origin') !== url.origin ||
      !request.headers.get('Content-Type')?.startsWith('application/json')) return fail(403);
  const input = await (request.json() as Promise<Record<string, unknown>>).catch(() => null);
  if (!input || typeof input.action !== 'string') return fail(400);
  const { action, id, lesson = '' } = input;
  const body = typeof input.body === 'string' ? input.body.trim() : '';
  if (action === 'question' || action === 'feedback' || action === 'reply') {
    if (!body || body.length > 1200 || typeof lesson !== 'string' || !/^[a-z0-9-]{0,64}$/.test(lesson)) return fail(400);
    const parent = action === 'reply' ? id : 0;
    if (typeof parent !== 'number' || !Number.isSafeInteger(parent) || (action === 'reply' && parent < 1)) return fail(400);
    const result = await db.prepare(`
      INSERT INTO posts(parent,kind,lesson,author,body)
      SELECT nullif(?1,0),?2,?3,?4,?5
      WHERE (?1=0 OR EXISTS(SELECT 1 FROM posts WHERE id=?1 AND parent IS NULL AND hidden=0))
      AND (SELECT count(*) FROM posts WHERE author=?4 AND created>unixepoch()-60)<6
      RETURNING id,parent,kind,lesson,body,created,accepted,substr(author,1,8) AS alias,1 AS mine,0 AS votes,0 AS voted,0 AS reported
    `).bind(parent,action,action === 'question' ? lesson : '',author,body).first();
    return result ? json({ok:true, post:result}) : fail(429);
  }
  if (typeof id !== 'number' || !Number.isSafeInteger(id)) return fail(400);
  const post = await db.prepare('SELECT author,parent FROM posts WHERE id=? AND hidden=0')
    .bind(id).first<{author:string;parent:number|null}>();
  if (!post) return fail(404);
  if (action === 'vote' || action === 'report') {
    await db.prepare('INSERT OR IGNORE INTO reactions VALUES (?,?,?)').bind(id,author,action).run();
  } else if (action === 'unvote') {
    await db.prepare("DELETE FROM reactions WHERE post=? AND author=? AND kind='vote'").bind(id,author).run();
  } else if (action === 'accept' && post.parent) {
    const result = await db.prepare("UPDATE posts SET accepted=? WHERE id=? AND author=? AND kind='question' AND hidden=0")
      .bind(id,post.parent,author).run();
    if (!result.meta.changes) return fail(403);
  } else if (action === 'hide' && (admin || post.author === author)) {
    await db.prepare('UPDATE posts SET hidden=1 WHERE id=?').bind(id).run();
  } else if (action === 'dismiss' && admin) {
    await db.prepare("DELETE FROM reactions WHERE post=? AND kind='report'").bind(id).run();
  } else return fail(403);
  return json({ok:true});
}
