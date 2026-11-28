import assert from 'node:assert/strict';
import worker from '../public/_worker.js';

const origin = 'https://zenwork.io.vn';
const endpoint = origin + '/api/contact';
const env = { TURNSTILE_SITE_KEY: 'site-test', TURNSTILE_SECRET_KEY: 'secret-test', SUPPORT_RESEND_API_KEY: 'resend-test' };
const form = {
  name: 'Khách thử nghiệm', email: 'visitor@example.org', topic: 'Thiết kế giải pháp',
  description: 'Cần <script>alert(1)</script> & tìm điểm nghẽn.', token: 'test-token', requestId: crypto.randomUUID(),
};
const post = (fields = form, source = origin) =>
  worker.fetch(new Request(endpoint, { method: 'POST', headers: { Origin: source, 'Content-Type': 'application/json' }, body: JSON.stringify(fields) }), env);

const config = await worker.fetch(new Request(endpoint), env);
assert.deepEqual(await config.json(), { siteKey: 'site-test' });
assert.equal((await post(form, 'https://example.org')).status, 403);
assert.equal((await post({ ...form, email: 'a@b.test,c@d.test' })).status, 400);

const sends = [];
let passed = false;
globalThis.fetch = async (url, request) => {
  if (url.includes('/siteverify')) {
    assert.equal(request.body.get('secret'), env.TURNSTILE_SECRET_KEY);
    return Response.json({ success: passed, action: 'contact', hostname: 'zenwork.io.vn' });
  }
  assert.equal(url, 'https://api.resend.com/emails/batch');
  const [inquiry, receipt] = JSON.parse(request.body);
  assert.deepEqual(inquiry.to, ['support@zenwork.io.vn']);
  assert.equal(inquiry.reply_to, form.email);
  assert(inquiry.text.includes(form.description));
  assert(inquiry.html.includes('&lt;script&gt;alert(1)&lt;/script&gt; &amp;'));
  assert(!inquiry.html.includes('<script>'));
  assert(inquiry.html.includes('Mã trao đổi'));
  assert(receipt.html.includes('Cảm ơn bạn đã liên hệ'));
  assert(!receipt.html.includes(form.description));
  assert.deepEqual(receipt.to, [form.email]);
  assert(!receipt.text.includes(form.description));
  sends.push(request.headers['Idempotency-Key']);
  return Response.json({ data: [{ id: 'inquiry' }, { id: 'receipt' }] });
};

assert.equal((await post()).status, 422);
assert.equal(sends.length, 0);
passed = true;
const first = await post();
assert.equal(first.status, 200);
const retry = await post({ ...form, token: 'new-test-token' });
assert.deepEqual(await retry.json(), await first.json());
assert.equal(sends[0], sends[1]);
console.log('Đã kiểm tra xác minh lượt gửi, chống gửi chéo, nội dung email và khóa gửi lại.');
