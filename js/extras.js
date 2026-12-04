// CheckMente — saída rápida e exercício de respiração
(function () {
  const $ = (id) => document.getElementById(id);

  // Saída rápida: botão ou tecla Esc três vezes seguidas
  const sair = () => window.location.replace('https://www.google.com.br');
  $('quickExit').addEventListener('click', sair);
  let esc = 0, escTimer;
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    esc += 1; clearTimeout(escTimer); escTimer = setTimeout(() => { esc = 0; }, 1000);
    if (esc >= 3) sair();
  });

  // Respiração guiada 4-4-6 (1 minuto). Sem movimento se "Reduzir animações" estiver ligado.
  const btn = $('breathBtn'), txt = $('breathText'), circle = $('breathCircle');
  const fases = [['Inspire pelo nariz', 4, 'in'], ['Segure o ar', 4, 'hold'], ['Solte devagar pela boca', 6, 'out']];
  let timer = null, fim = 0, i = 0;

  function parar(msg) {
    clearTimeout(timer); timer = null;
    circle.className = 'breath-circle';
    txt.textContent = msg || 'Toque em começar e acompanhe o ritmo.';
    btn.textContent = 'Começar';
  }
  function passo() {
    if (Date.now() >= fim) return parar('Muito bem. Se quiser, repita mais uma vez. 💜');
    const [rotulo, seg, cls] = fases[i % fases.length];
    txt.textContent = rotulo + '…';
    circle.className = 'breath-circle ' + cls;
    circle.style.setProperty('--dur', seg + 's');
    i += 1;
    timer = setTimeout(passo, seg * 1000);
  }
  btn.addEventListener('click', () => {
    if (timer) return parar();
    i = 0; fim = Date.now() + 60000; btn.textContent = 'Parar'; passo();
  });
})();
