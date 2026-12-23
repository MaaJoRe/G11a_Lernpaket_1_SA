const IDX = Object.fromEntries(TASKS.map(t => [t.id, t]));
/* Status je Aufgabe: 1 = begonnen, 2 = Lösung angesehen, 3 = selbst gelöst */
let S = { t: {}, p: [] };
const von = ch => TASKS.filter(t => t.ch === ch), proz = l => Math.round(100 * l.filter(t => S.t[t.id] === 3).length / l.length);
function speichern() { const p = proz(TASKS); LMS.save(S, p, p >= CONFIG.completeAt, Object.keys(KAP).map(k => ({ id: KAP[k].replace(/\W+/g, '_'), p: proz(von(k)) })).concat(S.p.length ? [{ id: 'Probe_Schulaufgabe_bestes_Ergebnis', p: Math.max(...S.p) }] : [])); }
function setz(id, v) { if ((S.t[id] || 0) < v) S.t[id] = v; speichern(); leiste(); }
const $ = s => document.querySelector(s), main = () => $('main');
const SEITEN = [['start', 'Übersicht'], ['K', 'Kreisbewegung'], ['G', 'Gravitation'], ['W', 'Weltbilder, Kepler'], ['B', 'Grundwissen'], ['probe', 'Probe-Schulaufgabe']];
let ort = 'start', probeAktiv = false;
function leiste() {
  $('#nav').replaceChildren(...SEITEN.map(([k, n]) => el('button', { 'aria-current': k === ort ? 'page' : null, onclick: () => geh(k) }, n, KAP[k] ? el('span', { class: 'p' }, ' ' + von(k).filter(t => S.t[t.id] === 3).length + '/' + von(k).length) : null)));
}
function geh(k, tab, aufg) {
  if (probeAktiv && k !== 'probe') { frage('Die Probe-Schulaufgabe läuft noch. Wenn Sie die Seite wechseln, gehen Ihre Eingaben verloren.', 'Trotzdem wechseln', () => { probeAktiv = false; geh(k, tab, aufg); }); return; }
  if (probeAktiv && k === 'probe') return;
  ort = k; leiste(); const m = main(); m.replaceChildren();
  if (k === 'start') start(m); else if (k === 'probe') probe(m); else kapitel(m, k, tab || 'wissen', aufg);
  window.scrollTo(0, 0);
}
function frage(text, ja, f) { const d = el('dialog', { class: 'frage' }, el('p', {}, text), el('div', { class: 'reihe' }, el('button', { class: 'btn', onclick: () => { d.close(); f(); } }, ja), el('button', { class: 'btn leise', onclick: () => d.close() }, 'Abbrechen'))); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); }
const balken = p => el('div', { class: 'balken', role: 'img', 'aria-label': p + ' Prozent gelöst' }, el('i', { style: `width:${p}%` }));
const chip = (id, f) => el('button', { class: 'chip s' + (S.t[id] || 0), onclick: f, title: IDX[id].t }, id);

