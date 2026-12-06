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
const contactExtras = [
  ['industry', 'Lĩnh vực', 80], ['desired', 'Kết quả mong muốn', 350],
  ['resources', 'Nguồn lực hiện có', 200], ['timeline', 'Thời gian dự kiến', 100],
  ['budget', 'Khoảng ngân sách', 100],
];
const clarityLabels = ['Hướng đi', 'Thương hiệu', 'Trải nghiệm khách', 'Công việc', 'Công cụ và AI', 'Dữ liệu và cách đo', 'Học hỏi và cải tiến'];
const clarityGoals = new Map([
  ['overview', 'Nhìn tổng thể'], ['customer', 'Trải nghiệm khách'], ['work', 'Giảm việc lặp'], ['growth', 'Chọn hướng đi'],
]);

function respond(body, status = 200) {
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

const jsonRequest = request => request.headers.get('Content-Type')?.split(';', 1)[0].trim().toLowerCase() === 'application/json';

class IntegrationFailure extends Error {
  constructor(stage, status = null) {
    super(stage);
    this.stage = stage;
    this.status = status;
  }
}

function logFailure(operation, reference, error) {
  console.error(JSON.stringify({
    event: 'zenwork_backend_failure',
    operation,
    reference,
    stage: error instanceof IntegrationFailure ? error.stage : 'worker',
    upstreamStatus: error instanceof IntegrationFailure ? error.status : null,
  }));
}

async function integrationJson(stage, url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new IntegrationFailure(stage);
  }
  if (!response.ok) throw new IntegrationFailure(stage, response.status);
  try {
    return await response.json();
  } catch {
    throw new IntegrationFailure(stage, response.status);
  }
}

async function readRequest(request, maxBytes = 10_000) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Body missing');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBytes) {
      await reader.cancel();
      throw new Error('Body too large');
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

