// Proposta A «Cais» — marfim, castanho e o dourado do logótipo; títulos em Brygada 1918, texto em Afacad.
// Cabeçalho com o nome à esquerda e o menu ao meio; capa em duas colunas com um mosaico de fotografias; categorias
// em círculos; novidades numa fila que desliza; loja em grelha com pastilhas; ficha com miniaturas por baixo.
import {
  MARCA, CATALOGO, ANO, esc, url, foto, fotoUrl, srcsetDe, icone, logotipo, preco, bolinhas, corCss, peca, pecas,
  categorias, pecasDe, novidades, urlPeca, urlCategoria, waUrl, WA_GERAL, waPeca, instagramUrl, altPeca, porConfirmar,
} from './util.mjs';
import {
  INICIO, ENVIOS, LINHAS_DA_FICHA, ENCOMENDAS, CUIDADOS, SOBRE, CONTACTOS, ERRO, canalHtml, identificacao, livro,
  pagamentosTexto,
} from './conteudo.mjs';
import { LUGAR, combinaCom, opcoesHtml } from './partes.mjs';
import { assinatura } from './assinatura-r-digital.mjs';

const MENU = [['/loja/', 'Loja'], ['/a-marca/', 'A marca'], ['/encomendas/', 'Encomendas'], ['/contactos/', 'Contactos']];
const atual = (pg, c) => (pg.caminho === c || (c === '/loja/' && (pg.id === 'loja' || pg.id === 'peca')) ? ' aria-current="page"' : '');

function cabecalho(pg) {
  return `<header class="topo" data-topo>
  <div class="topo__dentro contentor">
    <a class="topo__marca" href="${url('/')}">${logotipo('nome', { classe: 'topo__logo' })}</a>
    <nav class="topo__menu" aria-label="Principal">
      ${MENU.map(([c, n]) => `<a href="${url(c)}"${atual(pg, c)}>${n}</a>`).join('')}
    </nav>
    <div class="topo__accoes">
      <button class="topo__botao" type="button" data-abrir="procura" aria-haspopup="dialog" aria-expanded="false">${icone('lupa')}<span class="sr">Procurar</span></button>
      <a class="topo__botao topo__cesto" href="${url('/cesto/')}" data-cesto-link aria-label="Cesto">${icone('cesto')}<span class="topo__n" data-cesto-n hidden>0</span></a>
      <button class="topo__botao topo__abrir-menu" type="button" data-abrir="menu" aria-haspopup="dialog" aria-expanded="false">${icone('menu')}<span class="sr">Menu</span></button>
    </div>
  </div>
</header>`;
}

function extra() {
  return `<dialog class="gaveta gaveta--menu" id="menu" aria-label="Menu">
  <div class="gaveta__cabeca">${logotipo('nome', { classe: 'gaveta__logo' })}<button type="button" class="topo__botao" data-fechar>${icone('fechar')}<span class="sr">Fechar</span></button></div>
  <nav class="gaveta__nav" aria-label="Menu">
    <a href="${url('/loja/')}">Loja</a>
    <ul>${categorias.map((c) => `<li><a href="${urlCategoria(c)}">${esc(c.nome)}</a></li>`).join('')}</ul>
    <a href="${url('/a-marca/')}">A marca</a>
    <a href="${url('/encomendas/')}">Encomendas e envios</a>
    <a href="${url('/cuidados/')}">Cuidados com as peças</a>
    <a href="${url('/contactos/')}">Contactos</a>
  </nav>
  <div class="gaveta__pe">
    <a class="botao botao--linha" href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener">${icone('whatsapp')}WhatsApp</a>
    <a class="botao botao--linha" href="${instagramUrl()}" target="_blank" rel="noopener">${icone('instagram')}Instagram</a>
  </div>
</dialog>
<dialog class="gaveta gaveta--procura" id="procura" aria-label="Procurar">
  <form class="procura__campo" role="search">${icone('lupa')}<label class="sr" for="procura-a">Procurar uma peça</label><input id="procura-a" type="search" placeholder="Procurar uma peça" autocomplete="off" enterkeyhint="search"><button type="button" class="topo__botao" data-fechar>${icone('fechar')}<span class="sr">Fechar</span></button></form>
  <p class="procura__titulo" data-resultados-titulo>Novidades</p>
  <ul class="procura__resultados" data-resultados></ul>
</dialog>`;
}

