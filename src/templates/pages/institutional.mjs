import { site, waLink, telLink, formMode, hasAddress, fullAddress } from '../../content/site.mjs';
import { faqs } from '../../content/faq.mjs';
import { values } from '../../content/company.mjs';
import { esc, icon, picture, join, preloadImage } from '../lib.mjs';
import { plannerSection } from '../planner.mjs';
import {
  pageHero, quoteActions, sectionHead, statsRow, differentialsGrid, processGantt, faqList, faqSchema,
  contactForm, contactAside, mapBlock,
} from '../components.mjs';

export function aboutPage() {
  const crumbs = [{ name: 'Sobre', path: '/sobre/' }];
  const page = {
    path: '/sobre/',
    title: 'Sobre a Provarejo Engenharia | Obras para o Varejo',
    description: 'A Provarejo Engenharia constrói, reforma e regulariza lojas, supermercados e galpões, com equipe própria de engenharia e foco na rotina do varejo.',
    breadcrumbs: crumbs,
    preload: preloadImage('sobre-equipe'),
    pageType: 'AboutPage',
  };
  const content = `
${pageHero({
  eyebrow: 'Sobre',
  title: 'Engenharia feita para quem vende.',
  lead: 'Somos uma empresa de engenharia dedicada ao varejo. Entendemos que a obra só termina quando a loja abre, e que cada dia de atraso tem custo.',
  image: 'sobre-equipe',
  crumbs,
  actions: quoteActions({}),
})}
<section class="section">
  <div class="container feature">
    <div class="feature__body">
      ${sectionHead({ eyebrow: 'Quem somos', title: 'Da prancheta ao canteiro, a mesma equipe.' })}
      <p>A Provarejo Engenharia nasceu para resolver um problema conhecido de quem tem loja: obras que atrasam, fornecedores que não conversam entre si e reformas que fecham as portas por semanas.</p>
      <p>Nosso jeito de trabalhar é simples. Um engenheiro acompanha a obra do levantamento à entrega, o cronograma fica no contrato e a operação da loja dita a ordem das etapas. Assim a obra se encaixa no varejo, e não o contrário.</p>
      <p class="muted">Texto de exemplo: conte aqui a história real da empresa, quando começou e quem são os sócios.</p>
    </div>
    <div class="feature__media slab reveal">${picture('sobre-escritorio', { alt: 'Equipe de engenharia da Provarejo', sizes: '(max-width: 900px) 100vw, 50vw', width: 1000 })}</div>
  </div>
</section>
<section class="section section--concrete">
  <div class="container">
    ${sectionHead({ eyebrow: 'O que nos guia', title: 'Quatro compromissos em toda obra.' })}
    <ul class="values">
      ${join(values, (v) => `<li class="value reveal"><span class="value__icon">${icon(v.icon, { size: 26 })}</span><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></li>`)}
    </ul>
  </div>
</section>
<section class="section section--blueprint">
  <div class="container">
    ${sectionHead({ eyebrow: 'Diferenciais', title: 'Por que lojistas voltam a nos chamar.', light: true })}
    ${differentialsGrid()}
    ${statsRow()}
  </div>
</section>
<section class="section">
  <div class="container">
    ${sectionHead({ eyebrow: 'Método', title: 'Como cada obra acontece.' })}
    ${processGantt()}
  </div>
</section>`;
  return { page, content };
}

export function contactPage() {
  const crumbs = [{ name: 'Contato', path: '/contato/' }];
  const page = {
    path: '/contato/',
    title: 'Contato e Orçamento de Obra | Provarejo Engenharia',
    description: 'Peça orçamento de construção, reforma, estrutura metálica ou instalações para a sua loja. Fale com um engenheiro da Provarejo pelo formulário ou WhatsApp.',
    breadcrumbs: crumbs,
    hasForm: true,
    hideCtaBand: true,
    pageType: 'ContactPage',
  };
  const content = `
${pageHero({
  eyebrow: 'Contato',
  title: 'Fale com um engenheiro.',
  lead: 'Conte o que a sua loja precisa. Respondemos com os próximos passos e agendamos a visita técnica.',
  crumbs,
})}
<section class="section contact contact--page" id="orcamento" aria-labelledby="orcamento-titulo" tabindex="-1">
  <div class="container contact__grid">
    <div class="contact__intro">
      ${sectionHead({ eyebrow: 'Orçamento', title: 'Pedido de orçamento', id: 'orcamento-titulo' })}
      <p>Quanto mais informação, mais rápida a resposta: cidade da obra, área aproximada, data de inauguração e, se tiver, planta ou fotos do local.</p>
      ${contactAside()}
      <a class="btn btn--ghost" href="/planeje-sua-obra/">${icon('gantt', { size: 18 })} Antes, quer estimar o cronograma?</a>
    </div>
    <div class="contact__form">${contactForm({ id: 'orcamento', origin: '/contato/' })}</div>
  </div>
</section>
${hasAddress() ? `<section class="section section--concrete"><div class="container">${sectionHead({ eyebrow: 'Endereço', title: esc(fullAddress()) })}${mapBlock()}</div></section>` : ''}`;
  return { page, content };
}

