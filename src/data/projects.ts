import type { PhotoKey } from './media';

export const livingZenGuide = {
  path: '/vi/du-an/huong-thien-nature/cam-nang-living-zen/',
  pdf: 'https://raw.githubusercontent.com/kieumanh/huong-thien-nature-web/49d7db8aace5c493460dbd3e527b1f8153f64d4f/brand/guidelines/brand-book-web.pdf',
  source: 'https://github.com/kieumanh/huong-thien-nature-web/tree/main/brand',
} as const;

type Reference = { label: string; href: string };

type Project = {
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

type PortfolioProject = Project & {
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
  alternate?: Reference;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'hoc-thien-da-nang',
    name: 'Học Thiền Đà Nẵng',
    field: 'Website cộng đồng',
    photo: 'stillness',
    pattern: 'orbit',
    status: 'Website công khai',
    href: 'https://www.hocthiendanang.com/',
    introduction: 'Website giúp người quan tâm tìm hiểu về cộng đồng, đọc tài liệu và tìm hoạt động thực hành thiền tại Đà Nẵng.',
    context: 'Người mới cần một nơi để đọc về dự án và tìm hiểu hình thức thực hành phù hợp trước khi tham gia.',
    solution: 'Tổ chức phần giới thiệu, nội dung thực hành, phương tiện hỗ trợ và hỏi đáp để người đọc tìm được thông tin trước khi liên hệ.',
    role: 'Kiều Mạnh tham gia xây dựng website cho dự án cộng đồng Học Thiền Đà Nẵng.',
    evidence: 'Website giới thiệu lịch sử cộng đồng, các nội dung thực hành và câu hỏi thường gặp.',
    impact: {
      value: 'Người mới có một nơi đọc về cộng đồng, hiểu các hình thức thực hành và tìm câu trả lời trước khi liên hệ.',
      check: 'Từ trang chủ, thử tìm dự án hình thành ra sao, người mới cần biết gì và nên đi tới mục nào nếu có câu hỏi.',
    },
    milestone: {
      date: '2025-01', label: 'Tháng 1/2025', note: 'Mốc xây dựng website theo portfolio Kiều Mạnh.',
      source: { label: 'Hành trình Kiều Mạnh', href: 'https://kieumanh.github.io/Portfolio/#journey' },
    },
    cover: { key: 'thien', alt: 'Một nhóm ngồi thực hành ngoài trời trong ảnh chia sẻ của Học Thiền Đà Nẵng', height: 750 },
    brand: {
      logo: 'thien-logo.webp',
      concept: 'Logo lấy từ website cộng đồng. Hình ảnh người thật trong các buổi thực hành đặt hoạt động cộng đồng ở trung tâm.',
      typography: 'Playfair Display và Lato xuất hiện trên website.',
      colors: [['Mực', '#333333'], ['Nền sáng', '#FFFFFF']],
    },
  },
  {
    slug: 'huong-thien-nature',
    name: 'Hệ sinh thái Hương Thiền Nature',
    field: 'Thương hiệu & nền tảng nội dung',
    photo: 'field',
    pattern: 'flow',
    status: 'Website công khai',
    href: 'https://huongthiennature.com/vi/',
    introduction: 'Nền tảng để tìm hiểu lối sống thuận tự nhiên, đọc tản văn và tiếp cận các chương trình thực hành của Hương Thiền Nature.',
    context: 'Khi nội dung, hoạt động và sản phẩm cùng phát triển, người mới cần lối vào rõ ràng để chọn cách tham gia phù hợp.',
    solution: 'Tổ chức website theo nhu cầu tìm hiểu câu chuyện, đọc bài, thực hành và khám phá các nhánh trong hệ sinh thái.',
    role: 'Kiều Mạnh đồng phát triển nền tảng số và định hướng hệ sinh thái, kết nối nội dung, nhận diện thương hiệu và công nghệ vận hành.',
    evidence: 'Có thể xem hệ sinh thái, tản văn, khóa thực hành và các trang kể chuyện trên website.',
    impact: {
      value: 'Một người lần đầu biết đến Hương Thiền có thể chọn giữa đọc câu chuyện, tìm bài thực hành và khám phá các nhánh trong hệ sinh thái.',
      check: 'Mở trang Hệ sinh thái rồi chọn lối vào cho người mới. Kiểm tra xem đường đi từ lời giới thiệu tới nội dung cần đọc hoặc lịch thực hành có giúp bạn biết mình đang ở đâu.',
    },
    milestone: {
      date: '2026-10', label: 'Tháng 10/2026', note: 'Mốc mã nguồn trên GitHub. Website tiếp tục phát triển sau mốc này.',
      source: { label: 'Mã nguồn Hương Thiền Nature', href: 'https://github.com/kieumanh/huong-thien-nature-web' },
    },
    cover: { key: 'huong', alt: 'Ảnh chia sẻ Hương Thiền Nature với biểu trưng tam giác và thông điệp Living Zen trên nền tím đêm', height: 525 },
    brand: {
      logo: 'huong-logo.webp',
      concept: 'Living Zen dùng biểu trưng tam giác và hình ảnh thiên nhiên. Xanh rừng tạo cảm giác gần gũi, tím lan dành cho nội dung nội tâm và vàng kim làm điểm nhấn.',
      typography: 'Dancing Script cho các câu ngắn giàu cảm xúc, Lora cho tiêu đề và nội dung biên tập, Be Vietnam Pro cho tài liệu in.',
      colors: [['Xanh rừng', '#243F32'], ['Tím lan', '#713C63'], ['Vàng kim', '#F4C76B']],
      reference: { label: 'Đọc cẩm nang Living Zen', href: livingZenGuide.path },
    },
  },
  {
    slug: 'so-no-an-tam',
    name: 'Sổ Nợ An Tâm',
    field: 'Ứng dụng quản lý công nợ cá nhân',
    photo: 'notebook',
    pattern: 'grid',
    status: 'Ứng dụng công khai',
    href: 'https://so-no-an-tam.huongthiennature.com/',
    introduction: 'Ghi lại khoản đi vay và cho vay, theo dõi từng lần thanh toán và xem số tiền còn lại ở một nơi.',
    context: 'Khi số tiền, ngày hẹn và lần trả nằm ở nhiều chỗ, người dùng khó biết khoản nào sắp đến hạn hoặc còn bao nhiêu.',
    solution: 'Đưa khoản vay, lịch thanh toán và tiến độ trả vào cùng một ứng dụng. Phần nhìn tổng quan giúp phân biệt số đã trả và số còn nợ.',
    role: 'Kiều Mạnh xây dựng và cải tiến ứng dụng, từ cách ghi nhận giao dịch đến giao diện theo dõi công nợ.',
    evidence: 'Trang đăng nhập công khai cho thấy ứng dụng và nhận diện hiện hành.',
    impact: {
      value: 'Số đã trả và số còn lại được đọc cạnh nhau. Mỗi đợt thanh toán có chỗ ghi riêng để người dùng có thể đối chiếu thay đổi qua thời gian.',
      check: 'Trong tài khoản của bạn, dùng một khoản thử để xem cách thông tin khoản vay, kỳ hạn và từng lần ghi nhận thanh toán liên hệ với nhau.',
    },
    milestone: {
      date: '2026-10', label: 'Tháng 10/2026', note: 'Đã có bản ứng dụng trong tháng 10/2026, theo ảnh giao diện phiên bản 1.4.6 được lưu ngày 08/10.',
      source: { label: 'Dự án trong portfolio Kiều Mạnh', href: 'https://kieumanh.github.io/Portfolio/#projects' },
    },
    cover: { key: 'sono', alt: 'Ảnh giới thiệu Sổ Nợ An Tâm với biểu tượng cuốn sổ xanh và khóa vàng', height: 525 },
    brand: {
      logo: 'sono-logo.webp',
      concept: 'Biểu tượng két tài chính và cuốn sổ trên ảnh giới thiệu gắn việc ghi chép với cảm giác an tâm. Xanh lá dẫn phần đã trả, cam làm nổi phần còn phải theo dõi.',
      typography: 'Be Vietnam Pro dùng trong giao diện tiếng Việt.',
      colors: [['Xanh chủ đạo', '#12634E'], ['Xanh tiến độ', '#287451'], ['Cam công nợ', '#B86D12']],
    },
  },
  {
    slug: 'kanban-zen-studio',
    name: 'Kanban Zen Studio',
    field: 'Ứng dụng quản lý dự án',
    photo: 'studio',
    pattern: 'grid',
    status: 'Ứng dụng công khai',
    href: 'https://kanban.huongthiennature.com/',
    introduction: 'Không gian lập kế hoạch và theo dõi công việc bằng Kanban, Timeline, Lịch và Gantt, đi cùng ghi chú và checklist.',
    context: 'Một dự án nhỏ có thể phải dùng nhiều nơi để ghi ý tưởng, giao việc và theo dõi thời hạn. Người làm mất thời gian ghép lại bức tranh chung.',
    solution: 'Dùng các tab để chuyển giữa dự án, kết nối nhiệm vụ với các chế độ xem thời gian và giữ ghi chú trong cùng không gian làm việc.',
    role: 'Kiều Mạnh thiết kế sản phẩm và phát triển ứng dụng.',
    evidence: 'Cổng ứng dụng và hồ sơ sản phẩm trong portfolio trình bày các chế độ xem và cách tổ chức công việc.',
    impact: {
      value: 'Cùng một việc có thể được nhìn theo trạng thái và theo thời gian. Người dùng có thể quay lại checklist để biết bước cụ thể cần làm tiếp.',
      check: 'Trong một bảng thử, tạo hai việc có ngày hẹn. Mở Kanban để xem trạng thái, rồi chuyển sang chế độ xem theo thời gian để thấy ngày các việc trùng nhau.',
    },
    milestone: {
      date: '2026-10-25', label: 'Tháng 10/2026', note: 'Hồ sơ phiên bản 1.7.0 được cập nhật ngày 25/10/2026.',
      source: { label: 'Hồ sơ Kanban trong portfolio', href: 'https://kieumanh.github.io/Portfolio/projects/kanban-studio-project/' },
    },
    cover: { key: 'kanban', alt: 'Ảnh giới thiệu Kanban Zen Studio có hình minh họa bảng Kanban và dải màu tím hồng cam', height: 525 },
    brand: {
      logo: 'kanban-logo.svg',
      concept: 'Biểu tượng con mắt đi với chuyển sắc tím, hồng và cam. Nền tím rất nhạt giúp bảng công việc và các nhãn trạng thái có khoảng thở.',
      typography: 'Giao diện dùng chữ sans-serif và nhấn theo cấp độ tiêu đề, tên bảng và tên nhiệm vụ.',
      colors: [['Tím', '#7544B8'], ['Hồng', '#D76AA1'], ['Cam', '#EF9656']],
    },
  },
  {
    slug: 'gui-yeu-thuong-vao-dat',
    name: 'Farm Gửi yêu thương vào đất',
    field: 'Website nông trại & kể chuyện',
    photo: 'field',
    pattern: 'layers',
    status: 'Website công khai',
    href: 'https://guiyeuthuongvaodat.com/',
    introduction: 'Website kể câu chuyện khu vườn thuận tự nhiên của Lê Lam Sơn ở Cư M’gar, Đắk Lắk, và giúp người quan tâm tìm hiểu cách ghé thăm.',
    context: 'Khách muốn hiểu cách chăm đất, hình dung khu vườn và tìm thông tin về trải nghiệm tại farm trước khi ghé.',
    solution: 'Kết hợp chân dung chủ vườn, ảnh thực tế, bài viết về đất sống và hướng dẫn ghé thăm để người đọc theo dõi khu vườn qua từng mùa.',
    role: 'Kiều Mạnh xây dựng và phát triển website giới thiệu farm. Khu vườn và câu chuyện thực hành gắn với chủ vườn Lê Lam Sơn.',
    evidence: 'Website công khai có câu chuyện, hình ảnh khu vườn, nội dung học làm vườn và thông tin ghé thăm.',
    impact: {
      value: 'Khách đọc được cách chủ vườn chăm đất và hình dung nơi họ sắp đến. Thông tin ghé thăm đưa sự tò mò thành một việc có thể chuẩn bị.',
      check: 'Từ câu chuyện khu vườn, thử tìm một ví dụ về cách chăm đất và thông tin cần có trước khi sắp xếp chuyến ghé.',
    },
    milestone: {
      date: '2026-10-26', label: 'Tháng 10/2026', note: 'Bản website v2.2.0 được đưa lên GitHub ngày 26/10/2026 sau giai đoạn đầu trên ChatGPT Sites.',
      source: { label: 'Lịch sử phát triển website farm', href: 'https://github.com/kieumanh/farm-gui-yeu-thuong-vao-dat#readme' },
    },
    cover: { key: 'farm', alt: 'Lê Lam Sơn cầm gùi rau trong khu vườn, cạnh dòng chữ Gửi yêu thương vào đất', height: 525 },
    brand: {
      logo: 'farm-logo.svg',
      concept: 'Biểu trưng vòng tròn gom mặt trời, mầm cây và các lớp đất. Bảng màu lấy từ lá, đất đỏ và nền giấy mộc. Ảnh vườn và người làm vườn giữ vai trò chính.',
      typography: 'Vuon Serif cho tiêu đề, chữ hệ thống sans-serif cho phần đọc và điều hướng.',
      colors: [['Xanh rừng', '#234430'], ['Đất đỏ', '#83422A'], ['Nắng', '#E8A33D'], ['Giấy mộc', '#FAF7EC']],
    },
    alternate: { label: 'Mở bản Cloudflare Pages', href: 'https://farm-gui-yeu-thuong-vao-dat.pages.dev/' },
  },
];

