# Zenwork v1.7.0

Bản nâng cấp lấy việc khách đang gặp làm điểm bắt đầu. Zenwork cho khách thấy ai làm cùng, có thể thử gì trước, giá nào đã công bố và cách tự tiếp quản sau khi xong. [Zenwork](https://zenwork.io.vn/vi/) · [Lịch sử phiên bản](https://zenwork.io.vn/vi/phien-ban/)

Bản gốc để đối chiếu là v1.6.1 tại commit `76206f8b778fcec40686b31a4b24fa98aae3dd82`, trên Cloudflare Pages nhánh production `main`. Quy trình so commit, kiểm tra và quay về bản trước nằm trong [hướng dẫn triển khai](DEPLOYMENT.md).

## Thay đổi theo góc nhìn người dùng

| Mặt | Trước | Bây giờ |
| --- | --- | --- |
| Hướng đi | Trang chủ mở bằng năng lực và hai ví dụ. | Khách thấy việc mình đang vướng, chọn một hướng hoặc đọc một hồ sơ trước khi tìm hiểu sâu. |
| Người trực tiếp làm | Kiều Mạnh được giới thiệu qua hành trình cá nhân. | Hương Thiền và Kiều Mạnh có phần việc riêng, một đầu mối trao đổi và mô hình Flow Arc minh họa cách cùng làm. |
| Giá và cách hợp tác | Phạm vi và chi phí trao đổi trực tiếp. | Có ba giá gói chính, phí gia hạn tên miền ghi riêng, ba đề xuất ưu đãi kết hợp và mốc 3–6 tháng cùng 1–3 năm. |
| Giải pháp và bằng chứng | Mở mục năng lực hoặc đi qua một vài hồ sơ. | Tám hướng theo việc, năm lĩnh vực và bảy hồ sơ có tình huống ban đầu, thay đổi, cách đo và phần còn cần xác nhận. |
| Tự tìm hiểu | Góc nhìn có 14 bài và biểu mẫu liên hệ. | Có 20 bài, tìm kiếm tiếng Việt, 36 câu hỏi, 10 tài liệu chữ tải về, Business Clarity và hai bảng tính. |
| Quyền tự chủ | Có mẫu phạm vi và ví dụ nghiệm thu. | Có phần quyền truy cập, bàn giao, mốc có thể dừng và cách kiểm tra khả năng tự làm tiếp. |
| Bảo trì | Nội dung lưu cùng các trang tĩnh. | Bảng giá, sơ đồ, câu hỏi, tiêu chí tự đánh giá và ca dự án có dữ liệu riêng dùng chung cho trang đọc, tìm kiếm và kiểm thử. |

## Phần đưa vào bản mới

- **Chiến lược và thương hiệu.** Hành trình từ hiểu, tìm bằng chứng, xem chi phí đến gửi lời nhắn. Logo, màu, kiểu chữ, bài và cẩm nang từ các phiên bản trước được kế thừa. Hương Thiền dùng minh họa vai trò. Ảnh Kiều Mạnh đến từ hồ sơ hiện có.
- **Nội dung và dịch vụ.** Gói website 6.600.000 ₫ gồm thiết kế nhận diện, xây, hosting, bản quyền công nghệ theo phạm vi, bảo mật và bảo trì năm đầu. Doanh nghiệp tự gia hạn tên miền. Ứng dụng 6–10 triệu đồng áp dụng doanh nghiệp siêu nhỏ, startup và doanh nghiệp vừa. Hệ sinh thái 18 triệu đồng cho 3 tháng hoặc 33 triệu đồng cho 6 tháng. Kiểm tra lại ở các mốc 1, 2 và 3 năm theo thỏa thuận. Combo trên website là đề xuất. [Dịch vụ và chi phí](https://zenwork.io.vn/vi/dich-vu/)
- **Giao diện.** Điều hướng gọn ở màn hình nhỏ, có lối về Đồng hành và Tìm nội dung. Minh họa vòng tròn doanh nghiệp, hai luồng phụ trách, vòng lặp sáu bước, trước và sau và biểu đồ có cách đọc bằng chữ, dùng được khi giảm chuyển động.
- **Công cụ.** Business Clarity có 7 hoặc 28 câu. Hai chế độ có bản làm dở riêng. Điểm thiếu dữ liệu để trống, có bảng điểm, radar, việc đề xuất theo mục tiêu, gợi ý 30/90/180 ngày, so lượt đã lưu, xóa và in hay lưu PDF. Hai bảng tính trong Labs giúp so việc và tính chi phí theo công thức hiển thị. [Business Clarity](https://zenwork.io.vn/vi/tu-danh-gia/)
- **Backend và dữ liệu.** Liên hệ nhanh dùng lại Turnstile và Resend. Phần chi tiết tùy chọn, tóm tắt chỉ đi kèm khi người gửi đánh dấu. Mã trao đổi chỉ hiện khi dịch vụ nhận gửi trả kết quả. Giữ D1 và các bảng bình luận. Kiểm tra quyền kiểm duyệt qua các ca giả lập. Thêm bảng riêng cho thống kê. Mốc khôi phục D1 được lấy trước phát hành. Kiểm soát đầu vào, giới hạn kích thước, nguồn gọi, phạm vi mã kiểm duyệt và thời gian chờ dịch vụ giữ tại máy chủ.
- **Thống kê.** Đếm theo ngày UTC và mã loại lượt, nếu người đọc bật chia sẻ trong Quyền riêng tư. Không dùng định danh cá nhân hay câu trả lời làm dữ liệu thống kê. Theo dõi số lượt vào Giải pháp, đọc hồ sơ, Đồng hành, dùng công cụ, tải mẫu và liên hệ để chọn phần cần kiểm tra thêm.
- **SEO.** Giữ 39 địa chỉ cũ trong sitemap, có 64 địa chỉ cuối. Kiểm canonical, một H1 mỗi trang, đường dẫn trong trang và văn bản mô tả. Dữ liệu có cấu trúc cho đường dẫn, Zenwork, người phụ trách, bài viết và giá website.

### Đối chiếu các chủ đề bài viết

| Chủ đề | Bài đã viết hoặc cập nhật |
| --- | --- |
| Phát triển, thay đổi và biết dừng | [Doanh nghiệp phát triển thật sự cần gì?](https://zenwork.io.vn/vi/insights/doanh-nghiep-phat-trien-that-su-can-gi/) |
| Số hóa và khi nào cần phần mềm riêng | [Vì sao số hóa lại thêm việc?](https://zenwork.io.vn/vi/insights/so-hoa-bot-viec/) |
| Khi nên dùng AI và Creative Zen khi quyết định | [AI có người chịu trách nhiệm](https://zenwork.io.vn/vi/insights/ai-co-nguoi-chiu-trach-nhiem/) và [Điều gì đáng xây?](https://zenwork.io.vn/vi/insights/dieu-dang-xay-trong-thoi-ai/) |
| Đầu tư công nghệ | [Chọn công nghệ phù hợp](https://zenwork.io.vn/vi/insights/chon-cong-nghe-phu-hop/) và [Một sản phẩm số tốn gì sau ngày bàn giao?](https://zenwork.io.vn/vi/insights/chi-phi-sau-ban-giao/) |
| Chọn hướng, thực hiện, quản lý sản phẩm và dự án | [Ai chọn hướng đi, ai giúp việc đến đích?](https://zenwork.io.vn/vi/insights/tu-huong-di-den-viec-lam/) |
| Đo giá trị thực | [Đo giá trị sau phát hành](https://zenwork.io.vn/vi/insights/do-gia-tri-sau-phat-hanh/) |
| Giữ bản sắc và xem lại cách kinh doanh | [Phát triển mà vẫn giữ điều khách nhớ về mình](https://zenwork.io.vn/vi/insights/giu-ban-sac-khi-phat-trien/) |
| Giữ quyền tự chủ | [Bàn giao để đội ngũ tự vận hành](https://zenwork.io.vn/vi/insights/ban-giao-de-doi-ngu-tu-van-hanh/) |
| Hai năng lực bổ trợ | [Hai người cùng làm một việc dễ dùng](https://zenwork.io.vn/vi/insights/hai-nguoi-cung-mot-cong-viec/) |
| Từ ý tưởng đến sản phẩm và nghe trước khi xây | [Điều gì đáng xây?](https://zenwork.io.vn/vi/insights/dieu-dang-xay-trong-thoi-ai/) và [Nghe trước khi thiết kế](https://zenwork.io.vn/vi/insights/nghe-truoc-khi-thiet-ke/) |
| Con người, công nghệ và hệ sinh thái | [Một doanh nghiệp phát triển như một hệ sinh thái ra sao?](https://zenwork.io.vn/vi/insights/phat-trien-nhu-mot-he-sinh-thai/) |

Góc nhìn có thêm sáu bài dài từ 1.500 đến 2.000 chữ, với ảnh Pixabay và minh họa động đi cùng tình huống. Chủ đề gần nhau được đặt chung để người đọc theo một câu chuyện trọn vẹn.

## Kiểm tra kỹ thuật và giao diện

- Bộ kiểm tra Astro và kiểm tra build xác nhận 66 trang HTML, 64 địa chỉ trong sitemap và các tham chiếu nội bộ. Kiểm kiểu dữ liệu, quy tắc chấm điểm, cách tìm không dấu, nội dung bảng giá và gói kết hợp.
- Kiểm thử Chromium trên 15 trang đại diện với 360, 390, 768, 1024, 1440 và 1920 px. Đã sửa chỗ thanh điều hướng vượt chiều rộng ở 1024 px rồi kiểm tra lại.
- Kiểm tra menu bằng phím và Escape, bảng giá, giảm chuyển động, tìm kiếm, FAQ, tải tài liệu và hai công cụ tính. Với Business Clarity đã thử trả lời thiếu, khôi phục bản làm dở, lưu, so, bỏ lưu, chế độ in và xóa. Mẫu liên hệ kiểm tra cả có và chưa chọn gửi kèm. Bình luận và email dùng dữ liệu giả qua bộ kiểm thử.
- Đối chiếu các URL nguồn công khai của hồ sơ, gồm website, portfolio và kho mã. Mười hai URL phản hồi HTTP 200 sau chuyển hướng.
- Kiểm tra cổng gửi và bình luận bằng tình huống hợp lệ và bị từ chối, hạn mức nội dung, lỗi dịch vụ và gửi lại. Cloudflare Free giới hạn số lượt dồn vào các địa chỉ API, bên cạnh xác minh Turnstile. [Tài liệu Cloudflare WAF](https://developers.cloudflare.com/waf/rate-limiting-rules/)

### Đo trong phòng thử nghiệm

Lighthouse dùng cùng chế độ điện thoại và mô phỏng mạng qua bản tĩnh. Cả bảy lượt có 100 điểm Accessibility, Best Practices và SEO. Bảng dưới đây ghi điểm Performance, LCP và CLS từng lượt. Đây là dữ liệu kiểm thử, cần đo thêm trên thiết bị và mạng của khách hàng.

| Trang | Bản | Performance | LCP | CLS |
| --- | --- | ---: | ---: | ---: |
| Trang chủ | 1.6.1 | 50 | 3,24 giây | 0,203 |
| Trang chủ | 1.7.0 | 68 | 2,93 giây | 0 |
| Dịch vụ | 1.6.1 | 98 | 2,35 giây | 0 |
| Dịch vụ | 1.7.0 | 95 | 2,41 giây | 0 |
| Về Zenwork | 1.6.1 | 89 | 2,86 giây | 0,137 |
| Về Zenwork | 1.7.0 | 96 | 2,71 giây | 0 |
| Business Clarity | 1.7.0 | 96 | 2,72 giây | 0 |

Trang chủ còn dưới mục tiêu 90 điểm. LCP ở trang chủ, Về Zenwork và Business Clarity còn hơi cao so với mốc 2,5 giây. Menu dùng cơ chế mở của trình duyệt, họa tiết chuyển động khi hiện trong màn hình. Các trang được đo của v1.7.0 có CLS bằng 0 trong lượt này.

## Nếu là khách đến lần đầu

Mình có thể chọn tình huống “Công việc đang quá nhiều bước”, xem hồ sơ Kanban và hiểu được việc thay đổi trước khi xem giá. Trang Đồng hành nói rõ lúc nào hai bên cùng đọc kết quả và cách người ở doanh nghiệp tự tiếp quản. Công cụ tự đánh giá cho mình một việc có thể thử trước khi gửi lời nhắn. Phần “Hương Thiền và Kiều Mạnh” cho biết mình trao đổi với ai và ai xem phần phía sau.

Điều còn cần hỏi là một gói sẽ gồm bao nhiêu trang hoặc tính năng cụ thể, công sức người bên mình cần dành, ưu đãi combo nào được chốt và hỗ trợ dài hạn hết bao nhiêu. Đây là những phần phải đi cùng phạm vi. Số liệu từ hồ sơ hiện giúp hiểu điều đã xây và cách thử. Muốn kết luận về hiệu quả kinh doanh còn cần số liệu của từng dự án và cách đo trước, sau phù hợp.

## Phần chờ dữ liệu hoặc quyết định

- **Ưu đãi.** Ba gói kết hợp có tổng giá dịch vụ và quyền lợi đề xuất. Mức ưu đãi áp dụng được chốt trong báo giá. Việc giới thiệu khách hoặc kết nối cơ hội đi theo nhu cầu và sự đồng ý.
- **Hồ sơ.** Cần số liệu được phép chia sẻ, nhận xét có sự đồng ý và ca sử dụng thực tế để chứng minh tác động. Hương Thiền dùng minh họa cho đến khi có ảnh thật được phép dùng.
- **Partner Space.** Có bản xem thử dữ liệu giả và đặc tả quyền. Chọn một nhu cầu thật trước khi mở tài khoản. Nên thử dùng Kanban Zen Studio theo phạm vi hẹp để tránh xây hai nơi cho cùng việc. [Đặc tả và bản xem thử](PARTNER_SPACE.md)
- **Đo lường.** Chưa có số liệu người dùng thật, khảo sát, kết quả kinh doanh hoặc INP thực địa cho bản mới. Cần mời khách thực hiện các việc đọc và bắt đầu hợp tác. [Kịch bản dùng thử](USABILITY.md)
- **Công cụ.** Bản này ưu tiên Business Clarity và hai bảng tính. Các công cụ ROI, Business Model Canvas và những công cụ mở rộng của Labs đứng sau nhu cầu được kiểm tra.
