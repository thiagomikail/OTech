import type { Edicao } from "../tipos";

/**
 * Escrita na manhã de segunda, 7 dez 2026, antes da abertura — depois do
 * emprego de novembro negativo (−6 mil), da notícia de que a receita da
 * OpenAI travou e do bitcoin abaixo de US$ 50 mil. A semana tem o Fed
 * (quarta), Broadcom (quarta à noite), a inflação de novembro (quinta) e o
 * fim do orçamento provisório (sexta). Sem cotação no container: os números
 * do termômetro vêm das reportagens de sexta, 4 dez.
 */
export const edicao: Edicao = {
  semana: "2026-12-07",
  publicadaEm: "2026-12-07T11:44:38Z",
  manchete: "O Fed sobe com o emprego encolhendo",
  leitura:
    "O emprego de novembro veio negativo (−6 mil, esperavam ~80 mil) e as revisões tiraram mais 78 mil de setembro e outubro — mas o desemprego caiu pra 4,0% e o Fed deve subir o juro na quarta mesmo assim (~96%). " +
    "Na sexta, a notícia de que a receita da OpenAI parou de crescer derrubou a Nvidia (−7,8%) e a Oracle (−9%), e o S&P devolveu a semana inteira. O bitcoin furou US$ 50 mil (−27% em sete dias). " +
    "A semana tem Fed na quarta, Broadcom à noite, a inflação de novembro na quinta (esperam −0,1% no mês, pelo petróleo) e o prazo do orçamento na sexta. " +
    "Postura defensiva: ouro pra quando o Fed parar, seguro curto pra semana de eventos e aposta contra quem mais depende da OpenAI.",
  postura: "defensiva",

  termometro: [
    { simbolo: "^GSPC", nome: "S&P 500", valor: 7297.07, unidade: "pts", leitura: "Zero a zero na semana: subiu quatro dias e devolveu tudo na sexta (−1,5%)." },
    { simbolo: "^IXIC", nome: "Nasdaq", valor: 24187, unidade: "pts", leitura: "−2,4% na sexta com a OpenAI e a Nvidia." },
    { simbolo: "^TNX", nome: "Juro de 10 anos", valor: 5.02, unidade: "%", leitura: "De volta acima de 5% mesmo com o emprego negativo: o mercado ainda espera duas altas em 2027." },
    { simbolo: "^VIX", nome: "VIX (medo)", valor: 21.67, unidade: "pts", leitura: "Subiu 17% na sexta, mas caiu na semana." },
    { simbolo: "CL=F", nome: "Petróleo WTI", valor: 83.2, unidade: "US$", leitura: "Parado: Ormuz com minas, mas o excesso de oferta segura o preço." },
    { simbolo: "GC=F", nome: "Ouro", valor: 3797, unidade: "US$", leitura: "+4,2% na semana: o emprego fraco reacendeu o ouro." },
    { simbolo: "BTC-USD", nome: "Bitcoin", valor: 49000, unidade: "US$", leitura: "Abaixo de US$ 50 mil pela primeira vez desde ago 2024; ~60% abaixo do recorde." },
    { simbolo: "DX-Y.NYB", nome: "Dólar (DXY)", unidade: "pts", leitura: "Sexta semana seguida de alta." },
  ],

  ideias: [
    {
      id: "2026-12-07-gld",
      instrumento: "etf",
      ativo: "GLD",
      nome: "SPDR Gold Shares",
      titulo: "Ouro pra quando o Fed parar",
      tese:
        "O emprego encolheu, as revisões foram pra baixo e o Fed sobe na quarta mesmo assim. Se o mapa de juros mostrar menos altas em 2027, o ouro — que já subiu 4% na semana — é o primeiro a ganhar.",
      direcao: "alta",
      horizonte: "mes",
      vence: "2026-12-31",
      alvo: 6,
      stop: 4,
      tamanho: 2,
      confianca: 3,
      catalisador: { dia: "2026-12-09", oque: "Decisão do Fed e o novo mapa de juros, 14h" },
      bases: [
        {
          tipo: "dado",
          texto: "Novembro: −6 mil vagas (esperavam ~80 mil), setembro e outubro revisados em −78 mil. Salário a +3,0% no ano.",
          fonte: { nome: "BLS", url: "https://www.bls.gov/news.release/empsit.nr0.htm" },
        },
        {
          tipo: "noticia",
          texto: "O ouro subiu 4,2% na semana, pra ~US$ 3.797; a prata, 5,7%.",
          fonte: { nome: "Sovereign Signal", url: "https://sovereignsignal.substack.com/p/sovs-macro-week-49" },
        },
        {
          tipo: "fluxo",
          texto: "No 3º trimestre, bancos centrais compraram 321 t, o maior ritmo desde o fim de 2024, e os ETFs de ouro receberam 211 t (World Gold Council).",
          fonte: { nome: "Seeking Alpha (WGC)", url: "https://seekingalpha.com/article/4962031-gold-demand-trends-q3-2026" },
        },
      ],
      contra: [
        "O dólar subiu seis semanas seguidas, e o juro de 10 anos voltou a 5%: os dois pesam no ouro.",
        "Os futuros ainda esperam duas altas em 2027; se o Fed confirmar, a tese atrasa.",
        "A ideia de ouro de 9 nov bateu no stop pelo mesmo motivo: juro subindo.",
        "Fica no lado oposto da ideia do dólar (30 nov), ainda aberta.",
      ],
      invalida:
        "O mapa de juros mostrando três altas ou mais em 2027, ou o 10 anos acima de 5,2%. Stop de 4%.",
    },
    {
      id: "2026-12-07-spy-trava-baixa",
      instrumento: "opcao",
      ativo: "SPY",
      nome: "SPDR S&P 500 ETF",
      titulo: "Seguro curto pra semana do Fed",
      tese:
        "Fed subindo com o emprego negativo, Broadcom à noite e a inflação no dia seguinte, tudo em 48 horas e logo depois da notícia da OpenAI. Uma trava de baixa de uma semana, barata, protege as travas de alta do S&P que estão abertas.",
      direcao: "baixa",
      horizonte: "semana",
      vence: "2026-12-11",
      estrutura: "trava",
      strikes: [0, -3],
      custo: 0.8,
      montagem:
        "Comprar a put de SPY de 11 dez no dinheiro e vender a put de 11 dez ~3% abaixo. Débito estimado ~0,8% do preço do SPY; ganho máximo ~275%.",
      tamanho: 1,
      confianca: 3,
      catalisador: { dia: "2026-12-09", oque: "Decisão do Fed, 14h, e Broadcom depois do fechamento" },
      bases: [
        {
          tipo: "noticia",
          texto: "A receita anualizada da OpenAI parou em ~US$ 50 bi desde setembro, ~20% abaixo do plano interno; Nvidia −7,8% e Oracle −9% no dia.",
          fonte: { nome: "Business Standard", url: "https://business-standard.com/amp/world-news/openai-misses-revenue-target-triggering-global-ai-stock-selloff-report-126120400952_1.html" },
        },
        {
          tipo: "dado",
          texto: "Emprego de novembro −6 mil, contra ~80 mil esperados.",
          fonte: { nome: "Babypips", url: "https://www.babypips.com/news/headline-us-jobs-report-november-2026-payrolls-fall-6000-fed" },
        },
        {
          tipo: "previsao",
          texto: "Mesmo com o emprego negativo, a alta de quarta segue em ~96%: o Fed sobe numa economia que começa a encolher.",
          fonte: { nome: "FX Empire", url: "https://www.fxempire.com/forecasts/article/interest-rate-forecast-december-fed-hike-likely-despite-weak-jobs-1650052" },
        },
      ],
      contra: [
        "A inflação de quinta deve vir negativa no mês (−0,1%): uma boa notícia que pode levantar a bolsa.",
        "Dezembro costuma ser positivo, e a carteira já tem a trava de baixa do QQQ (16 nov) como seguro.",
        "Uma semana é pouco tempo: se nada acontecer, o débito vira perda inteira.",
      ],
      invalida:
        "O Fed sinalizando que dezembro é a última alta e Broadcom subindo o guia. Não tem stop: o máximo que se perde é o débito (1% da carteira).",
    },
    {
      id: "2026-12-07-orcl-trava",
      instrumento: "opcao",
      ativo: "ORCL",
      nome: "Oracle",
      titulo: "Oracle depende demais da OpenAI",
      tese:
        "A Oracle tem os maiores contratos de nuvem com a OpenAI, e a receita da OpenAI parou de crescer. O mercado de crédito já desconfia: o seguro contra calote da Oracle está no recorde. O balanço sai até 18 dez. Trava de baixa, pequena — o risco fica limitado ao débito.",
      direcao: "baixa",
      horizonte: "mes",
      vence: "2026-12-18",
      estrutura: "trava",
      strikes: [0, -10],
      custo: 3.5,
      montagem:
        "Comprar a put de ORCL de 18 dez no dinheiro e vender a put de 18 dez ~10% abaixo. Débito estimado ~3,5% do preço (a volatilidade antes do balanço é alta); ganho máximo ~185%.",
      tamanho: 1,
      confianca: 1,
      bases: [
        {
          tipo: "noticia",
          texto: "A receita da OpenAI parou em ~US$ 50 bi anualizados; a Oracle, com grandes contratos de nuvem com ela, caiu quase 9% no dia.",
          fonte: { nome: "Yahoo Finance", url: "https://finance.yahoo.com/markets/stocks/articles/tech-stocks-plunge-openai-growth-091622329.html" },
        },
        {
          tipo: "fluxo",
          texto: "O CDS da Oracle — o seguro contra calote da dívida dela — está no maior nível já registrado, com a ação perto de US$ 97.",
          fonte: { nome: "FinanceFeeds", url: "https://financefeeds.com/oracle-orcl-stock-97-monday-record-cds-fed-hike-week-bull-108-bear-88/" },
        },
      ],
      contra: [
        "A data do balanço não foi confirmada (as estimativas vão de 9 a 14 dez): por isso não conta como catalisador.",
        "Depois de −9% num dia, parte da notícia já está no preço.",
        "O CFO da Nvidia reafirmou +75% de receita no ano que vem: a demanda de IA fora da OpenAI segue forte.",
        "Ação única em semana de balanço é perto de cara ou coroa — por isso 1% e trava.",
      ],
      invalida:
        "A OpenAI desmentindo a reportagem com números, ou a Oracle mostrando carteira de contratos crescendo fora da OpenAI. Não tem stop: o máximo que se perde é o débito (1% da carteira).",
    },
  ],

  evitar: [
    {
      ativo: "BTC",
      porque: "A ideia de baixa de 30 nov rendeu (−27% em sete dias). Abaixo de US$ 50 mil, com a primeira corretora dizendo 'perto do fundo' e os ETFs ainda vendendo, os dois lados têm argumento. Sem vantagem.",
    },
    {
      ativo: "AVGO",
      porque: "Broadcom divulga quarta à noite, no mesmo dia do Fed e dois dias depois da notícia da OpenAI. Evento binário.",
    },
    {
      ativo: "NVDA",
      porque: "−7,8% na sexta, 10-Q atrasado, investigação da SEC e três horas de Senado. Notícia demais pra qualquer lado.",
    },
    {
      ativo: "Paralisação do governo",
      porque: "Os mercados de previsão dão ~16% pra paralisação em 12 dez; análises independentes dão ~20%. Sem diferença que pague a aposta.",
    },
    {
      ativo: "ANT",
      porque: "Esta edição é escrita com o Claude, da Anthropic — conflito de interesse. Fica fora por regra.",
    },
  ],

  agenda: [
    { dia: "2026-12-08", oque: "Começa a reunião do Fed", porque: "Dois dias; o Fed já está em silêncio.", peso: 1 },
    { dia: "2026-12-09", hora: "14h", oque: "Decisão do Fed e novo mapa de juros", porque: "Alta de 0,25 pra 4–4,25% em ~96%. O que importa é quantas altas o mapa mostra pra 2027.", peso: 3 },
    { dia: "2026-12-09", hora: "depois do fechamento", oque: "Broadcom e Adobe divulgam", porque: "Broadcom é o termômetro do chip feito sob medida pra IA, depois da notícia da OpenAI.", peso: 3 },
    { dia: "2026-12-10", hora: "8h30", oque: "Inflação CPI (nov)", porque: "Esperam −0,1% no mês, pela queda do petróleo, e 3,7% no ano.", peso: 3 },
    { dia: "2026-12-11", hora: "23h59", oque: "Acaba o orçamento provisório", porque: "Paralisação a ~16% nos mercados de previsão; os democratas pedem limite ao gasto com a guerra do Irã.", peso: 2 },
    { dia: "2026-12-18", oque: "Vencimento das opções de dezembro", porque: "Fecham as travas do S&P, do chip, da Nasdaq e da Oracle.", peso: 2 },
  ],

  apostas: [
    {
      pergunta: "Paralisação do governo em 12 dez",
      casa: "Kalshi",
      fonte: { nome: "Kalshi News", url: "https://news.kalshi.com/p/government-shutdown-odds-december-11-2026" },
      prob: 0.157,
      antes: { prob: 0.3, quando: "fim de nov" },
      leitura: "Caiu à metade com a negociação de um provisório curto. O nó é o limite ao gasto com a guerra do Irã.",
    },
    {
      pergunta: "Paralisação do governo em 2027",
      casa: "Kalshi",
      fonte: { nome: "Yahoo News", url: "https://www.yahoo.com/news/politics/articles/government-shutdown-december-2026-odds-164309424.html" },
      prob: 0.65,
      leitura: "O provisório de agora só empurra a briga pro Congresso novo, de maioria democrata.",
    },
  ],

  congresso: [
    {
      nome: "Orçamento provisório (até 11 dez)",
      situacao: "Negociação de um provisório curto: mais dinheiro pro Pentágono em troca de limite ao gasto com a guerra do Irã. Os democratas do Senado dizem que não votam sem o limite.",
      quando: "2026-12-11",
      afeta: "Defesa e fornecedores do governo; petróleo, se o limite à guerra passar.",
      fonte: { nome: "Action Network", url: "https://www.actionnetwork.com/politics/government-shutdown-odds-december-deadline-lame-duck" },
    },
    {
      nome: "Huang no Senado",
      situacao: "Depôs mais de três horas na Comissão Bancária (3 dez) sobre chips que chegaram à China. A Nvidia vai atrasar o 10-Q.",
      afeta: "Nvidia e as regras de exportação de chip.",
      fonte: { nome: "Chip Dispatch", url: "https://chipdispatch.com/articles/openai-s-revenue-run-rate-stalls-at-50-billion-nvidia-delays-10-q" },
    },
  ],

  revisao:
    "Bitcoin de baixa (30 nov): o bitcoin caiu ~27% em sete dias e furou US$ 50 mil — o alvo de 6% foi alcançado cedo. A tese (ETFs vendendo e a saída da Strategy da MSCI) foi o que aconteceu, somada a um medo que não estava nela: a segurança contra computação quântica. " +
    "Dólar (UUP): sexta semana seguida de alta do dólar, a favor; segue até 18 dez. Empresa pequena (IWM): sem número confiável da semana — a tela mostra; segue até 31 dez. " +
    "As anteriores: o título longo (TLT, vence sexta) está contra — o 10 anos voltou a 5,02% mesmo com o emprego negativo; a energia de baixa (XLE, vence sexta) segue com o petróleo parado em ~US$ 83; as travas do S&P sofreram com a sexta, e o S&P voltou ao ponto de partida da semana. " +
    "A aposta de que o Fed mantém o juro em dezembro resolve quarta e deve fechar perdida: a rodada de 14 dez escreve a resolução. " +
    "O que muda no método: o juro longo não caiu com o emprego fraco porque a inflação segue alta — juro longo agora precisa de inflação caindo, não só de economia esfriando.",
};
