// Proposta B «Douro» — o petróleo das primeiras publicações da marca (#11555E) com o dourado do logótipo; tudo em
// Kumbh Sans, títulos ao centro com o fio e o losango do logótipo. Cabeçalho com o logótipo ao meio e o menu dos dois
// lados; capa em petróleo com um vídeo deles; categorias em mosaico; novidades em grelha; loja com as categorias numa
// coluna; ficha com as fotografias em grelha e a compra presa ao lado; rodapé em petróleo com o selo redondo.
import {
  MARCA, ANO, esc, url, foto, fotoUrl, srcsetDe, icone, logotipo, preco, bolinhas, peca, pecas, categorias, pecasDe,
  novidades, urlPeca, urlCategoria, waUrl, WA_GERAL, waPeca, instagramUrl, altPeca, porConfirmar, asset,
} from './util.mjs';
import {
  INICIO, LINHAS_DA_FICHA, ENCOMENDAS, CUIDADOS, SOBRE, CONTACTOS, ERRO, canalHtml, identificacao, livro, pagamentosTexto,
} from './conteudo.mjs';
import { LUGAR, combinaCom, opcoesHtml } from './partes.mjs';
import { assinatura } from './assinatura-r-digital.mjs';

const atual = (pg, c) => (pg.caminho === c || (c === '/loja/' && (pg.id === 'loja' || pg.id === 'peca')) ? ' aria-current="page"' : '');
const fio = '<span class="fio" aria-hidden="true"><i></i></span>';

function cabecalho(pg) {
  return `<header class="topo" data-topo>
  <div class="topo__dentro contentor">
    <nav class="topo__menu topo__menu--esq" aria-label="Principal">
      <a href="${url('/loja/')}"${atual(pg, '/loja/')}>Loja</a>
      <a href="${url('/a-marca/')}"${atual(pg, '/a-marca/')}>A marca</a>
    </nav>
    <div class="topo__esq-tel">
      <button class="topo__botao" type="button" data-abrir="menu" aria-haspopup="dialog" aria-expanded="false">${icone('menu')}<span class="sr">Menu</span></button>
      <button class="topo__botao" type="button" data-abrir="procura" aria-haspopup="dialog" aria-expanded="false">${icone('lupa')}<span class="sr">Procurar</span></button>
    </div>
    <a class="topo__marca" href="${url('/')}">${logotipo('nome-portugal', { classe: 'topo__logo topo__logo--pc' })}${logotipo('nome', { classe: 'topo__logo topo__logo--tel' })}</a>
    <div class="topo__dir">
      <nav class="topo__menu" aria-label="Ajuda">
        <a href="${url('/encomendas/')}"${atual(pg, '/encomendas/')}>Encomendas</a>
        <a href="${url('/contactos/')}"${atual(pg, '/contactos/')}>Contactos</a>
      </nav>
      <button class="topo__botao topo__lupa" type="button" data-abrir="procura" aria-haspopup="dialog" aria-expanded="false">${icone('lupa')}<span class="sr">Procurar</span></button>
      <a class="topo__botao topo__cesto" href="${url('/cesto/')}" data-cesto-link aria-label="Cesto">${icone('cesto')}<span class="topo__n" data-cesto-n hidden>0</span></a>
    </div>
  </div>
</header>`;
}

function extra() {
  return `<dialog class="gaveta gaveta--menu" id="menu" aria-label="Menu">
  <div class="gaveta__cabeca"><button type="button" class="topo__botao" data-fechar>${icone('fechar')}<span class="sr">Fechar</span></button>${logotipo('nome', { classe: 'gaveta__logo' })}<span></span></div>
  <nav class="gaveta__nav" aria-label="Menu">
    <p class="rotulo">Loja</p>
    <ul class="gaveta__cats">${[{ id: '', nome: 'Todas as peças', href: url('/loja/') }, ...categorias.map((c) => ({ ...c, href: urlCategoria(c) }))].map((c) => `<li><a href="${c.href}">${esc(c.nome)}</a></li>`).join('')}</ul>
    <p class="rotulo">Ajuda</p>
    <ul>
      <li><a href="${url('/a-marca/')}">A marca</a></li>
      <li><a href="${url('/encomendas/')}">Encomendas e envios</a></li>
      <li><a href="${url('/cuidados/')}">Cuidados com as peças</a></li>
      <li><a href="${url('/contactos/')}">Contactos</a></li>
    </ul>
  </nav>
  <div class="gaveta__pe">
    <a href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener">${icone('whatsapp')}WhatsApp</a>
    <a href="${instagramUrl()}" target="_blank" rel="noopener">${icone('instagram')}Instagram</a>
  </div>
</dialog>
<dialog class="gaveta gaveta--procura" id="procura" aria-label="Procurar">
  <form class="procura__campo" role="search">${icone('lupa')}<label class="sr" for="procura-b">Procurar uma peça</label><input id="procura-b" type="search" placeholder="Procurar uma peça" autocomplete="off" enterkeyhint="search"><button type="button" class="topo__botao" data-fechar>${icone('fechar')}<span class="sr">Fechar</span></button></form>
  <p class="procura__titulo rotulo" data-resultados-titulo>Novidades</p>
  <ul class="procura__resultados" data-resultados></ul>
</dialog>`;
}

