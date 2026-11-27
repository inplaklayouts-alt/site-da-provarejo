// Fotos do site.
//
// Todas as chaves abaixo já têm foto real em media/manifest.json (fotos das obras, copiadas para
// _originais/fotos/ com o nome da chave). Se uma foto real sair do manifest, o site volta a
// mostrar no lugar dela uma foto provisória de gatinho (cataas.com) com o texto "label".
// Para trocar uma foto: substitua o arquivo em _originais/fotos/<chave>.jpg e publique.
//
// w e h definem a proporção do espaço reservado da foto provisória.

export const photos = {
  // Topo da home e das páginas internas
  'hero-obra': { label: 'Obra entregue', w: 1600, h: 1000 },
  'hero-canteiro': { label: 'Canteiro de obra', w: 1600, h: 1200 },

  // Serviços
  'servico-construcao': { label: 'Loja nova', w: 1280, h: 720 },
  'servico-reforma': { label: 'Acabamento', w: 1280, h: 960 },
  'servico-estrutura': { label: 'Estrutura metalica', w: 1280, h: 960 },
  'servico-instalacoes': { label: 'Instalacoes', w: 960, h: 1280 },
  'segmento-supermercado': { label: 'Obra de supermercado', w: 1280, h: 960 },

  // Portfólio de obras (legendas em works.mjs)
  'obra-canossa-fachada': { label: 'Canossa', w: 1280, h: 960 },
  'obra-canossa-estrutura': { label: 'Canossa', w: 1280, h: 720 },
  'obra-canossa-fundacao': { label: 'Canossa', w: 960, h: 1280 },
  'obra-canossa-adega': { label: 'Canossa', w: 1280, h: 960 },
  'obra-canossa-transformador': { label: 'Canossa', w: 960, h: 1280 },
  'obra-alvorada-trelicas': { label: 'Alvorada', w: 1280, h: 960 },
  'obra-alvorada-pilares': { label: 'Alvorada', w: 1280, h: 960 },
  'obra-alvorada-steeldeck': { label: 'Alvorada', w: 1280, h: 960 },
  'obra-alvorada-fundacao': { label: 'Alvorada', w: 1280, h: 960 },
  'obra-alvorada-fachada': { label: 'Alvorada', w: 1280, h: 960 },
  'obra-varejao-montagem': { label: 'Varejao', w: 1280, h: 1280 },
  'obra-varejao-laje': { label: 'Varejao', w: 1280, h: 960 },
  'obra-varejao-salao': { label: 'Varejao', w: 1280, h: 960 },
  'obra-varejao-eletrocalhas': { label: 'Varejao', w: 960, h: 1280 },
  'obra-varejao-estacionamento': { label: 'Varejao', w: 1280, h: 960 },
  'obra-uniao-aerea': { label: 'Uniao', w: 1600, h: 900 },
  'obra-uniao-guindaste': { label: 'Uniao', w: 1600, h: 900 },
  'obra-uniao-estrutura': { label: 'Uniao', w: 1600, h: 1200 },
  'obra-uniao-terraplenagem': { label: 'Uniao', w: 1280, h: 958 },
  'obra-atacadao-aerea': { label: 'Atacadao', w: 1280, h: 720 },
  'obra-atacadao-drenagem': { label: 'Atacadao', w: 768, h: 1024 },
  'obra-atacadao-totem': { label: 'Atacadao', w: 774, h: 1032 },

  // Cases (antes e depois)
  'case-canossa-antes': { label: 'Antes', w: 1280, h: 960 },
  'case-canossa-depois': { label: 'Depois', w: 1280, h: 960 },
  'case-alvorada-antes': { label: 'Antes', w: 1280, h: 960 },
  'case-alvorada-depois': { label: 'Depois', w: 1280, h: 960 },
  'case-varejao-antes': { label: 'Antes', w: 1280, h: 960 },
  'case-varejao-depois': { label: 'Depois', w: 1280, h: 720 },

  // Sobre
  'sobre-equipe': { label: 'Equipe em campo', w: 1280, h: 960 },
  'sobre-escritorio': { label: 'Engenharia', w: 1280, h: 960 },

  // Blog
  'blog-loja-aberta': { label: 'Loja aberta', w: 1280, h: 960 },
  'blog-documentacao': { label: 'Projeto', w: 960, h: 1280 },
  'blog-estrutura': { label: 'Estrutura metalica', w: 1280, h: 960 },
};
