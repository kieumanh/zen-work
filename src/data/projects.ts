import { translate, type Language } from '../i18n/language';
import { getPaths, guidePath } from '../i18n/paths';
import type { PhotoKey } from './media';

export const livingZenGuide = {
  pdf: 'https://raw.githubusercontent.com/kieumanh/huong-thien-nature-web/49d7db8aace5c493460dbd3e527b1f8153f64d4f/brand/guidelines/brand-book-web.pdf',
  source: 'https://github.com/kieumanh/huong-thien-nature-web/tree/main/brand',
} as const;

export const kanbanBoard = {
  src: '/images/projects/kanban-board-demo.jpg',
  width: 1348,
  height: 926,
  application: 'https://kanban.huongthiennature.com/',
} as const;

type Reference = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  field: string;
  photo: PhotoKey;
  pattern: 'flow' | 'orbit' | 'grid' | 'layers';
  status: string;
  href: string;
  introduction: string;
  context: string;
  solution: string;
  role: string;
  evidence: string;
};

export type PortfolioProject = Project & {
  milestone: { date: string; label: string; note: string; source: Reference };
  cover: { key: string; alt: string; height: number };
  brand: {
    logo: string;
    concept: string;
    typography: string;
    colors: [string, string][];
    reference?: Reference;
  };
  impact: { value: string; check: string };
  decisions?: { method: string; deliverable: string; verify: string; service: string };
  alternate?: Reference;
};

