/* Diagrama de bloques: balance de masa por bloque y calor Q. No modifica app.js ni motor.js */
(() => {
const TIPOS = { bal:['Balance','M-10-10H10V10H-10ZM-4-5V5M-4-5Q6-5-4 0Q7 1-4 5'], mez:['Mezclador','M-12-8H0M0 0L-12 8M0 0H12'], rea:['Reactor','M-6-12V7Q0 14 6 7V-12ZM0-12V6M-4 6H4'], cal:['Calor','M-11 0a11 11 0 1022 0a11 11 0 10-22 0M-8 0H-4L-1-6L2 6L5 0H8'], eva:['Evaporador','M-8-6H8V12H-8ZM-4 3H4M-3-9V-13M3-9V-13'], sep:['Separador','M-5-11H5V11H-5ZM-13 0H-5M5-6H12M5 6H12'], col:['Columna','M-5-9Q0-16 5-9V9Q0 16-5 9ZM-5-4H5M-5 1H5M-5 6H5'] };
const $ = s => document.querySelector(s), num = v => Number(String(v).replace(',', '.')), vacio = v => v === '' || v == null || v === '?';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
const icono = t => `<svg viewBox="-16 -16 32 32" width="30" height="30"><path class="ic" d="${TIPOS[t][1]}"/></svg>`;
/* ---------- Paleta por categorías ---------- */
const trazo = d => `<path class="ic" d="${d}"/>`;
const tubo = (txt, n, info) => ({ n, info, code: txt, vb: '-24 -16 48 32', w: 62, h: 38, svg: `<path class="ic" d="M-22-9H22M-22 9H22M-22-9V9M22-9V9"/><text class="ict" y="4" text-anchor="middle">${txt}</text>` });
const pr = (n, d, info, extra = '') => ({ n, info, svg: trazo(d) + extra });
const CATS = [['todo', 'Mostrar todo'], ['reac', 'Reactores'], ['sepa', 'Separadores'], ['aju', 'Ajuste'], ['tubo', 'Tuberías'], ['mezc', 'Mezcladores'], ['valv', 'Válvulas'], ['codo', 'Codos'], ['tanq', 'Tanques'], ['otro', 'Otros'], ['bomb', 'Bombas']];
/* { t } = equipo que ya funciona en el diagrama; el resto son "próximamente" hasta que se coloquen en el área de trabajo */
const lbl = t => `<text class="ict" y="15" text-anchor="middle" style="font-size:9px">${t}</text>`;
const VALV = 'M-10-7V7L0 0ZM10-7V7L0 0ZM-14 0H-10M10 0H14M0 0V-10M-4-10H4';
const MARI = 'M-14-6H14M-14 6H14M0-6V-11M-4-11H4';
const RET = 'M-8-7V7L6 0ZM6-7V7M-14 0H-8M6 0H14';
const ECOD = 'M-14-6H6V14M-14 6H-6V14';
const ETEE = 'M-14-6H14M-14 6H-6V14M14 6H6V14';
const entr = (n, info, d, t) => pr(n, 'M-10-13V13M' + d, info, t ? lbl(t) : '');
const PAL = {
  reac: [{ t: 'rea' }, pr('Reactor CSTR', 'M-9-9V7Q-9 12 0 12Q9 12 9 7V-9M0-13V5M-5 5H5', 'Tanque agitado de mezcla completa'), pr('Reactor PFR', 'M-14-5H14V5H-14ZM-9-5V5M-3-5V5M3-5V5M9-5V5', 'Reactor tubular de flujo pistón'), pr('Reactor por lotes', 'M-8-11H8V7Q8 12 0 12Q-8 12-8 7ZM-4-3Q0-6 4-3Q0 0-4 3Q0 6 4 3', 'Reactor discontinuo (batch)')],
  sepa: [{ t: 'sep' }, { t: 'col' }, { t: 'eva' }, { t: 'tren' }, pr('Decantador', 'M-10-7H10Q14-7 14 0Q14 7 10 7H-10Q-14 7-14 0Q-14-7-10-7ZM-17 0H-14', 'Separa dos líquidos inmiscibles', '<path class="ic" d="M-12 2H12" stroke-dasharray="3 2"/>'), pr('Filtro', 'M-11-9H11V9H-11ZM-11 9L11-9M-11 3L-3-9M3 9L11 1', 'Separa sólido de líquido')],
  aju: [{ t: 'bal' }, pr('Ajustador', 'M-9 0a9 9 0 1018 0a9 9 0 10-18 0M-6 6L6-6M6-6H1M6-6V-1', 'Varía una variable hasta cumplir una especificación')],
  tubo: [tubo('C40', 'Acero comercial Cédula 40', 'Acero comercial Cédula 40'), tubo('C80', 'Acero comercial Cédula 80', 'Acero comercial Cédula 80'), tubo('G1', 'Tubo G1 (OD y espesor)', 'Tubo G1 (OD y espesor)'), tubo('G2', 'Tubo G2 (OD, t, ID)', 'Tubo G2 (OD, t, ID)'), tubo('G3', 'Tubo G3 (con presión)', 'Tubo G3 (con presión)'), tubo('Cu K', 'Cobre tipo K', 'Cobre tipo K'), tubo('HD', 'Hierro dúctil', 'Hierro dúctil')],
  mezc: [{ t: 'mez' }, pr('Divisor', 'M-12 0H0M0 0L12-8M0 0H12M0 0L12 8', 'Divide una corriente en varias'), pr('Mezclador estático', 'M-14-5H14V5H-14ZM-10 5L-5-5M-5 5L0-5M0 5L5-5M5 5L10-5', 'Mezclador en línea sin partes móviles')],
  valv: [
    pr('Globo, abierta', VALV, 'Válvula de globo — totalmente abierta', '<circle class="ic" r="3.5"/>'),
    pr('Ángulo, abierta', 'M-10-6V6L0 0ZM-6 10H6L0 0ZM-14 0H-10M0 10V14M0 0V-10M-4-10H4', 'Válvula de ángulo — totalmente abierta'),
    pr('Compuerta, abierta', VALV, 'Válvula de compuerta — totalmente abierta'),
    pr('Compuerta ¾', VALV, 'Válvula de compuerta — abierta ¾', lbl('¾')),
    pr('Compuerta ½', VALV, 'Válvula de compuerta — abierta ½', lbl('½')),
    pr('Compuerta ¼', VALV, 'Válvula de compuerta — abierta ¼', lbl('¼')),
    pr('Retención oscilante', RET, 'Válvula de retención — tipo oscilante', '<circle class="ic" cx="-8" cy="-7" r="1.6"/>'),
    pr('Retención de bola', RET, 'Válvula de retención — tipo bola', '<circle class="ic" cx="-1" cy="0" r="2.5"/>'),
    pr('Mariposa 2–8 in', MARI, 'Válvula de mariposa — totalmente abierta, 2–8 in', '<ellipse class="ic" rx="2.5" ry="6"/>' + lbl('2–8')),
    pr('Mariposa 10–14 in', MARI, 'Válvula de mariposa — totalmente abierta, 10–14 in', '<ellipse class="ic" rx="2.5" ry="6"/>' + lbl('10–14')),
    pr('Mariposa 16–24 in', MARI, 'Válvula de mariposa — totalmente abierta, 16–24 in', '<ellipse class="ic" rx="2.5" ry="6"/>' + lbl('16–24')),
    pr('Pie, disco de vástago', 'M0-14V6M-6-2H6L0 6ZM-8 8V13H8V8', 'Válvula de pie — tipo disco de vástago'),
    pr('Pie, disco de bisagras', 'M0-14V-2M-6-2H6L0 6ZM-8 8V13H8V8', 'Válvula de pie — tipo disco de bisagras', '<circle class="ic" cx="-6" cy="-2" r="1.6"/>')],
  codo: [
    pr('Codo de 90°', ECOD, 'Codo de 90°'),
    pr('Codo de 90° y radio largo', 'M-14-6H-4Q6-6 6 4V14M-14 6H-8Q-6 6-6 8V14', 'Codo de 90° y radio largo'),
    pr('Codo de 45°', 'M-14-6H-4L12 10M-14 6H-8L2 16', 'Codo de 45°'),
    pr('Codo de 90° para calle', 'M-14-3H-10V-6H6V14M-14 3H-10V6H-6V14', 'Codo de 90° para calle'),
    pr('Codo de 45° para calle', 'M-14-3H-10V-6H-4L12 10M-14 3H-10V6H-8L2 16', 'Codo de 45° para calle'),
    pr('Codo de retorno', 'M-14-10H0A10 10 0 010 10H-14M-14-4H0A4 4 0 010 4H-14', 'Codo de retorno (180°)'),
    pr('Te, flujo por la línea principal', ETEE, 'Te — flujo por la línea principal', '<path class="ic" d="M-10 0H10M6-3L10 0L6 3"/>'),
    pr('Te, flujo por la ramificación', ETEE, 'Te — flujo por la ramificación', '<path class="ic" d="M-10 0H0V10M-3 6L0 10L3 6"/>')],
  tanq: [
    pr('Tanque abierto', 'M-11-12V10Q-11 13-8 13H8Q11 13 11 10V-12M-11-3H11', 'Tanque totalmente abierto a la atmósfera', '<path class="ic" d="M-9 0Q-4-3 0 0Q4 3 9 0" />' + lbl('abierto')),
    pr('Tanque con respiradero', 'M-11-9H11V10Q11 13 8 13H-8Q-11 13-11 10ZM-11 0H11M0-9V-14H6', 'Tanque cerrado con respiradero: la superficie queda a presión atmosférica', lbl('respiradero')),
    pr('Tanque presurizado', 'M-11-9H11V10Q11 13 8 13H-8Q-11 13-11 10ZM-11 0H11M0-9V-13', 'Tanque cerrado presurizado: se da la presión sobre el líquido', '<circle class="ic" cx="0" cy="-17" r="4"/><path class="ic" d="M0-17L2-19"/>' + lbl('presurizado'))],
  otro: [{ t: 'cal' },
    pr('Intercambiador', 'M-12-8H12V8H-12ZM-12-3H12M-12 3H12M-8-8V8M8-8V8', 'Intercambiador de calor de tubos y coraza'),
    pr('Tanque', 'M-12-6H12Q15-6 15 0Q15 6 12 6H-12Q-15 6-15 0Q-15-6-12-6ZM-8 6V12M8 6V12M-11 12H-5M5 12H11', 'Tanque de almacenamiento'),
    pr('Compresor', 'M-10-9L10-4V4L-10 9ZM-14 0H-10M10 0H14', 'Compresor de gas'),
    pr('Turbina', 'M-10-4L10-9V9L-10 4ZM-14 0H-10M10 0H14', 'Turbina de gas o vapor'),
    pr('Orificio', 'M-14-6H14M-14 6H14M0-6V-2M0 2V6M-6-6V-11M6-6V-11', 'Medidor de caudal de orificio'),
    entr('Entrada con bordes cuadrados', 'Entrada con bordes cuadrados', '-10-4H14M-10 4H14'),
    entr('Entrada proyectada', 'Entrada proyectada hacia el interior del tanque (K = 0,78)', '-16-4H14M-16 4H14'),
    entr('Entrada achaflanada', 'Entrada achaflanada', '-10-9L-4-4H14M-10 9L-4 4H14'),
    ...['0', '0.02', '0.04', '0.06', '0.10'].map(r => entr('Entrada redond. r/D₂ = ' + r, 'Entrada redondeada (r/D2 = ' + r + ')', '-10-9Q-6-4 0-4H14M-10 9Q-6 4 0 4H14'))],
  bomb: [
    pr('Centrífuga', 'M-9 2a9 9 0 1018 0a9 9 0 10-18 0M0-7V-12H14M-14 2H-9M-4-3L5 2L-4 7', 'Bomba centrífuga'),
    pr('De engranes', 'M-12-8H12V8H-12ZM-8 0a4 4 0 108 0a4 4 0 10-8 0M0 0a4 4 0 108 0a4 4 0 10-8 0', 'Bomba de engranes (desplazamiento positivo)'),
    pr('De pistón', 'M-12-6H4V6H-12ZM-4-6V6M4 0H14', 'Bomba reciprocante de pistón'),
    pr('De diafragma', 'M-9 0a9 9 0 1018 0a9 9 0 10-18 0M-9 0Q0 7 9 0', 'Bomba de diafragma'),
    pr('De tornillo', 'M-13-6H13V6H-13ZM-13 0H13M-9-6L-6 6M-3-6L0 6M3-6L6 6', 'Bomba de tornillo'),
    pr('Sumergible', 'M-5-2H5V8H-5ZM-7 8H7V13H-7ZM0-2V-13H12', 'Bomba sumergible')]
};
/* equipos de la paleta que no son bloques base: se colocan como bloque con su icono y nombre */
const EQ = {}, catEq = {};
CATS.slice(1).forEach(([c]) => PAL[c].forEach(it => { if (!it.t) { EQ[it.n] = it; catEq[it.n] = c; } }));
const tipoEq = n => n === 'Divisor' ? 'sep' : n === 'Mezclador estático' ? 'mez' : ({ reac: 'rea', sepa: 'sep' })[catEq[n]] || 'bal';
const esTubo = n => catEq[n] === 'tubo';
const iconoBloque = b => {
  const it = b.eq && EQ[b.eq]; if (!it) return `<path class="ic" d="${TIPOS[b.t][1]}"/>`;
  const vb = it.vb || '-16 -16 32 32', [vx, vy, vw, vh] = vb.split(' ');
  return `<svg x="${vx}" y="${vy}" width="${vw}" height="${vh}" viewBox="${vb}" style="overflow:visible">${it.svg}</svg>`;
};

/* ---------- Tanques (abierto, con respiradero, presurizado) ---------- */
const esTanque = n => catEq[n] === 'tanq';
const tanqueB = b => !!(b && b.eq && esTanque(b.eq));
const tqTipo = b => b.eq === 'Tanque abierto' ? 'ab' : b.eq === 'Tanque con respiradero' ? 'resp' : 'pres';
const ENTR_TQ = ['Entrada con bordes cuadrados', 'Entrada proyectada', 'Entrada achaflanada', 'Entrada redond. r/D₂ = 0.02', 'Entrada redond. r/D₂ = 0.04', 'Entrada redond. r/D₂ = 0.06', 'Entrada redond. r/D₂ = 0.10'];
const UP_TQ = ['kPa', 'bar', 'atm', 'psi', 'Pa'];
const TQ_W = 44, TQ_H = 56;
/* tamaño del tanque: factor sobre las medidas base (se cambia con la esquina azul o el deslizador de la hoja) */
const tqE = b => { const v = +(b && b.tq && b.tq.esc); return v > 0 ? Math.max(.5, Math.min(3, v)) : 1; };
const tqW = b => TQ_W * tqE(b), tqH = b => TQ_H * tqE(b);
const tqDatos = b => {
  const pres = b.eq === 'Tanque presurizado', q = (b.tq = Object.assign({ niv: .6, esc: 1 }, b.tq || {}));
  const viejo = q.tp !== undefined;
  if (q.tp === undefined) q.tp = pres ? 'man' : 'abs';
  if (q.P === undefined) q.P = ''; if (!q.uP) q.uP = 'kPa';
  /* mp: 'atm' = presión atmosférica (1 atm), 'man' = presión escrita a mano */
  if (q.mp === undefined) q.mp = pres ? 'man' : (viejo && !(String(q.P).trim() === '1' && q.uP === 'atm') ? 'man' : 'atm');
  return q;
};
const tqPres = q => q.mp === 'atm' ? { P: '1', u: 'atm', tp: 'abs' } : { P: q.P, u: q.uP, tp: q.tp };
const FPA = { Pa: 1, kPa: 1000, bar: 1e5, atm: 101325, psi: 6894.757 };
const nomEntr = n => n === 'Entrada con bordes cuadrados' ? 'Bordes cuadrados' : n === 'Entrada proyectada' ? 'Proyectada' : n === 'Entrada achaflanada' ? 'Achaflanada' : 'Redondeada ' + n.replace(/^Entrada redond\. /, '').replace('D₂', 'D');
const kEntr = n => { const k = window.Tuberias && Tuberias.kAcc(n, 100); return k == null ? '?' : k; };
function tqLineas(b) {
  const q = tqDatos(b), k = tqTipo(b), r = tqPres(q), pr = String(r.P).trim();
  return [k === 'ab' ? 'Abierto a la atmósfera' : k === 'resp' ? 'Con respiradero' : 'Cerrado y presurizado', q.mp === 'atm' ? 'P = 1 atm (atmosférica)' : `P = ${pr === '' ? '?' : pr} ${r.u} (${r.tp === 'man' ? 'manométrica' : 'absoluta'})`];
}
/* punto de la pared del tanque más cercano a (dx, dy), medido desde el centro del tanque */
function tqPuerto(b, off) {
  const [dx, dy] = off, W = tqW(b), H = tqH(b), abierto = tqTipo(b) === 'ab';
  const c = [['l', dx + W], ['r', W - dx], ['b', H - dy]]; if (!abierto) c.push(['t', dy + H]);
  const L = c.map(([l, v]) => [l, Math.abs(v)]).sort((p, q) => p[1] - q[1])[0][0];
  const cx = Math.max(-W, Math.min(W, dx)), cy = Math.max(-H + 4, Math.min(H, dy));
  return { L, q: L === 'l' ? [-W, cy] : L === 'r' ? [W, cy] : L === 'b' ? [cx, H] : [cx, -H] };
}
/* guarda dónde se unió la corriente s con el tanque b (punto del lienzo p) */
function puntoTq(s, k, b, p) { const [bx, by] = P(b.x, b.y); (s.tqp = s.tqp || {})[k] = [Math.round(p[0] - bx), Math.round(p[1] - by)]; }
function colocarTq(s, b, k) {
  const off = s.tqp && s.tqp[k]; if (!off) return false;
  const p = tqPuerto(b, off), [bx, by] = P(b.x, b.y), g = 150;
  const [dx, dy] = p.L === 'l' ? [-tqW(b) - g, p.q[1]] : p.L === 'r' ? [tqW(b) + g, p.q[1]] : p.L === 'b' ? [p.q[0], tqH(b) + 120] : [p.q[0], -tqH(b) - 120];
  const X = bx + dx, Y = by + dy, q = ancho() ? [Y, X / 1.5] : [X, Y]; s.px = Math.round(q[0]); s.py = Math.round(q[1]); return true;
}
function tqPunto(s, kk, pu, ii) {
  const [x, y] = pu.q, sel = kk === 'd' && s.tqe, txt = sel ? `${nomEntr(s.tqe)} · K = ${kEntr(s.tqe)}` : '';
  const tx = pu.hor ? `<text x="${x + pu.sg * 8}" y="${y - 8}" text-anchor="${pu.sg > 0 ? 'start' : 'end'}" style="font-size:12px;fill:#1565c0">${esc(txt)}</text>` : `<text x="${x + 10}" y="${y + (pu.sg > 0 ? 20 : -10)}" style="font-size:12px;fill:#1565c0">${esc(txt)}</text>`;
  return `<g data-tqc="${ii}:${kk}"><circle cx="${x}" cy="${y}" r="12" style="fill:transparent;cursor:pointer"/><circle cx="${x}" cy="${y}" r="5" style="fill:${kk === 'a' || sel ? '#1565c0' : '#fff'};stroke:#1565c0;stroke-width:2.5;pointer-events:none"/>${txt ? tx : ''}</g>`;
}
let tqNivAct = 0;
function dibujaTanque(b, x, y, sel) {
  const k = tqTipo(b), lt = tqLineas(b), W = tqW(b), H = tqH(b), ty = -H - 26 - 19 * lt.length, q = tqDatos(b), yS = Math.round(H - 2 * H * q.niv);
  const cuerpo = `M${-W} ${-H}V${H - 12}Q${-W} ${H} ${-W + 14} ${H}H${W - 14}Q${W} ${H} ${W} ${H - 12}V${-H}`;
  const liq = `<path d="M${-W} ${yS}H${W}V${H - 12}Q${W} ${H} ${W - 14} ${H}H${-W + 14}Q${-W} ${H} ${-W} ${H - 12}Z" style="fill:rgba(33,150,243,.38);stroke:none" data-nv="1"/><path class="ic" style="pointer-events:none" d="M${-W} ${yS}Q${-W / 2} ${yS - 5} 0 ${yS}T${W} ${yS}"/>`;
  let tapa = '', extra = '';
  if (k !== 'ab') tapa = `<path class="ic" d="M${-W} ${-H}H${W}"/>`;
  if (k === 'resp') extra = `<path class="ic" d="M0 ${-H}V${-H - 14}H12M8 ${-H - 18}L12 ${-H - 14}L8 ${-H - 10}"/>`;
  if (k === 'pres') extra = `<path class="ic" d="M0 ${-H}V${-H - 8}"/><circle class="ic" cx="0" cy="${-H - 16}" r="8" style="fill:#fff"/><path class="ic" d="M0 ${-H - 16}L4 ${-H - 20}"/>`;
  const dot = tqNivAct === b.id ? `<g data-nvh="1"><circle cx="${W}" cy="${yS}" r="18" style="fill:transparent;cursor:ns-resize"/><circle cx="${W}" cy="${yS}" r="9" style="fill:#1565c0;stroke:#fff;stroke-width:2;pointer-events:none"/><path d="M${W - 3} ${yS - 3}L${W} ${yS - 6}L${W + 3} ${yS - 3}M${W - 3} ${yS + 3}L${W} ${yS + 6}L${W + 3} ${yS + 3}" style="fill:none;stroke:#fff;stroke-width:1.6;pointer-events:none"/></g>` : '';
  const esq = tqNivAct === b.id ? `<g data-tqh="1"><circle cx="${W}" cy="${H}" r="18" style="fill:transparent;cursor:nwse-resize"/><rect x="${W - 7}" y="${H - 7}" width="14" height="14" rx="3" style="fill:#1565c0;stroke:#fff;stroke-width:2;pointer-events:none"/></g>` : '';
  return `<g data-b="${b.id}" transform="translate(${x} ${y})"><rect x="${-W - 6}" y="${-H - 6}" width="${2 * W + 12}" height="${2 * H + 12}" fill="transparent"/>${liq}<path class="blq${sel ? ' sel' : ''}" d="${cuerpo}" style="fill:none" stroke-width="3"/>${tapa}${extra}${dot}${esq}${etiqueta(b, `<text class="nom" text-anchor="middle" y="${ty}">${esc(b.n)}</text>${lt.map((s, j) => `<text text-anchor="middle" y="${ty + 19 * (j + 1)}">${esc(s)}</text>`).join('')}`, -110, ty - 20, 220, 24 + 19 * lt.length)}</g>`;
}
const tqEquiv = q => {
  if (q.mp === 'atm') return 'Presión atmosférica: 1 atm = 101 325 Pa';
  const v = parseFloat(String(q.P).replace(',', '.'));
  if (!isFinite(v)) return 'Escribe la presión para ver su equivalente en pascales';
  const pa = v * FPA[q.uP], f = z => z.toLocaleString('es', { maximumFractionDigits: 2 });
  return `Equivale a ${f(pa)} Pa${q.tp === 'man' ? ` (manométrica) · absoluta ${f(pa + 101325)} Pa` : ' (absoluta)'}`;
};
function hojaTanque(b) {
  const q = tqDatos(b), k = tqTipo(b), atm = q.mp === 'atm';
  const opt = (l, v) => l.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('');
  return `<div class="card"><h3>Datos del tanque</h3>
    <div class="info">${k === 'ab' ? 'Tanque totalmente abierto a la atmósfera.' : k === 'resp' ? 'Tanque cerrado con respiradero: la superficie queda a presión atmosférica.' : 'Tanque cerrado y presurizado.'}</div>
    <label class="campo">Presión sobre el líquido<select data-tq="mp" style="width:190px"><option value="atm"${atm ? ' selected' : ''}>Presión atmosférica (1 atm)</option><option value="man"${atm ? '' : ' selected'}>Introducir a mano</option></select></label>
    <div id="tqman" style="display:${atm ? 'none' : ''}"><label class="campo">Valor<span style="white-space:nowrap"><input data-tq="P" inputmode="decimal" value="${esc(q.P)}" style="width:90px"> <select data-tq="uP" style="width:70px">${opt(UP_TQ, q.uP)}</select> <select data-tq="tp" style="width:120px"><option value="abs"${q.tp === 'abs' ? ' selected' : ''}>absoluta</option><option value="man"${q.tp === 'man' ? ' selected' : ''}>manométrica</option></select></span></label></div>
    <div class="info" id="tqpa">${tqEquiv(q)}</div>
    <label class="campo">Tamaño del tanque <b id="tqev">×${tqE(b).toFixed(2)}</b><input type="range" data-tq="esc" min="0.5" max="3" step="0.05" value="${tqE(b)}" style="width:100%"></label>
    <div class="info">Une una corriente al tanque donde quieras: según cómo la enganches será entrada o salida. El tanque no necesita entrada ni salida para simular. Mantén pulsado el puntito azul y arrástralo: se mueve por todo el contorno del tanque. Toca el puntito para elegir el tipo de entrada. Doble clic sobre el agua muestra dos tiradores: el redondo sube o baja el nivel y el cuadrado de la esquina agranda o achica el tanque.</div></div>`;
}
function enlazaTanque(b) {
  const h = $('#hoja'), q = tqDatos(b), pi = h.oninput, pc = h.onchange;
  const eq = () => { const z = $('#tqpa'); if (z) z.textContent = tqEquiv(q); const m = $('#tqman'); if (m) m.style.display = q.mp === 'atm' ? 'none' : ''; const v = $('#tqev'); if (v) v.textContent = '×' + tqE(b).toFixed(2); };
  h.oninput = e => { if (pi) pi(e); const k = e.target.dataset.tq; if (!k || e.target.tagName === 'SELECT') return; q[k] = e.target.value; eq(); guardar(); lienzo(); };
  h.onchange = e => { if (pc) pc(e); const k = e.target.dataset.tq; if (!k) return; q[k] = e.target.value; eq(); guardar(); lienzo(); };
}
function hojaConexionTq(ref) {
  const [i, kk] = ref.split(':'), s = D.corr[+i], b = s && bl(kk === 'a' ? s.a : s.de); if (!b) return;
  const K = (t, k) => `${esc(t)} · K = <b>${k}</b>`;
  /* una descarga entra al tanque (K = 1); las entradas salen del tanque: la flecha debe ser coherente con el tipo elegido */
  const ERR_D = 'Error: «Descarga» no es válida aquí. La flecha de esta corriente sale del tanque; para una descarga debe ir en sentido contrario (entrando al tanque).';
  const ERR_E = 'Error: este tipo de entrada no es válido aquí. La flecha de esta corriente entra al tanque (descarga); para una entrada debe ir en sentido contrario (saliendo del tanque).';
  const err = m => { const z = $('#tqerr'); z.textContent = m; z.style.display = m ? '' : 'none'; if (m) aviso(m); };
  const caja = '<div class="mal" id="tqerr" style="display:none;margin:8px 0"></div>';
  if (kk === 'a') {
    hoja(`<h2>Conexión con ${esc(b.n)}</h2><label class="campo">Tipo de conexión<select data-tqs="1"><option value="__desc" selected>Descarga</option>${ENTR_TQ.map(o => `<option value="${esc(o)}">${esc(nomEntr(o))}</option>`).join('')}</select></label>${caja}<div class="info">La corriente «${esc(s.n)}» descarga dentro del tanque: Descarga · K = <b>1</b>. La pérdida de salida no depende de la forma de la conexión.</div><button class="btn" data-d="cerrar">Cerrar</button>`);
    $('#hoja').onchange = e => { if (e.target.dataset.tqs == null) return; if (e.target.value !== '__desc') { e.target.value = '__desc'; err(ERR_E); } else err(''); };
    return;
  }
  hoja(`<h2>Entrada desde ${esc(b.n)}</h2><label class="campo">Tipo de entrada<select data-tqs="1"><option value="">— elegir —</option>${ENTR_TQ.map(o => `<option value="${esc(o)}"${o === s.tqe ? ' selected' : ''}>${esc(nomEntr(o))}</option>`).join('')}<option value="__desc">Descarga</option></select></label>${caja}<div class="info" id="tqk">${s.tqe ? K(nomEntr(s.tqe), kEntr(s.tqe)) : 'Elige el tipo de entrada para ver su K.'}</div><button class="btn" data-d="cerrar">Cerrar</button>`);
  $('#hoja').onchange = e => {
    if (e.target.dataset.tqs == null) return;
    if (e.target.value === '__desc') { e.target.value = s.tqe || ''; return err(ERR_D); }
    err(''); s.tqe = e.target.value || undefined; R = null; guardar();
    $('#tqk').innerHTML = s.tqe ? K(nomEntr(s.tqe), kEntr(s.tqe)) : 'Elige el tipo de entrada para ver su K.'; lienzo();
  };
}
/* arrastres propios del tanque: puntito de conexión (se mueve por la pared) y botoncito del nivel del agua (aparece con doble clic) */
let tqArr = null;
document.addEventListener('pointerdown', e => {
  if (!e.target.closest) return;
  const hs = e.target.closest('[data-tqh]');
  if (hs) { const b = bl(+hs.closest('[data-b]').dataset.b); if (!b) return; e.preventDefault(); e.stopPropagation(); snap(); tqArr = { tipo: 'esc', b }; return; }
  const hn = e.target.closest('[data-nvh]');
  if (hn) { const b = bl(+hn.closest('[data-b]').dataset.b); if (!b) return; e.preventDefault(); e.stopPropagation(); tqArr = { tipo: 'niv', b }; return; }
  const dc = e.target.closest('#diag [data-tqc]');
  if (dc && !modo) { e.preventDefault(); e.stopPropagation(); tqArr = { tipo: 'dot', ref: dc.dataset.tqc, x: e.clientX, y: e.clientY, movio: false }; return; }
  if (tqNivAct && e.target.closest('#diag')) { tqNivAct = 0; setTimeout(lienzo, 0); }
}, true);
addEventListener('pointermove', e => {
  if (!tqArr) return;
  if (tqArr.tipo === 'niv') { const b = tqArr.b, p = enLienzo(e), by = P(b.x, b.y)[1]; tqDatos(b).niv = Math.max(.05, Math.min(.95, (by + tqH(b) - p.y) / (2 * tqH(b)))); return lienzo(); }
  if (tqArr.tipo === 'esc') { const b = tqArr.b, p = enLienzo(e), [bx, by] = P(b.x, b.y); tqDatos(b).esc = +Math.max(.5, Math.min(3, ((p.x - bx) / TQ_W + (p.y - by) / TQ_H) / 2)).toFixed(2); return lienzo(); }
  if (!tqArr.movio && Math.hypot(e.clientX - tqArr.x, e.clientY - tqArr.y) < 5) return;
  const [i, kk] = tqArr.ref.split(':'), s = D.corr[+i], b = s && bl(kk === 'a' ? s.a : s.de); if (!b) return;
  if (!tqArr.movio) { tqArr.movio = true; snap(); tqArr.L = tqPuerto(b, (s.tqp && s.tqp[kk]) || [0, 0]).L; }
  const p = enLienzo(e); puntoTq(s, kk, b, [p.x, p.y]);
  /* si el punto pasa a otro lado del tanque, la flecha de la corriente lo acompaña */
  const L = tqPuerto(b, s.tqp[kk]).L; if (L !== tqArr.L) { tqArr.L = L; if (!(s.de && s.a)) colocarTq(s, b, kk); }
  lienzo();
});
const finTq = () => { if (!tqArr) return; const a = tqArr; tqArr = null; if (a.tipo === 'niv' || a.tipo === 'esc' || a.movio) { guardar(); return lienzo(); } hojaConexionTq(a.ref); };
addEventListener('pointerup', finTq); addEventListener('pointercancel', () => { tqArr = null; });
const esCodoE = n => /^Codo/.test(n);
/* nombre con numeración propia: Tubería 1, Tubería 2…; Codo 1 de 90°, Codo 2 de 90°, Codo 1 de 45°…; otros equipos: nombre (1), (2)… */
const fmtNombre = (nom, k) => esTubo(nom) ? `Tubería ${k}` : /^Codo de /.test(nom) ? nom.replace(/^Codo de /, `Codo ${k} de `) : `${nom} (${k})`;
function migraNombres() {
  if (!D || !D.bloques) return;
  const viejo = b => b.eq && EQ[b.eq] && new RegExp('^' + EQ[b.eq].n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\d+$').test(b.n || '');
  D.bloques.filter(viejo).sort((p, q) => p.id - q.id).forEach(b => { b.n = nombreNuevo(b.eq); });
}
function nombreNuevo(nom) {
  const re = new RegExp('^' + fmtNombre(nom, '@@').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace('@@', '(\\d+)') + '$');
  let m = 0; D.bloques.forEach(z => { const r = re.exec(z.n || ''); if (r && +r[1] > m) m = +r[1]; });
  return fmtNombre(nom, m + 1);
}
const esBomba = n => catEq[n] === 'bomb';
const esAcc = n => (['valv', 'codo', 'bomb'].includes(catEq[n]) || /^(Entrada|Orificio)/.test(n)) && !esCodoE(n);
const tuboB = b => !!(b.eq && esTubo(b.eq));
/* medio ancho y medio alto del bloque en pantalla: el tubo es largo y delgado */
const semi = b => tuboB(b) ? [(b.len || 160) / 2, 16] : tanqueB(b) ? [tqW(b), tqH(b)] : [28, 28];
const inv = (X, Y) => ancho() ? [Y, X / 1.5] : [X, Y];
const rad = t => (t.ang || 0) * Math.PI / 180;
const dirT = t => [Math.cos(rad(t)), Math.sin(rad(t))];
/* del eje del tubo (u a lo largo, v a lo ancho) a la pantalla y al revés */
const pAbs = (t, u, v = 0) => { const [X, Y] = P(t.x, t.y), [c, s] = dirT(t); return [X + u * c - v * s, Y + u * s + v * c]; };
const pLoc = (t, p) => { const [X, Y] = P(t.x, t.y), [c, s] = dirT(t), a = p.x - X, b = p.y - Y; return [a * c + b * s, -a * s + b * c]; };
const finTubo = (t, ext) => pAbs(t, ext === 'r' ? semi(t)[0] : -semi(t)[0], 0);
const limDx = (t, a) => { const m = semi(t)[0] - 16; return Math.max(-m, Math.min(m, a.dx || 0)); };
/* los accesorios enganchados siguen al tubo: los deslizantes guardan su posición a lo largo (dx); los codos, la punta (ext) */
function sincAcc() {
  D.bloques.forEach(a => {
    if (!a.en) return;
    const t = bl(a.en); if (!t || !tuboB(t)) { delete a.en; delete a.dx; delete a.ext; return; }
    let X, Y;
    if (a.ext) { [X, Y] = finTubo(t, a.ext); if (a.en2) { const t2 = bl(a.en2); if (!t2 || !tuboB(t2) || Math.hypot(finTubo(t2, a.ext2)[0] - X, finTubo(t2, a.ext2)[1] - Y) > 14) { delete a.en2; delete a.ext2; } } } else { a.dx = limDx(t, a); [X, Y] = pAbs(t, a.dx, 0); }
    [a.x, a.y] = inv(X, Y).map(Math.round);
  });
}
const tuboBajo = p => D.bloques.find(t => tuboB(t) && !t.en && (([u, v]) => Math.abs(u) <= semi(t)[0] && Math.abs(v) <= 40)(pLoc(t, p)));
/* punta de tubo libre más cercana al punto (para colocar o mover codos) */
const puntaCerca = (p, excl) => {
  for (const t of D.bloques) {
    if (!tuboB(t) || t.en) continue;
    for (const ext of ['l', 'r']) { const e = finTubo(t, ext); if (Math.hypot(p.x - e[0], p.y - e[1]) < 50 && !ocupada(t, ext, excl)) return { t, ext }; }
  }
  return null;
};
const salida = (t, ext) => { const [c, s] = dirT(t); return ext === 'r' ? [c, s] : [-c, -s]; };
const ocupada = (t, ext, excl) => D.bloques.some(a => a.id !== excl && ((a.en === t.id && a.ext === ext) || (a.en2 === t.id && a.ext2 === ext)));
/* tubos unidos entre sí por codos: se mueven juntos */
const grupoUnido = t => {
  const set = new Set([t]); let ch = true;
  while (ch) { ch = false; D.bloques.forEach(a => { if (a.en2) { const A = bl(a.en), B = bl(a.en2); if (A && B && set.has(A) !== set.has(B)) { set.add(A); set.add(B); ch = true; } } }); }
  return set;
};
/* tuberías unidas por codos = un solo tramo: sus corrientes solo se conectan en los extremos.
   La tubería de id menor representa al tramo en los balances */
const repTramo = id => {
  const b = bl(id); if (!b || !tuboB(b) || b.en) return id;
  let m = id; grupoUnido(b).forEach(g => { if (g.id < m) m = g.id; }); return m;
};
const intermedia = b => tuboB(b) && !b.en && repTramo(b.id) !== b.id;
/* resuelve con cada tramo como un solo bloque: las corrientes pasan a apuntar a su tubería representante */
function conTramos(f) {
  if (!D.bloques.some(intermedia)) return f();
  const corr = D.corr, bloques = D.bloques, ener = D.ener, rep = new Map(bloques.map(b => [b.id, repTramo(b.id)]));
  const r = id => rep.get(id) ?? id;
  try {
    D.corr = corr.map(c => ({ ...c, a: r(c.a), de: r(c.de) }));
    D.ener = ener.map(e => ({ ...e, b: r(e.b) }));
    D.bloques = bloques.filter(b => r(b.id) === b.id);
    return f();
  } finally { D.corr = corr; D.bloques = bloques; D.ener = ener; }
}
/* accesorios enganchados a una tubería. Un codo entre dos tubos se cuenta una sola vez:
   lo lleva la tubería más delgada (si tienen el mismo diámetro, la primera que se unió al codo) */
const accDe = t => D.bloques.filter(a => {
  if (!a.en || !a.eq || tuboB(a)) return false;
  if (!a.en2) return a.en === t.id;
  if (a.en !== t.id && a.en2 !== t.id) return false;
  const o = bl(a.en === t.id ? a.en2 : a.en); if (!o || !window.Tuberias) return a.en === t.id;
  const dm = z => { const v = Tuberias.diametro(z); return isFinite(v) ? v : 1e9; }, d1 = dm(t), d2 = dm(o);
  return d1 < d2 - 1e-9 || (Math.abs(d1 - d2) <= 1e-9 && a.en === t.id);
}).map(a => ({ id: a.id, n: a.n, eq: a.eq, bomba: esBomba(a.eq) })).concat(accTanques(t));
/* tanques unidos por una corriente al tramo: sale del tanque = conexión del fondo; llega al tanque = salida (K = 1) */
function accTanques(t) {
  const rp = repTramo(t.id), dentro = id => !!id && repTramo(id) === rp, r = [];
  D.corr.forEach(c => {
    const de = bl(c.de), a = bl(c.a);
    if (de && tanqueB(de) && dentro(c.a) && c.tqe) r.push({ n: `Entrada desde ${de.n}`, eq: c.tqe });
    if (a && tanqueB(a) && dentro(c.de)) r.push({ n: `Salida hacia ${a.n}`, eq: 'Salida a tanque' });
  });
  return r;
}
/* flujo másico (kg/h) que recorre el tramo: el de su corriente de entrada ya resuelta (simula si hace falta) */
function flujoTramo(t, simula = true) {
  if (!R && simula) simular();
  if (!R) return null;
  const rp = repTramo(t.id), dentro = id => !!id && repTramo(id) === rp;
  const i = D.corr.findIndex(c => dentro(c.a) && !dentro(c.de));
  return i < 0 || !R[i] || !isFinite(R[i].F) ? null : R[i].F / 1000;
}
/* presión absoluta (atm) del tanque, o null si no está escrita */
function tqAtm(t) {
  const q = tqDatos(t); if (q.mp === 'atm') return 1;
  const v = parseFloat(String(q.P).replace(',', '.')); if (!isFinite(v)) return null;
  return (v * FPA[q.uP] + (q.tp === 'man' ? 101325 : 0)) / 101325;
}
/* datos que necesita la bomba para la ecuación de energía de su tramo (los extremos del tramo: tanque o corriente) */
function ctxBomba(b) {
  const host = b.en ? bl(b.en) : null;
  const c = { host: null, tubos: [], bombasTramo: [], ctxDe: p => ctxTubo(p), bombas: () => D.bloques.filter(a => a.eq && esBomba(a.eq)),
    unidadesW: () => unidades('Q'), convW: (v, u, i) => conv(v, 'Q', u, i), redibujar: () => lienzo() };
  if (!host || !tuboB(host)) { c.bombasTramo = [b]; return c; }
  c.host = host;
  const rp = repTramo(host.id), dentro = id => !!id && repTramo(id) === rp;
  c.tubos = [...grupoUnido(host)].filter(tuboB);
  c.bombasTramo = D.bloques.filter(a => a.eq && esBomba(a.eq) && a.en && dentro(a.en));
  const cIn = D.corr.find(s => dentro(s.a) && !dentro(s.de)), cOut = D.corr.find(s => dentro(s.de) && !dentro(s.a));
  const pCor = s => vacio(s.p) || !isFinite(num(s.p)) ? null : num(s.p);
  const tIn = cIn && tanqueB(bl(cIn.de)), tOut = cOut && tanqueB(bl(cOut.a));
  c.pin = cIn ? (tIn ? tqAtm(bl(cIn.de)) : pCor(cIn)) : null;
  c.pout = cOut ? (tOut ? tqAtm(bl(cOut.a)) : pCor(cOut)) : null;
  c.v0in = !!tIn; c.v0out = !!tOut;
  c.tuboIn = cIn && tuboB(bl(cIn.a)) ? bl(cIn.a) : host; c.tuboOut = cOut && tuboB(bl(cOut.de)) ? bl(cOut.de) : host;
  return c;
}
/* línea "rótulo valor": si el usuario escribió el valor, va en azul; lo calculado queda en negro */
const txtDato = z => typeof z === 'string' ? esc(z) : esc(z.a) + ' ' + (z.d ? `<tspan class="dato">${esc(z.v)}</tspan>` : esc(z.v));
const ctxTubo = t => ({
  accs: () => accDe(t), tubos: () => D.bloques.filter(tuboB), bombaTxt: id => { const a = bl(id); return a && window.Tuberias ? Tuberias.bombaTxt(a, ctxBomba(a)) : ''; }, caudal: () => flujoTramo(t, true), caudalR: () => flujoTramo(t, false), tramo: () => grupoUnido(t).size,
  unidades: () => unidades('V'), conv: (v, u, i) => conv(v, 'V', u, i), unidadesP: () => unidades('p'), convP: (v, u, i) => conv(v, 'p', u, i), redibujar: () => lienzo(), infoSistema: () => panelSistema(t), sisCambio: el => sisCambio(t, el), verSec: k => verSeccion(k)
});
/* ---------- sistema de tuberías: altura entre entrada y salida e información general (real e ideal) ---------- */
const UALT = { m: 1, cm: .01, mm: .001, ft: .3048, in: .0254 };
/* tuberías del mismo sistema: las unidas con codos y las que siguen en serie por una corriente entre dos tuberías */
function sistemaTubos(t) {
  const set = new Set(grupoUnido(t)); let ch = true;
  while (ch) {
    ch = false;
    D.corr.forEach(c => {
      const A = bl(c.a), B = bl(c.de);
      if (A && B && tuboB(A) && tuboB(B) && !A.en && !B.en && set.has(A) !== set.has(B)) { grupoUnido(set.has(A) ? B : A).forEach(g => set.add(g)); ch = true; }
    });
  }
  return [...set].filter(g => tuboB(g)).sort((p, q) => p.id - q.id);
}
/* altura con signo: positiva = la salida queda más arriba (el fluido sube), negativa = más abajo (el fluido baja) */
const altM = a => { const v = num(a && !vacio(a.v) ? String(a.v).replace('−', '-') : ''); return a && !vacio(a.v) && isFinite(v) ? v * (UALT[a.u] || 1) : null; };
/* archivos anteriores guardaban el sentido aparte (alt.dir): se pasa al signo del número */
function migraAlt(rep) {
  const a = rep && rep.alt; if (!a || !a.dir) return;
  const n = num(String(a.v).replace('−', '-'));
  if (!vacio(a.v) && isFinite(n)) a.v = String(a.dir === 'down' ? -Math.abs(n) : Math.abs(n));
  delete a.dir;
}
/* punto de la superficie libre del líquido de un tanque (coordenadas del lienzo); lado: +1 pared derecha, −1 izquierda */
const supTq = (tq, lado) => { const [bx, by] = P(tq.x, tq.y), H = tqH(tq); return [bx + lado * tqW(tq), by + Math.round(H - 2 * H * tqDatos(tq).niv)]; };
function ctxSistema(t) {
  const tubes = sistemaTubos(t), ids = new Set(tubes.map(x => x.id)), dentro = id => !!id && ids.has(id), rep = tubes[0];
  const cIn = D.corr.find(s => dentro(s.a) && !dentro(s.de)), cOut = D.corr.find(s => dentro(s.de) && !dentro(s.a));
  const bIn = cIn && bl(cIn.de), bOut = cOut && bl(cOut.a), tIn = !!(bIn && tanqueB(bIn)), tOut = !!(bOut && tanqueB(bOut));
  const pCor = s => vacio(s.p) || !isFinite(num(s.p)) ? null : num(s.p);
  const tuboIn = cIn && tuboB(bl(cIn.a)) ? bl(cIn.a) : tubes[0], tuboOut = cOut && tuboB(bl(cOut.de)) ? bl(cOut.de) : tubes[tubes.length - 1];
  const eI = finTubo(tuboIn, 'l'), eO = finTubo(tuboOut, 'r');
  const A = tIn ? supTq(bIn, P(bIn.x, bIn.y)[0] <= eO[0] ? 1 : -1) : eI, B = tOut ? supTq(bOut, P(bOut.x, bOut.y)[0] >= eI[0] ? -1 : 1) : eO;
  migraAlt(rep); const alt = rep.alt || {}, hm = altM(alt), geoDir = B[1] >= A[1] ? 'down' : 'up';
  return { tubos: tubes.map(b => ({ b, ctx: ctxTubo(b) })), tubes, ids, rep, cIn, cOut, bIn, bOut, tIn, tOut, tuboIn, tuboOut,
    pin: cIn ? (tIn ? tqAtm(bIn) : pCor(cIn)) : null, pout: cOut ? (tOut ? tqAtm(bOut) : pCor(cOut)) : null, v0in: tIn, v0out: tOut,
    dzSis: hm, A, B, geoDir, alt };
}
/* línea segmentada con la altura de cada sistema (entre superficies libres del líquido, o entre la entrada y la salida de la tubería) */
function dibujaAlturas() {
  let svg = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const vistos = new Set();
  D.bloques.forEach(t => {
    if (!tuboB(t) || t.en || vistos.has(t.id)) return;
    const tubes = sistemaTubos(t); tubes.forEach(x => vistos.add(x.id));
    if ((tubes[0].alt || {}).ver === false) return;
    const c = ctxSistema(t), [xA, yA] = c.A, [xB, yB] = c.B, s = xA <= xB ? 1 : -1, xm = Math.round(xA + s * 70);
    const txt = altM(c.alt) == null ? 'Altura = ?' : `Altura = ${c.alt.v} ${c.alt.u || 'm'}`;
    const ya = Math.min(yA, yB), yb = Math.max(yA, yB), dy = yb - ya, ym = (ya + yb) / 2, w = 34 + 9 * txt.length;
    const ln = (a, b, y) => `<path d="M${Math.round(a)} ${Math.round(y)}H${Math.round(b)}" style="fill:none;stroke:#1565c0;stroke-width:1.6;stroke-dasharray:2 5;stroke-linecap:round;pointer-events:none"/>`;
    const fl = dy > 10 ? `<path d="M${xm} ${ya + 1}V${yb - 1}M${xm - 4} ${ya + 8}L${xm} ${ya + 1}L${xm + 4} ${ya + 8}M${xm - 4} ${yb - 8}L${xm} ${yb - 1}L${xm + 4} ${yb - 8}" style="fill:none;stroke:#1565c0;stroke-width:1.8;pointer-events:none"/>` : '';
    const tx = xm + s * 10, ty = dy > 26 ? ym + 5 : ya - 8;
    svg += `<g data-alt="${tubes[0].id}" style="cursor:pointer"><title>Doble clic para escribir la altura</title>${ln(xA, xm + s * 100, yA)}${ln(xm - s * 30, xB, yB)}${fl}<rect x="${s > 0 ? xm - 14 : xm - w + 14}" y="${Math.min(ya - 22, ym - 14)}" width="${w}" height="${Math.max(dy + 30, 40)}" fill="transparent"/><text x="${tx}" y="${ty}" text-anchor="${s > 0 ? 'start' : 'end'}" style="font-size:15px;pointer-events:none">${altM(c.alt) == null ? esc(txt) : `Altura = <tspan class="dato">${esc(c.alt.v + ' ' + (c.alt.u || 'm'))}</tspan>`}</text></g>`;
    x0 = Math.min(x0, xA, xB, xm - w) - 20; x1 = Math.max(x1, xA, xB, xm + w) + 20; y0 = Math.min(y0, ya - 30); y1 = Math.max(y1, yb + 20);
  });
  return { svg, x0, y0, x1, y1 };
}
let altT = { k: 0, t: 0 };
function hojaAltura(id) {
  const rep = bl(id); if (!rep) return;
  migraAlt(rep);
  const alt = rep.alt = Object.assign({ v: '', u: 'm' }, rep.alt || {}), c = ctxSistema(rep);
  const de = c.tIn ? `la superficie libre del líquido de «${esc(c.bIn.n)}»` : `la entrada de «${esc(c.tuboIn.n)}»`, a = c.tOut ? `la superficie libre del líquido de «${esc(c.bOut.n)}»` : `la salida de «${esc(c.tuboOut.n)}»`;
  const sentido = () => { const n = altM(alt); return n == null ? '' : n > 0 ? '↑ La salida queda más arriba: el fluido sube.' : n < 0 ? '↓ La salida queda más abajo: el fluido baja.' : 'Sin diferencia de altura.'; };
  hoja(`<h2>Altura del sistema</h2><div class="info">Diferencia de altura entre ${de} y ${a}. Número positivo: la salida está más arriba (el fluido sube). Número negativo: más abajo (el fluido baja). Ej.: 5 sube, −5 baja.</div>
  <label class="campo">Altura<span style="white-space:nowrap"><input data-ah="v" inputmode="text" autocomplete="off" value="${esc(alt.v)}" placeholder="Ej. 5 o -5" style="width:100px"> <select data-ah="u" style="width:80px">${Object.keys(UALT).map(u => `<option${u === (alt.u || 'm') ? ' selected' : ''}>${u}</option>`).join('')}</select></span></label>
  <small id="ahdir">${sentido()}</small>
  <label style="display:block;margin:8px 0"><input type="checkbox" data-ah="ver"${alt.ver === false ? '' : ' checked'}> Mostrar la línea de altura en el diagrama</label>
  <button class="btn" data-d="cerrar">Cerrar</button>`);
  const h = $('#hoja');
  h.oninput = e => { if (e.target.dataset.ah !== 'v') return; alt.v = e.target.value; guardar(); lienzo(); const d = $('#ahdir'); if (d) d.textContent = sentido(); };
  h.onchange = e => { const k = e.target.dataset.ah; if (!k || k === 'v') return; if (k === 'ver') alt.ver = e.target.checked; else alt[k] = e.target.value; guardar(); lienzo(); const d = $('#ahdir'); if (d) d.textContent = sentido(); };
}
let sisId = 0, sisModo = 'real', sisUP = '';
function hojaSistema(t) {
  if (!window.Tuberias || !Tuberias.sistema) return hoja('<div class="mal">Falta tuberias.js actualizado.</div>');
  const err = R ? '' : simular(), c = ctxSistema(t), o = Tuberias.sistema(c); sisId = c.rep.id;
  const nf = v => v == null || !isFinite(v) ? '?' : String(+(+v).toPrecision(5)), fila = (a, v) => `<tr><td>${a}</td><td><b>${v}</b></td></tr>`;
  const lp = unidades('p'), uP = lp.includes(sisUP) ? sisUP : lp.includes('kPa') ? 'kPa' : lp[0], pr = Pa => nf(+conv(Pa / 101325, 'p', uP, 1)) + ' ' + uP;
  const lq = unidades('Q'), uW = lq.includes('kW') ? 'kW' : lq.includes('hp') ? 'hp' : lq[0], pw = W => nf(+conv(W * 3.6, 'Q', uW, 1)) + ' ' + uW;
  const lv = unidades('V')[0], de = c.tIn ? `superficie de «${esc(c.bIn.n)}»` : `entrada de «${esc(c.tuboIn.n)}»`, a = c.tOut ? `superficie de «${esc(c.bOut.n)}»` : `salida de «${esc(c.tuboOut.n)}»`;
  const cab = `<div class="seg">${[['real', 'Real'], ['ideal', 'Ideal'], ['ambos', 'Real e ideal']].map(([k, n]) => `<button data-d="sismod" data-o="${k}" class="${sisModo === k ? 'on' : ''}">${n}</button>`).join('')}</div>
    <label class="campo">Unidad de presión<select data-su="1" style="width:100px">${lp.map(u => `<option${u === uP ? ' selected' : ''}>${u}</option>`).join('')}</select></label>`;
  let cuerpo = '';
  if (!o.ok) cuerpo = `<div class="mal">${[err, ...o.notas].filter(Boolean).map(esc).join('<br>') || 'Faltan datos.'}</div>`;
  else {
    const sist = `<div class="card"><h3>Sistema</h3><table>${fila('Tuberías incluidas', c.tubes.map(x => esc(x.n)).join(', '))}${fila('Entre', `${de} y ${a}`)}${fila('Caudal', nf(+conv(o.Qh, 'V', lv, 1)) + ' ' + lv)}${fila('Densidad ρ · peso específico γ', nf(o.rho) + ' kg/m³ · ' + nf(o.gam) + ' N/m³')}${fila('Altura Δz (salida − entrada)', nf(o.dz) + ' m' + (o.dzSis ? '' : ' <small>(suma de los Δz de las tuberías)</small>'))}</table><button class="btn" data-d="altura" data-o="${c.rep.id}">${o.dzSis ? 'Cambiar la altura' : 'Escribir la altura'}</button></div>`;
    const base = `${fila('Presión ΔP/γ', nf(o.hp) + ' m')}${fila('Elevación Δz', nf(o.dz) + ' m')}${fila('Velocidad Δ(v²/2g)', nf(o.hv) + ' m')}`;
    const ideal = `<div class="card"><h3>Ideal (Bernoulli, sin fricción ni accesorios)</h3><table>${base}${fila('Carga ideal necesaria', nf(o.Hideal) + ' m')}${o.Hideal > 0 ? fila('Potencia hidráulica ideal (γ·Q·H)', pw(o.gam * o.Qh / 3600 * o.Hideal)) : ''}${c.tIn && o.vTor != null && isFinite(Tuberias.diametro(c.tuboOut)) ? fila('Velocidad ideal de salida (Torricelli)', nf(o.vTor) + ' m/s') + fila('Caudal ideal de descarga', nf(+conv(o.vTor * Math.PI * Tuberias.diametro(c.tuboOut) ** 2 / 4 * 3600, 'V', lv, 1)) + ' ' + lv) : ''}</table>${o.Hideal < 0 ? '<small>Carga negativa: sin pérdidas sobraría energía; el fluido llegaría a la salida con ese exceso.</small>' : ''}</div>`;
    const real = `<div class="card"><h3>Real (con fricción y accesorios)</h3><table>${base}${fila('Pérdida por fricción hf', nf(o.hf) + ' m')}${fila('Pérdida por accesorios hm', nf(o.hm) + ' m')}${fila('Pérdida total hL', nf(o.hL) + ' m')}${fila('Carga necesaria del sistema', nf(o.Hreq) + ' m')}${fila('Caída de presión por pérdidas', pr(o.dPL))}${fila('Caída de presión por altura (γ·Δz)', pr(o.dPz))}${fila('Caída de presión total (pérdidas + altura)', pr(o.dPtot))}${o.Hreq > 0 ? fila('Potencia hidráulica necesaria (γ·Q·H)', pw(o.gam * o.Qh / 3600 * o.Hreq)) : ''}</table>${o.Hreq < 0 ? '<small>Carga negativa: sobra energía con este caudal; hay que estrangular (válvula) o el caudal real sería mayor.</small>' : ''}
      <div class="scroll"><table><tr><th>Tubería</th><th>v (m/s)</th><th>Re</th><th>f</th><th>hf (m)</th><th>hm (m)</th></tr>${o.tubos.map(x => `<tr><td>${esc(x.n)}</td><td>${nf(x.V)}</td><td>${Math.round(x.Re)}</td><td>${nf(x.f)}</td><td>${nf(x.hf)}</td><td>${nf(x.hm)}</td></tr>`).join('')}</table></div></div>`;
    const bs = D.bloques.filter(p => p.eq && esBomba(p.eq) && p.en && c.ids.has(p.en)).map(p => { const r = Tuberias.resultadoBomba(p, ctxBomba(p)); return fila(esc(p.n) + (r.s > 0 ? ' · hA' : ' · hR'), r.mag == null ? '?' : nf(r.mag) + ' m' + (r.Pe == null ? '' : ' · ' + pw(r.Pe))); }).join('');
    cuerpo = sist + (sisModo !== 'ideal' ? real : '') + (sisModo !== 'real' ? ideal : '') + (bs ? `<div class="card"><h3>Bombas del sistema</h3><table>${bs}</table></div>` : '') + o.notas.map(n => `<small>${esc(n)}</small>`).join('<br>');
  }
  hoja(`<h2>Información general del sistema</h2>${cab}${cuerpo}<label style="display:block;margin:8px 0"><input type="checkbox" data-sv="1"${(c.rep.alt || {}).ver === false ? '' : ' checked'}> Mostrar la línea de altura en el diagrama</label><button class="btn" data-d="cerrar">Cerrar</button>`);
  const h = $('#hoja'); h.oninput = null;
  h.onchange = e => {
    if (e.target.dataset.su != null) { sisUP = e.target.value; hojaSistema(c.rep); }
    if (e.target.dataset.sv != null) { c.rep.alt = Object.assign({ v: '', u: 'm' }, c.rep.alt || {}); c.rep.alt.ver = e.target.checked; guardar(); lienzo(); }
  };
}
/* ---------- información del sistema (real, ideal o ambos): se elige en el formulario de cualquier tubería del sistema ---------- */
/* [clave, nombre en la lista, nombre corto en el cuadrito] */
const INFO_SIS = [['Q', 'Caudal', 'Caudal'], ['rho', 'Densidad ρ', 'ρ'], ['gam', 'Peso específico γ', 'γ'], ['dz', 'Altura Δz', 'Δz'], ['hp', 'Presión ΔP/γ', 'ΔP/γ'], ['hv', 'Velocidad Δ(v²/2g)', 'Δ(v²/2g)'],
  ['hf', 'Pérdida por fricción hf', 'hf'], ['hm', 'Pérdida por accesorios hm', 'hm'], ['hL', 'Pérdida total hL', 'hL'], ['H', 'Carga necesaria H', 'Carga H'],
  ['dPL', 'Caída de presión por pérdidas', 'ΔP pérdidas'], ['dPz', 'Caída de presión por altura', 'ΔP altura'], ['dPt', 'Caída de presión total', 'ΔP total'], ['W', 'Potencia hidráulica', 'Potencia'], ['vTor', 'Velocidad de salida (Torricelli)', 'v Torricelli']];
function infoCajas(c, alt) {
  const modo = alt.modo, sel = alt.info || []; if (!modo) return [];
  let o = null; try { o = window.Tuberias && Tuberias.sistema ? Tuberias.sistema(c) : null; } catch (e) { o = null; }
  const ok = !!(o && o.ok), nf = v => v == null || !isFinite(v) ? '?' : String(+(+v).toPrecision(5));
  const lp = unidades('p'), uP = lp.includes(sisUP) ? sisUP : lp.includes('kPa') ? 'kPa' : lp[0], pr = Pa => nf(+conv(Pa / 101325, 'p', uP, 1)) + ' ' + uP;
  const lq = unidades('Q'), uW = lq.includes('kW') ? 'kW' : lq.includes('hp') ? 'hp' : lq[0], pw = W => nf(+conv(W * 3.6, 'Q', uW, 1)) + ' ' + uW, lv = unidades('V')[0];
  const m = v => nf(v) + ' m', cero = '0 m', no = '—';
  /* cada dato: [valor ideal, valor real]; el ideal no tiene fricción ni accesorios */
  const V = !ok ? {} : {
    Q: [nf(+conv(o.Qh, 'V', lv, 1)) + ' ' + lv, null], rho: [nf(o.rho) + ' kg/m³', null], gam: [nf(o.gam) + ' N/m³', null], dz: [m(o.dz), null], hp: [m(o.hp), null], hv: [m(o.hv), null],
    hf: [cero, m(o.hf)], hm: [cero, m(o.hm)], hL: [cero, m(o.hL)], H: [m(o.Hideal), m(o.Hreq)],
    dPL: ['0 ' + uP, pr(o.dPL)], dPz: [pr(o.dPz), null], dPt: [pr(o.dPz), pr(o.dPtot)],
    W: [o.Hideal > 0 ? pw(o.gam * o.Qh / 3600 * o.Hideal) : no, o.Hreq > 0 ? pw(o.gam * o.Qh / 3600 * o.Hreq) : no], vTor: [o.vTor != null ? nf(o.vTor) + ' m/s' : no, no]
  };
  const filas = INFO_SIS.filter(x => sel.includes(x[0])).map(([k, , n]) => { const v = V[k] || ['?', '?']; return [n, v[0], v[1] == null ? v[0] : v[1]]; });
  const cajas = [];
  if (filas.length) {
    if (modo === 'ambos') cajas.push({ t: 'Sistema', cab: ['', 'Ideal', 'Real'], f: filas });
    else cajas.push({ t: modo === 'ideal' ? 'Sistema ideal' : 'Sistema real', f: filas.map(([n, i, r]) => [n, modo === 'ideal' ? i : r]) });
  }
  if (sel.includes('bomba') && modo !== 'ideal' && window.Tuberias && Tuberias.resultadoBomba) D.bloques.filter(p => p.eq && esBomba(p.eq) && p.en && c.ids.has(p.en)).forEach(p => {
    let r = null; try { r = Tuberias.resultadoBomba(p, ctxBomba(p)); } catch (e) {}
    cajas.push({ t: p.n, f: [[r && r.s > 0 ? 'hA' : r ? 'hR' : 'hA / hR', r && r.mag != null ? nf(r.mag) + ' m' : '?'], ['Potencia', r && r.Pe != null ? pw(r.Pe) : '?']] });
  });
  return cajas;
}
function dibujaInfoSis() {
  let svg = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const vistos = new Set();
  D.bloques.forEach(t => {
    if (!tuboB(t) || t.en || vistos.has(t.id)) return;
    const tubes = sistemaTubos(t); tubes.forEach(x => vistos.add(x.id));
    const alt = tubes[0].alt || {}; if (!alt.modo || !(alt.info || []).length) return;
    const c = ctxSistema(t), cajas = infoCajas(c, alt); if (!cajas.length) return;
    const RH = 26; let xl = 1e9, TWmax = 236;
    cajas.forEach(k => { if (k.cab) TWmax = 350; });
    D.bloques.forEach(b => { const bx = P(b.x, b.y)[0]; xl = Math.min(xl, bx - (tanqueB(b) ? tqW(b) + 90 : tuboB(b) ? semi(b)[0] + 40 : 110)); });
    const X = Math.round(xl - TWmax - 30); let Y = Math.round(Math.min(c.A[1], c.B[1]) - 10);
    /* estilos en línea para que se vea igual en modo día y noche */
    const fr = (x, y, w, h, fill, stroke, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${fill};stroke:${stroke || 'none'};stroke-width:${sw || 0}"/>`;
    const ln = (xa, ya, xb, yb, col) => `<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}" style="stroke:${col};stroke-width:1;fill:none"/>`;
    const tx = (x, y, txt, fill, w, anc) => `<text x="${x}" y="${y}"${anc ? ' text-anchor="end"' : ''} style="fill:${fill};stroke:none;font-size:15px;font-weight:${w}">${esc(txt)}</text>`;
    cajas.forEach(({ t: titulo, cab, f }, idx) => {
      const [ox, oy] = (alt.ipos || {})[idx] || [0, 0];
      const TW = cab ? 350 : 236, C1 = cab ? 130 : 112, rows = cab ? [cab, ...f] : f, n = rows.length, H = RH * (n + 1);
      const xm = Math.round(X + C1 + (TW - C1) / 2), cols = cab ? [xm - 8, X + TW - 8] : [X + TW - 8], GR = '#6f97c9';
      let g = fr(X, Y, TW, H, '#fff') + fr(X, Y, TW, RH, '#1565c0') + tx(X + 8, Y + 18, titulo, '#fff', 700);
      rows.forEach((r, j) => { g += fr(X, Y + RH * (j + 1), TW, RH, cab && !j ? '#bcd6f2' : j % 2 ? '#e8f1fb' : '#fff'); });
      for (let m = 1; m <= n; m++) g += ln(X, Y + RH * m, X + TW, Y + RH * m, GR);
      g += ln(X + C1, Y + RH, X + C1, Y + H, GR) + (cab ? ln(xm, Y + RH, xm, Y + H, GR) : '');
      rows.forEach((r, j) => {
        const yy = Y + RH * (j + 1) + 18, cabRow = cab && !j;
        g += tx(X + 8, yy, r[0], '#0d1b2a', cabRow ? 700 : 500) + r.slice(1).map((v, q) => tx(cols[q], yy, v, '#0d1b2a', cabRow ? 700 : 600, true)).join('');
      });
      g += fr(X, Y, TW, H, 'none', '#1565c0', 2);
      svg += `<g data-info="${tubes[0].id}" data-k="${idx}" style="cursor:move" transform="translate(${ox} ${oy})"><title>Arrastra para mover · doble clic para cambiar lo que se muestra</title>${g}</g>`;
      x0 = Math.min(x0, X - 20 + ox); x1 = Math.max(x1, X + TW + 20 + ox); y0 = Math.min(y0, Y - 10 + oy); y1 = Math.max(y1, Y + H + 10 + oy);
      Y += H + 18;
    });
  });
  return { svg, x0, y0, x1, y1 };
}
let infT = { k: 0, t: 0 };
/* panel que va a la derecha de «Mostrar de la tubería» en el formulario de cualquier tubería del sistema */
function panelSistema(t) {
  const c = ctxSistema(t), alt = c.rep.alt || {}, modo = alt.modo || '', sel = alt.info || [];
  const hayBomba = D.bloques.some(p => p.eq && esBomba(p.eq) && p.en && c.ids.has(p.en));
  const nota = { real: 'Real: con fricción y accesorios.', ideal: 'Ideal: sin fricción ni accesorios (Bernoulli).', ambos: 'Dos columnas: ideal (sin pérdidas) y real (con pérdidas).' }[modo] || '';
  return `<h3>Mostrar información del sistema</h3><small>Incluye: ${c.tubes.map(x => esc(x.n)).join(', ')}.</small>
    <label class="campo">Sistema<select data-sis="modo"><option value="">No mostrar</option>${[['real', 'Real'], ['ideal', 'Ideal'], ['ambos', 'Real e ideal']].map(([k, n]) => `<option value="${k}"${modo === k ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    ${modo ? `<small>${nota}</small><table>${[...INFO_SIS, ...(hayBomba && modo !== 'ideal' ? [['bomba', 'Bombas (hA y potencia)']] : [])].map(([k, n]) => `<tr><td><label><input type="checkbox" data-sis="${k}"${sel.includes(k) ? ' checked' : ''}> ${n}</label></td></tr>`).join('')}</table>` : ''}`;
}
function sisCambio(t, el) {
  const rep = ctxSistema(t).rep; rep.alt = Object.assign({ v: '', u: 'm' }, rep.alt || {});
  const k = el.dataset.sis;
  if (k === 'modo') { rep.alt.modo = el.value; if (el.value && !(rep.alt.info || []).length) rep.alt.info = ['Q', 'H', 'dPt', 'W']; }
  else { const z = new Set(rep.alt.info || []); if (el.checked) z.add(k); else z.delete(k); rep.alt.info = [...z]; }
  if (!R) simular();
  guardar(); lienzo();
}
/* un codo soltado entre dos tubos los une: cada tubo se alarga o acorta hasta el vértice donde se cruzan sus ejes.
   Devuelve null (no hay dos tubos cerca), 'ok' o el texto de por qué no se puede */
function unirCodo(o, p) {
  const cand = [];
  D.bloques.forEach(t => {
    if (!tuboB(t) || t.en) return;
    let mejor = null;
    ['l', 'r'].forEach(ext => { if (ocupada(t, ext, o.id)) return; const e = finTubo(t, ext), d = Math.hypot(p.x - e[0], p.y - e[1]); if (d < 100 && (!mejor || d < mejor.d)) mejor = { t, ext, e, d }; });
    if (mejor) cand.push(mejor);
  });
  if (cand.length < 2) return null;
  cand.sort((a, b) => a.d - b.d);
  const [A, B] = cand, u1 = dirT(A.t), u2 = dirT(B.t), den = u1[0] * u2[1] - u1[1] * u2[0];
  if (Math.abs(den) < 0.12) return 'No se pueden juntar: las tuberías quedan paralelas. Para unirlas con un codo deben formar un ángulo menor que 180°.';
  const w = [B.e[0] - A.e[0], B.e[1] - A.e[1]], sA = (w[0] * u2[1] - w[1] * u2[0]) / den, I = [A.e[0] + sA * u1[0], A.e[1] + sA * u1[1]];
  const dA = salida(A.t, A.ext), dB = salida(B.t, B.ext);
  const tA = (I[0] - A.e[0]) * dA[0] + (I[1] - A.e[1]) * dA[1], tB = (I[0] - B.e[0]) * dB[0] + (I[1] - B.e[1]) * dB[1];
  if (tA > 300 || tB > 300) return 'Las tuberías están demasiado lejos para unirlas con un codo.';
  if ((A.t.len || 160) + tA < 80 || (B.t.len || 160) + tB < 80) return 'Para juntarlas habría que acortar demasiado una tubería.';
  [[A, tA, dA], [B, tB, dB]].forEach(([c, tt, dd]) => {
    const t = c.t, [X, Y] = P(t.x, t.y);
    t.len = Math.round((t.len || 160) + tt); [t.x, t.y] = inv(X + dd[0] * tt / 2, Y + dd[1] * tt / 2).map(Math.round);
    const [uc, us] = dirT(t), shift = (dd[0] * uc + dd[1] * us) * tt / 2;
    D.bloques.forEach(a => { if (a.en === t.id && !a.ext) a.dx = (a.dx || 0) - shift; });
  });
  o.en = A.t.id; o.ext = A.ext; o.en2 = B.t.id; o.ext2 = B.ext; delete o.dx; o.rot = 0;
  return 'ok';
}
const rotSnap = a => { let g = ((Math.round(a / 5) * 5) % 360 + 360) % 360; const m = Math.round(g / 45) * 45; if (Math.abs(g - m) <= 6) g = m % 360; return g; };
let nEf = 3, pCat = (() => { try { return localStorage.getItem('ent_pcat'); } catch (e) { return null; } })();
if (!CATS.some(c => c[0] === pCat)) pCat = 'todo';
const nomItem = it => it.t ? (it.t === 'tren' ? 'Evap. de efectos' : TIPOS[it.t][0]) : it.n;
const itemBtn = it => {
  if (it.t === 'tren') return `<div class="tren"><button data-p="tren">${icono('eva')}<small>Evap. de efectos</small></button><select id="nefectos" aria-label="Número de efectos">${[1, 2, 3].map(k => `<option value="${k}"${k === nEf ? ' selected' : ''}>${k} ef.</option>`).join('')}</select></div>`;
  if (it.t) return `<button data-p="${it.t}">${icono(it.t)}<small>${TIPOS[it.t][0]}</small></button>`;
  return `<button class="pr" data-p="eq:${esc(it.n)}" title="${esc(it.info || '')}"><svg viewBox="${it.vb || '-16 -16 32 32'}" width="${it.w || 30}" height="${it.h || 30}">${it.svg}</svg><small>${esc(it.n)}</small></button>`;
};
function renderPal() {
  const bus = ($('#pbus').value || '').trim().toLowerCase();
  $('#pcats').innerHTML = CATS.map(c => `<button data-c="${c[0]}" class="${!bus && c[0] === pCat ? 'on' : ''}">${c[1]}</button>`).join('');
  let h;
  if (bus) h = CATS.slice(1).flatMap(c => PAL[c[0]]).filter(it => (nomItem(it) + ' ' + (it.info || '')).toLowerCase().includes(bus)).map(itemBtn).join('') || '<p class="pvac">Sin resultados</p>';
  else if (pCat === 'todo') h = CATS.slice(1).map(c => `<div class="ptit">${c[1]}</div>${PAL[c[0]].map(itemBtn).join('')}`).join('');
  else h = PAL[pCat].map(itemBtn).join('');
  $('#pitems').innerHTML = h;
}
let pAviso = 0;
function avisoPal(t) {
  let z = $('#ptoast'); if (!z) { document.body.insertAdjacentHTML('beforeend', '<div id="ptoast"></div>'); z = $('#ptoast'); }
  z.textContent = t; z.classList.add('ver'); clearTimeout(pAviso); pAviso = setTimeout(() => z.classList.remove('ver'), 2600);
}

let D; try { D = JSON.parse(localStorage.getItem('ent_diag')); } catch (e) {}
/* quien abre por primera vez empieza en blanco */
D = D || { unidad:'g/h', comps:[], id:1, bloques:[], corr:[], reac:[], ener:[] }; D.reac = D.reac || []; D.ener = D.ener || []; D.trenes = (D.trenes || []).filter(t => t.sol);
const migraLab = d => { if (d.labv !== 2) { d.bloques.forEach(b => { if (b.tren) delete b.lab; }); d.labv = 2; } };
migraLab(D);
/* al abrir la app no hay ninguna simulación abierta: se elige Abrir Archivo o Crear Simulación */
D = { unidad: 'g/h', comps: [], id: 1, bloques: [], corr: [], reac: [], ener: [], trenes: [], labv: 2 };
D.trenes.forEach(t => { if (t.sol === 'manual') { t.sol = 'otra'; t.epe = 'valor'; } else if (t.sol === 'no') { t.sol = 'otra'; t.epe = 'cero'; } });
/* internamente: T en °C, p en atm, F en g/h y N (flujo molar) en mol/h */
if (D.unidad === 'kg/h') { D.corr.forEach(c => { if (c.F !== '' && c.F != null) c.F = String(+String(c.F).replace(',', '.') * 1000); }); D.unidad = 'g/h'; }
let sisAct = 'SI'; try { if (localStorage.getItem('ent_sis') === 'EN') sisAct = 'EN'; } catch (e) {}
const lin = f => [v => v * f, v => v / f];
const UNI = {
  T: { '°C': [v => v, v => v], '°F': [v => (v - 32) / 1.8, v => v * 1.8 + 32], K: [v => v - 273.15, v => v + 273.15], '°R': [v => (v - 491.67) / 1.8, v => (v + 273.15) * 1.8] },
  p: { atm: lin(1), kPa: lin(1 / 101.325), Pa: lin(1 / 101325), bar: lin(1 / 1.01325), MPa: lin(1 / .101325), psi: lin(1 / 14.6959488), inHg: lin(1 / 29.9213), mmHg: lin(1 / 760) },
  F: { 'g/h': lin(1), 'g/s': lin(3600), 'g/min': lin(60), 'g/día': lin(1 / 24), 'kg/h': lin(1000), 'kg/s': lin(3.6e6), 'kg/min': lin(6e4), 'kg/día': lin(1000 / 24), 'lb/h': lin(453.59237), 'lb/s': lin(453.59237 * 3600), 'lb/min': lin(453.59237 * 60), 'lb/día': lin(453.59237 / 24) },
  N: { 'mol/h': lin(1), 'mol/s': lin(3600), 'mol/min': lin(60), 'mol/día': lin(1 / 24), 'kmol/h': lin(1000), 'kmol/s': lin(3.6e6), 'kmol/día': lin(1000 / 24), 'lbmol/h': lin(453.59237), 'lbmol/s': lin(453.59237 * 3600), 'lbmol/min': lin(453.59237 * 60), 'lbmol/día': lin(453.59237 / 24) },
  V: { 'm³/h': lin(1), 'm³/s': lin(3600), 'm³/min': lin(60), 'm³/día': lin(1 / 24), 'L/h': lin(.001), 'L/min': lin(.06), 'L/s': lin(3.6), 'mL/min': lin(6e-5), 'mL/s': lin(.0036), 'ft³/h': lin(.028316847), 'ft³/min': lin(1.69901082), 'ft³/s': lin(101.940649), 'gal/h': lin(.003785412), 'gal/min': lin(.22712471), 'bbl/día': lin(.158987295 / 24) },
  Q: { 'kJ/h': lin(1), 'kJ/min': lin(60), 'kJ/s': lin(3600), 'kJ/día': lin(1 / 24), 'MJ/h': lin(1000), W: lin(3.6), kW: lin(3600), 'kcal/h': lin(4.184), 'kcal/min': lin(251.04), 'kcal/s': lin(15062.4), 'cal/s': lin(15.0624), 'Btu/h': lin(1.055056), 'Btu/min': lin(63.30336), 'Btu/s': lin(3798.2016), hp: lin(2684.5195) } };
/* unidades que ofrece cada sistema (internamente todo se guarda en °C, atm, g/h, mol/h y kJ/h) */
const SIS = {
  SI: { T: ['°C', 'K'], p: ['atm', 'kPa', 'Pa', 'bar', 'MPa'], F: ['g/h', 'g/s', 'g/min', 'g/día', 'kg/h', 'kg/s', 'kg/min', 'kg/día'], N: ['mol/h', 'mol/s', 'mol/min', 'mol/día', 'kmol/h', 'kmol/s', 'kmol/día'], V: ['m³/h', 'm³/s', 'm³/min', 'm³/día', 'L/h', 'L/min', 'L/s', 'mL/min', 'mL/s'], Q: ['kJ/h', 'kJ/min', 'kJ/s', 'kJ/día', 'MJ/h', 'kW', 'W', 'kcal/h', 'kcal/min', 'kcal/s', 'cal/s'] },
  EN: { T: ['°F', '°R'], p: ['psi', 'atm', 'inHg', 'mmHg'], F: ['lb/h', 'lb/s', 'lb/min', 'lb/día', 'kg/h'], N: ['lbmol/h', 'lbmol/s', 'lbmol/min', 'lbmol/día', 'mol/h'], V: ['ft³/h', 'ft³/min', 'ft³/s', 'gal/h', 'gal/min', 'bbl/día', 'm³/h'], Q: ['Btu/h', 'Btu/min', 'Btu/s', 'hp'] } };
const unidades = k => SIS[sisAct][k];
const uni = (s, k) => { const l = unidades(k), u = s.u && s.u[k]; return u && l.includes(u) ? u : l[0]; };
/* convierte entre la unidad elegida (i = 0 hacia la interna, 1 hacia la elegida) */
const conv = (v, k, u, i) => { const n = v === '' || v == null ? NaN : Number(String(v).replace(',', '.')); return isFinite(n) ? String(+UNI[k][u][i](n).toPrecision(10)) : v ?? ''; };
const red = v => String(+(+v).toPrecision(6));
/* etiquetas del diagrama: máximo 4 decimales */
const dec4 = v => vacio(v) || !isFinite(num(v)) ? v : String(+num(v).toFixed(4));
/* si las fracciones escritas ya suman 1, las vacías valen 0 */
const comp = s => { const x = D.comps.map((c, j) => s.x[j]), t = x.reduce((a, v) => a + (Number(String(v ?? '').replace(',', '.')) || 0), 0); return Math.abs(t - 1) <= 1e-3 ? x.map(v => v === '' || v == null ? '0' : v) : x; };
const LIB = { hojas: [], act: 0 };
const libro = () => { LIB.hojas[LIB.act] = D; return { nombre: D.nombre, act: LIB.act, hojas: LIB.hojas }; };
function ponerLibro(raw) {
  const hs = Array.isArray(raw.hojas) ? raw.hojas : [raw], nom = raw.nombre || hs[0].nombre;
  hs.forEach((x, i) => { x.reac = x.reac || []; x.ener = x.ener || []; x.trenes = (x.trenes || []).filter(t => t.sol); migraLab(x); x.nombre = nom; x.hn = x.hn || 'Hoja' + (i + 1); });
  LIB.hojas = hs; LIB.act = Math.min(Math.max(raw.act | 0, 0), hs.length - 1); D = hs[LIB.act];
}
const guardar = () => { try { localStorage.setItem('ent_diag', JSON.stringify(D)); } catch (e) {} estado(); };
let modo = '', origen = 0, R = null, arr = null, toque = { k: null, t: 0 }, pest = 'comp', fam = 'Todas', busca = '', ventana = null;
let vista = null, hist = [], bor = {}, pan = null, pinch = null;
const toques = new Map();
const snap = () => { hist.push(JSON.stringify(D)); if (hist.length > 30) hist.shift(); };

/* ---------- reactor con dos salidas: vapor (V) y líquido (L) ---------- */
/* asigna el papel de cada salida al conectarlas (la de más arriba es el vapor) y lo conserva */
function roles() {
  const dos = new Map();
  D.bloques.forEach(b => {
    const s = D.corr.filter(c => c.de === b.id);
    if (b.t !== 'rea' || s.length !== 2 || !ideal()) return;
    if (!(s.every(c => c.rolB === b.id) && s[0].rol !== s[1].rol)) {
      const [p, q] = s.map(c => P(c.px, c.py)), arriba = p[1] < q[1] || p[1] === q[1] && p[0] <= q[0] ? 0 : 1;
      s.forEach((c, k) => { c.rol = k === arriba ? 'V' : 'L'; c.rolB = b.id; });
    }
    dos.set(b.id, { V: D.corr.indexOf(s.find(c => c.rol === 'V')), L: D.corr.indexOf(s.find(c => c.rol === 'L')) });
  });
  D.corr.forEach(c => { if (c.rol && !(dos.has(c.de) && c.rolB === c.de)) { delete c.rol; delete c.rolB; } });
  return dos;
}
/* reparte la masa total de cada componente entre vapor y líquido a T y p */
function repartir(masas, T, p) {
  const t = masas.map(v => Math.max(0, v)), total = t.reduce((a, v) => a + v, 0), w = t.map(v => total > 0 ? v / total : 1 / t.length), m = molares(w);
  const beta = fvap(m, T, p), K = Ks(m, T, p, beta), norm = l => { const s = l.reduce((a, v) => a + v, 0); return l.map(v => v / s); };
  const xm = norm(m.map((o, i) => o.z / (1 + beta * (K[i] - 1)))), ym = norm(xm.map((v, i) => v * K[i]));
  const pm = m.map(o => DATOS.especies.find(e => e.n === o.c).pm), n = total / m.reduce((a, o, i) => a + o.z * pm[i], 0);
  const fase = (frac, moles) => { const g = frac.map((v, i) => v * pm[i]), s = g.reduce((a, v) => a + v, 0);
    return { F: moles * s, x: D.comps.map(c => { const i = m.findIndex(o => o.c === c); return i < 0 ? 0 : g[i] / s; }) }; };
  return { V: fase(ym, n * beta), L: fase(xm, n * (1 - beta)) };
}
/* temperatura y presión a las que se separan las dos salidas */
function condiciones(b, v, l) {
  const uno = (k, nombre) => { const d = [v, l].map(c => dato(c, k)).filter(z => z != null);
    if (d.length === 2 && Math.abs(d[0] - d[1]) > 1e-6) throw new Error(`${b.n}: las dos salidas deben tener la misma ${nombre}.`); return d.length ? d[0] : null; };
  const T = uno('T', 'temperatura'), pe = D.corr.filter(c => c.a === b.id).map(c => dato(c, 'p')).filter(z => z != null);
  if (T == null) throw new Error(`${b.n}: escribe la temperatura de una de sus salidas para separar vapor y líquido.`);
  const sinDatos = D.comps.filter(c => !prop(c) || !DATOS.especies.some(e => e.n === c));
  if (sinDatos.length) throw new Error(`${b.n}: no hay propiedades para separar ${sinDatos.join(', ')}. Usa una sola salida.`);
  for (const c of [v, l]) if (c.x.some((z, j) => j < D.comps.length && !vacio(z)) || !vacio(c.vf)) throw new Error(`${c.n}: su composición y fracción de vapor se calculan solas; bórralas.`);
  return { T, p: uno('p', 'presión') ?? (pe.length ? Math.min(...pe) : 1) };
}

/* ---------- evaporador de efectos: bloques y corrientes normales que se resuelven juntos ---------- */
const trenDe = id => D.trenes.find(t => t.id === id);
/* corriente del tren: r = 'F' alimentación, 'S' vapor vivo, 's' condensado, 'V' vapor, 'L' líquido; k = efecto */
const delTren = (t, r, k) => D.corr.find(c => c.tren === t.id && c.r === r && (k == null || c.k === k));
function crearTren(n, donde, previo) {
  const id = previo ? previo.id : D.id++, ancha = ancho(), [X0, Y0] = donde ? P(...donde) : ancha ? [0, 520 * D.trenes.length] : [520 * D.trenes.length, 0];
  const lugar = (X, Y) => (ancha ? [Y, X / 1.5] : [X, Y]).map(Math.round);
  const pos = (i, dx, dy) => ancha ? lugar(X0 + 420 * i + dx, Y0 + dy) : lugar(X0 + dy * .8, Y0 + 340 * i + dx * .8);
  const t = previo ? previo.t : { id, sol: 'azucar' }; t.n = n; D.trenes = D.trenes.filter(z => z.id !== id).concat(t);
  const ids = Array.from({ length: n }, (_, i) => { const [x, y] = pos(i, 0, 0), b = { id: D.id++, n: `Evap ${i + 1}`, t: 'eva', x, y, tren: id, k: i + 1 }; D.bloques.push(b); return b.id; });
  const corr = (nombre, r, k, de, a, i, dx, dy) => { const [px, py] = pos(i, dx, dy), viejo = previo && previo.datos[r];
    D.corr.push({ n: nombre, r, k, de, a, px, py, F: '', T: '', p: '', w: '', ...(viejo && (r === 'F' || r === 'S' || k === n) ? viejo : {}), tren: id, x: D.comps.map(() => ''), vap: false, u: { F: 'kg/h', p: 'kPa' } }); };
  corr('F', 'F', 0, 0, ids[0], 0, -280, -140); corr('S', 'S', 0, 0, ids[0], 0, -270, 180);
  for (let i = 0; i < n; i++) {
    const k = i + 1, ult = k === n;
    corr('s' + k, 's', k, ids[i], 0, i, ancha ? 140 : 100, 90);
    corr('V' + k, 'V', k, ids[i], ult ? 0 : ids[i + 1], i, ult ? 230 : 190, -160);
    corr('L' + k, 'L', k, ids[i], ult ? 0 : ids[i + 1], i, ancha ? (ult ? 200 : 190) : 250, 190);
  }
}
/* borrar en el evaporador de efectos: solo la línea tocada, o solo el efecto tocado con sus líneas */
function borrarParteTren(a) {
  const id = a.o.tren;
  if (a.b) { D.corr = D.corr.filter(c => !(c.tren === id && (c.de === a.o.id || c.a === a.o.id))); D.bloques = D.bloques.filter(b => b !== a.o); D.ener = D.ener.filter(z => z.b !== a.o.id); }
  else if (a.e) D.ener.splice(a.i, 1);
  else D.corr.splice(a.i, 1);
  if (!D.bloques.some(b => b.tren === id) && !D.corr.some(c => c.tren === id)) D.trenes = D.trenes.filter(z => z.id !== id);
}
/* quita el tren completo y devuelve sus datos */
function quitarTren(id) {
  const t = trenDe(id), datos = {};
  D.corr.filter(c => c.tren === id && (c.r === 'F' || c.r === 'S' || c.k === t.n)).forEach(c => datos[c.r] = { F: c.F, T: c.T, p: c.p, w: c.w, ver: c.ver, lab: c.lab });
  const U = D.bloques.filter(b => b.tren === id).map(b => [b.U, b.E]);
  D.bloques = D.bloques.filter(b => b.tren !== id); D.corr = D.corr.filter(c => c.tren !== id); D.trenes = D.trenes.filter(z => z.id !== id);
  return { id, t, datos, U };
}
function cambiarEfectos(t, n) {
  const b = D.bloques.find(z => z.tren === t.id && z.k === 1) || D.bloques.find(z => z.tren === t.id); if (!b) return; const donde = [b.x, b.y];
  snap(); const previo = quitarTren(t.id); crearTren(n, donde, previo);
  D.bloques.filter(z => z.tren === t.id).forEach((z, i) => { [z.U, z.E] = previo.U[i] || ['', '']; });
}
const atmAkPa = v => v * 101.325;
/* EPE: 'auto' (la de la solución), 'ecuacion', 'valor' o 'cero' */
const modoEPE = t => t.sol === 'otra' && (!t.epe || t.epe === 'auto') ? 'cero' : t.epe || 'auto';
const TECLAS = ['7', '8', '9', '(', ')', '4', '5', '6', 'x', '/', '1', '2', '3', '×', '−', '0', '.', '+', 'x²', 'x³', '^', '√(', 'ln(', 'exp(', '⌫'];
function vistaEPE(t) {
  try { const f = Efectos.formula(t.eq); return `<div class="ok">Ejemplo: con 50 % de sólidos (x = 0.5), EPE = ${+f(.5).toFixed(3)} °C</div>`; }
  catch (e) { return `<div class="warn">${esc(e.message)}</div>`; }
}
function tarjetaEPE(t, bs, campo) {
  const modo = modoEPE(t), opciones = [...(t.sol === 'otra' ? [] : [['auto', t.sol === 'naoh' ? 'Automática (NaOH, regla de Dühring)' : 'Automática (azúcar: 1.78x + 6.22x²)']]), ['ecuacion', 'EPE mediante ecuación'], ['valor', 'EPE con un valor'], ['cero', 'EPE = 0']];
  const cuerpo = modo === 'ecuacion' ? `<input id="eqin" data-ev="eq" value="${esc(t.eq || '')}" placeholder="Ej. 1.78x + 6.22x²" autocomplete="off" spellcheck="false">
      <small>x es la fracción másica de sólidos (50 % = 0.5). El resultado es la EPE en °C.</small>
      <div class="teclado">${TECLAS.map(k => `<button type="button" data-d="tecla" data-o="${k}">${k}</button>`).join('')}<button type="button" data-d="tecla" data-o="C">Borrar todo</button></div><div id="eqver">${vistaEPE(t)}</div>`
    : modo === 'valor' ? bs.map(z => campo(z, 'E', 'EPE de ' + esc(z.n) + ' (°C)', 'Ej. 3')).join('') : '';
  return `<div class="card"><h3>Elevación del punto de ebullición (EPE)</h3><select data-ev="epe" style="width:100%;margin-bottom:8px">${opciones.map(([k, n]) => `<option value="${k}"${k === modo ? ' selected' : ''}>${n}</option>`).join('')}</select>${cuerpo}</div>`;
}
/* la calculadora escribe donde está el cursor */
function tecla(k) {
  const el = $('#eqin'); if (!el) return;
  let a = el.selectionStart ?? el.value.length, b = el.selectionEnd ?? a, v = k === 'x²' ? 'x²' : k === 'x³' ? 'x³' : k;
  if (k === 'C') { a = 0; b = el.value.length; v = ''; }
  else if (k === '⌫') { if (a === b) a = Math.max(0, a - 1); v = ''; }
  el.value = el.value.slice(0, a) + v + el.value.slice(b);
  el.setSelectionRange(a + v.length, a + v.length);
  if (matchMedia('(pointer: fine)').matches) el.focus();
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
/* lee los datos escritos en las líneas y calcula el tren */
function resolverTren(t) {
  const falta = [];
  if (!delTren(t, 'F')) falta.push('F'); if (!delTren(t, 'S')) falta.push('S');
  for (let k = 1; k <= t.n; k++) { if (!D.bloques.some(b => b.tren === t.id && b.k === k)) falta.push('Evap ' + k); ['s', 'V', 'L'].forEach(r => { if (!delTren(t, r, k)) falta.push(r + k); }); }
  if (falta.length) throw new Error(`Evaporador de efectos incompleto: faltan ${falta.join(', ')}. Usa Deshacer o vuelve a agregarlo desde la paleta.`);
  const F = delTren(t, 'F'), S = delTren(t, 'S'), Vn = delTren(t, 'V', t.n), Ln = delTren(t, 'L', t.n), faltan = [];
  const hay = (v, texto) => { if (vacio(v) || !isFinite(num(v))) { faltan.push(texto); return NaN; } return num(v); };
  const saturacion = (c, texto) => { if (!vacio(c.p)) { const r = Motor.satP(atmAkPa(num(c.p))); if (!r) throw new Error(`Presión de ${c.n} fuera de las tablas de vapor.`); return r[0]; } return hay(c.T, texto); };
  const flujo = hay(F.F, 'flujo de F') / 1000, TF = hay(F.T, 'temperatura de F'), xF = hay(F.w, 'sólidos de F') / 100, xL = hay(Ln.w, 'sólidos de ' + Ln.n) / 100;
  const Ts = saturacion(S, 'presión de S'), Tn = saturacion(Vn, 'presión de ' + Vn.n);
  const bs = D.bloques.filter(b => b.tren === t.id).sort((a, b) => a.k - b.k), U = bs.map(b => hay(b.U, 'U de ' + b.n));
  const modo = modoEPE(t);
  if (modo === 'valor') bs.forEach(b => hay(b.E, 'EPE de ' + b.n));
  if (faltan.length) throw new Error(`Evaporador de efectos: faltan ${faltan.join(', ')}.`);
  const f = modo === 'ecuacion' ? Efectos.formula(t.eq) : null;
  const epe = modo === 'cero' ? () => 0 : modo === 'valor' ? (x, Tw, i) => num(bs[i].E) : f ? x => f(x) : null;
  return Efectos.calcular({ n: t.n, sol: t.sol, F: flujo, TF, xF, xL, Ts, Tn, U, epe });
}
/* resultado de una corriente del tren, con las mismas unidades internas que las demás */
/* presión de saturación en atm, inversa exacta de la tabla por presión que usa el cálculo */
function presionSat(T) {
  let a = 1, b = 22064;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Motor.satP(m)[0] > T) b = m; else a = m; }
  return (a + b) / 2 / 101.325;
}
function corrienteTren(c, t, r) {
  const i = (c.k || 1) - 1, F = delTren(t, 'F'), flujo = num(F.F) / 1000, xF = num(F.w) / 100, P = presionSat;
  const s = (kgh, T, p, w, H) => ({ F: kgh * 1000, T, p, w, H, x: D.comps.map(() => 0), vf: null });
  if (c.r === 'F') return s(flujo, num(F.T), vacio(c.p) ? null : num(c.p), xF, r.hF);
  if (c.r === 'S') return s(r.S, r.Tc[0], P(r.Tc[0]), null, r.hS);
  if (c.r === 's') return s(i ? r.V[i - 1] : r.S, r.Tc[i], P(r.Tc[i]), null, r.hc[i]);
  if (c.r === 'V') return Object.assign(s(r.V[i], r.T[i], P(r.Te[i]), null, r.H[i]), { Tsat: r.Te[i], E: r.E[i] });
  return s(r.L[i], r.T[i], P(r.Te[i]), r.x[i], r.hL[i]);
}
/* resuelve por separado los trenes y el resto del diagrama, y junta los resultados */
function resolverTodo() {
  if (!D.trenes.length) return conTramos(() => { R = resolver(); propagar(); return R; });
  const corr = D.corr, bloques = D.bloques, mezcla = corr.find(c => { const e = [c.a, c.de].map(id => bl(id)).filter(Boolean); return e.some(b => (b.tren || 0) !== (c.tren || 0)); });
  if (mezcla) throw new Error(`${mezcla.n}: el evaporador de efectos todavía no se puede conectar con otros equipos.`);
  let base = [];
  base.ext = [];
  try {
    D.corr = corr.filter(c => !c.tren); D.bloques = bloques.filter(b => !b.tren);
    if (D.corr.length || D.bloques.length) { conTramos(() => { R = resolver(); propagar(); }); base = R; }
  } finally { D.corr = corr; D.bloques = bloques; }
  const trenes = new Map(D.trenes.map(t => [t.id, resolverTren(t)]));
  let j = 0;
  const out = corr.map(c => c.tren ? corrienteTren(c, trenDe(c.tren), trenes.get(c.tren)) : base[j++]);
  out.ext = base.ext; out.trenes = trenes;
  return out;
}

/* ---------- cálculo ---------- */
function gauss(M, n) {
  for (let c = 0; c < n; c++) {
    let p = c; for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    if (Math.abs(M[p][c]) < 1e-9) throw new Error('Las ecuaciones no son independientes: cambia uno de los datos.');
    [M[c], M[p]] = [M[p], M[c]];
    for (let i = 0; i < n; i++) if (i !== c) { const k = M[i][c] / M[c][c]; for (let j = c; j <= n; j++) M[i][j] -= k * M[c][j]; }
  }
  return M.map((f, i) => f[n] / f[i]);
}
function resolver() {
  const nc = D.comps.length, z = [], ecs = [], nombres = [], exts = [];
  const reacs = (D.reac || []).filter(r => Object.keys(r.nu).every(c => D.comps.includes(c)));
  if (!D.corr.length || !nc) throw new Error('Agrega componentes y corrientes.');
  const esc0 = Math.max(1, ...D.corr.map(s => num(s.F) || num(s.N) * 20 || num(s.V) * 1e6 || 0));
  const v = (valor, g, donde) => { if (vacio(valor)) { const i = z.push(g) - 1; nombres.push(donde); return q => q[i]; }
    const k = num(valor); if (!isFinite(k)) throw new Error('Valor no numérico: ' + donde); return () => k; };
  const suelta = D.corr.find(s => !s.a && !s.de);
  if (suelta) throw new Error(`Conecta ${suelta.n} a un bloque (arrástrala encima) o bórrala.`);
  const dos = roles(), separadas = new Map();
  const S = D.corr.map(s => ({ F: v(s.F, esc0 / 2, 'flujo de ' + s.n), x: comp(s).map((val, j) => v(val, 1 / nc, `${D.comps[j]} en ${s.n}`)) }));
  D.bloques.forEach(b => {
    if (b.en || tanqueB(b)) return;
    const l = D.corr.map((s, i) => [s.a === b.id ? 1 : s.de === b.id ? -1 : 0, i]).filter(o => o[0]);
    if (!l.length && !(D.ener || []).some(e => e.b === b.id)) return; /* equipo suelto, sin ninguna conexión: no participa en el balance */
    if (!l.some(o => o[0] > 0) || !l.some(o => o[0] < 0)) throw new Error(b.n + ' necesita al menos una entrada y una salida.');
    const bal = f => q => l.reduce((t, [sg, i]) => t + sg * S[i].F(q) * f(i, q), 0);
    const mias = reacs.filter(r => !b.reac || b.reac.includes(r.n)), par = dos.get(b.id);
    if (b.t === 'rea' && !mias.length && !par) ecs.push(bal(() => 1)); /* sin reacciones solo se conserva la masa total */
    else if (b.t === 'rea') {
      /* con reacciones: balance por componente con el avance (mol/h) de cada reacción como incógnita */
      const xis = mias.map(r => { const f = v('', 1, 'avance'); nombres.pop(); exts.push({ n: `${r.n} en ${b.n}`, r: r.n, b: b.id, f }); return f; });
      const genera = (c, q) => { const e = DATOS.especies.find(zz => zz.n === c); return e ? mias.reduce((t, r, k) => t + (r.nu[c] || 0) * e.pm * xis[k](q), 0) : 0; };
      if (!par) D.comps.forEach((c, j) => ecs.push(q => bal((i, qq) => S[i].x[j](qq))(q) + genera(c, q)));
      else {
        /* dos salidas: lo que entra más lo que reacciona se reparte según el equilibrio a T y p */
        const { T, p } = condiciones(b, D.corr[par.V], D.corr[par.L]);
        let clave = '', res;
        const reparto = q => { const t = D.comps.map((c, j) => l.filter(o => o[0] > 0).reduce((a, [, i]) => a + S[i].F(q) * S[i].x[j](q), 0) + genera(c, q)), k = t.join();
          if (k !== clave) { clave = k; res = repartir(t, T, p); } return res; };
        for (const f of ['V', 'L']) { const i = par[f];
          separadas.set(i, { T, p, vf: f === 'V' ? 1 : 0 });
          ecs.push(q => S[i].F(q) - reparto(q)[f].F);
          D.comps.forEach((c, j) => ecs.push(q => (S[i].x[j](q) - reparto(q)[f].x[j]) * esc0)); }
      }
      /* conversión dada: avance·|coef|·PM = X · masa del reactivo base que entra */
      mias.forEach((r, k) => { const d = (b.conv || {})[r.n] || {}; if (vacio(d.X)) return;
        const X = num(d.X) / 100, c = base(r, d), j = D.comps.indexOf(c);
        if (!(X >= 0 && X <= 1)) throw new Error(`La conversión de ${r.n} en ${b.n} debe estar entre 0 y 100 %.`);
        ecs.push(q => -r.nu[c] * pmDe(c) * xis[k](q) - X * l.filter(o => o[0] > 0).reduce((t, [, i]) => t + S[i].F(q) * S[i].x[j](q), 0)); });
    }
    else D.comps.forEach((c, j) => ecs.push(bal((i, q) => S[i].x[j](q))));
  });
  D.corr.forEach((s, i) => {
    if (vacio(s.F) && !vacio(s.N)) {
      const N = num(s.N); if (!isFinite(N)) throw new Error('Valor no numérico: flujo molar de ' + s.n);
      ecs.push(q => S[i].F(q) * D.comps.reduce((t, c, j) => { const x = S[i].x[j](q); if (Math.abs(x) < 1e-12) return t; const e = DATOS.especies.find(z => z.n === c); if (!e) throw new Error(c + ' no tiene masa molar: usa flujo másico en ' + s.n + '.'); return t + x / e.pm; }, 0) - N);
    }
    if (vacio(s.F) && !vacio(s.V)) {
      const V = num(s.V); if (!isFinite(V)) throw new Error('Valor no numérico: flujo volumétrico de ' + s.n);
      ecs.push(q => S[i].F(q) - V * 1000 * densidad(i, S[i].x.map(f => f(q)), false));
    }
    const x = comp(s), suma = x.reduce((t, v) => t + (num(v) || 0), 0);
    if (suma > 1.001) throw new Error(`Las fracciones de ${s.n} suman más de 1: pulsa Normalizar.`);
    if (separadas.has(i)) return;
    if (x.some(vacio)) ecs.push(q => (S[i].x.reduce((t, f) => t + f(q), 0) - 1) * esc0);
    else if (Math.abs(suma - 1) > 1e-3) throw new Error(`Las fracciones de ${s.n} no suman 1: pulsa Normalizar.`);
  });
  const gl = z.length - ecs.length;
  if (gl > 0) throw new Error((exts.length ? 'En el reactor puedes escribir la conversión (%). ' : '') + `Faltan ${gl} dato(s). Puedes dar alguno de: ${nombres.join(', ')}.`);
  if (gl < 0) throw new Error(`Sobran ${-gl} dato(s): borra alguno.`);
  const q = z.slice();
  for (let it = 0; it < 60; it++) {
    const f = ecs.map(e => e(q));
    if (Math.max(0, ...f.map(Math.abs)) < 1e-9 * esc0) break;
    const J = ecs.map(() => []);
    q.forEach((x, c) => { const h = 1e-6 * Math.max(.01, Math.abs(x)), p = q.slice(); p[c] += h; ecs.forEach((e, i) => J[i][c] = (e(p) - f[i]) / h); });
    J.forEach((r, i) => r.push(-f[i]));
    gauss(J, q.length).forEach((d, i) => q[i] += d);
  }
  if (ecs.some(e => Math.abs(e(q)) > 1e-6 * esc0)) throw new Error('No se encontró solución: revisa los datos.');
  const out = S.map(s => ({ F: s.F(q), x: s.x.map(f => f(q)) }));
  out.separadas = separadas;
  out.ext = exts.map(o => ({ n: o.n, r: o.r, b: o.b, v: o.f(q) }));
  return out;
}
/* reactivo sobre el que se define la conversión */
const base = (r, d) => r.nu[d.c] < 0 ? d.c : Object.keys(r.nu).find(c => r.nu[c] < 0);
/* Cp de alimentos en kJ/kg·K según el nombre del componente (valores aproximados a 25 °C) */
const cp = n => /agua|vinagre/i.test(n) ? 4.18 : /grasa|aceite/i.test(n) ? 2.0 : /prote/i.test(n) ? 2.0 : /lactosa|az[uú]car|carbo/i.test(n) ? 1.55 : /ceniza|sal/i.test(n) ? 1.1 : 4.18;
function calor(b) {
  if (tanqueB(b)) return 0; /* el tanque es un extremo: no hace balance */
  if (b.tren) { const r = R && R.trenes && R.trenes.get(b.tren); return r ? r.Q[b.k - 1] * 3600 : null; }
  if (intermedia(b)) return 0; /* tubería intermedia de un tramo: no tiene corrientes propias */
  const tub = tuboB(b), mio = id => id === b.id || (tub && !!id && repTramo(id) === b.id);
  let Q = 0, T0 = null;
  if (b.t === 'rea') {
    if (!R) return null;
    /* calor de reacción: avance × ΔH° */
    for (const o of R.ext.filter(o => o.b === b.id)) {
      const H = dH(b, D.reac.find(r => r.n === o.r)); if (H === null) return null;
      Q += o.v * H * (D.unidad === 'g/h' ? 1 : 1000);
    }
    /* sin temperaturas: entrada a 25 °C y salida a la misma temperatura que la entrada */
    const t = R.filter((r, i) => D.corr[i].a === b.id && r.T != null).map(r => r.T);
    T0 = t.length ? t.reduce((x, y) => x + y) / t.length : 25;
  }
  for (const [i, s] of D.corr.entries()) {
    const sg = mio(s.de) ? 1 : mio(s.a) ? -1 : 0; if (!sg) continue;
    const T = R[i].T ?? T0; if (T == null) return null;
    const m = R[i].F / (D.unidad === 'g/h' ? 1000 : 1);
    const v = ideal() ? fase(R[i], T) : null, mz = v > 0 && v < 1 ? molares(R[i].x) : null;
    const todoVapor = v == null ? s.vap : v >= .999;
    for (const [j, c] of D.comps.entries()) {
      const x = R[i].x[j]; if (Math.abs(x) < 1e-9) continue;
      if (T === 25 && v == null && !s.vap) continue;
      const e = DATOS.especies.find(z => z.n === c);
      const H = () => {
        const d = prop(c);
        if (v == null) return Motor.entalpia(c, T, s.vap ? 'g' : 'auto');
        /* fracción de este componente que está en el vapor */
        let f = todoVapor ? 1 : 0;
        if (mz && d) { const o = mz.findIndex(z => z.d === d); if (o >= 0) { const K = Ks(mz, T, R[i].p ?? 1, v)[o]; f = isFinite(K) ? v * K / (1 + v * (K - 1)) : 1; } }
        return (f > 0 ? f * Motor.entalpia(c, T, 'g') : 0) + (f < 1 ? (1 - f) * hLiq(c, T, d) : 0);
      };
      try { Q += sg * m * x * (e ? (H() - Motor.entalpia(c, 25, 'auto')) * 1000 / e.pm : cp(c) * (T - 25)); }
      catch (err) { return null; }
    }
  }
  return Q;
}
/* entalpías de formación estándar a 25 °C, kJ/mol, en la fase normal a 25 °C */
const HF = { agua:-285.83, oxigeno:0, hidrogeno:0, nitrogeno:0, cloro:0, carbono:0, 'monoxido de carbono':-110.53, 'dioxido de carbono':-393.81,
  metano:-74.6, etano:-84, propano:-103.8, butano:-125.7, 'n-butano':-125.7, etileno:52.4, eteno:52.4, acetileno:227.4, propileno:20, propeno:20,
  'n-hexano':-198.7, hexano:-198.7, ciclohexano:-156.4, benceno:49.1, tolueno:12.4, metanol:-239.2, etanol:-277.6, glicerol:-669.6, glicerina:-669.6,
  formaldehido:-108.6, acetaldehido:-192.2, acetona:-248.4, 'acido acetico':-484.5, glucosa:-1273.3, sacarosa:-2226,
  amoniaco:-45.9, 'oxido nitrico':91.3, 'dioxido de nitrogeno':33.2, 'dioxido de azufre':-296.8, 'trioxido de azufre':-395.7,
  'sulfuro de hidrogeno':-20.6, 'cloruro de hidrogeno':-92.3, 'acido sulfurico':-814, 'hidroxido de sodio':-425.8 };
const hf = c => HF[c.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()];
const dHtabla = r => Object.keys(r.nu).every(c => hf(c) !== undefined) ? +Object.entries(r.nu).reduce((t, [c, k]) => t + k * hf(c), 0).toFixed(2) : null;
/* el valor escrito en el reactor manda sobre el de la tabla */
function dH(b, r) { const v = ((b.conv || {})[r.n] || {}).H; return !vacio(v) && isFinite(num(v)) ? num(v) : dHtabla(r); }
/* corrientes de energía: Q (kJ/h, + entra al bloque) dado por el usuario o calculado */
const dado = e => !vacio(e.Q) && isFinite(num(e.Q));
function qdado(b) {
  const l = D.ener.filter(e => e.b === b.id);
  return l.length && l.every(dado) ? l.reduce((t, e) => t + num(e.Q), 0) : null;
}
function qEner(e) {
  if (dado(e)) return num(e.Q);
  if (!R || !e.b) return null;
  const Qt = calor(bl(e.b)); if (Qt === null) return null;
  const mios = D.ener.filter(z => z.b === e.b);
  return mios.filter(z => !dado(z)).length === 1 ? Qt - mios.reduce((t, z) => t + (dado(z) ? num(z.Q) : 0), 0) : null;
}
/* la salida toma T y P de la entrada (balance, mezclador y separador no reaccionan ni intercambian calor) */
function propagar() {
  R.forEach((r, i) => { const c = D.corr[i]; r.T = vacio(c.T) ? null : num(c.T); r.p = !vacio(c.p) ? num(c.p) : c.de ? null : 1; });
  R.separadas.forEach((s, i) => Object.assign(R[i], { T: s.T, p: s.p, vx: s.vf }));
  R.forEach((r, i) => { const c = D.corr[i]; r.v0 = ideal() ? dato(c, 'vf') : null; if (r.v0 == null) return;
    if (!(r.v0 >= 0 && r.v0 <= 1)) throw new Error(`La fracción de vapor de ${c.n} debe estar entre 0 y 1.`);
    if (!vacio(c.T) && !vacio(c.p)) throw new Error(`${c.n}: sobra un dato. Da solo dos de fracción de vapor, temperatura y presión.`);
    if (!molares(r.x)) throw new Error(`${c.n}: faltan propiedades de algún componente para usar la fracción de vapor.`);
    if (vacio(c.p) && !vacio(c.T)) r.p = null; });
  const satura = () => R.forEach((r, i) => { if (r.v0 == null) return; Object.assign(r, flash(r.x, r.T, r.p, r.v0)); });
  D.bloques.forEach(() => D.bloques.forEach(b => {
    satura();
    if (tanqueB(b)) return;
    const ent = R.filter((r, i) => D.corr[i].a === b.id), sal = R.filter((r, i) => D.corr[i].de === b.id);
    if (ent.every(r => r.p != null)) sal.forEach(r => { if (r.p == null) r.p = Math.min(...ent.map(e => e.p)); });
    const Qt = qdado(b);
    if (!(['bal', 'mez', 'sep'].includes(b.t) || Qt != null && b.t !== 'rea') || ent.some(r => r.T == null)) return;
    const libres = sal.filter(r => r.T == null); if (!libres.length) return;
    const obj = Qt ?? 0;
    let lo = Math.min(...ent.map(r => r.T)), hi = Math.max(...ent.map(r => r.T));
    if (obj === 0 && hi - lo <= 1e-6) return libres.forEach(r => r.T = lo);
    const g = m => { libres.forEach(r => r.T = m); const q = calor(b); if (q === null) throw 0; return q - obj; };
    try {
      for (let k = 0; k < 12 && g(lo) > 0; k++) lo -= 50;
      for (let k = 0; k < 30 && g(hi) < 0; k++) hi += 50;
      for (let k = 0; hi - lo > 1e-6 && k < 60; k++) { const m = (lo + hi) / 2; if (g(m) > 0) hi = m; else lo = m; }
    } catch (err) { return libres.forEach(r => r.T = null); }
    /* salto en el punto de ebullición (compuesto puro): se reparte en líquido y vapor */
    let vx = null;
    if (ideal()) { try {
      const a = g(lo), va = fase(libres[0], lo), z = g(hi), vb = fase(libres[0], hi);
      if (vb - va > .01 && z - a > 1e-3) vx = Math.max(0, Math.min(1, va - a / (z - a) * (vb - va)));
    } catch (err) {} }
    libres.forEach(r => { r.T = +((lo + hi) / 2).toFixed(4); if (vx != null) r.vx = vx; });
  }));
  satura();
  /* una salida en las mismas condiciones que una entrada conserva su fracción de vapor (compuesto puro saturado) */
  const igual = (a, b) => a.T != null && Math.abs(a.T - b.T) < 1e-3 && a.p === b.p && a.x.every((x, j) => Math.abs(x - b.x[j]) < 1e-6);
  R.forEach((r, i) => { const e = R.find((z, k) => D.corr[i].de && D.corr[k].a === D.corr[i].de && z.v0 != null && igual(z, r));
    r.vf = !ideal() ? null : r.v0 ?? r.vx ?? (e ? e.v0 : flash(r.x, r.T, r.p, null).vf); });
}
/* Σ x/PM de la corriente (NaN si falta algún dato) */
function porPM(i) {
  const r = R && R[i], x = r ? r.x : comp(D.corr[i]);
  return D.comps.reduce((t, n, j) => { const e = DATOS.especies.find(z => z.n === n), v = vacio(x[j]) ? NaN : num(x[j]); return t + (v === 0 ? 0 : e ? v / e.pm : NaN); }, 0);
}
function masa(i) { const c = D.corr[i]; return R ? R[i].F : !vacio(c.F) ? num(c.F) : !vacio(c.N) ? num(c.N) / porPM(i) : !vacio(c.V) ? deV(i) : NaN; }
/* masa (g/h) a partir del flujo volumétrico escrito */
function deV(i) { try { return num(D.corr[i].V) * 1000 * densidad(i, null, false); } catch (e) { return NaN; } }
/* flujo volumétrico en m³/h: el escrito, o masa / densidad */
function volum(i) {
  const c = D.corr[i]; if (!vacio(c.V) && isFinite(num(c.V))) return num(c.V);
  const m = masa(i); if (!isFinite(m)) return NaN;
  try { return m / 1000 / densidad(i); } catch (e) { return NaN; }
}
const volFila = (i, s, fila) => { const v = volum(i); return isFinite(v) ? fila('Flujo volumétrico', red(conv(v, 'V', uni(s, 'V'), 1)) + ' ' + uni(s, 'V'), !vacio(s.V)) : ''; };
function molar(i) { const c = D.corr[i]; return R ? R[i].F * porPM(i) : vacio(c.F) && !vacio(c.N) ? num(c.N) : masa(i) * porPM(i); }
const uMol = () => D.unidad === 'g/h' ? ' mol/h' : ' kmol/h';
const completa = i => { const c = D.corr[i]; return R ? true : (!vacio(c.F) || !vacio(c.N) || !vacio(c.V)) && !vacio(c.T) && comp(c).every(x => !vacio(x)); };
/* lo que el usuario marcó en "Mostrar" */
const SOL_CORTA = { azucar: 'azúcar', naoh: 'NaOH', otra: 'otra' };
function etiquetasTren(i) {
  const c = D.corr[i], r = R && R[i], v = c.ver || { F: true, T: true, x: true }, l = [];
  const pon = (si, dato, calc, texto) => { const puesto = !vacio(dato); if (si && (puesto || calc != null)) l.push([texto(puesto ? num(dato) : calc), puesto]); };
  /* la alimentación dice qué solución es (siempre visible) */
  if (c.r === 'F') { const t = trenDe(c.tren); if (t) l.push([`Solución: ${SOL_CORTA[t.sol] || t.sol}`, true]); }
  pon(v.F, c.F, r && r.F, z => `${dec1(z / 1000)} kg/h`);
  pon(v.T, c.T, r && r.T, z => `T ${dec1(z)} °C`);
  /* con EPE el vapor sale sobrecalentado: su condensado está a la temperatura de saturación, un poco menor */
  if (c.r === 'V' && v.T && r && r.Tsat != null && r.T - r.Tsat > 0.005) l.push([`T sat. ${dec1(r.Tsat)} °C`, false]);
  pon(v.p, c.p, r && r.p, z => `P ${dec1(z * 101.325)} kPa`);
  if (c.r === 'F' || c.r === 'L') pon(v.x, c.w, r && r.w != null ? r.w * 100 : null, z => `sólidos ${dec1(z)} %`);
  pon(v.h, '', r && r.H, z => `H ${dec1(z)} kJ/kg`);
  return l;
}
const dec1 = z => String(+(+z).toFixed(2));
function etiquetas(i) {
  if (D.corr[i].tren) return etiquetasTren(i);
  const c = D.corr[i], r = R && R[i], v = c.ver || { F: true }, l = [];
  const val = (dato, calc) => !vacio(dato) ? dec4(dato) : calc != null ? dec4(calc) : '?';
  const en = (k, x) => x == null || x === '' || !isFinite(+x) ? '?' : dec4(conv(x, k, uni(c, k), 1));
  const t = termo(i);
  if (v.vf && ideal()) l.push([`Fracción vapor ${t.vf == null ? '?' : dec4(t.vf)}`, !vacio(c.vf)]);
  if (v.T) l.push([`T ${en('T', !vacio(c.T) ? num(c.T) : t.T)} ${uni(c, 'T')}`, !vacio(c.T)]);
  if (v.p) l.push([`P ${en('p', !vacio(c.p) ? num(c.p) : t.p)} ${uni(c, 'p')}`, !vacio(c.p)]);
  if (v.F && (r || !vacio(c.F) || !vacio(c.N) || c.ver)) l.push([`${en('F', masa(i))} ${uni(c, 'F')}`, !vacio(c.F)]);
  if (v.mol) l.push([`${en('N', molar(i))} ${uni(c, 'N')}`, !vacio(c.N) && vacio(c.F)]);
  if (v.vol) l.push([`${en('V', volum(i))} ${uni(c, 'V')}`, !vacio(c.V)]);
  if (v.x) D.comps.forEach((n, j) => l.push([`${n}: ${val(c.x[j], r && r.x[j])}`, !vacio(c.x[j])]));
  return l;
}

/* ---------- propiedades: Tc °C, Pc atm, Teb °C, densidad líquida kg/m³, Vc m³/kmol, factor acéntrico, Antoine A B C (mmHg, °C) ---------- */
const PROP = {
  'agua':[374.1,218.3,100,998,.0571,.344,7.96681,1668.21,228], 'oxigeno':[-118.4,49.8,-183,1138,.0732,.022], 'hidrogeno':[-239.9,12.8,-252.8,70,.0515,-.216],
  'nitrogeno':[-146.9,33.8,-195.8,807,.0892,.039], 'monoxido de carbono':[-140.2,34.5,-191.5,793,.093,.048], 'dioxido de carbono':[31,72.8,-78.5,825,.094,.224],
  'metano':[-82.6,45.4,-161.5,300,.099,.012], 'etano':[32.2,48.1,-88.6,356,.1455,.1], 'propano':[96.7,41.9,-42.1,507,.2,.152], 'n-butano':[152,37.5,-.5,584,.255,.2],
  'n-pentano':[196.6,33.3,36.1,631,.311,.252,6.84471,1060.793,231.541], 'n-hexano':[234.5,29.7,68.7,664,.368,.301,6.88555,1175.817,224.867],
  'n-heptano':[267,27,98.4,688,.428,.35,6.90253,1267.828,216.823], 'n-octano':[295.6,24.6,125.7,707,.486,.4,6.91874,1351.756,209.1],
  'etileno':[9.2,49.7,-103.8,384,.131,.087], 'propileno':[91.8,45.4,-47.7,521,.181,.14], 'acetileno':[35.2,60.6,-84.7,615,.113,.19],
  'benceno':[288.9,48.3,80.1,884,.259,.21,6.89272,1203.831,219.888], 'tolueno':[318.6,40.5,110.6,870,.316,.263,6.95805,1346.773,219.693],
  'ciclohexano':[280.4,40.2,80.7,779,.308,.21,6.85146,1206.47,223.136], 'metanol':[239.4,79.8,64.7,796,.118,.564,8.08097,1582.271,239.726],
  'etanol':[240.8,60.6,78.3,795,.167,.645,8.1122,1592.864,226.184], 'acetona':[235,46.4,56.1,791,.209,.307,7.11714,1210.595,229.664],
  'acido acetico':[318.8,57.1,117.9,1052,.18,.467,7.38782,1533.313,222.309], 'amoniaco':[132.4,111.3,-33.4,617,.0725,.253], 'cloro':[143.8,76.1,-34,1563,.124,.069],
  'dioxido de azufre':[157.6,77.8,-10,1394,.122,.245], 'sulfuro de hidrogeno':[100.4,88.5,-60.3,789,.0985,.09], 'glicerol':[576.9,74,290,1261,.264,.51] };
const ALIAS = { butano:'n-butano', pentano:'n-pentano', hexano:'n-hexano', heptano:'n-heptano', octano:'n-octano', eteno:'etileno', propeno:'propileno', glicerina:'glicerol' };
const prop = n => { const k = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); return PROP[ALIAS[k] || k]; };
/* presión de vapor en atm: Antoine bajo el punto crítico; si no hay, Lee-Kesler */
function psat(d, T) {
  const [tc, pc, , , , w, A, B, C] = d;
  if (A && T < tc && T > -50) return 10 ** ((T < 60 && A === 7.96681 ? 8.10765 - 1750.286 / (T + 235) : A - B / (T + C))) / 760;
  const t = (T + 273.15) / (tc + 273.15);
  if (t >= 1) return pc * Math.exp(5.373 * (1 + w) * (1 - 1 / t)); /* supercrítico: Wilson */
  return pc * Math.exp(5.92714 - 6.09648 / t - 1.28862 * Math.log(t) + .169347 * t ** 6 + w * (15.2518 - 15.6875 / t - 13.4721 * Math.log(t) + .43577 * t ** 6));
}
/* mezcla ideal en fracciones molares; null si falta composición o datos */
function molares(x) {
  const l = [];
  for (const [j, c] of D.comps.entries()) {
    if (vacio(x[j])) return null;
    const m = num(x[j]); if (!(m > 1e-12)) continue;
    const e = DATOS.especies.find(z => z.n === c), d = prop(c); if (!e || !d) return null;
    l.push({ n: m / e.pm, d, c });
  }
  const t = l.reduce((a, o) => a + o.n, 0);
  return t > 0 ? l.map(o => ({ z: o.n / t, d: o.d, c: o.c })) : null;
}
/* ---------- modelos termodinámicos ---------- */
/* UNIFAC original: subgrupo: [grupo principal, R, Q] */
const SUB = { CH3:[1,.9011,.848], CH2:[1,.6744,.540], CH:[1,.4469,.228], ACH:[3,.5313,.400], ACCH3:[4,1.2663,.968],
  OH:[5,1,1.2], CH3OH:[6,1.4311,1.432], H2O:[7,.92,1.4], CH3CO:[9,1.6724,1.488], COOH:[20,1.3013,1.224] };
/* parámetros de interacción a[m][n] en K, grupos principales en el orden de GP */
const GP = [1,3,4,5,6,7,9,20], AMN = [
  [0,61.13,76.5,986.5,697.2,1318,476.4,663.8], [-11.12,0,167,636.1,637.35,903.8,25.77,537.4],
  [-69.7,-146.8,0,803.2,603.25,5695,-52.1,872.3], [156.4,89.6,25.82,0,-137.1,353.8,84,199],
  [16.51,-50,-44.5,249.1,0,-181,23.39,-202], [300,362.3,377.6,-229.1,289.6,0,-195.4,-14.09],
  [26.76,140.1,365.8,164.5,108.7,472.5,0,669.4], [315.3,62.32,89.86,-151,339.8,-66.17,-297.8,0]];
const GRUPOS = { 'agua':{H2O:1}, 'metanol':{CH3OH:1}, 'etanol':{CH3:1,CH2:1,OH:1}, 'glicerol':{CH2:2,CH:1,OH:3}, 'acetona':{CH3CO:1,CH3:1},
  'acido acetico':{CH3:1,COOH:1}, 'benceno':{ACH:6}, 'tolueno':{ACH:5,ACCH3:1}, 'ciclohexano':{CH2:6}, 'etano':{CH3:2}, 'propano':{CH3:2,CH2:1},
  'n-butano':{CH3:2,CH2:2}, 'n-pentano':{CH3:2,CH2:3}, 'n-hexano':{CH3:2,CH2:4}, 'n-heptano':{CH3:2,CH2:5}, 'n-octano':{CH3:2,CH2:6} };
const grupos = n => { const k = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); return GRUPOS[ALIAS[k] || k]; };
/* coeficientes de actividad; los compuestos sin grupos quedan con gamma = 1 */
function unifac(m, x, T) {
  const g = m.map(o => grupos(o.c)), idx = g.map((v, i) => v ? i : -1).filter(i => i >= 0), res = m.map(() => 1);
  const tot = idx.reduce((t, i) => t + x[i], 0); if (idx.length < 2 || !(tot > 0)) return res;
  const K = Math.max(200, T + 273.15), nom = [...new Set(idx.flatMap(i => Object.keys(g[i])))];
  const psi = (a, b) => Math.exp(-AMN[GP.indexOf(SUB[a][0])][GP.indexOf(SUB[b][0])] / K);
  const PSI = nom.map(a => nom.map(b => psi(a, b)));
  const lnG = X => { const s = X.reduce((a, v) => a + v, 0), th = X.map((v, k) => SUB[nom[k]][2] * v / s), tt = th.reduce((a, v) => a + v, 0);
    const Th = th.map(v => v / tt), den = nom.map((_, q) => Th.reduce((a, v, n) => a + v * PSI[n][q], 0));
    return nom.map((n, k) => SUB[n][2] * (1 - Math.log(den[k]) - Th.reduce((a, v, q) => a + v * PSI[k][q] / den[q], 0))); };
  const xs = idx.map(i => x[i] / tot), nu = idx.map(i => nom.map(n => g[i][n] || 0));
  const r = nu.map(v => v.reduce((a, c, k) => a + c * SUB[nom[k]][1], 0)), q = nu.map(v => v.reduce((a, c, k) => a + c * SUB[nom[k]][2], 0));
  const sr = xs.reduce((a, v, i) => a + v * r[i], 0), sq = xs.reduce((a, v, i) => a + v * q[i], 0);
  const mezcla = lnG(nom.map((_, k) => xs.reduce((a, v, i) => a + v * nu[i][k], 0)));
  idx.forEach((i, j) => {
    const V = r[j] / sr, F = q[j] / sq, puro = lnG(nu[j]);
    const comb = 1 - V + Math.log(V) - 5 * q[j] * (1 - V / F + Math.log(V / F));
    res[i] = Math.exp(comb + nu[j].reduce((a, c, k) => a + c * (mezcla[k] - puro[k]), 0));
  });
  return res;
}
/* ecuaciones cúbicas: [Ωa, Ωb, δ1, δ2, m(ω)] */
const CUB = { srk: [.42748, .08664, 1, 0, w => .48 + 1.574 * w - .176 * w * w], pr: [.45724, .0778, 1 + Math.SQRT2, 1 - Math.SQRT2, w => .37464 + 1.54226 * w - .26992 * w * w] };
/* raíces de Z mayores que B */
function raicesZ(c2, c1, c0, B) {
  const p = c1 - c2 * c2 / 3, q = 2 * c2 ** 3 / 27 - c2 * c1 / 3 + c0, D0 = q * q / 4 + p ** 3 / 27;
  let z;
  if (D0 > 0) z = [Math.cbrt(-q / 2 + Math.sqrt(D0)) + Math.cbrt(-q / 2 - Math.sqrt(D0))];
  else { const r = 2 * Math.sqrt(-p / 3), a = Math.acos(Math.max(-1, Math.min(1, 3 * q / (p * r)))) / 3; z = [0, 1, 2].map(k => r * Math.cos(a - 2 * Math.PI * k / 3)); }
  return z.map(v => v - c2 / 3).filter(v => v > B).sort((a, b) => a - b);
}
/* ln φ de cada componente en una fase (kij = 0) */
function lnPhi(m, x, T, p, liq) {
  const [oa, ob, d1, d2, fm] = CUB[D.modelo];
  const k = m.map(o => { const tr = (T + 273.15) / (o.d[0] + 273.15), pr = p / o.d[1], al = (1 + fm(o.d[5]) * (1 - Math.sqrt(tr))) ** 2;
    return { sa: Math.sqrt(oa * al * pr) / tr, b: ob * pr / tr }; });
  const sa = k.reduce((t, c, i) => t + x[i] * c.sa, 0), A = sa * sa, B = k.reduce((t, c, i) => t + x[i] * c.b, 0), u = d1 + d2, w = d1 * d2;
  const zs = raicesZ((u - 1) * B - 1, A + (w - u) * B * B - u * B, -(A * B + w * B * B + w * B ** 3), B);
  if (!zs.length) return null;
  const Z = liq ? zs[0] : zs[zs.length - 1];
  return k.map(c => c.b / B * (Z - 1) - Math.log(Z - B) - A / (B * (d1 - d2)) * (2 * c.sa / sa - c.b / B) * Math.log((Z + d1 * B) / (Z + d2 * B)));
}
/* constantes de equilibrio K = y/x para una fracción de vapor v */
function Ks(m, T, p, v) {
  const base = m.map(o => psat(o.d, T) / p);
  if (D.modelo !== 'unifac' && !CUB[D.modelo]) return base;
  const norm = l => { const t = l.reduce((a, c) => a + c, 0); return l.map(c => c / t); };
  let K = base;
  for (let it = 0; it < 80; it++) {
    const x = norm(m.map((o, i) => o.z / (1 + v * (K[i] - 1)))), y = norm(x.map((c, i) => c * K[i]));
    let nk;
    if (D.modelo === 'unifac') nk = unifac(m, x, T).map((g, i) => g * base[i]);
    else {
      const l = lnPhi(m, x, T, p, true), g = lnPhi(m, y, T, p, false);
      nk = l && g ? l.map((c, i) => Math.exp(c - g[i])) : null;
      /* solución trivial (una sola fase posible): se usa la estimación ideal */
      if (!nk || nk.every(c => !isFinite(c) || Math.abs(c - 1) < 1e-4)) return base;
    }
    if (nk.some(c => !isFinite(c))) return base;
    const dif = Math.max(...nk.map((c, i) => Math.abs(Math.log(c / K[i]) || 0)));
    K = nk.map((c, i) => it < 25 ? c : Math.sqrt(c * K[i]));
    if (dif < 1e-8) break;
  }
  return K;
}
const rr = (m, T, p, v) => Ks(m, T, p, v).reduce((t, k, i) => t + m[i].z * (k - 1) / (1 + v * (k - 1)), 0);
const biseca = (f, a, b) => { for (let i = 0; i < 60 && b - a > 1e-9; i++) { const c = (a + b) / 2; if (f(c) > 0) a = c; else b = c; } return (a + b) / 2; };
const fvap = (m, T, p) => rr(m, T, p, 0) <= 0 ? 0 : rr(m, T, p, 1) >= 0 ? 1 : biseca(v => rr(m, T, p, v), 0, 1);
const presionDe = (m, T, v) => Math.exp(biseca(l => rr(m, T, Math.exp(l), v), -25, 8));
const tempDe = (m, p, v) => biseca(T => -rr(m, T, p, v), -260, 1500);
/* con dos de fracción de vapor, T y P calcula el tercero */
function flash(x, T, p, v) {
  const m = molares(x);
  if (m && v != null) { if (T == null && p != null) T = tempDe(m, p, v); else if (p == null && T != null) p = presionDe(m, T, v); }
  else if (m && T != null && p != null) v = fvap(m, T, p);
  return { T, p, vf: v };
}
const dato = (c, k) => vacio(c[k]) || !isFinite(num(c[k])) ? null : num(c[k]);
function termo(i) {
  const c = D.corr[i], r = R && R[i];
  return r ? { T: r.T, p: r.p, vf: r.vf } : !ideal() ? { T: dato(c, 'T'), p: dato(c, 'p'), vf: null } : flash(comp(c), dato(c, 'T'), dato(c, 'p'), dato(c, 'vf'));
}
const ideal = () => D.modelo !== 'sin';
/* ---------- densidad y flujo volumétrico ---------- */
/* densidades aproximadas (kg/m³) de los componentes de alimentos */
const denAlim = n => /vinagre/i.test(n) ? 1010 : /grasa|aceite/i.test(n) ? 920 : /prote/i.test(n) ? 1330 : /lactosa/i.test(n) ? 1540 : /az[uú]car|carbo/i.test(n) ? 1590 : /ceniza|sal/i.test(n) ? 2420 : 0;
/* kg/m³ de una mezcla (x = fracciones másicas): líquido con volúmenes aditivos, vapor como gas ideal;
   si hay dos fases se suman los volúmenes y la fracción de vapor se toma como másica (aproximación) */
function rhoMezcla(x, T, p, vf, nom) {
  const t = x.reduce((a, v) => a + Math.max(0, v), 0); if (!(t > 0)) return NaN;
  let vl = 0, mol = 0;
  D.comps.forEach((c, j) => {
    const w = Math.max(0, x[j]) / t; if (w < 1e-12) return;
    const d = prop(c), e = DATOS.especies.find(z => z.n === c), rl = d ? d[3] : denAlim(c);
    if (!rl) throw new Error(`${nom}: ${c} no tiene densidad en la base. Escribe la densidad de la corriente.`);
    vl += w / rl; mol += e ? w / e.pm : NaN;
  });
  const rl = 1 / vl; if (!(vf > 0)) return rl;
  if (T == null || !isFinite(mol)) throw new Error(`${nom}: para el flujo volumétrico de un vapor escribe su temperatura, y que todos sus componentes tengan masa molar.`);
  const rg = (p ?? 1) * 101325 * (1 / mol) / 1000 / (8.314462 * (T + 273.15));
  return vf >= 1 ? rg : 1 / (vf / rg + (1 - vf) / rl);
}
/* densidad de la corriente i: la escrita, o la calculada con su composición, T, p y fase.
   usarR = false dentro del solver (todavía no hay resultados) */
function densidad(i, x, usarR = true) {
  const c = D.corr[i], r = usarR && R && R[i], rh = dato(c, 'rho'); if (rh > 0) return rh;
  x = x || (r ? r.x : comp(c).map(v => num(v) || 0));
  const T = r && r.T != null ? r.T : dato(c, 'T'), p = r && r.p != null ? r.p : (dato(c, 'p') ?? 1);
  let vf = r && r.vf != null ? r.vf : dato(c, 'vf');
  if (vf == null) { if (!ideal()) vf = c.vap ? 1 : 0; else if (T != null) { try { vf = flash(x, T, p, null).vf; } catch (e) {} } }
  return rhoMezcla(x, T, p, vf || 0, c.n);
}
/* fracción de vapor de una corriente ya conocida (T y p) con el modelo ideal */
function fase(r, T) { return r.v0 ?? r.vx ?? flash(r.x, T, r.p ?? 1, null).vf; }
/* entalpía del líquido; sobre el punto de ebullición normal se extrapola con su último Cp */
function hLiq(c, T, d) {
  const h = t => Motor.entalpia(c, t, 'auto');
  if (!d || T < d[2] - .01) return h(T);
  if (T >= d[0]) return Motor.entalpia(c, T, 'g');
  const a = h(d[2] - .01); return a + (a - h(d[2] - 1.01)) * (T - d[2] + .01);
}
/* ficha del componente (doble clic en la lista) */
function hojaComponente(n) {
  const e = DATOS.especies.find(z => z.n === n), d = prop(n);
  const fila = (t, v) => `<tr><td>${t}</td><td>${v ?? 'sin datos'}</td></tr>`;
  hoja(`<h2>${esc(n)}</h2><div class="card"><h3>Propiedades base</h3><table>${fila('Fórmula', e && esc(e.f))}${fila('Peso molecular', e && +e.pm.toFixed(4))}${fila('Punto de ebullición normal [°C]', d && d[2])}${fila('Densidad líquida [kg/m³]', d && d[3])}</table></div>
  <div class="card"><h3>Propiedades críticas</h3><table>${fila('Temperatura [°C]', d && d[0])}${fila('Presión [atm]', d && d[1])}${fila('Volumen [m³/kmol]', d && d[4])}${fila('Factor acéntrico', d && d[5])}</table></div>
  <button class="grande" data-d="cerrar">Cerrar</button>`);
  $('#hoja').oninput = null;
}

/* ---------- dibujo ---------- */
const ancho = () => innerWidth >= 700 && innerWidth > innerHeight;
const P = (x, y) => ancho() ? [y * 1.5, x] : [x, y];
const bl = id => D.bloques.find(b => b.id === id);
/* texto que se puede arrastrar: conserva su desplazamiento (o.lab) y tiene una zona amplia para agarrarlo */
function etiqueta(o, svg, x, y, w, h) {
  const [dx, dy] = o.lab || [0, 0];
  return `<g data-lab="1" transform="translate(${dx} ${dy})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>${svg}</g>`;
}
function lienzo() {
  migraNombres();
  roles(); sincAcc();
  const h = ancho(); let lineas = '', tarjetas = '', puntosTq = '', minX = 0, minY = 0, maxX = h ? 900 : 390, maxY = h ? 390 : 620;
  const ang = (o, d) => h ? (d[0] >= o[0] ? 0 : 180) : (d[1] >= o[1] ? 90 : 270);
  /* hit = trazo transparente ancho para poder agarrar la línea con el mouse o el dedo */
  const linea = (a, b, fin, cls, hit) => {
    let [x1, y1] = a, [x2, y2] = b;
    if (fin) { if (h && Math.abs(x2 - x1) > 30) x2 -= Math.sign(x2 - x1) * 28; else y2 -= Math.sign(y2 - y1) * 28; }
    const d = h ? `M${x1} ${y1}H${(x1 + x2) / 2}V${y2}H${x2}` : `M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}`;
    lineas += `<path class="${cls}" d="${d}" ${fin ? `marker-end="url(#p-${cls})"` : ''}/>${hit ? `<path d="${d}" fill="none" stroke="transparent" stroke-width="16"/>` : ''}`;
  };
  const caja = (x, y, t, l, attr, cls) => {
    const w = 150, al = 28 + 19 * l.length;
    minX = Math.min(minX, x - 80); maxX = Math.max(maxX, x + 80); minY = Math.min(minY, y - al); maxY = Math.max(maxY, y + al);
    tarjetas += `<g ${attr} transform="translate(${x - w / 2} ${y - al / 2})"><rect class="tag" width="${w}" height="${al}" rx="7"/><text class="${cls}" x="8" y="18">${esc(t)}</text>${l.map((s, k) => `<text x="8" y="${38 + 19 * k}">${esc(s)}</text>`).join('')}</g>`;
  };
  /* puertos: entradas por izquierda o arriba, salidas por derecha o abajo; en un mismo lado se reparten */
  const lados = {}, puerto = new Map();
  const reg = (b, pt, ent, key) => {
    if (tanqueB(b) && key[0] !== 'e') { const s = D.corr[+key.slice(1)], off = s && s.tqp && s.tqp[key[0]]; if (off) { const p = tqPuerto(b, off), [bx, by] = P(b.x, b.y); puerto.set(key, { hor: p.L === 'l' || p.L === 'r', sg: p.L === 'l' || p.L === 't' ? -1 : 1, k: 0, q: [bx + p.q[0], by + p.q[1]] }); return; } }
    if (tuboB(b)) {
      const e = finTubo(b, ent ? 'l' : 'r'), [c, sn] = dirT(b);
      const L = Math.abs(c) >= Math.abs(sn) ? ((ent ? c > 0 : c < 0) ? 'l' : 'r') : ((ent ? sn > 0 : sn < 0) ? 't' : 'b');
      (lados[b.id + L] = lados[b.id + L] || []).push({ key, L, bx: e[0], by: e[1], hw: 0, hh: 0, o: 0 }); return;
    }
    const [bx, by] = P(b.x, b.y), dx = pt[0] - bx, dy = pt[1] - by;
    const [hw, hh] = semi(b), L = ent ? (dy < -hh && -dy > -dx ? 't' : 'l') : (dy > hh && dy > dx ? 'b' : 'r');
    (lados[b.id + L] = lados[b.id + L] || []).push({ key, L, bx, by, hw, hh, o: L === 'l' || L === 'r' ? dy : dx }); };
  D.corr.forEach((s, i) => { const pt = P(s.px, s.py); if (s.a) reg(bl(s.a), pt, true, 'a' + i); if (s.de) reg(bl(s.de), pt, false, 'd' + i); });
  D.ener.forEach((e, i) => { if (e.b) reg(bl(e.b), P(e.px, e.py), !(qEner(e) < 0), 'e' + i); });
  Object.values(lados).forEach(l => l.sort((p, q) => p.o - q.o).forEach((p, k) => {
    const off = (k - (l.length - 1) / 2) * Math.min(16, 40 / Math.max(1, l.length - 1)), hor = p.L === 'l' || p.L === 'r', sg = p.L === 'l' || p.L === 't' ? -1 : 1;
    puerto.set(p.key, { hor, sg, k, q: hor ? [p.bx + sg * p.hw, p.by + off] : [p.bx + off, p.by + sg * p.hh] }); }));
  /* la línea termina dentro de la flecha grande (sin punta suelta) y la flecha toma su dirección */
  const giro = new Map();
  const union = (pt, key, haciaBloque, cls, extra = '') => {
    const { hor, sg, q, k } = puerto.get(key);
    let pts;
    if (hor) {
      const ex = q[0] + sg * 22, m = (pt[0] - ex) * sg >= 0 ? (pt[0] + q[0]) / 2 + sg * k * 7 : ex;
      pts = [pt, [m, pt[1]], [m, q[1]], q];
    } else if (Math.abs(pt[0] - q[0]) > 30 && (pt[1] - q[1]) * sg > 0) pts = [pt, [q[0], pt[1]], q];
    else { const m = (pt[1] - q[1]) * sg > 30 ? (pt[1] + q[1]) / 2 : q[1] + sg * 22; pts = [pt, [pt[0], m], [q[0], m], q]; }
    /* dirección del tramo que toca la flecha grande */
    const o = pts.find(p => Math.hypot(p[0] - pt[0], p[1] - pt[1]) > 1) || q;
    const ang = Math.abs(o[0] - pt[0]) > 1 ? (o[0] > pt[0] ? 0 : 180) : (o[1] > pt[1] ? 90 : 270);
    giro.set(key, haciaBloque ? ang : (ang + 180) % 360);
    const d = 'M' + (haciaBloque ? pts : [...pts].reverse()).map(p => p.join(' ')).join('L');
    lineas += `<path class="${cls}${extra}" d="${d}" ${haciaBloque ? `marker-end="url(#p-${extra.includes('en') ? 'e' : cls})"` : ''}/><path d="${d}" fill="none" stroke="transparent" stroke-width="16"/>`;
    if (key[0] !== 'e') { const ii = +key.slice(1), sx = D.corr[ii], bb = sx && bl(key[0] === 'a' ? sx.a : sx.de); if (bb && tanqueB(bb)) puntosTq += tqPunto(sx, key[0], puerto.get(key), ii); }
  };
  D.corr.forEach((s, i) => {
    const pt = P(s.px, s.py), a = s.de && P(bl(s.de).x, bl(s.de).y), b = s.a && P(bl(s.a).x, bl(s.a).y), k = completa(i) ? 'm' : 'n', enl = a && b;
    /* la flecha de materia queda sobre la línea: equipo → flecha → equipo */
    lineas += `<g data-s="${i}">`;
    if (a) union(pt, 'd' + i, false, k); if (b) union(pt, 'a' + i, true, k);
    lineas += '</g>';
    const rot = b ? giro.get('a' + i) : a ? giro.get('d' + i) : 0, der = !h && (a || b);
    const [x, y] = pt, l = etiquetas(i);
    minX = Math.min(minX, x - 130); maxX = Math.max(maxX, x + (der ? 280 : 130)); minY = Math.min(minY, y - 32); maxY = Math.max(maxY, y + 44 + 26 * l.length);
    if (s.lab) { const [u, w] = [x + s.lab[0], y + s.lab[1]]; minX = Math.min(minX, u - 90); maxX = Math.max(maxX, u + 200); minY = Math.min(minY, w - 32); maxY = Math.max(maxY, w + 44 + 26 * l.length); }
    const nm = `<text class="t${k}" ${der ? 'x="26" y="-4"' : 'text-anchor="middle" y="25"'}>${esc(s.n + (s.rol ? ` (${s.rol})` : ''))}</text>`;
    const fl = t => { let m; return (m = t.match(/^Fracción vapor (.*)$/)) ? ['Fracción vapor', m[1]] : (m = t.match(/^(.*): (.*)$/)) ? [m[1], m[2]] : (m = t.match(/^([TP]) (.*)$/)) ? [m[1], m[2]] : [/mol/.test(t) ? 'Flujo molar' : /(m³|ft³|gal|bbl|L)\//.test(t) ? 'Flujo vol.' : 'Flujo', t]; };
    const tx = der ? 30 : -118, ty = der ? 4 : 36, TW = 236, RH = 26;
    const ls = l.length ? `<g class="tabla"><rect class="tbl" x="${tx}" y="${ty}" width="${TW}" height="${RH * l.length}"/><line class="tbl" x1="${tx + 104}" x2="${tx + 104}" y1="${ty}" y2="${ty + RH * l.length}"/>${l.map(([t, puesto], j) => { const [n1, v1] = fl(t); return `${j ? `<line class="tbl" x1="${tx}" x2="${tx + TW}" y1="${ty + RH * j}" y2="${ty + RH * j}"/>` : ''}<text x="${tx + 6}" y="${ty + RH * j + 18}" font-size="15">${esc(n1)}</text><text ${puesto ? 'class="dato" ' : ''}x="${tx + TW - 6}" text-anchor="end" y="${ty + RH * j + 18}" font-size="15">${esc(v1)}</text>`; }).join('')}</g>` : '';
    tarjetas += `<g data-s="${i}" transform="translate(${x} ${y})"><rect x="-28" y="-16" width="56" height="48" fill="transparent"/><path class="flu ${k}${enl ? ' lk' : ''}" transform="rotate(${rot})" d="M-18-4H4V-10L20 0L4 10V4H-18Z"/>${etiqueta(s, nm + ls, der ? 22 : -118, der ? -18 : 13, 250, 40 + 26 * l.length)}</g>`;
  });
  D.ener.forEach((e, i) => {
    const pt = P(e.px, e.py), b = e.b && bl(e.b), bp = b && P(b.x, b.y), Q = qEner(e), sale = Q != null && Q < 0, [x, y] = pt, der = !h && bp;
    const ke = Q == null ? 'n' : 'm';
    if (bp) { lineas += `<g data-e="${i}">`; union(pt, 'e' + i, !sale, ke, ' en'); lineas += '</g>'; }
    const rot = bp ? giro.get('e' + i) : 0;
    minX = Math.min(minX, x - 130); maxX = Math.max(maxX, x + (der ? 280 : 130)); minY = Math.min(minY, y - 32); maxY = Math.max(maxY, y + 62);
    tarjetas += `<g data-e="${i}" transform="translate(${x} ${y})"><rect x="-28" y="-16" width="56" height="48" fill="transparent"/><path class="flu en ${ke}" transform="rotate(${rot})" d="M-18-4H4V-10L20 0L4 10V4H-18Z"/>${etiqueta(e, `<text class="t${ke}" ${der ? 'x="26" y="-4"' : 'text-anchor="middle" y="25"'}>${esc(e.n)}</text><text ${dado(e) ? 'class="dato" ' : ''}${der ? 'x="26" y="15"' : 'text-anchor="middle" y="44"'}>${esc(Q == null ? 'Q = ?' : `Q = ${red(conv(Q, 'Q', uni(e, 'Q'), 1))} ${uni(e, 'Q')}`)}</text>`, der ? 22 : -75, der ? -18 : 13, 150, 52)}</g>`;
  });
  D.bloques.forEach(b => {
    const [x, y] = P(b.x, b.y), Q = R && calor(b);
    if (!b.tren && Q && Math.abs(Q) > .05 && !D.ener.some(e => e.b === b.id)) {
      const q = h ? [x, y + 110] : [x - 130, y];
      linea(q, [x, y], false, 'm en'); caja(q[0], q[1], Q > 0 ? 'Q entra' : 'Q sale', [red(conv(Math.abs(Q), 'Q', unidades('Q')[0], 1)) + ' ' + unidades('Q')[0]], '', 'tm');
    }
    /* en los evaporadores del tren: coeficiente U y área */
    const datos = b.tren ? [...(b.U ? [`U = ${b.U} W/m²·K`] : []), ...(R && R.trenes ? [`A = ${R.trenes.get(b.tren).Am.toFixed(1)} m²`] : [])] : [];
    if (b.lab) { minX = Math.min(minX, x + b.lab[0]); maxX = Math.max(maxX, x + b.lab[0] + 210); minY = Math.min(minY, y + b.lab[1] - 40); maxY = Math.max(maxY, y + b.lab[1] + 40); }
    minX = Math.min(minX, x - 100); maxX = Math.max(maxX, x + 200); minY = Math.min(minY, y - 40 - (h && b.tren ? 19 * (datos.length + 1) : 0)); maxY = Math.max(maxY, y + 50 + (h && b.tren ? 0 : 19 * datos.length));
    const nl = datos.length + 1, top = -42 - 19 * (nl - 1);
    const juntos = h && b.tren ? etiqueta(b, `<text class="nom" text-anchor="middle" x="0" y="${top}">${esc(b.n)}</text>${datos.map((t, k) => `<text text-anchor="middle" x="0" y="${top + 19 * (k + 1)}">${esc(t)}</text>`).join('')}`, -90, top - 18, 180, 19 * nl + 12) : '';
    if (b.en && b.en2 && bl(b.en) && bl(b.en2)) {
      const dA = salida(bl(b.en), b.ext), dB = salida(bl(b.en2), b.ext2), Lb = 26;
      const dd = `M${-dA[0] * Lb} ${-dA[1] * Lb}L0 0L${-dB[0] * Lb} ${-dB[1] * Lb}`;
      tarjetas += `<g data-b="${b.id}" transform="translate(${x} ${y})"><circle r="24" fill="transparent"/><path class="cod${origen === b.id ? ' sel' : ''}" d="${dd}"/><path class="codi" d="${dd}"/>${etiqueta(b, `<text class="nom" text-anchor="middle" y="46">${esc(b.n)}</text>`, -80, 30, 160, 22)}</g>`;
    } else if (b.en && b.ext) {
      const rot = b.rot || 0;
      tarjetas += `<g data-b="${b.id}" transform="translate(${x} ${y})"><g transform="rotate(${rot})"><g transform="scale(.8)"><rect class="blq${origen === b.id ? ' sel' : ''}" x="-28" y="-28" width="56" height="56" rx="12"/>${iconoBloque(b)}</g><line class="ic" x1="0" y1="-23" x2="0" y2="-31"/><circle class="tasa rot" data-hr="1" cx="0" cy="-36" r="6"/></g>${etiqueta(b, `<text class="nom" text-anchor="middle" y="52">${esc(b.n)}</text>`, -80, 36, 160, 22)}</g>`;
    } else if (b.en) {
      const t = bl(b.en), ta = t ? (t.ang || 0) : 0, lb = b.eq && esBomba(b.eq) && window.Tuberias ? (Tuberias.etiquetasBombaD || Tuberias.etiquetasBomba)(b, ctxBomba(b)) : [];
      tarjetas += `<g data-b="${b.id}" transform="translate(${x} ${y})"><g transform="rotate(${ta}) scale(.72)"><rect class="blq${origen === b.id ? ' sel' : ''}" x="-28" y="-28" width="56" height="56" rx="12"/>${iconoBloque(b)}</g>${etiqueta(b, `<text class="nom" text-anchor="middle" y="46">${esc(b.n)}</text>` + lb.map((z, k) => `<text text-anchor="middle" y="${46 + 19 * (k + 1)}">${txtDato(z)}</text>`).join(''), -110, 30, 220, 22 + 19 * lb.length)}</g>`;
    } else if (tanqueB(b)) {
      const nl = tqLineas(b).length;
      minX = Math.min(minX, x - tqW(b) - 90); maxX = Math.max(maxX, x + tqW(b) + 90); minY = Math.min(minY, y - tqH(b) - 75 - 19 * nl); maxY = Math.max(maxY, y + tqH(b) + 35);
      tarjetas += dibujaTanque(b, x, y, origen === b.id);
    } else if (tuboB(b)) {
      const [hw] = semi(b), r = rad(b), ang = b.ang || 0, tr = ang > 90 && ang <= 270 ? 180 : 0;
      /* datos que el usuario marcó en "Mostrar" (caudal, Reynolds, f), debajo de la tubería */
      const lt0 = window.Tuberias ? (Tuberias.etiquetasD || Tuberias.etiquetas)(b, ctxTubo(b)) : [], ext = Math.abs(hw * Math.sin(r)) + Math.abs(16 * Math.cos(r)), yb = ext + 22;
      /* rótulo en dos líneas: "Acero comercial (Tubería 1)" y "Ced-40, NPS 2in, DN50mm" */
      const rot = window.Tuberias ? Tuberias.rotulo(b) : [`${EQ[b.eq].n} (${b.n})`];
      const cab = [rot[0]], resto = [...rot.slice(1), ...lt0], nl = cab.length + resto.length;
      const ex = Math.abs(hw * Math.cos(r)) + 24, ey = Math.abs(hw * Math.sin(r)) + 50;
      minX = Math.min(minX, x - ex); maxX = Math.max(maxX, x + ex); minY = Math.min(minY, y - ey - 19 * nl); maxY = Math.max(maxY, y + ey);
      const ty = -ext - 10 - 19 * (nl - 1);
      tarjetas += `<g data-b="${b.id}" transform="translate(${x} ${y})">${etiqueta(b, [...cab.map((s, k) => `<text class="nom" text-anchor="middle" y="${ty + 19 * k}">${esc(s)}</text>`), ...resto.map((s, k) => `<text text-anchor="middle" y="${ty + 19 * (cab.length + k)}">${txtDato(s)}</text>`)].join(''), -140, ty - 20, 280, 24 + 19 * (nl - 1))}<g transform="rotate(${ang})"><rect class="blq${origen === b.id ? ' sel' : ''}" x="${-hw}" y="-16" width="${2 * hw}" height="32" rx="5"/><path class="ic" d="M${-hw + 10} -16V16M${hw - 10} -16V16"/><text class="ict" y="4" text-anchor="middle" transform="rotate(${tr})">${esc(EQ[b.eq].code || '')}</text><circle class="tasa" data-hl="l" cx="${-hw}" cy="0" r="7"/><circle class="tasa" data-hl="r" cx="${hw}" cy="0" r="7"/><line class="ic" x1="0" y1="-16" x2="0" y2="-28"/><circle class="tasa rot" data-hr="1" cx="0" cy="-34" r="6"/></g></g>`;
    } else tarjetas += `<g data-b="${b.id}" transform="translate(${x} ${y})"><rect class="blq${origen === b.id ? ' sel' : ''}" x="-28" y="-28" width="56" height="56" rx="12"/>${iconoBloque(b)}${h && b.tren ? juntos : etiqueta(b, `<text class="nom" x="34" y="-22">${esc(b.n)}</text>${h ? '' : datos.map((t, k) => `<text x="34" y="${6 + 19 * k}">${esc(t)}</text>`).join('')}`, 31, -32, 170, h || !datos.length ? 26 : 26 + 19 * datos.length)}${h && !b.tren && datos.length ? etiqueta(b, datos.map((t, k) => `<text text-anchor="middle" x="0" y="${54 + 19 * k}">${esc(t)}</text>`).join(''), -90, 34, 180, 12 + 19 * datos.length) : ''}</g>`;
  });
  const altD = dibujaAlturas(); if (altD.svg) { minX = Math.min(minX, altD.x0); maxX = Math.max(maxX, altD.x1); minY = Math.min(minY, altD.y0); maxY = Math.max(maxY, altD.y1); }
  const infD = dibujaInfoSis(); if (infD.svg) { minX = Math.min(minX, infD.x0); maxX = Math.max(maxX, infD.x1); minY = Math.min(minY, infD.y0); maxY = Math.max(maxY, infD.y1); }
  /* deja sitio a la paleta para que no tape el último efecto */
  if (D.trenes.length && ancho() && !$('#diag').classList.contains('sinpal')) maxX += (maxX - minX) * .2;
  const flecha = (c, col) => `<marker id="p-${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`;
  /* con zoom o desplazamiento manual la vista se conserva; si no, se ajusta al contenido */
  if (vista) $('#lz').setAttribute('viewBox', `${vista.x} ${vista.y} ${vista.w} ${vista.h}`);
  else if (!(arr && arr.movio)) $('#lz').setAttribute('viewBox', `${minX} ${minY} ${maxX - minX} ${maxY - minY}`);
  $('#lz').innerHTML = `<defs>${flecha('m', '#1565c0')}${flecha('n', '#c62828')}${flecha('q', '#a5204a')}${flecha('e', '#ff6a00')}</defs>${lineas}${tarjetas}${altD.svg}${infD.svg}${puntosTq}`;
}
const aviso = t => $('#dsub').textContent = t;
/* Simular: amarillo sin simular, verde solo si la simulación salió bien */
const invalido = () => R.some(r => r.F < -1e-6 || r.x.some(x => x < -1e-6 || x > 1.000001));
function semaforo() {
  const listo = !!R && R.length > 0 && !invalido();
  const l = $('#luz'); if (l) l.className = listo ? 'ok' : 'mal';
  document.querySelectorAll('[data-d=resolver]:not(.ib)').forEach(b => { b.classList.toggle('listo', listo); b.textContent = listo ? '✓ Simulado' : '▶ Simular'; });
}
function pintar() {
  semaforo();
  lienzo();
  document.querySelectorAll('[data-d=unir]').forEach(b => b.classList.toggle('on', modo === 'unir'));
  $('[data-d=borrar]').classList.toggle('on', modo === 'borrar');
  document.querySelectorAll('[data-d=deshacer]').forEach(b => b.disabled = !D.nombre || !hist.length);
  mensajes();
  aviso(modo === 'unir' ? 'Arrastra desde una corriente o bloque hasta su destino' : modo === 'borrar' ? 'Toca lo que quieres borrar' : R ? 'Resuelto' : 'Arrastra para mover · doble clic para abrir · rueda = zoom');
}
function mensajes() {
  const m = [];
  D.bloques.forEach(b => {
    if (b.en || intermedia(b)) return; /* accesorios, codos y tuberías intermedias no llevan corrientes */
    const mio = id => id === b.id || (tuboB(b) && !!id && repTramo(id) === b.id);
    if (!b.tren && !D.corr.some(c => mio(c.a) || mio(c.de)) && !D.ener.some(e => e.b === b.id)) return; /* equipo suelto: se ignora */
    if (!D.corr.some(c => mio(c.a))) m.push(`${b.n}: requiere una corriente de entrada`);
    if (!D.corr.some(c => mio(c.de))) m.push(`${b.n}: requiere una corriente de salida`);
  });
  D.corr.forEach(c => {
    if (!c.a && !c.de) m.push(`Corriente ${c.n}: sin conectar`);
    else if (!R && !c.tren && D.comps.some((z, j) => vacio(c.x[j]))) m.push(`Corriente ${c.n}: composiciones desconocidas`);
  });
  D.ener.forEach(e => { if (!e.b) m.push(`Energía ${e.n}: sin conectar`); });
  const mg = $('#msgs'); if (mg) mg.innerHTML = m.map(esc).join('<br>') || (R ? 'Resuelto' : 'Datos conectados: presiona Simular');
}
function cambio() { R = null; guardar(); pintar(); }
/* ---------- hojas ---------- */
let posHoja = null, mueve = null;
const hoja = h => { $('#hoja').classList.remove('claro'); $('#hoja').innerHTML = `<div class="panel"><div class="agarre">⠿ Mantén pulsado para mover</div><button class="x cerrar" data-d="cerrar">×</button>${h}</div>`; $('#hoja').hidden = false; if (posHoja) Object.assign($('#hoja .panel').style, posHoja); };
/* consultar una hoja NO invalida la simulación: cada edición que cambia datos ya hace R = null */
const cerrar = () => { $('#hoja').hidden = true; posHoja = null; guardar(); if (pest === 'sim') pintar(); };
const campo = (t, k, v, ph = '') => `<label class="campo">${t}<input data-f="${k}" value="${esc(v)}" placeholder="${ph}"></label>`;
function reacBloque(b) {
  if (b.t !== 'rea') return '';
  const filas = D.reac.map(r => {
    const on = !b.reac || b.reac.includes(r.n), d = (b.conv || {})[r.n] || {}, react = Object.keys(r.nu).filter(c => r.nu[c] < 0);
    return `<div style="margin-bottom:8px"><label><input type="checkbox" data-rx="${esc(r.n)}"${on ? ' checked' : ''}> <b>${esc(r.n)}</b>: ${esc(eqn(r))}</label>
    <label class="campo">Conversión (%)<input data-cv="${esc(r.n)}" inputmode="decimal" value="${esc(d.X ?? '')}" placeholder="Ej. 80"></label>
    <label class="campo">del reactivo<select data-cb="${esc(r.n)}">${react.map(c => `<option${c === base(r, d) ? ' selected' : ''}>${esc(c)}</option>`).join('')}</select></label>
    <label class="campo">ΔH (kJ/mol)<input data-dh="${esc(r.n)}" value="${esc(d.H ?? '')}" placeholder="${dHtabla(r) ?? 'escribir valor'}"></label></div>`;
  }).join('');
  return `<div class="card"><h3>Reacciones</h3>${filas || '<small>Aún no hay reacciones creadas.</small><br>'}<button class="btn" data-d="nuevareac">+ Añadir reacción</button></div>`;
}
function enerBloque(b) {
  return `<div class="col" style="min-height:0;margin-bottom:8px"><h3>Entradas de energía (opcional)</h3>${D.ener.map((e, i) => e.b === b.id ? `<div class="item"><button class="nombre" data-d="ener" data-o="${i}">${esc(e.n)}</button><button class="x" data-d="soltarE" data-o="${i}" title="Desconectar">×</button></div>` : '').join('')}
  <select data-con="ene" style="width:100%"><option value="">&lt;&lt; Energía &gt;&gt;</option>${D.ener.filter(e => !e.b).map(e => `<option value="${esc(e.n)}">${esc(e.n)}</option>`).join('')}<option value="+">+ Nueva energía</option></select></div>`;
}
function salidasReactor(b) {
  const par = roles().get(b.id);
  if (!par) return '';
  const elegir = (rol, t) => `<label class="campo">${t}<select data-rol="${rol}">${[par.V, par.L].map(i => `<option value="${i}"${i === par[rol] ? ' selected' : ''}>Corriente ${esc(D.corr[i].n)}</option>`).join('')}</select></label>`;
  return `<div class="card"><h3>Salidas del reactor</h3>${elegir('V', 'Salida de vapor')}${elegir('L', 'Salida de líquido')}<small>Se separan a la temperatura que escribas en una de las dos.</small></div>`;
}
const MOSTRAR = [['F', 'Flujo'], ['T', 'Temperatura'], ['p', 'Presión'], ['x', 'Sólidos (%)'], ['h', 'Entalpía']];
const TODO = { F: true, T: true, p: true, x: true, h: true };
const NOMBRE_LINEA = { F: 'Alimentación', S: 'Vapor vivo', s: 'Condensado', V: 'Vapor del efecto', L: 'Líquido concentrado' };
function hojaLinea(s, tab) {
  const t = trenDe(s.tren), i = D.corr.indexOf(s), r = R && R[i], v = s.ver || { F: true, T: true, x: true }, ult = s.k === t.n;
  const campo = (k, texto, valor, ej) => `<label class="campo">${texto}<input inputmode="decimal" data-f="${k}" value="${esc(valor)}" placeholder="${esc(ej)}"></label>`;
  const kgh = vacio(s.F) ? '' : red(num(s.F) / 1000), kpa = vacio(s.p) ? '' : red(num(s.p) * 101.325);
  const entradas = s.r === 'F' ? campo('F', 'Flujo (kg/h)', kgh, 'Ej. 22680') + campo('T', 'Temperatura (°C)', s.T, 'Ej. 60') + campo('w', 'Sólidos (%)', s.w, 'Ej. 20')
    : s.r === 'S' || s.r === 'V' && ult ? campo('p', 'Presión (kPa abs.)', kpa, s.r === 'S' ? 'Ej. 205.5' : 'Ej. 13.4') + campo('T', 'o temperatura de saturación (°C)', s.T, 'uno de los dos')
    : s.r === 'L' && ult ? campo('w', 'Sólidos del producto (%)', s.w, 'Ej. 50') : '<div class="info">Esta línea no necesita datos: se calcula al simular.</div>';
  const solucion = s.r === 'F' ? `<div class="info">Solución: ${esc((Efectos.SOL[t.sol] || [t.sol])[0])}. Se cambia con doble clic en el evaporador.</div>` : '';
  const res = () => { const z = R && R[D.corr.indexOf(s)]; if (!z) return '';
    const f = (a, b) => `<tr><td>${a}</td><td>${b}</td></tr>`;
    return `<div class="card"><h3>Resultados</h3><table>${f('Flujo', dec1(z.F / 1000) + ' kg/h')}${f('Temperatura', dec1(z.T) + ' °C')}${z.Tsat == null ? '' : f('T de saturación (condensa)', dec1(z.Tsat) + ' °C')}${z.E > 0.005 ? f('Sobrecalentamiento (EPE)', dec1(z.E) + ' °C') : ''}${z.p == null ? '' : f('Presión', dec1(z.p * 101.325) + ' kPa')}${z.w == null ? '' : f('Sólidos', dec1(z.w * 100) + ' %')}${f('Entalpía', dec1(z.H) + ' kJ/kg')}</table></div>`; };
  const cuerpo = tab === 'ver'
    ? `<table>${MOSTRAR.map(([k, n]) => `<tr><td><label><input type="checkbox" data-ver="${k}" ${v[k] ? 'checked' : ''}> ${n}</label></td></tr>`).join('')}</table><button class="btn" data-d="todotren">Mostrar todo en todas las líneas</button>`
    : solucion + entradas + `<div id="evres">${res()}</div>`;
  hoja(`<h2>${esc(NOMBRE_LINEA[s.r])}: ${esc(s.n)}</h2><div class="seg">${[['cond', 'Condiciones'], ['ver', 'Mostrar']].map(([k, n]) => `<button data-d="ws" data-o="${k}" class="${(tab === 'ver') === (k === 'ver') ? 'on' : ''}">${n}</button>`).join('')}</div>${cuerpo}
  <button class="btn" data-d="todotren">Mostrar todo</button><button class="grande" data-d="simtren">Simular</button><button class="btn" data-d="cerrar">Cerrar</button>`);
  $('#hoja').dataset.s = i;
  $('#hoja').oninput = e => {
    const m = e.target.dataset.ver;
    if (m) { s.ver = { ...v, ...(s.ver || {}), [m]: e.target.checked }; guardar(); return lienzo(); }
    const k = e.target.dataset.f; if (!k) return;
    const z = e.target.value;
    s[k] = k === 'F' ? conv(z, 'F', 'kg/h', 0) : k === 'p' ? conv(z, 'p', 'kPa', 0) : z;
    if (k === 'p' || k === 'T' && s.r !== 'F') { const otro = k === 'p' ? 'T' : 'p'; s[otro] = ''; $(`#hoja [data-f="${otro}"]`).value = ''; }
    R = null; $('#evres').innerHTML = ''; guardar(); lienzo();
  };
}
function hojaEfecto(b, nota = '', bien = false) {
  const t = trenDe(b.tren), bs = D.bloques.filter(z => z.tren === t.id).sort((p, q) => p.k - q.k);
  const campo = (z, k, texto, ej) => `<label class="campo">${texto}<input inputmode="decimal" data-ev="${z.k}:${k}" value="${esc(z[k] ?? '')}" placeholder="${ej}"></label>`;
  const res = () => { const r = R && R.trenes && R.trenes.get(t.id); if (!r) return '';
    const f = (a, v) => `<tr><td>${a}</td>${v.map(z => `<td>${z}</td>`).join('')}</tr>`, u = v => v.map(dec1);
    return `<div class="ok"><b>Área de cada efecto: ${r.Am.toFixed(1)} m²</b><br>Vapor vivo S = ${r.S.toFixed(0)} kg/h · Economía = ${r.eco.toFixed(2)}<br>Áreas igualadas en ${r.it} iteraciones</div>
    <div class="card scroll"><table><tr><th>Efecto</th>${r.V.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr>${f('T ebullición °C', u(r.T))}${f('T saturación vapor °C', u(r.Te))}${f('EPE °C', u(r.E))}${f('ΔT °C', u(r.dT))}${f('V kg/h', r.V.map(Math.round))}${f('L kg/h', r.L.map(Math.round))}${f('Sólidos %', u(r.x.map(z => z * 100)))}${f('h líquido kJ/kg', u(r.hL))}${f('H vapor kJ/kg', u(r.H))}${f('Q kW', r.Q.map(Math.round))}${f('Área m²', u(r.A))}</table></div>`; };
  hoja(`<h2>Evaporador de ${t.n} efecto${t.n > 1 ? 's' : ''}</h2>
  <label class="campo">Número de efectos<select data-ev="n">${[1, 2, 3].map(k => `<option${k === t.n ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
  <label class="campo">Solución<select data-ev="sol">${Object.entries(Efectos.SOL).map(([k, z]) => `<option value="${k}"${k === t.sol ? ' selected' : ''}>${z[0]}</option>`).join('')}</select></label>
  <div class="card"><h3>Coeficientes globales U (W/m²·K)</h3>${bs.map((z, i) => campo(z, 'U', 'U de ' + esc(z.n), 'Ej. ' + [3123, 1987, 1136][i])).join('')}</div>
  ${tarjetaEPE(t, bs, campo)}
  <small>Los datos de F, S, el producto y la presión final se escriben en sus líneas.</small>
  <small>Con EPE, el vapor sale del líquido a la temperatura de ebullición de la solución (sobrecalentado). Su condensado en el siguiente efecto está a la temperatura de saturación, un poco menor.</small>
  ${nota ? `<div class="${bien ? 'ok' : 'mal'}">${esc(nota)}</div>` : ''}<div id="evres">${res()}</div>
  <button class="btn" data-d="todotren">Mostrar todo</button><button class="grande" data-d="simbloque">Simular</button><button class="btn" data-d="cerrar">Cerrar</button>`);
  const eq = $('#eqin'); if (eq) eq.setSelectionRange(eq.value.length, eq.value.length); /* la calculadora sigue al final */
  $('#hoja').dataset.b = b.id;
  $('#hoja').oninput = e => {
    if (e.target.dataset.ev === 'eq') { t.eq = e.target.value; R = null; $('#evres').innerHTML = ''; $('#eqver').innerHTML = vistaEPE(t); guardar(); return lienzo(); }
    const m = /^(\d):(\w)$/.exec(e.target.dataset.ev || ''); if (!m) return;
    bs[m[1] - 1][m[2]] = e.target.value; R = null; $('#evres').innerHTML = ''; guardar(); lienzo();
  };
}
/* hoja de una tubería: botones horizontales arriba, uno por sección (Conexiones, Tubería, Accesorios, Mostrar) */
let secAct = 'tub';
const SECS = [['con', 'Conexiones'], ['tub', 'Tubería'], ['acc', 'Accesorios'], ['mos', 'Mostrar']];
const barraSec = alerta => `<div class="secbar"><div class="sectabs">${SECS.map(([k, n]) => `<button type="button" data-d="vsec" data-o="${k}"${k === 'con' && alerta ? ' class="al"' : ''}>${n}</button>`).join('')}<button type="button" data-d="vsec" data-o="res" hidden>Resultado</button></div><button type="button" class="seccalc" data-tf-calc="1">Calcular</button></div>`;
function verSeccion(k) {
  const h = $('#hoja'); if (!h) return; secAct = k;
  h.querySelectorAll('[data-sec]').forEach(el => { el.hidden = el.dataset.sec !== k; });
  h.querySelectorAll('.sectabs button').forEach(bt => { bt.classList.toggle('on', bt.dataset.o === k); if (bt.dataset.o === 'res' && k === 'res') bt.hidden = false; });
}
function hojaBloque(b, nota = '', bien = false) {
  if (b.tren) return hojaEfecto(b, nota, bien);
  if (b.en) { const t = bl(b.en); hoja(`<h2>${esc(b.eq || TIPOS[b.t][0])}: ${esc(b.n)}</h2>${campo('Nombre', 'n', b.n)}<div class="ok">${b.en2 ? `Codo que une las tuberías «${esc(t ? t.n : '')}» y «${esc(bl(b.en2) ? bl(b.en2).n : '')}». Si lo arrastras, se suelta; las dos tuberías se mueven juntas.` : (b.ext ? 'Codo en la punta de' : 'Enganchado a') + ' la tubería «' + esc(t ? t.n : '') + '». ' + (b.ext ? 'Arrástralo a la otra punta, o gíralo con el círculo de arriba o con los botones.' : 'Arrástralo a la izquierda o a la derecha sobre el tubo; si lo sacas del tubo, se suelta.')}</div>${b.ext && !b.en2 ? '<div class="fila"><button class="btn" data-d="rotAcc" data-o="-45">↺ 45°</button><button class="btn" data-d="rotAcc" data-o="45">↻ 45°</button><button class="btn" data-d="rotAcc" data-o="90">↻ 90°</button><button class="btn" data-d="rotAcc" data-o="180">Voltear</button></div>' : ''}${b.eq && esBomba(b.eq) && window.Tuberias ? Tuberias.formularioBomba(b, ctxBomba(b)) : ''}<button class="btn" data-d="soltarAcc">Soltar del tubo</button> <button class="btn" data-d="cerrar">Cerrar</button>`); $('#hoja').oninput = e => { if (e.target.dataset.f === 'n') { b.n = e.target.value; guardar(); lienzo(); } }; if (b.eq && esBomba(b.eq) && window.Tuberias) Tuberias.enlazarBomba($('#hoja'), b, guardar, ctxBomba(b)); $('#hoja').dataset.b = b.id; return; }
  const columna = (k, titulo) => {
    const mio = k === 'ent' ? 'a' : 'de', otro = k === 'ent' ? 'de' : 'a';
    const libres = D.corr.filter(c => !c[mio] && c[otro] !== b.id);
    return `<div class="col"><h3>${titulo}</h3>${D.corr.map((c, i) => c[mio] === b.id ? `<div class="item"><button class="nombre" data-d="corr" data-o="${i}">${esc(c.n)}</button><button class="x" data-d="soltar" data-o="${k}:${i}" title="Desconectar">×</button></div>` : '').join('')}
    <select data-con="${k}" style="width:100%"><option value="">&lt;&lt; Corriente &gt;&gt;</option>${libres.map(c => `<option value="${esc(c.n)}">Corriente ${esc(c.n)}</option>`).join('')}<option value="+">+ Nueva corriente</option></select></div>`;
  };
  const falta = tanqueB(b) || (!D.corr.some(c => c.a === b.id || c.de === b.id) && !D.ener.some(e => e.b === b.id)) ? '' : !D.corr.some(c => c.a === b.id) ? 'Requiere una corriente de entrada' : !D.corr.some(c => c.de === b.id) ? 'Requiere una corriente de salida' : '';
  const tub = !!(b.eq && esTubo(b.eq) && window.Tuberias);
  hoja(`<h2>${esc(b.eq || TIPOS[b.t][0])}: ${esc(b.n)}</h2>${tub ? barraSec(!!falta && !intermedia(b)) : ''}${tub ? '<div data-sec="tub">' : ''}${campo('Nombre', 'n', b.n)}${b.eq && esTubo(b.eq) ? `<div class="fila"><button class="btn" data-d="angTubo" data-o="0">Horizontal</button><button class="btn" data-d="angTubo" data-o="90">Vertical</button><button class="btn" data-d="angTubo" data-o="+45">↻ 45°</button></div>` : ''}${tub ? '</div>' : ''}${tub ? Tuberias.formulario(b, ctxTubo(b)) : ''}${b.eq && esTanque(b.eq) ? hojaTanque(b) : ''}${b.eq && esBomba(b.eq) && window.Tuberias ? Tuberias.formularioBomba(b, ctxBomba(b)) : ''}${tub ? '<div data-sec="con">' : ''}<div class="cols">${columna('ent', 'Entradas')}${columna('sal', 'Salidas')}</div>
  <small>Elige una corriente de la lista o crea una nueva.</small>
  ${enerBloque(b)}
  ${salidasReactor(b)}
  ${reacBloque(b)}
  <div class="${!bien && (falta || nota) ? 'mal' : 'ok'}">${esc(nota || falta || 'OK')}</div>
  <details><summary>Cambiar tipo de bloque</summary><div class="tipos">${Object.keys(TIPOS).map(t => `<button data-d="tipo" data-o="${t}" class="${b.t === t ? 'on' : ''}">${icono(t)}<br>${TIPOS[t][0]}</button>`).join('')}</div></details>${tub ? '</div>' : ''}
  <button class="grande" data-d="simbloque">Simular</button><button class="btn" data-d="cerrar">Cerrar</button>`);
  $('#hoja').oninput = e => {
    const t = e.target, { f, rx, cv, cb, dh } = t.dataset;
    if (dh) { b.conv = b.conv || {}; (b.conv[dh] = b.conv[dh] || {}).H = t.value; R = null; }
    if (f === 'n') b.n = t.value;
    if (rx) { const sel = b.reac || D.reac.map(r => r.n); b.reac = t.checked ? [...new Set([...sel, rx])] : sel.filter(n => n !== rx); R = null; }
    if (cv || cb) { b.conv = b.conv || {}; const d = b.conv[cv || cb] = b.conv[cv || cb] || {}; d[cv ? 'X' : 'c'] = t.value; R = null; }
    guardar();
  };
  $('#hoja').dataset.b = b.id;
  if (b.eq && esTubo(b.eq) && window.Tuberias) Tuberias.enlazar($('#hoja'), b, guardar, ctxTubo(b));
  if (tub) verSeccion(secAct === 'res' ? 'tub' : secAct);
  if (b.eq && (esTubo(b.eq) || esBomba(b.eq))) $('#hoja').classList.add('claro');
  if (b.eq && esBomba(b.eq) && window.Tuberias) Tuberias.enlazarBomba($('#hoja'), b, guardar, ctxBomba(b));
  if (b.eq && esTanque(b.eq)) enlazaTanque(b);
}
/* conecta una corriente existente al bloque o crea una nueva con ese nombre */
function asignar(b, k, nombre) {
  if (!nombre) return;
  if (nombre === '+') { const l = k === 'ene' ? D.ener : D.corr, pre = k === 'ene' ? 'Q' : ''; let n = 1; while (l.some(z => z.n === pre + n)) n++; nombre = pre + n; }
  if (k === 'ene') {
    let e = D.ener.find(z => z.n === nombre);
    if (e && e.b) return hojaBloque(b, `La corriente ${nombre} ya está conectada.`);
    if (!e) { e = { n: nombre, b: 0, px: 0, py: 0, Q: '' }; D.ener.push(e); }
    e.b = b.id; colocar(e, b, true, true); cambio(); return hojaBloque(b);
  }
  const mio = k === 'ent' ? 'a' : 'de', otro = k === 'ent' ? 'de' : 'a';
  let c = D.corr.find(c => c.n === nombre);
  if (c && (c[mio] || c[otro] === b.id)) return hojaBloque(b, `La corriente ${nombre} ya está conectada.`);
  if (!c) { nuevaCorriente(0, 0, b.x, b.y); c = D.corr[D.corr.length - 1]; c.n = nombre; }
  c[mio] = b.id;
  if (c[otro]) { const o = bl(c[otro]); c.px = Math.round((o.x + b.x) / 2 + 60); c.py = Math.round((o.y + b.y) / 2); }
  else colocar(c, b, k === 'ent');
  cambio(); hojaBloque(b);
}
function hojaCorriente(s, tab = 'cond') {
  if (s.tren) return hojaLinea(s, tab);
  const i = D.corr.indexOf(s), r = R && R[i], pct = uni0(s) === 'pct';
  const ver = s.ver || { F: true };
  const calculado = k => { const v = k === 'F' ? masa(i) : k === 'N' ? molar(i) : k === 'V' ? volum(i) : termo(i)[k]; return v != null && isFinite(v) ? red(conv(v, k, uni(s, k), 1)) : '<vacío>'; };
  const rhoTxt = () => { try { const v = densidad(i); return isFinite(v) ? red(v) : '<vacío>'; } catch (e) { return '<vacío>'; } };
  const fila = (t, k) => `<tr><td>${t}</td><td style="white-space:nowrap"><input data-f="${k}" inputmode="decimal" class="calc" value="${esc(vacio(s[k]) ? '' : red(conv(s[k], k, uni(s, k), 1)) === 'NaN' ? s[k] : red(conv(s[k], k, uni(s, k), 1)))}" placeholder="${esc(calculado(k))}" style="width:100px"> <select data-u="${k}" style="width:84px">${unidades(k).map(u => `<option${u === uni(s, k) ? ' selected' : ''}>${u}</option>`).join('')}</select></td></tr>`;
  const estado = () => {
    const t = comp(s).some(vacio) && !r ? 'Composiciones desconocidas' : vacio(s.F) && vacio(s.N) && !r ? 'Flujo desconocido' : termo(i).T == null ? 'Temperatura desconocida' : 'OK';
    return `<div class="${t === 'OK' ? 'ok' : 'warn'}">${t}</div>`;
  };
  const suma = () => { const t = D.comps.reduce((a, c, j) => a + (num(s.x[j] ?? '') || 0), 0); return `Suma: ${red(pct ? t * 100 : t)} ${pct ? '%' : ''} (debe ser ${pct ? 100 : 1})`; };
  const xVal = j => vacio(s.x[j]) ? '' : isFinite(num(s.x[j])) ? red(num(s.x[j]) * (pct ? 100 : 1)) : s.x[j];
  const cuerpo = tab === 'ver'
    ? `<table>${[...(ideal() ? [['vf', 'Fracción de vapor']] : []), ['T', 'Temperatura'], ['p', 'Presión'], ['F', 'Flujo másico'], ['mol', 'Flujo molar'], ['vol', 'Flujo volumétrico'], ['x', 'Fracciones']].map(([k, t]) => `<tr><td><label><input type="checkbox" data-ver="${k}" ${ver[k] ? 'checked' : ''}> ${t}</label></td></tr>`).join('')}</table><button class="btn" data-d="todas">Aplicar a todas las corrientes</button>`
    : tab === 'cond'
    ? `<table><tr><td>Nombre</td><td><input data-f="n" value="${esc(s.n)}"></td></tr>${ideal() ? `<tr><td>Fracción de vapor</td><td><input data-f="vf" inputmode="decimal" class="calc" value="${esc(s.vf ?? '')}" placeholder="${termo(i).vf == null ? '<vacío>' : dec4(termo(i).vf)}" style="width:100px"></td></tr>` : ''}${fila('Temperatura', 'T')}${fila('Presión', 'p')}${fila('Flujo másico', 'F')}${fila('Flujo molar', 'N')}${fila('Flujo volumétrico', 'V')}<tr><td>Densidad (kg/m³)</td><td><input data-f="rho" inputmode="decimal" class="calc" value="${esc(s.rho ?? '')}" placeholder="${esc(rhoTxt())}" style="width:100px"></td></tr>${ideal() ? '' : `<tr><td>Fase vapor</td><td><input type="checkbox" data-f="vap" ${s.vap ? 'checked' : ''}></td></tr>`}</table>`
    : `<label class="campo">Fracción másica en<select data-u="x"><option value="uno"${pct ? '' : ' selected'}>Tanto por uno</option><option value="pct"${pct ? ' selected' : ''}>Porcentaje (%)</option></select></label>
      <table>${D.comps.map((c, j) => `<tr><td>${esc(c)}</td><td><input data-f="${j}" inputmode="decimal" class="calc" value="${esc(xVal(j))}" placeholder="${r ? red(r.x[j] * (pct ? 100 : 1)) : '<vacío>'}">${pct ? ' %' : ''}</td></tr>`).join('')}</table>
      <small id="suma">${suma()}</small><br><button class="btn" data-d="norm">Normalizar</button>`;
  hoja(`<h2>Corriente de materia: ${esc(s.n)}</h2><div class="seg">${[['cond', 'Condiciones'], ['comp', 'Composición'], ['ver', 'Mostrar']].map(([k, t]) => `<button data-d="ws" data-o="${k}" class="${tab === k ? 'on' : ''}">${t}</button>`).join('')}</div>${cuerpo}
  <div id="est">${estado()}</div><button class="btn" data-d="desc">Desconectar</button><button class="grande" data-d="cerrar">Cerrar</button>`);
  $('#hoja').dataset.s = i;
  $('#hoja').oninput = e => {
    const m = e.target.dataset.ver;
    if (m) { s.ver = { ...(s.ver || { F: true }), [m]: e.target.checked }; guardar(); return lienzo(); }
    const k = e.target.dataset.f; if (!k) return;
    const v = e.target.value;
    R = null;
    if (k === 'vap') s.vap = e.target.checked;
    else if (k === 'vf') s.vf = v;
    else if (/^\d+$/.test(k)) s.x[k] = pct && !vacio(v) && isFinite(num(v)) ? String(+(num(v) / 100).toPrecision(10)) : v;
    else if (k === 'n') s.n = v;
    else if (k === 'rho') s.rho = v;
    else {
      s[k] = conv(v, k, uni(s, k), 0);
      /* flujo másico, molar y volumétrico: se da uno y los otros dos se calculan */
      if ((k === 'F' || k === 'N' || k === 'V') && !vacio(v)) ['F', 'N', 'V'].filter(o => o !== k).forEach(o => { const campo = $(`#hoja [data-f="${o}"]`); s[o] = ''; campo.value = ''; campo.placeholder = calculado(o); });
    }
    ['vf', 'T', 'p'].forEach(z => { const el = $(`#hoja [data-f="${z}"]`); if (el && vacio(s[z])) el.placeholder = z === 'vf' ? (termo(i).vf == null ? '<vacío>' : dec4(termo(i).vf)) : calculado(z); });
    guardar(); $('#est').innerHTML = estado(); if ($('#suma')) $('#suma').textContent = suma();
  };
}
const uni0 = s => (s.u && s.u.x) || 'uno';
/* cambiar de unidad: el número escrito se conserva y pasa a leerse en la nueva unidad */
function cambiarUnidad(k, u) {
  if (k === 'Q') { const e = D.ener[$('#hoja').dataset.e]; if (!e) return; if (!vacio(e.Q)) e.Q = conv(conv(e.Q, 'Q', uni(e, 'Q'), 1), 'Q', u, 0); e.u = { ...(e.u || {}), Q: u }; R = null; guardar(); return hojaEnergia(e); }
  const s = D.corr[$('#hoja').dataset.s];
  if (k !== 'x' && !vacio(s[k])) s[k] = conv(conv(s[k], k, uni(s, k), 1), k, u, 0);
  s.u = { ...(s.u || {}), [k]: u }; R = k === 'x' ? R : null; guardar(); hojaCorriente(s, k === 'x' ? 'comp' : 'cond');
}
function normalizar() {
  const s = D.corr[$('#hoja').dataset.s], x = D.comps.map((c, j) => num(s.x[j] ?? '') || 0), t = x.reduce((a, v) => a + v, 0);
  if (!(t > 0) || x.some(v => v < 0)) return;
  snap(); s.x = x.map(v => String(+(v / t).toPrecision(10))); s.u = { ...(s.u || {}), x: 'uno' }; R = null; guardar(); hojaCorriente(s, 'comp');
}
function hojaEnergia(s) {
  const i = D.ener.indexOf(s), Qc = qEner(s);
  hoja(`<h2>Corriente de energía: ${esc(s.n)}</h2>${campo('Nombre', 'n', s.n)}
  <label class="campo">Calor Q<span style="white-space:nowrap"><input data-f="Q" class="calc" inputmode="decimal" value="${esc(vacio(s.Q) ? '' : isFinite(num(s.Q)) ? red(conv(s.Q, 'Q', uni(s, 'Q'), 1)) : s.Q)}" placeholder="${vacio(s.Q) && Qc != null ? red(conv(Qc, 'Q', uni(s, 'Q'), 1)) : '<vacío>'}" style="width:100px"> <select data-u="Q" style="width:92px">${unidades('Q').map(u => `<option${u === uni(s, 'Q') ? ' selected' : ''}>${u}</option>`).join('')}</select></span></label>
  <small>Positivo: entra calor al bloque · Negativo: sale calor. Vacío: se calcula al simular.</small>
  <label class="campo">Bloque<select data-eb="1"><option value="0">Sin conectar</option>${D.bloques.map(b => `<option value="${b.id}"${s.b === b.id ? ' selected' : ''}>${esc(b.n)}</option>`).join('')}</select></label>
  <div class="${s.b ? 'ok' : 'warn'}">${s.b ? 'OK' : 'Sin conectar: arrástrala sobre un bloque'}</div><button class="grande" data-d="cerrar">Cerrar</button>`);
  $('#hoja').dataset.e = i;
  $('#hoja').oninput = e => { const k = e.target.dataset.f; if (!k) return; s[k] = k === 'Q' && e.target.value.trim() !== '' ? conv(e.target.value, 'Q', uni(s, 'Q'), 0) : e.target.value; if (k !== 'n') R = null; guardar(); };
}
function simular() {
  try { R = resolverTodo(); } catch (e) { R = null; pintar(); return e.message; }
  pintar(); return '';
}
function resultados() {
  const error = simular(); if (error) return hoja(`<div class="mal">${esc(error)}</div>`);
  const fila = (a, b, puesto) => `<div class="fila"><span>${esc(a)}</span><b${puesto ? ' class="dato"' : ''}>${b}</b></div>`;
  const ent = D.corr.reduce((t, s, i) => t + (s.de ? 0 : R[i].F), 0), sal = D.corr.reduce((t, s, i) => t + (s.a ? 0 : R[i].F), 0);
  if (D.trenes.length && D.corr.every(c => c.tren) && D.bloques.some(b => b.tren)) return hojaEfecto(D.bloques.find(b => b.tren));
  hoja(`<h2>Resultados</h2>${R.some(r => r.F < -1e-6 || r.x.some(x => x < -1e-6 || x > 1.000001)) ? '<div class="warn">Hay valores negativos o mayores que 1: revisa los datos.</div>' : `<div class="ok">✓ Balance cerrado: entra ${ent.toFixed(1)} = sale ${sal.toFixed(1)} ${D.unidad}</div>`}
  ${D.corr.map((s, i) => s.tren ? '' : `<div class="card"><h3>${esc(s.n + (s.rol === 'V' ? ' · vapor' : s.rol === 'L' ? ' · líquido' : ''))}</h3>${fila('Flujo', red(conv(R[i].F * (D.unidad === 'g/h' ? 1 : 1000), 'F', uni(s, 'F'), 1)) + ' ' + uni(s, 'F'), !vacio(s.F))}${volFila(i, s, fila)}${R[i].T == null ? '' : fila('Temperatura', red(conv(R[i].T, 'T', uni(s, 'T'), 1)) + ' ' + uni(s, 'T'), !vacio(s.T))}${R[i].p == null ? '' : fila('Presión', red(conv(R[i].p, 'p', uni(s, 'p'), 1)) + ' ' + uni(s, 'p'), !vacio(s.p))}${D.comps.map((c, j) => fila(c, R[i].x[j].toFixed(4), !vacio(s.x[j]))).join('')}</div>`).join('')}
  ${R.ext && R.ext.length ? `<div class="card"><h3>Avance de reacciones</h3>${R.ext.map(o => fila(o.n, +o.v.toFixed(4) + uMol())).join('')}</div>` : ''}
  <div class="card"><h3>Energía</h3>${D.bloques.filter(b => !b.tren).map(b => { const Q = calor(b); return fila(b.n, Q === null ? 'sin datos' : red(conv(Q, 'Q', unidades('Q')[0], 1)) + ' ' + unidades('Q')[0]); }).join('')}<small>Q positivo = se aporta calor. Alimentos con Cp aproximado.</small></div>`);
  $('#hoja').oninput = null;
}

/* ---------- lista de compuestos ---------- */
const ALIMENTOS = ['Grasa', 'Proteína', 'Lactosa', 'Carbohidratos', 'Ceniza', 'Vinagre'];
function familia(e) {
  const a = Motor.atomos(e.f), els = Object.keys(a);
  if (!a.C || !a.H) return 'Gases e inorgánicos';
  if (els.every(x => x === 'C' || x === 'H')) return 'Hidrocarburos';
  if (a.O && /ol$|glicol|alcohol|glicerina/i.test(e.n)) return 'Alcoholes';
  if (/[áa]cido/i.test(e.n)) return 'Ácidos';
  return 'Otros orgánicos';
}
function ponerComps(n) {
  D.corr.forEach(s => s.x = n.map(c => s.x[D.comps.indexOf(c)] ?? ''));
  D.comps = n; D.reac = D.reac.filter(r => Object.keys(r.nu).every(c => n.includes(c))); R = null; guardar(); vistaComps();
}
const todos = () => [...ALIMENTOS.map(n => ({ n, f: '—', g: 'Alimentos' })), ...DATOS.especies.map(e => ({ n: e.n, f: e.f, g: familia(e) }))].sort((a, b) => a.n.localeCompare(b.n));
function filas() {
  const l = todos().filter(c => !D.comps.includes(c.n) && (fam === 'Todas' || c.g === fam) && (c.n + ' ' + c.f).toLowerCase().includes(busca.toLowerCase()));
  $('#disp').innerHTML = l.map(c => `<tr><td><button class="btn" data-d="add" data-o="${esc(c.n)}">+ Agregar</button></td><td>${esc(c.n)}</td><td>${esc(c.f)}</td><td>${c.g}</td></tr>`).join('') || '<tr><td colspan="4">Sin resultados</td></tr>';
}
function vistaComps() {
  const l = todos(), grupos = ['Todas', ...new Set(l.map(c => c.g))];
  $('#compv').innerHTML = `<div class="card"><h3>Modelo termodinámico</h3><select id="modelo" style="width:100%"><option value=""${D.modelo ? '' : ' selected'}>— Ninguno (vacío) —</option>${[['sin', 'Sin modelo (solo entalpías de la base)'], ['ideal', 'Ideal (Antoine + Raoult)'], ['unifac', 'UNIFAC (líquidos no ideales: alcoholes, agua)'], ['pr', 'Peng-Robinson (gases e hidrocarburos)'], ['srk', 'Soave-Redlich-Kwong (gases e hidrocarburos)']].map(([k, t]) => `<option value="${k}"${k === D.modelo ? ' selected' : ''}>${t}</option>`).join('')}</select></div>
  <div class="card"><h3>Mi lista de componentes (${D.comps.length})</h3><div class="scroll"><table><tr><th>Componente</th><th>Grupo</th><th></th></tr>
  ${D.comps.map(n => `<tr data-comp="${esc(n)}" title="Doble clic para ver propiedades"><td>${esc(n)}</td><td>${(l.find(c => c.n === n) || {}).g || '—'}</td><td><button class="x" data-d="quitar" data-o="${esc(n)}">×</button></td></tr>`).join('') || '<tr><td colspan="3">Agrega componentes desde la base de datos.</td></tr>'}</table></div>
  <button class="grande" data-d="tab" data-o="sim"${D.comps.length ? '' : ' disabled'}>Ir a simulación</button></div>
  <div class="card"><h3>Base de datos</h3><label class="campo">Familia<select id="fam">${grupos.map(g => `<option${g === fam ? ' selected' : ''}>${g}</option>`).join('')}</select></label>
  <label class="campo">Buscar<input id="buscar" value="${esc(busca)}" placeholder="Nombre o fórmula"></label><div class="scroll"><table><tbody id="disp"></tbody></table></div></div>
  <div class="card" id="reacv"></div>`;
  filas(); vistaReac();
}
const eqn = r => { const t = sg => Object.entries(r.nu).filter(([, v]) => v * sg > 0).map(([c, v]) => (Math.abs(v) === 1 ? '' : Math.abs(v) + ' ') + c).join(' + '); return `${t(-1) || '…'} → ${t(1) || '…'}`; };
const pmDe = c => DATOS.especies.find(z => z.n === c).pm;
/* borrador: { compuesto: { s: -1 reactivo | 1 producto, k: coeficiente } } */
const borNu = () => Object.fromEntries(Object.entries(bor).map(([c, t]) => [c, t.s * (num(t.k) || 0)]));
const borEq = () => Object.keys(bor).length ? eqn({ nu: borNu() }) : 'Reactivos → Productos';
function vistaReac() {
  const pm = D.comps.filter(c => DATOS.especies.some(z => z.n === c)), abierto = $('#reacv details') ? $('#reacv details').open : !D.reac.length;
  Object.keys(bor).forEach(c => { if (!pm.includes(c)) delete bor[c]; });
  const bloque = (sg, titulo) => `<div class="col" style="min-height:0"><h3>${titulo}</h3>
    <select data-radd="${sg}" style="width:100%;margin-bottom:8px"><option value="">Seleccionar compuesto…</option>${pm.filter(c => !bor[c]).map(c => `<option>${esc(c)}</option>`).join('')}</select>
    ${Object.entries(bor).filter(([, t]) => t.s === sg).map(([c, t]) => `<div class="fila"><span>${esc(c)}</span><input data-rk="${esc(c)}" value="${esc(t.k)}" inputmode="decimal" aria-label="Coeficiente de ${esc(c)}" style="width:70px;text-align:center"><button class="x" data-d="rdel" data-o="${esc(c)}">×</button></div>`).join('')}</div>`;
  $('#reacv').innerHTML = `<h3>Reacciones (${D.reac.length})</h3>
  ${D.reac.map((r, i) => `<div class="item"><span>${esc(r.n)}: ${esc(eqn(r))}</span><button class="x" data-d="qreac" data-o="${i}">×</button></div>`).join('') || '<small>Aún no hay reacciones. Un reactor las usa en su balance por componente.</small>'}
  <details${abierto ? ' open' : ''}><summary>Añadir reacción</summary>${pm.length ? `
  <div class="rcols">${bloque(-1, 'Reactivos')}${bloque(1, 'Productos')}</div>
  <div class="eq" id="req">${esc(borEq())}</div>
  <div class="acciones"><button class="btn" data-d="rquit">Limpiar</button></div>
  <button class="grande" data-d="rguardar">Guardar reacción</button><small id="rmsg" style="color:#e5533d"></small>`
  : '<small>Primero agrega componentes de la base de datos (los de Alimentos no tienen masa molar).</small>'}</details>`;
}
function reacAccion(d, v) {
  const msg = t => { const m = $('#rmsg'); if (m) m.textContent = t; };
  if (d === 'rquit') bor = {};
  if (d === 'qreac') { const [q] = D.reac.splice(+v, 1); D.bloques.forEach(b => { if (b.reac) b.reac = b.reac.filter(n => n !== q.n); if (b.conv) delete b.conv[q.n]; }); R = null; guardar(); }
  if (d === 'rdel') delete bor[v];
  if (d === 'rguardar') {
    if (Object.values(bor).some(t => !(num(t.k) > 0))) return msg('Cada coeficiente debe ser mayor que 0.');
    const x = Object.entries(borNu());
    if (!x.some(([, k]) => k < 0) || !x.some(([, k]) => k > 0)) return msg('Agrega al menos un reactivo y un producto.');
    const neto = x.reduce((t, [c, k]) => t + k * pmDe(c), 0), tot = x.reduce((t, [c, k]) => t + (k < 0 ? -k * pmDe(c) : 0), 0);
    if (Math.abs(neto) > 0.005 * tot) return msg('La reacción no está balanceada (no se conserva la masa): revisa los coeficientes.');
    let k = 1; while (D.reac.some(r => r.n === 'R' + k)) k++;
    D.reac.push({ n: 'R' + k, nu: borNu() }); bor = {}; R = null; guardar();
  }
  vistaReac();
}
const permitido = p => p === 'menu' || (!!D.nombre && (p === 'xl' || p === 'comp' || (D.comps.length > 0 && (p === 'reac' || (p === 'sim' && !!D.modelo)))));
let subv = 'comp', ultimo = '', pend = null;
const sucio = () => !!D.nombre && JSON.stringify(libro()) !== ultimo;
addEventListener('beforeunload', e => { if (sucio()) { e.preventDefault(); e.returnValue = ''; } });
function confirmarCambio(luego) {
  if (!sucio()) return luego();
  pend = luego;
  hoja(`<h2>¿Guardar los cambios?</h2><p style="margin-bottom:10px">«${esc(D.nombre)}» tiene cambios que no guardaste en un archivo.</p><button class="grande" data-d="pgsi">Guardar archivo</button><button class="btn" data-d="pgno">No guardar</button> <button class="btn" data-d="cerrar">Cancelar</button>`);
}
/* ---------- hojas, como en Excel ---------- */
function hojasBarra() {
  const b = $('#hojasbar'); if (!b) return;
  b.hidden = !D.nombre; $('#hver').style.visibility = D.nombre ? 'visible' : 'hidden'; if (!D.nombre) return;
  const nombres = LIB.hojas.map((h, i) => i === LIB.act ? D.hn : h.hn), sig = LIB.act + '|' + nombres.join('\u0001');
  if (b.dataset.sig === sig) return; b.dataset.sig = sig;
  b.innerHTML = `<div class="htabs">${nombres.map((n, i) => `<button class="htab${i === LIB.act ? ' on' : ''}" data-d="hsel" data-o="${i}" title="${i === LIB.act ? 'Toca de nuevo para cambiar el nombre o eliminar' : 'Ir a esta hoja'}">${esc(n)}</button>`).join('')}</div><button class="hadd" data-d="hnueva" title="Agregar hoja">+</button><span class="hder"><u id="zpct" class="hsim">100%</u><button data-d="pant" title="Pantalla completa"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button><button class="hsim" data-d="zfit" title="Ajustar a la pantalla"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg></button><button class="hsim" data-d="zfit" title="Centrar"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/></svg></button><button data-d="hocultar" title="Ocultar la barra de hojas"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6-6"/></svg></button></span>`;
}
function posBarra() {
  const b = $('#hojasbar'), s = $('#side'); if (!b || !s) return;
  const z = $('#lz'), zt = z ? z.getBoundingClientRect().top : 0;
  if (z && zt > 0 && pest === 'sim') z.style.setProperty('height', Math.max(80, innerHeight - zt - ($('#diag').classList.contains('sinhojas') ? 20 : 56)) + 'px', 'important');
  const r = s.getBoundingClientRect(); b.style.left = (r.width > 0 && r.right > 0 && getComputedStyle(s).display !== 'none' ? r.right : 0) + 'px';
}
const nombreLibre = base => { const usados = LIB.hojas.map((h, i) => (i === LIB.act ? D.hn : h.hn).toLowerCase()); let n = base, k = 1; while (usados.includes(n.toLowerCase())) n = `${base} (${++k})`; return n; };
function irHoja(i) {
  LIB.hojas[LIB.act] = D; LIB.act = i; D = LIB.hojas[i];
  hist = []; R = null; bor = {}; vista = null; modo = ''; origen = 0; guardar(); pestana(pest);
}
const NOM_MOD = { sin: 'sin modelo', ideal: 'ideal', unifac: 'UNIFAC', pr: 'Peng-Robinson', srk: 'SRK' };
const resumenHoja = h => `${h.comps.length ? h.comps.length + ' compuesto' + (h.comps.length > 1 ? 's' : '') : 'sin compuestos'} · ${h.modelo ? 'modelo ' + (NOM_MOD[h.modelo] || h.modelo) : 'sin modelo'}`;
/* al agregar una hoja se pregunta de dónde tomar los compuestos y el modelo termodinámico (o empezar de cero) */
function nuevaHoja() {
  LIB.hojas[LIB.act] = D;
  const nom = i => i === LIB.act ? D.hn : LIB.hojas[i].hn;
  const detalle = v => v === 'N' ? 'La hoja nueva empieza vacía: tendrás que elegir los compuestos y el modelo termodinámico.' : `Se copiarán de «${esc(nom(+v))}»: ${esc(LIB.hojas[+v].comps.join(', ') || 'sin compuestos')} · ${LIB.hojas[+v].modelo ? 'modelo ' + esc(NOM_MOD[LIB.hojas[+v].modelo] || LIB.hojas[+v].modelo) : 'sin modelo'}. El diagrama de la hoja nueva queda vacío.`;
  hoja(`<h2>Nueva hoja</h2><div class="info">¿Qué compuestos y modelo termodinámico usará la hoja nueva?</div>
  <label class="campo" style="flex-direction:column;align-items:stretch">Mantener los de<select id="hsrc" style="width:100%">${LIB.hojas.map((h, i) => `<option value="${i}"${i === LIB.act ? ' selected' : ''}>${esc(nom(i))} (${esc(resumenHoja(h))})</option>`).join('')}<option value="N">Nuevos: empezar desde cero</option></select></label>
  <div class="info" id="hdet">${detalle(String(LIB.act))}</div>
  <button class="grande" data-d="hnuevaok">Crear hoja</button><button class="btn" data-d="cerrar">Cancelar</button>`);
  $('#hoja').oninput = null; $('#hoja').onchange = e => { if (e.target.id === 'hsrc') $('#hdet').innerHTML = detalle(e.target.value); };
}
function nuevaHojaOk() {
  const v = $('#hsrc') ? $('#hsrc').value : String(LIB.act); LIB.hojas[LIB.act] = D;
  let n;
  if (v === 'N') n = { unidad: D.unidad, comps: [], id: 1, bloques: [], corr: [], reac: [], ener: [], trenes: [], nombre: D.nombre, labv: 2 };
  else { n = JSON.parse(JSON.stringify(LIB.hojas[+v])); n.bloques = []; n.corr = []; n.reac = []; n.ener = []; n.trenes = []; n.id = 1; delete n.xl; }
  let k = LIB.hojas.length + 1, nom = 'Hoja' + k; while (LIB.hojas.some((h, i) => (i === LIB.act ? D.hn : h.hn) === nom)) nom = 'Hoja' + (++k);
  n.hn = nom; LIB.hojas.push(n); LIB.act = LIB.hojas.length - 1; D = n;
  $('#hoja').onchange = null; $('#hoja').hidden = true; posHoja = null;
  hist = []; R = null; bor = {}; vista = null; modo = ''; origen = 0; subv = 'comp'; guardar();
  if (v === 'N') pestana('comp', 'comp'); else pestana(pest === 'menu' || pest === 'xl' ? 'sim' : pest);
}
function hojaMenu() {
  hoja(`<h2>Hoja</h2><label class="campo" style="flex-direction:column;align-items:stretch">Nombre de la hoja<input id="hnomi" type="text" maxlength="31" value="${esc(D.hn)}" style="width:100%"></label>
  <button class="grande" data-d="hnom">Guardar nombre</button><button class="btn" data-d="hbor"${LIB.hojas.length < 2 ? ' disabled' : ''}>Eliminar hoja</button> <button class="btn" data-d="cerrar">Cerrar</button>`);
  const h = $('#hoja'); h.onkeydown = e => { if (e.key === 'Enter') renombrarHoja(); };
  setTimeout(() => { const i = $('#hnomi'); if (i) { i.focus(); i.select(); } }, 50);
}
function renombrarHoja() {
  const t = ($('#hnomi') ? $('#hnomi').value : '').trim().slice(0, 31);
  if (t && t !== D.hn) { const ant = D.hn; D.hn = ''; D.hn = nombreLibre(t); if (!D.hn) D.hn = ant; }
  $('#hoja').onkeydown = null; cerrar(); hojasBarra();
}
function borrarHoja() {
  if (LIB.hojas.length < 2 || !confirm(`¿Eliminar la hoja «${D.hn}»? No se puede deshacer.`)) return;
  LIB.hojas.splice(LIB.act, 1); LIB.act = Math.min(LIB.act, LIB.hojas.length - 1); D = LIB.hojas[LIB.act];
  $('#hoja').onkeydown = null; $('#hoja').hidden = true; hist = []; R = null; bor = {}; vista = null; modo = ''; origen = 0; guardar(); pestana(pest);
}
function pestana(p, sub) {
  if (window.TablasTub) TablasTub.cerrar();
  if (!permitido(p)) p = 'menu';
  pest = p; if (p === 'comp') subv = sub || subv || 'comp';
  $('#diag').hidden = false; $('#diag').dataset.tab = pest; $('#diag').dataset.sub = subv; $('#side').dataset.tab = pest;
  document.querySelectorAll('#side [data-d=tab], #topbar [data-d=tab]').forEach(b => b.classList.toggle('on', b.dataset.o === pest && (pest !== 'comp' || !b.dataset.s || b.dataset.s === subv)));
  document.querySelectorAll('#side .ext').forEach(b => b.classList.remove('on'));
  estado();
  if (pest === 'menu') aviso('');
  else if (pest === 'xl') { aviso('Hoja de cálculo'); planilla(); }
  else if (pest !== 'sim') { vistaComps(); aviso(pest === 'comp' ? (subv === 'modelo' ? 'Modelo termodinámico' : 'Compuestos') : 'Reacciones'); } else pintar();
}
/* ---------- estado de la simulación: botones habilitados y círculos de avance ---------- */
function estado() {
  if (!$('#side') || !D) return;
  const ab = !!D.nombre, nc = D.comps.length > 0, md = !!D.modelo;
  const act = (sel, on) => document.querySelectorAll(sel).forEach(b => b.disabled = !on);
  act('.req-ab', ab); act('.req-c', ab && nc); act('.req-s', ab && nc && md);
  document.querySelectorAll('[data-d=deshacer]').forEach(b => b.disabled = !ab || !hist.length);
  $('#bsis').textContent = sisAct === 'EN' ? 'Sistema: Inglés (EN)' : 'Sistema: Internacional (SI)';
  $('#bcrear .est').classList.toggle('ok', ab); $('#bcomp .est').classList.toggle('ok', ab && nc); $('#bmod .est').classList.toggle('ok', ab && md);
  $('#tbtitulo').textContent = D.nombre ? (D.hn || D.nombre) : 'TermoBalance';
  hojasBarra(); posBarra(); setTimeout(posBarra, 60);
}
/* ---------- archivos y creación de simulaciones ---------- */
function crearSim() { crearOk(); }
function crearOk() {
  const f = new Date(), z = k => String(k).padStart(2, '0'), n = `Simulación ${z(f.getDate())}-${z(f.getMonth() + 1)}-${f.getFullYear()} ${z(f.getHours())}.${z(f.getMinutes())}.${z(f.getSeconds())}`;
  D = { unidad: 'g/h', comps: [], id: 1, bloques: [], corr: [], reac: [], ener: [], trenes: [], nombre: n, labv: 2, hn: 'Hoja1' }; LIB.hojas = [D]; LIB.act = 0; ultimo = JSON.stringify(libro());
  manejo = null; hist = []; R = null; bor = {}; vista = null; modo = ''; subv = 'comp';
  $('#hoja').oninput = null; $('#hoja').onkeydown = null; cerrar(); pestana('comp', 'comp');
}
let manejo = null;
/* el "puntero" al archivo se recuerda por nombre de simulación (IndexedDB), para seguir guardando en el mismo archivo aunque se recargue la página */
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('termo_archivos', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const idbGet = async k => { try { const d = await idb(); return await new Promise(ok => { const q = d.transaction('h').objectStore('h').get(k); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); }); } catch (e) { return null; } };
const idbSet = async (k, v) => { try { const d = await idb(); await new Promise(ok => { const t = d.transaction('h', 'readwrite'); t.objectStore('h').put(v, k); t.oncomplete = t.onerror = () => ok(); }); } catch (e) {} };
const permiso = async h => { try { const o = { mode: 'readwrite' }; return (await h.queryPermission(o)) === 'granted' || (await h.requestPermission(o)) === 'granted'; } catch (e) { return false; } };
/* primera vez: se elige dónde guardar; después se escribe en ese mismo archivo (como Word o Excel), sin preguntar */
async function guardarArchivo() {
  if (!D.nombre) return;
  const texto = JSON.stringify({ app: 'TermoBalance', version: 1, datos: libro() }), nombre = (D.nombre.replace(/[\\\/:*?"<>|]+/g, '').trim() || 'simulacion') + '.termo.json';
  for (let intento = 0; intento < 2; intento++) try {
    if (!manejo && window.showSaveFilePicker) { const h = await idbGet(D.nombre); if (h && await permiso(h)) manejo = h; }
    if (!manejo && window.showSaveFilePicker) { manejo = await showSaveFilePicker({ suggestedName: nombre, types: [{ description: 'Simulación TermoBalance', accept: { 'application/json': ['.json'] } }] }); idbSet(D.nombre, manejo); }
    if (manejo) { const w = await manejo.createWritable(); await w.write(texto); await w.close(); return fin(); }
  } catch (e) { if (e && e.name === 'AbortError') return; const tenia = !!manejo; manejo = null; if (tenia && window.showSaveFilePicker) continue; break; }
  const blob = new Blob([texto], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = nombre;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  fin();
  function fin() { ultimo = JSON.stringify(libro()); aviso('Guardado'); }
}
function abrirArchivo() {
  /* con el selector moderno se conserva el archivo abierto: "Guardar" lo sobrescribe sin preguntar */
  const leer = async (f, h) => {
    try {
      const j = JSON.parse(await f.text()), d = j && j.datos ? j.datos : j;
      const hs = d && Array.isArray(d.hojas) ? d.hojas : [d];
      if (!hs.length || hs.some(x => !x || !Array.isArray(x.comps) || !Array.isArray(x.bloques) || !Array.isArray(x.corr))) throw new Error('formato');
      hs.forEach(x => { x.id = x.id || 1; x.unidad = x.unidad || 'g/h';
        if (x.unidad === 'kg/h') { x.corr.forEach(c => { if (c.F !== '' && c.F != null) c.F = String(+String(c.F).replace(',', '.') * 1000); }); x.unidad = 'g/h'; }
        if (!x.modelo && x.bloques.length) x.modelo = 'ideal'; });
      d.nombre = (d.nombre || hs[0].nombre || f.name.replace(/\.(termo\.)?json$|\.termo$/i, '')).trim() || 'Simulación sin título';
      ponerLibro(d); ultimo = JSON.stringify(libro()); manejo = h || null; if (h) idbSet(D.nombre, h); hist = []; R = null; bor = {}; vista = null; modo = ''; subv = 'comp';
      guardar(); pestana(D.comps.length && D.modelo ? 'sim' : 'menu');
    } catch (e) { hoja('<h2>Abrir archivo</h2><div class="mal">El archivo no es una simulación válida de TermoBalance.</div>'); }
  };
  const clasico = () => {
    const sel = document.createElement('input'); sel.type = 'file'; sel.accept = '.json,.termo,application/json';
    sel.onchange = () => { const f = sel.files[0]; if (f) leer(f, null); };
    sel.click();
  };
  if (!window.showOpenFilePicker) return clasico();
  showOpenFilePicker({ types: [{ description: 'Simulación TermoBalance', accept: { 'application/json': ['.json', '.termo'] } }] })
    .then(async ([h]) => leer(await h.getFile(), h))
    .catch(e => { if (!e || e.name !== 'AbortError') clasico(); });
}
/* ---------- pantalla y eventos ---------- */
/* ---------- hoja de cálculo tipo Excel: fórmulas, importar de y exportar a corrientes ---------- */
const XC = () => D.xl || (D.xl = { f: 10, c: 3, cel: {} });
let xsel = 'A1', xd = null;
const dir = (c, f) => String.fromCharCode(65 + c) + (f + 1);
const fmtX = v => typeof v === 'number' ? String(+v.toPrecision(10)) : String(v);
const colRow = a => [a.charCodeAt(0) - 65, +a.slice(1) - 1];
const FUN = { SUM: (...a) => a.flat().reduce((t, v) => t + v, 0), AVERAGE: (...a) => { const l = a.flat(); return l.reduce((t, v) => t + v, 0) / l.length; }, MIN: (...a) => Math.min(...a.flat()), MAX: (...a) => Math.max(...a.flat()), COUNT: (...a) => a.flat().length,
  ABS: Math.abs, SQRT: Math.sqrt, EXP: Math.exp, LN: Math.log, LOG10: Math.log10, LOG: (x, b) => b ? Math.log(x) / Math.log(b) : Math.log10(x), SIN: Math.sin, COS: Math.cos, TAN: Math.tan, POW: Math.pow, ROUND: (x, n = 0) => +x.toFixed(n), IF: (c, a, b) => c ? a : b, PI: () => Math.PI };
Object.assign(FUN, { SUMA: FUN.SUM, PROMEDIO: FUN.AVERAGE, CONTAR: FUN.COUNT, RAIZ: FUN.SQRT, POTENCIA: FUN.POW, REDONDEAR: FUN.ROUND, SI: FUN.IF });
function xImp(l) {
  const e = l.t === 'e', o = (e ? D.ener : D.corr).find(z => z.n === l.n), i = D.corr.indexOf(o);
  if (!o) throw new Error('#REF!');
  if (!R) { try { simular(); } catch (er) {} }
  const val = (raw, k) => { if (raw == null || raw === '' || !isFinite(raw)) throw new Error('#N/D'); return +conv(raw, k, uni(o, k), 1); };
  if (e) return val(qEner(o), 'Q');
  if (l.p === 'F') return val(masa(i), 'F');
  if (l.p === 'N') return val(molar(i), 'N');
  if (l.p === 'V') return val(volum(i), 'V');
  if (l.p === 'T' || l.p === 'p') return val(R ? R[i][l.p] : num(o[l.p]), l.p);
  const j = +l.p.slice(1), x = R ? R[i].x[j] : num(o.x[j]); if (x == null || !isFinite(x)) throw new Error('#N/D'); return x;
}
function xCel(a, pila = []) {
  if (pila.includes(a)) throw new Error('#CICLO');
  const c = XC().cel[a]; if (!c) return 0;
  if (c.i) return xImp(c.i);
  const t = String(c.v ?? '').trim(); if (!t) return 0;
  if (t[0] !== '=') { const n = Number(t.replace(',', '.')); return isFinite(n) ? n : t; }
  const re = /\s*(?:(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+)|\$?([A-Z])\$?(\d+)(?::\$?([A-Z])\$?(\d+))?|([A-Za-zÁÉÍÓÚáéíóú_][A-Za-z0-9_]*)|(<=|>=|<>|[-+*/^(),<>=%]))/iy;
  let js = '', m; re.lastIndex = 1;
  while (re.lastIndex < t.length) {
    const ini = re.lastIndex; m = re.exec(t); if (!m || re.lastIndex === ini) throw new Error('#NOMBRE?');
    if (m[1]) js += m[1];
    else if (m[2]) js += m[4] ? `G_("${m[2].toUpperCase()}${m[3]}","${m[4].toUpperCase()}${m[5]}")` : `C_("${m[2].toUpperCase()}${m[3]}")`;
    else if (m[6]) { const f = m[6].toUpperCase(); if (!FUN[f]) throw new Error('#NOMBRE?'); js += `F_.${f}`; }
    else js += { '^': '**', '=': '==', '<>': '!=', '%': '/100' }[m[7]] || m[7];
  }
  const p2 = [...pila, a], C_ = b => { const v = xCel(b, p2); if (typeof v !== 'number') throw new Error('#VALOR!'); return v; };
  const G_ = (b, d) => { const [c1, f1] = colRow(b), [c2, f2] = colRow(d), r = []; for (let f = Math.min(f1, f2); f <= Math.max(f1, f2); f++) for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) { const v = xCel(dir(c, f), p2); if (typeof v === 'number') r.push(v); } return r; };
  const r = new Function('C_', 'G_', 'F_', `"use strict"; return (${js});`)(C_, G_, FUN);
  if (typeof r === 'number' && !isFinite(r)) throw new Error('#DIV/0!');
  return r;
}
const xTexto = a => { try { if (!XC().cel[a]) return ''; const v = xCel(a); return XC().cel[a].v === '' ? '' : fmtX(v); } catch (e) { return /^#/.test(e.message) ? e.message : '#ERROR'; } };
function xMarca() {
  const t = document.querySelector('#xl .xt'); if (!t) return;
  t.querySelectorAll('td.sel,th.sel').forEach(z => z.classList.remove('sel'));
  const c = t.querySelector(`[data-c="${xsel}"]`); if (c) c.parentElement.classList.add('sel');
  const [ci, fi] = colRow(xsel); const th = t.querySelector(`th[data-k="c${ci}"]`), tf = t.querySelector(`th[data-k="f${fi}"]`); if (th) th.classList.add('sel'); if (tf) tf.classList.add('sel');
  $('#xsel').textContent = xsel; const ce = XC().cel[xsel] || {}, fx = $('#xfx');
  fx.value = ce.i ? '' : ce.v || ''; fx.placeholder = ce.i ? `⇐ ${ce.i.n} · ${xNomVar(ce.i)}` : 'Escribe un valor o una fórmula, por ejemplo =A1*B1';
}
const xNomVar = l => l.t === 'e' ? 'Calor Q' : l.p === 'F' ? 'Flujo másico' : l.p === 'N' ? 'Flujo molar' : l.p === 'V' ? 'Flujo volumétrico' : l.p === 'T' ? 'Temperatura' : l.p === 'p' ? 'Presión' : 'Fracción de ' + D.comps[+l.p.slice(1)];
function xPonValores() {
  document.querySelectorAll('#xl [data-c]').forEach(i => { if (document.activeElement !== i) i.value = xTexto(i.dataset.c); const c = XC().cel[i.dataset.c] || {}; i.parentElement.classList.toggle('imp', !!c.i); i.parentElement.classList.toggle('exp', !!c.e); i.parentElement.title = [c.i && `⇐ ${c.i.n} · ${xNomVar(c.i)}`, c.e && `⇒ ${c.e.n} · ${xNomVar(c.e)}`].filter(Boolean).join('\n'); });
}
function xGuarda(a, txt) {
  const X = XC(), c = X.cel[a] || {}; delete c.i; c.v = txt;
  if (txt === '' && !c.e) delete X.cel[a]; else X.cel[a] = c;
  guardar(); setTimeout(() => { xPonValores(); xMarca(); }, 0);
}
function planilla() {
  const X = XC(), cols = [...Array(X.c).keys()];
  $('#xl').innerHTML = `<div class="xbar"><b id="xsel">${xsel}</b><input id="xfx" autocomplete="off" spellcheck="false"><button data-d="ximp" title="Importar el valor de una corriente a la celda seleccionada">⇐ Importar</button><button data-d="xexp" title="Enviar el valor de la celda a una corriente">⇒ Exportar</button><button data-d="xall" title="Enviar todas las celdas con vínculo de exportación">Exportar todo</button><button data-d="xfil">+ Fila</button><button data-d="xcol">+ Columna</button><span id="xmsg"></span></div>
  <div class="xscroll"><table class="xt"><thead><tr><th></th>${cols.map(c => `<th data-k="c${c}">${String.fromCharCode(65 + c)}</th>`).join('')}</tr></thead><tbody>${[...Array(X.f).keys()].map(f => `<tr><th data-k="f${f}">${f + 1}</th>${cols.map(c => `<td><input data-c="${dir(c, f)}" autocomplete="off" spellcheck="false"></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  xPonValores(); xMarca();
  const t = $('#xl .xt');
  t.addEventListener('focusin', e => { const a = e.target.dataset.c; if (!a) return; xsel = a; xMarca(); const c = XC().cel[a] || {}; if (!c.i) e.target.value = c.v || ''; });
  t.addEventListener('focusout', e => { const a = e.target.dataset.c; if (!a) return; const c = XC().cel[a] || {}; if (!c.i && e.target.value !== (c.v || '')) xGuarda(a, e.target.value); else setTimeout(xPonValores, 0); });
  t.onkeydown = e => { const a = e.target.dataset.c; if (!a) return; const [c, f] = colRow(a), go = (x, y) => { const n = t.querySelector(`[data-c="${dir(x, y)}"]`); if (n) { e.preventDefault(); n.focus(); n.select(); } };
    if (e.key === 'Enter' || e.key === 'ArrowDown') go(c, f + 1); else if (e.key === 'ArrowUp') go(c, f - 1); else if (e.key === 'Escape') { e.target.value = (XC().cel[a] || {}).v || ''; e.target.blur(); } };
  t.onclick = e => { const th = e.target.closest('th[data-k]'); if (th) { const k = th.dataset.k, n = +k.slice(1), x = k[0] === 'c' ? t.querySelector(`[data-c="${dir(n, 0)}"]`) : t.querySelector(`[data-c="${dir(0, n)}"]`); if (x) x.focus(); } };
  $('#xfx').onkeydown = e => { if (e.key === 'Enter') { xGuarda(xsel, e.target.value); const n = t.querySelector(`[data-c="${xsel}"]`); if (n) n.focus(); } };
  $('#xfx').onchange = e => xGuarda(xsel, e.target.value);
}
function xDialogo(modo, a, mismo) {
  if (!mismo) { xsel = a; xd = { modo, a, s: D.corr.length ? 's:0' : D.ener.length ? 'e:0' : '' }; const m = $('#xmenu'); if (m) m.remove(); }
  if (!xd.s) return hoja(`<h2>${modo === 'imp' ? 'Importar' : 'Exportar'}</h2><div class="warn">Primero crea corrientes en el diagrama.</div>`);
  const [t, i] = xd.s.split(':'), o = (t === 'e' ? D.ener : D.corr)[+i] || (xd.s = '', null);
  if (!o) return xDialogo(modo, a);
  const vars = t === 'e' ? [['Q', `Calor Q (${uni(o, 'Q')})`]] : [['F', `Flujo másico (${uni(o, 'F')})`], ['N', `Flujo molar (${uni(o, 'N')})`], ['V', `Flujo volumétrico (${uni(o, 'V')})`], ['T', `Temperatura (${uni(o, 'T')})`], ['p', `Presión (${uni(o, 'p')})`], ...D.comps.map((c, j) => ['x' + j, `Fracción de ${c}`])];
  hoja(`<h2>${modo === 'imp' ? 'Importar a' : 'Exportar desde'} la celda ${xd.a}</h2>
  <label class="campo">Corriente<select id="xs" style="width:60%">${D.corr.map((c, j) => `<option value="s:${j}"${xd.s === 's:' + j ? ' selected' : ''}>Corriente ${esc(c.n)}</option>`).join('')}${D.ener.map((c, j) => `<option value="e:${j}"${xd.s === 'e:' + j ? ' selected' : ''}>Energía ${esc(c.n)}</option>`).join('')}</select></label>
  <label class="campo">Variable<select id="xp" style="width:60%">${vars.map(([k, n]) => `<option value="${k}">${esc(n)}</option>`).join('')}</select></label>
  <small>${modo === 'imp' ? 'La celda mostrará el valor de la corriente (se actualiza al simular).' : 'El valor de la celda se escribe como dato de la corriente, en la unidad que tiene elegida.'}</small>
  <button class="grande" data-d="xok">Aceptar</button>`);
}
function xEscribe(l, val) {
  const e = l.t === 'e', o = (e ? D.ener : D.corr).find(z => z.n === l.n); if (!o) throw new Error('No existe ' + l.n);
  if (typeof val !== 'number' || !isFinite(val)) throw new Error('La celda no tiene un número');
  if (e) o.Q = String(conv(val, 'Q', uni(o, 'Q'), 0));
  else if (l.p === 'F') { o.F = String(conv(val, 'F', uni(o, 'F'), 0)); o.N = ''; o.V = ''; }
  else if (l.p === 'N') { o.N = String(conv(val, 'N', uni(o, 'N'), 0)); o.F = ''; o.V = ''; }
  else if (l.p === 'V') { o.V = String(conv(val, 'V', uni(o, 'V'), 0)); o.F = ''; o.N = ''; }
  else if (l.p === 'T' || l.p === 'p') o[l.p] = String(conv(val, l.p, uni(o, l.p), 0));
  else o.x[+l.p.slice(1)] = String(+val.toPrecision(10));
}
function xAceptar() {
  const [t, i] = $('#xs').value.split(':'), o = (t === 'e' ? D.ener : D.corr)[+i], l = { t, n: o.n, p: t === 'e' ? 'Q' : $('#xp').value }, X = XC(), c = X.cel[xd.a] || (X.cel[xd.a] = {});
  if (xd.modo === 'imp') { c.i = l; delete c.v; } else {
    c.e = l; let v; try { v = xCel(xd.a); xEscribe(l, v); } catch (er) { return hoja(`<h2>Exportar</h2><div class="mal">${esc(er.message)}</div><button class="grande" data-d="cerrar">Cerrar</button>`); }
    R = null;
  }
  $('#hoja').hidden = true; guardar(); estado(); planilla();
  if (xd.modo === 'exp') $('#xmsg').textContent = `Enviado a ${l.t === 'e' ? 'energía' : 'corriente'} ${l.n}: ${xNomVar(l)}`;
}
function xExportar() {
  let n = 0, mal = 0; Object.entries(XC().cel).forEach(([a, c]) => { if (!c.e) return; try { xEscribe(c.e, xCel(a)); n++; } catch (er) { mal++; } });
  if (n) { R = null; guardar(); estado(); planilla(); }
  $('#xmsg').textContent = n || mal ? `Enviadas ${n} celda(s) a las corrientes${mal ? ` · ${mal} con error` : ''}` : 'Ninguna celda tiene vínculo de exportación (clic derecho › Exportar)';
}
document.body.insertAdjacentHTML('beforeend', `<section id="diag" hidden><div id="topbar"><div class="tb1"><button class="ib" data-d="deshacer" title="Deshacer" disabled><svg viewBox="0 0 24 24"><path d="M9 6L3 12l6 6M3 12h12a5 5 0 010 10h-4"/></svg></button><button class="ib" data-d="abrirf" title="Abrir archivo"><svg viewBox="0 0 24 24"><path d="M3 7h6l2 2h10v11H3z"/></svg></button><button class="ib req-ab" data-d="guardarf" title="Guardar archivo" disabled><svg viewBox="0 0 24 24"><path d="M5 3h12l4 4v14H5zM8 3v6h8V3M8 21v-7h8v7"/></svg></button><span class="sep"></span><button class="ib" data-d="zmenos" title="Alejar"><svg viewBox="0 0 24 24"><path d="M4 11a7 7 0 1014 0a7 7 0 10-14 0M8 11h6M16 16l5 5"/></svg></button><button class="ib" data-d="zmas" title="Acercar"><svg viewBox="0 0 24 24"><path d="M4 11a7 7 0 1014 0a7 7 0 10-14 0M8 11h6M11 8v6M16 16l5 5"/></svg></button><button class="ib req-s" data-d="resolver" title="Simular" disabled><svg viewBox="0 0 24 24"><path d="M7 4l13 8l-13 8z"/></svg></button><button class="ib req-s solo-sim" data-d="unir" title="Conectar" disabled><svg viewBox="0 0 24 24"><path d="M5 5a2 2 0 104 0a2 2 0 10-4 0M15 19a2 2 0 104 0a2 2 0 10-4 0M7 9v4a3 3 0 003 3h5"/></svg></button><button class="ib req-s solo-sim" data-d="borrar" title="Borrar objeto" disabled><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg></button><h2 id="tbtitulo"></h2><i id="luz" title="Estado de la simulación"></i><button class="ib" data-d="resolver" title="Simular"><svg viewBox="0 0 24 24"><path d="M3 12h4l3-8l4 16l3-8h4"/></svg></button><button class="ib" data-d="tema" data-o="dia" title="Modo día"><svg viewBox="0 0 24 24"><path d="M8 12a4 4 0 108 0a4 4 0 10-8 0M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg></button><button class="ib" data-d="tema" data-o="noche" title="Modo noche"><svg viewBox="0 0 24 24"><path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/></svg></button></div><div class="tb2"><button class="tabb req-s" data-d="tab" data-o="sim" disabled>Diagrama</button><button class="tabb req-s solo-sim" data-d="resolver" disabled>▶ Simular</button><button class="tabb req-s solo-sim" data-d="paleta" id="bpal" disabled></button><button class="tabb req-s solo-sim" data-d="res" disabled>Resultados</button><button class="tabb req-ab" data-d="tab" data-o="xl" disabled>Hoja de cálculo</button></div></div>
<div id="inicio">Elige una opción del menú de la izquierda: componentes, reacciones o simulación.</div><div id="compv"></div><div id="xl"></div><svg id="lz"></svg><div class="zoom"><button data-d="zmas" title="Acercar">+</button><button data-d="zmenos" title="Alejar">−</button><button data-d="zfit" title="Ajustar a la pantalla">⤢</button></div><footer id="pal"><button class="xpal" data-d="paleta" title="Ocultar paleta">×</button><div class="asa">⠿ Paleta</div><div class="paleta lineas"><button data-p="flu"><svg viewBox="-16 -8 32 16" width="48" height="22"><path d="M-14-3H2V-7L14 0L2 7V3H-14Z" fill="#1f6fd6"/></svg><small>Materia</small></button><button data-p="ener"><svg viewBox="-16 -8 32 16" width="48" height="22"><path d="M-14-3H2V-7L14 0L2 7V3H-14Z" fill="#ff6a00"/></svg><small>Energía</small></button></div><div class="pbody"><div class="pcats" id="pcats"></div><div class="pder"><input type="search" id="pbus" placeholder="Buscar equipo" aria-label="Buscar equipo" autocomplete="off"><div class="paleta" id="pitems"></div></div></div>
</footer><div id="hojasbar" hidden></div><button id="hver" data-d="hocultar" title="Mostrar la barra de hojas" aria-label="Mostrar la barra de hojas">⌃</button><div id="hoja" hidden></div></section>`);
renderPal();
$('#pal').addEventListener('click', e => {
  const c = e.target.closest('[data-c]'), q = e.target.closest('[data-q]');
  if (c) { pCat = c.dataset.c; try { localStorage.setItem('ent_pcat', pCat); } catch (x) {} $('#pbus').value = ''; renderPal(); }
  else if (q) avisoPal(`«${q.dataset.q}» se podrá colocar en el área de trabajo en el siguiente paso.`);
});
$('#pbus').addEventListener('input', renderPal);
$('#pal').addEventListener('change', e => { if (e.target.id === 'nefectos') nEf = +e.target.value; });
document.body.insertAdjacentHTML('beforeend', `<button id="btop" aria-label="Ocultar barra superior" title="Ocultar / mostrar barra superior"><svg viewBox="0 0 24 24"><path d="M4 17L12 7l8 10z"/></svg></button><button id="burger" aria-label="Menú">☰</button><aside id="side"><button id="bocultar" title="Ocultar menú" aria-label="Ocultar menú">◀</button><button class="pill" id="bsis" data-d="sis"></button><button class="pill req-ab" data-d="guardarf" disabled>Guardar Archivo</button><button class="pill" data-d="abrirf">Abrir Archivo</button><button class="pill" id="bcrear" data-d="crear">Crear Simulación<i class="est"></i></button><button class="pill req-ab" id="bcomp" data-d="tab" data-o="comp" data-s="comp" disabled>Compuestos<i class="est"></i></button><button class="pill req-ab" id="bmod" data-d="tab" data-o="comp" data-s="modelo" disabled>Modelo Termodinámico<i class="est"></i></button><button class="pill req-s" data-d="tab" data-o="sim" disabled>Simulación</button><button class="pill req-c" data-d="tab" data-o="reac" disabled>Reacciones</button><button class="pill" id="bext" data-d="extab">Tablas termodinámicas</button><div id="ext"></div><div id="tubmenu"></div><p id="dsub"></p></aside>`);
/* menú único: las secciones de la app (Tabla, Presión de vapor, Favoritos...) se reflejan aquí; Balance ya no se usa */
const ETQ = { tablas: 'Tablas de vapor de agua', psat: 'Ec. de Antoine', balance: 'Cálculo de Entalpías', fav: 'Favoritos' };
const navOrig = ['tablas', 'psat', 'balance'].map(v => document.querySelector(`nav button[data-v="${v}"]`)).filter(Boolean);
/* Tablas y Psat/Tsat despliegan subbotones; otro clic los esconde */
$('#ext').innerHTML = navOrig.map((b, i) => {
  const l = window.App && App.lista(b.dataset.v);
  if (!l) return `<button class="pill ext" data-x="${i}">${ETQ[b.dataset.v] || b.textContent}</button>`;
  return `<button class="pill ext" data-x="${i}" aria-expanded="false">${ETQ[b.dataset.v] || b.textContent}<span class="flecha">▸</span></button><div class="subm" hidden>${l.map(([id, t]) => `<button class="pill ext subop" data-x="${i}" data-id="${esc(id)}">${esc(t)}</button>`).join('')}</div>`;
}).join('');
/* tablas de tuberías (traslado del programa Tuberías): una opción del menú por categoría, debajo de las tablas termodinámicas */
const TAB_TUB = ['Tuberías', 'Agua y fluidos', 'Rugosidad y fT', 'Presión de vapor', 'Accesorios y K', 'Cambios de sección', 'Conversiones', 'Favoritos'];
$('#tubmenu').innerHTML = TAB_TUB.map(c => `<button class="pill" data-d="ttab" data-o="${esc(c)}">${esc(c)}</button>`).join('');
const enLienzo = e => new DOMPoint(e.clientX, e.clientY).matrixTransform($('#lz').getScreenCTM().inverse());
const punto = e => { const p = enLienzo(e); return ancho() ? [p.y, p.x / 1.5] : [p.x, p.y]; };
function conectarE(e, x, y) { const b = cerca(x, y, 0); if (!b) return false; e.b = b.id; colocar(e, b, true, true); return true; }
/* primer lugar libre junto al bloque (en coordenadas de pantalla) */
function colocar(c, b, ent, arriba) {
  const [bx, by] = P(b.x, b.y), sg = ent ? -1 : 1;
  const l = [[sg * 180, 0], [0, sg * 140], [sg * 180, sg * 110], [sg * 180, -sg * 110], [sg * 90, sg * 190], [sg * 300, sg * 60]];
  if (arriba) l.unshift(l[1]);
  const otros = [...D.corr, ...D.ener].filter(z => z !== c).map(z => P(z.px, z.py));
  const [dx, dy] = l.find(([x, y]) => !otros.some(([u, v]) => Math.abs(u - bx - x) < 100 && Math.abs(v - by - y) < 90)) || l[0];
  const X = bx + dx, Y = by + dy, q = ancho() ? [Y, X / 1.5] : [X, Y];
  c.px = Math.round(q[0]); c.py = Math.round(q[1]);
}
function nuevaCorriente(de, a, px, py) { let k = 1; while (D.corr.some(s => s.n === String(k))) k++; D.corr.push({ n: String(k), de, a, px: Math.round(px), py: Math.round(py), F: '', T: '', x: D.comps.map(() => ''), vap: false }); }
/* bloque bajo el punto (coordenadas guardadas) */
const cerca = (x, y, menos) => D.bloques.find(b => { const [a, c] = P(b.x, b.y), [d, e] = P(x, y), [hw, hh] = semi(b); return !b.tren && !b.en && b.id !== menos && (tuboB(b) ? (([u, v]) => Math.abs(u) < hw + 30 && Math.abs(v) < hh + 30)(pLoc(b, { x: d, y: e })) : tanqueB(b) ? Math.abs(a - d) < hw + 30 && Math.abs(c - e) < hh + 30 : Math.hypot(a - d, c - e) < 55); });
function conectar(s, x, y) {
  if (s.tren) return false;
  const b = cerca(x, y, s.de || s.a); if (!b || s.de && s.a) return false;
  const [X, Y] = P(x, y), [bx, by] = P(b.x, b.y), dx = X - bx, dy = Y - by, horiz = Math.abs(dx) >= Math.abs(dy), hayEntrada = D.corr.some(c => c !== s && c.a === b.id);
  const entra = !!s.de || !s.a && (Math.hypot(dx, dy) > 8 ? (horiz ? dx < 0 : dy < 0) : !hayEntrada);
  if (entra) s.a = b.id; else s.de = b.id;
  if (s.de && s.a) { const o = bl(s.de), d = bl(s.a); s.px = Math.round((o.x + d.x) / 2 + 80); s.py = Math.round((o.y + d.y) / 2); }
  else if (!(tanqueB(b) && (puntoTq(s, entra ? 'a' : 'd', b, [X, Y]), colocarTq(s, b, entra ? 'a' : 'd')))) colocar(s, b, entra, !horiz);
  if (s.de && s.a && tanqueB(b)) puntoTq(s, entra ? 'a' : 'd', b, [X, Y]);
  return true;
}
$('#diag').addEventListener('pointerdown', pdPaleta); $('#side').addEventListener('pointerdown', pdPaleta);
function pdPaleta(e) {
  if (toques.size > 1) return;
  const hd = e.target.closest('[data-hl]'), hr = e.target.closest('[data-hr]');
  if (hd) {
    e.preventDefault(); const o = bl(+hd.closest('[data-b]').dataset.b);
    arr = { resize: o, lado: hd.dataset.hl, x: e.clientX, y: e.clientY, p0: enLienzo(e), len0: o.len || 160, c0: P(o.x, o.y), dx0: Object.fromEntries(D.bloques.filter(a => a.en === o.id).map(a => [a.id, a.dx || 0])) };
    return;
  }
  if (hr) { e.preventDefault(); arr = { rotar: bl(+hr.closest('[data-b]').dataset.b), x: e.clientX, y: e.clientY }; return; }
  const inf = e.target.closest('#lz [data-info]');
  if (inf && !modo) { e.preventDefault(); const r = bl(+inf.dataset.info); if (r) arr = { inf: r, k: inf.dataset.k, x: e.clientX, y: e.clientY, p0: enLienzo(e), pos: ((r.alt || {}).ipos || {})[inf.dataset.k] || [0, 0] }; return; }
  const p = e.target.closest('[data-p]'), g = e.target.closest('#lz [data-b], #lz [data-s], #lz [data-e]');
  if (p) arr = { tipo: p.dataset.p, x: e.clientX, y: e.clientY };
  else if (g) {
    e.preventDefault();
    const b = !!g.dataset.b, en = g.dataset.e != null, o = b ? bl(+g.dataset.b) : en ? D.ener[g.dataset.e] : D.corr[g.dataset.s], [x, y] = punto(e);
    arr = { dx0: o.dx || 0, o, b, e: en, i: +(en ? g.dataset.e : g.dataset.s), x: e.clientX, y: e.clientY, dx: (b ? o.x : o.px) - x, dy: (b ? o.y : o.py) - y,
      etq: !!e.target.closest('[data-lab]') && !modo, lab: o.lab || [0, 0], p0: enLienzo(e) };
  }
}
addEventListener('pointermove', e => {
  if (arr && arr.rotar) {
    if (!arr.movio && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 4) return;
    if (!arr.movio) snap();
    arr.movio = true;
    const o = arr.rotar, [X, Y] = P(o.x, o.y), p = enLienzo(e), g = rotSnap(Math.atan2(p.y - Y, p.x - X) * 180 / Math.PI + 90);
    if (o.ext) o.rot = g; else o.ang = g;
    return lienzo();
  }
  if (arr && arr.resize) {
    if (!arr.movio && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 4) return;
    if (!arr.movio) snap();
    arr.movio = true;
    const o = arr.resize, sg = arr.lado === 'r' ? 1 : -1, [c, sn] = dirT(o), pp = enLienzo(e), d = (pp.x - arr.p0.x) * c + (pp.y - arr.p0.y) * sn;
    const len = Math.round(Math.max(80, Math.min(700, arr.len0 + sg * d))), real = len - arr.len0;
    o.len = len; [o.x, o.y] = inv(arr.c0[0] + sg * real / 2 * c, arr.c0[1] + sg * real / 2 * sn).map(Math.round);
    D.bloques.forEach(a => { if (a.en === o.id && !a.ext) a.dx = arr.dx0[a.id] - sg * real / 2; });
    return lienzo();
  }
  if (arr && arr.inf) {
    if (!arr.movio && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 6) return;
    if (!arr.movio) snap();
    const p = enLienzo(e); arr.movio = true;
    const al = arr.inf.alt = arr.inf.alt || { v: '', u: 'm' }; al.ipos = al.ipos || {};
    al.ipos[arr.k] = [Math.round(arr.pos[0] + p.x - arr.p0.x), Math.round(arr.pos[1] + p.y - arr.p0.y)];
    return lienzo();
  }
  if (arr && arr.etq) {

    if (!arr.movio && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 6) return;
    if (!arr.movio) snap();
    const p = enLienzo(e); arr.movio = true;
    arr.o.lab = [Math.round(arr.lab[0] + p.x - arr.p0.x), Math.round(arr.lab[1] + p.y - arr.p0.y)];
    return lienzo();
  }
  if (arr && arr.o && modo === 'unir') {
    arr.movio = true; lienzo();
    const [x1, y1] = P(arr.b ? arr.o.x : arr.o.px, arr.b ? arr.o.y : arr.o.py), [x2, y2] = P(...punto(e));
    return $('#lz').insertAdjacentHTML('beforeend', `<path class="m" stroke-dasharray="5 4" style="pointer-events:none" d="M${x1} ${y1}L${x2} ${y2}"/>`);
  }
  if (!arr || !arr.o || modo || !arr.movio && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 6) return;
  if (arr.b && arr.o.en2) { delete arr.o.en; delete arr.o.ext; delete arr.o.en2; delete arr.o.ext2; const [qx, qy] = punto(e); arr.dx = arr.o.x - qx; arr.dy = arr.o.y - qy; }
  if (arr.b && arr.o.en) {
    const t = bl(arr.o.en), p = enLienzo(e);
    if (arr.o.ext) {
      const c = puntaCerca(p, arr.o.id);
      if (c) { arr.movio = true; arr.o.en = c.t.id; arr.o.ext = c.ext; return lienzo(); }
    } else if (t) {
      const [u, v] = pLoc(t, p);
      if (Math.abs(v) < 70) { arr.movio = true; arr.o.dx = Math.round(arr.dx0 + u - pLoc(t, arr.p0)[0]); return lienzo(); }
    }
    delete arr.o.en; delete arr.o.dx; delete arr.o.ext; const [qx, qy] = punto(e); arr.dx = arr.o.x - qx; arr.dy = arr.o.y - qy;
  }
  const [px, py] = punto(e), x = Math.round(px + arr.dx), y = Math.round(py + arr.dy); arr.movio = true; arr.fin = [px, py];
  if (arr.b) {
    /* las etiquetas de sus corrientes externas acompañan al bloque */
    D.corr.forEach(s => { if ((s.a === arr.o.id && !s.de) || (s.de === arr.o.id && !s.a)) { s.px += x - arr.o.x; s.py += y - arr.o.y; } });
    D.ener.forEach(s => { if (s.b === arr.o.id) { s.px += x - arr.o.x; s.py += y - arr.o.y; } });
    if (tuboB(arr.o)) { const ddx = x - arr.o.x, ddy = y - arr.o.y; grupoUnido(arr.o).forEach(g => { if (g !== arr.o) { g.x += ddx; g.y += ddy; } }); }
    arr.o.x = x; arr.o.y = y;
  } else { arr.o.px = x; arr.o.py = y; }
  lienzo();
});
addEventListener('pointercancel', () => { arr = null; lienzo(); });
addEventListener('pointerup', e => {
  const a = arr; arr = null; if (!a) return;
  if (a.inf) {
    if (a.movio) { guardar(); document.querySelectorAll('[data-d=deshacer]').forEach(b => b.disabled = false); return; }
    const doble = infT.k === a.inf.id && Date.now() - infT.t < 450;
    infT = doble ? { k: 0, t: 0 } : { k: a.inf.id, t: Date.now() };
    if (doble) setTimeout(() => hojaBloque(a.inf));
    return;
  }
  if (a.tipo) {
    const r = $('#lz').getBoundingClientRect(), movio = Math.hypot(e.clientX - a.x, e.clientY - a.y) > 10;
    const dentro = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    const v = $('#pal').getBoundingClientRect();
    if (movio && (!dentro || e.clientX > v.left && e.clientX < v.right && e.clientY > v.top && e.clientY < v.bottom)) return;
    const n = D.bloques.length, [x, y] = (movio ? punto(e) : [195, 100 + 120 * n]).map(Math.round);
    if (a.tipo === 'flu') {
      nuevaCorriente(0, 0, x, y); const s = D.corr[D.corr.length - 1]; conectar(s, x, y);
    } else if (a.tipo === 'ener') {
      let k = 1; while (D.ener.some(z => z.n === 'Q' + k)) k++;
      D.ener.push({ n: 'Q' + k, b: 0, px: x, py: y, Q: '' }); conectarE(D.ener[D.ener.length - 1], x, y);
    } else if (a.tipo === 'tren') crearTren(+$('#nefectos').value, movio ? [x, y] : null);
    else if (a.tipo.startsWith('eq:')) { const nom = a.tipo.slice(3); if (EQ[nom]) {
        const nb = { id: D.id++, n: nombreNuevo(nom), t: tipoEq(nom), eq: nom, x, y };
        if (esTubo(nom)) nb.len = 160;
        if (movio && esCodoE(nom)) { const p = enLienzo(e), j = unirCodo(nb, p); if (j === null) { const c = puntaCerca(p); if (c) { nb.en = c.t.id; nb.ext = c.ext; nb.rot = ((c.t.ang || 0) + (c.ext === 'l' ? 180 : 0)) % 360; } } else if (j !== 'ok') avisoPal(j); }
        else if (movio && esAcc(nom)) { const p = enLienzo(e), tb = tuboBajo(p); if (tb) { nb.en = tb.id; nb.dx = Math.round(pLoc(tb, p)[0]); } }
        D.bloques.push(nb);
      } }
    else D.bloques.push({ id: D.id++, n: `${TIPOS[a.tipo][0]} ${D.id - 1}`, t: a.tipo, x, y });
    return cambio();
  }
  if (a.resize || a.rotar) { if (a.movio) { guardar(); document.querySelectorAll('[data-d=deshacer]').forEach(b => b.disabled = false); } return lienzo(); }
  if (a.b && a.movio && !a.o.en && !a.o.tren && (esAcc(a.o.eq) || esCodoE(a.o.eq)) && modo !== 'unir') { const p = enLienzo(e); if (esCodoE(a.o.eq)) { const j = unirCodo(a.o, p); if (j === 'ok') return cambio(); if (j) avisoPal(j); const c = j === null ? puntaCerca(p, a.o.id) : null; if (c) { a.o.en = c.t.id; a.o.ext = c.ext; a.o.rot = ((c.t.ang || 0) + (c.ext === 'l' ? 180 : 0)) % 360; return cambio(); } } else { const tb = tuboBajo(p); if (tb) { a.o.en = tb.id; a.o.dx = Math.round(pLoc(tb, p)[0]); return cambio(); } } }
  if (a.etq && a.movio) { guardar(); document.querySelectorAll('[data-d=deshacer]').forEach(b => b.disabled = false); return; }
  if (modo === 'unir' && a.o.tren) return lienzo();
  if (modo === 'unir') {
    const [x, y] = punto(e), [u, v] = P(x, y), destino = cerca(x, y, a.b ? a.o.id : 0);
    if (a.e) { if (destino) { a.o.b = destino.id; colocar(a.o, destino, true, true); } return cambio(); }
    if (!a.b && destino) { a.o.a = destino.id; if (a.o.de === destino.id) a.o.de = 0; }
    else if (a.b && destino) { nuevaCorriente(a.o.id, destino.id, (a.o.x + destino.x) / 2 + 60, (a.o.y + destino.y) / 2); const ns = D.corr[D.corr.length - 1]; if (tanqueB(destino)) puntoTq(ns, 'a', destino, [u, v]); if (tanqueB(a.o) && a.p0) puntoTq(ns, 'd', a.o, [a.p0.x, a.p0.y]); }
    else if (a.b) { const c = D.corr.find(c => { const [m, n] = P(c.px, c.py); return Math.hypot(m - u, n - v) < 40; }); if (c) { c.de = a.o.id; if (c.a === a.o.id) c.a = 0; } }
    return cambio();
  }
  if (a.movio) { if (!a.b && !a.e && conectar(a.o, ...a.fin)) return cambio(); if (a.e && !a.o.b && conectarE(a.o, ...a.fin)) return cambio(); guardar(); return lienzo(); }
  if (modo === 'borrar') {
    snap();
    if (a.o.tren) borrarParteTren(a);
    else if (a.b) { D.bloques = D.bloques.filter(b => b !== a.o); D.corr = D.corr.filter(s => s.de !== a.o.id && s.a !== a.o.id); D.ener = D.ener.filter(z => z.b !== a.o.id); } else if (a.e) D.ener.splice(a.i, 1); else D.corr.splice(a.i, 1);
    return cambio();
  }
  const doble = toque.k === a.o && Date.now() - toque.t < 450;
  toque = { k: a.o, t: Date.now() };
  if (doble && a.b && tanqueB(a.o) && e.target.closest && e.target.closest('[data-nv]')) { toque = { k: null, t: 0 }; tqNivAct = a.o.id; return lienzo(); }
  if (doble) setTimeout(() => a.b ? hojaBloque(a.o) : a.e ? hojaEnergia(a.o) : hojaCorriente(a.o));
});
const clic = e => {
  if (!e.target.closest('#xmenu')) { const m = $('#xmenu'); if (m) m.remove(); }
  const x = e.target.closest('[data-x]');
  if (x && x.hasAttribute('aria-expanded')) {
    const abrir = x.nextElementSibling.hidden; x.nextElementSibling.hidden = !abrir;
    x.setAttribute('aria-expanded', abrir); x.querySelector('.flecha').textContent = abrir ? '▾' : '▸'; return;
  }
  if (x) { if (window.TablasTub) TablasTub.cerrar(); $('#diag').hidden = true; $('#side').dataset.tab = 'app'; document.querySelectorAll('#side .pill').forEach(p => p.classList.toggle('on', p === x)); $('#side').classList.remove('ab'); const nav = navOrig[+x.dataset.x]; return x.dataset.id ? App.abrir(nav.dataset.v, x.dataset.id) : nav.click(); }
  const t = e.target.closest('[data-d]'); if (!t) return;
  $('#side').classList.remove('ab');
  const d = t.dataset.d, v = t.dataset.o, b = bl(+$('#hoja').dataset.b);
  if (d === 'volver') $('#diag').hidden = true;
  if (d === 'cerrar') cerrar();
  if (d === 'ttab') { if (window.TablasTub) { document.querySelectorAll('#side .pill').forEach(p => p.classList.toggle('on', p === t)); TablasTub.abrir(v); } else aviso('Falta tablas.js'); }
  if (d === 'vsec') verSeccion(v);
  if (d === 'soltarAcc' && b) { delete b.en; delete b.dx; delete b.ext; delete b.en2; delete b.ext2; cerrar(); lienzo(); }
  if (d === 'rotAcc' && b) { snap(); b.rot = (((b.rot || 0) + +v) % 360 + 360) % 360; guardar(); lienzo(); }
  if (d === 'angTubo' && b) { snap(); b.ang = v === '+45' ? ((b.ang || 0) + 45) % 360 : +v; guardar(); lienzo(); }
  if (d === 'tecla') return tecla(v);
  if (d === 'tubmodal') { $('#side').classList.remove('ab'); if (window.Tuberias) Tuberias.abrir(); return; }
  if (d === 'todotren') { D.corr.forEach(c => { if (c.tren) c.ver = { ...TODO }; }); guardar(); const e = simular(); cerrar(); if (e) hoja(`<div class="mal">${esc(e)}</div>`); }
  if (d === 'simtren') { const s = D.corr[$('#hoja').dataset.s], e = simular(); hojaCorriente(s); if (e) $('#evres').innerHTML = `<div class="mal">${esc(e)}</div>`; }
  if (d === 'resolver') { const e = simular(); if (e) hoja(`<div class="mal">${esc(e)}</div>`); else if (invalido()) hoja('<div class="warn">Hay valores negativos o mayores que 1: revisa los datos.</div>'); else aviso('Simulado'); }
  if (d === 'simbloque') { const e = simular(); hojaBloque(b, e || 'Simulado correctamente', !e); }
  if (d === 'res') resultados();
  if (d === 'xfil') { const X = XC(); if (X.f < 200) X.f++; guardar(); planilla(); }
  if (d === 'xcol') { const X = XC(); if (X.c < 26) X.c++; guardar(); planilla(); }
  if (d === 'ximp' || d === 'xexp') xDialogo(d === 'ximp' ? 'imp' : 'exp', v || xsel);
  if (d === 'xok') xAceptar();
  if (d === 'xall') xExportar();
  if (d === 'xdel') { const c = XC().cel[xsel]; if (c) { if (v === 'celda') delete XC().cel[xsel]; else { delete c.i; delete c.e; } guardar(); planilla(); } }
  if (d === 'topocultar') document.getElementById('btop').click();
  if (d === 'hsel') { const i = +v; if (i === LIB.act) hojaMenu(); else irHoja(i); }
  if (d === 'hocultar') { $('#diag').classList.toggle('sinhojas'); posBarra(); }
  if (d === 'hnueva') nuevaHoja();
  if (d === 'hnuevaok') nuevaHojaOk();
  if (d === 'sistinfo') { const r = bl(+v); if (r) hojaSistema(r); }
  if (d === 'sismod') { sisModo = v; const r = bl(sisId); if (r) hojaSistema(r); }
  if (d === 'altura') hojaAltura(+v);
  if (d === 'hnom') renombrarHoja();
  if (d === 'hbor') borrarHoja();
  if (d === 'paleta') { sinPaleta = !sinPaleta; anotar('ent_paleta', sinPaleta ? 'no' : 'si'); aspecto(); }
  if (d === 'extab') { $('#ext').classList.toggle('abierto'); $('#bext').classList.toggle('abierto'); }
  if (d === 'pant') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); }
  if (d === 'tema') { tema = v === 'noche' ? (tema === 'noche' ? 'mixto' : 'noche') : 'dia'; noche = tema !== 'dia'; anotar('ent_tema', tema); aspecto(); }
  if (d === 'ener') hojaEnergia(D.ener[v]);
  if (d === 'soltarE') { snap(); D.ener[v].b = 0; cambio(); hojaBloque(b); }
  if (d === 'nuevareac') { cerrar(); pestana('reac'); $('#reacv details').open = true; }
  if (d === 'norm') normalizar();
  if (d === 'todas') { const v = D.corr[$('#hoja').dataset.s].ver || { F: true }; D.corr.forEach(c => c.ver = { ...v }); guardar(); pintar(); }
  if (d === 'borrar' || d === 'unir') { modo = modo === d ? '' : d; origen = 0; pintar(); }
  if (d === 'tipo') { delete b.eq; if (b.n === `${TIPOS[b.t][0]} ${b.id}`) b.n = `${TIPOS[v][0]} ${b.id}`; b.t = v; R = null; hojaBloque(b); }
  if (d === 'corr') hojaCorriente(D.corr[v]);
  if (d === 'desc') { const s = D.corr[$('#hoja').dataset.s]; snap(); s.k = s.de && !s.a ? 'sal' : 'ent'; s.de = s.a = 0; R = null; cerrar(); }
  if (d === 'ws') hojaCorriente(D.corr[$('#hoja').dataset.s], v);
  if (d === 'soltar') { const [k, i] = v.split(':'); snap(); D.corr[i][k === 'ent' ? 'a' : 'de'] = 0; cambio(); hojaBloque(b); }
  if (d === 'deshacer') { if (!hist.length) return; D = JSON.parse(hist.pop()); D.trenes = D.trenes || []; R = null; cambio(); }
  if (d === 'zmas' || d === 'zmenos') { const r = $('#lz').getBoundingClientRect(); zoom(r.left + r.width / 2, r.top + r.height / 2, d === 'zmas' ? .8 : 1.25); }
  if (d === 'zfit') { vista = null; lienzo(); verZoom(); }
  if (['rdel', 'rquit', 'rguardar', 'qreac'].includes(d)) reacAccion(d, v);
  if (d === 'tab') pestana(v, t.dataset.s);
  if (d === 'sis') hoja(`<h2>Sistema de unidades</h2><button class="grande" data-d="sisset" data-o="SI">${sisAct === 'SI' ? '✓ ' : ''}Sistema Internacional</button><button class="grande" data-d="sisset" data-o="EN">${sisAct === 'EN' ? '✓ ' : ''}Sistema Inglés</button><small>Internacional: °C, K, kPa, kg, mol, kJ, kcal, W… · Inglés: °F, °R, psi, lb, lbmol, Btu, hp… Después, cada flecha puede usar otra unidad dentro del sistema elegido.</small>`);
  if (d === 'sisset') { sisAct = v; try { localStorage.setItem('ent_sis', v); } catch (e) {} cerrar(); estado(); if (pest === 'sim') pintar(); }
  if (d === 'guardarf') guardarArchivo();
  if (d === 'abrirf') confirmarCambio(abrirArchivo);
  if (d === 'crear') confirmarCambio(crearSim);
  if (d === 'pgsi' || d === 'pgno') { if (d === 'pgsi') guardarArchivo(); const f = pend; pend = null; cerrar(); if (f) f(); }
  if (d === 'crearok') crearOk();
  if (d === 'add') ponerComps([...D.comps, v]);
  if (d === 'quitar') ponerComps(D.comps.filter(c => c !== v));
};
$('#diag').addEventListener('change', e => { if (e.target.id === 'xs' && xd) { xd.s = e.target.value; xDialogo(xd.modo, xd.a, true); } });
$('#xl').addEventListener('contextmenu', e => {
  const c = e.target.closest('[data-c]'); if (!c) return; e.preventDefault(); xsel = c.dataset.c; xMarca();
  const m = $('#xmenu'); if (m) m.remove();
  $('#xl').insertAdjacentHTML('beforeend', `<div id="xmenu" style="left:${Math.min(e.clientX, innerWidth - 230)}px;top:${Math.min(e.clientY, innerHeight - 190)}px"><button data-d="ximp">Importar desde una corriente…</button><button data-d="xexp">Exportar a una corriente…</button>${XC().cel[xsel] && (XC().cel[xsel].i || XC().cel[xsel].e) ? '<button data-d="xdel" data-o="i">Quitar vínculos</button>' : ''}<button data-d="xdel" data-o="celda">Borrar celda</button></div>`);
  if (XC().cel[xsel] && XC().cel[xsel].i) $('#xmenu [data-o=i]').dataset.o = 'i'; });
$('#diag').addEventListener('click', clic); $('#side').addEventListener('click', clic);
$('#compv').addEventListener('dblclick', e => { const f = e.target.closest('[data-comp]'); if (f && !e.target.closest('button')) hojaComponente(f.dataset.comp); });
$('#diag').addEventListener('change', e => { if (e.target.id === 'modelo') { if (e.target.value) D.modelo = e.target.value; else delete D.modelo; R = null; guardar(); } });
['click', 'input', 'change'].forEach(t => $('#diag').addEventListener(t, semaforo));
/* los desplegables no deben llegar a app.js */
$('#diag').addEventListener('change', e => {
  e.stopPropagation();
  const k = e.target.dataset.con, ev = e.target.dataset.ev;
  if (ev === 'n' || ev === 'sol' || ev === 'epe') {
    let b = bl(+$('#hoja').dataset.b); const t = trenDe(b.tren);
    if (ev === 'sol') t.sol = e.target.value;
    else if (ev === 'epe') t.epe = e.target.value;
    else { cambiarEfectos(t, +e.target.value); b = D.bloques.find(z => z.tren === t.id && z.k === 1); }
    cambio(); return hojaEfecto(b);
  }
  if (e.target.dataset.rol) {
    const b = bl(+$('#hoja').dataset.b), s = D.corr[+e.target.value], rol = e.target.dataset.rol;
    D.corr.forEach(c => { if (c.de === b.id) c.rol = c === s ? rol : rol === 'V' ? 'L' : 'V'; });
    cambio(); return hojaBloque(b);
  }
  if (k) asignar(bl(+$('#hoja').dataset.b), k, e.target.value.trim());
  if (e.target.dataset.u) cambiarUnidad(e.target.dataset.u, e.target.value);
  if (e.target.dataset.eb) { const s = D.ener[$('#hoja').dataset.e]; s.b = +e.target.value; const b = bl(s.b); if (b) colocar(s, b, true, true); R = null; guardar(); hojaEnergia(s); }
  if (e.target.id === 'fam') { fam = e.target.value; filas(); }
  if (e.target.id === 'uni') { D.unidad = e.target.value; R = null; guardar(); }
});
$('#diag').addEventListener('change', e => { const sg = e.target.dataset.radd; if (sg && e.target.value) { bor[e.target.value] = { s: +sg, k: '1' }; vistaReac(); } });
$('#diag').addEventListener('input', e => { const c = e.target.dataset.rk; if (c) { bor[c].k = e.target.value; $('#req').textContent = borEq(); } });
$('#diag').addEventListener('input', e => { if (e.target.id === 'buscar') { busca = e.target.value; filas(); } });
/* clic derecho en una corriente: opciones de Mostrar */
$('#diag').addEventListener('contextmenu', e => {
  const g = e.target.closest('#lz [data-s]'); if (!g) return;
  e.preventDefault(); arr = null; hojaCorriente(D.corr[g.dataset.s], 'ver');
});
/* doble clic en la línea de altura: escribir la altura del sistema */
$('#lz').addEventListener('click', e => {
  const g = e.target.closest && e.target.closest('[data-alt]'); if (!g || modo) return;
  const k = g.dataset.alt, ahora = Date.now();
  if (altT.k === k && ahora - altT.t < 450) { altT = { k: 0, t: 0 }; hojaAltura(+k); } else altT = { k, t: ahora };
});
/* ---------- zoom y desplazamiento de la pantalla ---------- */
function visible() {
  const sv = $('#lz'), m = sv.getScreenCTM().inverse(), r = sv.getBoundingClientRect();
  const a = new DOMPoint(r.left, r.top).matrixTransform(m), b = new DOMPoint(r.right, r.bottom).matrixTransform(m);
  return { x: a.x, y: a.y, w: b.x - a.x, h: b.y - a.y };
}
let relojZoom;
function verZoom() {
  $('.zoom').classList.add('ver'); clearTimeout(relojZoom);
  relojZoom = setTimeout(() => $('.zoom').classList.remove('ver'), 2500);
}
function zoom(cx, cy, f) {
  verZoom();
  const v = vista || visible(), r = $('#lz').getBoundingClientRect();
  f = Math.min(Math.max(v.w * f, 40), 8000) / v.w;
  const px = v.x + (cx - r.left) / r.width * v.w, py = v.y + (cy - r.top) / r.height * v.h;
  vista = { x: px - (px - v.x) * f, y: py - (py - v.y) * f, w: v.w * f, h: v.h * f };
  $('#lz').setAttribute('viewBox', `${vista.x} ${vista.y} ${vista.w} ${vista.h}`);
}
$('#lz').addEventListener('wheel', e => {
  e.preventDefault();
  zoom(e.clientX, e.clientY, Math.exp(Math.max(-60, Math.min(60, e.deltaY)) * (e.ctrlKey ? .01 : .0025)));
}, { passive: false });
$('#lz').addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') { if (e.button !== 0) return; toques.clear(); }
  toques.set(e.pointerId, [e.clientX, e.clientY]);
  if (toques.size === 2) { arr = null; pan = null; const [a, b] = [...toques.values()]; pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1 }; }
  else if (toques.size === 1 && e.target === $('#lz')) pan = { x: e.clientX, y: e.clientY, v: { ...(vista || visible()) } };
});
addEventListener('pointermove', e => {
  if (!toques.has(e.pointerId)) return;
  toques.set(e.pointerId, [e.clientX, e.clientY]);
  if (pinch && toques.size >= 2) {
    const [a, b] = [...toques.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
    zoom((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, pinch.d / d); pinch.d = d;
  } else if (pan) {
    const r = $('#lz').getBoundingClientRect(), k = pan.v.w / r.width;
    vista = { x: pan.v.x - (e.clientX - pan.x) * k, y: pan.v.y - (e.clientY - pan.y) * k, w: pan.v.w, h: pan.v.h };
    $('#lz').setAttribute('viewBox', `${vista.x} ${vista.y} ${vista.w} ${vista.h}`);
  }
});
const sueltaToque = e => { toques.delete(e.pointerId); if (toques.size < 2) pinch = null; if (!toques.size) pan = null; };
addEventListener('pointerup', sueltaToque); addEventListener('pointercancel', sueltaToque);
/* la hoja (corriente, bloque, resultados) se mueve con clic sostenido desde su barra superior */
$('#hoja').addEventListener('pointerdown', e => {
  /* la hoja de una tubería o bomba se cierra al tocar fuera del cuadro */
  if (e.target === $('#hoja') && $('#hoja').classList.contains('claro')) { cerrar(); return; }
  const g = e.target.closest('.agarre'); if (!g) return;
  e.preventDefault(); const p = g.parentElement, r = p.getBoundingClientRect();
  posHoja = { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', margin: '0', borderRadius: '14px' };
  Object.assign(p.style, posHoja); mueve = { p, dx: e.clientX - r.left, dy: e.clientY - r.top };
});
addEventListener('pointermove', e => {
  if (!mueve) return;
  posHoja.left = Math.max(-mueve.p.offsetWidth + 80, Math.min(innerWidth - 80, e.clientX - mueve.dx)) + 'px';
  posHoja.top = Math.max(20, Math.min(innerHeight - 40, e.clientY - mueve.dy)) + 'px';
  Object.assign(mueve.p.style, posHoja);
});
addEventListener('pointerup', () => mueve = null); addEventListener('pointercancel', () => mueve = null);
/* la paleta se mueve desde su barra de título */
$('#diag').addEventListener('pointerdown', e => {
  if (!e.target.closest('.asa') || innerWidth < 700 || $('#pal').parentNode.id === 'side') return;
  e.preventDefault(); const f = $('#pal'); ventana = { f, x: e.clientX - f.offsetLeft, y: e.clientY - f.offsetTop };
});
addEventListener('pointermove', e => {
  if (!ventana) return;
  ventana.f.style.right = 'auto';
  ventana.f.style.left = Math.max(0, Math.min(innerWidth - 90, e.clientX - ventana.x)) + 'px';
  ventana.f.style.top = Math.max(0, Math.min(innerHeight - 40, e.clientY - ventana.y)) + 'px';
});
addEventListener('pointerup', () => ventana = null);
let eraAncho = ancho();
addEventListener('resize', () => { if (ancho() !== eraAncho) { eraAncho = ancho(); vista = null; } if (!$('#diag').hidden && pest === 'sim') lienzo(); });
/* el menú se oculta con ◀ y vuelve con ☰; al abrir la página siempre está visible */
const menuVisible = v => { document.body.classList.toggle('sinmenu', !v); if (!v) $('#side').classList.remove('ab'); if (!$('#diag').hidden && pest === 'sim') { vista = null; lienzo(); } };
$('#bocultar').onclick = () => menuVisible(false);
const topVisible = v => { document.body.classList.toggle('sintop', !v); anotar('ent_sintop', v ? 'no' : 'si'); if (!$('#diag').hidden && pest === 'sim') { vista = null; lienzo(); } };
$('#btop').onclick = () => topVisible(document.body.classList.contains('sintop'));
$('#burger').onclick = () => { menuVisible(true); $('#side').classList.toggle('ab'); };
$('#diag').addEventListener('pointerdown', () => $('#side').classList.remove('ab'));
/* paleta visible u oculta y modo día / noche (se recuerdan en este navegador) */
const leer = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const anotar = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
let sinPaleta = leer('ent_paleta') === 'no', noche = leer('ent_tema') === 'noche' || leer('ent_tema') === 'mixto', tema = leer('ent_tema') || 'dia';
function fondoSistema() { const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = noche ? '#0b111a' : '#e5e7eb'; }
function aspecto() {
  $('#diag').classList.toggle('sinpal', sinPaleta); document.documentElement.dataset.tema = noche ? 'noche' : 'dia'; document.documentElement.dataset.lienzo = tema === 'mixto' ? 'blanco' : '';
  $('#bpal').textContent = sinPaleta ? 'Mostrar paleta' : 'Ocultar paleta'; document.querySelectorAll('[data-d=tema]').forEach(b => b.classList.toggle('on', (b.dataset.o === 'noche') === noche)); document.querySelectorAll('[data-d=tema][data-o=noche]').forEach(b => b.title = tema === 'noche' ? 'Modo noche (toca de nuevo: diagrama blanco)' : tema === 'mixto' ? 'Diagrama blanco (toca de nuevo: todo oscuro)' : 'Modo noche'); fondoSistema();
}
aspecto();
if (leer('ent_sintop') === 'si') document.body.classList.add('sintop');
estado();
pestana('menu');
/* el menú abre desplegado; el logo se muestra un momento al entrar; la versión queda siempre abajo */
$('#side').classList.add('ab');
/* el título se mantiene aunque otro script lo cambie */
const titular = () => { if (document.title !== 'TermoBalance') document.title = 'TermoBalance'; };
titular(); addEventListener('load', titular);
new MutationObserver(titular).observe(document.head, { childList: true, subtree: true, characterData: true });
const MARCA = `<svg viewBox="0 0 512 512" width="150" height="150"><rect width="512" height="512" rx="110" fill="#1f2937"/><path d="M256 140V400M176 414H336M112 150H400" stroke="#fff" stroke-width="28" stroke-linecap="round" fill="none"/><circle cx="256" cy="142" r="34" fill="#fff"/><path d="M112 150L50 278M112 150L174 278" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M34 278H190A78 70 0 0 1 34 278Z" fill="#1e88e5"/><path d="M400 150L338 278M400 150L462 278" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M322 278H478A78 70 0 0 1 322 278Z" fill="#e5484d"/></svg><h1>Termo<span>Balance</span></h1>`;
/* pantalla sin contenido: logo y versión */
$('#inicio').innerHTML = `${MARCA}<p>Este programa fue elaborado por <b>Willian Rioja Lopez</b></p><p>Versión ${VERSION}</p><p class="ini">Crea una simulación o abre un archivo para comenzar.</p>`;
document.body.insertAdjacentHTML('beforeend', `<div id="franja"></div><div id="version">TermoBalance · Versión ${VERSION}</div><div id="portada">${MARCA}<p>Balances de materia y energía</p></div>`);
setTimeout(() => $('#portada').classList.add('fin'), 1600);
setTimeout(() => $('#portada').remove(), 2100);
if (typeof window !== 'undefined') window.Diagrama = { resolver };
setInterval(() => { const z = $('#zpct'); if (z && !$('#diag').hidden && pest === 'sim') { try { z.textContent = Math.round(100 * $('#lz').getBoundingClientRect().width / visible().w) + '%'; } catch (e) {} } }, 400);
/* hojas estilo Excel y fondo blanco en hoja de cálculo y tuberías */
{
  const st = document.createElement('style');
  st.textContent = `
#hojasbar{position:fixed;left:0;right:0;bottom:20px;height:36px;z-index:7;display:flex;align-items:stretch;gap:4px;padding:0 8px;background:#f3f3f3;color:#16212b;border-top:1px solid #c8c8c8}
#hojasbar[hidden]{display:none}
#hojasbar .htabs{display:flex;overflow-x:auto;scrollbar-width:none}
#hojasbar .htab{border:0;background:none;color:#444;padding:0 18px;font:500 14px system-ui,sans-serif;white-space:nowrap;border-bottom:3px solid transparent;cursor:pointer}
#hojasbar .htab:hover{background:#e6e6e6}
#hojasbar .htab.on{background:#fff;color:#107c41;font-weight:700;border-bottom-color:#107c41;box-shadow:0 0 0 1px #d0d0d0}
#hojasbar .hadd{border:0;background:none;font-size:22px;color:#444;width:36px;cursor:pointer}#hojasbar .hadd:hover{background:#e6e6e6}
#hojasbar .hder{margin-left:auto;display:flex;align-items:center;gap:10px;font-size:13px}#hojasbar .hder button{border:0;background:none;font-size:17px;color:#444;cursor:pointer}
#diag:not([data-tab=sim]) #hojasbar .hsim{display:none}
#hojasbar .hder button{display:flex;align-items:center}
#diag.sinhojas #hojasbar{display:none}
#hver{display:none;position:fixed;right:10px;bottom:22px;z-index:7;width:36px;height:30px;border:1px solid #c8c8c8;border-radius:8px;background:#f3f3f3;color:#444;font-size:16px;cursor:pointer}
#diag.sinhojas #hver{display:block}
#compv,#xl,#inicio{padding-bottom:60px!important;box-sizing:border-box}
:root[data-tema=noche] #xl,:root[data-tema=noche] #hoja.claro .panel{--fondo:#fff;--lienzo:#fff;--panel:#fff;--barra:#f3f4f6;--boton:#fff;--activo:#e5e7eb;--borde:#cfd8de;--fuerte:#cfd8de;--texto:#16212b;--suave:#6b7a87;--azul:#2563eb;--rojo:#c62828;background:#fff!important;color:#16212b!important;color-scheme:light}
:root[data-tema=noche] #xl input,:root[data-tema=noche] #hoja.claro .panel input,:root[data-tema=noche] #hoja.claro .panel select{background:#fff;color:#16212b;border-color:#cfd8de}
:root[data-tema=noche] #hoja.claro .panel{--dato:#0a6cff}
:root[data-tema=noche] #hoja.claro .panel input:not([type=checkbox]),:root[data-tema=noche] #hoja.claro .panel select{color:var(--dato)}
#lz tspan.dato{fill:var(--dato);font-weight:700}
#hoja [data-sec][hidden]{display:none!important}
#hoja .secbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:6px;padding:8px 0;margin:6px 0 10px;background:var(--panel,#fff);border-bottom:1px solid var(--borde,#cfd8de)}
#hoja .sectabs{flex:1;min-width:0;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
#hoja .sectabs::-webkit-scrollbar{display:none}
#hoja .sectabs button{flex:none;width:auto;margin:0;border:0;border-radius:8px;padding:8px 11px;background:none;color:var(--suave,#6b7a87);font:500 13px system-ui,sans-serif;white-space:nowrap;cursor:pointer}
#hoja .sectabs button.on{background:var(--activo,#e5e7eb);color:var(--texto,#16212b);font-weight:700}
#hoja .sectabs button.al::after{content:"";display:inline-block;width:7px;height:7px;margin-left:5px;border-radius:50%;background:#c62828}
#hoja .secbar .seccalc{flex:none;width:auto;margin:0;border:0;border-radius:8px;padding:9px 13px;background:#191919;color:#fff;font:700 13px system-ui,sans-serif;cursor:pointer}
`;
  document.head.appendChild(st);
  addEventListener('resize', posBarra);
  if (window.ResizeObserver && $('#side')) new ResizeObserver(posBarra).observe($('#side'));
  document.addEventListener('click', () => setTimeout(posBarra, 260));
}
})();
