import { translate, type Language } from '../i18n/language';


export function getAuthor(lang: Language) {
  const t = translate(lang);
  const managerPortrait = {
    src: '/images/kieu-manh-ben-bien.webp',
    width: 624,
    height: 780,
    alt: t('Kiều Xuân Mạnh đứng bên biển trong áo cam.', 'Kiều Xuân Mạnh in an orange shirt by the sea.'),
  } as const;

  const insightAuthor = {
    name: 'Kiều Mạnh',
    fullName: 'Kiều Xuân Mạnh',
    role: t('Người viết nhật ký Zenwork', 'Author of the Zenwork journal'),
    bio: t('Mình là Kiều Mạnh. Mình đến với công việc này từ truyền thông giáo dục, thiết kế và công nghệ. Ở đây mình ghi lại chỗ công việc hay vướng, cách mình đã thử và những điều mình học được khi bàn giao.', 'I\'m Kiều Mạnh. I came to this work through educational communications, design and technology. Here I write down where work gets stuck, what I tried and what I learned when someone else took over.'),
    portfolio: 'https://kieumanh.github.io/Portfolio/',
  } as const;
  return { managerPortrait, insightAuthor };
}