function rodape() {
  return `<footer class="rodape">
  <div class="rodape__dentro contentor">
    <div class="rodape__marca">
      <a href="${url('/')}" class="rodape__selo">${logotipo('selo', { classe: 'rodape__selo-img' })}</a>
      <div>
        <p>${esc(MARCA.origem)}<br>${esc(MARCA.lema)}</p>
        <div class="rodape__redes">
          <a href="${instagramUrl()}" target="_blank" rel="noopener" aria-label="Instagram">${icone('instagram')}</a>
          <a href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icone('whatsapp')}</a>
        </div>
      </div>
    </div>
    <nav class="rodape__col" aria-label="Loja">
      <h2 class="rotulo">Loja</h2>
      <ul>${categorias.map((c) => `<li><a href="${urlCategoria(c)}">${esc(c.nome)}</a></li>`).join('')}</ul>
    </nav>
    <nav class="rodape__col" aria-label="Ajuda">
      <h2 class="rotulo">Ajuda</h2>
      <ul>
        <li><a href="${url('/encomendas/')}">Encomendas e envios</a></li>
        <li><a href="${url('/cuidados/')}">Cuidados com as peças</a></li>
        <li><a href="${url('/a-marca/')}">A marca</a></li>
        <li><a href="${url('/contactos/')}">Contactos</a></li>
      </ul>
    </nav>
    <div class="rodape__col">
      <h2 class="rotulo">Encomendas</h2>
      <ul class="rodape__linhas">
        <li>${icone('whatsapp')}<a href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li>${icone('instagram')}<a href="${instagramUrl()}" target="_blank" rel="noopener">@${esc(MARCA.instagram)}</a></li>
        <li>${icone('carrinha')}<span>CTT para Portugal e Espanha</span></li>
        <li>${icone('cartao')}<span>MB WAY, Revolut ou transferência</span></li>
      </ul>
    </div>
  </div>
  <div class="rodape__fim contentor" data-ultima-linha>
    <span>© ${ANO} ${esc(MARCA.nome)}</span>
    <a href="${url('/termos/')}">Termos e condições</a>
    <a href="${url('/privacidade/')}">Política de privacidade</a>
    ${livro()}
  </div>
  ${assinatura({ tom: 'escuro' })}
</footer>`;
}

// ——— peças pequenas ———
const cartao = (p, { sizes = '(min-width: 1100px) 300px, (min-width: 760px) 30vw, 46vw' } = {}) => `<article class="cartao">
  <div class="cartao__foto">${foto(p.fotos[0], { alt: p.nome, sizes })}</div>
  <h3 class="cartao__nome"><a href="${urlPeca(p)}">${esc(p.nome)}</a></h3>
  <p class="cartao__linha">${preco(p, { curto: true })}</p>
  ${bolinhas(p)}
</article>`;

const titulo = (h, txt, id, { nivel = 'h2', sobre = '' } = {}) => `<div class="titulo-centro">
  ${sobre ? `<p class="rotulo">${esc(sobre)}</p>` : ''}
  <${nivel}${id ? ` id="${id}"` : ''}>${esc(txt)}</${nivel}>
  ${fio}
</div>`;

