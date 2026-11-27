import { site, waLink } from '../../content/site.mjs';
import { services, supermarkets } from '../../content/services.mjs';
import { featuredWorks } from '../../content/works.mjs';
import { cases } from '../../content/cases.mjs';
import { homeFaq } from '../../content/faq.mjs';
import { posts } from '../../content/posts.mjs';
import { esc, icon, picture, join, preloadImage } from '../lib.mjs';
import { plannerSection } from '../planner.mjs';
import {
  sectionHead, serviceCard, gallery, lightbox, caseCard, statsRow, differentialsGrid, processGantt,
  faqList, faqSchema, contactForm, contactAside, postCard, tape,
} from '../components.mjs';

// Placa de obra do topo: imita a placa obrigatória dos canteiros, com a situação "andando".
function obraSign() {
  const stages = ['Projeto', 'Aprovação', 'Execução', 'Entrega'];
  return `
<aside class="placa" aria-label="Como trabalhamos">
  <span class="placa__rivet placa__rivet--tl" aria-hidden="true"></span><span class="placa__rivet placa__rivet--tr" aria-hidden="true"></span>
  <span class="placa__rivet placa__rivet--bl" aria-hidden="true"></span><span class="placa__rivet placa__rivet--br" aria-hidden="true"></span>
  <p class="placa__head">Placa de obra</p>
  <dl class="placa__rows">
    <div><dt>Obra</dt><dd>A sua próxima loja</dd></div>
    <div><dt>Execução</dt><dd>${esc(site.name)}</dd></div>
    <div><dt>Responsável técnico</dt><dd>Engenheiro civil · ART registrada</dd></div>
    <div><dt>Prazo</dt><dd>Definido em contrato</dd></div>
  </dl>
  <div class="placa__status" data-placa>
    <p class="placa__status-label">Situação: <strong data-placa-stage>${stages[0]}</strong></p>
    <ol class="placa__steps" aria-hidden="true">${join(stages, (s) => `<li>${esc(s)}</li>`)}</ol>
  </div>
</aside>`;
}

function hero() {
  return `
<section class="hero" aria-labelledby="hero-titulo" data-hero>
  <div class="hero__media">
    ${picture('hero-obra', { alt: 'Galpão comercial com fachada em placas cinza e faixas amarelas, visto de cima', sizes: '100vw', priority: true, width: 1600, style: 'object-position:55% 38%' })}
    <div class="hero__blueprint" aria-hidden="true"><span class="hero__laser"></span></div>
  </div>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="container hero__inner">
    <div class="hero__content">
      <p class="eyebrow eyebrow--light"><span class="eyebrow__cota" aria-hidden="true"></span>Engenharia para o varejo</p>
      <h1 class="hero__title" id="hero-titulo" data-laser>Obras que não param o seu varejo.</h1>
      <p class="hero__lead">Construímos, reformamos e regularizamos lojas, supermercados e galpões, com cronograma em contrato e, quando precisa, com a loja aberta.</p>
      <div class="hero__actions">
        <a class="btn btn--primary btn--lg" href="#planejador" data-track="cta_click" data-track-label="topo_planejador">${icon('gantt', { size: 20 })} Planejar minha obra</a>
        <a class="btn btn--ghost-light btn--lg" href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="topo">${icon('whatsapp', { size: 20 })} Falar com um engenheiro</a>
      </div>
      <ul class="hero__proof">
        <li>${icon('storefront', { size: 18 })} Obra com a loja aberta</li>
        <li>${icon('helmet', { size: 18 })} ART em toda obra</li>
        <li>${icon('calendar', { size: 18 })} Cronograma em contrato</li>
      </ul>
    </div>
    ${obraSign()}
  </div>
</section>
${tape(['Construção', 'Reforma', 'Retrofit', 'Estrutura metálica', 'Instalações', 'AVCB', 'Acessibilidade', 'Supermercados', 'Galpões'], { cls: 'tape-band--hero' })}`;
}

function servicesSection() {
  return `
<section class="section" id="servicos" aria-labelledby="servicos-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'O que fazemos', title: 'Do terreno vazio à loja funcionando.', id: 'servicos-titulo' })}
      <p class="split-head__text">Quatro frentes de engenharia, uma só equipe responsável. Você fala com um engenheiro, e ele coordena tudo o que a obra precisa.</p>
    </div>
    <div class="service-grid">${join(services, (s) => serviceCard(s))}</div>
  </div>
</section>`;
}

function supermarketSection() {
  return `
<section class="section section--concrete" aria-labelledby="segmento-titulo">
  <div class="container feature">
    <div class="feature__media slab reveal">
      ${picture(supermarkets.hero, { alt: 'Setores de hortifrúti e carnes de um supermercado com os balcões refrigerados em montagem', sizes: '(max-width: 900px) 100vw, 50vw', width: 1000 })}
      <span class="feature__badge">${icon('moon', { size: 18 })} Obra das 22h às 6h</span>
    </div>
    <div class="feature__body">
      ${sectionHead({ eyebrow: 'Supermercados e atacarejos', title: 'Supermercado não fecha. A obra se adapta.', id: 'segmento-titulo' })}
      <p>Câmaras frias, padaria, açougue, check-outs, docas e estacionamento: sabemos o que cada setor precisa e em que ordem mexer para a loja continuar vendendo e recebendo mercadoria.</p>
      <ul class="check-list">
        <li>${icon('check', { size: 18 })}Plano de etapas aprovado com a gerência</li>
        <li>${icon('check', { size: 18 })}Turno noturno e área liberada limpa antes da abertura</li>
        <li>${icon('check', { size: 18 })}Troca de equipamentos refrigerados sem perder mercadoria</li>
        <li>${icon('check', { size: 18 })}Adequação de incêndio e AVCB no mesmo contrato</li>
      </ul>
      <a class="btn btn--dark" href="/${supermarkets.slug}/">Obras para supermercados ${icon('arrow', { size: 18 })}</a>
    </div>
  </div>
</section>`;
}