function start(m) {
  const g = proz(TASKS), n = TASKS.filter(t => S.t[t.id] === 3).length;
  m.append(el('h1', {}, 'Vorbereitung auf die Physikschulaufgabe'), el('p', { class: 'lead' }, 'Hier üben Sie alles, was nach den Weihnachtsferien drankommt: drei Themen aus der 11. Klasse und einen Grundwissensteil.'));
  m.append(el('div', { class: 'themen' }, Object.keys(KAP).map(k => { const l = von(k), x = l.filter(t => S.t[t.id] === 3).length; return el('section', { class: 'thema' }, el('div', {}, el('h2', {}, KAP[k]), el('p', {}, { K: 'Grundgrößen, Zentripetalkraft, Kurvenneigung', G: 'Gravitationsgesetz, Satelliten, Masse des Zentralkörpers', W: 'Vom geozentrischen zum heliozentrischen Weltbild, Kepler’sche Gesetze, Ellipse', B: 'Lorentzkraft, Energieerhaltung' }[k])), el('div', { class: 'stand' }, balken(proz(l)), el('span', {}, `${x} von ${l.length} gelöst`)), el('div', { class: 'reihe' }, el('button', { class: 'btn leise', onclick: () => geh(k, 'wissen') }, 'Kompaktwissen'), el('button', { class: 'btn', onclick: () => geh(k, 'ueben') }, 'Aufgaben'))); }),
    el('section', { class: 'thema' }, el('div', {}, el('h2', {}, 'Probe-Schulaufgabe'), el('p', {}, `${CONFIG.probe.length} Aufgaben, ${CONFIG.examMinutes} Minuten, ohne Tipps. Jedes Mal neu zusammengestellt.`)), el('div', { class: 'stand' }, el('span', {}, S.p.length ? `Bestes Ergebnis: ${Math.max(...S.p)} %` : 'Noch nicht bearbeitet')), el('div', { class: 'reihe' }, el('button', { class: 'btn', onclick: () => geh('probe') }, 'Zur Probe-Schulaufgabe')))));
  m.append(el('section', { class: 'hinweise' }, el('h2', {}, 'So arbeiten Sie hier'), el('ul', { html: [
    'Rechnen Sie auf Papier, mit Ansatz und Einheiten wie in der Schulaufgabe. Hier geben Sie nur das Ergebnis ein.',
    'Dezimalzahlen mit Komma, Zehnerpotenzen als <kbd>5,97e24</kbd> oder <kbd>5,97*10^24</kbd>. Kleine Rundungsabweichungen werden akzeptiert.',
    'Tipps dürfen Sie jederzeit öffnen. Wenn Sie die Lösung ansehen, zählt die Aufgabe erst, wenn Sie sie in einer neuen Runde selbst lösen.',
    'Bei den meisten Aufgaben bekommen Sie mit „Neue Variante“ andere Zahlen oder Skizzen.',
    'Die Stufen I bis III zeigen den Anspruch: I wiedergeben, II anwenden, III übertragen und begründen.'].map(s => '<li>' + s + '</li>').join('') }), el('p', {}, `Gesamtfortschritt: ${n} von ${TASKS.length} Aufgaben gelöst (${g} %). ` + (LMS.online ? 'Ihr Stand wird auf der Lernplattform gespeichert.' : 'Ohne Lernplattform wird Ihr Stand nur in diesem Browser gespeichert.'))));
}

function kapitel(m, k, tab, aufg) {
  const W = WISSEN[k], box = el('div');
  const tabs = el('div', { class: 'tabs' }, [['wissen', 'Kompaktwissen'], ['ueben', 'Aufgaben']].map(([t, n]) => el('button', { 'aria-pressed': t === tab, onclick: () => geh(k, t) }, n)));
  m.append(el('h1', {}, KAP[k]), tabs, box);
  if (tab === 'wissen') {
    box.append(el('p', { class: 'lead' }, W.intro), el('section', { class: 'skills' }, el('h3', {}, 'Das wird typischerweise verlangt'), el('ul', {}, W.skills.map(([s, ids]) => el('li', {}, el('span', {}, s), el('span', { class: 'chips' }, ids.map(id => chip(id, () => geh(IDX[id].ch, 'ueben', id)))))))));
    W.teile.forEach(t => box.append(t.sim ? SIMS[t.sim]() : el('section', { class: 'text', html: tx(t) })));
    box.append(el('p', {}, el('button', { class: 'btn', onclick: () => geh(k, 'ueben') }, 'Weiter zu den Aufgaben')));
  } else {
    const l = von(k); let akt = aufg || (l.find(t => S.t[t.id] !== 3) || l[0]).id;
    const ch = el('nav', { class: 'chips gross', 'aria-label': 'Aufgaben' }), feld = el('div');
    const chips = () => ch.replaceChildren(...l.map(t => { const c = chip(t.id, () => { akt = t.id; chips(); feld.replaceChildren(aufgabe(t, chips, weiter)); }); if (t.id === akt) c.setAttribute('aria-current', 'true'); return c; }));
    const weiter = () => { const i = l.findIndex(t => t.id === akt); if (i + 1 < l.length) { akt = l[i + 1].id; chips(); feld.replaceChildren(aufgabe(l[i + 1], chips, weiter)); feld.scrollIntoView({ block: 'start' }); } else geh('start'); };
    chips(); feld.append(aufgabe(IDX[akt], chips, weiter));
    box.append(ch, el('p', { class: 'legende' }, el('span', { class: 'chip s3' }), 'gelöst', el('span', { class: 'chip s2' }), 'Lösung angesehen', el('span', { class: 'chip s1' }), 'begonnen'), feld);
  }
}

