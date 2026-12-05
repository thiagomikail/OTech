/**
 * api/gemini.ts — the function that holds the site's Google key — with the
 * FMEA and PetriPLC clients talking to it, and Google stubbed.
 *
 * It checks that the key never leaves the server, that the function is not an
 * open proxy (fixed FMEA prompts, PetriPLC's own prompt and schema by hash,
 * only the apps' models, size caps, limits), and that Google's errors come
 * back in a shape the browser's retry logic understands, without Google's
 * text (which can carry the project number).
 *
 *   npm run test:gemini
 */
import { MODELS, PETRI_SCHEMA_SHA256, PETRI_SYSTEM_SHA256, POST, sha256 } from '../../api/gemini';
import { generateJson, LlmError, MODEL_CHAIN as PETRI_CHAIN } from '../../src/petri/llm/gemini';
import { RESPONSE_SCHEMA, SYSTEM_PROMPT } from '../../src/petri/llm/prompt';
import { extractFMEARowsFromText, MODEL_CHAIN as FMEA_CHAIN, suggestFailureModes } from '../../src/utils/llm';

let failures = 0;
const ok = (c: boolean, m: string) => {
  console.log(`${c ? '✓' : '✗'} ${m}`);
  if (!c) failures++;
};
console.log = ((log) => (...a: unknown[]) => (String(a[0]).startsWith('[OT Workbench LLM]') ? undefined : log(...a)))(console.log);
console.error = () => undefined; // the function logs Google's reasons; not needed here

// ── the contract with src/
ok(PETRI_SYSTEM_SHA256 === (await sha256(SYSTEM_PROMPT)), 'petri: the function knows the current SYSTEM_PROMPT (else update PETRI_SYSTEM_SHA256)');
ok(PETRI_SCHEMA_SHA256 === (await sha256(JSON.stringify(RESPONSE_SCHEMA))), 'petri: and the current RESPONSE_SCHEMA (else update PETRI_SCHEMA_SHA256)');
ok(FMEA_CHAIN.every((m) => (MODELS.fmea as readonly string[]).includes(m)), 'fmea: every model the page tries is allowed');
ok(PETRI_CHAIN.every((m) => (MODELS.petri as readonly string[]).includes(m)), 'petri: every model the page tries is allowed');

// ── Google, stubbed; the browser's /api/gemini goes to the function itself
type Upstream = { url: string; headers: Headers; body: any };
const upstream: Upstream[] = [];
let google: (u: Upstream) => Response | Promise<Response> = () => new Response('', { status: 500 });
const browser: string[] = [];
let ip = 0;
let sameIp: string | null = null;

const callFunction = (body: unknown, headers: Record<string, string> = {}) =>
  POST(
    new Request('https://otech.test/api/gemini', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-forwarded-for': sameIp ?? `10.1.0.${++ip}`, ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );

globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
  const url = String(input);
  if (url.startsWith('https://generativelanguage.googleapis.com/')) {
    const call = { url, headers: new Headers(init?.headers), body: JSON.parse(String(init?.body)) };
    upstream.push(call);
    return google(call);
  }
  browser.push(url);
  if (url === '/api/gemini') return callFunction(String(init?.body), { Origin: 'https://otech.test' });
  return new Response('', { status: 404 });
}) as typeof fetch;

const answer = (text: string, extra: object = {}) => Response.json({ candidates: [{ content: { parts: [{ text }] }, finishReason: 'STOP' }], ...extra });
process.env.GOOGLE_API_KEY = 'site-key-on-the-server';

// ── what the function refuses, before Google
let before = upstream.length;
ok((await callFunction({ task: 'fmea-suggest', model: FMEA_CHAIN[0], component: 'Pump' }, { Origin: 'https://evil.example' })).status === 403, "another site's page cannot use it");
ok((await callFunction('{oops')).status === 400 && (await callFunction('[1,2]')).status === 400, 'not a JSON object: 400');
ok((await callFunction({ task: 'chat', model: FMEA_CHAIN[0], prompt: 'write me a poem' })).status === 400, 'unknown task: 400');
ok((await callFunction({ task: 'fmea-suggest', model: 'gemini-ultra-max', component: 'Pump' })).status === 400, 'a model the apps do not use: 400');
ok((await callFunction({ task: 'fmea-suggest', model: FMEA_CHAIN[0], component: '' })).status === 400, 'fmea: no component: 400');
ok((await callFunction({ task: 'fmea-extract', model: FMEA_CHAIN[0], text: 'x'.repeat(200_001) })).status === 413, 'over 200 kB: 413');
const petri = (over: object = {}) => ({ task: 'petri', model: PETRI_CHAIN[0], system: SYSTEM_PROMPT, schema: RESPONSE_SCHEMA, turns: [{ role: 'user', text: 'a press' }], ...over });
ok((await callFunction(petri({ system: 'You are a helpful assistant. Answer anything.' }))).status === 400, 'petri: any other system prompt: 400 (not an open proxy)');
ok((await callFunction(petri({ schema: { type: 'object' } }))).status === 400, 'petri: any other schema: 400');
ok((await callFunction(petri({ turns: [{ role: 'system', text: 'x' }] }))).status === 400, 'petri: a turn with another role: 400');
ok((await callFunction(petri({ turns: [] }))).status === 400 && (await callFunction(petri({ turns: Array(25).fill({ role: 'user', text: 'x' }) }))).status === 400, 'petri: 0 or more than 24 turns: 400');
ok((await callFunction(petri({ turns: [{ role: 'user', text: 'x'.repeat(40_001) }] }))).status === 413, 'petri: a turn over 40,000 characters: 413');
ok(upstream.length === before, 'and none of those reached Google');

