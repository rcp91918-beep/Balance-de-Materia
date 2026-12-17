(() => {
const M = Motor, $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = (v, d = 4) => v === null || v === undefined || !isFinite(v) ? '—' : Math.abs(v) < 5e-10 ? '0' : +v.toPrecision(d + 2) + '';
const leer = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const sub = f => esc(f).replace(/\d+/g, n => [...n].map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join(''));
const opciones = (lista, sel) => lista.map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}"${String(v) === String(sel) ? ' selected' : ''}>${esc(t)}</option>`; }).join('');

/* ---------- ejemplos del boceto ---------- */
const c = (nombre, tipo, F, x, T = '25') => ({ nombre, tipo, F, x, T, fase: 'auto' });
const EJ = {
  reactor: { modo: 'con', unidad: 'mol/h', comps: ['Metano', 'Oxígeno', 'Dióxido de carbono', 'Agua'],
    corrientes: [c('Entrada', 'ent', '350', ['0.2857142857', '0.7142857143', '0', '0']), c('Salida', 'sal', '', ['', '', '', ''], '150')],
    reacciones: [{ nu: ['-1', '-2', '1', '2'], spec: 'conv', valor: '90', reactivo: 'Metano' }], recup: [], incognitaE: 'Q', Q: '0' },
  columna: { modo: 'sin', unidad: 'kg/h', comps: ['Metanol', 'Agua'],
    corrientes: [c('F · Alimentación', 'ent', '100', ['0.50', '0.50']), c('D · Destilado', 'sal', '', ['0.95', '0.05']), c('B · Fondos', 'sal', '', ['', ''])],
    reacciones: [], recup: [], incognitaE: 'Q', Q: '0' }
};
const copia = o => JSON.parse(JSON.stringify(o));
let P = leer('ent_actual', copia(EJ.reactor));
let vista = 'balance', salida = '';

const conReac = () => P.modo === 'con' || (P.modo === 'ene' && P.reacciones.length);
/* problema tal como lo ve el motor */
const problema = () => ({ ...P, reacciones: conReac() ? P.reacciones : [] });
const NOMBRE_U = () => { const n = P.corrientes.length; return conReac() ? 'Reactor' : n > 2 ? 'Separador / mezclador' : 'Unidad de proceso'; };

/* ---------- Balance ---------- */
function vBalance() {
  const ene = P.modo === 'ene';
  let h = `<div class="seg">${[['sin', 'Masa<br>sin reacción'], ['con', 'Masa<br>con reacción'], ['ene', 'Energía<br>(masa+reac.)']]
    .map(([m, t]) => `<button data-a="modo" data-m="${m}" class="${P.modo === m ? 'on' : ''}">${t}</button>`).join('')}</div>
  <div class="fila"><button class="btn" data-a="ej" data-m="reactor">Ejemplo reactor</button><button class="btn" data-a="ej" data-m="columna">Ejemplo columna</button><button class="btn" data-a="nuevo">Nuevo</button></div>
  <div id="gl"></div>
  <div class="card"><h3>Componentes</h3>${P.comps.map((n, j) => `<div class="fila"><span>${esc(n)} <small>${sub(M.esp(n).f)}</small></span><button class="x" data-a="quitarComp" data-j="${j}">×</button></div>`).join('')}
    <div class="fila"><select id="nuevoComp" data-a="addComp"><option value="">+ Agregar componente…</option>${opciones(DATOS.especies.map(e => e.n).filter(n => !P.comps.includes(n)).sort((a, b) => a.localeCompare(b)), '')}</select></div>
    <div class="fila"><span>Unidad de flujo</span><select data-k="unidad">${opciones(conReac() ? ['mol/h'] : ['mol/h', 'kg/h'], P.unidad)}</select></div>
    <small>Deja en blanco (?) lo que no conoces. Pon 0 si la especie no está. Fracciones ${P.unidad === 'kg/h' ? 'másicas' : 'molares'}.</small></div>`;

  if (P.modo !== 'sin') {
    h += `<h2>Reacciones <button class="btn" data-a="addR">+ Agregar</button></h2>`;
    h += P.reacciones.map((r, k) => {
      const lado = s => P.comps.map((n, j) => ({ n, v: M.num(r.nu[j] || 0) })).filter(o => o.v * s > 0)
        .map(o => (Math.abs(o.v) === 1 ? '' : Math.abs(o.v) + ' ') + sub(M.esp(o.n).f)).join(' + ') || '?';
      const bal = M.balanceAtomico(P.comps, r.nu), ok = bal.length && bal.every(b => b.ok);
      return `<div class="card"><div class="fila"><h3>Reacción ${k + 1}</h3><button class="x" data-a="quitarR" data-j="${k}">×</button></div>
      <div class="eq">${lado(-1)} → ${lado(1)}</div>
      <div class="${ok ? 'ok' : 'mal'}">${bal.map(b => `${b.el} ${b.izq}=${b.der}`).join(' · ') || 'Escribe los coeficientes'} ${ok ? '✓ balanceada' : '✗ sin balancear'}</div>
      <small>Coeficientes ν (reactivos negativos, productos positivos)</small>
      ${P.comps.map((n, j) => `<div class="fila"><span>${esc(n)}</span><input inputmode="text" data-k="reacciones.${k}.nu.${j}" value="${esc(r.nu[j])}" placeholder="0"></div>`).join('')}
      <div class="fila"><span>Avance especificado por</span><select data-k="reacciones.${k}.spec">${opciones([['xi', 'Avance ξ'], ['conv', 'Conversión %'], ['no', 'ξ desconocido']], r.spec)}</select></div>
      ${r.spec === 'conv' ? `<div class="fila"><span>Reactivo</span><select data-k="reacciones.${k}.reactivo">${opciones(P.comps.filter((n, j) => M.num(r.nu[j] || 0) < 0), r.reactivo)}</select></div>` : ''}
      ${r.spec !== 'no' ? `<div class="fila"><span>${r.spec === 'xi' ? 'ξ (mol/h)' : 'Conversión (%)'}</span><input type="text" inputmode="decimal" data-k="reacciones.${k}.valor" value="${esc(r.valor)}" placeholder="?"></div>` : ''}
      <div class="fila"><span>ΔH°r a 25 °C (según ν)</span><b>${fmt(M.dHr(P.comps, r.nu))} kJ/mol</b></div>
      <div id="lim${k}"></div></div>`;
    }).join('');
  }

  const bloque = (tipo, titulo) => `<h2>${titulo}<button class="btn" data-a="addS" data-m="${tipo}">+ Agregar</button></h2>` +
    P.corrientes.map((s, i) => s.tipo !== tipo ? '' : `<div class="card">
    <div class="fila"><input type="text" data-k="corrientes.${i}.nombre" value="${esc(s.nombre)}" style="text-align:left;flex:1;width:auto;font-weight:700">
      <input type="text" inputmode="decimal" data-k="corrientes.${i}.F" value="${esc(s.F)}" placeholder="?"><small>${P.unidad}</small><button class="x" data-a="quitarS" data-j="${i}">×</button></div>
    ${P.comps.map((n, j) => `<div class="fila"><span>x ${esc(n)}</span><input type="text" inputmode="decimal" data-k="corrientes.${i}.x.${j}" value="${esc(s.x[j])}" placeholder="?"></div>`).join('')}
    ${ene ? `<div class="fila"><span>T (°C)</span><input type="text" data-k="corrientes.${i}.T" value="${esc(s.T)}" ${tipo === 'sal' && P.incognitaE === 'T' ? 'disabled placeholder="incógnita"' : ''}></div>
      <div class="fila"><span>Fase</span><select data-k="corrientes.${i}.fase">${opciones([['auto', 'Automática (según Teb a 1 atm)'], ['l', 'Líquido'], ['g', 'Gas'], ['s', 'Sólido']], s.fase)}</select></div>` : ''}
    </div>`).join('');
  h += bloque('ent', '🟢 Entradas') + bloque('sal', '🟠 Salidas');

  h += `<div class="card"><h3>Recuperaciones (opcional)</h3>${P.recup.map((q, k) => `<div class="fila">
    <select data-k="recup.${k}.c">${opciones(P.comps.map((n, j) => [j, n]), q.c)}</select>
    <select data-k="recup.${k}.s">${opciones(P.corrientes.map((s, i) => [i, s.nombre]).filter(o => P.corrientes[o[0]].tipo === 'sal'), q.s)}</select>
    <input type="text" data-k="recup.${k}.valor" value="${esc(q.valor)}" placeholder="%" style="width:64px"><button class="x" data-a="quitarQ" data-j="${k}">×</button></div>`).join('')}
    <button class="btn" data-a="addQ">+ Recuperación</button></div>`;
  if (ene) h += `<div class="card"><h3>Energía</h3><div class="fila"><span>Calcular</span><select data-k="incognitaE">${opciones([['Q', 'Calor Q'], ['T', 'T de salida']], P.incognitaE)}</select></div>
    ${P.incognitaE === 'T' ? `<div class="fila"><span>Q (kJ/h), 0 = adiabático</span><input type="text" data-k="Q" value="${esc(P.Q)}"></div>` : ''}
    <small>Q = ΣĤ salida − ΣĤ entrada, con ΔH°f a 25 °C (incluye el calor de reacción). Presión 1 atm.</small></div>`;
  return h + `<button class="grande" id="resolver" data-a="resolver">Resolver</button><div id="res">${salida}</div>`;
}

/* grados de libertad en vivo */
function actualizarGL() {
  const caja = $('gl'); if (!caja) return;
  const btn = $('resolver');
  let r;
  try {
    if (!P.comps.length || !P.corrientes.some(s => s.tipo === 'ent') || !P.corrientes.some(s => s.tipo === 'sal'))
      throw new Error('Agrega componentes, al menos una entrada y una salida.');
    r = M.resolver(problema());
  } catch (e) { caja.innerHTML = `<div class="mal">${esc(e.message)}</div>`; btn.disabled = true; return; }
  const det = `Incógnitas ${r.incognitas.length}${r.incognitas.length ? ' (' + esc(r.incognitas.join(', ')) + ')' : ''}<br>Ecuaciones ${r.ecuaciones.length} (${esc(r.ecuaciones.join(', '))}) · Especificaciones extra ${r.datos}`;
  if (r.gl > 0) caja.innerHTML = `<div class="warn"><b>GL = ${r.gl} — falta${r.gl > 1 ? 'n' : ''} ${r.gl} dato${r.gl > 1 ? 's' : ''}</b><br>${det}<br><b>Especifica ${r.gl} de estos:</b><br>${r.incognitas.map(v => `<span class="chip">${esc(v)}</span>`).join('')}<span class="chip">Recuperación</span></div>`;
  else if (r.gl < 0) caja.innerHTML = `<div class="mal"><b>GL = ${r.gl} — sobreespecificado</b><br>${det}<br>Quita ${-r.gl} dato(s).</div>`;
  else if (r.error) caja.innerHTML = `<div class="mal">${esc(r.error)}</div>`;
  else caja.innerHTML = `<div class="ok"><b>GL = 0 ✓ Se puede resolver</b><br>${det}</div>`;
  btn.disabled = !!(r.gl || r.error);
  if (P.modo !== 'sin') P.reacciones.forEach((q, k) => {
    const d = $('lim' + k); if (!d || !r.corrientes) return;
    const ent = P.comps.map((n, j) => r.corrientes.reduce((t, s) => s.tipo === 'ent' ? t + s.F * s.x[j] : t, 0));
    const re = P.comps.map((n, j) => ({ n, a: ent[j] / -M.num(q.nu[j] || 0) })).filter(o => M.num(q.nu[P.comps.indexOf(o.n)] || 0) < 0).sort((a, b) => a.a - b.a);
    if (re.length) d.innerHTML = `<div class="info">Reactivo limitante: ${esc(re[0].n)}${re.slice(1).map(o => ` · ${esc(o.n)} en ${fmt((o.a / re[0].a - 1) * 100, 2)} % de exceso`).join('')}</div>`;
  });
}

function resolverTodo() {
  try {
    const p = problema(), r = M.resolver(p);
    if (r.gl || r.error) return;
    let h = r.avisos.map(a => `<div class="warn">${esc(a)}</div>`).join('');
    r.corrientes.forEach(s => {
      h += `<div class="card"><h3>${s.tipo === 'ent' ? 'Entrada' : 'Salida'} · ${esc(s.nombre)}</h3><table><tr><th>Especie</th><th>${P.unidad}</th><th>Fracción</th></tr>
      ${P.comps.map((n, j) => `<tr><td>${esc(n)}</td><td>${fmt(s.F * s.x[j])}</td><td>${s.x[j].toFixed(4)}</td></tr>`).join('')}
      <tr class="total"><td>Total</td><td>${fmt(s.F)}</td><td>${s.x.reduce((a, b) => a + b, 0).toFixed(4)}</td></tr></table></div>`;
    });
    if (r.xi.length) h += `<div class="card">${r.xi.map((x, k) => `<div class="fila"><span>Avance ξ${k + 1}</span><b>${fmt(x)} mol/h</b></div>`).join('')}</div>`;
    if (P.modo === 'ene') {
      const e = M.energia(r, p);
      h += `<div class="card"><h3>Balance de energía</h3><div class="fila"><span>ΣH entrada</span><b>${fmt(e.He, 6)} kJ/h</b></div>
      <div class="fila"><span>ΣH salida</span><b>${fmt(e.Hs, 6)} kJ/h</b></div>
      ${e.T !== undefined ? `<div class="fila"><span>T de salida</span><b>${e.T.toFixed(1)} °C</b></div>` : ''}
      <div class="fila"><span>Q ${e.Q < 0 ? '(se retira calor)' : '(se suministra calor)'}</span><b>${fmt(e.Q, 6)} kJ/h</b></div></div>
      ${[...e.avisos].map(a => `<div class="warn">${esc(a)}</div>`).join('')}`;
    }
    salida = h;
  } catch (e) { salida = `<div class="mal">${esc(e.message)}</div>`; }
  $('res').innerHTML = salida;
  $('res').scrollIntoView({ behavior: 'smooth' });
}

/* ---------- Tablas ---------- */
const T = leer('ent_tablas', { t: 'satT', T: '100', P: '101.325', x: '', q: '' });
const CAB = ['v (m³/kg)', 'u (kJ/kg)', 'h (kJ/kg)', 's (kJ/kg·K)'];
const tabla = (cab, filas) => `<div class="scroll"><table><tr>${cab.map(x => `<th>${x}</th>`).join('')}</tr>${filas.map(f => `<tr>${f.map(v => `<td>${typeof v === 'number' ? fmt(v) : esc(v)}</td>`).join('')}</tr>`).join('')}</table></div>`;
const entrada = (k, t, extra = '') => `<div class="fila"><span>${t}</span><input type="text" inputmode="decimal" data-t="${k}" value="${esc(T[k])}" ${extra}></div>`;
const TABLAS = [['satT', 'Agua saturada por temperatura (A-4)'], ['satP', 'Agua saturada por presión (A-5)'], ['sobre', 'Vapor sobrecalentado / agua comprimida (A-6, A-7)'], ['prop', 'Propiedades de sustancias y ΔH°f'], ['cp', 'Capacidades caloríficas Cp'], ['hf', 'ΔH°f de tu Excel']];
function vTablas() {
  let h = '';
  if (T.t === 'satT' || T.t === 'satP') h += `<div class="card">${T.t === 'satT' ? entrada('T', 'T (°C)') : entrada('P', 'P (kPa)')}${entrada('x', 'Calidad x (0–1, opcional)')}</div>`;
  if (T.t === 'sobre') h += `<div class="card">${entrada('P', 'P (kPa)')}${entrada('T', 'T (°C)')}</div>`;
  if (['prop', 'cp', 'hf'].includes(T.t)) h += `<div class="card"><input data-t="q" value="${esc(T.q)}" placeholder="Buscar…" style="width:100%"></div>`;
  return h + `<div id="tres"></div>`;
}
function calcTablas() {
  const d = $('tres'); if (!d) return;
  guardar('ent_tablas', T);
  const q = T.q.toLowerCase(), filtro = f => f[0].toLowerCase().includes(q);
  let h = '';
  if (T.t === 'satT' || T.t === 'satP') {
    const porT = T.t === 'satT', v = porT ? T.T : T.P;
    const r = M.vacio(v) ? null : (porT ? M.satT : M.satP)(M.num(v));
    if (r) {
      const x = M.vacio(T.x) ? null : M.num(T.x), okx = x !== null && x >= 0 && x <= 1;
      h += `<div class="ok"><b>${porT ? 'Psat = ' + fmt(r[1], 5) + ' kPa' : 'Tsat = ' + r[0].toFixed(2) + ' °C'}</b></div><div class="card">` +
        tabla(['Propiedad', 'Líquido', 'Evap.', 'Vapor', ...(okx ? ['Mezcla x'] : [])], CAB.map((n, i) => { const f = r[2 + i], g = r[6 + i]; return [n, f, g - f, g, ...(okx ? [f + x * (g - f)] : [])]; })) + `</div>`;
    } else h += `<div class="warn">${porT ? 'T entre 0.01 y 373.95 °C' : 'P entre 1 y 22064 kPa'}</div>`;
    const filas = porT ? DATOS.a4 : DATOS.a5;
    h += `<div class="card">${tabla([porT ? 'T °C' : 'P kPa', porT ? 'P kPa' : 'T °C', 'vf', 'vg', 'uf', 'ug', 'hf', 'hg', 'sf', 'sg'], filas.map(f => [f[0], f[1], f[2], f[6], f[3], f[7], f[4], f[8], f[5], f[9]]))}</div>`;
  } else if (T.t === 'sobre') {
    if (!M.vacio(T.P) && !M.vacio(T.T)) {
      const e = M.estado(M.num(T.P), M.num(T.T));
      if (e.error) h += `<div class="warn">${e.error}</div>`;
      else if (e.sat) h += `<div class="info">A esa P y T está en saturación: usa la tabla saturada con la calidad x.<br>hf = ${fmt(e.sat[4])} · hg = ${fmt(e.sat[8])} kJ/kg</div>`;
      else h += `<div class="ok"><b>${e.fase}</b></div><div class="card">${CAB.map((n, i) => `<div class="fila"><span>${n}</span><b>${fmt(e.v[i])}</b></div>`).join('')}</div>`;
      const P0 = M.num(T.P), liq = e.fase && e.fase.startsWith('líquido'), bs = liq ? DATOS.a7 : DATOS.a6;
      const b = bs.find(b => b[0] >= P0);
      if (b) h += `<div class="card"><h3>Tabla a ${b[0]} kPa${b[1] ? ' (Tsat ' + b[1] + ' °C)' : ''}</h3>${tabla(['T °C', ...CAB], b[2])}</div>`;
    }
  } else if (T.t === 'prop') {
    h = `<div class="card">${tabla(['Especie', 'PM', 'Teb °C', 'ΔHv kJ/mol', 'ΔH°f líq.', 'ΔH°f gas', 'ΔH°f sól.'], DATOS.especies.map(e => [e.n, e.pm, e.tb > 9000 ? '—' : e.tb, e.hv ?? '—', e.hf.l ?? '—', e.hf.g ?? '—', e.hf.s ?? '—']).filter(filtro))}</div>`;
  } else if (T.t === 'cp') {
    h = `<div class="card"><small>Forma 1: Cp = a + bT + cT² + dT³ · Forma 2: Cp = a + bT + cT⁻² (kJ/mol·°C). Forma 1: a×10³, b×10⁵, c×10⁸, d×10¹². Forma 2: a×10³, b×10⁵, c×10⁻².</small>${tabla(['Compuesto', 'Forma', 'T en', 'a', 'b', 'c', 'd', 'Rango'], Object.entries(DATOS.cp).map(([n, v]) => [n, String(v.f), v.k ? 'K' : '°C', ...v.c, v.r || '—']).filter(filtro))}</div>`;
  } else {
    h = `<div class="card">${tabla(['Fórmula', 'Nombre', 'ΔH°f kJ/mol'], DATOS.hf.filter(f => (f[0] + f[1]).toLowerCase().includes(q)))}</div>`;
  }
  d.innerHTML = h;
}

/* ---------- Psat / Tsat ---------- */
const A = leer('ent_antoine', { id: 'B2', s: 'Water', P: '101.325', T: '25' });
function vPsat() {
  const t = DATOS.antoine.find(x => x.id === A.id);
  if (!t.d.some(f => f[0] === A.s)) A.s = (t.d.find(f => /^(agua|water)/i.test(f[0])) || t.d[0])[0];
  return `<div class="card"><div class="fila"><span>Sustancia</span><select data-p="s">${opciones(t.d.map(f => [f[0], `${f[0]} (${f[1]})`]), A.s)}</select></div>
  <div class="fila"><span>P (${t.p})</span><input type="text" inputmode="decimal" data-p="P" value="${esc(A.P)}"></div>
  <div class="fila"><span>T (${t.t})</span><input type="text" inputmode="decimal" data-p="T" value="${esc(A.T)}"></div></div><div id="pres"></div>`;
}
function calcPsat() {
  const d = $('pres'); if (!d) return;
  guardar('ent_antoine', A);
  const t = DATOS.antoine.find(x => x.id === A.id), f = t.d.find(x => x[0] === A.s);
  const P0 = M.vacio(A.P) ? null : M.num(A.P), T0 = M.vacio(A.T) ? null : M.num(A.T);
  const r = M.antoine(t, f, P0 > 0 ? P0 : null, T0);
  let h = `<div class="card"><div class="fila"><span>A, B, C</span><b>${f[2]} · ${f[3]} · ${f[4]}</b></div>
  ${r.Psat !== null ? `<div class="fila"><span>Psat a ${fmt(T0)} ${t.t}</span><b>${fmt(r.Psat)} ${t.p}</b></div>` : ''}
  ${r.Tsat !== null ? `<div class="fila"><span>Tsat a ${fmt(P0)} ${t.p}</span><b>${fmt(r.Tsat)} ${t.t}</b></div>` : ''}</div>`;
  if (r.Psat !== null && r.Tsat !== null) {
    const e = Math.abs(P0 - r.Psat) < 1e-4 * r.Psat ? 'saturado' : P0 > r.Psat ? 'líquido subenfriado' : 'vapor sobrecalentado';
    h += `<div class="info">A ${fmt(P0)} ${t.p} y ${fmt(T0)} ${t.t}, la sustancia pura está como <b>${e}</b>.</div>`;
  }
  if (f[5]) {
    const m = f[5].replace(/−/g, '-').match(/^\s*(-?[\d.]+)\s*(?:a|-)\s*(-?[\d.]+)\s*$/);
    const fuera = x => x !== null && m && (x < +m[1] || x > +m[2]);
    h += `<div class="${fuera(T0) || fuera(r.Tsat) ? 'warn' : 'ok'}">Rango válido: ${esc(f[5])} ${t.t}${fuera(T0) || fuera(r.Tsat) ? ' — estás fuera del rango' : ''}</div>`;
  }
  d.innerHTML = h;
}

/* ---------- Favoritos ---------- */
function vFav() {
  const l = leer('ent_fav', []);
  return l.length ? l.map((f, i) => `<div class="card fila"><span><b>${esc(f.n)}</b><br><small>${esc(f.p.comps.join(', '))}</small></span><button class="btn" data-a="abrir" data-j="${i}">Abrir</button><button class="x" data-a="borrar" data-j="${i}">×</button></div>`).join('')
    : `<div class="info">Todavía no guardaste ejercicios. Toca ☆ en la pestaña Balance.</div>`;
}

/* ---------- navegación y eventos ---------- */
function pintar() {
  const y = scrollY;
  const titulos = { balance: ['Balance', `Unidad: ${NOMBRE_U()} · base 1 h`], tablas: ['Tablas', (TABLAS.find(o => o[0] === T.t) || TABLAS[0])[1]], psat: ['Psat / Tsat', 'Antoine ' + DATOS.antoine.find(x => x.id === A.id).nom], fav: ['Favoritos', 'Ejercicios guardados'] };
  [$('titulo').textContent, $('sub').textContent] = titulos[vista];
  $('estrella').style.visibility = vista === 'balance' ? 'visible' : 'hidden';
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === vista));
  $('vista').innerHTML = { balance: vBalance, tablas: vTablas, psat: vPsat, fav: vFav }[vista]();
  actualizarGL(); calcTablas(); calcPsat();
  scrollTo(0, y);
}
function cambio() { salida = ''; if ($('res')) $('res').innerHTML = ''; guardar('ent_actual', P); }

