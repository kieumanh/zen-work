import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import worker from '../public/_worker.js';

const origin = 'https://zenwork.io.vn';
const article = 'nghe-truoc-khi-thiet-ke';
const db = new DatabaseSync(':memory:');
db.exec(await readFile(new URL('../migrations/0001-comments.sql', import.meta.url), 'utf8'));
const env = {
  COMMENTS_DB: {
    prepare: sql => ({
      bind: (...args) => {
        const stmt = db.prepare(sql);
        return {
          first: async () => stmt.get(...args),
          all: async () => ({ results: stmt.all(...args) }),
          run: async () => stmt.run(...args),
        };
      },
    }),
  },
  ASSETS: { fetch: async req => new Response(null, { status: req.url === origin + '/vi/insights/' + article + '/' ? 200 : 404 }) },
  SUPPORT_RESEND_API_KEY: 'mock',
  TURNSTILE_SITE_KEY: 'mock',
  TURNSTILE_SECRET_KEY: 'mock',
};
let mail;
let emailFails = false;
globalThis.fetch = async (url, options) => {
  if (url.startsWith('https://challenges.cloudflare.com/')) {
    return Response.json({ success: options.body.get('response') === 'challenge-token', action: 'comment', hostname: 'zenwork.io.vn' });
  }
  assert.equal(url, 'https://api.resend.com/emails');
  mail = JSON.parse(options.body);
  return Response.json({ id: 'mail-id' }, { status: emailFails ? 502 : 200 });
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
async function submit() {
  assert.equal((await api(base, sample)).statusCode, 201);
  const links = [...mail.html.replaceAll('&amp;', '&').matchAll(/#kiem-duyet=([a-f0-9-]+)\.([a-f0-9]+)&viec=(approve|delete|reply)/g)];
  assert.deepEqual(links.map(match => match[3]), ['approve', 'delete', 'reply']);
  return { id: links[0][1], token: links[0][2] };
}

assert.equal((await api(base, sample, 'https://other.example')).statusCode, 403);
assert.equal((await api(base, { ...sample, article: 'khong-ton-tai' })).statusCode, 400);
assert.equal((await api(base, { ...sample, token: 'invalid' })).statusCode, 422);
const credential = await submit();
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
const second = await submit();
assert.equal((await panel(second, 'reply', { reply: 'Đã đọc và phản hồi.' })).status, 'reply');
assert.equal((await list()).comments.length, 1);
db.prepare('UPDATE article_comments SET moderator_expires = 0 WHERE id = ?').run(second.id);
assert.equal((await panel(second, 'delete')).statusCode, 404);
emailFails = true;
assert.equal((await api(base, sample)).statusCode, 502);
assert.equal(db.prepare('SELECT COUNT(*) AS count FROM article_comments').get().count, 1);
console.log('Comments: hidden pending, scoped moderation, approval, reply, deletion, expiry, and email failure verified.');
