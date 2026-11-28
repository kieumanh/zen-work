import { paths, pillars, site } from '../data/site';
import { articles } from '../data/editorial';
import { projects } from '../data/projects';

export function GET() {
  const entries = [
    ...Object.values(paths),
    ...pillars.map(pillar => paths.capabilities + pillar.slug + '/'),
    ...projects.map(project => paths.projects + project.slug + '/'),
    ...articles.map(article => paths.insights + article.slug + '/'),
  ];
  const locations = entries.map(path => '<url><loc>' + new URL(path, site.origin).href + '</loc></url>').join('\n');
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + locations + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
