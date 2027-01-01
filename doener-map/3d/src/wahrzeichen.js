// Wahrzeichen als eigene 3D-Modelle (Maße in Metern, x = Ost, y = Nord, z = oben).
// Jedes Modell wird aus einfachen Körpern gebaut, es gibt keine fremden 3D-Dateien.
import { koelnerDom } from './koelnerdom.js';
import { hohenzollernbruecke } from './hohenzollernbruecke.js';
const hex = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
export const KIND = { plain: 0, wohn: 1, glas: 2, glow: 3, dach: 4 };

export class Bau {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.w = []; this.dx = 0; this.dy = 0; this.dz = 0; this.a = 0; }
  // Verschiebung und Drehung (Grad gegen den Uhrzeiger) für alles, was in f gebaut wird
  at(x, y, z, a, f) {
    const s = [this.dx, this.dy, this.dz, this.a], r = this.a * Math.PI / 180;
    this.dx += x * Math.cos(r) - y * Math.sin(r); this.dy += x * Math.sin(r) + y * Math.cos(r); this.dz += z; this.a += a;
    f(this); [this.dx, this.dy, this.dz, this.a] = s; return this;
  }
  tri(a, b, c, col, k = 0, ua, ub, uc, W) {
    if (this.a !== this.aAlt) { const r = this.a * Math.PI / 180; this.aAlt = this.a; this.co = Math.cos(r); this.si = Math.sin(r); }
    const { co, si, dx, dy, dz, p, n: N, c: F, u, w } = this;
    const ax = dx + a[0] * co - a[1] * si, ay = dy + a[0] * si + a[1] * co, az = dz + a[2], bx = dx + b[0] * co - b[1] * si, by = dy + b[0] * si + b[1] * co, bz = dz + b[2], cx = dx + c[0] * co - c[1] * si, cy = dy + c[0] * si + c[1] * co, cz = dz + c[2];
    const e0 = bx - ax, e1 = by - ay, e2 = bz - az, f0 = cx - ax, f1 = cy - ay, f2 = cz - az;
    let n0 = e1 * f2 - e2 * f1, n1 = e2 * f0 - e0 * f2, n2 = e0 * f1 - e1 * f0; const l = Math.hypot(n0, n1, n2);
    if (l < 1e-9) return;
    n0 /= l; n1 /= l; n2 /= l; const q = typeof col === 'number' ? hex(col) : col, w0 = W ? W[0] * 20 : 0, w1 = W ? W[1] * 20 : 0;
    p.push(ax, ay, az, bx, by, bz, cx, cy, cz); N.push(n0, n1, n2, n0, n1, n2, n0, n1, n2); F.push(q[0], q[1], q[2], k, q[0], q[1], q[2], k, q[0], q[1], q[2], k);
    if (ua) u.push(ua[0], ua[1], ub[0], ub[1], uc[0], uc[1]); else u.push(0, az, 0, bz, 0, cz);
    w.push(w0, w1, w0, w1, w0, w1);
  }
  quad(a, b, c, d, col, k, w = 0, h = 0) {
    const U = [[0, 0], [w, 0], [w, h], [0, h]], K = k === 1 || k === 2 || k === 6, W = K ? [w, h] : undefined;
    this.tri(a, b, c, col, k, ...(K ? [U[0], U[1], U[2], W] : [])); this.tri(a, c, d, col, k, ...(K ? [U[0], U[2], U[3], W] : []));
  }
  // Quader, Mitte unten bei x,y,z
  box(x, y, z, w, d, h, col, k = 0, top = col) {
    const a = x - w / 2, b = x + w / 2, c = y - d / 2, e = y + d / 2, t = z + h;
    this.quad([a, c, z], [b, c, z], [b, c, t], [a, c, t], col, k, w, h); this.quad([b, c, z], [b, e, z], [b, e, t], [b, c, t], col, k, d, h);
    this.quad([b, e, z], [a, e, z], [a, e, t], [b, e, t], col, k, w, h); this.quad([a, e, z], [a, c, z], [a, c, t], [a, e, t], col, k, d, h);
    this.quad([a, c, t], [b, c, t], [b, e, t], [a, e, t], top, 0); return this;
  }
  // Satteldach, First entlang x
  dach(x, y, z, w, d, h, col, wand = col, ueber = 0) {
    const a = x - w / 2 - ueber, b = x + w / 2 + ueber, c = y - d / 2 - ueber, e = y + d / 2 + ueber, t = z + h;
    this.quad([a, c, z], [b, c, z], [b, y, t], [a, y, t], col, 4); this.quad([b, e, z], [a, e, z], [a, y, t], [b, y, t], col, 4);
    this.tri([b, c, z], [b, e, z], [b, y, t], wand); this.tri([a, e, z], [a, c, z], [a, y, t], wand); return this;
  }
  // Drehkörper aus [Radius, Höhe]-Punkten, n Ecken
  rund(x, y, z, prof, col, n = 16, k = 0, rot = 0) {
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, h0, c0] = prof[i], [r1, h1] = prof[i + 1];
      for (let j = 0; j < n; j++) {
        const A = (j / n) * Math.PI * 2 + rot, B = ((j + 1) / n) * Math.PI * 2 + rot, f = (r, w, h) => [x + r * Math.cos(w), y + r * Math.sin(w), z + h];
        const w = 2 * Math.PI * Math.max(r0, r1) / n, K = c0 && c0.k !== undefined ? c0.k : k, C = c0 && c0.c !== undefined ? c0.c : col;
        this.quad(f(r0, A, h0), f(r0, B, h0), f(r1, B, h1), f(r1, A, h1), C, K, w, h1 - h0);
      }
    } return this;
  }
  spitze(x, y, z, r, h, col, n = 8) { return this.rund(x, y, z, [[r, 0], [0, h]], col, n, 0, Math.PI / n); }
  kuppel(x, y, z, r, h, col, n = 18) { const p = []; for (let i = 0; i <= 7; i++) { const a = i / 7 * Math.PI / 2; p.push([r * Math.cos(a), h * Math.sin(a)]); } return this.rund(x, y, z, p, col, n); }
  turm(x, y, z, r, h, col, hut, hh, n = 12, k = 0) { this.rund(x, y, z, [[r, 0], [r, h]], col, n, k); return this.rund(x, y, z + h, [[r * 1.18, 0], [0, hh]], hut, n, 4); }
  saeulen(x0, y0, x1, y1, z, n, r, h, col) { for (let i = 0; i < n; i++) { const t = n > 1 ? i / (n - 1) : 0; this.rund(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, z, [[r, 0], [r * .88, h]], col, 8); } return this; }
  // Fels oder Berg mit unregelmäßigem Rand
  fels(x, y, z, rx, ry, h, col, oben, seed = 1, stufen = 4, eng = .55) {
    const n = 14, R = (i, j) => 1 + .16 * Math.sin(i * 2.3 + j * 1.7 + seed) + .1 * Math.sin(i * 5.1 + seed * 3 + j);
    const P = (i, j) => { const t = j / stufen, s = (1 - t * (1 - eng)) * R(i % n, j), a = (i % n) / n * Math.PI * 2; return [x + rx * s * Math.cos(a), y + ry * s * Math.sin(a), z + h * t]; };
    for (let j = 0; j < stufen; j++) for (let i = 0; i < n; i++) this.quad(P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1), j % 2 ? col : hex(col).map(v => v * .9));
    for (let i = 0; i < n; i++) this.tri(P(i, stufen), P(i + 1, stufen), [x, y, z + h], oben); return this;
  }
}

