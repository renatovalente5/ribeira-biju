// O conteúdo que as três propostas partilham (cada uma arruma-o à sua maneira): os textos da marca, as condições
// das encomendas (dos destaques «encomendas» e «pagamentos») e as páginas legais. Os textos da lei vêm da
// legal-comum; o que a marca ainda não disse aparece «[por confirmar: …]» (só na pré-visualização). A
// identificação NÃO vai no rodapé: Contactos, Termos e Privacidade. O Livro de Reclamações só no rodapé, discreto.
import {
  COMO_SE_FAZ_A_ENCOMENDA, LIVRE_RESOLUCAO, FORMULARIO_LIVRE_RESOLUCAO, textoGarantia, ralHtml,
  destinatariosHtml, direitosHtml, LIVRO_URL, livroReclamacoes,
} from '../legal-comum/index.mjs';
import { MARCA, esc, url, porConfirmar, waUrl, WA_GERAL, instagramUrl, icone } from './util.mjs';

const e = MARCA.empresa;
const valor = (v, falta) => (typeof v === 'string' && v.trim() ? esc(v.trim()) : porConfirmar(falta));
const emailHtml = MARCA.email ? `<a href="mailto:${esc(MARCA.email)}">${esc(MARCA.email)}</a>` : porConfirmar('email');
const paragrafos = (t) => t.split('\n\n').map((x) => `<p>${esc(x)}</p>`).join('');
const E = MARCA.envios;

export const identificacao = () => `<ul class="identificacao">
  <li><span>Nome</span> ${valor(e.nome, 'nome ou firma de quem vende')}</li>
  <li><span>NIF</span> ${valor(e.nif, 'NIF')}</li>
  <li><span>Morada</span> ${valor(e.morada, 'morada')}</li>
  <li><span>Email</span> ${emailHtml}</li>
</ul>`;

export const livro = () => livroReclamacoes({ variante: 'discreto' });

// ——— A página inicial (as frases; cada proposta arruma-as) ———
export const INICIO = {
  sobretitulo: 'Aço inoxidável · Porto',
  titulo: MARCA.lema,
  frase: 'Peças essenciais e em tendência, em dourado e prateado, que não escurecem.',
};

// ——— Envios e pagamentos: o destaque «encomendas» (uma linha cada; cada proposta escolhe onde as mostra) ———
export const ENVIOS = [
  { id: 'ctt', icone: 'carrinha', t: `Envio em ${E.prazo}`, d: `${E.ctt}. Portes grátis acima de ${E.gratisAcima} €.` },
  { id: 'maos', icone: 'local', t: 'Em mãos no Porto e em Gaia', d: `Grátis em compras acima de 20 €.` },
  { id: 'mimo', icone: 'presente', t: 'Caixinha e mimo surpresa', d: 'Em todas as encomendas.' },
  { id: 'aco', icone: 'brilho', t: 'Não escurece', d: 'Aço inoxidável, para usar todos os dias.' },
];
export const PAGAMENTOS = MARCA.pagamentos;
export const pagamentosTexto = () => {
  const p = PAGAMENTOS;
  return p.length > 1 ? `${p.slice(0, -1).join(', ')} ou ${p.at(-1)}` : p[0];
};
/** As duas linhas da ficha de uma peça: a entrega e o mimo. */
export const LINHAS_DA_FICHA = [
  { icone: 'carrinha', html: `Envio CTT em ${E.prazo}, grátis acima de ${E.gratisAcima} €` },
  { icone: 'presente', html: 'Caixinha e mimo surpresa em todas as encomendas' },
];

// ——— Encomendas (como se encomenda, envios, pagamentos, trocas) ———
export const ENCOMENDAS = {
  titulo: 'Encomendas e envios',
  frase: 'Escolhes as peças, juntas ao cesto e envias a encomenda pelo WhatsApp. Respondemos com o total e os portes.',
  envios: [
    { t: 'CTT registado', d: `A partir de 4,00 €, com entrega em ${E.prazo}. Portes grátis em compras acima de ${E.gratisAcima} €.` },
    { t: 'Em mãos no Porto e em Gaia', d: 'Combinamos o sítio e a hora. Grátis em compras acima de 20 €.' },
    { t: 'Espanha', d: `Também enviamos para Espanha. ${porConfirmar('portes e prazo para Espanha')}` },
  ],
  pagamentos: PAGAMENTOS,
  mimo: E.mimo,
  passos: () => COMO_SE_FAZ_A_ENCOMENDA({ canal: 'whatsapp', pagamentos: PAGAMENTOS, urlTermos: url('/termos/'), classe: 'passos' }),
};

// ——— Cuidados (o guia que publicaram a 6 out 2026) ———
export const CUIDADOS = MARCA.cuidados;

