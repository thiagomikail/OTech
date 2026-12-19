/**
 * Casos de IA dos ex-alunos da Unifei nos EUA — a função por trás de /ia/.
 *
 *   GET  /api/ia                                   → { casos, sintese }
 *   POST /api/ia { acao: 'classificar', texto }    → { campos }      (nada é gravado)
 *   POST /api/ia { acao: 'salvar', texto, campos, nome?, setor? } → { caso }
 *   POST /api/ia { acao: 'sintese' }               → { sintese }     (só admin)
 *
 * Toda chamada leva o código do grupo em `x-ia-codigo` (IA_CODIGO). A síntese
 * leva também `x-ia-admin` (IA_ADMIN). Os casos ficam no schema `ia` do
 * Postgres do Bancada (IA_DATABASE_URL), fora do `public` que o Prisma do
 * Bancada sincroniza. A chave do Gemini (GOOGLE_API_KEY, ou a
 * VITE_GOOGLE_API_KEY que já existe) nunca sai do servidor.
 *
 * Anônimo de verdade: não se grava IP, e-mail nem cookie. O nome é opcional.
 * A classificação do Gemini é só uma proposta: quem envia vê, corrige e só
 * então salva.
 */
import postgres from 'postgres';

// ── o vocabulário

export const NIVEIS = ['deploy', 'reshape', 'invent'] as const;
export const CONTEXTOS = ['pessoal', 'trabalho', 'ambos'] as const;
export const ESCALAS = ['eu', 'time', 'empresa', 'clientes'] as const;
export const MATURIDADES = ['testando', 'diario', 'escala'] as const;
export const TIPOS = ['assistente', 'codigo', 'area', 'automacao', 'plataforma'] as const;

/** One tool a case uses, as separated by the classifier and confirmed by the person. */
export type Ferramenta = { nome: string; fabricante: string; modelo: string | null; tipo: (typeof TIPOS)[number] };

export type Campos = {
  titulo: string;
  resumo: string;
  contexto: (typeof CONTEXTOS)[number];
  funcao: string;
  nivel: (typeof NIVEIS)[number];
  escala: (typeof ESCALAS)[number];
  maturidade: (typeof MATURIDADES)[number];
  ferramentas: Ferramenta[];
  resultado: string | null;
  conversar: boolean;
};

export type Caso = Campos & { id: string; criado_em: string; nome: string | null; setor: string | null; texto: string; semente: boolean };

export type Sintese = {
  manchete: string;
  temas: { titulo: string; porque: string; casos: string[] }[];
  invent: { caso: string; porque: string }[];
  duplas: { a: string; b: string; porque: string }[];
  perguntas: string[];
  pauta: { minutos: number; bloco: string; detalhe: string }[];
};

export const TEXTO_MIN = 20;
export const TEXTO_MAX = 4000;

const limpar = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');
const curto = limpar;
const umDe = <T extends readonly string[]>(lista: T, v: unknown): T[number] | null =>
  typeof v === 'string' && (lista as readonly string[]).includes(v) ? (v as T[number]) : null;

/*
 * Known tools: canonical name, maker and kind. Applied after the classifier (so
 * "chat gpt", "ChatGPT Plus" and "OpenAI" all count as one tool) and to rows
 * saved before tools were separated. A model name written as the tool
 * ("GPT-4", "Claude Opus") becomes that product's model.
 */
