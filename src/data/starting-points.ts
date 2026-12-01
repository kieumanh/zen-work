import { translate, type Language } from '../i18n/language';

export function getStartingPoints(lang: Language) {
  const t = translate(lang);
  return [
    {
      id: 'priorities',
      icon: 'compass',
      project: 'huong-thien-nature',
      title: t('Có nhiều ý tưởng, chưa biết làm gì trước', 'Lots of ideas, no clear first step'),
      detail: t('Việc nào cũng có vẻ cần. Ngân sách và thời gian thì có hạn.', 'Everything feels worth doing. There’s only so much time and money.'),
      link: t('Xem cách chọn lối vào cho Hương Thiền Nature', 'See how Hương Thiền Nature chose where to start'),
    },
    {
      id: 'waiting',
      icon: 'layers',
      project: 'kanban-zen-studio',
      title: t('Công việc hay bị chậm vì chờ nhau', 'Work gets stuck waiting for someone'),
      detail: t('Việc đã giao nhưng mọi người vẫn phải nhắn hỏi ai đang làm, ai duyệt và khi nào xong.', 'A task is already assigned, yet people still have to ask who’s doing it, who signs off and when it’ll be done.'),
      link: t('Xem cách theo dõi công việc bằng Kanban', 'See how Kanban keeps work visible'),
    },
    {
      id: 'questions',
      icon: 'eye',
      project: 'hoc-thien-da-nang',
      title: t('Khách cứ hỏi đi hỏi lại', 'Customers keep asking the same questions'),
      detail: t('Giá, lịch và cách đăng ký nằm rải rác. Khách muốn tìm nhanh vẫn phải nhắn hỏi.', 'Pricing, schedules and sign-up instructions are scattered. Customers still have to send a message for a quick answer.'),
      link: t('Xem cách Học Thiền Đà Nẵng đón người mới', 'See how Học Thiền Đà Nẵng guides newcomers'),
    },
    {
      id: 'manual-entry',
      icon: 'network',
      project: 'so-no-an-tam',
      title: t('Có nhiều công cụ, vẫn phải nhập tay', 'Plenty of tools, still typing things twice'),
      detail: t('Một đơn hàng phải ghi ở vài nơi. Quên cập nhật một chỗ là số liệu lệch nhau.', 'You enter one order in several places. Miss one, and the numbers no longer match.'),
      link: t('Xem cách Sổ Nợ An Tâm gom dữ liệu vào một chỗ', 'See how Sổ Nợ An Tâm keeps records in one place'),
    },
    {
      id: 'website',
      icon: 'spark',
      project: 'gui-yeu-thuong-vao-dat',
      title: t('Muốn làm website, chưa rõ cần những gì', 'You want a website and aren’t sure what it needs'),
      detail: t('Khó biết nên đưa gì lên trước, tốn bao nhiêu và ai sẽ cập nhật sau khi bàn giao.', 'It’s hard to know what to publish first, what it will cost and who will update it after handover.'),
      link: t('Xem website nông trại Lê Lam Sơn', 'See how the Lê Lam Sơn farm website came together'),
    },
    {
      id: 'content',
      icon: 'leaf',
      project: 'huong-thien-nature',
      title: t('Đăng bài đều, khách vẫn ít quay lại', 'You post regularly, but few customers return'),
      detail: t('Khách đọc xong chưa biết nên làm gì tiếp. Đội ngũ cũng khó theo dõi ai đã hỏi và ai cần được trả lời.', 'Readers finish a post and don’t know what to do next. The team also has trouble tracking who still needs a reply.'),
      link: t('Xem lối đi từ bài viết đến buổi thực hành', 'See the path from an article to a practice session'),
    },
  ] as const;
}
