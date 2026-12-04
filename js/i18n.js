// CheckMente — idiomas (pt-BR, en, es, fr). Textos em português são a base;
// para adicionar outro idioma: inclua um código em LANGS e uma coluna nova em cada linha de ROWS.
(function () {
  const LANGS = ['pt', 'en', 'es', 'fr'];
  const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr' };
  // [pt, en, es, fr]
  const ROWS = [
[`Entrar ou criar conta`,`Log in or sign up`,`Entrar o crear cuenta`,`Se connecter ou créer un compte`],
[`Nome (só no primeiro acesso)`,`Name (first time only)`,`Nombre (solo la primera vez)`,`Nom (première connexion seulement)`],
[`Código de verificação`,`Verification code`,`Código de verificación`,`Code de vérification`],
[`Enviar código`,`Send code`,`Enviar código`,`Envoyer le code`],
[`Confirmar código`,`Confirm code`,`Confirmar código`,`Confirmer le code`],
[`Reenviar código`,`Resend code`,`Reenviar código`,`Renvoyer le code`],
[`Trocar e-mail`,`Change email`,`Cambiar correo`,`Changer d'e-mail`],
[`Digite o código numérico que chegou no seu e-mail.`,`Enter the numeric code sent to your email.`,`Escribe el código numérico que llegó a tu correo.`,`Saisissez le code numérique reçu par e-mail.`],
[`Código incorreto ou expirado. Peça um novo.`,`Wrong or expired code. Request a new one.`,`Código incorrecto o vencido. Pide uno nuevo.`,`Code incorrect ou expiré. Demandez-en un nouveau.`],
[`Muitos pedidos. Aguarde um minuto e tente de novo.`,`Too many requests. Wait a minute and try again.`,`Demasiadas solicitudes. Espera un minuto e inténtalo de nuevo.`,`Trop de demandes. Attendez une minute et réessayez.`],
[`Início`,`Home`,`Inicio`,`Accueil`],
[`Saiba mais`,`About`,`Saber más`,`En savoir plus`],
[`Desabafar`,`Talk it out`,`Desahogarse`,`S'exprimer`],
[`Check-in emocional`,`Mood check-in`,`Chequeo emocional`,`Bilan émotionnel`],
[`Apoio urgente`,`Urgent help`,`Ayuda urgente`,`Aide urgente`],
[`Ajuda`,`Support`,`Ayuda`,`Aide`],
[`Anônimo`,`Anonymous`,`Anónimo`,`Anonyme`],
[`Entrar`,`Log in`,`Entrar`,`Se connecter`],
[`Criar conta`,`Sign up`,`Crear cuenta`,`Créer un compte`],
[`Sair`,`Log out`,`Salir`,`Déconnexion`],
[`Pular para o conteúdo`,`Skip to content`,`Saltar al contenido`,`Aller au contenu`],
[`Sair rápido ✕`,`Quick exit ✕`,`Salida rápida ✕`,`Sortie rapide ✕`],
[`IFPR · bem-estar da comunidade escolar`,`IFPR · wellbeing of the school community`,`IFPR · bienestar de la comunidad escolar`,`IFPR · bien-être de la communauté scolaire`],
[`Antes de checar a matéria,`,`Before checking your coursework,`,`Antes de revisar la materia,`,`Avant de réviser vos cours,`],
[`cheque a mente.`,`check your mind.`,`revisa tu mente.`,`vérifiez votre esprit.`],
[`O CheckMente é um espaço para alunos, professores e servidores respirarem. Fale sobre o que está sentindo, meça seu emocional em segundos e, se precisar, leve isso a uma psicóloga do IFPR.`,`CheckMente is a space for students, teachers and staff to breathe. Talk about how you feel, check your emotional state in seconds and, if you need to, take it to an IFPR psychologist.`,`CheckMente es un espacio para que estudiantes, profesores y funcionarios respiren. Habla de lo que sientes, mide tu estado emocional en segundos y, si lo necesitas, llévalo a una psicóloga del IFPR.`,`CheckMente est un espace pour que élèves, enseignants et personnel puissent respirer. Parlez de ce que vous ressentez, mesurez votre état émotionnel en quelques secondes et, si besoin, parlez-en à une psychologue de l'IFPR.`],
[`Quero desabafar`,`I want to talk`,`Quiero desahogarme`,`Je veux m'exprimer`],
[`Fazer check-in emocional`,`Do a mood check-in`,`Hacer chequeo emocional`,`Faire un bilan émotionnel`],
[`Preciso de ajuda agora`,`I need help now`,`Necesito ayuda ahora`,`J'ai besoin d'aide maintenant`],
[`Fale, estamos ouvindo`,`Speak up, we are listening`,`Habla, te estamos escuchando`,`Parlez, nous écoutons`],
[`Preencha com calma. Se preferir, você pode enviar seu desabafo por e-mail diretamente para a psicóloga do IFPR.`,`Take your time. If you prefer, you can email what you write directly to the IFPR psychologist.`,`Hazlo con calma. Si prefieres, puedes enviar tu desahogo por correo directamente a la psicóloga del IFPR.`,`Prenez votre temps. Si vous préférez, vous pouvez envoyer votre message par e-mail directement à la psychologue de l'IFPR.`],
[`Você não precisa se identificar.`,`You don't have to identify yourself.`,`No necesitas identificarte.`,`Vous n'avez pas besoin de vous identifier.`],
[`Entre de forma anônima (sem nome e sem e-mail) ou crie uma conta para guardar seu histórico.`,`Continue anonymously (no name, no email) or create an account to keep your history.`,`Entra de forma anónima (sin nombre ni correo) o crea una cuenta para guardar tu historial.`,`Continuez de façon anonyme (sans nom ni e-mail) ou créez un compte pour garder votre historique.`],
[`Continuar anônimo(a)`,`Continue anonymously`,`Continuar de forma anónima`,`Continuer anonymement`],
[`Nome (opcional)`,`Name (optional)`,`Nombre (opcional)`,`Nom (facultatif)`],
[`Você é`,`You are`,`Eres`,`Vous êtes`],
[`Selecione`,`Select`,`Selecciona`,`Sélectionnez`],
[`Prefiro não informar (anônimo)`,`Prefer not to say (anonymous)`,`Prefiero no decirlo (anónimo)`,`Je préfère ne pas le dire (anonyme)`],
[`Aluno(a)`,`Student`,`Estudiante`,`Élève / étudiant(e)`],
[`Professor(a)`,`Teacher`,`Profesor(a)`,`Enseignant(e)`],
[`Servidor(a) / Técnico(a)`,`Staff / Technician`,`Funcionario(a) / Técnico(a)`,`Personnel / Technicien(ne)`],
[`Turma / Setor`,`Class / Department`,`Grupo / Sector`,`Classe / Service`],
[`E-mail para retorno (opcional)`,`Email for reply (optional)`,`Correo para respuesta (opcional)`,`E-mail de réponse (facultatif)`],
[`O que você quer desabafar?`,`What do you want to talk about?`,`¿De qué quieres desahogarte?`,`De quoi voulez-vous parler ?`],
[`Enviar este desabafo por e-mail para a psicóloga do IFPR`,`Email this message to the IFPR psychologist`,`Enviar este desahogo por correo a la psicóloga del IFPR`,`Envoyer ce message par e-mail à la psychologue de l'IFPR`],
[`Atenção: a psicóloga só vai ver o que você preencher aqui. Para continuar anônimo(a), deixe nome, turma e e-mail em branco.`,`Note: the psychologist will only see what you fill in here. To stay anonymous, leave name, class and email blank.`,`Atención: la psicóloga solo verá lo que rellenes aquí. Para seguir anónimo(a), deja nombre, grupo y correo en blanco.`,`Attention : la psychologue ne verra que ce que vous remplissez ici. Pour rester anonyme, laissez nom, classe et e-mail vides.`],
[`Enviar desabafo`,`Send`,`Enviar`,`Envoyer`],
[`Seu desabafo é salvo de forma privada e só você vê o histórico. O app de e-mail só abre se você marcar a opção acima.`,`Your message is saved privately and only you can see your history. Your email app only opens if you tick the option above.`,`Tu desahogo se guarda de forma privada y solo tú ves el historial. La app de correo solo se abre si marcas la opción de arriba.`,`Votre message est enregistré en privé et vous seul voyez l'historique. L'application e-mail ne s'ouvre que si vous cochez l'option ci-dessus.`],
[`Modo anônimo: nome, turma e e-mail não são enviados nem guardados. Se marcar o envio, a psicóloga recebe só o texto.`,`Anonymous mode: name, class and email are not sent or saved. If you tick the email option, the psychologist receives only the text.`,`Modo anónimo: nombre, grupo y correo no se envían ni se guardan. Si marcas el envío, la psicóloga recibe solo el texto.`,`Mode anonyme : nom, classe et e-mail ne sont ni envoyés ni conservés. Si vous cochez l'envoi, la psychologue ne reçoit que le texte.`],
[`Seus desabafos registrados`,`Your saved messages`,`Tus desahogos guardados`,`Vos messages enregistrés`],
[`Nenhum desabafo registrado ainda. Fique à vontade para escrever. 💜`,`Nothing saved yet. Feel free to write. 💜`,`Aún no hay nada guardado. Escribe con libertad. 💜`,`Rien d'enregistré pour l'instant. Écrivez librement. 💜`],
[`Pode deixar em branco`,`You can leave this blank`,`Puedes dejarlo en blanco`,`Vous pouvez laisser vide`],
[`Ex: 3º ano Info, Coordenação...`,`E.g. 3rd year IT, Coordination...`,`Ej.: 3.º año Info, Coordinación...`,`Ex. : 3e année Info, Coordination...`],
[`Pode escrever livremente. Aqui não tem certo ou errado.`,`Write freely. There is no right or wrong here.`,`Escribe con libertad. Aquí no hay bien ni mal.`,`Écrivez librement. Il n'y a ni bon ni mauvais ici.`],
[`Como você está, de verdade?`,`How are you, really?`,`¿Cómo estás, de verdad?`,`Comment allez-vous, vraiment ?`],
[`Escolha o que mais combina com o seu momento agora.`,`Pick what best fits how you feel right now.`,`Elige lo que mejor encaja con tu momento actual.`,`Choisissez ce qui correspond le mieux à votre moment présent.`],
[`Ótimo`,`Great`,`Genial`,`Très bien`],[`Bem`,`Good`,`Bien`,`Bien`],[`Neutro`,`Neutral`,`Neutral`,`Neutre`],
[`Cansado`,`Tired`,`Cansado`,`Fatigué`],[`Ansioso`,`Anxious`,`Ansioso`,`Anxieux`],[`Triste`,`Sad`,`Triste`,`Triste`],
[`Intensidade desse sentimento hoje`,`Intensity of this feeling today`,`Intensidad de este sentimiento hoy`,`Intensité de ce sentiment aujourd'hui`],
[`Leve`,`Mild`,`Leve`,`Léger`],[`Moderado`,`Moderate`,`Moderado`,`Modéré`],[`Forte`,`Strong`,`Fuerte`,`Fort`],
[`Registrado:`,`Saved:`,`Registrado:`,`Enregistré :`],
[`Quer desabafar sobre isso?`,`Want to talk about it?`,`¿Quieres hablar de eso?`,`Envie d'en parler ?`],
[`Seus check-ins registrados`,`Your saved check-ins`,`Tus chequeos guardados`,`Vos bilans enregistrés`],
[`Nenhum check-in registrado ainda. Escolha um humor acima! 💜`,`No check-ins yet. Pick a mood above! 💜`,`Aún no hay chequeos. ¡Elige un estado de ánimo arriba! 💜`,`Aucun bilan pour l'instant. Choisissez une humeur ci-dessus ! 💜`],
[`Precisa de ajuda agora?`,`Need help right now?`,`¿Necesitas ayuda ahora?`,`Besoin d'aide maintenant ?`],
[`Se você está em sofrimento intenso ou pensando em se machucar, não espere. Ligue agora: é gratuito e sigiloso.`,`If you are in intense distress or thinking of hurting yourself, don't wait. Call now: it is free and confidential.`,`Si sufres mucho o piensas en hacerte daño, no esperes. Llama ahora: es gratuito y confidencial.`,`Si vous souffrez intensément ou pensez à vous faire du mal, n'attendez pas. Appelez maintenant : c'est gratuit et confidentiel.`],
[`CVV · apoio emocional, 24h, gratuito`,`CVV · emotional support, 24h, free`,`CVV · apoyo emocional, 24h, gratuito`,`CVV · soutien émotionnel, 24h/24, gratuit`],
[`SAMU · emergência médica`,`SAMU · medical emergency`,`SAMU · emergencia médica`,`SAMU · urgence médicale`],
[`Polícia · risco imediato`,`Police · immediate danger`,`Policía · riesgo inmediato`,`Police · danger immédiat`],
[`Direitos humanos · violência contra crianças e adolescentes`,`Human rights · violence against children and teens`,`Derechos humanos · violencia contra niños y adolescentes`,`Droits humains · violence contre enfants et adolescents`],
[`Você também pode procurar o CAPS da sua cidade ou a UBS mais próxima, e a psicóloga do IFPR no seu câmpus.`,`You can also look for the CAPS (public mental health centre) in your city, the nearest UBS (health clinic), and the IFPR psychologist on your campus.`,`También puedes buscar el CAPS (centro de salud mental) de tu ciudad, la UBS (centro de salud) más cercana y a la psicóloga del IFPR en tu campus.`,`Vous pouvez aussi chercher le CAPS (centre de santé mentale) de votre ville, l'UBS (centre de santé) la plus proche et la psychologue de l'IFPR sur votre campus.`],
[`Respire comigo por 1 minuto`,`Breathe with me for 1 minute`,`Respira conmigo 1 minuto`,`Respirez avec moi 1 minute`],
[`Toque em começar e acompanhe o ritmo.`,`Tap start and follow the rhythm.`,`Toca en empezar y sigue el ritmo.`,`Appuyez sur commencer et suivez le rythme.`],
[`Começar`,`Start`,`Empezar`,`Commencer`],[`Parar`,`Stop`,`Parar`,`Arrêter`],
[`Inspire pelo nariz…`,`Breathe in through your nose…`,`Inhala por la nariz…`,`Inspirez par le nez…`],
[`Segure o ar…`,`Hold your breath…`,`Mantén el aire…`,`Retenez votre souffle…`],
[`Solte devagar pela boca…`,`Breathe out slowly through your mouth…`,`Exhala despacio por la boca…`,`Expirez doucement par la bouche…`],
[`Muito bem. Se quiser, repita mais uma vez. 💜`,`Well done. Repeat once more if you like. 💜`,`Muy bien. Si quieres, repite una vez más. 💜`,`Très bien. Répétez une fois de plus si vous voulez. 💜`],
[`Encontrou algum problema no site?`,`Found a problem with the site?`,`¿Encontraste algún problema en el sitio?`,`Un problème sur le site ?`],
[`Enviar mensagem`,`Send message`,`Enviar mensaje`,`Envoyer le message`],
[`Nome`,`Name`,`Nombre`,`Nom`],[`E-mail`,`Email`,`Correo`,`E-mail`],[`Senha`,`Password`,`Contraseña`,`Mot de passe`],
[`Repita a senha`,`Repeat password`,`Repite la contraseña`,`Répétez le mot de passe`],
[`Mínimo de 8 caracteres, com letras e números.`,`At least 8 characters, with letters and numbers.`,`Mínimo 8 caracteres, con letras y números.`,`Au moins 8 caractères, avec lettres et chiffres.`],
[`Ainda não tem conta?`,`No account yet?`,`¿Aún no tienes cuenta?`,`Pas encore de compte ?`],
[`Já tem conta?`,`Have an account?`,`¿Ya tienes cuenta?`,`Déjà un compte ?`],
[`Continuar anônimo(a), sem nome e sem e-mail`,`Continue anonymously, no name, no email`,`Continuar anónimo(a), sin nombre ni correo`,`Continuer anonymement, sans nom ni e-mail`],
[`E-mail ou senha incorretos.`,`Wrong email or password.`,`Correo o contraseña incorrectos.`,`E-mail ou mot de passe incorrect.`],
[`Digite um e-mail válido.`,`Enter a valid email.`,`Escribe un correo válido.`,`Saisissez un e-mail valide.`],
[`Acessibilidade`,`Accessibility`,`Accesibilidad`,`Accessibilité`],
[`Tamanho do texto`,`Text size`,`Tamaño del texto`,`Taille du texte`],
[`Alto contraste`,`High contrast`,`Alto contraste`,`Contraste élevé`],
[`Reduzir animações`,`Reduce motion`,`Reducir animaciones`,`Réduire les animations`],
[`Espaçamento maior entre linhas`,`Larger line spacing`,`Más espacio entre líneas`,`Interligne plus grand`],
[`Destacar links sublinhados`,`Underline links`,`Subrayar enlaces`,`Souligner les liens`],
[`Fonte de leitura simplificada`,`Simplified reading font`,`Fuente de lectura simplificada`,`Police de lecture simplifiée`],
[`Restaurar padrão`,`Reset to default`,`Restablecer`,`Réinitialiser`],
[`Entre na sua conta para continuar.`,`Log in to continue.`,`Entra en tu cuenta para continuar.`,`Connectez-vous pour continuer.`],
[`Calma! Aguarde alguns segundos para enviar de novo.`,`Easy! Wait a few seconds before sending again.`,`¡Calma! Espera unos segundos para enviar de nuevo.`,`Doucement ! Attendez quelques secondes avant de renvoyer.`],
[`Escolha uma opção em "Você é".`,`Choose an option under "You are".`,`Elige una opción en "Eres".`,`Choisissez une option dans « Vous êtes ».`],
[`Escreva um pouco mais sobre o que você sente (mínimo de 10 caracteres).`,`Write a little more about how you feel (minimum 10 characters).`,`Escribe un poco más sobre lo que sientes (mínimo 10 caracteres).`,`Écrivez un peu plus sur ce que vous ressentez (10 caractères minimum).`],
[`Não foi possível salvar agora. Tente de novo em instantes.`,`Couldn't save right now. Please try again shortly.`,`No se pudo guardar ahora. Inténtalo de nuevo en un momento.`,`Impossible d'enregistrer pour le moment. Réessayez dans un instant.`],
[`Desabafo salvo. Obrigado por compartilhar. 💜`,`Saved. Thank you for sharing. 💜`,`Guardado. Gracias por compartir. 💜`,`Enregistré. Merci d'avoir partagé. 💜`],
[`Desabafo enviado para a psicóloga do IFPR e salvo no seu histórico. 💜`,`Sent to the IFPR psychologist and saved in your history. 💜`,`Enviado a la psicóloga del IFPR y guardado en tu historial. 💜`,`Envoyé à la psychologue de l'IFPR et enregistré dans votre historique. 💜`],
[`Salvo, mas o envio por e-mail falhou. Tente de novo mais tarde.`,`Saved, but sending the email failed. Please try again later.`,`Guardado, pero falló el envío por correo. Inténtalo más tarde.`,`Enregistré, mais l'envoi par e-mail a échoué. Réessayez plus tard.`],
[`Não foi possível salvar este check-in agora.`,`Couldn't save this check-in right now.`,`No se pudo guardar este chequeo ahora.`,`Impossible d'enregistrer ce bilan pour le moment.`],
[`Que bom! Aproveite esse momento e, se puder, compartilhe essa energia com alguém.`,`Great! Enjoy the moment and, if you can, share that energy with someone.`,`¡Qué bien! Disfruta este momento y, si puedes, comparte esa energía con alguien.`,`Super ! Profitez de ce moment et, si possible, partagez cette énergie.`],
[`Legal ver você bem. Continue cuidando do que te faz bem.`,`Nice to see you doing well. Keep caring for what is good for you.`,`Qué bueno verte bien. Sigue cuidando lo que te hace bien.`,`Content de vous voir bien. Continuez à prendre soin de ce qui vous fait du bien.`],
[`Dias neutros também fazem parte. Sem pressa para sentir nada além disso.`,`Neutral days are part of life too. No rush to feel anything else.`,`Los días neutrales también cuentan. Sin prisa por sentir otra cosa.`,`Les jours neutres font aussi partie de la vie. Pas de hâte de ressentir autre chose.`],
[`Talvez seja hora de descansar um pouco mais. Seu corpo está pedindo isso.`,`Maybe it's time to rest a bit more. Your body is asking for it.`,`Quizá sea hora de descansar más. Tu cuerpo lo está pidiendo.`,`Il est peut-être temps de vous reposer davantage. Votre corps le demande.`],
[`Respire fundo. Se a ansiedade estiver forte, considere desabafar ou buscar a psicóloga do IFPR.`,`Breathe deeply. If the anxiety is strong, consider talking it out or reaching the IFPR psychologist.`,`Respira hondo. Si la ansiedad es fuerte, considera desahogarte o buscar a la psicóloga del IFPR.`,`Respirez profondément. Si l'anxiété est forte, parlez-en ou contactez la psychologue de l'IFPR.`],
[`Sentir tristeza não é fraqueza. Se quiser conversar, estamos aqui. Se estiver muito pesado, ligue 188 (CVV, 24h, gratuito).`,`Feeling sad is not weakness. If you want to talk, we are here. If it feels too heavy, call 188 (CVV, 24h, free; Portuguese only).`,`Sentir tristeza no es debilidad. Si quieres hablar, aquí estamos. Si pesa demasiado, llama al 188 (CVV, 24h, gratuito; en portugués).`,`Ressentir de la tristesse n'est pas une faiblesse. Si vous voulez parler, nous sommes là. Si c'est trop lourd, appelez le 188 (CVV, 24h/24, gratuit ; en portugais).`],
  ];
  const D = {};
  ROWS.forEach((r) => { D[r[0]] = r; });
  const ATTRS = ['placeholder', 'aria-label', 'title', 'alt'];
  const origText = new WeakMap(), origAttr = new WeakMap();
  let lang = 'pt';
  const norm = (s) => s.replace(/\s+/g, ' ').trim();
  function tr(s) {
    const row = D[norm(s)];
    const col = LANGS.indexOf(lang);
    if (!row || col < 1 || !row[col]) return s;
    return s.match(/^\s*/)[0] + row[col] + s.match(/\s*$/)[0];
  }
  function node(n) {
    if (n.nodeType === 3) {
      if (!origText.has(n)) origText.set(n, n.nodeValue);
      const v = lang === 'pt' ? origText.get(n) : tr(origText.get(n));
      if (n.nodeValue !== v) n.nodeValue = v;
    } else if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.tagName)) {
      if (n.closest && n.closest('#langSelect,[vw]')) return;
      const m = origAttr.get(n) || {};
      ATTRS.forEach((a) => {
        if (!n.hasAttribute(a)) return;
        if (!(a in m)) m[a] = n.getAttribute(a);
        const v = lang === 'pt' ? m[a] : tr(m[a]);
        if (n.getAttribute(a) !== v) n.setAttribute(a, v);
      });
      origAttr.set(n, m);
      n.childNodes.forEach(node);
    }
  }
  const obs = new MutationObserver((recs) => {
    obs.disconnect();
    recs.forEach((r) => {
      if (r.type === 'characterData') { origText.set(r.target, r.target.nodeValue); node(r.target); }
      else r.addedNodes.forEach(node);
    });
    watch();
  });
  const watch = () => obs.observe(document.body, { childList: true, characterData: true, subtree: true });

  function setLang(l) {
    lang = LANGS.includes(l) ? l : 'pt';
    document.documentElement.lang = HTML_LANG[lang];
    try { localStorage.setItem('checkmente-lang', lang); } catch (e) {}
    obs.disconnect();
    node(document.body);
    document.title = lang === 'pt' ? 'CheckMente — Saúde mental IFPR' : 'CheckMente — IFPR mental health';
    watch();
    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;
  }
  const sel = document.getElementById('langSelect');
  sel.addEventListener('change', () => setLang(sel.value));
  let saved = null;
  try { saved = localStorage.getItem('checkmente-lang'); } catch (e) {}
  if (!saved) { const nav = (navigator.language || 'pt').slice(0, 2); saved = LANGS.includes(nav) ? nav : 'pt'; }
  setLang(saved);
})();
