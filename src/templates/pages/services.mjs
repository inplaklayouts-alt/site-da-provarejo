import { site, waLink } from '../../content/site.mjs';
import { services, supermarkets, serviceBySlug } from '../../content/services.mjs';
import { works, categories, supermarketWorks } from '../../content/works.mjs';
import { cases } from '../../content/cases.mjs';
import { esc, icon, picture, join, preloadImage } from '../lib.mjs';
import {
  pageHero, quoteActions, serviceCard, sectionHead, gallery, lightbox, caseCard, faqList, faqSchema, processGantt,
} from '../components.mjs';

export function servicesIndexPage() {
  const page = {
    path: '/servicos/',
    title: 'Serviços de Engenharia para o Varejo | Provarejo',
    description: 'Construção de lojas e galpões, reformas e retrofit, estrutura metálica e instalações para o varejo. Conheça os serviços da Provarejo Engenharia.',
    breadcrumbs: [{ name: 'Serviços', path: '/servicos/' }],
    preload: preloadImage('hero-canteiro'),
  };
  const content = `
${pageHero({
  eyebrow: 'Serviços',
  title: 'Toda a obra com um só responsável.',
  lead: 'Construção, reforma, estrutura e instalações coordenadas por uma equipe de engenharia que conhece a rotina do varejo.',
  image: 'hero-canteiro',
  crumbs: [{ name: 'Serviços', path: '/servicos/' }],
  actions: quoteActions({}),
})}
<section class="section">
  <div class="container">
    <div class="service-grid service-grid--page">${join(services, (s) => serviceCard(s, { headingTag: 'h2' }))}</div>
  </div>
</section>
<section class="section section--concrete">
  <div class="container feature">
    <div class="feature__media slab reveal">${picture(supermarkets.hero, { alt: 'Setores de hortifrúti e carnes de um supermercado com os balcões refrigerados em montagem', sizes: '(max-width: 900px) 100vw, 50vw', width: 1000 })}</div>
    <div class="feature__body">
      ${sectionHead({ eyebrow: 'Segmento', title: 'Obras para supermercados e atacarejos' })}
      <p>${esc(supermarkets.lead)}</p>
      <a class="btn btn--dark" href="/${supermarkets.slug}/">Ver a página do segmento ${icon('arrow', { size: 18 })}</a>
    </div>
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Como a obra acontece', title: 'Etapas claras do início ao fim.' })}
    ${processGantt()}
  </div>
</section>`;
  return { page, content };
}

export function servicePage(slug) {
  const s = serviceBySlug[slug];
  const cat = categories.find((c) => c.service === slug);
  const related = works.filter((w) => w.category === cat.id).map((w) => w.image).slice(0, 3);
  const relatedCases = cases.filter((c) => c.service === slug);
  const page = {
    path: `/servicos/${slug}/`,
    title: s.title,
    description: s.description,
    og: s.og,
    waMessage: s.waMessage,
    breadcrumbs: [{ name: 'Serviços', path: '/servicos/' }, { name: s.menuLabel, path: `/servicos/${slug}/` }],
    preload: preloadImage(s.hero),
    schema: [
      {
        '@type': 'Service',
        name: s.name,
        description: s.description,
        provider: { '@id': `${site.url}/#empresa` },
        areaServed: { '@type': 'Country', name: 'Brasil' },
      },
      faqSchema(s.faq),
    ],
  };
  const content = `
${pageHero({
  eyebrow: `Serviço ${s.number}`,
  title: esc(s.name),
  lead: esc(s.lead),
  image: s.hero,
  crumbs: page.breadcrumbs,
  actions: quoteActions({ waMessage: s.waMessage, quoteHref: `/contato/?servico=${encodeURIComponent(guessOption(slug))}#orcamento` }),
})}
<section class="section">
  <div class="container svc-intro">
    <div class="svc-intro__text">
      ${sectionHead({ eyebrow: 'Visão geral', title: 'Planejado a partir da operação da loja.' })}
      <p class="lead">${esc(s.intro)}</p>
    </div>
    <aside class="svc-intro__card reveal">
      <span class="svc-intro__icon">${icon(s.icon, { size: 30 })}</span>
      <h2 class="svc-intro__title">Para quem é</h2>
      <ul class="check-list">${join(s.forWho, (f) => `<li>${icon('check', { size: 18 })}${esc(f)}</li>`)}</ul>
    </aside>
  </div>
