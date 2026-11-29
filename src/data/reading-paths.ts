export const readingPaths = [
  {
    id: 'hieu-van-de',
    title: 'Hiểu vấn đề',
    description: 'Nghe người trực tiếp làm và tìm việc nên giải quyết trước.',
  },
  {
    id: 'thu-giai-phap',
    title: 'Thử giải pháp',
    description: 'Chọn một việc đủ nhỏ để thử và biết có ích hay không.',
  },
  {
    id: 'van-hanh-ban-giao',
    title: 'Vận hành và bàn giao',
    description: 'Vạch rõ trách nhiệm, cách kiểm tra kết quả và điều người tiếp nhận cần làm được.',
  },
] as const;

export const readingPathIds = readingPaths.map(path => path.id);
