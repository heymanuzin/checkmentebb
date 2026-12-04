// CheckMente — contas (Supabase Auth): criar conta, entrar, sair
(function () {
  const cfg = window.APP_CONFIG || {};
  let client = null;
  try { client = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY); } catch (e) {}
  const CM = (window.CM = { supabase: client, user: null });

  const $ = (id) => document.getElementById(id);
  const dlg = $('authDialog'), form = $('authForm'), errBox = $('authError'), submit = $('authSubmit');
  const NOME_RE = /^\p{L}[\p{L} '.-]{1,59}$/u;
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  let step = 'email', emailAtual = '', cooldown = 0;

  function setStep(s) {
    step = s;
    const code = s === 'code';
    $('authNomeRow').hidden = code;
    $('authCodeRow').hidden = !code;
    $('authEmail').readOnly = code;
    $('authTitle').textContent = code ? 'Código de verificação' : 'Entrar ou criar conta';
    submit.textContent = code ? 'Confirmar código' : 'Enviar código';
    $('authCodeHint').textContent = code ? 'Enviamos um código para ' + emailAtual + '. Olhe também o spam.' : '';
    errBox.textContent = '';
    if (code) $('authCode').focus();
  }
  function open() {
    form.reset(); emailAtual = '';
    setStep('email');
    if (!dlg.open) dlg.showModal();
    $('authEmail').focus();
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-auth-open]')) open(); });
  $('authClose').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('authChange').addEventListener('click', () => { $('authEmail').readOnly = false; setStep('email'); $('authEmail').focus(); });
  document.addEventListener('click', async (e) => {
    if (!e.target.closest('[data-anon]') || !client) return;
    const { error } = await client.auth.signInAnonymously();
    if (error) { const t = $('toast'); t.textContent = 'Não foi possível entrar de forma anônima agora.'; t.hidden = false; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 3500); }
    else if (dlg.open) dlg.close();
  });
  $('authLogout').addEventListener('click', () => client && client.auth.signOut());

  async function enviarCodigo(email, nome) {
    const { error } = await client.auth.signInWithOtp({ email, options: { shouldCreateUser: true, data: nome ? { nome } : undefined } });
    if (error) throw error;
  }
  function erroCodigo(err) {
    console.warn('[CheckMente] auth:', err && err.status, err && err.code, err && err.message);
    const c = ((err && err.code) || '') + ' ' + ((err && err.message) || '');
    if (/rate_limit|too many|security purposes/i.test(c)) return 'Muitos pedidos. Aguarde um minuto e tente de novo.';
    if (/email_address_invalid|invalid email/i.test(c)) return 'Esse e-mail não foi aceito. Confira se está certo.';
    if (/otp_expired|expired|invalid/i.test(c) && step === 'code') return 'Código incorreto ou expirado. Peça um novo.';
    return step === 'code' ? 'Código incorreto ou expirado. Peça um novo.' : 'Não foi possível enviar o código agora. Tente de novo.';
  }
  $('authResend').addEventListener('click', async () => {
    if (!client || Date.now() < cooldown) { errBox.textContent = 'Aguarde um pouquinho para pedir outro código.'; return; }
    cooldown = Date.now() + 60000;
    try { await enviarCodigo(emailAtual, ''); errBox.textContent = ''; $('authCodeHint').textContent = 'Novo código enviado para ' + emailAtual + '.'; }
    catch (err) { errBox.textContent = erroCodigo(err); }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.textContent = '';
    if ($('authSite').value) return; // honeypot: só robôs preenchem
    if (!client) { errBox.textContent = 'Serviço indisponível. Tente mais tarde.'; return; }
    submit.disabled = true;
    try {
      if (step === 'email') {
        const email = $('authEmail').value.trim().toLowerCase();
        const nome = $('authNome').value.normalize('NFKC').replace(/\s+/g, ' ').trim();
        if (!EMAIL_RE.test(email) || email.length > 120) return void (errBox.textContent = 'Digite um e-mail válido.');
        if (nome && !NOME_RE.test(nome)) return void (errBox.textContent = 'Use um nome com 2 a 60 letras (sem números ou símbolos).');
        await enviarCodigo(email, nome);
        emailAtual = email; cooldown = Date.now() + 60000;
        setStep('code');
      } else {
        const token = $('authCode').value.replace(/\s/g, '');
        if (!/^\d{6,10}$/.test(token)) return void (errBox.textContent = 'Digite o código numérico que chegou no seu e-mail.');
        const { error } = await client.auth.verifyOtp({ email: emailAtual, token, type: 'email' });
        if (error) throw error;
        dlg.close();
      }
    } catch (err) {
      errBox.textContent = erroCodigo(err);
    } finally {
      setTimeout(() => { submit.disabled = false; }, 1200);
    }
  });

  function render() {
    const u = CM.user;
    $('authGuest').hidden = !!u;
    $('authUser').hidden = !u;
    if (u) $('userName').textContent = u.is_anonymous ? 'Anônimo(a)' : (u.user_metadata && u.user_metadata.nome || u.email).split(' ')[0];
    document.dispatchEvent(new CustomEvent('checkmente:auth'));
  }

  if (client) {
    client.auth.getSession().then(({ data }) => { CM.user = data.session ? data.session.user : null; render(); });
    client.auth.onAuthStateChange((_e, session) => { CM.user = session ? session.user : null; render(); });
  } else render();
})();