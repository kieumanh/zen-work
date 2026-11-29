export const waysToWork = [
  { title: 'Trao đổi lần đầu', duration: 'Khoảng 30–45 phút', text: 'Kể chuyện đang vướng, xem hai bên có phù hợp và thống nhất bước tiếp theo nếu cần.' },
  { title: 'Xem kỹ việc đang vướng', duration: 'Khoảng 1–2 tuần', text: 'Đi theo người trực tiếp làm, ghi chỗ tốn công và đưa vài hướng để bạn chọn.' },
  { title: 'Chọn hướng và lập kế hoạch', duration: 'Khoảng 2–4 tuần', text: 'Thống nhất khách muốn phục vụ, việc làm trước, chi phí và cách biết có tiến triển.' },
  { title: 'Thiết kế, xây và thử', duration: 'Khoảng 3–6 tháng với hệ sinh thái', text: 'Thử trên phạm vi nhỏ, chỉnh theo phản hồi, nghiệm thu và hướng dẫn đội ngũ tiếp quản.' },
  { title: 'Cùng nhìn lại đường dài', duration: 'Mốc tham khảo 1–3 năm', text: 'Xem kết quả, chọn việc còn đáng làm và chuyển thêm trách nhiệm cho đội ngũ của bạn.' },
] as const;

export const milestones = [
  { time: 'Tháng 1', title: 'Hiểu việc đang xảy ra', work: 'Quan sát cách làm, xác định điểm mạnh, chuyện đang vướng và điều muốn cải thiện.', review: 'Cùng đọc tình trạng ban đầu và xác nhận người phụ trách, cách đo, việc sẽ thử.' },
  { time: 'Tháng 2–3', title: 'Chọn hướng và thử nhỏ', work: 'So các lựa chọn. Làm bản thử và nghe người dùng trực tiếp trước khi chốt hướng.', review: 'Nhìn phản hồi và quyết định dùng bản thử, chỉnh thêm hay kết thúc phần việc.' },
  { time: 'Tháng 4–6', title: 'Đưa vào công việc', work: 'Xây theo từng phần, sửa lỗi khi dùng thật, hướng dẫn thao tác và chuẩn bị bàn giao.', review: 'Cùng thử các việc chính, xem phần còn thiếu và chốt chặng tiếp theo nếu cần.' },
  { time: 'Năm 1', title: 'Xem kết quả và củng cố', work: 'So với mốc ban đầu, xem công sức duy trì và hướng dẫn người mới tiếp quản.', review: 'Người nhận thực hiện được việc chính, biết hướng xử lý khi cần trợ giúp.' },
  { time: 'Năm 2', title: 'Phát triển có chọn lọc', work: 'Chọn cơ hội mới theo số liệu, phản hồi và sức của đội ngũ.', review: 'Thống nhất việc nào xứng đáng đầu tư tiếp và việc nào giữ ở mức hiện tại.' },
  { time: 'Năm 3', title: 'Đội ngũ tự giữ nhịp', work: 'Chuyển thêm công việc cho doanh nghiệp và kiểm tra cách sửa, khôi phục, đổi người phụ trách.', review: 'Bạn quyết định phần có thể tự làm, phần cần hỗ trợ và có tiếp tục hợp tác hay không.' },
] as const;

