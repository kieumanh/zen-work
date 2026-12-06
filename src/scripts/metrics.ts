import { getLanguage, translate } from '../i18n/language';
import { getPaths } from '../i18n/paths';
import { site } from '../data/site';

const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);
const paths = getPaths(lang);
const consentKey = 'zenwork:metrics-consent:v2';
const visitKey = 'zenwork:metrics-visit';
const visitWindow = 30 * 60 * 1000;
type Visit = { lastActivity: number; events: string[] };
let visit: Visit | undefined;

function optedIn() {
  try { return localStorage.getItem(consentKey) === 'true'; } catch { return false; }
}

function count(event: string) {
  if (!optedIn()) return;
  try { visit = JSON.parse(sessionStorage.getItem(visitKey) || 'null') ?? undefined; } catch {}
  const now = Date.now();
  if (!visit || !Array.isArray(visit.events) || typeof visit.lastActivity !== 'number' || now - visit.lastActivity >= visitWindow) {
    visit = { lastActivity: now, events: [] };
  }
  visit.lastActivity = now;
  for (const name of new Set(['visit', event])) {
    if (visit.events.includes(name)) continue;
    visit.events.push(name);
    void fetch('/api/metrics', {
      method: 'POST',
      credentials: 'omit',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: name }),
    }).catch(() => {});
  }
  try { sessionStorage.setItem(visitKey, JSON.stringify(visit)); } catch {}
}

export { count as recordMetric };

function countPage() {
  const path = location.pathname;
  if (path === paths.contact) count('contact_view');
  else if (path === paths.scopeExample) count('scope_view');
  else if (path.startsWith(paths.projects) && path.split('/').filter(Boolean).length === 3) count('case_view');
  else count('visit');
}

countPage();
window.addEventListener('pageshow', event => { if (event.persisted) countPage(); });
document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest('a');
  if (link?.dataset.example) count('example_' + link.dataset.example);
  if (link?.href === site.zalo) count('zalo_click');
});
const form = document.querySelector('#project-form');
form?.addEventListener('input', () => count('contact_start'));
form?.addEventListener('zenwork:contact-sent', () => count('contact_sent'));
form?.addEventListener('zenwork:verification-error', () => count('contact_verification_error'));

const choice = document.querySelector<HTMLInputElement>('#metrics-choice');
const control = document.querySelector<HTMLElement>('#metrics-control');
const status = document.querySelector<HTMLElement>('#metrics-status');
if (choice && control && status) {
  choice.checked = optedIn();
  control.hidden = false;
  choice.addEventListener('change', () => {
    try {
      if (choice.checked) localStorage.setItem(consentKey, 'true');
      else localStorage.removeItem(consentKey);
    } catch {
      choice.checked = optedIn();
      status.textContent = t('Thiết bị chưa cho phép lưu lựa chọn.', 'This device did not allow the choice to be saved.');
      return;
    }
    if (choice.checked) countPage();
    status.textContent = choice.checked ? t('Đã bật chia sẻ thống kê.', 'Usage sharing is on.') : t('Đã tắt chia sẻ thống kê.', 'Usage sharing is off.');
  });
}
