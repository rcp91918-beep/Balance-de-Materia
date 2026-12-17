/* Cálculo de evaporadores de efectos múltiples: alimentación hacia adelante y áreas iguales (método de Geankoplis).
   Unidades: kg/h, °C, kPa (abs), U en W/m²·K, área en m². */
(() => {
const num = v => Number(String(v ?? '').replace(',', '.')), vacio = v => v === '' || v == null;
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* ---------- soluciones ---------- */
/* NaOH-agua: Olsson, Jernqvist y Aly (1997), Int. J. Thermophys. 18, 779. Coeficientes tomados de absorptionlib (licencia MIT) */
const pol = (k, z) => k.reduceRight((a, c) => a * z + c, 0);
const PK = [-113.93947, 209.82305, 494.77153, 6860.8330, 2676.6433, -21740.328, -34750.872, -20122.157, -4102.9890];
const PL = [16.240074, -11.864008, -223.47305, -1650.3997, -5997.3118, -12318.744, -15303.153, -11707.480, -5364.9554, -1338.5412, -137.96889];
const PM = [-226.80157, 293.17155, 5081.8791, 36752.126, 131262.00, 259399.54, 301696.22, 208617.90, 81774.024, 15648.526, 906.29769];
/* presión de vapor de la solución en kPa */
const pNaOH = (x, T) => { const z = Math.log(1 - x); return Math.exp((pol(PK, z) + pol(PL, z) * T) / (T - pol(PM, z))); };
function hNaOH(x, T) {
  const s = 1 - x, k = [1288.4485, -0.49649131, -4387.8908, -4.0915144, 4938.2298, 7.2887292, -1841.1890, -3.0202651];
  const c1 = (k[0] + k[2] * s + k[4] * s * s + k[6] * s ** 3) / (1 + k[1] * s + k[3] * s * s + k[5] * s ** 3 + k[7] * s ** 4);
  return c1 + pol([2.3087919, -9.0004252, 167.59914, -1051.6368, 3394.3378, -6115.0986, 6220.8249, -3348.8098, 743.87432], s) * T
    + pol([0.02302860, -0.37866056, 2.4529593, -8.2693542, 15.728833, -16.944427, 9.6254192, -2.2410628], s) * T * T
    + pol([-8.5131313e-5, 136.52823e-5, -875.68741e-5, 2920.0398e-5, -5488.2983e-5, 5841.8034e-5, -3278.7483e-5, 754.45993e-5], s) * T ** 3;
}
const cp = x => 4.19 - 2.35 * x; /* kJ/kg·K, soluciones acuosas diluidas y azúcar */
const psatAgua = T => { const r = Motor.satT(T); if (!r) throw new Error('Temperatura fuera de las tablas de vapor.'); return r[1]; };
/* ebullición T de la solución cuando el agua pura hierve a Tw (misma presión) */
function tbNaOH(x, Tw) {
  const P = psatAgua(Tw); let a = Tw - 2, b = Tw + 150;
  for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (pNaOH(x, m) > P) b = m; else a = m; }
  return Math.max(Tw, a);
}
/* nombre, elevación del punto de ebullición propia (°C) y entalpía de la solución (kJ/kg) */
const SOL = {
  azucar: ['Azúcar (sacarosa)', x => 1.78 * x + 6.22 * x * x, (x, T) => cp(x) * T],
  naoh: ['Hidróxido de sodio (NaOH)', (x, Tw) => tbNaOH(x, Tw) - Tw, hNaOH],
  otra: ['Otra solución', null, (x, T) => cp(x) * T]
};
/* convierte una ecuación escrita en x (p. ej. 1.78x + 6.22x²) en una función, sin usar eval */
function formula(texto) {
  const s = String(texto || '').toLowerCase().replace(/\s+/g, '').replace(/^(epe?|δt)=/, '').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/√/g, 'sqrt');
  const t = s.match(/\d+\.?\d*|\.\d+|sqrt|exp|log|ln|x|e|[-+*/^()]|./g) || [], FN = { sqrt: Math.sqrt, exp: Math.exp, log: Math.log10, ln: Math.log };
  let i = 0;
  const mal = () => { throw new Error('La ecuación no está bien escrita.'); };
  const suma = () => { let f = producto(); while (t[i] === '+' || t[i] === '-') { const op = t[i++], a = f, b = producto(); f = op === '+' ? x => a(x) + b(x) : x => a(x) - b(x); } return f; };
  const producto = () => { let f = signo();
    for (;;) { const c = t[i];
      if (c === '*' || c === '/') { i++; const a = f, b = signo(); f = c === '*' ? x => a(x) * b(x) : x => a(x) / b(x); }
      else if (c !== undefined && /^([\d.]|x$|e$|\(|sqrt|exp|log|ln)/.test(c)) { const a = f, b = potencia(); f = x => a(x) * b(x); } /* producto implícito: 1.78x */
      else return f; } };
  const signo = () => { if (t[i] === '-') { i++; const a = signo(); return x => -a(x); } if (t[i] === '+') { i++; return signo(); } return potencia(); };
  const potencia = () => { const b = base(); if (t[i] !== '^') return b; i++; const e = signo(); return x => b(x) ** e(x); };
  const grupo = () => { if (t[i++] !== '(') mal(); const f = suma(); if (t[i++] !== ')') mal(); return f; };
  const base = () => { const c = t[i];
    if (c === '(') return grupo();
    i++;
    if (c === 'x') return x => x;
    if (c === 'e') return () => Math.E;
    if (FN[c]) { const a = grupo(); return x => FN[c](a(x)); }
    if (c === undefined || !isFinite(+c)) mal();
    return () => +c; };
  if (!t.length) throw new Error('Escribe la ecuación de la EPE.');
  const f = suma(); if (i < t.length) mal();
  return f;
}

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

/* d: { n, sol, F, TF, xF, xL (fracciones), Ts, Tn (saturación, °C), U: [], epe?: (x, Tw, efecto) => °C } */
function calcular(d) {
  const { n, F, TF, xF, xL, Ts, Tn, U } = d, sol = SOL[d.sol] || SOL.no;
  if (!(F > 0)) throw new Error('F debe ser mayor que 0.');
  if (!(xF > 0 && xL > xF && xL < 1)) throw new Error('Las concentraciones deben cumplir 0 < x alimentación < x final < 100 %.');
  if (d.sol === 'naoh' && xL > 0.7) throw new Error('Para NaOH el producto puede tener como máximo 70 %.');
  if (U.some(u => !(u > 0))) throw new Error('Cada U debe ser mayor que 0.');
  if (!(Ts > Tn)) throw new Error('El vapor vivo debe estar más caliente que el último efecto.');
  const Vt = F * (1 - xF / xL), h = sol[2], epe = d.epe || sol[1] || (() => 0);
  let Te0 = Array(n).fill(Tn);
  let x = Array.from({ length: n }, (_, i) => xF + (xL - xF) * (i + 1) / n), dT = null;
  for (let it = 0; it < 300; it++) {
    x[n - 1] = xL;
    const E = x.map((v, i) => epe(v, Te0[i], i)), util = Ts - Tn - E.reduce((a, v) => a + v, 0);
    if (E.some(v => !(v >= 0 && isFinite(v)))) throw new Error('La EPE calculada es negativa o no válida: revisa la ecuación o los valores.');
    if (!(util > 0)) throw new Error('No queda diferencia de temperatura útil: la EPE es demasiado grande.');
    if (!dT) { const s = U.reduce((a, u) => a + 1 / u, 0); dT = U.map(u => util / u / s); }
    else { const s = dT.reduce((a, v) => a + v, 0); dT = dT.map(v => v * util / s); }
    const T = [], Te = [], Tc = []; /* T: ebullición; Te: saturación del vapor producido; Tc: condensación en la calandria */
    for (let i = 0; i < n; i++) { Tc[i] = i ? Te[i - 1] : Ts; T[i] = Tc[i] - dT[i]; Te[i] = T[i] - E[i]; }
    const dTe = Math.max(...Te.map((v, i) => Math.abs(v - Te0[i]))); Te0 = Te.slice();
    const H = Te.map((v, i) => sat(v).hg + 1.884 * E[i]), hc = Tc.map(v => sat(v).hf);
    const lam = Tc.map((v, i) => (i ? H[i - 1] : sat(Ts).hg) - hc[i]);
    /* incógnitas S, V1..Vn: un balance de energía por efecto y el agua total evaporada */
    const M = [];
    for (let i = 0; i < n; i++) {
      const fila = Array(n + 2).fill(0), ce = i ? h(x[i - 1], T[i - 1]) : h(xF, TF), cs = h(x[i], T[i]);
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
    if (dif < 1e-5 && dTe < 1e-3) return { S, V, L, x, T, Te, Tc, H, hc, E, dT, Q, A, Am, eco: Vt / S, it: it + 1, hF: h(xF, TF), hL: x.map((v, i) => h(v, T[i])), hS: sat(Ts).hg };
    dT = dT.map((v, i) => v * A[i] / Am);
  }
  throw new Error('La iteración no converge: revisa los datos.');
}

window.Efectos = { calcular, formula, SOL, hNaOH, tbNaOH, cp };
})();
