// Kölner Dom: Maße in Metern, Grundriss nach OpenStreetMap (Pfeiler, Querhaus und Chor sitzen an ihrer echten Stelle).
// Arten: 10 Werkstein, 11 Buntglas, 12 Bleidach (siehe shader.js)
const S = 0x9c8b8a, H = 0xb9a59d, D = 0x7c6d73, BLEI = 0x8b8f94, GOLD = 0xffc94d, ST = 10, GL = 11, DA = 12;
const W = (r, i, n, o = 0) => { const a = (i / n) * Math.PI * 2 + o; return [r * Math.cos(a), r * Math.sin(a)]; };

// Alle Wandteile liegen in einer Ebene y = konstant und schauen nach -y. Gedreht wird mit b.at.
const flach = (b, P, y, col, k = ST) => { for (let i = 1; i < P.length - 1; i++) b.tri([P[0][0], y, P[0][1]], [P[i][0], y, P[i][1]], [P[i + 1][0], y, P[i + 1][1]], col, k); };
// Band zwischen zwei Linien mit gleich vielen Punkten, mit Tiefe nach hinten (bis y1)
function band(b, A, I, y, y1, col) {
  for (let i = 0; i < A.length - 1; i++) {
    const a = A[i], c = A[i + 1], e = I[i], f = I[i + 1];
    b.quad([a[0], y, a[1]], [c[0], y, c[1]], [f[0], y, f[1]], [e[0], y, e[1]], col, ST);
    b.quad([e[0], y, e[1]], [f[0], y, f[1]], [f[0], y1, f[1]], [e[0], y1, e[1]], D, ST);
  }
}
// Spitzbogen von rechts unten über die Spitze nach links unten; z ist der Fuß, h die ganze Höhe
function bogen(x, z, w, h, n = 4) {
  const k = z + h - w * .866, P = [[x + w / 2, z]];
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 3; P.push([x - w / 2 + w * Math.cos(a), k + w * Math.sin(a)]); }
  for (let i = n - 1; i >= 0; i--) { const a = i / n * Math.PI / 3; P.push([x + w / 2 - w * Math.cos(a), k + w * Math.sin(a)]); }
  P.push([x - w / 2, z]); return P;
}
const kreis = (x, z, r, n) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(i / n * 6.28319), z + r * Math.sin(i / n * 6.28319)]);
const ring = (b, x, z, r, d, y, y1, n = 8, col = H) => band(b, kreis(x, z, r, n), kreis(x, z, r - d, n), y, y1, col);
const stab = (b, x, z, w, h, y, col = H) => flach(b, [[x - w / 2, z], [x + w / 2, z], [x + w / 2, z + h], [x - w / 2, z + h]], y, col);
// Kreuzblume
function blume(b, x, y, z, s, col = H) { b.rund(x, y, z, [[s * .18, 0], [s * .22, s * .5], [s * .75, s * .85], [s * .2, s * 1.15], [0, s * 1.8]], col, 4, ST); }
// Fiale: schlanker Pfeiler mit Spitze
function fiale(b, x, y, z, s, schaft, spitz, col = S) {
  const h = s / 2; if (schaft) b.rund(x, y, z, [[h * 1.414, 0], [h * 1.414, schaft]], col, 4, ST, Math.PI / 4);
  b.rund(x, y, z + schaft, [[h * 1.75, 0], [h * 1.1, spitz * .12], [h * .22, spitz * .86], [h * .7, spitz * .9], [0, spitz]], H, 4, ST, Math.PI / 4);
}
// Wimperg: durchbrochener Giebel über einem Fenster
function wimperg(b, x, z, w, h, y, fein = true) {
  band(b, [[x + w / 2, z], [x, z + h], [x - w / 2, z]], [[x + w / 2 - .09 * w - .25, z], [x, z + h - .2 * h - .4], [x - w / 2 + .09 * w + .25, z]], y, y + .5, H);
  if (fein) { ring(b, x, z + h * .3, w * .17, w * .045 + .08, y + .1, y + .4, 8); for (const s of [-1, 1]) for (const t of [.3, .6]) b.spitze(x + s * w / 2 * (1 - t), y + .25, z + h * t, .28, .9, H, 4); }
  blume(b, x, y + .25, z + h - .2, Math.max(.7, w * .16));
}
// Maßwerkfenster: Glas, Rahmen, Stäbe und Rosen im Bogenfeld
function fenster(b, x, z, w, h, y, n = 3, o = {}) {
  const r = o.r || .4, k = z + h - w * .866, A = bogen(x, z, w + r * 2, h + r * 1.6), I = bogen(x, z, w, h);
  flach(b, I, y - .06, o.glas || 0xffb45e, GL); band(b, A, I, y - .6, y - .05, H);
  for (let i = 1; i < n; i++) stab(b, x - w / 2 + w * i / n, z, i * 2 === n ? .34 : .22, k - z + .12 * w, y - .3);
  if (o.quer) for (const q of o.quer) stab(b, x, z + q, w, .35, y - .32);
  if (n > 2) { ring(b, x, k + w * .36, w * .22, w * .055 + .05, y - .34, y - .1, 10); for (const s of [-1, 1]) ring(b, x + s * w * .25, k + w * .02, w * .17, w * .045 + .04, y - .3, y - .1, 8); }
  else ring(b, x, k + w * .34, w * .22, w * .07, y - .3, y - .1, 8);
  if (o.giebel) wimperg(b, x, z + h - w * .45, w + r * 2 + .9, o.giebel, y - .9, o.fein !== false);
}
// Blendbögen auf geschlossener Wand
function blenden(b, x, z, w, h, n, y) { const s = w / n; for (let i = 0; i < n; i++) { const X = x - w / 2 + s * (i + .5); band(b, bogen(X, z, s * .96, h, 2), bogen(X, z, s * .62, h - s * .25, 2), y - .22, y, H); } }
// Brüstung mit Pfosten
function bruestung(b, x0, x1, z, y, h = 1.3) { const L = x1 - x0, n = Math.max(1, Math.round(L / 1.1)); b.box((x0 + x1) / 2, y, z + h - .25, L, .3, .25, H, ST); b.box((x0 + x1) / 2, y, z - .45, L, .8, .5, H, ST); for (let i = 0; i <= n; i++) stab(b, x0 + L * i / n, z, .3, h - .2, y, H); }
// Portal mit gestuftem Gewände
function portal(b, x, w, h, y, giebel) {
  for (let i = 0; i < 4; i++) { const q = w + (3 - i) * 1.1, p = h + (3 - i) * .95; band(b, bogen(x, 0, q + 1.1, p + .95), bogen(x, 0, q, p), y - 1.5 + i * .38, y - 1.1 + i * .38, i % 2 ? S : H); }
  const k = h - w * .866; flach(b, bogen(x, 0, w, h), y - .05, 0x8c7468); flach(b, [[x - w / 2, 0], [x + w / 2, 0], [x + w / 2, k], [x - w / 2, k]], y - .1, 0x5b3430, 0);
  stab(b, x, 0, .5, k, y - .25); stab(b, x, k - .1, w, .5, y - .25); for (let i = 0; i < 5; i++) b.rund(x + (i - 2) * w * .15, y - .25, k + .5, [[.28, 0], [.2, 1.5], [0, 2]], H, 5, ST);
  for (const s of [-1, 1]) flach(b, [[x + s * w / 4 - .35, 1], [x + s * w / 4 + .35, 1], [x + s * w / 4 + .35, k - 1], [x + s * w / 4 - .35, k - 1]], y - .14, 0xffb45e, 3);
  if (giebel) { const g = w + 6.4; flach(b, [[x + g / 2, h * .72], [x, h * .72 + giebel], [x - g / 2, h * .72]], y - .01, S); wimperg(b, x, h * .72, g, giebel, y - 1.9); }
}
// Strebebogen von (y0,z0) außen nach (y1,z1) innen
function strebe(b, x, y0, z0, y1, z1, d = .8, t = 1.1) {
  const n = 4, P = i => { const q = i / n; return [y0 + (y1 - y0) * q, z0 + (z1 - z0) * q, z0 + (z1 - z0) * q - t - 2.4 * Math.pow(Math.abs(q - .42) / .58, 2)]; };
  for (let i = 0; i < n; i++) { const A = P(i), B = P(i + 1), l = x - d / 2, r = x + d / 2;
    b.quad([r, A[0], A[2]], [r, B[0], B[2]], [r, B[0], B[1]], [r, A[0], A[1]], S, ST); b.quad([l, B[0], B[2]], [l, A[0], A[2]], [l, A[0], A[1]], [l, B[0], B[1]], S, ST);
    b.quad([l, A[0], A[1]], [r, A[0], A[1]], [r, B[0], B[1]], [l, B[0], B[1]], H, ST); b.quad([r, A[0], A[2]], [l, A[0], A[2]], [l, B[0], B[2]], [r, B[0], B[2]], D, ST); }
}
// Strebewerk einer Achse: äußerer und mittlerer Pfeiler, je zwei Bögen
function strebewerk(b, x, aussen, mitte, innen) {
  b.box(x, -aussen - 1.7, 0, 2, 4.6, 12, S, ST); b.box(x, -aussen - 1.3, 12, 1.8, 3.8, 11, S, ST); b.box(x, -aussen - .9, 23, 1.6, 2.8, 7, S, ST);
  fiale(b, x, -aussen - 2.9, 23, 1.1, 2, 6); fiale(b, x, -aussen - .9, 30, 1.7, 3, 9);
  if (mitte) { b.box(x, -mitte, 19, 1.5, 2.2, 17, S, ST); fiale(b, x, -mitte, 36, 1.6, 3, 9.5); strebe(b, x, -aussen, 27, -mitte, 31); strebe(b, x, -aussen, 21.5, -mitte, 25); strebe(b, x, -mitte, 35.5, -innen, 41.5); strebe(b, x, -mitte, 28.5, -innen, 34); }
  else { strebe(b, x, -aussen, 28.5, -innen, 40.5); strebe(b, x, -aussen, 21.5, -innen, 32.5); }
}
// Obergaden einer Achse: großes Fenster über Triforium, Galerie und Wimperg
function oben(b, x, w, y) { fenster(b, x, 22.5, w * .74, 21, y, 4, { quer: [5.2], giebel: 8.6 }); bruestung(b, x - w / 2, x + w / 2, 45.4, y - .5); fiale(b, x - w / 2, y - .5, 43, .9, 3.2, 5.5); }
const unten = (b, x, w, y) => { fenster(b, x, 5, w * .6, 13, y, 4, { giebel: 5.4 }); blenden(b, x, .8, w * .66, 3.4, 4, y); bruestung(b, x - w / 2, x + w / 2, 20.4, y - .4); };

