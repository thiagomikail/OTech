/**
 * /api/ia with the database and Gemini replaced by fakes.
 *
 * The group code guards every call; Gemini's classification is cleaned and
 * validated before anyone sees it; a save re-validates what the person
 * corrected; only the admin code runs the synthesis, whose short ids (#3)
 * become real case ids and "item 3" in the text; the limits hold.
 *
 *   npm run test:ia
 */
import {
  deLinha,
  criarHandlers, normalizarCampos, resolverSintese, montarCorpusSintese, type Caso, type Deps } from '../../api/ia';

let failures = 0;
const ok = (c: boolean, m: string) => {
  console.log(`${c ? '✓' : '✗'} ${m}`);
  if (!c) failures++;
};

process.env.IA_CODIGO = 'itajuba-1234';
process.env.IA_ADMIN = 'segredo-admin';

const camposBons = {
  titulo: 'Agente que lê ordens do SAP',
  resumo: 'Lê ordens de manutenção e sugere a causa.',
  contexto: 'trabalho',
  funcao: 'Manutenção',
  nivel: 'reshape',
  escala: 'time',
  maturidade: 'diario',
  ferramentas: ['Claude', 'n8n', 'Claude', ''],
  resultado: '',
  conversar: true,
};

const casosLinha = () => ({ id: 'x', criado_em: '2026-12-18T00:00:00Z', nome: null, setor: null, texto: 't', semente: false, titulo: 't', resumo: 'r', contexto: 'trabalho' as const, funcao: 'f', nivel: 'deploy' as const, escala: 'eu' as const, maturidade: 'diario' as const, resultado: null, conversar: false });

// ── normalizarCampos
const n = normalizarCampos(camposBons)!;
ok(!!n && n.ferramentas.map((f) => f.nome).join() === 'Claude,n8n', 'campos: tools deduplicated, blanks dropped');
ok(n.ferramentas[0].fabricante === 'Anthropic' && n.ferramentas[1].tipo === 'automacao', 'campos: known tools get their maker and kind');
const fs = normalizarCampos({ ...camposBons, ferramentas: ['GPT-4', { nome: 'chat gpt plus', fabricante: 'x', modelo: null, tipo: 'area' }, { nome: 'Ferramenta Interna', fabricante: 'Acme', modelo: 'v2', tipo: 'automacao' }] })!.ferramentas;
ok(fs.length === 2 && fs[0].nome === 'ChatGPT' && fs[0].modelo === 'GPT-4', 'campos: a model written as the tool becomes ChatGPT with that model, and duplicates merge');
ok(fs[1].nome === 'Ferramenta Interna' && fs[1].fabricante === 'Acme' && fs[1].modelo === 'v2' && fs[1].tipo === 'automacao', 'campos: unknown tools keep what the classifier said');
ok(deLinha({ ...(casosLinha()), ferramentas: ['Claude'], ferramentas_det: [] }).ferramentas[0].fabricante === 'Anthropic', 'rows saved before tools were separated still read as tools');
ok(n.resultado === null, 'campos: an empty result becomes null, never invented');
ok(normalizarCampos({ ...camposBons, nivel: 'transformacional' }) === null, 'campos: a level outside deploy/reshape/invent is refused');
ok(normalizarCampos({ ...camposBons, titulo: '   ' }) === null, 'campos: a blank title is refused');
ok(normalizarCampos({ ...camposBons, titulo: 'x'.repeat(300) })!.titulo.length === 90, 'campos: long text is cut');

// ── síntese: ids curtos
const casosFake: Caso[] = [1, 2, 3, 4].map((i) => ({
  ...(normalizarCampos(camposBons)!),
  id: `uuid-${i}`,
  criado_em: `2026-12-1${i}T12:00:00Z`,
  nome: null,
  setor: null,
  texto: 'texto',
  semente: false,
}));
const { texto, ids } = montarCorpusSintese(casosFake);
ok(texto.split('\n').length === 4 && texto.startsWith('#1 [reshape'), 'síntese: each case gets a short id and no name');
const s = resolverSintese(
  {
    manchete: 'O caso #3 lidera.',
    temas: [{ titulo: 'Manutenção', porque: 'Ver #1 e #2', casos: ['#1', '2', '#99'] }],
    invent: [{ caso: '#3', porque: 'ousado' }, { caso: '#77', porque: 'não existe' }],
    duplas: [{ a: '#1', b: '#1', porque: 'mesmo' }, { a: '#1', b: '#4', porque: 'par' }],
    perguntas: ['Por quê?'],
    pauta: [{ minutos: 200, bloco: 'Abertura', detalhe: '' }],
  },
  ids,
)!;
ok(s.manchete === 'O caso item 3 lidera.' && s.temas[0].porque === 'Ver item 1 e item 2', 'síntese: "#3" in text reads "item 3"');
ok(s.temas[0].casos.join() === 'uuid-1,uuid-2', 'síntese: short ids resolve to real ids; unknown ones vanish');
ok(s.invent.length === 1 && s.duplas.length === 1 && s.duplas[0].b === 'uuid-4', 'síntese: invented ids and self-pairs are dropped');
ok(s.pauta[0].minutos === 90, 'síntese: minutes clamped to the 90-minute conversation');

