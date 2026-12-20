import process from 'node:process';
import { execFileSync } from 'node:child_process';
import { isIP } from 'node:net';
import { mkdir, writeFile, access } from 'node:fs/promises';
import sharp from 'sharp';
const [slug, sourceUrl, ...extra] = process.argv.slice(2);
const url = new URL(sourceUrl);
if (
  extra.length ||
  !/^[a-z0-9-]+$/.test(slug) ||
  url.origin !== 'https://commons.wikimedia.org' ||
  !decodeURIComponent(url.pathname).startsWith('/wiki/File:')
)
  throw Error('需要单个鸟种 slug 与 Commons 文件页');
await access('src/content/birds/' + slug + '.md');
const params = new URLSearchParams({
  action: 'query',
  titles: decodeURIComponent(url.pathname.slice(6)),
  prop: 'imageinfo',
  iiprop: 'url|extmetadata',
  iiurlwidth: '960',
  format: 'json',
  formatversion: '2',
});
const userAgent = 'NorthBirdingGuide/1.0 (single-image attribution)';
async function request(u: string) {
  const host = new URL(u).hostname;
  const address =
    host === 'commons.wikimedia.org'
      ? process.env.COMMONS_API_ADDRESS
      : host === 'thumb.wikimedia.org'
        ? process.env.COMMONS_THUMB_ADDRESS
        : host === 'upload.wikimedia.org'
          ? process.env.COMMONS_UPLOAD_ADDRESS
          : undefined;
  if (address) {
    if (isIP(address) !== 4) throw Error('需要 IPv4 地址');
    return new Response(
      new Uint8Array(
        execFileSync(
          'curl',
          [
            '--fail',
            '--silent',
            '--show-error',
            '--max-time',
            '25',
            '--resolve',
            `${host}:443:${address}`,
            '--user-agent',
            userAgent,
            u,
          ],
          { maxBuffer: 24 * 1024 * 1024 },
        ),
      ),
    );
  }
  const r = await fetch(u, {
    headers: { 'User-Agent': userAgent },
    redirect: 'error',
    signal: AbortSignal.timeout(20000),
  });
  if (!r.ok) throw Error(String(r.status));
  return r;
}
const info = (await (await request('https://commons.wikimedia.org/w/api.php?' + params)).json())
  .query?.pages?.[0]?.imageinfo?.[0];
if (!info) throw Error('没有取得文件的许可和来源');
const meta = info.extmetadata,
  credit = meta.Artist?.value.replace(/<[^>]*>/g, '').trim(),
  name = meta.LicenseShortName?.value;
const license = /^(Public domain|PD)$/i.test(name ?? '')
  ? 'PD'
  : /^CC0(?: 1\.0)?$/.test(name ?? '')
    ? 'CC0'
    : /^CC BY(-SA)? (?:[1-4]\.0|2\.5)(?: [A-Z]{2})?$/.test(name ?? '')
      ? name.split(' ').slice(0, 2).join('-')
      : null;
if (
  !credit ||
  !license ||
  typeof info.url !== 'string' ||
  new URL(info.url).origin !== 'https://upload.wikimedia.org' ||
  meta.Restrictions?.value
)
  throw Error('作者、来源或许可无法确认');
const mediaUrl = new URL(info.thumburl ?? info.url);
if (!['https://upload.wikimedia.org', 'https://thumb.wikimedia.org'].includes(mediaUrl.origin))
  throw Error('非 Commons 图片地址');
mediaUrl.search = '';
const resized = sharp(await (await request(mediaUrl.href)).arrayBuffer())
  .rotate()
  .resize({ width: 960, height: 960, fit: 'inside', withoutEnlargement: true });
let bytes = await resized.clone().webp({ quality: 75 }).toBuffer();
if (bytes.length > 200000) bytes = await resized.webp({ quality: 58 }).toBuffer();
if (bytes.length > 200000) throw Error('图片超出 200 KB');
await mkdir('src/assets/birds/' + slug, { recursive: true });
await writeFile('src/assets/birds/' + slug + '/main.webp', bytes, { flag: 'wx' });
console.log(
  JSON.stringify({
    src: '../../assets/birds/' + slug + '/main.webp',
    alt: '',
    credit,
    license,
    sourceUrl: info.descriptionurl ?? sourceUrl,
    licenseName: name,
    licenseUrl: meta.LicenseUrl?.value,
  }),
);
