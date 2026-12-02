import { translate, type Language } from '../i18n/language';

type Price = number | readonly [number, number];

const websitePrice = 6_600_000;
const appPrice = [6_000_000, 10_000_000] as const;
const monthlyPrice = 6_000_000;
const plans = [
  { months: 3, total: monthlyPrice * 3 },
  { months: 6, total: 33_000_000 },
] as const;
const sixMonthStandard = monthlyPrice * plans[1].months;

export function getPricingOffers(lang: Language) {
  const t = translate(lang);
  return {
    website: { id: 'website', service: 'thiet-ke', title: t('Website doanh nghiệp', 'Business website') },
    app: { id: 'ung-dung', service: 'thiet-ke', title: t('Ứng dụng doanh nghiệp', 'Business app') },
    partnership: { id: 'dong-hanh', service: 'van-hanh', title: t('Đồng hành truyền thông & chăm sóc khách hàng', 'Communications & customer care') },
    websiteBundle: { id: 'website-dong-hanh', service: 'thiet-ke', title: t('Website + Đồng hành', 'Website + Ongoing support') },
    appBundle: { id: 'ung-dung-dong-hanh', service: 'thiet-ke', title: t('Ứng dụng + Đồng hành', 'App + Ongoing support') },
    fullBundle: { id: 'website-ung-dung-dong-hanh', service: 'thiet-ke', title: t('Website + Ứng dụng + Đồng hành', 'Website + App + Ongoing support') },
  } as const;
}

function addPrice(price: Price, amount: number): Price {
  return typeof price === 'number' ? price + amount : [price[0] + amount, price[1] + amount];
}

export function getPricing(lang: Language) {
  const t = translate(lang);
  const offers = getPricingOffers(lang);
  const number = new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-GB', { maximumFractionDigits: 1 });
  const formatAmount = (price: Price) => typeof price === 'number'
    ? number.format(price / 1_000_000)
    : price.map(amount => number.format(amount / 1_000_000)).join('–');
  const services = [
    {
      ...offers.website,
      price: websitePrice,
      unit: '/ website',
      link: t('Trao đổi về website', 'Discuss a website'),
      summary: t('Website riêng kèm hosting và bảo trì 1 năm.', 'Your own website with hosting and one year of maintenance.'),
      included: t('Thiết kế nhận diện, xây dựng website, hosting, quyền sử dụng công nghệ trong gói, bảo mật và bảo trì 1 năm.', 'Visual identity, website development, hosting, rights to use the included technology, security and one year of maintenance.'),
      scope: t('Hai bên thống nhất số trang, ngôn ngữ và phần nội dung cần chuẩn bị. Bạn tự chi trả phí gia hạn tên miền hằng năm.', 'We agree on the page count, languages and content preparation. You pay the annual domain renewal.'),
    },
    {
      ...offers.app,
      price: appPrice,
      unit: t('/ ứng dụng', '/ app'),
      link: t('Trao đổi về ứng dụng', 'Discuss an app'),
      summary: t('Ứng dụng theo quy trình và dữ liệu của đội ngũ.', 'An app built around your team’s processes and data.'),
      included: t('Thiết kế và xây ứng dụng theo việc đội ngũ cần xử lý, từ quản lý công việc đến theo dõi dữ liệu vận hành.', 'Design and build an app around your team’s work, from managing tasks to tracking operational data.'),
      scope: t('Giá tùy tính năng, phân quyền và hệ thống cần kết nối. Chi phí hạ tầng và công cụ bên thứ ba, nếu có, được ghi trong báo giá.', 'Pricing depends on features, access levels and integrations. The quote states any infrastructure and third-party tool costs.'),
    },
    {
      ...offers.partnership,
      price: monthlyPrice,
      unit: t('/ tháng trong 3 tháng', '/ month for 3 months'),
      link: t('Trao đổi về đồng hành', 'Discuss ongoing support'),
      summary: t('Cùng xây nội dung, chăm sóc khách hàng và cộng đồng.', 'Build your content, customer care and community together.'),
      included: t('Cùng xây hệ sinh thái truyền thông, nội dung, chăm sóc khách hàng và cộng đồng theo từng giai đoạn.', 'Build your communications, content, customer care and community in stages.'),
      scope: t('Hai bên chốt kênh, lượng nội dung, công việc của mỗi bên, chi phí công cụ và mốc xem lại kết quả.', 'We agree on channels, amount of content, responsibilities, tool costs and dates to review the results.'),
      plans,
    },
  ] as const;

  const combos = [
    {
      ...offers.websiteBundle,
      build: websitePrice,
      description: t('Có website giới thiệu và cách chăm sóc khách từ khi họ tìm đến.', 'Launch a website and plan how to follow up with customers.'),
    },
    {
      ...offers.appBundle,
      build: appPrice,
      description: t('Có ứng dụng vận hành và cách chăm sóc khách theo từng kênh.', 'Pair an operations app with a plan for customer care across channels.'),
    },
    {
      ...offers.fullBundle,
      build: addPrice(appPrice, websitePrice),
      description: t('Nối website, ứng dụng và truyền thông với công việc hằng ngày.', 'Connect your website, app and communications to daily work.'),
    },
  ].map(combo => ({
    ...combo,
    totals: plans.map(plan => ({ months: plan.months, price: addPrice(combo.build, plan.total) })),
  }));

  return { services, combos, formatAmount, sixMonthStandard, sixMonthSaving: sixMonthStandard - plans[1].total };
}