/* „a) $$…$$“ in eine Zeile setzen */
const loesTx = h => tx(h.replace(/([a-f]\)) \$\$([\s\S]+?)\$\$/g, (m, a, f) => `<span class="gl"><span>${a}</span><span>$$${f}$$</span></span>`));
const STUFE = { 1: 'Stufe I', 2: 'Stufe II', 3: 'Stufe III' };
/* Baut Text, Bild und Teilaufgaben; gemeinsam für Übung und Probe */
function rumpf(t, p) {
  const ps = t.parts(p), objs = ps.map(q => PART[q.typ](q));
  const txt = t.text(p), node = el('div', {}, txt ? el('p', { class: 'angabe', html: tx(txt) }) : null, t.fig ? el('div', { class: 'bild', html: t.fig(p) }) : null,
    ps.map((q, i) => el('section', { class: 'teil' }, q.q ? el('p', { class: 'frageZ', html: (ps.length > 1 ? `<b>${'abcdef'[i]})</b> ` : '') + tx(q.q) + ` <span class="be">${q.be} BE</span>` }) : null, objs[i].el)));
  return { ps, objs, node };
}
function aufgabe(t, upd, weiter) {
  const art = el('article', { class: 'aufgabe' }); let vorher = '';
  const variabel = JSON.stringify(t.gen(a => a[0])) !== '{}';
  const neu = erst => {
    let p, n = 0; do p = t.gen(erst && S.t[t.id] !== 2 ? a => a[0] : rnd); while (JSON.stringify(p) === vorher && variabel && n++ < 30); vorher = JSON.stringify(p);
    const { ps, objs, node } = rumpf(t, p), tipps = t.tipps(p), st = el('p', { class: 'status', 'aria-live': 'polite' }), tbox = el('div', { class: 'tipps' }), lbox = el('div'); let nt = 0, fertig = false;
    const loes = () => { const h = t.lsg(p); if (h && !lbox.firstChild) lbox.append(el('section', { class: 'loesung', html: '<h3>Lösung</h3>' + loesTx(h) })); };
    const ende = () => { bPr.hidden = bT.hidden = bL.hidden = true; bN.hidden = bW.hidden = false; };
    const bPr = el('button', { class: 'btn', onclick: () => {
      const offen = objs.filter(o => !o.beantwortet()).length; if (offen === objs.length) { st.textContent = objs.some(o => o.self) ? 'Bearbeiten Sie zuerst eine Teilaufgabe. Textantworten brauchen mindestens einen ganzen Satz.' : 'Bearbeiten Sie zuerst eine Teilaufgabe vollständig.'; return; }
      const r = objs.map(o => o.beantwortet() ? o.pruefe() : (o.pruefe(), 0)), gut = r.filter(x => x === 1).length;
      setz(t.id, 1);
      if (gut === objs.length) { fertig = true; setz(t.id, 3); objs.forEach(o => o.sperre()); st.innerHTML = '<b class="gut">' + (objs.every(o => o.self) ? 'Bearbeitet. Vergleichen Sie mit der Musterlösung.' : 'Aufgabe gelöst.') + '</b>'; loes(); ende(); }
      else st.textContent = objs.length > 1 ? `${gut} von ${objs.length} Teilaufgaben richtig.` + (offen ? ' Es fehlen noch Antworten.' : ' Verbessern Sie und prüfen Sie noch einmal.') : 'Verbessern Sie und prüfen Sie noch einmal.';
      upd();
    } }, 'Prüfen');
    const bT = el('button', { class: 'btn leise', onclick: () => { tbox.append(el('p', { html: `<b>Tipp ${nt + 1}:</b> ` + tx(tipps[nt]) })); nt++; if (nt === tipps.length) bT.disabled = true; bT.textContent = nt === tipps.length ? 'Alle Tipps geöffnet' : `Tipp ${nt + 1} von ${tipps.length}`; } }, `Tipp 1 von ${tipps.length}`);
    const bL = el('button', { class: 'btn leise', onclick: () => { if ((S.t[t.id] || 0) < 3) { S.t[t.id] = 2; speichern(); } objs.forEach(o => { o.sperre(true); }); loes(); ende(); st.textContent = (S.t[t.id] || 0) === 3 ? '' : 'Lösen Sie die Aufgabe jetzt noch einmal selbst, dann zählt sie.'; upd(); } }, 'Lösung zeigen');
    const bN = el('button', { class: 'btn leise', hidden: true, onclick: () => { neu(false); art.scrollIntoView({ block: 'start' }); } }, variabel ? 'Neue Variante' : 'Noch einmal');
    const bW = el('button', { class: 'btn', hidden: true, onclick: weiter }, 'Weiter');
    art.replaceChildren(el('header', {}, el('h2', {}, `${t.id} ${t.t}`), el('span', { class: 'stufe' }, `${STUFE[t.afb]}, ${ps.reduce((a, q) => a + q.be, 0)} BE`)), node, tbox, el('div', { class: 'reihe' }, bPr, bT, bL, bW, bN), st, lbox);
  };
  neu(true); return art;
}

