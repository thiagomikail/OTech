// Só no `vite dev`: serve as funções de api/ (ia, gemini, perguntar) com os mesmos handlers da Vercel.
// Lê do .env.local as variáveis de servidor (nunca VITE_*, que iriam para o navegador).
import { loadEnv } from 'vite';

const FUNCOES = ['ia', 'gemini', 'perguntar', 'precos'];

export function ligar(server) {
  const env = loadEnv('development', process.cwd(), '');
  for (const k of ['IA_DATABASE_URL', 'IA_CODIGO', 'IA_ADMIN', 'GOOGLE_API_KEY']) if (env[k]) process.env[k] ??= env[k];
  for (const nome of FUNCOES) {
    server.middlewares.use(`/api/${nome}`, async (req, res) => {
      try {
        const mod = await server.ssrLoadModule(`/api/${nome}.ts`);
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
        const metodo = req.method ?? 'GET';
        const request = new Request(`http://${req.headers.host}/api/${nome}${req.url === '/' ? '' : req.url}`, {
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
}
