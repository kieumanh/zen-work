export const technologySteps = [
  { icon: 'compass', result: 'Phương án đề xuất và lý do chọn.' },
  { icon: 'network', result: 'Bản thử và cách biết có đáng làm tiếp.' },
  { icon: 'layers', result: 'Quyền truy cập, tài liệu và người phụ trách vận hành.' },
] as const;

export const technologyHandover = [
  ['Bản đã dùng thử', 'Bản chạy được trong phạm vi đã thống nhất, kèm các trường hợp đã thử và giới hạn còn lại.'],
  ['Tài khoản và cách dùng', 'Tài khoản, vai trò, các bước vận hành thường ngày và cách khôi phục khi gặp sự cố.'],
  ['Điều đã học để làm tiếp', 'Nhật ký quyết định, kết quả thử nghiệm nếu có và dấu hiệu cho thấy đã đến lúc điều chỉnh.'],
] as const;

export const technologyExample = [
  ['Chuẩn bị nguồn', 'Chọn bộ tài liệu nội bộ đã được phép sử dụng.'],
  ['Tạo bản nháp', 'AI tóm tắt và chỉ rõ nguồn để người đọc đối chiếu.'],
  ['Duyệt trước khi dùng', 'Biên tập viên kiểm tra nội dung trước khi xuất bản.'],
] as const;
