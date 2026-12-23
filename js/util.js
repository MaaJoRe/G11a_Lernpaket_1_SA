const R = String.raw;
const g0 = 9.81, GK = 6.674e-11, AE = 1.496e11, rad = x => x * Math.PI / 180, deg = x => x * 180 / Math.PI;
const D = {
  erde: { n: 'Erde', M: 5.97e24, R: 6.37e6 }, mond: { n: 'Mond', M: 7.35e22, R: 1.74e6 },
  sonne: { n: 'Sonne', M: 1.99e30 }
};
/* Zahl -> TeX in deutscher Schreibweise */
function tz(s) { return s.replace('.', '{,}'); }
function num(x, s = 3) {
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-2) {
    let [m, e] = x.toExponential(s - 1).split('e');
    return tz(m) + R`\cdot 10^{` + Number(e) + '}';
  }
  const p = x.toPrecision(s);
  return p.includes('e') ? String(Math.round(Number(p))) : tz(p);
}
const fx = (x, n = 0) => tz(x.toFixed(n));
const MAC = {
  '\\E': '\\,\\mathrm{#1}', '\\ms': '\\,\\tfrac{\\mathrm{m}}{\\mathrm{s}}', '\\mss': '\\,\\tfrac{\\mathrm{m}}{\\mathrm{s}^2}',
  '\\kmh': '\\,\\tfrac{\\mathrm{km}}{\\mathrm{h}}', '\\kms': '\\,\\tfrac{\\mathrm{km}}{\\mathrm{s}}', '\\Gk': '6{,}674\\cdot10^{-11}\\,\\tfrac{\\mathrm{m}^3}{\\mathrm{kg\\,s}^2}',
  '\\rp': 'r_\\mathrm{P}', '\\ra': 'r_\\mathrm{A}', '\\FZ': 'F_\\mathrm{Z}', '\\FG': 'F_\\mathrm{G}', '\\FL': 'F_\\mathrm{L}', '\\FN': 'F_\\mathrm{N}'
};
/* Text mit $...$ / $$...$$ -> HTML */
function tx(s) {
  return String(s).replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (m, d, i) =>
    katex.renderToString(d || i, { displayMode: !!d, macros: { ...MAC }, throwOnError: !!window.__STRICT, strict: false }));
}
/* Eingabe -> Zahl: 7,67e3 | 7,67*10^3 | 7,67·10³ | 1 234,5 */
function parse(s) {
  s = String(s).trim().replace(/[\s\u00a0\u202f]/g, '').replace(/[−–]/g, '-');
  if (!s) return null;
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g, m => '^' + [...m].map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'.indexOf(c)).map(i => i === 10 ? '-' : i).join(''));
  if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.');
  s = s.replace(/(\*|·|×|x|⋅)?10\^\(?([+-]?\d+)\)?$/i, (m, o, e, off) => (off === 0 ? '1' : '') + 'e' + e).replace(/E/, 'e');
  return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/.test(s) ? Number(s) : NaN;
}
function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs) {
    if (k === 'html') e.innerHTML = attrs[k];
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), attrs[k]);
    else if (k.startsWith('aria-') && typeof attrs[k] === 'boolean') e.setAttribute(k, attrs[k]);
    else if (attrs[k] === true) e.setAttribute(k, '');
    else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k]);
  }
  kids.flat().forEach(k => k != null && k !== false && e.append(k));
  return e;
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
