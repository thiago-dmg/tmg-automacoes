interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  N8N_WEBHOOK_URL?: string;
  N8N_WEBHOOK_SECRET?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      if (!env.N8N_WEBHOOK_URL || !env.N8N_WEBHOOK_SECRET) {
        return Response.json(
          { ok: false, error: 'Envio ainda não configurado na Cloudflare.' },
          { status: 503 },
        );
      }

      const upstream = await fetch(env.N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'X-TMG-Webhook-Secret': env.N8N_WEBHOOK_SECRET,
        },
        body: await request.text(),
      });

      return new Response(await upstream.text(), {
        status: upstream.status,
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