const CATALOGO: { re: RegExp; nome: string; fabricante: string; tipo: Ferramenta['tipo']; modelo?: RegExp }[] = [
  { re: /openai\s*api|api\s*(da\s*)?openai/i, nome: 'API da OpenAI', fabricante: 'OpenAI', tipo: 'plataforma' },
  { re: /claude\s*code/i, nome: 'Claude Code', fabricante: 'Anthropic', tipo: 'codigo' },
  { re: /github\s*copilot/i, nome: 'GitHub Copilot', fabricante: 'Microsoft', tipo: 'codigo' },
  { re: /azure/i, nome: 'Azure OpenAI', fabricante: 'Microsoft', tipo: 'plataforma' },
  { re: /copilot/i, nome: 'Microsoft Copilot', fabricante: 'Microsoft', tipo: 'assistente' },
  { re: /chat\s*gpt|openai|^gpt|^o[134](-|\s|$)/i, nome: 'ChatGPT', fabricante: 'OpenAI', tipo: 'assistente', modelo: /^(gpt[-\s]?[\w.]+|o[134][\w-]*)$/i },
  { re: /claude|anthropic/i, nome: 'Claude', fabricante: 'Anthropic', tipo: 'assistente', modelo: /^claude\s+(opus|sonnet|haiku|fable)[\w.\s]*$/i },
  { re: /notebook\s*lm/i, nome: 'NotebookLM', fabricante: 'Google', tipo: 'assistente' },
  { re: /vertex|ai\s*studio/i, nome: 'Vertex AI', fabricante: 'Google', tipo: 'plataforma' },
  { re: /gemini|bard/i, nome: 'Gemini', fabricante: 'Google', tipo: 'assistente', modelo: /^gemini\s+[\d.]+[\w\s.]*$/i },
  { re: /bedrock/i, nome: 'Amazon Bedrock', fabricante: 'Amazon', tipo: 'plataforma' },
  { re: /perplexity/i, nome: 'Perplexity', fabricante: 'Perplexity', tipo: 'assistente' },
  { re: /cursor/i, nome: 'Cursor', fabricante: 'Anysphere', tipo: 'codigo' },
  { re: /grok/i, nome: 'Grok', fabricante: 'xAI', tipo: 'assistente' },
  { re: /deepseek/i, nome: 'DeepSeek', fabricante: 'DeepSeek', tipo: 'assistente' },
  { re: /llama/i, nome: 'Llama', fabricante: 'Meta', tipo: 'plataforma' },
  { re: /mistral/i, nome: 'Mistral', fabricante: 'Mistral', tipo: 'assistente' },
  { re: /n8n/i, nome: 'n8n', fabricante: 'n8n', tipo: 'automacao' },
  { re: /zapier/i, nome: 'Zapier', fabricante: 'Zapier', tipo: 'automacao' },
  { re: /^make(\.com)?$/i, nome: 'Make', fabricante: 'Make', tipo: 'automacao' },
  { re: /harvey/i, nome: 'Harvey', fabricante: 'Harvey', tipo: 'area' },
  { re: /gong/i, nome: 'Gong', fabricante: 'Gong', tipo: 'area' },
  { re: /midjourney/i, nome: 'Midjourney', fabricante: 'Midjourney', tipo: 'area' },
];

/** Cleans one tool, from the classifier, the person's correction, or an old row's bare name. */
export function normalizarFerramenta(bruto: unknown): Ferramenta | null {
  const b = typeof bruto === 'string' ? { nome: bruto } : bruto && typeof bruto === 'object' ? (bruto as Record<string, unknown>) : null;
  if (!b) return null;
  const escrito = curto(b.nome, 40);
  if (!escrito) return null;
  let modelo = curto(b.modelo, 40) || null;
  const k = CATALOGO.find((c) => c.re.test(escrito));
  if (k) {
    if (!modelo && k.modelo?.test(escrito)) modelo = escrito;
    return { nome: k.nome, fabricante: k.fabricante, modelo, tipo: k.tipo };
  }
  return { nome: escrito, fabricante: curto(b.fabricante, 40) || escrito, modelo, tipo: umDe(TIPOS, b.tipo) ?? 'area' };
}

export function normalizarFerramentas(v: unknown): Ferramenta[] {
  if (!Array.isArray(v)) return [];
  const vistas = new Map<string, Ferramenta>();
  for (const f of v.map(normalizarFerramenta)) {
    if (!f) continue;
    const ja = vistas.get(f.nome.toLowerCase());
    if (!ja) vistas.set(f.nome.toLowerCase(), f);
    else if (!ja.modelo && f.modelo) ja.modelo = f.modelo;
  }
  return [...vistas.values()].slice(0, 8);
}

