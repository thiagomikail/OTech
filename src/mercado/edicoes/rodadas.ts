import type { Rodada } from "../tipos";

/**
 * O registro das rodadas de segunda, da mais nova pra mais antiga. Quem
 * escreve é a sessão de segunda, no fim (`COMO-PUBLICAR.md`, passo 9) —
 * também quando falha ou quando não há nada a fazer. Como a edição, rodada
 * registrada não se reescreve: cada rodada é uma entrada nova no topo.
 *
 * Este arquivo vai pra vitrine pública junto com as edições: nada de endereço
 * do app, token ou caminho de máquina nas notas.
 */
export const RODADAS: Rodada[] = [
  {
    semana: "2026-12-14",
    em: "2026-12-14T11:43:55Z",
    resultado: "ok",
    etapas: [
      { etapa: "acesso", estado: "ok" },
      { etapa: "previsoes", estado: "ok", nota: "Resolvida: 'Fed mantém em dezembro' (2 nov) perdeu — o Fed subiu em 9 dez." },
      { etapa: "pesquisa", estado: "ok" },
      { etapa: "edicao", estado: "ok" },
      { etapa: "testes-bancada", estado: "ok" },
      { etapa: "testes-otech", estado: "ok" },
    ],
    resumo: "Edição nova com 3 ideias (Broadcom, título longo, companhia aérea) e a primeira previsão resolvida: a aposta contra a alta do Fed perdeu.",
  },
  {
    semana: "2026-12-07",
    em: "2026-12-07T11:44:38Z",
    resultado: "ok",
    etapas: [
      { etapa: "acesso", estado: "ok" },
      { etapa: "previsoes", estado: "ok", nota: "A única previsão aberta (Fed mantém em dezembro) resolve quarta, 9 dez; nada resolveu ainda." },
      { etapa: "pesquisa", estado: "ok" },
      { etapa: "edicao", estado: "ok" },
      { etapa: "testes-bancada", estado: "ok" },
      { etapa: "testes-otech", estado: "ok" },
    ],
    resumo: "Edição nova com 3 ideias (ouro, seguro curto no S&P pra semana do Fed, trava de baixa na Oracle) e a revisão de 30 nov: bitcoin de baixa no alvo.",
  },
  {
    semana: "2026-11-30",
    em: "2026-11-30T11:44:52Z",
    resultado: "ok",
    etapas: [
      { etapa: "acesso", estado: "ok" },
      { etapa: "previsoes", estado: "ok", nota: "A única previsão aberta (Fed mantém em dezembro) resolve em 9 dez; nada resolveu." },
      { etapa: "pesquisa", estado: "ok" },
      { etapa: "edicao", estado: "ok" },
      { etapa: "testes-bancada", estado: "ok" },
      { etapa: "testes-otech", estado: "ok" },
    ],
    resumo: "Edição nova com 3 ideias (empresa pequena em dezembro, dólar, bitcoin de baixa) e a revisão de 23 nov: o repique veio, puxado pela volta do Huang.",
  },
  {
    semana: "2026-11-23",
    em: "2026-11-23T11:44:20Z",
    resultado: "ok",
    etapas: [
      { etapa: "acesso", estado: "ok" },
      { etapa: "previsoes", estado: "ok", nota: "A única previsão aberta (Fed mantém em dezembro) resolve em 9 dez; nada resolveu." },
      { etapa: "pesquisa", estado: "ok" },
      { etapa: "edicao", estado: "ok" },
      { etapa: "testes-bancada", estado: "ok" },
      { etapa: "testes-otech", estado: "ok" },
    ],
    resumo: "Edição nova com 3 ideias (trava de alta no S&P, consumo básico, repique curto na Nasdaq) e a revisão de 16 nov: o seguro de baixa na Nasdaq pagou.",
  },
  {
    semana: "2026-11-16",
    em: "2026-11-16T11:45:33Z",
    resultado: "ok",
    etapas: [
      { etapa: "acesso", estado: "ok" },
      { etapa: "previsoes", estado: "ok", nota: "A única previsão aberta (Fed mantém em dezembro) resolve em 9 dez; nada resolveu." },
      { etapa: "pesquisa", estado: "ok" },
      { etapa: "edicao", estado: "ok" },
      { etapa: "testes-bancada", estado: "ok" },
      { etapa: "testes-otech", estado: "ok" },
    ],
    resumo: "Edição nova com 3 ideias (título longo, seguro de baixa na Nasdaq, energia de baixa) e a revisão de 9 nov: bitcoin de baixa no alvo, ouro no stop.",
  },
  {
    semana: "2026-11-09",
    em: "2026-11-09T11:46:57Z",
    resultado: "ok",
    etapas: [
      { etapa: "acesso", estado: "ok" },
      { etapa: "previsoes", estado: "ok", nota: "A única previsão aberta (Fed em dezembro) vence em 9 dez; nada resolveu." },
      { etapa: "pesquisa", estado: "ok" },
      { etapa: "edicao", estado: "ok" },
      { etapa: "testes-bancada", estado: "ok" },
      { etapa: "testes-otech", estado: "ok" },
    ],
    resumo: "Edição nova com 3 ideias (trava de alta no chip, ouro, bitcoin de baixa) e a revisão da estreia, que apanhou da eleição.",
  },
  {
    semana: "2026-11-02",
    em: "2026-11-02T11:40:51Z",
    resultado: "falhou",
    etapas: [
      {
        etapa: "acesso",
        estado: "falhou",
        nota: "A sessão agendada abriu sem os repositórios e sem permissão de gravar: não leu o roteiro nem gravou nada.",
      },
    ],
    resumo:
      "Não rodou. A edição de 2 nov já estava publicada desde 29 out e nenhuma previsão tinha resolvido, então nada se perdeu. Registro feito depois, no mesmo dia, ao corrigir o acesso.",
  },
];
