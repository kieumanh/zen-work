import type { Language } from '../i18n/language';
import { clarityEnglish } from './clarity.en.ts';

export const clarityVersion = 1;
export const clarityStorage = 'zenwork:clarity:v1';
export const clarityShareStorage = 'zenwork:clarity-share:v1';

export const clarityModes = [
  { id: 'quick', label: 'Xem nhanh', time: '3–5 phút' },
  { id: 'deep', label: 'Xem kỹ', time: '10–15 phút' },
] as const;
export type ClarityMode = (typeof clarityModes)[number]['id'];

export const clarityGoals = [
  { id: 'overview', title: 'Nhìn tổng thể' },
  { id: 'customer', title: 'Giúp khách dễ tìm và dễ mua hơn' },
  { id: 'work', title: 'Bớt việc lặp và chờ nhau' },
  { id: 'growth', title: 'Chọn hướng đi cho chặng tới' },
] as const;
export type ClarityGoal = (typeof clarityGoals)[number]['id'];

export const levels = [
  { value: '0', label: 'Chưa làm' },
  { value: '1', label: 'Làm khi cần' },
  { value: '2', label: 'Có cách làm chung' },
  { value: '3', label: 'Làm đều và xem lại' },
  { value: 'unknown', label: 'Chưa rõ' },
  { value: 'na', label: 'Không áp dụng' },
] as const;
export type Answer = (typeof levels)[number]['value'];

export const clarityAreas = [
  {
    id: 'direction', title: 'Hướng đi', fit: ['growth'], effort: 1, risk: 1, solution: 'chon-huong-di',
    questions: [
      'Người trong nhóm có thể kể cùng một ưu tiên cho ba tháng tới?',
      'Bạn biết nhóm khách nào cần điều mình làm nhất?',
      'Bạn có cách chọn việc khi hai ý tưởng cùng đòi thời gian?',
      'Bạn xem lại hướng đi khi một giả định quan trọng thay đổi?',
    ],
    first: 'Viết một mục tiêu cho ba tháng và một việc có thể gác lại.',
    trial: 'Thử với một nhóm khách và chọn một dấu hiệu để xem lại.',
    next: 'Giữ, đổi hoặc dừng hướng đã thử theo phản hồi và sức làm.',
  },
  {
    id: 'brand', title: 'Thương hiệu', fit: ['customer', 'growth'], effort: 2, risk: 1, solution: 'lam-ro-thuong-hieu',
    questions: [
      'Một khách mới có thể nói lại bạn giúp ai và giúp việc gì?',
      'Trang web và các kênh đang dùng có chung cách giới thiệu?',
      'Bạn có ví dụ, tài liệu hoặc hình ảnh để khách hiểu lời hứa?',
      'Người viết mới biết cách cập nhật nội dung đúng tinh thần của bạn?',
    ],
    first: 'Nhờ ba người đọc lời giới thiệu và kể lại bằng lời họ.',
    trial: 'Thử một cách giới thiệu ngắn trên một nơi khách thường gặp bạn.',
    next: 'Cập nhật các nơi còn khác nhau cùng người phụ trách nội dung.',
  },
  {
    id: 'experience', title: 'Trải nghiệm của khách', fit: ['customer'], effort: 2, risk: 1, solution: 'phat-trien-doanh-nghiep',
    questions: [
      'Khách mới tìm được thông tin và biết bước tiếp theo?',
      'Bạn ghi lại những câu khách phải hỏi lần thứ hai?',
      'Sau khi khách đăng ký hoặc đặt mua, có người biết cách chăm tiếp?',
      'Khi đổi giờ, hết hàng hoặc có lỗi, khách nhận được lời giải thích rõ?',
    ],
    first: 'Theo một lượt hỏi thật và ghi nơi khách phải dừng để hỏi lại.',
    trial: 'Sửa bước dễ vướng nhất và cho một nhóm nhỏ dùng thử.',
    next: 'Giữ cách làm nếu khách dễ đi tiếp và đội ngũ chăm được đều.',
  },
  {
    id: 'operations', title: 'Công việc hằng ngày', fit: ['work'], effort: 1, risk: 1, solution: 'don-gian-cong-viec',
    questions: [
      'Người nhận việc biết chỗ xem bản thông tin mới nhất?',
      'Bạn biết loại việc nào hay phải chép lại hoặc hỏi lại?',
      'Khi một người vắng, người khác có thể tiếp tục việc chính?',
      'Có cách xử lý trường hợp khác thường và người đưa ra quyết định?',
    ],
    first: 'Theo một việc qua các tay và đánh dấu chỗ phải chép hoặc hỏi lại.',
    trial: 'Thử một nơi ghi chung trên một ca hoặc một nhóm.',
    next: 'Hướng dẫn người tiếp quản và bỏ hẳn bước trùng nếu bản thử ổn.',
  },
  {
    id: 'tools', title: 'Công cụ và AI', fit: ['work'], effort: 2, risk: 3, solution: 'dung-ai-vua-du',
    questions: [
      'Bạn biết mỗi công cụ đang giúp việc gì, ai giữ quyền và tốn bao nhiêu?',
      'Bạn đã thử cách làm đơn giản trước khi mua hoặc xây công cụ?',
      'Nếu dùng AI, có người kiểm kết quả và biết dữ liệu nào được phép dùng?',
      'Đội ngũ biết cách xuất dữ liệu hoặc quay lại khi công cụ gặp lỗi?',
    ],
    first: 'Liệt kê công cụ đang trả phí, người giữ quyền và việc từng công cụ giúp.',
    trial: 'Thử trên một việc nhỏ, dùng dữ liệu được phép và có người kiểm kết quả.',
    next: 'Bàn giao cách vận hành, chi phí theo dõi và phương án lấy dữ liệu ra.',
  },
  {
    id: 'data', title: 'Dữ liệu và cách đo', fit: ['growth', 'work'], effort: 2, risk: 2, solution: 'sua-he-thong-dang-co',
    questions: [
      'Bạn có một số liệu ban đầu để so sau khi thay đổi?',
      'Hai người cùng đọc hiểu chỉ số theo một cách?',
      'Bạn biết ai được xem, sửa hoặc lấy dữ liệu ra?',
      'Khi thấy kết quả thay đổi, bạn xem thêm lý do có thể ảnh hưởng?',
    ],
    first: 'Chọn một dấu hiệu có ích và viết rõ cách ghi nó trước thử.',
    trial: 'Đo lại bằng cùng cách và ghi bối cảnh để hai lần có thể so.',
    next: 'Bàn giao bảng theo dõi vừa đủ và lịch xem lại cho người phụ trách.',
  },
  {
    id: 'evolve', title: 'Học hỏi và đổi cách làm', fit: ['growth'], effort: 1, risk: 1, solution: 'dong-hanh-lau-dai',
    questions: [
      'Nhóm có một lúc cố định để xem điều gì cần sửa hoặc bỏ?',
      'Người trực tiếp làm có chỗ góp ý và biết kết quả sau phản hồi?',
      'Bạn giữ được bài học nếu một người phụ trách chuyển việc?',
      'Nhóm có thể thử thay đổi nhỏ rồi quyết định dừng khi chưa phù hợp?',
    ],
    first: 'Hẹn một buổi ngắn để xem lại một việc, có người chốt và người nhận.',
    trial: 'Ghi việc đã đổi, câu hỏi còn mở và mốc đọc lại sau lượt thử.',
    next: 'Tập cho người trong nhóm tự chạy một vòng xem lại và cải tiến.',
  },
] as const;

