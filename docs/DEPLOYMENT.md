# Triển khai Zenwork

- GitHub: kieumanh/zen-work.
- Production: https://zenwork.io.vn/vi/.
- Cloudflare Pages: dự án zenwork, chế độ Direct Upload, nhánh production main. Bản phát hành phải được build từ commit main đã kiểm tra. Dùng Node tương ứng .node-version.
- Chạy npm ci, npm run check, npm run build và npm test. Trong Cloudflare Pages, tạo deployment production mới từ toàn bộ thư mục dist, gồm _headers và _redirects. Ghi SHA của commit làm căn cứ đối chiếu.
- Sau build, kiểm tra _headers, _redirects, sitemap.xml và 404.html. Dùng HTTPS để thử trang chủ, dịch vụ, liên hệ, phiên bản và nhận diện sau mỗi lần phát hành.
- Khi có bản lỗi, mở Deployments của dự án Zenwork trên Cloudflare Pages, chọn lần triển khai production trước đã xác minh và dùng Rollback. Khi cần sửa nội dung gốc, tạo commit hoàn tác có truy vết trên main rồi kiểm tra bản mới.
- Header Cache-Control: no-transform giữ liên kết email trực tiếp do website xuất ra khi Cloudflare phục vụ nội dung.
- Kênh liên hệ hiện hành lấy từ src/data/site.ts. Biểu mẫu gọi /api/contact trên Pages Functions. Khi triển khai tải kèm _worker.js và _routes.json. Production cần SUPPORT_RESEND_API_KEY và TURNSTILE_SECRET_KEY dạng secret cùng TURNSTILE_SITE_KEY. Resend gửi nội dung đến Zenwork và thư xác nhận đến khách.

Tài liệu Cloudflare: https://developers.cloudflare.com/pages/get-started/direct-upload/

## Bình luận Góc nhìn

- Chạy `migrations/0001-comments.sql` trên database D1 dành riêng cho bình luận, rồi gắn binding `COMMENTS_DB` trong môi trường production trước khi tạo deployment. Giữ nguyên các biến Resend và Turnstile của trang Liên hệ.
- Áp dụng `migrations/0002-comment-submissions.sql` trước khi triển khai phiên bản có chống gửi trùng. Migration thêm bảng tiếp nhận và giữ nguyên bình luận đã có. Khi quay lại bản v1.5.0, có thể giữ bảng mới để dùng khi triển khai lại.
- Bình luận mới gửi thư kiểm duyệt đến support@zenwork.io.vn. Ba liên kết mở đúng bình luận và thao tác. Liên kết có hiệu lực bảy ngày, chỉ cấp quyền với bình luận được chỉ định và được bỏ khỏi URL sau khi mở trang. Không chuyển tiếp thư có liên kết kiểm duyệt.
- Nội dung chỉ xuất hiện công khai sau khi duyệt hoặc khi quản trị viên chủ động đăng phản hồi. Bình luận đã xóa sẽ mất cùng phản hồi. Bản sao trong thư kiểm duyệt được quản lý tại hộp thư.

## Đối chiếu sự cố gửi thư

Worker ghi sự kiện `zenwork_backend_failure` với loại thao tác, mã đối chiếu, công đoạn và mã HTTP từ nhà cung cấp nếu có. Xem log của Functions theo thời điểm và mã người gửi nhìn thấy. Log không ghi địa chỉ email, nội dung biểu mẫu, IP hay mã kiểm duyệt. Nếu Resend chưa trả kết quả, trình duyệt có thể thử lại cùng nội dung. Worker giữ mã thư kiểm duyệt ổn định và dừng tự gửi lại sau 23 giờ để tránh gửi trùng ngoài thời hạn khóa của Resend.

## Quy trình phát hành Studio

- Đối chiếu commit của nhánh `main` với deployment production. Giữ nhánh khôi phục và mã deployment trước đó. Ghi mốc Time Travel của D1 trước khi thay đổi schema hoặc dữ liệu.
- Bảng đếm `website_metric_counts` sử dụng migration `0003-website-metric-counts.sql` đã có từ v1.7.0. Khi triển khai môi trường mới, tạo bảng với migration idempotent. Kiểm tra migration của phần bình luận trên cùng cơ sở dữ liệu trước khi gắn binding.
- Đường dẫn `/api/metrics` chỉ nhận lựa chọn sự kiện trong danh sách. WAF và giới hạn tốc độ trong Worker bảo vệ đường dẫn. Quyền riêng tư hiển thị nút tham gia mặc định tắt. Quản trị viên đọc tổng hợp qua D1 bằng quyền đã cấp.
- Kiểm thử bốn nhóm chính trên preview và production. Mở công cụ ở cả hai ngôn ngữ, thử lưu, so sánh và xuất; theo tóm tắt vào Liên hệ; thử gửi bằng dịch vụ mô phỏng; kiểm tra chuyển hướng cũ. Turnstile production chỉ xác minh trên tên miền chính.
- Khi cần quay lại phiên bản trước, rollback deployment Pages rồi đối chiếu commit trên GitHub. Phục hồi dữ liệu D1 là thao tác riêng. Chọn bookmark và đánh giá ảnh hưởng đến các bản ghi mới trước khi thực hiện.