export const principles = [
  ['Chọn việc bạn cần', 'Chúng mình cân nhắc cả giữ cách hiện tại, chỉnh quy trình và dùng công cụ sẵn có trước khi đề xuất xây mới.'],
  ['Tôn trọng thời gian và ngân sách', 'Tính cả giờ đội ngũ học, vận hành và xử lý khi có lỗi. Chọn phần vừa sức với hai bên.'],
  ['Nói rõ sức làm', 'Bạn biết ai làm phần nào. Nếu cần người ngoài, hai bên thống nhất vai trò và chi phí trước.'],
  ['Giữ quyền quản lý cho bạn', 'Chốt tài khoản, quyền giữ dữ liệu, quyền sử dụng tài sản số và điều kiện bàn giao mã nguồn bằng văn bản.'],
  ['Chăm sóc thông tin được giao', 'Chỉ xin dữ liệu đủ cho công việc. Nếu đưa dữ liệu vào một công cụ bên ngoài, cần có lý do, sự cho phép và cách bảo vệ phù hợp.'],
  ['Thử nhỏ trước khi mở rộng', 'Chọn một nhóm, một ca hoặc một quy trình có thể so sánh với cách cũ.'],
  ['Xem kết quả dùng được', 'Cùng quan sát công việc thật và so với tình trạng ban đầu theo một cách đo.'],
  ['Sửa khi thấy cách làm chưa phù hợp', 'Ghi điều đã hiểu sai, xem lại nguyên nhân và chốt thay đổi cùng người phụ trách.'],
  ['Bàn giao theo khả năng tiếp quản', 'Cùng tập một tình huống thật để người nhận biết nơi tìm hướng dẫn, dữ liệu và cách nhờ trợ giúp.'],
  ['Chuẩn bị đường chuyển giao', 'Thống nhất cách xuất dữ liệu, quyền quản trị và tài liệu để bạn có thể đổi người hỗ trợ khi cần.'],
  ['AI có người kiểm tra', 'Ghi rõ AI làm phần nào, người nào kiểm tra và ai chịu trách nhiệm với đầu ra.'],
  ['Có quyền dừng', 'Mỗi chặng ghi rõ điểm xem lại, phần được bàn giao, chi phí và cách xử lý phần đang làm nếu hai bên dừng.'],
] as const;

export const valueAreas = [
  { title: 'Kinh doanh', examples: 'Lượt hỏi đủ thông tin, lượt đặt, doanh thu, chi phí phục vụ và khách quay lại.' },
  { title: 'Công việc hằng ngày', examples: 'Thời gian bàn giao, lượt phải nhập lại, việc chờ và sai sót phải sửa.' },
  { title: 'Trải nghiệm của khách', examples: 'Khách tìm được thông tin, tự làm xong một việc và chỗ họ còn phải nhờ.' },
  { title: 'Công cụ và dữ liệu', examples: 'Độ ổn định, thời gian mở trang, chi phí duy trì và khả năng lấy dữ liệu ra.' },
  { title: 'Con người', examples: 'Giờ bớt dành cho việc lặp, khả năng tự giải quyết lỗi nhỏ và chất lượng phối hợp.' },
  { title: 'Đường dài', examples: 'Khả năng đổi người phụ trách, mở rộng từng phần và tiếp tục học từ phản hồi.' },
] as const;

