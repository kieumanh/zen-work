import { translate, type Language } from '../i18n/language';
export type MotionScene = {
  scene: 'choice' | 'listen' | 'fit' | 'handover' | 'review' | 'library' | 'kanban' | 'measure';
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export function getInsightMedia(lang: Language) {
  const t = translate(lang);
  const insightMotion: Partial<Record<string, MotionScene>> = {
    'dieu-dang-xay-trong-thoi-ai': {
      scene: 'choice', width: 800, height: 448,
      alt: t('Dòng sông tách thành hai nhánh. Cờ nhỏ đánh dấu một nhánh bên sườn đồi tím.', 'A river splits. A small flag marks one branch near a purple hillside.'),
      caption: t('Mình chọn một hướng để thử trước khi đầu tư thêm.', 'I choose one direction to try before investing more.'),
    },
    'nghe-truoc-khi-thiet-ke': {
      scene: 'listen', width: 800, height: 448,
      alt: t('Hai cụm gợn nước gặp nhau quanh một viên sỏi nhỏ.', 'Two sets of ripples meet around a small pebble.'),
      caption: t('Một việc thật giúp mình đối chiếu điều nghe kể với điều nhìn thấy.', 'A real task lets me compare what I hear with what I see.'),
    },
    'chon-cong-nghe-phu-hop': {
      scene: 'fit', width: 800, height: 449,
      alt: t('Ba khối dụng cụ khác nhau nằm cạnh một đồng hồ đo trên bàn.', 'Three tools sit next to a gauge on a table.'),
      caption: t('Thử từng công cụ bằng cùng một việc để thấy cách nào vừa với đội ngũ.', 'Try each tool on the same task to see which fits the team.'),
    },
    'ban-giao-de-doi-ngu-tu-van-hanh': {
      scene: 'handover', width: 800, height: 449,
      alt: t('Một quyển hướng dẫn đặt trên cây cầu nhỏ nối hai bờ, với ngọn đèn ở bờ đối diện.', 'A handbook sits on a small bridge, with a lamp on the far bank.'),
      caption: t('Mình biết đã bàn giao xong khi người nhận tự làm được một lượt.', 'I know the handover is done when the next person can do it once on their own.'),
    },
    'ai-co-nguoi-chiu-trach-nhiem': {
      scene: 'review', width: 764, height: 508,
      alt: t('Quả cầu tím nằm trong lớp kính. Một ngọn đèn chiếu sáng tờ giấy đặt bên ngoài.', 'A purple sphere sits behind glass. A lamp lights a sheet of paper outside.'),
      caption: t('Mình giữ nguồn để đối chiếu và chốt ai sẽ đọc lại bản AI làm.', 'I keep the sources and agree on who will check the AI draft.'),
    },
    'kien-truc-noi-dung-he-sinh-thai': {
      scene: 'library', width: 764, height: 508,
      alt: t('Ba quyển sách mở ở ba nơi được nối với nhau bằng các lối đi.', 'Three open books are linked by paths.'),
      caption: t('Mình nối bài theo câu hỏi người đọc đang cần trả lời.', 'I link content around the question a reader is trying to answer.'),
    },
    'kanban-de-nhin-thay-diem-nghen': {
      scene: 'kanban', width: 764, height: 508,
      alt: t('Ba khay giấy nối nhau. Một thẻ màu vàng đang được chuyển giữa hai khay.', 'Three paper trays are connected. A yellow card is moving between two of them.'),
      caption: t('Mình xem việc hay dừng ở đâu trước khi nhận thêm việc.', 'I look for where work tends to stop before taking on more.'),
    },
    'do-gia-tri-sau-phat-hanh': {
      scene: 'measure', width: 764, height: 508,
      alt: t('Hai hồ nước trên hai bậc địa hình phản chiếu cùng một nguồn sáng.', 'Two pools on different levels reflect the same light.'),
      caption: t('Mình dùng cùng một cách đo trước và sau để xem điều gì đã đổi.', 'I use the same measure before and after to see what changed.'),
    },
  };

  const insightSharePhotos: Partial<Record<string, { src: string; width: number; height: number; alt: string }>> = {
    "ai-co-nguoi-chiu-trach-nhiem": {
      "src": "/images/insights/ai-co-nguoi-chiu-trach-nhiem-photo.webp",
      "width": 1024,
      "height": 682,
      "alt": t('Sổ tay mở cạnh một cây bút và đồng hồ đeo tay.', 'An open notebook next to a pen and watch.')
    },
    "ban-giao-de-doi-ngu-tu-van-hanh": {
      "src": "/images/insights/ban-giao-de-doi-ngu-tu-van-hanh-photo.webp",
      "width": 1024,
      "height": 627,
      "alt": t('Tay cầm bút đang chuẩn bị viết trên tờ giấy trắng.', 'A hand holding a pen over a blank sheet.')
    },
    "chon-cong-nghe-phu-hop": {
      "src": "/images/insights/chon-cong-nghe-phu-hop-photo.webp",
      "width": 1024,
      "height": 682,
      "alt": t('Búa, kìm, tua vít và các dụng cụ khác trên bàn gỗ.', 'A hammer, pliers, screwdrivers and other tools on a wooden table.')
    },
    "dieu-dang-xay-trong-thoi-ai": {
      "src": "/images/insights/dieu-dang-xay-trong-thoi-ai-photo.webp",
      "width": 1024,
      "height": 682,
      "alt": t('Bảng trắng với các tuần và nhiều giấy ghi chú màu xanh.', 'A whiteboard laid out by week, with green sticky notes.')
    },
    "do-gia-tri-sau-phat-hanh": {
      "src": "/images/insights/do-gia-tri-sau-phat-hanh-photo.webp",
      "width": 1024,
      "height": 678,
      "alt": t('Tờ báo cáo có biểu đồ cột và biểu đồ đường đặt trên bàn gỗ.', 'A report with bar and line charts on a wooden table.')
    },
    "kanban-de-nhin-thay-diem-nghen": {
      "src": "/images/insights/kanban-de-nhin-thay-diem-nghen-photo.webp",
      "width": 1024,
      "height": 667,
      "alt": t('Bảng Kanban chia thành nhiều cột với các thẻ màu.', 'A Kanban board with columns of colored cards.')
    },
    "kien-truc-noi-dung-he-sinh-thai": {
      "src": "/images/insights/kien-truc-noi-dung-he-sinh-thai-photo.webp",
      "width": 1024,
      "height": 576,
      "alt": t('Lối đi giữa hai dãy kệ sách trong thư viện.', 'An aisle between library shelves.')
    },
    "nghe-truoc-khi-thiet-ke": {
      "src": "/images/insights/nghe-truoc-khi-thiet-ke-photo.webp",
      "width": 1024,
      "height": 682,
      "alt": t('Một người đang viết ghi chú bên bàn họp.', 'Someone writing notes at a meeting table.')
    }
  };
  return { insightMotion, insightSharePhotos };
}
