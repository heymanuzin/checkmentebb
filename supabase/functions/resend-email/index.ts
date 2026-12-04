// CheckMente — envia por e-mail (Resend) um desabafo ou mensagem de ajuda JÁ salvos no banco.
// Segredos (Supabase > Edge Functions > Secrets): RESEND_API_KEY, FROM_EMAIL, PSICOLOGA_EMAIL, CRIADORA_EMAIL
import { createClient } from 'npm:@supabase/supabase-js@2';

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};
const resp = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  try {
    const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data: { user } } = await admin.auth.getUser(jwt);
    if (!user) return resp(401, { error: 'não autenticado' });

    const { tabela, id } = await req.json();
    if (!['desabafos', 'mensagens'].includes(tabela) || !/^[0-9a-f-]{36}$/i.test(String(id))) return resp(400, { error: 'pedido inválido' });

    // "reserva" o envio: só envia uma vez, só do dono do registro
    let q = admin.from(tabela).update({ email_enviado_em: new Date().toISOString() })
      .eq('id', id).eq('user_id', user.id).is('email_enviado_em', null);
    if (tabela === 'desabafos') q = q.eq('enviado_email', true);
    const { data: r } = await q.select().maybeSingle();
    if (!r) return resp(409, { error: 'nada a enviar' });

    const ehDesabafo = tabela === 'desabafos';
    const para = Deno.env.get(ehDesabafo ? 'PSICOLOGA_EMAIL' : 'CRIADORA_EMAIL')!;
    const retorno = ehDesabafo ? r.contato : r.email;
    const texto = ehDesabafo
      ? `Nome: ${r.nome || 'anônimo(a)'}\nPerfil: ${r.perfil}\nTurma/Setor: ${r.turma || 'não informado'}\nE-mail para retorno: ${r.contato || 'não informado'}\n\nDesabafo:\n${r.texto}\n\n— Enviado pela plataforma CheckMente (IFPR)`
      : `Nome: ${r.nome || 'anônimo(a)'}\nE-mail para retorno: ${r.email || 'não informado'}\nAssunto: ${r.assunto}\n\nDescrição:\n${r.texto}\n\n— Enviado pela plataforma CheckMente (IFPR)`;

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: Deno.env.get('FROM_EMAIL') || 'CheckMente <onboarding@resend.dev>',
        to: [para],
        ...(retorno ? { reply_to: retorno } : {}),
        subject: ehDesabafo ? `[CheckMente] Desabafo de ${r.nome || 'anônimo(a)'}` : `[CheckMente] ${r.assunto}`,
        text: texto,
      }),
    });
    if (!res.ok) {
      await admin.from(tabela).update({ email_enviado_em: null }).eq('id', id); // libera nova tentativa
      return resp(502, { error: 'falha ao enviar' });
    }
    return resp(200, { ok: true });
  } catch (_e) {
    return resp(500, { error: 'erro interno' });
  }
});
