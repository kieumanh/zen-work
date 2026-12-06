# Triển khai Zenwork

- Mã nguồn trên [GitHub](https://github.com/kieumanh/zen-work). Bản đang phục vụ ở [zenwork.io.vn](https://zenwork.io.vn/vi/).
- Cloudflare Pages dùng dự án `zenwork`, chế độ Direct Upload và nhánh production `main`. Workflow Verify Zenwork chạy các lệnh kiểm thử. Dùng Node tương ứng `.node-version`.
- Sau khi chủ dự án nghiệm thu và phê duyệt phát hành, chạy `npm ci`, `npm run check`, `npm run build` và `npm test` trên commit sẽ phát hành. Tải toàn bộ `dist/` của commit đã kiểm qua Cloudflare Pages. Ghi SHA, deployment ID và ngày phát hành thực tế.
- Sau build, kiểm tra _headers, _redirects, sitemap.xml và 404.html. Dùng HTTPS để thử trang chủ, dịch vụ, liên hệ, phiên bản và nhận diện sau mỗi lần phát hành.
- Điểm quay lại đã xác minh ngày 06/12/2026 là v1.6.8, commit `fb6487fd8601ecbd6193c1e7678f8a31820ab6e7` và Pages deployment `8bdf35ca-84c5-4a13-81d2-5d1a488ce597`. Nếu cần quay lại, chọn deployment trong Deployments rồi dùng Rollback. Sau đó kiểm tra lại HTTPS, tài nguyên và hai API đọc. Quay lại Pages giữ dữ liệu D1 hiện hành. Khi cần đồng bộ lại mã nguồn, tạo commit hoàn tác có truy vết.
- Header Cache-Control: no-transform giữ liên kết email trực tiếp do website xuất ra khi Cloudflare phục vụ nội dung.
- Kênh liên hệ lấy từ `src/data/site.ts`. Tải `dist/_worker.js` và `dist/_routes.json` cùng website. Chỉ bốn URL động `/api/contact`, `/api/comments`, `/api/comments/moderate` và `/api/metrics` chạy qua Worker. Preview cần D1 riêng với dữ liệu giả và cấu hình thử của Turnstile, Resend nếu kiểm tra tích hợp thực. Production cần `SUPPORT_RESEND_API_KEY`, `TURNSTILE_SECRET_KEY` dạng secret cùng `TURNSTILE_SITE_KEY` và binding `COMMENTS_DB`.

Tham khảo [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) và [Pages Rollbacks](https://developers.cloudflare.com/pages/configuration/rollbacks/).

## Schema và điểm khôi phục dữ liệu

| Migration lịch sử | Bảng | Production đã xác minh |
| --- | --- | --- |
| `0001-comments.sql` | `article_comments` | Có |
| `0002-comment-submissions.sql` | `comment_submissions` | Có |
| `0003-website-metric-counts.sql` | `website_metric_counts` | Có |

RC dùng ba bảng đã tồn tại và tương thích với v1.6.8. Xác minh lại binding và bookmark Time Travel sát thời điểm phát hành. Nếu có sự cố dữ liệu, xác định thời điểm và lượng bản ghi bị ảnh hưởng trước khi quyết định khôi phục D1. Một lần rollback giao diện thường chỉ cần quay lại Pages. Tham khảo [D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/).

## Ngân sách vận hành

Theo tài liệu Free, Pages có 500 lần build mỗi tháng và Worker có 100.000 request mỗi ngày. D1 Free có 5 triệu dòng đọc và 100.000 dòng ghi mỗi ngày. Kiến trúc hiện tại dành Worker cho API và dùng cache lâu cho tài sản `_astro` có hash. Tài khoản thực tế và ngân sách cần đối chiếu với chủ dự án trước khi mở rộng lưu lượng. [Pages](https://developers.cloudflare.com/pages/platform/limits/) · [Workers](https://developers.cloudflare.com/workers/platform/limits/) · [D1](https://developers.cloudflare.com/d1/platform/pricing/)

## Bình luận Góc nhìn

- Với database mới, chạy lần lượt `migrations/0001-comments.sql` và `migrations/0002-comment-submissions.sql` trước khi gắn binding `COMMENTS_DB`. Migration thứ hai bổ sung bảng tiếp nhận và giữ bình luận đã lưu.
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