// ——— páginas ———
function inicio() {
  const novas = novidades(4);
  return `<section class="capa" aria-labelledby="capa-titulo">
  <div class="capa__dentro contentor">
    <div class="capa__texto">
      <p class="rotulo rotulo--ouro">${esc(MARCA.origem.replace('.', ''))}</p>
      <h1 id="capa-titulo">${esc(INICIO.titulo)}</h1>
      <p class="capa__frase">Bijuteria em aço inoxidável, dourada e prateada, que não escurece. Peças essenciais e em tendência, para usar todos os dias.</p>
      <div class="capa__botoes">
        <a class="botao botao--ouro" href="${url('/loja/')}">Ver a loja</a>
        <a class="botao botao--claro" href="${url('/a-marca/')}">A marca</a>
      </div>
    </div>
    <figure class="capa__media">
      <video src="${asset('/assets/video/lara.mp4')}" poster="${fotoUrl('pescoco-lara', 720)}" autoplay muted loop playsinline preload="metadata" aria-label="O Colar Lara ao pescoço" width="720" height="900"></video>
      <a class="capa__legenda" href="${urlPeca(peca('lara'))}">Colar Lara${icone('direita')}</a>
    </figure>
  </div>
</section>

<section class="mosaico contentor" aria-labelledby="mosaico-titulo">
  ${titulo('h2', 'Escolhe a tua peça', 'mosaico-titulo')}
  <ul>${categorias.map((c, i) => `<li><a href="${urlCategoria(c)}"><span class="mosaico__foto">${foto(c.foto, { alt: '', sizes: '(min-width: 900px) 25vw, 46vw' })}</span><span class="mosaico__nome">${esc(c.nome)}${icone('seta')}</span></a></li>`).join('')}</ul>
</section>

<section class="vitrine contentor" id="novidades" aria-labelledby="novidades-titulo">
  ${titulo('h2', 'Novidades', 'novidades-titulo')}
  <ul class="grelha-b">${novas.map((p) => `<li>${cartao(p)}</li>`).join('')}</ul>
  <p class="vitrine__mais"><a class="botao botao--linha" href="${url('/loja/')}">Ver todas as peças</a></p>
</section>

<section class="mimo contentor" aria-labelledby="mimo-titulo">
  <div class="mimo__dentro">
    <figure class="mimo__foto">${foto('caixinha', { alt: 'A caixinha da Ribeira Biju com o selo dourado', sizes: '(min-width: 900px) 34vw, 90vw' })}</figure>
    <div class="mimo__texto">
      <p class="rotulo rotulo--ouro">Encomendas</p>
      <h2 id="mimo-titulo">Cada encomenda leva uma caixinha e um mimo surpresa.</h2>
      <ul class="mimo__linhas">
        <li>${icone('carrinha')}<span><strong>CTT registado</strong> em ${esc(MARCA.envios.prazo)}, grátis acima de ${MARCA.envios.gratisAcima} €</span></li>
        <li>${icone('local')}<span><strong>Em mãos no Porto e em Gaia</strong>, grátis acima de 20 €</span></li>
        <li>${icone('cartao')}<span><strong>Pagamento</strong> por ${esc(pagamentosTexto())}</span></li>
      </ul>
      <a class="ligacao-seta" href="${url('/encomendas/')}">Como encomendar${icone('seta')}</a>
    </div>
  </div>
</section>`;
}

function lateral(cat) {
  const itens = [{ href: url('/loja/'), nome: 'Todas as peças', n: pecas.length, atual: !cat }, ...categorias.map((c) => ({ href: urlCategoria(c), nome: c.nome, n: pecasDe(c.id).length, atual: cat && cat.id === c.id }))];
  return `<nav class="lateral" aria-label="Categorias" data-separadores>
  <p class="rotulo">Categorias</p>
  <ul data-separadores-fila>${itens.map((i) => `<li><a href="${i.href}"${i.atual ? ' aria-current="page"' : ''}><span>${esc(i.nome)}</span><small>${i.n}</small></a></li>`).join('')}</ul>
</nav>
<script>${LUGAR}</script>`;
}

