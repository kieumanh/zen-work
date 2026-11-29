import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { clarityAreas, evaluateClarity, questionsFor, readClarityShare } from '../src/data/clarity.ts';
import { findMatches, normalizeSearch } from '../src/data/search.ts';
import { bundles, packages } from '../src/data/offers.ts';
import { DatabaseSync } from 'node:sqlite';
import worker from '../public/_worker.js';

const draft = (answers = {}, goal = 'overview') => ({ goal, answers });
assert.equal(evaluateClarity('quick', draft()).total, null);
assert.deepEqual(evaluateClarity('quick', draft({'direction-1':'na','brand-1':'unknown'})).scores.slice(0,2).map(area=>area.score),[null,null]);
const quick = Object.fromEntries(clarityAreas.map(area=>[questionsFor('quick',area)[0].id,'2']));
const result = evaluateClarity('quick',draft(quick,'work'));
assert.equal(result.total,67);
assert.equal(result.prioritized.length,3);
assert.equal(result.prioritized[0].id,'operations');
const targeted = evaluateClarity('quick',draft({...quick,'brand-1':'0'},'work'));
assert.equal(targeted.prioritized[0].id,'operations','Điểm thấp nhất không tự động thành ưu tiên đầu');
assert.equal(evaluateClarity('deep',draft({'brand-1':'3'})).scores[1].score,null);
assert.equal(evaluateClarity('deep',draft({'brand-1':'3','brand-2':'2','brand-3':'na','brand-4':'na'})).scores[1].score,83);
assert.equal(clarityAreas.flatMap(area=>questionsFor('deep',area)).length,28);
assert(readClarityShare({mode:'quick',goal:'work',scores:[0,100,50,null,null,null,null]}));
assert(!readClarityShare({mode:'quick',goal:'work',scores:[0,101,50,null,null,null,null]}));
assert(!readClarityShare({mode:'quick',goal:'work',scores:[null,null,null,null,null,null,null]}));
assert.equal(normalizeSearch('ĐỒNG HÀNH & bàn giao'), 'dong hanh ban giao');

const index = JSON.parse(await readFile('dist/tim-kiem.json','utf8'));
assert(index.length > 70 && index.every(entry=>entry.href.startsWith('/vi/')));
assert(findMatches(index,'ten mien').some(entry=>entry.href.startsWith('/vi/dich-vu/')));
assert(findMatches(index,'huong thien kieu manh').some(entry=>entry.href === '/vi/ve-zenwork/#doi-ngu'));
const html = await readFile('dist/vi/dich-vu/index.html','utf8');
for (const price of ['6.600.000 ₫','6.000.000–10.000.000 ₫','18.000.000 ₫','33.000.000 ₫','tiết kiệm 3.000.000 ₫']) assert(html.includes(price));
assert(html.includes('Doanh nghiệp tự chi trả phí gia hạn tên miền mỗi năm'));
assert(html.includes('Các quyền lợi dưới đây là đề xuất'));
assert(html.includes('Xây và thử trong 3–6 tháng'));
assert.equal(packages.length,3);
assert.equal(bundles.length,3);

const origin = 'https://zenwork.io.vn';
const metricsDb = new DatabaseSync(':memory:');
const migration = await readFile('migrations/0003-website-metric-counts.sql','utf8');
metricsDb.exec(migration);
metricsDb.exec(migration);
const metricsEnv = { COMMENTS_DB: { prepare(sql) { return { bind(...values) { return { run() {
  return metricsDb.prepare(sql).run(...values);
} }; } }; } } };
const make = (payload, site = origin) => new Request(origin+'/api/metrics',{
  method:'POST',headers:{'Content-Type':'application/json','Origin':site},body:JSON.stringify(payload),
});
assert.equal((await worker.fetch(make({event:'clarity_complete'}),metricsEnv)).status,204);
assert.equal((await worker.fetch(make({event:'clarity_complete'},'https://example.org'),metricsEnv)).status,403);
assert.equal((await worker.fetch(make({event:'contact_sent',email:'fixture@example.test'}),metricsEnv)).status,400);
assert.equal((await worker.fetch(make({event:'u'.repeat(256)}),metricsEnv)).status,400);
assert.equal((await worker.fetch(make({event:'clarity_complete'}),metricsEnv)).status,204);
assert.deepEqual(metricsDb.prepare('SELECT event, tally FROM website_metric_counts').all().map(row=>({...row})),[{event:'clarity_complete',tally:2}]);
metricsDb.close();
console.log('Trải nghiệm: đạt giá gói, tìm không dấu, chấm điểm thiếu dữ liệu, xếp ưu tiên và giới hạn dữ liệu thống kê.');
