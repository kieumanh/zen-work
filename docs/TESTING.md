# Kiểm tra Zenwork

## Trước mỗi lần phát hành

- Chạy `npm ci`, `npm run check`, `npm run build`, `npm test` và `npm audit` với Node theo `.node-version`. Kiểm tra một H1 mỗi trang, sitemap, cặp canonical và hreflang, ảnh, tài sản tĩnh và liên kết nội bộ. Năm nhật ký dự án tiếng Việt có 1.500–2.000 chữ nội dung, nguồn Pixabay, minh họa động và đường dẫn hai chiều với hồ sơ.
- Thử trên màn hình hẹp và rộng, bằng bàn phím và chế độ giảm chuyển động. Kiểm tra ba lối đọc, mục lục thu gọn, danh sách bảy trụ cột, luồng đến phạm vi mẫu và bốn lựa chọn dịch vụ mở đúng biểu mẫu.
- Thử Liên hệ với dịch vụ mô phỏng để xác nhận yêu cầu, thư xác nhận, mã tiếp nhận và khóa gửi lại. Chặn xác minh trong một lượt thử rồi kiểm tra trường nhập vẫn dùng được, nút gửi khóa đúng và thử lại giữ nội dung.
- Thử liên kết từ sáu tình huống đến hồ sơ và tới biểu mẫu. Mở ví dụ giao ca, xác nhận chủ đề Khảo sát và hướng dẫn giao ca còn khi đổi ngôn ngữ. Kiểm tra lượt chia sẻ thống kê chỉ bắt đầu sau khi bật, rồi mở lại trang trong cùng tab để kiểm tra đếm lặp.
- Chạy bộ bình luận trên SQLite thử. Kiểm tra liên kết duyệt, phản hồi và xóa, giới hạn quyền, hết hạn, tình huống Resend mất phản hồi và hai lượt gửi đồng thời. Kiểm tra trang tiếp theo khi có lượt duyệt hoặc xóa xen giữa, gồm cả hai bình luận có cùng thời điểm duyệt.
- Kiểm tra CSP trong `dist/_headers`. Bước chuẩn bị menu trước khi trình duyệt vẽ trang có một hàm băm SHA-256 tương ứng. Test build kiểm tra mọi script nội tuyến với chính sách thực tế.
- Sau khi được phê duyệt và deploy, kiểm tra HTTPS, chuyển hướng, 404, sitemap, phiên bản, GET cấu hình Liên hệ và GET bình luận. Nếu kiểm tra thư thực, dùng hộp thư kiểm thử đã thống nhất và đối chiếu với trạng thái gửi trong Resend.

## Trình duyệt và hiệu suất

- Dùng Chromium kiểm 320, 360, 390, 430, 768, 820, 1024, 1280, 1440 và 1920 px. Mở trang chủ, dịch vụ, bài viết, Business Clarity và Liên hệ ở cả hai ngôn ngữ. Kiểm tra menu bằng bàn phím và khi tắt JavaScript, đồng thời xem lại các nhóm điều khiển cố định trên màn hình nhỏ.
- Mở giải pháp từ trang chủ rồi đi qua dự án đến liên hệ. Chọn combo, đổi ngôn ngữ khi biểu mẫu có sẵn lựa chọn. Tìm nhật ký có và không có dấu, kiểm tra mục lục, tiến trình, chia sẻ và bình luận chờ duyệt.
- Hoàn thành Business Clarity nhanh và chuyên sâu, lưu, so sánh, in và xóa. Mở Liên hệ và kiểm tra request khi bỏ chọn rồi khi chọn đồng ý đính kèm. Bật nhạc bằng thao tác, đổi âm lượng và xác nhận nút về đầu trang theo ngưỡng 20%.
- Dùng axe với bộ quy tắc WCAG 2.1 AA. Đo Lighthouse mobile trên bản build phục vụ tại máy kiểm thử với header thực tế. Ghi riêng điểm, LCP, CLS và thiết lập đo. INP cần dữ liệu người dùng thật đủ mẫu.

## Thử hành trình với người vận hành

Mời năm người thật làm độc lập hai việc. Người làm theo tình huống việc dồn ở khâu duyệt tìm đầu ra mẫu và cách trao đổi. Người làm theo tình huống nội dung phân tán tìm hồ sơ và nơi cần bắt đầu. Ghi số lần chọn, phần gây nhầm và lời họ dùng để mô tả đầu ra. Mục tiêu thử là ít nhất bốn người hoàn thành mà không cần gợi ý trong tối đa ba lần chọn.

Hằng tháng, đối chiếu số lượt đọc hồ sơ, lượt mở Liên hệ nếu có dữ liệu tổng hợp sẵn và số yêu cầu phù hợp được xác nhận bằng tay. Với lượng truy cập thấp, đọc cả số lượt tuyệt đối. Dữ liệu mô phỏng phục vụ kiểm thử kỹ thuật, còn kết quả từ người thật dùng để quyết định có mở rộng hành trình.
