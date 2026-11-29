import { getInsights } from '../data/insights';
import { paths, pillars } from '../data/site';
import { projects } from '../data/projects';
import { packages, bundles } from '../data/offers';
import { sectors, sectorHref, solutions, solutionHref } from '../data/solutions';
import { templates, principles } from '../data/partnership';
import { faq } from '../data/faq';
import type { SearchEntry } from '../data/search';

export async function GET() {
  const articles = await getInsights();
  const entries: SearchEntry[] = [
    { title: 'Cách hợp tác và bàn giao', href: paths.partnership, kind: 'Đồng hành', summary: 'Các chặng, nguyên tắc bảo vệ quyền lợi và cách xem hiệu quả sau 1–3 năm.', keywords: principles.flat().join(' ') },
    { title: 'Tự nhìn lại doanh nghiệp', href: paths.clarity, kind: 'Công cụ', summary: 'Business Clarity. Đánh giá nhanh hoặc xem từng nhóm việc để tìm bước tiếp theo.' },
    { title: 'Tìm việc đáng làm trước', href: paths.labs + '#uu-tien', kind: 'Công cụ', summary: 'So tác động, công sức và rủi ro của một ý tưởng.' },
    { title: 'Ước tính chi phí công cụ', href: paths.labs + '#chi-phi-cong-cu', kind: 'Công cụ', summary: 'Tính chi phí mua, duy trì, thời gian đội ngũ và khoản dự phòng.' },
    { title: 'Hương Thiền và Kiều Mạnh', href: paths.about + '#doi-ngu', kind: 'Về Zenwork', summary: 'Hai người trực tiếp trao đổi, thiết kế và vận hành Zenwork.' },
    { title: 'Sáu bước để biết có đáng làm tiếp', href: paths.method, kind: 'Cách làm', summary: 'Từ lần đầu nghe kể đến khi đội ngũ có thể tự làm. Ví dụ giao ca tại cơ sở lưu trú.' },
    ...solutions.map(guide => ({ title:guide.title, summary:guide.intro, href:solutionHref(guide.id), kind:'Giải pháp',keywords:[guide.short,guide.causes,...guide.signs].join(' ') })),
    ...sectors.map(guide => ({ title:guide.title, summary:guide.intro, href:sectorHref(guide.id), kind:'Lĩnh vực',keywords:guide.signs.join(' ') })),
    ...pillars.map(pillar => ({ title:pillar.title, summary:pillar.summary, href:paths.capabilities + pillar.slug + '/', kind:'Năng lực' })),
    ...packages.map(item => ({ title:item.title, summary:item.price + ' · ' + item.use, href:paths.services+'#'+item.id, kind:'Dịch vụ', keywords:item.items.join(' ')+' '+item.note })),
    ...bundles.map(item => ({ title:item.title, summary:item.use, href:paths.services + '#goi-ket-hop', kind:'Gói kết hợp', keywords:item.benefit })),
    ...projects.map(item => ({ title:item.name, summary:item.introduction, href:paths.projects+item.slug+'/', kind:'Dự án', keywords:item.field })),
    ...articles.map(item => ({ title:item.data.title, summary:item.data.description, href:paths.insights+item.id+'/', kind:'Góc nhìn', keywords:item.data.category+' '+item.data.takeaway })),
    ...faq.flatMap(group => group.items.map(([title,answer],index) => ({ title, summary:answer, href:paths.faq+'#'+group.id+'-'+(index+1), kind:'Câu hỏi' }))),
    ...templates.map(item => ({ title:item.title, summary:item.purpose, href:paths.templates+'#'+item.id, kind:'Tài liệu mẫu' })),
  ];
  return Response.json(entries);
}
