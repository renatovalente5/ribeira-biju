// A lista das páginas, igual nas três propostas (cada proposta faz o corpo de cada uma à sua maneira).
import { MARCA, CFG, pecas, categorias, jpgDe, IMAGENS, absoluto, absolutoAsset, url, fotoUrl, srcsetDe } from './util.mjs';
import { TERMOS, PRIVACIDADE, ENCOMENDAS, CUIDADOS, SOBRE, CONTACTOS } from './conteudo.mjs';
import { ldInicio } from './layout.mjs';

const migalhas = (itens) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: itens.map(([nome, caminho], i) => ({ '@type': 'ListItem', position: i + 1, name: nome, item: absoluto(caminho) })),
});

export function listaDePaginas(v) {
  const L = [];
  L.push({ id: 'inicio', caminho: '/', inicio: true, titulo: MARCA.nome, corpo: v.inicio(), ld: ldInicio() });
  L.push({
    id: 'loja', caminho: '/loja/', titulo: 'Loja', corpo: v.loja(null),
    descricao: 'Colares, brincos, pulseiras e anéis em aço inoxidável, dourados e prateados. Encomendas pelo WhatsApp, com envio para Portugal e Espanha.',
    ld: [migalhas([['Início', '/'], ['Loja', '/loja/']])],
  });
  for (const c of categorias) {
    L.push({
      id: 'loja', sub: c.id, caminho: `/loja/${c.id}/`, titulo: `${c.nome} em aço inoxidável`, corpo: v.loja(c), classe: 'pg-categoria',
      descricao: `${c.nome} da Ribeira Biju: ${c.frase.charAt(0).toLowerCase()}${c.frase.slice(1)}`,
      ld: [migalhas([['Início', '/'], ['Loja', '/loja/'], [c.nome, `/loja/${c.id}/`]])],
    });
  }
  for (const p of pecas) {
    const f = p.fotos[0];
    const ld = {
      '@context': 'https://schema.org', '@type': 'Product', name: p.nome, description: p.frase,
      image: p.fotos.map(jpgDe), brand: { '@type': 'Brand', name: MARCA.nome }, material: 'Aço inoxidável',
    };
    if (typeof p.preco === 'number') ld.offers = { '@type': 'Offer', price: p.preco.toFixed(2), priceCurrency: 'EUR', availability: 'https://schema.org/InStock', url: absoluto(`/pecas/${p.id}/`) };
    L.push({
      id: 'peca', peca: p, caminho: `/pecas/${p.id}/`, titulo: p.nome, corpo: v.peca(p), descricao: p.frase,
      imagem: jpgDe(f), imagemW: IMAGENS[f].w, imagemH: IMAGENS[f].h,
      ld: [ld, migalhas([['Início', '/'], ['Loja', '/loja/'], [categorias.find((c) => c.id === p.categoria).nome, `/loja/${p.categoria}/`], [p.nome, `/pecas/${p.id}/`]])],
    });
  }
  L.push({ id: 'cesto', caminho: '/cesto/', titulo: 'O teu cesto', corpo: v.cesto(), indexar: false, descricao: 'As peças que escolheste. A encomenda segue pelo WhatsApp.' });
  L.push({ id: 'marca', caminho: '/a-marca/', titulo: 'A marca', corpo: v.marca(), descricao: `${SOBRE.titulo} ${MARCA.historia[1]}` });
  L.push({ id: 'encomendas', caminho: '/encomendas/', titulo: ENCOMENDAS.titulo, corpo: v.encomendas(), descricao: 'Como encomendar, os envios por CTT para Portugal e Espanha, a entrega em mãos no Porto e em Gaia, e os pagamentos.' });
  L.push({ id: 'cuidados', caminho: '/cuidados/', titulo: 'Cuidados com as peças', corpo: v.cuidados(), descricao: CUIDADOS.frase });
  L.push({ id: 'contactos', caminho: '/contactos/', titulo: CONTACTOS.titulo, corpo: v.contactos(), descricao: 'Fala com a Ribeira Biju pelo WhatsApp ou pelo Instagram.' });
  L.push({ id: 'termos', caminho: '/termos/', titulo: TERMOS.titulo, corpo: v.legal(TERMOS), indexar: false, classe: 'pg-legal' });
  L.push({ id: 'privacidade', caminho: '/privacidade/', titulo: PRIVACIDADE.titulo, corpo: v.legal(PRIVACIDADE), indexar: false, classe: 'pg-legal' });
  L.push({ id: 'erro', caminho: '/404.html', titulo: 'Página não encontrada', corpo: v.erro(), indexar: false });
  return L;
}

/** As peças para o cesto e a procura desta proposta (assets partilhados, ligações desta proposta). */
export function pecasJson() {
  return pecas.map((p) => ({
    id: p.id,
    nome: p.nome,
    categoria: categorias.find((c) => c.id === p.categoria).nome,
    url: url(`/pecas/${p.id}/`),
    foto: fotoUrl(p.fotos[0], 360),
    preco: typeof p.preco === 'number' ? p.preco : null,
    opcoes: p.opcoes ? {
      rotulo: p.opcoes.rotulo,
      valores: p.opcoes.valores.map((o) => ({ id: o.id, rotulo: o.rotulo, ...(o.foto ? { foto: fotoUrl(o.foto, 360) } : {}) })),
    } : null,
  }));
}
export { CFG, absolutoAsset, srcsetDe };
