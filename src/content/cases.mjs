// Cases com antes e depois.
//
// EXEMPLO: histórias de modelo. Troque pelos cases reais (cliente, local, números e fotos).

export const cases = [
  {
    slug: 'reforma-supermercado-loja-aberta',
    cardTitle: 'Supermercado reformado sem fechar um dia',
    title: 'Reforma de Supermercado com a Loja Aberta | Case Provarejo',
    description: 'Case de reforma completa de supermercado em etapas noturnas, sem fechar a loja: novo piso, forro, iluminação LED, check-outs e padaria.',
    serviceLabel: 'Reformas e retrofit',
    service: 'reformas-e-retrofit',
    location: 'São Paulo/SP',
    before: 'case-supermercado-antes',
    after: 'case-supermercado-depois',
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    summary: 'Piso, forro, iluminação, check-outs e padaria novos em 10 semanas de obra noturna, com a loja vendendo todos os dias.',
    facts: [
      ['Área', '1.800 m²'],
      ['Prazo', '10 semanas'],
      ['Turno', 'Noturno, 22h às 6h'],
      ['Dias com a loja fechada', 'Nenhum'],
    ],
    challenge:
      'A loja tinha piso desgastado, iluminação fluorescente e uma padaria pequena para o movimento. Fechar para reformar significaria semanas sem faturamento em um bairro com dois concorrentes a poucas quadras.',
    solution:
      'Dividimos o salão em seis frentes. A cada noite, uma área era isolada com tapumes, reformada e devolvida limpa antes das 7h. A padaria foi construída numa área nova, e a antiga só foi desativada quando a nova já estava produzindo.',
    result:
      'A loja não fechou nenhum dia. O salão ganhou iluminação LED, piso de alta resistência e nove check-outs reposicionados, e a padaria passou a ocupar o dobro da área.',
  },
  {
    slug: 'galpao-centro-de-distribuicao',
    cardTitle: 'Centro de distribuição em estrutura metálica',
    title: 'Galpão para Centro de Distribuição em Estrutura Metálica | Case Provarejo',
    description: 'Case de construção de galpão em estrutura metálica para centro de distribuição do varejo, com docas, piso de alta resistência e cobertura termoacústica.',
    serviceLabel: 'Estrutura metálica e coberturas',
    service: 'estrutura-metalica-e-coberturas',
    location: 'Grande São Paulo',
    before: 'case-galpao-antes',
    after: 'case-galpao-depois',
    beforeLabel: 'Terreno',
    afterLabel: 'Galpão pronto',
    summary: 'Galpão de grande vão com docas, piso para empilhadeiras e cobertura termoacústica, montado enquanto a fundação da área de apoio avançava.',
    facts: [
      ['Área', '6.500 m²'],
      ['Vão livre', '30 m'],
      ['Docas', '12'],
      ['Montagem da estrutura', '6 semanas'],
    ],
    challenge:
      'A rede precisava de um centro de distribuição antes da temporada de fim de ano, e o terreno ainda estava sem terraplenagem.',
    solution:
      'Fabricação da estrutura em paralelo com a terraplenagem e a fundação. Quando as bases ficaram prontas, as peças já estavam no canteiro, e a montagem começou no dia seguinte.',
    result:
      'O CD começou a operar antes da temporada, com piso nivelado para empilhadeiras e docas com niveladoras.',
  },
  {
    slug: 'retrofit-loja-de-rua',
    cardTitle: 'Retrofit de loja de rua em prédio antigo',
    title: 'Retrofit de Loja de Rua em Prédio Antigo | Case Provarejo',
    description: 'Case de retrofit de loja em prédio antigo: nova fachada, instalações elétricas e hidráulicas, acessibilidade e regularização com o Corpo de Bombeiros.',
    serviceLabel: 'Instalações e adequações',
    service: 'instalacoes-e-adequacoes',
    location: 'ABC Paulista',
    before: 'case-loja-rua-antes',
    after: 'case-loja-rua-depois',
    beforeLabel: 'Antes',
    afterLabel: 'Depois',
    summary: 'Prédio dos anos 1970 transformado em loja moderna, com instalações novas, acessibilidade e documentação regularizada.',
    facts: [
      ['Área', '260 m²'],
      ['Prazo', '7 semanas'],
      ['Instalações', 'Elétrica e hidráulica novas'],
      ['Regularização', 'CLCB aprovado'],
    ],
    challenge:
      'O imóvel tinha instalações elétricas antigas, sem acessibilidade e sem certificado do Corpo de Bombeiros, o que impedia a liberação do alvará de funcionamento.',
    solution:
      'Levantamento completo, novo projeto elétrico e hidráulico, rampa e sanitário acessível, e uma fachada nova que manteve a estrutura original do prédio.',
    result:
      'A loja abriu com todas as licenças em dia e com uma fachada que se destaca na rua.',
  },
];

export const caseBySlug = Object.fromEntries(cases.map((c) => [c.slug, c]));
