import { buildSearchIndex } from '../../data/search-index';

export async function GET() {
  return Response.json(await buildSearchIndex('en'));
}
