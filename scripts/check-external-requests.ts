import { globSync, readFileSync } from 'node:fs';
const files = globSync('dist/**/*.{html,css,js}');
if (!files.length) throw Error('没有构建产物');
for (const file of files) {
  const body = readFileSync(file, 'utf8');
  if (
    /<(?:script|img|iframe|source|embed|video|audio|link(?![^>]*rel="canonical"))\b[^>]*(?:src|href|srcset)=["'](?:https?:)?\/\//i.test(
      body,
    ) ||
    /(?:@import\s*|url\(\s*|fetch\(\s*)["']?(?:https?:)?\/\//i.test(body)
  )
    throw Error(file + ' 含外部资源');
}
console.log(files.length, '个文件未检出外部资源引用');