/* ---------- Baukästen ---------- */
// Kirche mit Türmen im Westen (-x) und Chor im Osten
function kirche(b, o) {
  const { l, w, h, dach: dh, wand, rf, t = [], quer = 0, qx = l * .15, streben = 0 } = o;
  b.box(0, 0, 0, l, w, h * .55, wand, 0, rf); b.box(0, 0, 0, l, w * .5, h, wand); b.dach(0, 0, h, l, w * .5, dh, rf, wand);
  for (const s of [-1, 1]) for (let i = 0; i < Math.round(l / 9); i++) { const x = -l / 2 + 6 + i * 9; b.box(x, s * w * .252, h * .6, 3, .5, h * .32, 0xffc46b, 3); b.box(x, s * w * .502, h * .15, 3, .5, h * .3, 0xffc46b, 3); }
  if (quer) { b.box(qx, 0, 0, w * .5, quer, h, wand); b.at(qx, 0, h, 90, c => c.dach(0, 0, 0, quer, w * .5, dh, rf, wand)); }
  b.rund(l / 2, 0, 0, [[w * .25, 0], [w * .25, h]], wand, 10); b.rund(l / 2, 0, h, [[w * .25, 0], [0, dh]], rf, 10, 4); b.rund(l / 2, 0, 0, [[w * .46, 0], [w * .46, h * .45], [w * .25, h * .58]], wand, 10);
  if (streben) for (const s of [-1, 1]) for (let i = 0; i < streben; i++) { const x = -l * .3 + i * (l * .8 / streben); b.box(x, s * (w * .5 + 1), 0, 1.8, 3, h * .72, wand); b.spitze(x, s * (w * .5 + 1), h * .72, 1.5, 7, wand, 4);
    b.quad([x - .5, s * w * .5, h * .62], [x + .5, s * w * .5, h * .62], [x + .5, s * w * .25, h * .9], [x - .5, s * w * .25, h * .9], wand); b.quad([x + .5, s * w * .5, h * .62], [x - .5, s * w * .5, h * .62], [x - .5, s * w * .25, h * .9], [x + .5, s * w * .25, h * .9], wand); }
  t.forEach(f => f(b));
}
// Gotischer Turm: quadratisch, dann achteckig, dann Spitze mit Fialen
function gotik(b, x, y, s, h1, h2, h3, col, sp = col) {
  b.box(x, y, 0, s, s, h1, col); b.rund(x, y, h1, [[s * .5, 0], [s * .44, h2 - h1]], col, 8, 0, Math.PI / 8); b.spitze(x, y, h2, s * .46, h3 - h2, sp);
  for (const a of [-1, 1]) for (const c of [-1, 1]) { b.box(x + a * s * .46, y + c * s * .46, 0, s * .16, s * .16, h1 + 3, col); b.spitze(x + a * s * .46, y + c * s * .46, h1 + 3, s * .12, (h2 - h1) * .75, col, 4); }
  for (let i = 1; i < 4; i++) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) b.box(x + dx * s * .5, y + dy * s * .5, h1 * (i / 4) - 4, dy ? s * .28 : .6, dx ? s * .28 : .6, h1 * .17, 0xffb95e, 3);
}
function leuchtturm(b, r, h, a, c, ringe = 7) {
  for (let i = 0; i < ringe; i++) { const r0 = r * (1 - .35 * i / ringe), r1 = r * (1 - .35 * (i + 1) / ringe); b.rund(0, 0, h * .84 * i / ringe, [[r0, 0], [r1, h * .84 / ringe]], i % 2 ? c : a, 18); }
  b.rund(0, 0, h * .84, [[r * .95, 0], [r * .95, 1], [r * .5, 1]], 0x333344, 18); b.rund(0, 0, h * .84 + 1, [[r * .48, 0], [r * .48, h * .08]], 0xfff0a0, 12, 3); b.spitze(0, 0, h * .92 + 1, r * .62, h * .08, a, 12);
}
function fernseh(b, h, prof, korb, mast = 0xe9e4ea) {
  b.rund(0, 0, 0, prof, 0xcfc6cc, 20); korb(b);
  const z = prof[prof.length - 1][1]; const m = h - z; for (let i = 0; i < 6; i++) b.rund(0, 0, z + m * i / 6, [[2.2 - i * .33, 0], [2 - i * .33, m / 6]], i % 2 ? 0xffffff : 0xff3c5a, 8, i === 5 ? 3 : 0);
}
function palast(b, l, d, h, wand, rf, k = 1) { b.box(0, 0, 0, l, d, h, wand, k); b.dach(0, 0, h, l, d, h * .4, rf, wand, .6); }
function palme(b, x, y, h, k) { const n = 7, P = t => [x + Math.sin(k * 2.4) * 1.3 * t * t, y + Math.cos(k * 2.4) * 1.3 * t * t]; for (let i = 0; i < n; i++) { const [a, c] = P(i / n); b.rund(a, c, h * i / n, [[.42 - .02 * i, 0], [.30 - .015 * i, h / n + .05]], i % 2 ? 0xa97a55 : 0x946648, 7); } const [X, Y] = P(1); for (let i = 0; i < 11; i++) { const w = i / 11 * 6.2832 + k, dx = Math.cos(w), dy = Math.sin(w), q = [-dy, dx]; let v = null; for (let j = 0; j <= 5; j++) { const t = j / 5, r = 4.4 * t, z = h + 1.3 * Math.sin(t * 2.2) - 2.9 * t * t, br = .62 * Math.sin(Math.min(1, t * 1.15 + .12) * 2.9), m = [X + dx * r, Y + dy * r, z + .25], L = [X + dx * r + q[0] * br, Y + dy * r + q[1] * br, z], R = [X + dx * r - q[0] * br, Y + dy * r - q[1] * br, z]; if (v) { const f = i % 2 ? 0x3f9a5a : 0x58b061; b.quad(v[0], m, L, v[1], f); b.quad(v[0], m, R, v[2], f); } v = [m, L, R]; } } }
function zwiebel(b, x, y, z, r, col) { b.rund(x, y, z, [[r, 0], [r * 1.25, r * .5], [r * 1.2, r], [r * .7, r * 1.7], [r * .25, r * 2.2], [r * .1, r * 3.2], [0, r * 4]], col, 14); }
function zinnen(b, x0, y0, x1, y1, z, col) { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 3)); for (let i = 0; i <= n; i++) b.box(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, z, 1.4, 1.4, 1.6, col); }

const ST = { dom: 0x8f7f86, sand: 0xe2b98a, hell: 0xf3e3cc, rot: 0xb5503f, ziegel: 0xc2553d, kupfer: 0x5fb9a0, schiefer: 0x4b4663, weiss: 0xfaf1ea, fels: 0x8c8083, wald: 0x3f6b4f, gold: 0xffc94d, beton: 0xcfc6cc };

