import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const dist = resolve('dist');
const origin = 'https://zenwork.io.vn';
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
assert.equal(new Set(listed).size, listed.length, 'Sitemap có đường dẫn trùng');
assert(listed.includes('/vi/'), 'Sitemap cần có trang chủ');

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(path) : entry.name.endsWith('.html') ? [path] : [];
  }));
  return files.flat();
}

const files = await htmlFiles(dist);
const documents = new Map();
for (const file of files) {
  const path = '/' + file.slice(dist.length + 1).replace(/index\.html$/, '');
  documents.set(path, await readFile(file, 'utf8'));
}
for (const path of listed) assert(documents.has(path), 'Sitemap trỏ đến trang chưa build: ' + path);
assert(documents.has('/404.html'), 'Thiếu 404.html dùng cho Cloudflare Pages');
assert.equal(listed.length, documents.size - 2, 'Sitemap cần chứa mọi trang nội dung');

async function checkAsset(url, page) {
  const info = await stat(join(dist, decodeURIComponent(url.pathname))).catch(() => null);
  assert(info?.isFile() && info.size > 0, page + ' thiếu tài sản ' + url.pathname);
}
let references = 0;
for (const [path, html] of documents) {
  assert(/<html[^>]+lang="vi"/.test(html), 'Thiếu lang vi tại ' + path);
  if (path.startsWith('/vi/')) {
    assert.equal([...html.matchAll(/<h1(?:\s[^>]*)?>/g)].length, 1, 'Cần một H1 tại ' + path);
    assert(html.includes('rel="canonical" href="' + origin + path + '"'), 'Canonical sai tại ' + path);
    assert(html.includes('meta name="description"'), 'Thiếu meta description tại ' + path);
    const hasIllustration = html.includes('class="scene') || html.includes('class="project-cover');
    assert(hasIllustration && html.includes('class="flow-art'), 'Thiếu ảnh hoặc họa tiết tại ' + path);
  }
  for (const [, attributes] of html.matchAll(/<script\b([^>]*)>/g)) {
    assert(/\bsrc=/.test(attributes) || /\btype="application\/ld\+json"/.test(attributes), 'CSP sản xuất yêu cầu mã JavaScript ở tệp riêng tại ' + path);
  }
  for (const [, attr, raw] of html.matchAll(/\b(href|src|srcset)="([^"]+)"/g)) {
    if (raw.startsWith('data:') || raw.startsWith('mailto:') || raw.startsWith('tel:')) continue;
    const value = attr === 'srcset' ? raw.split(/\s/)[0] : raw;
    const url = new URL(value, origin + path);
    if (url.origin !== origin) continue;
    if (attr === 'href' && documents.has(url.pathname)) {
      if (url.hash) assert(documents.get(url.pathname).includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"'), path + ' thiếu điểm đến ' + url.href);
    } else {
      await checkAsset(url, path);
    }
    references += 1;
  }
}
for (const mandatory of ['_headers', '_redirects', 'robots.txt', 'favicon.ico']) {
  await checkAsset(new URL('/' + mandatory, origin), '/');
}

const editorialFiles = (await readdir('src/content/insights')).filter(name => name.endsWith('.md'));
const growthPath = '/vi/insights/doanh-nghiep-phat-trien-that-su-can-gi/';
assert(documents.get('/vi/insights/')?.includes('href="' + growthPath + '"'), 'Thiếu bài mới trong Góc nhìn');
const newEssays = new Set(['so-hoa-bot-viec','tu-huong-di-den-viec-lam','chi-phi-sau-ban-giao','giu-ban-sac-khi-phat-trien','hai-nguoi-cung-mot-cong-viec','phat-trien-nhu-mot-he-sinh-thai']);
const usedSharePhotos = new Set();
const projectStories = new Set();
for (const file of editorialFiles) {
  const [, frontmatter, body] = (await readFile(join('src/content/insights', file), 'utf8')).split(/^---\s*$/m);
  const articlePath = '/vi/insights/' + file.replace(/\.md$/, '') + '/';
  const html = documents.get(articlePath);
  const sharePhoto = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert(sharePhoto && !usedSharePhotos.has(sharePhoto), articlePath + ' cần ảnh chia sẻ riêng');
  usedSharePhotos.add(sharePhoto);
  await checkAsset(new URL(sharePhoto), articlePath);
  const project = frontmatter.match(/^project: "([^"]+)"/m)?.[1];
  const newEssay = newEssays.delete(file.replace(/\.md$/, ''));
  if (project || articlePath === growthPath || newEssay) {
    const prose = body.replace(/<figure\b[\s\S]*?<\/figure>/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    const words = prose.match(/\p{L}[\p{L}\p{M}\p{N}’-]*/gu)?.length ?? 0;
    assert(words >= 1500 && words <= 2000, articlePath + ' có ' + words + ' chữ');
    if (!newEssay) assert(/<figure class="insight-inline-photo">[\s\S]*?pixabay\.com\/photos\/[\s\S]*?<\/figure>/.test(html), articlePath + ' thiếu ảnh Pixabay trong thân bài');
    assert(/<figure class="insight-example [^"]+" data-story-motion/.test(html), articlePath + ' thiếu minh họa động trong thân bài');
  }
  if (!project) continue;
  assert(html.includes('class="story-motion"'), articlePath + ' thiếu phần tóm tắt dự án');
  const profile = documents.get('/vi/du-an/' + project + '/');
  assert(profile?.includes(articlePath) && html.includes('/vi/du-an/' + project + '/'));
  projectStories.add(project);
}
assert.equal(newEssays.size, 0, 'Cần đủ sáu bài mới');
assert.equal(listed.filter(path => /^\/vi\/giai-phap\/[^/]+\/$/.test(path)).length, 8);
assert.equal(listed.filter(path => /^\/vi\/linh-vuc\/[^/]+\/$/.test(path)).length, 5);
assert.equal(projectStories.size, 5, 'Cần năm nhật ký dự án có liên kết hai chiều');
console.log('Đã kiểm tra ' + files.length + ' tệp HTML, ' + listed.length + ' trang sitemap và ' + references + ' liên kết hoặc tài sản nội bộ.');
