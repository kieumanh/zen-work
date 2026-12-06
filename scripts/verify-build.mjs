import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const dist = resolve('dist');
const origin = 'https://zenwork.io.vn';
const headers = await readFile(join(dist, '_headers'), 'utf8');
const scriptPolicy = headers.match(/\bscript-src ([^;]+)/)?.[1] ?? '';
assert(!scriptPolicy.includes("'unsafe-inline'"), 'CSP cần giới hạn JavaScript nội tuyến bằng hàm băm');
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
assert.equal(new Set(listed).size, listed.length, 'Sitemap có đường dẫn trùng');
assert(listed.includes('/vi/') && listed.includes('/en/'), 'Sitemap cần có trang chủ hai ngôn ngữ');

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
assert(documents.has('/en/404.html'), 'Thiếu trang lỗi tiếng Anh');
assert.equal(listed.length, documents.size - 3, 'Sitemap cần chứa mọi trang nội dung');
const publicPaths = new Set(listed);

async function checkAsset(url, page) {
  const info = await stat(join(dist, decodeURIComponent(url.pathname))).catch(() => null);
  assert(info?.isFile() && info.size > 0, page + ' thiếu tài sản ' + url.pathname);
}
let references = 0;
for (const [path, html] of documents) {
  const lang = path.startsWith('/en/') ? 'en' : 'vi';
  assert(new RegExp('<html[^>]+lang="' + lang + '"').test(html), 'Sai ngôn ngữ tại ' + path);
  if (publicPaths.has(path)) {
    const opposite = lang === 'en' ? 'vi' : 'en';
    const alternateUrl = html.match(new RegExp('<link rel="alternate" hreflang="' + opposite + '" href="([^"]+)"'))?.[1];
    assert(alternateUrl, 'Thiếu hreflang tại ' + path);
    const alternate = new URL(alternateUrl).pathname;
    assert(publicPaths.has(alternate) && alternate.startsWith('/' + opposite + '/'), 'Bản dịch chưa xuất bản cho ' + path);
    assert(documents.get(alternate).includes('rel="alternate" hreflang="' + lang + '" href="' + origin + path + '"'), 'Thiếu liên kết ngược ở ' + alternate);
    for (const className of ['language-link--wide', 'language-link--compact']) {
      const link = html.match(new RegExp('<a[^>]+class="[^"]*' + className + '[^"]*"[^>]+href="([^"]+)"'));
      assert.equal(link?.[1], alternate, 'Nút đổi ngôn ngữ sai ở ' + path);
    }
    assert(!/href="\/(?:vi\/|en\/)labs\//.test(html), 'Còn nút dẫn đến Labs ở ' + path);
    assert.equal([...html.matchAll(/<h1(?:\s[^>]*)?>/g)].length, 1, 'Cần một H1 tại ' + path);
    assert(html.includes('rel="canonical" href="' + origin + path + '"'), 'Canonical sai tại ' + path);
    assert(html.includes('meta name="description"'), 'Thiếu meta description tại ' + path);
    const hasIllustration = html.includes('class="scene') || html.includes('class="project-cover');
    assert(hasIllustration && html.includes('class="flow-art'), 'Thiếu ảnh hoặc họa tiết tại ' + path);
  }
  for (const [, attributes, content] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\bsrc=/.test(attributes) || /\btype="application\/ld\+json"/.test(attributes)) continue;
    const hash = createHash('sha256').update(content).digest('base64');
    assert(scriptPolicy.includes("'sha256-" + hash + "'"), 'CSP cần hàm băm cho mã JavaScript nội tuyến tại ' + path);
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
const redirects = (await readFile(join(dist, '_redirects'), 'utf8')).split(/\r?\n/);
for (const oldPath of ['/vi/labs', '/vi/labs/']) {
  assert(redirects.includes(oldPath + ' /vi/cong-cu/ 301'), 'Thiếu chuyển hướng từ ' + oldPath + ' về Công cụ');
}

const editorialFiles = (await readdir('src/content/insights')).filter(name => name.endsWith('.md'));
const growthPath = '/vi/insights/doanh-nghiep-phat-trien-that-su-can-gi/';
assert(documents.get('/vi/insights/')?.includes('href="' + growthPath + '"'), 'Thiếu bài mới trong Góc nhìn');
const englishFiles = (await readdir('src/content/insights/en')).filter(name => name.endsWith('.md'));
assert.deepEqual(englishFiles.sort(), editorialFiles.sort(), 'Mỗi bài viết cần một bản dịch cùng định danh.');
assert(editorialFiles.length >= 20, 'Cần ít nhất 20 bài ở mỗi ngôn ngữ');
const restoredEntries = ['so-hoa-bot-viec', 'tu-huong-di-den-viec-lam', 'chi-phi-sau-ban-giao', 'giu-ban-sac-khi-phat-trien', 'hai-nguoi-cung-mot-cong-viec', 'phat-trien-nhu-mot-he-sinh-thai'];
for (const id of restoredEntries) assert(editorialFiles.includes(id + '.md'), 'Thiếu Nhật ký đã khôi phục: ' + id);
const usedSharePhotos = new Set();
const projectStories = new Set();
for (const file of editorialFiles) {
  const [, frontmatter, body] = (await readFile(join('src/content/insights', file), 'utf8')).split(/^---\s*$/m);
  const articlePath = '/vi/insights/' + file.replace(/\.md$/, '') + '/';
  const html = documents.get(articlePath);
  const enPath = articlePath.replace('/vi/insights/', '/en/journal/');
  const enHtml = documents.get(enPath);
  assert(enHtml, 'Thiếu bản tiếng Anh: ' + enPath);
  assert(enHtml.includes('data-article="' + file.replace(/\.md$/, '') + '"'), 'Hai bản phải dùng chung bình luận: ' + enPath);
  assert.equal((enHtml.match(/<figure class="insight-inline-photo">/g) ?? []).length,
    (html.match(/<figure class="insight-inline-photo">/g) ?? []).length, 'Thiếu ảnh thân bài: ' + enPath);
  const sharePhoto = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  assert(sharePhoto && !usedSharePhotos.has(sharePhoto), articlePath + ' cần ảnh chia sẻ riêng');
  usedSharePhotos.add(sharePhoto);
  await checkAsset(new URL(sharePhoto), articlePath);
  const project = frontmatter.match(/^project: "([^"]+)"/m)?.[1];
  if (project || articlePath === growthPath) {
    const prose = body.replace(/<figure\b[\s\S]*?<\/figure>/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
    const words = prose.match(/\p{L}[\p{L}\p{M}\p{N}’-]*/gu)?.length ?? 0;
    assert(words >= 1500 && words <= 2000, articlePath + ' có ' + words + ' chữ');
    assert(/<figure class="insight-inline-photo">[\s\S]*?pixabay\.com\/photos\/[\s\S]*?<\/figure>/.test(html), articlePath + ' thiếu ảnh Pixabay trong thân bài');
    assert(/<figure class="insight-example [^"]+" data-story-motion/.test(html), articlePath + ' thiếu minh họa động trong thân bài');
  }
  if (!project) continue;
  assert(html.includes('class="story-motion"'), articlePath + ' thiếu phần tóm tắt dự án');
  const profile = documents.get('/vi/du-an/' + project + '/');
  assert(profile?.includes(articlePath) && html.includes('/vi/du-an/' + project + '/'));
  const enProfile = '/en/projects/' + project + '/';
  assert(documents.get(enProfile)?.includes(enPath) && enHtml.includes(enProfile), 'Thiếu liên kết bài và dự án: ' + enPath);
  projectStories.add(project);
}
assert.equal(projectStories.size, 5, 'Cần năm nhật ký dự án có liên kết hai chiều');
const viGuide = documents.get('/vi/du-an/huong-thien-nature/cam-nang-living-zen/');
const enGuide = documents.get('/en/projects/huong-thien-nature/living-zen-guide/');
for (const pattern of [/<h[23]\b/g, /<table\b/g, /class="guide-figure"/g]) {
  assert.equal([...viGuide.matchAll(pattern)].length, [...enGuide.matchAll(pattern)].length, 'Hai cẩm nang cần đủ phần, bảng và minh họa.');
}
console.log('Đã kiểm tra ' + files.length + ' tệp HTML, ' + listed.length + ' trang sitemap và ' + references + ' liên kết hoặc tài sản nội bộ.');