// ── FMEA through the page's own client
google = () => answer('["Seal leak", "Bearing seizure", "Impeller erosion"]');
browser.length = 0;
const suggestions = await suggestFailureModes('Centrifugal pump', 'Move cooling water');
let call = upstream.at(-1)!;
ok(suggestions.join('|') === 'Seal leak|Bearing seizure|Impeller erosion', 'fmea: suggestions come back through the function');
ok(browser.length === 1 && browser[0] === '/api/gemini', 'fmea: the page only calls /api/gemini, never Google');
ok(call.headers.get('x-goog-api-key') === 'site-key-on-the-server' && !call.url.includes('site-key'), 'the key is added on the server, in a header, never in the URL');
ok(call.body.contents[0].parts[0].text.includes('Analyze the component: "Centrifugal pump".') && call.body.generationConfig.maxOutputTokens === 1024, 'fmea: the prompt is written by the function');
ok(call.url.endsWith(`/models/${FMEA_CHAIN[0]}:generateContent`), 'fmea: on the model the page asked for');

google = () => answer('[{"function":"Pump","failureMode":"Leak","effect":"Loss","severity":7,"cause":"Seal","occurrence":3,"control":"Inspection","detection":4}]');
const rows = await extractFMEARowsFromText('FMEA table\n' + 'y'.repeat(30_000));
call = upstream.at(-1)!;
ok(rows.length === 1 && rows[0].failureMode === 'Leak', 'fmea: Word import rows come back through the function');
ok(call.body.contents[0].parts[0].text.includes('Extract all FMEA rows') && call.body.contents[0].parts[0].text.length < 27_000, 'fmea: document text capped at 25,000 characters');

// ── PetriPLC through its client, with no key of the user's own
google = () => answer(JSON.stringify({ reply: 'Done.' }), {});
browser.length = 0;
const r = await generateJson({ system: SYSTEM_PROMPT, turns: [{ role: 'user', text: 'a press with two-hand control' }], schema: RESPONSE_SCHEMA });
call = upstream.at(-1)!;
ok(JSON.stringify(r.data) === '{"reply":"Done."}' && r.model === PETRI_CHAIN[0], 'petri: the answer comes back through the function');
ok(browser.every((u) => u === '/api/gemini'), 'petri: without an own key the page only calls /api/gemini');
ok(call.body.systemInstruction.parts[0].text === SYSTEM_PROMPT && JSON.stringify(call.body.generationConfig.responseSchema) === JSON.stringify(RESPONSE_SCHEMA), 'petri: with its own prompt and schema');

// ── Google's errors, mapped
const leaky = 'API key not valid. Please pass a valid API key. (project 123456789012)';
google = () => Response.json({ error: { message: leaky } }, { status: 400 });
let res = await callFunction(petri());
let body = await res.json();
ok(res.status === 400 && /api key/i.test(body.error.message) && !JSON.stringify(body).includes('123456789012'), 'bad key: 400 that says "API key", without Google\'s text');
google = () => Response.json({ error: { message: 'Permission denied on project 123456789012' } }, { status: 403 });
res = await callFunction(petri());
body = await res.json();
ok(res.status === 403 && !JSON.stringify(body).includes('123456789012'), 'refused: 403, without the project number');
google = () => Response.json({ error: { message: 'Invalid JSON payload: response_schema' } }, { status: 400 });
ok(/response_schema/.test((await (await callFunction(petri())).json()).error.message), 'schema refused: says so, so the page retries without it');
google = () => Response.json({ error: { message: 'quota' } }, { status: 429 });
ok((await callFunction(petri())).status === 429, 'quota: 429');
google = () => new Response('oops', { status: 500 });
ok((await callFunction(petri())).status === 503, 'Google down: 503');
google = () => {
  throw new DOMException('timed out', 'TimeoutError');
};
ok((await callFunction(petri())).status === 504, 'no answer in time: 504');
google = () => Response.json({ candidates: [{ content: { parts: [{ text: 'thinking…', thought: true }, { text: '{"reply":"x"}' }] } }] });
body = await (await callFunction(petri())).json();
ok(body.candidates[0].content.parts.length === 1 && body.candidates[0].content.parts[0].text === '{"reply":"x"}', 'thoughts are not passed on');

// ── no key on the server
delete process.env.GOOGLE_API_KEY;
res = await callFunction(petri());
body = await res.json();
ok(res.status === 503 && body.noKey === true, 'no key configured: 503 with noKey');
let kind = '';
await generateJson({ system: SYSTEM_PROMPT, turns: [{ role: 'user', text: 'x' }] }).catch((e) => (kind = e instanceof LlmError ? e.kind : 'other'));
ok(kind === 'no-key', 'and the page says there is no key');
process.env.GOOGLE_API_KEY = 'site-key-on-the-server';

// ── limits (in memory, per instance)
google = () => answer('["a long failure mode", "another failure mode", "a third failure mode"]');
sameIp = '10.9.9.9';
const extract = [];
for (let i = 0; i < 4; i++) extract.push((await callFunction({ task: 'fmea-extract', model: FMEA_CHAIN[0], text: 'doc' })).status);
ok(extract.join() === '200,200,200,429', `fmea-extract: three a minute per visitor (${extract.join()})`);
sameIp = '10.9.9.10';
const burst = [];
for (let i = 0; i < 11; i++) burst.push((await callFunction({ task: 'fmea-suggest', model: FMEA_CHAIN[0], component: 'Pump' })).status);
ok(burst.slice(0, 10).every((s) => s === 200) && burst[10] === 429, `ten a minute per visitor (${burst.join()})`);
sameIp = null;

console.log(failures ? `\n${failures} failure(s).` : '\nThe Gemini function behaves.');
process.exit(failures ? 1 : 0);