function parseClarity(data) {
  if (!data || typeof data !== 'object' || !['quick', 'deep'].includes(data.mode) || !clarityGoals.has(data.goal)
    || !Array.isArray(data.scores) || data.scores.length !== clarityLabels.length
    || data.scores.every(score => score === null)
    || !data.scores.every(score => score === null || (Number.isInteger(score) && score >= 0 && score <= 100))) return null;
  return { mode: data.mode, goal: data.goal, scores: data.scores };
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
  const offer = get('offer');
  const token = get('token');
  const requestId = get('requestId');
  const language = get('language') === 'en' ? 'en' : 'vi';
  if (!name || name.length > 80 || /[\r\n]/.test(name) || !description || description.length > 1200
    || email.length > 120 || !/^[^\s<>,;:"@]+@[^\s<>,;:"@]+\.[^\s<>,;:"@]+$/.test(email)
    || organization.length > 100 || scope.length > 120 || !topics.includes(topic)
    || offer.length > 100 || /[\r\n]/.test(offer)
    || !token || token.length > 2048 || !commentRequestId.test(requestId)) return null;
  const extras = {};
  for (const [field, , limit] of contactExtras) {
    const value = get(field);
    if (value.length > limit) return null;
    if (value) extras[field] = value;
  }
  if (data.includeAssessment === true) {
    if (Object.hasOwn(data, 'clarity')) {
      const clarity = parseClarity(data.clarity);
      if (!clarity) return null;
      extras.clarity = clarity;
    } else {
      const fit = get('projectFit');
      if (!fit || fit.length > 1000) return null;
      extras.projectFit = fit;
    }
  }
  return { name, email, description, topic, organization, scope, token, requestId, language, ...(offer ? { offer } : {}), ...extras };
}

async function challengePassed(token, secret, ip, action = 'contact') {
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  const result = await integrationJson('turnstile', 'https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST', body, signal: AbortSignal.timeout(6500),
  });
  return result?.success === true && result.action === action
    && result.hostname === new URL(origin).hostname;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function emailLayout(eyebrow, title, content, language = 'vi') {
  const tagline = language === 'en' ? 'Think Clearly. Create Meaningfully.' : 'Sáng trong tư duy. Tạo giá trị thực.';
  return `<!doctype html><html lang="${language}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head>
  <body style="margin:0;padding:0;background:#f6f0f5;color:#251a33;font-family:Arial,Helvetica,sans-serif">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f6f0f5"><tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#fffdfa;border:1px solid #e8dce8;border-radius:16px">
  <tr><td style="padding:28px 24px 20px;background:#392344;color:#fff;border-radius:16px 16px 0 0">
  <p style="margin:0 0 14px;font-size:14px;font-weight:bold;letter-spacing:1px;color:#f5d69e">ZENWORK</p>
  <p style="margin:0 0 8px;font-size:13px;color:#efcfeb">${eyebrow}</p>
  <h1 style="margin:0;font-size:25px;line-height:1.3;color:#ffffff">${title}</h1></td></tr>
  <tr><td style="padding:26px 24px;color:#33273b;font-size:16px;line-height:1.65">${content}</td></tr>
  <tr><td style="padding:18px 24px;border-top:1px solid #ede3eb;font-size:13px;line-height:1.6;color:#625767">
  <strong style="color:#4f305c">Zenwork</strong><br>${tagline}<br>
  <a href="${origin}/${language}/" style="color:#63376f">zenwork.io.vn</a> · <a href="mailto:support@zenwork.io.vn" style="color:#63376f">support@zenwork.io.vn</a>
  </td></tr></table></td></tr></table></body></html>`;
}

function contactRow(label, value) {
  return `<tr><td style="padding:9px 0;border-bottom:1px solid #eee6ed">
  <p style="margin:0 0 2px;color:#716477;font-size:13px">${label}</p>
  <p style="margin:0;color:#251a33;font-size:16px;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(value)}</p>
  </td></tr>`;
}

async function sendContact(contact, key, fingerprint, reference, language) {
  const extras = contactExtras.filter(([field]) => contact[field]).map(([field, label]) => [label, contact[field]]);
  if (contact.clarity) {
    const { mode, goal, scores } = contact.clarity;
    const details = scores.flatMap((score, index) => score === null ? [] : [clarityLabels[index] + ' ' + score + '/100']);
    extras.push(['Business Clarity', [mode === 'quick' ? 'Xem nhanh' : 'Xem kỹ', clarityGoals.get(goal), ...details].join(' · ')]);
  }
  if (contact.projectFit) extras.push(['Project Fit', contact.projectFit]);
  const subject = 'Zenwork · Yêu cầu dự án ' + reference;
  const text = [
    'Tên: ' + contact.name,
    'Email: ' + contact.email,
    'Nhu cầu: ' + contact.topic,
    ...(contact.offer ? ['Gói quan tâm · ' + contact.offer] : []),
    ...(contact.organization ? ['Tổ chức hoặc dự án: ' + contact.organization] : []),
    ...(contact.scope ? ['Mốc thời gian hoặc ngân sách: ' + contact.scope] : []),
    ...extras.map(([label, value]) => label + ': ' + value),
    '',
    'Vấn đề và kết quả mong muốn',
    contact.description,
  ].join('\n');
  const info = [
    contactRow('Tên người liên hệ', contact.name),
    contactRow('Email', contact.email),
    contactRow('Nhu cầu trao đổi', contact.topic),
    ...(contact.offer ? [contactRow('Gói quan tâm', contact.offer)] : []),
    ...(contact.organization ? [contactRow('Tổ chức hoặc dự án', contact.organization)] : []),
    ...(contact.scope ? [contactRow('Thời gian hoặc ngân sách', contact.scope)] : []),
    ...extras.map(([label, value]) => contactRow(label, value)),
  ].join('');
  const inquiryHtml = emailLayout('YÊU CẦU MỚI', 'Có một dự án cần trao đổi',
    `<p style="margin:0 0 18px">Một khách hàng vừa gửi thông tin qua website Zenwork.</p>
    <p style="margin:0 0 14px;color:#6d426f;font-size:14px">Mã trao đổi <strong>${reference}</strong></p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%">${info}</table>
    <h2 style="margin:24px 0 8px;font-size:18px;color:#31213f">Vấn đề và kết quả mong muốn</h2>
    <div style="padding:16px;background:#f8f1f7;border-left:3px solid #b98bc0;border-radius:6px;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(contact.description)}</div>
    <p style="margin:20px 0 0;color:#625767;font-size:14px">Trả lời thư này để phản hồi trực tiếp cho khách hàng.</p>`);
  const receipt = language === 'en' ? {
    eyebrow: 'MESSAGE RECEIVED',
    title: 'Thank you for writing to me',
    greeting: 'Hello ',
    body: 'I received your message. I’ll reply by email so we can work out the next step.',
    reference: 'Reference',
    next: 'You can reply to this email if you’d like to tell me more about the work.',
    signoff: 'Warmly,',
    subject: 'Zenwork received your message ',
  } : {
    eyebrow: 'MÌNH ĐÃ NHẬN LỜI NHẮN',
    title: 'Cảm ơn bạn đã liên hệ',
    greeting: 'Chào ',
    body: 'Mình đã nhận lời nhắn. Mình sẽ viết lại qua email để cùng bạn tìm bước tiếp theo.',
    reference: 'Mã trao đổi',
    next: 'Bạn có thể trả lời thư này nếu muốn kể thêm về việc đang làm.',
    signoff: 'Thân mến,',
    subject: 'Zenwork đã nhận lời nhắn ',
  };
  const greeting = receipt.greeting + contact.name + ',';
  const signature = 'Kiều Mạnh · Zenwork';
  const receiptHtml = emailLayout(receipt.eyebrow, receipt.title,
    `<p style="margin:0 0 16px">${escapeHtml(greeting)}</p>
    <p style="margin:0 0 18px">${receipt.body}</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="width:100%;background:#f7eff8;border-radius:10px">
    <tr><td style="padding:16px"><p style="margin:0 0 4px;font-size:13px;color:#746279">${receipt.reference}</p>
    <strong style="font-size:20px;letter-spacing:1px;color:#4e2d60">${reference}</strong></td></tr></table>
    <p style="margin:20px 0 0">${receipt.next}</p>
    <p style="margin:20px 0 0">${receipt.signoff}<br><strong>${signature}</strong></p>`, language);
  const emailBatch = [
    { from: sender, to: [inbox], reply_to: contact.email, subject, text, html: inquiryHtml },
    {
      from: sender, to: [contact.email], reply_to: inbox, subject: receipt.subject + reference,
      html: receiptHtml,
      text: [greeting, receipt.body, receipt.reference + ': ' + reference, receipt.next, receipt.signoff + '\n' + signature].join('\n\n'),
    },
  ];
  const result = await integrationJson('resend_contact', 'https://api.resend.com/emails/batch', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + key,
      'Content-Type': 'application/json',
      'Idempotency-Key': 'zenwork-contact-' + fingerprint,
    },
    body: JSON.stringify(emailBatch),
    signal: AbortSignal.timeout(9500),
  });
  if (!Array.isArray(result?.data) || result.data.length !== emailBatch.length || !result.data.every(email => email?.id)) {
    throw new IntegrationFailure('resend_contact_response', 200);
  }
}

