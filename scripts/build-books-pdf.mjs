// يولّد ملفات PDF للكتب من src/content/books باستعمال Chrome أو Edge.
// التشغيل: node scripts/build-books-pdf.mjs   (بعد أي تعديل على نص كتاب)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';

const root = process.cwd();
const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium',
  '/usr/bin/google-chrome',
].find((p) => p && fs.existsSync(p));
if (!chrome) throw new Error('حدد مسار المتصفح في CHROME_PATH');

const url = (p) => pathToFileURL(path.join(root, p)).href;
const fonts = [400, 700]
  .flatMap((w) =>
    ['arabic', 'latin'].map(
      (s) => `@font-face{font-family:Plex;font-weight:${w};src:url('${url(
        `node_modules/@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-${s}-${w}-normal.woff2`
      )}');unicode-range:${s === 'arabic' ? 'U+0600-06FF,U+0750-077F,U+FB50-FEFF,U+2010-201F' : 'U+0000-024F'}}`
    )
  )
  .join('');

const md = await createMarkdownProcessor({ syntaxHighlight: false });
const dir = path.join(root, 'src/content/books');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'nawat-pdf-'));
fs.mkdirSync(path.join(root, 'public/books'), { recursive: true });

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const raw = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n');
  const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = Object.fromEntries(front.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  const { code } = await md.render(body);
  const html = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><title>${meta.title} — منصة نواة</title><style>${fonts}
@page{size:A4;margin:18mm 16mm 20mm;@bottom-center{content:"منصة نواة NAWAT  •  " counter(page);font:9pt Plex;color:#777}}
@page cover{margin:0;@bottom-center{content:none}}
body{font-family:Plex;font-size:12pt;line-height:1.9;color:#1c2130;margin:0}
.cover{page:cover;height:297mm;background:#000;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;text-align:center;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.cover img{width:110mm}.cover h1{font-size:34pt;margin:0 14mm;line-height:1.5}.cover p{color:#c9ced8;margin:6px 14mm}.cover b{color:#ef3447}
h1,h2,h3{line-height:1.5;break-after:avoid}h1{color:#c81f33;font-size:20pt}h2{font-size:16pt;color:#c81f33;border-bottom:1px solid #e3c5c9;padding-bottom:3px;margin-top:22px}h3{font-size:13.5pt}
pre{background:#f4f5f8;border-right:3px solid #ef3447;padding:10px 12px;white-space:pre-wrap;font:11pt/1.8 Plex;break-inside:avoid;-webkit-print-color-adjust:exact}code{font-family:Plex}
blockquote{margin:12px 0;padding:4px 12px;border-right:3px solid #ef3447;color:#444}
table{width:100%;border-collapse:collapse;font-size:10.5pt}th,td{border:1px solid #cfd3dc;padding:4px 8px;text-align:right}tr{break-inside:avoid}
</style><body><section class="cover"><img src="${url('public/logo-mark.png')}" alt=""><div><h1>${meta.title}</h1><p>${meta.subtitle}</p></div><p><b>منصة نواة NAWAT</b><br>المنيعة، الجزائر • 2026</p></section>${code}</body></html>`;
  const slug = file.replace(/\.md$/, '');
  const src = path.join(tmp, `${slug}.html`);
  fs.writeFileSync(src, html);
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--no-pdf-header-footer',
    `--user-data-dir=${path.join(tmp, 'profile')}`, '--virtual-time-budget=8000',
    `--print-to-pdf=${path.join(root, 'public/books', `${slug}.pdf`)}`, pathToFileURL(src).href,
  ], { stdio: 'ignore', timeout: 90000 });
  console.log('تم:', slug);
}
