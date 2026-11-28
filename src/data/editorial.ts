export const experiments = [
  {
    title: 'Clear Flow chuyển động nhẹ', status: 'Tích hợp trong v1.0.0', icon: 'waves',
    question: 'Dòng chảy thị giác có thể gợi sự tĩnh lắng trong khi chữ vẫn là điểm đọc chính?',
    approach: 'Kết hợp nét SVG và lớp ảnh tĩnh. Điều chỉnh độ đậm của nét, nhịp chuyển động và thử ở chế độ giảm chuyển động.',
    evidence: 'Có thể dừng qua nút Chuyển động ở chân trang. Trình duyệt ưu tiên thiết lập giảm chuyển động của thiết bị.',
  },
  {
    title: 'Thiết kế quy trình trước công cụ', status: 'Giả thuyết nghiên cứu', icon: 'layers',
    question: 'Một nhóm nhỏ có thể giảm thao tác lặp lại bằng cách sửa một bước của quy trình?',
    approach: 'Đo một tác vụ trước thử nghiệm, đổi cách ghi hoặc bàn giao thông tin, rồi đo lại với cùng phạm vi.',
    evidence: 'Tiêu chí dự kiến gồm thời gian hoàn thành, số bước phải làm lại và ý kiến của người vận hành.',
  },
  {
    title: 'AI có nguồn đối chiếu', status: 'Giả thuyết nghiên cứu', icon: 'spark',
    question: 'Trợ lý nội bộ có giúp tìm tài liệu nhanh hơn khi người dùng kiểm tra được nguồn?',
    approach: 'Chọn tập tài liệu thử đã được phép sử dụng. So sánh thời gian tra cứu và mức độ chính xác có xác nhận của người dùng.',
    evidence: 'Ghi lại trường hợp câu trả lời thiếu nguồn hoặc dùng sai ngữ cảnh để điều chỉnh quy trình duyệt.',
  },
] as const;
