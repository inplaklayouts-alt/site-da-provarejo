import { planner } from '../content/planner.mjs';
import { site } from '../content/site.mjs';
import { esc, icon, join } from './lib.mjs';
import { sectionHead } from './components.mjs';

// Planejador de obra: o visitante escolhe o tipo de obra, o negócio, a área e o que entra,
// e vê na hora um cronograma estimado (desenhado como uma prancha de projeto).
// A conta é feita em src/assets/js/planner.js com os parâmetros de src/content/planner.mjs.

export function plannerSection({ id = 'planejador', heading = 'h2', standalone = false } = {}) {
  const d = planner.defaults;
  const config = JSON.stringify({ ...planner, whatsapp: site.whatsapp.number }).replace(/</g, '\\u003c');
  return `
<section class="section planner-section${standalone ? ' planner-section--page' : ''}" id="${id}" aria-labelledby="${id}-titulo">
  <div class="planner-section__grid" aria-hidden="true"></div>
  <div class="container">
    <div class="split-head">
      ${sectionHead({
        eyebrow: 'Planejador de obra',
        title: 'Monte a sua obra e veja o cronograma na hora.',
        id: `${id}-titulo`,
        tag: heading,
        light: true,
      })}
      <p class="split-head__text split-head__text--light">Escolha o tipo de obra, a área e o que precisa ser feito. O planejador desenha um cronograma inicial, com as etapas e os documentos que costumam entrar, para você levar à primeira conversa.</p>
    </div>

    <div class="planner" data-planner>
      <script type="application/json" data-planner-config>${config}</script>
      <form class="planner__form" data-planner-form aria-label="Dados da obra">
        <fieldset class="planner__step">
          <legend><span class="planner__n">1</span> Tipo de obra</legend>
          <div class="choice-grid choice-grid--types">
            ${join(
              planner.types,
              (t) => `
            <label class="choice">
              <input type="radio" name="tipo" value="${t.id}"${t.id === d.type ? ' checked' : ''}>
              <span class="choice__box">${icon(t.icon, { size: 22 })}<strong>${esc(t.label)}</strong><small>${esc(t.hint)}</small></span>
            </label>`,
            )}
          </div>
        </fieldset>

        <fieldset class="planner__step">
          <legend><span class="planner__n">2</span> Tipo de negócio</legend>
          <div class="chip-row">
            ${join(
              planner.businesses,
              (b) => `
            <label class="chip">
              <input type="radio" name="negocio" value="${b.id}"${b.id === d.business ? ' checked' : ''}>
              <span>${esc(b.label)}</span>
            </label>`,
            )}
          </div>
        </fieldset>

        <fieldset class="planner__step">
          <legend><span class="planner__n">3</span> Área aproximada</legend>
          <div class="area-field">
            <input class="area-field__range" type="range" min="0" max="1000" step="1" value="500" data-area-range aria-label="Área aproximada em metros quadrados" aria-describedby="${id}-area-valor">
            <output class="area-field__value" id="${id}-area-valor" data-area-output>${d.area.toLocaleString('pt-BR')} m²</output>
          </div>
          <div class="area-field__scale" aria-hidden="true"><span>${planner.area.min} m²</span><span>500</span><span>2.000</span><span>${planner.area.max.toLocaleString('pt-BR')} m²</span></div>
        </fieldset>

        <fieldset class="planner__step">
          <legend><span class="planner__n">4</span> O que entra na obra</legend>
          <div class="chip-row">
            ${join(
              planner.disciplines,
              (x) => `
            <label class="chip chip--check">
              <input type="checkbox" name="servicos" value="${x.id}"${d.disciplines.includes(x.id) ? ' checked' : ''}>
              <span>${icon('check', { size: 14 })}${esc(x.label)}</span>
            </label>`,
            )}
          </div>
        </fieldset>

        <fieldset class="planner__step">
          <legend><span class="planner__n">5</span> A loja vai funcionar durante a obra?</legend>
          <div class="chip-row">
            <label class="chip"><input type="radio" name="aberta" value="sim"${d.open ? ' checked' : ''}><span>${icon('moon', { size: 14 })} Sim, obra por etapas e à noite</span></label>
            <label class="chip"><input type="radio" name="aberta" value="nao"${d.open ? '' : ' checked'}><span>Não, a loja fica fechada</span></label>
          </div>
        </fieldset>
      </form>

      <div class="planner__result">
        <div class="sheet" data-planner-sheet>
          <div class="sheet__head">
            <div>
              <p class="sheet__kicker">Cronograma estimado</p>
              <p class="sheet__total"><span data-planner-total>—</span></p>
              <p class="sheet__sub" data-planner-sub>Escolha as opções ao lado.</p>
            </div>
            <span class="sheet__badge" aria-hidden="true">${icon('gantt', { size: 26 })}</span>
          </div>
          <ol class="sheet__gantt" data-planner-gantt aria-label="Etapas e duração estimada"></ol>
          <div class="sheet__scale" data-planner-scale aria-hidden="true"></div>
          <div class="sheet__docs">
            <p class="sheet__docs-title">${icon('clipboard', { size: 16 })} Documentos que costumam entrar</p>
            <ul data-planner-docs></ul>
          </div>
          <table class="sheet__stamp" aria-label="Resumo da obra">
            <tr><th scope="row">Obra</th><td data-stamp-type>—</td><th scope="row">Área</th><td data-stamp-area>—</td></tr>
            <tr><th scope="row">Negócio</th><td data-stamp-business>—</td><th scope="row">Turno</th><td data-stamp-shift>—</td></tr>
            <tr><th scope="row">Projeto</th><td>Provarejo Engenharia</td><th scope="row">Folha</th><td>01/01</td></tr>
          </table>
        </div>
        <div class="planner__actions">
          <a class="btn btn--whatsapp" href="#" target="_blank" rel="noopener" data-planner-wa data-track="whatsapp_click" data-track-label="planejador">${icon('whatsapp', { size: 20 })} Enviar este plano no WhatsApp</a>
          <a class="btn btn--primary" href="/contato/#orcamento" data-planner-quote data-track="cta_click" data-track-label="planejador_visita">Pedir visita técnica</a>
        </div>
        <p class="planner__note">${icon('helmet', { size: 16 })} Estimativa inicial para planejamento. O cronograma real é definido depois da visita técnica.</p>
        <noscript><p class="planner__note">Ative o JavaScript para ver o cronograma, ou <a href="/contato/#orcamento">peça uma visita técnica</a>.</p></noscript>
      </div>
    </div>
  </div>
</section>`;
}