export function getClarityContent(lang: Language = 'vi') {
  if (lang === 'vi') return { areas: clarityAreas, modes: clarityModes, goals: clarityGoals, levels };
  const goals = ['See the big picture', 'Help customers find and buy', 'Reduce repeat work and waiting', 'Choose a direction'];
  const labels = ['Not in place', 'Done as needed', 'Shared workflow', 'Maintained and reviewed', 'Unknown', 'Not applicable'];
  return {
    areas: clarityAreas.map(area => ({ ...area, ...clarityEnglish[area.id] })),
    modes: [{ ...clarityModes[0], label: 'Quick review', time: '3–5 minutes' }, { ...clarityModes[1], label: 'In-depth review', time: '10–15 minutes' }],
    goals: clarityGoals.map((goal, index) => ({ ...goal, title: goals[index] })),
    levels: levels.map((level, index) => ({ ...level, label: labels[index] })),
  };
}

export type ClarityDraft = { goal: ClarityGoal; answers: Record<string, Answer> };
export type ClarityShare = { mode: ClarityMode; goal: ClarityGoal; scores: (number | null)[] };

export function questionsFor(mode: ClarityMode, area: { id: string; questions: readonly string[] }) {
  return (mode === 'quick' ? area.questions.slice(0, 1) : area.questions).map((text, index) => ({
    id: area.id + '-' + (index + 1), text,
  }));
}

export function evaluateClarity(mode: ClarityMode, draft: ClarityDraft, lang: Language = 'vi') {
  const scores = getClarityContent(lang).areas.map(area => {
    const answers = questionsFor(mode, area).map(question => draft.answers[question.id]);
    const rated = answers.filter(answer => answer !== undefined && /^[0-3]$/.test(answer)).map(Number);
    const applicable = answers.filter(answer => answer !== 'na').length;
    const enough = rated.length >= Math.max(1, Math.ceil(applicable / 2));
    const score = enough ? Math.round(100 * rated.reduce((sum, value) => sum + value, 0) / (3 * rated.length)) : null;
    return { ...area, score, known: rated.length, applicable, unknown: answers.filter(answer => answer === 'unknown' || answer === undefined).length };
  });
  const total = scores.every(area => area.score !== null) ? Math.round(scores.reduce((sum, area) => sum + (area.score ?? 0), 0) / scores.length) : null;
  const prioritized = scores.filter(area => area.score !== null && area.score < 85).map(area => {
    const relevance = (area.fit as readonly string[]).includes(draft.goal) ? 3 : draft.goal === 'overview' ? 2 : 1;
    const priority = .35 * (100 - area.score!) + 11 * relevance - 4 * area.effort - 5 * area.risk;
    return { ...area, relevance, priority };
  }).sort((first, second) => second.priority - first.priority).slice(0, 3);
  return {
    scores, total, prioritized,
    strengths: scores.filter(area => area.score !== null && area.score >= 75).sort((first, second) => second.score! - first.score!),
    clarify: scores.filter(area => area.unknown > 0 || area.score === null),
  };
}

export function readClarityShare(value: unknown): ClarityShare | undefined {
  if (!value || typeof value !== 'object') return undefined;
  const { mode, goal, scores } = value as Partial<ClarityShare>;
  if (!mode || !clarityModes.some(item => item.id === mode) || !goal || !clarityGoals.some(item => item.id === goal)
    || !Array.isArray(scores) || scores.length !== clarityAreas.length
    || scores.every(score => score === null)
    || !scores.every(score => score === null || (Number.isInteger(score) && score >= 0 && score <= 100))) return undefined;
  return { mode, goal, scores };
}
