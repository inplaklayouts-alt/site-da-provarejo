// Portfólio de obras.
//
// EXEMPLO: os títulos e locais abaixo são de modelo. Troque pelas obras reais (e pelas fotos,
// em photos.mjs) antes de publicar.

export const categories = [
  { id: 'construcao', label: 'Construção', long: 'Construção de lojas e galpões', service: 'construcao-de-lojas' },
  { id: 'reforma', label: 'Reformas', long: 'Reformas e retrofit', service: 'reformas-e-retrofit' },
  { id: 'estrutura', label: 'Estrutura metálica', long: 'Estrutura metálica e coberturas', service: 'estrutura-metalica-e-coberturas' },
  { id: 'instalacoes', label: 'Instalações', long: 'Instalações e adequações', service: 'instalacoes-e-adequacoes' },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

export const works = [
  { image: 'obra-01', title: 'Supermercado de bairro', type: 'Reforma completa com a loja aberta', category: 'reforma', place: 'São Paulo/SP', area: '1.800 m²', alt: 'Salão de vendas de supermercado reformado', caseSlug: 'reforma-supermercado-loja-aberta' },
  { image: 'obra-02', title: 'Centro de distribuição', type: 'Galpão em estrutura metálica', category: 'estrutura', place: 'Grande São Paulo', area: '6.500 m²', alt: 'Estrutura metálica de galpão em montagem', caseSlug: 'galpao-centro-de-distribuicao' },
  { image: 'obra-03', title: 'Loja de rua', type: 'Construção de loja nova', category: 'construcao', place: 'Interior de SP', area: '420 m²', alt: 'Fachada de loja de rua recém-construída' },
  { image: 'obra-04', title: 'Atacarejo', type: 'Ampliação e mezanino de estoque', category: 'estrutura', place: 'São Paulo/SP', area: '900 m²', alt: 'Mezanino metálico em área de estoque' },
  { image: 'obra-05', title: 'Farmácia', type: 'Retrofit de fachada e salão', category: 'reforma', place: 'ABC Paulista', area: '260 m²', alt: 'Fachada de farmácia modernizada', caseSlug: 'retrofit-loja-de-rua' },
  { image: 'obra-06', title: 'Supermercado', type: 'Adequação para o AVCB', category: 'instalacoes', place: 'São Paulo/SP', area: '2.400 m²', alt: 'Rede de sprinklers instalada no forro de supermercado' },
  { image: 'obra-07', title: 'Loja em shopping', type: 'Obra de loja em shopping', category: 'construcao', place: 'São Paulo/SP', area: '180 m²', alt: 'Loja em shopping pronta para inauguração' },
  { image: 'obra-08', title: 'Estacionamento', type: 'Cobertura metálica de vagas', category: 'estrutura', place: 'Grande São Paulo', area: '1.200 m²', alt: 'Cobertura metálica sobre vagas de estacionamento' },
  { image: 'obra-09', title: 'Padaria de supermercado', type: 'Nova padaria com exaustão', category: 'instalacoes', place: 'São Paulo/SP', area: '140 m²', alt: 'Padaria de supermercado com coifa e revestimentos novos' },
  { image: 'obra-10', title: 'Rede de conveniência', type: 'Padronização de unidades', category: 'reforma', place: 'Várias cidades', area: '8 unidades', alt: 'Loja de conveniência reformada no padrão da rede' },
  { image: 'obra-11', title: 'Galpão comercial', type: 'Construção de galpão para locação', category: 'construcao', place: 'Interior de SP', area: '3.000 m²', alt: 'Galpão comercial concluído com docas' },
  { image: 'obra-12', title: 'Subestação', type: 'Nova entrada de energia', category: 'instalacoes', place: 'São Paulo/SP', area: '—', alt: 'Cabine de média tensão instalada' },
];

export const workByImage = Object.fromEntries(works.map((w) => [w.image, w]));

// Destaques da home (6 obras).
export const featuredWorks = ['obra-01', 'obra-02', 'obra-03', 'obra-05', 'obra-06', 'obra-08'];
