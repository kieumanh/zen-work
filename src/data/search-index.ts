import { getFaq } from './faq';
import { getGuides } from './guides';
import { getInsights } from './insights';
import { getMethodContent } from './method';
import { getPricing } from './pricing';
import { getProjects } from './projects';
import type { SearchEntry } from './search';
import { getSiteContent } from './site';
import { getTemplates } from './templates';
import { translate, type Language } from '../i18n/language';
import { getPaths, guideHref } from '../i18n/paths';

export async function buildSearchIndex(lang: Language): Promise<SearchEntry[]> {
  const t = translate(lang);
  const paths = getPaths(lang);
  const { solutions, sectors } = getGuides(lang);
  const { services, combos } = getPricing(lang);
  return [
    { title: 'Business Clarity', href: paths.clarity, kind: t('Công cụ', 'Tools'), summary: t('Tự đánh giá doanh nghiệp với 7 hoặc 28 câu hỏi.', 'Assess your business with 7 or 28 questions.') },
    { title: t('Chọn việc đáng làm trước', 'Prioritise work'), href: paths.tools + '#uu-tien', kind: t('Công cụ', 'Tools'), summary: t('So tác động, công sức và rủi ro.', 'Compare impact, effort and risk.') },
    { title: t('Tính chi phí công nghệ', 'Estimate technology costs'), href: paths.tools + '#chi-phi-cong-cu', kind: t('Công cụ', 'Tools'), summary: t('Tính phí và thời gian vận hành.', 'Calculate fees and upkeep time.') },
    { title: 'Hương Thiền · Kiều Mạnh', href: paths.about + '#doi-ngu', kind: t('Về Zenwork', 'About'), summary: t('Hai người trực tiếp thiết kế giải pháp và vận hành Zenwork.', 'The two people who design solutions and operate Zenwork.') },
    ...solutions.map(item => ({ title: item.title, summary: item.intro, href: guideHref(lang, item.id), kind: t('Giải pháp', 'Solutions'), keywords: [item.short, ...item.signs].join(' ') })),
    ...sectors.map(item => ({ title: item.title, summary: item.intro, href: guideHref(lang, item.id, true), kind: t('Lĩnh vực', 'Industries') })),
    ...getSiteContent(lang).pillars.map(item => ({ title: item.title, summary: item.summary, href: paths.capabilities + item.slug + '/', kind: t('Năng lực', 'Capabilities') })),
    ...getMethodContent(lang).services.map(item => ({ title: item.title, summary: item.output, href: paths.services + '#' + item.id, kind: t('Dịch vụ', 'Services') })),
    ...services.map(item => ({ title: item.title, summary: item.summary, href: paths.services + '#gia-' + item.id, kind: t('Chi phí', 'Pricing'), keywords: item.included + ' ' + item.scope })),
    ...combos.map(item => ({ title: item.title, summary: item.description, href: paths.services + '#gia-' + item.id, kind: t('Combo', 'Bundle') })),
    ...getProjects(lang).projects.map(item => ({ title: item.name, summary: item.introduction, href: paths.projects + item.slug + '/', kind: t('Dự án', 'Projects'), keywords: item.field })),
    ...(await getInsights(lang)).map(item => ({ title: item.data.title, summary: item.data.description, href: paths.insights + item.id + '/', kind: t('Nhật ký', 'Journal'), keywords: [item.data.category, item.data.takeaway, item.id.replaceAll('-', ' ')].join(' ') })),
    ...getFaq(lang).flatMap(group => group.items.map(([title, summary], index) => ({ title, summary, href: paths.faq + '#' + group.id + '-' + (index + 1), kind: 'FAQ' }))),
    ...getTemplates(lang).map(item => ({ title: item.title, summary: item.description, href: paths.templates + '#' + item.id, kind: t('Tài liệu mẫu', 'Templates') })),
  ];
}
