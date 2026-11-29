type Event = 'solutions_view' | 'case_view' | 'partnership_view' | 'clarity_start' | 'clarity_complete' | 'template_download' | 'contact_start' | 'contact_sent';
const preference = 'zenwork:metrics';
const sentOnPage = new Set<Event>();

function allowed() {
  try { return localStorage.getItem(preference) === 'yes'; } catch { return false; }
}

export function recordMetric(event: Event) {
  if (sentOnPage.has(event) || !allowed()) return;
  sentOnPage.add(event);
  void fetch('/api/metrics', {
    method:'POST', headers:{'Content-Type':'application/json'}, credentials:'omit',
    body:JSON.stringify({event}), keepalive:true,
  }).catch(() => {});
}

const currentPath = location.pathname;
if (currentPath.startsWith('/vi/giai-phap/')) recordMetric('solutions_view');
if (/^\/vi\/du-an\/[^/]+\/$/.test(currentPath)) recordMetric('case_view');
if (currentPath === '/vi/dong-hanh/') recordMetric('partnership_view');

document.querySelector('#project-form')?.addEventListener('input',()=>recordMetric('contact_start'),{once:true});
document.querySelector('#clarity-app')?.addEventListener('change',()=>recordMetric('clarity_start'),{once:true});
document.querySelectorAll<HTMLAnchorElement>('a[download][href^="/tai-lieu/"]').forEach(link =>
  link.addEventListener('click',()=>recordMetric('template_download')));

const consent = document.querySelector<HTMLInputElement>('#metrics-choice');
const control = document.querySelector<HTMLElement>('#metrics-control');
const status = document.querySelector<HTMLElement>('#metrics-status');
if (consent && control && status) {
  consent.checked = allowed();
  control.hidden = false;
  consent.addEventListener('change',() => {
    try {
      if (consent.checked) localStorage.setItem(preference,'yes');
      else localStorage.removeItem(preference);
      status.textContent = consent.checked ? 'Đã bật chia sẻ lượt sử dụng.' : 'Đã tắt chia sẻ lượt sử dụng.';
    } catch {
      consent.checked = false;
      status.textContent = 'Trình duyệt chưa lưu được lựa chọn.';
    }
  });
}
