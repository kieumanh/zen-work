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

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function emailLayout(eyebrow, title, content) {
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
  <body style="margin:0;padding:0;background:#f6f0f5;color:#251a33;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f0f5"><tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#fffdfa;border:1px solid #e8dce8;border-radius:16px">
  <tr><td style="padding:28px 24px 20px;background:#392344;color:#fff;border-radius:16px 16px 0 0">
  <p style="margin:0 0 14px;font-size:14px;font-weight:bold;letter-spacing:1px;color:#f5d69e">ZENWORK</p>
  <p style="margin:0 0 8px;font-size:13px;color:#efcfeb">${eyebrow}</p>
  <h1 style="margin:0;font-size:25px;line-height:1.3;color:#ffffff">${title}</h1></td></tr>
  <tr><td style="padding:26px 24px;color:#33273b;font-size:16px;line-height:1.65">${content}</td></tr>
  <tr><td style="padding:18px 24px;border-top:1px solid #ede3eb;font-size:13px;line-height:1.6;color:#625767">
  <strong style="color:#4f305c">Zenwork</strong><br>Sáng trong tư duy. Tạo giá trị thực.<br>
  <a href="https://zenwork.io.vn/vi/" style="color:#63376f">zenwork.io.vn</a> · <a href="mailto:support@zenwork.io.vn" style="color:#63376f">support@zenwork.io.vn</a>
  </td></tr></table></td></tr></table></body></html>`;
}

function contactRow(label, value) {
  return `<tr><td style="padding:9px 0;border-bottom:1px solid #eee6ed">
  <p style="margin:0 0 2px;color:#716477;font-size:13px">${label}</p>
  <p style="margin:0;color:#251a33;font-size:16px;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(value)}</p>
  </td></tr>`;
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
  const info = [
    contactRow('Tên người liên hệ', contact.name),
    contactRow('Email', contact.email),
    contactRow('Nhu cầu trao đổi', contact.topic),
    ...(contact.organization ? [contactRow('Tổ chức hoặc dự án', contact.organization)] : []),
    ...(contact.scope ? [contactRow('Thời gian hoặc ngân sách', contact.scope)] : []),
  ].join('');
  const inquiryHtml = emailLayout('YÊU CẦU MỚI', 'Có một dự án cần trao đổi',
    `<p style="margin:0 0 18px">Một khách hàng vừa gửi thông tin qua website Zenwork.</p>
    <p style="margin:0 0 14px;color:#6d426f;font-size:14px">Mã trao đổi <strong>${reference}</strong></p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%">${info}</table>
    <h2 style="margin:24px 0 8px;font-size:18px;color:#31213f">Vấn đề và kết quả mong muốn</h2>
    <div style="padding:16px;background:#f8f1f7;border-left:3px solid #b98bc0;border-radius:6px;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(contact.description)}</div>
    <p style="margin:20px 0 0;color:#625767;font-size:14px">Trả lời thư này để phản hồi trực tiếp cho khách hàng.</p>`);
  const receiptHtml = emailLayout('ĐÃ TIẾP NHẬN', 'Cảm ơn bạn đã liên hệ',
    `<p style="margin:0 0 16px">Chào ${escapeHtml(contact.name)},</p>
    <p style="margin:0 0 18px">Zenwork đã tiếp nhận yêu cầu của bạn và sẽ phản hồi qua email.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#f7eff8;border-radius:10px">
    <tr><td style="padding:16px"><p style="margin:0 0 4px;font-size:13px;color:#746279">Mã trao đổi</p>
    <strong style="font-size:20px;letter-spacing:1px;color:#4e2d60">${reference}</strong></td></tr></table>
    <p style="margin:20px 0 0">Bạn có thể trả lời thư này để bổ sung thông tin về dự án.</p>
    <p style="margin:20px 0 0">Thân mến,<br><strong>Zenwork</strong></p>`);
  const emailBatch = [
    { from: sender, to: [inbox], reply_to: contact.email, subject, text, html: inquiryHtml },
    {
      from: sender, to: [contact.email], reply_to: inbox,
      subject: 'Zenwork đã tiếp nhận yêu cầu ' + reference,
      html: receiptHtml,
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