function rodape() {
  return `<footer class="rodape">
  <div class="rodape__dentro contentor">
    <div class="rodape__marca">
      <a href="${url('/')}" class="rodape__logo-ligacao">${logotipo('logo', { classe: 'rodape__logo' })}</a>
      <p>${esc(MARCA.origem)} ${esc(MARCA.lema)}</p>
      <div class="rodape__redes">
        <a href="${instagramUrl()}" target="_blank" rel="noopener" aria-label="Instagram">${icone('instagram')}</a>
        <a href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icone('whatsapp')}</a>
      </div>
    </div>
    <nav class="rodape__col" aria-label="Loja">
      <h2>Loja</h2>
      <ul>${categorias.map((c) => `<li><a href="${urlCategoria(c)}">${esc(c.nome)}</a></li>`).join('')}</ul>
    </nav>
    <nav class="rodape__col" aria-label="Ajuda">
      <h2>Ajuda</h2>
      <ul>
        <li><a href="${url('/encomendas/')}">Encomendas e envios</a></li>
        <li><a href="${url('/cuidados/')}">Cuidados com as peças</a></li>
        <li><a href="${url('/a-marca/')}">A marca</a></li>
        <li><a href="${url('/contactos/')}">Contactos</a></li>
      </ul>
    </nav>
    <div class="rodape__col rodape__col--encomendas">
      <h2>Encomendas</h2>
      <ul class="rodape__linhas">
        <li>${icone('whatsapp')}<a href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener">Pelo WhatsApp</a></li>
        <li>${icone('instagram')}<a href="${instagramUrl()}" target="_blank" rel="noopener">Ou por mensagem no Instagram</a></li>
        <li>${icone('carrinha')}<span>CTT para Portugal e Espanha</span></li>
        <li>${icone('cartao')}<span>${esc(MARCA.pagamentos.slice(0, 2).join(', '))} ou transferência</span></li>
      </ul>
    </div>
  </div>
  <div class="rodape__fim contentor" data-ultima-linha>
    <span>© ${ANO} ${esc(MARCA.nome)}</span>
    <a href="${url('/termos/')}">Termos e condições</a>
    <a href="${url('/privacidade/')}">Política de privacidade</a>
    ${livro()}
  </div>
  ${assinatura()}
</footer>`;
}

// ——— peças pequenas ———
const cartao = (p, { sizes = '(min-width: 1100px) 280px, (min-width: 760px) 30vw, 46vw', classe = 'cartao' } = {}) => `<article class="${classe}">
  <div class="cartao__foto">${foto(p.fotos[0], { alt: p.nome, sizes })}</div>
  <h3 class="cartao__nome"><a href="${urlPeca(p)}">${esc(p.nome)}</a></h3>
  <p class="cartao__linha">${preco(p, { curto: true })}${bolinhas(p)}</p>
</article>`;

const cabecaDePagina = (titulo, frase, { classe = '' } = {}) => `<header class="cabeca contentor${classe ? ' ' + classe : ''}">
  <h1>${esc(titulo)}</h1>
  ${frase ? `<p>${esc(frase)}</p>` : ''}
</header>`;

const fila = (lista, rotulo) => `<div class="fila" data-fila-caixa>
  <ul class="fila__lista" data-fila aria-label="${esc(rotulo)}">${lista.map((p) => `<li>${cartao(p, { sizes: '(min-width: 760px) 270px, 46vw' })}</li>`).join('')}</ul>
  <div class="fila__setas">
    <button type="button" class="seta-redonda" data-fila-ant aria-label="Anteriores">${icone('setaEsq')}</button>
    <button type="button" class="seta-redonda" data-fila-seg aria-label="Seguintes">${icone('seta')}</button>
  </div>
</div>`;

