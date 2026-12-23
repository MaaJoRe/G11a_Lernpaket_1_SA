/* Aufgabenpool. z(liste) liefert beim ersten Aufruf den ersten Eintrag, bei „Neue Werte“ einen zufälligen. */
const TASKS = [];
const T = t => TASKS.push(t);
const rnd = a => a[Math.floor(Math.random() * a.length)];
const KAP = {
  K: 'Kreisbewegung', G: 'Gravitation', W: 'Weltbilder und Kepler', B: 'Grundwissen'
};

/* ================= KREISBEWEGUNG ================= */
T({ id: 'K1', ch: 'K', t: 'Waschmaschine im Schleudergang', afb: 1,
  gen: z => ({ d: z([48, 50, 46]), n: z([1400, 1200, 1600, 1000]) }),
  text: p => R`Die Trommel einer Waschmaschine hat den Durchmesser $${p.d}\E{cm}$ und dreht sich im Schleudergang mit $${p.n}$ Umdrehungen pro Minute. Betrachten Sie ein Wäschestück an der Trommelwand.`,
  parts: p => { const T = 60 / p.n, w = 2 * Math.PI / T, r = p.d / 200, v = w * r; return [
    { q: 'Berechnen Sie die Umlaufdauer $T$.', typ: 'num', sy: 'T', val: T, unit: R`\mathrm{s}`, be: 1, fallen: [[1 / p.n, 'Sie haben mit Minuten gerechnet. Rechnen Sie in Sekunden um.'], [p.n / 60, 'Das ist die Frequenz $f$. Die Umlaufdauer ist $T=\\frac1f$.']] },
    { q: R`Berechnen Sie die Winkelgeschwindigkeit $\omega$.`, typ: 'num', sy: R`\omega`, val: w, unit: R`\frac{1}{\mathrm{s}}`, be: 2, fallen: [[p.n / 60, R`Das ist die Frequenz. Es fehlt der Faktor $2\pi$.`], [2 * Math.PI * p.n, R`Die Drehzahl gilt pro Minute, nicht pro Sekunde.`]] },
    { q: 'Berechnen Sie die Bahngeschwindigkeit $v$ des Wäschestücks.', typ: 'num', sy: 'v', val: v, unit: R`\frac{\mathrm{m}}{\mathrm{s}}`, be: 2, fallen: [[2 * v, 'Gegeben ist der Durchmesser. Für $v$ brauchen Sie den Radius.']] },
    { q: 'Geben Sie an, das Wievielfache der Fallbeschleunigung $g$ die Zentripetalbeschleunigung beträgt.', typ: 'num', sy: R`\frac{a_\mathrm{Z}}{g}`, val: w * w * r / g0, unit: '', be: 2, tol: .04, fallen: [[w * w * r, R`Das ist $a_\mathrm{Z}$ selbst. Teilen Sie noch durch $g$.`], [2 * w * w * r / g0, 'Gegeben ist der Durchmesser, nicht der Radius.']] }]; },
  tipps: p => [R`Wandeln Sie zuerst um: $r=\frac d2$ in Meter und die Drehzahl in Umdrehungen pro Sekunde.`, R`$T=\frac1f$, $\omega=\frac{2\pi}{T}=2\pi f$, $v=\omega r$`, R`$a_\mathrm{Z}=\omega^2 r=\frac{v^2}{r}$`],
  lsg: p => { const f = p.n / 60, w = 2 * Math.PI * f, r = p.d / 200; return R`<p>Gegeben: $r=\frac d2=${num(r)}\E{m}$, $f=\frac{${p.n}}{60\E{s}}=${num(f)}\,\tfrac{1}{\mathrm{s}}$</p>
  <p>a) $$T=\frac1f=${num(1 / f)}\E{s}$$ b) $$\omega=2\pi f=2\pi\cdot${num(f)}\,\tfrac1{\mathrm{s}}=${num(w)}\,\tfrac1{\mathrm{s}}$$ c) $$v=\omega\cdot r=${num(w)}\,\tfrac1{\mathrm{s}}\cdot${num(r)}\E{m}=${num(w * r)}\ms$$
  d) $$a_\mathrm{Z}=\omega^2 r=${num(w * w * r)}\mss,\qquad \frac{a_\mathrm{Z}}{g}=\frac{${num(w * w * r)}}{9{,}81}\approx ${num(w * w * r / g0)}$$</p>`; } });

T({ id: 'K2', ch: 'K', t: 'Zwei Kinder auf der Drehscheibe', afb: 2,
  gen: z => ({ k: z([2, 3]) }),
  text: p => R`Anna und Ben stehen auf einer Drehscheibe, die sich gleichmäßig dreht. Ben ist ${p.k === 2 ? 'doppelt' : 'dreimal'} so weit von der Drehachse entfernt wie Anna. Beide haben die gleiche Masse.`,
  parts: p => { const c = ['gleich groß', `${p.k}-mal so groß`, `${p.k * p.k}-mal so groß`, `${p.k === 2 ? 'halb' : 'ein Drittel'} so groß`]; return [
    { q: 'Vergleichen Sie: Wie groß sind die Größen bei Ben im Vergleich zu Anna?', typ: 'match', be: 5, cats: c, rows: [['Umlaufdauer $T$', 0], [R`Winkelgeschwindigkeit $\omega$`, 0], ['Bahngeschwindigkeit $v$', 1], [R`Zentripetalbeschleunigung $a_\mathrm{Z}$`, 1], [R`Zentripetalkraft $\FZ$`, 1]] },
    { q: 'Anna und Ben stehen nur durch Haftreibung auf der Scheibe. Die Scheibe dreht sich allmählich immer schneller. Wer rutscht zuerst?', typ: 'mc', be: 1, opts: [['Ben', 1], ['Anna', 0], ['beide gleichzeitig', 0]] }]; },
  tipps: () => [R`Die Scheibe ist starr: Beide brauchen für einen Umlauf gleich lang. Was folgt daraus für $\omega$?`, R`Bei gleichem $\omega$ ist $\FZ=m\omega^2 r$ die passende Form. Mit $\FZ=\frac{mv^2}{r}$ müssten Sie beachten, dass sich $v$ ebenfalls ändert.`],
  lsg: p => R`<p>Beide drehen sich mit der Scheibe, also sind $T$ und $\omega$ gleich.</p><p>$v=\omega r$, $a_\mathrm{Z}=\omega^2 r$ und $\FZ=m\omega^2 r$ sind bei gleichem $\omega$ proportional zu $r$, also jeweils $${p.k}$-mal so groß.</p><p>b) Die Haftreibungskraft wirkt als Zentripetalkraft. Ben braucht die größere Zentripetalkraft. Wird die Scheibe schneller, reicht die Haftreibung bei ihm zuerst nicht mehr aus.</p>` });

T({ id: 'K3', ch: 'K', t: 'Der Faden reißt', afb: 1,
  gen: z => ({ a: z([20, 110, 200, 290]), dir: z([1, -1]), perm: shuffle([0, 1, 2, 3]) }),
  text: () => 'Eine Kugel bewegt sich an einem Faden auf einer waagrechten Kreisbahn um $M$ (Ansicht von oben). Der Pfeil im Kreis gibt die Umlaufrichtung an. In der gezeichneten Lage reißt der Faden.',
  fig: p => figFaden(p.a, p.perm, p.dir),
  parts: p => [
    { q: 'Auf welcher Bahn bewegt sich die Kugel unmittelbar danach (von oben gesehen)?', typ: 'mc', be: 1, fest: true, opts: [1, 2, 3, 4].map((n, i) => ['Bahn ' + n, p.perm[i] === 1 ? 1 : 0]) },
    { q: 'Welche Begründung ist physikalisch richtig?', typ: 'mc', be: 1, opts: [['Ohne Zentripetalkraft bewegt sich die Kugel wegen der Trägheit geradlinig in Richtung von $\\vec v$ weiter.', 1], ['Die Zentrifugalkraft zieht die Kugel nach außen, sobald der Faden sie nicht mehr hält.', 0], ['Die Kugel behält ihre Kreisbewegung zunächst bei, weil sie Schwung hat.', 0]] }],
  tipps: () => ['Welche Kraft hat die Kugel bisher auf der Kreisbahn gehalten? Was passiert, wenn sie wegfällt?', 'Erstes Newton’sches Gesetz (Trägheitssatz): Ohne resultierende Kraft bleibt $\\vec v$ in Betrag und Richtung gleich.'],
  lsg: p => R`<p>Richtig ist Bahn ${p.perm.indexOf(1) + 1}: Sie verläuft tangential zum Kreis.</p><p>Der Faden liefert die Zentripetalkraft. Fällt sie weg, wirkt in der waagrechten Ebene keine Kraft mehr. Nach dem Trägheitssatz bewegt sich die Kugel geradlinig mit ihrer momentanen Geschwindigkeit $\vec v$ weiter, und $\vec v$ steht senkrecht auf dem Radius.</p>` });

T({ id: 'K4', ch: 'K', t: 'Wer liefert die Zentripetalkraft?', afb: 1,
  gen: () => ({}),
  text: () => 'Die Zentripetalkraft ist keine eigene Kraftart. In jeder Situation übernimmt eine andere Kraft ihre Rolle.',
  parts: () => [{ q: 'Ordnen Sie jeder Kreisbewegung die Kraft zu, die als Zentripetalkraft wirkt.', typ: 'match', be: 5, cats: ['Gravitationskraft', 'Haftreibungskraft', 'Seilkraft', 'Normalkraft der Wand', 'Lorentzkraft'], rows: [['Satellit um die Erde', 0], ['Auto in einer ebenen Kurve', 1], ['Hammer beim Hammerwurf', 2], ['Wäschestück in der Schleudertrommel', 3], ['Elektron, das senkrecht zu den Feldlinien in ein Magnetfeld fliegt', 4]] },
    { q: 'Beurteilen Sie die Aussagen zu einer gleichförmigen Kreisbewegung.', typ: 'tf', be: 4, rows: [
      ['Der Körper wird beschleunigt, obwohl der Betrag der Geschwindigkeit konstant ist.', 1, 'Die Richtung von $\\vec v$ ändert sich ständig, also gibt es eine Beschleunigung.'],
      ['Die Zentripetalkraft zeigt in Bewegungsrichtung.', 0, 'Sie zeigt zum Kreismittelpunkt und steht senkrecht auf $\\vec v$.'],
      ['Ein ruhender Beobachter neben der Bahn stellt am Körper eine Zentrifugalkraft fest.', 0, 'Die Zentrifugalkraft ist eine Scheinkraft. Sie tritt nur im mitbewegten (beschleunigten) Bezugssystem auf.'],
      ['Die Zentripetalkraft verrichtet am Körper keine Arbeit.', 1, 'Sie steht stets senkrecht zur Bewegungsrichtung, deshalb bleibt die kinetische Energie gleich.']] }],
  tipps: () => ['Fragen Sie jeweils: Welcher Gegenstand oder welches Feld zieht oder drückt den Körper zum Mittelpunkt?', 'Denken Sie an die Dreifingerregel: Die Lorentzkraft steht immer senkrecht zur Geschwindigkeit.'],
  lsg: () => '<p>a) Satellit: Gravitationskraft. Auto: Haftreibungskraft zwischen Reifen und Straße. Hammer: Seilkraft. Wäsche: Normalkraft der Trommelwand. Elektron: Lorentzkraft.</p><p>b) wahr, falsch, falsch, wahr. Die Begründungen stehen nach dem Prüfen unter den Aussagen.</p>' });

T({ id: 'K5', ch: 'K', t: 'Hammerwurf', afb: 1,
  gen: z => { const [m, r, v, wer] = z([[7.26, 1.9, 28, 'der Männer'], [4.0, 1.8, 27, 'der Frauen'], [7.26, 1.8, 25, 'der Männer'], [4.0, 1.7, 24, 'der Frauen']]); return { m, r, v, wer }; },
  text: p => R`Beim Hammerwurf ${p.wer} hat die Kugel die Masse $${fx(p.m, p.m === 4 ? 1 : 2)}\E{kg}$. Kurz vor dem Abwurf bewegt sie sich mit $${p.v}\ms$ auf einem Kreis mit Radius $${fx(p.r, 1)}\E{m}$. Die Gewichtskraft der Kugel wird vernachlässigt.`,
  parts: p => { const F = p.m * p.v ** 2 / p.r; return [
    { q: 'Berechnen Sie den Betrag der Kraft, mit der die Person die Kugel auf der Kreisbahn halten muss.', typ: 'num', sy: R`\FZ`, val: F, unit: R`\mathrm{N}`, be: 2, fallen: [[p.m * p.v / p.r, 'Sie haben $v$ nicht quadriert.'], [F / 2, 'Sie haben vermutlich $\\frac12mv^2$ verwendet. Das ist die kinetische Energie.']] },
    { q: 'Berechnen Sie, wie viele Umdrehungen pro Sekunde die Kugel bei dieser Geschwindigkeit macht.', typ: 'num', sy: 'f', val: p.v / (2 * Math.PI * p.r), unit: R`\mathrm{Hz}`, be: 2, fallen: [[p.v / p.r, R`Das ist die Winkelgeschwindigkeit $\omega$. Es gilt $f=\frac{\omega}{2\pi}$.`], [2 * Math.PI * p.r / p.v, 'Das ist die Umlaufdauer $T$. Gesucht ist $f=\\frac1T$.']] },
    { q: 'Die Geschwindigkeit steigt bei gleichem Radius um 20 %. Um wie viel Prozent steigt die nötige Kraft?', typ: 'num', sy: R`\text{Zunahme}`, val: 44, unit: R`\%`, be: 2, tol: .02, fallen: [[20, R`$\FZ$ ist proportional zu $v^2$, nicht zu $v$.`], [40, R`Nicht verdoppeln, sondern quadrieren: $1{,}2^2$.`], [144, R`Die Kraft steigt <em>auf</em> 144 %. Gefragt ist die Zunahme.`], [1.44, 'Das ist der Faktor. Gefragt ist die Zunahme in Prozent.']] }]; },
  tipps: () => [R`$\FZ=\frac{mv^2}{r}$`, R`Aus $v=\frac{2\pi r}{T}=2\pi r f$ folgt $f$.`, R`c) Bilden Sie das Verhältnis $\frac{(1{,}2\,v)^2}{v^2}$.`],
  lsg: p => R`<p>a) $$\FZ=\frac{mv^2}{r}=\frac{${fx(p.m, 2)}\E{kg}\cdot(${p.v}\ms)^2}{${fx(p.r, 1)}\E{m}}=${num(p.m * p.v ** 2 / p.r)}\E{N}$$
  b) $$f=\frac{v}{2\pi r}=\frac{${p.v}\ms}{2\pi\cdot${fx(p.r, 1)}\E{m}}=${num(p.v / (2 * Math.PI * p.r))}\E{Hz}$$ c) $\FZ\sim v^2$, also Faktor $1{,}2^2=1{,}44$. Die Kraft steigt um 44 %.</p>` });

