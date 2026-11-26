// Fotos do site.
//
// Enquanto uma foto real não existir em media/manifest.json, o site mostra no lugar dela
// uma foto provisória de gatinho (cataas.com) com o texto "label", para indicar o que vai ali.
// Para trocar por uma foto real: coloque o arquivo em _originais/fotos/<chave>.jpg, registre
// a chave em scripts/images.py (PHOTOS) e publique. A chave continua a mesma.
//
// w e h definem a proporção do espaço reservado.

export const photos = {
  // Topo da home e das páginas internas
  'hero-obra': { label: 'Obra entregue', w: 1600, h: 1000 },
  'hero-canteiro': { label: 'Canteiro de obra', w: 1600, h: 900 },

  // Serviços
  'servico-construcao': { label: 'Loja nova', w: 1200, h: 900 },
  'servico-reforma': { label: 'Reforma de loja', w: 1200, h: 900 },
  'servico-estrutura': { label: 'Estrutura metalica', w: 1200, h: 900 },
  'servico-instalacoes': { label: 'Instalacoes', w: 1200, h: 900 },
  'segmento-supermercado': { label: 'Obra de supermercado', w: 1200, h: 900 },

  // Portfólio de obras
  'obra-01': { label: 'Obra 01', w: 1200, h: 900 },
  'obra-02': { label: 'Obra 02', w: 900, h: 1200 },
  'obra-03': { label: 'Obra 03', w: 1200, h: 900 },
  'obra-04': { label: 'Obra 04', w: 1200, h: 900 },
  'obra-05': { label: 'Obra 05', w: 900, h: 1200 },
  'obra-06': { label: 'Obra 06', w: 1200, h: 900 },
  'obra-07': { label: 'Obra 07', w: 1200, h: 900 },
  'obra-08': { label: 'Obra 08', w: 1200, h: 900 },
  'obra-09': { label: 'Obra 09', w: 900, h: 1200 },
  'obra-10': { label: 'Obra 10', w: 1200, h: 900 },
  'obra-11': { label: 'Obra 11', w: 1200, h: 900 },
  'obra-12': { label: 'Obra 12', w: 1200, h: 900 },

  // Cases (antes e depois)
  'case-supermercado-antes': { label: 'Antes', w: 1200, h: 900 },
  'case-supermercado-depois': { label: 'Depois', w: 1200, h: 900 },
  'case-galpao-antes': { label: 'Antes', w: 1200, h: 900 },
  'case-galpao-depois': { label: 'Depois', w: 1200, h: 900 },
  'case-loja-rua-antes': { label: 'Antes', w: 1200, h: 900 },
  'case-loja-rua-depois': { label: 'Depois', w: 1200, h: 900 },

  // Sobre
  'sobre-equipe': { label: 'Equipe em campo', w: 1200, h: 900 },
  'sobre-escritorio': { label: 'Engenharia', w: 1200, h: 900 },

  // Blog
  'blog-loja-aberta': { label: 'Loja aberta', w: 1200, h: 800 },
  'blog-documentacao': { label: 'Alvara e AVCB', w: 1200, h: 800 },
  'blog-estrutura': { label: 'Galpao metalico', w: 1200, h: 800 },
};
