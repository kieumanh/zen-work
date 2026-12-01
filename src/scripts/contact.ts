import { getLanguage, translate } from '../i18n/language';
import { getPaths, serviceContact } from '../i18n/paths';
import { loadTurnstile } from './turnstile';
import { assessmentTransferKey } from '../data/assessment-rules';
import { readStored, removeStored, storeValue } from './browser-storage';

const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);

const form = document.querySelector<HTMLFormElement>('#project-form');
const status = document.querySelector<HTMLElement>('#contact-status');
const challenge = document.querySelector<HTMLElement>('#contact-challenge');
const retry = document.querySelector<HTMLButtonElement>('#contact-verify-again');
const submit = form?.querySelector<HTMLButtonElement>('button[type=submit]');
const caption = submit?.querySelector('span');
const draftKey = 'zenwork:contact-language:v1';
const fields = ['name', 'email', 'organization', 'topic', 'description', 'scope'] as const;
type Draft = Partial<Record<typeof fields[number], string>>;

if (form && status && challenge && retry && submit && caption) {
  const topic = form.querySelector<HTMLSelectElement>('select[name="topic"]');
  const service = new URLSearchParams(location.search).get('dich-vu');
  const matchingOption = Array.from(topic?.options ?? []).find(option => option.dataset.service === service);
  const languageLinks = document.querySelectorAll<HTMLAnchorElement>('.language-link');
  const updateLanguageLinks = (selectedService?: string) => {
    for (const link of languageLinks) {
      const destinationLanguage = getLanguage(link.hreflang);
      link.href = selectedService
        ? serviceContact(destinationLanguage, selectedService)
        : getPaths(destinationLanguage).contact;
    }
  };
  if (matchingOption) {
    matchingOption.defaultSelected = true;
    matchingOption.selected = true;
    updateLanguageLinks(matchingOption.dataset.service);
  }
  topic?.addEventListener('change', () => updateLanguageLinks(topic.selectedOptions[0]?.dataset.service));

  let token = '';
  let pending = false;
  let requestId = crypto.randomUUID();
  let resetChallenge: (() => void) | undefined;

  const notice = (message: string, kind = 'info') => {
    status.textContent = message;
    status.dataset.kind = kind;
  };
  const transferNote = document.querySelector<HTMLElement>('#contact-transfer-note');
  const text = form.querySelector<HTMLTextAreaElement>('[name="description"]');
  const draft = readStored('sessionStorage', draftKey) as { at?: number; lang?: string; values?: Draft } | null;
  let hadSummary = false;
  if (draft?.lang === lang) {
    removeStored('sessionStorage', draftKey);
    if (typeof draft.at === 'number' && Date.now() - draft.at < 120000) {
      for (const name of fields) {
        const input = form.elements.namedItem(name);
        const value = draft.values?.[name];
        if (typeof value !== 'string') continue;
        if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) input.value = value.slice(0, input.maxLength);
        if (input instanceof HTMLSelectElement && Array.from(input.options).some(option => option.value === value)) input.value = value;
      }
      const extra = form.querySelector<HTMLDetailsElement>('.contact-extra');
      if (extra && (draft.values?.scope || draft.values?.organization)) extra.open = true;
      updateLanguageLinks(topic?.selectedOptions[0]?.dataset.service);
    }
  }
  const assessment = readStored('sessionStorage', assessmentTransferKey) as { at?: number; text?: string } | null;
  if (assessment) {
    removeStored('sessionStorage', assessmentTransferKey);
    if (text && !text.value && typeof assessment.at === 'number' && Date.now() - assessment.at < 120000 && typeof assessment.text === 'string') {
      text.value = assessment.text.slice(0, 1000);
      hadSummary = true;
    }
  }
  if (transferNote) transferNote.hidden = !hadSummary;
  for (const link of languageLinks) link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (pending) {
      event.preventDefault();
      notice(t('Chờ website xác nhận lượt gửi trước khi đổi ngôn ngữ.', 'Wait for the send result before changing language.'));
      return;
    }
    const data = new FormData(form);
    const values = Object.fromEntries(fields.map(name => [name, String(data.get(name) ?? '')]));
    if (fields.some(field => field !== 'topic' && values[field])) storeValue('sessionStorage', draftKey, { at: Date.now(), lang: link.hreflang, values });
  });

  const prepareVerification = async () => {
    retry.hidden = true;
    notice(t('Đang chuẩn bị xác minh lượt gửi.', 'Getting the verification ready.'), 'verify');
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
        language: lang,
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
            notice(t('Đã hết thời gian xác minh. Bạn có thể thử lại bên dưới.', 'Verification expired. Try again below.'), 'error');
          }
        },
        'error-callback'() {
          token = '';
          submit.disabled = true;
          if (!pending) {
            retry.hidden = false;
            notice(t('Chưa xác minh được. Bạn có thể thử lại hoặc nhắn mình qua email hay Zalo.', 'Verification didn\'t go through. Try again or reach me by email or Zalo.'), 'error');
          }
        },
      });
      resetChallenge = () => widget.reset(id);
    } catch {
      retry.hidden = false;
      notice(t('Chưa mở được phần xác minh. Bạn có thể thử lại hoặc nhắn mình qua email hay Zalo.', 'Verification couldn\'t load. Try again or reach me by email or Zalo.'), 'error');
    }
  };

  retry.addEventListener('click', () => void prepareVerification());
  form.addEventListener('input', () => { requestId = crypto.randomUUID(); });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (pending || !token) return;
    pending = true;
    submit.disabled = true;
    caption.textContent = t('Đang gửi…', 'Sending…');
    notice(t('Đang gửi lời nhắn cho Zenwork.', 'Sending your message.'));
    const submittedId = requestId;
    const data = new FormData(form);
    const contact = Object.fromEntries(fields.map(name => [name, String(data.get(name) ?? '')]));
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, language: lang, token, requestId: submittedId }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.reference) {
        const reference = typeof result.reference === 'string' ? t(' Mã trao đổi ', ' Reference ') + result.reference + '.' : '';
        notice(result.error === 'invalid'
          ? t('Hãy kiểm tra các trường bắt buộc và địa chỉ email.', 'Check the required fields and your email address.')
          : t('Mình chưa xác nhận được lượt gửi. Lời nhắn vẫn ở đây để bạn thử lại.', 'I couldn\'t confirm delivery. Your message is still here so you can try again.') + reference, 'error');
        return;
      }
      if (requestId === submittedId) {
        form.reset();
        if (transferNote) transferNote.hidden = true;
        updateLanguageLinks(matchingOption?.dataset.service);
        requestId = crypto.randomUUID();
      }
      notice(t('Zenwork đã nhận lời nhắn ', 'Zenwork received your message ') + result.reference + t('. Bạn xem thư xác nhận trong email nhé.', '. Look for a confirmation in your inbox.'), 'success');
      form.dispatchEvent(new Event('zenwork:contact-sent', { bubbles: true }));
    } catch {
      notice(t('Kết nối vừa gián đoạn. Lời nhắn vẫn ở đây để bạn gửi lại.', 'The connection dropped. Your message is still here so you can try again.'), 'error');
    } finally {
      pending = false;
      token = '';
      caption.textContent = t('Gửi lời nhắn', 'Send message');
      resetChallenge?.();
    }
  });
  form.hidden = false;
  form.addEventListener('focusin', () => void prepareVerification(), { once: true });
}
