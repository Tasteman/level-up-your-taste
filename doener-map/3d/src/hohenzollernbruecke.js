// Hohenzollernbrücke: Maße in Metern. Lage, Pfeiler und Gleise nach OpenStreetMap, Stützweiten 119, 168 und 123 m.
// Drei Brücken nebeneinander mit je zwei Gleisen, außen die Gehwege, im Süden das Gitter mit den Liebesschlössern.
// Die Höhen der Bögen sind geschätzt. Arten: 3 leuchtend, 10 Werkstein (siehe shader.js)
const STAHL = 0x86a79a, HELL = 0x9dbcae, DUNKEL = 0x5d756d, STEIN = 0xb39c8e, KAPPE = 0xcdb8a6, BRONZE = 0x5f8f80, LICHT = 0xffd08a;
const Z = 13, FELDER = [[-205, -86, 17, 12], [-86, 83, 25, 16], [83, 206, 17.5, 12]], BRUECKEN = [-6.9, 4.4, 16], HALB = 4.7;
const SCHLOSS = [0xffc94d, 0xff4f8b, 0x46d3e6, 0xf2f2f2, 0xff7a3d, 0x9a6bff, 0xe23b3b];

// Stab in der Ebene y = konstant, von (x0, z0) nach (x1, z1)
function stab(b, x0, z0, x1, z1, y, d, t, col) {
  const l = Math.hypot(x1 - x0, z1 - z0); if (l < .1) return; const nx = -(z1 - z0) / l * d / 2, nz = (x1 - x0) / l * d / 2, v = y - t / 2, h = y + t / 2;
  const A = [x0 + nx, z0 + nz], B = [x1 + nx, z1 + nz], C = [x1 - nx, z1 - nz], E = [x0 - nx, z0 - nz], p = (q, yy) => [q[0], yy, q[1]];
  b.quad(p(E, v), p(C, v), p(B, v), p(A, v), col); b.quad(p(C, h), p(E, h), p(A, h), p(B, h), col);
  b.quad(p(A, v), p(B, v), p(B, h), p(A, h), col); b.quad(p(C, v), p(E, v), p(E, h), p(C, h), col);
}

function bogen(b, mitte, [x0, x1, f, n]) {
  const u = t => Z - .6 + f * 4 * t * (1 - t), o = t => Z + 8 + (f - 4) * 4 * t * (1 - t), X = i => x0 + 1.6 + (x1 - x0 - 3.2) * i / n;
  for (const s of [-1, 1]) { const y = mitte + s * HALB;
    for (let i = 0; i <= n; i++) { const t = i / n, x = X(i), U = u(t), O = o(t), ende = i === 0 || i === n;
      stab(b, x, U, x, O, y, ende ? 1.3 : .5, ende ? 1.1 : .55, STAHL);
      if (U > Z + 1.5) stab(b, x, Z, x, U, y, .32, .32, HELL);
      if (i < n) { const t2 = (i + 1) / n, x2 = X(i + 1); stab(b, x, U, x2, u(t2), y, 1.15, 1, STAHL); stab(b, x, O, x2, o(t2), y, 1.05, 1, HELL);
        if (i < n / 2) stab(b, x, O, x2, u(t2), y, .45, .45, STAHL); else stab(b, x, U, x2, o(t2), y, .45, .45, STAHL); }
      if (i % 2 === 0) b.box(x, y, O + .5, .6, .6, .5, LICHT, 3); } }
  for (let i = 0; i <= n; i++) { const t = i / n, x = X(i), O = o(t); // Querriegel und Windverband
    b.box(x, mitte, O - .4, .6, HALB * 2, .8, STAHL); if (i === 0 || i === n) b.box(x, mitte, O - 2.4, .5, HALB * 2, .6, STAHL); if (u(t) > Z + 7.5) b.box(x, mitte, u(t) - .3, .5, HALB * 2, .6, STAHL);
    if (i < n) { const x2 = X(i + 1), O2 = o((i + 1) / n), s = i % 2 ? 1 : -1, a = mitte - s * HALB, c = mitte + s * HALB, q = [[x, a, O + .1], [x2, c, O2 + .1], [x2, c - s * .6, O2 + .1], [x, a + s * .6, O + .1]], k = s > 0 ? q : [...q].reverse(); b.quad(...k, DUNKEL); b.quad(...[...k].reverse(), DUNKEL); } }
}

