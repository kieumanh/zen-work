import { translate, type Language } from '../i18n/language';


export function getBrand(lang: Language) {
  const t = translate(lang);
  const brandColors = [
    ['zen-teal', 'Zen Teal', '#126B64', t('Màu tương tác chính', 'Main action color')],
    ['flow-blue', 'Flow Blue', '#3D83C4', t('Dòng chảy và minh họa', 'Flow and illustration')],
    ['idea-violet', 'Idea Violet', '#7774CF', t('Sáng tạo và chuyển sắc', 'Ideas and gradients')],
    ['insight-amber', 'Insight Amber', '#F6A700', t('Điểm sáng Spark', 'The Spark accent')],
    ['ink-navy', 'Ink Navy', '#0F1A3C', t('Chữ đậm và nền tối', 'Dark text and backgrounds')],
    ['cloud-ivory', 'Cloud Ivory', '#F7F8F4', t('Nền sáng chủ đạo', 'Main light background')],
    ['mist-blue', 'Mist Blue', '#E8F1FA', t('Bề mặt công nghệ', 'Technology surface')],
    ['mint-light', 'Mint Light', '#E5F2EC', t('Bề mặt giải pháp', 'Solution design surface')],
    ['lavender-light', 'Lavender Light', '#EEEDF9', t('Bề mặt chiến lược', 'Strategy surface')],
    ['slate', 'Slate', '#6B7A89', t('Chi tiết đồ họa phụ', 'Secondary graphic details')],
  ] as const;

  const accentColors = [
    ['wisdom-indigo', 'Wisdom Indigo', '#5658B8'],
    ['awareness-mint', 'Awareness Mint', '#70D7B9'],
    ['creative-lavender', 'Creative Lavender', '#B1A6E5'],
    ['human-coral', 'Human Coral', '#CC6C5A'],
    ['growth-sage', 'Growth Sage', '#9DB99F'],
    ['soft-sky', 'Soft Sky', '#A9D6E8'],
  ] as const;

  const fieldColors = [
    [t('Chiến lược', 'Strategy'), '#5658B8', '#EEEDF9'],
    [t('Giải pháp', 'Solutions'), '#126B64', '#E5F2EC'],
    [t('Công nghệ', 'Technology'), '#24669D', '#E8F1FA'],
    [t('Truyền thông', 'Communications'), '#A84939', '#FCF0EC'],
    [t('Trí tuệ và AI', 'Intelligence and AI'), '#5658B8', '#EEEDF9'],
    [t('Thực nghiệm', 'Experiments'), '#87590F', '#FAF1DF'],
  ] as const;

  const patterns = [
    { key: 'flow', name: 'Flow Lines', text: t('Mình dùng dòng chảy ở phần mở đầu và lúc chuyển qua nội dung khác.', 'I use the flowing lines in opening sections and transitions.') },
    { key: 'orbit', name: 'Intelligence Orbit', text: t('Mình dùng các quỹ đạo để chỉ cách các phần trong hệ sinh thái nối với nhau.', 'I use the orbits to show how the parts of an ecosystem connect.') },
    { key: 'grid', name: 'Possibility Grid', text: t('Các chấm có thể nối thành một hình. Mình dùng chúng khi kể về thiết kế và thử nghiệm.', 'The dots can connect into a shape. I use them for design and trials.') },
    { key: 'layers', name: 'Evolution Layers', text: t('Mình dùng từng lớp để kể về công nghệ, lịch sử và những lần cải tiến.', 'I use layers to show technology, history and gradual improvements.') },
  ] as const;

  const logos = [
    { name: t('Ngang · nền sáng', 'Horizontal · light background'), file: 'zenwork-horizontal.svg', tone: 'light' },
    { name: t('Ngang · nền tối', 'Horizontal · dark background'), file: 'zenwork-horizontal-inverse.svg', tone: 'dark' },
    { name: t('Đơn sắc · Ink Navy', 'Monochrome · Ink Navy'), file: 'zenwork-mono.svg', tone: 'light' },
    { name: t('Đơn sắc · trắng', 'Monochrome · white'), file: 'zenwork-mono-inverse.svg', tone: 'teal' },
    { name: t('Bố cục dọc', 'Stacked lockup'), file: 'zenwork-vertical.svg', tone: 'light' },
    { name: t('Biểu tượng Flow Arc', 'Flow Arc mark'), file: 'zenwork-mark.svg', tone: 'light' },
    { name: 'Wordmark', file: 'zenwork-wordmark.svg', tone: 'light' },
  ] as const;
  return { brandColors, accentColors, fieldColors, patterns, logos };
}
