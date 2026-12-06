import type { APIRoute } from 'astro';
import { getTemplates } from '../../../data/templates';
import { languages } from '../../../i18n/language';

export function getStaticPaths() {
  return languages.flatMap(lang => getTemplates(lang).map(item => ({
    params: { lang, template: item.id },
    props: { item },
  })));
}

export const GET: APIRoute = ({ props }) => {
  const { item } = props as { item: ReturnType<typeof getTemplates>[number] };
  const text = ['Zenwork · ' + item.title, '', item.description, '', ...item.lines.map(line => '• ' + line), ''].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