T({ id: 'K6', ch: 'K', t: 'Auto in der ebenen Kurve', afb: 2,
  gen: z => { const [m, v, r] = z([[1200, 54, 80], [1500, 72, 120], [1000, 36, 35], [1350, 90, 200]]); return { m, v, r }; },
  text: p => R`Ein Auto der Masse $${p.m}\E{kg}$ fährt mit $${p.v}\kmh$ durch eine nicht überhöhte Kurve mit Radius $${p.r}\E{m}$.`,
  parts: p => { const v = p.v / 3.6, F = p.m * v * v / p.r; return [
    { q: 'Welche Kraft wirkt hier als Zentripetalkraft?', typ: 'mc', be: 1, opts: [['die seitliche Haftreibungskraft zwischen Reifen und Straße', 1], ['die Gewichtskraft des Autos', 0], ['die Zentrifugalkraft', 0], ['die Antriebskraft des Motors', 0]] },
    { q: 'Berechnen Sie den Betrag dieser Kraft.', typ: 'num', sy: R`\FZ`, val: F, unit: R`\mathrm{N}`, be: 3, fallen: [[p.m * p.v ** 2 / p.r, R`Rechnen Sie die Geschwindigkeit zuerst in $\frac{\mathrm{m}}{\mathrm{s}}$ um.`], [p.m * v / p.r, 'Sie haben $v$ nicht quadriert.'], [F / 2, 'Sie haben vermutlich $\\frac12mv^2$ verwendet. Das ist die kinetische Energie.']] },
    { q: 'Das Auto fährt doppelt so schnell durch dieselbe Kurve. Mit welchem Faktor ändert sich die nötige Haftreibungskraft?', typ: 'num', sy: R`\text{Faktor}`, val: 4, unit: '', be: 1, tol: .01, fallen: [[2, R`$\FZ$ ist proportional zu $v^2$, nicht zu $v$.`]] },
    { q: 'Auf Glatteis können die Reifen kaum eine seitliche Kraft auf die Straße übertragen. Was passiert, wenn der Fahrer lenkt?', typ: 'mc', be: 2, opts: [['Wegen seiner Trägheit bewegt sich das Auto nahezu geradeaus weiter und rutscht aus der Kurve.', 1], ['Die Zentrifugalkraft schleudert das Auto radial nach außen.', 0], ['Das Auto fährt die Kurve trotzdem, nur langsamer.', 0]] }]; },
  tipps: () => ['Welcher Gegenstand übt auf das Auto eine Kraft zum Kurvenmittelpunkt hin aus? Denken Sie an die Berührstelle zwischen Reifen und Straße.', R`$\FZ=\frac{mv^2}{r}$ mit $v$ in $\frac{\mathrm{m}}{\mathrm{s}}$`, R`c) $\FZ\sim v^2$`],
  lsg: p => { const v = p.v / 3.6; return R`<p>a) Die Reifen haften seitlich an der Straße. Die Haftreibungskraft der Straße auf die Reifen zeigt zum Kurvenmittelpunkt und wirkt als Zentripetalkraft.</p>
  <p>b) $v=${p.v}\kmh=${num(v)}\ms$ $$\FZ=\frac{mv^2}{r}=\frac{${p.m}\E{kg}\cdot(${num(v)}\ms)^2}{${p.r}\E{m}}=${num(p.m * v * v / p.r)}\E{N}$$ c) $\FZ\sim v^2$: Bei doppelter Geschwindigkeit ist die vierfache Kraft nötig. Kann die Haftreibung sie nicht mehr aufbringen, rutscht das Auto.</p><p>d) Fehlt die Zentripetalkraft, bewegt sich das Auto nach dem Trägheitssatz tangential, also fast geradeaus weiter. Eine Kraft nach außen gibt es für einen ruhenden Beobachter nicht.</p>`; } });

T({ id: 'K7', ch: 'K', t: 'Motorrad in Schräglage', afb: 2,
  gen: z => { const [v, r] = z([[72, 60], [54, 30], [90, 100], [108, 150], [63, 45]]); return { v, r }; },
  text: p => R`Ein Motorrad fährt mit $${p.v}\kmh$ durch eine ebene Kurve mit Radius $${p.r}\E{m}$. Fahrer und Motorrad haben zusammen die Masse $280\E{kg}$. Dabei muss es sich um den Winkel $\alpha$ gegenüber der Senkrechten neigen.`,
  fig: () => figMotorrad(33),
  parts: p => { const t = (p.v / 3.6) ** 2 / (g0 * p.r), a = deg(Math.atan(t)); return [
    { q: R`Berechnen Sie den Neigungswinkel $\alpha$.`, typ: 'num', sy: R`\alpha`, val: a, unit: R`{}^\circ`, be: 4, tol: .02, grad: true, fallen: [[deg(Math.atan(p.v ** 2 / (g0 * p.r))), R`Rechnen Sie die Geschwindigkeit zuerst in $\frac{\mathrm{m}}{\mathrm{s}}$ um.`], [90 - a, R`Das ist der Winkel zur Straße. $\alpha$ wird zur Senkrechten gemessen.`]] },
    { q: 'Berechnen Sie den Betrag der seitlichen Haftreibungskraft, die die Straße auf die Reifen ausüben muss.', typ: 'num', sy: R`\FZ`, val: 280 * (p.v / 3.6) ** 2 / p.r, unit: R`\mathrm{N}`, be: 2, fallen: [[280 * p.v ** 2 / p.r, R`Rechnen Sie die Geschwindigkeit zuerst in $\frac{\mathrm{m}}{\mathrm{s}}$ um.`], [280 * g0, 'Das ist die Gewichtskraft. Gesucht ist die waagrechte Kraft.']] },
    { q: R`Das Motorrad fährt doppelt so schnell. Welche Aussage über die Schräglage stimmt?`, typ: 'mc', be: 1, opts: [[R`$\tan\alpha$ wird viermal so groß.`, 1], [R`$\alpha$ wird viermal so groß.`, 0], [R`$\alpha$ wird doppelt so groß.`, 0], [R`$\tan\alpha$ wird doppelt so groß.`, 0]] }]; },
  tipps: () => [R`$\vec{F}_\mathrm{G}$ und die Kraft $\vec{F}_\mathrm{B}$ des Bodens ergeben zusammen die Zentripetalkraft. Suchen Sie in der Skizze das rechtwinklige Dreieck mit dem Winkel $\alpha$.`, R`$\tan\alpha=\frac{\FZ}{\FG}=\frac{mv^2/r}{mg}=\frac{v^2}{r\,g}$`, R`b) Die einzige waagrechte Kraft ist die Haftreibungskraft der Straße. Sie wirkt als Zentripetalkraft: $\FZ=\frac{mv^2}{r}$`],
  lsg: p => { const v = p.v / 3.6, t = v * v / (g0 * p.r); return R`<p>a) $v=${p.v}\kmh=${num(v)}\ms$. Aus dem Kräfteparallelogramm:</p>$$\tan\alpha=\frac{\FZ}{\FG}=\frac{v^2}{r\,g}=\frac{(${num(v)}\ms)^2}{${p.r}\E{m}\cdot9{,}81\mss}=${num(t)}\quad\Rightarrow\quad\alpha=${num(deg(Math.atan(t)))}^\circ$$
  <p>b) Nur die Haftreibungskraft wirkt waagrecht, sie liefert die Zentripetalkraft: $$\FZ=\frac{mv^2}{r}=\frac{280\E{kg}\cdot(${num(v)}\ms)^2}{${p.r}\E{m}}=${num(280 * v * v / p.r)}\E{N}$$ c) $\tan\alpha\sim v^2$, also vervierfacht sich $\tan\alpha$. Für den Winkel selbst gilt das nicht.</p>`; } });

T({ id: 'K8', ch: 'K', t: 'Steilkurve', afb: 2,
  gen: z => { const [n, r, a] = z([['Eine Radrennbahn', 25, 42], ['Die Steilkurve einer Autoteststrecke', 290, 45], ['Eine überhöhte Autobahnausfahrt', 70, 7], ['Die Steilwandkurve einer Seifenkistenbahn', 18, 30]]); return { n, r, a }; },
  text: p => R`${p.n} hat den Kurvenradius $${p.r}\E{m}$ und ist um $\alpha=${p.a}^\circ$ gegen die Waagrechte geneigt.`,
  fig: p => figSteil(Math.max(p.a, 20)),
  parts: p => { const v = Math.sqrt(p.r * g0 * Math.tan(rad(p.a))); return [
    { q: R`Berechnen Sie in $\frac{\mathrm{km}}{\mathrm{h}}$ die Geschwindigkeit, bei der ein Fahrzeug die Kurve ganz ohne seitliche Reibungskraft durchfährt.`, typ: 'num', sy: 'v', val: v * 3.6, unit: R`\frac{\mathrm{km}}{\mathrm{h}}`, be: 4, fallen: [[v, R`Das ist die Geschwindigkeit in $\frac{\mathrm{m}}{\mathrm{s}}$. Multiplizieren Sie mit 3,6.`], [3.6 * Math.sqrt(p.r * g0 * Math.sin(rad(p.a))), R`Prüfen Sie die Winkelfunktion: $\FZ$ ist die Gegenkathete, $\FG$ die Ankathete von $\alpha$.`], [3.6 * Math.sqrt(p.r * g0 / Math.tan(rad(p.a))), R`Sie haben durch $\tan\alpha$ geteilt. Stellen Sie $\tan\alpha=\frac{v^2}{rg}$ noch einmal um.`]] },
    { q: 'Ein Fahrzeug fährt schneller als in a). Welche Aussage stimmt?', typ: 'mc', be: 2, opts: [['Ohne Reibung würde es nach außen (oben) rutschen. Eine Reibungskraft nach innen (unten) muss helfen.', 1], ['Ohne Reibung würde es nach innen (unten) rutschen. Eine Reibungskraft nach außen (oben) muss helfen.', 0], ['Die Normalkraft passt sich an, eine Reibungskraft ist nie nötig.', 0]] },
    { q: 'Ein schwereres Fahrzeug durchfährt dieselbe Kurve ebenfalls ohne seitliche Reibung. Seine Geschwindigkeit ist …', typ: 'mc', be: 1, opts: [['gleich groß', 1], ['größer', 0], ['kleiner', 0]] }]; },
  tipps: () => [R`Ohne Reibung wirken nur $\vec{F}_\mathrm{G}$ und die Normalkraft $\vec{F}_\mathrm{N}$. Ihre Resultierende muss waagrecht zum Kurvenmittelpunkt zeigen.`, R`Der Winkel zwischen $\vec{F}_\mathrm{N}$ und der Senkrechten ist ebenfalls $\alpha$. Also $\tan\alpha=\frac{\FZ}{\FG}$.`, R`$v=\sqrt{r\,g\,\tan\alpha}$`],
  lsg: p => { const v = Math.sqrt(p.r * g0 * Math.tan(rad(p.a))); return R`<p>a) Die Resultierende aus $\vec{F}_\mathrm{G}$ und $\vec{F}_\mathrm{N}$ ist die Zentripetalkraft:</p>$$\tan\alpha=\frac{\FZ}{\FG}=\frac{v^2}{r\,g}\quad\Rightarrow\quad v=\sqrt{r\,g\,\tan\alpha}=\sqrt{${p.r}\E{m}\cdot9{,}81\mss\cdot\tan${p.a}^\circ}=${num(v)}\ms=${num(v * 3.6)}\kmh$$
  <p>b) Bei höherer Geschwindigkeit ist eine größere Zentripetalkraft nötig, als $\vec{F}_\mathrm{G}$ und $\vec{F}_\mathrm{N}$ liefern. Ohne Reibung rutscht das Fahrzeug nach außen. Die Haftreibung muss zusätzlich nach innen wirken.</p><p>c) Die Masse kürzt sich heraus, $v$ bleibt gleich.</p>`; } });