const metricEvents = new Set([
  'visit', 'case_view', 'scope_view', 'contact_view', 'contact_start', 'contact_sent',
  'contact_verification_error', 'zalo_click', 'example_priorities', 'example_waiting',
  'example_questions', 'example_manual-entry', 'example_website', 'example_content', 'clarity_complete',
]);
let metricMinute = -1;
let metricCalls = 0;

async function routeMetrics(request, env, url) {
  if (url.origin !== origin || !env.COMMENTS_DB) return respond({ error: 'unavailable' }, 503);
  if (request.method !== 'POST') return respond({ error: 'method' }, 405);
  if (request.headers.get('Origin') !== origin || request.headers.get('Sec-Fetch-Site') !== 'same-origin') {
    return respond({ error: 'origin' }, 403);
  }
  if (!jsonRequest(request)) return respond({ error: 'invalid' }, 415);
  const payload = await readRequest(request, 160).catch(() => null);
  if (!payload || Object.keys(payload).length !== 1 || !metricEvents.has(payload.event)) {
    return respond({ error: 'invalid' }, 400);
  }
  const minute = Math.floor(Date.now() / 60000);
  if (minute !== metricMinute) { metricMinute = minute; metricCalls = 0; }
  if (++metricCalls > 60) return respond({ error: 'rate' }, 429);
  const day = new Date().toISOString().slice(0, 10);
  try {
    await env.COMMENTS_DB.prepare(
      'INSERT INTO website_metric_counts(day,event,tally) VALUES (?,?,1) ON CONFLICT(day,event) DO UPDATE SET tally = tally + 1',
    ).bind(day, payload.event).run();
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  } catch {
    logFailure('metrics', null, new IntegrationFailure('metric_store'));
    return respond({ error: 'unavailable' }, 503);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/metrics') return routeMetrics(request, env, url);
    if (url.pathname === '/api/comments' || url.pathname === '/api/comments/moderate') return routeComments(request, env, url);
    if (url.pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (url.origin !== origin || !env.TURNSTILE_SITE_KEY || !env.TURNSTILE_SECRET_KEY || !env.SUPPORT_RESEND_API_KEY) {
      return respond({ error: 'unavailable' }, 503);
    }
    if (request.method === 'GET') return respond({ siteKey: env.TURNSTILE_SITE_KEY });
    if (request.method !== 'POST') return respond({ error: 'method' }, 405);
    if (request.headers.get('Origin') !== origin) return respond({ error: 'origin' }, 403);
    if (!jsonRequest(request)) return respond({ error: 'invalid' }, 415);

    let fields;
    try {
      fields = contactFields(await readRequest(request, 14_000));
    } catch {
      return respond({ error: 'invalid' }, 400);
    }
    if (!fields) return respond({ error: 'invalid' }, 400);

    const { token, requestId, language, ...contact } = fields;
    const submission = language === 'en' ? [requestId, contact, language] : [requestId, contact];
    const fingerprint = await sha256(JSON.stringify(submission));
    const reference = fingerprint.slice(0, 10).toUpperCase();
    try {
      const valid = await challengePassed(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'));
      if (!valid) return respond({ error: 'challenge' }, 422);
      await sendContact(contact, env.SUPPORT_RESEND_API_KEY, fingerprint, reference, language);
      return respond({ reference });
    } catch (error) {
      logFailure('contact', reference, error);
      return respond({ error: error instanceof IntegrationFailure && error.stage === 'turnstile' ? 'challenge_unavailable' : 'delivery', reference }, 502);
    }
  },
};

const commentPageSize = 20;
const week = 7 * 24 * 60 * 60 * 1000;
// Leave a margin before Resend's 24-hour idempotency window ends.
const notificationRetryWindow = 23 * 60 * 60 * 1000;
const commentRequestId = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
const commentCursor = /^(\d{1,15})\.([a-f0-9-]{36})$/;
const articlePath = slug => '/vi/insights/' + slug + '/';
const validArticle = slug => typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+){1,14}$/.test(slug) && slug.length <= 100;
const commentColumns = 'id, name, body, created_at, approved_at, reply';

function hex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}

