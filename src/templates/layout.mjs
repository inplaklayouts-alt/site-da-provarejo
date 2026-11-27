import { site, waLink, telLink, hasAddress, fullAddress } from '../content/site.mjs';
import { services, supermarkets } from '../content/services.mjs';
import { esc, icon, join, brandImg } from './lib.mjs';
import { ctaBand, tape } from './components.mjs';
import { csp } from './security.mjs';

export const nav = [
  {
    label: 'Serviços',
    href: '/servicos/',
    children: [
      ...services.map((s) => ({ label: s.menuLabel, href: `/servicos/${s.slug}/`, icon: s.icon, text: s.cardText })),
      { label: 'Obras para supermercados', href: `/${supermarkets.slug}/`, icon: 'cart', text: 'Construção e reforma de supermercados e atacarejos, sem parar a loja.' },
    ],
  },
  { label: 'Obras', href: '/obras/' },
  { label: 'Cases', href: '/cases/' },
  { label: 'Planeje sua obra', href: '/planeje-sua-obra/', badge: true },
  { label: 'Sobre', href: '/sobre/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contato', href: '/contato/' },
];

const hasAnalytics = () => Boolean(site.analytics.ga4 || site.analytics.gtm);

function isActive(itemHref, pagePath) {
  if (itemHref === '/') return pagePath === '/';
  return pagePath.startsWith(itemHref) || (itemHref === '/servicos/' && pagePath === `/${supermarkets.slug}/`);
}

// ---------- Dados estruturados ----------

export function orgSchema() {
  const org = {
    '@type': 'GeneralContractor',
    '@id': `${site.url}/#empresa`,
    name: site.name,
    slogan: site.slogan,
    url: `${site.url}/`,
    logo: `${site.url}/img/icones/icon-512.png`,
    image: `${site.url}/img/og/og-padrao.jpg`,
    description: 'Construção, reforma, retrofit, estrutura metálica e instalações para lojas, supermercados e galpões do varejo.',
    telephone: site.phone.e164,
    email: site.email,
    openingHoursSpecification: site.hours.schema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: { '@type': 'Country', name: 'Brasil' },
    knowsAbout: ['Construção de lojas', 'Reforma de supermercados', 'Retrofit', 'Estrutura metálica', 'Instalações elétricas', 'AVCB', 'Acessibilidade'],
  };
  if (site.legalName) org.legalName = site.legalName;
  if (site.cnpj) org.taxID = site.cnpj;
  if (site.social.length) org.sameAs = site.social.map((s) => s.url);
  if (hasAddress()) {
    org.address = {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: site.address.country,
    };
  }
  return org;
}

function baseSchema(page) {
  const graph = [
    orgSchema(),
    { '@type': 'WebSite', '@id': `${site.url}/#site`, url: `${site.url}/`, name: site.name, inLanguage: site.lang, publisher: { '@id': `${site.url}/#empresa` } },
    {
      '@type': page.pageType || 'WebPage',
      '@id': `${site.url}${page.path}#pagina`,
      url: `${site.url}${page.path}`,
      name: page.title,
      description: page.description,
      inLanguage: site.lang,
      isPartOf: { '@id': `${site.url}/#site` },
      about: { '@id': `${site.url}/#empresa` },
      ...(page.breadcrumbs ? { breadcrumb: { '@id': `${site.url}${page.path}#breadcrumb` } } : {}),
    },
  ];
  if (page.breadcrumbs) {
    const items = [{ name: 'Início', path: '/' }, ...page.breadcrumbs];
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${site.url}${page.path}#breadcrumb`,
      itemListElement: items.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: `${site.url}${b.path}` })),
    });
  }
  graph.push(...(page.schema || []));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

// ---------- Cabeçalho ----------

function demoBar() {
  if (!site.demo) return '';
  return `<div class="demo-bar" role="note">${icon('camera', { size: 15 })} Demonstração: fotos reais das obras; contatos e alguns textos ainda são de exemplo.</div>`;
}

