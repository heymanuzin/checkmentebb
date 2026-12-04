// CheckMente — inicia o VLibras (fora do HTML para permitir CSP sem 'unsafe-inline')
// O painel só abre quando a pessoa toca no botão de Libras: aberturas automáticas são desfeitas.
const pequeno = window.matchMedia('(max-width: 768px)').matches;
new window.VLibras.Widget(pequeno ? { rootPath: 'https://vlibras.gov.br/app', position: 'BL' } : 'https://vlibras.gov.br/app');

(function () {
  let gesto = false, timer = null;
  const marcarGesto = (e) => {
    if (!e.target.closest || !e.target.closest('[vw]')) return;
    gesto = true; clearTimeout(timer); timer = setTimeout(() => { gesto = false; }, 1500);
  };
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((ev) => document.addEventListener(ev, marcarGesto, true));

  const root = document.querySelector('[vw]');
  if (!root) return;
  const fecharSeAutomatico = () => {
    const wrapper = root.querySelector('[vw-plugin-wrapper]');
    if (wrapper && wrapper.classList.contains('active') && !gesto) wrapper.classList.remove('active');
  };
  new MutationObserver(fecharSeAutomatico).observe(root, { attributes: true, attributeFilter: ['class'], subtree: true });
  fecharSeAutomatico();
})();