export function plannerPage() {
  const crumbs = [{ name: 'Planeje sua obra', path: '/planeje-sua-obra/' }];
  const page = {
    path: '/planeje-sua-obra/',
    title: 'Planejador de Obra: Cronograma Estimado para a sua Loja | Provarejo',
    description: 'Escolha o tipo de obra, a área e o que precisa ser feito e veja na hora um cronograma estimado, com etapas e documentos. Gratuito e sem cadastro.',
    breadcrumbs: crumbs,
    scripts: ['/assets/js/planner.js?v=__PLANNER_VERSION__'],
  };
  const content = `
${pageHero({
  eyebrow: 'Ferramenta gratuita',
  title: 'Planeje a sua obra em um minuto.',
  lead: 'Sem cadastro: escolha as opções e veja um cronograma inicial com as etapas e os documentos que costumam entrar.',
  crumbs,
})}
${plannerSection({ id: 'planejador', heading: 'h2', standalone: true })}`;
  return { page, content };
}

export function faqPage() {
  const crumbs = [{ name: 'Perguntas frequentes', path: '/faq/' }];
  const ids = faqs.map((f) => f.id);
  const page = {
    path: '/faq/',
    title: 'Perguntas Frequentes sobre Obras e Reformas | Provarejo',
    description: 'Prazo de reforma, obra com a loja aberta, AVCB, documentação, estrutura metálica e orçamento: respostas às dúvidas mais comuns sobre obras no varejo.',
    breadcrumbs: crumbs,
    schema: [faqSchema(ids)],
  };
  const content = `
${pageHero({ eyebrow: 'Dúvidas', title: 'Perguntas frequentes', lead: 'O que mais perguntam antes de começar uma obra no varejo.', crumbs })}
<section class="section">
  <div class="container faq-layout">
    <div>${faqList(ids, { open: 0 })}</div>
    <aside class="help-card reveal" aria-label="Atendimento">
      <span class="help-card__icon">${icon('helmet', { size: 34 })}</span>
      <h2 class="help-card__title">Ficou alguma dúvida?</h2>
      <p>Pergunte direto para um engenheiro, de segunda a sexta, das 8h às 18h.</p>
      <a class="btn btn--whatsapp btn--block" href="${waLink('Olá! Tenho uma dúvida sobre uma obra.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="faq_pagina">${icon('whatsapp', { size: 20 })} Perguntar no WhatsApp</a>
    </aside>
  </div>
</section>`;
  return { page, content };
}

export function thanksPage() {
  const page = {
    path: '/obrigado/',
    title: 'Pedido Recebido | Provarejo Engenharia',
    description: 'Recebemos o seu pedido de orçamento. Um engenheiro da Provarejo vai entrar em contato em breve.',
    noindex: true,
    hideCtaBand: true,
  };
  const content = `
<section class="status-page">
  <div class="container status-page__inner">
    <span class="status-page__icon">${icon('check', { size: 40 })}</span>
    <h1 class="status-page__title">Pedido recebido.</h1>
    <p>Um engenheiro da Provarejo vai entrar em contato em breve, de segunda a sexta, das 8h às 18h. Se quiser adiantar, mande plantas e fotos do local pelo WhatsApp.</p>
    <div class="status-page__actions">
      <a class="btn btn--whatsapp" href="${waLink('Olá! Acabei de enviar um pedido de orçamento pelo site.')}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="obrigado">${icon('whatsapp', { size: 20 })} Enviar arquivos pelo WhatsApp</a>
      <a class="btn btn--ghost" href="/obras/">Ver obras entregues</a>
    </div>
  </div>
</section>`;
  return { page, content };
}

export function notFoundPage() {
  const page = {
    path: '/404.html',
    title: 'Página Não Encontrada | Provarejo Engenharia',
    description: 'A página que você procurou não existe ou mudou de endereço.',
    noindex: true,
    hideCtaBand: true,
  };
  const content = `
<section class="status-page status-page--404">
  <div class="container status-page__inner">
    <p class="status-page__code" aria-hidden="true">404</p>
    <h1 class="status-page__title">Área isolada: esta página não existe.</h1>
    <p>O endereço pode ter mudado ou a página ainda está em obra. Use os atalhos abaixo.</p>
    <div class="status-page__actions">
      <a class="btn btn--primary" href="/">Ir para o início</a>
      <a class="btn btn--ghost" href="/servicos/">Ver serviços</a>
      <a class="btn btn--ghost" href="/contato/">Falar com a Provarejo</a>
    </div>
  </div>
</section>`;
  return { page, content };
}

