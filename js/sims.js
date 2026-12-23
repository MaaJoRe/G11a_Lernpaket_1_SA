/* Interaktive Simulationen. Jede Funktion liefert ein fertiges DOM-Element. */
function regler(name, min, max, step, val, fmt, cb) {
  const out = el('output', { html: tx(fmt(val)) });
  const inp = el('input', { type: 'range', min, max, step, value: val, 'aria-label': name.replace(/\$|\\[a-z]+/g, ''), oninput: e => { out.innerHTML = tx(fmt(+e.target.value)); cb(+e.target.value); } });
  return el('label', { class: 'regler' }, el('span', { html: tx(name) }), out, inp);
}
const wert = (n, v) => `<div><dt>${tx(n)}</dt><dd>${tx(v)}</dd></div>`;
function lauf(tick, btnBox, start = true) {
  let an = start && !matchMedia('(prefers-reduced-motion: reduce)').matches, last = 0, war = false;
  const b = el('button', { class: 'btn leise', onclick: () => { an = !an; b.textContent = an ? 'Anhalten' : 'Abspielen'; } }, an ? 'Anhalten' : 'Abspielen');
  btnBox.append(b);
  const f = t => { if (war && !btnBox.isConnected) return; if (btnBox.isConnected) war = true; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (an && war) tick(dt); requestAnimationFrame(f); };
  requestAnimationFrame(f); tick(0);
}
const simBox = (titel, bild, seite, auftrag) => el('figure', { class: 'sim' }, el('h4', {}, titel), el('div', { class: 'simgrid' }, bild, seite), el('figcaption', { html: tx(auftrag) }));

