import { normalizeSearch } from '../data/search';
import { getLanguage, translate } from '../i18n/language';
import { readStored, removeStored, storeValue } from './browser-storage';

interface ReadingState { saved?: boolean; read?: boolean; track?: boolean; position?: number; }
const t = translate(getLanguage(document.documentElement.lang));
const key = (id: string) => 'zenwork:reading:v1:' + id;
const stateOf = (id: string): ReadingState => {
  const value = readStored('localStorage', key(id));
  return value && typeof value === 'object' ? value as ReadingState : {};
};
const save = (id: string, data: Partial<ReadingState>) =>
  storeValue('localStorage', key(id), { ...stateOf(id), ...data });

const library = document.querySelector<HTMLElement>('[data-learning-library]');
const libraryStatus = library?.querySelector<HTMLElement>('[data-library-status]');
const query = library?.querySelector<HTMLInputElement>('[data-library-query]');
const pathFilter = library?.querySelector<HTMLSelectElement>('[data-library-path]');
const stateFilter = library?.querySelector<HTMLSelectElement>('[data-library-state]');
const groups = [...(library?.querySelectorAll<HTMLElement>('[data-reading-group]') ?? [])];

function filter() {
  const terms = normalizeSearch(query?.value ?? '').split(/\s+/).filter(Boolean);
  const path = pathFilter?.value || '';
  const state = stateFilter?.value || '';
  let count = 0;
  for (const group of groups) {
    let visible = false;
    for (const entry of group.querySelectorAll<HTMLElement>('[data-journal-id]')) {
      const info = stateOf(entry.dataset.journalId ?? '');
      const label = normalizeSearch(entry.dataset.journalSearch ?? '');
      entry.hidden = Boolean(path && group.dataset.readingGroup !== path) ||
        !terms.every(term => label.includes(term)) ||
        (state === 'saved' && !info.saved) || (state === 'read' && !info.read) ||
        (state === 'unread' && Boolean(info.read));
      if (!entry.hidden) { visible = true; count += 1; }
    }
    group.hidden = !visible;
  }
  if (libraryStatus) libraryStatus.textContent = count
    ? t('Số bài tìm thấy · ', 'Entries found · ') + count
    : t('Chưa có bài phù hợp. Hãy đổi từ khóa hoặc bộ lọc.', 'No entries match. Try a different term or filter.');
}

library?.querySelector<HTMLElement>('[data-library-filters]')?.removeAttribute('hidden');
query?.addEventListener('input', filter);
pathFilter?.addEventListener('change', filter);
stateFilter?.addEventListener('change', filter);

const reader = document.querySelector<HTMLElement>('[data-journal-reader]');
const readerId = reader?.dataset.journalReader;
const readerStatus = reader?.querySelector<HTMLElement>('[data-reader-status]');
function errorMessage(element?: HTMLElement | null) {
  if (element) element.textContent = t('Thiết bị chưa cho phép lưu lựa chọn.', 'This device did not allow the choice to be saved.');
}

function updateBookmark(button: HTMLButtonElement) {
  const saved = Boolean(stateOf(button.dataset.bookmark ?? '').saved);
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? t('Đã lưu bài', 'Bookmarked') : t('Lưu bài', 'Bookmark');
}
const bookmarkButtons = [...document.querySelectorAll<HTMLButtonElement>('[data-bookmark]')];
for (const button of bookmarkButtons) {
  const id = button.dataset.bookmark;
  if (!id) continue;
  updateBookmark(button);
  button.hidden = false;
  button.addEventListener('click', () => {
    if (!save(id, { saved: !stateOf(id).saved })) { errorMessage(readerStatus ?? libraryStatus); return; }
    updateBookmark(button);
    if (library) filter();
  });
}

if (reader && readerId) {
  const id = readerId;
  const controls = reader.querySelector<HTMLElement>('[data-reader-controls]');
  const content = reader.querySelector<HTMLElement>('[data-reading-text]');
  const read = reader.querySelector<HTMLButtonElement>('[data-reader-read]');
  const track = reader.querySelector<HTMLButtonElement>('[data-reader-track]');
  const resume = reader.querySelector<HTMLButtonElement>('[data-reader-resume]');
  const progress = reader.querySelector<HTMLProgressElement>('[data-reader-progress]');
  const share = reader.querySelector<HTMLButtonElement>('[data-reader-share]');
  let frame = 0;
  const scheduleProgress = () => {
    if (frame || !progress || !content) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const { top, height } = content.getBoundingClientRect();
      progress.value = Math.round(100 * Math.min(1, Math.max(0, (innerHeight - top) / Math.max(1, height))));
      progress.hidden = false;
    });
  };
  addEventListener('scroll', scheduleProgress, { passive: true });
  addEventListener('resize', scheduleProgress);
  scheduleProgress();
  share?.addEventListener('click', async () => {
    const url = share.dataset.shareUrl;
    if (!url) return;
    try {
      if (navigator.share) {
        await navigator.share({ url, title: document.title });
        return;
      }
      await navigator.clipboard.writeText(url);
      if (readerStatus) readerStatus.textContent = t('Đã sao chép liên kết.', 'Link copied.');
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      if (readerStatus) readerStatus.textContent = t('Liên kết bài viết ', 'Article link ') + url;
    }
  });
  let timer: ReturnType<typeof setTimeout> | undefined;
  const refresh = () => {
    const current = stateOf(id);
    read?.setAttribute('aria-pressed', String(Boolean(current.read)));
    if (read) read.textContent = current.read ? t('Đã đánh dấu đọc', 'Marked as read') : t('Đánh dấu đã đọc', 'Mark as read');
    track?.setAttribute('aria-pressed', String(Boolean(current.track)));
    if (track) track.textContent = current.track ? t('Dừng ghi nhớ chỗ đọc', 'Stop saving position') : t('Ghi nhớ chỗ đọc', 'Remember reading position');
    if (resume) resume.hidden = !(current.track && Number(current.position) > .01);
  };
  function snapshot() {
    if (!content || !stateOf(id).track) return;
    const area = content.getBoundingClientRect();
    const progress = (100 - area.top) / area.height;
    if (Number.isFinite(progress) && progress > 0 && progress <= 1) save(id, { position: Math.round(progress * 1000) / 1000 });
  }
  read?.addEventListener('click', () => {
    if (save(id, { read: !stateOf(id).read })) refresh();
    else errorMessage(readerStatus);
  });
  track?.addEventListener('click', () => {
    const current = stateOf(id);
    const updated = current.track ? { ...current, track: false, position: undefined } : { ...current, track: true };
    const saved = updated.saved || updated.read || updated.track ? storeValue('localStorage', key(id), updated) : removeStored('localStorage', key(id));
    if (saved) { snapshot(); refresh(); }
    else errorMessage(readerStatus);
  });
  resume?.addEventListener('click', () => {
    const position = Number(stateOf(id).position);
    if (!content || !Number.isFinite(position) || position <= 0 || position > 1) return;
    const area = content.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + area.top + area.height * position - 100, behavior: 'auto' });
  });
  window.addEventListener('scroll', () => {
    if (timer !== undefined) return;
    timer = setTimeout(() => { timer = undefined; snapshot(); }, 450);
  }, { passive: true });
  window.addEventListener('pagehide', snapshot);
  if (controls) controls.hidden = false;
  refresh();
}
window.addEventListener('pageshow', event => {
  if (!event.persisted) return;
  bookmarkButtons.forEach(updateBookmark);
  if (library) filter();
});
if (library) filter();