T({ id: 'K9', ch: 'K', t: 'Kettenkarussell', afb: 3,
  gen: z => { const [a, l, al] = z([[4.0, 6.0, 40], [3.5, 5.0, 35], [5.0, 7.0, 45], [4.5, 5.5, 30]]); return { a, l, al }; },
  text: p => R`Bei einem Kettenkarussell sind die Ketten der Länge $\ell=${fx(p.l, 1)}\E{m}$ im Abstand $a=${fx(p.a, 1)}\E{m}$ von der Drehachse befestigt. Während der Fahrt sind sie um $\alpha=${p.al}^\circ$ gegen die Senkrechte ausgelenkt.`,
  fig: p => figKarussell(p.al),
  parts: p => { const r = p.a + p.l * Math.sin(rad(p.al)), v = Math.sqrt(r * g0 * Math.tan(rad(p.al))), rf = p.l * Math.sin(rad(p.al)); return [
    { q: 'Berechnen Sie den Radius $r$ der Kreisbahn.', typ: 'num', sy: 'r', val: r, unit: R`\mathrm{m}`, be: 2, fallen: [[rf, 'Der Ausleger $a$ kommt noch dazu.'], [p.a + p.l * Math.cos(rad(p.al)), R`Die waagrechte Strecke ist die Gegenkathete von $\alpha$. Sie brauchen den Sinus.`], [p.a + p.l, 'Die Kette hängt schräg. Nur ihr waagrechter Anteil zählt.']] },
    { q: 'Berechnen Sie die Bahngeschwindigkeit $v$.', typ: 'num', sy: 'v', val: v, unit: R`\frac{\mathrm{m}}{\mathrm{s}}`, be: 3, fallen: [[Math.sqrt(rf * g0 * Math.tan(rad(p.al))), 'Sie haben den Ausleger beim Radius vergessen.']] },
    { q: 'Berechnen Sie die Umlaufdauer $T$.', typ: 'num', sy: 'T', val: 2 * Math.PI * r / v, unit: R`\mathrm{s}`, be: 2, fallen: [[v / r, R`Das ist $\omega$. Es gilt $T=\frac{2\pi}{\omega}$.`]] },
    { q: 'Ein Kind und ein Erwachsener fahren in gleichen Sitzen auf gleichen Plätzen. Die Masse der Sitze und der Luftwiderstand werden vernachlässigt. Vergleichen Sie die Auslenkung.', typ: 'mc', be: 1, opts: [['Beide werden gleich weit ausgelenkt.', 1], ['Das Kind wird weiter ausgelenkt, weil es leichter ist.', 0], ['Der Erwachsene wird weiter ausgelenkt, weil auf ihn eine größere Fliehkraft wirkt.', 0]] }]; },
  tipps: () => [R`Zeichnen Sie ein rechtwinkliges Dreieck mit der Kette als Hypotenuse. $r=a+\ell\sin\alpha$`, R`Kettenkraft und Gewichtskraft ergeben zusammen die Zentripetalkraft: $\tan\alpha=\frac{\FZ}{\FG}$`, R`$v=\sqrt{r\,g\tan\alpha}$ und $T=\frac{2\pi r}{v}$`],
  lsg: p => { const r = p.a + p.l * Math.sin(rad(p.al)), v = Math.sqrt(r * g0 * Math.tan(rad(p.al))); return R`<p>a) $$r=a+\ell\sin\alpha=${fx(p.a, 1)}\E{m}+${fx(p.l, 1)}\E{m}\cdot\sin${p.al}^\circ=${num(r)}\E{m}$$ b) Aus $\tan\alpha=\frac{\FZ}{\FG}=\frac{v^2}{rg}$ folgt $$v=\sqrt{r\,g\tan\alpha}=\sqrt{${num(r)}\E{m}\cdot9{,}81\mss\cdot\tan${p.al}^\circ}=${num(v)}\ms$$ c) $$T=\frac{2\pi r}{v}=\frac{2\pi\cdot${num(r)}\E{m}}{${num(v)}\ms}=${num(2 * Math.PI * r / v)}\E{s}$$ d) In $\tan\alpha=\frac{v^2}{rg}$ kommt die Masse nicht vor: gleiche Auslenkung.</p>`; } });

T({ id: 'K10', ch: 'K', t: 'Überhöhtes Gleis', afb: 2,
  gen: z => { const [r, u] = z([[4000, 16], [1200, 12], [2500, 15], [700, 10]]); return { r, u }; },
  text: p => R`In Kurven liegt die äußere Schiene höher als die innere. Bei einem Kurvenradius von $${p.r}\E{m}$ beträgt die Überhöhung $u=${p.u}\E{cm}$. Der Abstand der Schienen ist $s=1{,}50\E{m}$.`,
  fig: () => figSchiene(),
  parts: p => { const a = Math.asin(p.u / 150), v = Math.sqrt(p.r * g0 * Math.tan(a)); return [
    { q: R`Berechnen Sie den Neigungswinkel $\alpha$ des Gleises.`, typ: 'num', sy: R`\alpha`, val: deg(a), unit: R`{}^\circ`, be: 2, grad: true, fallen: [[deg(Math.acos(p.u / 150)), R`$u$ ist die Gegenkathete von $\alpha$.`]] },
    { q: R`Berechnen Sie in $\frac{\mathrm{km}}{\mathrm{h}}$ die Geschwindigkeit, bei der die Schienen keine seitliche Kraft auf den Zug ausüben.`, typ: 'num', sy: 'v', val: v * 3.6, unit: R`\frac{\mathrm{km}}{\mathrm{h}}`, be: 4, fallen: [[v, R`Das ist die Geschwindigkeit in $\frac{\mathrm{m}}{\mathrm{s}}$.`]] },
    { q: 'Ein Güterzug fährt deutlich langsamer durch diese Kurve. Was gilt dann?', typ: 'mc', be: 2, opts: [['Der Zug drückt seitlich gegen die innere (tiefere) Schiene.', 1], ['Der Zug drückt seitlich gegen die äußere (höhere) Schiene.', 0], ['Es gibt weiterhin keine seitliche Kraft, weil die Überhöhung gleich bleibt.', 0]] }]; },
  tipps: () => [R`$s$ ist die Hypotenuse, $u$ die Gegenkathete von $\alpha$: $\sin\alpha=\frac us$`, R`Wie in der Steilkurve: $\tan\alpha=\frac{\FZ}{\FG}=\frac{v^2}{r\,g}$`, 'c) Langsamer heißt: Es wird weniger Zentripetalkraft gebraucht, als die Neigung liefert.'],
  lsg: p => { const a = Math.asin(p.u / 150), v = Math.sqrt(p.r * g0 * Math.tan(a)); return R`<p>a) $$\sin\alpha=\frac us=\frac{0{,}${String(p.u).padStart(2, '0')}\E{m}}{1{,}50\E{m}}\quad\Rightarrow\quad\alpha=${num(deg(a))}^\circ$$ b) $$v=\sqrt{r\,g\tan\alpha}=\sqrt{${p.r}\E{m}\cdot9{,}81\mss\cdot\tan${num(deg(a))}^\circ}=${num(v)}\ms=${num(v * 3.6)}\kmh$$ c) Der langsame Zug braucht weniger Zentripetalkraft, als $\vec{F}_\mathrm{G}$ und $\vec{F}_\mathrm{N}$ zusammen ergeben. Er würde nach innen rutschen und stützt sich deshalb an der inneren Schiene ab.</p>`; } });

T({ id: 'K11', ch: 'K', t: 'Herleitung: Neigungswinkel', afb: 2,
  gen: () => ({}),
  text: () => R`In der Schulaufgabe kann die Formel $\tan\alpha=\frac{v^2}{r\,g}$ herzuleiten sein.`,
  fig: () => figMotorrad(33),
  parts: () => [{ q: 'Bringen Sie die Schritte der Herleitung in die richtige Reihenfolge.', typ: 'order', be: 4, items: [
    R`Kräfteplan zeichnen: $\vec{F}_\mathrm{G}$ und die Kraft $\vec{F}_\mathrm{B}$ des Bodens ergeben zusammen die waagrechte Kraft $\vec{F}_\mathrm{Z}$.`,
    R`Im rechtwinkligen Dreieck ablesen: $\tan\alpha=\frac{\FZ}{\FG}$`,
    R`Formeln einsetzen: $\tan\alpha=\frac{mv^2/r}{m\,g}$`,
    R`Masse kürzen: $\tan\alpha=\frac{v^2}{r\,g}$`,
    R`Folgerung: Der Winkel hängt nur von $v$ und $r$ ab, nicht von der Masse.`] }],
  tipps: () => ['Eine Herleitung beginnt mit der physikalischen Überlegung (Kräfte), dann folgt die Geometrie, zuletzt die Umformung.'],
  lsg: () => R`<p>Kräfteplan, Winkelfunktion, Einsetzen, Kürzen, Folgerung:</p>$$\tan\alpha=\frac{\FZ}{\FG}=\frac{\frac{mv^2}{r}}{m\,g}=\frac{v^2}{r\,g}$$` });

T({ id: 'K12', ch: 'K', t: '„Die Fliehkraft drückt mich nach außen“', afb: 3,
  gen: z => ({ k: z(['Linkskurve', 'Rechtskurve']) }),
  text: p => `Lea sitzt auf der ${p.k === 'Linkskurve' ? 'rechten' : 'linken'} Seite im Auto. In einer scharfen ${p.k} spürt sie die Autotür an ihrer Schulter und sagt: „Die Fliehkraft drückt mich gegen die Tür.“`,
  parts: () => [{ q: 'Nehmen Sie aus der Sicht eines ruhenden Beobachters am Straßenrand Stellung und grenzen Sie dabei die Begriffe Zentripetalkraft und Zentrifugalkraft ab.', typ: 'self', be: 4,
    muster: R`Für den Beobachter am Straßenrand würde sich Lea wegen ihrer Trägheit geradlinig weiterbewegen, während das Auto in die Kurve fährt. Die Tür kommt ihr dabei in den Weg und übt auf sie eine Kraft zum Kurvenmittelpunkt aus. Diese Kraft wirkt als Zentripetalkraft und zwingt Lea auf die Kreisbahn. Eine Kraft nach außen gibt es für ihn nicht. Lea beschreibt die Situation im mitbewegten, also beschleunigten Bezugssystem. Nur dort muss man eine Scheinkraft einführen, die Zentrifugalkraft.`,
    krit: ['Trägheit: Lea würde sich ohne Krafteinwirkung geradlinig weiterbewegen.', 'Die Tür übt eine Kraft nach innen aus.', 'Diese Kraft ist die Zentripetalkraft (real, zum Mittelpunkt gerichtet).', 'Die Zentrifugalkraft ist eine Scheinkraft und tritt nur im mitbewegten (beschleunigten) Bezugssystem auf.'] }],
  tipps: () => ['Was würde Lea tun, wenn es die Tür nicht gäbe? Betrachten Sie die Situation von oben.', 'Verwenden Sie die Fachwörter Trägheit, Bezugssystem, Scheinkraft.'],
  lsg: () => '' });

/* ================= GRAVITATION ================= */
T({ id: 'G1', ch: 'G', t: 'Kraft zwischen Himmelskörpern', afb: 1,
  gen: z => { const [a, b, m1, m2, r] = z([['Erde', 'Mond', 5.97e24, 7.35e22, 3.84e8], ['Sonne', 'Erde', 1.99e30, 5.97e24, 1.50e11], ['Jupiter', 'Io', 1.90e27, 8.93e22, 4.22e8], ['Mars', 'Phobos', 6.42e23, 1.07e16, 9.38e6]]); return { a, b, m1, m2, r }; },
  text: p => R`${p.a} (Masse $${num(p.m1)}\E{kg}$) und ${p.b} (Masse $${num(p.m2)}\E{kg}$) haben den mittleren Mittelpunktsabstand $${num(p.r)}\E{m}$.`,
  parts: p => { const F = GK * p.m1 * p.m2 / p.r ** 2; return [
    { q: 'Berechnen Sie den Betrag der Gravitationskraft zwischen beiden Körpern.', typ: 'num', sy: R`\FG`, val: F, unit: R`\mathrm{N}`, be: 2, fallen: [[F * p.r, 'Im Nenner steht $r^2$. Haben Sie das Quadrat vergessen?'], [F / GK, 'Es fehlt die Gravitationskonstante $G$.']] },
    { q: 'Vergleichen Sie die Kräfte, die beide Körper aufeinander ausüben.', typ: 'mc', be: 1, opts: [['Beide Kräfte sind gleich groß und entgegengesetzt gerichtet.', 1], ['Der schwerere Körper übt die größere Kraft aus.', 0], ['Nur der schwerere Körper übt eine Kraft aus.', 0]] }]; },
  tipps: () => [R`$\FG=G\cdot\frac{m_1m_2}{r^2}$ mit $G=\Gk$`, 'Beim Eintippen hilft es, Zehnerpotenzen und Zahlen getrennt zu überschlagen.', 'b) Drittes Newton’sches Gesetz: Actio und Reactio'],
  lsg: p => R`<p>a) $$\FG=G\,\frac{m_1m_2}{r^2}$$ $$\FG=\Gk\cdot\frac{${num(p.m1)}\E{kg}\cdot${num(p.m2)}\E{kg}}{(${num(p.r)}\E{m})^2}=${num(GK * p.m1 * p.m2 / p.r ** 2)}\E{N}$$ b) Nach dem Wechselwirkungsgesetz sind beide Kräfte gleich groß und entgegengesetzt gerichtet. Der leichtere Körper wird dabei stärker beschleunigt.</p>` });

T({ id: 'G2', ch: 'G', t: 'Wie ändert sich die Gravitationskraft?', afb: 1,
  gen: z => ({ v: z([0, 1]) }),
  text: () => 'Zwei kugelförmige Körper ziehen sich mit der Kraft $F$ an. Gefragt ist die neue Kraft, wenn man nur die genannte Größe ändert.',
  parts: p => [{ q: 'Ordnen Sie die neue Kraft zu.', typ: 'match', be: 5, cats: [R`$\frac19F$`, R`$\frac14F$`, R`$\frac12F$`, '$F$', '$2F$', '$4F$', '$9F$'],
    rows: p.v ? [['Abstand der Mittelpunkte dreimal so groß', 0], ['eine Masse verdoppelt', 4], ['Abstand halbiert', 5], ['beide Massen verdoppelt und Abstand verdoppelt', 3], ['eine Masse verdoppelt und Abstand verdoppelt', 2]]
      : [['Abstand der Mittelpunkte verdoppelt', 1], ['beide Massen verdoppelt', 5], ['Abstand auf ein Drittel verkleinert', 6], ['eine Masse verdoppelt und Abstand verdoppelt', 2], ['eine Masse halbiert, die andere verdoppelt', 3]] }],
  tipps: () => [R`Setzen Sie die Veränderung in $F=G\frac{m_1m_2}{r^2}$ ein und vergleichen Sie. Beispiel: $r\to2r$ ergibt im Nenner $(2r)^2=4r^2$.`],
  lsg: p => R`<p>Es gilt $F\sim m_1\cdot m_2$ und $F\sim\frac1{r^2}$.</p>` + (p.v ? R`<ul><li>Abstand verdreifacht: Faktor $\frac1{3^2}=\frac19$</li><li>eine Masse verdoppelt: Faktor $2$</li><li>Abstand halbiert: $\frac1{(1/2)^2}=4$</li><li>beide Massen und Abstand verdoppelt: $\frac{2\cdot2}{2^2}=1$</li><li>eine Masse und Abstand verdoppelt: $\frac{2}{2^2}=\frac12$</li></ul>` : R`<ul><li>Abstand verdoppelt: Faktor $\frac1{2^2}=\frac14$</li><li>beide Massen verdoppelt: $2\cdot2=4$</li><li>Abstand auf ein Drittel: $\frac{1}{(1/3)^2}=9$</li><li>eine Masse und Abstand verdoppelt: $\frac{2}{2^2}=\frac12$</li><li>eine Masse halbiert, die andere verdoppelt: $\frac12\cdot2=1$</li></ul>`) });

