# Nghiệm thu Zenwork v2.0.0-rc.1

**GO cho nghiệm thu. NO-GO cho production tại mốc này.** Bản ứng viên nằm trong [PR nháp #5](https://github.com/kieumanh/zen-work/pull/5). Quyết định phát hành cần một lượt kiểm tra tích hợp với dữ liệu thử và phê duyệt riêng sau khi chủ dự án đọc báo cáo.

Mốc bắt đầu trong lịch sử Git là 29/11/2026, ngày tạo commit thiết kế trên nền v1.6.1. Mốc hoàn thiện RC là 06/12/2026. Ngày phát hành production v2.0.0 được ghi khi có deployment thực tế.

## Bảo toàn mã nguồn và phục hồi

| Mốc | Commit | Giá trị giữ lại |
| --- | --- | --- |
| v1.6.1 | `76206f8b778fcec40686b31a4b24fa98aae3dd82` | Nhật ký dự án, ảnh, nhận diện và URL gốc |
| v1.7.0, tổ tiên chung | `b69d47c756cafb981f37f10cd7946f7fe7ffdf7d` | Business Clarity, giải pháp, tài liệu, FAQ, Partner Space và kiểm thử |
| PR #5 lúc bắt đầu | `159256d1a12902896deb0035ace193e615cd4221` | Hướng biên tập nhật ký và mẫu studio |
| v1.8.0 | `a35f70a19dcf67e9667883c4172d034239450c70` | Mẫu Việt–Anh, đội ngũ, Project Fit, Solution Simulator, Nhật ký quyết định |
| v1.6.8 trên `main` và Pages | `fb6487fd8601ecbd6193c1e7678f8a31820ab6e7` | Luồng liên hệ, bình luận, âm nhạc, nút về đầu, các URL production |
| Điểm khôi phục nhánh PR | `cef6ba2ce9f69fcff64eebab293e4984b4278bf3` | Commit có cả hai nhánh cha, giữ bản gốc của PR và production trong lịch sử |
| Điểm kiểm thử trước RC | `05b50e61eab9f40a84ae76f39503af481411642a` | Khôi phục công cụ, giá và nội dung. [Verify Zenwork](https://github.com/kieumanh/zen-work/actions/runs/47608699065) |

Phép thử hợp nhất giữa `main` và head gốc cho thấy 49 tệp chưa giải quyết được. Nguyên nhân chính là mẫu Việt cũ bị bỏ khi chuyển sang mẫu song ngữ dùng chung, trong khi PR sửa trực tiếp các tệp này. Backend, dữ liệu và bộ kiểm thử cũng thay đổi ở cả hai phía. Commit hợp nhất trên nhánh PR giữ hai cha, dùng `main` làm nền rồi đối chiếu, khôi phục từng nhóm chức năng. Xem SHA của RC ở [head của PR](https://github.com/kieumanh/zen-work/pull/5/commits).

## Phạm vi bàn giao

| Hạng mục | Xử lý và kết quả |
| --- | --- |
| Trang chủ và điều hướng | Củng cố định vị studio, nối tình huống với giải pháp và hồ sơ. Gom các mục Khám phá, có tìm kiếm và đổi ngôn ngữ ở đầu trang. Mở dần thông tin về quy trình, dịch vụ, Nhật ký, đồng hành và FAQ. |
| Nhận diện và tương tác | Giữ Flow Arc, bổ sung nền kem xanh rêu cho bài đọc và dùng kính ở điều hướng, menu và nhóm điều khiển. Hai vai trò xuất hiện cạnh nhau. Sơ đồ, các chuyển động ngắn và nút về đầu hỗ trợ giảm chuyển động. Nhạc “Mặt hồ lắng” phát sau thao tác của khách và ghi nhớ âm lượng. |
| Dịch vụ và giá | Website 6,6 triệu đồng. Ứng dụng 6–10 triệu đồng. Hệ sinh thái 3 tháng 18 triệu hoặc 6 tháng 33 triệu. Cố vấn theo phạm vi. Bảng có đủ sáu tổng giá combo và ghi rõ khoản cần dự trù, quyền lợi trong phạm vi và quyền lợi có thể thỏa thuận. Chỉ dùng mức tiết kiệm 3 triệu đã có cho kỳ 6 tháng. |
| Giải pháp và dự án | Tám hướng giải pháp và năm trang lĩnh vực phục vụ các nhu cầu của SME, người khởi nghiệp, lưu trú, giáo dục, nông trại, cộng đồng và nhóm muốn số hóa hay ứng dụng AI. Bảy hồ sơ bổ sung phương án, điều có thể kiểm chứng, giới hạn và kinh nghiệm. Dữ liệu tương tác, doanh thu hay chuyển đổi của đối tác cần nguồn và phạm vi công bố. |
| Đồng hành | Lộ trình 3–6 tháng, năm 1 và năm 2–3. Value Framework đưa ví dụ cách đánh giá chi phí, công sức, trải nghiệm, chất lượng yêu cầu, tự tiếp quản và thích nghi. Phạm vi dài hạn áp dụng theo thỏa thuận. |
| Nội dung và tài liệu | 20 bài Nhật ký Việt–Anh, 36 câu hỏi ở mỗi ngôn ngữ và 13 biểu mẫu đọc hoặc tải ở mỗi ngôn ngữ. Sáu bài tiếng Việt giữ phần thân gốc, với đường dẫn được cập nhật khi cần. Các bản tiếng Anh được biên tập theo nội dung nguồn. Kho có cả năm bài dự án gốc và nguồn ảnh, sơ đồ liên quan. |
| Trải nghiệm đọc | Mục lục ở đầu bài, thời gian đọc, tiến trình, tác giả, mốc ngày, bài liên quan, tìm có dấu và không dấu, chia sẻ, đánh dấu và lưu chỗ đọc khi khách chọn. Bình luận bắt đầu tải gần vùng đọc bình luận. |
| Business Clarity | Chế độ 7 và 28 câu, bảy khía cạnh, radar và ưu tiên theo mục tiêu, lộ trình 30/90/180 ngày. Có lưu, xem lại, so sánh, in hoặc lưu PDF bằng trình duyệt và xóa. Chỉ đính kèm tóm tắt vào Liên hệ khi khách chọn đồng ý. |
| Công cụ và Labs | Hai công cụ tính ưu tiên công việc và chi phí công nghệ chạy tại trình duyệt, có công thức. Bỏ Labs khỏi menu và sitemap. Chuyển URL tương ứng bằng 301 sang Công cụ. |
| Liên hệ và email | Giữ các trường cơ bản và mở thêm lĩnh vực, kết quả mong muốn, nguồn lực, thời gian, ngân sách và lựa chọn gói. Worker kiểm tra độ dài, cấu trúc, xác minh, đồng ý và khóa gửi lại. Email HTML và văn bản giữ mã tiếp nhận cùng thông tin liên hệ và dùng nhận diện Creative Zen. |
| Dữ liệu và tích hợp | Giữ Worker, Turnstile, Resend và D1 cho bình luận. Giữ thống kê tổng hợp ở chế độ tự nguyện, chỉ nhận tên sự kiện trong danh sách cho phép. Partner Space nằm ở [đặc tả](PARTNER_SPACE.md) và [prototype nội bộ](partner-space-preview.html). |

Sáu bài đã khôi phục gồm `so-hoa-bot-viec`, `tu-huong-di-den-viec-lam`, `chi-phi-sau-ban-giao`, `giu-ban-sac-khi-phat-trien`, `hai-nguoi-cung-mot-cong-viec` và `phat-trien-nhu-mot-he-sinh-thai`.

## Bảo toàn URL và SEO

Đã build và so sitemap theo từng mốc nguồn, dùng URL thực tế sinh bởi Astro.

| Nguồn so sánh | URL trong sitemap | Giữ đường dẫn | Chuyển 301 |
| --- | ---: | ---: | ---: |
| v1.6.1 | 42 | 41 | 1 |
| v1.7.0 | 61 | 60 | 1 |
| v1.8.0 | 92 | 92 | 0 |
| `main` v1.6.8 | 82 | 82 | 0 |
| Head ban đầu PR #5 | 42 | 41 | 1 |
| v2.0.0-rc.1 | 134 | 134 | 0 |

URL chuyển là `/vi/labs/` sang `/vi/cong-cu/`. Cặp tiếng Anh đi từ `/en/labs/` sang `/en/tools/`. Mười URL file `/tai-lieu/` cũ dẫn đến file tương ứng. Các liên kết sâu `#bang-gia`, `#hang-muc`, `#quyen-loi` và `#do-gia-tri` mở được đúng nội dung mới. Kiểm tra các cặp canonical và hreflang, trang 404, robots, metadata, Open Graph, ảnh thay thế và liên kết nội bộ. Bổ sung Organization, Person, Service, Article, Blog và BreadcrumbList theo nội dung hiển thị.

## Bằng chứng QA

| Phạm vi | Kết quả |
| --- | --- |
| Mã nguồn và build | `npm ci`, `npm run check`, `npm run build`, `npm test` đạt. Astro kiểm 120 tệp với 0 lỗi, 0 cảnh báo. Kiểm 137 trang HTML, 134 URL sitemap và hơn 9.600 lượt tham chiếu nội bộ. `npm audit` báo 0 lỗ hổng trong cây phụ thuộc được kiểm. |
| Trình duyệt | 11 nhóm kịch bản Chromium đạt. Đã chạy luồng giải pháp đến liên hệ, chọn combo, đổi ngôn ngữ, tìm kiếm, đọc, chia sẻ, bình luận mô phỏng, tự đánh giá, đồng ý đính kèm, công cụ, nhạc và Back to Top. |
| Responsive | 100 mẫu trên 10 trang Việt–Anh tại 320, 360, 390, 430, 768, 820, 1024, 1280, 1440 và 1920 px. Kiểm tra tràn trang và điều hướng. Bộ kịch bản có thao tác bằng bàn phím, giảm chuyển động, menu khi tắt JavaScript và ảnh chụp desktop, mobile. |
| Khả năng truy cập | Axe WCAG 2.1 AA báo 0 vi phạm trong 10 trang kiểm tự động. Nút đổi ngôn ngữ có tên truy cập chứa nhãn nhìn thấy. Kiểm thử với phần mềm đọc màn hình trên thiết bị thật còn chờ. |
| Backend và bảo mật | Bộ mô phỏng kiểm tra đối chiếu Origin, Turnstile, giới hạn kích thước, nội dung email đã escape, khóa gửi lại, yêu cầu trùng và đồng thời, phân quyền duyệt, xóa và phản hồi, phân trang, phạm vi token và giới hạn dữ liệu thống kê. Rà soát truy vấn tham số hóa và log theo mã tham chiếu. Test build khớp CSP với đúng hàm băm script menu. |
| Hạ tầng và dịch vụ thực | HTTPS và GET cấu hình liên hệ, GET bình luận đang hoạt động trên v1.6.8. RC kiểm với Turnstile, Resend và dữ liệu SQLite mô phỏng. Preview hiện thiếu binding D1, việc kiểm thử email thật còn chờ bộ thử riêng. |

Lighthouse 13.7.0 chế độ mobile trên bản build phục vụ tại máy kiểm thử. Kết quả trình bày theo lượt đo ngày 06/12/2026.

| Trang | Hiệu suất | Trợ năng | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Trang chủ | 97 | 100 | 100 | 100 | 2,18 s | 0,0002 |
| Dịch vụ | 97 | 100 | 100 | 100 | 2,18 s | 0,0004 |
| Bài Nhật ký | 96 | 100 | 100 | 100 | 2,33 s | 0,0005 |

Playwright và Lighthouse ghi 0 lỗi console trên mẫu đã kiểm. INP thực tế và hiệu quả chuyển đổi cần đủ lượt sử dụng thực. Ảnh Business Clarity dùng câu trả lời thử.

## Cloudflare và phương án quay lại

Cloudflare Pages dự án `zenwork` đang dùng Direct Upload và `main` là nhánh production. Deployment ổn định `8bdf35ca-84c5-4a13-81d2-5d1a488ce597` ghim v1.6.8. Ba bảng `article_comments`, `comment_submissions` và `website_metric_counts` đã có trong D1. RC dùng schema hiện tại. Time Travel có bookmark và cần xác minh lại sát lần phát hành. Các migration cũ được giữ trong Git. Pages rollback về deployment v1.6.8 giữ dữ liệu D1. Gói thanh toán thực tế chưa được xác minh. Xem [bảng migration, giới hạn tham chiếu và trình tự khôi phục](DEPLOYMENT.md).

## Đánh giá theo bảy vai trò

| Vai trò | Điểm đạt và bằng chứng | Việc còn lại | Mức độ và cách xử lý |
| --- | --- | --- | --- |
| Product Manager | Định vị studio và Nhật ký hiện rõ qua menu, đội ngũ và năm chặng hành trình. | Chưa thử với chủ doanh nghiệp lần đầu vào site. | Trung bình. Dùng hai hành trình trong `TESTING.md` để kiểm tra. |
| Khách hàng | Phạm vi, giá, gói và bước tiếp theo đều tìm được qua kịch bản trình duyệt. | Trải nghiệm nhận email thực còn chờ. | Cao trước production. Kiểm bằng hộp thư thử và mã tiếp nhận. |
| UI/UX Designer | 100 mẫu responsive, điều hướng bàn phím, axe, 3 trang Lighthouse. | Chưa kiểm trên Safari iOS, Android thật và trình đọc màn hình. | Trung bình. Bổ sung thử trên thiết bị mục tiêu. |
| Content Strategist | 20 cặp bài, 8 hướng giải pháp, 7 hồ sơ, 36 FAQ. | Một số dự án mới chỉ có bằng chứng sử dụng và chưa có tài liệu kiến trúc được phép công bố. | Trung bình. Bổ sung nguồn xác nhận trước khi đưa thêm chi tiết. |
| Backend Engineer | Mô phỏng xác minh, thư, retry, phân quyền, thống kê và giữ schema cũ. | Cần xác nhận bộ tích hợp RC với binding và hộp thư riêng. Giới hạn API thống kê đang áp dụng theo Worker isolate. | Cao cho tích hợp, thấp cho thống kê ở lưu lượng hiện tại. Chạy preview thử và theo dõi số đếm tổng hợp. |
| Business Strategist | Chi phí có thể đối chiếu, cân nhắc theo gói, Value Framework và mốc đối tác rõ. | Tỷ lệ yêu cầu phù hợp và hiệu quả dài hạn còn thiếu dữ liệu thực. | Theo dõi. Xác lập mốc đo với đối tác sau khi được đồng ý. |
| QA & Release Engineer | Kiểm thử local đạt, khôi phục khả năng hợp nhất của PR và xác minh điểm quay lại. | Cần đối chiếu check ở đúng PR head, rollout staging và phê duyệt phát hành. | Chặn phát hành đến khi đủ bằng chứng và có xác nhận riêng. |

## Quyết định phát hành

- Duyệt bản RC trong PR #5, gồm nội dung giá và phạm vi công bố hồ sơ dự án.
- Xác nhận một cấu hình thử tách khỏi production với D1, Turnstile và hộp thư dùng cho Resend. Chạy Liên hệ và kiểm duyệt bình luận end-to-end bằng dữ liệu giả.
- Khi đã đọc kết quả và quyết định đưa lên production, xác nhận riêng việc merge và deploy. Xác minh lại HEAD, deployment ổn định và bookmark D1 trước khi thực hiện. Ghi ngày phát hành chỉ khi Pages đã phục vụ bản mới.