document.addEventListener('input', e => {
  const el = e.target, d = el.dataset;
  if (el.tagName === 'SELECT') return;
  if (d.k) { const ks = d.k.split('.'); let o = P; while (ks.length > 1) o = o[ks.shift()]; o[ks[0]] = el.value; cambio(); actualizarGL(); }
  if (d.t) { T[d.t] = el.value; calcTablas(); }
  if (d.p) { A[d.p] = el.value; calcPsat(); }
});
/* la ecuación y el ΔH°r se redibujan al salir de un coeficiente */
document.addEventListener('change', e => {
  const el = e.target, d = el.dataset;
  if (el.tagName !== 'SELECT') { if (/\.nu\./.test(d.k || '')) setTimeout(pintar, 150); return; }
  if (d.a === 'addComp') {
    P.comps.push(el.value); P.corrientes.forEach(s => s.x.push('')); P.reacciones.forEach(r => r.nu.push(''));
  } else if (d.k) {
    const ks = d.k.split('.'); let o = P; while (ks.length > 1) o = o[ks.shift()];
    o[ks[0]] = /^recup\.\d+\.[cs]$/.test(d.k) ? +el.value : el.value;
  } else if (d.t) T[d.t] = el.value;
  else if (d.p === 'id') convertirAntoine(el.value);
  else if (d.p) A[d.p] = el.value;
  cambio(); normalizar(); pintar();
});
/* al cambiar de tabla se convierten P y T a sus unidades */
function convertirAntoine(id) {
  const a = DATOS.antoine.find(x => x.id === A.id), b = DATOS.antoine.find(x => x.id === id);
  const kpa = { kPa: 1, mmHg: 101.325 / 760 };
  if (!M.vacio(A.P)) A.P = String(+(M.num(A.P) * kpa[a.p] / kpa[b.p]).toFixed(3));
  if (!M.vacio(A.T)) A.T = String(+(M.num(A.T) + (a.t === 'K' ? -273.15 : 0) + (b.t === 'K' ? 273.15 : 0)).toFixed(2));
  /* la sustancia se busca por fórmula */
  const f = a.d.find(x => x[0] === A.s), g = f && b.d.find(x => x[1] === f[1]);
  if (g) A.s = g[0];
  A.id = id;
}
/* coherencia de selecciones */
function normalizar() {
  if (conReac()) P.unidad = 'mol/h';
  P.reacciones.forEach(r => {
    const re = P.comps.filter((n, j) => M.num(r.nu[j] || 0) < 0);
    if (!re.includes(r.reactivo)) r.reactivo = re[0] || '';
  });
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.v) { vista = b.dataset.v; pintar(); scrollTo(0, 0); return; }
  if (b.id === 'estrella') {
    const n = prompt('Nombre del ejercicio', `${P.comps.join(' + ')}`); if (!n) return;
    guardar('ent_fav', [...leer('ent_fav', []), { n, p: copia(P) }]); b.textContent = '★'; setTimeout(() => b.textContent = '☆', 1200); return;
  }
  const a = b.dataset.a, j = +b.dataset.j, m = b.dataset.m; if (!a) return;
  if (a === 'resolver') return resolverTodo();
  if (a === 'modo') P.modo = m;
  if (a === 'ej') P = copia(EJ[m]);
  if (a === 'nuevo') P = { modo: P.modo, unidad: 'mol/h', comps: [], corrientes: [c('Entrada', 'ent', '', []), c('Salida', 'sal', '', [])], reacciones: [], recup: [], incognitaE: 'Q', Q: '0' };
  if (a === 'quitarComp') { P.comps.splice(j, 1); P.corrientes.forEach(s => s.x.splice(j, 1)); P.reacciones.forEach(r => r.nu.splice(j, 1)); P.recup = []; }
  if (a === 'addS') P.corrientes.push(c((m === 'ent' ? 'Entrada ' : 'Salida ') + (P.corrientes.filter(s => s.tipo === m).length + 1), m, '', P.comps.map(() => '')));
  if (a === 'quitarS') { P.corrientes.splice(j, 1); P.recup = []; }
  if (a === 'addR') P.reacciones.push({ nu: P.comps.map(() => ''), spec: 'no', valor: '', reactivo: '' });
  if (a === 'quitarR') P.reacciones.splice(j, 1);
  if (a === 'addQ') { const s = P.corrientes.findIndex(s => s.tipo === 'sal'); if (s >= 0 && P.comps.length) P.recup.push({ s, c: 0, valor: '' }); }
  if (a === 'quitarQ') P.recup.splice(j, 1);
  if (a === 'abrir') { P = copia(leer('ent_fav', [])[j].p); vista = 'balance'; }
  if (a === 'borrar') { if (!confirm('¿Borrar este ejercicio?')) return; const l = leer('ent_fav', []); l.splice(j, 1); guardar('ent_fav', l); }
  cambio(); normalizar(); pintar();
});
/* lo usa el menú lateral para sus subbotones */
window.App = {
  lista: v => v === 'tablas' ? TABLAS : v === 'psat' ? DATOS.antoine.map(x => [x.id, x.nom]) : null,
  abrir(v, id) { if (v === 'tablas') T.t = id; else if (id !== A.id) convertirAntoine(id); vista = v; pintar(); scrollTo(0, 0); }
};
pintar();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw-entalpias.js').catch(() => {});
})();