export function getProjects(lang: Language) {
  const t = translate(lang);
  const portfolioProjects: PortfolioProject[] = [
    {
      slug: 'hoc-thien-da-nang',
      name: 'Học Thiền Đà Nẵng',
      field: t('Website cộng đồng', 'Community website'),
      photo: 'stillness',
      pattern: 'orbit',
      status: t('Website công khai', 'Public website'),
      href: 'https://www.hocthiendanang.com/',
      introduction: t('Mình làm website để người mới tìm hiểu cộng đồng, đọc tài liệu và xem những hoạt động thiền ở Đà Nẵng.', 'I worked on a site where newcomers can learn about the community, read resources and find meditation activities in Da Nang.'),
      context: t('Trước khi đến, người mới cần biết cộng đồng thực hành ra sao và cách nào hợp với họ.', 'Before coming, newcomers need to know how the community practices and what might suit them.'),
      solution: t('Mình gom lời giới thiệu, hướng dẫn thực hành, tài liệu hỗ trợ và câu hỏi thường gặp để người đọc tìm được điều cần biết trước khi liên hệ.', 'I put the introduction, practice instructions, resources and common questions together so readers can find what they need before reaching out.'),
      role: t('Mình tham gia xây dựng website cho dự án cộng đồng Học Thiền Đà Nẵng.', 'I helped build the website for the Học Thiền Đà Nẵng community.'),
      evidence: t('Bạn có thể đọc chuyện cộng đồng hình thành, các cách thực hành và câu hỏi thường gặp trên website.', 'On the website you can read how the community started, its practices and frequently asked questions.'),
      impact: {
        value: t('Người mới có một chỗ để tìm hiểu cộng đồng và đọc câu trả lời trước khi nhắn hỏi.', 'Newcomers can learn about the community and find answers before they have to send a message.'),
        check: t('Thử mở trang chủ và tìm ba điều: cộng đồng bắt đầu ra sao, người mới cần chuẩn bị gì và nên hỏi ở đâu.', 'Try starting on the homepage and find three things: how the community began, what a newcomer needs to know and where to ask a question.'),
      },
      milestone: {
        date: '2025-01', label: t('Tháng 1/2025', 'January 2025'), note: t('Mình ghi mốc xây website theo portfolio.', 'I record the build date as shown in my portfolio.'),
        source: { label: t('Hành trình của mình', 'My journey'), href: 'https://kieumanh.github.io/Portfolio/#journey' },
      },
      cover: { key: 'thien', alt: t('Một nhóm ngồi thực hành ngoài trời trong ảnh chia sẻ của Học Thiền Đà Nẵng', 'A group practicing outdoors in a photo shared by Học Thiền Đà Nẵng'), height: 750 },
      brand: {
        logo: 'thien-logo.webp',
        concept: t('Mình dùng logo từ website cộng đồng và đặt ảnh người thật trong các buổi thực hành ở vị trí chính.', 'I use the community website logo and put photos of people in actual practice sessions front and center.'),
        typography: t('Website dùng Playfair Display và Lato.', 'The site uses Playfair Display and Lato.'),
        colors: [[t('Mực', 'Ink'), '#333333'], [t('Nền sáng', 'Light background'), '#FFFFFF']],
      },
    },
    {
      slug: 'huong-thien-nature',
      name: t('Hệ sinh thái Hương Thiền Nature', 'Hương Thiền Nature ecosystem'),
      field: t('Nhận diện và website nội dung', 'Identity and content website'),
      photo: 'field',
      pattern: 'flow',
      status: t('Website công khai', 'Public website'),
      href: 'https://huongthiennature.com/vi/',
      introduction: t('Ở đây người đọc có thể tìm hiểu lối sống thuận tự nhiên, đọc tản văn và tìm những chương trình thực hành của Hương Thiền Nature.', 'Readers can explore living close to nature, read essays and find Hương Thiền Nature\'s practice programs.'),
      context: t('Khi bài viết, hoạt động và sản phẩm cùng nhiều lên, mình thấy người mới cần một chỗ dễ bắt đầu.', 'As articles, activities and products grew, I saw that newcomers needed a clear starting point.'),
      solution: t('Mình sắp xếp theo những việc người đọc đến để làm: nghe chuyện, đọc bài, tìm cách thực hành hoặc khám phá một nhánh khác.', 'I arranged the site around what people came to do: hear the story, read, find a practice or explore another branch.'),
      role: t('Mình cùng xây website và định hướng hệ sinh thái. Phần mình làm nối nội dung, nhận diện và công cụ vận hành.', 'I helped build the site and set the ecosystem\'s direction. My part brings together content, identity and the tools that keep it running.'),
      evidence: t('Bạn có thể mở trang hệ sinh thái, tản văn, khóa thực hành và những câu chuyện.', 'You can open the ecosystem, essays, practice programs and stories.'),
      impact: {
        value: t('Người mới có thể chọn đọc câu chuyện, tìm bài thực hành hoặc xem các nhánh khác ngay từ lần ghé đầu.', 'On a first visit, someone can choose to read the story, find an exercise or explore other branches.'),
        check: t('Từ trang Hệ sinh thái, thử tìm lối cho người mới. Đi tới một bài hoặc lịch thực hành và xem bạn có dễ nhận ra mình đang ở mục nào không.', 'From the ecosystem page, find the newcomer path. Follow it to an article or practice schedule and see how easily you can tell where you are.'),
      },
      milestone: {
        date: '2026-10', label: t('Tháng 10/2026', 'October 2026'), note: t('Đây là mốc mã nguồn trên GitHub. Mình vẫn tiếp tục sửa website sau đó.', 'This is the source milestone on GitHub. I\'ve kept working on the site since then.'),
        source: { label: t('Mã nguồn Hương Thiền Nature', 'Hương Thiền Nature source code'), href: 'https://github.com/kieumanh/huong-thien-nature-web' },
      },
      cover: { key: 'huong', alt: t('Ảnh chia sẻ Hương Thiền Nature với biểu trưng tam giác và thông điệp Living Zen trên nền tím đêm', 'Hương Thiền Nature sharing image with a triangle mark and Living Zen message on night purple'), height: 525 },
      brand: {
        logo: 'huong-logo.webp',
        concept: t('Living Zen dùng hình tam giác và ảnh thiên nhiên. Mình dùng xanh rừng để thấy gần gũi, tím lan cho phần nội tâm và vàng kim cho chỗ cần nhấn.', 'Living Zen uses a triangle and images of nature. Forest green feels familiar, orchid purple serves reflective content and gold marks accents.'),
        typography: t('Dancing Script dành cho câu ngắn, Lora dành cho tiêu đề và bài đọc, Be Vietnam Pro cho tài liệu in.', 'Dancing Script is for short expressive lines, Lora for headlines and reading, and Be Vietnam Pro for print documents.'),
        colors: [[t('Xanh rừng', 'Forest green'), '#243F32'], [t('Tím lan', 'Orchid purple'), '#713C63'], [t('Vàng kim', 'Gold'), '#F4C76B']],
        reference: { label: t('Đọc cẩm nang Living Zen', 'Read the Living Zen guide'), href: guidePath(lang) },
      },
      decisions: {
        method: t('Mình mở lối theo việc người đọc muốn làm. Một câu chuyện có thể dẫn tới tản văn hoặc buổi thực hành. Người viết có thể mở cẩm nang Living Zen khi cần kiểm tra cách dùng nhận diện.', 'I made paths around what people want to do. A story can lead to an essay or practice. Writers can check the Living Zen guide when they need to make a brand decision.'),
        deliverable: t('Mình đưa lên trang hệ sinh thái, tản văn, khóa thực hành và một bản cẩm nang để đọc ngay trên web.', 'I published the ecosystem, essays, practice programs and a web edition of the guide.'),
        verify: t('Thử bắt đầu từ một bài được chia sẻ rồi tìm lịch thực hành hiện hành. Bạn có thể kiểm tra đường dẫn ngay trên web. Để biết dễ tìm đến đâu, mình cần quan sát thêm người mới làm thử.', 'Open a shared article and try finding the current practice details. You can check the links on the site. To see how easy it is, I\'d need to watch newcomers try it.'),
        service: 'thiet-ke',
      },
    },
    {
      slug: 'so-no-an-tam',
      name: 'Sổ Nợ An Tâm',
      field: t('Sổ theo dõi khoản vay và cho vay', 'Personal debt tracker'),
      photo: 'notebook',
      pattern: 'grid',
      status: t('Ứng dụng công khai', 'Public app'),
      href: 'https://so-no-an-tam.huongthiennature.com/',
      introduction: t('Mình làm một chỗ để ghi khoản vay, khoản cho vay, từng lần trả và số còn lại.', 'I built one place to record loans in both directions, each payment and what\'s left.'),
      context: t('Khi tiền, ngày hẹn và từng lần trả nằm ở nhiều chỗ, rất khó biết khoản nào sắp đến hạn hoặc còn bao nhiêu.', 'When amounts, dates and payments live in several places, it\'s hard to know what\'s due next or how much is left.'),
      solution: t('Mình đưa khoản vay, lịch trả và những lần đã trả vào chung một sổ. Khi mở tổng quan, bạn có thể đọc số đã trả cạnh số còn nợ.', 'I put each loan, its schedule and recorded payments in one ledger. The overview shows amount paid next to amount remaining.'),
      role: t('Mình xây ứng dụng và sửa tiếp từ cách ghi giao dịch đến cách đọc công nợ.', 'I built and refined the app, from recording transactions to reading what\'s owed.'),
      evidence: t('Bạn có thể xem tên, nhận diện và lối vào ở trang đăng nhập.', 'The public sign-in page shows the app and its current identity.'),
      impact: {
        value: t('Bạn đọc số đã trả và còn lại cùng lúc. Mỗi lần thanh toán được ghi riêng để có thể xem lại số nào đã đổi.', 'You can read the paid and remaining amounts together. Each payment has its own entry so you can trace what changed.'),
        check: t('Trong tài khoản thử, tạo một khoản và xem khoản vay, kỳ hạn và từng lần trả được nối ra sao.', 'In a test account, create a loan and see how it connects to its installments and individual payments.'),
      },
      milestone: {
        date: '2026-10', label: t('Tháng 10/2026', 'October 2026'), note: t('Ảnh giao diện v1.4.6 lưu ngày 08/10/2026 là một mốc cho thấy ứng dụng đã có trong tháng đó.', 'A v1.4.6 screenshot saved on October 8, 2026 shows the app existed by that month.'),
        source: { label: t('Xem trong portfolio của mình', 'See it in my portfolio'), href: 'https://kieumanh.github.io/Portfolio/#projects' },
      },
      cover: { key: 'sono', alt: t('Ảnh giới thiệu Sổ Nợ An Tâm với biểu tượng cuốn sổ xanh và khóa vàng', 'Sổ Nợ An Tâm cover with a green notebook icon and gold lock'), height: 525 },
      brand: {
        logo: 'sono-logo.webp',
        concept: t('Cuốn sổ và chiếc khóa gợi cảm giác yên tâm khi ghi chép. Mình dùng xanh cho phần đã trả và cam cho phần còn phải theo dõi.', 'The notebook and lock suggest peace of mind in keeping records. I use green for what\'s paid and orange for what still needs attention.'),
        typography: t('Mình dùng Be Vietnam Pro cho giao diện tiếng Việt.', 'I use Be Vietnam Pro for the Vietnamese interface.'),
        colors: [[t('Xanh chủ đạo', 'Primary green'), '#12634E'], [t('Xanh tiến độ', 'Progress green'), '#287451'], [t('Cam công nợ', 'Balance orange'), '#B86D12']],
      },
    },
    {
      slug: 'kanban-zen-studio',
      name: 'Kanban Zen Studio',
      field: t('Ứng dụng quản lý dự án', 'Project management app'),
      photo: 'studio',
      pattern: 'grid',
      status: t('Ứng dụng công khai', 'Public app'),
      href: kanbanBoard.application,
      introduction: t('Một chỗ để lên kế hoạch bằng Kanban, Timeline, Lịch và Gantt, cùng ghi chú và danh sách việc nhỏ bên trong.', 'One place to plan work with Kanban, timeline, calendar and Gantt views, plus notes and checklists.'),
      context: t('Có lúc ý tưởng ở một chỗ, người nhận việc ở chỗ khác và hạn hẹn nằm trong lịch. Mỗi lần hỏi tiến độ lại phải ghép chúng lại.', 'Ideas can live in one place, assignments in another and deadlines on a calendar. Every progress check means putting the picture back together.'),
      solution: t('Mình dùng tab để chuyển dự án, cho một việc xuất hiện trên bảng và lịch, rồi để ghi chú trong cùng chỗ làm việc.', 'I use tabs to switch projects, show a task on both the board and calendar and keep notes in the same workspace.'),
      role: t('Mình thiết kế và xây ứng dụng.', 'I designed and built the app.'),
      evidence: t('Bạn có thể xem các chế độ và cách mình tổ chức việc trong cổng ứng dụng và portfolio.', 'The app portal and portfolio show the views and how I organize the work.'),
      impact: {
        value: t('Bảng cho biết việc đang ở đâu, lịch cho biết ngày nào cần làm, còn checklist giữ bước nhỏ cần làm tiếp.', 'The board shows where a task stands, the calendar shows when it\'s due, and the checklist holds the next small step.'),
        check: t('Tạo hai việc có ngày hẹn. Xem chúng trên bảng rồi chuyển sang lịch để thấy ngày nào hai việc trùng nhau.', 'Add two tasks with due dates. Look at the board, then switch to the calendar and see where the dates overlap.'),
      },
      milestone: {
        date: '2026-10-25', label: t('Tháng 10/2026', 'October 2026'), note: t('Mình cập nhật hồ sơ v1.7.0 ngày 25/10/2026.', 'I updated the v1.7.0 project profile on October 25, 2026.'),
        source: { label: t('Hồ sơ Kanban trong portfolio', 'Kanban project in my portfolio'), href: 'https://kieumanh.github.io/Portfolio/projects/kanban-studio-project/' },
      },
      cover: { key: 'kanban', alt: t('Ảnh giới thiệu Kanban Zen Studio có hình minh họa bảng Kanban và dải màu tím hồng cam', 'Kanban Zen Studio cover with a board and a purple, pink and orange gradient'), height: 525 },
      brand: {
        logo: 'kanban-logo.svg',
        concept: t('Mình ghép biểu tượng con mắt với tím, hồng và cam. Nền tím nhạt chừa chỗ để đọc bảng việc và nhãn trạng thái.', 'I pair the eye mark with purple, pink and orange. A pale purple background leaves room to read the board and status labels.'),
        typography: t('Mình dùng chữ sans-serif, phân rõ tiêu đề, tên bảng và tên việc.', 'I use sans-serif type and distinguish headings, board names and task names.'),
        colors: [[t('Tím', 'Purple'), '#7544B8'], [t('Hồng', 'Pink'), '#D76AA1'], [t('Cam', 'Orange'), '#EF9656']],
      },
      decisions: {
        method: t('Mình để cùng một việc hiện qua nhiều cách nhìn. Mỗi góc trả lời một câu: việc đang ở đâu, hẹn ngày nào và cần làm gì tiếp.', 'I keep one task across several views. Each answers a different question: where is it, when is it due and what comes next?'),
        deliverable: t('Bạn có thể xem bảng, lịch, timeline, Gantt và ghi chú trong hồ sơ công khai. Để tự thử với dữ liệu mẫu, hãy dùng một tài khoản.', 'You can see the board, calendar, timeline, Gantt and notes in the public profile. Use an account to try them with sample data.'),
        verify: t('Thử tạo hai việc có ngày hẹn gần nhau, đưa một việc sang bước chờ rồi mở lịch. Việc thử này cho biết tên và ngày có khớp giữa các góc nhìn. Để biết nhóm làm nhanh hơn không, cần quan sát một lượt dùng thật.', 'Add two tasks with nearby due dates, move one to waiting, then open the calendar. This checks that tasks and dates match between views. To know whether a team works faster, observe a real trial.'),
        service: 'kham-pha',
      },
    },
    {
      slug: 'gui-yeu-thuong-vao-dat',
      name: 'Farm Gửi yêu thương vào đất',
      field: t('Kể chuyện khu vườn trên website', 'A farm website and its story'),
      photo: 'field',
      pattern: 'layers',
      status: t('Website công khai', 'Public website'),
      href: 'https://guiyeuthuongvaodat.com/',
      introduction: t('Mình làm website kể chuyện vườn thuận tự nhiên của Lê Lam Sơn ở Cư M’gar, Đắk Lắk và hướng dẫn người muốn ghé.', 'I built a site to share Lê Lam Sơn\'s natural garden in Cư M’gar, Đắk Lắk and help people plan a visit.'),
      context: t('Trước khi đi, người ghé muốn biết vườn trông ra sao, chú Sơn chăm đất thế nào và họ có thể làm gì ở đó.', 'Before visiting, readers want to picture the garden, see how Sơn cares for the soil and know what they might do there.'),
      solution: t('Mình ghép lời kể của chủ vườn, ảnh thật, bài về đất sống và cách ghé để người đọc theo được câu chuyện qua các mùa.', 'I put together the grower\'s story, real photos, writing about living soil and visitor information so readers can follow the garden through the seasons.'),
      role: t('Mình phụ trách xây và cập nhật website. Lê Lam Sơn là người chăm vườn và kể lại kinh nghiệm thực hành ở đó.', 'I built and updated the site. Lê Lam Sơn cares for the garden and shares the practice behind it.'),
      evidence: t('Bạn có thể đọc chuyện, xem ảnh, tìm bài học làm vườn và cách chuẩn bị chuyến ghé.', 'You can read stories, see images, find growing notes and plan a visit.'),
      impact: {
        value: t('Người đọc có thể thấy một việc chăm đất, hình dung nơi sẽ đến và biết cần chuẩn bị gì trước chuyến đi.', 'Readers can see how the soil is cared for, picture the place and find out what to prepare before going.'),
        check: t('Từ một bài kể chuyện, thử tìm một ví dụ chăm đất rồi tìm thông tin để sắp xếp chuyến ghé.', 'Start from one story, find an example of soil care and then look for what you need to plan a visit.'),
      },
      milestone: {
        date: '2026-10-26', label: t('Tháng 10/2026', 'October 2026'), note: t('Mình đưa website v2.2.0 lên GitHub ngày 26/10/2026 sau thời gian đầu dùng ChatGPT Sites.', 'I put website v2.2.0 on GitHub on October 26, 2026, after an initial period on ChatGPT Sites.'),
        source: { label: t('Lịch sử xây website khu vườn', 'History of the farm website'), href: 'https://github.com/kieumanh/farm-gui-yeu-thuong-vao-dat#readme' },
      },
      cover: { key: 'farm', alt: t('Lê Lam Sơn cầm gùi rau trong khu vườn, cạnh dòng chữ Gửi yêu thương vào đất', 'Lê Lam Sơn holding a basket of vegetables in the garden next to the words Gửi yêu thương vào đất'), height: 525 },
      brand: {
        logo: 'farm-logo.svg',
        concept: t('Logo tròn có mặt trời, mầm và lớp đất. Màu lấy từ lá, đất đỏ và giấy mộc. Mình để ảnh vườn và người làm vườn kể phần chính.', 'The circular mark holds the sun, a sprout and layers of soil. Colors come from leaves, red earth and natural paper. Photos of the garden and people tell the main story.'),
        typography: t('Mình dùng Vuon Serif cho tiêu đề và chữ hệ thống sans-serif cho đoạn đọc, menu.', 'I use Vuon Serif for headings and a system sans-serif for reading and navigation.'),
        colors: [[t('Xanh rừng', 'Forest green'), '#234430'], [t('Đất đỏ', 'Red earth'), '#83422A'], [t('Nắng', 'Sunlight'), '#E8A33D'], [t('Giấy mộc', 'Natural paper'), '#FAF7EC']],
      },
      decisions: {
        method: t('Mình dùng ảnh thật và lời chủ vườn để kể việc chăm đất. Người muốn ghé có một đường dẫn riêng để tìm thông tin thực tế.', 'I use real photos and the grower\'s words to tell the story of soil care. Visitors who are ready to go have a separate path to practical details.'),
        deliverable: t('Mình làm website có câu chuyện, ảnh và hướng dẫn ghé thăm. Bạn có thể xem cả ba phần trên web.', 'I put the stories, photos and visitor instructions on the site. All three are public.'),
        verify: t('Mở một câu chuyện, tìm một việc cụ thể rồi tìm bước cần làm trước khi ghé. Mình dùng cùng câu hỏi khi quan sát người mới để biết điều nào nên đưa lên sớm hơn.', 'Open a story, find one specific practice and work out what to do before visiting. I use the same task with newcomers to learn which information should appear sooner.'),
        service: 'thiet-ke',
      },
      alternate: { label: t('Mở bản Cloudflare Pages', 'Open the Cloudflare Pages site'), href: 'https://farm-gui-yeu-thuong-vao-dat.pages.dev/' },
    },
  ];

  const additionalProjects = [
    {
      slug: 'zen-studio', name: 'Zen Studio', field: t('Viết và xuất bản', 'Editing and publishing'), photo: 'notebook', pattern: 'grid',
      status: t('Cổng truy cập công khai', 'Public sign-in'), href: 'https://studio.huongthiennature.com/',
      introduction: t('Mình làm một chỗ để nhóm Hương Thiền Nature viết, sửa và đưa bài lên website.', 'I made a place for Hương Thiền Nature to write, edit and publish.'),
      context: t('Một bài qua nhiều lượt sửa. Người viết cần biết bản nào đang làm và bản nào có thể đưa lên website.', 'An article may go through several edits. Writers need to know which draft is active and what\'s ready to publish.'),
      solution: t('Mình gom các bước chuẩn bị bài, xem trước và xuất bản vào một công cụ riêng.', 'I put preparing, previewing and publishing into one tool.'),
      role: t('Mình dựa trên cách nhóm Hương Thiền Nature làm bài để thiết kế từng bước.', 'I used Hương Thiền Nature\'s own editorial process to design the steps.'),
      evidence: t('Bạn có thể mở cổng truy cập. Bản nháp và dữ liệu làm việc nằm trong khu vực người dùng.', 'You can open the sign-in portal. Drafts and work data stay in the user area.'),
    },
    {
      slug: 'zenwork', name: 'Zenwork.io.vn', field: t('Nhận diện và website Zenwork', 'Zenwork identity and website'), photo: 'valley', pattern: 'layers',
      status: t('Ra mắt ở v1.0.0', 'Launched at v1.0.0'), href: getPaths(lang).brand,
      introduction: t('Mình xây Flow Arc và mở một website để kể lại cách làm, những việc có thể giúp và các dự án đầu tiên.', 'I built Flow Arc and opened a website to explain my method, the help I can offer and my first projects.'),
      context: t('Mình muốn người đọc hiểu vì sao mình xem một ngày làm việc và lắng nghe người sử dụng trước khi vẽ giải pháp.', 'I wanted people to understand why I watch a day at work and listen to users before sketching a solution.'),
      solution: t('Mình làm các trang về cách làm, dịch vụ và phương pháp. Mình đặt nhận diện và lịch sử cập nhật ở ngay trên web để có thể đọc lại và sửa dần.', 'I built pages about my approach, services and method. I put the identity and update history on the site so we could read and revise them over time.'),
      role: t('Mình dùng Zenwork để thử cách kể rõ ràng hơn, giới thiệu dịch vụ và để lại những ví dụ người khác có thể tự xem.', 'I use Zenwork to try clearer explanations, explain my services and leave examples people can see for themselves.'),
      evidence: t('Bạn có thể mở trang nhận diện và phiên bản để kiểm tra logo, bảng màu, tùy chọn chuyển động và các mốc.', 'The brand and release pages show the logo, palette, motion settings and milestones.'),
    },
  ] satisfies Project[];



  const projects = [...portfolioProjects, ...additionalProjects];
  return { portfolioProjects, additionalProjects, projects };
}

export type ProjectEntry = ReturnType<typeof getProjects>['projects'][number];
