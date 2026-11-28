import { portfolioProjects } from './projects';

// Biographical milestones selected from Kiều Mạnh’s public portfolio.
export const journey = [
  ['2017', 'Học từ công việc chăm sóc khách hàng', 'Tại Công ty Giáo dục Tâm Khai Sáng, Mạnh làm truyền thông trên mạng xã hội, tìm hiểu hoạt động doanh nghiệp và tự học thiết kế web.'],
  ['2018–2019', 'Tự viết những trang web đầu tiên', 'Mạnh học HTML, CSS và JavaScript để hiểu cách một ý tưởng trở thành giao diện người khác có thể sử dụng.'],
  ['2020–2021', 'Kể chuyện bằng hình ảnh', 'Năm 2020, FPT Polytechnic giới thiệu bài báo cáo thực tế bằng video do Mạnh thực hiện. Năm sau, Mạnh hoàn thành các học phần Thiết kế đồ họa – Mỹ thuật đa phương tiện.'],
  ['2021–2022', 'Gieo mầm Tỉnh Thức', 'Mạnh làm nội dung về thiền, khởi xướng câu lạc bộ thực hành và tổ chức các hoạt động chia sẻ, trong đó có Zen Coach 101.'],
  ['2023–2024', 'Làm truyền thông giáo dục tại Đà Nẵng', 'Ở Tomoe English House, Mạnh phụ trách truyền thông trên mạng xã hội cho một môi trường học tiếng Anh dành cho trẻ em.'],
] as const;

export const projectJourney = [
  ...portfolioProjects.map(project => ({
    slug: project.slug, date: project.milestone.label, timestamp: project.milestone.date,
    title: project.name, description: project.introduction, milestone: project.milestone.note,
  })),
  {
    slug: 'zen-studio', date: '2026', timestamp: '2026', title: 'Zen Studio CMS',
    description: 'Công cụ để đội ngũ Hương Thiền Nature soạn, duyệt và xuất bản bài viết.',
    milestone: 'Giai đoạn phát triển công cụ biên tập cho hệ sinh thái.',
  },
  {
    slug: 'zenwork', date: 'Tháng 11/2026', timestamp: '2026-11', title: 'Zenwork.io.vn',
    description: 'Từ các bài toán trong hệ sinh thái Hương Thiền Nature, Mạnh phát triển studio hoạch định chiến lược, thiết kế giải pháp và tư vấn triển khai.',
    milestone: 'Website ra mắt ngày 28/11/2026.',
  },
];