function reiter(b, x, y, z, a) {
  b.box(x, y, 0, 9, 6, z, STEIN, 10, KAPPE); b.box(x, y, z, 7.4, 4.2, .6, KAPPE, 10); b.box(x, y, z + .6, 6, 2.8, 3.2, STEIN, 10); b.box(x, y, z + 3.8, 6.6, 3.3, .4, KAPPE, 10);
  b.at(x, y, z + 4.2, a, c => {
    for (const [lx, ly, h] of [[-1.5, -.45, 1.9], [-1.1, .45, 1.9], [1.3, -.45, 1.9]]) c.box(lx, ly, 0, .36, .36, h, BRONZE);
    c.box(1.9, .45, 1, .8, .34, .34, BRONZE); c.box(2.2, .45, .5, .3, .3, .6, BRONZE);
    c.box(0, 0, 1.8, 3.7, 1.3, 1.45, BRONZE); stab(c, 1.5, 2.8, 2.5, 4.4, 0, .95, .7, BRONZE); stab(c, 2.3, 4.5, 3.4, 3.9, 0, .6, .55, BRONZE); stab(c, -1.8, 3, -2.5, 1.3, 0, .4, .4, BRONZE);
    c.box(0, 0, 3.2, .9, 1, 1.7, BRONZE); for (const s of [-1, 1]) { c.box(.25, s * .8, 1.7, .45, .35, 1.8, BRONZE); stab(c, 0, 4.6, 1, 3.7, s * .6, .3, .3, BRONZE); }
    c.rund(0, 0, 4.9, [[.3, 0], [.42, .35], [.38, .7], [.12, .95], [0, 1.4]], BRONZE, 8);
  });
}

// Züge ohne Logo: roter Doppelstockzug und weißer Schnellzug
function zug(b, x0, n, l, y, rot) {
  const h = rot ? 4.5 : 3.7, w = 2.9, z = Z + 1.1, farbe = rot ? 0xd8323a : 0xf3eef0;
  for (let i = 0; i < n; i++) { const x = x0 + i * l;
    b.box(x, y, z - .6, l - 3, 2.2, .6, 0x3a3644); b.box(x, y, z, l - .7, w, h, farbe, 0, rot ? 0x9a8f98 : 0xd9d4da);
    for (const q of rot ? [.75, 2.7] : [1.7]) b.box(x, y, z + q, l - 2.6, w + .08, rot ? 1 : .95, 0xffd596, 3, farbe);
    if (!rot) b.box(x, y, z + 1.15, l - .7, w + .06, .28, 0xe0344a); }
  for (const s of [-1, 1]) { const e = s < 0 ? x0 - l / 2 + .35 : x0 + (n - 1) * l + l / 2 - .35, t = rot ? 1.6 : 6, v = y - s * w / 2, c = y + s * w / 2, g = rot ? 1.6 : .9; // schräge Nase
    b.quad([e + s * t, v, z + g], [e + s * t, c, z + g], [e, c, z + h], [e, v, z + h], rot ? 0x3b3550 : 0x5a5570); b.quad([e + s * t, v, z], [e + s * t, c, z], [e + s * t, c, z + g], [e + s * t, v, z + g], farbe);
    for (const yy of [y - w / 2, y + w / 2]) { const P = [[e, yy, z], [e + s * t, yy, z], [e + s * t, yy, z + g], [e, yy, z + h]]; if ((yy > y) === (s > 0)) P.reverse(); b.quad(...P, farbe); }
    for (const q of [-.9, .9]) b.box(e + s * (t + .02), y + q, z + .55, .12, .4, .3, s > 0 ? 0xfff2c8 : 0xff3b4a, 3); }
}

