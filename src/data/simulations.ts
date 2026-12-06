import { translate, type Language } from '../i18n/language';

export function getSimulations(lang: Language) {
  const t = translate(lang);
  return [
    {
      id: 'du-lieu', title: t('Dữ liệu phân tán', 'Scattered data'),
      before: [t('Nhận thông tin qua Zalo và email', 'Receive details through chat and email'), t('Chép vào Excel và sổ', 'Copy them into spreadsheets and notebooks'), t('Tìm bản mới nhất để đối chiếu', 'Look for the latest version to reconcile')],
      after: [t('Chọn một nguồn gốc', 'Choose an authoritative source'), t('Ghi một lần với quyền sửa rõ', 'Record once with clear edit rights'), t('Đồng bộ nơi cần đọc', 'Sync the places that need to read it'), t('Người nhận tự kiểm tra bản mới', 'Let the receiver verify the latest version')],
      check: t('Thử cùng một loại đơn. Ghi lại số lần nhập và ai có thể sửa sai.', 'Try the same type of order. Record how often someone enters it and who can correct a mistake.'),
    },
    {
      id: 'khach-hang', title: t('Hành trình khách hàng', 'Customer journey'),
      before: [t('Khách nghe tới dịch vụ', 'A customer hears about the service'), t('Thiếu thông tin để chọn', 'They cannot find what they need to decide'), t('Phải nhắn hỏi lại hoặc rời đi', 'They ask again or leave')],
      after: [t('Khám phá và tìm hiểu', 'Discover and explore'), t('Kiểm chứng để tin tưởng', 'Find evidence to build trust'), t('Liên hệ và sử dụng', 'Get in touch and use the service'), t('Gửi phản hồi sau khi dùng', 'Give feedback after using it')],
      check: t('Nhờ một người mới tìm giá, điều kiện và nơi gửi câu hỏi. Ghi chỗ họ dừng.', 'Ask a newcomer to find price, conditions and where to ask a question. Note where they stop.'),
    },
    {
      id: 'cong-viec', title: t('Quản lý công việc', 'Managing work'),
      before: [t('Nhận việc ở nhiều chỗ', 'Receive tasks in several places'), t('Chờ ai đó nhận trách nhiệm', 'Wait for someone to take ownership'), t('Hỏi lại tiến độ', 'Ask for progress again')],
      after: [t('Ghi nhiệm vụ và đầu ra', 'Record task and deliverable'), t('Gắn người phụ trách', 'Assign an owner'), t('Đặt mốc và xem tiến độ', 'Set a date and check progress'), t('Nghiệm thu và bàn giao', 'Accept and hand it over')],
      check: t('Chọn một việc. Kiểm tra người nhận biết đầu ra và mốc chốt ở đâu.', 'Choose one task. Check that the receiver can find the expected output and due date.'),
    },
    {
      id: 'ai', title: t('AI hỗ trợ việc lặp lại', 'AI for repetitive work'),
      before: [t('Người làm gom thông tin', 'Someone gathers information'), t('Viết lại cùng một cấu trúc', 'They repeat the same format'), t('Gửi bản đã soát', 'They send the checked result')],
      after: [t('Chuẩn bị dữ liệu có quyền dùng', 'Prepare inputs you are allowed to use'), t('AI hỗ trợ bản nháp', 'Use AI to help with a draft'), t('Con người kiểm tra và sửa', 'A person checks and edits it'), t('Hoàn thiện và ghi phản hồi', 'Finish the output and record feedback')],
      check: t('So bản nháp với nguồn. Ghi lỗi còn sót và thời gian người kiểm tra phải bỏ ra.', 'Compare the draft to the source. Record missed errors and the time the reviewer spends.'),
    },
    {
      id: 'thuong-hieu', title: t('Hệ sinh thái thương hiệu', 'Brand ecosystem'),
      before: [t('Mỗi kênh giới thiệu một cách', 'Each channel presents the offer differently'), t('Thông tin và chăm sóc rời rạc', 'Information and customer care are disconnected'), t('Góp ý ít được dùng để sửa', 'Feedback rarely leads to a change')],
      after: [t('Chốt giá trị và cách nói', 'Agree on the value and message'), t('Nối nội dung với trải nghiệm', 'Connect content to the experience'), t('Chăm sóc và xây cộng đồng', 'Follow up and build community'), t('Dùng phản hồi để cải tiến', 'Improve the work using feedback')],
      check: t('Đối chiếu một lời hứa trên website với trải nghiệm sau khi khách liên hệ.', 'Compare one promise on the website with what a customer experiences after getting in touch.'),
    },
    {
      id: 'frontend-backend', title: t('Frontend và backend phối hợp', 'Frontend and backend working together'),
      before: [t('Người dùng điền thông tin', 'A person enters information'), t('Dữ liệu thiếu được phát hiện muộn', 'A missing field is discovered late'), t('Người dùng cần nhập lại', 'They have to enter it again')],
      after: [t('Frontend hướng dẫn để người dùng điền', 'The frontend guides the person through the form'), t('Backend kiểm tra dữ liệu và quyền', 'The backend checks data and permissions'), t('Hệ thống trả kết quả rõ', 'The system returns a clear result'), t('Người dùng biết việc đã xong hay cần sửa', 'The person knows whether the task is done or needs fixing')],
      check: t('Mạnh thiết kế lối thao tác. Hương kiểm tra dữ liệu và phần xử lý. Hai người thử cả lượt đúng lẫn lượt thiếu thông tin.', 'Mạnh designs the interaction. Hương checks the data and processing. Both test a valid attempt and an attempt with missing information.'),
    },
  ];
}
