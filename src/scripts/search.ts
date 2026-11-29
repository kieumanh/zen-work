import { findMatches, type SearchEntry } from '../data/search';
const input = document.querySelector<HTMLInputElement>('#site-search');
const ui = document.querySelector<HTMLElement>('#site-search-ui');
const list = document.querySelector('#search-results');
const status = document.querySelector('#search-status');
if (input && ui && list && status) {
  ui.hidden = false;
  let pending: Promise<SearchEntry[]> | undefined;
  let generation = 0;
  const search = async () => {
    const query = input.value.trim();
    const current = ++generation;
    list.replaceChildren();
    if (!query) {
      status.textContent = 'Nhập vài từ để bắt đầu.';
      return;
    }
    try {
      pending ??= fetch('/tim-kiem.json').then(response => {
        if (!response.ok) throw new Error('Index unavailable');
        return response.json() as Promise<SearchEntry[]>;
      });
      const entries = await pending;
      if (current !== generation) return;
      const matches = findMatches(entries, query);
      status.textContent = matches.length > 0 ? 'Tìm thấy ' + matches.length + ' nội dung.' : 'Chưa tìm thấy nội dung phù hợp. Thử bớt một từ.';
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
      if (matches.length > 24) status.textContent += ' Nhập thêm từ để thu hẹp kết quả.';
    } catch {
      pending = undefined;
      if (current === generation) status.textContent = 'Chưa tải được nội dung tìm kiếm. Hãy thử lại hoặc chọn một mục bên dưới.';
    }
  };
  input.value = new URLSearchParams(location.search).get('q')?.slice(0,100) ?? '';
  input.addEventListener('input', () => void search());
  if (input.value) void search();
}