// ── handlers
let respostaGemini: unknown = camposBons;
const gravados: unknown[] = [];
const deps = (): Deps => ({
  listar: async () => ({ casos: casosFake, sintese: null }),
  inserir: async (c) => {
    gravados.push(c);
    return { ...c, id: 'novo', criado_em: '2026-12-18T12:00:00Z' } as Caso;
  },
  todosParaSintese: async () => casosFake,
  gravarSintese: async () => '2026-12-18T12:00:00Z',
  gemini: async () => respostaGemini,
});
const { GET, POST } = criarHandlers(deps);
let ip = 0;
const req = (corpo: object, extra: Record<string, string> = {}) =>
  POST(
    new Request('https://otech.test/api/ia', {
      method: 'POST',
      headers: { 'x-ia-codigo': 'itajuba-1234', 'x-forwarded-for': `10.0.0.${++ip}`, ...extra },
      body: JSON.stringify(corpo),
    }),
  );
const texto40 = 'Uso o Claude para revisar contratos de fornecedor antes do jurídico.';

ok((await GET(new Request('https://otech.test/api/ia', { headers: { 'x-ia-codigo': 'errado' } }))).status === 401, 'GET: wrong code is 401');
ok((await GET(new Request('https://otech.test/api/ia', { headers: { 'x-ia-codigo': ' ITAJUBA-1234 ' } }))).status === 200, 'GET: code ignores case and spaces');
ok((await req({ acao: 'classificar', texto: texto40 }, { 'x-ia-codigo': '' })).status === 401, 'POST: no code is 401');
ok((await req({ acao: 'classificar', texto: 'curto' })).status === 400, 'classificar: too short is 400');
const r1 = await req({ acao: 'classificar', texto: texto40 });
ok(r1.status === 200 && ((await r1.json()) as { campos: { ferramentas: unknown[] } }).campos.ferramentas.length === 2, 'classificar: returns cleaned fields');
respostaGemini = { ...camposBons, titulo: 'FORA_DO_ASSUNTO' };
ok(((await (await req({ acao: 'classificar', texto: 'Qual a melhor receita de pão de queijo mineiro?' })).json()) as { foraDoAssunto?: boolean }).foraDoAssunto === true, 'classificar: off-topic is flagged');
respostaGemini = { titulo: 'x' };
ok((await req({ acao: 'classificar', texto: texto40 })).status === 502, 'classificar: incomplete model output is 502');

ok((await req({ acao: 'salvar', texto: texto40, campos: { ...camposBons, escala: 'galaxia' } })).status === 400, 'salvar: bad corrected fields are 400');
const r2 = await req({ acao: 'salvar', texto: texto40, campos: camposBons, nome: '  Thiago  ', setor: '' });
const g = gravados.at(-1) as { nome: string | null; setor: string | null; semente: boolean };
ok(r2.status === 201 && g.nome === 'Thiago' && g.setor === null && g.semente === false, 'salvar: saves, trims name, empty setor is null');
await req({ acao: 'salvar', texto: texto40, campos: camposBons }, { 'x-ia-admin': 'segredo-admin' });
ok((gravados.at(-1) as { semente: boolean }).semente === true, 'salvar: the organizer’s cases are marked as seed');

ok((await req({ acao: 'sintese' })).status === 403, 'síntese: without admin is 403');
ok((await req({ acao: 'sintese' }, { 'x-ia-admin': 'chute' })).status === 403, 'síntese: wrong admin is 403');
respostaGemini = { manchete: 'Quatro casos.', temas: [], invent: [], duplas: [], perguntas: [], pauta: [] };
const r3 = await req({ acao: 'sintese' }, { 'x-ia-admin': 'segredo-admin' });
ok(r3.status === 200 && ((await r3.json()) as { sintese: { total_casos: number } }).sintese.total_casos === 4, 'síntese: admin gets it with the case count');

ok((await req({ acao: 'apagar' })).status === 400, 'unknown action is 400');
ok(
  (await POST(new Request('https://otech.test/api/ia', { method: 'POST', headers: { 'x-ia-codigo': 'itajuba-1234', origin: 'https://evil.example' }, body: '{}' }))).status === 403,
  'POST: foreign origin is 403',
);

const seguidas: number[] = [];
for (let i = 0; i < 7; i++) {
  const r = await POST(
    new Request('https://otech.test/api/ia', {
      method: 'POST',
      headers: { 'x-ia-codigo': 'itajuba-1234', 'x-forwarded-for': '10.9.9.9' },
      body: JSON.stringify({ acao: 'classificar', texto: texto40 }),
    }),
  );
  seguidas.push(r.status);
}
ok(seguidas.slice(-1)[0] === 429 && seguidas.filter((x) => x === 429).length === 1, `classificar: six a minute per visitor (${seguidas.join()})`);

console.log(failures ? `\n${failures} failure(s).` : '\n/api/ia behaves.');
process.exit(failures ? 1 : 0);
