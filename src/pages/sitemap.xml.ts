import { getGuides } from '../data/guides';
import { site, getSiteContent } from '../data/site';
import { getInsights } from '../data/insights';
import { getProjects } from '../data/projects';
import { languages, type Language } from '../i18n/language';
import { getPaths, guidePath, guideHref, localPath } from '../i18n/paths';

async function locations(lang: Language) {
  const paths = getPaths(lang);
  const { pillars } = getSiteContent(lang);
  const { projects } = getProjects(lang);
  return [
    ...Object.values(paths), guidePath(lang),
    ...getGuides(lang).solutions.map(guide => guideHref(lang, guide.id)),
    ...getGuides(lang).sectors.map(guide => guideHref(lang, guide.id, true)),
    ...pillars.map(pillar => paths.capabilities + pillar.slug + '/'),
    ...projects.map(project => paths.projects + project.slug + '/'),
    ...(await getInsights(lang)).map(article => paths.insights + article.id + '/'),
  ];
}

const absolute = (path: string) => new URL(path, site.origin).href;

export async function GET() {
  const all = (await Promise.all(languages.map(locations))).flat();
  const entries = all.map(path => {
    const alternates = languages.map(lang => '<xhtml:link rel="alternate" hreflang="' + lang + '" href="' + absolute(localPath(path, lang)) + '"/>');
    return '<url><loc>' + absolute(path) + '</loc>' + alternates.join('') + '</url>';
  });
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    + entries.join('\n') + '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
