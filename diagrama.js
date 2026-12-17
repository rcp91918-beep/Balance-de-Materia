/* Diagrama de bloques: balance de masa por bloque y calor Q. No modifica app.js ni motor.js */
(() => {
const TIPOS = { bal:['Balance','M-10-10H10V10H-10ZM-4-5V5M-4-5Q6-5-4 0Q7 1-4 5'], mez:['Mezclador','M-12-8H0M0 0L-12 8M0 0H12'], rea:['Reactor','M-6-12V7Q0 14 6 7V-12ZM0-12V6M-4 6H4'], cal:['Calor','M-11 0a11 11 0 1022 0a11 11 0 10-22 0M-8 0H-4L-1-6L2 6L5 0H8'], eva:['Evaporador','M-8-6H8V12H-8ZM-4 3H4M-3-9V-13M3-9V-13'], sep:['Separador','M-5-11H5V11H-5ZM-13 0H-5M5-6H12M5 6H12'], col:['Columna','M-5-9Q0-16 5-9V9Q0 16-5 9ZM-5-4H5M-5 1H5M-5 6H5'] };
const $ = s => document.querySelector(s), num = v => Number(String(v).replace(',', '.')), vacio = v => v === '' || v == null || v === '?';
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
const icono = t => `<svg viewBox="-16 -16 32 32" width="30" height="30"><path class="ic" d="${TIPOS[t][1]}"/></svg>`;

function ejemplo() {
  const s = (n, de, a, px, py, F, T, x, vap) => ({ n, de, a, px, py, F, T, x: x || ['','','','',''], vap: !!vap });
  return { unidad:'g/h', comps:['Agua','Grasa','Proteína','Lactosa','Vinagre'], id:4,
    bloques:[{id:1,n:'Calentador',t:'cal',x:195,y:150},{id:2,n:'Enfriador',t:'mez',x:195,y:310},{id:3,n:'Separador',t:'sep',x:195,y:470}],
    corr:[s('Leche fría',0,1,80,40,'934.4','35',['0.88','0.04','0.035','0.045','0']), s('Vapor de agua',1,0,310,230,'20','85',['1','0','0','0','0'],1),
      s('Corriente 4',1,2,100,230,'','85'), s('Vinagre',0,2,65,310,'28','25',['0','0','0','0','1']), s('Corriente 5',2,3,265,390,'','25'),
      s('Suero',3,0,95,580,'','25',['','0.0177','','','']), s('Queso crema',3,0,295,580,'','25',['0.62','0.2','0.14','0.035','0.005'])] };
}
let D; try { D = JSON.parse(localStorage.getItem('ent_diag')); } catch (e) {}
D = D || ejemplo();
const guardar = () => { try { localStorage.setItem('ent_diag', JSON.stringify(D)); } catch (e) {} };
let modo = '', origen = 0, R = null, arr = null, toque = { k: null, t: 0 }, pest = 'comp', fam = 'Todas', busca = '', ventana = null;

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
  const nc = D.comps.length, z = [], ecs = [], nombres = [];
  if (!D.corr.length || !nc) throw new Error('Agrega componentes y corrientes.');
  const esc0 = Math.max(1, ...D.corr.map(s => num(s.F) || 0));
  const v = (valor, g, donde) => { if (vacio(valor)) { const i = z.push(g) - 1; nombres.push(donde); return q => q[i]; }
    const k = num(valor); if (!isFinite(k)) throw new Error('Valor no numérico: ' + donde); return () => k; };
  const suelta = D.corr.find(s => !s.a && !s.de);
  if (suelta) throw new Error(`Conecta ${suelta.n} a un bloque (arrástrala encima) o bórrala.`);
  const S = D.corr.map(s => ({ F: v(s.F, esc0 / 2, 'flujo de ' + s.n), x: D.comps.map((c, j) => v(s.x[j], 1 / nc, `${c} en ${s.n}`)) }));
  D.bloques.forEach(b => {
    const l = D.corr.map((s, i) => [s.a === b.id ? 1 : s.de === b.id ? -1 : 0, i]).filter(o => o[0]);
    if (!l.some(o => o[0] > 0) || !l.some(o => o[0] < 0)) throw new Error(b.n + ' necesita al menos una entrada y una salida.');
    const bal = f => q => l.reduce((t, [sg, i]) => t + sg * S[i].F(q) * f(i, q), 0);
    if (b.t === 'rea') ecs.push(bal(() => 1)); /* sin estequiometría solo se conserva la masa total */
    else D.comps.forEach((c, j) => ecs.push(bal((i, q) => S[i].x[j](q))));
  });
  D.corr.forEach((s, i) => {
    if (D.comps.some((c, j) => vacio(s.x[j]))) ecs.push(q => (S[i].x.reduce((t, f) => t + f(q), 0) - 1) * esc0);
    else if (Math.abs(s.x.slice(0, nc).reduce((t, x) => t + num(x), 0) - 1) > 1e-3) throw new Error(`Las fracciones de ${s.n} no suman 1.`);
  });
  const gl = z.length - ecs.length;
  if (gl > 0) throw new Error(`Faltan ${gl} dato(s). Puedes dar alguno de: ${nombres.join(', ')}.`);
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
  return S.map(s => ({ F: s.F(q), x: s.x.map(f => f(q)) }));
}
/* Cp de alimentos en kJ/kg·K según el nombre del componente (valores aproximados a 25 °C) */
const cp = n => /agua|vinagre/i.test(n) ? 4.18 : /grasa|aceite/i.test(n) ? 2.0 : /prote/i.test(n) ? 2.0 : /lactosa|az[uú]car|carbo/i.test(n) ? 1.55 : /ceniza|sal/i.test(n) ? 1.1 : 4.18;
function calor(b) {
  if (b.t === 'rea') return null;
  let Q = 0;
  for (const [i, s] of D.corr.entries()) {
    const sg = s.de === b.id ? 1 : s.a === b.id ? -1 : 0; if (!sg) continue;
    if (R[i].T == null) return null;
    const T = R[i].T, m = R[i].F / (D.unidad === 'g/h' ? 1000 : 1);
    for (const [j, c] of D.comps.entries()) {
      const x = R[i].x[j]; if (Math.abs(x) < 1e-9) continue;
      const e = DATOS.especies.find(z => z.n === c);
      try { Q += sg * m * x * (e ? (Motor.entalpia(c, T, s.vap ? 'g' : 'auto') - Motor.entalpia(c, 25, 'auto')) * 1000 / e.pm : cp(c) * (T - 25)); }
      catch (err) { return null; }
    }
  }
  return Q;
}
/* la salida toma T y P de la entrada (balance, mezclador y separador no reaccionan ni intercambian calor) */
function propagar() {
  R.forEach((r, i) => { const c = D.corr[i]; r.T = vacio(c.T) ? null : num(c.T); r.p = !vacio(c.p) ? num(c.p) : c.de ? null : 1; });
  D.bloques.forEach(() => D.bloques.forEach(b => {
    const ent = R.filter((r, i) => D.corr[i].a === b.id), sal = R.filter((r, i) => D.corr[i].de === b.id);
    if (ent.every(r => r.p != null)) sal.forEach(r => { if (r.p == null) r.p = Math.min(...ent.map(e => e.p)); });
    if (!['bal', 'mez', 'sep'].includes(b.t) || ent.some(r => r.T == null)) return;
    const libres = sal.filter(r => r.T == null); if (!libres.length) return;
    let lo = Math.min(...ent.map(r => r.T)), hi = Math.max(...ent.map(r => r.T));
    for (let k = 0; hi - lo > 1e-6 && k < 50; k++) {
      const m = (lo + hi) / 2; libres.forEach(r => r.T = m);
      const q = calor(b); if (q === null) return libres.forEach(r => r.T = null);
      if (q > 0) hi = m; else lo = m;
    }
    libres.forEach(r => r.T = +((lo + hi) / 2).toFixed(4));
  }));
}
function molar(i) {
  const c = D.corr[i], r = R && R[i], F = r ? r.F : vacio(c.F) ? NaN : num(c.F);
  return F * D.comps.reduce((t, n, j) => { const e = DATOS.especies.find(z => z.n === n), x = r ? r.x[j] : vacio(c.x[j]) ? NaN : num(c.x[j]); return t + (x === 0 ? 0 : e ? x / e.pm : NaN); }, 0);
}
const uMol = () => D.unidad === 'g/h' ? ' mol/h' : ' kmol/h';
const completa = i => { const c = D.corr[i]; return R ? R[i].T != null : !vacio(c.F) && !vacio(c.T) && D.comps.every((n, j) => !vacio(c.x[j])); };
/* lo que el usuario marcó en "Mostrar" */
function etiquetas(i) {
  const c = D.corr[i], r = R && R[i], v = c.ver || { F: true }, l = [];
  const val = (dato, calc, d) => !vacio(dato) ? dato : calc != null ? +calc.toFixed(d) : '?';
  if (v.T) l.push(`T ${val(c.T, r && r.T, 2)} °C`);
  if (v.p) l.push(`P ${val(c.p, r && r.p, 3)} atm`);
  if (v.F && (r || !vacio(c.F) || c.ver)) l.push(`${val(c.F, r && r.F, 2)} ${D.unidad}`);
  if (v.mol) l.push((isFinite(molar(i)) ? molar(i).toFixed(3) : '?') + uMol());
  if (v.x) D.comps.forEach((n, j) => l.push(`${n}: ${val(c.x[j], r && r.x[j], 4)}`));
  return l;
}

/* ---------- dibujo ---------- */
const ancho = () => innerWidth >= 700 && innerWidth > innerHeight;
const P = (x, y) => ancho() ? [y * 1.5, x] : [x, y];
const bl = id => D.bloques.find(b => b.id === id);
function lienzo() {
  const h = ancho(); let lineas = '', tarjetas = '', minX = 0, minY = 0, maxX = h ? 900 : 390, maxY = h ? 390 : 620;
  const linea = (a, b, fin, cls) => {
    let [x1, y1] = a, [x2, y2] = b;
    if (fin) { if (h && Math.abs(x2 - x1) > 30) x2 -= Math.sign(x2 - x1) * 28; else y2 -= Math.sign(y2 - y1) * 28; }
    const d = h ? `M${x1} ${y1}H${(x1 + x2) / 2}V${y2}H${x2}` : `M${x1} ${y1}V${(y1 + y2) / 2}H${x2}V${y2}`;
    lineas += `<path class="${cls}" d="${d}" ${fin ? `marker-end="url(#p-${cls})"` : ''}/>`;
  };
  const caja = (x, y, t, l, attr, cls) => {
    const w = 118, al = 22 + 14 * l.length;
    minX = Math.min(minX, x - 65); maxX = Math.max(maxX, x + 65); minY = Math.min(minY, y - al); maxY = Math.max(maxY, y + al);
    tarjetas += `<g ${attr} transform="translate(${x - w / 2} ${y - al / 2})"><rect class="tag" width="${w}" height="${al}" rx="7"/><text class="${cls}" x="8" y="14">${esc(t)}</text>${l.map((s, k) => `<text x="8" y="${28 + 14 * k}">${esc(s)}</text>`).join('')}</g>`;
  };
  D.corr.forEach((s, i) => {
    const pt = P(s.px, s.py), a = s.de && P(bl(s.de).x, bl(s.de).y), b = s.a && P(bl(s.a).x, bl(s.a).y), k = completa(i) ? 'm' : 'n';
    if (a && b) linea(a, b, true, k); else if (a) linea(a, pt, true, k); else if (b) linea(pt, b, true, k);
    const [x, y] = pt, l = etiquetas(i);
    minX = Math.min(minX, x - 70); maxX = Math.max(maxX, x + 70); minY = Math.min(minY, y - 30); maxY = Math.max(maxY, y + 28 + 13 * l.length);
    tarjetas += `<g data-s="${i}" transform="translate(${x} ${y})"><rect x="-28" y="-16" width="56" height="48" fill="transparent"/><path class="flu ${k}" d="M-18-4H4V-10L20 0L4 10V4H-18Z"/><text class="t${k}" text-anchor="middle" y="23">${esc(s.n)}</text>${l.map((t, j) => `<text text-anchor="middle" y="${36 + 13 * j}">${esc(t)}</text>`).join('')}</g>`;
  });
  D.bloques.forEach(b => {
    const [x, y] = P(b.x, b.y), Q = R && calor(b);
    if (Q && Math.abs(Q) > .05) {
      const q = h ? [x, y + 110] : [x - 130, y];
      linea(q, [x, y], false, 'q'); caja(q[0], q[1], Q > 0 ? 'Q entra' : 'Q sale', [Math.abs(Q).toFixed(1) + ' kJ/h'], '', 'tq');
    }
    minX = Math.min(minX, x - 40); maxX = Math.max(maxX, x + 110); minY = Math.min(minY, y - 40); maxY = Math.max(maxY, y + 50);
    tarjetas += `<g data-b="${b.id}" transform="translate(${x} ${y})"><rect class="blq${origen === b.id ? ' sel' : ''}" x="-28" y="-28" width="56" height="56" rx="12"/><path class="ic" d="${TIPOS[b.t][1]}"/><text class="nom" x="34" y="-14">${esc(b.n)}</text></g>`;
  });
  const flecha = (c, col) => `<marker id="p-${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="${col}"/></marker>`;
  if (!(arr && arr.movio)) $('#lz').setAttribute('viewBox', `${minX} ${minY} ${maxX - minX} ${maxY - minY}`);
  $('#lz').innerHTML = `<defs>${flecha('m', '#157a45')}${flecha('n', '#c62828')}</defs>${lineas}${tarjetas}`;
}
const aviso = t => $('#dsub').textContent = t;
function pintar() {
  lienzo();
  $('[data-d=unir]').classList.toggle('on', modo === 'unir');
  $('[data-d=borrar]').classList.toggle('on', modo === 'borrar');
  mensajes();
  aviso(modo === 'unir' ? 'Arrastra desde una corriente o bloque hasta su destino' : modo === 'borrar' ? 'Toca lo que quieres borrar' : R ? 'Resuelto' : 'Arrastra para mover · doble clic para abrir');
}
function mensajes() {
  const m = [];
  D.bloques.forEach(b => {
    if (!D.corr.some(c => c.a === b.id)) m.push(`${b.n}: requiere una corriente de entrada`);
    if (!D.corr.some(c => c.de === b.id)) m.push(`${b.n}: requiere una corriente de salida`);
  });
  D.corr.forEach(c => {
    if (!c.a && !c.de) m.push(`Corriente ${c.n}: sin conectar`);
    else if (!R && D.comps.some((z, j) => vacio(c.x[j]))) m.push(`Corriente ${c.n}: composiciones desconocidas`);
  });
  $('#msgs').innerHTML = m.map(esc).join('<br>') || (R ? 'Resuelto' : 'Datos conectados: presiona Simular');
}
function cambio() { R = null; guardar(); pintar(); }

/* ---------- hojas ---------- */
const hoja = h => { $('#hoja').innerHTML = `<div class="panel"><button class="x cerrar" data-d="cerrar">×</button>${h}</div>`; $('#hoja').hidden = false; };
const cerrar = () => { $('#hoja').hidden = true; cambio(); };
const campo = (t, k, v, ph = '') => `<label class="campo">${t}<input data-f="${k}" value="${esc(v)}" placeholder="${ph}"></label>`;
function hojaBloque(b, nota = '', bien = false) {
  const columna = (k, titulo) => {
    const mio = k === 'ent' ? 'a' : 'de', otro = k === 'ent' ? 'de' : 'a';
    const libres = D.corr.filter(c => !c[mio] && c[otro] !== b.id);
    return `<div class="col"><h3>${titulo}</h3>${D.corr.map((c, i) => c[mio] === b.id ? `<div class="item"><button class="nombre" data-d="corr" data-o="${i}">${esc(c.n)}</button><button class="x" data-d="soltar" data-o="${k}:${i}" title="Desconectar">×</button></div>` : '').join('')}
    <input data-con="${k}" list="l-${k}" placeholder="<< Corriente >>" autocomplete="off"><datalist id="l-${k}">${libres.map(c => `<option value="${esc(c.n)}">`).join('')}</datalist></div>`;
  };
  const falta = !D.corr.some(c => c.a === b.id) ? 'Requiere una corriente de entrada' : !D.corr.some(c => c.de === b.id) ? 'Requiere una corriente de salida' : '';
  hoja(`<h2>${TIPOS[b.t][0]}: ${esc(b.n)}</h2>${campo('Nombre', 'n', b.n)}<div class="cols">${columna('ent', 'Entradas')}${columna('sal', 'Salidas')}</div>
  <small>Elige una corriente de la lista o escribe un número o letra nuevo y presiona Enter.</small>
  <div class="${!bien && (falta || nota) ? 'mal' : 'ok'}">${esc(nota || falta || 'OK')}</div>
  <details><summary>Cambiar tipo de bloque</summary><div class="tipos">${Object.keys(TIPOS).map(t => `<button data-d="tipo" data-o="${t}" class="${b.t === t ? 'on' : ''}">${icono(t)}<br>${TIPOS[t][0]}</button>`).join('')}</div></details>
  <button class="grande" data-d="simbloque">Simular</button><button class="btn" data-d="cerrar">Cerrar</button>`);
  $('#hoja').oninput = e => { if (e.target.dataset.f === 'n') { b.n = e.target.value; guardar(); } };
  $('#hoja').dataset.b = b.id;
}
/* conecta una corriente existente al bloque o crea una nueva con ese nombre */
function asignar(b, k, nombre) {
  if (!nombre) return;
  const mio = k === 'ent' ? 'a' : 'de', otro = k === 'ent' ? 'de' : 'a';
  let c = D.corr.find(c => c.n === nombre);
  if (c && (c[mio] || c[otro] === b.id)) return hojaBloque(b, `La corriente ${nombre} ya está conectada.`);
  if (!c) { nuevaCorriente(0, 0, b.x, b.y); c = D.corr[D.corr.length - 1]; c.n = nombre; }
  c[mio] = b.id;
  const n = D.corr.filter(z => z[mio] === b.id).length - 1;
  if (c[otro]) { const o = bl(c[otro]); c.px = Math.round((o.x + b.x) / 2 + 60); c.py = Math.round((o.y + b.y) / 2); }
  else { c.px = b.x + (n % 2 ? 1 : -1) * Math.ceil(n / 2) * 90; c.py = b.y + (k === 'ent' ? -100 : 100); }
  cambio(); hojaBloque(b);
}
function hojaCorriente(s, tab = 'cond') {
  const i = D.corr.indexOf(s), r = R && R[i];
  const fila = (t, k, v, calc) => `<tr><td>${t}</td><td><input data-f="${k}" inputmode="decimal" value="${esc(v)}" ${calc != null && vacio(v) ? `class="calc" placeholder="${+calc.toFixed(4)}"` : 'placeholder="<vacío>"'}></td></tr>`;
  const textoMolar = () => isFinite(molar(i)) ? molar(i).toFixed(4) + uMol() : '<vacío>';
  const ver = s.ver || { F: true };
  const estado = () => {
    const t = D.comps.some((c, j) => vacio(s.x[j])) && !r ? 'Composiciones desconocidas' : vacio(s.F) && !r ? 'Flujo desconocido' : vacio(s.T) ? 'Temperatura desconocida' : 'OK';
    return `<div class="${t === 'OK' ? 'ok' : 'warn'}">${t}</div>`;
  };
  hoja(`<h2>Corriente de materia: ${esc(s.n)}</h2><div class="seg">${[['cond', 'Condiciones'], ['comp', 'Composición'], ['ver', 'Mostrar']].map(([k, t]) => `<button data-d="ws" data-o="${k}" class="${tab === k ? 'on' : ''}">${t}</button>`).join('')}</div><table>${tab === 'ver'
    ? [['T', 'Temperatura'], ['p', 'Presión'], ['F', 'Flujo másico'], ['mol', 'Flujo molar'], ['x', 'Fracciones']].map(([k, t]) => `<tr><td><label><input type="checkbox" data-ver="${k}" ${ver[k] ? 'checked' : ''}> ${t}</label></td></tr>`).join('')
    : tab === 'cond'
    ? fila('Nombre', 'n', s.n) + fila('Temperatura (°C)', 'T', s.T, r && r.T) + fila('Presión (atm)', 'p', s.p ?? '', r && r.p) + fila(`Flujo másico (${D.unidad})`, 'F', s.F, r && r.F) + `<tr><td>Flujo molar</td><td id="molar">${esc(textoMolar())}</td></tr><tr><td>Fase vapor</td><td><input type="checkbox" data-f="vap" ${s.vap ? 'checked' : ''}></td></tr>`
    : D.comps.map((c, j) => fila(esc(c) + ' (fracción másica)', j, s.x[j], r && r.x[j])).join('')}</table>${tab === 'ver' ? '<button class="btn" data-d="todas">Aplicar a todas las corrientes</button>' : ''}
  <div id="est">${estado()}</div><button class="btn" data-d="desc">Desconectar</button><button class="grande" data-d="cerrar">Cerrar</button>`);
  $('#hoja').dataset.s = i;
  $('#hoja').oninput = e => {
    const m = e.target.dataset.ver;
    if (m) { s.ver = { ...(s.ver || { F: true }), [m]: e.target.checked }; guardar(); return lienzo(); }
    const k = e.target.dataset.f; if (!k) return;
    if (k === 'vap') s.vap = e.target.checked; else if (/^\d+$/.test(k)) s.x[k] = e.target.value; else s[k] = e.target.value;
    R = null; guardar(); $('#est').innerHTML = estado(); if ($('#molar')) $('#molar').textContent = textoMolar();
  };
}
function simular() {
  try { R = resolver(); propagar(); } catch (e) { R = null; pintar(); return e.message; }
  pintar(); return '';
}
function resultados() {
  const error = simular(); if (error) return hoja(`<div class="mal">${esc(error)}</div>`);
  const fila = (a, b) => `<div class="fila"><span>${esc(a)}</span><b>${b}</b></div>`;
  const ent = D.corr.reduce((t, s, i) => t + (s.de ? 0 : R[i].F), 0), sal = D.corr.reduce((t, s, i) => t + (s.a ? 0 : R[i].F), 0);
  hoja(`<h2>Resultados</h2>${R.some(r => r.F < -1e-6 || r.x.some(x => x < -1e-6 || x > 1.000001)) ? '<div class="warn">Hay valores negativos o mayores que 1: revisa los datos.</div>' : `<div class="ok">✓ Balance cerrado: entra ${ent.toFixed(1)} = sale ${sal.toFixed(1)} ${D.unidad}</div>`}
  ${D.corr.map((s, i) => `<div class="card"><h3>${esc(s.n)}</h3>${fila('Flujo', R[i].F.toFixed(2) + ' ' + D.unidad)}${R[i].T == null ? '' : fila('Temperatura', +R[i].T.toFixed(2) + ' °C')}${R[i].p == null ? '' : fila('Presión', +R[i].p.toFixed(3) + ' atm')}${D.comps.map((c, j) => fila(c, R[i].x[j].toFixed(4))).join('')}</div>`).join('')}
  <div class="card"><h3>Energía</h3>${D.bloques.map(b => { const Q = calor(b); return fila(b.n, Q === null ? 'sin datos' : Q.toFixed(1) + ' kJ/h'); }).join('')}<small>Q positivo = se aporta calor. Alimentos con Cp aproximado.</small></div>`);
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
  D.comps = n; R = null; guardar(); vistaComps();
}
const todos = () => [...ALIMENTOS.map(n => ({ n, f: '—', g: 'Alimentos' })), ...DATOS.especies.map(e => ({ n: e.n, f: e.f, g: familia(e) }))].sort((a, b) => a.n.localeCompare(b.n));
function filas() {
  const l = todos().filter(c => !D.comps.includes(c.n) && (fam === 'Todas' || c.g === fam) && (c.n + ' ' + c.f).toLowerCase().includes(busca.toLowerCase()));
  $('#disp').innerHTML = l.map(c => `<tr><td><button class="btn" data-d="add" data-o="${esc(c.n)}">+ Agregar</button></td><td>${esc(c.n)}</td><td>${esc(c.f)}</td><td>${c.g}</td></tr>`).join('') || '<tr><td colspan="4">Sin resultados</td></tr>';
}
function vistaComps() {
  const l = todos(), grupos = ['Todas', ...new Set(l.map(c => c.g))];
  $('#compv').innerHTML = `<div class="card"><h3>Mi lista de componentes (${D.comps.length})</h3><div class="scroll"><table><tr><th>Componente</th><th>Grupo</th><th></th></tr>
  ${D.comps.map(n => `<tr><td>${esc(n)}</td><td>${(l.find(c => c.n === n) || {}).g || '—'}</td><td><button class="x" data-d="quitar" data-o="${esc(n)}">×</button></td></tr>`).join('') || '<tr><td colspan="3">Agrega componentes desde la base de datos.</td></tr>'}</table></div>
  <label class="campo">Unidad de flujo<select id="uni">${['g/h', 'kg/h'].map(u => `<option${D.unidad === u ? ' selected' : ''}>${u}</option>`).join('')}</select></label>
  <button class="grande" data-d="tab" data-o="sim"${D.comps.length ? '' : ' disabled'}>Ir a simulación</button></div>
  <div class="card"><h3>Base de datos</h3><label class="campo">Familia<select id="fam">${grupos.map(g => `<option${g === fam ? ' selected' : ''}>${g}</option>`).join('')}</select></label>
  <label class="campo">Buscar<input id="buscar" value="${esc(busca)}" placeholder="Nombre o fórmula"></label><div class="scroll"><table><tbody id="disp"></tbody></table></div></div>`;
  filas();
}
function pestana(p) {
  pest = p === 'sim' && !D.comps.length ? 'comp' : p;
  $('#diag').dataset.tab = pest;
  document.querySelectorAll('#diag .tab').forEach(b => b.classList.toggle('on', b.dataset.o === pest));
  if (pest === 'comp') { vistaComps(); aviso('1. Elige los componentes · v8'); } else pintar();
}

/* ---------- pantalla y eventos ---------- */
document.body.insertAdjacentHTML('beforeend', `<section id="diag" hidden><header><div><button class="tab" data-d="tab" data-o="comp">Componentes</button><button class="tab" data-d="tab" data-o="sim">Simulación</button><p id="dsub"></p></div><div><button class="pill" data-d="volver">Volver</button> <button class="pill res" data-d="resolver">Simular</button></div></header>
<div id="compv"></div><svg id="lz"></svg><footer><div class="asa">⠿ Paleta</div><div class="paleta lineas"><button data-p="flu"><svg viewBox="-16 -8 32 16" width="48" height="22"><path d="M-14-3H2V-7L14 0L2 7V3H-14Z" fill="#1f6fd6"/></svg><small>Corriente</small></button></div><div class="paleta">${Object.keys(TIPOS).map(t => `<button data-p="${t}">${icono(t)}<small>${TIPOS[t][0]}</small></button>`).join('')}</div>
<div class="acciones"><button class="btn" data-d="unir">Conectar</button><button class="btn" data-d="borrar">Borrar</button><button class="btn" data-d="res">Resultados</button><button class="btn" data-d="ej">Ejemplo</button><button class="btn" data-d="nuevo">Nuevo</button></div></footer><div id="msgs"></div><div id="hoja" hidden></div></section>`);
document.querySelector('nav').insertAdjacentHTML('afterbegin', '<button id="navDiag"><b>⧉</b>Diagrama</button>');
$('#navDiag').onclick = () => { $('#diag').hidden = false; pestana('comp'); };
const punto = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform($('#lz').getScreenCTM().inverse()); return ancho() ? [p.y, p.x / 1.5] : [p.x, p.y]; };
function nuevaCorriente(de, a, px, py) { let k = 1; while (D.corr.some(s => s.n === String(k))) k++; D.corr.push({ n: String(k), de, a, px: Math.round(px), py: Math.round(py), F: '', T: '', x: D.comps.map(() => ''), vap: false }); }
/* bloque bajo el punto (coordenadas guardadas) */
const cerca = (x, y, menos) => D.bloques.find(b => { const [a, c] = P(b.x, b.y), [d, e] = P(x, y); return b.id !== menos && Math.hypot(a - d, c - e) < 55; });
function conectar(s, x, y) {
  const b = cerca(x, y, s.de || s.a); if (!b || s.de && s.a) return false;
  const lado = y - b.y, hayEntrada = D.corr.some(c => c !== s && c.a === b.id);
  const entra = !!s.de || !s.a && (Math.abs(lado) > 8 ? lado < 0 : !hayEntrada);
  if (entra) s.a = b.id; else s.de = b.id;
  if (s.de && s.a) { const o = bl(s.de), d = bl(s.a); s.px = Math.round((o.x + d.x) / 2 + 80); s.py = Math.round((o.y + d.y) / 2); }
  else { s.px = b.x + (entra && !s.de ? -110 : 110); s.py = b.y + (s.a ? -90 : 90); }
  return true;
}
$('#diag').addEventListener('pointerdown', e => {
  const p = e.target.closest('[data-p]'), g = e.target.closest('#lz [data-b], #lz [data-s]');
  if (p) arr = { tipo: p.dataset.p, x: e.clientX, y: e.clientY };
  else if (g) {
    e.preventDefault();
    const b = !!g.dataset.b, o = b ? bl(+g.dataset.b) : D.corr[g.dataset.s], [x, y] = punto(e);
    arr = { o, b, i: +g.dataset.s, x: e.clientX, y: e.clientY, dx: (b ? o.x : o.px) - x, dy: (b ? o.y : o.py) - y };
  }
});
addEventListener('pointermove', e => {
  if (arr && arr.o && modo === 'unir') {
    arr.movio = true; lienzo();
    const [x1, y1] = P(arr.b ? arr.o.x : arr.o.px, arr.b ? arr.o.y : arr.o.py), [x2, y2] = P(...punto(e));
    return $('#lz').insertAdjacentHTML('beforeend', `<path class="m" stroke-dasharray="5 4" style="pointer-events:none" d="M${x1} ${y1}L${x2} ${y2}"/>`);
  }
  if (!arr || !arr.o || modo || !arr.movio && Math.hypot(e.clientX - arr.x, e.clientY - arr.y) < 6) return;
  const [px, py] = punto(e), x = Math.round(px + arr.dx), y = Math.round(py + arr.dy); arr.movio = true; arr.fin = [px, py];
  if (arr.b) {
    /* las etiquetas de sus corrientes externas acompañan al bloque */
    D.corr.forEach(s => { if ((s.a === arr.o.id && !s.de) || (s.de === arr.o.id && !s.a)) { s.px += x - arr.o.x; s.py += y - arr.o.y; } });
    arr.o.x = x; arr.o.y = y;
  } else { arr.o.px = x; arr.o.py = y; }
  lienzo();
});
addEventListener('pointercancel', () => { arr = null; lienzo(); });
addEventListener('pointerup', e => {
  const a = arr; arr = null; if (!a) return;
  if (a.tipo) {
    const r = $('#lz').getBoundingClientRect(), movio = Math.hypot(e.clientX - a.x, e.clientY - a.y) > 10;
    const dentro = e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom;
    const v = $('#diag footer').getBoundingClientRect();
    if (movio && (!dentro || e.clientX > v.left && e.clientX < v.right && e.clientY > v.top && e.clientY < v.bottom)) return;
    const n = D.bloques.length, [x, y] = (movio ? punto(e) : [195, 100 + 120 * n]).map(Math.round);
    if (a.tipo === 'flu') {
      nuevaCorriente(0, 0, x, y); const s = D.corr[D.corr.length - 1]; conectar(s, x, y);
    } else D.bloques.push({ id: D.id++, n: `${TIPOS[a.tipo][0]} ${D.id - 1}`, t: a.tipo, x, y });
    return cambio();
  }
  if (modo === 'unir') {
    const [x, y] = punto(e), [u, v] = P(x, y), destino = cerca(x, y, a.b ? a.o.id : 0);
    if (!a.b && destino) { a.o.a = destino.id; if (a.o.de === destino.id) a.o.de = 0; }
    else if (a.b && destino) { nuevaCorriente(a.o.id, destino.id, (a.o.x + destino.x) / 2 + 60, (a.o.y + destino.y) / 2); }
    else if (a.b) { const c = D.corr.find(c => { const [m, n] = P(c.px, c.py); return Math.hypot(m - u, n - v) < 40; }); if (c) { c.de = a.o.id; if (c.a === a.o.id) c.a = 0; } }
    return cambio();
  }
  if (a.movio) { if (!a.b && conectar(a.o, ...a.fin)) return cambio(); guardar(); return lienzo(); }
  if (modo === 'borrar') {
    if (a.b) { D.bloques = D.bloques.filter(b => b !== a.o); D.corr = D.corr.filter(s => s.de !== a.o.id && s.a !== a.o.id); } else D.corr.splice(a.i, 1);
    return cambio();
  }
  const doble = toque.k === a.o && Date.now() - toque.t < 450;
  toque = { k: a.o, t: Date.now() };
  if (doble) setTimeout(() => a.b ? hojaBloque(a.o) : hojaCorriente(a.o));
});
$('#diag').addEventListener('click', e => {
  const t = e.target.closest('[data-d]'); if (!t) return;
  const d = t.dataset.d, v = t.dataset.o, b = bl(+$('#hoja').dataset.b);
  if (d === 'volver') $('#diag').hidden = true;
  if (d === 'cerrar') cerrar();
  if (d === 'resolver') { const e = simular(); if (e) hoja(`<div class="mal">${esc(e)}</div>`); else aviso('Simulado'); }
  if (d === 'simbloque') { const e = simular(); hojaBloque(b, e || 'Simulado correctamente', !e); }
  if (d === 'res') resultados();
  if (d === 'todas') { const v = D.corr[$('#hoja').dataset.s].ver || { F: true }; D.corr.forEach(c => c.ver = { ...v }); guardar(); pintar(); }
  if (d === 'borrar' || d === 'unir') { modo = modo === d ? '' : d; origen = 0; pintar(); }
  if (d === 'tipo') { if (b.n === `${TIPOS[b.t][0]} ${b.id}`) b.n = `${TIPOS[v][0]} ${b.id}`; b.t = v; hojaBloque(b); }
  if (d === 'corr') hojaCorriente(D.corr[v]);
  if (d === 'desc') { const s = D.corr[$('#hoja').dataset.s]; s.k = s.de && !s.a ? 'sal' : 'ent'; s.de = s.a = 0; cerrar(); }
  if (d === 'ws') hojaCorriente(D.corr[$('#hoja').dataset.s], v);
  if (d === 'soltar') { const [k, i] = v.split(':'); D.corr[i][k === 'ent' ? 'a' : 'de'] = 0; cambio(); hojaBloque(b); }
  if (d === 'ej' && confirm('¿Reemplazar tu diagrama por el ejemplo?')) { D = ejemplo(); cambio(); }
  if (d === 'nuevo' && confirm('¿Borrar todo el diagrama?')) { D = { unidad: D.unidad, comps: D.comps, id: 1, bloques: [], corr: [] }; cambio(); }
  if (d === 'tab') pestana(v);
  if (d === 'add') ponerComps([...D.comps, v]);
  if (d === 'quitar') ponerComps(D.comps.filter(c => c !== v));
});
/* los desplegables no deben llegar a app.js */
$('#diag').addEventListener('change', e => {
  e.stopPropagation();
  const k = e.target.dataset.con;
  if (k) asignar(bl(+$('#hoja').dataset.b), k, e.target.value.trim());
  if (e.target.id === 'fam') { fam = e.target.value; filas(); }
  if (e.target.id === 'uni') { D.unidad = e.target.value; R = null; guardar(); }
});
$('#diag').addEventListener('input', e => { if (e.target.id === 'buscar') { busca = e.target.value; filas(); } });
/* clic derecho en una corriente: opciones de Mostrar */
$('#diag').addEventListener('contextmenu', e => {
  const g = e.target.closest('#lz [data-s]'); if (!g) return;
  e.preventDefault(); arr = null; hojaCorriente(D.corr[g.dataset.s], 'ver');
});
/* la paleta se mueve desde su barra de título */
$('#diag').addEventListener('pointerdown', e => {
  if (!e.target.closest('.asa') || innerWidth < 700) return;
  e.preventDefault(); const f = $('#diag footer'); ventana = { f, x: e.clientX - f.offsetLeft, y: e.clientY - f.offsetTop };
});
addEventListener('pointermove', e => {
  if (!ventana) return;
  ventana.f.style.right = 'auto';
  ventana.f.style.left = Math.max(0, Math.min(innerWidth - 90, e.clientX - ventana.x)) + 'px';
  ventana.f.style.top = Math.max(0, Math.min(innerHeight - 40, e.clientY - ventana.y)) + 'px';
});
addEventListener('pointerup', () => ventana = null);
addEventListener('resize', () => { if (!$('#diag').hidden && pest === 'sim') lienzo(); });
if (typeof window !== 'undefined') window.Diagrama = { resolver };
})();
