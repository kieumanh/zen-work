import { translate, type Language } from '../i18n/language';

export function getDecisions(lang: Language) {
  const t = translate(lang);
  const repo = 'https://github.com/kieumanh/zen-work/';
  const team = t('Nhóm Zenwork', 'The Zenwork team');
  const verified = t('Đã kiểm chứng kỹ thuật', 'Technically verified');
  return [
    {
      id: 'go-labs', title: t('Đưa công cụ hữu ích về đúng nơi người đọc tìm', 'Put useful tools where readers look for them'),
      topic: t('Trải nghiệm và phạm vi', 'Experience and scope'), date: '2026-11-29', owner: team, status: verified,
      context: t('Zenwork Labs từng là đường dẫn riêng cho phần thử nghiệm. Chủ dự án yêu cầu bỏ trang và các nút dẫn đến nó.', 'Zenwork Labs had its own experimental area. The project owner asked to remove the page and links.'),
      evidence: t('Commit gỡ Labs và bản sau ghi chuyển hướng cũ về Nhật ký.', 'The removal commit and later release record the old redirect to the journal.'),
      assumption: t('Người đọc tìm công cụ nhanh hơn khi nó ở cạnh vấn đề họ muốn giải quyết.', 'Readers may find tools more easily next to the problem they want to solve.'),
      alternatives: t('Giữ Labs riêng, gỡ hẳn đường dẫn, hoặc gỡ mục và chuyển liên kết cũ tới Nhật ký.', 'Keep Labs separate, remove its URL, or remove the section and redirect old links to the journal.'),
      decision: t('Gỡ Labs khỏi điều hướng. Giữ đường dẫn cũ trỏ về Nhật ký.', 'Remove Labs from navigation and direct the old URL to the journal.'),
      reason: t('Việc tìm một bài hoặc công cụ đi theo nội dung của nó, đồng thời người giữ liên kết cũ vẫn có nơi để đọc tiếp.', 'People discover articles or tools in context, and an old link still leads somewhere useful.'),
      risk: t('Liên kết đã lưu có thể tiếp tục mở bản cache cũ. Triển khai cần kiểm tra tên miền công khai.', 'A saved link could reach an older cached page, so the public domain needed checking.'),
      check: t('Kiểm sitemap, nút điều hướng và mở đường dẫn Labs cũ trên production.', 'Check the sitemap and navigation and open the old Labs address in production.'),
      result: t('Trang Labs đã được gỡ. Kết quả ở đây là kỹ thuật. Cần phản hồi người đọc để hiểu việc tìm công cụ đã dễ hơn chưa.', 'Labs was removed. This verifies the technical change. Reader feedback is still needed to tell whether discovery improved.'),
      lesson: t('Khi gỡ một mục, kiểm tra cả menu và đường dẫn mà người đọc từng lưu.', 'When removing a section, check both navigation and links people may have saved.'),
      source: repo + 'commit/5ac3da2',
    },
    {
      id: 'chon-dich-vu', title: t('Giữ dịch vụ được chọn khi đổi ngôn ngữ', 'Keep the selected service when changing language'),
      topic: t('Frontend và liên hệ', 'Frontend and contact'), date: '2026-11-30', owner: team, status: verified,
      context: t('Khách đã chọn dịch vụ có thể đổi giữa bản Anh và Việt trước khi gửi liên hệ.', 'Someone who selects a service may switch between English and Vietnamese before sending an enquiry.'),
      evidence: t('Hai bản dùng chung định danh dịch vụ. Commit sửa nút ngôn ngữ trong biểu mẫu.', 'Both languages share service identifiers. The commit updates the form’s language link.'),
      assumption: t('Giữ đúng chủ đề giúp khách tiếp tục việc đang làm mà ít phải chọn lại.', 'Keeping the topic may help people carry on without redoing a choice.'),
      alternatives: t('Yêu cầu người dùng chọn lại, lưu lựa chọn vào tài khoản, hoặc chuyển định danh dịch vụ cùng đường dẫn.', 'Ask people to pick again, save the choice to an account, or carry the service ID in the link.'),
      decision: t('Chuyển định danh công khai của dịch vụ trong liên kết. Biểu mẫu tự điền nhãn đúng ngôn ngữ.', 'Carry the public service ID in the link. The form shows the localized label.'),
      reason: t('Giải quyết đúng việc cần giữ bằng dữ liệu đơn giản và ít phụ thuộc.', 'It preserves the one choice that matters with simple data and few dependencies.'),
      risk: t('Định danh không hợp lệ có thể làm chọn sai. Biểu mẫu chỉ chọn giá trị đã có trong danh sách.', 'An invalid ID could select the wrong topic. The form looks up known options only.'),
      check: t('Mở từ nút từng dịch vụ và đổi Việt–Anh, Anh–Việt. Đối chiếu chủ đề hiện trong biểu mẫu.', 'Open the contact form from the service button and switch in both directions. Check the displayed topic.'),
      result: t('Luồng đổi ngôn ngữ giữ đúng lựa chọn qua hai bản. Chưa có dữ liệu về tỷ lệ gửi form.', 'Both language directions preserve the choice. There is no evidence yet about submission rates.'),
      lesson: t('Một định danh ổn định đáng giữ ngay cả khi hai giao diện dùng tên hiển thị khác nhau.', 'Keep identifiers stable even when two interfaces display different labels.'),
      source: repo + 'commit/450288dd7d335bd49ed37582a0c115ca81325125',
    },
    {
      id: 'the-dich-vu', title: t('Đưa đầu ra dịch vụ ra trước', 'Show what a service delivers first'),
      topic: t('UI/UX và nội dung', 'UI/UX and content'), date: '2026-11-30', owner: team, status: verified,
      context: t('Bốn dịch vụ trước đó đều hiện cách làm, đầu ra và cách kiểm tra cùng lúc. Trên màn hình hẹp, mỗi lựa chọn cần nhiều lượt đọc.', 'The four services used to show process, deliverables and checks at once. Each option took longer to scan on a narrow screen.'),
      evidence: t('Commit bố cục song ngữ cho thấy các khối đầu ra và chi tiết mở khi cần.', 'The bilingual layout commit shows the dedicated deliverables and native disclosures.'),
      assumption: t('Tình huống phù hợp và đầu ra là hai thông tin người đọc cần trước.', 'A good first scan needs the situation and the expected deliverable.'),
      alternatives: t('Để mọi đoạn mở, chia sang trang từng dịch vụ, hoặc chỉ thu gọn phần chi tiết.', 'Keep every paragraph open, create a page per service, or collapse only supporting detail.'),
      decision: t('Đặt tình huống và đầu ra trước, cho phép mở cách làm trong thẻ. Màn hình hẹp dùng một cột.', 'Put the situation and outcome first, and let people expand the process in the card. Use one column on narrow screens.'),
      reason: t('Đọc lướt nhanh vẫn thấy phần để chọn. Chi tiết có thể mở ngay tại chỗ.', 'A quick scan still shows what you need to choose. Details remain available in place.'),
      risk: t('Người đọc có thể bỏ qua chi tiết nếu nút mở khó nhận ra. Cần thử bằng bàn phím và trên điện thoại.', 'Readers could miss the detail if the disclosure is hard to spot. Check keyboard and phone use.'),
      check: t('Thử ở chiều rộng từ 320 px và mở chi tiết bằng bàn phím. Kiểm nút chọn đúng dịch vụ trong form.', 'Test from 320 px, expand details with the keyboard and confirm the form receives the chosen service.'),
      result: t('Bố cục và luồng liên hệ đã được thử kỹ thuật. Chưa có kết luận về chuyển đổi hoặc khả năng so sánh từ khách thật.', 'Layout and contact flows were tested. There is no conclusion yet on conversion or how well real customers can compare services.'),
      lesson: t('Đặt thông tin giúp quyết định trước phần giải thích cách làm.', 'Show the information people need to decide before explaining the process.'),
      source: repo + 'commit/b85d05c5d51e5ba11830aa77b8fd2555b7cdb0cc',
    },
    {
      id: 'gui-lai-binh-luan', title: t('Giữ một lượt bình luận khi người đọc thử gửi lại', 'Keep one comment when a reader retries'),
      topic: t('Backend và độ tin cậy', 'Backend and reliability'), date: '2026-11-29', owner: team, status: verified,
      context: t('Mạng hoặc dịch vụ thư có thể gián đoạn sau khi người đọc bấm gửi.', 'The connection or mail provider can fail after a reader submits.'),
      evidence: t('Mã nguồn và bộ kiểm thử ghi nhận gửi lại, gửi đồng thời và sự cố dịch vụ.', 'The source and tests cover retries, concurrent submissions and service failures.'),
      assumption: t('Một lượt thử lại cần giữ cùng mã tiếp nhận khi nội dung chưa đổi.', 'A retry should keep the same request identifier while the content is unchanged.'),
      alternatives: t('Ghi mỗi lần gọi thành một dòng mới, chỉ khóa nút trong giao diện, hoặc kiểm tra trùng phía máy chủ.', 'Store each request separately, only lock the interface button, or deduplicate on the server.'),
      decision: t('Dùng mã tiếp nhận phía máy chủ và kiểm tra lại nội dung khi gửi lại.', 'Use a server-side submission identifier and check the content on retry.'),
      reason: t('Giữ nhất quán khi một trình duyệt gửi lại hoặc khi hai lượt đến gần nhau.', 'Keep the result consistent when the browser retries or two requests arrive close together.'),
      risk: t('Cần giám sát trường hợp dịch vụ thư trả lời muộn; dữ liệu bình luận thật không dùng cho kiểm thử.', 'Watch for late responses from the mail service and use synthetic comments for tests.'),
      check: t('Chạy kiểm thử với dữ liệu giả cho hai lượt đồng thời, phản hồi muộn và gửi lại.', 'Run tests with synthetic data for concurrent attempts, late responses and retries.'),
      result: t('Bộ kiểm thử đối chiếu số bản ghi và trạng thái xử lý. Chưa có thống kê tỷ lệ lỗi của người dùng thật.', 'Tests check stored entries and processing state. Real-user failure rates have not been measured.'),
      lesson: t('Nút bị khóa trong giao diện hữu ích, còn sự nhất quán phải được kiểm chứng ở nơi lưu dữ liệu.', 'An interface lock helps, but consistency has to be checked where data is stored.'),
      source: repo + 'commit/cb4d5a0eb1e96634db80cf5b40cbeb804b6c98fe',
    },
  ];
}