function turm(b, y) {
  b.at(-58, y, 0, 0, c => {
    const E = 10, hoch = [[0, 22.5, 3.2], [22.5, 46, 2.3], [46, 69, 1.5]];
    c.box(0, 0, 0, 20, 20, 69, S, ST);
    for (let s = 0; s < 4; s++) c.at(0, 0, 0, s * 90, f => {
      const innen = (s === 2 && y < 0) || (s === 0 && y > 0), west = s === 3; // Seiten zum Mittelbau, Westseite
      hoch.forEach(([z0, z1, t], i) => {
        if (innen && i < 2) return;
        const q = [3, 2.5, 2][i];
        for (const x of [-E + q / 2 - .6, E - q / 2 + .6, 0]) { const m = x === 0; if (m && i === 0 && west) continue; f.box(x, -E - t / 2 * (m ? .7 : 1), z0, m ? q * .6 : q, t * (m ? .7 : 1), z1 - z0 - 2, S, ST); stab(f, x, z0 + 2, .3, z1 - z0 - 6, -E - t * (m ? .7 : 1) - .03, D); wimperg(f, x, z1 - 5, (m ? q * .6 : q) + .3, 4, -E - t * (m ? .7 : 1) - .2, false); fiale(f, x, -E - t * .55 * (m ? .7 : 1), z1 - 2, m ? 1 : 1.5, 1.5, m ? 7 : 9.5); }
        if (i === 0 && west) { portal(f, 0, 5, 10.5, -E - .6, 11); fenster(f, 0, 14.2, 3.2, 6.6, -E, 2); }
        else for (const x of [-4.4, 4.4]) { fenster(f, x, z0 + (i ? 2.2 : 5), 4.2, i ? 17.5 : 12.5, -E, i === 2 ? 2 : 3, { quer: i ? [6] : undefined, giebel: 6.2 }); if (!i) blenden(f, x, .8, 5, 3.6, 4, -E); }
        bruestung(f, -E - .5, E + .5, z1, -E - .7, 1.4);
      });
      // Ecktürmchen neben dem Achteck
      f.at(-8.3, -8.3, 69, 0, g => { g.rund(0, 0, 0, [[2.1, 0], [1.9, 17]], S, 8, ST, Math.PI / 8); for (let i = 0; i < 4; i++) g.at(0, 0, 0, i * 90, e => { fenster(e, 0, 2, .9, 12, -1.9, 2, { r: .2, giebel: 3, fein: false }); fiale(e, -1.5, -1.5, 8, .7, 8, 6); }); g.rund(0, 0, 17, [[2.3, 0], [1.6, 1], [.2, 13], [.6, 13.6], [0, 15]], H, 8, ST, Math.PI / 8); });
    });
    // Achteck mit hohen Schallfenstern
    const a = 7.9, r = a / Math.cos(Math.PI / 8), w = 2 * a * Math.tan(Math.PI / 8);
    c.rund(0, 0, 69, [[r, 0], [r, 28.5], [r + .7, 29], [r + .7, 30], [r - .6, 30.01], [0, 30.02]], S, 8, ST, Math.PI / 8);
    for (let i = 0; i < 8; i++) c.at(0, 0, 69, i * 45, f => { fenster(f, 0, 2, w * .6, 23, -a, 2, { quer: [7, 13.5], giebel: 9.5 }); f.at(-w / 2, -a, 0, 22.5, g => { g.box(0, -.2, 0, 1.1, 1.4, 29, H, ST); fiale(g, 0, -.5, 29, 1, 2, 7.5); }); bruestung(f, -w / 2, w / 2, 30, -a - .5); });
    // Durchbrochener Helm: acht Rippen, dazwischen Kreise, man sieht den Himmel
    const Z0 = 99, ZH = 53, R = 7.5, n = 9, rad = z => .55 + (R - .55) * (1 - z / ZH);
    for (let i = 0; i < 8; i++) {
      const o = Math.PI / 8;
      for (let j = 0; j < n; j++) {
        const t = k => ZH * (1 - Math.pow(1 - k / n, 1.35)), z0 = t(j), z1 = t(j + 1), P = (e, z, q = 0) => { const v = W(rad(z) + q, e, 8, o); return [v[0], v[1], Z0 + z]; }, A = P(i, z0), B = P(i + 1, z0), C = P(i + 1, z1), F = P(i, z1), L = Math.hypot(A[0] - B[0], A[1] - B[1]), k = (.34 + L * .035) / L, K = (.34 + L * .03) / Math.hypot(C[0] - F[0], C[1] - F[1]);
        const mix = (p, q, s) => p.map((v, m) => v + (q[m] - v) * s), rip = Math.min(.5, K);
        c.quad(A, mix(A, B, k), mix(F, C, rip), F, H, ST); c.quad(mix(B, A, k), B, C, mix(C, F, rip), H, ST); // Rippen
        const s = Math.min(.3, .55 / (z1 - z0)); c.quad(A, B, mix(B, C, s), mix(A, F, s), S, ST); // Querband
        if (j < 7) { const M = (u, v) => mix(mix(A, B, u), mix(F, C, u), v), q = (Math.hypot(C[0] - F[0], C[1] - F[1]) + L) / 2, G = z1 - z0, ro = Math.min(q * .47, G * .45), nn = 8; for (let e = 0; e < nn; e++) { const X = (g, l) => M(.5 + Math.cos(g / nn * 6.28319) * l / q, .5 + s / 2 + Math.sin(g / nn * 6.28319) * l / G); c.quad(X(e, ro), X(e + 1, ro), X(e + 1, ro * .66), X(e, ro * .66), H, ST); } }
        for (const h of j < 6 ? [0, .5] : [0]) { const z = z0 + (z1 - z0) * h, v = P(i, z, .1); c.spitze(v[0], v[1], v[2], .42, 1.3, H, 4); } // Krabben
      }
    }
    c.rund(0, 0, Z0 + ZH, [[.6, 0], [.5, 1], [1.9, 2], [.5, 2.6], [1.2, 3.5], [.3, 4], [0, 5.38]], H, 8, ST);
  });
}

