import type { Language } from '../i18n/language';
import { guidesEnglish } from './guides.en';

type Guide = {
  id: string;
  title: string;
  short: string;
  intro: string;
  signs: readonly string[];
  causes: string;
  questions: readonly string[];
  approach: string;
  output: string;
  measure: string;
  limit: string;
  projects: readonly string[];
  service: 'kham-pha' | 'thiet-ke' | 'co-van' | 'van-hanh';
  photo: 'horizon' | 'lake' | 'field' | 'notebook' | 'forest' | 'fern' | 'studio' | 'valley';
};

export const solutions = [
  {
    id: 'chon-huong-di', title: 'Mình chưa biết nên đi hướng nào', short: 'Chọn hướng đi',
    intro: 'Nhìn lại khách mình muốn phục vụ, điều họ cần và việc doanh nghiệp có sức làm trước.',
    signs: ['Mỗi người trong nhóm nghĩ doanh nghiệp đang ưu tiên một việc khác nhau.', 'Có nhiều ý tưởng nhưng khó chọn việc đáng thử nhất.'],
    causes: 'Có thể nhóm đang dùng cùng một từ để nói về các mục tiêu khác nhau, hoặc có ít dịp nghe khách kể vì sao họ chọn mình.',
    questions: ['Ai đang chọn bạn và vì sao?', 'Trong ba tháng, bạn muốn một việc nào tiến rõ nhất?', 'Điều gì cả nhóm có thể dừng để dành sức cho việc đó?'],
    approach: 'Chúng mình nghe người làm, xem vài tình huống thật và viết ra hai hoặc ba hướng. Cùng chọn một hướng đủ nhỏ để thử, kèm lý do và cách xem lại.',
    output: 'Một trang ghi khách mình muốn phục vụ, lời hứa với họ và ba việc theo thứ tự.',
    measure: 'Xem người trong nhóm có giải thích mục tiêu bằng cùng một ví dụ và khách có hiểu ngay lý do chọn bạn hay không.',
    limit: 'Cần vài người có thể kể trải nghiệm thật. Lựa chọn dựa trên thông tin hiện có và được xem lại sau lượt thử.',
    projects: ['huong-thien-nature', 'zenwork'], service: 'kham-pha', photo: 'horizon',
  },
  {
    id: 'phat-trien-doanh-nghiep', title: 'Mình muốn doanh nghiệp phát triển', short: 'Phát triển doanh nghiệp',
    intro: 'Chọn một thay đổi giúp khách nhận được nhiều giá trị hơn và đội ngũ có thể theo kịp.',
    signs: ['Có khách hỏi nhưng ít người đi đến bước đặt hoặc mua.', 'Muốn ra thêm dịch vụ nhưng chưa rõ khách hiện tại cần gì tiếp.'],
    causes: 'Có thể khách chưa hiểu bước tiếp theo, giá trị chưa rõ hoặc đội ngũ đang trải sức qua quá nhiều việc.',
    questions: ['Khách dừng ở đâu nhiều nhất?', 'Việc nào khách đã chủ động hỏi mua thêm?', 'Bạn có đủ người giữ chất lượng nếu lượng khách tăng?'],
    approach: 'Chúng mình theo một đường đi từ lần hỏi đầu đến lần quay lại. Chọn một chỗ để sửa, thử với nhóm nhỏ rồi so với tình trạng ban đầu.',
    output: 'Bản đồ đường đi của khách, đề xuất thử một cải tiến và cách ghi nhận kết quả.',
    measure: 'Đếm lượt hỏi đủ thông tin, tỷ lệ đi hết bước đang thử và thời gian đội ngũ dùng để hỗ trợ.',
    limit: 'So sánh theo nhóm khách và mùa tương tự. Mỗi kết quả đi kèm bối cảnh đo.',
    projects: ['gui-yeu-thuong-vao-dat', 'huong-thien-nature'], service: 'thiet-ke', photo: 'valley',
  },
  {
    id: 'don-gian-cong-viec', title: 'Công việc đang quá nhiều bước', short: 'Bớt việc lặp',
    intro: 'Tìm chỗ phải chép lại, hỏi lại hoặc đợi lâu, rồi thử sửa từ một việc hằng ngày.',
    signs: ['Thông tin giống nhau được nhập ở nhiều nơi.', 'Một người nghỉ là người sau khó biết việc nào đang chờ.'],
    causes: 'Việc thường vướng ở lúc chuyển tay, khi thiếu người nhận, nơi xem bản mới hoặc quy ước xử lý ngoại lệ.',
    questions: ['Lần gần nhất bạn phải hỏi lại là lúc nào?', 'Bản thông tin nào được coi là bản đúng?', 'Ai quyết định nếu các bản đang khác nhau?'],
    approach: 'Cùng đi một vòng theo việc thật, bỏ một bước trùng hoặc thống nhất một nơi ghi trước khi chọn công cụ.',
    output: 'Cách làm thử, người nhận mỗi bước và hướng dẫn ngắn khi có trường hợp khác thường.',
    measure: 'So số lần chép lại, số lần phải hỏi và thời gian bàn giao trên cùng loại việc.',
    limit: 'Cần tiếng nói của người làm mỗi ngày và một cách quay về quy trình cũ khi thử chưa ổn.',
    projects: ['kanban-zen-studio', 'so-no-an-tam'], service: 'thiet-ke', photo: 'notebook',
  },
  {
    id: 'dung-ai-vua-du', title: 'Mình muốn biết có nên dùng AI', short: 'Dùng AI vừa đủ',
    intro: 'Chọn một việc có đầu ra kiểm tra được, dành công kiểm tra và giữ dữ liệu đúng chỗ.',
    signs: ['Nhóm muốn thử AI nhưng chưa thống nhất sẽ dùng cho việc nào.', 'Đã có công cụ, song phải dành nhiều công kiểm tra kết quả.'],
    causes: 'Có thể nguồn thông tin còn rời rạc, cách nhận ra câu trả lời đúng chưa rõ hoặc đặt kỳ vọng quá rộng ở lượt thử đầu.',
    questions: ['Việc nào một người có thể kiểm tra đúng sai?', 'Tài liệu nào được phép đưa vào công cụ?', 'Ai xử lý khi đầu ra chưa đáng tin?'],
    approach: 'Chọn một việc lặp như tìm câu trong tài liệu được phép. Ghi kết quả khi làm tay và khi có AI, tính cả thời gian kiểm tra.',
    output: 'Danh sách ca thử, cách kiểm tra câu trả lời và đề nghị tiếp tục, đổi phạm vi hoặc dừng.',
    measure: 'Tính thời gian từ câu hỏi tới câu trả lời đã kiểm tra, tỷ lệ trả đúng và giá mỗi lượt dùng có ích.',
    limit: 'Cần nguồn được phép dùng và người duyệt. Nếu một mục lục hoặc cách tìm kiếm đã đủ, mình chọn cách đó.',
    projects: ['zen-studio'], service: 'co-van', photo: 'fern',
  },
  {
    id: 'lam-ro-thuong-hieu', title: 'Khách chưa hiểu rõ mình khác ở đâu', short: 'Làm rõ thương hiệu',
    intro: 'Viết lại điều bạn làm tốt cho đúng người, rồi đưa lời nói ấy vào chỗ khách gặp bạn.',
    signs: ['Khách thường hỏi lại bạn phục vụ ai hoặc bán gì.', 'Website, bảng giá và nội dung mạng xã hội nói khác nhau.'],
    causes: 'Có thể lời giới thiệu tập trung vào tên dịch vụ, trong khi khách cần một ví dụ rõ về điều họ nhận được.',
    questions: ['Một khách mới sẽ kể về bạn trong một câu thế nào?', 'Bạn có thể đưa ví dụ gì để họ kiểm tra?', 'Ở nơi nào lời hứa và trải nghiệm thực tế chưa khớp?'],
    approach: 'Nghe một vài cuộc hỏi thật, viết lời giới thiệu bằng từ khách dùng, thử trên website hoặc một tờ thông tin trước.',
    output: 'Thông điệp ngắn, nhóm khách ưu tiên, vài ví dụ có thể dùng khi viết và kế hoạch cập nhật các kênh.',
    measure: 'Nhờ người mới đọc thử và kể lại. Theo dõi số câu hỏi lặp về cùng một thông tin.',
    limit: 'Thương hiệu đi cùng cách phục vụ. Đội ngũ cần có khả năng thực hiện điều đã hứa.',
    projects: ['zenwork', 'gui-yeu-thuong-vao-dat'], service: 'thiet-ke', photo: 'forest',
  },
  {
    id: 'thu-y-tuong', title: 'Mình có ý tưởng và muốn thử', short: 'Thử một ý tưởng',
    intro: 'Tìm người cần ý tưởng đó, cho họ thử bản nhỏ và dùng phản hồi để quyết định xây gì.',
    signs: ['Có nhiều tính năng muốn làm nhưng khó chọn bản đầu.', 'Người quen thích ý tưởng, còn người sẽ dùng hằng ngày chưa thử.'],
    causes: 'Một buổi giới thiệu dễ cho thấy ý tưởng hấp dẫn hơn lúc làm việc thật. Bản thử cần tập trung vào đúng một việc.',
    questions: ['Ai sẽ dùng khi bạn không đứng cạnh?', 'Nếu chỉ thử một thao tác thì chọn gì?', 'Thế nào là đủ tốt để tiếp tục?'],
    approach: 'Cho người dùng làm thử bằng bản phác, bảng tính hoặc một luồng nhỏ. Ghi chỗ họ dừng và điều họ cần để quay lại.',
    output: 'Bản thử, dữ kiện người dùng và phạm vi gợi ý cho bản đầu có thể dùng.',
    measure: 'Xem số người tự làm xong, chỗ phải nhờ giúp và lý do họ muốn dùng lại.',
    limit: 'Bản thử có phạm vi và dữ liệu được phép. Mức độ sẵn sàng để dùng rộng cần bước đánh giá riêng.',
    projects: ['hoc-thien-da-nang', 'kanban-zen-studio'], service: 'thiet-ke', photo: 'studio',
  },
  {
    id: 'sua-he-thong-dang-co', title: 'Công cụ đang dùng cần dễ chịu hơn', short: 'Sửa hệ thống đang có',
    intro: 'Giữ phần đang giúp được việc, tìm chỗ tốn công duy trì và xem liệu có thể sửa từng phần.',
    signs: ['Mỗi lần thay đổi nhỏ phải nhờ một người cũ.', 'Dữ liệu khó tìm, khó xuất hoặc thường có bản cũ.'],
    causes: 'Có thể thiếu quyền quản lý, thiếu hướng dẫn khôi phục hoặc mua nhiều công cụ cho cùng một việc.',
    questions: ['Ai đang giữ tài khoản và biết cách phục hồi?', 'Có thể lấy dữ liệu ra bằng định dạng nào?', 'Phần nào có thể sửa mà ít ảnh hưởng đến khách đang dùng?'],
    approach: 'Xem công cụ, quyền và dữ liệu được phép xem. So giữ, sửa, nối hoặc thay, rồi thử trên một việc được chọn.',
    output: 'Danh sách việc ưu tiên, chi phí chăm sóc, cách bàn giao và phương án quay lại nếu cần.',
    measure: 'Đo thời gian xử lý lỗi thường gặp, công duy trì và khả năng người tiếp quản tự làm.',
    limit: 'Thống nhất phạm vi quyền truy cập trước. Các thay đổi có thể ảnh hưởng dữ liệu cần bản sao và ca thử phục hồi.',
    projects: ['so-no-an-tam', 'zen-studio'], service: 'co-van', photo: 'studio',
  },
  {
    id: 'dong-hanh-lau-dai', title: 'Mình cần người cùng nhìn lại đường dài', short: 'Đồng hành lâu dài',
    intro: 'Có một người cùng xem điều đã làm, việc đáng sửa và cách để đội ngũ tự làm được nhiều hơn.',
    signs: ['Xong dự án rồi nhưng các câu hỏi vận hành vẫn quay về cùng một người.', 'Nhiều đề xuất mới, thiếu lịch xem lại điều đang chạy.'],
    causes: 'Cải tiến dễ bị lùi nếu thiếu người gom phản hồi, lịch đánh giá và một tiêu chí để chốt việc.',
    questions: ['Ai sẽ giữ tài liệu và lịch xem lại?', 'Khi nào bạn muốn tự nhận thêm một phần công việc?', 'Kết quả nào đáng đầu tư tiếp sau sáu tháng?'],
    approach: 'Chúng mình đặt vài mốc để cùng đọc kết quả, ưu tiên một thay đổi nhỏ và hướng dẫn một người tiếp quản.',
    output: 'Lịch xem lại, danh sách cải tiến theo thứ tự và cách bàn giao từng phần.',
    measure: 'Xem công việc đội ngũ tự xử lý, chi phí duy trì và kết quả ưu tiên đã thống nhất.',
    limit: 'Mỗi chặng có phạm vi, chi phí và điểm dừng riêng. Hai bên chọn tiếp, đổi hoặc kết thúc sau khi nhìn lại.',
    projects: ['huong-thien-nature', 'zenwork'], service: 'van-hanh', photo: 'lake',
  },
] as const satisfies readonly Guide[];

