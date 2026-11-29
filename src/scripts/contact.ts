import { loadTurnstile } from './turnstile';

const form = document.querySelector<HTMLFormElement>('#project-form');
const status = document.querySelector<HTMLElement>('#contact-status');
const challenge = document.querySelector<HTMLElement>('#contact-challenge');
const retry = document.querySelector<HTMLButtonElement>('#contact-verify-again');
const submit = form?.querySelector<HTMLButtonElement>('button[type=submit]');
const caption = submit?.querySelector('span');

if (form && status && challenge && retry && submit && caption) {
  const topic = form.querySelector<HTMLSelectElement>('select[name="topic"]');
  const service = new URLSearchParams(location.search).get('dich-vu');
  const matchingOption = Array.from(topic?.options ?? []).find(option => option.dataset.service === service);
  if (matchingOption) {
    matchingOption.defaultSelected = true;
    matchingOption.selected = true;
  }

  let token = '';
  let pending = false;
  let requestId = crypto.randomUUID();
  let resetChallenge: (() => void) | undefined;

  const notice = (message: string, kind = 'info') => {
    status.textContent = message;
    status.dataset.kind = kind;
  };

  const prepareVerification = async () => {
    retry.hidden = true;
    notice('Đang chuẩn bị xác minh lượt gửi.', 'verify');
    try {
      if (resetChallenge) {
        resetChallenge();
        return;
      }
      const config = await fetch('/api/contact', { signal: AbortSignal.timeout(7000) });
      if (!config.ok) throw new Error('Contact unavailable');
      const { siteKey } = await config.json();
      if (typeof siteKey !== 'string' || !siteKey) throw new Error('Widget missing');
      const widget = await loadTurnstile();
      const id = widget.render(challenge, {
        sitekey: siteKey,
        action: 'contact',
        language: 'vi',
        appearance: 'interaction-only',
        size: challenge.clientWidth < 305 ? 'compact' : 'flexible',
        callback(value) {
          token = value;
          submit.disabled = pending;
          retry.hidden = true;
          if (status.dataset.kind === 'verify') notice('');
        },
        'expired-callback'() {
          token = '';
          submit.disabled = true;
          if (!pending) {
            retry.hidden = false;
            notice('Đã hết thời gian xác minh. Có thể thử lại ngay bên dưới.', 'error');
          }
        },
        'error-callback'() {
          token = '';
          submit.disabled = true;
          if (!pending) {
            retry.hidden = false;
            notice('Chưa xác minh được lượt gửi. Có thể thử lại hoặc chọn email hay Zalo.', 'error');
          }
        },
      });
      resetChallenge = () => widget.reset(id);
    } catch {
      retry.hidden = false;
      notice('Chưa tải được xác minh. Có thể thử lại hoặc chọn email hay Zalo.', 'error');
    }
  };

  retry.addEventListener('click', () => void prepareVerification());
  form.addEventListener('input', () => { requestId = crypto.randomUUID(); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !token) return;
    pending = true;
    submit.disabled = true;
    caption.textContent = 'Đang gửi…';
    notice('Đang chuyển yêu cầu tới Zenwork.');
    const submittedId = requestId;
    const data = new FormData(form);
    const fields = ['name', 'email', 'organization', 'topic', 'description', 'scope'];
    const contact = Object.fromEntries(fields.map(name => [name, String(data.get(name) ?? '')]));
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, token, requestId: submittedId }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.reference) {
        const reference = typeof result.reference === 'string' ? ' Mã trao đổi ' + result.reference + '.' : '';
        notice(result.error === 'invalid'
          ? 'Hãy kiểm tra các trường bắt buộc và địa chỉ email.'
          : 'Chưa xác nhận được lượt gửi. Nội dung vẫn còn trong mẫu để thử lại.' + reference, 'error');
        return;
      }
      if (requestId === submittedId) {
        form.reset();
        requestId = crypto.randomUUID();
      }
      notice('Mình đã nhận yêu cầu ' + result.reference + '. Hãy kiểm tra email xác nhận.', 'success');
    } catch {
      notice('Kết nối gián đoạn. Nội dung vẫn còn trong mẫu để thử lại.', 'error');
    } finally {
      pending = false;
      token = '';
      caption.textContent = 'Gửi yêu cầu';
      resetChallenge?.();
    }
  });
  form.hidden = false;
  void prepareVerification();
}
