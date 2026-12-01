import { getLanguage, translate } from '../i18n/language';
import { getPaths } from '../i18n/paths';
import { readStored, removeStored, storeValue } from './browser-storage';

type Metric = 'solutions_view' | 'case_view' | 'services_view' | 'partnership_view' |
  'clarity_start' | 'clarity_complete' | 'fit_start' | 'fit_complete' | 'simulator_view' |
  'journal_view' | 'return_visit' | 'template_download' | 'contact_start' | 'contact_sent';
const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);
const paths = getPaths(lang);
const consentKey = 'zenwork:metrics-consent:v2';
const dayKey = 'zenwork:metrics-day:v2';
const sent = new Set<Metric>();
const optedIn = () => readStored('localStorage', consentKey) === true;

function metric(event: Metric) {
  if (!optedIn() || sent.has(event)) return;
  sent.add(event);
  void fetch('/api/metrics', {
    method: 'POST', credentials: 'omit', keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
  }).catch(() => {});
}

function countVisit() {
  if (!optedIn()) return;
  const path = location.pathname;
  if (path === paths.solutions) metric('solutions_view');
  if (path.startsWith(paths.projects) && path !== paths.projects && path.split('/').filter(Boolean).length === 3) metric('case_view');
  if (path === paths.services) metric('services_view');
  if (path === paths.partnership) metric('partnership_view');
  if (path === paths.simulator) metric('simulator_view');
  if (path.startsWith(paths.insights)) metric('journal_view');
  const day = new Date().toISOString().slice(0, 10);
  const last = readStored('localStorage', dayKey);
  if (typeof last === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(last) && last < day) metric('return_visit');
  storeValue('localStorage', dayKey, day);
}

countVisit();
const assessment = document.querySelector<HTMLElement>('[data-assessment]');
const kind = assessment?.dataset.assessment;
if (kind === 'clarity' || kind === 'fit') {
  assessment?.addEventListener('change', () => metric(kind === 'clarity' ? 'clarity_start' : 'fit_start'), { once: true });
  assessment?.addEventListener('zenwork:assessment', () => metric(kind === 'clarity' ? 'clarity_complete' : 'fit_complete'));
}
const contact = document.querySelector('#project-form');
contact?.addEventListener('input', () => metric('contact_start'), { once: true });
contact?.addEventListener('zenwork:contact-sent', () => metric('contact_sent'));
for (const link of document.querySelectorAll('a[download][href^="/materials/"]')) link.addEventListener('click', () => metric('template_download'));

const choice = document.querySelector<HTMLInputElement>('#metrics-choice');
const control = document.querySelector<HTMLElement>('#metrics-control');
const status = document.querySelector<HTMLElement>('#metrics-status');
if (choice && control && status) {
  choice.checked = optedIn();
  control.hidden = false;
  choice.addEventListener('change', () => {
    const updated = choice.checked ? storeValue('localStorage', consentKey, true) : removeStored('localStorage', consentKey);
    if (!updated) {
      choice.checked = optedIn();
      status.textContent = t('Thiết bị chưa cho phép lưu lựa chọn.', 'This device did not allow the choice to be saved.');
      return;
    }
    if (choice.checked) countVisit();
    else removeStored('localStorage', dayKey);
    status.textContent = choice.checked ? t('Đã bật chia sẻ lượt sử dụng.', 'Usage sharing is on.') : t('Đã tắt chia sẻ lượt sử dụng.', 'Usage sharing is off.');
  });
}
