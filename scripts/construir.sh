#!/bin/sh
# Constrói as três propostas num só site: A na raiz, B e C em /propostas/b/ e /propostas/c/
# (os ficheiros partilhados — letras, imagens, CSS e JS — ficam só na A; a B e a C usam-nos de lá).
#   sh scripts/construir.sh                                                 pré-visualização local (http://127.0.0.1:8995)
#   sh scripts/construir.sh "" "$SITE_URL"                                 a Cloudflare (o site vive na raiz; o CI passa a variável SITE_URL)
set -e
cd "$(dirname "$0")/.."
B="${1:-}"
S="${2:-http://127.0.0.1:8995}"
V="$(date +%s | tail -c 7)"
# A barrinha para trocar de proposta mostra as que estão no P. À marca só foi a A (28 nov 2026, «Envia só a opção A»):
# o P só tem a A, por isso a barrinha sai; a B e a C continuam construídas em /propostas/b/ e /propostas/c/, sem ligação.
# Para as mostrar outra vez: P="{\"a\":\"$B\",\"b\":\"$B/propostas/b\",\"c\":\"$B/propostas/c\"}"
P="{\"a\":\"$B\"}"
node src/build.mjs --variante=a --base="$B" --base-img="$B" --site="$S" --propostas="$P" --saida=_site --versao="$V"
for v in b c; do
  if [ -f "src/$v.mjs" ]; then
    node src/build.mjs --variante=$v --base="$B/propostas/$v" --base-img="$B" --site="$S" --propostas="$P" --saida=_site/propostas/$v --versao="$V"
  fi
done
