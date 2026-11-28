#!/usr/bin/env python3
"""As imagens do site da Ribeira Biju em versões para a web (correr à mão quando mudar alguma coisa em media/).

Lê   media/pecas/*.jpg (quadrados, uma peça cada) e media/fotos/*.jpg (fotografias «usadas», 4:5)
Escreve assets/img/<nome>-<largura>.webp (+ <nome>-<maior>.jpg, para as partilhas) e content/imagens.json
     assets/marca/partilha-{a,b,c}.jpg (o logótipo ao centro, 1200x630, no fundo de cada proposta)

    /usr/bin/python3 scripts/imagens.py
"""
import json, os, site, sys
sys.path.append(site.getusersitepackages())
from PIL import Image, ImageOps

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SAIDA = os.path.join(RAIZ, 'assets', 'img')
LARGURAS = {'pecas': [360, 720, 1080], 'fotos': [480, 800, 1200]}
os.makedirs(SAIDA, exist_ok=True)
for f in os.listdir(SAIDA):
    os.remove(os.path.join(SAIDA, f))
manifesto = {}

for pasta, larguras in LARGURAS.items():
    d = os.path.join(RAIZ, 'media', pasta)
    for f in sorted(os.listdir(d)):
        if not f.lower().endswith('.jpg'):
            continue
        nome = f[:-4]
        im = ImageOps.exif_transpose(Image.open(os.path.join(d, f))).convert('RGB')
        ws = [w for w in larguras if w < im.width] + [min(im.width, larguras[-1])]
        for w in ws:
            h = round(im.height * w / im.width)
            r = im if w == im.width else im.resize((w, h), Image.LANCZOS)
            r.save(os.path.join(SAIDA, f'{nome}-{w}.webp'), 'WEBP', quality=80, method=6)
        r.save(os.path.join(SAIDA, f'{nome}-{ws[-1]}.jpg'), 'JPEG', quality=84, optimize=True, progressive=True)
        manifesto[nome] = {'w': ws[-1], 'h': round(im.height * ws[-1] / im.width), 'larguras': ws, 'tipo': pasta}

json.dump(manifesto, open(os.path.join(RAIZ, 'content', 'imagens.json'), 'w'), indent=1, ensure_ascii=False)
print(len(manifesto), 'imagens')

# Cartões de partilha: o logótipo deles ao centro, no fundo de cada proposta, ao tamanho do desenho (nunca aumentado).
M = os.path.join(RAIZ, 'assets', 'marca')
ORIG = os.path.join(RAIZ, 'media', 'marca')
for v, fundo, logo, alt in (('a', (251, 248, 242), 'logo.png', 470), ('b', (17, 85, 94), 'selo.png', 500), ('c', (255, 255, 255), 'logo.png', 470)):
    c = Image.new('RGBA', (1200, 630), fundo + (255,))
    l = Image.open(os.path.join(ORIG, logo)).convert('RGBA')
    if l.height > alt:
        l = l.resize((round(l.width * alt / l.height), alt), Image.LANCZOS)
    c.alpha_composite(l, ((1200 - l.width) // 2, (630 - l.height) // 2))
    c.convert('RGB').save(os.path.join(M, f'partilha-{v}.jpg'), 'JPEG', quality=90, subsampling=0, optimize=True)
print('partilhas ok')
