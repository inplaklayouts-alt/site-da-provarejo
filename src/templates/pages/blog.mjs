import { site } from '../../content/site.mjs';
import { posts, postBySlug } from '../../content/posts.mjs';
import { esc, icon, picture, join, formatDate, readingTime, preloadImage } from '../lib.mjs';
import { pageHero, postCard, sectionHead } from '../components.mjs';

export function blogIndexPage() {
  const crumbs = [{ name: 'Blog', path: '/blog/' }];
  const page = {
    path: '/blog/',
    title: 'Blog: Obras, Reformas e Regularização no Varejo | Provarejo',
    description: 'Guias práticos sobre reforma com a loja aberta, documentação de obra (alvará, AVCB, ART) e escolha da estrutura de galpões e lojas.',
    breadcrumbs: crumbs,
    pageType: 'CollectionPage',
  };
  const content = `
${pageHero({ eyebrow: 'Blog', title: 'Guias para quem cuida da obra.', lead: 'Conteúdo direto para lojistas, gerentes de expansão e quem administra imóveis do varejo.', crumbs })}
<section class="section">
  <div class="container">
    <div class="post-grid">${join(posts, postCard)}</div>
  </div>
</section>`;
  return { page, content };
}

export function postPage(slug) {
  const p = postBySlug[slug];
  const crumbs = [{ name: 'Blog', path: '/blog/' }, { name: p.title, path: `/blog/${slug}/` }];
  const others = posts.filter((x) => x.slug !== slug);
  const page = {
    path: `/blog/${slug}/`,
    title: `${p.title} | Provarejo`,
    description: p.excerpt,
    breadcrumbs: crumbs,
    ogType: 'article',
    article: { date: p.date },
    preload: preloadImage(p.hero),
    schema: [
      {
        '@type': 'BlogPosting',
        headline: p.title,
        description: p.excerpt,
        datePublished: p.date,
        author: { '@id': `${site.url}/#empresa` },
        publisher: { '@id': `${site.url}/#empresa` },
        mainEntityOfPage: `${site.url}/blog/${slug}/`,
      },
    ],
  };
  const content = `
${pageHero({ eyebrow: p.category, title: esc(p.title), lead: esc(p.excerpt), crumbs })}
<article class="section article">
  <div class="container narrow">
    <p class="article__meta"><time datetime="${p.date}">${formatDate(p.date)}</time> · ${readingTime(p.body)} min de leitura</p>
    <figure class="article__hero slab reveal">${picture(p.hero, { alt: '', sizes: '(max-width: 860px) 100vw, 820px', priority: true, width: 1200 })}</figure>
    <div class="prose">${p.body}</div>
    <aside class="article__cta">
      <span class="article__cta-icon">${icon('helmet', { size: 28 })}</span>
      <div>
        <p class="article__cta-title">Tem uma obra pela frente?</p>
        <p>Fale com um engenheiro da Provarejo e receba os próximos passos para a sua loja.</p>
      </div>
      <a class="btn btn--primary" href="/contato/#orcamento">Pedir orçamento</a>
    </aside>
  </div>
</article>
<section class="section section--concrete">
  <div class="container">
    ${sectionHead({ eyebrow: 'Continue lendo', title: 'Outros artigos.' })}
    <div class="post-grid post-grid--two">${join(others, postCard)}</div>
  </div>
</section>`;
  return { page, content };
}
