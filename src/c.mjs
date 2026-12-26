// Proposta C «Mix» — branca, arredondada e leve, com o dourado do logótipo nos pormenores; tudo em Parkinsans.
// Menu numa cápsula a flutuar (no telemóvel, uma fila de pastilhas, sem ☰); capa ao centro com uma fila de
// fotografias; «Cria o teu mix» (um colar, uns brincos e uma pulseira, e tudo para o cesto); novidades em mosaico;
// loja em filas por categoria; ficha com as fotografias num carrossel com pontos e a compra num painel.
import {
  MARCA, ANO, esc, url, foto, fotoUrl, icone, logotipo, preco, bolinhas, pecas, categorias, pecasDe, novidades,
  urlPeca, urlCategoria, waUrl, WA_GERAL, waPeca, instagramUrl, altPeca, porConfirmar,
} from './util.mjs';
import {
  ENVIOS, LINHAS_DA_FICHA, ENCOMENDAS, CUIDADOS, SOBRE, CONTACTOS, ERRO, canalHtml, identificacao, livro, pagamentosTexto,
} from './conteudo.mjs';
import { LUGAR, combinaCom, opcoesHtml } from './partes.mjs';
import { assinatura } from './assinatura-r-digital.mjs';

const LIGACOES = [['/loja/', 'Loja'], ['/#mix', 'Cria o teu mix'], ['/#novidades', 'Novidades'], ['/a-marca/', 'A marca'], ['/encomendas/', 'Encomendas']];
const atual = (pg, c) => (pg.caminho === c || (c === '/loja/' && (pg.id === 'loja' || pg.id === 'peca')) ? ' aria-current="page"' : '');

function cabecalho(pg) {
  return `<header class="topo" data-topo>
  <div class="topo__capsula">
    <a class="topo__marca" href="${url('/')}">${logotipo('nome', { classe: 'topo__logo' })}</a>
    <nav class="topo__menu" aria-label="Principal">
      ${LIGACOES.map(([c, n]) => `<a href="${url(c)}"${atual(pg, c)}>${n}</a>`).join('')}
    </nav>
    <div class="topo__accoes">
      <button class="topo__botao" type="button" data-abrir="procura" aria-haspopup="dialog" aria-expanded="false">${icone('lupa')}<span class="sr">Procurar</span></button>
      <a class="topo__cesto" href="${url('/cesto/')}" data-cesto-link aria-label="Cesto">${icone('cesto')}<span class="topo__n" data-cesto-n hidden>0</span></a>
    </div>
  </div>
  <nav class="topo__pastilhas" aria-label="Secções">
    <ul>${[...LIGACOES, ['/contactos/', 'Contactos']].map(([c, n]) => `<li><a href="${url(c)}"${atual(pg, c)}>${n}</a></li>`).join('')}</ul>
  </nav>
</header>`;
}

function extra() {
  return `<dialog class="gaveta gaveta--procura" id="procura" aria-label="Procurar">
  <form class="procura__campo" role="search">${icone('lupa')}<label class="sr" for="procura-c">Procurar uma peça</label><input id="procura-c" type="search" placeholder="Procurar uma peça" autocomplete="off" enterkeyhint="search"><button type="button" class="topo__botao" data-fechar>${icone('fechar')}<span class="sr">Fechar</span></button></form>
  <p class="procura__titulo" data-resultados-titulo>Novidades</p>
  <ul class="procura__resultados" data-resultados></ul>
</dialog>`;
}

