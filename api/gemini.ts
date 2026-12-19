/**
 * Gemini for the FMEA and PetriPLC pages, so the site's Google key never
 * reaches the browser. Before this, both pages called Google directly with
 * VITE_GOOGLE_API_KEY, which Vite inlines into the public JavaScript.
 *
 *   POST /api/gemini { app, prompt }                                 → { text, model }   (FMEA)
 *   POST /api/gemini { app, system, turns, schema?, temperature? }   → { text, model }   (PetriPLC)
 *
 * Not an open proxy: same-origin browsers only, the model list and output cap
 * are fixed here, bodies are capped, and each visitor and the whole site have
 * a per-minute and per-day ceiling. The real ceiling is the quota and budget
 * set on the key in Google Cloud.
 *
 * Errors carry a `tipo` the pages already understand: quota, auth, overloaded, bad-response.
 */

const API = 'https://generativelanguage.googleapis.com/v1beta/models';
export const MODELOS = ['gemini-flash-latest', 'gemini-3-flash-preview', 'gemini-2.5-flash'];
const APPS = ['fmea', 'petri'] as const;
const CORPO_MAX = 80_000;
const TOKENS_MAX = 8192;

export const maxDuration = 120;

type Turno = { role: 'user' | 'model'; text: string };
export type Pedido = {
  app: (typeof APPS)[number];
  system: string;
  turns: Turno[];
  schema?: object;
  temperature: number;
  maxOutputTokens: number;
};

/** Validates the body. Returns null when anything is off. */
export function lerPedido(bruto: unknown): Pedido | null {
  if (!bruto || typeof bruto !== 'object') return null;
  const b = bruto as Record<string, unknown>;
  if (!APPS.includes(b.app as Pedido['app'])) return null;
  const temperature = typeof b.temperature === 'number' ? Math.min(1, Math.max(0, b.temperature)) : 0.2;
  const maxOutputTokens = typeof b.maxOutputTokens === 'number' ? Math.min(TOKENS_MAX, Math.max(64, Math.round(b.maxOutputTokens))) : TOKENS_MAX;
  let turns: Turno[] = [];
  if (typeof b.prompt === 'string') turns = [{ role: 'user', text: b.prompt }];
  else if (Array.isArray(b.turns))
    turns = b.turns
      .filter((t): t is Turno => !!t && typeof t === 'object' && (t.role === 'user' || t.role === 'model') && typeof t.text === 'string')
      .slice(-40);
  if (!turns.length || !turns.some((t) => t.text.trim())) return null;
  const system = typeof b.system === 'string' ? b.system : '';
  const schema = b.schema && typeof b.schema === 'object' && !Array.isArray(b.schema) ? (b.schema as object) : undefined;
  return { app: b.app as Pedido['app'], system, turns, schema, temperature, maxOutputTokens };
}

// ── limits (in memory, per instance: they stop bursts, not a distributed attack)

const vistos = new Map<string, number[]>();
export function cabe(chave: string, porMinuto: number, porDia: number, agora = Date.now()) {
  const lista = (vistos.get(chave) ?? []).filter((t) => agora - t < 86_400_000);
  if (lista.filter((t) => agora - t < 60_000).length >= porMinuto || lista.length >= porDia) {
    vistos.set(chave, lista);
    return false;
  }
  lista.push(agora);
  vistos.set(chave, lista);
  if (vistos.size > 5000) vistos.delete(vistos.keys().next().value as string);
  return true;
}

const erro = (texto: string, status: number, tipo?: string) =>
  Response.json({ erro: texto, ...(tipo ? { tipo } : {}) }, { status, headers: { 'Cache-Control': 'no-store' } });

type Chamador = typeof fetch;

/** Tries each model in turn; one retry on overload. */
export async function chamarGemini(chave: string, p: Pedido, chamar: Chamador = fetch): Promise<Response> {
  let cota = false;
  let recusada = 0;
  let schema = p.schema;
  for (const modelo of MODELOS) {
    for (let tentativa = 1; tentativa <= 2; tentativa++) {
      let r: Response;
      try {
        r = await chamar(`${API}/${modelo}:generateContent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': chave },
          body: JSON.stringify({
            ...(p.system ? { systemInstruction: { parts: [{ text: p.system }] } } : {}),
            contents: p.turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
            generationConfig: {
              temperature: p.temperature,
              maxOutputTokens: p.maxOutputTokens,
              ...(schema ? { responseMimeType: 'application/json', responseSchema: schema } : {}),
            },
          }),
          signal: AbortSignal.timeout(55_000),
        });
      } catch {
        break;
      }
      if (r.ok) {
        const dados = (await r.json().catch(() => null)) as { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] } | null;
        const texto = (dados?.candidates?.[0]?.content?.parts ?? [])
          .filter((x) => !x.thought && typeof x.text === 'string')
          .map((x) => x.text)
          .join('');
        if (texto) return Response.json({ text: texto, model: modelo }, { headers: { 'Cache-Control': 'no-store' } });
        break;
      }
      const msg = ((await r.json().catch(() => null)) as { error?: { message?: string } } | null)?.error?.message ?? '';
      if (r.status === 400 && schema && /schema/i.test(msg)) {
        schema = undefined;
        continue;
      }
      if (r.status === 429) cota = true;
      if (r.status === 401 || r.status === 403 || (r.status === 400 && /api key/i.test(msg))) recusada++;
      if (r.status >= 500 && tentativa < 2) {
        await new Promise((ok) => setTimeout(ok, 1000));
        continue;
      }
      break;
    }
  }
  if (recusada === MODELOS.length) return erro('a chave do site foi recusada pelo Google', 502, 'auth');
  if (cota) return erro('a IA está sem cota agora; tente em alguns minutos', 503, 'quota');
  return erro('a IA não respondeu; tente de novo', 503, 'overloaded');
}

export function criarHandler(chamar: Chamador = fetch) {
  return async function POST(request: Request) {
    const url = new URL(request.url);
    const origem = request.headers.get('origin');
    if (!origem || origem !== url.origin) return erro('origem não permitida', 403);

    let pedido: Pedido | null;
    try {
      const bruto = await request.text();
      if (bruto.length > CORPO_MAX) return erro('envio grande demais', 413);
      pedido = lerPedido(JSON.parse(bruto));
    } catch {
      return erro('envio inválido', 400);
    }
    if (!pedido) return erro('envio inválido', 400);

    const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anon';
    if (!cabe(`ip:${ip}`, 8, 120) || !cabe('*', 60, 2000)) return erro('muitos pedidos seguidos; espere um minuto', 429, 'quota');

    const chave = (process.env.GOOGLE_API_KEY ?? '').trim();
    if (!chave) return erro('o site está sem chave do Google', 503, 'auth');
    return chamarGemini(chave, pedido, chamar);
  };
}

export const POST = criarHandler();
