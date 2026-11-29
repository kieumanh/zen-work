export const photos = {
  "dam-chieu": {
    "file": "dam-chieu",
    "alt": "Mặt đầm phẳng lặng phản chiếu nắng vàng giữa sương đào và mây tím",
    "credit": "Minh họa Zenwork",
    "width": 1280,
    "height": 853
  },
  "valley": {
    "file": "valley",
    "alt": "Các lớp núi xanh nối nhau qua thung lũng lúc sáng sớm",
    "source": "https://pixabay.com/photos/landscape-mountains-nature-tropical-10000560/",
    "width": 1280,
    "height": 856
  },
  "horizon": {
    "file": "horizon",
    "alt": "Sương sớm và nắng vàng trải giữa những dãy đồi",
    "source": "https://pixabay.com/photos/sunrise-mountains-fog-swabian-jura-6670717/",
    "width": 1280,
    "height": 856
  },
  "stillness": {
    "file": "stillness",
    "alt": "Mây thấp trôi qua rừng thông tĩnh lặng",
    "source": "https://pixabay.com/photos/morning-mood-forest-fog-mountains-4054844/",
    "width": 1280,
    "height": 856
  },
  "forest": {
    "file": "forest",
    "alt": "Ánh nắng xuyên qua tán rừng và chiếu lên tảng đá phủ rêu",
    "source": "https://pixabay.com/photos/forest-light-rays-sun-sunbeam-2942481/",
    "width": 1280,
    "height": 856
  },
  "fern": {
    "file": "fern",
    "alt": "Những nhánh dương xỉ xanh trong bóng rừng",
    "source": "https://pixabay.com/photos/ferns-leaves-green-nature-plants-7391561/",
    "width": 1280,
    "height": 856
  },
  "field": {
    "file": "field",
    "alt": "Các luống chè xanh uốn theo triền đồi",
    "source": "https://pixabay.com/photos/tea-field-landscape-hills-farm-2946057/",
    "width": 1280,
    "height": 856
  },
  "studio": {
    "file": "studio",
    "alt": "Bản vẽ, thước và công cụ trên bàn thiết kế",
    "source": "https://pixabay.com/photos/drawing-architecture-plans-2284505/",
    "width": 1280,
    "height": 856
  },
  "notebook": {
    "file": "notebook",
    "alt": "Cuốn sổ mở với bút và tách cà phê trên bàn",
    "source": "https://pixabay.com/photos/office-note-notebook-pen-planning-266562/",
    "width": 1280,
    "height": 856
  },
  "alpine": {
    "file": "alpine",
    "alt": "Sương dày trôi qua những ngọn thông trên sườn núi",
    "source": "https://pixabay.com/photos/alps-mountains-fog-clouds-nature-6706182/",
    "width": 1280,
    "height": 856
  },
  "lake": {
    "file": "lake",
    "alt": "Mặt hồ phẳng lặng bên căn nhà gỗ và hàng cây",
    "source": "https://pixabay.com/photos/lake-mountains-sunset-dusk-water-192990/",
    "width": 1280,
    "height": 856
  },
  "hocThienCase": {
    "file": "hoc-thien-case",
    "alt": "Những viên đá nằm trên nền cát được cào thành đường cong trong một khu vườn thiền",
    "source": "https://pixabay.com/photos/japanese-park-meditation-zen-5153535/",
    "width": 1280,
    "height": 854
  },
  "huongThienCase": {
    "file": "huong-thien-case",
    "alt": "Bàn tay đang lật một trang sổ mở với cây bút đặt gần bên",
    "source": "https://pixabay.com/photos/notebook-paper-journal-writing-pen-9141471/",
    "width": 1280,
    "height": 854
  },
  "soNoCase": {
    "file": "so-no-case",
    "alt": "Máy tính cầm tay đặt trên các tờ hóa đơn dùng để đối chiếu",
    "source": "https://pixabay.com/photos/finance-money-business-receipts-8206242/",
    "width": 1280,
    "height": 854
  },
  "kanbanCase": {
    "file": "kanban-case",
    "alt": "Bảng trắng với giấy ghi chú nhiều màu và bút trong một buổi làm việc",
    "source": "https://pixabay.com/photos/board-pens-sticky-notes-workshop-2209239/",
    "width": 1280,
    "height": 854
  },
  "farmCase": {
    "file": "farm-case",
    "alt": "Những luống rau xanh trong khung gỗ của một khu vườn minh họa",
    "source": "https://pixabay.com/photos/garden-vegetables-cultivation-5440802/",
    "width": 1280,
    "height": 854
  },
  "growthPruning": {
    "file": "growth-pruning",
    "alt": "Bàn tay cầm kéo tỉa một nhánh cây dưới bầu trời xanh",
    "source": "https://pixabay.com/photos/bud-pruning-shears-gardening-2133490/",
    "width": 1280,
    "height": 853
  }
} as const;

export type PhotoKey = keyof typeof photos;