</section>
<section class="section section--concrete">
  <div class="container">
    ${sectionHead({ eyebrow: 'O que está incluído', title: 'Escopo que cobre a obra inteira.' })}
    <ol class="scope-grid">
      ${join(
        s.includes,
        ([t, d], i) => `
      <li class="scope reveal">
        <span class="scope__num">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(t)}</h3>
        <p>${esc(d)}</p>
      </li>`,
      )}
    </ol>
  </div>
</section>
${
  related.length
    ? `
<section class="section">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Obras', title: 'Algumas obras deste tipo.' })}
      <a class="btn btn--ghost" href="/obras/?categoria=${cat.id}">Ver todas ${icon('arrow', { size: 18 })}</a>
    </div>
    ${gallery(related, { label: `Obras de ${s.name}` })}
  </div>
</section>`
    : ''
}
${
  relatedCases.length
    ? `
<section class="section section--concrete">
  <div class="container">
    ${sectionHead({ eyebrow: 'Case', title: 'Antes e depois.' })}
    <div class="case-grid case-grid--single">${join(relatedCases, caseCard)}</div>
  </div>
</section>`
    : ''
}
<section class="section">
  <div class="container faq-layout faq-layout--narrow">
    <div>
      ${sectionHead({ eyebrow: 'Dúvidas', title: 'Perguntas sobre este serviço.' })}
      ${faqList(s.faq, { open: 0 })}
    </div>
  </div>
</section>
${lightbox()}`;
  return { page, content };
}

function guessOption(slug) {
  return {
    'construcao-de-lojas': 'Construção de loja ou galpão',
    'reformas-e-retrofit': 'Reforma ou retrofit',
    'estrutura-metalica-e-coberturas': 'Estrutura metálica ou cobertura',
    'instalacoes-e-adequacoes': 'Instalações, incêndio ou acessibilidade',
  }[slug];
}

export function supermarketsPage() {
  const sm = supermarkets;
  const page = {
    path: `/${sm.slug}/`,
    title: sm.title,
    description: sm.description,
    waMessage: sm.waMessage,
    breadcrumbs: [{ name: 'Serviços', path: '/servicos/' }, { name: 'Obras para supermercados', path: `/${sm.slug}/` }],
    preload: preloadImage(sm.hero),
    schema: [faqSchema(sm.faq)],
  };
  const smWorks = supermarketWorks;
  const content = `
${pageHero({
  eyebrow: 'Supermercados e atacarejos',
  title: 'Obras para supermercados que não podem parar.',
  lead: esc(sm.lead),
  image: sm.hero,
  crumbs: page.breadcrumbs,
  actions: quoteActions({ waMessage: sm.waMessage, quoteHref: `/contato/?servico=${encodeURIComponent('Obra de supermercado ou atacarejo')}#orcamento` }),
})}
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Setor por setor', title: 'Cada área da loja tem a sua obra.' })}
    <ul class="area-grid">
      ${join(
        sm.areas,
        (a) => `
      <li class="area reveal">
        <span class="area__icon">${icon(a.icon, { size: 26 })}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.text)}</p>
      </li>`,
      )}
    </ul>
  </div>
</section>
<section class="section section--blueprint">
  <div class="container night">
    <div class="night__text">
      ${sectionHead({ eyebrow: 'Obra noturna', title: 'Enquanto a loja dorme, a obra anda.', light: true })}
      <p>Uma noite típica de obra com a loja aberta, do fechamento à abertura:</p>
    </div>
    <ol class="night__timeline">
      <li><time>22h00</time><span>Loja fecha. Isolamento da frente de trabalho e proteção das gôndolas.</span></li>
      <li><time>22h30</time><span>Serviços pesados: demolição, corte de piso e furação.</span></li>
      <li><time>02h00</time><span>Instalações, montagem e acabamentos.</span></li>
      <li><time>05h00</time><span>Limpeza, retirada de entulho e conferência com o encarregado da loja.</span></li>
      <li><time>06h00</time><span>Área liberada. A loja abre normalmente.</span></li>
    </ol>
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Obras', title: 'Obras em supermercados.' })}
    ${gallery(smWorks, { label: 'Obras em supermercados' })}
  </div>
</section>
<section class="section section--concrete">
  <div class="container faq-layout faq-layout--narrow">
    <div>
      ${sectionHead({ eyebrow: 'Dúvidas', title: 'Perguntas de quem tem supermercado.' })}
      ${faqList(sm.faq, { open: 0 })}
      <a class="btn btn--whatsapp" href="${waLink(sm.waMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="supermercados_faq">${icon('whatsapp', { size: 20 })} Falar com um engenheiro</a>
    </div>
  </div>
</section>
${lightbox()}`;
  return { page, content };
}
