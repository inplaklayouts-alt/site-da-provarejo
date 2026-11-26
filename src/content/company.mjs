// Diferenciais, etapas da obra e valores da Provarejo. Textos de modelo.

export const differentials = [
  { icon: 'storefront', title: 'Obra com a loja aberta', text: 'Etapas, turno noturno e área liberada limpa antes da abertura. A loja continua vendendo.' },
  { icon: 'gantt', title: 'Cronograma em contrato', text: 'Prazo por etapa definido antes de começar, com relatório semanal de avanço e fotos.' },
  { icon: 'helmet', title: 'Engenharia própria com ART', text: 'Um engenheiro responsável do primeiro dia à entrega, com ART registrada em toda obra.' },
  { icon: 'cart', title: 'Especialistas em varejo', text: 'Câmaras frias, check-outs, padaria, docas e estacionamento: conhecemos a rotina de uma loja.' },
  { icon: 'clipboard', title: 'Documentação em dia', text: 'Alvará, projeto de incêndio, AVCB/CLCB e as built entregues junto com a obra.' },
  { icon: 'shield', title: 'Canteiro seguro e limpo', text: 'Equipes treinadas pela NR-18, EPIs, isolamento de áreas e limpeza ao fim de cada turno.' },
];

// Etapas da obra, desenhadas como um cronograma (semanas ilustrativas).
export const phases = [
  { title: 'Visita técnica', text: 'Levantamento no local, medidas, fotos e conversa com a operação da loja.', start: 0, end: 1 },
  { title: 'Projeto e orçamento', text: 'Escopo, projeto executivo, cronograma e orçamento detalhado por etapa.', start: 1, end: 3 },
  { title: 'Aprovações e ART', text: 'ART, alvará, aprovação do shopping e projeto de incêndio, quando necessários.', start: 2, end: 4 },
  { title: 'Mobilização', text: 'Canteiro, tapumes, plano de etapas aprovado com a gerência e chegada das equipes.', start: 4, end: 5 },
  { title: 'Execução', text: 'Obra por frentes de trabalho, com relatório semanal e o engenheiro no canteiro.', start: 5, end: 11 },
  { title: 'Vistoria e entrega', text: 'Testes, limpeza fina, vistorias, as built e a chave na mão para inaugurar.', start: 11, end: 12 },
];

export const values = [
  { icon: 'ruler', title: 'Precisão', text: 'Medir antes, planejar bem e executar como foi combinado.' },
  { icon: 'calendar', title: 'Prazo', text: 'Data de inauguração é compromisso, não estimativa.' },
  { icon: 'shield', title: 'Segurança', text: 'Ninguém se machuca na nossa obra, nem equipe, nem cliente.' },
  { icon: 'users', title: 'Parceria', text: 'Transparência com quem contrata e respeito com quem trabalha.' },
];
