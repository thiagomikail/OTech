import type { Campos, Caso, Sintese } from './tipos';

const CHAVE_CODIGO = 'ia:codigo';
const CHAVE_ADMIN = 'ia:admin';

/** Lê ?c= (código do grupo) e ?admin= da URL uma vez, guarda e limpa a barra de endereço. */
export function capturarCredenciais() {
  const url = new URL(window.location.href);
  const c = url.searchParams.get('c');
  const a = url.searchParams.get('admin');
  if (c) localStorage.setItem(CHAVE_CODIGO, c.trim());
  if (a) localStorage.setItem(CHAVE_ADMIN, a.trim());
  if (c || a) {
    url.searchParams.delete('c');
    url.searchParams.delete('admin');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
  }
}

export const codigoSalvo = () => localStorage.getItem(CHAVE_CODIGO) ?? '';
export const guardarCodigo = (c: string) => localStorage.setItem(CHAVE_CODIGO, c.trim());
export const esquecerCodigo = () => localStorage.removeItem(CHAVE_CODIGO);
export const ehAdmin = () => !!localStorage.getItem(CHAVE_ADMIN);

export class ErroApi extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function chamar<T>(metodo: 'GET' | 'POST', corpo?: object): Promise<T> {
  const headers: Record<string, string> = { 'x-ia-codigo': codigoSalvo() };
  const admin = localStorage.getItem(CHAVE_ADMIN);
  if (admin) headers['x-ia-admin'] = admin;
  if (corpo) headers['content-type'] = 'application/json';
  let r: Response;
  try {
    r = await fetch('/api/ia', { method: metodo, headers, body: corpo ? JSON.stringify(corpo) : undefined });
  } catch {
    throw new ErroApi('Sem conexão agora. Seu texto continua aqui.', 0);
  }
  const dados = (await r.json().catch(() => ({}))) as T & { erro?: string };
  if (!r.ok) throw new ErroApi(dados.erro ?? `Erro ${r.status}`, r.status);
  return dados;
}

export const listar = () => chamar<{ casos: Caso[]; sintese: Sintese | null }>('GET');
export const classificar = (texto: string) => chamar<{ campos?: Campos; foraDoAssunto?: boolean }>('POST', { acao: 'classificar', texto });
export const salvar = (texto: string, campos: Campos, nome: string, setor: string) =>
  chamar<{ caso: Caso }>('POST', { acao: 'salvar', texto, campos, nome, setor });
export const gerarSintese = () => chamar<{ sintese: Sintese }>('POST', { acao: 'sintese' });
