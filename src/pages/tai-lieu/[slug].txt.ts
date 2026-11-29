import type { APIRoute } from 'astro';
import { templates } from '../../data/partnership';

export function getStaticPaths() {
  return templates.map(template => ({params:{slug:template.id},props:{template}}));
}

export const GET: APIRoute = ({props}) => {
  const template = props.template as (typeof templates)[number];
  const text = ['ZENWORK',template.title,'TÌNH HUỐNG GIẢ ĐỊNH · Bàn giao thông tin đặt phòng',template.purpose,'',
    ...template.fields.flatMap(([label,value]) => [label,value,'']),
    'Ghi chú cho việc của bạn', '___________________________________', ''].join('\n');
  return new Response(text, {headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
