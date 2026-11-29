import { paths, pillars, site } from '../data/site';
import { getInsights } from '../data/insights';
import { livingZenGuide, projects } from '../data/projects';

import { sectors, sectorHref, solutions, solutionHref } from '../data/solutions';

export async function GET() {
  const articles = await getInsights();
  const entries = [
    ...Object.values(paths),
    livingZenGuide.path,
    ...solutions.map(guide => solutionHref(guide.id)),
    ...sectors.map(sector => sectorHref(sector.id)),
    ...pillars.map(pillar => paths.capabilities + pillar.slug + '/'),
    ...projects.map(project => paths.projects + project.slug + '/'),
    ...articles.map(article => paths.insights + article.id + '/'),
  ];
  const locations = entries.map(path => '<url><loc>' + new URL(path, site.origin).href + '</loc></url>').join('\n');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + locations + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
