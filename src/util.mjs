// Peças pequenas que os três sites usam: caminhos, escapar texto, imagens, ícones, preços e o WhatsApp.
import { readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);
const ler = (f) => JSON.parse(readFileSync(new URL(f, raiz), 'utf8'));

export const MARCA = ler('content/marca.json');
export const CATALOGO = ler('content/pecas.json');
export const IMAGENS = ler('content/imagens.json');
export const ANO = 2026;

// A configuração da construção (src/build.mjs preenche-a a partir da linha de comandos).
export const CFG = { variante: 'a', base: '', baseImg: '', site: 'http://127.0.0.1:8995', propostas: null, previa: true, versao: '1' };

export const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Ligação dentro desta proposta: url('/loja/') → '/ribeira-biju/propostas/b/loja/'. */
export const url = (caminho = '/') => `${CFG.base}${caminho}`;
/** Ficheiro partilhado pelas três propostas (fica na A): asset('/assets/css/a.css'). */
export const asset = (caminho) => `${CFG.baseImg}${caminho}`;
export const absoluto = (caminho) => `${CFG.site}${CFG.base}${caminho}`;
export const absolutoAsset = (caminho) => `${CFG.site}${CFG.baseImg}${caminho}`;

/** O que a marca ainda não disse: aparece assim na pré-visualização (e um teste impede que vá para o ar). */
export const porConfirmar = (o) => `<span class="por-confirmar">[por confirmar: ${esc(o)}]</span>`;

// ——— catálogo ———
export const pecas = CATALOGO.pecas;
export const categorias = CATALOGO.categorias;
export const peca = (id) => pecas.find((p) => p.id === id);
export const categoria = (id) => categorias.find((c) => c.id === id);
export const pecasDe = (cat) => pecas.filter((p) => p.categoria === cat);
/** As mais recentes primeiro (a data da 1.ª publicação de cada peça). */
export const novidades = (n = 8) => [...pecas].sort((a, b) => b.data.localeCompare(a.data)).slice(0, n);
export const urlPeca = (p) => url(`/pecas/${p.id}/`);
export const urlCategoria = (c) => url(`/loja/${c.id}/`);

/** As cores de uma peça (para as bolinhas): a cor única ou as das opções. */
export function coresDe(p) {
  if (p.opcoes) return [...new Set(p.opcoes.valores.map((v) => v.cor).filter(Boolean))];
  return p.cor ? [p.cor] : [];
}
export const corCss = (id) => CATALOGO.cores[id]?.cor || 'transparent';
export const corRotulo = (id) => CATALOGO.cores[id]?.rotulo || '';
export const bolinhas = (p, classe = 'bolinhas') => {
  const cs = coresDe(p);
  if (cs.length < 1) return '';
  return `<span class="${classe}" role="img" aria-label="${esc(cs.map(corRotulo).join(', '))}">${cs.map((c) => `<i style="--c:${corCss(c)}"></i>`).join('')}</span>`;
};

/** O preço: «12,00 €», ou o aviso enquanto a marca não o disser. */
export function preco(p, { curto = false } = {}) {
  if (typeof p.preco === 'number') return `<span class="preco">${p.preco.toFixed(2).replace('.', ',')} €</span>`;
  return `<span class="preco preco--falta">${curto ? '<span class="por-confirmar">[preço por confirmar]</span>' : porConfirmar('preço')}</span>`;
}

// ——— WhatsApp: só a ligação, sem mostrar o número (regra do Renato) ———
export const waUrl = (texto) => `https://wa.me/${MARCA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
export const WA_GERAL = 'Olá! Vi o site da Ribeira Biju e gostava de saber mais sobre as vossas peças.';
export const waPeca = (p) => `Olá! Gostava de saber mais sobre: ${p.nome}.`;
export const instagramUrl = () => `https://www.instagram.com/${MARCA.instagram}/`;