/* ---------- Die Modelle ---------- */
const M = {
  koelnerDom,
  brandenburgerTor(b) {
    for (let i = 0; i < 6; i++) { const y = -23.5 + i * 9.4; b.box(0, y, 0, 9.5, 1.6, 14, ST.sand); for (const s of [-1, 1]) b.rund(s * 5, y, 0, [[1.1, 0], [.9, 14]], ST.hell, 10); }
    b.box(0, 0, 14, 12.5, 51, 3.4, ST.sand); b.box(0, 0, 17.4, 11, 30, 3.6, ST.sand); b.box(0, 0, 21, 8, 12, 1.4, ST.hell);
    for (const s of [-1, 1]) { b.box(0, s * 32, 0, 11, 12, 9, ST.sand); b.dach(0, s * 32, 9, 13, 13, 3, ST.sand); b.saeulen(5.8, s * 27, 5.8, s * 37, 0, 4, .7, 9, ST.hell); }
    for (let i = 0; i < 4; i++) { const y = -3 + i * 2; b.box(2.4, y, 23.4, 2.6, .8, 1.3, ST.kupfer); b.box(3.7, y, 24.4, .7, .6, 1.8, ST.kupfer); b.box(1.5, y, 22.4, .4, .5, 1.1, ST.kupfer); b.box(3.3, y, 22.4, .4, .5, 1.1, ST.kupfer); }
    b.box(-1.6, 0, 22.4, 2.2, 2.6, 1.6, ST.kupfer); b.rund(-1.6, 0, 24, [[.8, 0], [.5, 2.4], [0, 3.2]], ST.kupfer, 8); b.box(-1.6, 0, 26, .2, .2, 4, ST.gold); b.box(-1.6, 0, 29, .2, 1.8, .9, ST.gold);
  },
  fernsehturmBerlin(b) { fernseh(b, 368, [[16, 0], [9, 14], [7.5, 60], [5, 200], [4.5, 250]], c => { const p = []; for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + i / 12 * Math.PI; p.push([16 * Math.cos(a) + .01, 216 + 16 * Math.sin(a), i === 5 || i === 6 ? { c: 0xffd27a, k: 3 } : { c: i % 2 ? 0xd9dfe8 : 0xb9c3d2 }]); } c.rund(0, 0, 0, p, 0xd9dfe8, 24); }); b.rund(0, 0, 0, [[34, 0], [34, 5], [12, 9]], ST.weiss, 6, 0); },
  reichstag(b) {
    b.box(0, 0, 0, 92, 134, 24, 0xcdb9a4, 1); for (const x of [-1, 1]) for (const y of [-1, 1]) { b.box(x * 39, y * 60, 0, 17, 17, 40, 0xcdb9a4, 1); }
    b.box(-48, 0, 0, 10, 34, 20, 0xcdb9a4); b.saeulen(-54, -15, -54, 15, 3, 6, 1.4, 17, ST.hell); b.at(-50, 0, 21, 90, c => c.at(0, 0, 0, 90, d => d.dach(0, 0, 0, 12, 36, 7, 0xcdb9a4)));
    b.box(0, 0, 24, 42, 42, 3, 0x9a8f95); const p = []; for (let i = 0; i <= 9; i++) { const a = i / 9 * 1.35; p.push([20 * Math.cos(a), 23 * Math.sin(a), { c: i % 2 ? 0xbfe9ff : 0xffdf9c, k: 3 }]); } b.rund(0, 0, 27, p, 0xbfe9ff, 20);
  },
  siegessaeule(b) { b.box(0, 0, 0, 19, 19, 7, 0xb56a5c); b.rund(0, 0, 7, [[7.5, 0], [7.5, 9], [8, 9], [8, 10], [3.4, 10], [3, 44], [4, 46], [4, 48]], ST.sand, 18); b.rund(0, 0, 55, [[1.6, 0], [1.2, 5], [.4, 8], [.9, 9], [0, 10.5]], ST.gold, 10, 3); for (const s of [-1, 1]) { b.tri([0, 0, 60], [-.5, s * 4.5, 65], [0, 0, 64], ST.gold, 3); b.tri([0, 0, 64], [-.5, s * 4.5, 65], [0, 0, 60], ST.gold, 3); } },
  elbphilharmonie(b) {
    const P = [[-52, -34], [52, -20], [44, 18], [-52, 34]], wand = (z0, zs, col, k) => P.forEach((p, i) => { const q = P[(i + 1) % 4], n = 12, L = Math.hypot(q[0] - p[0], q[1] - p[1]); for (let j = 0; j < n; j++) { const f = t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], A = f(j / n), B = f((j + 1) / n); b.tri([...A, z0], [...B, z0], [...B, zs(B, (j + 1) / n)], col, k, [L * j / n, 0], [L * (j + 1) / n, 0], [L * (j + 1) / n, zs(B, (j + 1) / n) - z0]); b.tri([...A, z0], [...B, zs(B, (j + 1) / n)], [...A, zs(A, j / n)], col, k, [L * j / n, 0], [L * (j + 1) / n, zs(B, (j + 1) / n) - z0], [L * j / n, zs(A, j / n) - z0]); } });
    wand(0, () => 37, 0x9c4a3c, 1); wand(41, (p, t) => 76 - p[0] * .32 + 7 * Math.abs(Math.sin(t * Math.PI * 2.5)), 0x9fd4ee, 2);
    b.box(-8, 0, 37, 78, 40, 4, 0xffcf87, 3);
    const c = [-6, 0, 74]; P.forEach((p, i) => { const q = P[(i + 1) % 4]; for (let j = 0; j < 12; j++) { const g = t => { const x = p[0] + (q[0] - p[0]) * t, y = p[1] + (q[1] - p[1]) * t; return [x, y, 76 - x * .32 + 7 * Math.abs(Math.sin(t * Math.PI * 2.5))]; }; b.tri(g(j / 12), g((j + 1) / 12), c, 0xfdf4ff); } });
  },
  michel(b) { b.box(18, 0, 0, 52, 44, 22, 0xa9503f, 1); b.box(18, 0, 0, 30, 52, 22, 0xa9503f, 1); b.rund(18, 0, 22, [[30, 0], [26, 9], [8, 15], [0, 16]], ST.kupfer, 4, 0, Math.PI / 4); b.box(-16, 0, 0, 17, 17, 62, 0xa9503f); b.box(-16, 0, 62, 15, 15, 14, 0x3f3b4e); for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) b.box(-16 + x * 8.6, y * 8.6, 50, y ? 8 : .5, x ? 8 : .5, 8, ST.gold, 3); b.rund(-16, 0, 76, [[8, 0], [5, 5]], ST.kupfer, 12); b.saeulen(-20, 0, -12, 0, 81, 2, .9, 18, ST.hell); b.saeulen(-16, -4, -16, 4, 81, 2, .9, 18, ST.hell); b.rund(-16, 0, 81, [[2.4, 0], [2.4, 18]], 0x3f3b4e, 8); b.rund(-16, 0, 99, [[6, 0], [5.4, 5], [2, 9], [1.6, 14], [0, 33]], ST.kupfer, 12); },
  holstentor(b) {
    for (const s of [-1, 1]) { b.rund(0, s * 11, 0, [[6.6, 0], [6.6, 7, { c: 0x3a2b31 }], [6.6, 7.8], [6.6, 13, { c: 0x3a2b31 }], [6.6, 13.8], [6.6, 19]], 0xa03f33, 22); b.rund(0, s * 11, 19, [[7.2, 0], [0, 17]], 0x4a4357, 22, 4); b.spitze(0, s * 11, 35, .4, 4, ST.gold, 6);
      for (let h = 0; h < 3; h++) for (let i = 0; i < 9; i++) { const a = Math.PI / 2 + (i + .5) / 9 * Math.PI; b.box(6.7 * Math.cos(a), s * 11 + 6.7 * Math.sin(a), 3 + h * 5.6, .9, .9, 2.4, 0xffb95e, 3); } }
    b.box(0, 0, 0, 10, 12, 20, 0xa03f33); for (const s of [-1, 1]) { b.box(s * 5.1, 0, 0, .4, 4.6, 6.5, 0xffb95e, 3); for (let i = 0; i < 3; i++) b.box(s * 5.1, (i - 1) * 3.4, 10, .4, 1.4, 6, 0xffb95e, 3); }
    b.at(0, 0, 20, 90, c => c.dach(0, 0, 0, 12, 10, 9, 0x4a4357, 0xa03f33)); for (let i = 0; i < 3; i++) { b.box(-4.6, (i - 1) * 4.4, 20, 1.4, 2.2, 8 - Math.abs(i - 1) * 2, 0xa03f33); b.spitze(-4.6, (i - 1) * 4.4, 28 - Math.abs(i - 1) * 2, .9, 4, 0x4a4357, 6); }
  },
  marienkirche(b) { kirche(b, { l: 82, w: 42, h: 38, dach: 14, wand: 0xa4483a, rf: ST.kupfer, streben: 7 }); for (const s of [-1, 1]) { b.box(-46, s * 12, 0, 15, 15, 66, 0xa4483a); for (let i = 1; i < 5; i++) b.box(-53.7, s * 12, i * 13, .6, 6, 7, 0xffb95e, 3); b.spitze(-46, s * 12, 66, 9, 59, ST.kupfer, 8); } b.spitze(5, 0, 50, 3, 26, ST.kupfer); },
  laboe(b) { b.fels(0, 0, 0, 46, 46, 8, 0x7d8f5b, 0x8fa564, 2, 2, .8); b.at(0, 0, 8, 0, c => { const P = [[-9, -7, 9, 7], [-8, -6, 8, 6]], n = 12; for (let i = 0; i < n; i++) { const t = i / n, g = 72 / n, k = 5 + 3 * Math.pow(t, 2.2), l = 12 + 7 * Math.pow(t, 2.4); c.box(-4 * Math.pow(t, 2), 0, i * g, l, k * 1.5, g + .01, i % 2 ? 0xa4493a : 0xb2543f); } c.box(-5, 0, 72, 19, 12, 3, 0x7e382f); c.box(-5, 0, 66, 19.6, 11, 2, 0xffc46b, 3); }); b.rund(-50, 0, 0, [[22, 0], [22, 4]], 0xb9a08c, 20); },
  westerhever(b) { b.fels(0, 0, 0, 52, 40, 4, 0x8aa35a, 0x9ab868, 3, 1, .8); b.at(0, 0, 4, 0, c => { leuchtturm(c, 4.6, 41, 0xe23b45, 0xfff4ee, 7); for (const s of [-1, 1]) { c.box(0, s * 21, 0, 9, 14, 4, 0xa84a3b, 1); c.at(0, s * 21, 4, 90, d => d.dach(0, 0, 0, 14, 9, 6, 0x6d3c3c, 0xa84a3b, .6)); } }); },
  arkona(b) { b.fels(0, 0, 0, 40, 34, 6, 0xf2ead9, 0x8fae62, 5, 2, .9); b.at(-10, 0, 6, 0, c => leuchtturm(c, 5, 35, 0xb5493a, 0xc55b45, 6)); b.at(12, 6, 6, 0, c => { c.box(0, 0, 0, 9, 9, 15, 0xa4483a, 1); c.box(0, 0, 15, 6, 6, 4, 0xffd98a, 3); c.spitze(0, 0, 19, 4, 3, 0x333344, 8); }); },
  kielRathaus(b) { // nur der Turm, das Rathaus selbst kommt mit echtem Grundriss aus OpenStreetMap
    const w = 0xc98f6c, h = 0xe6c3a0; b.box(0, 0, 0, 12.4, 12.4, 62, w, 8); for (const x of [-1, 1]) for (const y of [-1, 1]) b.box(x * 5.8, y * 5.8, 0, 1.6, 1.6, 64, h); for (const z of [26, 45, 62]) b.box(0, 0, z, 13.6, 13.6, .9, h);
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { for (let i = 0; i < 5; i++) b.box(x * 6.25, y * 6.25, 29 + i * 3.2, y ? .9 : .2, x ? .9 : .2, 2, 0xffb95e, 3); b.at(x * 6.35, y * 6.35, 54, 0, c => { for (let i = 0; i < 18; i++) { const A = i / 18 * 6.2832, B = (i + 1) / 18 * 6.2832, f = (a, r, o) => x ? [o * x, r * Math.cos(a), r * Math.sin(a)] : [r * Math.cos(a), o * y, r * Math.sin(a)]; c.tri([0, 0, 0].map((v, k) => k === (x ? 0 : 1) ? .15 * (x || y) : 0), f(A, 3.5, .15), f(B, 3.5, .15), 0xfff0cf, 3); c.quad(f(A, 3.5, .3), f(B, 3.5, .3), f(B, 4.1, .3), f(A, 4.1, .3), 0x5a3a44); } const z = (a, l) => { const d = [Math.cos(a), Math.sin(a)], n = [-d[1] * .18, d[0] * .18], f = (u, v) => x ? [.35 * x, u, v] : [u, .35 * y, v]; c.quad(f(-n[0], -n[1]), f(n[0], n[1]), f(n[0] + d[0] * l, n[1] + d[1] * l), f(-n[0] + d[0] * l, -n[1] + d[1] * l), 0x2a1830); }; z(1.1, 2.2); z(2.5, 3); }); }
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 0; i < 4; i++) b.box(x * 5.2 + (y ? -4.2 + i * 2.8 : 0), y * 5.2 + (x ? -4.2 + i * 2.8 : 0), 62.9, 1, 1, 8, h); b.box(0, 0, 62.9, 7, 7, 8, 0xffb060, 3); b.box(0, 0, 70.9, 13.8, 13.8, 1.4, h); zinnen(b, -6, -6, 6, -6, 72.3, h); zinnen(b, -6, 6, 6, 6, 72.3, h); zinnen(b, -6, -6, -6, 6, 72.3, h); zinnen(b, 6, -6, 6, 6, 72.3, h);
    b.rund(0, 0, 72.3, [[6.6, 0], [5.6, 6], [4.4, 7], [4.4, 11]], ST.kupfer, 8, 0, Math.PI / 8); b.rund(0, 0, 83.3, [[4.9, 0], [0, 19]], ST.kupfer, 8, 4, Math.PI / 8); b.rund(0, 0, 101, [[.5, 0], [.8, 1], [.1, 2], [.1, 5]], ST.gold, 8, 3); },
  kielNikolai(b) { b.at(0, 0, 0, 0, c => { c.box(5, 0, 0, 44, 24, 13, 0xa9584a, 8); c.box(5, 0, 0, 44, 14, 19, 0xa9584a, 8); c.dach(5, 0, 19, 44, 15, 12, ST.kupfer, 0xa9584a, .4); for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { c.box(-13 + i * 7, s * 12.1, 3, 2, .3, 8, 0xffb95e, 3); c.box(-9.6 + i * 7, s * 12.6, 0, 1.2, 1.6, 12, 0x9c4f43); } c.quad([-17, s * 12.4, 13], [27, s * 12.4, 13], [27, s * 7, 18], [-17, s * 7, 18], ST.kupfer, 4); } c.rund(27, 0, 0, [[7, 0], [7, 19], [0, 29]], 0xa9584a, 8); c.box(-23, 0, 0, 12, 12, 42, 0xa9584a, 8); for (let i = 1; i < 4; i++) for (const [x, y] of [[-1, 0], [0, 1], [0, -1]]) c.box(-23 + x * 6.1, y * 6.1, i * 10 + 2, y ? 2.4 : .3, x ? 2.4 : .3, 6, 0xffb95e, 3); c.rund(-23, 0, 42, [[7, 0], [5.4, 5], [0, 32]], ST.kupfer, 8, 4, Math.PI / 8); c.spitze(-23, 0, 74, .4, 4, ST.gold, 6); }); },
  werftkran(b) { const c = 0x2f8fd8, h = 64; for (const x of [-52, 52]) { for (const y of [-9, 9]) { const o = x < 0 ? 1 : .45; b.box(x, y, 0, 5 * o, 3 * o, h, c); } b.box(x, 0, 1, 6, 24, 3, 0xffc23d); for (let i = 1; i < 4; i++) b.box(x, 0, i * 16, 2, 18, 1.4, c); } b.box(0, 0, h, 124, 13, 8, c); b.box(0, 0, h + 8, 124, 2, 1.4, 0xffffff); for (let i = 0; i < 9; i++) b.box(-56 + i * 14, 0, h + 9.4, .5, .5, 1.4, 0xff3c5a, 3); for (const x of [-18, 16]) { b.box(x, 0, h - 5, 9, 15, 5, 0xffc23d); for (const y of [-4, 4]) b.box(x, y, 30, .3, .3, h - 35, 0x3a3048); b.box(x, 0, 27, 4, 10, 3, 0xffc23d); } for (const s of [-1, 1]) for (let i = 0; i < 20; i++) b.box(-57 + i * 6, s * 6.6, h + 3, 2.4, .2, 1.1, 0xfff0c8, 3); },
  faehre(b) { const w = 0xfbf4f0; const rumpf = (z0, z1, br, l, col, bug) => { const P = z => { const f = .86 + .14 * (z / 14); return [[-l / 2, -br / 2 * f], [l * .30, -br / 2 * f], [l * .44, -br * .30 * f], [l / 2 * (bug ? .94 + .06 * z / 14 : 1), 0], [l * .44, br * .30 * f], [l * .30, br / 2 * f], [-l / 2, br / 2 * f]].map(p => [...p, z]); }, A = P(z0), B = P(z1); A.forEach((a, i) => { const k = (i + 1) % 7; b.quad(a, A[k], B[k], B[i], col); }); for (let i = 1; i < 6; i++) b.tri(B[0], B[i], B[i + 1], 0xd9c9c4); };
    rumpf(-2, 5, 33, 205, 0x2b3f86, 1); rumpf(5, 15, 34, 208, w, 1); for (let d = 0; d < 6; d++) { const l = 168 - d * 9, x = -12 - d * 1.5; b.box(x, 0, 15 + d * 3.1, l, 32 - d * .8, 3.1, w); for (const s of [-1, 1]) for (let i = 0; i < l / 3.4 - 1; i++) b.box(x - l / 2 + 3 + i * 3.4, s * (16 - d * .4 + .05), 15.9 + d * 3.1, 1.8, .2, 1.4, (i * 7 + d * 5) % 4 ? 0xffd08a : 0x4b4668, (i * 7 + d * 5) % 4 ? 3 : 0); } for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) b.box(-62 + i * 17, s * 17, 15.4, 9, 2, 2.4, 0xff8a3c); for (let i = 0; i < 46; i++) b.box(-92 + i * 3.6, s * 17.1, 10, 1, .2, 1, 0xffd08a, 3); } b.box(60, 0, 30, 13, 30, 4, w); b.box(66.6, 0, 31.3, .3, 27, 1.7, 0x3c5f9c); b.box(-46, 0, 33, 20, 12, 11, 0x2b3f86); b.box(-46, 0, 38, 20.4, 12.4, 2.6, 0xff4f6e); b.box(8, 0, 33, 26, 13, 1.2, 0x35c6d0, 3); b.rund(40, 0, 33, [[.5, 0], [.3, 14]], w, 6); },
  segler(b) { for (let i = 0; i < 9; i++) { const x = (i % 3 - 1) * 95 + (i * 53 % 60) - 30, y = (Math.floor(i / 3) - 1) * 120 + (i * 37 % 70) - 35; b.at(x, y, 0, i * 23 % 60, c => { const f = [0xff4f8a, 0xffb13c, 0xffffff, 0x35c6d0, 0xfff1dc][i % 5]; for (const s of [-1, 1]) { c.quad([-5, 0, -.4], [5.6, 0, .2], [5.6, 0, 1.6], [-5, s * 1.7, 1.3], 0xfaf0ea); c.quad([-5, s * 1.7, 1.3], [1, s * 1.7, 1.4], [5.6, 0, 1.6], [-5, 0, 1.3], 0xd9a878); } c.box(.4, 0, 1, .18, .18, 14, 0xe8dcd6); c.tri([.2, 0, 2.6], [-5, .9, 2.8], [.2, 0, 14.6], f); c.tri([.7, 0, 2.2], [5.4, .5, 1.8], [.6, 0, 12.6], 0xfff6ec); }); } },
  spiess(b) { const F = [0xa85a32, 0xc2713c, 0x8f4628, 0xb8663a]; b.rund(0, 0, -5, [[.3, 0], [.3, 12]], 0xd9d3dc, 8); for (let i = 0; i < 9; i++) { const r = 1.6 + 1.5 * Math.sin((i + 1.4) / 10 * 2.5), q = 1.6 + 1.5 * Math.sin((i + 2.4) / 10 * 2.5); b.rund((i % 3 - 1) * .1, (i % 2) * .12, -3.6 + i * .95, [[r * .92, 0], [r * 1.08, .2], [q * 1.05, .75], [q * .9, .95]], F[i % 4], 14, 0, i); } b.rund(0, 0, 5, [[1.2, 0], [1.5, .5], [.6, 1.1], [0, 1.3]], 0xe8b23c, 12); b.rund(0, 0, 6.3, [[.9, 0], [1, .6], [0, 1.3]], 0xe2433a, 12); b.rund(0, 0, -4.2, [[3.2, 0], [3.2, .4], [0, .41]], 0xd9d3dc, 20); },
  ladenfuss(b) { b.rund(0, 0, 0, [[.45, 0], [.3, 28]], 0x2a1c42, 10); b.rund(0, 0, 0, [[6, 0], [6, .3], [5.4, .3]], 0xff3f9e, 32, 3); b.rund(0, 0, 0, [[5.4, 0], [5.4, .25], [0, .26]], 0x2a1c42, 32); for (let i = 0; i < 3; i++) palme(b, 7.6 * Math.cos(i * 2.1 + .5), 7.6 * Math.sin(i * 2.1 + .5), 8.5 + i * 1.3, i); },
  gluecksburg(b) { b.rund(0, 0, 0, [[62, 0], [62, .6]], 0x4fb3c9, 28); b.box(0, 0, .6, 42, 42, 2, 0xb9a79a); for (const x of [-1, 0, 1]) { b.box(x * 11, 0, 2, 10.6, 32, 15, ST.weiss, 1); b.at(x * 11, 0, 17, 90, c => c.dach(0, 0, 0, 32, 10.6, 9, ST.ziegel, ST.weiss)); } for (const x of [-1, 1]) for (const y of [-1, 1]) b.turm(x * 17, y * 17, 2, 4.6, 19, ST.weiss, 0x59607a, 11, 8, 1); },
  gottorf(b) { b.rund(0, 0, 0, [[95, 0], [95, .6]], 0x4fb3c9, 28); b.at(0, 0, .6, 0, c => { c.rund(0, 0, 0, [[78, 0], [78, 1]], 0x8fb060, 24); palast(c, 110, 17, 18, ST.weiss, 0x6d4650); c.at(-44, 24, 0, 90, d => palast(d, 50, 16, 16, ST.weiss, 0x6d4650)); c.at(30, 24, 0, 90, d => palast(d, 50, 16, 16, ST.weiss, 0x6d4650)); c.box(0, -4, 0, 13, 13, 34, ST.weiss, 1); c.rund(0, -4, 34, [[7, 0], [6, 5], [3, 7], [3, 12], [4, 12], [0, 24]], 0x59607a, 8); }); },
  langeAnna(b) { b.fels(0, 0, -2, 15, 12, 49, 0xd0745c, 0x8fae62, 2, 9, .72); b.at(44, -52, 0, 0, c => c.fels(0, 0, -2, 46, 38, 44, 0xc86a54, 0x8fbe62, 4, 8, .9)); },
  frauenkircheDD(b) { b.rund(0, 0, 0, [[25, 0], [25, 26]], ST.sand, 8, 1, Math.PI / 8); b.rund(0, 0, 26, [[26, 0], [26, 1.6], [21, 4]], ST.hell, 8, 0, Math.PI / 8); const p = []; for (let i = 0; i <= 8; i++) { const a = i / 8 * 1.32; p.push([17.5 * Math.cos(a) + 1.2, 30 * Math.sin(a)]); } b.rund(0, 0, 28, [[19, 0], [18.6, 10]], ST.sand, 20); b.rund(0, 0, 38, p, ST.hell, 24); b.rund(0, 0, 67, [[5.4, 0], [5, 9, { c: 0xffd98a, k: 3 }], [5.4, 11], [3, 15], [1, 18], [.3, 24]], ST.sand, 10); for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, x = 21 * Math.cos(a), y = 21 * Math.sin(a); b.box(x, y, 0, 9, 9, 32, ST.sand, 1); b.rund(x, y, 32, [[4, 0], [3.8, 9], [4.6, 10], [2, 14], [0, 20]], ST.hell, 8); } b.rund(28, 0, 0, [[9, 0], [9, 20], [0, 26]], ST.sand, 12); },
  semperoper(b) { b.box(8, 0, 0, 62, 54, 20, 0xe0bd93, 1); b.box(18, 0, 20, 44, 40, 15, 0xe0bd93); b.dach(18, 0, 35, 46, 42, 9, ST.kupfer, 0xe0bd93); b.rund(-20, 0, 0, [[36, 0], [36, 9], [35, 9.6], [35, 18], [30, 18.1], [30, 25], [0, 29]], 0xe0bd93, 30, 1); b.box(-56, 0, 0, 7, 11, 26, 0xe7cba6); b.box(-59.6, 0, 9, .5, 7, 12, 0xffb95e, 3); b.box(-56, 0, 26, 5, 6, 5, ST.kupfer); },
  frauenkircheM(b) { kirche(b, { l: 92, w: 40, h: 30, dach: 22, wand: 0xb0543f, rf: 0xc15a3e }); for (const s of [-1, 1]) { b.box(-48, s * 14, 0, 13, 13, 72, 0xb0543f); for (let i = 1; i < 5; i++) b.box(-54.7, s * 14, i * 14, .6, 4, 8, 0xffb95e, 3); b.rund(-48, s * 14, 72, [[7, 0], [6.4, 10], [7.4, 11], [7.2, 15], [5.6, 19], [2, 22], [1.4, 24], [0, 27]], ST.kupfer, 14); } },
  olympiaturm(b) { fernseh(b, 291, [[8.2, 0], [6, 140], [5, 215]], c => c.rund(0, 0, 0, [[6, 168], [14, 174], [15, 177, { c: 0xffd27a, k: 3 }], [15, 181], [11, 183], [13, 186, { c: 0xffd27a, k: 3 }], [13, 191], [6, 196], [8, 198], [8, 206], [5, 208]], 0xcfc6cc, 24)); },
  allianzArena(b) { const n = 48, R = a => [129 * Math.cos(a), 113 * Math.sin(a)], prof = [[.9, 0], [1, 14], [1, 32], [.93, 46], [.84, 50], [.52, 46]]; for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < n; j++) { const A = j / n * Math.PI * 2, B = (j + 1) / n * Math.PI * 2, [a, h] = prof[i], [c, g] = prof[i + 1], f = (r, w, z) => [R(w)[0] * r, R(w)[1] * r, z]; b.quad(f(a, A, h), f(a, B, h), f(c, B, g), f(c, A, g), (i + j) % 2 ? 0xff4b6e : 0xff8fa5, i < 4 ? 3 : 0); b.quad(f(.52, B, 46), f(.52, A, 46), f(.42, A, 4), f(.42, B, 4), j % 2 ? 0x8a3346 : 0xa84058); b.tri(f(.42, A, 4), f(.42, B, 4), [0, 0, 4], 0x69c06b); } },
  neuschwanstein(b) {
    b.fels(0, 0, 0, 105, 62, 46, ST.fels, 0x6f8f5a, 2, 5, .68); b.at(0, 0, 44, 0, c => {
      c.box(-26, 0, 0, 58, 19, 34, ST.weiss, 1); c.dach(-26, 0, 34, 58, 19, 14, 0x566184, ST.weiss, .5); c.turm(-50, 11, 0, 5, 44, ST.weiss, 0x566184, 17, 12, 1); c.turm(-4, 12, 0, 5.4, 62, ST.weiss, 0x566184, 19, 12); c.turm(-4, 12, 46, 7, 6, ST.hell, 0x566184, 3, 12); c.turm(-54, -9, 0, 3.4, 40, ST.weiss, 0x566184, 12); c.turm(0, -9, 0, 3.2, 38, ST.weiss, 0x566184, 12);
      c.box(18, 13, 0, 42, 11, 21, ST.weiss, 1); c.dach(18, 13, 21, 42, 11, 8, 0x566184, ST.weiss, .4); c.box(16, -14, 0, 36, 8, 14, ST.weiss, 1); c.dach(16, -14, 14, 36, 8, 6, 0x566184, ST.weiss, .4); c.box(38, 14, 0, 11, 11, 40, ST.weiss, 1); c.spitze(38, 14, 40, 8, 13, 0x566184, 4);
      c.box(54, 0, 0, 15, 26, 18, 0xc8634c, 1); c.dach(54, 0, 18, 15, 26, 8, 0x566184, 0xc8634c, .4); for (const s of [-1, 1]) c.turm(61, s * 13, 0, 4, 22, 0xd9755c, 0x566184, 10); c.box(61.9, 0, 0, .6, 5, 8, 0xffb95e, 3);
    });
  },
  zugspitze(b) { const g = 0x8d879b, s = 0xfff3f6; const berg = (x, y, r, h, k) => b.at(x, y, 0, 0, c => { c.fels(0, 0, 0, r, r * .8, h * .55, g, g, k, 4, .5); c.fels(0, 0, h * .55, r * .5, r * .4, h * .28, 0xa59fb0, s, k + 1, 3, .5); c.fels(0, 0, h * .83, r * .26, r * .21, h * .17, s, s, k + 2, 2, .12); }); berg(0, 0, 560, 620, 1); berg(-520, -160, 420, 430, 4); berg(480, 120, 400, 400, 7); berg(140, -420, 380, 330, 9); b.at(0, 0, 612, 0, c => { c.box(0, 0, 0, 5, 5, 34, ST.gold, 3); c.box(0, 0, 20, 22, 5, 5, ST.gold, 3); c.box(-60, 10, -40, 60, 26, 18, 0xe8e2ee, 2); }); },
  ulm(b) { kirche(b, { l: 108, w: 48, h: 40, dach: 16, wand: 0xa08b7f, rf: 0x8a4c42, streben: 9 }); gotik(b, -62, 0, 27, 70, 102, 161.5, 0xa08b7f); for (const s of [-1, 1]) { b.box(46, s * 16, 0, 10, 10, 54, 0xa08b7f); b.spitze(46, s * 16, 54, 6.5, 32, 0xa08b7f); } },
  frankfurt(b) {
    b.at(0, 0, 0, 20, c => { const r = 31; for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3, x = r * .62 * Math.cos(a), y = r * .62 * Math.sin(a); c.rund(x, y, 0, [[17, 0], [17, [259, 235, 222][i]]], 0xe9d9d4, 12, 2); c.rund(x, y, [259, 235, 222][i], [[17, 0], [17, 3], [0, 4]], ST.gold, 12, 3); } c.rund(0, 0, 0, [[24, 0], [24, 210]], 0xbfd0dd, 3, 2); c.box(20, 0, 259, 1.6, 1.6, 41, 0xff3c5a, 3); });
    b.at(-120, 110, 0, 30, c => { c.box(0, 0, 0, 30, 30, 186, 0x8fb8d8, 2); c.box(0, 0, 186, 34, 34, 6, ST.gold, 3); }); b.at(95, 130, 0, 10, c => { c.rund(0, 0, 0, [[19, 0], [19, 200]], 0x9ccfe2, 20, 2); c.box(26, 0, 0, 26, 26, 170, 0xa7b9d6, 2); c.rund(0, 0, 200, [[20, 0], [20, 3], [3, 4], [1, 40]], 0xe8e2ee, 20); }); b.at(-170, -60, 0, 12, c => { for (const s of [-1, 1]) c.rund(s * 24, 0, 0, [[20, 0], [20, 155]], 0x86a8cc, 4, 2, .5 * s); }); b.at(150, -50, 0, 0, c => c.box(0, 0, 0, 34, 26, 148, 0xcda6bd, 2));
  },
  messeturm(b) { b.box(0, 0, 0, 41, 41, 60, 0xb8625a, 2); b.box(0, 0, 60, 37, 37, 132, 0xb8625a, 2); b.rund(0, 0, 192, [[19, 0], [19, 29]], 0xa9d3e8, 24, 2); b.rund(0, 0, 221, [[18, 0], [0, 36]], 0xffc37c, 4, 3, Math.PI / 4); },
  voelkerschlacht(b) { b.fels(0, 0, 0, 62, 62, 12, 0x6f8f5a, 0x7da065, 1, 2, .8); b.at(0, 0, 12, 0, c => { c.box(0, 0, 0, 72, 64, 14, 0x8c7c80); c.box(0, 0, 14, 48, 48, 30, 0x97868a); for (const s of [-1, 1]) for (const [x, y] of [[1, 0], [0, 1]]) c.box(s * x * 24.2, s * y * 24.2, 18, y ? 14 : .8, x ? 14 : .8, 22, 0xffb95e, 3); c.rund(0, 0, 44, [[22, 0], [20, 12], [21, 13], [20, 20], [12, 27], [11, 33], [13, 34], [12, 36], [0, 37]], 0x8c7c80, 12); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.box(20.5 * Math.cos(a), 20.5 * Math.sin(a), 44, 4, 4, 14, 0xa8979b); } c.box(50, 0, 0, 30, 46, 7, 0x8c7c80); }); b.box(150, 0, 0, 150, 52, .8, 0x4fb3c9); },
  heidelberg(b) { const r = 0xc46a52; b.fels(0, 0, 0, 92, 62, 26, 0x6f8f5a, 0x86a666, 3, 3, .82); b.at(0, 0, 25, 0, c => { c.box(0, 24, 0, 66, 14, 24, r, 1); for (const s of [-1, 1]) { c.at(s * 15, 24, 24, 90, d => d.dach(0, 0, 0, 14, 16, 12, 0x6d4650, r)); } c.box(38, 2, 0, 14, 42, 22, r, 1); c.box(-36, 0, 0, 14, 44, 16, r, 1); c.at(-36, 0, 16, 90, d => d.dach(0, 0, 0, 44, 14, 8, 0x6d4650, r)); c.turm(42, 28, 0, 8, 36, r, 0x59607a, 12, 8); c.rund(44, -24, 0, [[11, 0], [11, 24]], r, 10); c.rund(-38, -28, 0, [[9, 0], [9, 20]], r, 12); c.box(0, -28, 0, 11, 11, 40, r); c.rund(0, -28, 40, [[6, 0], [5, 4], [2, 7], [0, 13]], 0x59607a, 8); }); },
  hermann(b) { b.fels(0, 0, 0, 46, 46, 14, ST.wald, 0x5b8a5d, 5, 3, .7); b.at(0, 0, 14, 0, c => { c.rund(0, 0, 0, [[10, 0], [9, 4], [6.5, 5], [6.5, 17], [8.6, 19], [8.6, 20]], ST.sand, 10); c.kuppel(0, 0, 20, 7.5, 6, ST.sand, 14); const g = ST.kupfer; c.box(-1.3, 0, 26, 1.8, 2, 8, g); c.box(1.5, 0, 26, 1.8, 2, 8, g); c.rund(0, 0, 33, [[3.6, 0], [2.2, 4], [3, 8], [1, 10]], g, 10); c.rund(0, 0, 43, [[1.2, 0], [1.5, 1.6], [0, 3]], g, 8); c.box(3.2, 0, 41, 1.4, 1.4, 6.5, g); c.box(3.2, 0, 47.5, .6, .9, 9, ST.gold, 3); c.box(-3.6, 0, 33, 2.6, .8, 7.5, g); }); },
  portaNigra(b) { const s = 0x6f6468; for (const y of [-1, 1]) { b.rund(8, y * 13, 0, [[5.5, 0], [5.5, 29]], s, 16); b.box(0, y * 13, 0, 16, 11, 29, s); b.box(0, y * 13, 29, 17, 12, 1, 0x857a7e); } b.box(0, 0, 0, 15, 16, 22, s); for (const y of [-1, 1]) for (const x of [-7.7, 7.7]) b.box(x, y * 3.6, 0, .5, 4, 7, 0xffb95e, 3); for (let h = 0; h < 2; h++) for (let i = 0; i < 4; i++) for (const x of [-7.7, 7.7]) b.box(x, -5.4 + i * 3.6, 10 + h * 6, .5, 1.8, 3.6, 0xffb95e, 3); for (const y of [-1, 1]) for (let h = 0; h < 3; h++) for (let i = 0; i < 4; i++) { const a = -1.1 + i * .73; b.box(8 + 5.5 * Math.cos(a), y * 13 + 5.5 * Math.sin(a), 9 + h * 6.4, .9, .9, 3.4, 0xffb95e, 3); } },
  bremen(b) { b.box(0, 0, 0, 41, 24, 15, 0xa94e40, 1); b.at(0, 0, 15, 0, c => c.dach(0, 0, 0, 43, 26, 16, ST.kupfer, 0xa94e40)); b.box(0, -14, 0, 42, 6, 7, ST.sand); for (let i = 0; i < 11; i++) b.box(-18 + i * 3.6, -17.1, .5, 2.2, .4, 4.6, 0xffb95e, 3); for (const x of [-14, 0, 14]) { const w = x ? 8 : 12, h = x ? 12 : 19; b.box(x, -12.4, 15, w, 2, h * .55, ST.sand, 1); b.at(x, -12.4, 15 + h * .55, 0, c => { c.tri([-w / 2, -1, 0], [w / 2, -1, 0], [0, -1, h * .45], ST.sand); c.tri([w / 2, 1, 0], [-w / 2, 1, 0], [0, 1, h * .45], ST.sand); }); } b.at(90, -3, 0, 38, c => { kirche(c, { l: 70, w: 34, h: 26, dach: 12, wand: 0xcaa98a, rf: ST.kupfer }); for (const s of [-1, 1]) { c.box(-36, s * 13, 0, 11, 11, 58, 0xcaa98a); c.spitze(-36, s * 13, 58, 7.8, 40, ST.kupfer, 4); } }); b.box(-14, -36, 0, 1.6, 1.6, 5, ST.hell); b.rund(-14, -36, 5, [[.9, 0], [.6, 4], [0, 5.5]], ST.hell, 8); },
  wartburg(b) { b.fels(0, 0, 0, 92, 42, 40, 0x6d6a60, 0x6f9058, 6, 4, .74); b.at(0, 0, 39, 0, c => { c.box(-30, 4, 0, 40, 14, 20, ST.sand, 1); c.dach(-30, 4, 20, 40, 14, 8, 0x8a4c42, ST.sand, .5); c.box(0, 6, 0, 10, 10, 33, ST.sand); zinnen(c, -4.5, 1.5, 4.5, 1.5, 33, ST.sand); zinnen(c, -4.5, 10.5, 4.5, 10.5, 33, ST.sand); c.box(0, 6, 36, .8, .8, 8, ST.gold, 3); c.box(26, 2, 0, 40, 11, 11, 0xe9d9c0, 1); c.dach(26, 2, 11, 40, 11, 9, 0x8a4c42, 0x7a4b3c, .5); c.box(54, 0, 0, 10, 16, 15, 0xe9d9c0, 1); c.dach(54, 0, 15, 10, 16, 8, 0x8a4c42, 0x7a4b3c, .4); c.box(-56, 0, 0, 9, 9, 22, ST.sand); c.spitze(-56, 0, 22, 6, 5, 0x8a4c42, 4); }); },
  hannover(b) { b.box(0, 0, 0, 120, 60, 26, ST.hell, 1); b.dach(0, 0, 26, 120, 60, 14, 0x5f8f86, ST.hell); for (const x of [-52, 52]) { b.box(x, 0, 0, 20, 68, 30, ST.hell, 1); b.at(x, 0, 30, 90, c => c.dach(0, 0, 0, 68, 20, 12, 0x5f8f86, ST.hell)); } b.box(0, -6, 0, 32, 40, 46, ST.hell, 1); b.rund(0, -6, 46, [[15, 0], [14, 14, { k: 1 }], [15, 15]], ST.hell, 16, 1); b.kuppel(0, -6, 61, 14, 22, 0x5fa594, 20); b.rund(0, -6, 81, [[3.6, 0], [3.4, 6], [4, 7], [0, 17]], ST.gold, 10, 3); b.box(0, -90, 0, 190, 70, .8, 0x4fb3c9); },
  schwerin(b) { b.rund(0, 0, 0, [[100, 0], [96, 3]], 0x86ad5f, 24); b.at(0, 0, 3, 0, c => { const w = 0xf0dcbd, d = 0x566184; for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + .3, x = 30 * Math.cos(a), y = 30 * Math.sin(a); c.at(x, y, 0, a * 180 / Math.PI + 90, e => palast(e, 42, 14, 24, w, d)); const e = a + Math.PI / 5; c.turm(37 * Math.cos(e), 37 * Math.sin(e), 0, 6, 34 + (i % 2) * 8, w, d, 20, 10, 1); c.spitze(37 * Math.cos(e), 37 * Math.sin(e), 54 + (i % 2) * 8, .6, 6, ST.gold, 6); } c.box(-31, -9, 0, 16, 16, 42, w, 1); zwiebel(c, -31, -9, 42, 8, ST.gold); for (const s of [-1, 1]) c.turm(-40, -9 + s * 9, 0, 3, 44, w, d, 14, 8); }); },
  nuernberg(b) { b.fels(0, 0, 0, 96, 44, 16, 0xb08a6e, 0x94a866, 2, 3, .86); b.at(0, 0, 15, 0, c => { c.rund(0, 6, 0, [[6, 0], [6, 34], [7, 34], [7, 37], [4, 40], [4, 44], [0, 52]], 0xc69a76, 16); c.box(-38, 0, 0, 40, 14, 16, 0xd0a67e, 1); c.dach(-38, 0, 16, 40, 14, 10, ST.ziegel, 0xd0a67e, .5); c.box(-62, 2, 0, 12, 12, 26, 0xd0a67e); c.dach(-62, 2, 26, 12, 12, 8, ST.ziegel, 0xd0a67e, .4); c.box(44, 0, 0, 50, 16, 14, 0xd0a67e, 1); c.dach(44, 0, 14, 50, 16, 16, ST.ziegel, 0xd0a67e, .5); c.box(74, 2, 0, 11, 11, 34, 0xc69a76); c.spitze(74, 2, 34, 8, 9, ST.ziegel, 4); }); },
  fernsehturmS(b) { fernseh(b, 216, [[5.4, 0], [3.6, 60], [2.6, 136], [2.4, 160]], c => c.rund(0, 0, 0, [[3, 134], [6.5, 138], [7, 141, { c: 0xffd27a, k: 3 }], [7.5, 144], [7.5, 150, { c: 0x9fb4c9 }], [7, 152], [7, 153], [2.4, 154]], 0xb9bcc9, 20)); },
  rheinturm(b) { fernseh(b, 240, [[10, 0], [6, 40], [4.6, 168], [4, 192]], c => { c.rund(0, 0, 0, [[4.6, 158], [17, 172], [18, 174, { c: 0xffd27a, k: 3 }], [18, 178], [13, 184], [6, 186]], 0xd6ccd4, 24); for (let i = 0; i < 14; i++) c.box(-5.4, 0, 50 + i * 7, .8, 1.6, 3, 0xfff2b0, 3); }); },
  aachen(b) { const s = 0xa9968f; b.rund(0, 0, 0, [[19, 0], [19, 16], [15, 18]], s, 16); b.rund(0, 0, 17, [[9.5, 0], [9.5, 14, { c: 0xa9968f }], [10.5, 14], [8, 21], [3, 26], [2, 30], [0, 38]], 0x6f7488, 8); b.box(28, 0, 0, 24, 14, 33, s); for (let i = 0; i < 4; i++) for (const y of [-1, 1]) b.box(19 + i * 6, y * 7.1, 5, 3, .5, 24, 0xffb95e, 3); b.rund(40, 0, 0, [[7, 0], [7, 33], [0, 42]], s, 8); b.dach(28, 0, 33, 24, 14, 9, 0x6f7488, s); gotik(b, -24, 0, 13, 34, 52, 74, s, 0x6f7488); },
  speyer(b) { kirche(b, { l: 110, w: 38, h: 32, dach: 9, wand: 0xcf9478, rf: ST.kupfer, quer: 56, qx: 36 }); for (const x of [-56, 46]) { for (const y of [-1, 1]) { b.box(x, y * 13, 0, 9, 9, 58, 0xcf9478); b.spitze(x, y * 13, 58, 6.4, 13, ST.kupfer, 4); for (let i = 3; i < 6; i++) b.box(x - 4.7, y * 13, i * 9, .5, 4, 5, 0xffb95e, 3); } b.rund(x + (x < 0 ? 0 : -12), 0, 32, [[10, 0], [10, 14], [11, 14], [0, 27]], x < 0 ? 0xcf9478 : ST.kupfer, 8); } },
  zollverein(b) { const r = 0xd0483f; const str = (a, c, w) => { const d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; for (const [u, v] of [[[w, 0, 0], [0, w, 0]]]) { const P = (q, s, t) => [q[0] + u[0] * s + v[0] * t, q[1] + u[1] * s + v[1] * t, q[2]]; b.quad(P(a, -1, -1), P(a, 1, -1), P(c, 1, -1), P(c, -1, -1), r); b.quad(P(a, 1, -1), P(a, 1, 1), P(c, 1, 1), P(c, 1, -1), r); b.quad(P(a, 1, 1), P(a, -1, 1), P(c, -1, 1), P(c, 1, 1), r); b.quad(P(a, -1, 1), P(a, -1, -1), P(c, -1, -1), P(c, -1, 1), r); } };
    for (const y of [-7, 7]) for (const s of [-1, 1]) { str([s * 30, y * 1.5, 0], [s * 4, y, 52], 1); str([s * 5, y, 0], [s * 4, y, 52], .8); for (let i = 1; i < 5; i++) str([s * (30 - 5 * i), y * 1.3, i * 10], [s * 5, y, i * 10 + 6], .5); } for (let i = 1; i < 6; i++) b.box(0, 0, i * 9, 11, 15, .9, r); b.box(0, 0, 44, 14, 18, 1.2, r); b.box(0, 0, 53, 12, 18, 1, r);
    for (const y of [-5, 5]) b.at(0, y, 49, 0, c => { for (let i = 0; i < 16; i++) { const A = i / 16 * 6.283, B = (i + 1) / 16 * 6.283; c.quad([4 * Math.cos(A), 0, 4 * Math.sin(A)], [4 * Math.cos(B), 0, 4 * Math.sin(B)], [3.2 * Math.cos(B), 0, 3.2 * Math.sin(B)], [3.2 * Math.cos(A), 0, 3.2 * Math.sin(A)], ST.gold, 3); c.quad([3.2 * Math.cos(A), 0, 3.2 * Math.sin(A)], [3.2 * Math.cos(B), 0, 3.2 * Math.sin(B)], [4 * Math.cos(B), 0, 4 * Math.sin(B)], [4 * Math.cos(A), 0, 4 * Math.sin(A)], ST.gold, 3); } });
    b.box(0, 30, 0, 60, 22, 22, 0x9c4a3c, 1); b.box(0, -28, 0, 40, 18, 15, 0x9c4a3c, 1); },
  magdeburg(b) { kirche(b, { l: 100, w: 42, h: 34, dach: 14, wand: 0xbda38f, rf: 0x7d5750, quer: 54, qx: 22 }); for (const s of [-1, 1]) { b.box(-54, s * 13, 0, 13, 13, 74, 0xbda38f); for (let i = 2; i < 5; i++) b.box(-60.7, s * 13, i * 14, .5, 5, 8, 0xffb95e, 3); b.spitze(-54, s * 13, 74, 7.5, 30, 0xbda38f); } b.box(-52, 0, 0, 10, 14, 48, 0xbda38f); },
  erfurt(b) { b.fels(0, 0, 0, 92, 58, 12, 0xa98f78, 0x94a866, 4, 2, .9); b.at(-8, -12, 12, 0, c => { kirche(c, { l: 64, w: 30, h: 26, dach: 14, wand: 0xcdb08f, rf: 0x6d6a80 }); c.box(4, 0, 0, 20, 18, 44, 0xcdb08f, 1); c.spitze(4, 0, 44, 8, 25, 0x6d6a80); for (const s of [-1, 1]) c.spitze(4, s * 8, 44, 5, 20, 0x6d6a80); }); b.at(-50, 32, 12, 0, c => { c.box(0, 0, 0, 52, 22, 18, 0xcdb08f); c.dach(0, 0, 18, 52, 22, 16, 0x8a4c42, 0xcdb08f); for (const s of [-1, 0, 1]) { c.box(-26, s * 8, 0, 7, 7, 34, 0xcdb08f); c.spitze(-26, s * 8, 34, 5, 24, 0x6d6a80, 4); } }); for (let i = 0; i < 8; i++) b.box(84 + i * 3, 6, 0, 3, 24, 12 - i * 1.5, 0xe2cfb8); },
  sanssouci(b) { for (let i = 0; i < 6; i++) b.box(0, -30 - i * 11, 0, 120 - i * 2, 12, 15 - i * 2.5, i % 2 ? 0x7fa55c : 0x93b968); b.box(0, 6, 0, 130, 62, 15, 0x93b968); b.at(0, 0, 15, 0, c => { c.box(0, 0, 0, 96, 14, 10, 0xffd36b, 1); c.dach(0, 0, 10, 96, 14, 3, 0x6fae9c, 0xffd36b); c.rund(0, -5, 0, [[9, 0], [9, 11]], 0xffd36b, 18, 1); c.kuppel(0, -5, 11, 9, 8, ST.kupfer); c.spitze(0, -5, 18.5, 1.2, 4, ST.gold, 8); for (const s of [-1, 1]) { c.rund(s * 48, 0, 0, [[7, 0], [7, 10]], 0xffd36b, 14, 1); c.kuppel(s * 48, 0, 10, 7, 4, 0x6fae9c); } }); b.rund(0, -112, 0, [[19, 0], [19, 1], [17, 1], [0, 1.1]], 0x4fb3c9, 24); b.rund(0, -112, 1, [[1, 0], [.2, 22]], 0xe8fbff, 8, 3); },
  hohenzollernbruecke,
  hohenzollern(b) { b.fels(0, 0, 0, 190, 160, 110, ST.wald, 0x7f9a60, 3, 5, .42); b.at(0, 0, 108, 0, c => { const w = 0xe0c9a8, d = 0x59607a; c.rund(0, 0, 0, [[66, 0], [64, 10]], 0xbda38f, 10); c.at(0, 0, 9, 0, e => { e.box(-22, 14, 0, 40, 13, 24, w, 1); e.dach(-22, 14, 24, 40, 13, 10, d, w); e.box(20, 16, 0, 34, 12, 20, w, 1); e.dach(20, 16, 20, 34, 12, 9, d, w); for (const [x, y, h] of [[-44, 16, 42], [-4, 20, 50], [40, 14, 38], [-44, -4, 32]]) e.turm(x, y, 0, 5, h, w, d, 18, 8, 1); e.box(20, -22, 0, 26, 11, 16, w, 1); e.dach(20, -22, 16, 26, 11, 10, d, w); e.spitze(8, -22, 20, 3, 22, d); e.turm(-20, -26, 0, 4, 24, w, d, 12); }); }); },
  eltz(b) { b.fels(0, 0, 0, 62, 42, 34, 0x80776c, 0x6f9058, 7, 4, .6); b.at(0, 0, 32, 0, c => { const w = 0xe9d3b2, d = 0x5a566c; [[-14, 6, 15, 13, 32], [0, 8, 14, 14, 38], [14, 5, 14, 13, 34], [-10, -8, 14, 12, 28], [9, -8, 15, 12, 30]].forEach(([x, y, a, e, h], i) => { c.box(x, y, 0, a, e, h, w, 1); c.at(x, y, h, i % 2 ? 90 : 0, f => f.dach(0, 0, 0, i % 2 ? e : a, i % 2 ? a : e, 11, d, 0xa04f3f, .5)); for (const s of [-1, 1]) c.turm(x + s * a * .42, y + (y > 0 ? 1 : -1) * e * .5, h - 8, 1.9, 11, w, d, 7, 8); }); }); },
  bastei(b) { for (let i = 0; i < 9; i++) b.at((i - 4) * 24, Math.sin(i * 2.1) * 18, 0, i * 40, c => c.fels(0, 0, 0, 11 + i % 3 * 3, 10, 80 + (i * 37 % 40), 0xb39a80, 0x6f9058, i, 7, .6)); for (let i = 0; i < 6; i++) { b.box(-38 + i * 15, 0, 0, 4, 5, 74, 0xd6b08a); } b.box(0, 0, 74, 96, 5, 7, 0xd6b08a); },
  voelklingen(b) { const r = 0x9c5a48, g = 0x6f6a78; for (let i = 0; i < 6; i++) { b.rund(-60 + i * 24, 0, 0, [[8, 0], [9, 12], [6, 30], [4, 38]], r, 12); b.rund(-60 + i * 24, 0, 38, [[2, 0], [2, 9]], 0xff8a4a, 8, 3); for (let j = 0; j < 3; j++) { b.rund(-66 + i * 24 + j * 6, 20, 0, [[3, 0], [3, 30]], 0x8a7f88, 10); b.kuppel(-66 + i * 24 + j * 6, 20, 30, 3, 3, 0x8a7f88, 10); } } b.box(0, 0, 30, 150, 4, 3, g); b.box(0, 20, 34, 150, 2, 2, r); for (const x of [-80, -30, 50, 84]) { b.rund(x, 36, 0, [[3.6, 0], [2.2, 78]], 0xb26a55, 12); b.rund(x, 36, 78, [[2.4, 0], [2.4, 2]], 0xff3c5a, 10, 3); } b.box(0, -30, 0, 130, 20, 15, 0x9c4a3c, 1); },
};


