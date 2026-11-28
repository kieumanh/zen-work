export const brandColors = [
  ['zen-teal', 'Zen Teal', '#126B64', 'Màu tương tác chính'],
  ['flow-blue', 'Flow Blue', '#3D83C4', 'Dòng chảy và minh họa'],
  ['idea-violet', 'Idea Violet', '#7774CF', 'Sáng tạo và chuyển sắc'],
  ['insight-amber', 'Insight Amber', '#F6A700', 'Điểm sáng Spark'],
  ['ink-navy', 'Ink Navy', '#0F1A3C', 'Chữ đậm và nền tối'],
  ['cloud-ivory', 'Cloud Ivory', '#F7F8F4', 'Nền sáng chủ đạo'],
  ['mist-blue', 'Mist Blue', '#E8F1FA', 'Bề mặt công nghệ'],
  ['mint-light', 'Mint Light', '#E5F2EC', 'Bề mặt giải pháp'],
  ['lavender-light', 'Lavender Light', '#EEEDF9', 'Bề mặt chiến lược'],
  ['slate', 'Slate', '#6B7A89', 'Chi tiết đồ họa phụ'],
] as const;

export const accentColors = [
  ['wisdom-indigo', 'Wisdom Indigo', '#5658B8'],
  ['awareness-mint', 'Awareness Mint', '#70D7B9'],
  ['creative-lavender', 'Creative Lavender', '#B1A6E5'],
  ['human-coral', 'Human Coral', '#CC6C5A'],
  ['growth-sage', 'Growth Sage', '#9DB99F'],
  ['soft-sky', 'Soft Sky', '#A9D6E8'],
] as const;

export const fieldColors = [
  ['Chiến lược', '#5658B8', '#EEEDF9'],
  ['Giải pháp', '#126B64', '#E5F2EC'],
  ['Công nghệ', '#24669D', '#E8F1FA'],
  ['Truyền thông', '#A84939', '#FCF0EC'],
  ['Trí tuệ và AI', '#5658B8', '#EEEDF9'],
  ['Thực nghiệm', '#87590F', '#FAF1DF'],
] as const;

export const patterns = [
  { key: 'flow', name: 'Flow Lines', text: 'Dòng chảy tư duy, dùng cho phần mở đầu và chuyển giữa các nội dung.' },
  { key: 'orbit', name: 'Intelligence Orbit', text: 'Các mối liên kết trong hệ sinh thái, hợp với phần phương pháp và tư duy hệ thống.' },
  { key: 'grid', name: 'Possibility Grid', text: 'Các điểm có thể kết nối thành cấu trúc, hợp với phần thiết kế và thử nghiệm.' },
  { key: 'layers', name: 'Evolution Layers', text: 'Sự phát triển qua từng lớp, hợp với phần công nghệ, lịch sử và cải tiến.' },
] as const;

export const logos = [
  { name: 'Ngang · nền sáng', file: 'zenwork-horizontal.svg', tone: 'light' },
  { name: 'Ngang · nền tối', file: 'zenwork-horizontal-inverse.svg', tone: 'dark' },
  { name: 'Đơn sắc · Ink Navy', file: 'zenwork-mono.svg', tone: 'light' },
  { name: 'Đơn sắc · trắng', file: 'zenwork-mono-inverse.svg', tone: 'teal' },
  { name: 'Bố cục dọc', file: 'zenwork-vertical.svg', tone: 'light' },
  { name: 'Biểu tượng Flow Arc', file: 'zenwork-mark.svg', tone: 'light' },
  { name: 'Wordmark', file: 'zenwork-wordmark.svg', tone: 'light' },
] as const;
