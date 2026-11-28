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
