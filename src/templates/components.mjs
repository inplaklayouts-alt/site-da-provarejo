import { site, waLink, telLink, formMode, hasAddress, fullAddress } from '../content/site.mjs';
import { formServiceOptions } from '../content/services.mjs';
import { workByImage, categoryById } from '../content/works.mjs';
import { faqById } from '../content/faq.mjs';
import { differentials, phases } from '../content/company.mjs';
import { esc, icon, picture, join, srcFor, media, formatDate } from './lib.mjs';

// ---------- Blocos de texto ----------

export function sectionHead({ eyebrow, title, text = '', align = 'left', tag = 'h2', id = '', light = false }) {
  return `
<div class="section-head section-head--${align}${light ? ' section-head--light' : ''}">
  ${eyebrow ? `<p class="eyebrow"><span class="eyebrow__cota" aria-hidden="true"></span>${esc(eyebrow)}</p>` : ''}
  <${tag} class="section-title" data-laser${id ? ` id="${id}"` : ''}>${title}</${tag}>
  ${text ? `<p class="section-text">${text}</p>` : ''}
</div>`;
}

export function breadcrumbs(items) {
  const all = [{ name: 'Início', path: '/' }, ...items];
  return `
<nav class="breadcrumbs" aria-label="Você está em">
  <ol>
    ${join(all, (b, i) =>
      i === all.length - 1
        ? `<li><span aria-current="page">${esc(b.name)}</span></li>`
        : `<li><a href="${b.path}">${esc(b.name)}</a></li>`,
    )}
  </ol>
</nav>`;
}

/** Topo das páginas internas: foto escurecida, malha de projeto e cotas nas bordas. */
export function pageHero({ eyebrow, title, lead, image, imageAlt = '', crumbs, actions = '', position = '50% 50%' }) {
  return `
<section class="page-hero${image ? ' page-hero--image' : ''}">
  ${image ? `<div class="page-hero__media">${picture(image, { alt: imageAlt, sizes: '100vw', priority: true, width: 1600, style: `object-position:${position}` })}</div>` : ''}
  <div class="page-hero__grid" aria-hidden="true"></div>
  <div class="container page-hero__inner">
    ${crumbs ? breadcrumbs(crumbs) : ''}
    ${eyebrow ? `<p class="eyebrow eyebrow--light"><span class="eyebrow__cota" aria-hidden="true"></span>${esc(eyebrow)}</p>` : ''}
    <h1 class="page-hero__title" data-laser>${title}</h1>
    ${lead ? `<p class="page-hero__lead">${lead}</p>` : ''}
    ${actions ? `<div class="page-hero__actions">${actions}</div>` : ''}
  </div>
  <div class="page-hero__cota" aria-hidden="true"><span></span></div>
</section>`;
}

export function quoteActions({ waMessage, quoteHref = '/contato/#orcamento', label = 'Pedir orçamento' } = {}) {
  return `
<a class="btn btn--primary" href="${quoteHref}" data-track="cta_click" data-track-label="topo_orcamento">${esc(label)}</a>
<a class="btn btn--ghost-light" href="${waLink(waMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="topo">${icon('whatsapp', { size: 18 })} Falar no WhatsApp</a>`;
}

// ---------- Faixa zebrada com palavras (fita de isolamento) ----------

export function tape(words, { cls = '', reverse = false } = {}) {
  const line = join(words, (w) => `<span>${esc(w)}</span><i aria-hidden="true"></i>`);
  return `
<div class="tape-band${reverse ? ' tape-band--reverse' : ''}${cls ? ' ' + cls : ''}" aria-hidden="true">
  <div class="tape-band__track">${line}${line}${line}</div>
</div>`;
}

// ---------- Serviços ----------

