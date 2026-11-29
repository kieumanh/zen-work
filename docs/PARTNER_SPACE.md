# Zenwork Partner Space

[Bản xem thử bằng dữ liệu giả](partner-space-preview.html) mô tả đường đi của đối tác từ mốc tiếp theo đến phần việc, quyết định và hồ sơ bàn giao. Mở tệp HTML trong trình duyệt để thử các liên kết. Tệp nằm trong thư mục tài liệu và bản website chỉ lấy thư mục `public` cùng các trang Astro khi phát hành.

## Phạm vi nên thử trước

Một tổng quan cho một dự án và hai nhóm người dùng. Đối tác xem mốc đang thực hiện, người chịu trách nhiệm, tài liệu được chia sẻ, việc đang chờ quyết định và thông tin bàn giao. Zenwork vào phần điều phối riêng. Hạng mục thử đầu tiên là một mốc cùng xem và xác nhận. Chỉ thêm bảng công việc, báo cáo và yêu cầu sửa nếu chúng giúp hai bên bớt phải đối chiếu qua tin nhắn.

Kanban Zen Studio đã có cách xem việc theo bảng và lịch. Kiểm chứng khả năng dẫn từ mục gồm phần việc được chia sẻ vào Kanban. Nếu cần tích hợp, thử tài khoản dịch vụ chỉ đọc, giới hạn một không gian và một tập trường. Xác nhận quyền truy cập cho từng yêu cầu. Bản mẫu này dùng dữ liệu giả, chạy tại chỗ và dùng các liên kết trong trang.

## Dữ liệu và quyền

| Tập dữ liệu | Quan hệ | Ví dụ quyền |
| --- | --- | --- |
| Doanh nghiệp và người dùng | Bảng thành viên có khóa theo doanh nghiệp và người dùng | Admin doanh nghiệp mời thêm người trong tổ chức của mình |
| Dự án và mốc | Mỗi mục thuộc một doanh nghiệp, dự án hoặc mốc cụ thể | Thành viên có quyền xem dự án chỉ nhận dữ liệu thuộc dự án đó |
| Tài liệu và quyết định | Gắn dự án, quyền công khai cho đối tác và phiên bản | Chỉ người được giao mới chốt quyết định |
| KPI và báo cáo | Gắn với dự án, thời điểm và cách đo | Đối tác xem tài liệu đã chia sẻ |
| Yêu cầu, phản hồi và lịch sử | Gắn người tạo, dự án, thay đổi và trạng thái | Chủ đề và nhật ký yêu cầu giới hạn theo vai trò |

Mỗi truy vấn phía máy chủ cần quyền tham gia đúng doanh nghiệp và dự án. Dùng mặc định từ chối, lọc theo khóa tổ chức ở truy vấn và khi đọc đối tượng lưu trữ. Đường dẫn tải có hạn và chỉ cấp sau khi kiểm tra quyền. Cấp và thu hồi lời mời có ngày hết hạn, ghi người thực hiện thao tác quản trị. Nhật ký lưu mã và loại thao tác. Tách phần dữ liệu có bí mật sang nguồn được phân quyền hẹp hơn.

## Điều kiện mở thử

Có đối tác muốn sử dụng, biết ai tiếp nhận hỗ trợ và có một cách quay lại luồng đang dùng. Trước khi mở tài khoản, kiểm thử quyền qua hai tổ chức giả, thu hồi vai trò, thay đổi liên kết tải, khôi phục và xuất tài liệu cho đúng chủ. Xem giới hạn gói hạ tầng và điều kiện bảo mật với hai bên. Tính năng này hiện ở bước bản mẫu và đặc tả.
