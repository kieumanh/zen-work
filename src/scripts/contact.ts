import { getPricingOffers } from '../data/pricing';
import type { ClarityShare } from '../data/clarity';
import { assessmentTransferKey } from '../data/assessment-rules';
import { getLanguage, translate } from '../i18n/language';
import { getPaths, serviceContact } from '../i18n/paths';
import { loadTurnstile } from './turnstile';

const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);

const form = document.querySelector<HTMLFormElement>('#project-form');
const status = document.querySelector<HTMLElement>('#contact-status');
const verification = document.querySelector<HTMLElement>('#contact-verification');
const challenge = document.querySelector<HTMLElement>('#contact-challenge');
const retry = document.querySelector<HTMLButtonElement>('#contact-verify-again');
const submit = form?.querySelector<HTMLButtonElement>('button[type=submit]');
const caption = submit?.querySelector('span');

if (form && status && verification && challenge && retry && submit && caption) {
  const topic = form.querySelector<HTMLSelectElement>('select[name="topic"]');
  const params = new URLSearchParams(location.search);
  const attachmentParam = params.get('tu-danh-gia') === '1' ? 'tu-danh-gia' : params.get('project-fit') === '1' ? 'project-fit' : undefined;
  const attachment = form.querySelector<HTMLFieldSetElement>('#contact-assessment');
  let summary: ClarityShare | string | undefined;
  let storageKey: string | undefined;
  const showAttachment = (name: string, details: string) => {
    const title = form.querySelector('#contact-assessment-name');
    const text = form.querySelector('#contact-assessment-summary');
    if (!attachment || !title || !text) return;
    title.textContent = name;
    text.textContent = details;
    attachment.hidden = false;
  };
  if (attachmentParam === 'tu-danh-gia') {
    void import('../data/clarity').then(({ clarityShareStorage, getClarityContent, readClarityShare }) => {
      const stored = readClarityShare(JSON.parse(sessionStorage.getItem(clarityShareStorage) ?? 'null'));
      if (!stored) return;
      summary = stored;
      storageKey = clarityShareStorage;
      const copy = getClarityContent(lang);
      const mode = copy.modes.find(item => item.id === stored.mode)?.label;
      showAttachment('Business Clarity', [mode, ...stored.scores.flatMap((score, index) =>
        score === null ? [] : [copy.areas[index].title + ' ' + score + '/100'])].join(' · '));
    }).catch(() => {});
  } else if (attachmentParam === 'project-fit') {
    try {
      const stored = JSON.parse(sessionStorage.getItem(assessmentTransferKey) ?? 'null');
      if (typeof stored?.text === 'string' && stored.text.trim() && Date.now() - stored.at < 3600000) {
        const text = String(stored.text).slice(0, 1000);
        summary = text;
        storageKey = assessmentTransferKey;
        showAttachment('Project Fit', text);
      }
    } catch { /* The rest of the form remains available. */ }
  }
  const service = params.get('dich-vu');
  const example = service === 'kham-pha' && params.get('tinh-huong') === 'giao-ca' ? 'giao-ca' : undefined;
  const requestedOffer = params.get('goi');
  const offer = Object.values(getPricingOffers(lang)).find(item => item.id === requestedOffer && item.service === service);
  const offerFor = (option?: HTMLOptionElement) => option?.dataset.service === offer?.service ? offer : undefined;
  const matchingOption = Array.from(topic?.options ?? []).find(option => option.dataset.service === service);
  const languageLinks = document.querySelectorAll<HTMLAnchorElement>('.language-link');
  const selectedTopic = document.querySelector<HTMLElement>('#contact-topic');
  const selectedTopicLabel = selectedTopic?.querySelector('strong');
  const selectedOffer = document.querySelector<HTMLElement>('#contact-offer');
  const selectedOfferLabel = selectedOffer?.querySelector('strong');
  const exampleHint = document.querySelector<HTMLElement>('#contact-context');
  const updateSelection = (option?: HTMLOptionElement) => {
    const selectedService = option?.dataset.service;
    const selectedExample = selectedService === service ? example : undefined;
    const currentOffer = offerFor(option);
    for (const link of languageLinks) {
      const destinationLanguage = getLanguage(link.hreflang);
      const href = selectedService
        ? serviceContact(destinationLanguage, selectedService, { example: selectedExample, offer: currentOffer?.id })
        : getPaths(destinationLanguage).contact;
      const destination = new URL(href, location.origin);
      if (attachmentParam) {
        destination.searchParams.set(attachmentParam, '1');
        destination.hash = 'contact-form-section';
      }
      link.href = destination.pathname + destination.search + destination.hash;
    }
    if (selectedTopic && selectedTopicLabel) {
      selectedTopicLabel.textContent = option?.text ?? '';
      selectedTopic.hidden = !option || !!currentOffer;
    }
    if (selectedOffer && selectedOfferLabel) {
      selectedOfferLabel.textContent = currentOffer?.title ?? '';
      selectedOffer.hidden = !currentOffer;
    }
    if (exampleHint) exampleHint.hidden = !selectedExample;
  };
  if (matchingOption) {
    matchingOption.defaultSelected = true;
    matchingOption.selected = true;
    updateSelection(matchingOption);
  } else if (attachmentParam) {
    updateSelection();
  }
  topic?.addEventListener('change', () => updateSelection(topic.selectedOptions[0]));

  let token = '';
  let pending = false;
  let requestId = crypto.randomUUID();
  let resetChallenge: (() => void) | undefined;
  let verificationTimer: number | undefined;

  const notice = (message: string, kind = 'info') => {
    status.textContent = message;
    status.dataset.kind = kind;
  };

  const verificationNotice = (message: string, kind = 'info') => {
    verification.textContent = message;
    verification.dataset.kind = kind;
  };
  const verificationFailed = (message: string, expired = false) => {
    window.clearTimeout(verificationTimer);
    token = '';
    submit.disabled = true;
    if (pending) return;
    retry.hidden = false;
    verificationNotice(message, 'error');
    if (!expired) form.dispatchEvent(new Event('zenwork:verification-error'));
  };
  const couldNotVerify = () => verificationFailed(t(
    'Chưa xác minh được lượt gửi. Thử lại hoặc nhắn mình qua Zalo. Nội dung bạn nhập vẫn còn ở đây.',
    'We couldn’t verify this submission. Try again or message me on Zalo. What you typed is still here.',
  ));
  const watchVerification = () => {
    window.clearTimeout(verificationTimer);
    verificationTimer = window.setTimeout(() => verificationFailed(t(
      'Xác minh đang mất nhiều thời gian. Bạn có thể thử lại hoặc nhắn mình qua Zalo.',
      'Verification is taking longer than expected. You can try again or message me on Zalo.',
    )), 12000);
  };

  const prepareVerification = async (announce = true) => {
    retry.hidden = true;
    token = '';
    submit.disabled = true;
    verificationNotice(announce ? t('Đang xác minh lượt gửi…', 'Preparing verification…') : '');
    try {
      if (resetChallenge) {
        watchVerification();
        resetChallenge();
        return;
      }
      const config = await fetch('/api/contact', { signal: AbortSignal.timeout(7000) });
      if (!config.ok) throw new Error('Contact unavailable');
      const { siteKey } = await config.json();
      if (typeof siteKey !== 'string' || !siteKey) throw new Error('Widget missing');
      const widget = await loadTurnstile();
      watchVerification();
      const id = widget.render(challenge, {
        sitekey: siteKey,
        action: 'contact',
        language: lang,
        appearance: 'interaction-only',
        size: challenge.clientWidth < 305 ? 'compact' : 'flexible',
        callback(value) {
          window.clearTimeout(verificationTimer);
          token = value;
          submit.disabled = pending;
          retry.hidden = true;
          verificationNotice('');
        },
        'expired-callback'() {
          verificationFailed(t('Phiên xác minh đã hết hạn. Hãy thử xác minh lại.', 'Verification expired. Please try again.'), true);
        },
        'before-interactive-callback'() {
          window.clearTimeout(verificationTimer);
          verificationNotice(t('Bạn có thể hoàn tất xác minh ngay bên trên.', 'You can finish verification just above.'));
        },
        'error-callback': couldNotVerify,
        'timeout-callback': couldNotVerify,
        'unsupported-callback': couldNotVerify,
      });
      resetChallenge = () => widget.reset(id);
    } catch {
      resetChallenge = undefined;
      couldNotVerify();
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
    notice(t('Đang gửi lời nhắn cho mình.', 'Sending your message.'));
    const submittedId = requestId;
    let sent = false;
    const data = new FormData(form);
    const fields = ['name', 'email', 'organization', 'topic', 'description', 'industry', 'desired', 'resources', 'timeline', 'budget'];
    const contact = Object.fromEntries(fields.map(name => [name, String(data.get(name) ?? '')]));
    const currentOffer = offerFor(topic?.selectedOptions[0]);
    const included = data.has('includeAssessment') ? summary : undefined;
    const evidence = typeof included === 'string' ? { projectFit: included } : included ? { clarity: included } : {};
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...contact, offer: currentOffer?.title, language: lang, token, requestId: submittedId,
          ...(included ? { includeAssessment: true, ...evidence } : {}) }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.reference) {
        if (result.error === 'challenge' || result.error === 'challenge_unavailable') {
          form.dispatchEvent(new Event('zenwork:verification-error'));
        }
        const reference = typeof result.reference === 'string' ? t(' Mã trao đổi ', ' Reference ') + result.reference + '.' : '';
        notice(result.error === 'invalid'
          ? t('Hãy kiểm tra các trường bắt buộc và địa chỉ email.', 'Check the required fields and your email address.')
          : t('Mình chưa xác nhận được lượt gửi. Lời nhắn vẫn ở đây để bạn thử lại.', 'I couldn\'t confirm delivery. Your message is still here so you can try again.') + reference, 'error');
        return;
      }
      if (requestId === submittedId) {
        form.reset();
        updateSelection(matchingOption);
        requestId = crypto.randomUUID();
        if (included && storageKey) {
          try { sessionStorage.removeItem(storageKey); } catch { /* The attachment was delivered. */ }
          summary = undefined;
          if (attachment) attachment.hidden = true;
        }
      }
      sent = true;
      form.dispatchEvent(new Event('zenwork:contact-sent'));
      notice(t('Mình đã nhận lời nhắn ', 'I received your message ') + result.reference + t('. Bạn xem thư xác nhận trong email nhé.', '. Look for a confirmation in your inbox.'), 'success');
    } catch {
      notice(t('Kết nối vừa gián đoạn. Lời nhắn vẫn ở đây để bạn gửi lại.', 'The connection dropped. Your message is still here so you can try again.'), 'error');
    } finally {
      pending = false;
      caption.textContent = t('Gửi lời nhắn', 'Send message');
      void prepareVerification(!sent);
    }
  });
  form.hidden = false;
  void prepareVerification();
}
