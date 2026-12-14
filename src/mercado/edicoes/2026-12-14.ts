import type { Edicao } from "../tipos";

/**
 * Escrita na manhã de segunda, 14 dez 2026, antes da abertura — depois da
 * alta do Fed (4–4,25%, com mais duas no mapa de 2027), da inflação de
 * novembro negativa no mês, do petróleo na mínima desde agosto e do
 * orçamento provisório até 19 mar 2027. Sem cotação no container: os números
 * do termômetro vêm das reportagens de sexta, 11 dez.
 */
export const edicao: Edicao = {
  semana: "2026-12-14",
  publicadaEm: "2026-12-14T11:43:55Z",
  manchete: "O Fed subiu, o petróleo caiu e a IA se dividiu",
  leitura:
    "O Fed subiu pra 4–4,25% por unanimidade e o mapa mostra mais duas altas em 2027. Na quinta, mesmo com a inflação de novembro em −0,1% no mês, o S&P caiu 2,9% num dia, com um novo susto sobre o financiamento da IA; fechou a semana em −3,2%. " +
    "Dentro da IA, o mercado separou quem fatura: a Broadcom subiu 10,6% com o guia de IA de US$ 125 bi, enquanto CoreWeave e companhia caíram 15% a 17%. " +
    "O petróleo foi a US$ 77, a mínima desde agosto, e o juro de 10 anos recuou pra 4,88%. A paralisação do governo foi evitada até 19 mar. " +
    "A semana tem Oracle hoje, varejo na quarta e Micron na quinta. Postura defensiva: quem fatura com IA, título longo com o petróleo caindo e companhia aérea.",
  postura: "defensiva",

  termometro: [
    { simbolo: "^GSPC", nome: "S&P 500", valor: 7066.17, unidade: "pts", leitura: "−3,2% na semana; −2,9% só na quinta, com 90% das ações em queda." },
    { simbolo: "^IXIC", nome: "Nasdaq", valor: 23587.96, unidade: "pts", leitura: "−2,5% na semana; o chip devolveu metade da quinta na sexta." },
    { simbolo: "^TNX", nome: "Juro de 10 anos", valor: 4.88, unidade: "%", leitura: "A menor desde 9 nov: o petróleo e o susto da IA valeram mais que o Fed." },
    { simbolo: "^VIX", nome: "VIX (medo)", valor: 23.25, unidade: "pts", leitura: "Subiu na quinta, recuou 11% na sexta." },
    { simbolo: "CL=F", nome: "Petróleo WTI", valor: 77.2, unidade: "US$", leitura: "−5,75% na sexta: a mínima desde agosto, com notícias do Irã." },
    { simbolo: "GC=F", nome: "Ouro", valor: 3727, unidade: "US$", leitura: "−1,4% na semana, com o dólar na sequência mais longa de alta desde 2024." },
    { simbolo: "BTC-USD", nome: "Bitcoin", valor: 47000, unidade: "US$", leitura: "Perto de US$ 47 mil, sem reação." },
    { simbolo: "DX-Y.NYB", nome: "Dólar (DXY)", valor: 105.5, unidade: "pts", leitura: "+0,6% na semana: a sequência de alta mais longa desde 2024." },
  ],

  ideias: [
    {
      id: "2026-12-14-avgo",
      instrumento: "acao",
      ativo: "AVGO",
      nome: "Broadcom",
      titulo: "Broadcom depois do balanço",
      tese:
        "Na semana em que o mercado castigou a IA que depende de dinheiro alheio, a Broadcom mostrou o contrário: chip de IA +245% e o guia de 2027 subindo de US$ 115 bi pra 125 bi. Ação que surpreende pra cima costuma seguir subindo por semanas.",
      direcao: "alta",
      horizonte: "mes",
      vence: "2027-01-08",
      alvo: 8,
      stop: 5,
      tamanho: 3,
      confianca: 4,
      catalisador: { dia: "2026-12-17", oque: "Micron divulga, depois do fechamento" },
      bases: [
        {
          tipo: "resultado",
          texto: "Receita de US$ 35,4 bi (+97%) contra 34,9 esperados; chip de IA a US$ 22,3 bi (+245%); guia do próximo trimestre em US$ 38,7 bi contra 37,2 esperados.",
          fonte: { nome: "Stock Analysis", url: "https://stockanalysis.com/news/avgo-q4-fy2026-earnings-beat/" },
        },
        {
          tipo: "historico",
          texto: "Drift pós-resultado: surpresa positiva costuma seguir rendendo por 30 a 60 dias (Bernard & Thomas, 1989).",
          fonte: { nome: "Wikipedia", url: "https://en.wikipedia.org/wiki/Post%E2%80%93earnings-announcement_drift" },
        },
        {
          tipo: "noticia",
          texto: "Broadcom +10,6% na semana enquanto CoreWeave, Nebius e IREN caíram 15% a 17%: o mercado separou quem fatura com IA de quem se endivida pra ela.",
          fonte: { nome: "Benzinga", url: "https://www.benzinga.com/opinion/26/12/64107222/last-week-a-broad-selloff-not-a-crash" },
        },
      ],
      contra: [
        "O Hock Tan não reafirmou as metas de longo prazo (US$ 230 bi de IA) que os analistas citaram na teleconferência.",
        "Se o susto do financiamento da IA crescer (OpenAI, Oracle), nem quem fatura escapa — a Microsoft de 2 nov mostrou isso.",
        "O Fed promete mais duas altas em 2027: juro alto pesa em ação de crescimento.",
        "Já subiu 10,6% na semana: parte da surpresa está no preço.",
      ],
      invalida:
        "A Oracle ou a Micron cortando o investimento em IA nesta semana, ou a ação devolvendo o salto do balanço. Stop de 5%.",
    },
    {
      id: "2026-12-14-tlt",
      instrumento: "etf",
      ativo: "TLT",
      nome: "iShares 20+ Year Treasury Bond ETF",
      titulo: "Título longo com o petróleo caindo",
      tese:
        "O petróleo caiu pra mínima desde agosto e puxou a inflação de novembro pra −0,1% no mês. O Fed fez a alta que estava no preço; o mercado já espera só mais duas. Com energia mais barata, a inflação do começo de 2027 deve ceder, e o título longo ganha.",
      direcao: "alta",
      horizonte: "mes",
      vence: "2027-01-08",
      alvo: 5,
      stop: 3,
      tamanho: 3,
      confianca: 4,
      catalisador: { dia: "2026-12-16", oque: "Vendas no varejo (nov), 8h30" },
      bases: [
        {
          tipo: "dado",
          texto: "CPI de novembro −0,1% no mês (gasolina −8,6%), núcleo +0,2% — abaixo dos três meses de +0,3% anteriores.",
          fonte: { nome: "BLS", url: "https://www.bls.gov/news.release/cpi.nr0.htm" },
        },
        {
          tipo: "noticia",
          texto: "A queda do petróleo e o susto da IA levaram a um rali dos títulos na semana; o 10 anos fechou em 4,88%, o menor desde 9 nov.",
          fonte: { nome: "Yahoo Finance", url: "https://finance.yahoo.com/economy/policy/articles/weekly-spread-oil-slide-ai-004434270.html" },
        },
        {
          tipo: "historico",
          texto: "Nos seis meses depois do pico do juro do Fed, Treasuries de 10 anos ou mais renderam em média +10%.",
          fonte: { nome: "Advisor Perspectives", url: "https://www.advisorperspectives.com/articles/2023/07/17/its-time-to-buy-long-term-bonds-as-peak-rates-near" },
        },
      ],
      contra: [
        "O mapa do Fed mostra o juro em 4,6% no fim de 2027: o pico ainda não chegou.",
        "O núcleo anual subiu de 2,6% (set) pra 2,9% (nov): a tendência ainda é de alta.",
        "O Trump atacou o Fed depois da alta; pressão política sobre o Fed costuma subir o prêmio do título longo.",
        "A ideia de título longo de 16 nov andou a favor sem chegar ao alvo: o padrão histórico depende de o Fed parar, e ele ainda não parou.",
      ],
      invalida:
        "O 10 anos de volta acima de 5,05%, ou o petróleo voltando acima de US$ 85. Stop de 3%.",
    },
    {
      id: "2026-12-14-jets",
      instrumento: "etf",
      ativo: "JETS",
      nome: "U.S. Global Jets ETF",
      titulo: "Companhia aérea com o combustível mais barato",
      tese:
        "Combustível é o maior custo de uma companhia aérea, e o petróleo caiu ~13% desde o meio de novembro. As ações sobem no dia da queda, mas o lucro só aparece no trimestre seguinte — e o excesso de oferta que a IEA projeta pra 2027 sustenta o preço baixo.",
      direcao: "alta",
      horizonte: "mes",
      vence: "2027-01-08",
      alvo: 8,
      stop: 5,
      tamanho: 2,
      confianca: 2,
      catalisador: { dia: "2026-12-16", oque: "Estoques semanais de petróleo (EIA), 10h30" },
      bases: [
        {
          tipo: "noticia",
          texto: "United e American subiram 5%, Southwest e Delta 4%, no dia em que o petróleo caiu mais de 5% com notícias do Oriente Médio.",
          fonte: { nome: "Finviz", url: "https://finviz.com/news/432722/us-airline-shares-rise-as-brent-and-wti-crude-prices-fall-more-than-5-amid-middle-east-developments" },
        },
        {
          tipo: "dado",
          texto: "Na inflação de novembro, energia caiu 4,6% e gasolina 8,6% no mês.",
          fonte: { nome: "CBS News", url: "https://www.cbsnews.com/news/cpi-report-inflation-november-2026/" },
        },
      ],
      contra: [
        "Companhia aérea é ação de risco: num dia como a quinta (−2,9% no S&P), cai mais que o índice.",
        "Um ataque em Ormuz devolve o petróleo a US$ 85 num dia.",
        "O consumo está fraco: o gasto real ficou parado em outubro, e o emprego encolheu em novembro.",
        "Soma com a energia de baixa (16 nov) e o título longo: três ideias que ganham com o petróleo caindo.",
      ],
      invalida:
        "O petróleo de volta acima de US$ 85, ou as vendas no varejo de quarta vindo negativas de novo. Stop de 5%.",
    },
  ],

  evitar: [
    {
      ativo: "ORCL",
      porque: "Divulga hoje à noite. A trava de baixa de 7 dez já está aberta até sexta; não dobrar a aposta num evento binário.",
    },
    {
      ativo: "MU",
      porque: "Micron divulga quinta com as opções pagando ±10,6%, acima da média de 7,6%. Cara ou coroa.",
    },
    {
      ativo: "XLE",
      porque: "O petróleo já caiu pra mínima desde agosto e a ideia de baixa de 16 nov venceu sexta. Vender agora é correr atrás.",
    },
    {
      ativo: "BTC",
      porque: "Parado perto de US$ 47 mil depois de cair à metade do recorde. Sem fluxo novo pra nenhum lado.",
    },
    {
      ativo: "ANT",
      porque: "Esta edição é escrita com o Claude, da Anthropic — conflito de interesse. Fica fora por regra.",
    },
  ],

  agenda: [
    { dia: "2026-12-14", hora: "depois do fechamento", oque: "Oracle divulga", porque: "Metade da carteira de contratos é ligada à OpenAI; decide a trava de baixa de 7 dez.", peso: 3 },
    { dia: "2026-12-15", hora: "8h30", oque: "Inflação ao produtor PPI (nov)", porque: "Confirma ou não a folga do petróleo.", peso: 2 },
    { dia: "2026-12-16", hora: "8h30", oque: "Vendas no varejo (nov)", porque: "Esperam zero no mês: o primeiro retrato das compras de fim de ano.", peso: 2 },
    { dia: "2026-12-17", hora: "depois do fechamento", oque: "Micron e Nike divulgam", porque: "Micron é o termômetro da memória pra IA; Nike, do consumidor.", peso: 3 },
    { dia: "2026-12-18", oque: "Vencimento das opções de dezembro", porque: "Fecham as travas do S&P (2 e 23 nov), do chip, da Nasdaq e da Oracle.", peso: 2 },
    { dia: "2027-03-19", oque: "Acaba o novo orçamento provisório", porque: "Dez projetos de orçamento ainda abertos, já com o Congresso de maioria democrata.", peso: 2 },
  ],

  apostas: [
    {
      pergunta: "Paralisação do governo em 2027",
      casa: "Kalshi",
      fonte: { nome: "Yahoo News", url: "https://www.yahoo.com/news/politics/articles/government-shutdown-december-2026-odds-164309424.html" },
      prob: 0.65,
      leitura: "Preço de antes do acordo de 11 dez. O provisório empurrou a briga pra 19 mar, já com o Congresso novo — e sem o dinheiro da guerra do Irã que a Casa Branca queria.",
    },
  ],

  congresso: [
    {
      nome: "Orçamento provisório até 19 mar 2027 (H.R. 1520)",
      situacao: "Aprovado na Câmara (344–74) e no Senado, sancionado em 12 dez. Mantém o gasto atual, dá o ano inteiro a obras militares e veteranos, e deixa de fora o dinheiro extra da guerra do Irã.",
      quando: "2027-03-19",
      afeta: "Defesa (sem o dinheiro extra) e o risco de paralisação, adiado pro primeiro trimestre.",
      fonte: { nome: "SpacePolicyOnline", url: "https://spacepolicyonline.com/news/shutdown-averted-as-senate-approves-cr-through-march-19-2027/" },
    },
  ],

  revisao:
    "Fechou a aposta mais antiga: o Fed subiu em 9 dez (12 a 0) e a ideia de que ele manteria o juro, comprada a 0,24 em 2 nov, perdeu o 1% inteiro. O emprego de setembro ainda apontava pra ela; outubro e a inflação viraram o jogo. " +
    "Seguro curto do S&P (7 dez, vencia sexta): o S&P caiu 3,2% na semana, além do strike vendido (−3%) — se o fechamento de sexta confirmou, a trava pagou a largura toda (~+275% sobre o débito). " +
    "As que venceram sexta: o título longo de 16 nov fechou a favor (10 anos de 5,15% pra 4,88%), mas provavelmente sem tocar o alvo de 6%; a energia de baixa de 16 nov teve o petróleo de US$ 88,56 pra US$ 77,20 — a tela diz se o alvo de 7% foi tocado antes. " +
    "Ouro (7 dez): −1,4% na semana, segue aberto. Dólar (30 nov): a favor, segue até sexta. Oracle (7 dez): o balanço é hoje à noite. " +
    "O que muda no método: duas das três ideias desta semana ganham com o petróleo caindo, e a energia de baixa já ganhou com ele. Fica registrado como concentração — se o petróleo virar, as duas caem juntas.",
};
