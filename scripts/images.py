"""
Pipeline de fotos do site Provarejo.

Lê as fotos originais de _originais/fotos/, gera versões otimizadas (AVIF + WebP) em
várias larguras e grava media/manifest.json com as dimensões usadas pelo build.

Enquanto uma foto não estiver aqui, o site mostra uma foto provisória (gatinho) no lugar,
com o tamanho registrado em src/content/photos.mjs.

Para trocar uma foto provisória por uma real:
  1. salve o arquivo em _originais/fotos/ (ex.: obra-01.jpg);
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
