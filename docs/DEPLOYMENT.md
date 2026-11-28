# Triển khai Zenwork

- GitHub: kieumanh/zen-work.
- Production: https://zenwork.io.vn/vi/.
- Cloudflare Pages: dự án zenwork, chế độ Direct Upload, nhánh production main. Bản phát hành phải được build từ commit main đã kiểm tra. Dùng Node tương ứng .node-version.
- Chạy npm ci, npm run check, npm run build và npm test. Trong Cloudflare Pages, tạo deployment production mới từ toàn bộ thư mục dist, gồm _headers và _redirects. Ghi SHA của commit làm căn cứ đối chiếu.
- Sau build, kiểm tra _headers, _redirects, sitemap.xml và 404.html. Dùng HTTPS để thử trang chủ, dịch vụ, liên hệ, phiên bản và nhận diện sau mỗi lần phát hành.
- Khi có bản lỗi, mở Deployments của dự án Zenwork trên Cloudflare Pages, chọn lần triển khai production trước đã xác minh và dùng Rollback. Khi cần sửa nội dung gốc, tạo commit hoàn tác có truy vết trên main rồi kiểm tra bản mới.
- Header Cache-Control: no-transform giữ liên kết email trực tiếp do website xuất ra khi Cloudflare phục vụ nội dung.
- Kênh liên hệ hiện hành lấy từ src/data/site.ts. Mẫu nháp vận hành phía trình duyệt. Mọi thay đổi sang gửi tự động cần có địa chỉ gửi đã xác minh, xác thực đầu vào và phép thử trạng thái gửi thật.

Tài liệu Cloudflare: https://developers.cloudflare.com/pages/get-started/direct-upload/
