/* Aufgabenteile: jede Funktion liefert {el, beantwortet(), pruefe() -> Anteil 0..1, sperre()} */
const ok = (b, t) => `<span class="${b ? 'gut' : 'schlecht'}">${b ? 'Richtig.' : 'Noch nicht richtig.'}</span> ${t ? tx(t) : ''}`;
let uid = 0;
const PART = {
  num(q) {
    const id = 'n' + (++uid), inp = el('input', { type: 'text', id, inputmode: 'text', autocomplete: 'off', spellcheck: 'false' }), vor = el('span', { class: 'vorschau' }), fb = el('p', { class: 'fb', 'aria-live': 'polite' });
    inp.addEventListener('input', () => { const x = parse(inp.value); vor.innerHTML = x === null ? '' : Number.isNaN(x) ? 'nicht lesbar, z. B. 5,97e24 oder 5,97*10^24' : /e|\^|[⁰-⁹²³¹]/i.test(inp.value) ? 'gelesen als ' + tx('$' + num(x, Math.min(6, Math.max(2, inp.value.replace(/[eE*·x×].*/, '').replace(/\D/g, '').length))) + '$') : ''; inp.classList.remove('ok', 'nok'); });
    const box = el('div', { class: 'zahl' }, el('label', { for: id, html: tx(`$${q.sy}=$`) }), inp, el('span', { class: 'einheit', html: q.unit ? tx('$' + q.unit + '$') : '' }), vor);
    return { el: el('div', {}, box, fb), beantwortet: () => parse(inp.value) !== null,
      pruefe() {
        const x = parse(inp.value), v = q.val, tol = q.tol || CONFIG.toleranz; let m = '';
        const r = x !== null && Math.abs(x / v - 1) <= tol + 1e-9;
        if (!r && x !== null) {
          const f = (q.fallen || []).find(f => Math.abs(x / f[0] - 1) < .012), L = Math.log10(Math.abs(x / v));
          if (Number.isNaN(x)) m = 'Die Eingabe ist keine lesbare Zahl.';
          else if (f) m = f[1];
          else if (x < 0) m = 'Das Ergebnis muss positiv sein.';
          else if (q.grad && Math.abs(x / rad(v) - 1) < .02) m = 'Ihr Taschenrechner steht auf RAD. Stellen Sie auf DEG um.';
          else if (Math.abs(L) > .9 && Math.abs(L - Math.round(L)) < .008) m = 'Die Ziffern stimmen, aber die Zehnerpotenz nicht. Prüfen Sie die Einheiten.';
          else if (Math.abs(x / v - 1) < .1) m = 'Knapp daneben. Runden Sie Zwischenergebnisse nicht zu früh und prüfen Sie die eingesetzten Werte.';
          else m = x > v ? 'Ihr Wert ist zu groß.' : 'Ihr Wert ist zu klein.';
        }
        fb.innerHTML = x === null ? '' : ok(r, m); inp.classList.toggle('ok', r); inp.classList.toggle('nok', x !== null && !r); return r ? 1 : 0;
      }, sperre() { inp.disabled = true; } };
  },
  mc(q) {
    const n = 'm' + (++uid), o = q.fest ? q.opts : shuffle(q.opts), fb = el('p', { class: 'fb', 'aria-live': 'polite' });
    const ins = o.map((x, i) => el('input', { type: 'radio', name: n, value: i, onchange: () => { fb.innerHTML = ''; } }));
    const g = el('div', { class: 'wahl' + (q.fest ? ' kurz' : ''), role: 'radiogroup' }, o.map((x, i) => el('label', {}, ins[i], el('span', { html: tx(x[0]) }))));
    const w = () => ins.findIndex(i => i.checked);
    return { el: el('div', {}, g, fb), beantwortet: () => w() >= 0, pruefe() { const i = w(), r = i >= 0 && !!o[i][1]; fb.innerHTML = i < 0 ? '' : ok(r); return r ? 1 : 0; }, sperre(z) { ins.forEach((x, i) => { x.disabled = true; if (z && o[i][1]) x.parentNode.classList.add('loes'); }); } };
  },
  tf(q) {
    const rows = q.rows.map(([s, r, why]) => {
      const n = 'f' + (++uid), a = [1, 0].map(v => el('input', { type: 'radio', name: n, value: v, onchange: () => { w.innerHTML = ''; z.classList.remove('ok', 'nok'); } })), w = el('div', { class: 'warum', 'aria-live': 'polite' });
      const z = el('div', { class: 'zeile' }, el('div', { html: tx(s) }), el('div', { class: 'wf', role: 'radiogroup' }, el('label', {}, a[0], el('span', {}, 'wahr')), el('label', {}, a[1], el('span', {}, 'falsch'))), w);
      return { z, r, why, w, a, get v() { const c = a.find(x => x.checked); return c ? +c.value : null; } };
    });
    return { el: el('div', { class: 'tabelle' }, rows.map(r => r.z)), beantwortet: () => rows.every(r => r.v !== null),
      pruefe() { let n = 0; rows.forEach(r => { if (r.v === null) return; const g = r.v === r.r; n += g; r.z.classList.toggle('ok', g); r.z.classList.toggle('nok', !g); r.w.innerHTML = ok(g, g || this.zeig ? r.why : ''); }); return n / rows.length; },
      sperre(z) { rows.forEach(r => { r.a.forEach(a => a.disabled = true); if (z) r.w.innerHTML = `<b>${r.r ? 'Wahr.' : 'Falsch.'}</b> ` + tx(r.why); }); } };
  },
  match(q) {
    const items = q.fest ? q.rows : shuffle(q.rows), plain = !q.cats.some(c => c.includes('$'));
    const rows = items.map(([s, r]) => {
      const fb = el('span', { class: 'mini', 'aria-live': 'polite' }); let ctl, get, dis;
      if (plain) { const id = 's' + (++uid); ctl = el('select', { id, 'aria-label': 'Zuordnung', onchange: () => { z.classList.remove('ok', 'nok'); fb.textContent = ''; } }, el('option', { value: '' }, 'bitte wählen'), q.cats.map((c, i) => el('option', { value: i }, c))); get = () => ctl.value === '' ? null : +ctl.value; dis = () => ctl.disabled = true; }
      else { const n = 'p' + (++uid), a = q.cats.map((c, i) => el('input', { type: 'radio', name: n, value: i, onchange: () => { z.classList.remove('ok', 'nok'); fb.textContent = ''; } })); ctl = el('div', { class: 'wf', role: 'radiogroup' }, a.map((x, i) => el('label', {}, x, el('span', { html: tx(q.cats[i]) })))); get = () => { const c = a.find(x => x.checked); return c ? +c.value : null; }; dis = () => a.forEach(x => x.disabled = true); }
      const z = el('div', { class: 'zeile' + (plain ? '' : ' breit') }, el('div', { html: tx(s) }), el('div', { class: 'ctl' }, ctl, fb));
      return { z, r, get, dis, fb };
    });
    return { el: el('div', { class: 'tabelle' }, rows.map(r => r.z)), beantwortet: () => rows.every(r => r.get() !== null),
      pruefe() { let n = 0; rows.forEach(r => { const v = r.get(); if (v === null) return; const g = v === r.r; n += g; r.z.classList.toggle('ok', g); r.z.classList.toggle('nok', !g); if (!g && this.zeig) r.fb.innerHTML = 'falsch, richtig wäre: ' + tx(q.cats[r.r]); else r.fb.textContent = g ? 'richtig' : 'falsch'; }); return n / rows.length; },
      sperre(z) { rows.forEach(r => { r.dis(); if (z) r.fb.innerHTML = 'Lösung: ' + tx(q.cats[r.r]); }); } };
  },
  order(q) {
    let o; do o = shuffle(q.items.map((_, i) => i)); while (o.every((x, i) => x === i)); let angefasst = false, zu = false;
    const list = el('ol', { class: 'ordnen' }), fb = el('p', { class: 'fb', 'aria-live': 'polite' });
    const mal = (f, d) => { list.replaceChildren(...o.map((k, i) => el('li', {}, el('span', { class: 'pfeile' }, [[-1, '▲', 'nach oben'], [1, '▼', 'nach unten']].map(([s, t, n]) => el('button', { type: 'button', class: 'pf', 'aria-label': n, disabled: zu || i + s < 0 || i + s >= o.length, onclick: () => { [o[i], o[i + s]] = [o[i + s], o[i]]; angefasst = true; fb.innerHTML = ''; mal(i + s, s); } }, t))), el('div', { html: tx(q.items[k]) })))); if (f != null) { const b = list.children[f].querySelectorAll('button'), t = b[d < 0 ? 0 : 1]; (t.disabled ? b[d < 0 ? 1 : 0] : t).focus(); } };
    mal();
    return { el: el('div', {}, list, fb), beantwortet: () => angefasst,
      pruefe() { const g = o.filter((x, i) => x === i).length; [...list.children].forEach((l, i) => { l.classList.toggle('ok', o[i] === i); l.classList.toggle('nok', o[i] !== i); }); fb.innerHTML = ok(g === o.length, g === o.length ? '' : `${g} von ${o.length} Schritten stehen an der richtigen Stelle.`); return g === o.length ? 1 : g / o.length * .5; },
      sperre(z) { zu = true; if (z) o = q.items.map((_, i) => i); mal(); } };
  },
  lor(q) {
    const G = { NW: '↖', N: '↑', NO: '↗', W: '←', O: '→', SW: '↙', S: '↓', SO: '↘' };
    const cs = q.cases.map((c, i) => {
      const soll = lorentz(c); let w = null, zu = false; const fig = el('div', { class: 'lfig' }), fb = el('p', { class: 'mini', 'aria-live': 'polite' }), btn = {};
      const gr = c.geg === 'v' ? R`\vec F_\mathrm{L}` : R`\vec v`;
      const mal = () => { fig.innerHTML = figLorentz(c, w); for (const k in btn) btn[k].setAttribute('aria-pressed', k === w); };
      const ic = i => el('span', { html: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.7" style="display:block;margin:auto"><circle cx="11" cy="11" r="8"/>${i ? '<path d="M5.6 5.6l10.8 10.8m0-10.8l-10.8 10.8"/>' : '<circle cx="11" cy="11" r="1.8" fill="currentColor"/>'}</svg>` });
      const b = (k, t, n, cl = '') => btn[k] = el('button', { type: 'button', class: 'ri ' + cl, 'aria-label': n, title: n, onclick: () => { if (zu) return; w = k; fb.textContent = ''; box.classList.remove('ok', 'nok'); mal(); } }, t);
      const pad = el('div', { class: 'pad' }, ['NW', 'N', 'NO', 'out', 'W', '', 'O', 'in', 'SW', 'S', 'SO'].map(k => k ? b(k, k === 'out' ? ic(0) : k === 'in' ? ic(1) : G[k], RN[k], k === 'out' || k === 'in' ? 'ebene' : '') : el('span')), b('none', c.geg === 'v' ? 'keine Kraft' : 'nicht möglich', c.geg === 'v' ? 'keine Lorentzkraft' : 'nicht möglich', 'keine'));
      const box = el('div', { class: 'lor' }, el('div', { class: 'ltitel', html: 'abcdef'[i] + ') ' + tx(`Gesucht: $${gr}$`) }), fig, pad, fb); mal();
      return { box, fb, soll, get w() { return w; }, lock(z) { zu = true; if (z) { w = soll; mal(); } for (const k in btn) btn[k].disabled = true; } };
    });
    return { el: el('div', { class: 'lorgrid n' + cs.length }, cs.map(c => c.box)), beantwortet: () => cs.every(c => c.w),
      pruefe() { let n = 0; cs.forEach(c => { if (!c.w) return; const g = c.w === c.soll; n += g; c.box.classList.toggle('ok', g); c.box.classList.toggle('nok', !g); c.fb.textContent = g ? 'richtig' : this.zeig ? 'falsch, richtig wäre: ' + (c.soll === 'none' ? 'keine Kraft bzw. nicht möglich' : RN[c.soll]) : 'noch nicht richtig'; }); return n / cs.length; },
      sperre(z) { cs.forEach(c => c.lock(z)); } };
  },
  self(q) {
    const ta = el('textarea', { rows: 6, 'aria-label': 'Ihre Antwort', placeholder: 'Schreiben Sie Ihre Antwort in ganzen Sätzen.' }), aus = el('div', { class: 'muster', hidden: true }), box = q.krit.map(() => el('input', { type: 'checkbox' })); let offen = false;
    const zeige = () => { if (offen) return; offen = true; aus.hidden = false; aus.append(el('h5', {}, 'Musterlösung'), el('p', { html: tx(q.muster) }), el('h5', {}, 'Vergleichen Sie: Was enthält Ihre Antwort?'), el('div', { class: 'wahl' }, q.krit.map((k, i) => el('label', {}, box[i], el('span', { html: tx(k) }))))); };
    return { self: true, el: el('div', {}, ta, aus), beantwortet: () => ta.value.trim().length >= 40, box, pruefe() { if (!this.beantwortet()) return 0; zeige(); ta.readOnly = true; return 1; }, anteil: () => box.filter(b => b.checked).length / box.length, sperre() { zeige(); ta.readOnly = true; } };
  }
};