export const sectors = [
  {
    id: 'luu-tru', title: 'Du lịch và lưu trú', short: 'Du lịch & lưu trú',
    intro: 'Để khách hiểu loại phòng nào phù hợp và lễ tân biết chính xác ai cần được chăm sóc tiếp.',
    signs: ['Khách phải hỏi nhiều lần về phòng, bếp, giặt đồ hoặc giờ đến.', 'Thông tin đặt chỗ khác nhau giữa các kênh và các ca.'],
    causes: 'Khách nhìn thấy nhiều bản mô tả, còn người nhận ca thiếu một chỗ xem điều vừa được hứa với khách.',
    questions: ['Khách hay hỏi gì trước khi đặt?', 'Ca sau biết việc chưa chốt bằng cách nào?', 'Khi đổi giờ đến, ai cập nhật và báo lại?'],
    approach: 'Thử một trang thông tin cho một loại phòng và một bảng chung khi giao ca. Đọc lại phản hồi trước khi đầu tư vào đặt phòng trực tiếp.',
    output: 'Nội dung giới thiệu, luồng hỏi hoặc đặt, cách bàn giao và mẫu ghi phản hồi sau chuyến đi.',
    measure: 'Đếm lượt hỏi lại, thời gian trả lời và lượt đặt trực tiếp đủ điều kiện trong một phạm vi nhỏ.',
    limit: 'Đây là hướng có thể thử. Cần quy tắc rõ về giá, tồn phòng, điều kiện đổi trả và dữ liệu khách.',
    projects: ['kanban-zen-studio'], service: 'kham-pha', photo: 'lake',
  },
  {
    id: 'nong-nghiep', title: 'Nông nghiệp và phát triển bền vững', short: 'Nông nghiệp',
    intro: 'Kể được câu chuyện của khu vườn, giúp khách hiểu sản phẩm và chuẩn bị khi ghé thăm.',
    signs: ['Người hỏi chưa biết sản phẩm đến từ đâu hoặc mùa nào có.', 'Người phụ trách thường phải trả lời lại đường đi và lịch ghé.'],
    causes: 'Thông tin công việc theo mùa thay đổi nhanh, trong khi bài giới thiệu và hình ảnh được dùng qua nhiều năm.',
    questions: ['Điều gì khách nên biết trước khi đến?', 'Ai có thể cập nhật thay đổi theo mùa?', 'Thông tin nào mình có thể kiểm tra trước khi công bố?'],
    approach: 'Gom thông tin sản phẩm, lịch ghé và câu hỏi thường gặp về một chỗ. Kể một việc cụ thể bằng ảnh thực tế được phép dùng.',
    output: 'Trang giới thiệu, cẩm nang chuẩn bị và cách giữ thông tin sản phẩm hoặc lịch được cập nhật.',
    measure: 'Quan sát khách tự tìm được đường đi, lịch và cách liên hệ. Ghi nhận số câu hỏi lặp.',
    limit: 'Công bố thông tin nguồn gốc, thực hành và chứng nhận theo bằng chứng dự án có thể cung cấp.',
    projects: ['gui-yeu-thuong-vao-dat'], service: 'thiet-ke', photo: 'field',
  },
  {
    id: 'giao-duc', title: 'Giáo dục và phát triển con người', short: 'Giáo dục',
    intro: 'Giúp người học biết bắt đầu ở đâu, giáo viên biết ai cần trợ giúp và nội dung có người tiếp quản.',
    signs: ['Học viên dễ lạc giữa tài liệu hoặc lịch.', 'Giáo viên đăng cùng một nội dung ở nhiều nơi.'],
    causes: 'Thứ tự của người soạn có thể khác với thứ tự người học cần. Nhóm cũng có thể thiếu một nơi lưu phiên bản hiện hành.',
    questions: ['Người mới cần làm gì trong buổi đầu?', 'Giáo viên nhận ra học viên đang vướng ở đâu thế nào?', 'Tài liệu và bài làm nào được phép chia sẻ?'],
    approach: 'Thử một bài học đủ từ hướng dẫn đến phản hồi. Dùng phần thưởng hoặc AI khi nó giúp học viên làm tốt một việc cụ thể.',
    output: 'Đường học mẫu, cấu trúc bài, cách theo dõi bước tiếp theo và hướng dẫn cập nhật.',
    measure: 'Quan sát tỷ lệ làm xong phần thực hành, số câu hỏi phải hỏi lại và thời gian giáo viên chuẩn bị.',
    limit: 'Cần xin quyền dùng học liệu. Dữ liệu trẻ em và nội dung AI cần kiểm tra riêng trước khi dùng rộng.',
    projects: ['hoc-thien-da-nang', 'zen-studio'], service: 'thiet-ke', photo: 'notebook',
  },
  {
    id: 'cong-dong', title: 'Chăm sóc thân tâm và cộng đồng', short: 'Chăm sóc thân tâm',
    intro: 'Tạo lối vào thân thiện cho người mới, rồi để họ biết hoạt động nào hợp với mình.',
    signs: ['Thông báo nhiều nhưng thành viên khó tìm lịch đúng.', 'Người mới ngại hỏi cách tham gia hoặc liên hệ ai.'],
    causes: 'Thông tin đang viết cho người đã quen, hoặc một việc có quá nhiều nơi đăng.',
    questions: ['Người mới ngại hỏi điều gì?', 'Ai có thể cập nhật lịch khi có thay đổi?', 'Thành viên muốn nhận tin ở đâu và với tần suất nào?'],
    approach: 'Tách cách tham gia lần đầu khỏi phần dành cho người đã quen. Cho người mới đọc thử và tự tìm một buổi thích hợp.',
    output: 'Trang bắt đầu, nguồn lịch rõ ràng, hướng dẫn cho người đón tiếp và kế hoạch chăm sóc thành viên.',
    measure: 'Xem khách tìm được bước đầu, tham gia theo lịch nào và chỗ họ cần hỏi thêm.',
    limit: 'Tôn trọng quyền riêng tư, sự đồng ý khi dùng ảnh và phạm vi chuyên môn của chương trình.',
    projects: ['hoc-thien-da-nang', 'huong-thien-nature'], service: 'van-hanh', photo: 'forest',
  },
  {
    id: 'doanh-nghiep-nho', title: 'Doanh nghiệp vừa và nhỏ', short: 'Doanh nghiệp nhỏ',
    intro: 'Chọn một thay đổi xứng đáng với thời gian, tiền và sức của đội ngũ đang có.',
    signs: ['Chủ doanh nghiệp vẫn là người duy nhất biết cách gỡ mọi việc.', 'Công cụ nhiều lên nhưng khó biết việc nào đang đem lại kết quả.'],
    causes: 'Quy trình có thể lớn nhanh hơn tài liệu và phân công. Người làm hằng ngày cũng có ít dịp góp ý trước khi mua công cụ.',
    questions: ['Mỗi tuần việc gì làm bạn mất công nhất?', 'Ai có thể thử và tiếp quản?', 'Đo điều gì để biết đáng mở rộng?'],
    approach: 'Thống nhất một mục tiêu và một ca việc thật. Tận dụng thứ đang có trước, rồi so với cách sửa hoặc xây mới.',
    output: 'Danh sách ưu tiên, cách thử trong phạm vi nhỏ và kế hoạch chi phí sau bàn giao.',
    measure: 'Ghi số lần phải hỏi lại, thời gian xử lý hoặc chi phí duy trì theo một cách đo nhất quán.',
    limit: 'Phạm vi và giá đi cùng điều kiện thực tế. Chọn từng chặng theo sức trước khi mở rộng.',
    projects: ['kanban-zen-studio', 'so-no-an-tam'], service: 'kham-pha', photo: 'horizon',
  },
] as const satisfies readonly Guide[];

export type SolutionGuide = Guide;

export function getGuides(lang: Language) {
  if (lang === 'vi') return { solutions, sectors };
  const localize = (guide: (typeof solutions | typeof sectors)[number]): Guide => {
    const [title, intro, signs, causes, questions, approach, output, measure, limit] = guidesEnglish[guide.id];
    return { ...guide, title, short: title, intro, signs, causes, questions, approach, output, measure, limit };
  };
  return { solutions: solutions.map(localize), sectors: sectors.map(localize) };
}
