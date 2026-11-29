export const readingPaths = [
  {
    id: 'hieu-van-de',
    title: 'Hiểu vấn đề',
    description: 'Gỡ một yêu cầu còn mơ hồ, nghe người trực tiếp làm và tìm việc cần giải quyết trước.',
  },
  {
    id: 'thu-giai-phap',
    title: 'Thử giải pháp',
    description: 'Chọn công cụ và phạm vi thử từ một việc có thể quan sát, so sánh hoặc đối chiếu.',
  },
  {
    id: 'van-hanh-ban-giao',
    title: 'Vận hành và bàn giao',
    description: 'Vạch rõ trách nhiệm, cách kiểm tra kết quả và điều người tiếp nhận cần làm được.',
  },
] as const;

export const readingPathIds = readingPaths.map(path => path.id);