// ——— páginas ———
function inicio() {
  const novas = novidades(8);
  const eva = peca('eva');
  const amara = peca('amara');
  return `<section class="capa contentor" aria-labelledby="capa-titulo">
  <div class="capa__texto">
    <p class="sobretitulo">${esc(INICIO.sobretitulo)}</p>
    <h1 id="capa-titulo">${esc(INICIO.titulo)}</h1>
    <p class="capa__frase">${esc(INICIO.frase)} Encomendas pelo WhatsApp, com envio para Portugal e Espanha.</p>
    <div class="capa__botoes">
      <a class="botao" href="${url('/loja/')}">Ver a loja</a>
      <a class="botao botao--linha" href="#novidades">Novidades</a>
    </div>
  </div>
  <div class="capa__mosaico">
    <figure class="capa__grande">${foto('mix', { alt: 'Colares e pulseiras douradas usados em mix', sizes: '(min-width: 900px) 30vw, 58vw', prioridade: true })}</figure>
    <figure class="capa__peq">${foto('orelha-eva', { alt: 'Brincos Eva, de madrepérola, na orelha', sizes: '(min-width: 900px) 18vw, 34vw' })}<a class="pilula" href="${urlPeca(eva)}">${esc(eva.nome)}</a></figure>
    <figure class="capa__peq">${foto('amara', { alt: 'Colar Amara, de pérolas, ao pescoço', sizes: '(min-width: 900px) 18vw, 34vw' })}<a class="pilula" href="${urlPeca(amara)}">${esc(amara.nome)}</a></figure>
  </div>
</section>

<section class="categorias contentor" aria-label="Categorias">
  <ul>${categorias.map((c) => `<li><a href="${urlCategoria(c)}"><span class="categorias__foto">${foto(c.foto, { alt: '', sizes: '(min-width: 760px) 180px, 76px' })}</span><span class="categorias__nome">${esc(c.nome)}</span></a></li>`).join('')}</ul>
</section>

<section class="seccao contentor" id="novidades" aria-labelledby="novidades-titulo">
  <div class="seccao__cabeca">
    <h2 id="novidades-titulo">Novidades</h2>
    <a class="ligacao-seta" href="${url('/loja/')}">Ver todas as peças${icone('seta')}</a>
  </div>
  ${fila(novas, 'As peças mais recentes')}
</section>

<section class="mix contentor" aria-labelledby="mix-titulo">
  <figure class="mix__foto">${foto('camisola', { alt: 'Três colares dourados usados juntos', sizes: '(min-width: 900px) 40vw, 100vw' })}</figure>
  <div class="mix__texto">
    <p class="sobretitulo">O mix perfeito</p>
    <h2 id="mix-titulo">${esc(MARCA.mix.titulo)}</h2>
    <p>${esc(MARCA.mix.frase)}</p>
    <ul class="mix__looks">${MARCA.mix.looks.map((l) => `<li>
      <span class="mix__nome">${esc(l.nome)}</span>
      <span class="mix__pecas">${l.pecas.map((id) => { const p = peca(id); return `<a href="${urlPeca(p)}">${esc(p.nome)}</a>`; }).join('<span aria-hidden="true">+</span>')}</span>
    </li>`).join('')}</ul>
  </div>
</section>

<section class="garantias contentor" aria-label="Encomendas">
  <ul>${ENVIOS.map((g) => `<li><span class="garantias__icone">${icone(g.icone)}</span><strong>${esc(g.t)}</strong><span>${esc(g.d)}</span></li>`).join('')}</ul>
</section>`;
}

function separadores(cat) {
  const itens = [{ href: url('/loja/'), nome: 'Tudo', atual: !cat }, ...categorias.map((c) => ({ href: urlCategoria(c), nome: c.nome, atual: cat && cat.id === c.id }))];
  return `<nav class="separadores contentor" aria-label="Categorias" data-separadores>
  <ul data-separadores-fila>${itens.map((i) => `<li><a href="${i.href}"${i.atual ? ' aria-current="page"' : ''}>${esc(i.nome)}</a></li>`).join('')}</ul>
</nav>
<script>${LUGAR}</script>`;
}

