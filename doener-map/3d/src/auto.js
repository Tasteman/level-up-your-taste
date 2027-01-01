// Street-Food-SUV nach der Vorlage von Level Up Your Taste. Die Ansichten (Seite, oben, Front, Heck) liegen in ../auto.webp.
// x = vorne, y = links, z = oben, Maße in Metern. Art: 0 Lack, 1 Front, 2 Heck, 3 Rad
const B = 2048, H = 1024, X = px => 2.33 - (px - 66) / 166, Z = py => (1234 - py) / 166, F = { gelb: [1360, 780], dunkel: [1500, 780], reifen: [1640, 780] };
// Bildpunkte der Vorlage auf die Stellen in auto.webp umrechnen
const UV = {
  links: (x, y, z) => [(10 + (2.33 - x) * 166) * 1.6, (304 - z * 166) * 1.6],
  rechts: (x, y, z) => [1280 - (10 + (2.33 - x) * 166) * 1.6, 512 + (304 - z * 166) * 1.6],
  oben: (x, y) => [1300 + (7 + (2.33 - x) * 83) * 1.8, (106 + y * 92) * 1.8],
  front: (x, y, z) => [1300 + (146.5 + y * 143) * 1.2, 400 + (233 - z * 130) * 1.2],
  heck: (x, y, z) => [1670 + (147 - y * 141) * 1.2, 400 + (233 - z * 130) * 1.2],
};
// Spanten: Bildpunkt in der Seitenansicht, Unterkante, Fensterkante, Dach, halbe Breite oben und in der Mitte
const SP = [[70, 1168, 1082, 1072, .66, .74], [82, 1178, 1072, 1062, .76, .88], [120, 1184, 1048, 1041, .82, .96], [285, 1190, 1036, 1024, .82, .975], [415, 1192, 1032, 965, .70, .975], [530, 1192, 1030, 959, .70, .975], [690, 1188, 1024, 962, .68, .975], [770, 1184, 1022, 972, .67, .96], [824, 1178, 1036, 1030, .78, .93], [838, 1168, 1110, 1098, .76, .86]];

export function autoForm() {
  const p = [], n = [], u = [], r = [];
  const tri = (a, b, c, art, bild, rad) => {
    const e = b.map((v, i) => v - a[i]), f = c.map((v, i) => v - a[i]); let N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const l = Math.hypot(...N); if (l < 1e-6) return; N = N.map(v => v / l);
    const m = rad || [0, 0, .9], s = a.reduce((t, v, i) => t + ((v + b[i] + c[i]) / 3 - m[i]) * N[i], 0); if (s < 0) N = N.map(v => -v);
    const q = bild || (N[0] > .62 ? 'front' : N[0] < -.62 ? 'heck' : N[2] > .6 ? 'oben' : N[1] > 0 ? 'links' : 'rechts'), k = art || (q === 'front' ? 1 : q === 'heck' ? 2 : 0);
    for (const v of [a, b, c]) { const t = F[q] || UV[q](...v); p.push(...v); n.push(...N, k); u.push(t[0] / B, t[1] / H); r.push(rad ? rad[0] : 0, rad ? rad[2] : 0); }
  };
  const vier = (a, b, c, d, ...o) => { tri(a, b, c, ...o); tri(a, c, d, ...o); };
  const kasten = (x, y, z, l, w, h, farbe) => { const e = (i, j, k) => [x + i * l / 2, y + j * w / 2, z + k * h / 2], m = [x, y, z]; for (const s of [-1, 1]) { for (const q of [[e(s, -1, -1), e(s, 1, -1), e(s, 1, 1), e(s, -1, 1)], [e(-1, s, -1), e(1, s, -1), e(1, s, 1), e(-1, s, 1)], [e(-1, -1, s), e(1, -1, s), e(1, 1, s), e(-1, 1, s)]]) { const i = p.length; vier(...q, 0, farbe); for (let t = i; t < p.length; t += 3) { const g = n.slice(t / 3 * 4, t / 3 * 4 + 3), d = (p[t] - m[0]) * g[0] + (p[t + 1] - m[1]) * g[1] + (p[t + 2] - m[2]) * g[2]; if (d < 0) for (let c = 0; c < 3; c++) n[t / 3 * 4 + c] *= -1; } } } };
  // Karosserie
  const spant = ([px, un, gu, da, wo, wm]) => s => { const x = X(px), zu = Z(un), zg = Z(gu), zd = Z(da); return [[x, s * wm * .93, zu], [x, s * wm, zu + (zg - zu) * .45], [x, s * wm * .95, zg], [x, s * (wo + .02), zd - .035], [x, s * (wo - .06), zd]]; };
  for (let i = 0; i < SP.length - 1; i++) { const a = spant(SP[i]), b = spant(SP[i + 1]); for (const s of [-1, 1]) { const A = a(s), C = b(s); for (let j = 0; j < 4; j++) vier(A[j], C[j], C[j + 1], A[j + 1], 0, i === 6 && j === 2 ? (s > 0 ? 'links' : 'rechts') : undefined); } vier(a(-1)[4], b(-1)[4], b(1)[4], a(1)[4]); vier(a(-1)[0], b(-1)[0], b(1)[0], a(1)[0], 0, 'dunkel'); }
  for (const [e, bild] of [[SP[0], 'front'], [SP[SP.length - 1], 'heck']]) { const l = spant(e)(1), q = spant(e)(-1); for (let j = 0; j < 4; j++) vier(l[j], q[j], q[j + 1], l[j + 1], 0, bild); }
  // Räder
  for (const px of [218, 732]) for (const s of [-1, 1]) { const c = [X(px), s * .87, Z(1166)], R = .405, N = 14, P = (i, y) => [c[0] + R * Math.cos(i / N * 6.28319), y, c[2] + R * Math.sin(i / N * 6.28319)]; for (let i = 0; i < N; i++) { tri([c[0], s * 1.0, c[2]], P(i, s * 1.0), P(i + 1, s * 1.0), 3, s > 0 ? 'links' : 'rechts', c); vier(P(i, s * .70), P(i + 1, s * .70), P(i + 1, s * 1.0), P(i, s * 1.0), 3, 'reifen', c); } }
  for (const s of [-1, 1]) { kasten(X(365), s * 1.07, 1.28, .20, .24, .15, 'gelb'); kasten(X(570), s * .58, 1.75, 1.45, .07, .05, 'dunkel'); for (const px of [470, 570, 670]) kasten(X(px), s * .58, 1.70, .10, .07, .08, 'gelb'); }
  kasten(X(768), 0, 1.60, .24, 1.26, .05, 'gelb');
  return { p, n, u, r };
}