// ——— imagens ———
/** <img> responsivo de uma imagem de media/ (webp nas larguras de content/imagens.json). */
export function foto(nome, { alt = '', sizes = '100vw', classe = '', prioridade = false, atributos = '' } = {}) {
  const m = IMAGENS[nome];
  if (!m) throw new Error(`Imagem desconhecida: ${nome} (correr scripts/imagens.py)`);
  const srcset = m.larguras.map((w) => `${asset(`/assets/img/${nome}-${w}.webp`)} ${w}w`).join(', ');
  const media = m.larguras.find((w) => w >= 700) || m.larguras.at(-1);
  return `<img${classe ? ` class="${classe}"` : ''} src="${asset(`/assets/img/${nome}-${media}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${prioridade ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${atributos ? ' ' + atributos : ''}>`;
}
export const fotoUrl = (nome, w) => {
  const m = IMAGENS[nome];
  const larg = m.larguras.find((x) => x >= w) || m.larguras.at(-1);
  return asset(`/assets/img/${nome}-${larg}.webp`);
};
export const srcsetDe = (nome) => IMAGENS[nome].larguras.map((w) => `${asset(`/assets/img/${nome}-${w}.webp`)} ${w}w`).join(', ');
export const jpgDe = (nome) => absolutoAsset(`/assets/img/${nome}-${IMAGENS[nome].larguras.at(-1)}.jpg`);
export const altPeca = (p, i = 0) => (i === 0 ? p.nome : `${p.nome}, fotografia ${i + 1}`);

/** O logótipo deles, sem redesenhar (recortado do ficheiro com o fundo transparente). */
export function logotipo(tipo = 'nome', { classe = 'logotipo', alt = MARCA.nome } = {}) {
  const T = {
    nome: { f: 'nome-64.png', f2: 'nome-113.png', w: 466, h: 64 },
    'nome-portugal': { f: 'nome-portugal-160.png', f2: 'nome-portugal-320.png', w: 394, h: 160 },
    logo: { f: 'logo-240.png', f2: 'logo-480.png', w: 208, h: 240 },
    selo: { f: 'selo-160.png', f2: 'selo-320.png', w: 160, h: 160 },
    monograma: { f: 'monograma-128.png', f2: 'monograma-256.png', w: 131, h: 128 },
  }[tipo];
  return `<img class="${classe}" src="${asset('/assets/marca/' + T.f)}" srcset="${asset('/assets/marca/' + T.f)} 1x, ${asset('/assets/marca/' + T.f2)} 2x" width="${T.w}" height="${T.h}" alt="${esc(alt)}">`;
}

// ——— ícones (traço 1,5; caixa 24) ———
const t = 'fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
const ICONES = {
  cesto: `<path d="M5.5 8.5h13l-1.1 10.1a1.6 1.6 0 0 1-1.6 1.4H8.2a1.6 1.6 0 0 1-1.6-1.4z" ${t}/><path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" ${t}/>`,
  lupa: `<circle cx="10.8" cy="10.8" r="6.3" ${t}/><path d="M15.5 15.5l4.5 4.5" ${t}/>`,
  menu: `<path d="M4 8h16M4 16h16" ${t}/>`,
  fechar: `<path d="M6 6l12 12M18 6L6 18" ${t}/>`,
  seta: `<path d="M5 12h14M13 6l6 6-6 6" ${t}/>`,
  setaEsq: `<path d="M19 12H5M11 6l-6 6 6 6" ${t}/>`,
  abaixo: `<path d="M6 9l6 6 6-6" ${t}/>`,
  direita: `<path d="M9 6l6 6-6 6" ${t}/>`,
  mais: `<path d="M12 5v14M5 12h14" ${t}/>`,
  menos: `<path d="M5 12h14" ${t}/>`,
  certo: `<path d="M5 12.5l4.5 4.5L19 7.5" ${t}/>`,
  lixo: `<path d="M5 7h14M10 7V5h4v2M7 7l.8 12h8.4L17 7" ${t}/>`,
  whatsapp: '<path d="M3.5 20.5l1.3-4.1A8.4 8.4 0 1 1 8 19.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.2 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3-.1.5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .3-.1.6-.4.8-.6.4-1.4.6-2.2.4-2.6-.7-4.7-2.8-5.4-5.4-.2-.7 0-1.5.4-2.1z" fill="currentColor"/>',
  instagram: `<rect x="3.5" y="3.5" width="17" height="17" rx="5" ${t}/><circle cx="12" cy="12" r="4" ${t}/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>`,
  email: `<rect x="3.5" y="5.5" width="17" height="13" rx="2.5" ${t}/><path d="M4.5 7l7.5 6 7.5-6" ${t}/>`,
  caixa: `<path d="M4 8l8-4 8 4v8l-8 4-8-4z" ${t}/><path d="M4 8l8 4 8-4M12 12v8" ${t}/>`,
  presente: `<rect x="4" y="9" width="16" height="11" rx="1.5" ${t}/><path d="M3.5 9h17M12 9v11M12 9c-1.2-2.8-4.6-3.6-5.4-1.8C6 8.7 8.4 9 12 9zm0 0c1.2-2.8 4.6-3.6 5.4-1.8.6 1.5-1.8 1.8-5.4 1.8z" ${t}/>`,
  carrinha: `<path d="M3 7.5h10.5v8.5H3zM13.5 10.5h4l3 3v2.5h-7z" ${t}/><circle cx="7" cy="17.5" r="1.7" ${t}/><circle cx="17" cy="17.5" r="1.7" ${t}/>`,
  mao: `<path d="M12 20.5s-7-4.3-7-9.6A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7 2.7c0 5.3-7 9.6-7 9.6z" ${t}/>`,
  local: `<path d="M12 20.5s6-5.6 6-10.5a6 6 0 0 0-12 0c0 4.9 6 10.5 6 10.5z" ${t}/><circle cx="12" cy="10" r="2.2" ${t}/>`,
  cartao: `<rect x="3.5" y="6" width="17" height="12" rx="2.5" ${t}/><path d="M3.5 10h17" ${t}/>`,
  brilho: `<path d="M12 3.5l1.7 5.1 5.3.4-4.1 3.3 1.3 5.2L12 14.6l-4.2 2.9 1.3-5.2L5 9l5.3-.4z" ${t}/>`,
  gota: `<path d="M12 3.5s6 6.4 6 10.6a6 6 0 0 1-12 0c0-4.2 6-10.6 6-10.6z" ${t}/>`,
  relogio: `<circle cx="12" cy="12" r="8.5" ${t}/><path d="M12 7.5V12l3 2" ${t}/>`,
  losango: '<path d="M12 4l8 8-8 8-8-8z" fill="currentColor"/>',
};
export const icone = (nome, classe = 'icone') => `<svg class="${classe}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${ICONES[nome]}</svg>`;