function querhaus(b, seite) { // Fassade nach Süden (seite 0) oder Norden (180)
  b.at(6.6, 0, 0, seite, c => {
    const y = -39;
    c.box(0, -30.5, 0, 31, 17, 20, S, ST, BLEI); // Seitenschiffe
    for (const [x, w, h, g] of [[0, 4.6, 10.5, 12], [-10.9, 3.2, 8.5, 9], [10.9, 3.2, 8.5, 9]]) portal(c, x, w, h, y - .5, g);
    for (const s of [-1, 1]) { fenster(c, s * 10.9, 11, 4, 8, y, 3); bruestung(c, s * 11.5 - 4, s * 11.5 + 4, 20.4, y - .4); }
    fenster(c, 0, 22, 9.6, 23.5, y, 6, { quer: [6], r: .6 }); ring(c, 0, 41, 1.1, .3, y - .36, y - .1, 8);
    bruestung(c, -7.6, 7.6, 20.4, y - .6); bruestung(c, -7.6, 7.6, 46.4, y - .6);
    flach(c, [[-7.6, 46], [7.6, 46], [0, 62.5]], y, S); wimperg(c, 0, 46.5, 17, 17.5, y - .9); fenster(c, 0, 47.6, 3.4, 7.6, y, 2);
    for (const s of [-1, 1]) { // Treppentürme neben dem Giebel, Eckpfeiler
      c.box(s * 7.9, y - 1, 0, 2.6, 4.4, 24, S, ST); c.box(s * 7.9, y - .6, 24, 2.3, 3.2, 24, S, ST); fiale(c, s * 7.9, y - 2.4, 24, 1.2, 2, 7);
      c.at(s * 7.9, y - .4, 48, 0, g => { g.rund(0, 0, 0, [[1.7, 0], [1.7, 9]], S, 8, ST, Math.PI / 8); for (let i = 0; i < 4; i++) fenster2(g, i); g.rund(0, 0, 9, [[2, 0], [1.3, 1], [.15, 11], [.5, 11.5], [0, 12.6]], H, 8, ST, Math.PI / 8); });
      c.box(s * 15, y - 1.2, 0, 2.4, 4.6, 14, S, ST); c.box(s * 15, y - .8, 14, 2, 3.2, 12, S, ST); fiale(c, s * 15, y - .8, 26, 1.8, 3, 9); fiale(c, s * 15, y - 2.7, 14, 1.1, 2, 6);
      // Langseiten: zwei Achsen mit Strebewerk
      c.at(0, 0, 0, s * 90, d => { for (const x of [-s * 27.2, -s * 35]) { unten(d, x, 7.4, -15.5); } for (const x of [-s * 11.3, -s * 19.2, -s * 27.2, -s * 35]) oben(d, x, 7.8, -7.6); for (const x of [-s * 23.3, -s * 31.1]) strebewerk(d, x, 15.5, 0, 7.6); });
    }
  });
}
const fenster2 = (g, i) => g.at(0, 0, 0, i * 90, e => fenster(e, 0, 1, .8, 6.5, -1.57, 2, { r: .15 }));