function desktopNav(pagePath) {
  return `
<nav class="nav" aria-label="Menu principal">
  <ul class="nav__list">
    ${join(nav, (item) => {
      const active = isActive(item.href, pagePath);
      if (!item.children) {
        return `<li class="nav__item"><a class="nav__link${active ? ' is-active' : ''}${item.badge ? ' nav__link--badge' : ''}" href="${item.href}"${active ? ' aria-current="page"' : ''}>${esc(item.label)}</a></li>`;
      }
      return `
    <li class="nav__item nav__item--sub" data-dropdown>
      <a class="nav__link${active ? ' is-active' : ''}" href="${item.href}"${pagePath === item.href ? ' aria-current="page"' : ''}>${esc(item.label)}</a>
      <button class="nav__sub-toggle" type="button" aria-expanded="false" aria-controls="submenu-servicos" data-dropdown-toggle>
        ${icon('chevronDown', { size: 16 })}<span class="sr-only">Mostrar serviços</span>
      </button>
      <div class="nav__sub" id="submenu-servicos" data-dropdown-panel>
        <ul class="nav__sub-list">
          ${join(
            item.children,
            (c) => `
          <li><a class="nav__sub-link" href="${c.href}"${pagePath === c.href ? ' aria-current="page"' : ''}>
            <span class="nav__sub-icon">${icon(c.icon, { size: 22 })}</span>
            <span><strong>${esc(c.label)}</strong><small>${esc(c.text)}</small></span>
          </a></li>`,
          )}
        </ul>
        <a class="nav__sub-all" href="/servicos/">Ver todos os serviços ${icon('arrow', { size: 16 })}</a>
      </div>
    </li>`;
    })}
  </ul>
</nav>`;
}

function mobileMenu(pagePath) {
  return `
<div class="mobile-menu" id="menu-mobile" data-mobile-menu hidden>
  <div class="mobile-menu__panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="mobile-menu__head">
      <a class="brand" href="/" aria-label="${esc(site.name)}, página inicial">${brandImg('logo-provarejo', { alt: '', width: 140, eager: true })}</a>
      <button class="icon-btn" type="button" data-mobile-close aria-label="Fechar menu">${icon('close', { size: 24 })}</button>
    </div>
    <nav aria-label="Menu principal (celular)">
      <ul class="mobile-menu__list">
        <li><a href="/"${pagePath === '/' ? ' aria-current="page"' : ''}>Início</a></li>
        ${join(nav, (item) =>
          item.children
            ? `<li><a href="${item.href}"${pagePath === item.href ? ' aria-current="page"' : ''}>${esc(item.label)}</a>
          <ul class="mobile-menu__sub">${join(item.children, (c) => `<li><a href="${c.href}"${pagePath === c.href ? ' aria-current="page"' : ''}>${icon(c.icon, { size: 18 })} ${esc(c.label)}</a></li>`)}</ul></li>`
            : `<li><a href="${item.href}"${isActive(item.href, pagePath) ? ' aria-current="page"' : ''}>${esc(item.label)}</a></li>`,
        )}
        <li><a href="/faq/"${pagePath === '/faq/' ? ' aria-current="page"' : ''}>Perguntas frequentes</a></li>
      </ul>
    </nav>
    <div class="mobile-menu__actions">
      <a class="btn btn--primary btn--block" href="/contato/#orcamento">Pedir orçamento</a>
      <a class="btn btn--whatsapp btn--block" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="menu_mobile">${icon('whatsapp', { size: 20 })} Chamar no WhatsApp</a>
      <a class="btn btn--ghost-light btn--block" href="${telLink}" data-track="phone_click">${icon('phone', { size: 18 })} ${esc(site.phone.display)}</a>
    </div>
  </div>
</div>`;
}

