// Só no `vite dev`: serve /api/ia com os handlers de api/ia.ts. Lê IA_* e GOOGLE_API_KEY do .env.local.
import { loadEnv } from 'vite';

export function ligar(server) {
  const env = loadEnv('development', process.cwd(), '');
  for (const k of ['IA_DATABASE_URL', 'IA_CODIGO', 'IA_ADMIN', 'GOOGLE_API_KEY']) if (env[k]) process.env[k] ??= env[k];
  server.middlewares.use('/api/ia', async (req, res) => {
    try {
      const mod = await server.ssrLoadModule('/api/ia.ts');
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const headers = new Headers();
      for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
      const metodo = req.method ?? 'GET';
      const request = new Request(`http://${req.headers.host}/api/ia`, {
        method: metodo,
        headers,
        body: metodo === 'GET' ? undefined : Buffer.concat(chunks).toString('utf8'),
      });
      const handler = mod[metodo];
      const resposta = handler ? await handler(request) : new Response('', { status: 405 });
      res.statusCode = resposta.status;
      resposta.headers.forEach((v, k) => res.setHeader(k, v));
      res.end(await resposta.text());
    } catch (e) {
      res.statusCode = 500;
      res.end(JSON.stringify({ erro: String(e) }));
    }
  });
}
