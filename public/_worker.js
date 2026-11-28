const origin = 'https://zenwork.io.vn';
const inbox = 'support@zenwork.io.vn';
const sender = 'Zenwork <support@zenwork.io.vn>';
const topics = [
  'Khảo sát & định hướng',
  'Thiết kế giải pháp',
  'Cố vấn xây dựng & triển khai',
  'Đồng hành vận hành & cải tiến',
  'Trao đổi khác',
];

function respond(body, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

async function readRequest(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Body missing');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 10_000) {
      await reader.cancel();
      throw new Error('Body too large');
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

function contactFields(data) {
  if (!data || typeof data !== 'object') return null;
  const get = key => typeof data[key] === 'string' ? data[key].trim() : '';
  const name = get('name');
  const email = get('email');
  const description = get('description');
  const topic = get('topic');
  const organization = get('organization');
  const scope = get('scope');
  const token = get('token');
  const requestId = get('requestId');
  if (!name || name.length > 80 || /[\r\n]/.test(name) || !description || description.length > 1200
    || email.length > 120 || !/^[^\s<>,;:"@]+@[^\s<>,;:"@]+\.[^\s<>,;:"@]+$/.test(email)
    || organization.length > 100 || scope.length > 120 || !topics.includes(topic)
    || !token || token.length > 2048 || !/^[0-9a-f-]{36}$/.test(requestId)) return null;
  return { name, email, description, topic, organization, scope, token, requestId };
}

async function challengePassed(token, secret, ip) {
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body, signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error('Validation unavailable');
  const result = await response.json();
  return result.success === true && result.action === 'contact'
    && result.hostname === new URL(origin).hostname;
}

async function sendContact(fields, key) {
  const { token, requestId, ...contact } = fields;
  const encoded = new TextEncoder().encode(JSON.stringify([requestId, contact]));
  const digest = await crypto.subtle.digest('SHA-256', encoded);
  const fingerprint = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
  const reference = fingerprint.slice(0, 10).toUpperCase();
  const subject = 'Zenwork · Yêu cầu dự án ' + reference;
  const text = [
    'Tên: ' + contact.name,
    'Email: ' + contact.email,
    'Nhu cầu: ' + contact.topic,
    ...(contact.organization ? ['Tổ chức hoặc dự án: ' + contact.organization] : []),
    ...(contact.scope ? ['Mốc thời gian hoặc ngân sách: ' + contact.scope] : []),
    '',
    'Vấn đề và kết quả mong muốn',
    contact.description,
  ].join('\n');
  const emailBatch = [
    { from: sender, to: [inbox], reply_to: contact.email, subject, text },
    {
      from: sender, to: [contact.email], reply_to: inbox,
      subject: 'Zenwork đã tiếp nhận yêu cầu ' + reference,
      text: 'Zenwork đã tiếp nhận yêu cầu gửi từ biểu mẫu Liên hệ.\n\nMã trao đổi: ' + reference + '\n\n'
        + 'Đội ngũ Zenwork sẽ phản hồi qua email. Bạn có thể trả lời thư này để bổ sung thông tin về yêu cầu.\n\nZenwork',
    },
  ];
  const delivery = await fetch('https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + key,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'zenwork-contact-' + fingerprint,
    },
    body: JSON.stringify(emailBatch),
    signal: AbortSignal.timeout(9500),
  });
  if (!delivery.ok) throw new Error('Email unavailable');
  const result = await delivery.json();
  if (result.data?.length !== emailBatch.length || !result.data.every(email => email.id)) throw new Error('Delivery not accepted');
  return reference;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (url.origin !== origin || !env.TURNSTILE_SITE_KEY || !env.TURNSTILE_SECRET_KEY || !env.SUPPORT_RESEND_API_KEY) {
      return respond({ error: 'unavailable' }, 503);
    }
    if (request.method === 'GET') return respond({ siteKey: env.TURNSTILE_SITE_KEY });
    if (request.method !== 'POST') return respond({ error: 'method' }, 405);
    if (request.headers.get('Origin') !== origin) return respond({ error: 'origin' }, 403);
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return respond({ error: 'invalid' }, 415);

    let fields;
    try {
      fields = contactFields(await readRequest(request));
    } catch {
      return respond({ error: 'invalid' }, 400);
    }
    if (!fields) return respond({ error: 'invalid' }, 400);

    try {
      const valid = await challengePassed(fields.token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'));
      if (!valid) return respond({ error: 'challenge' }, 422);
      const reference = await sendContact(fields, env.SUPPORT_RESEND_API_KEY);
      return respond({ reference });
    } catch {
      return respond({ error: 'delivery' }, 502);
    }
  },
};
