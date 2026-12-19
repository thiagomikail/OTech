/**
 * /ia/ driven in a real Chrome, against the production build.
 *
 *   npm run test:ia:e2e
 *
 * `vite preview` has no /api, so /api/ia is answered here, as the function
 * would: a wrong code is 401, the board has six synthetic cases and a
 * synthesis, and a new case goes through classify, correct, pin.
 *
 * CHROME_PATH points at another Chrome; SMOKE_OUT=<dir> saves screenshots.
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';

const PORT = 4183;
const BASE = `http://localhost:${PORT}`;
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const OUT = process.env.SMOKE_OUT;
if (OUT) mkdirSync(OUT, { recursive: true });
const CODIGO = 'itajuba-teste';

const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
process.on('exit', () => server.kill());
for (let i = 0; i < 50; i++) {
  try {
    if ((await fetch(`${BASE}/ia/`)).ok) break;
  } catch {
    // not up yet
  }
  await new Promise((r) => setTimeout(r, 200));
}

const browser = await chromium.launch({ executablePath: CHROME });
let failures = 0;
const check = (name, ok, extra = '') => {
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
  if (!ok) failures++;
};

// Synthetic cases (labelled as such); never shipped to the live page.
const base = { resultado: null, setor: null, semente: false, texto: 'Caso sintético de teste.' };
const CASOS = [
  { id: 'c1', titulo: 'E-mails em inglês para a diretoria', resumo: 'Revisa e-mails.', contexto: 'trabalho', funcao: 'Comunicação', nivel: 'deploy', escala: 'eu', maturidade: 'diario', ferramentas: [{ nome: 'ChatGPT', fabricante: 'OpenAI', modelo: null, tipo: 'assistente' }], conversar: false, nome: null },
  { id: 'c2', titulo: 'Agente de ordens do SAP', resumo: 'Sugere causa provável.', contexto: 'trabalho', funcao: 'Manutenção', nivel: 'reshape', escala: 'time', maturidade: 'escala', ferramentas: [{ nome: 'Claude', fabricante: 'Anthropic', modelo: null, tipo: 'assistente' }, { nome: 'n8n', fabricante: 'n8n', modelo: null, tipo: 'automacao' }], conversar: true, nome: 'Ana' },
  { id: 'c3', titulo: 'Cotação automática de frete', resumo: 'Produto novo.', contexto: 'trabalho', funcao: 'Logística', nivel: 'invent', escala: 'clientes', maturidade: 'escala', ferramentas: [{ nome: 'ChatGPT', fabricante: 'OpenAI', modelo: 'GPT-4', tipo: 'assistente' }], conversar: true, nome: null },
  { id: 'c4', titulo: 'Roteiro de viagem com três filhos', resumo: 'Planeja viagens.', contexto: 'pessoal', funcao: 'Família', nivel: 'deploy', escala: 'eu', maturidade: 'diario', ferramentas: [{ nome: 'Gemini', fabricante: 'Google', modelo: null, tipo: 'assistente' }], conversar: false, nome: null },
  { id: 'c5', titulo: 'Copilot para 2.000 engenheiros', resumo: 'Adoção ampla.', contexto: 'trabalho', funcao: 'Engenharia', nivel: 'deploy', escala: 'empresa', maturidade: 'escala', ferramentas: [{ nome: 'Microsoft Copilot', fabricante: 'Microsoft', modelo: null, tipo: 'assistente' }], conversar: false, nome: null },
  { id: 'c6', titulo: 'Tutor de cálculo para o filho', resumo: 'Estudo à noite.', contexto: 'ambos', funcao: 'Estudos', nivel: 'deploy', escala: 'eu', maturidade: 'diario', ferramentas: [{ nome: 'ChatGPT', fabricante: 'OpenAI', modelo: null, tipo: 'assistente' }], conversar: false, nome: null },
].map((c, i) => ({ ...base, ...c, criado_em: `2026-12-1${i}T15:00:00Z` }));
const SINTESE = {
  manchete: 'Seis casos sintéticos, do e-mail ao produto novo.',
  temas: [{ titulo: 'Agentes na operação', porque: 'Porque sim.', casos: ['c2', 'c3'] }],
  invent: [{ caso: 'c3', porque: 'Fatura com clientes.' }],
  duplas: [{ a: 'c2', b: 'c5', porque: 'Escala.' }],
  perguntas: ['Como medir?'],
  pauta: [{ minutos: 30, bloco: 'Abertura', detalhe: 'Quem é quem' }, { minutos: 60, bloco: 'Casos', detalhe: 'Três apresentações' }],
  criado_em: '2026-12-18T15:00:00Z',
  total_casos: 6,
};

async function pagina(viewport) {
  const ctx = await browser.newContext({ viewport });
  const novos = [];
  await ctx.route('**/api/ia', async (route) => {
    const r = route.request();
    if (r.headers()['x-ia-codigo'] !== CODIGO) return route.fulfill({ status: 401, json: { erro: 'código do grupo inválido' } });
    if (r.method() === 'GET') return route.fulfill({ json: { casos: [...novos, ...CASOS].reverse(), sintese: SINTESE } });
    const corpo = r.postDataJSON();
    if (corpo.acao === 'classificar')
      return route.fulfill({
        json: { campos: { titulo: 'Pesquisa de fornecedores', resumo: 'Pesquisa antes de negociar.', contexto: 'trabalho', funcao: 'Compras', nivel: 'deploy', escala: 'eu', maturidade: 'diario', ferramentas: [{ nome: 'Perplexity', fabricante: 'Perplexity', modelo: null, tipo: 'assistente' }], resultado: null, conversar: false } },
      });
    if (corpo.acao === 'salvar') {
      const caso = { ...base, ...corpo.campos, id: 'novo', nome: corpo.nome || null, criado_em: '2026-12-18T16:00:00Z', texto: corpo.texto };
      novos.push(caso);
      return route.fulfill({ status: 201, json: { caso } });
    }
    return route.fulfill({ status: 400, json: { erro: 'ação desconhecida' } });
  });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && !m.text().includes('401') && errors.push(m.text()));
  return { ctx, p, errors };
}

