// Dados da empresa e configurações gerais do site.
// Tudo o que aparece em vários lugares (rodapé, schema, contato, política) vem daqui.
//
// ATENÇÃO: os campos marcados com "PREENCHER" são provisórios. Troque pelos dados reais
// antes de publicar (ver "Pendências" no README).

const arg = (name) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : undefined;
};

// "github": GitHub Pages (sem PHP e sem .htaccess). "hostinger": inclui o PHP do formulário e o .htaccess.
const TARGET = arg('target') || process.env.TARGET || 'github';

// Endereço público do site, sem barra no final. No GitHub Pages sem domínio próprio o site fica
// numa subpasta (ex.: https://usuario.github.io/site-da-provarejo), e os links ganham esse prefixo.
const SITE_URL = (arg('site-url') || process.env.SITE_URL || 'https://provarejo.com.br').replace(/\/+$/, '');
const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, '');

export const site = {
  url: SITE_URL,
  basePath: BASE_PATH,
  target: TARGET,
  name: 'Provarejo Engenharia',
  shortName: 'Provarejo',
  slogan: 'Soluções para o varejo',
  legalName: '', // PREENCHER: razão social
  cnpj: '', // PREENCHER: CNPJ
  locale: 'pt_BR',
  lang: 'pt-BR',
  themeColor: '#1e1f22',

  // Versão de demonstração: mostra uma faixa avisando que fotos e textos são provisórios.
  // Mude para false quando as fotos reais e os dados da empresa estiverem no lugar.
  demo: true,

  phone: {
    display: '(11) 90000-0000', // PREENCHER
    e164: '+5511900000000', // PREENCHER
  },
  whatsapp: {
    number: '5511900000000', // PREENCHER (só números, com 55 e DDD)
    defaultMessage: 'Olá! Vim pelo site da Provarejo e gostaria de falar sobre uma obra.',
  },
  email: 'contato@provarejo.com.br', // PREENCHER

  // PREENCHER. Enquanto "street" estiver vazio, o endereço e o mapa não aparecem no site.
  address: {
    street: '',
    district: '',
    city: '',
    state: 'SP',
    zip: '',
    country: 'BR',
  },
  mapsUrl: '',
  mapsEmbed: '',

  hours: {
    display: 'Segunda a sexta, das 8h às 18h',
    short: 'Seg. a sex. · 8h às 18h',
    schema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' }],
  },

  // PREENCHER: { name: 'Instagram', handle: '@...', url: 'https://...', icon: 'instagram' }
  social: [],

  // EXEMPLO: troque pelos números reais (ou apague o item).
  stats: [
    { value: 15, prefix: '+', suffix: '', label: 'anos em obras' },
    { value: 250, prefix: '+', suffix: '', label: 'obras entregues' },
    { value: 180000, prefix: '+', suffix: ' m²', label: 'construídos e reformados' },
    { value: 12, prefix: '', suffix: '', label: 'estados atendidos' },
  ],

  // Formulário de orçamento.
  //  provider 'apps-script': Google Apps Script (pasta apps-script/). Cole em "endpoint" a URL
  //                          do app da Web publicado (termina em /exec).
  //  provider 'php':         api/contato.php (hospedagem com PHP, ex.: Hostinger).
  // Sem "endpoint" no modo apps-script, o formulário monta a mensagem e abre o e-mail ou o WhatsApp.
  form: {
    provider: arg('form-provider') || process.env.FORM_PROVIDER || (TARGET === 'hostinger' ? 'php' : 'apps-script'),
    endpoint: arg('form-endpoint') || process.env.FORM_ENDPOINT || '',
  },

  // Medição. Preencha com o ID do GA4 (G-XXXXXXX) e/ou do Google Tag Manager (GTM-XXXXXXX).
  analytics: {
    ga4: '',
    gtm: '',
  },
};

export const hasAddress = () => Boolean(site.address.street);
export const fullAddress = () =>
  [site.address.street, site.address.district, `${site.address.city}/${site.address.state}`, site.address.zip].filter(Boolean).join(' · ');

// Como o formulário envia: 'php', 'apps-script' (com endpoint) ou 'whatsapp' (sem servidor configurado).
export const formMode = () => (site.form.provider === 'php' ? 'php' : site.form.endpoint ? 'apps-script' : 'whatsapp');

export const waLink = (message = site.whatsapp.defaultMessage) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${site.phone.e164}`;
