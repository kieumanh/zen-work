import { translate, type Language } from '../i18n/language';


export function getValues(lang: Language) {
  const t = translate(lang);
  const values = [
    {
      title: t('Nói cho rõ', 'Clarity'), icon: 'compass', summary: t('Mình viết rõ việc đang vướng trước khi chọn cách làm.', 'I write down what\'s stuck before choosing an approach.'),
      detail: t('Mình ghi việc đang xảy ra, ai gặp khó và điều gì có thể đổi. Một ví dụ có thật giúp nhóm kiểm tra mình có đang nói về cùng một chuyện không.', 'I note what\'s happening, who\'s affected and what might change. A real example lets the team see whether they\'re talking about the same thing.'),
      example: t('Nếu khách cứ hỏi giờ đến, mình đọc vài lần trao đổi gần nhất để tìm thông tin họ thiếu và lúc họ cần nó.', 'If guests keep asking about arrival times, I read recent conversations to find what information was missing and when they needed it.'),
      article: 'dieu-dang-xay-trong-thoi-ai',
    },
    {
      title: t('Đặt mình vào chỗ người khác', 'Empathy'), icon: 'ear', summary: t('Mình đến nơi công việc diễn ra.', 'I go where the work happens.'),
      detail: t('Mình muốn xem cả người ca tối, người mới và người dùng điện thoại cũ làm việc ra sao. Cách họ xoay xở cho mình biết chỗ nào cần giúp.', 'I want to see how the night shift, newcomers and people with older phones manage. Their workarounds show me where they could use help.'),
      example: t('Mình hỏi lễ tân lần gần nhất họ phải xác nhận lại một lượt đặt. Họ cần nhìn thấy gì khi vừa nghe điện thoại vừa đón khách?', 'I ask reception about the last time they had to confirm a booking again. What did they need to see while answering the phone and welcoming guests?'),
      article: 'nghe-truoc-khi-thiet-ke',
    },
    {
      title: t('Giản dị', 'Simplicity'), icon: 'leaf', summary: t('Mình chọn một thay đổi nhỏ để thử.', 'I choose one small change to try.'),
      detail: t('Mình bắt đầu bằng một câu hỏi và một việc có thể quay lại cách cũ. Khi biết người dùng còn thiếu gì, mình mới thêm tính năng.', 'I start with one question and a change we can undo. When I know what people still need, I add a feature.'),
      example: t('Mình có thể thử một mẫu giao ca trong một ca trước khi đổi phần mềm cho cả nhóm.', 'I can try a handover template for one shift before changing software for everyone.'),
      article: 'kanban-de-nhin-thay-diem-nghen',
    },
    {
      title: t('Chính trực', 'Integrity'), icon: 'eye', summary: t('Mình phân rõ điều đã thấy và điều còn đoán.', 'I keep what I saw apart from what I think might be happening.'),
      detail: t('Mình ghi riêng lời góp ý, cách nhóm hiểu nó và việc còn cần thử. Khi viết kết quả, mình nói rõ đã thử ở đâu và với ai.', 'I separate feedback, what the team thinks it means and what still needs testing. When I write about the results, I include where we tried and with whom.'),
      example: t('Trước khi đề xuất dùng cho cả nhóm, mình ghi số việc và điều kiện của lượt thử.', 'Before suggesting a wider rollout, I record the number of tasks and the conditions of the trial.'),
      article: 'do-gia-tri-sau-phat-hanh',
    },
    {
      title: t('Trí tuệ', 'Judgment'), icon: 'spark', summary: t('Mình nhìn cả lợi ích, công sức và cách quay lại.', 'I look at the benefit, effort and how to go back.'),
      detail: t('Mình so vài cách cùng giải một việc, tính cả công chăm, thời gian người mới học và cách lấy dữ liệu ra nếu cần đổi.', 'I compare options for the same job, including maintenance, learning time and how to get data out if we need to change tools.'),
      example: t('Mình nhờ người sẽ dùng thử xuất dữ liệu ở cả hai công cụ. Chỉ riêng bước đó đôi khi đã đổi lựa chọn.', 'I ask the future user to export data from both tools. That one step can change the choice.'),
      article: 'chon-cong-nghe-phu-hop',
    },
    {
      title: t('Trách nhiệm', 'Responsibility'), icon: 'check', summary: t('Mình ghi ai quyết định và sửa sai bằng cách nào.', 'I write down who decides and how to correct a mistake.'),
      detail: t('Cần một người hiểu chuyện đứng tên duyệt trước khi đưa ra ngoài. Mình giữ nguồn để có thể cập nhật khi có điều mới.', 'Someone who knows the context signs off before anything goes out. I keep the sources so we can make changes when new information turns up.'),
      example: t('Với bản nháp AI, mình để người biên tập mở nguồn, đọc lại và duyệt trước khi đăng.', 'For an AI draft, I have the editor open the sources, check the text and approve it before publication.'),
      article: 'ai-co-nguoi-chiu-trach-nhiem',
    },
    {
      title: t('Thích nghi', 'Adaptability'), icon: 'waves', summary: t('Mình để chỗ cho những gì sẽ học thêm.', 'I leave room for what we might learn.'),
      detail: t('Mình ghi điều gì có thể sai, dấu hiệu nào khiến cả nhóm đổi ý và ngày cùng xem lại. Nếu nhu cầu đổi, mình xếp lại việc theo điều vừa thấy.', 'I write down what we might be wrong about, what would change our minds and when to review. If needs change, I reorder the work around what we\'ve observed.'),
      example: t('Nếu người mới thường chỉ tìm lịch, mình thử đưa lịch đến gần trang họ hay mở rồi quan sát họ tìm lại.', 'If newcomers mainly look for the schedule, I bring it closer to the page they usually open and watch them try to find it again.'),
      article: 'kien-truc-noi-dung-he-sinh-thai',
    },
    {
      title: t('Bền vững', 'Sustainability'), icon: 'layers', summary: t('Mình muốn đội ngũ tự làm được sau bàn giao.', 'I want the team to be able to carry on after handover.'),
      detail: t('Mình chuyển quyền cho người sẽ làm, thử cùng họ bằng cảnh thật và viết hướng dẫn ngắn. Sau một vòng sử dụng, mình hỏi lại để thấy chỗ chưa lộ ra lúc tập.', 'I give access to the people doing the work, practice with real tasks and write short instructions. I follow up after a full cycle to find problems that didn\'t come up in training.'),
      example: t('Trong buổi bàn giao, mình mời người tiếp quản tự sửa, đăng và khôi phục một bản bài viết.', 'During handover, I ask the person taking over to edit, publish and restore a version of an article.'),
      article: 'ban-giao-de-doi-ngu-tu-van-hanh',
    },
  ] as const;
  return values;
}
