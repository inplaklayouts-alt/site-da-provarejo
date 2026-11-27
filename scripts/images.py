"""
Pipeline de fotos do site Provarejo.

Lê as fotos originais de _originais/fotos/, gera versões otimizadas (AVIF + WebP) em
várias larguras e grava media/manifest.json com as dimensões usadas pelo build.

No computador, sem Python, o site usa a própria foto copiada em media/fotos/ (entrada "single" no
manifest). Este script troca essa entrada pelas versões AVIF/WebP em várias larguras.

Para trocar uma foto provisória por uma real:
  1. salve o arquivo em _originais/fotos/ (ex.: obra-canossa-fachada.jpg);
  2. registre a chave abaixo, em PHOTOS, com o MESMO nome usado em photos.mjs;
  3. publique (o GitHub Actions roda este script) ou rode:  python -P scripts/images.py

Uso:  python -P scripts/images.py          (gera só o que falta)
      python -P scripts/images.py --force  (refaz tudo)
"""
import json
import os
import sys

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '_originais', 'fotos')
OUT = os.path.join(ROOT, 'media')
FORCE = '--force' in sys.argv

# Fotos reais: chave (a mesma de src/content/photos.mjs) -> arquivo em _originais/fotos/
# Exemplo:  'hero-obra': 'hero-obra.jpg',
PHOTOS = {
    'hero-obra': 'hero-obra.webp',
    'hero-canteiro': 'hero-canteiro.jpg',
    'servico-construcao': 'servico-construcao.jpg',
    'servico-reforma': 'servico-reforma.jpg',
    'servico-estrutura': 'servico-estrutura.jpg',
    'servico-instalacoes': 'servico-instalacoes.jpg',
    'segmento-supermercado': 'segmento-supermercado.jpg',
    'sobre-equipe': 'sobre-equipe.jpg',
    'sobre-escritorio': 'sobre-escritorio.jpg',
    'blog-loja-aberta': 'blog-loja-aberta.jpg',
    'blog-documentacao': 'blog-documentacao.jpg',
    'blog-estrutura': 'blog-estrutura.jpg',
    'case-canossa-antes': 'case-canossa-antes.jpg',
    'case-canossa-depois': 'case-canossa-depois.jpg',
    'case-varejao-antes': 'case-varejao-antes.jpg',
    'case-varejao-depois': 'case-varejao-depois.jpg',
    'case-alvorada-antes': 'case-alvorada-antes.jpg',
    'case-alvorada-depois': 'case-alvorada-depois.jpg',
    'obra-canossa-fachada': 'obra-canossa-fachada.jpg',
    'obra-canossa-adega': 'obra-canossa-adega.jpg',
    'obra-canossa-estrutura': 'obra-canossa-estrutura.jpg',
    'obra-canossa-fundacao': 'obra-canossa-fundacao.jpg',
    'obra-canossa-transformador': 'obra-canossa-transformador.jpg',
    'obra-varejao-montagem': 'obra-varejao-montagem.jpg',
    'obra-varejao-laje': 'obra-varejao-laje.jpg',
    'obra-varejao-salao': 'obra-varejao-salao.jpg',
    'obra-varejao-eletrocalhas': 'obra-varejao-eletrocalhas.jpg',
    'obra-varejao-estacionamento': 'obra-varejao-estacionamento.jpg',
    'obra-uniao-aerea': 'obra-uniao-aerea.jpg',
    'obra-uniao-guindaste': 'obra-uniao-guindaste.jpg',
    'obra-uniao-terraplenagem': 'obra-uniao-terraplenagem.jpg',
    'obra-uniao-estrutura': 'obra-uniao-estrutura.jpg',
    'obra-alvorada-trelicas': 'obra-alvorada-trelicas.jpg',
    'obra-alvorada-steeldeck': 'obra-alvorada-steeldeck.jpg',
    'obra-alvorada-pilares': 'obra-alvorada-pilares.jpg',
    'obra-alvorada-fundacao': 'obra-alvorada-fundacao.jpg',
    'obra-alvorada-fachada': 'obra-alvorada-fachada.jpg',
    'obra-atacadao-aerea': 'obra-atacadao-aerea.jpg',
    'obra-atacadao-drenagem': 'obra-atacadao-drenagem.jpg',
    'obra-atacadao-totem': 'obra-atacadao-totem.jpg',
}

PHOTO_WIDTHS = [480, 800, 1200, 1600]

manifest_path = os.path.join(OUT, 'manifest.json')
manifest = {}
if os.path.exists(manifest_path) and not FORCE:
    with open(manifest_path, encoding='utf-8') as fh:
        manifest = json.load(fh)


def need(path):
    return FORCE or not os.path.exists(path)


def save_variants(im, folder, key, widths, quality=(78, 58)):
    """Grava key-<w>.webp e key-<w>.avif para cada largura <= largura original."""
    os.makedirs(folder, exist_ok=True)
    w0, h0 = im.size
    made = [w for w in widths if w <= w0]
    if not made or (made[-1] < w0 < widths[-1]):
        made.append(w0)
    made = sorted(set(made))
    for w in made:
        h = round(h0 * w / w0)
        r = im if w == w0 else im.resize((w, h), Image.LANCZOS)
        webp = os.path.join(folder, f'{key}-{w}.webp')
        avif = os.path.join(folder, f'{key}-{w}.avif')
        if need(webp):
            r.save(webp, 'WEBP', quality=quality[0], method=6)
        if need(avif):
            r.save(avif, 'AVIF', quality=quality[1], speed=4)
    return made


def build_photos():
    folder = os.path.join(OUT, 'fotos')
    for key, name in PHOTOS.items():
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, name))).convert('RGB')
        if im.width > 2000:
            im = im.resize((2000, round(im.height * 2000 / im.width)), Image.LANCZOS)
        widths = save_variants(im, folder, key, PHOTO_WIDTHS)
        manifest[key] = {'dir': 'fotos', 'w': im.width, 'h': im.height, 'widths': widths}
        print('foto', key, im.size, widths)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    build_photos()
    # Fotos que saíram de PHOTOS deixam de aparecer (voltam a ser provisórias).
    for key in [k for k, v in manifest.items() if v.get('dir') == 'fotos' and k not in PHOTOS]:
        del manifest[key]
    with open(manifest_path, 'w', encoding='utf-8') as fh:
        json.dump(manifest, fh, indent=1, ensure_ascii=False)
    print(f'manifest com {len(manifest)} fotos reais')
