import { translate, type Language } from '../i18n/language';
// Biographical milestones selected from Kiều Mạnh’s public portfolio.

export function getJourney(lang: Language) {
  const t = translate(lang);
  const journey = [
    ['2017', t('Học từ công việc chăm sóc khách hàng', 'Learning from customer service'), t('Tại Công ty Giáo dục Tâm Khai Sáng, mình làm truyền thông trên mạng xã hội, tìm hiểu hoạt động doanh nghiệp và tự học thiết kế web.', 'At Tâm Khai Sáng Education, I worked on social media, learned how the business ran and taught myself web design.')],
    ['2018–2019', t('Tự viết những trang web đầu tiên', 'Writing my first web pages'), t('Mình học HTML, CSS và JavaScript để hiểu cách một ý tưởng trở thành giao diện người khác có thể sử dụng.', 'I studied HTML, CSS and JavaScript to see how an idea becomes an interface someone else can use.')],
    ['2020–2021', t('Kể chuyện bằng hình ảnh', 'Telling stories through images'), t('Năm 2020, FPT Polytechnic giới thiệu bài báo cáo thực tế bằng video mình thực hiện. Năm sau, mình hoàn thành các học phần Thiết kế đồ họa – Mỹ thuật đa phương tiện.', 'In 2020, FPT Polytechnic featured a video report I made. The following year, I finished coursework in Graphic Design and Multimedia Arts.')],
    ['2021–2022', 'Gieo mầm Tỉnh Thức', t('Mình làm nội dung về thiền, khởi xướng câu lạc bộ thực hành và tổ chức các hoạt động chia sẻ, trong đó có Zen Coach 101.', 'I made content about meditation, started a practice club and organized sharing sessions, including Zen Coach 101.')],
    ['2023–2024', t('Làm truyền thông giáo dục tại Đà Nẵng', 'Education communications in Da Nang'), t('Ở Tomoe English House, mình phụ trách truyền thông trên mạng xã hội cho một môi trường học tiếng Anh dành cho trẻ em.', 'At Tomoe English House, I ran social communications for a children\'s English learning program.')],
    [t('Tháng 11/2026', 'November 2026'), t('Bắt tay vào Zenwork', 'Starting Zenwork'), t('Mình bắt đầu từ những việc đang vướng trong Hương Thiền Nature. Từ đó, mình mở Zenwork để cùng các đội khác tìm việc cần gỡ, thử cách làm và đưa vào dùng.', 'I started with problems inside Hương Thiền Nature. Then I opened Zenwork to help other teams find what gets stuck, try a way forward and put it to work.')],
  ];
  return journey;
}