export function privacyPage() {
  const crumbs = [{ name: 'Política de privacidade', path: '/politica-de-privacidade/' }];
  const page = {
    path: '/politica-de-privacidade/',
    title: 'Política de Privacidade | Provarejo Engenharia',
    description: 'Como a Provarejo Engenharia coleta, usa, armazena e protege os dados pessoais enviados pelo site, em conformidade com a LGPD.',
    breadcrumbs: crumbs,
    hideCtaBand: true,
  };
  const analyticsOn = Boolean(site.analytics.ga4 || site.analytics.gtm);
  const mode = formMode();
  const hosting = site.target === 'github' ? 'o GitHub (serviço que hospeda o site)' : 'o provedor de hospedagem do site';
  const sharing = {
    php: `${hosting} e o provedor de e-mail, onde os pedidos são recebidos e guardados`,
    'apps-script': `${hosting} e o Google (Gmail, Planilhas e Drive da empresa), onde os pedidos e os anexos são recebidos e guardados`,
    whatsapp: `${hosting}, o provedor de e-mail da Provarejo (quando você envia o pedido por e-mail) e a plataforma WhatsApp (Meta), quando você envia por lá`,
  }[mode];
  const who = site.legalName
    ? `a <strong>${esc(site.legalName)}</strong> (“Provarejo”)${site.cnpj ? `, inscrita no CNPJ sob o nº ${esc(site.cnpj)}` : ''}`
    : 'a <strong>Provarejo Engenharia</strong> (“Provarejo”)';
  const content = `
${pageHero({ eyebrow: 'LGPD', title: 'Política de privacidade', lead: 'Texto de modelo: revise com o jurídico ou o contador antes de publicar.', crumbs })}
<section class="section">
  <div class="container narrow prose">
    <p>Esta política explica como ${who} trata os dados pessoais de quem visita este site e entra em contato conosco, em conformidade com a Lei nº 13.709/2018 (Lei Geral de Proteção de Dados Pessoais — LGPD).</p>

    <h2>1. Quais dados coletamos</h2>
    <p><strong>Pelo formulário de orçamento:</strong> nome, empresa, e-mail, telefone/WhatsApp, cidade da obra, tipo de obra, área aproximada, prazo, a mensagem que você escrever e os arquivos que anexar (plantas, fotos, projetos).</p>
    <p><strong>Pelo planejador de obra:</strong> as opções que você escolhe ficam apenas no seu navegador. Só chegam até nós se você decidir enviar o plano pelo WhatsApp ou pelo formulário.</p>
    <p><strong>Dados técnicos:</strong> ${esc(hosting)} mantém registros técnicos de acesso às páginas, como determina o Marco Civil da Internet (Lei nº 12.965/2014).</p>

    <h2>2. Para que usamos os dados</h2>
    <ul>
      <li>Responder ao seu pedido e preparar a proposta;</li>
      <li>Agendar a visita técnica, quando você solicitar;</li>
      <li>Manter o histórico do atendimento;</li>
      <li>Proteger o site contra fraudes, spam e uso indevido;</li>
      <li>Cumprir obrigações legais.</li>
    </ul>
    <p>Não vendemos, não alugamos e não usamos os seus dados para enviar propagandas sem a sua autorização.</p>

    <h2>3. Bases legais</h2>
    <p>Execução de procedimentos preliminares a contrato a pedido do titular (art. 7º, V), legítimo interesse (art. 7º, IX), cumprimento de obrigação legal (art. 7º, II) e consentimento (art. 7º, I), quando aplicável.</p>

    <h2>4. Com quem compartilhamos</h2>
    <p>Com fornecedores que nos ajudam a operar o site e o atendimento, na medida do necessário: ${esc(sharing)}. ${analyticsOn ? 'Se você aceitar os cookies de medição, o Google também receberá dados de navegação (veja a seção 6).' : ''} Enquanto o site estiver em demonstração, as fotos provisórias são carregadas do serviço cataas.com, que recebe o endereço IP de quem visita a página.</p>

    <h2>5. Por quanto tempo guardamos</h2>
    <p>Pelo tempo necessário para o atendimento e por até 24 meses após o último contato. Se o orçamento virar contrato, seguem os prazos legais da relação comercial.</p>

    <h2 id="cookies">6. Cookies</h2>
    ${
      analyticsOn
        ? '<p>Com a sua permissão, usamos o Google Analytics para entender, de forma estatística, como o site é usado. Você pode mudar a escolha pelo link “Preferências de cookies”, no rodapé.</p>'
        : '<p>O site não usa cookies de publicidade nem de medição, apenas armazenamento essencial no navegador.</p>'
    }

    <h2>7. Seus direitos</h2>
    <p>Você pode pedir confirmação, acesso, correção, anonimização, eliminação e portabilidade dos seus dados, além de informações sobre compartilhamento e a revogação do consentimento (art. 18 da LGPD). Escreva para <a href="mailto:${site.email}?subject=LGPD">${esc(site.email)}</a> com o assunto “LGPD”.</p>

    <h2>8. Contato</h2>
    <p>${esc(site.name)}${site.cnpj ? ` · CNPJ ${esc(site.cnpj)}` : ''}${hasAddress() ? `<br>${esc(fullAddress())}` : ''}<br>E-mail: <a href="mailto:${site.email}">${esc(site.email)}</a> · Telefone: <a href="${telLink}">${esc(site.phone.display)}</a></p>
  </div>
</section>`;
  return { page, content };
}
