import { readdirSync, readFileSync, globSync } from 'node:fs';
import { parse } from 'yaml';
const read = (f: string) => readFileSync(f, 'utf8');
function ids(dir: string) {
  return readdirSync('src/content/' + dir)
    .filter((f) => !f.startsWith('.'))
    .map((f) => f.split('.')[0]);
}
const birds = ids('birds'),
  sites = ids('sites'),
  all = [...birds, ...sites, ...ids('guides')];
if (new Set(all).size !== all.length) throw Error('重复 slug');
for (const f of globSync('{src,public}/**/*.{astro,css,ts,md,json,js,svg}')) {
  const raw = read(f);
  if (/fonts\.googleapis|cdn\.|unpkg|jsdelivr/.test(raw)) throw Error(f);
  if (!/content.*\.(md|json)$/.test(f)) continue;
  if (/据说|传说|一定|绝对/.test(raw)) throw Error(f + ' 禁用词');
  const slug = f
    .split(/[\\/]/)
    .pop()!
    .replace(/\.[^.]+$/, '');
  const [, head, body] = raw.split(/^---\s*$/m);
  const d = head ? parse(head) : JSON.parse(raw);
  function check(ok: boolean) {
    if (!ok) throw Error('内容不合规 ' + f);
  }
  if ((Array.isArray(d) ? d : [d]).some((entry) => entry.verified !== true))
    check(read('docs/TODO-VERIFY.md').includes(f.replaceAll('\\', '/')));
  check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) && (!d.slug || d.slug === slug));
  for (const k of d.targetSpecies ?? []) check(birds.includes(k));
  for (const record of d.seasonalSpecies ?? [])
    for (const k of record.birds) check(d.targetSpecies.includes(k) && birds.includes(k));
  for (const k of d.siteSlugs ?? []) check(sites.includes(k));
  for (const k of d.lookalikes ?? []) check(birds.includes(k.slug));
  for (const img of d.images ?? [])
    check(
      img.credit?.trim() &&
        img.license &&
        (img.license === 'OWN' ||
          img.sourceUrl?.startsWith('https://commons.wikimedia.org/wiki/File')) &&
        !/^(https?:)?\/\//.test(img.src),
    );
  if (d.monthsPresent) for (const m of d.bestMonths ?? []) check(d.monthsPresent.includes(m));
  if (!d.draft && d.priority === 'P0') {
    check(
      d.idFeatures.length >= 3 &&
        body.match(/^## .+$/gm)?.join('|') ===
          '## 一眼认出|## 识别要点|## 容易混淆|## 行为与叫声|## 在哪里、什么时候看|## 观察小贴士',
    );
    const n = body.replace(/^## .+$/gm, '').match(/\p{Script=Han}/gu)?.length ?? 0;
    check(n >= 300 && n <= 600);
  }
}
console.log(birds.length, '种鸟', sites.length, '个地点');
