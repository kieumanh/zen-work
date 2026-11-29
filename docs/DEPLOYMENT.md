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

## Đếm lượt sử dụng theo lựa chọn của người đọc

Áp dụng `migrations/0003-website-metric-counts.sql` cho D1 qua binding `COMMENTS_DB` trước khi phát hành v1.7.0. Bảng riêng lưu tổng lượt theo ngày UTC và mã loại thao tác. Các bảng bình luận dùng schema từ v1.6.1. Tạo mốc D1 trước khi áp dụng. Có thể giữ bảng tổng hợp khi rollback mã website.

`/api/metrics` chỉ nhận mã loại thao tác theo danh sách cho phép. Trình duyệt gửi lượt khi người đọc đã bật chia sẻ. Yêu cầu lỗi chỉ ghi công đoạn và hiển thị mềm ở phía website. Xem số tổng theo ngày bằng tài khoản Cloudflare có quyền đọc D1. Lượt đếm có thể xem bằng `SELECT day, event, tally FROM website_metric_counts ORDER BY day DESC, event`.

## Giới hạn lượt gọi API

Cloudflare WAF có một luật cho `/api/contact`, `/api/comments`, `/api/comments/moderate` và `/api/metrics`. Cửa sổ 10 giây, giới hạn 60 lượt theo IP tại mỗi điểm Cloudflare, dừng thêm lượt trong 10 giây khi chạm giới hạn. Các trang đọc dùng tệp tĩnh. Xem quyền và giới hạn gói Free trước khi sửa luật. Turnstile vẫn xác minh riêng biểu mẫu và bình luận.

## Quay về v1.6.1

Mốc mã nguồn `76206f8b778fcec40686b31a4b24fa98aae3dd82`. Bản triển khai production trước đợt nâng cấp có ID `05e1fce0-06d6-415a-bc52-bb46e5c2b177`. Có thể dùng Rollback của Cloudflare Pages. Dữ liệu bình luận dùng chung schema với v1.6.1. Có thể giữ bảng đếm riêng khi quay lại mã cũ. Điểm sao lưu D1 có thời hạn theo gói, nên ưu tiên rollback bản website và chỉ xem xét phục hồi dữ liệu nếu xác định sự cố nằm ở dữ liệu.
