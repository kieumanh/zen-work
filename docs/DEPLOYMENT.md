# Triển khai Zenwork

- GitHub: kieumanh/zen-work.
- Production: https://zenwork.io.vn/vi/.
- Cloudflare Pages: dự án zenwork, chế độ Direct Upload, nhánh production main. Bản phát hành phải được build từ commit main đã kiểm tra. Dùng Node tương ứng .node-version.
- Chạy npm ci, npm run check, npm run build và npm test. Trong Cloudflare Pages, tạo deployment production mới từ toàn bộ thư mục dist, gồm _headers và _redirects. Ghi SHA của commit làm căn cứ đối chiếu.
- Sau build, kiểm tra _headers, _redirects, sitemap.xml và 404.html. Dùng HTTPS để thử trang chủ, dịch vụ, liên hệ, phiên bản và nhận diện sau mỗi lần phát hành.
- Khi có bản lỗi, mở Deployments của dự án Zenwork trên Cloudflare Pages, chọn lần triển khai production trước đã xác minh và dùng Rollback. Khi cần sửa nội dung gốc, tạo commit hoàn tác có truy vết trên main rồi kiểm tra bản mới.
- Header Cache-Control: no-transform giữ liên kết email trực tiếp do website xuất ra khi Cloudflare phục vụ nội dung.
- Kênh liên hệ hiện hành lấy từ src/data/site.ts. Biểu mẫu gọi `/api/contact` trên Pages Functions. Tải kèm `_worker.js` và `_routes.json` khi triển khai. Production cần `RESEND_API_KEY` và `TURNSTILE_SECRET_KEY` ở dạng secret cùng `TURNSTILE_SITE_KEY` công khai. Resend dùng địa chỉ gửi thuộc huongthiennature.com và gửi nội dung đến Zenwork, thư xác nhận đến khách. Kiểm thử nhà cung cấp bằng địa chỉ mô phỏng của Resend.

Tài liệu Cloudflare: https://developers.cloudflare.com/pages/get-started/direct-upload/
