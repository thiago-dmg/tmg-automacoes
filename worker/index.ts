interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  N8N_WEBHOOK_URL?: string;
  N8N_WEBHOOK_SECRET?: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  profile?: string;
  message?: string;
  lgpdAccepted?: boolean;
  website?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method !== 'POST') {
        return jsonResponse({ ok: false, error: 'Método não permitido.' }, 405);
      }

      let payload: ContactPayload;
      try {
        payload = (await request.json()) as ContactPayload;
      } catch {
        return jsonResponse({ ok: false, error: 'Corpo da requisição inválido.' }, 400);
      }

      // Honeypot anti-spam: responde OK silenciosamente sem acionar o n8n
      if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
        return jsonResponse({ ok: true }, 200);
      }

      const name = (payload.name ?? '').trim();
      const email = (payload.email ?? '').trim();
      const message = (payload.message ?? '').trim();
      const profile = (payload.profile ?? 'outro').trim();
      const lgpdAccepted = payload.lgpdAccepted === true;

      if (name.length < 2 || !EMAIL_PATTERN.test(email) || message.length < 10 || !lgpdAccepted) {
        return jsonResponse({ ok: false, error: 'Preencha todos os campos obrigatórios.' }, 400);
      }

      if (!env.N8N_WEBHOOK_URL || !env.N8N_WEBHOOK_SECRET) {
        return jsonResponse(
          { ok: false, error: 'Integração de envio ainda não configurada no servidor.' },
          503,
        );
      }

      try {
        const upstream = await fetch(env.N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'X-TMG-Webhook-Secret': env.N8N_WEBHOOK_SECRET,
          },
          body: JSON.stringify({
            name,
            email,
            profile,
            message,
            lgpdAccepted,
            website: '',
          }),
        });

        if (!upstream.ok) {
          return jsonResponse(
            { ok: false, error: 'Não foi possível enviar sua mensagem agora. Tente novamente.' },
            502,
          );
        }

        return jsonResponse({ ok: true }, 200);
      } catch {
        return jsonResponse(
          { ok: false, error: 'Falha de comunicação ao enviar sua mensagem.' },
          502,
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
