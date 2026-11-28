// Pedaços de HTML que as três propostas usam com a mesma estrutura (o aspeto de cada uma vem do CSS dela).
import { MARCA, esc, fotoUrl, srcsetDe, corCss, peca, pecas, categorias } from './util.mjs';

/** Repõe a página no mesmo sítio quando se troca de separador (corre antes de pintar; repete até a pessoa mexer). */
export const LUGAR = `(function(){try{var s=JSON.parse(sessionStorage.getItem('ribeira-biju:lugar')||'null');if(!s||s.para!==location.pathname||Date.now()-s.t>15000)return;var f=document.currentScript.previousElementSibling,u=f.querySelector('[data-separadores-fila]')||f,h=document.documentElement;h.dataset.lugarDaLoja='1';var parar=false,r=function(){if(parar)return;var t=f.getBoundingClientRect().top;window.scrollTo({top:t+window.scrollY-s.topo,behavior:'instant'});u.scrollLeft=s.esq;};r();['wheel','touchstart','keydown','mousedown'].forEach(function(e){addEventListener(e,function(){parar=true},{once:true,passive:true})});addEventListener('DOMContentLoaded',r);addEventListener('load',r);if(document.fonts)document.fonts.ready.then(r);}catch(e){}})();`;

export function opcoesHtml(p) {
  if (!p.opcoes) return '';
  const o = p.opcoes;
  return `<fieldset class="opcoes" data-opcoes>
    <legend>${esc(o.rotulo)}: <span data-op-nome>${esc(o.valores[0].rotulo)}</span></legend>
    <div class="opcoes__lista">${o.valores.map((v, i) => {
      const fotoAtrs = v.foto ? ` data-src="${fotoUrl(v.foto, 720)}" data-srcset="${srcsetDe(v.foto)}" data-alt="${esc(`${p.nome}, ${v.rotulo}`)}"` : '';
      return `<label class="opcao"><input type="radio" name="op" value="${esc(v.id)}" data-rotulo="${esc(v.rotulo)}"${fotoAtrs}${i === 0 ? ' checked' : ''}><span>${v.cor ? `<i class="opcao__cor" style="--c:${corCss(v.cor)}"></i>` : ''}${esc(v.rotulo)}</span></label>`;
    }).join('')}</div>
  </fieldset>`;
}

/** Quatro peças para combinar: as do mesmo «look» da marca, depois de outras categorias, as mais recentes. */
export function combinaCom(p, n = 4) {
  const ids = new Set();
  for (const l of MARCA.mix.looks) if (l.pecas.includes(p.id)) l.pecas.forEach((i) => ids.add(i));
  ids.delete(p.id);
  const lista = [...ids].map(peca);
  const outras = [...pecas].sort((a, b) => b.data.localeCompare(a.data)).filter((x) => x.id !== p.id && !ids.has(x.id));
  const porCat = categorias.map((c) => c.id).filter((c) => c !== p.categoria);
  for (const c of porCat) { const x = outras.find((o) => o.categoria === c && !lista.includes(o)); if (x && lista.length < n) lista.push(x); }
  for (const x of outras) { if (lista.length >= n) break; if (!lista.includes(x)) lista.push(x); }
  return lista.slice(0, n);
}
