export const articles = [
  {
    slug: 'dieu-dang-xay-trong-thoi-ai', title: 'Khi việc xây dựng trở nên dễ hơn, điều gì đáng xây?',
    description: 'Ba câu hỏi để phân biệt một bản trình diễn hấp dẫn với một việc đáng đầu tư.',
    category: 'Chiến lược', photo: 'studio', pattern: 'grid', date: '2026-11-28', minutes: 4,
    parts: [
      ['Ai thường gặp vấn đề này?', 'Hãy bắt đầu bằng một tình huống quan sát được. Ví dụ, nhân viên nhập thông tin đặt phòng hai lần để đồng bộ hai hệ thống. Việc quan sát cho biết ai đang mất thời gian, việc đó xảy ra khi nào và họ xử lý ra sao.'],
      ['Giải pháp nhỏ nhất để học là gì?', 'Thử thống nhất cách ghi dữ liệu trong một tuần. Nếu nhóm nhập ít hơn và ít phải sửa hơn, bạn đã có bằng chứng trước khi cân nhắc phần mềm. Nếu vướng mắc vẫn còn, xem lại nguyên nhân và hỏi chính người thao tác.'],
      ['Ai duy trì sau khi bản thử hoạt động?', 'Đưa chi phí vận hành vào cuộc trao đổi đầu tiên. Ghi ai xử lý khi công cụ sai, cách khôi phục dữ liệu và trường hợp nào cần con người kiểm tra. Khả năng tự vận hành là một phần trong chất lượng giải pháp.'],
    ],
    exercise: 'Chọn một thao tác từ hôm qua. Viết ai làm, bước nào khó nhất và một thay đổi có thể thử trong tuần này.',
  },
  {
    slug: 'chon-cong-nghe-phu-hop', title: 'Chọn công nghệ đội ngũ có thể làm chủ',
    description: 'Bốn tiêu chí để đánh giá công cụ từ ngày đầu sử dụng đến lúc cần chuyển giao.',
    category: 'Công nghệ', photo: 'fern', pattern: 'layers', date: '2026-11-28', minutes: 5,
    parts: [
      ['Mức độ phù hợp với công việc', 'Xem quy trình hiện tại như một chuỗi quyết định. Công cụ mới nên giúp một hoặc vài bước cụ thể, ví dụ giảm chờ duyệt hoặc tránh nhập sai. Dùng một tác vụ thường gặp để so sánh các phương án.'],
      ['Chi phí sau ngày bàn giao', 'Xem cả chi phí đăng ký, thời gian học, hỗ trợ, sao lưu và sửa lỗi. Một phương án có giá mua thấp vẫn có thể gây tốn kém nếu mỗi lần đổi quy trình đều phải nhờ bên ngoài.'],
      ['Dữ liệu và đường lui', 'Thử xuất một mẫu dữ liệu, tắt tích hợp và khôi phục lại trước khi đưa toàn bộ công việc vào hệ thống. Ghi quyền quản trị và trách nhiệm khi người phụ trách thay đổi.'],
      ['Chỗ đứng của AI', 'Tách việc AI có thể hỗ trợ và quyết định cần người chịu trách nhiệm. Giữ nguồn đối chiếu, đánh giá đầu ra trên tình huống thực tế và hướng dẫn đội ngũ khi nào nên dùng.'],
    ],
    exercise: 'Lập bảng so sánh hai cách làm theo bốn tiêu chí. Nhờ người sẽ trực tiếp dùng thực hiện một thao tác trên mỗi phương án.',
  },
  {
    slug: 'nghe-truoc-khi-thiet-ke', title: 'Lắng nghe trước khi thiết kế giải pháp',
    description: 'Cách chuyển một yêu cầu ban đầu thành câu hỏi có thể kiểm chứng.',
    category: 'Thiết kế', photo: 'stillness', pattern: 'orbit', date: '2026-11-28', minutes: 4,
    parts: [
      ['Hỏi về lần gần nhất', 'Khi ai đó nói cần một hệ thống quản lý mới, hãy hỏi lần gần nhất việc bị chậm là khi nào. Nhờ họ kể lại từng bước. Một tình huống cụ thể giúp cuộc trao đổi đi từ mong muốn chung đến nguyên nhân có thể quan sát.'],
      ['Phản hồi điều đã nghe', 'Tóm tắt bằng một câu và đưa lại cho người mô tả kiểm tra. Ví dụ, “Bạn phải liên hệ lại vì mẫu hiện tại thiếu giờ khách đến”. Sửa câu mô tả nếu họ chỉ ra một thành phần khác.'],
      ['Giữ phạm vi vừa đủ', 'Chọn một việc để thử cùng người liên quan. Đặt mốc quan sát, ghi tình trạng ban đầu và hẹn một lần xem lại. Quyết định tiếp theo sẽ dựa trên điều đã học.'],
    ],
    exercise: 'Viết một câu hỏi về lần gần nhất vấn đề xảy ra. Nghe hết lời kể của người thực hiện rồi tóm tắt bằng một câu.',
  },
] as const;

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