T({ id: 'G3', ch: 'G', t: 'Fallbeschleunigung auf anderen Himmelskörpern', afb: 2,
  gen: z => { const [n, M, Ra] = z([['dem Mars', 6.42e23, 3.39e6], ['dem Mond', 7.35e22, 1.74e6], ['der Venus', 4.87e24, 6.05e6], ['dem Merkur', 3.30e23, 2.44e6]]); return { n, M, Ra, m: z([75, 60, 80]) }; },
  text: p => R`Auf ${p.n} (Masse $${num(p.M)}\E{kg}$, Radius $${num(p.Ra)}\E{m}$) steht eine Person der Masse $${p.m}\E{kg}$.`,
  parts: p => { const g = GK * p.M / p.Ra ** 2; return [
    { q: 'Berechnen Sie die Fallbeschleunigung an der Oberfläche.', typ: 'num', sy: 'g', val: g, unit: R`\frac{\mathrm{m}}{\mathrm{s}^2}`, be: 3, fallen: [[g * p.Ra, 'Im Nenner steht $R^2$.'], [g * p.m, 'Das ist die Gewichtskraft. Die Masse der Person kürzt sich bei $g$ heraus.']] },
    { q: 'Berechnen Sie die Gewichtskraft der Person dort.', typ: 'num', sy: R`\FG`, val: g * p.m, unit: R`\mathrm{N}`, be: 1, fallen: [[9.81 * p.m, 'Das wäre die Gewichtskraft auf der Erde.']] },
    { q: 'Bestimmen Sie die Höhe über der Oberfläche, in der die Fallbeschleunigung nur noch halb so groß ist.', typ: 'num', sy: 'h', val: (Math.SQRT2 - 1) * p.Ra / 1000, unit: R`\mathrm{km}`, be: 3, fallen: [[Math.SQRT2 * p.Ra / 1000, 'Das ist der Abstand vom Mittelpunkt. Ziehen Sie den Radius ab.'], [p.Ra / 1000, R`Im Abstand $2R$ ist $g$ nur noch ein Viertel.`]] }]; },
  tipps: () => [R`An der Oberfläche ist die Gewichtskraft die Gravitationskraft: $m\,g=G\frac{m\,M}{R^2}$`, R`c) Für den Abstand $r$ gilt $\frac{GM}{r^2}=\frac12\cdot\frac{GM}{R^2}$, also $r^2=2R^2$.`, 'Die Höhe $h$ zählt ab der Oberfläche: $h=r-R$'],
  lsg: p => { const g = GK * p.M / p.Ra ** 2; return R`<p>a) $$mg=G\frac{mM}{R^2}\;\Rightarrow\;g=\frac{GM}{R^2}=\frac{\Gk\cdot${num(p.M)}\E{kg}}{(${num(p.Ra)}\E{m})^2}=${num(g)}\mss$$ b) $$\FG=m\,g=${p.m}\E{kg}\cdot${num(g)}\mss=${num(p.m * g)}\E{N}$$ c) $$r^2=2R^2\;\Rightarrow\;r=\sqrt2\,R,\qquad h=r-R=(\sqrt2-1)\,R=${num((Math.SQRT2 - 1) * p.Ra / 1000)}\E{km}$$</p>`; } });

T({ id: 'G4', ch: 'G', t: 'Satellit auf einer Kreisbahn', afb: 2,
  gen: z => { const [n, h] = z([['Die Raumstation ISS', 410], ['Ein Erdbeobachtungssatellit', 786], ['Das Weltraumteleskop Hubble', 520], ['Ein Wettersatellit', 830], ['Ein Navigationssatellit', 20200]]); return { n, h }; },
  text: p => R`${p.n} umkreist die Erde in der Höhe $h=${p.h === 20200 ? '20\\,200' : p.h}\E{km}$ über der Oberfläche. Erdmasse: $5{,}97\cdot10^{24}\E{kg}$, Erdradius: $6370\E{km}$.`,
  fig: () => figOrbit(),
  parts: p => { const r = 6.37e6 + p.h * 1e3, v = Math.sqrt(GK * 5.97e24 / r); return [
    { q: R`Berechnen Sie die Bahngeschwindigkeit in $\frac{\mathrm{km}}{\mathrm{s}}$. Gehen Sie von einem Kraftansatz aus.`, typ: 'num', sy: 'v', val: v / 1000, unit: R`\frac{\mathrm{km}}{\mathrm{s}}`, be: 4, tol: .02, fallen: [[Math.sqrt(GK * 5.97e24 / (p.h * 1e3)) / 1000, 'Sie haben die Höhe statt des Bahnradius eingesetzt. Es gilt $r=R+h$.'], [Math.sqrt(GK * 5.97e24 / 6.37e6) / 1000, 'Sie haben nur den Erdradius eingesetzt. Es gilt $r=R+h$.'], [v, R`Das ist die Geschwindigkeit in $\frac{\mathrm{m}}{\mathrm{s}}$. Gefragt sind $\frac{\mathrm{km}}{\mathrm{s}}$.`], [Math.sqrt(GK * 5.97e24 / (r / 1000)) / 1000, 'Setzen Sie den Bahnradius in Metern ein.']] },
    { q: 'Berechnen Sie die Umlaufdauer in Minuten.', typ: 'num', sy: 'T', val: 2 * Math.PI * r / v / 60, unit: R`\mathrm{min}`, be: 2, fallen: [[2 * Math.PI * r / v, 'Das ist die Umlaufdauer in Sekunden.'], [2 * Math.PI * r / v / 3600, 'Das ist die Umlaufdauer in Stunden.']] },
    { q: 'Ein zweiter Satellit mit doppelter Masse soll auf derselben Bahn kreisen. Wie schnell muss er sein?', typ: 'mc', be: 1, opts: [['genauso schnell', 1], ['doppelt so schnell', 0], [R`$\sqrt2$-mal so schnell`, 0], ['halb so schnell', 0]] }]; },
  tipps: () => ['Welche Kraft hält den Satelliten auf der Kreisbahn? Setzen Sie sie mit der Zentripetalkraft gleich.', R`$\frac{mv^2}{r}=G\frac{mM}{r^2}$ und damit $v=\sqrt{\frac{GM}{r}}$`, '$r$ wird vom Erdmittelpunkt aus gemessen: $r=R+h$, einzusetzen in Metern.'],
  lsg: p => { const r = 6.37e6 + p.h * 1e3, v = Math.sqrt(GK * 5.97e24 / r); return R`<p>$r=R+h=${num(r, 4)}\E{m}$</p><p>a) Die Gravitationskraft wirkt als Zentripetalkraft:</p>$$\frac{mv^2}{r}=G\frac{mM}{r^2}\;\Rightarrow\;v=\sqrt{\frac{GM}{r}}=\sqrt{\frac{\Gk\cdot5{,}97\cdot10^{24}\E{kg}}{${num(r, 4)}\E{m}}}=${num(v)}\ms=${num(v / 1000)}\kms$$
  <p>b) $$T=\frac{2\pi r}{v}=\frac{2\pi\cdot${num(r, 4)}\E{m}}{${num(v)}\ms}=${num(2 * Math.PI * r / v)}\E{s}\approx${num(2 * Math.PI * r / v / 60)}\E{min}$$ c) Die Satellitenmasse kürzt sich heraus: gleiche Geschwindigkeit.</p>`; } });

T({ id: 'G5', ch: 'G', t: 'Herleitung: Geschwindigkeit eines Satelliten', afb: 2,
  gen: () => ({}),
  text: () => R`Für die Bahngeschwindigkeit eines Satelliten gilt $v=\sqrt{\frac{GM}{r}}$.`,
  parts: () => [{ q: 'Bringen Sie die Schritte der Herleitung in die richtige Reihenfolge.', typ: 'order', be: 4, items: [
    R`Ansatz: Die Gravitationskraft wirkt als Zentripetalkraft, $\FZ=\FG$.`,
    R`Formeln einsetzen: $\frac{mv^2}{r}=G\frac{mM}{r^2}$`,
    R`Durch $m$ teilen und mit $r$ multiplizieren: $v^2=\frac{GM}{r}$`,
    R`Wurzel ziehen: $v=\sqrt{\frac{GM}{r}}$`,
    'Deuten: Je größer der Bahnradius, desto kleiner die Geschwindigkeit.'] },
  { q: 'Welche Größe hat keinen Einfluss auf $v$?', typ: 'mc', be: 1, opts: [['die Masse des Satelliten', 1], ['die Masse des Zentralkörpers', 0], ['die Höhe der Bahn über der Oberfläche', 0]] }],
  tipps: () => ['Am Anfang steht immer der physikalische Ansatz in Worten oder als Kraftgleichung.'],
  lsg: () => R`$$\FZ=\FG\;\Rightarrow\;\frac{mv^2}{r}=G\frac{mM}{r^2}\;\Rightarrow\;v^2=\frac{GM}{r}\;\Rightarrow\;v=\sqrt{\frac{GM}{r}}$$<p>Die Satellitenmasse $m$ kürzt sich heraus.</p>` });

T({ id: 'G6', ch: 'G', t: 'Geostationärer Satellit', afb: 2,
  gen: () => ({}),
  text: () => R`Fernsehsatelliten stehen scheinbar fest am Himmel. Erdmasse: $5{,}97\cdot10^{24}\E{kg}$, Erdradius: $6370\E{km}$.`,
  parts: () => { const T = 86400, r = Math.cbrt(GK * 5.97e24 * T * T / (4 * Math.PI ** 2)); return [
    { q: 'Beurteilen Sie die Aussagen zu geostationären Satelliten.', typ: 'tf', be: 4, rows: [
      ['Die Umlaufdauer beträgt etwa 24 Stunden.', 1, 'Der Satellit muss sich so schnell drehen wie die Erde (genauer: 23 h 56 min).'],
      ['Ein geostationärer Satellit kann senkrecht über Nürnberg stehen.', 0, 'Der Bahnmittelpunkt ist der Erdmittelpunkt. Nur über dem Äquator bleibt der Satellit über demselben Punkt.'],
      ['Alle geostationären Satelliten haben den gleichen Bahnradius.', 1, 'Aus $T$ und der Erdmasse folgt genau ein Radius.'],
      ['Auf den Satelliten wirkt keine Kraft, deshalb bleibt er stehen.', 0, 'Er bewegt sich auf einer Kreisbahn, die Gravitationskraft wirkt als Zentripetalkraft.']] },
    { q: 'Berechnen Sie den Bahnradius.', typ: 'num', sy: 'r', val: r, unit: R`\mathrm{m}`, be: 4, fallen: [[Math.sqrt(GK * 5.97e24 * T * T / (4 * Math.PI ** 2)), 'Sie brauchen die dritte Wurzel, weil $r^3$ in der Formel steht.'], [r - 6.37e6, 'Das ist die Höhe über der Oberfläche. Gefragt ist der Bahnradius.']] },
    { q: 'Geben Sie die Höhe über der Erdoberfläche an.', typ: 'num', sy: 'h', val: (r - 6.37e6) / 1000, unit: R`\mathrm{km}`, be: 1, fallen: [[r / 1000, 'Ziehen Sie den Erdradius ab.']] }]; },
  tipps: () => [R`Bei gegebener Umlaufdauer eignet sich $\FZ=m\omega^2r$ mit $\omega=\frac{2\pi}{T}$.`, R`$m\frac{4\pi^2}{T^2}r=G\frac{mM}{r^2}$ führt auf $r^3=\frac{GMT^2}{4\pi^2}$.`, 'Setzen Sie $T$ in Sekunden ein: $24\\cdot3600\\,\\mathrm{s}$'],
  lsg: () => { const r = Math.cbrt(GK * 5.97e24 * 86400 ** 2 / (4 * Math.PI ** 2)); return R`<p>a) wahr, falsch, wahr, falsch</p><p>b) $$m\omega^2r=G\frac{mM}{r^2},\;\omega=\frac{2\pi}{T}\;\Rightarrow\;r=\sqrt[3]{\frac{GMT^2}{4\pi^2}}$$ $$r=\sqrt[3]{\frac{\Gk\cdot5{,}97\cdot10^{24}\E{kg}\cdot(86\,400\E{s})^2}{4\pi^2}}=${num(r)}\E{m}$$ c) $$h=r-R=${num(r)}\E{m}-6{,}37\cdot10^6\E{m}=${num(r - 6.37e6)}\E{m}\approx35\,900\E{km}$$</p>`; } });