export const templates = [
  { id: 'khao-sat', title: 'Bản khảo sát hiện trạng', purpose: 'Ghi một công việc vừa xảy ra, bằng lời của người trực tiếp làm.',
    fields: [['Tình huống', 'Ca tối nhận một yêu cầu đổi giờ đến.'], ['Người liên quan', 'Người trực ca tối và người nhận ca sáng.'], ['Công cụ hiện tại', 'Tin nhắn và sổ bàn giao.'], ['Điều cần kiểm tra', 'Ca sau thấy thông tin lúc nào và mất công tìm ở đâu?']] },
  { id: 'diem-vuong', title: 'Báo cáo chỗ đang vướng', purpose: 'Tách điều đã quan sát, cách hiểu và câu hỏi còn mở.',
    fields: [['Điều quan sát', 'Ca sau phải mở nhiều tin để tìm giờ đến mới.'], ['Nguyên nhân dự kiến', 'Chưa có một nơi ghi lần cập nhật gần nhất.'], ['Cách xem lại', 'So một ca thường với một ca có thay đổi sát giờ.'], ['Việc làm trước', 'Chỉ định chỗ ghi và người xác nhận.']] },
  { id: 'huong-di', title: 'Bản chọn hướng đi', purpose: 'Đặt mục tiêu, chọn phương án và biết thế nào là đáng thử.',
    fields: [['Mục tiêu', 'Người nhận ca tìm được việc chưa xong trong một lần mở.'], ['Lựa chọn', 'Sửa cách ghi sổ, dùng một bảng chung hoặc nối với hệ thống đang có.'], ['Ưu tiên', 'Thử bảng chung trên một loại phòng.'], ['Điểm chốt', 'Xem công nhập, số lần hỏi lại và trường hợp dễ sai.']] },
  { id: 'pham-vi', title: 'Phạm vi hợp tác', purpose: 'Cùng chốt việc sẽ làm, phần giao và điều kiện kết thúc chặng.',
    fields: [['Trong chặng đầu', 'Bảng bàn giao cho một nhóm phòng và hai ca.'], ['Người duyệt', 'Người phụ trách cơ sở.'], ['Cách kiểm tra', 'Ca sau nhận đủ việc, biết người xử lý và cách hỏi lại.'], ['Khi có thay đổi', 'Hai bên ghi tác động tới thời gian, chi phí và phạm vi trước khi làm.']] },
  { id: 'lo-trinh', title: 'Lộ trình theo mốc', purpose: 'Gắn từng chặng với kết quả có thể dùng thử hoặc bàn giao.',
    fields: [['Tuần đầu', 'Xem ca làm, ghi mốc ban đầu.'], ['Tuần tiếp', 'Cho hai ca dùng thử bảng chung.'], ['Cuối chặng', 'Cùng đọc kết quả rồi chọn tiếp, sửa hoặc dừng.'], ['Người giữ lịch', 'Người phụ trách dự án và người duyệt của cơ sở.']] },
  { id: 'phan-cong', title: 'Bảng ai làm việc gì', purpose: 'Biết ai làm, ai quyết định và ai cần nhận tin.',
    fields: [['Ghi thay đổi', 'Người trực khi có thông tin mới.'], ['Nhận việc', 'Người trực ca sau mở và đánh dấu đã xem.'], ['Quyết định khi lệch', 'Người phụ trách cơ sở.'], ['Hướng dẫn và thử', 'Zenwork cùng người được giao tiếp quản.']] },
  { id: 'tien-do', title: 'Cập nhật tiến độ', purpose: 'Ghi điều đã xong, điều đang chờ và quyết định cần đến.',
    fields: [['Đã thử', 'Luồng đổi giờ đến trong một ca.'], ['Còn chờ', 'Người quản lý xác nhận trường nào cần giữ.'], ['Chọn trước buổi sau', 'Ai xem trạng thái chưa chốt?'], ['Việc tiếp', 'Thử thêm ca bận và ghi số lần phải hỏi lại.']] },
  { id: 'nghiem-thu', title: 'Biên bản cùng kiểm tra', purpose: 'Để người dùng thực hiện và xác nhận phần có thể nhận.',
    fields: [['Tình huống thử', 'Khách đổi giờ, người nhận ca tra lại và biết việc tiếp theo.'], ['Tiêu chí', 'Tìm được nội dung, giờ cập nhật và người phụ trách.'], ['Kết quả', 'Để trống cho ngày hai bên dùng thử.'], ['Phần còn lại', 'Ghi ai xử lý, khi nào thử lại và quyết định tiếp.']] },
  { id: 'ban-giao', title: 'Hướng dẫn bàn giao', purpose: 'Cho người nhận biết cách dùng, cập nhật và quay lại nếu có lỗi.',
    fields: [['Tài khoản', 'Ghi vai trò, chủ tài khoản và cách cấp quyền.'], ['Thao tác chính', 'Mở bảng, cập nhật hoặc tra trạng thái.'], ['Dữ liệu', 'Thử xuất bản sao và mở lại bằng công cụ đã chốt.'], ['Khi có lỗi', 'Ghi đầu mối hỗ trợ, cách tạm quay lại và lịch xem lại.']] },
  { id: 'xem-lai', title: 'Báo cáo xem lại hiệu quả', purpose: 'So cùng cách đo ở hai thời điểm và ghi điều còn chưa rõ.',
    fields: [['Mốc đầu', 'Đếm lượt hỏi lại trong các ca đã chọn.'], ['Mốc sau', 'Đếm bằng cùng quy tắc, kèm khối lượng việc và trường hợp khác thường.'], ['Điều học được', 'Ghi phần dễ làm, phần tốn công và yếu tố có thể ảnh hưởng.'], ['Bước tiếp', 'Chọn giữ, sửa, thử rộng hơn hoặc kết thúc.']] },
] as const;