function loja(cat) {
  const lista = cat ? pecasDe(cat.id) : [...pecas].sort((a, b) => b.data.localeCompare(a.data));
  return `<header class="cabeca contentor">
  <p class="rotulo">${cat ? 'Loja' : 'Ribeira Biju'}</p>
  <h1>${esc(cat ? cat.nome : 'Loja')}</h1>
  <p>${esc(cat ? cat.frase : 'Colares, brincos, pulseiras e anéis em aço inoxidável. Escolhe as tuas peças e envia a encomenda pelo WhatsApp.')}</p>
</header>
<div class="loja contentor">
  ${lateral(cat)}
  <section class="loja__pecas" aria-label="${esc(cat ? cat.nome : 'Todas as peças')}">
    <ul class="grelha-b grelha-b--3">${lista.map((p) => `<li>${cartao(p, { sizes: '(min-width: 1100px) 300px, (min-width: 760px) 30vw, 46vw' })}</li>`).join('')}</ul>
  </section>
</div>`;
}

function peca_(p) {
  const cat = categorias.find((c) => c.id === p.categoria);
  const fotos = p.fotos;
  return `<div class="ficha contentor">
  <div class="ficha__fotos${fotos.length === 1 ? ' ficha__fotos--uma' : ''}">
    <div class="ficha__carrossel" data-carrossel>
      ${fotos.map((f, i) => `<figure>${foto(f, { alt: altPeca(p, i), sizes: i === 0 ? '(min-width: 900px) 56vw, 100vw' : '(min-width: 900px) 28vw, 100vw', prioridade: i === 0, atributos: i === 0 ? 'data-principal' : '' })}</figure>`).join('')}
    </div>
    ${fotos.length > 1 ? `<p class="ficha__contador" data-contador aria-hidden="true">1 / ${fotos.length}</p>` : ''}
  </div>
  <div class="ficha__info">
    <nav class="migalhas" aria-label="Caminho"><a href="${url('/loja/')}">Loja</a>${icone('direita')}<a href="${urlCategoria(cat)}">${esc(cat.nome)}</a></nav>
    <h1>${esc(p.nome)}</h1>
    <p class="ficha__preco">${preco(p)}</p>
    <p class="ficha__frase">${esc(p.frase)}${p.porConfirmar ? ` ${porConfirmar(p.porConfirmar)}` : ''}</p>
    <form class="ficha__compra" data-peca="${esc(p.id)}" data-nome="${esc(p.nome)}">
      ${opcoesHtml(p)}
      <button class="botao botao--largo" type="submit">${icone('cesto')}Juntar ao cesto</button>
    </form>
    <dl class="ficha__detalhes">
      <div><dt>Material</dt><dd>${esc(p.detalhes.includes('Aço inoxidável') || p.detalhes.some((d) => /aço/i.test(d)) ? 'Aço inoxidável' : p.detalhes[0])}</dd></div>
      <div><dt>Detalhes</dt><dd>${esc(p.detalhes.filter((d) => d !== 'Aço inoxidável').join(' · ') || '—')}</dd></div>
    </dl>
    <ul class="ficha__linhas">${LINHAS_DA_FICHA.map((l) => `<li>${icone(l.icone)}<span>${l.html}</span></li>`).join('')}</ul>
    <a class="ficha__duvida" href="${waUrl(waPeca(p))}" target="_blank" rel="noopener">${icone('whatsapp')}Perguntar pelo WhatsApp</a>
  </div>
</div>
<section class="vitrine contentor" aria-labelledby="combina-titulo">
  ${titulo('h2', 'Combina com', 'combina-titulo')}
  <ul class="grelha-b">${combinaCom(p).map((x) => `<li>${cartao(x)}</li>`).join('')}</ul>
</section>`;
}

function cesto() {
  return `<header class="cabeca cabeca--centro contentor"><h1>O teu cesto</h1></header>
<div class="cesto contentor" data-cesto data-estado="vazio">
  <ul class="cesto__lista" data-cesto-lista aria-label="Peças no cesto"></ul>
  <div class="cesto__vazio" data-cesto-vazio>
    <p>O teu cesto está vazio.</p>
    <a class="botao" href="${url('/loja/')}">Ver a loja</a>
  </div>
  <aside class="cesto__resumo" data-cesto-resumo hidden aria-label="Resumo">
    <p class="cesto__soma"><span data-cesto-total-n>0 peças</span><strong data-cesto-subtotal></strong></p>
    <fieldset class="cesto__entrega">
      <legend>Como queres receber?</legend>
      <label><input type="radio" name="entrega" value="CTT registado" checked><span><strong>CTT registado</strong><small>${esc(MARCA.envios.prazo)} · grátis acima de ${MARCA.envios.gratisAcima} €</small></span></label>
      <label><input type="radio" name="entrega" value="em mãos, no Porto ou em Gaia"><span><strong>Em mãos no Porto ou em Gaia</strong><small>Grátis acima de 20 €</small></span></label>
    </fieldset>
    <a class="botao botao--whatsapp botao--largo" data-enviar href="${waUrl()}" target="_blank" rel="noopener">${icone('whatsapp')}Enviar pelo WhatsApp</a>
    <p class="cesto__nota">Respondemos com o total e os portes; a encomenda só fica feita quando confirmares. Pagas por ${esc(pagamentosTexto())}.</p>
  </aside>
</div>`;
}