/* ---------- Probe-Schulaufgabe ---------- */
const halb = x => Math.round(x * 2) / 2, de = x => String(x).replace('.', ',');
function probe(m) {
  const wahl = CONFIG.probe.map(z => ({ teil: z.teil, t: IDX[rnd(z.aus)] }));
  const start0 = el('div', {}, el('p', { class: 'lead' }, `Legen Sie Papier, Taschenrechner und Formelsammlung bereit. Richtzeit: ${CONFIG.examMinutes} Minuten.`), el('ul', {}, ['Es gibt keine Tipps und keine Rückmeldung, bis Sie abgeben.', 'Die Zeit läuft nur zur Orientierung mit. Sie können auch länger arbeiten.', 'Eingaben gehen verloren, wenn Sie das Fenster schließen. Das Ergebnis wird nach dem Abgeben gespeichert.', 'Die Zusammenstellung zeigt typische Aufgaben. Die echte Schulaufgabe kann anders aussehen.'].map(s => el('li', {}, s))), S.p.length ? el('p', {}, 'Bisherige Ergebnisse: ' + S.p.map(x => x + ' %').join(', ')) : null, el('button', { class: 'btn', onclick: los }, 'Beginnen'));
  m.append(el('h1', {}, 'Probe-Schulaufgabe'), start0);
  function los() {
    probeAktiv = true; const t0 = Date.now(), uhr = el('span', { class: 'uhr' }), box = el('div'); start0.replaceWith(box);
    const tick = () => { const s = Math.floor((Date.now() - t0) / 1000); uhr.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} von ${CONFIG.examMinutes}:00 min`; uhr.classList.toggle('drueber', s > CONFIG.examMinutes * 60); }; tick(); const iv = setInterval(() => { if (!uhr.isConnected) return clearInterval(iv); tick(); }, 1000);
    const A = wahl.map((w, i) => { const p = w.t.gen(rnd), r = rumpf(w.t, p), be = r.ps.reduce((a, q) => a + q.be, 0), kopf = el('span', { class: 'stufe' }, `${be} BE`), aus = el('div'); return { ...w, p, ...r, be, kopf, aus, art: el('article', { class: 'aufgabe' }, el('header', {}, el('h2', {}, `${i + 1}. ${w.t.t}`), kopf), r.node, aus) }; });
    const ges = A.reduce((a, x) => a + x.be, 0), erg = el('section', { class: 'ergebnis', hidden: true, 'aria-live': 'polite' });
    const ab = el('button', { class: 'btn', onclick: () => { const o = A.reduce((n, a) => n + a.objs.filter(x => !x.beantwortet()).length, 0); o ? frage(`${o === 1 ? 'Eine Teilaufgabe ist' : o + ' Teilaufgaben sind'} noch nicht vollständig bearbeitet. Trotzdem abgeben?`, 'Abgeben', fertig) : fertig(); } }, 'Abgeben');
    box.append(el('div', { class: 'examkopf' }, el('span', {}, `${A.length} Aufgaben, ${ges} BE`), uhr), erg, ...A.map(a => a.art), el('div', { class: 'reihe' }, ab));
    let slot = -1;
    function fertig() {
      probeAktiv = false; clearInterval(iv); ab.remove();
      A.forEach(a => {
        a.pkt = a.objs.map((o, i) => {
          const q = a.ps[i]; o.zeig = true; const x = o.pruefe(); o.sperre(q.typ === 'mc'); const v = { be: q.be, p: 0 };
          if (o.self) { v.p = 0; o.box.forEach(b => b.addEventListener('change', () => { v.p = halb(q.be * o.anteil()); summe(); })); }
          else v.p = halb(q.be * x);
          if (!o.beantwortet() && !o.self) o.el.append(el('p', { class: 'fb' }, 'Nicht (vollständig) bearbeitet.'));
          if (q.typ === 'num' && x < 1 && q.be >= 2) { const teil = Math.floor(q.be / 2), c = el('input', { type: 'checkbox', onchange: () => { v.p = c.checked ? teil : 0; summe(); } }); o.el.append(el('div', { class: 'wahl' }, el('label', {}, c, el('span', {}, `Ansatz und Umformung auf meinem Papier stimmen mit der Lösung überein (${teil} BE)`)))); }
          return v;
        });
        const h = a.t.lsg(a.p); if (h) a.aus.append(el('section', { class: 'loesung', html: '<h3>Lösung</h3>' + loesTx(h) }));
      });
      erg.hidden = false; summe(); window.scrollTo(0, 0);
    }
    function summe() {
      let g = 0; const T = {}; A.forEach(a => { const s = a.pkt.reduce((x, v) => x + v.p, 0); g += s; a.kopf.textContent = `${de(s)} von ${a.be} BE`; const k = T[a.teil] = T[a.teil] || { s: 0, b: 0, ch: a.t.ch }; k.s += s; k.b += a.be; });
      const pr = Math.round(100 * g / ges); if (slot < 0) { S.p.push(pr); S.p = S.p.slice(-8); slot = S.p.length - 1; } else S.p[slot] = pr; speichern();
      erg.replaceChildren(el('h2', {}, `Ergebnis: ${de(g)} von ${ges} BE (${pr} %)`), el('table', { class: 'regel' }, el('tbody', {}, Object.entries(T).map(([n, k]) => el('tr', {}, el('td', {}, n), el('td', {}, `${de(k.s)} von ${k.b} BE`), el('td', {}, k.s / k.b < .75 ? el('button', { class: 'btn leise', onclick: () => geh(k.ch, 'ueben') }, 'Weiter üben') : 'sicher'))))),
        el('p', {}, 'Gehen Sie die Aufgaben unten durch. Textantworten und Teilpunkte für den richtigen Ansatz bewerten Sie selbst, das Ergebnis passt sich an.'), el('button', { class: 'btn leise', onclick: () => geh('probe') }, 'Neue Probe-Schulaufgabe'));
    }
  }
}
window.addEventListener('DOMContentLoaded', () => {
  LMS.init(); const x = LMS.load(); S = { t: x.t || {}, p: x.p || [] };
  const d = $('#formeln'); d.querySelector('div').innerHTML = tx(FORMELN); $('#bF').onclick = () => d.open ? d.close() : d.show(); d.querySelector('button').onclick = () => d.close();
  geh('start');
});
