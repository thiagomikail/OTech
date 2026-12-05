/**
 * Só vira link o que é do site (#âncora, /página), http(s) ou mailto.
 *
 * O texto das respostas da caixa de perguntas vem do Gemini, e as fontes das
 * edições vêm da rodada de segunda, que lê a web: um `javascript:` ali seria
 * código rodando na página de quem clicasse — o React 18 não bloqueia. Fora
 * dessa lista, o texto aparece sem link.
 */
export function hrefSeguro(url: string | null | undefined): string | null {
  const u = (url ?? '').trim();
  return /^(#|\/(?![/\\])|https?:\/\/|mailto:)/i.test(u) ? u : null;
}
