import { paths } from './site';

export const ecosystemPillars = [
  {
    id: 'thuong-hieu', label: 'Thương hiệu', title: 'Thương hiệu & website', icon: 'spark',
    purpose: 'Giúp người mới hiểu Zenwork giải bài toán gì, cách làm việc ra sao và khi nào nên tìm đến.',
    priority: 'Nói rõ mình giúp ai, cập nhật hồ sơ năng lực và giữ một lối liên hệ dễ tìm từ mọi trang.',
    href: paths.brand, link: 'Xem nhận diện Zenwork',
  },
  {
    id: 'tiep-nhan', label: 'Tiếp nhận', title: 'Tiếp nhận dự án', icon: 'message',
    purpose: 'Biến một lời nhắn ban đầu thành cuộc trao đổi có bối cảnh và mục tiêu cụ thể.',
    priority: 'Dùng câu hỏi ngắn về việc đang vướng, người chịu ảnh hưởng và kết quả mong muốn. Cùng khách xác định bước khảo sát phù hợp.',
    href: paths.contact, link: 'Trao đổi nhu cầu',
  },
  {
    id: 'phuong-phap', label: 'Phương pháp', title: 'Phương pháp triển khai', icon: 'compass',
    purpose: 'Tạo một cách làm chung để đội ngũ đi từ quan sát vấn đề đến thử, đo và bàn giao giải pháp.',
    priority: 'Chuẩn bị câu hỏi dùng chung, tiêu chí chọn công cụ, kế hoạch thử và tài liệu tiếp quản để dùng lại qua nhiều dự án.',
    href: paths.method, link: 'Xem phương pháp',
  },
  {
    id: 'du-an', label: 'Dự án', title: 'Dự án & kiểm chứng', icon: 'check',
    purpose: 'Cho người đọc thấy một giải pháp đã được xây trong điều kiện nào và đội ngũ đã học được gì.',
    priority: 'Mỗi hồ sơ cần nêu điểm xuất phát, quyết định chính, phạm vi thử, kết quả quan sát được và điều còn chưa biết.',
    href: paths.projects, link: 'Xem hồ sơ dự án',
  },
  {
    id: 'tri-thuc', label: 'Tri thức', title: 'Tri thức & truyền thông', icon: 'leaf',
    purpose: 'Đưa bài học từ công việc vào những tài liệu một đội khác có thể hiểu, thử và điều chỉnh.',
    priority: 'Chuyển bài học thành bài Góc nhìn hoặc cẩm nang có ví dụ. Chia sẻ qua kênh phù hợp và dẫn người đọc tới mẫu thực hành hoặc hồ sơ liên quan.',
    href: paths.insights, link: 'Đọc Góc nhìn',
  },
  {
    id: 'dong-hanh', label: 'Đồng hành', title: 'Đồng hành & cải tiến', icon: 'waves',
    purpose: 'Giúp năng lực vận hành ở lại với đội ngũ sau khi giải pháp được bàn giao.',
    priority: 'Thống nhất người phụ trách, hướng dẫn xử lý tình huống thường gặp và lịch xem lại kết quả sau một chu kỳ sử dụng.',
    href: paths.partnership, link: 'Tìm hiểu cách đồng hành',
  },
  {
    id: 'doi-tac', label: 'Đối tác', title: 'Mạng lưới đối tác', icon: 'network',
    purpose: 'Kết nối đội ngũ phù hợp khi bài toán cần thêm năng lực phát triển, vận hành hoặc chuyên môn ngành.',
    priority: 'Xây từ các lần cộng tác có phạm vi, vai trò và trách nhiệm rõ ràng. Ưu tiên chia sẻ bài học có thể dùng chung trong hệ sinh thái.',
    href: paths.partnership + '#hoi-dap', link: 'Xem câu hỏi về hợp tác',
  },
] as const;

export const ecosystemPriorities = [
  ['Làm chắc nền tảng', 'Website, tiếp nhận dự án và phương pháp dùng chung.'],
  ['Ghi lại việc đã làm', 'Xây hồ sơ dự án từ thực tế, rồi chuyển bài học thành nội dung hữu ích.'],
  ['Giữ điều có ích', 'Hẹn lúc xem lại sau bàn giao và mở rộng hợp tác theo nhu cầu thực.'],
] as const;
