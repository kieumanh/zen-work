import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import worker from '../public/_worker.js';

const origin = 'https://zenwork.io.vn';
const article = 'nghe-truoc-khi-thiet-ke';
const db = new DatabaseSync(':memory:');
for (const migration of ['0001-comments', '0002-comment-submissions']) {
  db.exec(await readFile(new URL('../migrations/' + migration + '.sql', import.meta.url), 'utf8'));
}
const env = {
  COMMENTS_DB: {
    prepare: sql => ({
      bind: (...args) => {
        const stmt = db.prepare(sql);
        return {
          first: async () => stmt.get(...args),
          all: async () => ({ results: stmt.all(...args) }),
          run: async () => stmt.run(...args),
          execute: () => {
            if (stmt.columns().length) return { results: stmt.all(...args) };
            stmt.run(...args);
            return { results: [] };
          },
        };
      },
    }),
    batch: async statements => {
      db.exec('BEGIN');
      try {
        const results = statements.map(stmt => stmt.execute());
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
  },
  ASSETS: { fetch: async req => new Response(null, { status: req.url === origin + '/vi/insights/' + article + '/' ? 200 : 404 }) },
  SUPPORT_RESEND_API_KEY: 'mock',
  TURNSTILE_SITE_KEY: 'mock',
  TURNSTILE_SECRET_KEY: 'mock',
};
let mail;
let emailFails = false;
let loseProviderResponse = false;
const delivered = new Map();
globalThis.fetch = async (url, options) => {
  if (url.startsWith('https://challenges.cloudflare.com/')) {
    return Response.json({ success: ['challenge-token', 'retry-token'].includes(options.body.get('response')), action: 'comment', hostname: 'zenwork.io.vn' });
  }
  assert.equal(url, 'https://api.resend.com/emails');
  mail = JSON.parse(options.body);
  if (emailFails) return Response.json({}, { status: 502 });
  const idempotencyKey = options.headers['Idempotency-Key'];
  if (delivered.has(idempotencyKey)) assert.deepEqual(mail, delivered.get(idempotencyKey));
  else delivered.set(idempotencyKey, mail);
  if (loseProviderResponse) {
    loseProviderResponse = false;
    throw new Error('Provider accepted the email but the response was lost');
  }
  return Response.json({ id: 'mail-id' });
};

const base = '/api/comments';
const api = async (path, body, requestOrigin = origin) => {
  const options = body && {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: requestOrigin },
    body: JSON.stringify(body),
  };
  const response = await worker.fetch(new Request(origin + path, options), env);
  return { ...await response.json(), statusCode: response.status };
};
const list = () => api(base + '?article=' + article);
const sample = { article, name: 'Người đọc <ví dụ>', body: 'Nội dung có <b> và &.', token: 'challenge-token' };
const panel = (credential, action, fields = {}) => api(base + '/moderate', { ...credential, article, action, ...fields });
async function submit(requestId = crypto.randomUUID()) {
  assert.equal((await api(base, { ...sample, requestId })).statusCode, 201);
  const links = [...mail.html.replaceAll('&amp;', '&').matchAll(/#kiem-duyet=([a-f0-9-]+)\.([a-f0-9]+)&viec=(approve|delete|reply)/g)];
  assert.deepEqual(links.map(match => match[3]), ['approve', 'delete', 'reply']);
  return { id: links[0][1], token: links[0][2] };
}

assert.equal((await api(base, sample, 'https://other.example')).statusCode, 403);
assert.equal((await api(base, { ...sample, article: 'khong-ton-tai' })).statusCode, 400);
assert.equal((await api(base, { ...sample, token: 'invalid' })).statusCode, 422);
const originalRequestId = crypto.randomUUID();
const credential = await submit(originalRequestId);
assert.equal((await api(base, { ...sample, requestId: originalRequestId, token: 'retry-token' })).statusCode, 201);
assert.equal(delivered.size, 1);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM article_comments').get().count, 1);
assert.equal((await api(base, { ...sample, requestId: originalRequestId, body: 'Changed text' })).statusCode, 409);
assert.deepEqual((await list()).comments, []);
assert.deepEqual(mail.to, ['support@zenwork.io.vn']);
assert.ok(mail.html.includes('&lt;b&gt; và &amp;.'));
assert.ok(!mail.html.includes('<b> және'));
assert.equal((await panel({ ...credential, token: '0'.repeat(64) }, 'approve')).statusCode, 404);
assert.equal((await panel(credential, 'inspect', { article: 'chon-cong-nghe-phu-hop' })).statusCode, 404);
assert.equal((await panel(credential, 'inspect')).comment.body, sample.body);
assert.equal((await panel(credential, 'approve')).status, 'approve');
let entry = (await list()).comments[0];
assert.equal(entry.name, sample.name);
assert.equal(entry.moderator_hash, undefined);
assert.equal((await panel(credential, 'reply', { reply: 'Cảm ơn bạn đã chia sẻ.' })).status, 'reply');
entry = (await list()).comments[0];
assert.equal(entry.reply, 'Cảm ơn bạn đã chia sẻ.');
assert.equal((await panel(credential, 'delete')).status, 'delete');
assert.equal((await panel(credential, 'inspect')).statusCode, 404);
assert.deepEqual((await list()).comments, []);
assert.equal((await api(base, { ...sample, requestId: originalRequestId })).statusCode, 201);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM article_comments').get().count, 0);
assert.equal(delivered.size, 1);
const second = await submit();
assert.equal((await panel(second, 'reply', { reply: 'Đã đọc và phản hồi.' })).status, 'reply');
assert.equal((await list()).comments.length, 1);
db.prepare('UPDATE article_comments SET moderator_expires = 0 WHERE id = ?').run(second.id);
assert.equal((await panel(second, 'delete')).statusCode, 404);
const retrySubmission = { ...sample, requestId: crypto.randomUUID() };
emailFails = true;
assert.equal((await api(base, retrySubmission)).statusCode, 502);
assert.equal((await list()).comments.length, 1);
assert.equal(delivered.size, 2);
emailFails = false;
loseProviderResponse = true;
assert.equal((await api(base, { ...retrySubmission, token: 'retry-token' })).statusCode, 502);
assert.equal((await api(base, retrySubmission)).statusCode, 201);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM article_comments').get().count, 2);
assert.equal(delivered.size, 3);
const concurrentSubmission = { ...sample, requestId: crypto.randomUUID() };
const parallel = await Promise.all([
  api(base, concurrentSubmission),
  api(base, { ...concurrentSubmission, token: 'retry-token' }),
]);
assert.deepEqual(parallel.map(response => response.statusCode), [201, 201]);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM article_comments').get().count, 3);
assert.equal(delivered.size, 4);

const old = { ...sample, requestId: crypto.randomUUID() };
emailFails = true;
assert.equal((await api(base, old)).statusCode, 502);
db.prepare('UPDATE comment_submissions SET created_at = 0 WHERE request_id = ?').run(old.requestId);
emailFails = false;
assert.equal((await api(base, old)).statusCode, 410);
assert.equal(delivered.size, 4);

const pagingArticle = 'phan-trang-kiem-thu';
const pagingPath = base + '?article=' + pagingArticle;
const sampleIds = Array.from({ length: 23 }, () => crypto.randomUUID()).sort().reverse();
const insert = db.prepare(`INSERT INTO article_comments (id, article, name, body, created_at, approved_at, moderator_hash, moderator_expires)
  VALUES (?, ?, 'Tên thử', 'Nội dung thử', 1000, ?, 'test', 999999)`);
for (const id of sampleIds) insert.run(id, pagingArticle, 1000);
insert.run(crypto.randomUUID(), pagingArticle, null);

const firstPage = await api(pagingPath);
assert.deepEqual(firstPage.comments.map(comment => comment.id), sampleIds.slice(0, 20));
assert.equal(firstPage.next, 20);
assert.equal((await api(pagingPath + '&offset=20')).comments.length, 3);
insert.run(crypto.randomUUID(), pagingArticle, 2000);
db.prepare('DELETE FROM article_comments WHERE id IN (?, ?)').run(sampleIds[0], sampleIds[19]);
const secondPage = await api(pagingPath + '&cursor=' + encodeURIComponent(firstPage.nextCursor));
assert.deepEqual(secondPage.comments.map(comment => comment.id), sampleIds.slice(20));
assert.equal(secondPage.nextCursor, null);
assert.equal((await api(pagingPath + '&cursor=invalid')).statusCode, 400);
assert.equal((await api(pagingPath + '&offset=20&cursor=' + firstPage.nextCursor)).statusCode, 400);
console.log('Bình luận: đạt kiểm duyệt, gửi lại, gửi đồng thời và phân trang khi có mục vừa duyệt hoặc xóa.');
