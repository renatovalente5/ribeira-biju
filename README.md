# Ribeira Biju — site

Site da **Ribeira Biju** (@ribeira.biju): bijuteria em aço inoxidável, dourada e prateada, do Porto («Nasceu à beira
do Douro · Brilha à tua maneira»). Escolhem-se as peças, juntam-se ao cesto e a encomenda segue pelo WhatsApp da
marca, já escrita (peças, cor ou modelo, quantidade e a forma de entrega); a marca responde com o total e os portes.

- Pré-visualização (noindex): num Worker da Cloudflare só de ficheiros (`ribeira-biju-site`, desde 14 dez 2026; o endereço está na variável `SITE_URL` do repositório). Três sites para a marca escolher,
  cada um com o seu cabeçalho, rodapé, início, loja, ficha e cesto (o conteúdo, o cesto e os textos legais são os
  mesmos):
  - A «Cais» na raiz — marfim, castanho e dourado do logótipo; Brygada 1918 + Afacad;
  - B «Douro» em `/propostas/b/` — o petróleo das primeiras publicações da marca e dourado; Kumbh Sans;
  - C «Mix» em `/propostas/c/` — branca e arredondada, com o «Cria o teu mix»; Parkinsans.
- À marca só foi a **A** (28 nov 2026): a barrinha das propostas saiu (o `P` de `scripts/construir.sh`); a B e a C
  continuam construídas em `/propostas/b/` e `/propostas/c/`, sem ligação.
- Conteúdo: `content/marca.json` (textos, envios, pagamentos e cuidados, com as fontes) e `content/pecas.json` (26
  peças, das publicações e do destaque «COLEÇÃO»). Os **preços** e a identificação de quem vende ainda não estão em
  lado nenhum: aparecem «[por confirmar: …]» e o `testar.mjs --final` não deixa ir para o ar assim.
- Imagens: `media/pecas/` (uma peça por quadrado) e `media/fotos/` (as peças usadas), recortadas do Instagram da
  marca sem caras → `scripts/imagens.py` → `assets/img/`. O vídeo da capa B é um reel deles (`assets/video/lara.mp4`).
- Marca: `assets/marca/` — o logótipo deles sem redesenhar (o branco tirado do ficheiro de 1440 px), o nome para o
  cabeçalho, o selo redondo e o monograma. Os originais recortados estão em `media/marca/`.

```sh
/usr/bin/python3 scripts/imagens.py   # versões web das fotografias e os cartões de partilha (só quando media/ muda)
sh scripts/construir.sh                # gera _site/ (A na raiz; B e C sem ligação) (local: node scripts/servir.mjs → http://127.0.0.1:8995)
node scripts/testar.mjs                # ligações, imagens, partilhas, noindex, o cesto e as frases que a lei proíbe
```