function rodape() {
  return `<footer class="rodape">
  <div class="rodape__dentro contentor">
    <div class="rodape__marca">
      <a href="${url('/')}" class="rodape__logo-ligacao">${logotipo('monograma', { classe: 'rodape__monograma', alt: '' })}${logotipo('nome', { classe: 'rodape__nome' })}</a>
      <p>${esc(MARCA.origem)} ${esc(MARCA.lema)}</p>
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
    <div class="rodape__col">
      <h2>Fala connosco</h2>
      <div class="rodape__redes">
        <a href="${waUrl(WA_GERAL)}" target="_blank" rel="noopener">${icone('whatsapp')}WhatsApp</a>
        <a href="${instagramUrl()}" target="_blank" rel="noopener">${icone('instagram')}Instagram</a>
      </div>
      <p class="rodape__envio">Envios CTT para Portugal e Espanha · ${esc(pagamentosTexto().replace(' bancária (IBAN)', ''))}</p>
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
const cartao = (p, { sizes = '(min-width: 1100px) 290px, (min-width: 760px) 30vw, 46vw', classe = 'cartao' } = {}) => `<article class="${classe}">
  <div class="cartao__foto">${foto(p.fotos[0], { alt: p.nome, sizes })}</div>
  <div class="cartao__texto">
    <h3 class="cartao__nome"><a href="${urlPeca(p)}">${esc(p.nome)}</a></h3>
    <p class="cartao__linha">${preco(p, { curto: true })}${bolinhas(p)}</p>
  </div>
</article>`;

const fila = (lista, rotulo) => `<div class="fila" data-fila-caixa>
  <ul class="fila__lista" data-fila aria-label="${esc(rotulo)}">${lista.map((p) => `<li>${cartao(p, { sizes: '(min-width: 760px) 260px, 62vw' })}</li>`).join('')}</ul>
  <div class="fila__setas"><button type="button" data-fila-ant aria-label="Anteriores">${icone('setaEsq')}</button><button type="button" data-fila-seg aria-label="Seguintes">${icone('seta')}</button></div>
</div>`;

// ——— páginas ———
function inicio() {
  const tira = [['pescoco-lara', 'O Colar Lara ao pescoço'], ['orelha-eva', 'Os Brincos Eva na orelha'], ['mix', 'Colares e pulseiras douradas em mix'], ['pulso', 'Pulseiras douradas no pulso'], ['aneis-mao', 'Anéis dourados numa mão']];
  const slots = [['colares', 'Colar'], ['brincos', 'Brincos'], ['pulseiras', 'Pulseira']];
  const bento = novidades(5);
  return `<section class="capa" aria-labelledby="capa-titulo">
  <div class="capa__texto contentor">
    <p class="capa__selo">${icone('brilho')}Aço inoxidável · dourado e prateado</p>
    <h1 id="capa-titulo">Sozinha ou em mix.</h1>
    <p class="capa__frase">Colares, brincos, pulseiras e anéis que não escurecem. Para usares uma peça só ou criares o teu mix — e brilhares à tua maneira.</p>
    <div class="capa__botoes">
      <a class="botao" href="#mix">Criar o meu mix</a>
      <a class="botao botao--claro" href="${url('/loja/')}">Ver a loja</a>
    </div>
  </div>
  <ul class="capa__tira" aria-label="A Ribeira Biju em uso">${tira.map(([f, alt], i) => `<li>${foto(f, { alt, sizes: '(min-width: 900px) 18vw, 52vw', prioridade: i < 3 })}</li>`).join('')}</ul>
</section>

<section class="mix contentor" id="mix" aria-labelledby="mix-titulo" data-mix>
  <div class="cabeca-seccao">
    <h2 id="mix-titulo">Cria o teu mix</h2>
    <p>Escolhe um colar, uns brincos e uma pulseira. Juntas tudo ao cesto de uma vez.</p>
  </div>
  <div class="mix__filas">${slots.map(([cat, rot]) => {
    const lista = pecasDe(cat);
    return `<div class="mix__fila" data-mix-fila>
      <p class="mix__rotulo">${rot}</p>
      <div class="mix__palco">${lista.map((p, i) => `<a class="mix__peca" href="${urlPeca(p)}" data-mix-peca="${esc(p.id)}" data-op="${esc(p.opcoes ? p.opcoes.valores[0].id : '')}" data-nome="${esc(p.nome)}"${i ? ' hidden' : ''}>${foto(p.fotos[0], { alt: p.nome, sizes: '(min-width: 900px) 24vw, 96px' })}</a>`).join('')}</div>
      <p class="mix__nome" data-mix-nome aria-live="polite">${esc(lista[0].nome)}</p>
      <div class="mix__setas">
        <button type="button" data-mix-ant aria-label="${rot} anterior">${icone('setaEsq')}</button>
        <button type="button" data-mix-seg aria-label="${rot} seguinte">${icone('seta')}</button>
      </div>
    </div>`;
  }).join('')}</div>
  <div class="mix__juntar"><button class="botao" type="button" data-mix-juntar>${icone('cesto')}Juntar o mix ao cesto</button></div>
</section>

<section class="bento contentor" id="novidades" aria-labelledby="novidades-titulo">
  <div class="cabeca-seccao cabeca-seccao--linha">
    <h2 id="novidades-titulo">Novidades</h2>
    <a class="ligacao" href="${url('/loja/')}">Ver todas${icone('seta')}</a>
  </div>
  <ul>${bento.map((p, i) => `<li${i === 0 ? ' class="bento__grande"' : ''}>${cartao(p, { sizes: i === 0 ? '(min-width: 900px) 44vw, 92vw' : '(min-width: 900px) 22vw, 46vw' })}</li>`).join('')}</ul>
</section>

<section class="info contentor" aria-label="Encomendas">
  <ul class="info__lista">${ENVIOS.map((g) => `<li><span class="info__icone">${icone(g.icone)}</span><span><strong>${esc(g.t)}</strong><span>${esc(g.d)}</span></span></li>`).join('')}</ul>
</section>`;
}

function segmentos(cat) {
  const itens = [{ href: url('/loja/'), nome: 'Tudo', atual: !cat }, ...categorias.map((c) => ({ href: urlCategoria(c), nome: c.nome, atual: cat && cat.id === c.id }))];
  return `<nav class="segmentos contentor" aria-label="Categorias" data-separadores>
  <ul data-separadores-fila>${itens.map((i) => `<li><a href="${i.href}"${i.atual ? ' aria-current="page"' : ''}>${esc(i.nome)}</a></li>`).join('')}</ul>
</nav>
<script>${LUGAR}</script>`;
}

function loja(cat) {
  const cabeca = `<header class="cabeca contentor">
  <h1>${esc(cat ? cat.nome : 'Loja')}</h1>
  <p>${esc(cat ? cat.frase : 'Peças em aço inoxidável, douradas e prateadas, que não escurecem. Escolhe as tuas e envia a encomenda pelo WhatsApp.')}</p>
</header>
${segmentos(cat)}`;
  if (cat) {
    return `${cabeca}
<section class="grelha contentor" aria-label="${esc(cat.nome)}">
  <ul>${pecasDe(cat.id).map((p) => `<li>${cartao(p)}</li>`).join('')}</ul>
</section>`;
  }
  return `${cabeca}
<div class="contentor filas">${categorias.map((c) => `<section class="filas__cat" aria-labelledby="fila-${c.id}">
  <div class="cabeca-seccao cabeca-seccao--linha">
    <h2 id="fila-${c.id}">${esc(c.nome)}</h2>
    <a class="ligacao" href="${urlCategoria(c)}">Ver ${pecasDe(c.id).length}${icone('seta')}</a>
  </div>
  ${fila(pecasDe(c.id), c.nome)}
</section>`).join('')}</div>`;
}

function peca_(p) {
  const cat = categorias.find((c) => c.id === p.categoria);
  const fotos = p.fotos;
  return `<div class="ficha contentor">
  <div class="ficha__fotos">
    <div class="ficha__carrossel" data-carrossel>
      ${fotos.map((f, i) => `<figure>${foto(f, { alt: altPeca(p, i), sizes: '(min-width: 900px) 52vw, 100vw', prioridade: i === 0, atributos: i === 0 ? 'data-principal' : '' })}</figure>`).join('')}
    </div>
    ${fotos.length > 1 ? `<div class="ficha__pontos">${fotos.map((f, i) => `<button type="button" data-ponto aria-label="Fotografia ${i + 1}" aria-current="${i === 0}"></button>`).join('')}</div>` : ''}
  </div>
  <div class="ficha__painel">
    <nav class="migalhas" aria-label="Caminho"><a href="${url('/loja/')}">Loja</a>${icone('direita')}<a href="${urlCategoria(cat)}">${esc(cat.nome)}</a></nav>
    <h1>${esc(p.nome)}</h1>
    <p class="ficha__preco">${preco(p)}</p>
    <p class="ficha__frase">${esc(p.frase)}${p.porConfirmar ? ` ${porConfirmar(p.porConfirmar)}` : ''}</p>
    <ul class="ficha__detalhes">${p.detalhes.map((d) => `<li>${icone('certo')}${esc(d)}</li>`).join('')}</ul>
    <form class="ficha__compra" data-peca="${esc(p.id)}" data-nome="${esc(p.nome)}">
      ${opcoesHtml(p)}
      <button class="botao botao--largo" type="submit">${icone('cesto')}Juntar ao cesto</button>
    </form>
    <ul class="ficha__linhas">${LINHAS_DA_FICHA.map((l) => `<li>${icone(l.icone)}<span>${l.html}</span></li>`).join('')}</ul>
    <a class="ficha__duvida" href="${waUrl(waPeca(p))}" target="_blank" rel="noopener">${icone('whatsapp')}Tens dúvidas? Pergunta-nos</a>
  </div>
</div>
<section class="seccao contentor" aria-labelledby="combina-titulo">
  <div class="cabeca-seccao cabeca-seccao--linha"><h2 id="combina-titulo">Para o teu mix</h2></div>
  ${fila(combinaCom(p, 6), 'Peças que combinam')}
</section>`;
}

function cesto() {
  return `<header class="cabeca contentor"><h1>O teu cesto</h1></header>
<div class="cesto contentor" data-cesto data-estado="vazio">
  <ul class="cesto__lista" data-cesto-lista aria-label="Peças no cesto"></ul>
  <div class="cesto__vazio" data-cesto-vazio>
    <p>O teu cesto está vazio.</p>
    <div class="capa__botoes"><a class="botao" href="${url('/#mix')}">Criar o meu mix</a><a class="botao botao--claro" href="${url('/loja/')}">Ver a loja</a></div>
  </div>
  <aside class="cesto__resumo" data-cesto-resumo hidden aria-label="Resumo">
    <p class="cesto__soma"><span data-cesto-total-n>0 peças</span><strong data-cesto-subtotal></strong></p>
    <fieldset class="cesto__entrega">
      <legend>Entrega</legend>
      <div class="segmentado">
        <label><input type="radio" name="entrega" value="CTT registado" checked><span>CTT</span></label>
        <label><input type="radio" name="entrega" value="em mãos, no Porto ou em Gaia"><span>Em mãos</span></label>
      </div>
      <p class="cesto__entrega-nota">CTT registado em ${esc(MARCA.envios.prazo)}, grátis acima de ${MARCA.envios.gratisAcima} €. Em mãos no Porto ou em Gaia, grátis acima de 20 €.</p>
    </fieldset>
    <a class="botao botao--whatsapp botao--largo" data-enviar href="${waUrl()}" target="_blank" rel="noopener">${icone('whatsapp')}Enviar a encomenda</a>
    <p class="cesto__nota">Segue pelo WhatsApp. Respondemos com o total e os portes; a encomenda só fica feita quando confirmares. Pagas por ${esc(pagamentosTexto())}.</p>
  </aside>
</div>`;
}

function marca() {
  return `<section class="sobre contentor">
  <p class="capa__selo">${icone('local')}Porto</p>
  <h1>${esc(SOBRE.titulo)}</h1>
  ${SOBRE.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
  <ul class="sobre__factos">${SOBRE.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
</section>
<ul class="capa__tira capa__tira--sobre" aria-label="Peças da Ribeira Biju">${[['tabuleiro', 'Brincos dourados e prateados num tabuleiro de mármore'], ['correntes-maos', 'Correntes douradas nas mãos'], ['escapulario', 'Um escapulário ao pescoço']].map(([f, alt]) => `<li>${foto(f, { alt, sizes: '(min-width: 900px) 26vw, 60vw' })}</li>`).join('')}</ul>`;
}

function encomendas() {
  return `<header class="cabeca contentor"><h1>${esc(ENCOMENDAS.titulo)}</h1><p>${esc(ENCOMENDAS.frase)}</p></header>
<div class="contentor pagina-grupos">
  <section class="grupo">
    <h2>Envios</h2>
    <ul class="grupo__lista">${ENCOMENDAS.envios.map((x) => `<li><strong>${esc(x.t)}</strong><span>${x.d}</span></li>`).join('')}</ul>
  </section>
  <section class="grupo">
    <h2>Pagamentos</h2>
    <ul class="grupo__lista">${ENCOMENDAS.pagamentos.map((x) => `<li><strong>${esc(x)}</strong></li>`).join('')}<li><strong>Caixinha e mimo</strong><span>${esc(ENCOMENDAS.mimo)}</span></li></ul>
  </section>
  <section class="grupo grupo--largo">
    <h2>Como se faz a encomenda</h2>
    <div class="grupo__texto">${ENCOMENDAS.passos()}<p>O prazo para desistir da compra é de 14 dias depois de receberes a encomenda. <a href="${url('/termos/')}#livre-resolucao">Ver as condições</a></p></div>
  </section>
</div>`;
}

function cuidados() {
  return `<header class="cabeca contentor"><h1>${esc(CUIDADOS.titulo)}</h1><p>${esc(CUIDADOS.frase)}</p></header>
<div class="contentor">
  <ol class="cuidados">${CUIDADOS.passos.map((c, i) => `<li><span class="cuidados__n">${i + 1}</span><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></li>`).join('')}</ol>
</div>`;
}

function contactos() {
  return `<header class="cabeca contentor"><h1>${esc(CONTACTOS.titulo)}</h1><p>${esc(CONTACTOS.frase)}</p></header>
<div class="contentor contactos">
  <div class="contactos__canais">${CONTACTOS.canais.map((c) => canalHtml(c, 'canal')).join('')}</div>
  <p class="contactos__nota">${icone('local')}Estamos no Porto. Entregas em mãos no Porto e em Gaia, combinadas por mensagem.</p>
  <div class="contactos__id"><h2>Identificação</h2>${identificacao()}</div>
</div>`;
}

function legal(L) {
  return `<header class="cabeca contentor"><h1>${esc(L.titulo)}</h1><p>${esc(L.frase)}</p></header>
<div class="texto-legal contentor">${L.html()}</div>`;
}

function erro() {
  return `<div class="erro contentor">
  <p class="capa__selo">Erro 404</p>
  <h1>${esc(ERRO.titulo)}</h1>
  <p>${esc(ERRO.frase)}</p>
  <div class="capa__botoes"><a class="botao" href="${url('/loja/')}">Ver a loja</a></div>
</div>`;
}

export const variante = {
  nome: 'Mix',
  tema: '#FFFFFF',
  fontes: ['parkinsans.woff2'],
  cabecalho, rodape, extra,
  inicio, loja, peca: peca_, cesto, marca, encomendas, cuidados, contactos, legal, erro,
};
