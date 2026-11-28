export {};

type ContactWidget = {
  render(element: HTMLElement, config: {
    sitekey: string;
    action: string;
    appearance: 'interaction-only';
    size: 'compact' | 'flexible';
    language: string;
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
  }): string;
  reset(id: string): void;
};

const form = document.querySelector<HTMLFormElement>('#project-form');
const status = document.querySelector<HTMLElement>('#contact-status');
const challenge = document.querySelector<HTMLElement>('#contact-challenge');
const submit = form?.querySelector<HTMLButtonElement>('button[type=submit]');
const caption = submit?.querySelector('span');

if (form && status && challenge && submit && caption) {
  let token = '';
  let pending = false;
  let requestId = crypto.randomUUID();

  const notice = (message: string, kind = 'info') => {
    status.textContent = message;
    status.dataset.kind = kind;
  };

  const loadWidget = async () => {
    const config = await fetch('/api/contact', { signal: AbortSignal.timeout(7000) });
    if (!config.ok) throw new Error('Contact unavailable');
    const { siteKey } = await config.json();
    if (typeof siteKey !== 'string' || !siteKey) throw new Error('Widget missing');
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Widget unavailable'));
      document.head.append(script);
    });
    const widget = (window as Window & { turnstile?: ContactWidget }).turnstile;
    if (!widget) throw new Error('Widget unavailable');
    form.hidden = false;
    notice('Đang chuẩn bị xác minh lượt gửi.', 'verify');
    const id = widget.render(challenge, {
      sitekey: siteKey,
      action: 'contact',
      language: 'vi',
      appearance: 'interaction-only',
      size: challenge.clientWidth < 305 ? 'compact' : 'flexible',
      callback(value) {
        token = value;
        submit.disabled = pending;
        if (status.dataset.kind === 'verify') notice('');
      },
      'expired-callback'() {
        token = '';
        submit.disabled = true;
        if (!pending) notice('Đang xác minh lại lượt gửi.', 'verify');
      },
      'error-callback'() {
        token = '';
        submit.disabled = true;
        if (!pending) notice('Chưa xác minh được lượt gửi. Hãy tải lại trang hoặc chọn email hay Zalo.', 'error');
      },
    });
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
          notice(result.error === 'invalid'
            ? 'Hãy kiểm tra các trường bắt buộc và địa chỉ email.'
            : 'Chưa xác nhận được lượt gửi. Nội dung vẫn còn trong mẫu để bạn thử lại.', 'error');
          return;
        }
        if (requestId === submittedId) {
          form.reset();
          requestId = crypto.randomUUID();
        }
        notice('Đã tiếp nhận yêu cầu ' + result.reference + '. Hãy kiểm tra email xác nhận.', 'success');
      } catch {
        notice('Kết nối gián đoạn. Nội dung vẫn còn trong mẫu để bạn thử lại.', 'error');
      } finally {
        pending = false;
        token = '';
        caption.textContent = 'Gửi yêu cầu';
        widget.reset(id);
      }
    });
  };
  loadWidget().catch(() => notice('Gửi trực tuyến đang gián đoạn. Bạn có thể chọn email hoặc Zalo ở trang này.', 'error'));
}
