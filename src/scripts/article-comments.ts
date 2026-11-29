import { loadTurnstile } from './turnstile';

interface Comment {
  id: string;
  name: string;
  body: string;
  created_at: number;
  approved_at: number | null;
  reply: string | null;
}

const slug = document.querySelector<HTMLElement>('#binh-luan')?.dataset.article;
if (slug) {
  const article = slug;
  const list = document.querySelector<HTMLElement>('#public-comments')!;
  const listStatus = document.querySelector<HTMLElement>('#comment-list-status')!;
  const more = document.querySelector<HTMLButtonElement>('#comments-more')!;
  const compose = document.querySelector<HTMLDetailsElement>('#comment-compose')!;
  const form = document.querySelector<HTMLFormElement>('#article-comment-form')!;
  const status = document.querySelector<HTMLElement>('#comment-submit-status')!;
  const challenge = document.querySelector<HTMLElement>('#comment-verify')!;
  const submit = form.querySelector<HTMLButtonElement>('button')!;
  const dateLabel = new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' });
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
      listStatus.textContent = list.children.length ? '' : 'Chưa có bình luận được duyệt.';
      delete listStatus.dataset.error;
    } catch {
      if (currentLoad !== loadVersion) return;
      listStatus.dataset.error = '';
      listStatus.textContent = 'Chưa thể tải bình luận. Bạn có thể tải lại trang để thử lại.';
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
  void refreshComments();

  let widgetStarted = false;
  compose.addEventListener('toggle', async () => {
    if (!compose.open || !siteKey || widgetStarted) return;
    widgetStarted = true;
    status.textContent = 'Đang chuẩn bị xác minh lượt gửi.';
    try {
      const widget = await loadTurnstile();
      let token = '';
      let busy = false;
      let submission: { name: string; body: string; requestId: string } | undefined;
      const waitingText = status.textContent;
      const id = widget.render(challenge, {
        sitekey: siteKey,
        action: 'comment',
        language: 'vi',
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
          status.textContent = 'Chưa xác minh được lượt gửi. Hãy tải lại trang để thử lại.';
        },
      });
      form.addEventListener('submit', async event => {
        event.preventDefault();
        if (busy || !token) return;
        const values = new FormData(form);
        const name = String(values.get('name') ?? '').trim();
        const body = String(values.get('body') ?? '').trim();
        if (!name || body.length < 3) {
          status.textContent = 'Hãy điền tên hiển thị và ít nhất 3 ký tự cho bình luận.';
          return;
        }
        if (submission?.name !== name || submission?.body !== body) {
          submission = { name, body, requestId: crypto.randomUUID() };
        }
        busy = true;
        submit.disabled = true;
        status.textContent = 'Đang gửi bình luận…';
        try {
          await post('/api/comments', { ...submission, token });
          const current = new FormData(form);
          if (String(current.get('name') ?? '').trim() === name && String(current.get('body') ?? '').trim() === body) {
            form.reset();
          }
          submission = undefined;
          delete status.dataset.error;
          status.textContent = 'Mình đã nhận bình luận. Nội dung sẽ xuất hiện sau khi được duyệt.';
        } catch (error) {
          status.dataset.error = '';
          status.textContent = error instanceof Error && error.message === '410'
            ? 'Chưa xác nhận được bình luận này. Bạn có thể liên hệ Zenwork để kiểm tra. Nội dung vẫn còn trong biểu mẫu.'
            : 'Chưa gửi được bình luận. Nội dung vẫn còn trong biểu mẫu để bạn thử lại.';
        } finally {
          busy = false;
          token = '';
          widget.reset(id);
        }
      });
    } catch {
      widgetStarted = false;
      status.textContent = 'Chưa tải được xác minh. Hãy đóng rồi mở lại biểu mẫu để thử lại.';
    }
  });

  // Email links carry the capability in the fragment, which never goes to the static host.
  const hash = new URLSearchParams(location.hash.slice(1));
  const credential = hash.get('kiem-duyet')?.match(/^([a-f0-9-]{36})\.([a-f0-9]{64})$/);
  const action = hash.get('viec');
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
    adminStatus.textContent = 'Đang kiểm tra liên kết từ email…';
    cancel.addEventListener('click', () => {
      admin.hidden = true;
      document.querySelector<HTMLElement>('#comments-title')?.scrollIntoView({ block: 'start' });
      compose.querySelector('summary')?.focus({ preventScroll: true });
    });
    void request('inspect').then(({ comment }: { comment: Comment }) => {
      preview.replaceChildren(commentCard(comment));
      adminStatus.textContent = comment.approved_at ? 'Bình luận đang hiển thị công khai.' : 'Bình luận đang chờ duyệt.';
      instruction.textContent = {
        approve: 'Xác nhận duyệt để tên và nội dung xuất hiện dưới bài viết.',
        delete: 'Xác nhận xóa vĩnh viễn bình luận này cùng phản hồi của Zenwork nếu có.',
        reply: comment.approved_at ? 'Lưu để đăng phản hồi dưới bình luận.' : 'Lưu để công khai cả bình luận và phản hồi của bạn.',
      }[action];
      adminTitle.textContent = { approve: 'Duyệt bình luận', delete: 'Xóa bình luận', reply: 'Phản hồi với vai trò Zenwork' }[action];
      confirmButton.textContent = { approve: 'Duyệt và công khai', delete: 'Xác nhận xóa', reply: 'Đăng phản hồi' }[action];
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
            approve: 'Đã duyệt và công khai bình luận.', delete: 'Đã xóa bình luận.', reply: 'Đã đăng phản hồi của Zenwork.',
          }[action];
          confirmation.hidden = true;
          preview.replaceChildren();
          adminTitle.focus({ preventScroll: true });
          await refreshComments();
        } catch (error) {
          adminStatus.dataset.error = '';
          adminStatus.textContent = error instanceof Error && error.message === '404'
            ? 'Liên kết đã hết hạn hoặc bình luận đã bị xóa.'
            : 'Chưa lưu được thao tác. Hãy thử lại.';
        } finally {
          confirmButton.disabled = false;
        }
      });
    }).catch(error => {
      adminStatus.dataset.error = '';
      adminStatus.textContent = error instanceof Error && error.message === '404'
        ? 'Liên kết đã hết hạn hoặc bình luận đã bị xóa.'
        : 'Chưa xác minh được liên kết. Hãy mở lại từ email để thử lại.';
    });
  }
}