/** Valida e limpa os campos, venham do Gemini ou da correção de quem enviou. Null se algum obrigatório falta. */
export function normalizarCampos(bruto: unknown): Campos | null {
  if (!bruto || typeof bruto !== 'object') return null;
  const b = bruto as Record<string, unknown>;
  const contexto = umDe(CONTEXTOS, b.contexto);
  const nivel = umDe(NIVEIS, b.nivel);
  const escala = umDe(ESCALAS, b.escala);
  const maturidade = umDe(MATURIDADES, b.maturidade);
  const titulo = curto(b.titulo, 90);
  const resumo = curto(b.resumo, 400);
  const funcao = curto(b.funcao, 60);
  if (!contexto || !nivel || !escala || !maturidade || !titulo || !resumo || !funcao) return null;
  const ferramentas = normalizarFerramentas(b.ferramentas);
  const resultado = curto(b.resultado, 240) || null;
  return { titulo, resumo, contexto, funcao, nivel, escala, maturidade, ferramentas, resultado, conversar: b.conversar === true };
}

// ── o Gemini

const MODELOS = ['gemini-flash-latest', 'gemini-3-flash-preview', 'gemini-2.5-flash'];
const API = 'https://generativelanguage.googleapis.com/v1beta/models';

export const INSTRUCAO_CLASSIFICAR = `Você organiza casos de uso de IA contados por engenheiros formados na Unifei (Itajubá) que moram nos EUA. Recebe o relato livre de uma pessoa e devolve campos estruturados, em português do Brasil.

Nível (régua BCG "Deploy, Reshape, Invent"):
- deploy: ferramenta de IA no dia a dia, ganho de produtividade individual ou de tarefa (escrever, resumir, pesquisar, programar mais rápido). Nada no processo da empresa mudou.
- reshape: um processo, função ou fluxo de trabalho foi redesenhado com IA (atendimento, engenharia, compras, manutenção, finanças), com impacto além da própria pessoa.
- invent: produto, serviço, receita ou modelo de negócio novo que só existe por causa da IA.
Na dúvida entre dois níveis, escolha o mais baixo. Uso pessoal quase sempre é deploy.

Regras:
- titulo: até 8 palavras, concreto, sem ponto final ("Agente que triagem pedidos de compra", não "Uso de IA em compras").
- resumo: uma ou duas frases, na terceira pessoa, sem nome, contando o que a pessoa faz e com quê.
- Escreva como gente fala: "usa", nunca "utiliza"; nada de "suporte", "otimizar", "alavancar", "potencializar", "solução", "jornada". Frases curtas, verbo concreto.
- funcao: a área (ex.: "Engenharia", "Vendas", "Finanças", "Operações", "Jurídico", "Saúde", "Família", "Estudos", "Investimentos").
- escala: eu = só a pessoa; time = o time dela; empresa = vários times ou a empresa; clientes = chega ao cliente ou ao mercado.
- maturidade: testando = experimentando; diario = usa de verdade, com frequência; escala = rodando em escala, com resultado medido.
- ferramentas: separe cada ferramenta citada, uma por item, com:
  - nome: o produto como é conhecido (ChatGPT, Claude, Gemini, Microsoft Copilot, GitHub Copilot, Cursor, Perplexity, n8n, Harvey…).
  - fabricante: a empresa que faz (OpenAI, Anthropic, Google, Microsoft, Perplexity…).
  - modelo: só se a pessoa citou o modelo (GPT-5, o3, Claude Opus 4.5, Gemini 2.5 Pro…). Se não citou, null. Nunca deduza.
  - tipo: assistente = conversa de uso geral; codigo = feita para programar; area = feita para uma área (jurídico, vendas, imagem…); automacao = fluxos e agentes (n8n, Zapier, agentes próprios); plataforma = API ou nuvem de modelos (Azure OpenAI, Vertex, Bedrock, API da OpenAI).
  Só o que foi citado. Não invente ferramenta.
- resultado: só se a pessoa disse um resultado (número, tempo, dinheiro). Se não disse, null. Nunca invente número.
- conversar: true se a pessoa disse que topa conversar, mostrar ou ajudar; senão false.
Se o texto não for sobre uso de IA, devolva titulo "FORA_DO_ASSUNTO".`;

