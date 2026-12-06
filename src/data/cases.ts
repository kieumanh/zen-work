type CaseNotes = {
  kind: string; problem: string; options: string; before: string; after: string;
  measurement: string; limit: string; lesson: string; applies: string; guide: string;
};

export const caseNotes: Record<string, CaseNotes> = {
  'hoc-thien-da-nang': {
    kind: 'Dự án cộng đồng',
    problem: 'Người mới cần biết có thể bắt đầu ra sao, tìm lịch ở đâu và chuẩn bị điều gì. Nhiều lời giới thiệu có thể được viết cho người đã quen.',
    options: 'Có thể tiếp tục trả lời từng tin nhắn, gom thông tin vào một bài hoặc tạo một chỗ riêng cho việc tham gia lần đầu. Mình chọn cách thứ ba để người mới biết bước kế tiếp.',
    before: 'Người mới có nhiều câu cần hỏi và dễ gặp một thông báo đã cũ.',
    after: 'Có nơi đọc giới thiệu, tìm hoạt động và biết cách liên hệ với cộng đồng.',
    measurement: 'Cho người chưa biết cộng đồng tìm một buổi và kể lại bước chuẩn bị. Ghi số lượt phải hỏi và phần chưa rõ.',
    limit: 'Lịch và người đón tiếp cần có người cập nhật. Số lượt tự tìm được lịch cần đo riêng.',
    lesson: 'Đặt câu người mới ngại hỏi lên sớm. Giữ lịch hiện hành tại một chỗ, rồi dẫn về đó từ các bài khác.',
    applies: 'Có thể dùng cách này cho lớp học, nhóm thực hành hoặc một buổi trải nghiệm dành cho người lần đầu tham gia.',
    guide: 'lam-ro-thuong-hieu',
  },
  'huong-thien-nature': {
    kind: 'Dự án trong hệ sinh thái',
    problem: 'Một người đến đọc tản văn có thể muốn tìm một bài thực hành. Họ cần lối đi từ câu hỏi của mình giữa nhiều nội dung khác nhau.',
    options: 'Có thể thêm mục theo cấu trúc nội bộ, dùng ô tìm kiếm hoặc sắp lại theo điều người đọc muốn làm. Mình dùng đường dẫn giữa các bài cùng mạch và một lối riêng cho người mới.',
    before: 'Người đọc phải tự đoán nội dung nào sẽ đưa mình tới hoạt động phù hợp.',
    after: 'Có thể đi từ phần đang đọc tới bài liên quan, thực hành hoặc trang công bố lịch.',
    measurement: 'Nhờ người mới tự tìm một bài, một việc thực hành và thông tin tham gia. Theo dõi những lần phải quay lại menu.',
    limit: 'Bài cũ vẫn cần người rà đường liên kết. Hiệu quả theo từng nhóm bạn đọc cần kiểm tra trong lần dùng thật.',
    lesson: 'Thông tin dễ đổi cần một nơi làm bản chính. Một đường dẫn đúng chỗ hữu ích hơn một danh sách dài đặt cuối mọi bài.',
    applies: 'Thư viện nội dung, cộng đồng hoặc dự án học tập có thể thử bằng cách đặt ba câu hỏi người mới thường tìm.',
    guide: 'phat-trien-doanh-nghiep',
  },
  'so-no-an-tam': {
    kind: 'Sản phẩm nội bộ có cổng truy cập',
    problem: 'Một khoản có nhiều kỳ và mỗi kỳ có thể trả nhiều lần. Khi chỉ nhìn tổng, người dùng cần thêm căn cứ để nhớ đã trả vào lúc nào.',
    options: 'Giữ sổ thủ công, mở rộng bảng tính hoặc để ứng dụng tách khoản, kỳ và lần trả. Mình chọn cách thứ ba vì cần đối chiếu từng kỳ với lịch sử.',
    before: 'Dễ nhìn thấy tổng nhưng mất công lần lại từng khoản đã ghi.',
    after: 'Có thể xem phần đã trả, còn lại và lịch sử từng lần trong đúng kỳ.',
    measurement: 'Dùng bộ số giả để thử trả một phần, chỉnh ngày và đóng kỳ. Đối chiếu tổng, lịch sử và phần còn lại trên từng màn hình.',
    limit: 'Dữ liệu tài khoản thuộc người dùng. Có thể đánh giá luồng với số giả trước, rồi xin phản hồi riêng từ người dùng thật khi phù hợp.',
    lesson: 'Quy tắc tính và lịch sử là phần cần đúng trước. Màu giúp nhìn nhanh, chữ và con số giúp người dùng tự kiểm tra.',
    applies: 'Cùng cách tách mức dữ liệu có thể dùng cho đơn trả nhiều đợt, lịch giao theo kỳ hoặc công việc có nhiều lần cập nhật.',
    guide: 'sua-he-thong-dang-co',
  },
  'kanban-zen-studio': {
    kind: 'Sản phẩm do Mạnh phát triển',
    problem: 'Việc nằm ở bảng, lịch và ghi chú rời. Khi chờ duyệt, người khác khó biết đang cần ai quyết định và khi nào hỏi lại.',
    options: 'Giữ bảng và lịch riêng, dùng một công cụ có sẵn hoặc giữ cùng một việc qua nhiều cách xem. Mình chọn một nguồn việc có thể mở theo trạng thái lẫn theo ngày.',
    before: 'Người làm phải ghép ghi chú, trạng thái và thời hạn từ nhiều chỗ.',
    after: 'Một việc có thể đọc từ bảng hoặc lịch, với bước kế tiếp trong danh sách việc nhỏ.',
    measurement: 'Trong một tuần thử, đếm việc chờ quá hẹn, số lần hỏi lại và công để cập nhật cùng một thay đổi.',
    limit: 'Cách đặt tên, người nhận việc và thói quen cập nhật vẫn cần nhóm thống nhất. Hồ sơ công khai giúp xem chức năng, còn dữ liệu làm việc nằm theo tài khoản.',
    lesson: 'Thẻ chờ cần nêu ai có thể gỡ, đang thiếu gì và khi nào xem lại. Có vậy bảng mới giúp nhóm quyết định.',
    applies: 'Nhóm nội dung, cơ sở lưu trú hoặc đội nhỏ có thể thử một trạng thái chờ bàn giao trước khi đổi cả công cụ.',
    guide: 'don-gian-cong-viec',
  },
  'gui-yeu-thuong-vao-dat': {
    kind: 'Dự án website nông trại',
    problem: 'Khách tiềm năng muốn biết khu vườn làm gì, ảnh nào là của vườn và mình cần chuẩn bị gì trước khi đến.',
    options: 'Có thể kể trên mạng xã hội, làm một trang giới thiệu chung hoặc chia câu chuyện và hướng dẫn ghé thành hai lối. Mình chọn lối thứ ba và dùng ảnh thật có nguồn.',
    before: 'Người mới khó nối câu chuyện chăm đất với thông tin lên lịch ghé.',
    after: 'Có thể đọc chuyện và xem ảnh vườn, rồi tìm phần thực tế cần chuẩn bị khi đến.',
    measurement: 'Nhờ khách mới tự tìm một ví dụ chăm đất và thông tin ghé. Ghi nơi họ phải hỏi hoặc quay về trang đầu.',
    limit: 'Hoạt động theo mùa nên được xác nhận trước. Số lượt ghé và kết quả bán hàng cần nguồn đo riêng.',
    lesson: 'Kể một việc có thời điểm, điều kiện và người thực hiện. Câu chuyện đáng tin hơn khi người đọc biết ảnh ghi lại gì.',
    applies: 'Một nhà vườn hoặc nơi làm sản phẩm thủ công có thể tách lối tìm hiểu quá trình và lối đặt hẹn.',
    guide: 'lam-ro-thuong-hieu',
  },
  'zen-studio': {
    kind: 'Công cụ nội bộ',
    problem: 'Bài viết có nhiều bản. Người duyệt cần biết đâu là bản sẽ xuất bản, xem được bản đọc thử và giữ phần đang làm riêng.',
    options: 'Có thể quản lý bằng thư mục, bảng trạng thái hoặc công cụ riêng nối với nơi xuất bản. Mình chọn không gian biên tập riêng theo quá trình đã dùng trong hệ sinh thái.',
    before: 'Các bản qua nhiều tay, khó nhìn ra bước nào đã xong.',
    after: 'Có chỗ soạn, xem trước và đưa bài đã duyệt lên trang.',
    measurement: 'Dùng một bài giả định từ lúc soạn đến lúc xem trước và xuất bản nội bộ. Đếm lượt nhầm bản và thời gian tìm bản cần duyệt.',
    limit: 'Phần làm việc và bài đang soạn cần tài khoản. Cổng công khai cho xem cách vào công cụ.',
    lesson: 'Đặt tên trạng thái theo việc biên tập viên cần làm. Mỗi lần sửa, ai duyệt và bản nào được dùng cần rõ.',
    applies: 'Một nhóm xuất bản, lớp học hoặc đơn vị lưu hồ sơ có thể thử phần xem trước và người duyệt trên một loại nội dung.',
    guide: 'thu-y-tuong',
  },
  'zenwork': {
    kind: 'Website do Zenwork vận hành',
    problem: 'Khách ghé lần đầu cần hiểu chúng mình giúp gì, ai sẽ làm và cần bỏ bao nhiêu công sức trước khi liên hệ.',
    options: 'Có thể giữ thứ tự giới thiệu năng lực, dẫn theo ngành hoặc dẫn từ điều khách gặp. Website hiện dùng câu hỏi của khách làm lối vào và để năng lực đứng sau.',
    before: 'Người đọc mở bảng năng lực và tự tìm chỗ liên quan tới việc của mình.',
    after: 'Có lối theo vấn đề, giá theo gói, hồ sơ để xem và bài tự đánh giá nếu muốn tìm hiểu thêm.',
    measurement: 'Nhờ người lần đầu tìm một cách bắt đầu, tên hai người phụ trách và tổng giá phù hợp. Ghi thời gian, lượt quay lại và câu còn băn khoăn.',
    limit: 'Tác động đến yêu cầu hợp tác và chất lượng cuộc trao đổi cần thời gian quan sát với người thật.',
    lesson: 'Mở bằng việc người đọc muốn làm. Cho họ kiểm tra qua hồ sơ, sau đó xem giá và chọn cách liên hệ.',
    applies: 'Một doanh nghiệp làm việc theo gói có thể thử đưa quyền lợi, điều kiện và người trực tiếp phụ trách lên trước.',
    guide: 'chon-huong-di',
  },
};