T({ id: 'G7', ch: 'G', t: 'Masse des Zentralkörpers', afb: 2,
  gen: z => { const [z1, z2, t, r, tt] = z([['Jupiter', 'Der Jupitermond Io', 1.77, 4.22e8, 'm'], ['Saturn', 'Der Saturnmond Titan', 15.9, 1.22e9, 'm'], ['der Erde', 'Der Mond', 27.3, 3.84e8, 'f'], ['Mars', 'Der Marsmond Deimos', 1.26, 2.35e7, 'm'], ['Uranus', 'Der Uranusmond Titania', 8.71, 4.36e8, 'm']]); return { z1, z2, t, r }; },
  text: p => R`${p.z2} bewegt sich näherungsweise auf einer Kreisbahn mit Radius $${num(p.r)}\E{m}$. Ein Umlauf dauert $${num(p.t)}$ Tage.`,
  parts: p => { const T = p.t * 86400, M = 4 * Math.PI ** 2 * p.r ** 3 / (GK * T * T); return [
    { q: `Leiten Sie aus einem Kraftansatz eine Formel her und berechnen Sie damit die Masse von ${p.z1 === 'der Erde' ? 'Mutter Erde' : p.z1}.`.replace('von Mutter Erde', 'der Erde'), typ: 'num', sy: 'M', val: M, unit: R`\mathrm{kg}`, be: 5, fallen: [[M * 86400 ** 2, 'Rechnen Sie die Umlaufdauer in Sekunden um.'], [M * 24 ** 2, 'Ein Tag hat $24\\cdot3600$ Sekunden, nicht 3600.'], [M / (4 * Math.PI ** 2), R`Es fehlt der Faktor $4\pi^2$.`], [M / p.r, 'Prüfen Sie den Exponenten: Es muss $r^3$ heißen.'], [M * T, 'Im Nenner steht $T^2$.']] },
    { q: `Lässt sich aus diesen Daten auch die Masse des umlaufenden Mondes bestimmen?`, typ: 'mc', be: 1, opts: [['Nein, seine Masse kürzt sich beim Ansatz heraus.', 1], ['Ja, sie folgt aus $T$ und $r$.', 0], ['Ja, wenn man zusätzlich $G$ kennt.', 0]] }]; },
  tipps: () => ['Ansatz: Die Gravitationskraft des Zentralkörpers hält den Mond auf der Kreisbahn.', R`$m\omega^2r=G\frac{mM}{r^2}$ mit $\omega=\frac{2\pi}{T}$`, R`$M=\frac{4\pi^2r^3}{G\,T^2}$. Das ist zugleich das dritte Kepler’sche Gesetz in der Form $\frac{T^2}{r^3}=\frac{4\pi^2}{GM}$.`],
  lsg: p => { const T = p.t * 86400; return R`<p>a) $$m\omega^2r=G\frac{mM}{r^2}\;\text{ mit }\;\omega=\frac{2\pi}T\quad\Rightarrow\quad\frac{4\pi^2}{T^2}\,r=\frac{GM}{r^2}\quad\Rightarrow\quad M=\frac{4\pi^2r^3}{G\,T^2}$$ $T=${num(p.t)}\cdot86\,400\E{s}=${num(T)}\E{s}$ $$M=\frac{4\pi^2\cdot(${num(p.r)}\E{m})^3}{\Gk\cdot(${num(T)}\E{s})^2}=${num(4 * Math.PI ** 2 * p.r ** 3 / (GK * T * T))}\E{kg}$$ b) Nein. Die Masse $m$ des Mondes steht auf beiden Seiten und kürzt sich heraus.</p>`; } });

T({ id: 'G8', ch: 'G', t: 'Zwei Satelliten im Vergleich', afb: 2,
  gen: z => ({ k: z([4, 9]) }),
  text: p => R`Satellit A umkreist einen Planeten im Abstand $r$ vom Mittelpunkt, Satellit B im Abstand $${p.k}r$. Beide haben die gleiche Masse.`,
  parts: p => { const w = Math.sqrt(p.k), f = n => n === 1 ? '1' : R`\frac{1}{${n}}`, c = [w, p.k, p.k * w, p.k * p.k].flatMap(n => [`$${n}$`, `$${f(n)}$`]); return [
    { q: 'Mit welchem Faktor unterscheiden sich die Größen? Geben Sie das Verhältnis „B zu A“ an.', typ: 'match', be: 4, cats: c, rows: [[R`Gravitationskraft $\FG$`, 7], ['Bahngeschwindigkeit $v$', 1], ['Umlaufdauer $T$', 4], [R`Zentripetalbeschleunigung $a_\mathrm{Z}$`, 7]] },
    { q: 'Welche Aussage ist richtig?', typ: 'mc', be: 1, opts: [['Der äußere Satellit ist langsamer und hat den längeren Weg. Beides verlängert die Umlaufdauer.', 1], ['Der äußere Satellit ist schneller, weil er in der gleichen Zeit einen längeren Weg zurücklegt.', 0], ['Beide sind gleich schnell, nur der Weg ist verschieden.', 0]] }]; },
  tipps: p => [R`$\FG\sim\frac1{r^2}$ und $v\sim\frac1{\sqrt r}$`, R`Für $T$: entweder $T=\frac{2\pi r}{v}$ oder das dritte Kepler’sche Gesetz $T^2\sim r^3$.`],
  lsg: p => { const w = Math.sqrt(p.k); return R`<p>$\FG$: $\frac1{${p.k}^2}=\frac1{${p.k ** 2}}$. Bei gleicher Masse gilt dasselbe für $a_\mathrm{Z}=\frac{\FG}{m}$.</p><p>$v=\sqrt{\frac{GM}{r}}$: Faktor $\frac1{\sqrt{${p.k}}}=\frac1{${w}}$</p><p>$T=\frac{2\pi r}{v}$: Faktor $\frac{${p.k}}{1/${w}}=${p.k * w}$. Probe mit Kepler: $${p.k * w}^2=${p.k}^3=${p.k ** 3}$</p>`; } });

T({ id: 'G9', ch: 'G', t: '„In der ISS gibt es keine Gravitation“', afb: 3,
  gen: () => ({}),
  text: () => R`In einem Forum steht: „Die Astronauten in der ISS schweben, weil dort oben keine Schwerkraft mehr wirkt.“ Die ISS fliegt in $410\E{km}$ Höhe. Erdmasse: $5{,}97\cdot10^{24}\E{kg}$, Erdradius: $6370\E{km}$.`,
  parts: () => [
    { q: 'Berechnen Sie die Fallbeschleunigung in dieser Höhe.', typ: 'num', sy: 'g', val: GK * 5.97e24 / 6.78e6 ** 2, unit: R`\frac{\mathrm{m}}{\mathrm{s}^2}`, be: 2, fallen: [[GK * 5.97e24 / 4.1e5 ** 2, 'Sie haben die Höhe statt $r=R+h$ eingesetzt.'], [GK * 5.97e24 / 6.37e6 ** 2, 'Das ist der Wert an der Erdoberfläche.']] },
    { q: 'Nehmen Sie Stellung zur Aussage im Forum und erklären Sie das Schweben richtig.', typ: 'self', be: 3, muster: R`Die Aussage ist falsch. In dieser Höhe beträgt die Fallbeschleunigung noch etwa $8{,}7\mss$, also fast 90 % des Werts am Boden. Die Gravitationskraft wirkt als Zentripetalkraft und hält Station und Astronauten auf der Kreisbahn. Beide werden dabei gleich stark beschleunigt, sie „fallen“ also gemeinsam um die Erde herum. Deshalb übt der Boden der Station keine Kraft auf die Astronauten aus und sie schweben relativ zur Station.`,
      krit: ['Rechenergebnis genutzt: Die Gravitation ist dort kaum kleiner als am Boden.', 'Die Gravitationskraft wirkt als Zentripetalkraft.', 'Station und Astronauten werden gleich beschleunigt bzw. fallen gemeinsam, daher keine Kraft zwischen beiden.'] }],
  tipps: () => [R`$g(r)=\frac{GM}{r^2}$ mit $r=R+h$`, 'Was passiert in einem frei fallenden Aufzug? Vergleichen Sie mit der Raumstation.'],
  lsg: () => R`<p>a) $$g=\frac{GM}{(R+h)^2}=\frac{\Gk\cdot5{,}97\cdot10^{24}\E{kg}}{(6{,}78\cdot10^6\E{m})^2}=${num(GK * 5.97e24 / 6.78e6 ** 2)}\mss$$</p>` });

T({ id: 'G10', ch: 'G', t: 'Kräftefreier Punkt zwischen Erde und Mond', afb: 3,
  gen: () => ({}),
  text: () => R`Auf der Verbindungslinie von Erde und Mond gibt es einen Punkt P, in dem sich die Gravitationskräfte beider Körper auf eine Sonde aufheben. Abstand der Mittelpunkte: $d=3{,}84\cdot10^8\E{m}$. Die Erde hat die $81$-fache Masse des Mondes.`,
  fig: () => figPunkt(),
  parts: () => [
    { q: 'Wo liegt P?', typ: 'mc', be: 1, opts: [['näher am Mond', 1], ['näher an der Erde', 0], ['genau in der Mitte', 0]] },
    { q: 'Berechnen Sie den Abstand $x$ des Punktes P vom Erdmittelpunkt.', typ: 'num', sy: 'x', val: .9 * 3.84e8, unit: R`\mathrm{m}`, be: 4, fallen: [[81 / 82 * 3.84e8, 'Sie haben das Quadrat beim Abstand nicht berücksichtigt.'], [.1 * 3.84e8, 'Das ist der Abstand vom Mond.']] }],
  tipps: () => [R`Ansatz: $G\frac{m\,M_\mathrm{E}}{x^2}=G\frac{m\,M_\mathrm{M}}{(d-x)^2}$`, R`Umstellen: $\frac{x^2}{(d-x)^2}=81$. Ziehen Sie auf beiden Seiten die Wurzel.`],
  lsg: () => R`<p>b) $$G\frac{m\,M_\mathrm{E}}{x^2}=G\frac{m\,M_\mathrm{M}}{(d-x)^2}\;\Rightarrow\;\Bigl(\frac{x}{d-x}\Bigr)^2=81\;\Rightarrow\;\frac{x}{d-x}=9$$ $$x=9d-9x\;\Rightarrow\;x=0{,}9\,d=3{,}46\cdot10^8\E{m}$$ a) Der Mond hat die kleinere Masse. Damit beide Kräfte gleich groß sind, muss P näher am Mond liegen.</p>` });

/* ================= WELTBILDER UND KEPLER ================= */
T({ id: 'W1', ch: 'W', t: 'Welches Weltbild ist das?', afb: 1,
  gen: () => ({}), text: () => 'Drei Modelle standen um das Jahr 1600 nebeneinander.',
  parts: () => [{ q: 'Ordnen Sie jede Aussage dem passenden Modell zu.', typ: 'match', be: 5, cats: ['geozentrisch (Ptolemäus)', 'heliozentrisch (Kopernikus)', 'Mischmodell (Brahe)'], rows: [
    ['Die Erde ist ein Planet wie Mars oder Jupiter.', 1], ['Sonne und alle Planeten kreisen um die ruhende Erde.', 0], ['Die Planeten kreisen um die Sonne, die Sonne aber um die ruhende Erde.', 2], ['Der tägliche Lauf der Sterne entsteht, weil sich die Erde um ihre Achse dreht.', 1], ['Planetenschleifen entstehen, weil sich die Planeten auf großen Epizykeln um Punkte bewegen, die ihrerseits um die Erde laufen.', 0]] }],
  tipps: () => ['Fragen Sie bei jeder Aussage: Bewegt sich die Erde? Worum kreisen die Planeten?'],
  lsg: () => '<p>Geozentrisch: Die Erde ruht, alles kreist um sie, Planetenschleifen entstehen durch große Epizykel. Heliozentrisch: Die Erde ist ein Planet und dreht sich um ihre Achse. Mischmodell (tychonisches Weltbild): Planeten um die Sonne, Sonne um die ruhende Erde.</p><p>Hinweis: Auch Kopernikus benutzte noch kleine Epizykel, weil er an Kreisbahnen festhielt. Die Planetenschleifen erklärte er aber mit der Bewegung der Erde.</p>' });

T({ id: 'W2', ch: 'W', t: 'Der Weg zum neuen Weltbild', afb: 1,
  gen: () => ({}), text: () => 'Der Wandel vom geozentrischen zum heliozentrischen Weltbild dauerte fast 2000 Jahre.',
  parts: () => [{ q: 'Ordnen Sie die Meilensteine zeitlich, beginnend mit dem frühesten.', typ: 'order', be: 5, items: [
    'Aristarch von Samos vermutet, dass die Erde um die Sonne kreist, setzt sich aber nicht durch.', 'Ptolemäus beschreibt die Planetenbahnen mit der Erde im Zentrum und mit Epizykeln.', 'Kopernikus stellt die Sonne ins Zentrum, bleibt aber bei Kreisbahnen.', 'Brahe misst Planetenörter über Jahrzehnte mit bis dahin unerreichter Genauigkeit.', 'Kepler folgert aus den Messdaten, dass die Marsbahn eine Ellipse ist.', 'Newton erklärt die Planetenbewegung mit dem Gravitationsgesetz.'] }],
  tipps: () => ['Kepler wertete die Daten seines Vorgängers aus.', 'Das physikalische „Warum“ kam erst nach dem „Wie“ der Bahnen.'],
  lsg: () => '<p>Aristarch (3. Jh. v. Chr.), Ptolemäus (um 150 n. Chr.), Kopernikus (1543), Brahe (ab etwa 1576), Kepler (1609), Newton (1687)</p>' });

T({ id: 'W3', ch: 'W', t: 'Galileis Beobachtungen mit dem Fernrohr', afb: 2,
  gen: () => ({}), text: () => 'Ab 1609 richtete Galilei ein Fernrohr auf den Himmel. Seine Beobachtungen brachten das geozentrische Weltbild in Schwierigkeiten.',
  parts: () => [
    { q: 'Was folgt aus der Entdeckung, dass vier Monde den Jupiter umkreisen?', typ: 'mc', be: 1, opts: [['Nicht alle Himmelskörper kreisen um die Erde.', 1], ['Die Erde muss sich um die Sonne bewegen.', 0], ['Planetenbahnen sind Ellipsen.', 0]] },
    { q: 'Die Venus zeigt alle Phasen von der schmalen Sichel bis zur fast vollen Scheibe. Was folgt daraus?', typ: 'mc', be: 1, opts: [['Die Venus umkreist die Sonne.', 1], ['Die Venus umkreist die Erde in kleinerem Abstand als die Sonne.', 0], ['Die Venus leuchtet selbst.', 0]] },
    { q: 'Beurteilen Sie die Aussagen.', typ: 'tf', be: 4, rows: [
      ['Berge und Krater auf dem Mond widersprachen der Vorstellung vollkommener Himmelskörper.', 1, 'Nach Aristoteles sollten Himmelskörper makellose Kugeln sein.'],
      ['Die Venusphasen widerlegen auch das Mischmodell von Brahe.', 0, 'Auch bei Brahe kreist die Venus um die Sonne. Die Phasen passen also zu beiden Modellen.'],
      ['Dass man damals keine Fixsternparallaxe messen konnte, sprach für viele Gelehrte gegen eine bewegte Erde.', 1, 'Die Parallaxe ist wegen der großen Entfernungen sehr klein. Sie wurde erst 1838 von Bessel gemessen.'],
      ['Das heliozentrische Weltbild setzte sich sofort durch, weil seine Vorhersagen viel genauer waren.', 0, 'Mit Kreisbahnen waren die Vorhersagen des Kopernikus nicht wesentlich genauer. Das gelang erst mit Keplers Ellipsen.']] }],
  tipps: () => ['Trennen Sie: Was widerlegt das alte Modell, und was beweist das neue?', 'Zu den Venusphasen: Bei einer „vollen“ Venus muss sie von uns aus hinter der Sonne stehen.'],
  lsg: () => '<p>a) Es gibt Himmelskörper, die nicht um die Erde kreisen. Ein Beweis für die Bewegung der Erde ist das noch nicht.</p><p>b) Im ptolemäischen Modell steht die Venus immer zwischen Erde und Sonnenbahn, wäre also nie voll beleuchtet zu sehen. Die volle Phase zeigt, dass sie hinter der Sonne vorbeizieht, also um sie kreist.</p><p>c) wahr, falsch, wahr, falsch</p>' });