export function hohenzollernbruecke(b) {
  const L = 411, M = .5;
  for (const m of BRUECKEN) { // Fahrbahn mit Gleisen
    b.box(M, m, Z - 2.2, L, HALB * 2 + .9, 2.2, STAHL, 0, 0x7d6f72); b.box(M, m, Z - 2.8, L, 1, .6, DUNKEL);
    for (const g of [-2.1, 2.1]) { b.box(M, m + g, Z, L, 2.7, .12, 0x5f5359); for (const r of [-.75, .75]) b.box(M, m + g + r, Z + .12, L, .14, .2, 0xd6c4c4); }
    for (const f of FELDER) bogen(b, m, f);
  }
  for (const [y, s] of [[-14.2, -1], [23.1, 1]]) { // Gehwege mit Geländer
    b.box(M, y, Z - .9, L, 3.6, .9, STAHL, 0, 0xcdb5a8); const r = y + s * 1.7;
    for (const h of [.55, 1.15]) b.box(M, r, Z + h, L, .1, .1, HELL); for (let x = -204; x <= 206; x += 3.4) b.box(x, r, Z, .12, .12, 1.25, HELL);
    for (let x = -194; x <= 200; x += 22) { b.box(x, r, Z + 1.2, .16, .16, 2.8, DUNKEL); b.box(x, r, Z + 4, .5, .5, .55, LICHT, 3); }
  }
  // Liebesschlösser am Gitter zwischen Gehweg und Gleisen, dazu ein paar außen
  b.box(M, -12.35, Z + .1, L, .06, 1.9, 0x8d7f88);
  for (let i = 0; i < 620; i++) { const r = k => { const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); }, aussen = i % 4 === 0, x = -200 + r(1) * 400, g = .2 + r(3) * .2, z = Z + .2 + r(2) * (aussen ? .7 : 1.5), y = aussen ? -15.98 : -12.42; b.quad([x - g, y, z], [x + g, y, z], [x + g, y, z + g * 2], [x - g, y, z + g * 2], SCHLOSS[i % 7], i % 9 ? 0 : 3); }
  // Strompfeiler mit spitzen Vorköpfen
  for (const x of [-86, 83]) { const y0 = -16, y1 = 25; for (const [w, z, h, c] of [[9, 0, 2, KAPPE], [7, 2, Z - 5.8, STEIN], [8, Z - 3.8, 1, KAPPE]]) {
    b.box(x, (y0 + y1) / 2, z, w, y1 - y0, h, c, 10); for (const [y, s] of [[y0, -1], [y1, 1]]) b.rund(x, y, z, [[w / 2, 0], [w / 2, h], [0, h + (z > 2 ? 1 : .02)]], c, 12, 10); } }
  // Widerlager an den Ufern
  for (const [x, s] of [[-206, -1], [207.5, 1]]) { b.box(x, 4.5, 0, 5, 42, Z - 2.8, STEIN, 10); b.box(x, 4.5, Z - 3.4, 5.6, 43, .7, KAPPE, 10); }
  // Deutzer Rampe auf Steinbögen
  for (let i = 0; i < 4; i++) b.box(222 + i * 14, 4.5, 0, 3, 40, Z - 2.8, STEIN, 10);
  b.box(237.5, 4.5, Z - 2.8, 58, 41, 2.8, STEIN, 10, 0x8d7c7c);
  for (const m of BRUECKEN) for (const g of [-2.1, 2.1]) for (const r of [-.75, .75]) b.box(237.5, m + g + r, Z, 58, .14, .25, 0xd6c4c4);
  for (const y of [-15.8, 24.8]) b.box(237.5, y, Z, 58, .5, 1.1, KAPPE, 10);
  // dahinter läuft der Damm bis auf die Höhe der Karte aus
  const R = [266.5, 350], keil = (y0, y1, h, col, k) => { b.quad([R[0], y0, h], [R[1], y0, h - Z], [R[1], y1, h - Z], [R[0], y1, h], col); if (k) { b.tri([R[0], y0, 0], [R[1], y0, 0], [R[0], y0, h], STEIN, 10); b.tri([R[1], y1, 0], [R[0], y1, 0], [R[0], y1, h], STEIN, 10); } };
  keil(-16, 25, Z, 0x8d7c7c, 1); for (const m of BRUECKEN) for (const g of [-2.1, 2.1]) for (const r of [-.75, .75]) keil(m + g + r - .07, m + g + r + .07, Z + .25, 0xd6c4c4);
  for (const [x, a] of [[-199, 180], [202, 0]]) for (const y of [-21, 30]) reiter(b, x, y, Z, a);
  zug(b, -150, 5, 26.4, BRUECKEN[2] + 2.1, true); zug(b, -62, 7, 25, BRUECKEN[0] - 2.1, false);
}