const english: Record<string, Pick<CaseNotes, 'problem' | 'options' | 'measurement' | 'limit' | 'lesson'>> = {
  'hoc-thien-da-nang': {
    problem: 'First-time visitors need a clear starting point, current activities and guidance before joining.',
    options: 'We considered individual replies, a single article and a route for new visitors. The site uses a dedicated starting point.',
    measurement: 'Ask an unfamiliar reader to find one activity and explain how to prepare. Note their remaining questions.',
    limit: 'Someone needs to maintain the schedule. Independent completion still needs measurement.',
    lesson: 'Answer questions newcomers hesitate to ask and link back to one current calendar.',
  },
  'huong-thien-nature': {
    problem: 'A reader may want to find a practice or scheduled activity from an article.',
    options: 'We considered internal categories, search and entry points based on what the reader wants to do. The site connects related reading and practices.',
    measurement: 'Ask readers to find an article, a practice and a way to join. Record returns to the menu.',
    limit: 'Links and schedules need ongoing maintenance. Outcomes by reader group need observation.',
    lesson: 'Give changing information one home and link to it wherever the next step matters.',
  },
  'so-no-an-tam': {
    problem: 'A loan can have multiple instalments and payments. Each change should remain traceable.',
    options: 'We compared paper, a spreadsheet and a ledger with separate instalments and payments. The last approach supports reconciliation.',
    measurement: 'Record a sample partial payment, revise an instalment and check the total and history.',
    limit: 'Account data are private. Use sample records for walkthroughs and ask permission for real feedback.',
    lesson: 'Make calculations and history traceable. Use colour alongside figures and text.',
  },
  'kanban-zen-studio': {
    problem: 'Tasks across boards and calendars are hard to follow when ownership or the next action is unclear.',
    options: 'We compared separate tools, an off-the-shelf tool and a shared task record across views. The project uses a shared record.',
    measurement: 'Count overdue handoffs, repeat questions and update effort over a defined trial.',
    limit: 'Teams decide how to label and update tasks. The public illustration uses sample data.',
    lesson: 'A blocked task should name the owner, what is missing and when to check again.',
  },
  'gui-yeu-thuong-vao-dat': {
    problem: 'Visitors want to understand what the farm does and what they should prepare before coming.',
    options: 'We considered social media, one general page and separate routes for the story and visiting details. The site separates the routes.',
    measurement: 'Ask a new visitor to find one farm activity and the practical information for a visit.',
    limit: 'Check seasonal schedules directly. Visit and sales outcomes need separate evidence.',
    lesson: 'Show a real practice and its context, then make visiting details easy to find.',
  },
  'zen-studio': {
    problem: 'Editors need to identify the revision for publication and keep draft work private.',
    options: 'We considered shared folders, a tracker and an editor tied to publishing. The project uses a publishing workspace.',
    measurement: 'Take a sample entry from draft to preview and check whether reviewers find the correct revision.',
    limit: 'Drafts and the operational view require an account.',
    lesson: 'Use familiar editorial states and identify the approved revision.',
  },
  zenwork: {
    problem: 'New visitors need to understand what Zenwork does, who does it and what it costs.',
    options: 'We compared a capability-first site, an industry index and starting with a customer’s situation. The home page uses customer situations.',
    measurement: 'Ask a first-time visitor to find a starting point, the two roles and a suitable package total.',
    limit: 'Technical verification shows whether the paths work. Enquiries and partnership quality need real-user evidence.',
    lesson: 'Connect the visitor’s task with a project example, prior costs and a way to talk.',
  },
};

export function getCaseNotes(lang: 'vi' | 'en', slug: string) {
  const note = caseNotes[slug];
  if (!note) return;
  const { problem, options, measurement, limit, lesson, guide } = note;
  return { problem, options, measurement, limit, lesson, guide, ...(lang === 'en' ? english[slug] : {}) };
}
