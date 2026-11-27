import { site } from '../../content/site.mjs';
import { works, categories } from '../../content/works.mjs';
import { cases, caseBySlug } from '../../content/cases.mjs';
import { serviceBySlug } from '../../content/services.mjs';
import { esc, icon, join, preloadImage } from '../lib.mjs';
import { pageHero, quoteActions, gallery, lightbox, caseCard, beforeAfter, sectionHead } from '../components.mjs';

export function worksPage() {
  const page = {
    path: '/obras/',
    title: 'Obras Entregues: Lojas, Supermercados e Galpões | Provarejo',
    description: 'Portfólio de obras da Provarejo Engenharia: supermercados construídos do terreno à inauguração, com estrutura pré-moldada ou metálica, fachadas e instalações.',
    breadcrumbs: [{ name: 'Obras', path: '/obras/' }],
    preload: preloadImage('hero-canteiro'),
    pageType: 'CollectionPage',
  };
  const count = (id) => works.filter((w) => w.category === id).length;
  // Tipos sem nenhuma foto ainda não aparecem no filtro.
  const usedCategories = categories.filter((c) => count(c.id) > 0);
  const content = `
${pageHero({
  eyebrow: 'Portfólio',
  title: 'Obras entregues.',
  lead: 'Supermercados construídos do terreno à inauguração. Filtre pelo tipo de serviço e clique nas fotos para ampliar.',
  image: 'hero-canteiro',
  crumbs: page.breadcrumbs,
  actions: quoteActions({}),
})}
<section class="section">
  <div class="container">
    <div class="filters" data-filters role="toolbar" aria-label="Filtrar obras por tipo">
      <button class="filter is-active" type="button" data-filter="todos" aria-pressed="true">Todas <span>${works.length}</span></button>
      ${join(usedCategories, (c) => `<button class="filter" type="button" data-filter="${c.id}" aria-pressed="false">${esc(c.label)} <span>${count(c.id)}</span></button>`)}
    </div>
    <p class="sr-only" data-filter-status aria-live="polite"></p>
    <div data-filter-grid>${gallery(works.map((w) => w.image), { cls: 'gallery--grid', label: 'Todas as obras' })}</div>
  </div>
</section>
${lightbox()}`;
  return { page, content };
}

export function casesIndexPage() {
  const page = {
    path: '/cases/',
    title: 'Cases de Obras com Antes e Depois | Provarejo',
    description: 'Cases de obras da Provarejo com antes e depois: construção do Supermercado Canossa, estrutura metálica do Supermercado Alvorada e instalações do Mercado Varejão.',
    breadcrumbs: [{ name: 'Cases', path: '/cases/' }],
    preload: preloadImage('hero-canteiro'),
  };
  const content = `
${pageHero({
  eyebrow: 'Cases',
  title: 'Antes e depois de cada obra.',
  lead: 'O desafio, a solução e o resultado de algumas obras, com as fotos do início e do fim lado a lado.',
  image: 'hero-canteiro',
  crumbs: page.breadcrumbs,
  actions: quoteActions({}),
})}
<section class="section">
  <div class="container">
    <div class="case-grid">${join(cases, caseCard)}</div>
  </div>
</section>`;
  return { page, content };
}

export function casePage(slug) {
  const c = caseBySlug[slug];
  const s = serviceBySlug[c.service];
  const others = cases.filter((x) => x.slug !== slug);
  const page = {
    path: `/cases/${slug}/`,
    title: c.title,
    description: c.description,
    breadcrumbs: [{ name: 'Cases', path: '/cases/' }, { name: c.cardTitle, path: `/cases/${slug}/` }],
    preload: preloadImage(c.after),
    pageType: 'Article',
  };
  const content = `
${pageHero({
  eyebrow: `Case · ${c.serviceLabel}`,
  title: esc(c.cardTitle),
  lead: esc(c.summary),
  crumbs: page.breadcrumbs,
})}
<section class="section">
  <div class="container case-layout">
    <div class="case-layout__main">
      ${beforeAfter(c, { large: true, sizes: '(max-width: 1024px) 100vw, 66vw' })}
      <div class="prose">
        <h2>O desafio</h2>
        <p>${esc(c.challenge)}</p>
        <h2>A solução</h2>
        <p>${esc(c.solution)}</p>
        <h2>O resultado</h2>
        <p>${esc(c.result)}</p>
      </div>
    </div>
    <aside class="case-layout__aside">
      <div class="facts-card">
        <p class="facts-card__title">${icon('clipboard', { size: 18 })} Ficha da obra</p>
        <dl>
          ${c.location ? `<div><dt>Local</dt><dd>${esc(c.location)}</dd></div>` : ''}
          ${join(c.facts, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}
          <div><dt>Serviço</dt><dd><a href="/servicos/${s.slug}/">${esc(s.name)}</a></dd></div>
        </dl>
      </div>
      <a class="btn btn--primary btn--block" href="/contato/#orcamento">Quero uma obra assim</a>
    </aside>
  </div>
</section>
<section class="section section--concrete">
  <div class="container">
    ${sectionHead({ eyebrow: 'Mais cases', title: 'Outras obras.' })}
    <div class="case-grid case-grid--two">${join(others, caseCard)}</div>
  </div>
</section>`;
  return { page, content };
}
