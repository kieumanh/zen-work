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

## Đọc số liệu sử dụng

Pages dùng bảng `website_metric_counts` trên binding `COMMENTS_DB`. Với một database mới, chạy `migrations/0003-website-metric-counts.sql`. Thống kê nhận sự kiện từ khách đã bật chia sẻ trên trang Quyền riêng tư. Mỗi loại sự kiện được đếm một lần trong cùng một tab, bắt đầu lượt mới khi không có sự kiện trong 30 phút.

Chạy truy vấn tổng hợp trong Cloudflare D1 Console. Ngày được ghi theo UTC.

```sql
SELECT event, SUM(tally) AS total
FROM website_metric_counts
WHERE day >= date('now', '-13 days')
GROUP BY event
ORDER BY event;
```

`visit` là lượt từ khách đồng ý chia sẻ. `example_*` đếm lượt bấm vào từng tình huống, `case_view` và `scope_view` đếm lượt mở hồ sơ và phạm vi mẫu. `contact_view`, `contact_start`, `contact_sent` và `contact_verification_error` đi từ mở biểu mẫu đến bắt đầu điền, xác nhận gửi và trở ngại xác minh. `zalo_click` đo lượt bấm Zalo.

Đối chiếu số trao đổi thực tế từ email và Zalo. Để tính số cuộc trao đổi phù hợp trên 100 lượt, dùng số cuộc trao đổi phù hợp bắt nguồn từ website và tổng lượt truy cập website có cùng kỳ đo. Khi đọc bảng D1, tính tỷ lệ gửi trong chính nhóm khách đồng ý và ghi số đếm bên cạnh tỷ lệ.