const SIMS = {
  kreis() {
    let r = 2, T = 4, ph = 40; const bild = el('div'), w = el('dl', { class: 'werte' }), s = el('div', { class: 'seite' });
    const tick = dt => {
      ph = (ph + 360 / T * dt) % 360; const om = 2 * Math.PI / T, v = om * r, a = om * om * r, M = 180, k = 38, [x, y] = pol(M, M, r * k, ph);
      const vl = Math.min(v * 14, 130), al = Math.min(a * 9, r * k * 3);
      bild.innerHTML = svg(360, 360, `<circle cx="${M}" cy="${M}" r="${r * k}" fill="none" stroke="${C.grau}" stroke-dasharray="5 4" stroke-width="1.4"/>` + dot(M, M, 4) + lab(M - 12, M + 20, 'M') + line(M, M, x, y, C.grau, 1.5) + rw(x, y, ph + 90, 16)
        + arr(x, y, ...pol(x, y, vl, ph + 90), C.v, 3) + lab(...pol(x, y + 6, vl + 16, ph + 90), 'v', '', C.v, true) + arr(x, y, ...pol(x, y, al, ph + 180), C.F, 3) + lab(...((p) => [p[0], p[1] + 6])(pol(...pol(x, y, Math.max(al * .6, 20), ph + 180), 24, ph - 90)), 'a', 'Z', C.F, true) + dot(x, y, 8, C.blau), 'Körper auf Kreisbahn mit Geschwindigkeits- und Beschleunigungspfeil');
    };
    const zahl = () => { const om = 2 * Math.PI / T; w.innerHTML = wert(R`$\omega$`, R`$${num(om)}\,\tfrac1{\mathrm s}$`) + wert('$v$', R`$${num(om * r)}\ms$`) + wert(R`$a_\mathrm{Z}$`, R`$${num(om * om * r)}\mss$`); tick(0); };
    s.append(regler('Radius $r$', 1, 4, .5, r, x => R`$${fx(x, 1)}\E{m}$`, x => { r = x; zahl(); }), regler('Umlaufdauer $T$', 2, 8, .5, T, x => R`$${fx(x, 1)}\E{s}$`, x => { T = x; zahl(); }), w);
    zahl(); lauf(tick, s);
    return simBox('Gleichförmige Kreisbewegung', bild, s, R`Probieren Sie: Was passiert mit $v$ und $a_\mathrm{Z}$, wenn Sie $r$ verdoppeln? Was, wenn Sie $T$ halbieren?`);
  },
  neigung() {
    let v = 50, r = 40, art = 'm'; const bild = el('div'), w = el('dl', { class: 'werte' }), s = el('div', { class: 'seite' });
    const z = () => { const t = (v / 3.6) ** 2 / (r * g0), a = deg(Math.atan(t)); bild.innerHTML = a > 62 ? `<p class="leer">${tx(R`$\alpha=${num(a)}^\circ$`)}: So steil ist keine Kurve mehr realistisch zu fahren. Verringern Sie die Geschwindigkeit.</p>` : art === 'm' ? figMotorrad(a) : figSteil(a); w.innerHTML = wert(R`$\tan\alpha=\frac{v^2}{rg}$`, `$${num(t)}$`) + wert(R`$\alpha$`, R`$${num(a)}^\circ$`); };
    const um = el('div', { class: 'umschalt', role: 'group' }, ...[['m', 'Motorrad in ebener Kurve'], ['s', 'Auto in der Steilkurve']].map(([k, n]) => el('button', { class: 'btn leise', 'aria-pressed': k === art, onclick: e => { art = k; um.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); z(); } }, n)));
    s.append(um, regler('Geschwindigkeit $v$', 10, 120, 5, v, x => R`$${x}\kmh$`, x => { v = x; z(); }), regler('Kurvenradius $r$', 20, 200, 10, r, x => R`$${x}\E{m}$`, x => { r = x; z(); }), w); z();
    return simBox('Kurvenneigung', bild, s, R`Vergleichen Sie beide Fälle: Das Kräftedreieck ist dasselbe. Beim Motorrad ist $\alpha$ die Schräglage, in der Steilkurve die Neigung der Fahrbahn, bei der keine seitliche Reibung nötig ist.`);
  },
  satellit() {
    let h = 400, ph = 60; const bild = el('div'), w = el('dl', { class: 'werte' }), s = el('div', { class: 'seite' }), M = 5.97e24, Re = 6.37e6, H = x => Math.round(200 * Math.pow(200, x / 100) / 10) * 10;
    const tick = dt => { const r = Re + h * 1e3, v = Math.sqrt(GK * M / r), T = 2 * Math.PI * r / v; ph = (ph + dt * 360 * 1800 / T) % 360; const k = 165 / 4.7e7, R0 = Re * k, rr = r * k, [x, y] = pol(180, 180, rr, ph);
      bild.innerHTML = svg(360, 360, `<circle cx="180" cy="180" r="${4.224e7 * k}" fill="none" stroke="${C.hell}" stroke-dasharray="3 5"/>` + txt(180, 180 - 4.224e7 * k - 8, 'geostationäre Bahn', C.grau, 'middle', 13) + `<circle cx="180" cy="180" r="${rr}" fill="none" stroke="${C.grau}" stroke-width="1.3"/><circle cx="180" cy="180" r="${R0}" fill="#d7e6ee" stroke="${C.blau}" stroke-width="1.4"/>` + txt(180, 185, 'Erde', C.blau, 'middle', 13) + arr(x, y, ...pol(x, y, v / 1000 * 9, ph + 90), C.v, 2.6) + dot(x, y, 5), 'Satellit um die Erde, maßstäblich'); };
    const z = () => { const r = Re + h * 1e3, v = Math.sqrt(GK * M / r), T = 2 * Math.PI * r / v; w.innerHTML = wert('$v$', R`$${num(v / 1000)}\kms$`) + wert('$T$', T < 7200 * 2 ? R`$${num(T / 60)}\E{min}$` : R`$${num(T / 3600)}\E{h}$`) + wert('$g$ in dieser Höhe', R`$${num(GK * M / r / r)}\mss$`); tick(0); };
    s.append(regler('Höhe $h$', 0, 100, .5, 13, x => R`$${H(x).toLocaleString('de-DE').replace('.', '\\,')}\E{km}$`, x => { h = H(x); z(); }), w); h = H(13); z(); lauf(tick, s);
    return simBox('Satellit um die Erde (maßstäblich)', bild, s, 'Suchen Sie die Höhe, bei der die Umlaufdauer 24 Stunden beträgt. Wie ändert sich die Geschwindigkeit mit der Höhe?');
  },
  schleife() {
    let t = 0, geo = false; const bild = el('div'), w = el('p', { class: 'status2' }), s = el('div', { class: 'seite' }), P = t => { const a = t * 360 - 90, b = t * 360 / 1.881 - 90 - 170; return [[Math.cos(rad(a)), Math.sin(rad(a))], [1.524 * Math.cos(rad(b)), 1.524 * Math.sin(rad(b))]]; };
    const rel = t => { const [e, m] = P(t); return [m[0] - e[0], m[1] - e[1]]; }, win = t => Math.atan2(rel(t)[1], rel(t)[0]);
    const sterne = [...Array(40)].map((_, i) => [(i * 137.5) % 360, 170 + (i * 7 % 9) - 4, .8 + (i % 3) * .5]).map(([a, r, q]) => `<circle cx="${pol(190, 190, r, a)[0]}" cy="${pol(190, 190, r, a)[1]}" r="${q}" fill="${C.grau}"/>`).join('');
    const tick = dt => {
      t += dt * .22; const [e, m] = P(t), q = rel(t), L = Math.hypot(...q), O = 190; let d = win(t + .002) - win(t); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; const rück = d < 0, col = rück ? C.F : C.blau; let in_;
      if (!geo) {
        const k = 72, X = p => [O + p[0] * k, O - p[1] * k], E = X(e), Ma = X(m), u = [q[0] / L, q[1] / L], b = (E[0] - O) * u[0] - (E[1] - O) * u[1], c0 = (E[0] - O) ** 2 + (E[1] - O) ** 2 - 170 ** 2, s0 = -b + Math.sqrt(b * b - c0), S = [E[0] + u[0] * s0, E[1] - u[1] * s0];
        in_ = `<circle cx="${O}" cy="${O}" r="${k}" fill="none" stroke="${C.hell}" stroke-width="1.5"/><circle cx="${O}" cy="${O}" r="${1.524 * k}" fill="none" stroke="${C.hell}" stroke-width="1.5"/>` + sterne + line(...E, ...S, col, 1.6, '6 4') + `<circle cx="${S[0]}" cy="${S[1]}" r="8" fill="none" stroke="${col}" stroke-width="2.5"/>` + dot(O, O, 11, '#e8a400') + txt(O, O + 28, 'Sonne', C.ink, 'middle', 13) + dot(...E, 7, C.blau) + txt(E[0], E[1] - 12, 'Erde', C.blau, 'middle', 13) + dot(...Ma, 6, '#c4502a') + txt(Ma[0], Ma[1] - 12, 'Mars', '#a03c1c', 'middle', 13);
      } else {
        const k = 62; let path = ''; for (let i = 0; i <= 260; i++) { const a = rel(t - i * .0082); path += (i ? 'L' : 'M') + (O + a[0] * k).toFixed(1) + ' ' + (O - a[1] * k).toFixed(1); }
        in_ = sterne + `<path d="${path}" fill="none" stroke="${C.hell}" stroke-width="2"/>` + line(O, O, O + q[0] / L * 170, O - q[1] / L * 170, col, 1.6, '6 4') + dot(O - e[0] * k, O + e[1] * k, 9, '#e8a400') + txt(O - e[0] * k, O + e[1] * k + 24, 'Sonne', C.ink, 'middle', 13) + dot(O, O, 8, C.blau) + txt(O, O + 24, 'Erde', C.blau, 'middle', 13) + dot(O + q[0] * k, O - q[1] * k, 6, '#c4502a') + txt(O + q[0] * k, O - q[1] * k - 12, 'Mars', '#a03c1c', 'middle', 13);
      }
      bild.innerHTML = svg(380, 380, in_, geo ? 'Marsbahn von der Erde aus gesehen mit Schleifen' : 'Erde und Mars umkreisen die Sonne, Sichtlinie zu den Sternen');
      w.innerHTML = rück ? `<b style="color:${C.F}">Mars läuft scheinbar rückwärts.</b>` : 'Mars läuft vor den Sternen vorwärts.';
    };
    const um = el('div', { class: 'umschalt', role: 'group' }, ...[[false, 'Sonne ruht (heliozentrisch)'], [true, 'Erde ruht (geozentrisch)']].map(([k, n]) => el('button', { class: 'btn leise', 'aria-pressed': k === geo, onclick: e => { geo = k; um.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); tick(0); } }, n)));
    s.append(um, w); lauf(tick, s);
    return simBox('Marsschleife', bild, s, 'Beobachten Sie die Sichtlinie von der Erde zum Mars, während die Erde den Mars überholt. Schalten Sie dann um: Aus Sicht der Erde entstehen echte Schleifen. Ptolemäus beschrieb sie mit Epizykeln.');
  },
  ellipse() {
    let ep = .5, t = 0; const bild = el('div'), w = el('dl', { class: 'werte' }), s = el('div', { class: 'seite' }), a = 150, X = 215, Y = 170;
    const ort = M => { M = ((M % 1) + 1) % 1 * 2 * Math.PI; let E = M; for (let i = 0; i < 12; i++) E -= (E - ep * Math.sin(E) - M) / (1 - ep * Math.cos(E)); return [X - a * Math.cos(E), Y + a * Math.sqrt(1 - ep * ep) * Math.sin(E)]; };
    const tick = dt => { t += dt / 9; const e = a * ep, b = a * Math.sqrt(1 - ep * ep), S = [X - e, Y], F = [X + e, Y], P = ort(t); const sek = t0 => { let d = `M${S}`; for (let i = 0; i <= 24; i++) d += 'L' + ort(t0 + i / 24 * .09).map(x => x.toFixed(1)); return d + 'Z'; };
      bild.innerHTML = svg(430, 345, `<path d="${sek(-.045)}" fill="#0b5d7a" opacity=".22"/><path d="${sek(.455)}" fill="#0b5d7a" opacity=".22"/><ellipse cx="${X}" cy="${Y}" rx="${a}" ry="${b}" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` + line(X - a, Y, X + a, Y, C.hell, 1.4) + line(X, Y, X, Y - b, C.hell, 1.4) + rw(X, Y, 0, 15) + lab(X + a * .62, Y - 8, 'a') + lab(X - 12, Y - b * .55, 'b') + (ep > .12 ? lab(X - e / 2, Y - 8, 'e') : '') + line(...S, ...P, C.F, 1.8) + line(...F, ...P, C.grau, 1.5, '5 4') + dot(...S, 9, '#e8a400') + dot(...F, 3.5) + lab(S[0], Y + 26, 'F', '1') + (ep > .12 ? lab(F[0], Y + 26, 'F', '2') : '') + dot(...P, 7, C.blau) + txt(X - a - 10, Y + 5, 'Perihel', C.grau, 'end', 13) + txt(X + a + 10, Y + 5, 'Aphel', C.grau, 'start', 13), 'Ellipsenbahn mit zwei gleich großen Flächen');
      const r1 = Math.hypot(P[0] - S[0], P[1] - S[1]) / a, r2 = Math.hypot(P[0] - F[0], P[1] - F[1]) / a;
      w.querySelector('.r') && (w.querySelector('.r').textContent = `${r1.toFixed(2)} + ${r2.toFixed(2)} = 2,00`.replace(/\./g, ',')); };
    const z = () => { w.innerHTML = wert(R`$\frac ba$`, `$${num(Math.sqrt(1 - ep * ep))}$`) + wert(R`$\frac{\ra}{\rp}$`, `$${num((1 + ep) / (1 - ep))}$`) + `<div><dt>Abstände zu F₁ und F₂ (in a)</dt><dd class="r"></dd></div>`; tick(0); };
    s.append(regler(R`Exzentrizität $\varepsilon=\frac ea$`, 0, .8, .01, ep, x => `$${fx(x, 2)}$`, x => { ep = x; z(); }), w); z(); lauf(tick, s);
    return simBox('Ellipsenbahn und Flächensatz', bild, s, R`Beide blauen Flächen sind gleich groß und werden in gleichen Zeiten überstrichen. Stellen Sie $\varepsilon=0{,}09$ ein (Mars): Verstehen Sie, warum man die Bahnen so lange für Kreise hielt?`);
  }
};
