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
assert.equal((await post({ ...form, offer: 'a'.repeat(101) })).status, 400);

const sends = [];
let language = 'vi';
let passed = false;
let turnstileStatus = 200;
let resentStatus = 200;
let deliveryData = { data: [{ id: 'inquiry' }, { id: 'receipt' }] };
let offer = '';
globalThis.fetch = async (url, request) => {
  if (url.includes('/siteverify')) {
    assert.equal(request.body.get('secret'), env.TURNSTILE_SECRET_KEY);
    return Response.json({ success: passed, action: 'contact', hostname: 'zenwork.io.vn' }, { status: turnstileStatus });
  }
  assert.equal(url, 'https://api.resend.com/emails/batch');
  const [inquiry, receipt] = JSON.parse(request.body);
  assert.deepEqual(inquiry.to, ['support@zenwork.io.vn']);
  assert.equal(inquiry.reply_to, form.email);
  assert(inquiry.text.includes(form.description));
  assert(inquiry.html.includes('&lt;script&gt;alert(1)&lt;/script&gt; &amp;'));
  assert(!inquiry.html.includes('<script>'));
  assert(inquiry.html.includes('Mã trao đổi'));
  if (offer) {
    assert(inquiry.text.includes('Gói quan tâm · ' + offer));
    assert(inquiry.html.includes('Website &amp; App + Ongoing support'));
  } else {
    assert(!inquiry.text.includes('Gói quan tâm'));
  }
  assert(receipt.html.includes('<html lang="' + language + '">'));
  assert(receipt.html.includes(language === 'en' ? 'Thank you for writing to me' : 'Cảm ơn bạn đã liên hệ'));
  assert(!receipt.html.includes(form.description));
  assert.deepEqual(receipt.to, [form.email]);
  assert(!receipt.text.includes(form.description));
  sends.push(request.headers['Idempotency-Key']);
  return Response.json(deliveryData, { status: resentStatus });
};

assert.equal((await post()).status, 422);
assert.equal(sends.length, 0);
passed = true;
const first = await post();
assert.equal(first.status, 200);
const retry = await post({ ...form, token: 'new-test-token' });
assert.deepEqual(await retry.json(), await first.json());
assert.equal(sends[0], sends[1]);

const outputLog = console.error;
const logs = [];
console.error = line => logs.push(JSON.parse(line));
try {
  turnstileStatus = 503;
  const challenge = await post();
  assert.equal(challenge.status, 502);
  assert.equal((await challenge.json()).error, 'challenge_unavailable');
  assert.equal(sends.length, 2);
  turnstileStatus = 200;
  resentStatus = 429;
  const email = await post();
  assert.equal(email.status, 502);
  const reference = (await email.json()).reference;
  assert.match(reference, /^[A-F0-9]{10}$/);
  resentStatus = 200;
  deliveryData = { data: [{ id: 'incomplete' }] };
  assert.equal((await post()).status, 502);
  assert.deepEqual(logs.map(log => [log.stage, log.upstreamStatus, log.reference]), [
    ['turnstile', 503, reference],
    ['resend_contact', 429, reference],
    ['resend_contact_response', 200, reference],
  ]);
  assert(!JSON.stringify(logs).includes(form.email));
  assert(!JSON.stringify(logs).includes(form.token));
} finally {
  console.error = outputLog;
}
language = 'en';
turnstileStatus = 200;
resentStatus = 200;
deliveryData = { data: [{ id: 'inquiry' }, { id: 'receipt' }] };
offer = 'Website & App + Ongoing support';
const english = { ...form, offer, language, requestId: crypto.randomUUID() };
const received = await post(english);
assert.equal(received.status, 200);
assert.deepEqual(await (await post({ ...english, token: 'en-retry-token' })).json(), await received.json());
assert.equal(sends.at(-1), sends.at(-2));
console.log('Liên hệ: đạt xác minh, nội dung email, gửi lại và ghi mã đối chiếu khi dịch vụ gặp lỗi.');