const ESQUEMA_CAMPOS = {
  type: 'OBJECT',
  properties: {
    titulo: { type: 'STRING' },
    resumo: { type: 'STRING' },
    contexto: { type: 'STRING', enum: [...CONTEXTOS] },
    funcao: { type: 'STRING' },
    nivel: { type: 'STRING', enum: [...NIVEIS] },
    escala: { type: 'STRING', enum: [...ESCALAS] },
    maturidade: { type: 'STRING', enum: [...MATURIDADES] },
    ferramentas: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          nome: { type: 'STRING' },
          fabricante: { type: 'STRING' },
          modelo: { type: 'STRING', nullable: true },
          tipo: { type: 'STRING', enum: [...TIPOS] },
        },
        required: ['nome', 'fabricante', 'tipo'],
      },
    },
    resultado: { type: 'STRING', nullable: true },
    conversar: { type: 'BOOLEAN' },
  },
  required: ['titulo', 'resumo', 'contexto', 'funcao', 'nivel', 'escala', 'maturidade', 'ferramentas', 'conversar'],
};

export const INSTRUCAO_SINTESE = `Você prepara a conversa de 13 de janeiro de 2027 entre ex-alunos de engenharia da Unifei que moram nos EUA, sobre como usam IA. Recebe todos os casos enviados (cada um com um id curto) e devolve, em português do Brasil, direto e sem jargão de consultoria:
- manchete: uma frase que resume o que o grupo faz com IA hoje, com um número tirado dos casos.
- temas: os 3 a 5 assuntos que mais se repetem, cada um com por que importa para a conversa e os ids dos casos.
- invent: os casos de nível invent ou os mais ambiciosos (até 4), com por que valem uma apresentação.
- duplas: até 5 pares de casos cujas pessoas deveriam conversar (mesmo problema, setores diferentes, ou um está à frente do outro). Use os ids.
- perguntas: 3 a 5 perguntas abertas que o grupo ainda não respondeu e que renderiam discussão.
- pauta: blocos para uma conversa de 90 minutos (minutos, bloco, detalhe), somando 90.
Escreva como um engenheiro fala com outro: frases curtas, verbo concreto, sem "alavancar", "potencializar", "jornada", "cenário", "é importante destacar". Nada de "não é X, é Y".
Só use o que está nos casos. Nunca invente empresa, número ou resultado. Cite casos só pelos ids.`;

const ESQUEMA_SINTESE = {
  type: 'OBJECT',
  properties: {
    manchete: { type: 'STRING' },
    temas: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { titulo: { type: 'STRING' }, porque: { type: 'STRING' }, casos: { type: 'ARRAY', items: { type: 'STRING' } } },
        required: ['titulo', 'porque', 'casos'],
      },
    },
    invent: {
      type: 'ARRAY',
      items: { type: 'OBJECT', properties: { caso: { type: 'STRING' }, porque: { type: 'STRING' } }, required: ['caso', 'porque'] },
    },
    duplas: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { a: { type: 'STRING' }, b: { type: 'STRING' }, porque: { type: 'STRING' } },
        required: ['a', 'b', 'porque'],
      },
    },
    perguntas: { type: 'ARRAY', items: { type: 'STRING' } },
    pauta: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: { minutos: { type: 'INTEGER' }, bloco: { type: 'STRING' }, detalhe: { type: 'STRING' } },
        required: ['minutos', 'bloco', 'detalhe'],
      },
    },
  },
  required: ['manchete', 'temas', 'invent', 'duplas', 'perguntas', 'pauta'],
};

type Chamador = typeof fetch;