for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const tag = `${viewport.width}px`;
  const { ctx, p, errors } = await pagina(viewport);

  await p.goto(`${BASE}/ia/`);
  check(`${tag}: no code, the gate asks for it`, await p.locator('.portao input').isVisible());
  await p.fill('.portao input', 'chute');
  await p.click('.portao .botao');
  await p.waitForSelector('#erro-portao');
  check(`${tag}: a wrong code is refused with a way out`, (await p.locator('#erro-portao').innerText()).includes('Código errado'));

  await p.goto(`${BASE}/ia/?c=${CODIGO}`);
  await p.waitForSelector('.nota');
  check(`${tag}: the code leaves the address bar`, !p.url().includes('c='));
  check(`${tag}: six notes on the board`, (await p.locator('.nota').count()) === 6);
  check(`${tag}: invent note sits in the invent band`, (await p.locator('.faixa').first().locator('.nota').count()) === 1);
  check(`${tag}: the list has six rows`, (await p.locator('.lista tbody tr').count()) === 6);
  check(`${tag}: title block counts six`, (await p.locator('.carimbo-folha').first().innerText()).includes('6'));

  const barras = p.locator('.ferr-ranking .barra');
  check(`${tag}: tools board ranks ChatGPT first with 3 cases`, (await barras.first().innerText()).includes('ChatGPT') && (await barras.first().locator('.barra-valor').innerText()) === '3');
  check(`${tag}: tools board lists the stated model`, (await p.locator('.ferr-modelos').innerText()).includes('GPT-4'));
  await barras.first().click();
  check(`${tag}: picking a tool filters the board`, (await p.locator('.prancha .nota').count()) === 3);
  await p.locator('.filtro-ferr').click();
  check(`${tag}: clearing the tool filter brings all notes back`, (await p.locator('.prancha .nota').count()) === 6);

  await p.fill('.novo textarea', 'Uso o Perplexity para pesquisar fornecedores antes de cada negociação.');
  await p.click('.novo .botao');
  await p.waitForSelector('.carimbo-edicao');
  check(`${tag}: the model's proposal is editable`, (await p.locator('.carimbo-edicao input').first().inputValue()) === 'Pesquisa de fornecedores');
  check(`${tag}: the tools come separated, one row each`, (await p.locator('.pecas tbody tr').count()) === 1 && (await p.locator('.pecas input').first().inputValue()) === 'Perplexity');
  await p.locator('.carimbo-edicao label.seg', { hasText: 'Meu time' }).click();
  await p.click('text=Pregar na prancha');
  await p.waitForSelector('.nota-recente');
  check(`${tag}: the new case lands as item 7 with its revision cloud`, (await p.locator('.nota-recente .balao').innerText()) === '7' && (await p.locator('.nota-recente .nuvem').count()) === 1);
  check(`${tag}: the correction stuck (team scale)`, (await p.locator('.casa[data-escala="Meu time"] .nota-recente').count()) === 1);
  check(`${tag}: the revisions table shows it first`, (await p.locator('.revisoes tbody tr').first().innerText()).includes('Pesquisa de fornecedores'));

  await p.locator('.nota', { hasText: 'Agente de ordens do SAP' }).click();
  await p.waitForSelector('.detalhe');
  check(`${tag}: detail shows who and the original text`, (await p.locator('.detalhe').innerText()).includes('Ana'));
  if (OUT) await p.screenshot({ path: `${OUT}/detalhe-${tag}.png` });
  await p.keyboard.press('Escape');
  check(`${tag}: Escape closes the detail`, (await p.locator('.detalhe').count()) === 0);

  check(`${tag}: synthesis shows the headline`, (await p.locator('.manchete').innerText()).includes('Seis casos'));
  await p.click('text=Apresentar');
  await p.waitForSelector('.slide.ativo');
  await p.keyboard.press('ArrowRight');
  check(`${tag}: slides advance with the keyboard`, (await p.locator('.slides-controles .num').innerText()).startsWith('2 /'));
  if (OUT) await p.screenshot({ path: `${OUT}/slide-${tag}.png` });
  await p.keyboard.press('Escape');

  const width = await p.evaluate(() => document.documentElement.scrollWidth);
  check(`${tag}: no sideways scroll`, width <= viewport.width, `${width}px`);
  check(`${tag}: no errors`, errors.length === 0, errors.join(' | '));
  if (OUT) await p.screenshot({ path: `${OUT}/ia-${tag}.png`, fullPage: true });
  await ctx.close();
}

await browser.close();
console.log(failures ? `\n${failures} failure(s).` : '\n/ia/ collects, corrects, pins and presents.');
process.exit(failures ? 1 : 0);
