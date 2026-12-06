import { translate, type Language } from '../i18n/language';
import { getPaths, ecosystemLink } from '../i18n/paths';
export const site = {
  name: 'Zenwork',
  origin: 'https://zenwork.io.vn',
  version: '2.0.0-rc.1',
  email: 'support@zenwork.io.vn',
  phone: '0388000680',
  phoneLink: 'tel:+84388000680',
  zalo: 'https://zalo.me/0388000680',
  parent: 'https://huongthiennature.com/vi/',
  backgroundTrack: {
    src: '/audio/mat-ho-lang.mp3',
    title: 'Mặt hồ lắng',
    englishTitle: 'When the Lake Settles',
  },
} as const;

export function getSiteContent(lang: Language) {
  const t = translate(lang);
  const paths = getPaths(lang);
  const ecosystemHref = ecosystemLink(lang);
  const slogan = t('Sáng trong tư duy. Tạo giá trị thực.', 'Think Clearly. Create Meaningfully.');
  const navigation = [
    { title: t('Giải pháp', 'Solutions'), href: paths.solutions },
    { title: t('Dự án & kết quả', 'Projects & results'), href: paths.projects },
    { title: t('Dịch vụ', 'Services'), href: paths.services },
    { title: t('Nhật ký', 'Journal'), href: paths.insights },
  ] as const;
  const studioNavigation = [
    { title: t('Về Zenwork', 'About Zenwork'), href: paths.about },
    { title: t('Năng lực', 'Capabilities'), href: paths.capabilities },
    { title: t('Đồng hành', 'Working together'), href: paths.partnership },
    { title: t('Phương pháp', 'Method'), href: paths.method },
    { title: t('Công cụ', 'Tools'), href: paths.tools },
    { title: t('Tài liệu mẫu', 'Templates'), href: paths.templates },
    { title: t('Câu hỏi thường gặp', 'FAQ'), href: paths.faq },
  ] as const;

  const footerResources = [
    { title: t('Hệ sinh thái Zenwork', 'Zenwork ecosystem'), href: ecosystemHref },
    { title: t('Làm việc cùng nhau', 'Working together'), href: paths.partnership },
    { title: t('Mẫu một lần hợp tác', 'Example scope'), href: paths.scopeExample },
    { title: t('Lịch sử phiên bản', 'Release history'), href: paths.versions },
    { title: t('Nhận diện Zenwork', 'Brand identity'), href: paths.brand },
    { title: t('Quyền riêng tư', 'Privacy'), href: paths.privacy },
  ] as const;

  const pillars = [
    {
      slug: 'chien-luoc', tag: 'Strategy', icon: 'compass', tone: 'strategy', photo: 'horizon', pattern: 'orbit',
      title: t('Chọn hướng đi', 'Choose a direction'),
      summary: t('Mình cùng bạn xem cần giúp ai, việc gì đáng làm trước và có thể dành bao nhiêu công sức.', 'We work out whom to help, what to tackle first and how much effort you can spare.'),
      question: t('Trong những điều có thể làm, điều gì đáng làm trước?', 'Of everything we could do, what should we do first?'),
      problem: t('Khi có nhiều hướng, nhóm dễ dồn công vào việc dễ thấy nhất. Mình ngồi cùng người trực tiếp làm, tìm chỗ họ hay dừng lại và chọn một thay đổi nhỏ để thử.', 'When there are several directions, it\'s easy to put time into the most visible thing. I sit with the people doing the work, find where they tend to stop and pick one small change to try.'),
      work: [
        [t('Xem việc đang diễn ra', 'Watch the work'), t('Mình đi qua một lượt làm việc, hỏi người liên quan và xem số liệu có sẵn để hiểu vì sao chuyện đó xảy ra.', 'I follow one task, talk to the people involved and look at the available numbers to understand why it happens.')],
        [t('Chọn người cần giúp và việc làm trước', 'Choose whom to help and what to do first'), t('Mình cùng bạn xem ai cần điều gì, cách nào giúp họ nhiều nhất và phải bỏ ra bao nhiêu công sức, rủi ro.', 'We look at who needs what, which option would help most, and what effort and risk each choice involves.')],
        [t('Hẹn mốc và cách kiểm tra', 'Set dates and a way to check'), t('Hai bên chốt ai làm, lúc nào xem lại và ghi cách làm hiện nay để so với sau lượt thử.', 'We agree who does what and when to review it, and record how the work goes now so we can compare after the trial.')],
      ],
      output: t('Bạn mang về một bản ghi vấn đề, thứ tự việc cần làm và cách biết việc thử có ích.', 'You take away a record of the problem, an order for the work and a way to tell if the trial helped.'),
      example: t('Với một homestay nhận đặt phòng từ nhiều kênh, mình sẽ bắt đầu bằng cách hỏi loại phòng hiện có hợp với khách nào và họ hay thiếu thông tin gì trước khi đặt.', 'For a homestay with several booking channels, I\'d start by asking who the available rooms suit and which details guests tend to need before they book.'),
      service: 'kham-pha',
    },
    {
      slug: 'giai-phap', tag: 'Solution Design', icon: 'layers', tone: 'solution', photo: 'studio', pattern: 'grid',
      title: t('Thiết kế giải pháp', 'Design a solution'),
      summary: t('Mình vẽ một cách làm vừa đủ rõ để người dùng có thể thử và nói cho mình biết chỗ còn vướng.', 'I sketch a way of working that\'s clear enough for people to try and tell me where they still get stuck.'),
      question: t('Một ngày làm việc sẽ dễ hơn ở chỗ nào?', 'What would get easier on a normal day at work?'),
      problem: t('Mình muốn kế hoạch đi vào công việc. Mình vẽ đường đi qua từng bước, làm một mẫu nhỏ và mời người sẽ dùng nó thử trước.', 'I want a plan to make it into everyday work. I sketch the steps, make a small prototype and ask the people who\'ll use it to try it first.'),
      work: [
        [t('Đi cùng người sử dụng', 'Follow the user\'s path'), t('Mình đi từ lúc người dùng nghe tới dịch vụ cho đến khi xong việc họ đến để làm.', 'I follow the path from the first time someone hears about the service to the moment they finish what they came to do.')],
        [t('Lời nhắn và cách phối hợp', 'Messages and responsibilities'), t('Mình sắp xếp thông tin, lời nhắn và việc của từng người, rồi chọn công cụ mà nhóm có thể dùng và chăm.', 'I organize the information, messages and responsibilities, then choose tools the team can use and look after.')],
        [t('Làm mẫu rồi thử', 'Make a prototype and try it'), t('Mình làm mẫu để trả lời một câu hỏi quan trọng, nhìn người dùng thử, rồi cùng họ quyết định cần thấy gì trước khi làm tiếp.', 'I make a prototype for one important question, watch people try it and agree with them on what we need to see before going further.')],
      ],
      output: t('Bạn nhận được bản vẽ các bước, cách làm hoặc bản thử, cùng kế hoạch đưa vào dùng và cách kiểm tra.', 'You receive a map of the steps, a process or a prototype, plus a plan for putting it to work and checking the result.'),
      example: t('Với nông trại, mình có thể thử nhận đăng ký và xác nhận lịch ghé trên công cụ sẵn có rồi mới tính đến hệ thống đặt chỗ riêng.', 'For a farm, I could try handling sign-ups and confirming visits with a tool it already has before considering a booking system.'),
      service: 'thiet-ke',
    },
    {
      slug: 'cong-nghe', tag: 'Technology Application', icon: 'network', tone: 'technology', photo: 'fern', pattern: 'layers',
      title: t('Chọn công nghệ phù hợp', 'Choose technology that fits'),
      summary: t('Mình chọn công cụ theo việc cần làm, chi phí lâu dài và khả năng tự chăm của người dùng.', 'I choose tools based on the task, long-term costs and whether the people using them can look after them.'),
      question: t('Khi mình bàn giao, ai sẽ chăm công cụ?', 'Who will look after the tool when I hand it over?'),
      problem: t('Mình muốn công cụ giúp việc trôi hơn và để người tiếp quản có thể tự dùng. Mình đặt cách đang làm, cách nối công cụ và cách tự xây cạnh nhau, rồi xem dữ liệu, chi phí, độ ổn định và việc bàn giao.', 'I want the tool to make work flow better and let its next owner use it independently. I put the current setup, connected tools and a custom build side by side and compare their data needs, costs, reliability and handover.'),
      work: [
        [t('So các cách làm', 'Compare the options'), t('Mình so cách làm tay, công cụ sẵn có, cách nối công cụ và xây mới theo điều dự án cần nhất.', 'I compare manual work, existing tools, integrations and a new build against what matters most to the project.')],
        [t('Làm bản thử và dùng thử', 'Build a trial and use it'), t('Mình đưa một phần nhỏ vào dùng, chốt người phụ trách và đặt mốc kiểm tra dữ liệu, chất lượng và rủi ro.', 'I put a small part into use, agree on who\'s responsible and set times to check the data, quality and risks.')],
        [t('Để người khác làm tiếp', 'Help someone else carry on'), t('Mình bàn giao quyền, hướng dẫn việc thường ngày, cách khôi phục và khi nào nên xem lại công cụ.', 'I hand over access, instructions for everyday tasks, a recovery process and signs that it\'s time to review the tool.')],
      ],
      output: t('Bạn nhận bản có thể dùng, ghi chép vì sao chọn cách đó, hướng dẫn quản trị và số liệu thử nếu có.', 'You receive a working version, notes on why we chose it, admin instructions and trial results where we have them.'),
      example: t('Ví dụ, một nhóm viết bài có thể nhờ AI tóm tắt tài liệu nội bộ kèm nguồn, rồi để biên tập viên đọc lại trước khi đăng.', 'For example, a writing team can ask AI to summarize internal documents with sources, then have an editor check before publication.'),
      service: 'co-van',
    },
  ] as const;

  const manifesto = [
    t('Mình đi từng bước, theo nhịp công việc.', 'I take it one step at a time, at a pace the work can sustain.'),
    t('Mình kể điều có ích, bằng ví dụ thật.', 'I share what\'s useful through real examples.'),
    t('Mình giữ lời và nói rõ điều còn chưa biết.', 'I keep my word and say what I still don\'t know.'),
    t('Mình tìm hiểu công cụ mới để biết khi nào dùng.', 'I learn how new tools work so I know when to use them.'),
    t('Mình học thêm để giúp người khác tự làm được nhiều hơn.', 'I keep learning so I can help people do more on their own.'),
  ] as const;
  return { navigation, studioNavigation, footerResources, pillars, manifesto, slogan };
}

export type Pillar = ReturnType<typeof getSiteContent>['pillars'][number];