function worksSection() {
  return `
<section class="section" id="obras" aria-labelledby="obras-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Obras entregues', title: 'Cada obra começa com uma data de inauguração.', id: 'obras-titulo' })}
      <p class="split-head__text">Supermercados construídos do terreno à inauguração, com estrutura pré-moldada ou metálica. Clique nas fotos para ampliar.</p>
    </div>
    ${gallery(featuredWorks, { cls: 'gallery--mosaic', label: 'Obras em destaque' })}
    <div class="section-actions"><a class="btn btn--dark" href="/obras/">Ver todas as obras ${icon('arrow', { size: 18 })}</a></div>
  </div>
</section>`;
}

function casesSection() {
  return `
<section class="section section--concrete" id="cases" aria-labelledby="cases-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Antes e depois', title: 'O canteiro vira loja.', id: 'cases-titulo' })}
      <p class="split-head__text">Arraste a barra sobre as fotos para comparar o início e o fim de cada obra.</p>
    </div>
    <div class="case-grid">${join(cases, (c) => caseCard(c))}</div>
  </div>
</section>`;
}

function whySection() {
  return `
<section class="section section--blueprint" id="diferenciais" aria-labelledby="diferenciais-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Por que a Provarejo', title: 'Engenharia que entende de loja.', id: 'diferenciais-titulo', light: true })}
      <p class="split-head__text split-head__text--light">Obra de varejo tem regras próprias: data de inauguração, cliente circulando e mercadoria chegando. Trabalhamos a partir delas.</p>
    </div>
    ${differentialsGrid()}
    ${statsRow()}
  </div>
</section>`;
}

function processSection() {
  return `
<section class="section" id="processo" aria-labelledby="processo-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Como a obra acontece', title: 'Um cronograma claro antes do primeiro tijolo.', id: 'processo-titulo' })}
      <p class="split-head__text">Toda obra começa pela visita técnica e termina com a vistoria e o as built. No meio, você acompanha cada etapa no relatório semanal.</p>
    </div>
    ${processGantt()}
  </div>
</section>`;
}

function faqSection() {
  return `
<section class="section section--concrete" id="duvidas" aria-labelledby="duvidas-titulo">
  <div class="container faq-layout">
    <div>
      ${sectionHead({ eyebrow: 'Dúvidas frequentes', title: 'O que perguntam antes de começar uma obra.', id: 'duvidas-titulo' })}
      ${faqList(homeFaq)}
      <a class="btn btn--ghost" href="/faq/">Ver todas as perguntas</a>
    </div>
    <aside class="help-card reveal" aria-label="Atendimento">
      <span class="help-card__icon">${icon('helmet', { size: 34 })}</span>
      <h3>Fale direto com um engenheiro</h3>
      <p>Mande fotos do local ou a planta e receba uma primeira orientação, de segunda a sexta, das 8h às 18h.</p>
      <a class="btn btn--whatsapp btn--block" href="${waLink('Olá! Tenho uma dúvida sobre uma obra.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="faq_home">${icon('whatsapp', { size: 20 })} Perguntar no WhatsApp</a>
    </aside>
  </div>
</section>`;
}

function blogSection() {
  return `
<section class="section" aria-labelledby="blog-titulo">
  <div class="container">
    <div class="split-head">
      ${sectionHead({ eyebrow: 'Blog', title: 'Guias para quem cuida da obra.', id: 'blog-titulo' })}
      <p class="split-head__text">Reforma com a loja aberta, documentação e escolha da estrutura, explicados sem complicação.</p>
    </div>
    <div class="post-grid">${join(posts.slice(0, 3), postCard)}</div>
  </div>
</section>`;
}

function contactSection() {
  return `
<section class="section contact" id="orcamento" aria-labelledby="orcamento-titulo" tabindex="-1">
  <div class="container contact__grid">
    <div class="contact__intro">
      ${sectionHead({ eyebrow: 'Orçamento', title: 'Vamos tirar a sua obra do papel.', id: 'orcamento-titulo' })}
      <p>Conte o que precisa, a cidade e quando quer inaugurar. Se tiver planta, fotos ou o projeto, melhor ainda. Um engenheiro responde com os próximos passos e agenda a visita técnica.</p>
      ${contactAside()}
    </div>
    <div class="contact__form">${contactForm({ id: 'orcamento', origin: '/' })}</div>
  </div>
</section>`;
}

export function homePage() {
  const page = {
    path: '/',
    title: 'Provarejo Engenharia | Construção e Reforma de Lojas e Supermercados',
    ogTitle: 'Provarejo Engenharia: obras que não param o seu varejo',
    description:
      'Construção, reforma com a loja aberta, retrofit, estrutura metálica e instalações para lojas, supermercados e galpões. Cronograma em contrato e ART em toda obra.',
    hasForm: true,
    bodyClass: 'page-home',
    scripts: ['/assets/js/planner.js?v=__PLANNER_VERSION__'],
    preload: preloadImage('hero-obra'),
    schema: [faqSchema(homeFaq)],
  };
  const content = `
${hero()}
${servicesSection()}
${plannerSection()}
${supermarketSection()}
${worksSection()}
${casesSection()}
${whySection()}
${processSection()}
${faqSection()}
${blogSection()}
${contactSection()}
${lightbox()}`;
  return { page, content };
}
