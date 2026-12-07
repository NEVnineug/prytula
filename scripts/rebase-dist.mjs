// Готує зібраний сайт до публікації в підпапці (напр. GitHub Pages: /prytula/).
// Сайт зібрано для кореня домену (prytula.lviv.ua), тож усі внутрішні посилання
// виду "/breketi" тут переписуються на "<base>/breketi". Також додає noindex,
// щоб тестова копія не потрапила в пошук замість основного домену.
//
// Використання: node scripts/rebase-dist.mjs <dist-dir> <base-path>
//   node scripts/rebase-dist.mjs dist /prytula

import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const [dir = 'dist', rawBase = ''] = process.argv.slice(2);
const base = rawBase.replace(/\/+$/, '');
if (!base) {
  console.log('rebase-dist: base path порожній — нічого не змінюю.');
  process.exit(0);
}
if (!/^\/[\w.-]+(\/[\w.-]+)*$/.test(base)) {
  console.error(`rebase-dist: некоректний base path «${rawBase}»`);
  process.exit(1);
}

// Шлях від кореня: "/" + не другий слеш (щоб не чіпати //cdn...) і ще не з префіксом.
const rootPath = (p) => p.startsWith('/') && !p.startsWith('//') && p !== base && !p.startsWith(base + '/');
const fix = (p) => (rootPath(p) ? base + p : p);

const rewriteCss = (s) => s.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (m, q, p) => `url(${q}${fix(p)}${q})`);

const rewriteHtml = (s) => {
  s = s.replace(/\b(href|src|action|poster|data-src)=(["'])(\/[^"']*)\2/g, (m, a, q, p) => `${a}=${q}${fix(p)}${q}`);
  s = s.replace(/\b(srcset|imagesrcset)=(["'])([^"']*)\2/g, (m, a, q, v) =>
    `${a}=${q}${v.split(',').map((part) => part.replace(/^(\s*)(\S+)/, (mm, sp, url) => sp + fix(url))).join(',')}${q}`,
  );
  s = rewriteCss(s);
  if (!/<meta name="robots"/.test(s)) {
    const tag = '<meta name="robots" content="noindex, nofollow">';
    s = s.includes('<meta charset="utf-8">') ? s.replace('<meta charset="utf-8">', '<meta charset="utf-8">' + tag) : s.replace('<head>', '<head>' + tag);
  }
  return s;
};

async function walk(d) {
  const out = [];
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

let n = 0;
for (const file of await walk(dir)) {
  const ext = extname(file);
  if (ext !== '.html' && ext !== '.css') continue;
  const src = await readFile(file, 'utf8');
  const out = ext === '.html' ? rewriteHtml(src) : rewriteCss(src);
  if (out !== src) {
    await writeFile(file, out);
    n++;
  }
}
// Тестова копія не має індексуватися пошуковиками.
await writeFile(join(dir, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
console.log(`rebase-dist: оновлено ${n} файлів під base «${base}».`);