export async function gemini(chave: string, instrucao: string, prompt: string, esquema: object, maxTokens: number, chamar: Chamador = fetch): Promise<unknown> {
  let ultimo = '';
  for (const modelo of MODELOS) {
    try {
      const r = await chamar(`${API}/${modelo}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': chave },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: instrucao }] },
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2, maxOutputTokens: maxTokens, responseMimeType: 'application/json', responseSchema: esquema },
        }),
        signal: AbortSignal.timeout(45_000),
      });
      if (r.status === 429) throw new Error('cota');
      if (!r.ok) {
        ultimo = `${modelo}: ${r.status}`;
        continue;
      }
      const dados = (await r.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
      const texto = (dados.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('');
      return JSON.parse(texto);
    } catch (e) {
      if (e instanceof Error && e.message === 'cota') throw e;
      ultimo = `${modelo}: ${e instanceof Error ? e.message : String(e)}`;
    }
  }
  throw new Error(ultimo || 'sem modelo');
}

/** O texto que vai pro Gemini na síntese: cada caso com um id curto (#1, #2…) e sem nome. */
export function montarCorpusSintese(casos: Pick<Caso, 'id' | 'titulo' | 'resumo' | 'nivel' | 'contexto' | 'funcao' | 'escala' | 'maturidade' | 'ferramentas' | 'resultado' | 'setor'>[]) {
  const ids = new Map<string, string>();
  const linhas = casos.map((c, i) => {
    const curtoId = `#${i + 1}`;
    ids.set(curtoId, c.id);
    const partes = [
      `${curtoId} [${c.nivel} · ${c.contexto} · ${c.funcao}${c.setor ? ` · ${c.setor}` : ''} · escala ${c.escala} · ${c.maturidade}]`,
      `${c.titulo}. ${c.resumo}`,
      c.ferramentas.length ? `Ferramentas: ${c.ferramentas.map((f) => `${f.nome} (${f.fabricante}${f.modelo ? `, ${f.modelo}` : ''})`).join(', ')}.` : '',
      c.resultado ? `Resultado dito: ${c.resultado}.` : '',
    ];
    return partes.filter(Boolean).join(' ');
  });
  return { texto: linhas.join('\n'), ids };
}

/** Troca os ids curtos da resposta pelos ids reais e descarta o que não existe. */
export function resolverSintese(bruto: unknown, ids: Map<string, string>): Sintese | null {
  if (!bruto || typeof bruto !== 'object') return null;
  const b = bruto as Record<string, unknown>;
  const id = (v: unknown) => {
    const s = limpar(v, 12).replace(/^(?!#)/, '#');
    return ids.get(s) ?? null;
  };
  const lista = (v: unknown) => (Array.isArray(v) ? v : []);
  // No texto, "#3" vira "item 3": é o número que a prancha mostra no balão.
  const curto = (v: unknown, max: number) => limpar(v, max).replace(/#(\d+)/g, 'item $1');
  const manchete = curto(b.manchete, 240);
  if (!manchete) return null;
  return {
    manchete,
    temas: lista(b.temas)
      .map((t) => ({ titulo: curto(t?.titulo, 80), porque: curto(t?.porque, 300), casos: lista(t?.casos).map(id).filter((x): x is string => !!x) }))
      .filter((t) => t.titulo)
      .slice(0, 6),
    invent: lista(b.invent)
      .map((t) => ({ caso: id(t?.caso), porque: curto(t?.porque, 300) }))
      .filter((t): t is { caso: string; porque: string } => !!t.caso)
      .slice(0, 4),
    duplas: lista(b.duplas)
      .map((t) => ({ a: id(t?.a), b: id(t?.b), porque: curto(t?.porque, 300) }))
      .filter((t): t is { a: string; b: string; porque: string } => !!t.a && !!t.b && t.a !== t.b)
      .slice(0, 5),
    perguntas: lista(b.perguntas).map((p) => curto(p, 200)).filter(Boolean).slice(0, 6),
    pauta: lista(b.pauta)
      .map((p) => ({ minutos: Math.max(1, Math.min(90, Math.round(Number(p?.minutos) || 0))), bloco: curto(p?.bloco, 60), detalhe: curto(p?.detalhe, 240) }))
      .filter((p) => p.bloco)
      .slice(0, 8),
  };
}

// ── o banco

let sql: ReturnType<typeof postgres> | null = null;
function banco() {
  const url = process.env.IA_DATABASE_URL;
  if (!url) throw new Error('IA_DATABASE_URL ausente');
  sql ??= postgres(url, { prepare: false, max: 1, idle_timeout: 20, max_lifetime: 300, connect_timeout: 10 });
  return sql;
}

const COLUNAS = 'id, criado_em, nome, setor, texto, titulo, resumo, contexto, funcao, nivel, escala, maturidade, ferramentas, ferramentas_det, resultado, conversar, semente';

type Linha = Omit<Caso, 'ferramentas'> & { ferramentas: string[]; ferramentas_det: unknown };
/** A row as the page sees it: tools from `ferramentas_det`, or rebuilt from the bare names of older rows. */
export function deLinha({ ferramentas, ferramentas_det, ...resto }: Linha): Caso {
  const det = normalizarFerramentas(ferramentas_det);
  return { ...resto, ferramentas: det.length ? det : normalizarFerramentas(ferramentas) };
}

// ── os tetos (em memória, por instância: seguram rajada, não ataque distribuído)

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

// ── HTTP

const SEM_CACHE = { 'Cache-Control': 'no-store' };
const erro = (texto: string, status: number) => Response.json({ erro: texto }, { status, headers: SEM_CACHE });

/** Comparação em tempo constante, pra não vazar o código por tempo de resposta. */
function igual(a: string, b: string) {
  if (!a || !b || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

const normalizarCodigo = (s: string) => s.trim().toLowerCase();
const doGrupo = (r: Request) => igual(normalizarCodigo(r.headers.get('x-ia-codigo') ?? ''), normalizarCodigo(process.env.IA_CODIGO ?? ''));
const ehAdmin = (r: Request) => igual(r.headers.get('x-ia-admin') ?? '', process.env.IA_ADMIN ?? '');
const quem = (r: Request) => r.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'anon';

export type Deps = {
  listar: () => Promise<{ casos: Caso[]; sintese: (Sintese & { criado_em: string; total_casos: number }) | null }>;
  inserir: (c: Campos & { texto: string; nome: string | null; setor: string | null; semente: boolean }) => Promise<Caso>;
  todosParaSintese: () => Promise<Caso[]>;
  gravarSintese: (s: Sintese, total: number) => Promise<string>;
  gemini: (instrucao: string, prompt: string, esquema: object, maxTokens: number) => Promise<unknown>;
};

const depsReais = (): Deps => ({
  async listar() {
    const db = banco();
    const casos = (await db.unsafe<Linha[]>(`select ${COLUNAS} from ia.casos order by criado_em desc limit 500`)).map(deLinha);
    const [s] = await db<{ conteudo: Sintese; criado_em: string; total_casos: number }[]>`
      select conteudo, criado_em, total_casos from ia.sinteses order by criado_em desc limit 1`;
    return { casos, sintese: s ? { ...s.conteudo, criado_em: s.criado_em, total_casos: s.total_casos } : null };
  },
  async inserir(c) {
    const db = banco();
    const [linha] = await db<Linha[]>`
      insert into ia.casos (nome, setor, texto, titulo, resumo, contexto, funcao, nivel, escala, maturidade, ferramentas, ferramentas_det, resultado, conversar, semente)
      values (${c.nome}, ${c.setor}, ${c.texto}, ${c.titulo}, ${c.resumo}, ${c.contexto}, ${c.funcao}, ${c.nivel}, ${c.escala}, ${c.maturidade},
              ${c.ferramentas.map((f) => f.nome)}, ${db.json(c.ferramentas as never)}, ${c.resultado}, ${c.conversar}, ${c.semente})
      returning ${db.unsafe(COLUNAS)}`;
    return deLinha(linha);
  },
  async todosParaSintese() {
    return (await banco().unsafe<Linha[]>(`select ${COLUNAS} from ia.casos order by criado_em asc limit 500`)).map(deLinha);
  },
  async gravarSintese(s, total) {
    const db = banco();
    const [r] = await db<{ criado_em: string }[]>`
      insert into ia.sinteses (total_casos, conteudo) values (${total}, ${db.json(s as never)}) returning criado_em`;
    return r.criado_em;
  },
  gemini(instrucao, prompt, esquema, maxTokens) {
    const chave = process.env.GOOGLE_API_KEY || process.env.VITE_GOOGLE_API_KEY;
    if (!chave) throw new Error('chave do Gemini ausente');
    return gemini(chave, instrucao, prompt, esquema, maxTokens);
  },
});

export function criarHandlers(deps: () => Deps = depsReais) {
  async function GET(request: Request) {
    if (!doGrupo(request)) return erro('Código errado.', 401);
    if (!cabe(`ler:${quem(request)}`, 30, 2000)) return erro('Muitas leituras seguidas. Espere um minuto.', 429);
    try {
      return Response.json(await deps().listar(), { headers: SEM_CACHE });
    } catch {
      return erro('A prancha não abriu agora. Tente de novo.', 503);
    }
  }

  async function POST(request: Request) {
    const url = new URL(request.url);
    const origem = request.headers.get('origin');
    if (origem && origem !== url.origin) return erro('origem não permitida', 403);
    if (!doGrupo(request)) return erro('Código errado.', 401);

    let corpo: Record<string, unknown>;
    try {
      const bruto = await request.text();
      if (bruto.length > 12_000) return erro('envio grande demais', 413);
      corpo = JSON.parse(bruto) as Record<string, unknown>;
    } catch {
      return erro('envio inválido', 400);
    }

    const d = deps();
    const acao = corpo.acao;

    if (acao === 'classificar' || acao === 'salvar') {
      const texto = typeof corpo.texto === 'string' ? corpo.texto.trim() : '';
      if (texto.length < TEXTO_MIN || texto.length > TEXTO_MAX) return erro(`Conte em ${TEXTO_MIN} a ${TEXTO_MAX} caracteres.`, 400);

      if (acao === 'classificar') {
        if (!cabe(`ia:${quem(request)}`, 6, 60) || !cabe('ia:total', 120, 3000)) return erro('Muitos carimbos seguidos. Espere um minuto.', 429);
        try {
          const bruto = (await d.gemini(INSTRUCAO_CLASSIFICAR, texto, ESQUEMA_CAMPOS, 1200)) as Record<string, unknown> | null;
          if (bruto?.titulo === 'FORA_DO_ASSUNTO') return Response.json({ foraDoAssunto: true }, { headers: SEM_CACHE });
          const campos = normalizarCampos(bruto);
          if (!campos) return erro('O carimbo veio incompleto. Tente de novo.', 502);
          return Response.json({ campos }, { headers: SEM_CACHE });
        } catch (e) {
          if (e instanceof Error && e.message === 'cota') return erro('A IA está sem cota agora. Tente em alguns minutos.', 503);
          return erro('A IA não respondeu. Tente de novo.', 502);
        }
      }

      if (!cabe(`salvar:${quem(request)}`, 5, 40)) return erro('Muitos envios seguidos. Espere um minuto.', 429);
      const campos = normalizarCampos(corpo.campos);
      if (!campos) return erro('Falta preencher o carimbo.', 400);
      try {
        const caso = await d.inserir({
          ...campos,
          texto,
          nome: curto(corpo.nome, 60) || null,
          setor: curto(corpo.setor, 60) || null,
          semente: ehAdmin(request),
        });
        return Response.json({ caso }, { status: 201, headers: SEM_CACHE });
      } catch {
        return erro('Não salvou. Seu texto continua aqui.', 503);
      }
    }

    if (acao === 'sintese') {
      if (!ehAdmin(request)) return erro('Só o organizador gera a síntese.', 403);
      try {
        const casos = await d.todosParaSintese();
        if (casos.length < 3) return erro('Precisa de pelo menos 3 casos.', 400);
        const { texto, ids } = montarCorpusSintese(casos);
        const sintese = resolverSintese(await d.gemini(INSTRUCAO_SINTESE, texto, ESQUEMA_SINTESE, 6000), ids);
        if (!sintese) return erro('A síntese veio vazia. Tente de novo.', 502);
        const criado_em = await d.gravarSintese(sintese, casos.length);
        return Response.json({ sintese: { ...sintese, criado_em, total_casos: casos.length } }, { headers: SEM_CACHE });
      } catch (e) {
        if (e instanceof Error && e.message === 'cota') return erro('A IA está sem cota agora. Tente em alguns minutos.', 503);
        return erro('A síntese falhou. Tente de novo.', 502);
      }
    }

    return erro('ação desconhecida', 400);
  }

  return { GET, POST };
}

const handlers = criarHandlers();
export const GET = handlers.GET;
export const POST = handlers.POST;
