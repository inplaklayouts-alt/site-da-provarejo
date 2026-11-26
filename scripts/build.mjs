// Gera o site estático em dist/.
//
//   npm run build              → GitHub Pages (padrão; sem PHP e sem .htaccess)
//   npm run build:hostinger    → Hostinger (inclui o formulário em PHP e o .htaccess)
//
// Opções (linha de comando ou variáveis de ambiente):
//   --site-url=https://usuario.github.io/site-da-provarejo   (SITE_URL)  endereço público; a subpasta vira prefixo dos links
//   --target=github|hostinger                                  (TARGET)
//   --form-provider=apps-script|php  --form-endpoint=URL       (FORM_PROVIDER, FORM_ENDPOINT)

import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { site, formMode } from '../src/content/site.mjs';
import { services } from '../src/content/services.mjs';
import { cases } from '../src/content/cases.mjs';
import { posts } from '../src/content/posts.mjs';
import { layout } from '../src/templates/layout.mjs';
import { csp } from '../src/templates/security.mjs';
import { usesPlaceholders } from '../src/templates/lib.mjs';
import { homePage } from '../src/templates/pages/home.mjs';
import { servicesIndexPage, servicePage, supermarketsPage } from '../src/templates/pages/services.mjs';
import { worksPage, casesIndexPage, casePage } from '../src/templates/pages/portfolio.mjs';
import { aboutPage, contactPage, plannerPage, faqPage, thanksPage, notFoundPage, privacyPage } from '../src/templates/pages/institutional.mjs';
import { blogIndexPage, postPage } from '../src/templates/pages/blog.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const base = site.basePath;
const github = site.target === 'github';
const t0 = Date.now();

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

// ---------- Prefixo da subpasta (GitHub Pages sem domínio próprio) ----------

function withBase(html) {
  if (!base) return html;
  return html
    .replace(/(\s(?:href|src|action|data-full|data-case))="\/(?!\/)/g, `$1="${base}/`)
    .replace(/(\s(?:srcset|imagesrcset))="([^"]*)"/g, (m, attr, value) =>
      `${attr}="${value
        .split(',')
        .map((part) => part.trim())
        .map((part) => (part.startsWith('/') && !part.startsWith('//') ? base + part : part))
        .join(', ')}"`,
    );
}

// ---------- CSS e JS ----------

function minifyCss(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>~])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .trim();
}

const read = (p) => readFileSync(path.join(root, p), 'utf8');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const assets = {
  css: minifyCss(read('src/assets/css/main.css')),
  js: read('src/assets/js/main.js'),
  boot: read('src/assets/js/boot.js'),
  planner: read('src/assets/js/planner.js'),
};
const versions = Object.fromEntries(Object.entries(assets).map(([k, v]) => [k, hash(v)]));
mkdirSync(path.join(dist, 'assets/css'), { recursive: true });
mkdirSync(path.join(dist, 'assets/js'), { recursive: true });
writeFileSync(path.join(dist, 'assets/css/main.css'), assets.css);
writeFileSync(path.join(dist, 'assets/js/main.js'), assets.js);
writeFileSync(path.join(dist, 'assets/js/boot.js'), assets.boot);
writeFileSync(path.join(dist, 'assets/js/planner.js'), assets.planner);

// Service worker na raiz do site (cache de longo prazo + páginas sem internet).
writeFileSync(
  path.join(dist, 'sw.js'),
  read('src/assets/sw.js')
    .replace("var VERSION = '__VERSION__';", `var VERSION = '${hash(Object.values(versions).join(''))}';`)
    .replace("var BASE = '__BASE__';", `var BASE = '${base}';`),
);

// ---------- Páginas ----------

const pages = [
  homePage(),
  servicesIndexPage(),
  ...services.map((s) => servicePage(s.slug)),
  supermarketsPage(),
  worksPage(),
  casesIndexPage(),
  ...cases.map((c) => casePage(c.slug)),
  plannerPage(),
  aboutPage(),
  contactPage(),
  faqPage(),
  blogIndexPage(),
  ...posts.map((p) => postPage(p.slug)),
  privacyPage(),
  thanksPage(),
  notFoundPage(),
];

const seenTitles = new Map();
for (const { page, content } of pages) {
  if (seenTitles.has(page.title)) throw new Error(`Título repetido: ${page.title}`);
  seenTitles.set(page.title, page.path);
  if (page.description.length > 170) console.warn(`! descrição longa (${page.description.length}) em ${page.path}`);

  const out = withBase(
    layout(page, content)
      .replace('__CSS_VERSION__', versions.css)
      .replace('__JS_VERSION__', versions.js)
      .replace('__BOOT_VERSION__', versions.boot)
      .replace('__PLANNER_VERSION__', versions.planner)
      .replace(/\n\s*\n+/g, '\n'),
  );
  const file = page.path.endsWith('.html') ? path.join(dist, page.path) : path.join(dist, page.path, 'index.html');
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, out);
}