function loja(cat) {
  const lista = cat ? pecasDe(cat.id) : [...pecas].sort((a, b) => b.data.localeCompare(a.data));
  return `${cabecaDePagina(cat ? cat.nome : 'Loja', cat ? cat.frase : 'Peças em aço inoxidável, douradas e prateadas, que não escurecem. Escolhe as tuas e envia a encomenda pelo WhatsApp.')}
${separadores(cat)}
<section class="grelha contentor" aria-label="${esc(cat ? cat.nome : 'Todas as peças')}">
  <p class="grelha__conta">${lista.length} peças</p>
  <ul>${lista.map((p) => `<li>${cartao(p)}</li>`).join('')}</ul>
</section>`;
}


function fichaForm(p, classeBotao = 'botao botao--largo') {
  return `<form class="ficha__compra" data-peca="${esc(p.id)}" data-nome="${esc(p.nome)}">
    ${opcoesHtml(p)}
    <button class="${classeBotao}" type="submit">${icone('cesto')}Juntar ao cesto</button>
  </form>`;
}

function peca_(p) {
  const cat = categorias.find((c) => c.id === p.categoria);
  const combina = combinaCom(p);
  const miniaturas = p.fotos.length > 1 ? `<div class="galeria__minis" role="group" aria-label="Fotografias">${p.fotos.map((f, i) => `<button type="button" data-foto data-src="${fotoUrl(f, 720)}" data-srcset="${srcsetDe(f)}" data-alt="${esc(altPeca(p, i))}" aria-current="${i === 0}"><img src="${fotoUrl(f, 120)}" alt="" width="72" height="72" loading="lazy"><span class="sr">Fotografia ${i + 1}</span></button>`).join('')}</div>` : '';
  return `<div class="ficha contentor">
  <div class="galeria" data-galeria>
    <div class="galeria__principal">${foto(p.fotos[0], { alt: altPeca(p), sizes: '(min-width: 900px) 50vw, 100vw', prioridade: true, atributos: 'data-principal' })}</div>
    ${miniaturas}
  </div>
  <div class="ficha__info">
    <nav class="migalhas" aria-label="Caminho"><a href="${url('/loja/')}">Loja</a><span aria-hidden="true">/</span><a href="${urlCategoria(cat)}">${esc(cat.nome)}</a></nav>
    <h1>${esc(p.nome)}</h1>
    <p class="ficha__preco">${preco(p)}</p>
    <p class="ficha__frase">${esc(p.frase)}${p.porConfirmar ? ` ${porConfirmar(p.porConfirmar)}` : ''}</p>
    <ul class="ficha__detalhes">${p.detalhes.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
    ${fichaForm(p)}
    <ul class="ficha__linhas">${LINHAS_DA_FICHA.map((l) => `<li>${icone(l.icone)}<span>${l.html}</span></li>`).join('')}</ul>
    <a class="ficha__duvida" href="${waUrl(waPeca(p))}" target="_blank" rel="noopener">${icone('whatsapp')}Dúvidas sobre esta peça? Fala connosco</a>
  </div>
</div>
<section class="seccao contentor" aria-labelledby="combina-titulo">
  <div class="seccao__cabeca"><h2 id="combina-titulo">Combina com</h2></div>
  <ul class="grelha__lista grelha__lista--4">${combina.map((x) => `<li>${cartao(x)}</li>`).join('')}</ul>
</section>`;
}


function cesto() {
  return `${cabecaDePagina('O teu cesto', '')}
<div class="cesto contentor" data-cesto data-estado="vazio">
  <ul class="cesto__lista" data-cesto-lista aria-label="Peças no cesto"></ul>
  <div class="cesto__vazio" data-cesto-vazio>
    <p>O teu cesto está vazio.</p>
    <a class="botao" href="${url('/loja/')}">Ver a loja</a>
  </div>
  <aside class="cesto__resumo" data-cesto-resumo hidden aria-label="Resumo">
    <p class="cesto__soma"><span data-cesto-total-n>0 peças</span><strong data-cesto-subtotal></strong></p>
    <fieldset class="cesto__entrega">
      <legend>Entrega</legend>
      <label><input type="radio" name="entrega" value="CTT registado" checked><span><strong>CTT registado</strong><small>${esc(MARCA.envios.prazo)} · grátis acima de ${MARCA.envios.gratisAcima} €</small></span></label>
      <label><input type="radio" name="entrega" value="em mãos, no Porto ou em Gaia"><span><strong>Em mãos no Porto ou em Gaia</strong><small>Grátis acima de 20 €</small></span></label>
    </fieldset>
    <a class="botao botao--whatsapp botao--largo" data-enviar href="${waUrl()}" target="_blank" rel="noopener">${icone('whatsapp')}Enviar a encomenda pelo WhatsApp</a>
    <p class="cesto__nota">Respondemos com o total e os portes. A encomenda só fica feita quando confirmares. Pagas por ${esc(pagamentosTexto())}.</p>
  </aside>
</div>`;
}

