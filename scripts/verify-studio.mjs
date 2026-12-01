import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fitDirection, radarPoint, rankClarity } from '../src/data/assessment-rules.ts';
import worker from '../public/_worker.js';

const declared = (value, evidence = false) => ({ value, evidence });
assert.deepEqual(rankClarity({
  strategy: declared('3', true), customers: declared('2'),
  data: declared('na'), brand: declared('unknown'), adaptation: declared('3'),
}), ['customers', 'adaptation', 'strategy']);
assert.deepEqual(radarPoint(0, 7, 5), [120, 45]);
assert.equal(fitDirection({ owner: declared('no') }), 'prepare');
assert.equal(fitDirection({ ethics: declared('no') }), 'prepare');
assert.equal(fitDirection({ time: declared('unknown'), resources: declared('na') }), 'discuss');
assert.equal(fitDirection(Object.fromEntries(['problem', 'owner', 'time', 'trial', 'resources', 'scope']
  .map(id => [id, declared('yes')]))), 'ready');

const received = [];
const env = {
  COMMENTS_DB: {
    prepare(sql) {
      assert.match(sql, /ON CONFLICT\(day,event\)/);
      return { bind: (...params) => ({ run: async () => { received.push(params); } }) };
    },
  },
};
const origin = 'https://zenwork.io.vn';
const url = origin + '/api/metrics';
const headers = { Origin: origin, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json' };
const post = (data, given = headers) => worker.fetch(new Request(url, { method: 'POST', headers: given, body: JSON.stringify(data) }), env);
assert.equal((await worker.fetch(new Request(url), env)).status, 405);
assert.equal((await post({ event: 'fit_complete' }, { ...headers, Origin: 'https://example.org' })).status, 403);
assert.equal((await post({ event: 'fit_complete', answers: [5] })).status, 400);
assert.equal((await post({ event: 'unknown_event' })).status, 400);
assert.equal((await post({ event: 'x'.repeat(200) })).status, 400);
assert.equal((await post({ event: 'fit_complete' })).status, 204);
assert.equal(received.length, 1);
assert.match(received[0][0], /^\d{4}-\d{2}-\d{2}$/);
assert.equal(received[0][1], 'fit_complete');

for (const [lang, routes] of Object.entries({
  vi: ['giai-phap', 'tu-danh-gia', 'muc-do-phu-hop', 'mo-phong-giai-phap', 'insights/quyet-dinh'],
  en: ['solutions', 'business-clarity', 'project-fit', 'solution-simulator', 'journal/decisions'],
})) {
  const [solutions, clarity, fit, simulator, decisions] = await Promise.all(routes.map(route =>
    readFile('dist/' + lang + '/' + route + '/index.html', 'utf8')));
  assert.equal((solutions.match(/<details id=/g) ?? []).length, 9);
  assert.equal((clarity.match(/name="[^"]+-evidence"/g) ?? []).length, 7);
  assert.equal((fit.match(/<option value="yes"/g) ?? []).length, 10);
  assert.equal((simulator.match(/ data-simulation(?:\s|>)/g) ?? []).length, 6);
  assert.equal((decisions.match(/href="https:\/\/github\.com\/kieumanh\/zen-work\/commit\//g) ?? []).length, 4);
  for (const id of ['discovery', 'technology-cost', 'handover']) {
    assert((await readFile('dist/materials/' + lang + '/' + id + '.txt', 'utf8')).startsWith('Zenwork'));
  }
}
console.log('Studio: đạt đối chiếu hai ngôn ngữ, tiêu chí tự đánh giá, mô phỏng, tài liệu và bộ đếm tổng hợp.');