T({ id: 'W4', ch: 'W', t: 'Planetenschleifen erklären', afb: 2,
  gen: z => ({ pl: z(['Mars', 'Jupiter', 'Saturn']) }),
  text: p => `${p.pl} wandert von Nacht zu Nacht vor den Fixsternen meist in dieselbe Richtung. Etwa einmal im Jahr${p.pl === 'Mars' ? ' (beim Mars rund alle zwei Jahre)' : ''} bleibt er scheinbar stehen, läuft einige Wochen rückwärts und dann wieder vorwärts.`.replace('Etwa einmal im Jahr (beim Mars rund alle zwei Jahre)', 'Rund alle zwei Jahre'),
  parts: p => [{ q: 'Erläutern Sie, wie das geozentrische und wie das heliozentrische Weltbild diese Schleifenbewegung erklären.', typ: 'self', be: 4, muster: `Geozentrisch: Der Planet läuft auf einem kleinen Kreis, dem Epizykel. Dessen Mittelpunkt bewegt sich auf einem großen Kreis, dem Deferenten, um die Erde. Überlagern sich beide Bewegungen gegenläufig, sieht man den Planeten rückwärts laufen. Heliozentrisch: Erde und ${p.pl} kreisen beide um die Sonne. Die Erde läuft innen und ist schneller. Wenn sie ${p.pl} überholt, dreht sich die Blickrichtung zum Planeten zurück, und er scheint vor den Sternen rückwärts zu laufen. Die Schleife ist hier nur ein Effekt der Perspektive und braucht keinen zusätzlichen Kreis.`,
    krit: ['Geozentrisch: Planet auf einem Epizykel, dessen Mittelpunkt um die Erde läuft.', 'Geozentrisch: Die Überlagerung beider Bewegungen ergibt die Rückläufigkeit.', 'Heliozentrisch: Die Erde ist auf der inneren Bahn schneller und überholt den Planeten.', 'Heliozentrisch: Die Rückwärtsbewegung ist nur scheinbar (Änderung der Blickrichtung).'] }],
  tipps: () => ['Öffnen Sie im Kompaktwissen die Simulation „Marsschleife“ und beobachten Sie die Sichtlinie.', 'Fachwörter: Epizykel, Überholen, scheinbare Bewegung, Blickrichtung'],
  lsg: () => '' });

T({ id: 'W5', ch: 'W', t: 'Wer hat was beigetragen?', afb: 1,
  gen: () => ({}), text: () => '',
  parts: () => [{ q: 'Ordnen Sie die Beiträge den Personen zu.', typ: 'match', be: 6, cats: ['Ptolemäus', 'Kopernikus', 'Brahe', 'Kepler', 'Galilei', 'Newton'], rows: [
    ['sehr genaue Himmelsbeobachtungen ohne Fernrohr', 2], ['Planetenbahnen sind Ellipsen mit der Sonne in einem Brennpunkt', 3], ['Entdeckung der vier großen Jupitermonde', 4], ['eine Kraft erklärt den fallenden Apfel und die Mondbahn', 5], ['ausgearbeitetes geozentrisches Modell mit Epizykeln', 0], ['Hauptwerk von 1543 mit der Sonne im Zentrum', 1]] },
  { q: 'Worin unterscheidet sich Keplers Modell entscheidend von dem des Kopernikus?', typ: 'mc', be: 1, opts: [['Kepler gab die Kreisbahnen auf und ließ Planeten auf ihrer Bahn verschieden schnell laufen.', 1], ['Kepler stellte die Sonne erstmals ins Zentrum.', 0], ['Kepler erklärte die Bahnen mit der Gravitationskraft.', 0]] }],
  tipps: () => ['Beobachten, Beschreiben, Erklären: Brahe, Kepler, Newton'],
  lsg: () => '<p>a) Ptolemäus: geozentrisches Modell mit Epizykeln. Kopernikus: Hauptwerk von 1543. Brahe: genaue Beobachtungen ohne Fernrohr. Kepler: Ellipsenbahnen. Galilei: Jupitermonde. Newton: Gravitationskraft.</p><p>b) Keplers erstes Gesetz ersetzt die Kreise durch Ellipsen, das zweite beschreibt die veränderliche Geschwindigkeit. Die Erklärung durch eine Kraft lieferte erst Newton.</p>' });

T({ id: 'W6', ch: 'W', t: 'Ellipse beschriften', afb: 1,
  gen: () => ({ nr: shuffle(['perihel', 'aphel', 'a', 'b', 'e', 'F']) }),
  text: () => 'Die Skizze zeigt eine Planetenbahn mit übertrieben großer Exzentrizität.',
  fig: p => figEllipse(.6, { nr: p.nr }),
  parts: p => { const N = { perihel: 'Perihel', aphel: 'Aphel', a: 'große Halbachse a', b: 'kleine Halbachse b', e: 'lineare Exzentrizität e', F: 'zweiter Brennpunkt' }, ord = ['a', 'b', 'e', 'F', 'perihel', 'aphel']; return [
    { q: 'Ordnen Sie jeder Nummer den Fachbegriff zu.', typ: 'match', be: 3, fest: true, cats: ord.map(k => N[k]), rows: p.nr.map((k, i) => ['Nummer ' + (i + 1), ord.indexOf(k)]) },
    { q: 'Welche Eigenschaft hat jeder Punkt $P$ der Ellipse?', typ: 'mc', be: 1, opts: [[R`$\overline{PF_1}+\overline{PF_2}=2a$`, 1], [R`$\overline{PF_1}=\overline{PF_2}$`, 0], [R`$\overline{PF_1}\cdot\overline{PF_2}=a^2$`, 0]] }]; },
  tipps: () => ['Perihel: sonnennächster Punkt. Aphel: sonnenfernster Punkt.', 'Alle drei Strecken $a$, $b$, $e$ beginnen im Mittelpunkt der Ellipse.'],
  lsg: p => '<p>a) ' + p.nr.map((k, i) => (i + 1) + ': ' + { perihel: 'Perihel', aphel: 'Aphel', a: 'große Halbachse', b: 'kleine Halbachse', e: 'lineare Exzentrizität', F: 'zweiter Brennpunkt' }[k]).join(', ') + R`</p><p>b) Die Summe der Abstände zu den Brennpunkten ist konstant und gleich $2a$ (Gärtnerkonstruktion: Faden der Länge $2a$).</p>` });

T({ id: 'W7', ch: 'W', t: 'Bahndaten aus Perihel und Aphel', afb: 2,
  gen: z => { const [n, P, A] = z([['Der Planet Merkur', .307, .467], ['Der Planet Mars', 1.38, 1.67], ['Der Zwergplanet Pluto', 29.7, 49.3], ['Der Komet Encke', .339, 4.09]]); return { n, P, A }; },
  text: p => R`${p.n} hat im Perihel den Abstand $\rp=${num(p.P)}\E{AE}$ und im Aphel den Abstand $\ra=${num(p.A)}\E{AE}$ von der Sonne.`,
  parts: p => { const a = (p.P + p.A) / 2, e = a - p.P; return [
    { q: 'Berechnen Sie die große Halbachse $a$.', typ: 'num', sy: 'a', val: a, unit: R`\mathrm{AE}`, be: 2, tol: .015, fallen: [[2 * a, 'Das ist die ganze Hauptachse $2a$.']] },
    { q: 'Berechnen Sie die lineare Exzentrizität $e$.', typ: 'num', sy: 'e', val: e, unit: R`\mathrm{AE}`, be: 1, fallen: [[2 * e, 'Das ist der Abstand der beiden Brennpunkte, also $2e$.']] },
    { q: R`Berechnen Sie die numerische Exzentrizität $\varepsilon$.`, typ: 'num', sy: R`\varepsilon`, val: e / a, unit: '', be: 1, fallen: [[a / e, R`Der Bruch steht auf dem Kopf: $\varepsilon=\frac ea$ ist bei Ellipsen kleiner als 1.`]] },
    { q: 'Berechnen Sie die kleine Halbachse $b$.', typ: 'num', sy: 'b', val: Math.sqrt(a * a - e * e), unit: R`\mathrm{AE}`, be: 2, tol: .015, fallen: [[Math.sqrt(a * a + e * e), R`Im rechtwinkligen Dreieck ist $a$ die Hypotenuse: $a^2=b^2+e^2$`], [a * a - e * e, 'Wurzel vergessen?']] }]; },
  tipps: () => [R`Perihel und Aphel liegen an den Enden der Hauptachse. Skizzieren Sie die Bahn. Dann sehen Sie $\rp+\ra=2a$.`, R`$e=a-\rp$ und $\varepsilon=\frac ea$`, R`$b=\sqrt{a^2-e^2}$ (Satz des Pythagoras)`],
  lsg: p => { const a = (p.P + p.A) / 2, e = a - p.P; return R`<p>a) $$a=\frac{\rp+\ra}{2}=\frac{${num(p.P)}\E{AE}+${num(p.A)}\E{AE}}{2}=${num(a, 4)}\E{AE}$$ b) $$e=a-\rp=${num(e)}\E{AE}$$ c) $$\varepsilon=\frac ea=\frac{${num(e)}}{${num(a, 4)}}=${num(e / a)}$$ d) $$b=\sqrt{a^2-e^2}=${num(Math.sqrt(a * a - e * e))}\E{AE}$$</p>`; } });

T({ id: 'W8', ch: 'W', t: 'Zweites Kepler’sches Gesetz', afb: 2,
  gen: z => { const [n, P, A, v] = z([['Merkur', .307, .467, 59.0], ['Der Halley’sche Komet', .586, 35.1, 54.6], ['Die Erde', .983, 1.017, 30.3], ['Mars', 1.38, 1.67, 26.5]]); return { n, P, A, v, per: z([0, 1, 2, 3]) }; },
  text: p => R`${p.n} bewegt sich im Perihel ($\rp=${num(p.P)}\E{AE}$) mit $${num(p.v)}\kms$. Der Aphelabstand beträgt $\ra=${p.A === 1.017 ? '1{,}017' : num(p.A)}\E{AE}$. Die Skizze zeigt schematisch eine Planetenbahn, nicht die tatsächliche Bahnform.`,
  fig: p => figEllipse(.5, { punkte: ['A', 'B', 'C', 'D'].map((n, i) => [n, 180 - 90 * ((i + p.per) % 4)]) }),
  parts: p => { const i = (4 - p.per) % 4; return [
    { q: 'In welchem der Punkte A bis D der Skizze ist ein Planet am schnellsten?', typ: 'mc', be: 1, fest: true, opts: ['A', 'B', 'C', 'D'].map((n, k) => ['Punkt ' + n, k === i ? 1 : 0]) },
    { q: 'Was besagt das zweite Kepler’sche Gesetz?', typ: 'mc', be: 1, opts: [['Die Verbindungsstrecke Sonne–Planet überstreicht in gleichen Zeiten gleiche Flächen.', 1], ['Der Planet legt in gleichen Zeiten gleiche Bogenlängen zurück.', 0], ['Die Verbindungsstrecke Sonne–Planet überstreicht in gleichen Zeiten gleiche Winkel.', 0]] },
    { q: 'Berechnen Sie die Geschwindigkeit im Aphel.', typ: 'num', sy: R`v_\mathrm{A}`, val: p.P * p.v / p.A, unit: R`\frac{\mathrm{km}}{\mathrm{s}}`, be: 3, tol: p.A < 1.1 ? .012 : .03, fallen: [[p.A * p.v / p.P, 'Im Aphel muss der Planet langsamer sein. Prüfen Sie Ihr Verhältnis.']] }]; },
  tipps: () => ['In kurzer Zeit $\\Delta t$ überstreicht die Verbindungsstrecke in Perihel und Aphel fast ein rechtwinkliges Dreieck.', R`$\frac12\,\rp\,v_\mathrm{P}\,\Delta t=\frac12\,\ra\,v_\mathrm{A}\,\Delta t$`],
  lsg: p => R`<p>a) Am schnellsten ist der Planet im sonnennächsten Punkt, hier ${'ABCD'[(4 - p.per) % 4]}.</p><p>c) In Perihel und Aphel steht $\vec v$ senkrecht auf der Verbindungsstrecke. Für kurze Zeiten $\Delta t$ sind die Flächen Dreiecke:</p>$$\tfrac12\rp v_\mathrm{P}\Delta t=\tfrac12\ra v_\mathrm{A}\Delta t\;\Rightarrow\;v_\mathrm{A}=\frac{\rp}{\ra}\,v_\mathrm{P}=\frac{${num(p.P)}}{${p.A === 1.017 ? '1{,}017' : num(p.A)}}\cdot${num(p.v)}\kms=${num(p.P * p.v / p.A)}\kms$$` });