export function koelnerDom(b) {
  b.at(0, -1, 0, .9, c => {
    /* Baukörper */
    c.box(-28, 0, 0, 40, 46, 20, S, ST, BLEI); c.box(33.5, 0, 0, 27, 46, 20, S, ST, BLEI); // Seitenschiffe
    c.box(-5.5, 0, 0, 105, 15.2, 46, S, ST); c.box(6.6, 0, 0, 15.2, 78, 46, S, ST); // Hochschiff und Querhaus
    for (const s of [-1, 1]) for (const [x0, x1] of [[-48, -9], [22, 47]]) { const P = [[x0, 23, 20.1], [x1, 23, 20.1], [x1, 7.6, 23], [x0, 7.6, 23]].map(p => [p[0], p[1] * s, p[2]]); c.quad(...P, BLEI, DA); }
    c.dach(-9, 0, 46, 112, 15.4, 15.5, BLEI, S); c.at(6.6, 0, 46, 90, d => d.dach(0, 0, 0, 77.6, 15.4, 15.5, BLEI, S));
    /* Dachkamm */
    for (let x = -46; x < 46; x += 2) if (Math.abs(x - 6.6) > 4) c.spitze(x, 0, 61.3, .35, 1.5, GOLD, 4); for (let y = -36; y < 37; y += 2) if (Math.abs(y) > 4) c.spitze(6.6, y, 61.3, .35, 1.5, GOLD, 4);
    /* Langhaus und Chor, beide Seiten */
    for (const s of [0, 1]) c.at(0, 0, 0, s * 180, d => {
      const v = s ? -1 : 1;
      for (let i = 0; i < 5; i++) { const x = -44.3 + i * 7.72; unten(d, v * x, 7.72, -23); oben(d, v * x, 7.72, -7.6); if (i) strebewerk(d, v * (x - 3.86), 23, 15.3, 7.6); }
      for (let i = 0; i < 3; i++) { const x = 25 + i * 7.5; unten(d, v * x, 7.5, -23); oben(d, v * x, 7.5, -7.6); strebewerk(d, v * (x + 3.75), 23, 15.3, 7.6); }
    });
    /* Chorhaupt mit sieben Kapellen */
    c.at(46.6, 0, 0, 0, d => {
      const n = 7, st = 180 / n, R = 7.6, w = 2 * R * Math.tan(st * Math.PI / 360), ecke = (r, i) => { const a = (-90 + i * st) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; };
      const ru = R / Math.cos(st * Math.PI / 360);
      for (let i = 0; i < n; i++) { const A = ecke(ru, i), B = ecke(ru, i + 1); d.quad([...A, 0], [...B, 0], [...B, 46], [...A, 46], S, ST); const a = ecke(ru + .3, i), e = ecke(ru + .3, i + 1); d.tri([...a, 46], [...e, 46], [0, 0, 61.5], BLEI, DA); const g = ecke(18.5, i), h = ecke(18.5, i + 1); d.quad([...g, 0], [...h, 0], [...h, 20], [...g, 20], S, ST); d.quad([...g, 20], [...h, 20], [...B, 23.5], [...A, 23.5], BLEI, DA); }
      for (let i = 0; i < n; i++) d.at(0, 0, 0, (i + .5) * st, f => {
        fenster(f, 0, 22.5, w * .74, 21, -R, 2, { quer: [5.2], giebel: 7.5 }); bruestung(f, -w / 2, w / 2, 45.4, -R - .5);
        f.at(0, -17.4, 0, 0, g => { const r = 4.9; g.rund(0, 0, 0, [[r, 0], [r, 19.4], [r + .4, 19.8], [r + .4, 20.6], [0, 28]], S, 8, ST, Math.PI / 8); g.rund(0, 0, 20.7, [[r + .1, 0], [0, 7.6]], BLEI, 8, DA, Math.PI / 8); blume(g, 0, 0, 28, 1.1, GOLD); const q = r * Math.cos(Math.PI / 8); for (const a of [-45, 0, 45]) g.at(0, 0, 0, a, e => { fenster(e, 0, 5, 2.3, 12.5, -q, 2, { giebel: 4.4, fein: false }); blenden(e, 0, .8, 3, 3.3, 2, -q); for (const s of a === 0 ? [-1, 1] : [a / 45]) { e.box(s * 1.95, -q - .3, 0, .9, 1.5, 19, S, ST); fiale(e, s * 1.95, -q - .4, 19, .9, 2, 5.5); } }); });
      });
      for (let i = 1; i < n; i++) d.at(0, 0, 0, i * st, f => strebewerk(f, 0, 18.4, 13, ru - .2));
      d.spitze(0, 0, 61, .6, 1, GOLD, 6); d.box(0, 0, 61.5, .25, .25, 5, GOLD, 3); d.box(0, 0, 64.2, .25, 2.2, .3, GOLD, 3);
    });
    querhaus(c, 0); querhaus(c, 180);
    /* Westfassade: Türme und Mittelbau mit Hauptportal */
    turm(c, -16.6); turm(c, 16.6);
    c.at(-67.4, 0, 0, 270, d => { d.box(0, 5, 0, 13.6, 10, 48, S, ST); portal(d, 0, 6.6, 14, -.6, 17); fenster(d, 0, 24.5, 7.6, 20, 0, 6, { quer: [5.5], r: .6, giebel: 0 }); bruestung(d, -6.6, 6.6, 23, -.5); bruestung(d, -6.6, 6.6, 47.6, -.5); flach(d, [[-6.6, 48], [6.6, 48], [0, 63.5]], 0, S); wimperg(d, 0, 48, 14, 16.5, -.8); fenster(d, 0, 49.5, 3.2, 7, 0, 2); });
    /* Dachreiter über der Vierung, 109 m */
    c.at(6.6, 0, 58, 0, d => { d.rund(0, 0, 0, [[3.4, 0], [3.1, 7], [3.6, 7.4], [3.6, 8], [.01, 8]], BLEI, 8, DA, Math.PI / 8); for (let i = 0; i < 8; i++) { const [x, y] = W(2.7, i, 8, Math.PI / 8); d.box(x, y, 8, .5, .5, 9, BLEI, ST); fiale(d, x * 1.15, y * 1.15, 15, .5, 2, 5); d.at(0, 0, 0, i * 45, e => wimperg(e, 0, 16, 2.4, 4, -2.8, false)); } d.rund(0, 0, 8, [[1, 0], [1, 9]], 0xffb45e, 8, 3); d.rund(0, 0, 17, [[3, 0], [2.4, 1], [1.5, 12], [.25, 30], [.8, 30.6], [.15, 31.4], [.15, 33]], BLEI, 8, DA, Math.PI / 8); d.rund(0, 0, 49.4, [[0, 0], [.7, .6], [0, 1.4]], GOLD, 6, 3); });
  });
}
