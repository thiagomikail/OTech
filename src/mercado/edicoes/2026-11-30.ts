import type { Edicao } from "../tipos";

/**
 * Escrita na manhã de segunda, 30 nov 2026, antes da abertura — depois da
 * melhor semana de Ação de Graças do S&P desde 2008 (+5,6%), da volta do
 * Jensen Huang à Nvidia e do PCE de outubro com núcleo em 3,3%. Sem cotação
 * no container: os números do termômetro vêm das reportagens de sexta, 27 nov.
 */
export const edicao: Edicao = {
  semana: "2026-11-30",
  publicadaEm: "2026-11-30T11:44:52Z",
  manchete: "O repique veio; agora o emprego, o Huang no Senado e o Fed",
  leitura:
    "A bolsa devolveu boa parte do tombo: S&P +5,6% e Nasdaq +6,7% na semana do feriado, puxados pela volta do Jensen Huang à Nvidia (+31% na segunda). Ainda assim, novembro fecha no vermelho. " +
    "A economia está forte e a inflação não cede: PIB do 3º trimestre revisado pra 4,3% e núcleo do PCE em 3,3%, o maior desde 2023. A alta do Fed em 9 dez está ~99% no preço, e o Fed já está em silêncio. " +
    "A semana tem o Huang na Câmara (terça) e no Senado (quinta) e o emprego de novembro na sexta. " +
    "Postura neutra: dezembro costuma ser bom pra bolsa, o dólar tem o Fed a favor, e o bitcoin segue sem comprador.",
  postura: "neutra",

  termometro: [
    { simbolo: "^GSPC", nome: "S&P 500", valor: 7297, unidade: "pts", leitura: "+5,6% na semana, a melhor de Ação de Graças desde 2008. Ainda −3,7% em novembro." },
    { simbolo: "^IXIC", nome: "Nasdaq", valor: 24129, unidade: "pts", leitura: "+6,7% na semana com a volta do Huang; −5,1% no mês." },
    { simbolo: "^TNX", nome: "Juro de 10 anos", valor: 4.94, unidade: "%", leitura: "Parado perto de 4,9%: a alta de dezembro já está no preço." },
    { simbolo: "^VIX", nome: "VIX (medo)", valor: 23.81, unidade: "pts", leitura: "Caiu de ~36 pra ~24 em uma semana. Ainda acima da média." },
    { simbolo: "CL=F", nome: "Petróleo WTI", valor: 82.81, unidade: "US$", leitura: "Perto da mínima desde o começo da guerra: o excesso de oferta da IEA pesa." },
    { simbolo: "GC=F", nome: "Ouro", valor: 3668.5, unidade: "US$", leitura: "Subiu ~3% na sexta, mas segue ~20% abaixo do topo de agosto." },
    { simbolo: "BTC-USD", nome: "Bitcoin", valor: 59400, unidade: "US$", leitura: "Abaixo de US$ 60 mil: novembro caminha pra −23%, o pior desde 2018." },
    { simbolo: "DX-Y.NYB", nome: "Dólar (DXY)", valor: 104, unidade: "pts", leitura: "Na máxima em 19 meses, com o Fed subindo e a economia crescendo 4,3%." },
  ],

  ideias: [
    {
      id: "2026-11-30-iwm",
      instrumento: "etf",
      ativo: "IWM",
      nome: "iShares Russell 2000 ETF",
      titulo: "Empresa pequena em dezembro, com a economia a 4,3%",
      tese:
        "Dezembro é um dos meses mais fortes da bolsa americana, e a economia mostrou o melhor trimestre em três anos. Empresa pequena depende mais da economia doméstica e ficou pra trás no ano: é onde o repique tem mais espaço.",
      direcao: "alta",
      horizonte: "mes",
      vence: "2026-12-31",
      alvo: 6,
      stop: 4,
      tamanho: 2,
      confianca: 4,
      catalisador: { dia: "2026-12-04", oque: "Relatório de emprego de novembro, 8h30" },
      bases: [
        {
          tipo: "historico",
          texto: "Desde 1950, dezembro rendeu em média +1,4% no S&P e foi positivo em ~72% dos anos — o terceiro mês que mais sobe.",
          fonte: { nome: "Investing.com", url: "https://investing.com/analysis/december-seasonality-and-the-santa-claus-rally-200269960" },
        },
        {
          tipo: "dado",
          texto: "PIB do 3º trimestre revisado de 3,4% pra 4,3% ao ano (esperavam 3,5%), e a renda pessoal subiu 0,7% em outubro.",
          fonte: { nome: "Benzinga", url: "https://www.benzinga.com/markets/economic-data/26/11/63619838/pce-inflation-october-gdp-second-estimate" },
        },
        {
          tipo: "noticia",
          texto: "Melhor semana de Ação de Graças do S&P desde 2008, com todos os setores em alta na sexta.",
          fonte: { nome: "Fox Business", url: "https://www.foxbusiness.com/markets/wall-street-stages-major-comeback-thanksgiving-shortened-trading-week" },
        },
      ],
      contra: [
        "O padrão de dezembro é do S&P, não das pequenas; e os três últimos fins de ano (2023 a 2025) foram negativos na janela do Papai Noel.",
        "A alta do Fed em 9 dez pesa mais em empresa pequena, que se financia com juro flutuante — a edição de 2 nov evitou o IWM por isso.",
        "Soma com as duas travas de alta no S&P (2 e 23 nov): a carteira já está comprada em bolsa.",
        "Emprego fraco na sexta pode ler como economia esfriando.",
      ],
      invalida:
        "S&P voltando abaixo de 6.900 (a mínima de 20 nov), ou o Fed sinalizando mais de uma alta em 9 dez. Stop de 4%.",
    },
    {
      id: "2026-11-30-uup",
      instrumento: "etf",
      ativo: "UUP",
      nome: "Invesco DB US Dollar Index Bullish Fund",
      titulo: "Dólar com o Fed a favor",
      tese:
        "O Fed é um dos poucos bancos centrais subindo juro, com a economia crescendo 4,3% e o núcleo da inflação em 3,3%. Enquanto isso durar, o dinheiro do mundo rende mais em dólar.",
      direcao: "alta",
      horizonte: "mes",
      vence: "2026-12-18",
      alvo: 3,
      stop: 2,
      tamanho: 3,
      confianca: 2,
      catalisador: { dia: "2026-12-04", oque: "Relatório de emprego de novembro, 8h30" },
      bases: [
        {
          tipo: "dado",
          texto: "Núcleo do PCE em 3,3% no ano (esperavam 3,2%), o maior desde novembro de 2023; terceiro mês seguido de +0,3%. PIB a 4,3%.",
          fonte: { nome: "Benzinga", url: "https://www.benzinga.com/markets/economic-data/26/11/63619838/pce-inflation-october-gdp-second-estimate" },
        },
        {
          tipo: "noticia",
          texto: "O índice do dólar está perto de 104, a máxima em 19 meses, e subiu mesmo na semana do pânico de 20 nov.",
          fonte: { nome: "CoinDesk", url: "https://www.coindesk.com/daybook-us/2026/11/20/bitcoin-stocks-and-gold-traders-getting-nervous-and-volatility-gauges-are-surging" },
        },
      ],
      contra: [
        "A alta de dezembro já está ~99% no preço: o dólar precisa de uma segunda alta pra seguir subindo.",
        "Emprego fraco na sexta (esperam 80–90 mil, contra 165 mil em outubro) pode tirar o Fed de 2027.",
        "Dólar forte é o mesmo vento contra que derrubou o ouro e pesa nas multinacionais do S&P.",
      ],
      invalida:
        "Emprego de novembro abaixo de 50 mil com desemprego subindo, ou o DXY fechando abaixo de 102. Stop de 2%.",
    },
    {
      id: "2026-11-30-btc",
      instrumento: "cripto",
      ativo: "BTC-USD",
      nome: "Bitcoin",
      titulo: "Bitcoin de baixa: o comprador ainda não voltou",
      tese:
        "O bitcoin não acompanhou o repique da bolsa: segue abaixo de US$ 60 mil, com os ETFs vendendo há semanas e a Strategy — a maior compradora — saindo dos índices da MSCI hoje. Aposta pequena e curta.",
      direcao: "baixa",
      horizonte: "semana",
      vence: "2026-12-04",
      alvo: 6,
      stop: 4,
      tamanho: 2,
      confianca: 3,
      catalisador: { dia: "2026-12-04", oque: "Relatório de emprego de novembro, 8h30" },
      bases: [
        {
          tipo: "fluxo",
          texto: "Os ETFs de bitcoin perderam mais de US$ 1 bi por semana em sequência em novembro; o saldo do ano ficou em ~−US$ 2 bi.",
          fonte: { nome: "The Block", url: "https://theblock.co/news/markets/2026-11-14-bitcoin-etfs-lose-1-billion-for-the-second-week-in-a-row-as-crypto-funds-except-one-continue-bleeding-440337" },
        },
        {
          tipo: "noticia",
          texto: "A MSCI tira a Strategy dos índices depois do fechamento de hoje (30 nov). A venda passiva estimada vai de US$ 1,6 bi a 2,8 bi.",
          fonte: { nome: "Yahoo Finance", url: "https://finance.yahoo.com/markets/crypto/articles/strategy-removed-msci-indexes-risks-071828604.html" },
        },
        {
          tipo: "dado",
          texto: "Novembro caminha pra −23%, o pior mês de novembro do bitcoin desde 2018, mesmo com a bolsa subindo forte na última semana.",
          fonte: { nome: "Cointelegraph", url: "https://cointelegraph.com/markets/worst-november-three-things-know-bitcoin-this-week" },
        },
      ],
      contra: [
        "A venda da Strategy acontece no fechamento de hoje: depois que um evento de índice passa, é comum o preço devolver.",
        "O índice de medo está em níveis extremos há semanas: muito vendedor já vendeu.",
        "Se a bolsa seguir subindo, o bitcoin pode voltar a acompanhar.",
        "A Strategy vender bitcoin pra se financiar seria pior pra quem está comprado — mas ninguém anunciou isso.",
      ],
      invalida:
        "Os ETFs voltando a comprar dois dias seguidos, ou o bitcoin fechando acima de US$ 64 mil. Stop de 4%.",
    },
  ],

  evitar: [
    {
      ativo: "NVDA",
      porque: "+31% num dia com a volta do Huang, a investigação da SEC aberta e ele depondo na Câmara (terça) e no Senado (quinta). Notícia demais e pra qualquer lado: sem vantagem.",
    },
    {
      ativo: "MSTR",
      porque: "A saída da MSCI acontece no fechamento de hoje; a venda passiva já é conhecida. Depois do evento, o preço pode devolver ou afundar com o bitcoin — cara ou coroa.",
    },
    {
      ativo: "GLD",
      porque: "Subiu 3% na sexta, mas com o dólar na máxima em 19 meses e o Fed subindo. A ideia do dólar é o lado oposto desta.",
    },
    {
      ativo: "ANT",
      porque: "Esta edição é escrita com o Claude, da Anthropic — conflito de interesse. Fica fora por regra.",
    },
  ],

  agenda: [
    { dia: "2026-11-30", hora: "depois do fechamento", oque: "A Strategy sai dos índices da MSCI", porque: "Venda passiva estimada de US$ 1,6 bi a 2,8 bi.", peso: 1 },
    { dia: "2026-12-01", hora: "10h", oque: "ISM da indústria (nov) e vagas abertas (JOLTS, out)", porque: "Primeiro retrato de novembro.", peso: 2 },
    { dia: "2026-12-01", oque: "Huang ouvido pela Comissão de Relações Exteriores da Câmara", porque: "Sessão fechada, sobre chips que chegaram à China.", peso: 2 },
    { dia: "2026-12-02", hora: "8h15", oque: "Emprego privado (ADP, nov)", porque: "Prévia do relatório de sexta.", peso: 1 },
    { dia: "2026-12-03", hora: "10h", oque: "Huang depõe no Senado (Comissão Bancária)", porque: "Primeira fala pública dele desde a renúncia: controle de exportação de chip pra China.", peso: 3 },
    { dia: "2026-12-04", hora: "8h30", oque: "Relatório de emprego (nov)", porque: "Esperam 80–90 mil vagas e desemprego em 4,1%. Decide se o Fed fala em 2027.", peso: 3 },
    { dia: "2026-12-09", oque: "Decisão do Fed", porque: "Alta de 0,25 ~99% no preço.", peso: 3 },
    { dia: "2026-12-11", oque: "Acaba o orçamento provisório", porque: "Outro provisório é o mais provável.", peso: 2 },
    { dia: "2026-12-18", oque: "Vencimento das opções de dezembro", porque: "Fecham as quatro travas abertas.", peso: 2 },
  ],

  apostas: [
    {
      pergunta: "Fed sobe o juro em dezembro",
      casa: "Kalshi",
      fonte: { nome: "24/7 Wall St.", url: "https://247wallst.com/investing/2026/11/18/traders-now-see-a-95-chance-the-fed-hikes-rates-in-december/" },
      prob: 0.96,
      antes: { prob: 0.91, quando: "13 nov" },
      leitura: "Preço de 18 nov — os mercados de previsão não abrem deste container. Depois disso, a ata e o PCE só reforçaram (os futuros estão em ~99%). A ideia contrária de 2 nov caminha pra perda em 9 dez.",
    },
  ],

  congresso: [
    {
      nome: "Huang na Câmara e no Senado",
      situacao: "Entrevista fechada na Comissão de Relações Exteriores da Câmara (1 dez) e depoimento público na Comissão Bancária do Senado (3 dez), sobre chips que chegaram à China apesar das restrições. A volta dele à Nvidia, defendida pela Casa Branca, tem crítica dos dois partidos.",
      quando: "2026-12-03",
      afeta: "Nvidia, o setor de chip e as regras de exportação pra China.",
      fonte: { nome: "The Hill", url: "https://thehill.com/homenews/senate/6238064-nvidia-ceo-ai-hearing-december/" },
    },
    {
      nome: "Orçamento provisório (até 11 dez)",
      situacao: "Nenhum projeto de orçamento de 2027 virou lei; outro provisório é o mais provável.",
      quando: "2026-12-11",
      afeta: "Defesa e fornecedores do governo; risco de paralisação na última semana.",
      fonte: { nome: "Gov.House", url: "https://gov.house/budget-taxes/december-11-funding-deadline-shutdown/" },
    },
  ],

  revisao:
    "Duas semanas, os dois lados. Em 16 nov comprei seguro de baixa na Nasdaq e ele pagou na semana do pânico; em 23 nov apostei no repique e o repique veio — S&P +5,6%, Nasdaq +6,7% —, mas puxado por uma notícia que ninguém previa: a volta do Huang. " +
    "Repique na Nasdaq (QQQ, vencia sexta): boa parte da alta veio no salto da abertura de segunda, que é o preço de entrada; se o alvo de 5% foi tocado a partir dali, a tela mostra. " +
    "Trava do S&P de 23 nov: com o índice a 7.297, deve estar perto do strike vendido (+5%); segue até 18 dez. Consumo básico (XLP): no repique o abrigo fica pra trás, como o 'contra' dizia; segue aberto. " +
    "As de 16 nov: a trava de baixa da Nasdaq devolveu boa parte do ganho com o repique; o título longo está parado (10 anos ~4,94%); energia de baixa segue a favor, com o petróleo a US$ 82,81. " +
    "A Microsoft venceu sexta e a tela mostra como saiu. A aposta de que o Fed não sobe caminha pra perda. " +
    "O que muda no método: quando uma trava já estiver perto da largura toda, a revisão diz isso — no papel, a conta da tela continua levando até o vencimento, mas quem segue de verdade pode realizar antes. E ideia de repique fica com prazo de uma semana, porque o motivo dela some rápido.",
};
