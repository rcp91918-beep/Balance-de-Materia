/* Motor de cálculo: grados de libertad, balances, energía, Antoine, vapor */
(function (G) {
  const esp = n => DATOS.especies.find(e => e.n === n);
  const vacio = v => v === '' || v === null || v === undefined || v === '?';
  const num = v => Number(String(v).replace(',', '.'));

  function atomos(f) {
    const r = {}; let m; const re = /([A-Z][a-z]?)(\d*)/g;
    while ((m = re.exec(f))) r[m[1]] = (r[m[1]] || 0) + Number(m[2] || 1);
    return r;
  }
  function balanceAtomico(comps, nu) {
    const t = {};
    comps.forEach((c, i) => {
      const v = num(nu[i] || 0); if (!v) return;
      const a = atomos(esp(c).f);
      for (const el in a) { t[el] = t[el] || [0, 0]; t[el][v < 0 ? 0 : 1] += Math.abs(v) * a[el]; }
    });
    return Object.entries(t).map(([el, [izq, der]]) => ({ el, izq, der, ok: Math.abs(izq - der) < 1e-9 }));
  }

  /* Eliminación gaussiana con pivoteo: devuelve rango y solución de A·x=b */
  function gauss(A, b, n) {
    const M = A.map((f, i) => {
      const e = Math.max(...f.map(Math.abs)) || 1;
      return [...f.map(v => v / e), b[i] / e];
    });
    const piv = []; let r = 0;
    for (let c = 0; c < n && r < M.length; c++) {
      let p = r;
      for (let i = r + 1; i < M.length; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i;
      if (Math.abs(M[p][c]) < 1e-9) continue;
      [M[r], M[p]] = [M[p], M[r]];
      for (let i = 0; i < M.length; i++) if (i !== r) {
        const k = M[i][c] / M[r][c];
        for (let j = c; j <= n; j++) M[i][j] -= k * M[r][j];
      }
      piv.push(c); r++;
    }
    const x = Array(n).fill(0);
    piv.forEach((c, i) => x[c] = M[i][n] / M[i][c]);
    return { rango: r, x };
  }

  /* p = {comps, corrientes:[{nombre,tipo,F,x:[]}], reacciones:[{nu:[],spec,valor,reactivo}], recup:[{s,c,valor}]} */
  function resolver(p) {
    const { comps, corrientes } = p, reac = p.reacciones || [], recup = p.recup || [];
    const vars = [], ini = [], idx = {};
    let datos = 0;
    const def = (clave, nombre, valor, g0) => {
      if (vacio(valor)) { idx[clave] = { i: vars.length }; vars.push(nombre); ini.push(g0); }
      else {
        const v = num(valor);
        if (!isFinite(v)) throw new Error('Valor no numérico en ' + nombre);
        idx[clave] = { v };
      }
    };
    const conocidosF = corrientes.map(s => vacio(s.F) ? 0 : num(s.F));
    const escala = Math.max(1, ...conocidosF);
    corrientes.forEach((s, i) => {
      def('F' + i, 'Flujo ' + s.nombre, s.F, escala / 2);
      comps.forEach((c, j) => def(`x${i}_${j}`, `x ${c} en ${s.nombre}`, s.x[j], 1 / comps.length));
    });
    reac.forEach((r, k) => {
      def('e' + k, 'ξ' + (reac.length > 1 ? k + 1 : ''), r.spec === 'xi' ? r.valor : '', escala / 10);
    });
    const val = (k, z) => 'i' in idx[k] ? z[idx[k].i] : idx[k].v;
    const ecs = [], nombres = [];
    const eq = (nombre, f) => { ecs.push(f); nombres.push(nombre); };

    comps.forEach((c, j) => eq(c, z => {
      let t = 0;
      corrientes.forEach((s, i) => t += (s.tipo === 'ent' ? 1 : -1) * val('F' + i, z) * val(`x${i}_${j}`, z));
      reac.forEach((r, k) => t += num(r.nu[j] || 0) * val('e' + k, z));
      return t;
    }));
    const avisos = [];
    corrientes.forEach((s, i) => {
      if (s.x.some(vacio)) eq('Σx ' + s.nombre, z => comps.reduce((t, c, j) => t + val(`x${i}_${j}`, z), -1) * escala);
      else {
        const suma = s.x.reduce((t, v) => t + num(v), 0);
        if (Math.abs(suma - 1) > 1e-3) throw new Error(`Las fracciones de ${s.nombre} suman ${+suma.toFixed(4)} (deben sumar 1)`);
      }
    });
    reac.forEach((r, k) => {
      if (r.spec !== 'conv') return;
      if (vacio(r.valor)) return;
      const j = comps.indexOf(r.reactivo);
      if (j < 0 || !(num(r.nu[j]) < 0)) throw new Error('Elige como reactivo una especie con ν negativo');
      datos++;
      eq('conversión ' + r.reactivo, z => -num(r.nu[j]) * val('e' + k, z) - num(r.valor) / 100 *
        corrientes.reduce((t, s, i) => s.tipo === 'ent' ? t + val('F' + i, z) * val(`x${i}_${j}`, z) : t, 0));
    });
    recup.forEach(q => {
      datos++;
      eq('recuperación ' + comps[q.c], z => val('F' + q.s, z) * val(`x${q.s}_${q.c}`, z) - num(q.valor) / 100 *
        corrientes.reduce((t, s, i) => s.tipo === 'ent' ? t + val('F' + i, z) * val(`x${i}_${q.c}`, z) : t, 0));
    });

    const n = vars.length, m = ecs.length;
    const res = { gl: n - m, incognitas: vars, ecuaciones: nombres, datos, avisos };

    const jac = z => {
      const f0 = ecs.map(f => f(z));
      const J = ecs.map(() => Array(n));
      for (let c = 0; c < n; c++) {
        const h = 1e-6 * Math.max(1e-2, Math.abs(z[c]));
        const z2 = z.slice(); z2[c] += h;
        ecs.forEach((f, i) => J[i][c] = (f(z2) - f0[i]) / h);
      }
      return { f0, J };
    };
    if (res.gl !== 0) return res;

    const norma = z => Math.max(0, ...ecs.map(f => Math.abs(f(z))));
    let mejor = null, semilla = 7;
    const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
    for (let intento = 0; intento < 25; intento++) {
      let z = intento ? ini.map((v, i) => vars[i][0] === 'x' ? azar() : azar() * escala * 2) : ini.slice();
      for (let it = 0; it < 60 && norma(z) > 1e-10 * escala; it++) {
        const { f0, J } = jac(z);
        const g = gauss(J, f0.map(v => -v), n);
        let a = 1; const n0 = norma(z);
        let z2 = z.map((v, i) => v + g.x[i]);
        while (a > 0.02 && !(norma(z2) < n0)) { a /= 2; z2 = z.map((v, i) => v + a * g.x[i]); }
        z = z2;
      }
      if (norma(z) < 1e-7 * escala) {
        const neg = vars.filter((v, i) => v[0] !== 'ξ' && z[i] < -1e-7 || v[0] === 'x' && z[i] > 1 + 1e-7).length;
        if (!mejor || neg < mejor.neg) mejor = { z, neg };
        if (!neg) break;
      }
    }
    if (!mejor) { res.error = 'No hay solución: los datos son contradictorios o no son independientes.'; return res; }
    const z = mejor.z;
    if (gauss(jac(z).J, Array(m).fill(0), n).rango < n) {
      res.error = 'GL = 0, pero las ecuaciones no son independientes: cambia uno de los datos.'; return res;
    }
    res.corrientes = corrientes.map((s, i) => ({ nombre: s.nombre, tipo: s.tipo, F: val('F' + i, z), x: comps.map((c, j) => val(`x${i}_${j}`, z)) }));
    res.xi = reac.map((r, k) => val('e' + k, z));
    if (mejor.neg) avisos.push('Hay flujos o fracciones fuera de rango (negativos o mayores que 1): revisa los datos.');
    res.corrientes.forEach(s => s.x.forEach((v, j) => { if (s.F * v < -1e-7 && !mejor.neg) avisos.push('Flujo negativo de ' + comps[j]); }));
    return res;
  }

  /* ---------- Energía ---------- */
  function intCp(clave, t1, t2, av) {
    const d = DATOS.cp[clave];
    if (!d) throw new Error('No hay Cp para ' + clave);
    const off = d.k ? 273.15 : 0, a = t1 + off, b = t2 + off, [c0, c1, c2, c3] = d.c;
    if (av && d.r) {
      const m = d.r.match(/^(\d+)-(\d+)$/);
      if (m && Math.abs(b - a) > 1e-9 && (b < +m[1] - 1 || b > +m[2] + 1))
        av.add(`Cp de ${clave} fuera de su rango (${d.r} ${d.k ? 'K' : '°C'})`);
    }
    if (d.f === 2) return 1e-3 * c0 * (b - a) + 1e-5 * c1 / 2 * (b * b - a * a) - 100 * c2 * (1 / b - 1 / a);
    return 1e-3 * c0 * (b - a) + 1e-5 * c1 / 2 * (b * b - a * a) + 1e-8 * c2 / 3 * (b ** 3 - a ** 3) + 1e-12 * c3 / 4 * (b ** 4 - a ** 4);
  }
  const faseAuto = (n, T) => { const e = esp(n); return e.hf.s !== undefined ? 's' : T > e.tb ? 'g' : 'l'; };

  /* Entalpía molar (kJ/mol) respecto a los elementos a 25 °C */
  function entalpia(n, T, fase, av) {
    const e = esp(n), f = fase && fase !== 'auto' ? fase : faseAuto(n, T);
    if (e.hf[f] !== undefined && e.cp[f]) return e.hf[f] + intCp(e.cp[f], 25, T, av);
    if (f === 's') throw new Error('No hay datos de ' + n + ' sólido');
    /* sin ΔH°f o sin Cp de esta fase: se pasa por la otra fase en el punto de ebullición */
    const o = f === 'g' ? 'l' : 'g';
    const nombre = f === 'g' ? 'gas' : 'líquido';
    if (e.hf[o] === undefined || !e.cp[o]) {
      if (e.hf[f] !== undefined && Math.abs(T - 25) < 1e-9) return e.hf[f];
      throw new Error(`Falta el Cp de ${n} ${nombre}`);
    }
    if (!e.cp[f] || e.hv === null) throw new Error(`Faltan datos (Cp o ΔHv) para calcular ${n} ${nombre}`);
    return e.hf[o] + intCp(e.cp[o], 25, e.tb, av) + (f === 'g' ? e.hv : -e.hv) + intCp(e.cp[f], e.tb, T, av);
  }

  /* moles (mol/h) de cada componente de una corriente resuelta */
  const moles = (s, comps, unidad) => comps.map((c, j) => unidad === 'kg/h' ? s.F * s.x[j] * 1000 / esp(c).pm : s.F * s.x[j]);

  /* H total (kJ/h) de un grupo de corrientes. T y fase por corriente */
  function Htotal(lista, comps, unidad, T, fases, av) {
    let H = 0;
    lista.forEach((s, i) => moles(s, comps, unidad).forEach((n, j) => {
      if (Math.abs(n) > 1e-9) H += n * entalpia(comps[j], T[i], fases[i], av);
    }));
    return H;
  }

  function energia(res, p) {
    const av = new Set(), ent = [], sal = [], Te = [], Ts = [], fe = [], fs = [];
    res.corrientes.forEach((s, i) => {
      const o = p.corrientes[i], T = vacio(o.T) ? NaN : num(o.T);
      if (s.tipo === 'ent') { ent.push(s); Te.push(T); fe.push(o.fase); } else { sal.push(s); Ts.push(T); fs.push(o.fase); }
    });
    if (Te.some(isNaN)) throw new Error('Falta la temperatura de una entrada');
    const He = Htotal(ent, p.comps, p.unidad, Te, fe, av);
    const out = { He, avisos: av };
    if (p.incognitaE === 'T') {
      const Q = num(p.Q || 0);
      const f = t => Htotal(sal, p.comps, p.unidad, sal.map(() => t), fs, null) - He - Q;
      /* barrido: se saltan las temperaturas para las que faltan datos */
      const probar = t => { try { return f(t); } catch (e) { out.falta = e.message; return null; } };
      let a = null, b = null, ta = null, fa = null;
      for (let t = -150; t <= 6000; t += 10) {
        const v = probar(t);
        if (v !== null && fa !== null && fa * v <= 0) { a = ta; b = t; break; }
        ta = t; fa = v;
      }
      if (a === null) throw new Error('No se encontró la temperatura de salida (−150 a 6000 °C). ' + (out.falta || ''));
      for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (f(a) * f(m) <= 0) b = m; else a = m; }
      out.T = (a + b) / 2; out.Q = Q;
      if (Math.abs(f(out.T)) > Math.max(1, Math.abs(He)) * 1e-6)
        av.add('La salida queda en un cambio de fase (mezcla líquido–vapor) a esa temperatura.');
      out.Hs = Htotal(sal, p.comps, p.unidad, sal.map(() => out.T), fs, av);
    } else {
      if (Ts.some(isNaN)) throw new Error('Falta la temperatura de una salida');
      out.Hs = Htotal(sal, p.comps, p.unidad, Ts, fs, av);
      out.Q = out.Hs - He;
    }
    return out;
  }

  function dHr(comps, nu) {
    let t = 0;
    for (let j = 0; j < comps.length; j++) {
      const v = num(nu[j] || 0); if (!v) continue;
      const hf = esp(comps[j]).hf, h = hf.g ?? hf.l ?? hf.s;
      t += v * h;
    }
    return t;
  }

  /* ---------- Antoine ---------- */
  function antoine(tabla, fila, P, T) {
    const [, , A, B, C] = fila, e = tabla.base === 'e';
    return {
      Psat: T === null ? null : (e ? Math.exp : v => 10 ** v)(A - B / (T + C)),
      Tsat: P === null ? null : B / (A - (e ? Math.log(P) : Math.log10(P))) - C
    };
  }

  /* ---------- Vapor de agua (interpolación en las tablas) ---------- */
  function interp(filas, col, x) {
    for (let i = 1; i < filas.length; i++) {
      const a = filas[i - 1], b = filas[i];
      if ((x - a[col]) * (x - b[col]) <= 0 && a[col] !== b[col]) {
        const k = (x - a[col]) / (b[col] - a[col]);
        return a.map((v, j) => v + k * (b[j] - v));
      }
    }
    return filas.find(f => f[col] === x) || null;
  }
  /* saturado: devuelve [T, P, vf,uf,hf,sf, vg,ug,hg,sg] */
  function satT(T) { return interp(DATOS.a4, 0, T); }
  function satP(P) {
    const r = interp(DATOS.a5, 0, P);
    return r && [r[1], r[0], ...r.slice(2)];
  }
  /* estado con P (kPa) y T (°C): [v,u,h,s] */
  function estado(P, T) {
    const sat = P <= 22064 ? satP(P) : null;
    if (P < 1) return { error: 'Presión mínima de tabla: 1 kPa' };
    if (sat && Math.abs(T - sat[0]) < 0.05) return { fase: 'saturado', sat };
    const liquido = sat ? T < sat[0] : P > 22064 && T < 374;
    const bloques = liquido ? DATOS.a7 : DATOS.a6;
    if (liquido && P < bloques[0][0]) {
      const r = satT(T);
      return r ? { fase: 'líquido comprimido (≈ líquido saturado a T)', v: r.slice(2, 6) } : { error: 'Fuera de tabla' };
    }
    const fase = liquido ? 'líquido comprimido' : P > 22064 ? 'supercrítico' : 'vapor sobrecalentado';
    let i = bloques.findIndex(b => b[0] >= P);
    if (i < 0) return { error: 'Presión fuera de la tabla' };
    const enBloque = (b, t) => { const r = interp(b[2], 0, t); return r && r.slice(1); };
    if (bloques[i][0] === P) { const v = enBloque(bloques[i], T); return v ? { fase, v } : { error: 'Temperatura fuera de la tabla' }; }
    if (i === 0) {
      const v = enBloque(bloques[0], T);
      return v && bloques[0][0] === P ? { fase, v } : { error: 'Presión menor que la tabla de sobrecalentado (10 kPa)' };
    }
    const a = bloques[i - 1], b = bloques[i], w = (P - a[0]) / (b[0] - a[0]);
    const mezcla = t => { const x = enBloque(a, t), y = enBloque(b, t); return x && y && x.map((v, k) => v + w * (y[k] - v)); };
    let v = mezcla(T);
    if (!v && sat && !liquido) {
      /* entre la saturación a P y la primera fila común de ambos bloques */
      const t1 = b[2].map(f => f[0]).find(t => t > sat[0] && mezcla(t));
      const hi = t1 !== undefined && mezcla(t1);
      if (hi && T <= t1) { const k = (T - sat[0]) / (t1 - sat[0]); v = sat.slice(6).map((s, j) => s + k * (hi[j] - s)); }
    }
    if (!v && liquido) { const r = satT(T); if (r) return { fase: 'líquido comprimido (≈ líquido saturado a T)', v: r.slice(2, 6) }; }
    return v ? { fase, v } : { error: 'Temperatura fuera de la tabla' };
  }

  G.Motor = { esp, atomos, balanceAtomico, resolver, energia, entalpia, faseAuto, dHr, moles, antoine, satT, satP, estado, vacio, num };
})(typeof window !== 'undefined' ? window : globalThis);
