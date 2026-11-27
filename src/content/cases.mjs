// Cases com antes e depois.
//
// Textos escritos a partir das fotos de cada obra. PREENCHER: "location" (cidade/UF) e, se quiser,
// números reais (área, prazo) nos "facts". Enquanto "location" estiver vazio, ele não aparece.

export const cases = [
  {
    slug: 'supermercado-canossa',
    cardTitle: 'Supermercado Canossa: da fundação à inauguração',
    title: 'Construção do Supermercado Canossa | Case Provarejo',
    description: 'Case de construção de supermercado: fundação, estrutura de concreto, fachada em ACM e pele de vidro, forro com iluminação LED e instalações elétricas, até a inauguração.',
    serviceLabel: 'Construção de lojas e galpões',
    service: 'construcao-de-lojas',
    location: '',
    before: 'case-canossa-antes',
    after: 'case-canossa-depois',
    beforeLabel: 'Em obra',
    afterLabel: 'Loja pronta',
    summary: 'Obra completa de supermercado: fundação, prédio, fachada, salão de vendas e instalações elétricas, até a loja abastecida e aberta ao público.',
    facts: [
      ['Escopo', 'Construção completa'],
      ['Fachada', 'ACM e pele de vidro'],
      ['Salão', 'Forro modular e iluminação LED'],
      ['Elétrica', 'Quadros e entrada de energia'],
    ],
    challenge:
      'Entregar um supermercado inteiro a partir do terreno: fundação, prédio de dois pavimentos, fachada com a identidade da rede e um salão de vendas pronto para receber balcões refrigerados, gôndolas e a adega.',
    solution:
      'As sapatas e as vigas baldrame tiveram formas e armaduras conferidas com trena antes de cada concretagem. Com a estrutura de concreto pronta, a fachada ganhou estrutura metálica, painéis de ACM e pele de vidro. No salão, o forro modular recebeu as linhas de LED, e os quadros elétricos foram montados e identificados por circuito, e o transformador foi instalado no poste da entrada de energia.',
    result:
      'O salão abriu com os setores de hortifrúti, carnes, pães, laticínios e bebidas montados sob o forro novo, e a fachada vermelha e branca ficou pronta para o dia da inauguração.',
  },
  {
    slug: 'supermercado-alvorada',
    cardTitle: 'Supermercado Alvorada em estrutura metálica',
    title: 'Supermercado em Estrutura Metálica e Steel Deck | Case Provarejo',
    description: 'Case de supermercado em estrutura metálica entre prédios: fundação concretada com bomba, pilares e vigas de aço, laje steel deck e cobertura em treliças.',
    serviceLabel: 'Estrutura metálica e coberturas',
    service: 'estrutura-metalica-e-coberturas',
    location: '',
    before: 'case-alvorada-antes',
    after: 'case-alvorada-depois',
    beforeLabel: 'Terreno',
    afterLabel: 'Loja pronta',
    summary: 'Do terreno terraplenado à fachada acesa: estrutura de aço, laje steel deck e cobertura em treliças metálicas, num lote cercado por prédios.',
    facts: [
      ['Estrutura', 'Aço, com laje steel deck'],
      ['Cobertura', 'Treliças metálicas'],
      ['Fundação', 'Concreto bombeado'],
      ['Fachada', 'Telhas metálicas nas cores da rede'],
    ],
    challenge:
      'O terreno fica em área urbana, com prédios dos dois lados e acesso por uma rua estreita. Isso limita o espaço para guardar material e para posicionar caminhões, bomba de concreto e guindaste.',
    solution:
      'Depois da terraplenagem, as fundações foram concretadas com caminhão-bomba. A estrutura de aço foi montada por etapas, com as lajes em steel deck, em que a própria chapa metálica serve de forma para o concreto. Por fim, as treliças da cobertura foram içadas com guindaste direto para a posição.',
    result:
      'O prédio ganhou um salão de grande vão sob a cobertura metálica e uma fachada em faixas verde, branca e laranja, iluminada à noite.',
  },
  {
    slug: 'mercado-varejao',
    cardTitle: 'Mercado Varejão: forro, iluminação e elétrica',
    title: 'Supermercado com Estrutura Pré-moldada, Forro e Iluminação LED | Case Provarejo',
    description: 'Case de supermercado em estrutura pré-moldada com mezanino e estacionamento coberto: eletrocalhas, quadros elétricos, forro modular e iluminação LED.',
    serviceLabel: 'Instalações e adequações',
    service: 'instalacoes-e-adequacoes',
    location: '',
    before: 'case-varejao-antes',
    after: 'case-varejao-depois',
    beforeLabel: 'Estrutura aparente',
    afterLabel: 'Forro e LED',
    summary: 'Supermercado em estrutura pré-moldada, com mezanino e estacionamento coberto. No salão, toda a parte elétrica, o forro modular e a iluminação LED.',
    facts: [
      ['Estrutura', 'Pré-moldado de concreto'],
      ['Salão', 'Forro modular e iluminação LED'],
      ['Mezanino', 'Guarda-corpo de vidro'],
      ['Estacionamento', 'Coberto, com pilares sinalizados'],
    ],
    challenge:
      'O prédio tem salão de pé-direito alto, mezanino e estacionamento coberto. Cada nível precisava de iluminação, energia e acabamento próprios, e tudo tinha de ficar pronto antes da montagem da loja.',
    solution:
      'Os pilares pré-moldados foram encaixados nos cálices das fundações e montados com guindaste, e o mezanino recebeu lajes alveolares. Com a estrutura pronta, a equipe passou eletrocalhas e cabos, montou e testou os quadros e instalou o forro modular com as linhas de LED.',
    result:
      'O salão ficou com forro e iluminação uniformes, o mezanino ganhou guarda-corpo de vidro e o estacionamento recebeu luminárias e pilares sinalizados em preto e amarelo.',
  },
];

export const caseBySlug = Object.fromEntries(cases.map((c) => [c.slug, c]));
