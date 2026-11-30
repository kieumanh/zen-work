import { translate, type Language } from '../i18n/language';


export function getReadingPaths(lang: Language) {
  const t = translate(lang);
  const readingPaths = [
    {
      id: 'hieu-van-de',
      title: t('Tìm việc đang vướng', 'Finding what\'s stuck'),
      description: t('Mình nghe người trực tiếp làm và chọn một việc có thể nhìn thấy rõ trước khi tìm cách gỡ.', 'I listen to the people doing the work and start with one visible problem before looking for a fix.'),
    },
    {
      id: 'thu-giai-phap',
      title: t('Thử giải pháp', 'Trying a solution'),
      description: t('Mình chọn công cụ và phần đem thử bằng một việc có thể tự làm, quan sát và so sánh.', 'I choose tools and the trial scope around a task we can do, observe and compare.'),
    },
    {
      id: 'van-hanh-ban-giao',
      title: t('Đưa vào dùng và bàn giao', 'Using and handing over the work'),
      description: t('Mình ghi cách kiểm tra, ai phụ trách và người nhận cần tự làm được gì.', 'I record how to check the result, who\'s responsible and what the next person needs to do on their own.'),
    },
  ] as const;
  return readingPaths;
}

export const readingPathIds = getReadingPaths('vi').map(path => path.id);
