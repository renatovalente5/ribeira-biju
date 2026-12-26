// O site da Ribeira Biju (as três propostas usam este ficheiro): o cesto guardado no browser e a encomenda pelo
// WhatsApp, a escolha da cor ou do modelo, a galeria, o menu e a procura, os separadores que não sobem a página,
// o «mix» da proposta C e a barrinha das propostas a sair no fim da página. Sem dependências.
(() => {
  const H = document.documentElement;
  const BASE = H.dataset.base || '';
  const WA = H.dataset.wa || '';
  const CHAVE = 'ribeira-biju:cesto';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';

  // ——— as peças (pecas.json desta proposta, pedido uma vez) ———
  let pedido = null;
  const lerPecas = () => (pedido ||= fetch(BASE + '/pecas.json').then((r) => r.json()).catch(() => []));

  // ——— o cesto ———
  const ler = () => { try { const l = JSON.parse(localStorage.getItem(CHAVE) || '[]'); return Array.isArray(l) ? l : []; } catch { return []; } };
  const gravar = (l) => { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch { /* sem armazenamento: o cesto vive só nesta página */ } contar(); };
  const total = (l = ler()) => l.reduce((s, x) => s + (x.n || 0), 0);
  function contar() {
    const n = total();
    for (const el of $$('[data-cesto-n]')) { el.textContent = n; el.hidden = n === 0; }
    for (const a of $$('[data-cesto-link]')) a.setAttribute('aria-label', n ? `Cesto, ${n} ${n === 1 ? 'peça' : 'peças'}` : 'Cesto, vazio');
  }
  function juntar(id, op, n = 1) {
    const l = ler();
    const x = l.find((i) => i.id === id && (i.op || '') === (op || ''));
    if (x) x.n = Math.min(20, x.n + n); else l.push({ id, op: op || '', n });
    gravar(l);
  }
  window.addEventListener('storage', (e) => { if (e.key === CHAVE) { contar(); desenharCesto(); } });

  // ——— aviso de «juntaste ao cesto» ———
  let tempo;
  function avisar(html) {
    let a = $('.aviso-cesto');
    if (!a) {
      a = document.createElement('div');
      a.className = 'aviso-cesto';
      a.setAttribute('role', 'status');
      document.body.appendChild(a);
    }
    a.innerHTML = html;
    a.classList.add('aviso-cesto--ver');
    clearTimeout(tempo);
    tempo = setTimeout(() => a.classList.remove('aviso-cesto--ver'), 4200);
  }

  // ——— a ficha da peça: escolher a opção e juntar ao cesto ———
  for (const f of $$('form[data-peca]')) {
    const principal = $('[data-galeria] [data-principal]') || $('[data-principal]');
    f.addEventListener('change', (e) => {
      const r = e.target;
      if (r.name !== 'op') return;
      const nome = $('[data-op-nome]', f);
      if (nome) nome.textContent = r.dataset.rotulo || '';
      if (r.dataset.src && principal) {
        principal.src = r.dataset.src;
        principal.srcset = r.dataset.srcset || '';
        principal.alt = r.dataset.alt || principal.alt;
        const i = $$('[data-foto]').findIndex((b) => b.dataset.src === r.dataset.src);
        $$('[data-foto]').forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
        const car = principal.closest('[data-carrossel]');
        if (car) car.scrollTo({ left: 0, behavior: 'smooth' });
      }
    });
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const op = $('input[name="op"]:checked', f);
      if ($('input[name="op"]', f) && !op) {
        const g = $('[data-opcoes]', f);
        g?.classList.add('opcoes--falta');
        $('[data-op-falta]', f)?.removeAttribute('hidden');
        $('input[name="op"]', f).focus();
        return;
      }
      juntar(f.dataset.peca, op ? op.value : '', 1);
      const nome = f.dataset.nome + (op ? ` · ${op.dataset.rotulo}` : '');
      avisar(`<span class="aviso-cesto__icone" aria-hidden="true">✓</span><span>Juntaste ao cesto: <strong>${esc(nome)}</strong></span><a href="${BASE}/cesto/">Ver o cesto</a>`);
    });
    f.addEventListener('change', () => { $('[data-opcoes]', f)?.classList.remove('opcoes--falta'); $('[data-op-falta]', f)?.setAttribute('hidden', ''); });
  }

  // ——— a página do cesto ———
  const caixa = $('[data-cesto]');
  async function desenharCesto() {
    if (!caixa) return;
    const pecas = await lerPecas();
    const porId = Object.fromEntries(pecas.map((p) => [p.id, p]));
    const l = ler().filter((x) => porId[x.id]);
    const lista = $('[data-cesto-lista]', caixa);
    const vazio = $('[data-cesto-vazio]', caixa);
    const resumo = $('[data-cesto-resumo]', caixa);
    caixa.dataset.estado = l.length ? 'cheio' : 'vazio';
    if (vazio) vazio.hidden = l.length > 0;
    if (resumo) resumo.hidden = l.length === 0;
    if (!lista) return;
    lista.innerHTML = l.map((x, i) => {
      const p = porId[x.id];
      const op = p.opcoes ? p.opcoes.valores.find((v) => v.id === x.op) : null;
      const foto = op?.foto || p.foto;
      const preco = typeof p.preco === 'number' ? `<span class="linha__preco">${euros(p.preco * x.n)}</span>` : '<span class="linha__preco por-confirmar">[preço por confirmar]</span>';
      return `<li class="linha">
  <a class="linha__foto" href="${esc(p.url)}" tabindex="-1" aria-hidden="true"><img src="${esc(foto)}" alt="" width="120" height="120" loading="lazy"></a>
  <div class="linha__texto">
    <a class="linha__nome" href="${esc(p.url)}">${esc(p.nome)}</a>
    ${op ? `<span class="linha__op">${esc(p.opcoes.rotulo)}: ${esc(op.rotulo)}</span>` : ''}
    ${preco}
  </div>
  <div class="linha__qtd" role="group" aria-label="Quantidade de ${esc(p.nome)}">
    <button type="button" data-menos="${i}" aria-label="Menos uma">${x.n > 1 ? '−' : '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 7h14M10 7V5h4v2M7 7l.8 12h8.4L17 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'}</button>
    <output aria-live="polite">${x.n}</output>
    <button type="button" data-mais="${i}" aria-label="Mais uma">+</button>
  </div>
</li>`;
    }).join('');
    const n = total(l);
    for (const el of $$('[data-cesto-total-n]', caixa)) el.textContent = `${n} ${n === 1 ? 'peça' : 'peças'}`;
    const todosComPreco = l.every((x) => typeof porId[x.id].preco === 'number');
    const sub = l.reduce((s, x) => s + (porId[x.id].preco || 0) * x.n, 0);
    for (const el of $$('[data-cesto-subtotal]', caixa)) {
      el.innerHTML = todosComPreco ? euros(sub) : '<span class="por-confirmar">[por confirmar: preços]</span>';
    }
    atualizarEnvio(l, porId, todosComPreco ? sub : null);
  }
  function atualizarEnvio(l, porId, sub) {
    const a = $('[data-enviar]', caixa);
    if (!a) return;
    const entrega = $('input[name="entrega"]:checked', caixa)?.value || 'CTT';
    const linhas = l.map((x) => {
      const p = porId[x.id];
      const op = p.opcoes ? p.opcoes.valores.find((v) => v.id === x.op) : null;
      return `• ${p.nome}${op ? ` (${op.rotulo})` : ''} × ${x.n}`;
    });
    const texto = [
      'Olá! Quero fazer esta encomenda:',
      ...linhas,
      sub != null ? `Subtotal: ${euros(sub)}` : '',
      '',
      `Entrega: ${entrega}`,
      'Podem dizer-me o total com os portes?',
    ].filter((x, i, arr) => x !== '' || arr[i - 1] !== '').join('\n');
    a.href = `https://wa.me/${WA}?text=${encodeURIComponent(texto)}`;
  }
  if (caixa) {
    caixa.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const l = ler();
      if (b.dataset.mais != null) { const x = l[+b.dataset.mais]; if (x) x.n = Math.min(20, x.n + 1); }
      else if (b.dataset.menos != null) { const i = +b.dataset.menos; if (l[i]) { l[i].n -= 1; if (l[i].n <= 0) l.splice(i, 1); } }
      else return;
      gravar(l);
      desenharCesto();
    });
    caixa.addEventListener('change', (e) => { if (e.target.name === 'entrega') desenharCesto(); });
    desenharCesto();
  }

  // ——— galeria: miniaturas que trocam a fotografia grande; carrossel com pontos ———
  for (const g of $$('[data-galeria]')) {
    const principal = $('[data-principal]', g);
    g.addEventListener('click', (e) => {
      const b = e.target.closest('[data-foto]');
      if (!b || !principal) return;
      principal.src = b.dataset.src;
      principal.srcset = b.dataset.srcset || '';
      principal.alt = b.dataset.alt || '';
      $$('[data-foto]', g).forEach((x) => x.setAttribute('aria-current', String(x === b)));
    });
  }
  for (const c of $$('[data-carrossel]')) {
    const itens = $$(':scope > *', c);
    const pontos = $$('[data-ponto]', c.parentElement);
    const contador = $('[data-contador]', c.parentElement);
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.intersectionRatio < 0.6) continue;
        const i = itens.indexOf(e.target);
        pontos.forEach((p, k) => p.setAttribute('aria-current', String(k === i)));
        if (contador) contador.textContent = `${i + 1} / ${itens.length}`;
      }
    }, { root: c, threshold: [0.6] });
    itens.forEach((i) => io.observe(i));
    pontos.forEach((p, k) => p.addEventListener('click', () => c.scrollTo({ left: itens[k].offsetLeft - c.offsetLeft, behavior: 'smooth' })));
  }

  // ——— filas que deslizam, com setas no computador ———
  for (const f of $$('[data-fila]')) {
    const caixaFila = f.closest('[data-fila-caixa]');
    if (!caixaFila) continue;
    const ant = $('[data-fila-ant]', caixaFila);
    const seg = $('[data-fila-seg]', caixaFila);
    const passo = () => Math.max(240, f.clientWidth * 0.8);
    const ver = () => {
      if (ant) ant.disabled = f.scrollLeft < 8;
      if (seg) seg.disabled = f.scrollLeft + f.clientWidth >= f.scrollWidth - 8;
    };
    ant?.addEventListener('click', () => f.scrollBy({ left: -passo(), behavior: 'smooth' }));
    seg?.addEventListener('click', () => f.scrollBy({ left: passo(), behavior: 'smooth' }));
    f.addEventListener('scroll', ver, { passive: true });
    new ResizeObserver(ver).observe(f);
    ver();
  }

  // ——— gavetas (menu e procura): <dialog> com abrir e fechar ———
  for (const b of $$('[data-abrir]')) {
    b.addEventListener('click', () => {
      const d = document.getElementById(b.dataset.abrir);
      if (!d) return;
      d.showModal();
      b.setAttribute('aria-expanded', 'true');
      d.addEventListener('close', () => b.setAttribute('aria-expanded', 'false'), { once: true });
      if (d.id === 'procura') { $('input', d)?.focus(); procurar(''); }
    });
  }
  for (const d of $$('dialog.gaveta')) {
    d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-fechar]')) d.close(); });
  }

  // ——— procura (nas peças desta proposta) ———
  const sem = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  async function procurar(q) {
    const d = document.getElementById('procura');
    if (!d) return;
    const lista = $('[data-resultados]', d);
    const pecas = await lerPecas();
    const termos = sem(q).split(/\s+/).filter(Boolean);
    const achadas = termos.length ? pecas.filter((p) => termos.every((t) => sem(`${p.nome} ${p.categoria} ${p.cores || ''}`).includes(t))) : pecas.slice(0, 6);
    $('[data-resultados-titulo]', d).textContent = termos.length ? (achadas.length ? `${achadas.length} ${achadas.length === 1 ? 'peça' : 'peças'}` : 'Nenhuma peça com esse nome.') : 'Novidades';
    lista.innerHTML = achadas.slice(0, 12).map((p) => `<li><a href="${esc(p.url)}"><img src="${esc(p.foto)}" alt="" width="56" height="56" loading="lazy"><span><strong>${esc(p.nome)}</strong><small>${esc(p.categoria)}</small></span></a></li>`).join('');
  }
  const campo = $('#procura input');
  campo?.addEventListener('input', () => procurar(campo.value));
  $('#procura form')?.addEventListener('submit', (e) => { e.preventDefault(); const a = $('#procura [data-resultados] a'); if (a) location.href = a.href; });

  // ——— separadores da loja: guardar o lugar da fila para a página seguinte abrir no mesmo sítio ———
  for (const fila of $$('[data-separadores]')) {
    fila.addEventListener('click', (e) => {
      const a = e.target.closest('a');
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const para = new URL(a.href, location.href).pathname;
      if (para === location.pathname) return;
      const ul = $('[data-separadores-fila]', fila) || fila;
      try { sessionStorage.setItem('ribeira-biju:lugar', JSON.stringify({ para, topo: fila.getBoundingClientRect().top, esq: ul.scrollLeft, t: Date.now() })); } catch { /* sem armazenamento */ }
    });
    // no telemóvel, o separador aberto à vista (só quando não se veio de outro separador)
    if (!H.dataset.lugarDaLoja) {
      const atual = $('[aria-current="page"]', fila);
      const ul = $('[data-separadores-fila]', fila) || fila;
      if (atual && ul.scrollWidth > ul.clientWidth) ul.scrollLeft = atual.offsetLeft - (ul.clientWidth - atual.offsetWidth) / 2;
    }
  }

  // ——— o mix (proposta C): uma peça por fila, com setas, e tudo para o cesto ———
  for (const m of $$('[data-mix]')) {
    const filas = $$('[data-mix-fila]', m);
    const escolha = () => filas.map((f) => {
      const itens = $$('[data-mix-peca]', f);
      const i = +(f.dataset.i || 0);
      return itens[i];
    });
    const mostrar = (f, i) => {
      const itens = $$('[data-mix-peca]', f);
      const n = itens.length;
      const k = ((i % n) + n) % n;
      f.dataset.i = k;
      itens.forEach((x, j) => { x.hidden = j !== k; });
      const nome = $('[data-mix-nome]', f);
      if (nome) nome.textContent = itens[k].dataset.nome;
    };
    filas.forEach((f) => {
      mostrar(f, 0);
      $('[data-mix-ant]', f)?.addEventListener('click', () => mostrar(f, +f.dataset.i - 1));
      $('[data-mix-seg]', f)?.addEventListener('click', () => mostrar(f, +f.dataset.i + 1));
    });
    $('[data-mix-juntar]', m)?.addEventListener('click', () => {
      const pecas = escolha();
      for (const p of pecas) juntar(p.dataset.mixPeca, p.dataset.op || '', 1);
      avisar(`<span class="aviso-cesto__icone" aria-hidden="true">✓</span><span>Juntaste o teu mix ao cesto: <strong>${esc(pecas.map((p) => p.dataset.nome).join(' + '))}</strong></span><a href="${BASE}/cesto/">Ver o cesto</a>`);
    });
  }

  // ——— cabeçalho: sombra depois de descer ———
  const topo = $('[data-topo]');
  if (topo) {
    const ver = () => topo.classList.toggle('topo--descido', scrollY > 8);
    addEventListener('scroll', ver, { passive: true });
    ver();
  }

  // ——— a barrinha das propostas sai de cena quando a última linha do rodapé lhe chega (e volta ao subir) ———
  const barra = $('.propostas');
  const ultima = $('[data-ultima-linha]');
  if (barra && ultima) {
    const ver = () => {
      const r = ultima.getBoundingClientRect();
      const b = barra.getBoundingClientRect();
      const tapa = r.top < innerHeight && r.right > b.left && r.left < b.right;
      barra.classList.toggle('no-fim', tapa);
    };
    addEventListener('scroll', ver, { passive: true });
    addEventListener('resize', ver);
    new ResizeObserver(ver).observe(document.body);
    ver();
  }

  contar();
})();

