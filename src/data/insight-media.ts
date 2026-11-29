export type MotionScene = {
  scene: 'choice' | 'listen' | 'fit' | 'handover' | 'review' | 'library' | 'kanban' | 'measure';
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export const insightMotion: Partial<Record<string, MotionScene>> = {
  'dieu-dang-xay-trong-thoi-ai': {
    scene: 'choice', width: 800, height: 448,
    alt: 'Dòng sông tách thành hai nhánh. Cờ nhỏ đánh dấu một nhánh bên sườn đồi tím.',
    caption: 'Chọn một hướng đủ rõ để thử trước khi đầu tư thêm.',
  },
  'nghe-truoc-khi-thiet-ke': {
    scene: 'listen', width: 800, height: 448,
    alt: 'Hai cụm gợn nước gặp nhau quanh một viên sỏi nhỏ.',
    caption: 'Lời kể và điều quan sát được gặp nhau ở một tình huống cụ thể.',
  },
  'chon-cong-nghe-phu-hop': {
    scene: 'fit', width: 800, height: 449,
    alt: 'Ba khối dụng cụ khác nhau nằm cạnh một đồng hồ đo trên bàn.',
    caption: 'Thử từng công cụ bằng cùng một việc để thấy cách nào vừa với đội ngũ.',
  },
  'ban-giao-de-doi-ngu-tu-van-hanh': {
    scene: 'handover', width: 800, height: 449,
    alt: 'Một quyển hướng dẫn đặt trên cây cầu nhỏ nối hai bờ, với ngọn đèn ở bờ đối diện.',
    caption: 'Bàn giao hoàn tất khi người tiếp nhận có thể tự đi hết quy trình.',
  },
  'ai-co-nguoi-chiu-trach-nhiem': {
    scene: 'review', width: 764, height: 508,
    alt: 'Quả cầu tím nằm trong lớp kính. Một ngọn đèn chiếu sáng tờ giấy đặt bên ngoài.',
    caption: 'Giữ đầu ra AI trong phạm vi có nguồn đối chiếu và người duyệt.',
  },
  'kien-truc-noi-dung-he-sinh-thai': {
    scene: 'library', width: 764, height: 508,
    alt: 'Ba quyển sách mở ở ba nơi được nối với nhau bằng các lối đi.',
    caption: 'Tạo lối đi giữa các nội dung theo câu hỏi người đọc đang muốn giải đáp.',
  },
  'kanban-de-nhin-thay-diem-nghen': {
    scene: 'kanban', width: 764, height: 508,
    alt: 'Ba khay giấy nối nhau. Một thẻ màu vàng đang được chuyển giữa hai khay.',
    caption: 'Nhìn xem công việc dừng ở đâu trước khi đưa thêm việc vào hệ thống.',
  },
  'do-gia-tri-sau-phat-hanh': {
    scene: 'measure', width: 764, height: 508,
    alt: 'Hai hồ nước trên hai bậc địa hình phản chiếu cùng một nguồn sáng.',
    caption: 'Giữ cùng tiêu chí khi nhìn trước và sau để hiểu điều gì thực sự đổi.',
  },
};

export const insightSharePhotos: Partial<Record<string, { src: string; width: number; height: number; alt: string }>> = {
  "ai-co-nguoi-chiu-trach-nhiem": {
    "src": "/images/insights/ai-co-nguoi-chiu-trach-nhiem-photo.webp",
    "width": 1024,
    "height": 682,
    "alt": "Sổ tay mở cạnh một cây bút và đồng hồ đeo tay."
  },
  "ban-giao-de-doi-ngu-tu-van-hanh": {
    "src": "/images/insights/ban-giao-de-doi-ngu-tu-van-hanh-photo.webp",
    "width": 1024,
    "height": 627,
    "alt": "Tay cầm bút đang chuẩn bị viết trên tờ giấy trắng."
  },
  "chon-cong-nghe-phu-hop": {
    "src": "/images/insights/chon-cong-nghe-phu-hop-photo.webp",
    "width": 1024,
    "height": 682,
    "alt": "Búa, kìm, tua vít và các dụng cụ khác trên bàn gỗ."
  },
  "dieu-dang-xay-trong-thoi-ai": {
    "src": "/images/insights/dieu-dang-xay-trong-thoi-ai-photo.webp",
    "width": 1024,
    "height": 682,
    "alt": "Bảng trắng với các tuần và nhiều giấy ghi chú màu xanh."
  },
  "do-gia-tri-sau-phat-hanh": {
    "src": "/images/insights/do-gia-tri-sau-phat-hanh-photo.webp",
    "width": 1024,
    "height": 678,
    "alt": "Tờ báo cáo có biểu đồ cột và biểu đồ đường đặt trên bàn gỗ."
  },
  "kanban-de-nhin-thay-diem-nghen": {
    "src": "/images/insights/kanban-de-nhin-thay-diem-nghen-photo.webp",
    "width": 1024,
    "height": 667,
    "alt": "Bảng Kanban chia thành nhiều cột với các thẻ màu."
  },
  "kien-truc-noi-dung-he-sinh-thai": {
    "src": "/images/insights/kien-truc-noi-dung-he-sinh-thai-photo.webp",
    "width": 1024,
    "height": 576,
    "alt": "Lối đi giữa hai dãy kệ sách trong thư viện."
  },
  "nghe-truoc-khi-thiet-ke": {
    "src": "/images/insights/nghe-truoc-khi-thiet-ke-photo.webp",
    "width": 1024,
    "height": 682,
    "alt": "Một người đang viết ghi chú bên bàn họp."
  }
};
