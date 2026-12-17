/* Evaporador de efectos múltiples, alimentación hacia adelante y áreas iguales (método de Geankoplis).
   Unidades: kg/h, °C, kPa (abs), U en W/m²·K, área en m². */
(() => {
const num = v => Number(String(v ?? '').replace(',', '.')), vacio = v => v === '' || v == null;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* elevación del punto de ebullición, x = fracción másica de sólidos */
const EPE = { no: ['Sin elevación (EPE = 0)', () => 0], azucar: ['Azúcar (sacarosa): 1.78x + 6.22x²', x => 1.78 * x + 6.22 * x * x], manual: ['Yo escribo la EPE de cada efecto', null] };
const cp = x => 4.19 - 2.35 * x; /* kJ/kg·K, soluciones acuosas diluidas y azúcar */
const sat = T => { const r = Motor.satT(T); if (!r) throw new Error('Temperatura fuera de las tablas de vapor.'); return { hf: r[4], hg: r[8] }; };
const tsat = P => { const r = Motor.satP(P); if (!r) throw new Error('La presión debe estar entre 1 y 22064 kPa.'); return r[0]; };

function lineal(M) {
  const n = M.length;
  for (let c = 0; c < n; c++) {
    let p = c; for (let i = c + 1; i < n; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
    [M[c], M[p]] = [M[p], M[c]];
    for (let i = 0; i < n; i++) if (i !== c) { const k = M[i][c] / M[c][c]; for (let j = c; j <= n; j++) M[i][j] -= k * M[c][j]; }
  }
  return M.map((f, i) => f[n] / f[i]);
}

function calcular(t) {
  const d = t.d, n = t.n, faltan = [];
  const pide = (k, nombre) => { if (vacio(d[k]) || !isFinite(num(d[k]))) { faltan.push(nombre); return 0; } return num(d[k]); };
  const F = pide('F', 'F'), TF = pide('TF', 'temperatura de alimentación'), xF = pide('xF', 'x de alimentación') / 100, xL = pide('xL', 'x final') / 100,
    Ps = pide('Ps', 'presión del vapor vivo'), Pn = pide('Pn', 'presión del último efecto');
  const U = Array.from({ length: n }, (_, i) => pide('U' + i, 'U' + (i + 1)));
  const fija = d.epe === 'manual' ? Array.from({ length: n }, (_, i) => vacio(d['E' + i]) ? 0 : num(d['E' + i])) : null;
  if (faltan.length) throw new Error('Faltan datos: ' + faltan.join(', ') + '.');
  if (!(F > 0)) throw new Error('F debe ser mayor que 0.');
  if (!(xF > 0 && xL > xF && xL < 1)) throw new Error('Las concentraciones deben cumplir 0 < x alimentación < x final < 100 %.');
  if (U.some(u => !(u > 0))) throw new Error('Cada U debe ser mayor que 0.');
  if (!(Ps > Pn)) throw new Error('La presión del vapor vivo debe ser mayor que la del último efecto.');
  const Ts = tsat(Ps), Tn = tsat(Pn), Vt = F * (1 - xF / xL), f = EPE[d.epe] ? EPE[d.epe][1] : EPE.no[1];
  let x = Array.from({ length: n }, (_, i) => xF + (xL - xF) * (i + 1) / n), dT = null;
  for (let it = 0; it < 300; it++) {
    x[n - 1] = xL;
    const E = x.map((v, i) => fija ? fija[i] : f(v)), util = Ts - Tn - E.reduce((a, v) => a + v, 0);
    if (!(util > 0)) throw new Error('No queda diferencia de temperatura útil: la EPE es demasiado grande.');
    if (!dT) { const s = U.reduce((a, u) => a + 1 / u, 0); dT = U.map(u => util / u / s); }
    else { const s = dT.reduce((a, v) => a + v, 0); dT = dT.map(v => v * util / s); }
    const T = [], Te = [], Tc = []; /* T: ebullición; Te: saturación del vapor producido; Tc: condensación en la calandria */
    for (let i = 0; i < n; i++) { Tc[i] = i ? Te[i - 1] : Ts; T[i] = Tc[i] - dT[i]; Te[i] = T[i] - E[i]; }
    const H = Te.map((v, i) => sat(v).hg + 1.884 * E[i]), hc = Tc.map(v => sat(v).hf);
    const lam = Tc.map((v, i) => (i ? H[i - 1] : sat(Ts).hg) - hc[i]);
    /* incógnitas S, V1..Vn: un balance de energía por efecto y el agua total evaporada */
    const M = [];
    for (let i = 0; i < n; i++) {
      const fila = Array(n + 2).fill(0), ce = i ? cp(x[i - 1]) * T[i - 1] : cp(xF) * TF, cs = cp(x[i]) * T[i];
      /* L(i-1)·h(entrada) + calor = L(i)·h(salida) + V(i)·H(i) */
      for (let k = 0; k < i; k++) fila[k + 1] += -ce + cs;
      fila[i + 1] += cs - H[i];
      fila[i] += lam[i];
      fila[n + 1] = -F * ce + F * cs;
      M.push(fila);
    }
    M.push([0, ...Array(n).fill(1), Vt]);
    const [S, ...V] = lineal(M);
    const L = V.map((_, i) => F - V.slice(0, i + 1).reduce((a, v) => a + v, 0));
    const Q = lam.map((l, i) => (i ? V[i - 1] : S) * l / 3600); /* kW */
    const A = Q.map((q, i) => q * 1000 / (U[i] * dT[i]));
    if (!(S > 0) || V.some(v => !(v > 0))) throw new Error('No hay solución física con estos datos: revisa la temperatura de alimentación y las presiones.');
    const nx = L.map(l => F * xF / l), Am = A.reduce((a, v, i) => a + v * dT[i], 0) / util;
    const dif = Math.max(...A.map(a => Math.abs(a - Am) / Am), ...nx.map((v, i) => Math.abs(v - x[i])));
    x = nx;
    if (dif < 1e-5) return { n, F, TF, xF, Ts, Tn, S, V, L, x, T, Te, Tc, H, hc, E, dT, Q, A, Am, eco: Vt / S, it: it + 1 };
    dT = dT.map((v, i) => v * A[i] / Am);
  }
  throw new Error('La iteración no converge: revisa los datos.');
}

const f1 = v => v == null || !isFinite(v) ? '' : String(+v.toFixed(1));
const f0 = v => v == null || !isFinite(v) ? '' : String(Math.round(v));
/* esquema en el lienzo; el origen es la esquina superior izquierda del primer evaporador */
function dibujo(t) {
  let r = null; try { r = calcular(t); } catch (e) {}
  const d = t.d, n = t.n, G = '#1f8a4c', col = ['#f57c00', '#1f4e8c', '#a3189a'];
  const linea = (p, c) => `<path d="${p}" style="fill:none;stroke:${c};stroke-width:3"/>`;
  const punta = (x, y, c, abajo) => `<path d="M${x} ${y}l-9 -5v10z" style="fill:${c}"/>`;
  const texto = (x, y, s, dato) => `<text x="${x}" y="${y}"${dato ? ' class="dato"' : ''}>${esc(s)}</text>`;
  const puesto = (x, y, nombre, k, u) => texto(x, y, `${nombre} = ${vacio(d[k]) ? '' : d[k] + u}`, !vacio(d[k]));
  let s = '';
  /* alimentación y vapor vivo */
  s += linea('M-140 30H0', G) + punta(0, 30, G) + linea('M-140 95H0', '#d32f2f') + punta(0, 95, '#d32f2f');
  s += puesto(-135, -21, 'TF', 'TF', ' °C') + puesto(-135, -5, 'F', 'F', ' kg/h') + puesto(-135, 11, 'xF', 'xF', ' %') + puesto(-135, 115, 'P', 'Ps', ' kPa') +
    texto(-135, 131, `Ts = ${r ? f1(r.Ts) + ' °C' : ''}`) + texto(-135, 147, `S = ${r ? f0(r.S) + ' kg/h' : ''}`);
  for (let i = 0; i < n; i++) {
    const x = i * 300, k = i + 1, ult = i === n - 1, c = col[n === 3 ? i : ult ? 2 : i], vin = i ? col[n === 3 ? i - 1 : i - 1] : '#d32f2f';
    s += `<path d="M${x} 0H${x + 90}V110L${x + 45} 145L${x} 110Z" style="fill:#00e5ff;stroke:#111;stroke-width:2"/><rect x="${x + 2}" y="2" width="86" height="26" style="fill:#e3f7f9"/>`;
    s += linea(`M${x} 95l12 -13l10 13l11 -13l11 13l11 -13l10 13l11 -13l14 13`, '#d32f2f');
    s += texto(x + 41, 55, String(k));
    /* vapor producido */
    if (ult) s += linea(`M${x + 45} 0V-45H${x + 190}`, c) + punta(x + 198, -45, c);
    else s += linea(`M${x + 45} 0V-45H${x + 260}V95H${x + 300}`, c) + punta(x + 300, 95, c);
    s += texto(x + 80, -83, `T${k} = ${r ? f1(r.Te[i]) + ' °C' : ''}`) + texto(x + 80, -67, `V${k} = ${r ? f0(r.V[i]) + ' kg/h' : ''}`) + texto(x + 80, -51, `H${k} = ${r ? f1(r.H[i]) : ''}`);
    /* condensado */
    s += linea(`M${x + 90} 95H${x + 170}`, vin) + punta(x + 178, 95, vin) + texto(x + 98, 62, `Ts${k} = ${r ? f1(r.Tc[i]) + ' °C' : ''}`) + texto(x + 98, 80, `Hs${k} = ${r ? f1(r.hc[i]) : ''}`);
    /* líquido concentrado */
    if (ult) s += linea(`M${x + 45} 145V200H${x + 190}`, G) + punta(x + 198, 200, G);
    else s += linea(`M${x + 45} 145V200H${x + 230}V30H${x + 300}`, G) + punta(x + 300, 30, G);
    s += texto(x + 58, 160, `T${k} = ${r ? f1(r.T[i]) + ' °C' : ''}`) + texto(x + 58, 176, `x${k} = ${r ? f1(r.x[i] * 100) + ' %' : ult && !vacio(d.xL) ? d.xL + ' %' : ''}`, ult && !vacio(d.xL)) + texto(x + 58, 192, `L${k} = ${r ? f0(r.L[i]) + ' kg/h' : ''}`);
    if (ult) s += puesto(x + 110, -27, `P${k}`, 'Pn', ' kPa') + texto(x + 110, -11, `Tsat = ${r ? f1(r.Tn) + ' °C' : ''}`);
  }
  s += texto(-135, 228, r ? `Área de cada efecto = ${f1(r.Am)} m²  ·  Economía de vapor = ${r.eco.toFixed(2)}` : 'Doble clic para escribir los datos');
  return { svg: `<rect x="-145" y="-95" width="${(n - 1) * 300 + 405}" height="335" fill="transparent"/>${s}`, x1: -145, y1: -100, x2: (n - 1) * 300 + 260, y2: 245 };
}

function formulario(t) {
  const d = t.d, n = t.n;
  const campo = (k, nombre, ej) => `<label class="campo">${nombre}<input inputmode="decimal" data-ev="${k}" value="${esc(d[k] ?? '')}" placeholder="Ej. ${ej}"></label>`;
  return `<h2>Evaporador de ${n} efecto${n > 1 ? 's' : ''}</h2>
  <label class="campo">Número de efectos<select data-ev="n">${[1, 2, 3].map(k => `<option${k === n ? ' selected' : ''}>${k}</option>`).join('')}</select></label>
  <div class="card"><h3>Alimentación</h3>${campo('F', 'F (kg/h)', 22680)}${campo('TF', 'Temperatura (°C)', 60)}${campo('xF', 'Sólidos en la alimentación (%)', 20)}${campo('xL', 'Sólidos en el producto final (%)', 50)}</div>
  <div class="card"><h3>Presiones (kPa absolutos)</h3>${campo('Ps', 'Vapor vivo', 205.5)}${campo('Pn', n > 1 ? 'Último efecto' : 'Evaporador', 13.4)}</div>
  <div class="card"><h3>Coeficientes globales U (W/m²·K)</h3>${[3123, 1987, 1136].slice(0, n).map((e, i) => campo('U' + i, `U${i + 1}`, e)).join('')}</div>
  <div class="card"><h3>Elevación del punto de ebullición</h3><select data-ev="epe" style="width:100%">${Object.entries(EPE).map(([k, v]) => `<option value="${k}"${k === (d.epe || 'no') ? ' selected' : ''}>${v[0]}</option>`).join('')}</select>
  ${d.epe === 'manual' ? '<div style="margin-top:8px">' + Array.from({ length: n }, (_, i) => campo('E' + i, `EPE efecto ${i + 1} (°C)`, 3)).join('') + '</div>' : ''}</div>
  <div id="evres">${resultados(t)}</div>`;
}
function resultados(t) {
  let r; try { r = calcular(t); } catch (e) { return `<div class="warn">${esc(e.message)}</div>`; }
  const fila = (a, v) => `<tr><td>${a}</td>${v.map(z => `<td>${z}</td>`).join('')}</tr>`;
  return `<div class="ok"><b>Área de cada efecto: ${r.Am.toFixed(1)} m²</b><br>Vapor vivo S = ${r.S.toFixed(0)} kg/h · Economía = ${r.eco.toFixed(2)}<br>Áreas igualadas en ${r.it} iteraciones</div>
  <div class="card scroll"><table><tr><th>Efecto</th>${r.V.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr>${fila('T ebullición °C', r.T.map(f1))}${fila('T saturación vapor °C', r.Te.map(f1))}${fila('EPE °C', r.E.map(v => v.toFixed(2)))}${fila('ΔT °C', r.dT.map(f1))}${fila('V kg/h', r.V.map(f0))}${fila('L kg/h', r.L.map(f0))}${fila('x %', r.x.map(v => f1(v * 100)))}${fila('H vapor kJ/kg', r.H.map(f1))}${fila('Q kW', r.Q.map(f0))}${fila('Área m²', r.A.map(f1))}</table></div>
  <small>Cp de la solución = 4.19 − 2.35x. No incluye calor de disolución ni pérdidas.</small>`;
}
window.Efectos = { calcular, dibujo, formulario, resultados };
})();
