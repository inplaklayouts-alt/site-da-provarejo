# Site Provarejo Engenharia

Site da **Provarejo Engenharia — Soluções para o varejo**, focado em obras: construção de lojas e galpões, reformas com a loja aberta, retrofit, estrutura metálica e instalações. Estático (HTML, CSS e JavaScript puros, sem WordPress e sem dependências), pronto para o **GitHub Pages**.

> **Versão oficial.** Fotos das obras reais (Canossa, Alvorada, Varejão, União e Atacadão), WhatsApp (11) 99224-5737, telefone (11) 97522-0112 e e-mail comercial@provarejo.com.br. `demo: false` em [`src/content/site.mjs`](src/content/site.mjs): sem faixa de demonstração e com as páginas liberadas para o Google.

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

Cada lugar de foto tem uma **chave** (ex.: `hero-obra`, `obra-canossa-fachada`, `case-alvorada-depois`), listada em [`src/content/photos.mjs`](src/content/photos.mjs). Todas já têm foto real, tirada das pastas das obras (cópias; as pastas originais não foram alteradas). As legendas de cada foto do portfólio ficam em [`src/content/works.mjs`](src/content/works.mjs), e os textos dos cases em [`src/content/cases.mjs`](src/content/cases.mjs).

| Obra | Onde aparece |
| --- | --- |
| Supermercado Canossa | Case "da fundação à inauguração" (salão em obra e pronto), 5 fotos no portfólio, fotos de reforma, instalações, supermercados, Sobre e blog |
| Supermercado Alvorada | Case de estrutura metálica (terreno e loja pronta), 5 fotos no portfólio, foto de estrutura metálica, equipe (Sobre) e blog |
| Mercado Varejão | Case de instalações (forro e LED), 5 fotos no portfólio, foto de construção e blog |
| Mercado União | 4 fotos no portfólio e o topo das páginas internas |
| Atacadão | 3 fotos no portfólio |

Para trocar uma foto: substitua o arquivo em `_originais/fotos/<chave>.jpg` e em `media/fotos/<chave>.jpg` (cópia usada no computador). No GitHub, o GitHub Actions gera as versões AVIF/WebP a partir de `_originais/fotos/`. Para uma chave nova, acrescente também a linha em `PHOTOS`, em [`scripts/images.py`](scripts/images.py).

Duas fotos tinham placa de carro legível; nas cópias do site as placas estão pixeladas.

## Logo

O logo (`media/marca/logo-provarejo.png`) e o camaleão (`media/marca/camaleao.png`) foram recortados da imagem de referência em `_originais/marca/`, com o fundo cinza removido. Funcionam bem sobre fundo escuro. Se houver o arquivo original do logo (PNG transparente em alta ou SVG), vale trocar.

---

## Pendências

1. **Dados da empresa** em [`src/content/site.mjs`](src/content/site.mjs): endereço, razão social, CNPJ e redes sociais (marcados com `PREENCHER`; não aparecem enquanto vazios).
2. **Números da empresa** (`stats` em `site.mjs`): estão vazios, e a faixa de números fica escondida até receber os números reais.
3. **Cidade e área de cada obra:** `place` e `area` em [`works.mjs`](src/content/works.mjs) e `location` em [`cases.mjs`](src/content/cases.mjs) (não aparecem enquanto vazios).
4. **Conferência da engenharia:** legendas e cases foram escritos a partir das fotos; vale confirmar o escopo de cada obra, a história na página Sobre e as faixas de prazo do FAQ e do planejador.
5. **Política de privacidade:** revisão pelo jurídico ou contador.
6. **Formulário completo:** ativar o Apps Script ([passo a passo](apps-script/LEIA-ME.md)) ou hospedar com PHP. Hoje ele monta a mensagem e abre o e-mail ou o WhatsApp do cliente.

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