// ---------- Imagens ----------

const media = path.join(root, 'media');
for (const dir of ['fotos', 'marca', 'icones', 'og']) {
  if (existsSync(path.join(media, dir))) cpSync(path.join(media, dir), path.join(dist, 'img', dir), { recursive: true });
}
cpSync(path.join(media, 'icones', 'apple-touch-icon.png'), path.join(dist, 'apple-touch-icon.png'));

// favicon.ico com as versões PNG de 16, 32 e 48 px (formato aceito por todos os navegadores atuais).
function buildIco(sizes) {
  const images = sizes.map((s) => readFileSync(path.join(media, 'icones', `favicon-${s}.png`)));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((img, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i] % 256, e);
    header.writeUInt8(sizes[i] % 256, e + 1);
    header.writeUInt8(0, e + 2);
    header.writeUInt8(0, e + 3);
    header.writeUInt16LE(1, e + 4);
    header.writeUInt16LE(32, e + 6);
    header.writeUInt32LE(img.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += img.length;
  });
  return Buffer.concat([header, ...images]);
}
writeFileSync(path.join(dist, 'favicon.ico'), buildIco([16, 32, 48]));

// ---------- Arquivos estáticos ----------

if (github) {
  // GitHub Pages: sem PHP nem .htaccess. O ".nojekyll" faz o GitHub publicar a pasta .well-known.
  cpSync(path.join(root, 'src/static/.well-known'), path.join(dist, '.well-known'), { recursive: true });
  writeFileSync(path.join(dist, '.nojekyll'), '');
  const host = new URL(site.url).hostname;
  if (!host.endsWith('.github.io') && host !== 'localhost') writeFileSync(path.join(dist, 'CNAME'), host + '\n');
} else {
  cpSync(path.join(root, 'src/static'), dist, { recursive: true });
  const htaccess = path.join(dist, '.htaccess');
  writeFileSync(htaccess, readFileSync(htaccess, 'utf8').replace('__CSP__', csp()));
}

// ---------- Manifest, robots e sitemap ----------

writeFileSync(
  path.join(dist, 'site.webmanifest'),
  JSON.stringify(
    {
      name: site.name,
      short_name: site.shortName,
      description: 'Construção, reforma e instalações para o varejo.',
      lang: site.lang,
      start_url: `${base}/`,
      scope: `${base}/`,
      display: 'browser',
      background_color: '#1e1f22',
      theme_color: site.themeColor,
      icons: [
        { src: `${base}/img/icones/icon-192.png`, sizes: '192x192', type: 'image/png' },
        { src: `${base}/img/icones/icon-512.png`, sizes: '512x512', type: 'image/png' },
        { src: `${base}/img/icones/icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    null,
    2,
  ),
);

// Em demonstração o site pede para não ser indexado (as páginas também levam "noindex").
writeFileSync(
  path.join(dist, 'robots.txt'),
  site.demo
    ? `User-agent: *\nDisallow: /\n`
    : `User-agent: *\nAllow: /\nDisallow: ${base}/api/\nDisallow: ${base}/obrigado/\n\nSitemap: ${site.url}/sitemap.xml\n`,
);

const today = new Date().toISOString().slice(0, 10);
const indexable = pages.filter(({ page }) => !page.noindex);
const priority = (p) => (p === '/' ? '1.0' : /^\/(servicos|obras-para-supermercados|contato|planeje-sua-obra)\//.test(p) ? '0.9' : /^\/(obras|cases)\//.test(p) ? '0.8' : '0.6');
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map(({ page }) => `  <url><loc>${site.url}${page.path}</loc><lastmod>${page.article?.date || today}</lastmod><priority>${priority(page.path)}</priority></url>`).join('\n')}
</urlset>
`,
);

// ---------- Relatório ----------

function dirSize(dir) {
  return readdirSync(dir).reduce((sum, f) => {
    const p = path.join(dir, f);
    const st = statSync(p);
    return sum + (st.isDirectory() ? dirSize(p) : st.size);
  }, 0);
}

console.log(`✓ ${pages.length} páginas geradas em ${Date.now() - t0} ms · alvo: ${site.target} · ${site.url}`);
console.log(`  formulário: ${formMode()}${site.form.endpoint ? ' (' + site.form.endpoint + ')' : ''} · fotos provisórias: ${usesPlaceholders() ? 'sim' : 'não'} · demonstração: ${site.demo ? 'sim' : 'não'}`);
console.log(`  CSS ${(assets.css.length / 1024).toFixed(1)} KB · JS ${(assets.js.length / 1024).toFixed(1)} KB · planejador ${(assets.planner.length / 1024).toFixed(1)} KB · dist ${(dirSize(dist) / 1024 / 1024).toFixed(1)} MB`);
if (!github && !existsSync(path.join(dist, 'api', 'contato.php'))) console.warn('! api/contato.php não encontrado');
