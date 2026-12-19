/** O vocabulário do /ia/. Espelha api/ia.ts (que o navegador não importa). */

export type Nivel = 'deploy' | 'reshape' | 'invent';
export type Contexto = 'pessoal' | 'trabalho' | 'ambos';
export type Escala = 'eu' | 'time' | 'empresa' | 'clientes';
export type Maturidade = 'testando' | 'diario' | 'escala';
export type TipoFerramenta = 'assistente' | 'codigo' | 'area' | 'automacao' | 'plataforma';
export type Ferramenta = { nome: string; fabricante: string; modelo: string | null; tipo: TipoFerramenta };

export type Campos = {
  titulo: string;
  resumo: string;
  contexto: Contexto;
  funcao: string;
  nivel: Nivel;
  escala: Escala;
  maturidade: Maturidade;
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
  criado_em: string;
  total_casos: number;
};

/** Com o número de item (1 = o primeiro caso enviado), como numa lista de materiais. */
export type CasoNumerado = Caso & { item: number };

export const NIVEIS: { id: Nivel; rotulo: string; frase: string }[] = [
  { id: 'invent', rotulo: 'Invent', frase: 'Negócio ou produto novo' },
  { id: 'reshape', rotulo: 'Reshape', frase: 'Processo redesenhado' },
  { id: 'deploy', rotulo: 'Deploy', frase: 'Produtividade do dia a dia' },
];

export const ESCALAS: { id: Escala; rotulo: string }[] = [
  { id: 'eu', rotulo: 'Só eu' },
  { id: 'time', rotulo: 'Meu time' },
  { id: 'empresa', rotulo: 'A empresa' },
  { id: 'clientes', rotulo: 'Clientes' },
];

export const CONTEXTOS: { id: Contexto; rotulo: string }[] = [
  { id: 'trabalho', rotulo: 'Trabalho' },
  { id: 'pessoal', rotulo: 'Pessoal' },
  { id: 'ambos', rotulo: 'Os dois' },
];

export const MATURIDADES: { id: Maturidade; rotulo: string }[] = [
  { id: 'testando', rotulo: 'Testando' },
  { id: 'diario', rotulo: 'Uso todo dia' },
  { id: 'escala', rotulo: 'Em escala, medido' },
];

export const TIPOS: { id: TipoFerramenta; rotulo: string }[] = [
  { id: 'assistente', rotulo: 'Assistente' },
  { id: 'codigo', rotulo: 'Código' },
  { id: 'area', rotulo: 'De uma área' },
  { id: 'automacao', rotulo: 'Automação' },
  { id: 'plataforma', rotulo: 'API e nuvem' },
];

export const nomes = (fs: Ferramenta[]) => fs.map((f) => (f.modelo ? `${f.nome} (${f.modelo})` : f.nome)).join(', ');

export const rotulo = <T extends string>(lista: { id: T; rotulo: string }[], id: T) => lista.find((x) => x.id === id)?.rotulo ?? id;

export const TEXTO_MIN = 20;
export const TEXTO_MAX = 4000;

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
/** "18 dez 2026" — datas sempre absolutas. */
export function dataCurta(iso: string) {
  const d = new Date(iso);
  return `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}`;
}

/** Inclinação estável de cada nota, derivada do id (sempre a mesma pra o mesmo caso). */
export function inclinacao(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return ((Math.abs(h) % 7) - 3) * 0.7;
}

export function numerar(casos: Caso[]): CasoNumerado[] {
  const crescente = [...casos].sort((a, b) => a.criado_em.localeCompare(b.criado_em));
  return crescente.map((c, i) => ({ ...c, item: i + 1 }));
}
