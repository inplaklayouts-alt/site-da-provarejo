# Site Provarejo Engenharia

Site da **Provarejo Engenharia — Soluções para o varejo**, focado em obras: construção de lojas e galpões, reformas com a loja aberta, retrofit, estrutura metálica e instalações. Estático (HTML, CSS e JavaScript puros, sem WordPress e sem dependências), pronto para o **GitHub Pages**.

> **Versão de demonstração.** As fotos são provisórias (gatinhos do [cataas.com](https://cataas.com) com o nome da foto escrito em cima) e os textos de obras, cases e números são exemplos. Enquanto `demo: true` em [`src/content/site.mjs`](src/content/site.mjs), o site mostra uma faixa avisando isso e pede ao Google para **não** indexar as páginas.

---

## O que tem no site

- **23 páginas:** home, 4 serviços, página de obras para supermercados, portfólio de obras com filtros e ampliação, 3 cases com antes e depois arrastável, **planejador de obra**, sobre, contato, perguntas frequentes, blog com 3 artigos, política de privacidade, página de obrigado e 404.
- **Planejador de obra** (no lugar do simulador de fachada): o visitante escolhe o tipo de obra, o negócio, a área, o que entra na obra e se a loja fica aberta, e vê na hora um **cronograma estimado** desenhado numa prancha de projeto, com as etapas, a duração em semanas, os documentos que costumam entrar e o carimbo da obra. Dali ele manda o plano pelo WhatsApp ou abre o formulário já preenchido. Arquivos: [`src/templates/planner.mjs`](src/templates/planner.mjs), [`src/assets/js/planner.js`](src/assets/js/planner.js) e os parâmetros da conta em [`src/content/planner.mjs`](src/content/planner.mjs).
- **Animações próprias, todas com tema de obra:**
  - **Abertura:** a fachada é desenhada como uma planta técnica, as cotas "medem" a obra, o carimbo "Projeto aprovado · Obra liberada" bate sobre a planta e a **porta de enrolar** sobe, abrindo o site. Só na primeira página de cada visita; um toque pula.
  - **Entre páginas:** a porta de enrolar desce com uma placa mostrando o nome da próxima página e sobe na página nova.
  - **Títulos:** revelados por um **nível a laser** que passa da esquerda para a direita.
  - **Fotos:** "concretadas", sobem andar por andar com as linhas de forma em laranja.
  - **Topo da home:** a planta cobre a foto e o laser a varre, revelando a obra pronta; a **placa de obra** ao lado avança sozinha (Projeto → Aprovação → Execução → Entrega).
  - **Números:** contador de rolos, como um odômetro.
  - **Etapas da obra:** um cronograma em que as barras se preenchem e a linha de "hoje" percorre as semanas.
  - **Cabeçalho:** uma **trena** sai do estojo conforme a página desce, mostrando os metros.
  - **Faixas:** fita de isolamento laranja com as palavras da empresa; botões com listras de sinalização ao passar o mouse.
  - Quem ativa "reduzir movimento" no aparelho vê o site sem animações.
- **Identidade:** laranja do logo (`#fd6303`) com grafite e tons de concreto; fontes Barlow e Barlow Condensed.
- **Formulário de orçamento** com tipo de obra, área aproximada, prazo e anexos (plantas, fotos, DWG), consentimento LGPD e anti-spam. Envia pelo e-mail ou pelo WhatsApp do cliente enquanto não houver servidor; com o Apps Script ou com PHP, envia com anexos.
- **SEO:** título, descrição e imagem de compartilhamento em todas as páginas, dados estruturados (GeneralContractor, Service, FAQPage, BreadcrumbList, BlogPosting), sitemap e favicon.

---

## Fotos

Cada lugar de foto tem uma **chave** (ex.: `hero-obra`, `obra-01`, `case-galpao-depois`), listada em [`src/content/photos.mjs`](src/content/photos.mjs) com o texto que aparece no gatinho provisório. Para trocar por uma foto real:

1. Salve a foto em `_originais/fotos/` com o nome da chave (ex.: `obra-01.jpg`).
2. Em [`scripts/images.py`](scripts/images.py), acrescente em `PHOTOS` a linha `'obra-01': 'obra-01.jpg',`.
3. Envie para o GitHub: o GitHub Actions gera as versões AVIF/WebP e o site passa a usar a foto real.

Quando todas as fotos forem reais, o site deixa de carregar imagens do cataas.com sozinho.

## Logo

O logo (`media/marca/logo-provarejo.png`) e o camaleão (`media/marca/camaleao.png`) foram recortados da imagem de referência em `_originais/marca/`, com o fundo cinza removido. Funcionam bem sobre fundo escuro. Se houver o arquivo original do logo (PNG transparente em alta ou SVG), vale trocar.

---

## Pendências antes de publicar

1. **Dados da empresa** em [`src/content/site.mjs`](src/content/site.mjs): telefone, WhatsApp, e-mail, endereço, razão social, CNPJ e redes sociais (todos marcados com `PREENCHER`).
2. **Fotos reais** no lugar dos gatinhos (ver acima).
3. **Textos de exemplo:** obras ([`works.mjs`](src/content/works.mjs)), cases ([`cases.mjs`](src/content/cases.mjs)), números ([`site.mjs`](src/content/site.mjs), `stats`) e a história na página Sobre. Hoje são modelos e não podem ir ao ar como fatos.
4. **Prazos do FAQ e do planejador:** confira com a engenharia se as faixas de prazo fazem sentido para a empresa.
5. **Política de privacidade:** revisão pelo jurídico ou contador.
6. **Formulário completo:** ativar o Apps Script ([passo a passo](apps-script/LEIA-ME.md)) ou hospedar com PHP.
7. **Depois de tudo isso:** mudar `demo: true` para `demo: false` em `site.mjs` (some a faixa de demonstração e o Google passa a indexar o site).

---

## No computador

Requer **Node.js 18+**. Para gerar fotos reais localmente, **Python 3 com Pillow** (`pip install pillow`).

```bash
npm run dev
```

Abre em `http://localhost:8080`.

| Comando | O que faz |
|---|---|
| `npm run build` | gera o site para o GitHub Pages |
| `npm run build:hostinger` | gera para hospedagem com PHP (inclui `api/` e `.htaccess`) |
| `npm run images` | gera as versões otimizadas das fotos reais |
| `npm test` | testa o servidor do formulário (Apps Script) |

## Publicação

Cada envio para a branch `main` dispara o GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)), que gera as fotos novas, testa o formulário e publica no GitHub Pages. Para ativar: *Settings → Pages → Source:* **GitHub Actions**. Com domínio próprio, crie a variável `SITE_URL` (ex.: `https://provarejo.com.br`) em *Settings → Secrets and variables → Actions → Variables*.

## Estrutura

```
_originais/        Logo de referência e fotos originais (fonte das imagens)
media/             Logo, ícones, imagem de compartilhamento e fotos otimizadas
src/content/       Todo o conteúdo editável (empresa, serviços, obras, cases, FAQ, blog, planejador)
src/templates/     Estrutura das páginas
src/assets/        CSS e JavaScript
src/static/        .htaccess, formulário PHP e arquivos copiados como estão
apps-script/       Servidor do formulário no Google Apps Script + passo a passo
scripts/           build, fotos, testes e servidor local
```
