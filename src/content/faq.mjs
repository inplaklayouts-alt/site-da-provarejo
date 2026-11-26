// Perguntas frequentes. Textos de modelo: confira prazos e condições com a equipe antes de publicar.

export const faqs = [
  {
    id: 'loja-aberta',
    q: 'Dá para reformar a loja sem fechar?',
    a: 'Na maioria dos casos, sim. Dividimos a obra em etapas, isolamos uma área por vez e trabalhamos fora do horário comercial, normalmente à noite. A área é devolvida limpa e liberada antes de a loja abrir.',
  },
  {
    id: 'prazo-reforma',
    q: 'Quanto tempo leva a reforma de uma loja?',
    a: 'Depende do tamanho e do que será trocado. Uma modernização de salão pode levar de 2 a 4 semanas; uma reforma completa de supermercado, de 8 a 16 semanas. O prazo exato fica no cronograma que entregamos junto com o orçamento.',
  },
  {
    id: 'prazo-obra-nova',
    q: 'E quanto tempo para construir uma loja nova?',
    a: 'Uma loja de rua costuma levar de 3 a 5 meses de obra; galpões e atacarejos, de 5 a 9 meses. As aprovações na prefeitura e no Corpo de Bombeiros correm em paralelo e entram no cronograma desde o início.',
  },
  {
    id: 'aprovacoes',
    q: 'Vocês cuidam das aprovações e da documentação?',
    a: 'Sim. Toda obra tem responsável técnico com ART, e acompanhamos alvará de obra, aprovação do shopping quando é o caso, projeto de incêndio e a vistoria do AVCB ou CLCB. No fim, entregamos o as built da obra.',
  },
  {
    id: 'avcb',
    q: 'Minha loja recebeu exigências do Corpo de Bombeiros. Vocês resolvem?',
    a: 'Sim. Analisamos o comunicado de exigências, fazemos as adequações (hidrantes, sprinklers, iluminação de emergência, sinalização, rotas de fuga) e acompanhamos a nova vistoria até a liberação do certificado.',
  },
  {
    id: 'sujeira',
    q: 'Como fica a poeira e o barulho com a loja aberta?',
    a: 'As frentes de trabalho ficam isoladas com tapume e lona, os serviços mais barulhentos são feitos de madrugada e a limpeza é feita ao fim de cada turno. O plano de obra é aprovado com o gerente da unidade antes do início.',
  },
  {
    id: 'metalica-ou-concreto',
    q: 'Estrutura metálica ou de concreto: qual é melhor para o meu galpão?',
    a: 'A metálica é mais rápida de montar, vence vãos maiores e é fácil de ampliar. O concreto pode ser vantajoso em prédios de vários andares ou quando a região tem mão de obra e material mais baratos. Fazemos a comparação para o seu caso antes de decidir.',
  },
  {
    id: 'regiao',
    q: 'Vocês atendem fora de São Paulo?',
    a: 'Sim. Atendemos obras em todo o Brasil, com equipe própria de engenharia e coordenação, e parceiros locais quando faz sentido para o prazo e o custo.',
  },
  {
    id: 'orcamento',
    q: 'Como funciona o orçamento?',
    a: 'Começa com uma conversa e uma visita técnica. Com as medidas e as necessidades da loja, preparamos o escopo, o cronograma e o orçamento detalhado por etapa. Se você já tem projeto, orçamos a partir dele.',
  },
  {
    id: 'acompanhamento',
    q: 'Como eu acompanho a obra?',
    a: 'Você recebe um relatório semanal com fotos, o avanço de cada etapa no cronograma e os próximos passos. O engenheiro responsável é o seu contato direto durante toda a obra.',
  },
  {
    id: 'garantia',
    q: 'A obra tem garantia?',
    a: 'Sim. Os serviços têm garantia conforme o contrato e a legislação, e os materiais e equipamentos seguem a garantia dos fabricantes. Depois da entrega, continuamos disponíveis para a manutenção.',
  },
];

export const faqById = Object.fromEntries(faqs.map((f) => [f.id, f]));

export const homeFaq = ['loja-aberta', 'prazo-reforma', 'aprovacoes', 'orcamento', 'regiao'];
