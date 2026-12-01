import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import worker from '../public/_worker.js';

const origin = 'https://zenwork.io.vn';
const endpoint = origin + '/api/metrics';
const db = new DatabaseSync(':memory:');
db.exec(await readFile(new URL('../migrations/0003-website-metric-counts.sql', import.meta.url), 'utf8'));
const env = {
  COMMENTS_DB: {
    prepare: sql => ({ bind: (...values) => ({ run: () => db.prepare(sql).run(...values) }) }),
  },
};
const post = (body, headers = {}) => worker.fetch(new Request(endpoint, {
  method: 'POST',
  headers: { Origin: origin, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json', ...headers },
  body: JSON.stringify(body),
}), env);

try {
  assert.equal((await worker.fetch(new Request(endpoint), env)).status, 405);
  assert.equal((await post({ event: 'visit' }, { Origin: 'https://example.org' })).status, 403);
  assert.equal((await post({ event: 'visit' }, { 'Sec-Fetch-Site': 'cross-site' })).status, 403);
  assert.equal((await post({ event: 'unknown' })).status, 400);
  assert.equal((await post({ event: 'visit', extra: 'a'.repeat(200) })).status, 400);
  assert.equal((await post({ event: 'contact_sent', email: 'visitor@example.org' })).status, 400);
  assert.equal((await post({ event: 'visit' })).status, 204);
  assert.equal((await post({ event: 'visit' })).status, 204);
  assert.equal((await post({ event: 'example_waiting' })).status, 204);
  assert.deepEqual(
    db.prepare('SELECT event, tally FROM website_metric_counts ORDER BY event').all().map(row => [row.event, row.tally]),
    [['example_waiting', 1], ['visit', 2]],
  );
} finally {
  db.close();
}
console.log('Thống kê: đạt đếm tổng hợp, danh sách sự kiện và kiểm tra dữ liệu gửi.');