// Ort, Drehung und Verschiebung (Meter nach Ost und Nord) sind mit den Grundrissen aus OpenStreetMap abgeglichen.
// stufe 1 = schon in der Deutschland-Ansicht, 2 und 3 = erst näher dran.
export const WAHRZEICHEN = [
  ['koelnerDom', 'Kölner Dom', 'Köln', 50.94133, 6.95813, 1, 0, -1, -2],
  ['hohenzollernbruecke', 'Hohenzollernbrücke', 'Köln', 50.9414, 6.9657, 3, 0, 0, 0],
  ['brandenburgerTor', 'Brandenburger Tor', 'Berlin', 52.51627, 13.37772, 1, -6, 0, 0],
  ['elbphilharmonie', 'Elbphilharmonie', 'Hamburg', 53.54133, 9.98413, 1, 25, -2, -9],
  ['holstentor', 'Holstentor', 'Lübeck', 53.86622, 10.67969, 1, 10, -2, -6],
  ['neuschwanstein', 'Schloss Neuschwanstein', 'Schwangau', 47.5576, 10.7498, 1, -25, -30, -15],
  ['frauenkircheDD', 'Frauenkirche', 'Dresden', 51.05194, 13.74167, 1, 14, -5, 1],
  ['frauenkircheM', 'Frauenkirche', 'München', 48.13861, 11.57361, 1, 0, -1, -1],
  ['ulm', 'Ulmer Münster', 'Ulm', 48.39861, 9.9925, 1, 0, 6, -11],
  ['frankfurt', 'Skyline', 'Frankfurt am Main', 50.1109, 8.6742, 1, 0, 12, 37],
  ['laboe', 'Marine-Ehrenmal', 'Laboe', 54.41222, 10.23028, 1, 0, 34, -6],
  ['westerhever', 'Leuchtturm Westerheversand', 'Westerhever', 54.37333, 8.64028, 1, 0, -23, 4],
  ['voelkerschlacht', 'Völkerschlachtdenkmal', 'Leipzig', 51.31236, 12.41322, 1, 225, 4, -4],
  ['zugspitze', 'Zugspitze', 'Garmisch-Partenkirchen', 47.42111, 10.98528, 1, 0, 0, 0],
  ['wartburg', 'Wartburg', 'Eisenach', 50.96611, 10.30639, 1, -95, 3, -11],
  ['schwerin', 'Schweriner Schloss', 'Schwerin', 53.62417, 11.41889, 1, 0, -18, 32],
  ['hannover', 'Neues Rathaus', 'Hannover', 52.36747, 9.73722, 1, 16, 10, -26],
  ['bremen', 'Rathaus und Dom', 'Bremen', 53.07592, 8.80749, 1, 44, 44, 18],
  ['hermann', 'Hermannsdenkmal', 'Detmold', 51.91167, 8.83944, 1, 0, 3, -2],
  ['portaNigra', 'Porta Nigra', 'Trier', 49.75972, 6.64389, 1, -62, -2, 3],
  ['heidelberg', 'Heidelberger Schloss', 'Heidelberg', 49.41062, 8.7153, 1, -30, 5, -10],
  ['nuernberg', 'Kaiserburg', 'Nürnberg', 49.45778, 11.07583, 1, -11, 10, 25],
  ['arkona', 'Kap Arkona', 'Rügen', 54.67944, 13.4325, 1, 0, 18, 12],
  ['langeAnna', 'Lange Anna', 'Helgoland', 54.18861, 7.87, 1, 0, 0, 0],
  ['voelklingen', 'Völklinger Hütte', 'Völklingen', 49.25, 6.845, 1, -33, -70, -60],
  ['hohenzollern', 'Burg Hohenzollern', 'Hechingen', 48.32306, 8.9675, 1, 0, -30, 75],
  ['magdeburg', 'Magdeburger Dom', 'Magdeburg', 52.12472, 11.63472, 1, 11, -5, 0],
  ['zollverein', 'Zeche Zollverein', 'Essen', 51.48639, 7.04361, 2, 0, 0, 0],
  ['kielRathaus', 'Kieler Rathaus', 'Kiel', 54.32244, 10.13233, 2, 47, 0, 0],
  ['kielNikolai', 'St.-Nikolai-Kirche', 'Kiel', 54.3228, 10.13995, 3, 0, 23, 0],
  ['werftkran', 'Werftkran', 'Kiel', 54.3190, 10.15237, 3, -22, 0, 0],
  ['gluecksburg', 'Schloss Glücksburg', 'Glücksburg', 54.83194, 9.54361, 2, 25, -8, 2],
  ['gottorf', 'Schloss Gottorf', 'Schleswig', 54.51167, 9.54139, 2, -6, -2, -3],
  ['bastei', 'Bastei', 'Sächsische Schweiz', 50.96194, 14.07306, 2, 20, 0, 0],
  ['eltz', 'Burg Eltz', 'Wierschem', 50.205, 7.33667, 2, 0, -5, 5],
  ['erfurt', 'Erfurter Dom', 'Erfurt', 50.97583, 11.02333, 2, -12, 0, 0],
  ['fernsehturmS', 'Fernsehturm', 'Stuttgart', 48.75583, 9.19028, 2, 0, -8, -8],
  ['aachen', 'Aachener Dom', 'Aachen', 50.77472, 6.08389, 2, 0, -1, 2],
  ['speyer', 'Speyerer Dom', 'Speyer', 49.31722, 8.44222, 2, 4, 10, 0],
  ['rheinturm', 'Rheinturm', 'Düsseldorf', 51.21778, 6.76167, 2, 0, 0, 19],
  ['sanssouci', 'Schloss Sanssouci', 'Potsdam', 52.40417, 13.03861, 2, -4, -12, 12],
  ['fernsehturmBerlin', 'Fernsehturm', 'Berlin', 52.52082, 13.40942, 3, 0, 0, 0],
  ['reichstag', 'Reichstag', 'Berlin', 52.51862, 13.37619, 3, 0, -6, -3],
  ['siegessaeule', 'Siegessäule', 'Berlin', 52.51454, 13.35012, 3, 0, 0, 0],
  ['michel', 'Michel', 'Hamburg', 53.54839, 9.97888, 3, 0, -9, 2],
  ['marienkirche', 'Marienkirche', 'Lübeck', 53.86784, 10.68497, 3, 9, 10, -5],
  ['semperoper', 'Semperoper', 'Dresden', 51.05444, 13.73528, 3, -123, -6, 11],
  ['olympiaturm', 'Olympiaturm', 'München', 48.17444, 11.55361, 3, 0, 8, -2],
  ['allianzArena', 'Allianz Arena', 'München', 48.21878, 11.62472, 3, 90, 3, 2],
  ['messeturm', 'Messeturm', 'Frankfurt am Main', 50.11222, 8.65278, 3, 0, -4, 22],
].map(([id, name, ort, lat, lon, stufe, rot, ost, nord]) => ({ id, name, ort, stufe, rot, lat: lat + nord / 111195, lon: lon + ost / (111195 * Math.cos(lat * Math.PI / 180)), nurFern: id === 'frankfurt' }));

// Ohne Namen auf der Karte: Schiffe und Segelboote in der Kieler Förde
export const DEKO = [['faehre', 54.31771, 10.13953, -46, 'f1'], ['faehre', 54.31988, 10.14152, -46, 'f2'], ['segler', 54.3345, 10.1620, 0, 's1'], ['segler', 54.3460, 10.1700, 40, 's2'], ['segler', 54.3290, 10.1560, 110, 's3']].map(([id, lat, lon, rot]) => ({ id, lat, lon, rot, name: '', ort: '', stufe: 9, deko: true }));

export function baue(id) { const b = new Bau(); M[id](b); return b; }