async function sha256(value) {
  return hex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))));
}

async function commentModerationToken(id, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode('zenwork:moderate-comment:v1:' + id))));
}

async function sendModerationEmail(comment, token, key) {
  const options = [['approve', 'Duyệt'], ['delete', 'Xóa'], ['reply', 'Phản hồi']];
  const link = action => origin + articlePath(comment.article) + '#kiem-duyet=' + comment.id + '.' + token + '&viec=' + action;
  const guidance = 'Mở liên kết để xem đúng bình luận rồi xác nhận thao tác trên website. Liên kết có hiệu lực 7 ngày.';
  const buttons = options.map(([action, label]) =>
    `<a href="${escapeHtml(link(action))}" style="display:inline-block;margin:4px;padding:9px 15px;border-radius:7px;background:${action === 'delete' ? '#77515a' : '#59346a'};color:#fff;text-decoration:none;font-weight:bold">${label}</a>`
  ).join('');
  const html = emailLayout('GÓC NHÌN', 'Bình luận mới đang chờ duyệt',
    `<p>Bài viết: <a href="${origin + articlePath(comment.article)}">${escapeHtml(comment.article)}</a></p>
    <p style="margin-bottom:4px"><strong>${escapeHtml(comment.name)}</strong></p>
    <div style="background:#f7eff8;padding:14px;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(comment.body)}</div>
    <p>${guidance}</p><p>${buttons}</p>`);
  const text = ['Bình luận mới: ' + origin + articlePath(comment.article), comment.name, comment.body, guidance,
    ...options.map(([action, label]) => label + ': ' + link(action))].join('\n\n');
  const result = await integrationJson('resend_moderation', 'https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json',
      'Idempotency-Key': 'zenwork-comment-' + comment.id },
    body: JSON.stringify({ from: sender, to: [inbox], subject: 'Zenwork · Bình luận chờ duyệt', html, text }),
    signal: AbortSignal.timeout(8500),
  });
  if (!result?.id) throw new IntegrationFailure('resend_moderation_response', 200);
}

