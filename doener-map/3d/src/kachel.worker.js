// Baut aus einer Kartenkachel (OpenStreetMap, Zoom 14) fertige 3D-Formen:
// Häuser mit Dächern und Fenstern, Felder, Wasser, Bäume, Laternen und Fahrspuren.
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import earcut from 'earcut';

const UMF = 40075016.68, N14 = 16384, G = 400;
const rnd = n => { n = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); n ^= n >>> 13; n = Math.imul(n, 0xc2b2ae35); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
const H = h => [h >> 16 & 255, h >> 8 & 255, h & 255];
const PUTZ = [0xffe3c4, 0xffd0b0, 0xf7b9a4, 0xffc7c2, 0xf6e7d2, 0xd9ead9, 0xbfe0dc, 0xffe59e, 0xefc9dd, 0xfff3e6].map(H);
const KLINKER = [0xc07a66, 0xb06a5c, 0xcc8a70, 0xa9685f, 0xd69c80].map(H);
const DACH = [0xc96a4e, 0xb85a48, 0xd88062, 0x9c5548, 0x6a6280, 0x5a5270].map(H);
const GLAS = [0x8fc3e2, 0xa9b7e0, 0xd6a6c6, 0x9bd8d8].map(H);
const ACKER = ['farmland', 'farm', 'orchard', 'vineyard', 'plant_nursery', 'allotments'];

class Netz { // wächst selbst
  constructor(c) { this.c = c; this.n = 0; this.a = new Float32Array(4096 * c); }
  add(...v) { if ((this.n + 1) * this.c > this.a.length) { const b = new Float32Array(this.a.length * 2); b.set(this.a); this.a = b; } this.a.set(v, this.n * this.c); this.n++; }
  fertig() { return this.a.slice(0, this.n * this.c); }
}
const flaeche = r => { let s = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) s += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return s / 2; };

function polygone(f, m, S) { // Ringe in Metern, y nach Norden, außen gegen den Uhrzeiger
  const out = [];
  for (const r0 of f.loadGeometry()) {
    let r = r0.map(p => [p.x * m, S - p.y * m]); if (r.length > 1 && r[0][0] === r[r.length - 1][0] && r[0][1] === r[r.length - 1][1]) r.pop();
    if (r.length < 3) continue; r.reverse(); const a = flaeche(r); // außen ist in der Kachel im Uhrzeigersinn
    if (!a) continue;
    if (a > 0) out.push([r]); else if (out.length) out[out.length - 1].push(r);
  } return out;
}
const flach = rs => { const v = [], h = []; rs.forEach((r, i) => { if (i) h.push(v.length / 2); r.forEach(p => v.push(p[0], p[1])); }); return [v, earcut(v, h)]; };
function glatt(r) { // fast gerade Punkte weglassen
  const o = []; for (let i = 0; i < r.length; i++) { const a = r[(i + r.length - 1) % r.length], b = r[i], c = r[(i + 1) % r.length]; const x = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.hypot(c[0] - b[0], c[1] - b[1]); if (Math.abs(x) > l * .14) o.push(b); } return o.length >= 3 ? o : r;
}

function male(raster, rs, S, wert, nur) { // Fläche ins Raster malen
  const k = G / S; let y0 = G, y1 = 0; rs[0].forEach(p => { y0 = Math.min(y0, p[1] * k); y1 = Math.max(y1, p[1] * k); });
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(G, Math.ceil(y1) + 1); y++) {
    const xs = []; for (const r of rs) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const a = r[j][1] * k, b = r[i][1] * k, m = y + .5; if ((a <= m) !== (b <= m)) xs.push(r[j][0] * k + (m - a) / (b - a) * (r[i][0] - r[j][0]) * k); }
    xs.sort((a, b) => a - b); for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.max(0, Math.round(xs[i])); x < Math.min(G, Math.round(xs[i + 1]) + 1); x++) if (!nur || raster[y * G + x] === 0) raster[y * G + x] = wert;
  }
}