export function serviceCard(s, { headingTag = 'h3' } = {}) {
  return `
<article class="service-card reveal">
  <a class="service-card__media slab" href="/servicos/${s.slug}/" tabindex="-1" aria-hidden="true">
    ${picture(s.hero, { alt: '', sizes: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw', width: 800 })}
    <span class="service-card__number">${s.number}</span>
  </a>
  <div class="service-card__body">
    <span class="service-card__icon">${icon(s.icon, { size: 24 })}</span>
    <${headingTag} class="service-card__title"><a href="/servicos/${s.slug}/">${esc(s.name)}</a></${headingTag}>
    <p>${esc(s.cardText)}</p>
    <ul class="check-list check-list--sm">
      ${join(s.bullets, (b) => `<li>${icon('check', { size: 16 })}${esc(b)}</li>`)}
    </ul>
    <span class="link-arrow" aria-hidden="true">Ver o serviço ${icon('arrow', { size: 16 })}</span>
  </div>
</article>`;
}

// ---------- Obras e galerias ----------

export function galleryItem(key, { sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw', showCaption = true, cls = '' } = {}) {
  const w = workByImage[key];
  if (!w) throw new Error(`Obra não cadastrada para a imagem ${key}`);
  const cat = categoryById[w.category];
  const m = media(key);
  // Cidade e área só aparecem quando preenchidas em works.mjs.
  const meta = [w.place, w.area && w.area !== '—' ? w.area : ''].filter(Boolean).map(esc).join(' · ');
  const caption = [w.type, w.place].filter(Boolean).map(esc).join(' · ');
  return `
<figure class="gallery-item ${cls} reveal" data-category="${w.category}">
  <button class="gallery-item__btn slab" type="button" data-lightbox-item
    data-full="${esc(srcFor(key, 1600))}" data-width="${m.w}" data-height="${m.h}"
    data-title="${esc(w.title)}" data-caption="${caption}" data-alt="${esc(w.alt)}"
    ${w.caseSlug ? `data-case="/cases/${w.caseSlug}/"` : ''}
    aria-label="Ampliar foto: ${esc(w.title)}, ${esc(w.type)}">
    ${picture(key, { alt: w.alt, sizes, width: 900 })}
    <span class="gallery-item__tag">${esc(cat.label)}</span>
    <span class="gallery-item__zoom">${icon('expand', { size: 18 })}</span>
  </button>
  ${
    showCaption
      ? `<figcaption><strong>${esc(w.title)}</strong><span>${esc(w.type)}</span>${meta ? `<span class="gallery-item__meta">${icon('pin', { size: 14 })} ${meta}</span>` : ''}</figcaption>`
      : ''
  }
</figure>`;
}

export function gallery(keys, { cls = '', label = 'Galeria de obras' } = {}) {
  return `<div class="gallery ${cls}" data-lightbox-group role="group" aria-label="${esc(label)}">${join(keys, (k) => galleryItem(k))}</div>`;
}

export function lightbox() {
  return `
<dialog class="lightbox" data-lightbox aria-label="Visualizador de fotos">
  <div class="lightbox__inner">
    <button class="lightbox__close icon-btn" type="button" data-lightbox-close aria-label="Fechar">${icon('close', { size: 26 })}</button>
    <button class="lightbox__nav lightbox__nav--prev icon-btn" type="button" data-lightbox-prev aria-label="Foto anterior">${icon('chevronLeft', { size: 30 })}</button>
    <figure class="lightbox__figure">
      <img class="lightbox__img" data-lightbox-img alt="" referrerpolicy="no-referrer">
      <figcaption class="lightbox__caption">
        <span><strong data-lightbox-title></strong> <span data-lightbox-text></span></span>
        <span class="lightbox__meta"><a class="lightbox__case" data-lightbox-case href="#" hidden>Ver o case ${icon('arrow', { size: 14 })}</a><span data-lightbox-count></span></span>
      </figcaption>
    </figure>
    <button class="lightbox__nav lightbox__nav--next icon-btn" type="button" data-lightbox-next aria-label="Próxima foto">${icon('chevronRight', { size: 30 })}</button>
  </div>
</dialog>`;
}

// ---------- Antes e depois ----------

export function beforeAfter(c, { sizes = '(max-width: 768px) 100vw, 33vw', large = false } = {}) {
  const a = media(c.after);
  const ratio = large ? `${a.w} / ${a.h}` : '4 / 3';
  const id = `ba-${c.slug}${large ? '-lg' : ''}`;
  return `
<div class="ba${large ? ' ba--large' : ''}" data-ba style="--ratio:${ratio}">
  <div class="ba__layer ba__layer--after">${picture(c.after, { alt: `${c.afterLabel}: ${c.cardTitle}`, sizes, width: large ? 1400 : 800 })}</div>
  <div class="ba__layer ba__layer--before" data-ba-before>${picture(c.before, { alt: `${c.beforeLabel}: ${c.cardTitle}`, sizes, width: large ? 1400 : 800 })}</div>
  <span class="ba__tag ba__tag--before">${esc(c.beforeLabel)}</span>
  <span class="ba__tag ba__tag--after">${esc(c.afterLabel)}</span>
  <div class="ba__handle" aria-hidden="true"><span>${icon('sliders', { size: 18 })}</span></div>
  <label class="sr-only" for="${id}">Comparar ${esc(c.beforeLabel.toLowerCase())} e ${esc(c.afterLabel.toLowerCase())}: ${esc(c.cardTitle)}</label>
  <input class="ba__range" id="${id}" type="range" min="0" max="100" value="50" data-ba-range>
</div>`;
}

export function caseCard(c) {
  return `
<article class="case-card reveal">
  ${beforeAfter(c)}
  <div class="case-card__body">
    <p class="case-card__meta">${esc(c.serviceLabel)}${c.location ? ` · ${esc(c.location)}` : ''}</p>
    <h3 class="case-card__title"><a href="/cases/${c.slug}/">${esc(c.cardTitle)}</a></h3>
    <p>${esc(c.summary)}</p>
    <dl class="case-card__facts">
      ${join(c.facts.slice(0, 2), ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}
    </dl>
    <a class="link-arrow" href="/cases/${c.slug}/" aria-label="Ver o case ${esc(c.cardTitle)}">Ver o case ${icon('arrow', { size: 16 })}</a>
  </div>
</article>`;
}

// ---------- Números (contador de rolos, como um odômetro) ----------

export function statsRow({ light = true } = {}) {
  if (!site.stats.length) return '';
  return `
<dl class="stats${light ? ' stats--light' : ''}">
  ${join(
    site.stats,
    (s) => `
  <div class="stats__item reveal">
    <dt class="stats__label">${esc(s.label)}</dt>
    <dd class="stats__value"><span class="odo" data-odo="${s.value}" data-prefix="${esc(s.prefix)}" data-suffix="${esc(s.suffix)}">${esc(s.prefix)}${s.value.toLocaleString('pt-BR')}${esc(s.suffix)}</span></dd>
  </div>`,
  )}
</dl>`;
}

// ---------- Diferenciais ----------

export function differentialsGrid() {
  return `
<ul class="diff-grid">
  ${join(
    differentials,
    (d, i) => `
  <li class="diff reveal">
    <span class="diff__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <span class="diff__icon">${icon(d.icon, { size: 26 })}</span>
    <h3 class="diff__title">${esc(d.title)}</h3>
    <p>${esc(d.text)}</p>
  </li>`,
  )}
</ul>`;
}

// ---------- Etapas da obra desenhadas como um cronograma ----------

export function processGantt() {
  const total = Math.max(...phases.map((p) => p.end));
  const weeks = Array.from({ length: total }, (_, i) => i + 1);
  return `
<div class="gantt" data-gantt style="--weeks:${total}">
  <div class="gantt__head" aria-hidden="true">
    <span class="gantt__corner">Etapa</span>
    <div class="gantt__weeks">${join(weeks, (w) => `<span>S${w}</span>`)}</div>
  </div>
  <ol class="gantt__rows">
    ${join(
      phases,
      (p, i) => `
    <li class="gantt__row" style="--start:${p.start};--end:${p.end};--i:${i}">
      <div class="gantt__label">
        <span class="gantt__num">${String(i + 1).padStart(2, '0')}</span>
        <div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
      </div>
      <div class="gantt__track" aria-hidden="true"><span class="gantt__bar"><span>${p.end - p.start} sem.</span></span></div>
    </li>`,
    )}
  </ol>
  <span class="gantt__today" aria-hidden="true"><span>Hoje</span></span>
  <p class="gantt__note">Cronograma ilustrativo. O cronograma da sua obra é definido depois da visita técnica.</p>
</div>`;
}

// ---------- FAQ ----------

export function faqList(ids, { open = -1 } = {}) {
  return `
<div class="faq">
  ${join(ids, (id, i) => {
    const f = faqById[id];
    return `
  <details class="faq__item"${i === open ? ' open' : ''}>
    <summary class="faq__q"><span>${esc(f.q)}</span><span class="faq__icon">${icon('plus', { size: 20 })}</span></summary>
    <div class="faq__a"><p>${esc(f.a)}</p></div>
  </details>`;
  })}
</div>`;
}

export function faqSchema(ids) {
  return {
    '@type': 'FAQPage',
    mainEntity: ids.map((id) => ({
      '@type': 'Question',
      name: faqById[id].q,
      acceptedAnswer: { '@type': 'Answer', text: faqById[id].a },
    })),
  };
}

// ---------- Mapa (carregado só quando o visitante pede) ----------

export function mapBlock() {
  if (!hasAddress() || !site.mapsEmbed) return '';
  return `
<div class="map" data-map data-map-src="${esc(site.mapsEmbed)}">
  <div class="map__placeholder">
    <div class="map__actions">
      <button class="btn btn--light btn--sm" type="button" data-map-load>${icon('pin', { size: 18 })} Carregar mapa interativo</button>
      ${site.mapsUrl ? `<a class="btn btn--ghost btn--sm" href="${esc(site.mapsUrl)}" target="_blank" rel="noopener">Abrir no Google Maps</a>` : ''}
      <p class="map__note">O mapa é fornecido pelo Google e só é carregado se você clicar.</p>
    </div>
  </div>
</div>`;
}

// ---------- Formulário de orçamento ----------

const areaOptions = ['Até 300 m²', '300 a 1.000 m²', '1.000 a 3.000 m²', 'Mais de 3.000 m²'];
const deadlineOptions = ['Imediato (até 30 dias)', 'De 1 a 3 meses', 'De 3 a 6 meses', 'Ainda não sei'];

function formTag(id) {
  const mode = formMode();
  const common = `class="form" id="${id}-form" data-contact-form data-form-mode="${mode}" aria-labelledby="${id}-titulo"`;
  if (mode === 'php') {
    return `<form ${common} action="${esc(site.form.endpoint || '/api/contato.php')}" method="post" enctype="multipart/form-data">`;
  }
  if (mode === 'apps-script') {
    return `<form ${common} action="${esc(site.form.endpoint)}" method="post" enctype="application/x-www-form-urlencoded">`;
  }
  // Sem servidor configurado: o pedido sai pelo e-mail do próprio cliente ou pelo WhatsApp.
  return `<form ${common} action="https://wa.me/${site.whatsapp.number}" method="get">
  <input type="hidden" name="text" value="${esc(site.whatsapp.defaultMessage)}" data-wa-default>`;
}

function attachmentsField(id) {
  if (formMode() === 'whatsapp') {
    return `
    <div class="field field--full">
      <p class="form__note">${icon('mail', { size: 18 })}<span>Escolha como enviar. <strong>Por e-mail:</strong> abrimos o seu e-mail com o pedido já escrito para ${esc(site.email)}, e você anexa plantas, fotos e medidas. <strong>Pelo WhatsApp:</strong> abrimos a conversa com a Provarejo e você manda os arquivos por lá.</span></p>
    </div>`;
  }
  return `
    <div class="field field--full">
      <span class="field__label" id="${id}-anexos-rotulo">Anexos <span class="field__hint">(opcional)</span></span>
      <div class="dropzone" data-dropzone>
        <input class="dropzone__input" id="${id}-anexos" name="anexos[]" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp,.heic,.dwg,.dxf" aria-labelledby="${id}-anexos-rotulo ${id}-anexos-ajuda" data-files>
        <label class="dropzone__label" for="${id}-anexos">
          ${icon('upload', { size: 26 })}
          <span><strong>Clique para escolher</strong> ou arraste aqui plantas, fotos do local ou o projeto</span>
          <small id="${id}-anexos-ajuda">PDF, JPG, PNG, WEBP, HEIC, DWG ou DXF · até 5 arquivos · 10 MB cada · 20 MB no total</small>
        </label>
        <ul class="dropzone__list" data-file-list aria-live="polite"></ul>
      </div>
      <p class="field__error" data-error-for="anexos"></p>
    </div>`;
}

export function contactForm({ id = 'orcamento', origin = '/', preset = '' } = {}) {
  const opt = (v, sel) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(v)}</option>`;
  const whatsappMode = formMode() === 'whatsapp';
  return `
${formTag(id)}
  <input type="hidden" name="origem" value="${esc(origin)}">
  <input type="hidden" name="iniciado" value="" data-started>
  <div class="form__hp" aria-hidden="true">
    <label>Deixe este campo em branco <input type="text" name="website" tabindex="-1" autocomplete="off"></label>
  </div>

  <div class="form__grid">
    <div class="field">
      <label class="field__label" for="${id}-nome">Nome <span class="field__req" aria-hidden="true">*</span></label>
      <input class="field__input" id="${id}-nome" name="nome" type="text" autocomplete="name" required maxlength="120" aria-describedby="${id}-nome-erro">
      <p class="field__error" id="${id}-nome-erro" data-error-for="nome"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-empresa">Empresa</label>
      <input class="field__input" id="${id}-empresa" name="empresa" type="text" autocomplete="organization" maxlength="120">
    </div>
    <div class="field">
      <label class="field__label" for="${id}-email">E-mail <span class="field__req" aria-hidden="true">*</span></label>
      <input class="field__input" id="${id}-email" name="email" type="email" autocomplete="email" required maxlength="160" aria-describedby="${id}-email-erro">
      <p class="field__error" id="${id}-email-erro" data-error-for="email"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-telefone">Telefone / WhatsApp <span class="field__req" aria-hidden="true">*</span></label>
      <input class="field__input" id="${id}-telefone" name="telefone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" placeholder="(11) 91234-5678" data-phone aria-describedby="${id}-telefone-erro">
      <p class="field__error" id="${id}-telefone-erro" data-error-for="telefone"></p>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-cidade">Cidade da obra</label>
      <input class="field__input" id="${id}-cidade" name="cidade" type="text" autocomplete="address-level2" maxlength="80" placeholder="Ex.: Campinas/SP">
    </div>
    <div class="field">
      <label class="field__label" for="${id}-servico">Tipo de obra</label>
      <select class="field__input" id="${id}-servico" name="servico" data-service-select>
        <option value="">Selecione uma opção</option>
        ${join(formServiceOptions, (o) => opt(o, preset))}
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-area">Área aproximada</label>
      <select class="field__input" id="${id}-area" name="area">
        <option value="">Selecione</option>
        ${join(areaOptions, (o) => opt(o))}
      </select>
    </div>
    <div class="field">
      <label class="field__label" for="${id}-prazo">Quando quer começar?</label>
      <select class="field__input" id="${id}-prazo" name="prazo">
        <option value="">Selecione</option>
        ${join(deadlineOptions, (o) => opt(o))}
      </select>
    </div>
    <div class="field field--full">
      <label class="field__label" for="${id}-mensagem">Conte sobre a obra</label>
      <textarea class="field__input" id="${id}-mensagem" name="mensagem" rows="4" maxlength="4000" placeholder="O que precisa ser feito, se a loja vai funcionar durante a obra, data de inauguração e o que mais ajudar." data-plan-message></textarea>
    </div>
    ${attachmentsField(id)}
    <div class="field field--full">
      <label class="check">
        <input type="checkbox" name="consentimento" value="sim" required aria-describedby="${id}-consentimento-erro">
        <span>Concordo com o uso dos meus dados para que a Provarejo responda a este pedido, conforme a <a href="/politica-de-privacidade/" target="_blank">Política de privacidade</a>. <span class="field__req" aria-hidden="true">*</span></span>
      </label>
      <p class="field__error" id="${id}-consentimento-erro" data-error-for="consentimento"></p>
    </div>
  </div>

  <div class="form__footer">
    ${
      whatsappMode
        ? `<button class="btn btn--primary btn--lg" type="submit" name="canal" value="email" data-submit
        formaction="mailto:${site.email}?subject=${encodeURIComponent('Pedido de orçamento de obra pelo site')}" formmethod="post" formenctype="text/plain">
      ${icon('mail', { size: 20 })}<span class="btn__label">Enviar por e-mail</span>
    </button>
    <button class="btn btn--whatsapp btn--lg" type="submit" name="canal" value="whatsapp">
      ${icon('whatsapp', { size: 20 })}<span class="btn__label">Enviar pelo WhatsApp</span>
    </button>`
        : `<button class="btn btn--primary btn--lg" type="submit" data-submit>
      <span class="btn__label">Enviar pedido de orçamento</span>
      <span class="btn__spinner" aria-hidden="true"></span>
    </button>
    <p class="form__alt">Prefere conversar agora? <a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="formulario">Chame no WhatsApp</a>.</p>`
    }
  </div>
  <div class="form__status" role="status" aria-live="polite" data-form-status></div>
</form>`;
}

export function contactAside() {
  return `
<ul class="contact-list">
  <li><span class="contact-list__icon">${icon('whatsapp', { size: 20 })}</span><div><strong>WhatsApp</strong><a href="${waLink()}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="lista_contato">${esc(site.whatsapp.display)}</a></div></li>
  <li><span class="contact-list__icon">${icon('phone', { size: 20 })}</span><div><strong>Telefone</strong><a href="${telLink}" data-track="phone_click">${esc(site.phone.display)}</a></div></li>
  <li><span class="contact-list__icon">${icon('mail', { size: 20 })}</span><div><strong>E-mail</strong><a href="mailto:${site.email}" data-track="email_click">${esc(site.email)}</a></div></li>
  <li><span class="contact-list__icon">${icon('clock', { size: 20 })}</span><div><strong>Horário</strong><span>${esc(site.hours.display)}</span></div></li>
  ${hasAddress() ? `<li><span class="contact-list__icon">${icon('pin', { size: 20 })}</span><div><strong>Endereço</strong><span>${esc(fullAddress())}</span></div></li>` : ''}
</ul>`;
}

// ---------- Faixa final de chamada ----------

export function ctaBand(page) {
  return `
<section class="cta-band" aria-labelledby="cta-band-titulo">
  <div class="container cta-band__inner">
    <div class="cta-band__text">
      <p class="cta-band__kicker">${icon('helmet', { size: 18 })} Visita técnica sem compromisso</p>
      <h2 class="cta-band__title" id="cta-band-titulo">Tem uma loja para construir, reformar ou regularizar?</h2>
      <p>Mande a planta, as fotos do local ou só a ideia. Um engenheiro da Provarejo responde com os próximos passos.</p>
    </div>
    <div class="cta-band__actions">
      <a class="btn btn--dark btn--lg" href="${page.hasForm ? '#orcamento' : '/contato/#orcamento'}" data-track="cta_click" data-track-label="faixa_final_orcamento">Pedir orçamento</a>
      <a class="btn btn--whatsapp btn--lg" href="${waLink(page.waMessage)}" target="_blank" rel="noopener" data-track="whatsapp_click" data-track-label="faixa_final">${icon('whatsapp', { size: 20 })} WhatsApp</a>
    </div>
  </div>
</section>`;
}

// ---------- Blog ----------

export function postCard(p) {
  return `
<article class="post-card reveal">
  <a class="post-card__media slab" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true">${picture(p.hero, { alt: '', sizes: '(max-width: 768px) 100vw, 33vw', width: 800 })}</a>
  <div class="post-card__body">
    <p class="post-card__meta"><span>${esc(p.category)}</span> · <time datetime="${p.date}">${formatDate(p.date)}</time></p>
    <h3 class="post-card__title"><a href="/blog/${p.slug}/">${esc(p.title)}</a></h3>
    <p>${esc(p.excerpt)}</p>
  </div>
</article>`;
}