export const additionalProjects = [
  {
    slug: 'zen-studio', name: 'Zen Studio', field: 'Quy trình biên tập & xuất bản', photo: 'notebook', pattern: 'grid',
    status: 'Cổng truy cập công khai', href: 'https://studio.huongthiennature.com/',
    introduction: 'Không gian làm việc cho việc biên tập và xuất bản nội dung của Hương Thiền Nature.',
    context: 'Một bài viết có thể qua nhiều lần sửa trước khi xuất bản. Người viết cần biết bản nào đang xử lý và bài nào đã sẵn sàng đưa lên website.',
    solution: 'Đặt quy trình biên tập vào một công cụ riêng cho hệ sinh thái, với các bước chuẩn bị, xem trước và xuất bản.',
    role: 'Zen Studio là một sản phẩm trong hệ sinh thái Hương Thiền Nature. Hồ sơ dùng quy trình biên tập làm ví dụ về cách đưa công nghệ vào một công việc cụ thể.',
    evidence: 'Có thể kiểm tra cổng truy cập của sản phẩm. Dữ liệu làm việc và nội dung chưa xuất bản được quản lý trong khu vực của người dùng.',
  },
  {
    slug: 'zenwork', name: 'Zenwork.io.vn', field: 'Nhận diện & website thương hiệu', photo: 'valley', pattern: 'layers',
    status: 'Phiên bản 1.0.0', href: '/vi/nhan-dien-thuong-hieu/',
    introduction: 'Bộ nhận diện Flow Arc và website giới thiệu phương pháp, dịch vụ cùng những ứng dụng đầu tiên của Zenwork.',
    context: 'Zenwork cần giải thích bằng ngôn ngữ cụ thể vì sao một dự án nên bắt đầu bằng quan sát công việc và mục tiêu của con người.',
    solution: 'Xây một website tĩnh với các trang năng lực, dịch vụ và phương pháp. Công bố hồ sơ nhận diện và lịch sử phiên bản ngay trên website để có thể đọc và cập nhật về sau.',
    role: 'Zenwork là dự án thực hành nội bộ. Nhận diện, cấu trúc nội dung và lựa chọn kỹ thuật được thể hiện trong chính website này.',
    evidence: 'Có thể đối chiếu logo, màu sắc, các chế độ chuyển động và mốc phát triển ngay trên trang nhận diện và số phiên bản.',
  },
] satisfies Project[];



export const projects = [...portfolioProjects, ...additionalProjects];
