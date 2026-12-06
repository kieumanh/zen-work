import { findMatches, type SearchEntry } from '../data/search';
import { languageOfPath, translate } from '../i18n/language';
const t = translate(languageOfPath(location.pathname));
const input = document.querySelector<HTMLInputElement>('#site-search');
const ui = document.querySelector<HTMLElement>('#site-search-ui');
const list = document.querySelector('#search-results');
const status = document.querySelector('#search-status');
if (input && ui && list && status) {
  ui.hidden = false;
  let pending: Promise<SearchEntry[]> | undefined;
  let generation = 0;
  const search = async () => {
    const query = input.value.trim().slice(0, 100);
    const current = ++generation;
    list.replaceChildren();
    if (!query) {
      status.textContent = t('Nhập vài từ để bắt đầu.', 'Enter a few words to begin.');
      return;
    }
    try {
      pending ??= fetch(t('/tim-kiem.json', '/en/search.json')).then(response => {
        if (!response.ok) throw new Error('Index unavailable');
        return response.json() as Promise<SearchEntry[]>;
      });
      const entries = await pending;
      if (current !== generation) return;
      const matches = findMatches(entries, query);
      status.textContent = matches.length > 0 ? t('Tìm thấy ', 'Results found ') + matches.length + t(' nội dung.', '.') : t('Chưa tìm thấy nội dung phù hợp. Thử bớt một từ.', 'No matches. Try fewer words.');
      for (const entry of matches.slice(0, 24)) {
        const item = document.createElement('li');
        const kind = document.createElement('small');
        kind.textContent = entry.kind;
        const link = document.createElement('a');
        link.href = entry.href;
        link.textContent = entry.title;
        const summary = document.createElement('p');
        summary.textContent = entry.summary;
        item.append(kind, link, summary);
        list.append(item);
      }
      if (matches.length > 24) status.textContent += t(' Nhập thêm từ để thu hẹp kết quả.', ' Add a term to narrow the results.');
    } catch {
      pending = undefined;
      if (current === generation) status.textContent = t('Chưa tải được nội dung tìm kiếm. Hãy thử lại hoặc chọn một mục bên dưới.', 'Search could not load. Try again or browse a section below.');
    }
  };
  input.value = new URLSearchParams(location.search).get('q')?.slice(0,100) ?? '';
  input.addEventListener('input', () => void search());
  if (input.value) void search();
}