async function postComment(data, request, env) {
  const { article, token, requestId = crypto.randomUUID() } = data ?? {};
  const name = typeof data?.name === 'string' ? data.name.trim() : '';
  const body = typeof data?.body === 'string' ? data.body.trim() : '';
  if (!validArticle(article) || !name || name.length > 60 || /[\r\n]/.test(name) ||
      body.length < 3 || body.length > 1600 || typeof token !== 'string' || !token || token.length > 2048 ||
      typeof requestId !== 'string' || !commentRequestId.test(requestId)) {
    return respond({ error: 'invalid' }, 400);
  }
  if (!env.TURNSTILE_SECRET_KEY || !env.SUPPORT_RESEND_API_KEY) return respond({ error: 'unavailable' }, 503);
  if (!await challengePassed(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'), 'comment')) {
    return respond({ error: 'challenge' }, 422);
  }
  const page = await env.ASSETS.fetch(new Request(origin + articlePath(article), { method: 'HEAD' }));
  if (page.status !== 200) return respond({ error: 'invalid' }, 400);

  const id = crypto.randomUUID();
  const key = await commentModerationToken(id, env.TURNSTILE_SECRET_KEY);
  const fingerprint = await sha256(JSON.stringify([article, name, body]));
  const now = Date.now();
  const db = env.COMMENTS_DB;
  const [, , receiptResult] = await db.batch([
    db.prepare(`INSERT INTO comment_submissions (request_id, comment_id, fingerprint, created_at)
      VALUES (?, ?, ?, ?) ON CONFLICT (request_id) DO NOTHING`).bind(requestId, id, fingerprint, now),
    db.prepare(`INSERT INTO article_comments (id, article, name, body, created_at, moderator_hash, moderator_expires)
      SELECT comment_id, ?, ?, ?, created_at, ?, ? FROM comment_submissions WHERE request_id = ? AND comment_id = ?`)
      .bind(article, name, body, await sha256(key), now + week, requestId, id),
    db.prepare(`SELECT s.comment_id, s.fingerprint, s.created_at, s.notified_at, c.moderator_hash
      FROM comment_submissions s LEFT JOIN article_comments c ON c.id = s.comment_id WHERE s.request_id = ?`).bind(requestId),
  ]);
  const receipt = receiptResult.results[0];
  if (receipt.fingerprint !== fingerprint) return respond({ error: 'submission_conflict' }, 409);
  if (receipt.notified_at !== null || !receipt.moderator_hash) return respond({ status: 'pending' }, 201);
  if (Date.now() - receipt.created_at >= notificationRetryWindow) return respond({ error: 'submission_expired' }, 410);

  const moderatorToken = receipt.comment_id === id ? key
    : await commentModerationToken(receipt.comment_id, env.TURNSTILE_SECRET_KEY);
  if (await sha256(moderatorToken) !== receipt.moderator_hash) {
    // The verification secret changed after the original attempt.
    return respond({ error: 'submission_expired' }, 410);
  }
  await sendModerationEmail({ id: receipt.comment_id, article, name, body }, moderatorToken, env.SUPPORT_RESEND_API_KEY);
  await db.prepare('UPDATE comment_submissions SET notified_at = COALESCE(notified_at, ?) WHERE request_id = ?')
    .bind(Date.now(), requestId).run();
  return respond({ status: 'pending' }, 201);
}

async function moderateComment(data, db) {
  const { id, token, article, action } = data ?? {};
  if (typeof id !== 'string' || !/^[a-f0-9-]{36}$/.test(id) || typeof token !== 'string' ||
    !/^[a-f0-9]{64}$/.test(token) || !validArticle(article)) return respond({ error: 'invalid' }, 400);
  const scope = 'id = ? AND article = ? AND moderator_hash = ? AND moderator_expires > ?';
  const now = Date.now();
  const args = [id, article, await sha256(token), now];
  let result;
  if (action === 'inspect') {
    result = await db.prepare(`SELECT ${commentColumns} FROM article_comments WHERE ${scope}`).bind(...args).first();
  } else if (action === 'approve') {
    result = await db.prepare(`UPDATE article_comments SET approved_at = COALESCE(approved_at, ?)
      WHERE ${scope} RETURNING id`).bind(now, ...args).first();
  } else if (action === 'reply') {
    const reply = typeof data.reply === 'string' ? data.reply.trim() : '';
    if (reply.length < 2 || reply.length > 1600) return respond({ error: 'invalid' }, 400);
    result = await db.prepare(`UPDATE article_comments SET reply = ?, approved_at = COALESCE(approved_at, ?)
      WHERE ${scope} RETURNING id`).bind(reply, now, ...args).first();
  } else if (action === 'delete') {
    result = await db.prepare(`DELETE FROM article_comments WHERE ${scope} RETURNING id`).bind(...args).first();
  } else {
    return respond({ error: 'invalid' }, 400);
  }
  if (!result) return respond({ error: 'moderation_link' }, 404);
  return respond(action === 'inspect' ? { comment: result } : { status: action });
}

async function routeComments(request, env, url) {
  if (url.origin !== origin || !env.COMMENTS_DB) return respond({ error: 'unavailable' }, 503);
  const moderation = url.pathname.endsWith('/moderate');
  let reference = null;
  try {
    if (request.method === 'GET' && !moderation) {
      const article = url.searchParams.get('article');
      const cursorValue = url.searchParams.get('cursor');
      const cursor = cursorValue !== null ? commentCursor.exec(cursorValue) : null;
      const offset = Number(url.searchParams.get('offset') ?? '0');
      if (!validArticle(article) || (cursorValue !== null && (!cursor || url.searchParams.has('offset'))) ||
        !Number.isInteger(offset) || offset < 0 || offset > 100_000) {
        return respond({ error: 'invalid' }, 400);
      }
      const columns = `SELECT ${commentColumns} FROM article_comments WHERE article = ? AND approved_at IS NOT NULL`;
      const order = 'ORDER BY approved_at DESC, id DESC LIMIT ?';
      const page = cursor
        ? env.COMMENTS_DB.prepare(`${columns} AND (approved_at, id) < (?, ?) ${order}`)
          .bind(article, Number(cursor[1]), cursor[2], commentPageSize + 1)
        : env.COMMENTS_DB.prepare(`${columns} ${order} OFFSET ?`)
          .bind(article, commentPageSize + 1, offset);
      const { results } = await page.all();
      const hasMore = results.length > commentPageSize;
      const last = hasMore ? results[commentPageSize - 1] : null;
      return respond({
        comments: results.slice(0, commentPageSize),
        next: hasMore && !cursor ? offset + commentPageSize : null,
        nextCursor: last ? last.approved_at + '.' + last.id : null,
        siteKey: env.TURNSTILE_SITE_KEY ?? null,
      });
    }
    if (request.method !== 'POST') return respond({ error: 'method' }, 405);
    if (request.headers.get('Origin') !== origin) return respond({ error: 'origin' }, 403);
    if (!jsonRequest(request)) return respond({ error: 'invalid' }, 415);
    const data = await readRequest(request).catch(() => null);
    if (!data) return respond({ error: 'invalid' }, 400);
    if (!moderation && typeof data === 'object') {
      if (data.requestId === undefined) data.requestId = crypto.randomUUID();
      if (typeof data.requestId === 'string' && commentRequestId.test(data.requestId)) reference = data.requestId;
    }
    return moderation ? await moderateComment(data, env.COMMENTS_DB) : await postComment(data, request, env);
  } catch (error) {
    logFailure(moderation ? 'moderate_comment' : request.method === 'GET' ? 'list_comments' : 'submit_comment', reference, error);
    return respond({ error: 'unavailable' }, 502);
  }
}