function header(page) {
  const quoteHref = page.hasForm ? '#orcamento' : '/contato/#orcamento';
  return `
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
${demoBar()}
<header class="site-header" data-header>
  <div class="container site-header__inner">
    <a class="brand" href="/" aria-label="${esc(site.name)}, página inicial">${brandImg('logo-provarejo', { alt: '', width: 150, eager: true })}</a>
    ${desktopNav(page.path)}
    <div class="site-header__actions">
      <a class="icon-btn icon-btn--wa" href="${waLink(page.waMessage)}" target="_blank" rel="noopener" aria-label="Conversar no WhatsApp (abre em nova aba)" data-track="whatsapp_click" data-track-label="cabecalho">${icon('whatsapp', { size: 20 })}</a>
      <a class="btn btn--primary btn--sm site-header__cta" href="${quoteHref}" data-track="cta_click" data-track-label="cabecalho_orcamento">Orçar obra</a>
      <button class="icon-btn nav-toggle" type="button" aria-expanded="false" aria-controls="menu-mobile" data-mobile-open aria-label="Abrir menu">${icon('menu', { size: 26 })}</button>
    </div>
  </div>
  <div class="trena" aria-hidden="true"><span class="trena__fita" data-trena></span><span class="trena__case" data-trena-case><span data-trena-label>0,00 m</span></span></div>
</header>
${mobileMenu(page.path)}`;
}

// ---------- Rodapé ----------

