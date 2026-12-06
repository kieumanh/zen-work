import { translate, type Language } from '../i18n/language';


export function getPhotos(lang: Language) {
  const t = translate(lang);
  const photos = {
    "dam-chieu": {
      "file": "dam-chieu",
      "alt": t('Mặt đầm phẳng lặng phản chiếu nắng vàng giữa sương đào và mây tím', 'A still lagoon reflecting gold light between peach mist and violet clouds'),
      "credit": t('Minh họa Zenwork', 'Zenwork illustration'),
      "width": 1280,
      "height": 853
    },
    "valley": {
      "file": "valley",
      "alt": t('Các lớp núi xanh nối nhau qua thung lũng lúc sáng sớm', 'Green ridges receding across an early morning valley'),
      "source": "https://pixabay.com/photos/landscape-mountains-nature-tropical-10000560/",
      "width": 1280,
      "height": 856
    },
    "horizon": {
      "file": "horizon",
      "alt": t('Sương sớm và nắng vàng trải giữa những dãy đồi', 'Morning mist and gold light between the hills'),
      "source": "https://pixabay.com/photos/sunrise-mountains-fog-swabian-jura-6670717/",
      "width": 1280,
      "height": 856
    },
    "stillness": {
      "file": "stillness",
      "alt": t('Mây thấp trôi qua rừng thông tĩnh lặng', 'Low clouds drifting through a quiet pine forest'),
      "source": "https://pixabay.com/photos/morning-mood-forest-fog-mountains-4054844/",
      "width": 1280,
      "height": 856
    },
    "forest": {
      "file": "forest",
      "alt": t('Ánh nắng xuyên qua tán rừng và chiếu lên tảng đá phủ rêu', 'Sunlight through the trees falling on a moss-covered rock'),
      "source": "https://pixabay.com/photos/forest-light-rays-sun-sunbeam-2942481/",
      "width": 1280,
      "height": 856
    },
    "fern": {
      "file": "fern",
      "alt": t('Những nhánh dương xỉ xanh trong bóng rừng', 'Green fern fronds in a shady forest'),
      "source": "https://pixabay.com/photos/ferns-leaves-green-nature-plants-7391561/",
      "width": 1280,
      "height": 856
    },
    "field": {
      "file": "field",
      "alt": t('Các luống chè xanh uốn theo triền đồi', 'Green tea rows curving along a hillside'),
      "source": "https://pixabay.com/photos/tea-field-landscape-hills-farm-2946057/",
      "width": 1280,
      "height": 856
    },
    "studio": {
      "file": "studio",
      "alt": t('Bản vẽ, thước và công cụ trên bàn thiết kế', 'Drawings, a ruler and tools on a design table'),
      "source": "https://pixabay.com/photos/drawing-architecture-plans-2284505/",
      "width": 1280,
      "height": 856
    },
    "notebook": {
      "file": "notebook",
      "alt": t('Cuốn sổ mở với bút và tách cà phê trên bàn', 'An open notebook, pen and cup of coffee on a table'),
      "source": "https://pixabay.com/photos/office-note-notebook-pen-planning-266562/",
      "width": 1280,
      "height": 856
    },
    "alpine": {
      "file": "alpine",
      "alt": t('Sương dày trôi qua những ngọn thông trên sườn núi', 'Heavy mist drifting through hillside pines'),
      "source": "https://pixabay.com/photos/alps-mountains-fog-clouds-nature-6706182/",
      "width": 1280,
      "height": 856
    },
    "lake": {
      "file": "lake",
      "alt": t('Mặt hồ phẳng lặng bên căn nhà gỗ và hàng cây', 'Still water by a wooden house and trees'),
      "source": "https://pixabay.com/photos/lake-mountains-sunset-dusk-water-192990/",
      "width": 1280,
      "height": 856
    },
    "hocThienCase": {
      "file": "hoc-thien-case",
      "alt": t('Những viên đá nằm trên nền cát được cào thành đường cong trong một khu vườn thiền', 'Stones on curved lines of raked sand in a Zen garden'),
      "source": "https://pixabay.com/photos/japanese-park-meditation-zen-5153535/",
      "width": 1280,
      "height": 854
    },
    "huongThienCase": {
      "file": "huong-thien-case",
      "alt": t('Bàn tay đang lật một trang sổ mở với cây bút đặt gần bên', 'A hand turning a notebook page with a pen nearby'),
      "source": "https://pixabay.com/photos/notebook-paper-journal-writing-pen-9141471/",
      "width": 1280,
      "height": 854
    },
    "soNoCase": {
      "file": "so-no-case",
      "alt": t('Máy tính cầm tay đặt trên các tờ hóa đơn dùng để đối chiếu', 'A calculator resting on receipts used to check the numbers'),
      "source": "https://pixabay.com/photos/finance-money-business-receipts-8206242/",
      "width": 1280,
      "height": 854
    },
    "kanbanCase": {
      "file": "kanban-case",
      "alt": t('Bảng trắng với giấy ghi chú nhiều màu và bút trong một buổi làm việc', 'A whiteboard with colorful sticky notes and pens during a work session'),
      "source": "https://pixabay.com/photos/board-pens-sticky-notes-workshop-2209239/",
      "width": 1280,
      "height": 854
    },
    "farmCase": {
      "file": "farm-case",
      "alt": t('Những luống rau xanh trong khung gỗ của một khu vườn minh họa', 'Vegetable beds in wooden frames in an illustrative garden'),
      "source": "https://pixabay.com/photos/garden-vegetables-cultivation-5440802/",
      "width": 1280,
      "height": 854
    },
    "growthPruning": {
      "file": "growth-pruning",
      "alt": t('Bàn tay cầm kéo tỉa một nhánh cây dưới bầu trời xanh', 'A hand pruning a branch against a blue sky'),
      "source": "https://pixabay.com/photos/bud-pruning-shears-gardening-2133490/",
      "width": 1280,
      "height": 853
    },
    "meetingNotes": {
      file: 'meeting-notes', alt: t('Sổ, bút và cà phê trên bàn trao đổi', 'Notebooks, pens and coffee on a work table'),
      source: 'https://pixabay.com/photos/startup-meeting-brainstorming-594090/',
      width: 1280, height: 854,
    },
    "costNotes": {
      file: 'cost-notes', alt: t('Giấy, sổ và bút trên bàn tính chi phí', 'Paper, a notebook and a pen on a desk'),
      source: 'https://pixabay.com/photos/pen-books-paper-document-office-4850075/',
      width: 1280, height: 854,
    },
    "makerDesk": {
      file: 'maker-desk', alt: t('Bàn tay ghi chú cạnh bản vẽ và máy tính', 'Hands making notes beside a plan and a computer'),
      source: 'https://pixabay.com/photos/blueprints-entrepreneur-hands-1837238/',
      width: 1280, height: 854,
    },
    "businessTable": {
      "file": "business-table",
      "alt": t('Một nhóm người ghi chép quanh bàn gỗ có máy tính và cà phê.', 'People taking notes around a table'),
      "source": "https://pixabay.com/photos/startup-start-up-people-593344/",
      "width": 1280,
      "height": 854
    },
    "shopSign": {
      "file": "shop-sign",
      "alt": t('Tấm biển giờ đóng cửa trên cửa kính của một cửa hàng.', 'A closed sign on a shop window'),
      "source": "https://pixabay.com/photos/sign-close-symbol-signing-1549650/",
      "width": 1280,
      "height": 854
    },
    "draftingPlan": {
      "file": "drafting-plan",
      "alt": t('Một bản vẽ giấy, thước thẳng và bút chì trên bàn.', 'A ruler and pencil next to a plan'),
      "source": "https://pixabay.com/photos/plan-drawing-architecture-planning-5370032/",
      "width": 1280,
      "height": 854
    }
  } as const;
  return photos;
}

export type PhotoKey = keyof ReturnType<typeof getPhotos>;