T({ id: 'W9', ch: 'W', t: 'Drittes Kepler’sches Gesetz: Planeten', afb: 1,
  gen: z => { const [n, a] = z([['des Mars', 1.52], ['des Jupiter', 5.20], ['der Venus', .723], ['des Zwergplaneten Ceres', 2.77]]), [m, T] = z([['Uranus', 84.0], ['Saturn', 29.5], ['Neptun', 165], ['Merkur', .241]]); return { n, a, m, T }; },
  text: p => R`Die Erde hat die große Halbachse $1\E{AE}$ und die Umlaufdauer $1\E{a}$ (ein Jahr).`,
  parts: p => [
    { q: R`Die große Halbachse ${p.n} beträgt $${num(p.a)}\E{AE}$. Berechnen Sie die Umlaufdauer in Jahren.`, typ: 'num', sy: 'T', val: p.a ** 1.5, unit: R`\mathrm{a}`, be: 3, fallen: [[p.a ** 3, 'Das ist $T^2$. Ziehen Sie noch die Wurzel.'], [p.a ** (2 / 3), 'Exponenten vertauscht: $T^2\\sim a^3$'], [p.a, R`$T$ und $a$ sind nicht proportional zueinander.`]] },
    { q: R`${p.m} braucht für einen Umlauf $${num(p.T)}$ Jahre. Berechnen Sie die große Halbachse in AE.`, typ: 'num', sy: 'a', val: p.T ** (2 / 3), unit: R`\mathrm{AE}`, be: 3, fallen: [[p.T ** 2, 'Das ist $a^3$. Ziehen Sie noch die dritte Wurzel.'], [p.T ** 1.5, 'Exponenten vertauscht: $T^2\\sim a^3$'], [p.T, 'Es fehlt noch die Potenz: $a^3\\sim T^2$']] }],
  tipps: () => [R`$\frac{T_1^2}{a_1^3}=\frac{T_2^2}{a_2^3}$. Vergleichen Sie mit der Erde.`, R`Mit $a$ in AE und $T$ in Jahren gilt für Körper, die um die Sonne laufen: $T^2=a^3$ (Zahlenwerte).`],
  lsg: p => R`<p>Vergleich mit der Erde: $\frac{T^2}{a^3}=\frac{(1\E{a})^2}{(1\E{AE})^3}$</p><p>a) $$T=\sqrt{\Bigl(\frac{a}{1\E{AE}}\Bigr)^3}\cdot1\E{a}=\sqrt{${num(p.a)}^3}\E{a}=${num(p.a ** 1.5)}\E{a}$$ b) $$a=\sqrt[3]{\Bigl(\frac{T}{1\E{a}}\Bigr)^2}\cdot1\E{AE}=\sqrt[3]{${num(p.T)}^2}\E{AE}=${num(p.T ** (2 / 3))}\E{AE}$$</p>` });

T({ id: 'W10', ch: 'W', t: 'Drittes Kepler’sches Gesetz: Jupitermonde', afb: 2,
  gen: z => { const [n, a] = z([['Europa', 671], ['Ganymed', 1070], ['Kallisto', 1883]]); return { n, a }; },
  text: p => R`Der Jupitermond Io hat die große Halbachse $422\,000\E{km}$ und die Umlaufdauer $1{,}77$ Tage. Der Mond ${p.n} hat die große Halbachse $${p.a >= 1000 ? Math.floor(p.a / 1000) + '\\,' + String(p.a % 1000).padStart(3, '0') : p.a}\,000\E{km}$.`,
  parts: p => { const T = 1.77 * (p.a / 422) ** 1.5; return [
    { q: `Berechnen Sie die Umlaufdauer von ${p.n} in Tagen.`, typ: 'num', sy: 'T', val: T, unit: R`\mathrm{d}`, be: 3, fallen: [[1.77 * p.a / 422, '$T$ ist nicht proportional zu $a$. Es gilt $T^2\\sim a^3$.'], [1.77 * (p.a / 422) ** (2 / 3), 'Exponenten vertauscht?'], [1.77 ** 2 * (p.a / 422) ** 3, 'Das ist $T^2$. Ziehen Sie noch die Wurzel.']] },
    { q: 'Beurteilen Sie die Aussagen zum dritten Kepler’schen Gesetz.', typ: 'tf', be: 3, rows: [
      [R`Für Io und ${'X'} hat $\frac{T^2}{a^3}$ denselben Wert.`.replace('X', p.n), 1, 'Beide umkreisen denselben Zentralkörper.'],
      [R`Für Io und den Erdmond hat $\frac{T^2}{a^3}$ denselben Wert.`, 0, R`Der Wert $\frac{4\pi^2}{GM}$ hängt von der Masse $M$ des Zentralkörpers ab. Jupiter und Erde haben verschiedene Massen.`],
      [R`Ist $\frac{T^2}{a^3}$ klein, dann ist die Masse des Zentralkörpers groß.`, 1, R`$\frac{T^2}{a^3}=\frac{4\pi^2}{GM}$, also umgekehrt proportional zu $M$.`]] }]; },
  tipps: () => ['Vergleichen Sie mit Io, nicht mit der Erde. Warum?', R`$T_2=T_1\cdot\sqrt{\Bigl(\frac{a_2}{a_1}\Bigr)^3}$`],
  lsg: p => R`<p>a) $$\frac{T_2^2}{a_2^3}=\frac{T_1^2}{a_1^3}\;\Rightarrow\;T_2=T_1\sqrt{\Bigl(\frac{a_2}{a_1}\Bigr)^3}=1{,}77\E{d}\cdot\sqrt{\Bigl(\frac{${p.a}}{422}\Bigr)^3}=${num(1.77 * (p.a / 422) ** 1.5)}\E{d}$$ b) wahr, falsch, wahr</p>` });

T({ id: 'W11', ch: 'W', t: 'Komet auf langgestreckter Bahn', afb: 3,
  gen: z => { const [n, T, P] = z([['Der Halley’sche Komet', 76, .59], ['Der Komet Tempel-Tuttle', 33.2, .98], ['Der Komet Tuttle', 13.6, 1.03], ['Der Komet Swift-Tuttle', 133, .96]]); return { n, T, P }; },
  text: p => R`${p.n} umläuft die Sonne in $${p.T === 76 || p.T === 133 ? p.T : num(p.T)}$ Jahren. Sein Perihelabstand beträgt $${fx(p.P, 2)}\E{AE}$.`,
  parts: p => { const a = p.T ** (2 / 3), A = 2 * a - p.P; return [
    { q: 'Berechnen Sie die große Halbachse in AE.', typ: 'num', sy: 'a', val: a, unit: R`\mathrm{AE}`, be: 3, fallen: [[p.T ** 1.5, 'Exponenten vertauscht: $T^2\\sim a^3$'], [p.T ** 2, 'Ziehen Sie noch die dritte Wurzel.']] },
    { q: 'Berechnen Sie den größten Abstand des Kometen von der Sonne.', typ: 'num', sy: R`\ra`, val: A, unit: R`\mathrm{AE}`, be: 2, fallen: [[2 * a, 'Das ist die ganze Hauptachse. Ziehen Sie den Perihelabstand ab.'], [a - p.P, 'Das ist die lineare Exzentrizität $e$.']] },
    { q: R`Berechnen Sie die numerische Exzentrizität der Bahn.`, typ: 'num', sy: R`\varepsilon`, val: (a - p.P) / a, unit: '', be: 2, tol: .012, fallen: [] },
    { q: 'Den größten Teil seiner Umlaufzeit verbringt der Komet …', typ: 'mc', be: 1, opts: [['weit weg von der Sonne, weil er dort langsam ist', 1], ['nahe bei der Sonne, weil er dort stark angezogen wird', 0], ['überall gleich lang, weil $T$ konstant ist', 0]] }]; },
  tipps: () => ['Vergleichen Sie mit der Erde: $T^2=a^3$ mit $T$ in Jahren und $a$ in AE.', R`$\rp+\ra=2a$`, R`$e=a-\rp$ und $\varepsilon=\frac ea$`],
  lsg: p => { const a = p.T ** (2 / 3); return R`<p>a) $$a=\sqrt[3]{${String(p.T).replace('.', '{,}')}^2}\E{AE}=${num(a)}\E{AE}$$ b) $$\ra=2a-\rp=2\cdot${num(a)}\E{AE}-${fx(p.P, 2)}\E{AE}=${num(2 * a - p.P)}\E{AE}$$ c) $$\varepsilon=\frac{a-\rp}{a}=${num((a - p.P) / a)}$$ d) Nach dem zweiten Kepler’schen Gesetz ist er in Sonnenferne am langsamsten, dort hält er sich am längsten auf.</p>`; } });

T({ id: 'W12', ch: 'W', t: 'Herleitung: Kepler 3 aus dem Gravitationsgesetz', afb: 2,
  gen: () => ({}), text: () => 'Für Kreisbahnen lässt sich das dritte Kepler’sche Gesetz aus Newtons Gravitationsgesetz herleiten.',
  parts: () => [{ q: 'Bringen Sie die Schritte in die richtige Reihenfolge.', typ: 'order', be: 4, items: [
    R`Ansatz: $\FZ=\FG$, also $m\,\omega^2\,r=G\frac{m\,M}{r^2}$`, R`$\omega=\frac{2\pi}{T}$ einsetzen und $m$ kürzen: $\frac{4\pi^2}{T^2}\,r=\frac{GM}{r^2}$`, R`Nach $\frac{T^2}{r^3}$ auflösen: $\frac{T^2}{r^3}=\frac{4\pi^2}{GM}$`, 'Die rechte Seite enthält nur die Masse des Zentralkörpers. Sie ist also für alle seine Begleiter gleich.'] }],
  tipps: () => ['Der Schluss „gilt für alle Begleiter“ kann erst am Ende stehen, wenn die Formel bekannt ist.'],
  lsg: () => R`$$m\omega^2r=G\frac{mM}{r^2}\;\Rightarrow\;\frac{4\pi^2}{T^2}r=\frac{GM}{r^2}\;\Rightarrow\;\frac{T^2}{r^3}=\frac{4\pi^2}{GM}=\text{konst.}$$` });

T({ id: 'W13', ch: 'W', t: 'Schwarzes Loch im Zentrum der Milchstraße', afb: 3,
  gen: () => ({}),
  text: () => R`Der Stern S2 umkreist das unsichtbare Zentrum der Milchstraße auf einer Ellipse mit großer Halbachse $1{,}53\cdot10^{14}\E{m}$ in $16{,}0$ Jahren. Auch hier gilt $\frac{T^2}{a^3}=\frac{4\pi^2}{GM}$. Sonnenmasse: $1{,}99\cdot10^{30}\E{kg}$, $1\E{a}=3{,}156\cdot10^7\E{s}$.`,
  parts: () => { const M = 4 * Math.PI ** 2 * 1.53e14 ** 3 / (GK * (16 * 3.156e7) ** 2); return [
    { q: 'Berechnen Sie die Masse des Zentralkörpers in Kilogramm.', typ: 'num', sy: 'M', val: M, unit: R`\mathrm{kg}`, be: 3, fallen: [[M * 3.156e7 ** 2, 'Rechnen Sie die Umlaufdauer in Sekunden um.'], [M / (4 * Math.PI ** 2), R`Es fehlt der Faktor $4\pi^2$.`]] },
    { q: 'Geben Sie das Ergebnis in Millionen Sonnenmassen an.', typ: 'num', sy: R`\frac{M}{M_\odot}`, val: M / 1.99e36, unit: R`\text{Mio.}`, be: 1, fallen: [[M / 1.99e30, 'Gefragt ist die Angabe in Millionen.']] },
    { q: 'Warum darf man hier nicht einfach $T^2=a^3$ mit Jahren und AE verwenden?', typ: 'mc', be: 1, opts: [['Weil diese Form nur für die Sonne als Zentralkörper gilt.', 1], ['Weil S2 eine viel größere Masse hat als ein Planet.', 0], ['Weil die Bahn eine Ellipse und kein Kreis ist.', 0]] }]; },
  tipps: () => [R`Stellen Sie nach $M$ um: $M=\frac{4\pi^2a^3}{G\,T^2}$`, '$T$ in Sekunden einsetzen'],
  lsg: () => { const T = 16 * 3.156e7, M = 4 * Math.PI ** 2 * 1.53e14 ** 3 / (GK * T * T); return R`<p>a) $$M=\frac{4\pi^2a^3}{G\,T^2}=\frac{4\pi^2\cdot(1{,}53\cdot10^{14}\E{m})^3}{\Gk\cdot(${num(T)}\E{s})^2}=${num(M)}\E{kg}$$ b) $$\frac{M}{M_\odot}=\frac{${num(M)}}{1{,}99\cdot10^{30}}\approx${num(M / 1.99e36, 2)}\text{ Millionen}$$ c) $\frac{T^2}{a^3}$ hängt von der Masse des Zentralkörpers ab. Nur bei der Sonne ergibt sich $1\,\frac{\mathrm{a}^2}{\mathrm{AE}^3}$.</p>`; } });

/* ================= GRUNDWISSEN ================= */
const ACHT = ['O', 'NO', 'N', 'NW', 'W', 'SW', 'S', 'SO'], VIER = ['O', 'N', 'W', 'S'];
const lorF = () => ({ q: rnd([1, -1]), B: rnd(['out', 'in']), geg: 'v', d: rnd(ACHT) });
const lorV = () => ({ ...lorF(), geg: 'F' });
const lorPar = geg => { const B = rnd(VIER), [x, y] = RI[B]; return { q: rnd([1, -1]), B, geg, d: rnd([B, riName([-x, -y, 0])]) }; };
const lorEb = geg => { const B = rnd(VIER), q = RI[B][0] ? ['N', 'S'] : ['O', 'W']; return { q: rnd([1, -1]), B, geg, d: rnd(q) }; };
const lorAus = geg => ({ q: rnd([1, -1]), B: rnd(VIER), geg, d: rnd(['out', 'in']) });
function verschieden(fs) { const o = [], s = new Set(); fs.forEach(f => { let c, k, n = 0; do { c = f(); k = JSON.stringify(c); } while (s.has(k) && n++ < 50); s.add(k); o.push(c); }); return o; }
const lorErkl = (c, i) => {
  const a = lorentz(c), b = 'abcdef'[i] + ') ';
  if (a === 'none') return b + (c.geg === 'v' ? R`$\vec v$ verläuft parallel zu den Feldlinien. Es wirkt keine Lorentzkraft, das Teilchen fliegt geradlinig gleichförmig weiter.` : R`Nicht möglich: Die Lorentzkraft steht immer senkrecht zum Magnetfeld, hier wäre sie parallel dazu.`);
  return b + (c.q > 0 ? 'positive Ladung, rechte Hand: ' : 'negative Ladung, linke Hand: ') + (c.geg === 'v' ? R`$\vec F_\mathrm{L}$ zeigt ` : R`$\vec v$ zeigt `) + RN[a] + '.';
};
const lorLsg = p => '<p>Dreifingerregel: Daumen in Richtung $\\vec v$, Zeigefinger in Richtung $\\vec B$, Mittelfinger in Richtung $\\vec F_\\mathrm{L}$. Rechte Hand für positive, linke Hand für negative Ladung.</p>' + p.c.map((c, i) => `<p>${lorErkl(c, i)}</p>`).join('')
  + (p.c.some(c => c.geg === 'F' && lorentz(c) !== 'none') ? R`<p class="klein">Bei gesuchter Geschwindigkeit ist die Richtung senkrecht zum Feld gemeint. Ein Anteil von $\vec v$ parallel zu $\vec B$ hätte keinen Einfluss auf die Kraft.</p>` : '');