function baue(buf, z, x, y, q, weg) { // weg = Grundrisse der Wahrzeichen, dort keine OSM-Häuser
  const t = new VectorTile(new PbfReader(new Uint8Array(buf))), L = t.layers;
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + .5) / N14))) * 180 / Math.PI, S = UMF * Math.cos(lat * Math.PI / 180) / N14;
  const bau = new Netz(12), acker = new Netz(2), wasser = new Netz(2), baum = new Netz(4), lampe = new Netz(2), wege = [];
  const besetzt = new Uint8Array(G * G), boden = new Uint8Array(G * G), jede = (n, f) => { const l = L[n]; if (l) for (let i = 0; i < l.length; i++) { const e = l.feature(i); f(e, e.properties, S / l.extent, i); } };
  const flach2 = (netz, rs) => { const [v, ix] = flach(rs); for (const i of ix) netz.add(v[i * 2], v[i * 2 + 1]); };

  jede('landuse', (f, p, m) => { if (f.type !== 3) return; const w = { residential: 1, suburb: 1, neighbourhood: 1, cemetery: 3, pitch: 9, playground: 3 }[p.class]; if (w) for (const rs of polygone(f, m, S)) male(boden, rs, S, w); });
  jede('park', (f, p, m) => { if (f.type === 3 && p.class === 'public_park') for (const rs of polygone(f, m, S)) male(boden, rs, S, 3); });
  jede('landcover', (f, p, m) => { if (f.type !== 3) return; const A = ACKER.includes(p.class) || ACKER.includes(p.subclass); const w = p.class === 'wood' ? 2 : p.subclass === 'park' || p.subclass === 'garden' ? 3 : p.subclass === 'golf_course' || p.subclass === 'heath' || p.subclass === 'scrub' ? 4 : A ? 5 : 0;
    for (const rs of polygone(f, m, S)) { if (A) flach2(acker, rs); if (w) male(boden, rs, S, w); } });
  jede('water', (f, p, m) => { if (f.type !== 3 || p.brunnel === 'tunnel') return; for (const rs of polygone(f, m, S)) { flach2(wasser, rs); male(besetzt, rs, S, 1); } });

  // Häuser
  const P = (px, py, pz, nx, ny, nz, c, k, u, v, s) => bau.add(px, py, pz, nx, ny, nz, c[0], c[1], c[2], k, u + s * 512, v);
  const nord = lat > 53 ? .38 : lat > 52 ? .25 : .07;
  let n = 0;
  jede('building', (f, p, m, i) => {
    if (f.type !== 3 || p.hide_3d || n > q.haeuser) return;
    for (const rs of polygone(f, m, S)) {
      const r = rs[0]; let cx = 0, cy = 0; r.forEach(a => { cx += a[0]; cy += a[1]; }); cx /= r.length; cy /= r.length;
      if (cx < 0 || cy < 0 || cx >= S || cy >= S) continue;
      if (weg.some(w => { const dx = cx - w.x, dy = cy - w.y, X = dx * w.c - dy * w.s, Y = dx * w.s + dy * w.c; return X > w.b[0] && X < w.b[1] && Y > w.b[2] && Y < w.b[3]; })) { male(besetzt, rs, S, 1); continue; }
      const A = flaeche(r); if (A < 9) continue; n++;
      const s = rnd((f.id || i * 7919) % 2147483647 | 0), s2 = rnd(s * 1e9 | 0); let h = +p.render_height || 5, h0 = +p.render_min_height || 0;
      male(besetzt, rs, S, 1);
      if (h <= 5 && !h0) h = A < 45 ? 2.8 : A < 500 ? 7 + s * 3.5 : A < 1500 ? 9 + s * 3 : 8; // ohne Höhenangabe geschätzt
      const e = glatt(r), klein = A < 520 && h < 19 && !h0 && A >= 30 && rs.length === 1, hoch = h > 42;
      const wand = hoch ? GLAS[s * 4 | 0] : s2 < nord ? KLINKER[s * 5 | 0] : A > 2500 && h < 14 ? H(0xcfc3cf) : PUTZ[s * 10 | 0], k = hoch ? 2 : A < 30 ? 0 : 1, dc = DACH[s2 * 7.9 % 6 | 0], grau = H(hoch ? 0x7a7088 : [0xc4aea2, 0xb5a39f, 0xa8988f, 0xcdb7a6][s * 4 | 0]);
      let dh = 0, art = 0;
      if (klein && e.length === 4) { dh = Math.min(5.5, Math.max(2, Math.min(Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]), Math.hypot(e[2][0] - e[1][0], e[2][1] - e[1][1])) * .42)); art = 1; }
      else if (klein && e.length <= 10) { let ok = true; for (let j = 0; j < e.length; j++) { const a = e[j], b = e[(j + 1) % e.length]; if ((a[0] - cx) * (b[1] - cy) - (a[1] - cy) * (b[0] - cx) < 0) ok = false; } if (ok) { dh = Math.min(4, Math.sqrt(A) * .26); art = 2; } }
      const hw = Math.max(2.6, h - dh);
      for (const g of rs) { let u = 0; for (let j = 0; j < g.length; j++) { const a = g[j], b = g[(j + 1) % g.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .05) continue; const nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, V = (c, z2) => P(c[0], c[1], z2, nx, ny, 0, wand, k, c === a ? 0 : l, z2, (n + j) % 61); V(a, h0); V(b, h0); V(b, hw); V(a, h0); V(b, hw); V(a, hw); } }
      const tri = (a, b, c, col, kk) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...N) || 1; for (const o of [a, b, c]) P(o[0], o[1], o[2], N[0] / l, N[1] / l, N[2] / l, col, kk, 0, o[2], 0); };
      if (art === 1) { // Satteldach entlang der langen Seite
        const E = e.map(a => [a[0], a[1], hw]), L1 = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]), L2 = Math.hypot(e[2][0] - e[1][0], e[2][1] - e[1][1]), o = L1 >= L2 ? 0 : 1, a = E[o], b = E[o + 1], c = E[(o + 2) % 4], d = E[(o + 3) % 4];
        const M1 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, hw + dh], M2 = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2, hw + dh];
        tri(a, b, M1, dc, 4); tri(a, M1, M2, dc, 4); tri(c, d, M2, dc, 4); tri(c, M2, M1, dc, 4); tri(b, c, M1, wand, 0); tri(d, a, M2, wand, 0);
      } else if (art === 2) { const T = [cx, cy, hw + dh]; for (let j = 0; j < e.length; j++) { const a = e[j], b = e[(j + 1) % e.length]; tri([a[0], a[1], hw], [b[0], b[1], hw], T, dc, 4); } if (e.length !== r.length) { const [v, ix] = flach(rs); for (const q2 of ix) P(v[q2 * 2], v[q2 * 2 + 1], hw, 0, 0, 1, dc, 0, 0, 0, 0); } }
      else { const [v, ix] = flach(rs); const col = A < 900 && h < 25 ? dc : grau; for (const q2 of ix) P(v[q2 * 2], v[q2 * 2 + 1], hw, 0, 0, 1, col, hoch ? 5 : 0, 0, hw, 0); }
    }
  });

  // Straßen: Laternen, Fahrspuren, und dort keine Bäume
  const breite = { motorway: 9, trunk: 8, primary: 6, secondary: 5, tertiary: 4.5, minor: 3.5, service: 2 };
  jede('transportation', (f, p, m) => {
    const b = breite[p.class]; if (f.type !== 2 || !b || p.brunnel === 'tunnel') return;
    for (const l0 of f.loadGeometry()) { const l = l0.map(a => [a.x * m, S - a.y * m]), d = [0]; let weg = 0;
      for (let i = 1; i < l.length; i++) { const a = l[i - 1], c = l[i], e = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / (e || 1), uy = (c[1] - a[1]) / (e || 1);
        for (let s = 0; s < e; s += 3) { const X = (a[0] + ux * s) / S * G | 0, Y = (a[1] + uy * s) / S * G | 0; for (let o = -1; o <= 1; o++) for (let w = -1; w <= 1; w++) { const xx = X + o, yy = Y + w; if (xx >= 0 && yy >= 0 && xx < G && yy < G) besetzt[yy * G + xx] = 1; } }
        if (b >= 3.5 && b < 8 && lampe.n < q.lampen) for (let s = 38 - weg % 38; s < e; s += 38) { const o = (Math.round((weg + s) / 38) % 2 ? 1 : -1) * (b + 1.5), X = a[0] + ux * s - uy * o, Y = a[1] + uy * s + ux * o; if (X >= 0 && Y >= 0 && X < S && Y < S) lampe.add(X, Y); }
        weg += e; d.push(weg); }
      if (b >= 3.5 && weg > 60) wege.push({ p: l, d, l: weg, b, v: b >= 8 ? 30 : b >= 5 ? 14 : 9, e: !!p.oneway }); } });

  // Bäume
  for (const [art, schritt, chance] of [[2, 13, .92], [3, 20, .55], [1, 19, .34], [4, 30, .3]]) {
    const nn = Math.floor(S / schritt); for (let i = 0; i < nn * nn && baum.n < q.baeume; i++) { const j = Math.imul(i, 7919) % (nn * nn), a = Math.abs(j), gx = a % nn, gy = a / nn | 0, r1 = rnd(a * 3 + art), r2 = rnd(a * 3 + 1 + art), r3 = rnd(a * 3 + 2 + art); if (r3 > chance) continue; const X = (gx + .15 + r1 * .7) * schritt, Y = (gy + .15 + r2 * .7) * schritt, g = (Y / S * G | 0) * G + (X / S * G | 0); if (besetzt[g] || boden[g] !== art) continue; baum.add(X, Y, (art === 2 ? 1.05 : .72) * (.75 + r1 * .6), r2); } }

  // Häuser platzsparend packen: 24 Byte je Ecke
  const nb = bau.n, pos = new Float32Array(nb * 3), uv = new Float32Array(nb * 2), nor = new Int8Array(nb * 4), col = new Uint8Array(nb * 4), B = bau.a;
  for (let i = 0; i < nb; i++) { const o = i * 12; pos.set([B[o], B[o + 1], B[o + 2]], i * 3); nor.set([B[o + 3] * 127, B[o + 4] * 127, B[o + 5] * 127, 0], i * 4); col.set([B[o + 6], B[o + 7], B[o + 8], B[o + 9]], i * 4); uv.set([B[o + 10], B[o + 11]], i * 2); }
  return { S, lat, pos, nor, col, uv, acker: acker.fertig(), wasser: wasser.fertig(), baum: baum.fertig(), lampe: lampe.fertig(), wege };
}

self.onmessage = async e => {
  const { id, url, z, x, y, q, weg } = e.data;
  try {
    const r = await fetch(url); if (r.status === 404 || r.status === 204) { self.postMessage({ id, leer: true }); return; } if (!r.ok) throw new Error(r.status);
    const o = baue(await r.arrayBuffer(), z, x, y, q, weg);
    self.postMessage({ id, ...o }, [o.pos.buffer, o.nor.buffer, o.col.buffer, o.uv.buffer, o.acker.buffer, o.wasser.buffer, o.baum.buffer, o.lampe.buffer]);
  } catch (err) { self.postMessage({ id, fehler: String(err) }); }
};
