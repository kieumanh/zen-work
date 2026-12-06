import { translate, type Language } from '../i18n/language';


export function getReadingPaths(lang: Language) {
  const t = translate(lang);
  const readingPaths = [
    {
      id: 'hieu-van-de',
      title: t('Tìm việc đang vướng', 'Finding what\'s stuck'),
      description: t('Mình nghe người trực tiếp làm và chọn một việc có thể nhìn thấy rõ trước khi tìm cách gỡ.', 'I listen to the people doing the work and start with one visible problem before looking for a fix.'),
    },
    {
      id: 'thu-giai-phap',
      title: t('Thử giải pháp', 'Trying a solution'),
      description: t('Mình chọn công cụ và phần đem thử bằng một việc có thể tự làm, quan sát và so sánh.', 'I choose tools and the trial scope around a task we can do, observe and compare.'),
    },
    {
      id: 'van-hanh-ban-giao',
      title: t('Đưa vào dùng và bàn giao', 'Using and handing over the work'),
      description: t('Mình ghi cách kiểm tra, ai phụ trách và người nhận cần tự làm được gì.', 'I record how to check the result, who\'s responsible and what the next person needs to do on their own.'),
    },
  ] as const;
  return readingPaths;
}

export const readingPathIds = getReadingPaths('vi').map(path => path.id);

export function getLearningPaths(lang: Language) {
  const t = translate(lang);
  return [
    { id: 'doanh-nghiep', title: t('Hiểu doanh nghiệp', 'Understand the business'), description: t('Định hướng, nguồn lực và cách hai người phối hợp.', 'Direction, resources and how two roles fit together.'), entries: ['doanh-nghiep-phat-trien-that-su-can-gi', 'hai-nguoi-cung-mot-cong-viec', 'tu-huong-di-den-viec-lam'] },
    { id: 'khach-hang', title: t('Hiểu khách hàng', 'Understand customers'), description: t('Nghe người dùng và nhìn lại trải nghiệm từ lần ghé đầu.', 'Listen to people and follow their experience from the first visit.'), entries: ['nghe-truoc-khi-thiet-ke', 'hoc-thien-da-nang-buoc-dau-cua-nguoi-moi', 'farm-gui-yeu-thuong-cau-chuyen-khu-vuon'] },
    { id: 'he-thong', title: t('Hiểu hệ thống', 'Understand systems'), description: t('Từ dữ liệu và phân công đến cách việc đi qua từng người.', 'Data, ownership and the handoffs that connect everyday work.'), entries: ['so-hoa-bot-viec', 'kanban-de-nhin-thay-diem-nghen', 'kanban-zen-studio-ngoai-bang-cong-viec', 'so-no-an-tam-doi-chieu-tung-ky'] },
    { id: 'cong-nghe', title: t('Hiểu công nghệ', 'Understand technology'), description: t('Chọn công cụ, tính chi phí lâu dài và kiểm tra đầu ra AI.', 'Choose tools, account for ongoing costs and review AI outputs.'), entries: ['chon-cong-nghe-phu-hop', 'chi-phi-sau-ban-giao', 'ai-co-nguoi-chiu-trach-nhiem'] },
    { id: 'phat-trien', title: t('Hiểu sự phát triển', 'Understand growth'), description: t('Xem lại giả định, đo kết quả và nối những việc đã làm.', 'Revisit assumptions, measure outcomes and connect what is already there.'), entries: ['do-gia-tri-sau-phat-hanh', 'kien-truc-noi-dung-he-sinh-thai', 'huong-thien-nature-loi-vao-he-sinh-thai', 'giu-ban-sac-khi-phat-trien', 'phat-trien-nhu-mot-he-sinh-thai'] },
    { id: 'creative-zen', title: 'Creative Zen', description: t('Chọn điều đáng làm và giúp người khác tự làm tiếp.', 'Choose what to build and make it possible for others to carry on.'), entries: ['dieu-dang-xay-trong-thoi-ai', 'ban-giao-de-doi-ngu-tu-van-hanh'] },
  ];
}