function footer(page) {
  const year = new Date().getFullYear();
  const legal = [site.legalName, site.cnpj ? `CNPJ ${site.cnpj}` : ''].filter(Boolean).join(' · ');
  return `
${page.hideCtaBand ? '' : ctaBand(page)}
<footer class="site-footer">
  ${tape(['Obra segura', 'Soluções para o varejo', 'Construção', 'Reforma', 'Retrofit', 'Estrutura metálica', 'Instalações'], { cls: 'tape-band--footer' })}
  <div class="container site-footer__grid">
    <div class="site-footer__brand">
      <a class="brand" href="/" aria-label="${esc(site.name)}, página inicial">${brandImg('logo-provarejo', { alt: '', width: 190 })}</a>
      <p>Construção, reforma, retrofit, estrutura metálica e instalações para lojas, supermercados e galpões. Engenharia que conhece a rotina do varejo.</p>
      ${
        site.social.length
          ? `<div class="site-footer__social">${join(site.social, (s) => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${esc(s.name)} da Provarejo (abre em nova aba)">${icon(s.icon, { size: 20 })}</a>`)}</div>`
          : ''
      }
    </div>
    <nav class="site-footer__col" aria-label="Serviços">
      <h2 class="site-footer__title">Serviços</h2>
      <ul>
        ${join(services, (s) => `<li><a href="/servicos/${s.slug}/">${esc(s.menuLabel)}</a></li>`)}
        <li><a href="/${supermarkets.slug}/">Obras para supermercados</a></li>
      </ul>
    </nav>
    <nav class="site-footer__col" aria-label="Institucional">
      <h2 class="site-footer__title">Empresa</h2>
      <ul>
        <li><a href="/sobre/">Sobre a Provarejo</a></li>
        <li><a href="/obras/">Obras</a></li>
        <li><a href="/cases/">Cases</a></li>
        <li><a href="/planeje-sua-obra/">Planeje sua obra</a></li>
        <li><a href="/blog/">Blog</a></li>
        <li><a href="/faq/">Perguntas frequentes</a></li>
      </ul>
    </nav>
    <div class="site-footer__col">
      <h2 class="site-footer__title">Contato</h2>
      <ul class="site-footer__contact">
        <li><a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="rodape">${icon('whatsapp', { size: 18 })} ${esc(site.whatsapp.display)}</a></li>
        <li><a href="${telLink}" data-track="phone_click">${icon('phone', { size: 18 })} ${esc(site.phone.display)}</a></li>
        <li><a href="mailto:${site.email}" data-track="email_click">${icon('mail', { size: 18 })} ${esc(site.email)}</a></li>
        ${hasAddress() ? `<li><span>${icon('pin', { size: 18 })} ${esc(fullAddress())}</span></li>` : ''}
        <li><span>${icon('clock', { size: 18 })} ${esc(site.hours.display)}</span></li>
      </ul>
    </div>
  </div>
  <div class="container site-footer__bottom">
    <p>© ${year} ${esc(site.name)}${legal ? ` · ${esc(legal)}` : ''}</p>
    <p class="site-footer__links">
      <a href="/politica-de-privacidade/">Política de privacidade</a>
      ${hasAnalytics() ? '<button type="button" class="link-btn" data-cookie-settings>Preferências de cookies</button>' : ''}
    </p>
  </div>
</footer>`;
}

function floatingContact(page) {
  return `
<a class="wa-float" href="${waLink(page.waMessage)}" target="_blank" rel="noopener" aria-label="Conversar com a Provarejo no WhatsApp (abre em nova aba)" data-track="whatsapp_click" data-track-label="botao_flutuante">
  ${icon('whatsapp', { size: 30 })}
</a>
<div class="mobile-bar" data-mobile-bar>
  <a class="btn btn--whatsapp" href="${waLink(page.waMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="barra_mobile">${icon('whatsapp', { size: 20 })} WhatsApp</a>
  <a class="btn btn--primary" href="${page.hasForm ? '#orcamento' : '/contato/#orcamento'}" data-track="cta_click" data-track-label="barra_mobile_orcamento">Orçar obra</a>
  <a class="icon-btn icon-btn--call" href="${telLink}" aria-label="Ligar para a Provarejo" data-track="phone_click">${icon('phone', { size: 20 })}</a>
</div>`;
}

function cookieBanner() {
  if (!hasAnalytics()) return '';
  return `
<div class="cookie" data-cookie-banner hidden role="region" aria-label="Aviso de cookies">
  <div class="cookie__inner">
    <p class="cookie__text">Usamos cookies de medição (Google Analytics) para entender como o site é usado. Eles só são ativados com a sua permissão. Saiba mais na <a href="/politica-de-privacidade/#cookies">Política de privacidade</a>.</p>
    <div class="cookie__actions">
      <button type="button" class="btn btn--ghost btn--sm" data-cookie-reject>Recusar</button>
      <button type="button" class="btn btn--primary btn--sm" data-cookie-accept>Aceitar</button>
    </div>
  </div>
</div>`;
}

// ---------- Abertura e transição entre páginas ----------
// Abertura (primeira página da visita): a planta da fachada é desenhada com cotas, recebe o
// carimbo de "aprovado" e a porta de enrolar sobe, abrindo a loja (o site).
// Entre páginas: a porta de enrolar desce com o nome da próxima página e sobe na página nova.
// As camadas só aparecem quando o boot.js liga html.pl-on ou html.vt-in / html.vt-out.

const SLATS = 12;
const slats = () => Array.from({ length: SLATS }, (_, i) => `<i style="--i:${i};--r:${SLATS - 1 - i}"></i>`).join('');

function pageName(page) {
  if (page.path === '/') return 'Início';
  const crumbs = page.breadcrumbs;
  if (crumbs && crumbs.length) return crumbs[crumbs.length - 1].name;
  return page.title.split('|')[0].trim();
}

function intro() {
  return `
<div class="intro" aria-hidden="true" data-intro>
  <div class="intro__slats">${slats()}</div>
  <div class="intro__board">
    <div class="intro__grid"></div>
    <svg class="intro__plan" viewBox="0 0 640 380" focusable="false">
      <g class="plan plan--hatch">
        ${join([30, 70, 110, 150, 190, 230, 270, 310, 350, 390, 430, 470, 510, 550, 590], (x, i) => `<path pathLength="1" style="--d:${i}" d="M${x} 312 l-14 14"/>`)}
      </g>
      <g class="plan plan--main">
        <path pathLength="1" style="--d:0" d="M20 312 H620"/>
        <path pathLength="1" style="--d:1" d="M80 312 V118 H560 V312"/>
        <path pathLength="1" style="--d:2" d="M66 118 V92 H574 V118"/>
        <path pathLength="1" style="--d:3" d="M110 132 H530 V176 H110 Z"/>
        <path pathLength="1" style="--d:4" d="M96 196 H544"/>
        <path pathLength="1" style="--d:5" d="M268 222 H372 V312 H268 Z"/>
        <path pathLength="1" style="--d:6" d="M320 222 V312"/>
        <path pathLength="1" style="--d:6" d="M118 214 H236 V290 H118 Z"/>
        <path pathLength="1" style="--d:7" d="M404 214 H522 V290 H404 Z"/>
        <path pathLength="1" style="--d:8" d="M118 252 H236 M177 214 V290 M404 252 H522 M463 214 V290"/>
      </g>
      <g class="plan plan--cota">
        <path pathLength="1" style="--d:9" d="M80 346 H560 M80 338 V354 M560 338 V354 M74 352 l12 -12 M554 352 l12 -12"/>
        <path pathLength="1" style="--d:10" d="M604 92 V312 M596 92 H612 M596 312 H612 M598 98 l12 -12 M598 318 l12 -12"/>
        <path pathLength="1" style="--d:10" d="M40 118 V196 M32 118 H48 M32 196 H48"/>
      </g>
      <text class="plan-text" x="320" y="370" text-anchor="middle"><tspan data-cota="12.00">0,00</tspan> m</text>
      <text class="plan-text" x="624" y="206" text-anchor="middle" transform="rotate(-90 624 206)"><tspan data-cota="5.80">0,00</tspan> m</text>
      <text class="plan-text plan-text--sm" x="320" y="160" text-anchor="middle">FACHADA PRINCIPAL · ESC. 1:50</text>
    </svg>
    <div class="intro__stamp">
      <span class="intro__stamp-top">Projeto aprovado</span>
      ${brandImg('logo-provarejo', { alt: '', width: 220, eager: true })}
      <span class="intro__stamp-bottom">Obra liberada</span>
    </div>
    <p class="intro__skip">Toque para pular</p>
  </div>
  <div class="intro__bar"><span></span></div>
</div>`;
}

function shutter(page) {
  return `
<div class="shutter" aria-hidden="true" data-shutter>
  <div class="shutter__slats">${slats()}</div>
  <div class="shutter__plate"><span class="shutter__kicker">Próxima parada</span><span class="shutter__label">${esc(pageName(page))}</span></div>
  <div class="shutter__bar"><span></span></div>
</div>`;
}

// ---------- Documento ----------

export function layout(page, content) {
  const canonical = `${site.url}${page.path}`;
  const ogImage = `${site.url}/img/og/${page.og || 'og-padrao'}.jpg`;
  const config = JSON.stringify({
    ga4: site.analytics.ga4,
    gtm: site.analytics.gtm,
    base: site.basePath,
    form: { provider: site.form.provider, endpoint: site.form.endpoint },
    whatsapp: site.whatsapp.number,
    email: site.email,
  });
  return `<!doctype html>
<html lang="${site.lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${esc(csp({ forMeta: true }))}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex || site.demo ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${page.noindex && page.path.startsWith('/404') ? '' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="${site.themeColor}">
<meta name="format-detection" content="telephone=no">
<script src="/assets/js/boot.js?v=__BOOT_VERSION__"></script>
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
${page.article ? `<meta property="article:published_time" content="${page.article.date}T09:00:00-03:00">` : ''}
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/img/icones/favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="/img/icones/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&amp;family=Barlow+Condensed:wght@500;600;700;800&amp;display=swap">
${page.preload || ''}
<link rel="stylesheet" href="/assets/css/main.css?v=__CSS_VERSION__">
${join(page.scripts || [], (s) => `<script src="${s}" defer></script>`)}
<script src="/assets/js/main.js?v=__JS_VERSION__" defer></script>
<script type="application/json" id="site-config">${config}</script>
<script type="application/ld+json">${baseSchema(page)}</script>
</head>
<body class="${page.bodyClass || ''}">
${intro()}
${shutter(page)}
${header(page)}
<main id="conteudo" tabindex="-1">
${content}
</main>
${footer(page)}
${floatingContact(page)}
${cookieBanner()}
</body>
</html>
`;
}