// ——— A marca ———
export const SOBRE = {
  titulo: 'Nasceu à beira do Douro.',
  frase: MARCA.lema,
  texto: MARCA.historia,
  factos: [
    { t: 'Aço inoxidável', d: 'Dourado e prateado, que não escurece.' },
    { t: 'Do Porto', d: 'Para Portugal e Espanha.' },
    { t: 'Curadoria', d: 'Peças essenciais e em tendência.' },
  ],
};

// ——— Contactos ———
export const CONTACTOS = {
  titulo: 'Contactos',
  frase: 'Para encomendas, dúvidas sobre uma peça ou para combinar uma entrega em mãos.',
  canais: [
    { icone: 'whatsapp', t: 'WhatsApp', d: 'Enviar uma mensagem', href: waUrl(WA_GERAL), externo: true },
    { icone: 'instagram', t: 'Instagram', d: '@' + MARCA.instagram, href: instagramUrl(), externo: true },
  ],
};
export const canalHtml = (c, classe) => `<a class="${classe}" href="${esc(c.href)}"${c.externo ? ' rel="noopener" target="_blank"' : ''}>
  <span class="${classe}__icone">${icone(c.icone)}</span>
  <span class="${classe}__texto"><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></span>
  ${icone('seta', `icone ${classe}__seta`)}
</a>`;

// ——— Páginas legais (iguais nas três; noindex e fora do mapa do site) ———
export const TERMOS = {
  titulo: 'Termos e condições',
  frase: 'As condições das encomendas da Ribeira Biju.',
  html: () => `
<h2>1. Quem vende</h2>
${identificacao()}
<h2>2. Como se faz a encomenda</h2>
${ENCOMENDAS.passos()}
<h2>3. Preços e pagamento</h2>
<p>Os preços incluem IVA. O total, com os portes, vem no resumo que lhe enviamos antes de confirmar. Formas de pagamento: ${esc(pagamentosTexto())}.</p>
<h2>4. Entregas</h2>
<p>Por CTT registado, a partir de 4,00 €, com entrega em ${esc(E.prazo)} em Portugal; portes grátis em compras acima de ${E.gratisAcima} €. Em mãos no Porto e em Gaia, combinada consigo, grátis em compras acima de 20 €. Também enviamos para Espanha: ${porConfirmar('portes e prazo para Espanha')}.</p>
<h2 id="livre-resolucao">5. Direito de livre resolução</h2>
<p>${esc(LIVRE_RESOLUCAO)}</p>
<p>Pode dizer-nos por mensagem, por email para ${emailHtml} ou usar este formulário:</p>
<pre>${esc(FORMULARIO_LIVRE_RESOLUCAO)}</pre>
<h2>6. Garantia</h2>
${paragrafos(textoGarantia())}
<h2>7. Litígios e reclamações</h2>
${ralHtml({ ambito: 'nacional' })}
<p>Pode também usar o <a href="${LIVRO_URL}" rel="noopener" target="_blank">Livro de Reclamações Eletrónico</a>.</p>`,
};

export const PRIVACIDADE = {
  titulo: 'Política de privacidade',
  frase: 'Que dados tratamos, para quê, e os seus direitos.',
  html: () => `
<h2>Quem trata os dados</h2>
${identificacao()}
<h2>Que dados e para quê</h2>
<ul>
  <li><strong>Mensagens:</strong> o nome, o número e o que nos escreve no WhatsApp ou no Instagram, para responder e tratar da encomenda. Guardamos estas mensagens enquanto fizerem falta para isso.</li>
  <li><strong>Encomendas:</strong> nome, morada de entrega, contacto e NIF (se o der), para enviar e faturar a encomenda (execução do contrato e obrigações fiscais). Guardamos as encomendas 10 anos, como a lei fiscal obriga.</li>
  <li><strong>Este site</strong> não usa cookies nem estatísticas e não tem formulários. O cesto fica guardado só no seu browser (armazenamento local), para não se perder de página para página; não nos chega nada até enviar a encomenda.</li>
</ul>
<h2>A quem os damos</h2>
${destinatariosHtml({ alojamento: 'cloudflare', whatsapp: true, instagram: true }, { formato: 'lista' })}
<h2>Os seus direitos</h2>
${direitos()}`,
};

/** Os direitos; sem o email da marca, o sítio dele fica «[por confirmar: email]». */
function direitos() {
  if (MARCA.email) return direitosHtml({ email: MARCA.email });
  return direitosHtml({ email: 'x@x.pt' }).replace('<a href="mailto:x@x.pt">x@x.pt</a>', porConfirmar('email'));
}

export const ERRO = {
  titulo: 'Esta página não existe.',
  frase: 'Mas a loja continua aqui, com todas as peças.',
};
