/* Provarejo — planejador de obra.
 *
 * Lê as escolhas do visitante (tipo de obra, negócio, área, disciplinas, loja aberta ou não),
 * estima a duração de cada etapa e desenha o cronograma numa "prancha" de projeto.
 * Os parâmetros ficam em src/content/planner.mjs. É uma estimativa para a primeira conversa,
 * não um orçamento: o cronograma real sai da visita técnica.
 */
(function () {
  'use strict';

  var doc = document;
  var box = doc.querySelector('[data-planner]');
  if (!box) return;

  var cfg;
  try {
    cfg = JSON.parse(box.querySelector('[data-planner-config]').textContent);
  } catch (e) {
    return;
  }

  var form = box.querySelector('[data-planner-form]');
  var range = form.querySelector('[data-area-range]');
  var areaOut = form.querySelector('[data-area-output]');
  var gantt = box.querySelector('[data-planner-gantt]');
  var scale = box.querySelector('[data-planner-scale]');
  var totalEl = box.querySelector('[data-planner-total]');
  var subEl = box.querySelector('[data-planner-sub]');
  var docsEl = box.querySelector('[data-planner-docs]');
  var waBtn = box.querySelector('[data-planner-wa]');
  var quoteBtn = box.querySelector('[data-planner-quote]');
  var stamp = {
    type: box.querySelector('[data-stamp-type]'),
    area: box.querySelector('[data-stamp-area]'),
    business: box.querySelector('[data-stamp-business]'),
    shift: box.querySelector('[data-stamp-shift]'),
  };
  var fmt = new Intl.NumberFormat('pt-BR');

  // Leitor de tela: avisa o resultado só quando a pessoa para de mexer.
  var live = doc.createElement('p');
  live.className = 'sr-only';
  live.setAttribute('aria-live', 'polite');
  box.appendChild(live);
  var liveTimer;

  function find(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0];
  }

  // A barra de área é logarítmica: tão fácil escolher 80 m² quanto 8.000 m².
  function niceArea(a) {
    if (a < 200) return Math.round(a / 10) * 10;
    if (a < 1000) return Math.round(a / 50) * 50;
    if (a < 5000) return Math.round(a / 100) * 100;
    return Math.round(a / 500) * 500;
  }
  function sliderToArea(v) {
    return niceArea(cfg.area.min * Math.pow(cfg.area.max / cfg.area.min, Number(v) / 1000));
  }
  function areaToSlider(a) {
    return Math.round((1000 * Math.log(a / cfg.area.min)) / Math.log(cfg.area.max / cfg.area.min));
  }
  range.value = String(areaToSlider(cfg.defaults.area));

  function readState() {
    var checked = function (name) {
      var el = form.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : '';
    };
    var disciplines = Array.prototype.slice
      .call(form.querySelectorAll('input[name="servicos"]:checked'))
      .map(function (el) {
        return el.value;
      });
    return {
      type: checked('tipo') || cfg.defaults.type,
      business: checked('negocio') || cfg.defaults.business,
      area: sliderToArea(range.value),
      open: checked('aberta') !== 'nao',
      disciplines: disciplines,
    };
  }

  function has(s, id) {
    return s.disciplines.indexOf(id) !== -1;
  }

  // ----- A conta -----
  function estimate(s) {
    var type = find(cfg.types, s.type);
    var biz = find(cfg.businesses, s.business);
    var chosen = cfg.disciplines.filter(function (d) {
      return has(s, d.id);
    });
    // Calibragem: reforma completa de supermercado de 1.200 m² com a loja aberta ≈ 11 semanas de
    // execução; loja de rua nova de 400 m² ≈ 10 semanas (somadas projeto e aprovações, 4 a 5 meses).
    var load = 0.6 + chosen.reduce(function (sum, d) {
      return sum + d.weight;
    }, 0);
    var exec = (1 + 2.1 * Math.log2(s.area / 100 + 1)) * type.factor * load * (1 + biz.extra) * (s.open ? 1.2 : 1);
    exec = Math.max(1, exec);

    var project = 1 + (s.area > 2000 ? 2 : s.area > 500 ? 1 : 0) + (type.id === 'nova' ? 1 : 0);
    var approvals = Math.round((type.approvals[0] + type.approvals[1]) / 2) + (biz.approvalsExtra || 0) + (has(s, 'incendio') ? 1 : 0);
    var mobilization = s.area > 1500 ? 1 : 0.5;
    var handover = 1 + (has(s, 'incendio') || type.id === 'nova' || type.id === 'ampliacao' ? 1 : 0);

    var rows = [];
    var t = 0;
    rows.push({ id: 'visita', title: 'Visita técnica', start: 0, end: 1 });
    rows.push({ id: 'projeto', title: 'Projeto e orçamento', start: 1, end: 1 + project });
    var apStart = 1 + project * 0.5;
    rows.push({ id: 'aprovacoes', title: 'Aprovações e ART', start: apStart, end: apStart + approvals });
    t = Math.max(1 + project, apStart + approvals);
    rows.push({ id: 'mobilizacao', title: 'Mobilização do canteiro', start: t, end: t + mobilization });
    t += mobilization;

    // Execução dividida pelas frentes escolhidas (ordem: demolição, estrutura, instalações, acabamentos).
    var groups = [
      { order: 0, title: 'Demolição', from: 0, to: 0.18 },
      { order: 1, title: 'Civil e estrutura', from: 0.08, to: 0.58 },
      { order: 2, title: 'Instalações', from: 0.3, to: 0.82 },
      { order: 3, title: 'Acabamentos', from: 0.55, to: 1 },
    ];
    var execRows = [];
    groups.forEach(function (g) {
      var items = chosen.filter(function (d) {
        return d.order === g.order;
      });
      if (!items.length) return;
      execRows.push({
        id: 'exec-' + g.order,
        title: g.title,
        detail: items
          .map(function (d) {
            return d.label;
          })
          .join(', '),
        start: t + exec * g.from,
        end: t + exec * g.to,
        exec: true,
      });
    });
    if (!execRows.length) execRows.push({ id: 'exec', title: 'Execução', start: t, end: t + exec, exec: true });
    rows = rows.concat(execRows);
    t += exec;
    rows.push({ id: 'entrega', title: has(s, 'incendio') || type.id === 'nova' ? 'Vistorias, AVCB e entrega' : 'Vistoria e entrega', start: t, end: t + handover });
    t += handover;

    var low = Math.max(2, Math.round(t - exec * 0.15));
    var high = Math.round(t + exec * 0.15);
    if (high <= low) high = low + 1;

    // Documentos que costumam entrar (depende de cidade, estado e imóvel).
    var docs = ['ART de projeto e de execução'];
    if (['nova', 'ampliacao', 'completa'].indexOf(type.id) !== -1) docs.push('Alvará de obra ou de reforma na prefeitura');
    if (biz.id === 'shopping') docs.push('Aprovação do projeto pelo shopping');
    if (has(s, 'incendio') || ['nova', 'ampliacao', 'adequacao'].indexOf(type.id) !== -1) docs.push('Projeto de incêndio e AVCB/CLCB');
    if (has(s, 'estrutura') || type.id === 'ampliacao') docs.push('Projeto e laudo estrutural');
    if (type.id === 'nova' || type.id === 'ampliacao') docs.push('Habite-se ao fim da obra');
    if (s.open) docs.push('Plano de etapas aprovado com a gerência da loja');
    docs.push('As built e manual da obra na entrega');

    return { type: type, biz: biz, rows: rows, total: t, low: low, high: high, docs: docs };
  }

  // ----- Desenho -----
  var rowEls = {};

  function render() {
    var s = readState();
    var r = estimate(s);
    areaOut.textContent = fmt.format(s.area) + ' m²';

    var span = Math.ceil(r.total);
    gantt.style.setProperty('--weeks', span);
    var keep = {};
    r.rows.forEach(function (row, i) {
      keep[row.id] = true;
      var li = rowEls[row.id];
      if (!li) {
        li = doc.createElement('li');
        li.className = 'sheet__row' + (row.exec ? ' sheet__row--exec' : '');
        li.innerHTML =
          '<span class="sheet__label"><strong></strong><small></small></span>' +
          '<span class="sheet__track"><span class="sheet__bar"><span class="sheet__dur"></span></span></span>' +
          '<span class="sr-only" data-sr></span>';
        rowEls[row.id] = li;
        li.style.setProperty('--left', '0%');
        li.style.setProperty('--width', '0%');
      }
      gantt.appendChild(li); // mantém a ordem
      li.querySelector('strong').textContent = row.title;
      li.querySelector('small').textContent = row.detail || '';
      var dur = row.end - row.start;
      li.querySelector('.sheet__dur').textContent = dur < 0.95 ? 'dias' : Math.round(dur) + ' sem.';
      li.querySelector('[data-sr]').textContent = ': da semana ' + (Math.floor(row.start) + 1) + ' à semana ' + Math.max(Math.floor(row.start) + 1, Math.ceil(row.end)) + '.';
      // Atualiza a posição no quadro seguinte, para a barra deslizar até o lugar novo.
      (function (el, left, width, delay) {
        window.requestAnimationFrame(function () {
          el.style.setProperty('--delay', delay + 'ms');
          el.style.setProperty('--left', left + '%');
          el.style.setProperty('--width', Math.max(width, 1.2) + '%');
        });
      })(li, (row.start / span) * 100, (dur / span) * 100, i * 40);
    });
    Object.keys(rowEls).forEach(function (id) {
      if (!keep[id]) {
        rowEls[id].remove();
        delete rowEls[id];
      }
    });

    // Régua de semanas
    var step = span <= 12 ? 1 : span <= 24 ? 2 : span <= 48 ? 4 : 8;
    var ticks = '';
    for (var w = 0; w <= span; w += step) ticks += '<span style="left:' + ((w / span) * 100).toFixed(2) + '%">' + (w === 0 ? 'S0' : 'S' + w) + '</span>';
    scale.innerHTML = ticks;

    var months = r.high / 4.3;
    totalEl.textContent = '≈ ' + r.low + ' a ' + r.high + ' semanas';
    subEl.textContent =
      (months >= 1.5 ? 'Cerca de ' + Math.round(r.low / 4.3) + ' a ' + Math.max(Math.round(r.low / 4.3) + 1, Math.round(months)) + ' meses, ' : '') +
      (s.open ? 'com a loja aberta (etapas e turno noturno).' : 'com a loja fechada durante a obra.');

    docsEl.innerHTML = r.docs
      .map(function (d) {
        return '<li>' + d.replace(/[&<>]/g, function (c) {
          return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c];
        }) + '</li>';
      })
      .join('');

    stamp.type.textContent = r.type.label;
    stamp.area.textContent = fmt.format(s.area) + ' m²';
    stamp.business.textContent = r.biz.label;
    stamp.shift.textContent = s.open ? 'Noturno' : 'Diurno';

    // Mensagem pronta para o WhatsApp e para o formulário
    var lines = [
      'Olá! Montei um plano no site da Provarejo:',
      '',
      'Obra: ' + r.type.label,
      'Negócio: ' + r.biz.label,
      'Área: ' + fmt.format(s.area) + ' m²',
      'Loja aberta durante a obra: ' + (s.open ? 'sim' : 'não'),
      'O que entra: ' +
        (s.disciplines.length
          ? cfg.disciplines
              .filter(function (d) {
                return has(s, d.id);
              })
              .map(function (d) {
                return d.label;
              })
              .join(', ')
          : 'a definir'),
      'Estimativa do planejador: ' + r.low + ' a ' + r.high + ' semanas',
      '',
      'Gostaria de agendar uma visita técnica.',
    ];
    var text = lines.join('\n');
    waBtn.href = 'https://wa.me/' + cfg.whatsapp + '?text=' + encodeURIComponent(text);
    var option = { nova: 'Construção de loja ou galpão', completa: 'Reforma ou retrofit', parcial: 'Reforma ou retrofit', ampliacao: has(s, 'estrutura') ? 'Estrutura metálica ou cobertura' : 'Construção de loja ou galpão', adequacao: 'Instalações, incêndio ou acessibilidade' }[r.type.id];
    if (r.biz.id === 'supermercado' && r.type.id !== 'adequacao') option = 'Obra de supermercado ou atacarejo';
    var basePath = quoteBtn.getAttribute('data-base') || quoteBtn.getAttribute('href').split('#')[0].split('?')[0];
    quoteBtn.setAttribute('data-base', basePath);
    quoteBtn.href = basePath + '?servico=' + encodeURIComponent(option) + '&plano=' + encodeURIComponent(text.replace(/^Olá! Montei um plano no site da Provarejo:\n\n/, 'Plano montado no site:\n')) + '#orcamento';

    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () {
      live.textContent = 'Cronograma estimado: ' + totalEl.textContent + '. ' + subEl.textContent;
    }, 700);
  }

  form.addEventListener('input', render);
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) {
    e.preventDefault();
  });
  box.classList.add('is-ready');
  render();
})();
