/* SVG-Bausteine. Farbcode überall: v grün, Kräfte magenta, Längen grau */
const C = { v: '#00775a', F: '#b5176b', ink: '#17252e', grau: '#5f707c', hell: '#b9c5cc', pos: '#d92b2b', neg: '#3a4fc4', blau: '#0b5d7a' };
const svg = (w, h, inner, alt, cls = '') => `<svg class="fig ${cls}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt || ''}" style="max-width:${w}px">${inner}</svg>`;
function arr(x1, y1, x2, y2, c = C.ink, w = 2.6) {
  const L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return '';
  const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(11, L * .6), b = h * .42, bx = x2 - ux * h, by = y2 - uy * h;
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${c}" stroke-width="${w}"/><polygon points="${x2},${y2} ${bx - uy * b},${by + ux * b} ${bx + uy * b},${by - ux * b}" fill="${c}"/>`;
}
/* Formelzeichen, optional mit Index und Vektorpfeil; weißer Hof gegen Linien */
function lab(x, y, t, sub = '', c = C.ink, vec = false, anchor = 'middle', size = 17) {
  const w = size * .55, s2 = size * .68, tot = w + sub.length * s2 * .52;
  const x0 = anchor === 'middle' ? x - tot / 2 : anchor === 'end' ? x - tot : x;
  const a = vec ? `<path d="M${x0 - 1} ${y - size * .92}h${w + 4}m-4 -3l4 3l-4 3" fill="none" stroke="${c}" stroke-width="1.4"/>` : '';
  return `<text x="${x0}" y="${y}" font-size="${size}" fill="${c}" class="sym">${t}${sub ? `<tspan font-size="${s2}" dy="${size * .24}" font-style="normal">${sub}</tspan>` : ''}</text>${a}`;
}
const txt = (x, y, t, c = C.grau, anchor = 'middle', size = 14, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="${anchor}" ${extra}>${t}</text>`;
const pol = (x, y, r, a) => [x + r * Math.cos(rad(a)), y - r * Math.sin(rad(a))];
const line = (x1, y1, x2, y2, c = C.grau, w = 1.5, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${d ? `stroke-dasharray="${d}"` : ''}/>`;
/* Winkelbogen von a1 nach a2 (Grad, mathematisch positiv) */
function bogen(x, y, r, a1, a2, c = C.grau, w = 1.6) {
  const [p, q] = pol(x, y, r, a1), [s, t] = pol(x, y, r, a2);
  return `<path d="M${p} ${q}A${r} ${r} 0 ${Math.abs(a2 - a1) > 180 ? 1 : 0} 0 ${s} ${t}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
}
/* Rechter Winkel: Viertelkreis mit Punkt */
function rw(x, y, a, r = 17, c = C.grau) {
  const [p, q] = pol(x, y, r * .55, a + 45);
  return bogen(x, y, r, a, a + 90, c) + `<circle cx="${p}" cy="${q}" r="1.9" fill="${c}"/>`;
}
const dot = (x, y, r = 4, c = C.ink) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
/* Doppelpfeil für Längen */
const mass = (x1, y1, x2, y2, c = C.grau) => arr((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c, 1.3) + arr((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c, 1.3);

/* ---------- Lorentzkraft ---------- */
const RI = { O: [1, 0, 0], NO: [1, 1, 0], N: [0, 1, 0], NW: [-1, 1, 0], W: [-1, 0, 0], SW: [-1, -1, 0], S: [0, -1, 0], SO: [1, -1, 0], out: [0, 0, 1], in: [0, 0, -1] };
const RN = { O: 'nach rechts', NO: 'nach rechts oben', N: 'nach oben', NW: 'nach links oben', W: 'nach links', SW: 'nach links unten', S: 'nach unten', SO: 'nach rechts unten', out: 'aus der Zeichenebene heraus', in: 'in die Zeichenebene hinein', none: '–' };
const kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const riName = v => Object.keys(RI).find(k => RI[k].every((c, i) => c === Math.sign(v[i]))) || 'none';
/* c = {q:±1, B:Richtung, geg:'v'|'F', d:Richtung} -> gesuchte Richtung */
function lorentz(c) { const k = c.geg === 'v' ? kreuz(RI[c.d], RI[c.B]) : kreuz(RI[c.B], RI[c.d]); return riName(k.map(x => x * c.q)); }
function figLorentz(c, ant) {
  let s = ''; const W = 190;
  if (c.B === 'out' || c.B === 'in') {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      const x = 20 + i * 30, y = 20 + j * 30;
      s += c.B === 'out' ? `<circle cx="${x}" cy="${y}" r="2.6" fill="#7d8b95"/>`
        : `<circle cx="${x}" cy="${y}" r="5.5" fill="none" stroke="#7d8b95"/><path d="M${x - 3.8} ${y - 3.8}l7.6 7.6m0 -7.6l-7.6 7.6" stroke="#7d8b95"/>`;
    }
  } else {
    const [dx, dy] = RI[c.B];
    for (let j = 0; j < 6; j++) { const o = 20 + j * 30; s += dx ? arr(dx > 0 ? 8 : 182, o, dx > 0 ? 182 : 8, o, '#9aa7b0', 1.4) : arr(o, dy > 0 ? 182 : 8, o, dy > 0 ? 8 : 182, '#9aa7b0', 1.4); }
  }
  const m = 95, vek = (d, col, n, sub, dash) => {
    const [a, b, z] = RI[d];
    if (z) {
      const px = dash ? (['O', 'NO', 'N'].includes(c.d) && d !== c.d && c.d !== 'N' ? 48 : 142) : 48, py = 56;
      return `<circle cx="${px}" cy="${py}" r="10" fill="#fff" stroke="${col}" stroke-width="2.4"/>` + (z > 0 ? dot(px, py, 3.6, col) : `<path d="M${px - 6} ${py - 6}l12 12m0 -12l-12 12" stroke="${col}" stroke-width="2.4"/>`) + lab(px, py - 17, n, sub, col, true);
    }
    const L = Math.hypot(a, b), ux = a / L, uy = -b / L, ex = m + ux * 62, ey = m + uy * 62;
    const side = dash ? -1 : 1;
    return arr(m, m, ex, ey, col, 3) + lab(m + ux * 44 - uy * 19 * side, m + uy * 44 + ux * 19 * side + 7, n, sub, col, true);
  };
  const g = c.geg === 'v' ? ['v', ''] : ['F', 'L'], u = c.geg === 'v' ? ['F', 'L'] : ['v', ''];
  const col = k => k === 'v' ? C.v : C.F;
  s += vek(c.d, col(g[0]), g[0], g[1], false);
  if (ant && ant !== 'none') s += vek(ant, col(u[0]), u[0], u[1], true);
  s += `<circle cx="95" cy="95" r="10" fill="${c.q > 0 ? C.pos : C.neg}" stroke="#fff" stroke-width="1.5"/><path d="M90 95h10${c.q > 0 ? 'm-5 -5v10' : ''}" stroke="#fff" stroke-width="2"/>`;
  const Bt = { out: 'aus der Ebene heraus', in: 'in die Ebene hinein' }[c.B] || RN[c.B];
  return svg(W, W, s, `${c.q > 0 ? 'Positiv' : 'Negativ'} geladenes Teilchen, Magnetfeld ${Bt}, ${c.geg === 'v' ? 'Geschwindigkeit' : 'Lorentzkraft'} ${RN[c.d]}`);
}

/* ---------- Kräfte bei Schräglage / Überhöhung; Kurvenmittelpunkt links ---------- */
function kraefte(x, y, al, G, n = 'N', winkel = true) {
  const fz = Math.min(G * Math.tan(rad(al)), 190), X = x - fz, Y = y - G;
  return line(x, y, x, Y, C.grau, 1.3, '5 4') + line(x, Y, X, Y, C.grau, 1.3, '5 4') + line(X, Y, X, y, C.grau, 1.3, '5 4') + line(x, y + G, X, y, C.grau, 1.3, '5 4')
    + (winkel ? bogen(x, y, 36, 90, 90 + al, C.ink) + lab(...((p) => [p[0], p[1] + 5])(pol(x, y, 50, 90 + al / 2)), 'α') : '')
    + rw(x, y, 180, 15)
    + arr(x, y, x, y + G, C.F) + lab(x + 10, y + G - 4, 'F', 'G', C.F, true, 'start')
    + arr(x, y, X, Y, C.F) + lab(X - 8, Y + 4, 'F', n, C.F, true, 'end')
    + arr(x, y, X, y, C.F, 3.4) + lab(X - 8, y + 7, 'F', 'Z', C.F, true, 'end') + dot(x, y, 4.5);
}
function figMotorrad(al, labels = true) {
  const cx = 270, cy = 262, h = 88, [sx, sy] = pol(cx, cy, h, 90 + al);
  const bike = `<g transform="translate(${cx} ${cy}) rotate(${-al})" fill="#c9d4da" stroke="#8496a1" stroke-width="1.5">
    <rect x="-8" y="-50" width="16" height="50" rx="8" fill="#51616c" stroke="none"/><rect x="-16" y="-78" width="32" height="34" rx="9"/>
    <path d="M-30 -82h60" stroke-width="4" stroke-linecap="round"/><path d="M-19 -84q19 -44 38 0l-4 14h-30z"/><circle cx="0" cy="-124" r="14"/></g>`;
  return svg(420, 330, line(20, cy, 400, cy, C.ink, 2) + line(cx, cy, cx, 84, C.hell, 1.3, '3 4') + bike + (labels ? kraefte(sx, sy, al, 70, 'B') : '') + txt(24, cy + 20, '← Kurvenmittelpunkt', C.grau, 'start'), 'Motorrad in Schräglage von hinten mit Kräften');
}
function figSteil(al, o = {}) {
  const L = 330, x0 = 60, y0 = 300, [x1, y1] = pol(x0, y0, L, al), [mx, my] = pol(x0, y0, L * .62, al), [sx, sy] = pol(mx, my, 24, al + 90);
  const car = o.bahn
    ? `<g transform="translate(${mx} ${my}) rotate(${-al})" fill="#c9d4da" stroke="#8496a1" stroke-width="1.5"><rect x="-34" y="-84" width="68" height="74" rx="12"/><rect x="-24" y="-74" width="48" height="24" rx="4" fill="#eef3f5"/><rect x="-34" y="-11" width="10" height="11" fill="#51616c" stroke="none"/><rect x="24" y="-11" width="10" height="11" fill="#51616c" stroke="none"/></g>`
    : `<g transform="translate(${mx} ${my}) rotate(${-al})" fill="#c9d4da" stroke="#8496a1" stroke-width="1.5"><path d="M-27 -28l7 -20h40l7 20z"/><rect x="-35" y="-30" width="70" height="22" rx="6"/><rect x="-32" y="-12" width="12" height="12" fill="#51616c" stroke="none"/><rect x="20" y="-12" width="12" height="12" fill="#51616c" stroke="none"/></g>`;
  const H = 345, top = Math.min(0, sy - 110);
  return `<svg class="fig" viewBox="-70 ${top} 500 ${H - top}" role="img" aria-label="Fahrzeug auf überhöhter Fahrbahn" style="max-width:500px">`
    + `<polygon points="${x0},${y0} ${x1},${y1} ${x1},${y0}" fill="#e9eef1"/>` + line(x0, y0, x1, y1, C.ink, 2.5) + line(x0 - 30, y0, x1 + 20, y0, C.grau, 1.3)
    + bogen(x0, y0, 70, 0, al, C.ink) + lab(...((p) => [p[0], p[1] + 6])(pol(x0, y0, 88, al / 2)), 'α') + car
    + (o.ohne ? '' : kraefte(sx, sy, al, 84, 'N')) + txt(-64, y0 + 24, '← Kurvenmittelpunkt', C.grau, 'start') + '</svg>';
}
function figSchiene() {
  const al = 14, [x2, y2] = pol(70, 170, 290, al);
  const sch = (x, y) => `<g transform="translate(${x} ${y}) rotate(${-al})"><path d="M-9 0h18v-4h-6v-9h5v-6h-16v6h5v9h-6z" fill="#51616c"/></g>`;
  const [a, b] = pol(70, 170, 250, al), [a0, b0] = pol(70, 170, 10, al);
  return svg(440, 215, line(...pol(70, 170, -25, al), x2, y2, '#9b8467', 9) + sch(a0, b0 - 4) + sch(a, b - 4) + line(a0, b0 + 5, 390, b0 + 5, C.grau, 1.2, '5 4')
    + mass(a + 40, b + 4, a + 40, b0 + 5) + lab(a + 56, (b + b0) / 2 + 10, 'u') + mass(...pol(a0, b0, 44, al + 90), ...pol(a, b, 44, al + 90)) + lab(...pol(195, 138, 62, al + 90), 's')
    + bogen(a0, b0 + 5, 90, 0, al, C.ink) + lab(a0 + 106, b0 - 4, 'α') + rw(a, b0 + 5, 90, 15) + line(a, b, a, b0 + 5, C.grau, 1.2, '5 4') + txt(20, 206, 'Skizze nicht maßstäblich', C.grau, 'start', 13), 'Überhöhtes Gleis im Querschnitt');
}
function figKarussell(al = 40) {
  const ax = 70, top = 70, ex = ax + 110, [px, py] = [ex + 170 * Math.sin(rad(al)), top + 170 * Math.cos(rad(al))];
  return svg(420, 300, line(ax, 24, ax, 285, C.grau, 1.4, '12 4 3 4') + line(ax, top, ex, top, C.ink, 7) + line(ax, top, ax, 285, C.ink, 9) + line(ex, top, px, py, C.ink, 2)
    + line(ex, top, ex, 250, C.hell, 1.4, '5 4') + bogen(ex, top, 62, 270, 270 + al, C.ink) + lab(...((p) => [p[0], p[1] + 6])(pol(ex, top, 80, 270 + al / 2)), 'α')
    + `<rect x="${px - 13}" y="${py}" width="26" height="9" rx="3" fill="#51616c"/><circle cx="${px}" cy="${py - 4}" r="10" fill="#c9d4da" stroke="#8496a1"/>`
    + mass(ax, 48, ex, 48) + lab((ax + ex) / 2, 40, 'a') + lab((ex + px) / 2 + 16, (top + py) / 2 - 4, 'ℓ') + mass(ax, 250, px, 250) + lab((ax + px) / 2, 242, 'r') + line(px, py + 12, px, 258, C.hell, 1.2, '4 4') + txt(ax, 16, 'Drehachse', C.grau), 'Kettenkarussell: Ausleger a, Kette l, Winkel Alpha');
}
/* Faden reißt: Bahnen 1-4, perm ordnet Nummern zu; art: kreis, tangente, schraeg, radial */
function figFaden(a, perm, dir) {
  const M = 205, r = 88, [x, y] = pol(M, M, r, a), t = a + 90 * dir, arts = ['kreis', 'tangente', 'schraeg', 'radial'];
  let s = `<circle cx="${M}" cy="${M}" r="${r}" fill="none" stroke="${C.grau}" stroke-width="1.5" stroke-dasharray="5 4"/>` + dot(M, M, 4) + line(M, M, x, y, C.ink, 1.6) + lab(M - 2, M + 22, 'M');
  const [bx, by] = pol(M, M, r - 16, a - 150 * dir), e = a - 150 * dir + 90 * dir; s += arr(bx, by, ...pol(bx, by, 44, e), C.ink, 1.8);
  arts.forEach((k, i) => {
    const w = { tangente: t, schraeg: a + 42 * dir, radial: a }[k], n = perm.indexOf(i) + 1; let q;
    if (k === 'kreis') {
      const [cx, cy] = pol(x, y, 60, t), [ex, ey] = pol(x, y, 108, a + 128 * dir);
      s += `<path d="M${x} ${y}Q${cx} ${cy} ${ex} ${ey}" fill="none" stroke="${C.blau}" stroke-width="2.4"/>`; q = pol(x, y, 122, a + 130 * dir);
    } else { s += arr(x, y, ...pol(x, y, 96, w), C.blau, 2.4); q = pol(x, y, 111, w); }
    s += txt(q[0], q[1] + 6, n, C.blau, 'middle', 18, 'font-weight="700"');
  });
  return svg(410, 410, s + dot(x, y, 9, C.pos), 'Kugel am Faden von oben mit vier möglichen Bahnen');
}
function figOrbit() {
  const M = [150, 150];
  return svg(340, 300, `<circle cx="150" cy="150" r="118" fill="none" stroke="${C.grau}" stroke-dasharray="5 4" stroke-width="1.5"/><circle cx="150" cy="150" r="62" fill="#d7e6ee" stroke="${C.blau}" stroke-width="1.6"/>` + dot(...M, 3)
    + arr(150, 150, ...pol(...M, 62, 215), C.grau, 1.6) + lab(...pol(...M, 40, 238), 'R') + arr(150, 150, ...pol(...M, 118, 35), C.grau, 1.6) + lab(...pol(150, 162, 84, 50), 'r')
    + mass(...pol(...M, 62, 270), ...pol(...M, 118, 270)) + lab(164, 246, 'h')
    + ((p) => arr(...p, ...pol(...p, 62, 125), C.v) + lab(...((q) => [q[0] + 18, q[1]])(pol(...p, 56, 125)), 'v', '', C.v, true) + arr(...p, ...pol(...p, 44, 215), C.F) + lab(...((q) => [q[0] + 10, q[1] + 26])(pol(...p, 36, 215)), 'F', 'G', C.F, true) + dot(...p, 7))(pol(...M, 118, 35)), 'Satellit auf Kreisbahn: Radius R, Höhe h, Bahnradius r');
}
function figPunkt() {
  return svg(460, 130, line(60, 60, 400, 60, C.hell, 1.5, '5 4') + `<circle cx="60" cy="60" r="32" fill="#d7e6ee" stroke="${C.blau}"/><circle cx="400" cy="60" r="13" fill="#e3e7ea" stroke="#8496a1"/>` + txt(60, 65, 'Erde', C.ink) + txt(400, 94, 'Mond', C.ink) + dot(330, 60, 5) + lab(330, 46, 'P')
    + arr(326, 60, 290, 60, C.F, 2.4) + arr(334, 60, 370, 60, C.F, 2.4) + mass(60, 112, 330, 112) + lab(195, 106, 'x') + mass(330, 112, 400, 112) + txt(365, 106, 'd − x', C.ink, 'middle', 15), 'Punkt P zwischen Erde und Mond');
}
/* ---------- Ellipse ---------- */
function figEllipse(ep, o = {}) {
  const a = 160, b = a * Math.sqrt(1 - ep * ep), e = a * ep, X = 210, Y = o.Y || 150;
  let s = `<ellipse cx="${X}" cy="${Y}" rx="${a}" ry="${b}" fill="${o.fill || 'none'}" stroke="${C.ink}" stroke-width="2"/>`;
  if (o.nr) {
    const n = (x, y, i) => `<circle cx="${x}" cy="${y}" r="12" fill="${C.blau}"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff" style="stroke:none">${i}</text>`, p = o.nr;
    s += line(X - a, Y, X + a, Y, C.grau) + line(X, Y, X, Y - b, C.grau) + rw(X, Y, 90, 15) + dot(X, Y, 3) + dot(X - e, Y, 8, '#e8a400') + dot(X + e, Y, 3.5) + dot(X - a, Y, 5) + dot(X + a, Y, 5);
    s += mass(X, Y + 18, X + a, Y + 18) + mass(X - e, Y + 18, X, Y + 18);
    const q = { aphel: [X + a + 22, Y], perihel: [X - a - 22, Y], a: [X + a / 2, Y + 36], b: [X + 17, Y - b / 2], e: [X - e / 2, Y + 36], F: [X + e, Y - 22] };
    Object.keys(q).forEach(k => s += n(...q[k], p.indexOf(k) + 1));
    s += txt(X - e, Y - 15, 'Sonne', C.ink);
  }
  if (o.punkte) {
    s += dot(X - e, Y, 9, '#e8a400') + txt(X - e, Y - 15, 'Sonne', C.ink);
    o.punkte.forEach(([n, w]) => { const x = X + a * Math.cos(rad(w)), y = Y - b * Math.sin(rad(w)); s += dot(x, y, 6, C.blau) + txt(X + (a + 18) * Math.cos(rad(w)), Y - (b + 18) * Math.sin(rad(w)) + 6, n, C.blau, 'middle', 18, 'font-weight="700"'); });
  }
  return svg(420, Y * 2, s, 'Ellipsenbahn');
}
/* ---------- Energie ---------- */
function figProfil(h0, h2, o = {}) {
  const k = 22, B = 230, y0 = B - h0 * k, y2 = B - h2 * k;
  const wag = (x, y, w) => `<g transform="translate(${x} ${y}) rotate(${w})"><path d="M-24 -30h48l-6 20h-36z" fill="#c9d4da" stroke="#51616c" stroke-width="1.6"/><circle cx="-12" cy="-6" r="6" fill="#51616c"/><circle cx="12" cy="-6" r="6" fill="#51616c"/></g>`;
  const sl = deg(Math.atan2(B - y0, 170));
  return svg(600, 262, `<path d="M40 ${y0 - 24}L80 ${y0} L230 ${B - (B - y0) * .06}Q245 ${B} 265 ${B}L345 ${B}Q365 ${B} 385 ${(B + y2) / 2}T430 ${y2}L590 ${y2}" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>`
    + line(20, B, 590, B, C.grau, 1.2, '4 4') + wag(84, y0 + 1, Math.atan2(B - y0, 160) * 180 / Math.PI) + wag(305, B, 0) + wag(505, y2, 0)
    + mass(50, y0 + 2, 50, B) + lab(68, (y0 + B) / 2 + 18, 'h', '0') + mass(560, y2 + 1, 560, B) + lab(544, (y2 + B) / 2 + 6, 'h', '2')
    + txt(84, y0 - 44, 'A', C.ink, 'middle', 18, 'font-weight="700"') + txt(305, B - 62, 'B', C.ink, 'middle', 18, 'font-weight="700"') + txt(505, y2 - 62, 'C', C.ink, 'middle', 18, 'font-weight="700"')
    + txt(305, B - 42, o.v1 || 'v₁ = ?', C.v, 'middle', 15) + txt(505, y2 - 42, o.v2 || 'v₂ = ?', C.v, 'middle', 15) + (o.v0 ? txt(130, y0 - 30, o.v0, C.v, 'start', 15) : ''), 'Wagen auf einer Bahn: Start A oben, B im Tal, C auf der Anhöhe');
}
