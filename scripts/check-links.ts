import { globSync, readFileSync, existsSync } from 'node:fs';
import process from 'node:process';
import { relative, sep } from 'node:path';
const base = (process.env.BASE_PATH || '/').replace(/\/?$/, '/');
const files = globSync('dist/**/*.html');
if (!files.length) throw Error('请先构建');
const titles = new Set(),
  descriptions = new Set();
for (const file of files) {
  const html = readFileSync(file, 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1],
    desc = html.match(/name="description" content="([^"]+)"/)?.[1];
  if (!title || !desc || titles.has(title) || descriptions.has(desc))
    throw Error(file + ' 标题或摘要缺失或重复');
  titles.add(title);
  descriptions.add(desc);
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = new URL(
      href,
      'https://local.test' + base + relative('dist', file).split(sep).join('/'),
    );
    if (u.origin !== 'https://local.test') continue;
    const path =
      'dist/' +
      decodeURIComponent(u.pathname.slice(base.length)) +
      (u.pathname.endsWith('/') ? 'index.html' : '');
    if (
      !u.pathname.startsWith(base) ||
      !existsSync(path) ||
      (u.hash &&
        !readFileSync(path, 'utf8').includes('id="' + decodeURIComponent(u.hash.slice(1)) + '"'))
    )
      throw Error(file + ' → ' + href);
  }
}
console.log(files.length, '页链接、标题和摘要通过');
