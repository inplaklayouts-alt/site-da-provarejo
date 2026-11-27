// Portfólio de obras.
//
// Cada item é uma foto real (pasta media/fotos), com a legenda do que aparece nela.
// "title" é a obra; "type" é a legenda da foto; "alt" descreve a imagem para leitores de tela.
// PREENCHER: "place" (cidade/UF) e "area" de cada obra. Enquanto ficarem vazios, não aparecem.

export const categories = [
  { id: 'construcao', label: 'Construção', long: 'Construção de lojas e galpões', service: 'construcao-de-lojas' },
  { id: 'reforma', label: 'Reformas', long: 'Reformas e retrofit', service: 'reformas-e-retrofit' },
  { id: 'estrutura', label: 'Estrutura metálica', long: 'Estrutura metálica e coberturas', service: 'estrutura-metalica-e-coberturas' },
  { id: 'instalacoes', label: 'Instalações', long: 'Instalações e adequações', service: 'instalacoes-e-adequacoes' },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

const CANOSSA = { title: 'Supermercado Canossa', place: '', area: '', caseSlug: 'supermercado-canossa' };
const ALVORADA = { title: 'Supermercado Alvorada', place: '', area: '', caseSlug: 'supermercado-alvorada' };
const VAREJAO = { title: 'Mercado Varejão', place: '', area: '', caseSlug: 'mercado-varejao' };
const UNIAO = { title: 'Mercado União', place: '', area: '' };
const ATACADAO = { title: 'Atacadão', place: '', area: '' };

export const works = [
  // Supermercado Canossa
  { ...CANOSSA, image: 'obra-canossa-fachada', category: 'construcao', type: 'Fachada concluída, com letreiro, ACM e pele de vidro', alt: 'Fachada vermelha e branca do Supermercado Canossa vista da rua, com estacionamento na frente' },
  { ...CANOSSA, image: 'obra-canossa-estrutura', category: 'construcao', type: 'Prédio em estrutura de concreto, antes da fachada', alt: 'Prédio de dois pavimentos em concreto aparente, com a equipe trabalhando na calçada' },
  { ...CANOSSA, image: 'obra-canossa-fundacao', category: 'construcao', type: 'Formas e armaduras das sapatas e das vigas baldrame', alt: 'Sapata com armadura dentro da forma de madeira, ligada às vigas baldrame' },
  { ...CANOSSA, image: 'obra-canossa-adega', category: 'construcao', type: 'Adega montada, com spots em trilho e parede de tijolinho', alt: 'Adega do supermercado com prateleiras de vinho, trilho de spots e o andaime da montagem' },
  { ...CANOSSA, image: 'obra-canossa-transformador', category: 'instalacoes', type: 'Transformador da nova entrada de energia', alt: 'Transformador instalado no poste da entrada de energia da loja' },

  // Supermercado Alvorada
  { ...ALVORADA, image: 'obra-alvorada-trelicas', category: 'estrutura', type: 'Içamento das treliças metálicas da cobertura', alt: 'Treliça metálica sendo içada para a cobertura, com prédios vizinhos ao fundo' },
  { ...ALVORADA, image: 'obra-alvorada-pilares', category: 'estrutura', type: 'Pilares e vigas de aço dos pavimentos', alt: 'Estrutura de pilares e vigas de aço vista de baixo, contra o céu' },
  { ...ALVORADA, image: 'obra-alvorada-steeldeck', category: 'estrutura', type: 'Laje steel deck com a armadura pronta para concretar', alt: 'Laje em steel deck coberta pela tela de aço, antes da concretagem' },
  { ...ALVORADA, image: 'obra-alvorada-fundacao', category: 'construcao', type: 'Concretagem das fundações com caminhão-bomba', alt: 'Equipe concretando as fundações com caminhão-betoneira e bomba de concreto' },
  { ...ALVORADA, image: 'obra-alvorada-fachada', category: 'construcao', type: 'Fachada em telhas metálicas verde, branca e laranja', alt: 'Fachada do supermercado com faixas verde, branca e laranja e um guindaste de braço no acabamento' },

  // Mercado Varejão
  { ...VAREJAO, image: 'obra-varejao-montagem', category: 'construcao', type: 'Montagem dos pilares pré-moldados com guindaste', alt: 'Guindaste ao lado dos pilares de concreto pré-moldado já erguidos no terreno' },
  { ...VAREJAO, image: 'obra-varejao-laje', category: 'construcao', type: 'Lajes alveolares do mezanino e vigas da cobertura', alt: 'Lajes alveolares de concreto em primeiro plano e vigas da cobertura contra o céu' },
  { ...VAREJAO, image: 'obra-varejao-salao', category: 'instalacoes', type: 'Salão com forro modular, iluminação LED e mezanino com guarda-corpo de vidro', alt: 'Vista do mezanino para o salão de vendas, com forro branco e linhas de luz LED' },
  { ...VAREJAO, image: 'obra-varejao-eletrocalhas', category: 'instalacoes', type: 'Eletrocalhas e cabos de alimentação do salão', alt: 'Eletrocalha com cabos coloridos passando sob a laje, vista de baixo' },
  { ...VAREJAO, image: 'obra-varejao-estacionamento', category: 'construcao', type: 'Estacionamento coberto com iluminação e pilares sinalizados', alt: 'Estacionamento coberto com pilares brancos de faixa preta e amarela e luminárias no teto' },

  // Mercado União
  { ...UNIAO, image: 'obra-uniao-aerea', category: 'construcao', type: 'Estrutura pré-moldada montada, vista de drone', alt: 'Vista aérea da estrutura de concreto pré-moldado do mercado, com a rua ao lado' },
  { ...UNIAO, image: 'obra-uniao-guindaste', category: 'construcao', type: 'Montagem dos pilares com guindaste, vista de drone', alt: 'Vista aérea do terreno com guindaste, carreta e pilares pré-moldados sendo erguidos' },
  { ...UNIAO, image: 'obra-uniao-estrutura', category: 'construcao', type: 'Vigas e pilares pré-moldados sobre o terreno nivelado', alt: 'Fileiras de vigas de concreto pré-moldado sobre os pilares, com o terreno nivelado abaixo' },
  { ...UNIAO, image: 'obra-uniao-terraplenagem', category: 'construcao', type: 'Terraplenagem com pá carregadeira e caminhão basculante', alt: 'Pá carregadeira e caminhão basculante movimentando terra no terreno da obra' },

  // Atacadão
  { ...ATACADAO, image: 'obra-atacadao-aerea', category: 'construcao', type: 'Vista aérea da loja e do estacionamento na reta final da obra', alt: 'Vista aérea da loja Atacadão, com estacionamento, avenida e um guindaste na frente' },
  { ...ATACADAO, image: 'obra-atacadao-drenagem', category: 'instalacoes', type: 'Tubos de concreto para a rede de drenagem', alt: 'Tubos de concreto da rede de drenagem ao lado da cobertura laranja da loja' },
  { ...ATACADAO, image: 'obra-atacadao-totem', category: 'estrutura', type: 'Montagem do totem com guindaste, à noite', alt: 'Totem do Atacadão sendo montado à noite com guindaste e iluminação de obra' },
];

export const workByImage = Object.fromEntries(works.map((w) => [w.image, w]));

// Destaques da home (6 fotos; a primeira aparece maior).
export const featuredWorks = [
  'obra-canossa-fachada',
  'obra-alvorada-trelicas',
  'obra-uniao-aerea',
  'obra-varejao-montagem',
  'obra-atacadao-aerea',
  'obra-varejao-estacionamento',
];

// Fotos da página de obras para supermercados.
export const supermarketWorks = ['obra-canossa-adega', 'obra-varejao-salao', 'obra-alvorada-fachada'];
