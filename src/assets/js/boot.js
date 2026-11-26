/* Provarejo — início imediato (carregado no <head>, antes de a página ser desenhada).
 *
 * Decide, antes do primeiro quadro, qual animação aparece:
 *   html.pl-on  → abertura (planta + carimbo + porta de enrolar), só na primeira página da visita;
 *   html.vt-in  → porta de enrolar subindo (quando se veio de outra página do site por um link).
 * Sem este arquivo, sem JavaScript ou com "reduzir movimento" ligado, nada disso aparece.
 */
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  if (window.top !== window.self) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  try {
    var store = window.sessionStorage;
    var vt = Number(store.getItem('provarejo-vt')) || 0;
    store.removeItem('provarejo-vt');
    if (vt && Date.now() - vt < 6000) root.classList.add('vt-in');
    else if (!store.getItem('provarejo-intro')) root.classList.add('pl-on');
    store.setItem('provarejo-intro', '1');
  } catch (e) {
    /* sem sessionStorage: sem abertura, para não repetir a animação a cada página */
  }
})();