/* ——— assinatura-r-digital 1.1.0: vem de ~/Websites/_ferramentas/assinatura-r-digital; atualiza-se com o instalar.mjs de lá ——— */
/* No iPhone, por trás da barra do Safari via-se a cor da página, e a faixa parecia cortada. O Safari pinta essa zona com a cor do que estiver fixo no
   fundo do ecrã: quando a faixa lá chega, aparece dentro dela uma tira de 8 px da mesma cor, por baixo das letras, que não se nota, e a faixa segue
   até ao fim. O fundo da página não se muda, porque o Safari usa-o também na faixa da hora. Num rodapé em cartão, com margem aos lados, não faz nada.
   O ponto e vírgula do princípio separa-o do que o site tiver antes. */
;(function () {
  var faixa = document.querySelector('.assinatura-rd'), tira, espera = false;
  if (!faixa || !window.IntersectionObserver || !window.CSS || !CSS.supports('-webkit-touch-callout', 'none')) return;
  // a cor da faixa tal como se vê: o véu dela por cima do que tiver atrás
  function cor() {
    var soma = [0, 0, 0], falta = 1, e, c, n, k, i;
    for (e = faixa; falta > .001; e = e && e.parentElement) {
      c = e ? getComputedStyle(e).backgroundColor : 'rgb(255, 255, 255)';
      n = (c.match(/[\d.]+(?:e-?\d+)?/g) || []).map(Number); k = /^rgb/.test(c) ? 1 : /^color\(srgb /.test(c) ? 255 : 0;
      if (!k || n.length < 3) return '';
      if (n.length < 4) n[3] = 1;
      for (i = 0; i < 3; i++) soma[i] += n[i] * k * n[3] * falta;
      falta *= 1 - n[3];
    }
    return 'rgb(' + soma.map(Math.round).join(', ') + ')';
  }
  // o que está fixo no ecrã e a esbater-se: a barrinha das propostas, o aviso dos cookies, o botão do WhatsApp
  function aSair() {
    return (document.getAnimations ? document.getAnimations() : []).filter(function (a) {
      return a.transitionProperty && a.playState === 'running' && a.effect && a.effect.target && getComputedStyle(a.effect.target).position === 'fixed';
    });
  }
  function entrar() {
    var saem = aSair();
    if (!saem.length) { espera = false; ver(true); return; }
    Promise.all(saem.map(function (a) { return a.finished.catch(function () {}); })).then(function () { requestAnimationFrame(entrar); });
  }
  function ver(agora) {
    // a faixa cobre a tira e fecha a página. Não se pergunta se ela chega ao fundo do ecrã: no regresso do ressalto ainda não chegou, e a cor piscava
    var f = faixa.getBoundingClientRect(), t = tira.getBoundingClientRect(),
      quer = f.top <= t.top + .5 && f.bottom + scrollY >= document.documentElement.scrollHeight - 1 && f.width >= t.width - 1;
    if (quer === (tira.style.visibility === 'visible')) return;
    // para entrar, espera dois desenhos do ecrã e que saia o que se está a esbater: com a sombra dele por cima, o Safari ficava na cor da página e não relia
    if (quer && agora !== true) { if (!espera) { espera = true; requestAnimationFrame(function () { requestAnimationFrame(entrar); }); } return; }
    if (quer) tira.style.backgroundColor = cor();
    tira.style.visibility = quer ? 'visible' : '';
  }
  tira = document.createElement('i'); tira.className = 'assinatura-rd__tira'; tira.setAttribute('aria-hidden', 'true'); faixa.appendChild(tira);
  new IntersectionObserver(ver, { threshold: [0, .2, .4, .6, .8, 1] }).observe(faixa);
  addEventListener('scroll', ver, { passive: true }); addEventListener('resize', ver);
})();
/* ——— fim da assinatura-r-digital ——— */
