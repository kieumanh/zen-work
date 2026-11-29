# Kiểm tra Zenwork

## Trước mỗi lần phát hành

- Chạy `npm run check`, `npm run build` và `npm test` với Node theo `.node-version`. Kiểm tra một H1 mỗi trang, sitemap, canonical, ảnh, tài sản tĩnh và liên kết nội bộ. Năm nhật ký dự án cần có 1.501–2.000 chữ nội dung, nguồn Pixabay, minh họa động và đường dẫn hai chiều với hồ sơ.
- Thử trên màn hình hẹp và rộng, bằng bàn phím và chế độ giảm chuyển động. Kiểm tra ba lối đọc, mục lục thu gọn, danh sách bảy trụ cột, luồng đến phạm vi mẫu và bốn lựa chọn dịch vụ mở đúng biểu mẫu.
- Thử Liên hệ với dịch vụ mô phỏng để xác nhận yêu cầu, thư xác nhận, mã tiếp nhận và khóa gửi lại. Chặn xác minh trong một lượt thử rồi kiểm tra trường nhập vẫn dùng được, nút gửi khóa đúng và thử lại giữ nội dung.
- Chạy bộ bình luận trên SQLite thử. Kiểm tra liên kết duyệt, phản hồi và xóa, giới hạn quyền, hết hạn, tình huống Resend mất phản hồi và hai lượt gửi đồng thời. Kiểm tra trang tiếp theo khi có lượt duyệt hoặc xóa xen giữa, gồm cả hai bình luận có cùng thời điểm duyệt.
- Sau deploy, kiểm tra HTTPS, chuyển hướng, 404, sitemap, năm bài mới, GET cấu hình Liên hệ và GET bình luận. Dùng dữ liệu tổng hợp trên một lượt kiểm tra email đã thống nhất, tra trạng thái gửi qua Resend và phân biệt trạng thái cung cấp với việc đã xem thư trong hộp nhận.

## Thử hành trình với người vận hành

Mời năm người thật làm độc lập hai việc. Người làm theo tình huống việc dồn ở khâu duyệt tìm đầu ra mẫu và cách trao đổi. Người làm theo tình huống nội dung phân tán tìm hồ sơ và nơi cần bắt đầu. Ghi số lần chọn, phần gây nhầm và lời họ dùng để mô tả đầu ra. Mục tiêu thử là ít nhất bốn người hoàn thành mà không cần gợi ý trong tối đa ba lần chọn.

Hằng tháng, đối chiếu số lượt đọc hồ sơ, lượt mở Liên hệ nếu có dữ liệu tổng hợp sẵn và số yêu cầu phù hợp được xác nhận bằng tay. Với lượng truy cập thấp, đọc cả số lượt tuyệt đối. Dữ liệu mô phỏng phục vụ kiểm thử kỹ thuật, còn kết quả từ người thật dùng để quyết định có mở rộng hành trình.

## Kiểm tra v1.7.0

Chạy `npm run check`, `npm run build` và `npm test`. Bộ kiểm tra bổ sung xác nhận giá, số câu, quy tắc chấm điểm thiếu dữ liệu, tìm kiếm, liên kết sitemap, tính nhất quán khi lưu và kiểm duyệt bình luận, bảng đếm cộng dồn và nội dung gửi qua Resend mô phỏng.

Kiểm tra trên trình duyệt ở 360, 390, 768, 1024, 1440 và 1920 px. Dùng menu bằng phím và thử tắt JavaScript ở màn hình nhỏ. Mở bảng giá và vòng tròn, tìm “ten mien”, tải một tài liệu giả định. Tự đánh giá thiếu câu, điền đủ, lưu, tải lại, so với lần đã lưu, xem bản in và xóa. Từ kết quả sang Liên hệ, thử cả khi bỏ trống và khi đồng ý gửi kèm, với dịch vụ xác minh và email giả lập. Thử tùy chọn thống kê mặc định tắt và khi bạn bật. Hướng dẫn dành cho buổi thử với khách thật ở [USABILITY.md](USABILITY.md).
