import { getLanguage, translate } from '../i18n/language';
import { loadTurnstile } from './turnstile';

const lang = getLanguage(document.documentElement.lang);
const t = translate(lang);

interface Comment {
  id: string;
  name: string;
  body: string;
  created_at: number;
  approved_at: number | null;
  reply: string | null;
}

const section = document.querySelector<HTMLElement>('#binh-luan');
if (section?.dataset.article) {
  const article = section.dataset.article;
  const list = document.querySelector<HTMLElement>('#public-comments')!;
  const listStatus = document.querySelector<HTMLElement>('#comment-list-status')!;
  const more = document.querySelector<HTMLButtonElement>('#comments-more')!;
  const compose = document.querySelector<HTMLDetailsElement>('#comment-compose')!;
  const form = document.querySelector<HTMLFormElement>('#article-comment-form')!;
  const status = document.querySelector<HTMLElement>('#comment-submit-status')!;
  const challenge = document.querySelector<HTMLElement>('#comment-verify')!;
  const submit = form.querySelector<HTMLButtonElement>('button')!;
  const dateLabel = new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-GB', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' });
  let siteKey: string | null = null;
  let next: string | number | null = null;
  let loadVersion = 0;

  function node<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string) {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function commentCard(comment: Comment, isPublic = false) {
    const card = node('article');
    card.className = 'published-comment';
    if (isPublic) card.id = 'binh-luan-' + comment.id;
    const date = node('time', dateLabel.format(comment.created_at));
    date.dateTime = new Date(comment.created_at).toISOString();
    card.append(node('strong', comment.name), date, node('p', comment.body));
    if (comment.reply) {
      const reply = node('div');
      reply.className = 'comment-reply';
      reply.append(node('strong', 'Zenwork'), node('p', comment.reply));
      card.append(reply);
    }
    return card;
  }

  async function refreshComments(cursor: string | number | null = null) {
    const currentLoad = ++loadVersion;
    const params = new URLSearchParams({ article });
    if (typeof cursor === 'string') params.set('cursor', cursor);
    if (typeof cursor === 'number') params.set('offset', String(cursor));
    more.disabled = true;
    try {
      const response = await fetch('/api/comments?' + params,
        { signal: AbortSignal.timeout(9000) });
      if (!response.ok) throw new Error('Comments unavailable');
      const payload: { comments: Comment[]; next: number | null; nextCursor?: string | null; siteKey: string | null } = await response.json();
      if (currentLoad !== loadVersion) return;
      if (cursor === null) list.replaceChildren();
      for (const comment of payload.comments) {
        if (!document.getElementById('binh-luan-' + comment.id)) list.append(commentCard(comment, true));
      }
      siteKey = payload.siteKey;
      compose.hidden = !siteKey;
      next = payload.nextCursor ?? payload.next ?? null;
      more.hidden = next === null;
      listStatus.textContent = list.children.length ? '' : t('Chưa có bình luận công khai.', 'There are no published comments yet.');
      delete listStatus.dataset.error;
    } catch {
      if (currentLoad !== loadVersion) return;
      listStatus.dataset.error = '';
      listStatus.textContent = t('Chưa mở được bình luận. Bạn có thể tải lại trang.', 'Comments couldn\'t load. You can reload the page to try again.');
    } finally {
      if (currentLoad === loadVersion) more.disabled = false;
    }
  }

  async function post(path: string, data: Record<string, string>) {
    const response = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, article }),
      signal: AbortSignal.timeout(22000),
    });
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
  }

  more.addEventListener('click', () => { if (next !== null) void refreshComments(next); });

  let widgetStarted = false;
  compose.addEventListener('toggle', async () => {
    if (!compose.open || !siteKey || widgetStarted) return;
    widgetStarted = true;
    status.textContent = t('Mình đang chuẩn bị xác minh lượt gửi.', 'Getting verification ready.');
    try {
      const widget = await loadTurnstile();
      let token = '';
      let busy = false;
      let submission: { name: string; body: string; requestId: string } | undefined;
      const waitingText = status.textContent;
      const id = widget.render(challenge, {
        sitekey: siteKey,
        action: 'comment',
        language: lang,
        size: challenge.clientWidth < 305 ? 'compact' : 'flexible',
        appearance: 'interaction-only',
        callback(value) {
          token = value;
          submit.disabled = busy;
          if (status.textContent === waitingText) status.textContent = '';
        },
        'expired-callback'() { token = ''; submit.disabled = true; },
        'error-callback'() {
          token = '';
          submit.disabled = true;
          status.textContent = t('Chưa xác minh được. Bạn có thể tải lại trang để thử.', 'Verification didn\'t go through. Reload the page to try again.');
        },
      });
      form.addEventListener('submit', async event => {
        event.preventDefault();
        if (busy || !token) return;
        const values = new FormData(form);
        const name = String(values.get('name') ?? '').trim();
        const body = String(values.get('body') ?? '').trim();
        if (!name || body.length < 3) {
          status.textContent = t('Bạn điền tên hiển thị và viết ít nhất 3 ký tự nhé.', 'Enter a display name and write at least 3 characters.');
          return;
        }
        if (submission?.name !== name || submission?.body !== body) {
          submission = { name, body, requestId: crypto.randomUUID() };
        }
        busy = true;
        submit.disabled = true;
        status.textContent = t('Đang gửi bình luận…', 'Sending your comment…');
        try {
          await post('/api/comments', { ...submission, token });
          const current = new FormData(form);
          if (String(current.get('name') ?? '').trim() === name && String(current.get('body') ?? '').trim() === body) {
            form.reset();
          }
          submission = undefined;
          delete status.dataset.error;
          status.textContent = t('Mình đã nhận lời bạn viết. Bình luận sẽ hiện sau khi được duyệt.', 'I\'ve received your comment. It will appear after I\'ve reviewed it.');
        } catch (error) {
          status.dataset.error = '';
          status.textContent = error instanceof Error && error.message === '410'
            ? t('Mình chưa xác nhận được lượt gửi này. Bạn có thể nhắn Zenwork để hỏi. Bình luận vẫn còn trong mẫu.', 'I couldn\'t confirm this submission. Contact Zenwork to check it. Your comment is still in the form.')
            : t('Chưa gửi được. Lời bạn viết vẫn ở đây để thử lại.', 'It didn\'t go through. Your comment is still here so you can try again.');
        } finally {
          busy = false;
          token = '';
          widget.reset(id);
        }
      });
    } catch {
      widgetStarted = false;
      status.textContent = t('Chưa mở được phần xác minh. Bạn đóng rồi mở lại ô bình luận nhé.', 'Verification couldn\'t load. Close and reopen the comment form to try again.');
    }
  });

  // Email links carry the capability in the fragment, which never goes to the static host.
  const hash = new URLSearchParams(location.hash.slice(1));
  const credential = hash.get('kiem-duyet')?.match(/^([a-f0-9-]{36})\.([a-f0-9]{64})$/);
  const action = hash.get('viec');
  if (credential || location.hash.startsWith('#binh-luan') || typeof IntersectionObserver === 'undefined') {
    void refreshComments();
  } else {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      void refreshComments();
    }, { rootMargin: '640px 0px' });
    observer.observe(section);
  }
  if (credential && (action === 'approve' || action === 'delete' || action === 'reply')) {
    history.replaceState(null, '', location.pathname + location.search + '#binh-luan');
    const [, id, token] = credential;
    const admin = document.querySelector<HTMLElement>('#comment-admin')!;
    const adminTitle = document.querySelector<HTMLElement>('#comment-admin-title')!;
    const adminStatus = document.querySelector<HTMLElement>('#comment-admin-status')!;
    const preview = document.querySelector<HTMLElement>('#comment-admin-preview')!;
    const confirmation = document.querySelector<HTMLFormElement>('#comment-admin-form')!;
    const instruction = document.querySelector<HTMLElement>('#comment-admin-instruction')!;
    const replyField = document.querySelector<HTMLElement>('#comment-reply-field')!;
    const reply = replyField.querySelector<HTMLTextAreaElement>('textarea')!;
    const confirmButton = confirmation.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    const cancel = document.querySelector<HTMLButtonElement>('#comment-admin-cancel')!;
    const request = (operation: string, text = '') =>
      post('/api/comments/moderate', { id, token, action: operation, reply: text });
    admin.hidden = false;
    adminTitle.focus({ preventScroll: true });
    admin.scrollIntoView({ block: 'start' });
    adminStatus.textContent = t('Đang kiểm tra liên kết từ email…', 'Checking the email link…');
    cancel.addEventListener('click', () => {
      admin.hidden = true;
      document.querySelector<HTMLElement>('#comments-title')?.scrollIntoView({ block: 'start' });
      compose.querySelector('summary')?.focus({ preventScroll: true });
    });
    void request('inspect').then(({ comment }: { comment: Comment }) => {
      preview.replaceChildren(commentCard(comment));
      adminStatus.textContent = comment.approved_at ? t('Bình luận đã hiện công khai.', 'This comment is public.') : t('Bình luận đang chờ duyệt.', 'This comment is awaiting review.');
      instruction.textContent = {
        approve: t('Duyệt để tên và bình luận xuất hiện dưới bài viết.', 'Approve to publish the name and comment under this entry.'),
        delete: t('Xác nhận xóa vĩnh viễn bình luận này cùng phản hồi của Zenwork nếu có.', 'Confirm that you want to permanently delete this comment and any reply.'),
        reply: comment.approved_at ? t('Lưu để phản hồi xuất hiện dưới bình luận.', 'Save to publish the reply.') : t('Lưu để công khai cả bình luận và phản hồi của bạn.', 'Save to publish both the comment and your reply.'),
      }[action];
      adminTitle.textContent = { approve: t('Duyệt bình luận', 'Approve comment'), delete: t('Xóa bình luận', 'Delete comment'), reply: t('Phản hồi từ Zenwork', 'Reply as Zenwork') }[action];
      confirmButton.textContent = { approve: t('Duyệt và công khai', 'Approve and publish'), delete: t('Xác nhận xóa', 'Confirm deletion'), reply: t('Đăng phản hồi', 'Publish reply') }[action];
      replyField.hidden = action !== 'reply';
      reply.required = action === 'reply';
      if (action === 'reply') reply.value = comment.reply ?? '';
      confirmation.hidden = false;
      confirmation.addEventListener('submit', async event => {
        event.preventDefault();
        if (confirmButton.disabled) return;
        confirmButton.disabled = true;
        try {
          await request(action, reply.value);
          delete adminStatus.dataset.error;
          adminStatus.textContent = {
            approve: t('Bình luận đã được duyệt.', 'Comment approved and published.'), delete: t('Đã xóa bình luận.', 'Comment deleted.'), reply: t('Đã đăng phản hồi của Zenwork.', 'Zenwork\'s reply is public.'),
          }[action];
          confirmation.hidden = true;
          preview.replaceChildren();
          adminTitle.focus({ preventScroll: true });
          await refreshComments();
        } catch (error) {
          adminStatus.dataset.error = '';
          adminStatus.textContent = error instanceof Error && error.message === '404'
            ? t('Liên kết đã hết hạn hoặc bình luận đã bị xóa.', 'The link expired or the comment was deleted.')
            : t('Chưa lưu được. Bạn thử lại nhé.', 'That couldn\'t be saved. Try again.');
        } finally {
          confirmButton.disabled = false;
        }
      });
    }).catch(error => {
      adminStatus.dataset.error = '';
      adminStatus.textContent = error instanceof Error && error.message === '404'
        ? t('Liên kết đã hết hạn hoặc bình luận đã bị xóa.', 'The link expired or the comment was deleted.')
        : t('Chưa xác minh được liên kết. Bạn mở lại từ email để thử nhé.', 'I couldn\'t verify the link. Open it again from the email to retry.');
    });
  }
}