function marca() {
  return `<div class="sobre contentor">
  <figure class="sobre__foto">${foto('correntes-maos', { alt: 'Mãos a mostrar correntes douradas', sizes: '(min-width: 900px) 34vw, 100vw', prioridade: true })}</figure>
  <div class="sobre__texto">
    <p class="sobretitulo">A marca</p>
    <h1>${esc(SOBRE.titulo)}</h1>
    ${SOBRE.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
    <ul class="sobre__factos">${SOBRE.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
    <div class="capa__botoes"><a class="botao" href="${url('/loja/')}">Ver a loja</a><a class="botao botao--linha" href="${url('/contactos/')}">Contactos</a></div>
  </div>
</div>`;
}

function encomendas() {
  return `${cabecaDePagina(ENCOMENDAS.titulo, ENCOMENDAS.frase)}
<div class="texto-pagina contentor">
  <section class="bloco">
    <h2>Envios</h2>
    <ul class="lista-linhas">${ENCOMENDAS.envios.map((x) => `<li><strong>${esc(x.t)}</strong><span>${x.d}</span></li>`).join('')}</ul>
    <p class="bloco__nota">${icone('presente')}${esc(ENCOMENDAS.mimo)}</p>
  </section>
  <section class="bloco">
    <h2>Pagamentos</h2>
    <ul class="chips">${ENCOMENDAS.pagamentos.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  </section>
  <section class="bloco">
    <h2>Como se faz a encomenda</h2>
    ${ENCOMENDAS.passos()}
  </section>
  <section class="bloco">
    <h2>Trocas e devoluções</h2>
    <p>O prazo para desistir da compra é de 14 dias depois de receberes a encomenda. <a href="${url('/termos/')}#livre-resolucao">Ver as condições</a></p>
  </section>
</div>`;
}

function cuidados() {
  return `${cabecaDePagina(CUIDADOS.titulo, CUIDADOS.frase)}
<div class="contentor">
  <ol class="cuidados">${CUIDADOS.passos.map((c, i) => `<li><span class="cuidados__n">${i + 1}</span><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></li>`).join('')}</ol>
</div>`;
}

function contactos() {
  return `${cabecaDePagina(CONTACTOS.titulo, CONTACTOS.frase)}
<div class="contentor contactos">
  <div class="contactos__canais">${CONTACTOS.canais.map((c) => canalHtml(c, 'canal')).join('')}</div>
  <p class="contactos__nota">${icone('local')}Estamos no Porto. Entregas em mãos no Porto e em Gaia, combinadas por mensagem.</p>
  <div class="contactos__id"><h2>Identificação</h2>${identificacao()}</div>
</div>`;
}

function legal(L) {
  return `${cabecaDePagina(L.titulo, L.frase)}
<div class="texto-legal contentor">${L.html()}</div>`;
}

function erro() {
  return `<div class="erro contentor">
  <p class="sobretitulo">Erro 404</p>
  <h1>${esc(ERRO.titulo)}</h1>
  <p>${esc(ERRO.frase)}</p>
  <a class="botao" href="${url('/loja/')}">Ver a loja</a>
</div>`;
}

export const variante = {
  nome: 'Cais',
  tema: '#FBF8F3',
  fontes: ['brygada-1918.woff2', 'afacad.woff2'],
  cabecalho, rodape, extra,
  inicio, loja, peca: peca_, cesto, marca, encomendas, cuidados, contactos, legal, erro,
};