function marca() {
  return `<section class="sobre">
  <div class="sobre__dentro contentor">
    <div class="sobre__texto">
      <p class="rotulo rotulo--ouro">A marca</p>
      <h1>${esc(SOBRE.titulo)}</h1>
      ${SOBRE.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
    </div>
    <figure class="sobre__foto">${foto('orelha-marinheiro', { alt: 'Um brinco dourado na orelha', sizes: '(min-width: 900px) 30vw, 90vw', prioridade: true })}</figure>
  </div>
</section>
<div class="contentor">
  <ul class="factos">${SOBRE.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
</div>`;
}

function encomendas() {
  return `<header class="cabeca cabeca--centro contentor"><p class="rotulo">Ajuda</p><h1>${esc(ENCOMENDAS.titulo)}</h1><p>${esc(ENCOMENDAS.frase)}</p></header>
<div class="paineis contentor">
  <section class="painel">
    <h2>Envios</h2>
    <ul class="lista-linhas">${ENCOMENDAS.envios.map((x) => `<li><strong>${esc(x.t)}</strong><span>${x.d}</span></li>`).join('')}</ul>
  </section>
  <section class="painel">
    <h2>Pagamentos</h2>
    <ul class="lista-linhas">${ENCOMENDAS.pagamentos.map((x) => `<li><strong>${esc(x)}</strong></li>`).join('')}</ul>
    <p class="painel__nota">${icone('presente')}${esc(ENCOMENDAS.mimo)}</p>
  </section>
  <section class="painel painel--largo">
    <h2>Como se faz a encomenda</h2>
    ${ENCOMENDAS.passos()}
    <p>O prazo para desistir da compra é de 14 dias depois de receberes a encomenda. <a href="${url('/termos/')}#livre-resolucao">Ver as condições</a></p>
  </section>
</div>`;
}

function cuidados() {
  return `<header class="cabeca cabeca--centro contentor"><p class="rotulo">Cuidados com as peças</p><h1>${esc(CUIDADOS.titulo)}</h1><p>${esc(CUIDADOS.frase)}</p></header>
<div class="contentor">
  <ol class="cuidados">${CUIDADOS.passos.map((c, i) => `<li><span class="cuidados__n">${String(i + 1).padStart(2, '0')}</span><div><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></div></li>`).join('')}</ol>
</div>`;
}

function contactos() {
  return `<header class="cabeca cabeca--centro contentor"><h1>${esc(CONTACTOS.titulo)}</h1><p>${esc(CONTACTOS.frase)}</p></header>
<div class="contentor contactos">
  <div class="contactos__canais">${CONTACTOS.canais.map((c) => canalHtml(c, 'canal')).join('')}</div>
  <p class="contactos__nota">${icone('local')}Estamos no Porto. Entregas em mãos no Porto e em Gaia, combinadas por mensagem.</p>
  <div class="contactos__id"><h2 class="rotulo">Identificação</h2>${identificacao()}</div>
</div>`;
}

function legal(L) {
  return `<header class="cabeca contentor"><h1>${esc(L.titulo)}</h1><p>${esc(L.frase)}</p></header>
<div class="texto-legal contentor">${L.html()}</div>`;
}

function erro() {
  return `<div class="erro contentor">
  ${titulo('h1', ERRO.titulo, '', { nivel: 'h1', sobre: 'Erro 404' })}
  <p>${esc(ERRO.frase)}</p>
  <a class="botao" href="${url('/loja/')}">Ver a loja</a>
</div>`;
}

export const variante = {
  nome: 'Douro',
  tema: '#F7F2EA',
  fontes: ['kumbh-sans.woff2'],
  cabecalho, rodape, extra,
  inicio, loja, peca: peca_, cesto, marca, encomendas, cuidados, contactos, legal, erro,
};
