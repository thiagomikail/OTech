/**
 * /api/gemini with Google replaced by a fake: the site's key stays on the
 * server, foreign or missing origins are refused, the body is validated and
 * capped, the model chain falls through, errors carry a kind the pages read.
 *
 *   npm run test:gemini
 */
import { criarHandler, lerPedido, MODELOS } from '../../api/gemini';

let falhas = 0;
const ok = (cond: boolean, nome: string) => {
  console.log(`${cond ? '✓' : '✗'} ${nome}`);
  if (!cond) falhas++;
};

type Chamada = { url: string; headers: Headers; body: Record<string, unknown> };
let chamadas: Chamada[] = [];
let respostas: Response[] = [];
const falso = (async (url: string, init: RequestInit) => {
  chamadas.push({ url, headers: new Headers(init.headers), body: JSON.parse(String(init.body)) });
  return respostas.shift() ?? new Response('{"error":{"message":"busy"}}', { status: 503 });
}) as typeof fetch;
const resposta = (text: string) => new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] }), { status: 200 });

const POST = criarHandler(falso);
const ORIGEM = 'https://otech.test';
let ip = 0;
const req = (corpo: unknown, headers: Record<string, string> = {}) =>
  POST(
    new Request(`${ORIGEM}/api/gemini`, {
      method: 'POST',
      headers: { origin: ORIGEM, 'x-real-ip': `10.0.0.${++ip}`, ...headers },
      body: typeof corpo === 'string' ? corpo : JSON.stringify(corpo),
    }),
  );

process.env.GOOGLE_API_KEY = 'chave-do-servidor';

// validation
ok(lerPedido({ app: 'fmea', prompt: 'oi' })?.turns[0].text === 'oi', 'pedido: an FMEA prompt becomes one user turn');
ok(lerPedido({ app: 'outro', prompt: 'oi' }) === null, 'pedido: unknown app is refused');
ok(lerPedido({ app: 'petri', turns: [{ role: 'system', text: 'x' }] }) === null, 'pedido: only user/model turns');
ok(lerPedido({ app: 'fmea', prompt: 'oi', maxOutputTokens: 999999 })?.maxOutputTokens === 8192, 'pedido: output is capped');

// guards
ok((await req({ app: 'fmea', prompt: 'oi' }, { origin: 'https://evil.example' })).status === 403, 'POST: foreign origin is 403');
ok(
  (await POST(new Request(`${ORIGEM}/api/gemini`, { method: 'POST', body: JSON.stringify({ app: 'fmea', prompt: 'oi' }) }))).status === 403,
  'POST: no origin (curl, scripts) is 403',
);
ok((await req('x'.repeat(90_000))).status === 413, 'POST: body over the cap is 413');
ok((await req({ app: 'fmea' })).status === 400, 'POST: nothing to ask is 400');

// success: the key goes in the header to Google, never back to the page
chamadas = [];
respostas = [resposta('["a","b","c"]')];
const r1 = await req({ app: 'fmea', prompt: 'falhas de uma bomba' });
const j1 = (await r1.json()) as { text: string; model: string };
ok(r1.status === 200 && j1.text === '["a","b","c"]' && j1.model === MODELOS[0], 'POST: returns the text and the model');
ok(chamadas[0].headers.get('x-goog-api-key') === 'chave-do-servidor' && !chamadas[0].url.includes('key='), 'POST: key travels in a header, not the URL');
ok(!JSON.stringify(j1).includes('chave-do-servidor'), 'POST: the key never comes back to the page');

// schema refused by an older model: retried without it
chamadas = [];
respostas = [new Response('{"error":{"message":"Invalid responseSchema"}}', { status: 400 }), resposta('{"reply":"ok"}')];
const r2 = await req({ app: 'petri', system: 's', turns: [{ role: 'user', text: 'prensa' }], schema: { type: 'OBJECT' } });
ok(r2.status === 200 && chamadas.length === 2 && !('responseSchema' in (chamadas[1].body.generationConfig as object)), 'POST: a refused schema is dropped and retried');

// errors keep their kind
respostas = MODELOS.map(() => new Response('{"error":{"message":"quota"}}', { status: 429 }));
const r3 = await req({ app: 'fmea', prompt: 'oi' });
ok(r3.status === 503 && ((await r3.json()) as { tipo: string }).tipo === 'quota', 'POST: out of quota is tipo quota');
respostas = MODELOS.map(() => new Response('{"error":{"message":"API key not valid"}}', { status: 400 }));
const r4 = await req({ app: 'fmea', prompt: 'oi' });
ok(((await r4.json()) as { tipo: string }).tipo === 'auth', 'POST: a rejected key is tipo auth');

// limits
respostas = [];
const seguidas: number[] = [];
for (let i = 0; i < 9; i++) seguidas.push((await req({ app: 'fmea', prompt: 'oi' }, { 'x-real-ip': '10.9.9.9' })).status);
ok(seguidas.at(-1) === 429, `POST: eight a minute per visitor (${seguidas.join()})`);

delete process.env.GOOGLE_API_KEY;
ok((await req({ app: 'fmea', prompt: 'oi' })).status === 503, 'POST: no key on the server is 503, not a crash');

console.log(falhas ? `\n${falhas} failure(s).` : '\n/api/gemini behaves.');
process.exit(falhas ? 1 : 0);