const LT = ['Nehmen Sie die rechte Hand bei positiver (rot), die linke Hand bei negativer Ladung (blau).', 'Daumen: $\\vec v$ (Ursache), Zeigefinger: $\\vec B$ (Vermittlung), Mittelfinger: $\\vec F_\\mathrm{L}$ (Wirkung). Punkte: Feld zeigt aus der Ebene heraus. Kreuze: Feld zeigt hinein.', 'Prüfen Sie zuerst: Steht der gegebene Pfeil überhaupt senkrecht zum Feld?'];
const lorT = (id, t, afb, text, gen) => T({ id, ch: 'B', t, afb, gen, text: () => text, parts: p => [{ q: '', typ: 'lor', be: p.c.length, cases: p.c }], tipps: () => LT, lsg: lorLsg });
const LTXT = 'Ein geladenes Teilchen (rot: positiv, blau: negativ) bewegt sich in einem Magnetfeld. ';
lorT('B1', 'Lorentzkraft: Kraftrichtung gesucht', 1, LTXT + 'Geben Sie jeweils die Richtung der Lorentzkraft an.', () => ({ c: verschieden([lorF, lorF, lorF, lorF]) }));
lorT('B2', 'Lorentzkraft: Bewegungsrichtung gesucht', 2, LTXT + 'Gegeben ist die Lorentzkraft. Geben Sie jeweils die Bewegungsrichtung an (senkrecht zum Feld).', () => ({ c: verschieden([lorV, lorV, lorV, lorV]) }));
lorT('B3', 'Lorentzkraft: Feld in der Zeichenebene', 2, LTXT + 'Geben Sie jeweils die fehlende Größe an oder stellen Sie fest, dass dies nicht möglich ist.', () => ({ c: verschieden([() => lorPar('v'), () => lorEb('v'), () => lorEb('F'), () => lorAus(rnd(['v', 'F']))]) }));
lorT('B4', 'Lorentzkraft: gemischt wie in der Schulaufgabe', 2, LTXT + 'Ergänzen Sie, wenn möglich, jeweils die fehlende Größe (Bewegungsrichtung oder Richtung der Lorentzkraft).', () => ({ c: shuffle(verschieden([lorF, lorF, lorV, lorV, () => lorPar(rnd(['v', 'v', 'F'])), () => lorEb(rnd(['v', 'F']))])) }));

T({ id: 'B5', ch: 'B', t: 'Lorentzkraft: Aussagen prüfen', afb: 2, gen: () => ({}), text: () => '',
  parts: () => [{ q: 'Beurteilen Sie die Aussagen.', typ: 'tf', be: 6, rows: [
    ['Auf ein ruhendes geladenes Teilchen wirkt im Magnetfeld keine Lorentzkraft.', 1, 'Nur bewegte Ladungen erfahren eine Lorentzkraft.'],
    ['Ein Neutron wird im Magnetfeld durch die Lorentzkraft abgelenkt.', 0, 'Das Neutron ist elektrisch neutral.'],
    ['Fliegt ein Elektron entlang der Feldlinien, wird es nicht abgelenkt.', 1, R`$\vec v$ ist parallel zu $\vec B$, also keine Lorentzkraft.`],
    ['Die Lorentzkraft macht ein Teilchen im homogenen Magnetfeld schneller.', 0, R`Sie steht immer senkrecht auf $\vec v$ und ändert nur die Richtung.`],
    ['Proton und Elektron mit gleicher Geschwindigkeit werden in entgegengesetzte Richtungen abgelenkt.', 1, 'Das Vorzeichen der Ladung kehrt die Kraftrichtung um.'],
    ['Die Lorentzkraft zeigt immer in Richtung der magnetischen Feldlinien.', 0, R`Sie steht senkrecht auf $\vec B$ und auf $\vec v$.`]] }],
  tipps: () => [R`Die Lorentzkraft steht immer senkrecht auf $\vec v$ und auf $\vec B$.`], lsg: () => '<p>wahr, falsch, wahr, falsch, wahr, falsch</p>' });

T({ id: 'B6', ch: 'B', t: 'Wagen rollt ins Tal und auf eine Anhöhe', afb: 2,
  gen: z => { const [m, h0, h2] = z([[.80, 4.5, 1.5], [1.5, 5.0, 2.5], [.95, 5.5, 3.0], [1.4, 4.0, 1.2], [.60, 6.5, 2.4]]); return { m, h0, h2 }; },
  text: p => R`Ein Transportwagen der Masse $${num(p.m, 2)}\E{t}$ steht in A in der Höhe $h_0=${fx(p.h0, 1)}\E{m}$. Er wird losgelassen und rollt durch das Tal B auf die Anhöhe C mit $h_2=${fx(p.h2, 1)}\E{m}$. Reibungseffekte werden vernachlässigt.`,
  fig: p => figProfil(p.h0, p.h2),
  parts: p => { const v = Math.sqrt(2 * g0 * p.h0), E = p.m * 1000 * g0 * (p.h0 - p.h2); return [
    { q: 'Berechnen Sie die Geschwindigkeit $v_1$ im Punkt B.', typ: 'num', sy: 'v_1', val: v, unit: R`\frac{\mathrm{m}}{\mathrm{s}}`, be: 3, tol: .02, fallen: [[v * v, 'Wurzel vergessen?'], [Math.sqrt(g0 * p.h0), R`Der Faktor $\frac12$ aus $E_\mathrm{kin}=\frac12mv^2$ fehlt.`], [v * 3.6, R`Das Ergebnis ist in $\frac{\mathrm{km}}{\mathrm{h}}$. Gefragt sind $\frac{\mathrm{m}}{\mathrm{s}}$.`]] },
    { q: 'Berechnen Sie die kinetische Energie im Punkt C.', typ: 'num', sy: R`E_\mathrm{kin,C}`, val: E / 1000, unit: R`\mathrm{kJ}`, be: 3, fallen: [[E, 'Das ist der Wert in Joule. Gefragt sind Kilojoule.'], [p.m * g0 * p.h0, 'Das ist die Energie in B. In C ist ein Teil wieder potentielle Energie.'], [p.m * g0 * p.h2, 'Das ist die potentielle Energie in C.']] },
    { q: 'Berechnen Sie die Geschwindigkeit $v_2$ im Punkt C.', typ: 'num', sy: 'v_2', val: Math.sqrt(2 * g0 * (p.h0 - p.h2)), unit: R`\frac{\mathrm{m}}{\mathrm{s}}`, be: 2, fallen: [[v - Math.sqrt(2 * g0 * p.h2), 'Geschwindigkeiten darf man hier nicht subtrahieren. Rechnen Sie mit den Energien.']] }]; },
  tipps: () => ['Wie groß ist die Gesamtenergie in A? Wählen Sie das Nullniveau der Höhe in B.', R`A nach B: $m\,g\,h_0=\frac12\,m\,v_1^2$`, R`A nach C: $m\,g\,h_0=E_\mathrm{kin,C}+m\,g\,h_2$. Setzen Sie die Masse in kg ein.`],
  lsg: p => { const v = Math.sqrt(2 * g0 * p.h0), E = p.m * 1000 * g0 * (p.h0 - p.h2); return R`<p>Energieerhaltung, Nullniveau in B, $m=${num(p.m * 1000)}\E{kg}$</p><p>a) $$mgh_0=\tfrac12mv_1^2\;\Rightarrow\;v_1=\sqrt{2gh_0}=\sqrt{2\cdot9{,}81\mss\cdot${fx(p.h0, 1)}\E{m}}=${num(v)}\ms$$ b) $$E_\mathrm{kin,C}=mgh_0-mgh_2=mg(h_0-h_2)$$ $$E_\mathrm{kin,C}=${num(p.m * 1000)}\E{kg}\cdot9{,}81\mss\cdot${fx(p.h0 - p.h2, 1)}\E{m}=${num(E)}\E{J}=${num(E / 1000)}\E{kJ}$$ c) $$v_2=\sqrt{\frac{2E_\mathrm{kin,C}}{m}}=\sqrt{2g(h_0-h_2)}=${num(Math.sqrt(2 * g0 * (p.h0 - p.h2)))}\ms$$</p>`; } });

T({ id: 'B7', ch: 'B', t: 'Skaterin in der Halfpipe', afb: 2,
  gen: z => { const [m, h, v] = z([[55, 1.8, 3.0], [60, 2.0, 2.5], [48, 1.5, 4.0], [65, 2.4, 3.5]]); return { m, h, v }; },
  text: p => R`Eine Skaterin (Masse mit Board $${p.m}\E{kg}$) fährt in der Höhe $${fx(p.h, 1)}\E{m}$ über dem tiefsten Punkt mit der Geschwindigkeit $${fx(p.v, 1)}\ms$ in eine Halfpipe. Reibungseffekte werden vernachlässigt.`,
  parts: p => { const v = Math.sqrt(p.v ** 2 + 2 * g0 * p.h); return [
    { q: 'Berechnen Sie ihre Geschwindigkeit am tiefsten Punkt.', typ: 'num', sy: 'v', val: v, unit: R`\frac{\mathrm{m}}{\mathrm{s}}`, be: 3, tol: .02, fallen: [[Math.sqrt(2 * g0 * p.h), 'Sie haben die Anfangsgeschwindigkeit vergessen.'], [p.v + Math.sqrt(2 * g0 * p.h), 'Geschwindigkeiten darf man hier nicht addieren. Addieren Sie die Energien.']] },
    { q: 'Berechnen Sie, welche Höhe sie auf der anderen Seite höchstens erreicht.', typ: 'num', sy: R`h_\mathrm{max}`, val: p.h + p.v ** 2 / (2 * g0), unit: R`\mathrm{m}`, be: 3, tol: .02, fallen: [[p.h, 'Das wäre die Höhe ohne Anfangsgeschwindigkeit.'], [p.v ** 2 / (2 * g0), 'Das ist nur der Zugewinn durch die Anfangsgeschwindigkeit.']] },
    { q: 'Eine zweite Person mit größerer Masse fährt genauso los. Am tiefsten Punkt ist sie …', typ: 'mc', be: 1, opts: [['genauso schnell', 1], ['schneller', 0], ['langsamer', 0]] }]; },
  tipps: () => [R`Am Start hat sie schon kinetische und potentielle Energie.`, R`$m\,g\,h+\frac12\,m\,v_0^2=\frac12\,m\,v^2$`, 'b) Im höchsten Punkt ist die kinetische Energie null.'],
  lsg: p => R`<p>a) $$mgh+\tfrac12mv_0^2=\tfrac12mv^2\;\Rightarrow\;v=\sqrt{v_0^2+2gh}$$ $$v=\sqrt{(${fx(p.v, 1)}\ms)^2+2\cdot9{,}81\mss\cdot${fx(p.h, 1)}\E{m}}=${num(Math.sqrt(p.v ** 2 + 2 * g0 * p.h))}\ms$$ b) $$mgh+\tfrac12mv_0^2=mgh_\mathrm{max}\;\Rightarrow\;h_\mathrm{max}=h+\frac{v_0^2}{2g}=${num(p.h + p.v ** 2 / (2 * g0))}\E{m}$$ c) Die Masse kürzt sich heraus.</p>` });

T({ id: 'B8', ch: 'B', t: 'Energieerhaltung: Aussagen prüfen', afb: 2, gen: () => ({}), text: () => 'Ein Wagen startet aus der Ruhe in der Höhe $h_0$ und rollt reibungsfrei ins Tal und auf eine niedrigere Anhöhe.', fig: () => figProfil(5, 2),
  parts: () => [{ q: 'Beurteilen Sie die Aussagen.', typ: 'tf', be: 6, rows: [
    ['Bei doppelter Starthöhe ist der Wagen im Tal doppelt so schnell.', 0, R`$v_1=\sqrt{2gh_0}$, also nur $\sqrt2$-mal so schnell.`],
    ['Bei doppelter Masse ist die kinetische Energie im Tal doppelt so groß.', 1, R`$E_\mathrm{kin}=mgh_0$`],
    ['Bei doppelter Masse ist die Geschwindigkeit im Tal größer.', 0, 'Die Masse kürzt sich heraus.'],
    ['Ist der Hang bei gleicher Starthöhe steiler, ist der Wagen im Tal schneller.', 0, 'Ohne Reibung zählt nur der Höhenunterschied. Er ist nur früher unten.'],
    ['Die Summe aus kinetischer und potentieller Energie ist in B und C gleich.', 1, 'Das ist die Energieerhaltung ohne Reibung.'],
    ['Eine Anhöhe, die höher als $h_0$ liegt, erreicht der Wagen nicht.', 1, 'Dafür reicht die Gesamtenergie $mgh_0$ nicht aus.']] }],
  tipps: () => [R`Alles steckt in $m\,g\,h_0=\frac12\,m\,v_1^2$.`], lsg: () => '<p>falsch, wahr, falsch, falsch, wahr, wahr</p>' });
