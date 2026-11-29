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
