export const technologySteps = [
  { icon: 'compass', result: 'Phương án đề xuất và lý do chọn.' },
  { icon: 'network', result: 'Bản thử và tiêu chí để quyết định triển khai tiếp.' },
  { icon: 'layers', result: 'Quyền truy cập, tài liệu và người phụ trách vận hành.' },
] as const;

export const technologyHandover = [
  ['Giải pháp đã kiểm chứng', 'Bản chạy được trong phạm vi đã thống nhất, kèm các trường hợp đã thử và giới hạn còn lại.'],
  ['Quyền truy cập & hướng dẫn', 'Tài khoản, vai trò, các bước vận hành thường ngày và cách khôi phục khi gặp sự cố.'],
  ['Căn cứ để cải tiến', 'Nhật ký quyết định, kết quả thử nghiệm nếu có và dấu hiệu cho thấy đã đến lúc điều chỉnh.'],
] as const;

export const technologyExample = [
  ['Chuẩn bị nguồn', 'Chọn bộ tài liệu nội bộ đã được phép sử dụng.'],
  ['Tạo bản nháp', 'AI tóm tắt và chỉ rõ nguồn để người đọc đối chiếu.'],
  ['Duyệt trước khi dùng', 'Biên tập viên kiểm tra nội dung trước khi xuất bản.'],
] as const;
