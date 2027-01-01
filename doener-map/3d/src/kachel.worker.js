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
  const bau = new Netz(14), strasse = new Netz(7), gehweg = new Netz(7), pfuetze = new Netz(4), acker = new Netz(2), wasser = new Netz(2), baum = new Netz(4), lampe = new Netz(2), wege = [];
  const besetzt = new Uint8Array(G * G), boden = new Uint8Array(G * G), jede = (n, f) => { const l = L[n]; if (l) for (let i = 0; i < l.length; i++) { const e = l.feature(i); f(e, e.properties, S / l.extent, i); } };
  const flach2 = (netz, rs) => { const [v, ix] = flach(rs); for (const i of ix) netz.add(v[i * 2], v[i * 2 + 1]); };

  jede('landuse', (f, p, m) => { if (f.type !== 3) return; const w = { residential: 1, suburb: 1, neighbourhood: 1, cemetery: 3, pitch: 9, playground: 3 }[p.class]; if (w) for (const rs of polygone(f, m, S)) male(boden, rs, S, w); });
  jede('park', (f, p, m) => { if (f.type === 3 && p.class === 'public_park') for (const rs of polygone(f, m, S)) male(boden, rs, S, 3); });
  jede('landcover', (f, p, m) => { if (f.type !== 3) return; const A = ACKER.includes(p.class) || ACKER.includes(p.subclass); const w = p.class === 'wood' ? 2 : p.subclass === 'park' || p.subclass === 'garden' ? 3 : p.subclass === 'golf_course' || p.subclass === 'heath' || p.subclass === 'scrub' ? 4 : A ? 5 : 0;
    for (const rs of polygone(f, m, S)) { if (A) flach2(acker, rs); if (w) male(boden, rs, S, w); } });
  jede('water', (f, p, m) => { if (f.type !== 3 || p.brunnel === 'tunnel') return; for (const rs of polygone(f, m, S)) { flach2(wasser, rs); male(besetzt, rs, S, 1); } });

  // Häuser. Die Kartendaten fassen Häuser gleicher Höhe zusammen, deshalb kommt der Zufall aus der Lage und nicht aus der Kennung.
  let WL = 0, WH = 0;
  const P = (px, py, pz, nx, ny, nz, c, k, u, v, s) => bau.add(px, py, pz, nx, ny, nz, c[0], c[1], c[2], k, u + s * 512, v, WL, WH);
  const nord = lat > 53 ? .42 : lat > 52 ? .28 : .07;
  let n = 0;
  const tri = (a, b, c, col, kk) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...N) || 1; WL = WH = 0; for (const o of [a, b, c]) P(o[0], o[1], o[2], N[0] / l, N[1] / l, N[2] / l, col, kk, 0, o[2], 0); };
  const wandb = (a, b, z0, z1, col, k, saat) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < .05) return; const nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l; WL = l; WH = z1 - z0; P(a[0], a[1], z0, nx, ny, 0, col, k, 0, 0, saat); P(b[0], b[1], z0, nx, ny, 0, col, k, l, 0, saat); P(b[0], b[1], z1, nx, ny, 0, col, k, l, WH, saat); P(a[0], a[1], z0, nx, ny, 0, col, k, 0, 0, saat); P(b[0], b[1], z1, nx, ny, 0, col, k, l, WH, saat); P(a[0], a[1], z1, nx, ny, 0, col, k, 0, WH, saat); };
  const decke = (rs, z1, col, k) => { const [v, ix] = flach(rs); WL = WH = 0; for (const o of ix) P(v[o * 2], v[o * 2 + 1], z1, 0, 0, 1, col, k, 0, z1, 0); };
  const kasten = (x0, y0, ux, uy, w, d, z0, z1, col, k = 0) => { const e = [[-w, -d], [w, -d], [w, d], [-w, d]].map(([a, b]) => [x0 + a / 2 * ux - b / 2 * uy, y0 + a / 2 * uy + b / 2 * ux]); for (let j = 0; j < 4; j++) wandb(e[j], e[(j + 1) % 4], z0, z1, col, k, 0); decke([e], z1, col, 0); };
  const einwaerts = (r, d) => { const o = []; for (let j = 0; j < r.length; j++) { const a = r[(j + r.length - 1) % r.length], b = r[j], c = r[(j + 1) % r.length], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), n1 = [-(b[1] - a[1]) / l1, (b[0] - a[0]) / l1], n2 = [-(c[1] - b[1]) / l2, (c[0] - b[0]) / l2], k = 1 + n1[0] * n2[0] + n1[1] * n2[1]; if (k < .25) return null; o.push([b[0] + (n1[0] + n2[0]) / k * d, b[1] + (n1[1] + n2[1]) / k * d]); }
    for (let j = 0; j < r.length; j++) { const k = (j + 1) % r.length; if ((r[k][0] - r[j][0]) * (o[k][0] - o[j][0]) + (r[k][1] - r[j][1]) * (o[k][1] - o[j][1]) <= .3) return null; } return o; };
  const innen = (r, px, py) => { let o = false; for (let a = 0, b = r.length - 1; a < r.length; b = a++) if ((r[a][1] > py) !== (r[b][1] > py) && px < (r[b][0] - r[a][0]) * (py - r[a][1]) / (r[b][1] - r[a][1]) + r[a][0]) o = !o; return o; };
  const KAMIN = H(0x8f5a50), TECHNIK = H(0xa9a2ac);
  jede('building', (f, p, m) => {
    if (f.type !== 3 || p.hide_3d || n > q.haeuser) return;
    for (const rs of polygone(f, m, S)) {
      const r = rs[0]; let cx = 0, cy = 0; r.forEach(a => { cx += a[0]; cy += a[1]; }); cx /= r.length; cy /= r.length;
      if (cx < 0 || cy < 0 || cx >= S || cy >= S) continue;
      if (weg.some(w => { const dx = cx - w.x, dy = cy - w.y, X = dx * w.c - dy * w.s, Y = dx * w.s + dy * w.c; return X > w.b[0] && X < w.b[1] && Y > w.b[2] && Y < w.b[3]; })) { male(besetzt, rs, S, 1); continue; }
      const A = flaeche(r); if (A < 9) continue; n++;
      const s = rnd(Math.round(cx * 1.7) * 4099 + Math.round(cy * 1.7) + x * 31 + y * 57), s2 = rnd(s * 1e9 | 0), s3 = rnd(s2 * 1e9 | 0), saat = s3 * 61 | 0; let h = +p.render_height || 5, h0 = +p.render_min_height || 0;
      male(besetzt, rs, S, 1);
      if (h <= 5 && !h0) h = A < 45 ? 2.8 : A < 500 ? 7 + s * 3.5 : A < 1500 ? 9 + s * 3 : 8; // ohne Höhenangabe geschätzt
      const e = glatt(r), hoch = h > 42 && A > 260, turm = h > 42 && !hoch, halle = A > 2200 && h < 13;
      const ks = s2 < nord, wand = turm ? H(0xc9a88c) : hoch ? GLAS[s * 4 | 0] : ks ? KLINKER[s * 5 | 0] : halle ? H(0xcfc8d0) : PUTZ[s * 10 | 0], k = turm ? 0 : hoch ? 2 : A < 30 ? 0 : halle ? 7 : ks ? 6 : 1, dc = DACH[s3 * 6 | 0], grau = H(hoch ? 0x7a7088 : [0xb9ada6, 0xa59d9f, 0x9a9496, 0xc2b6aa][s * 4 | 0]);
      const L1 = e.length === 4 ? Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]) : 0, L2 = e.length === 4 ? Math.hypot(e[2][0] - e[1][0], e[2][1] - e[1][1]) : 0, schmal = Math.min(L1, L2);
      const spitz = !h0 && h < 27 && A >= 24 && rs.length === 1; let art = 0, dh = 0, mid = null;
      if (spitz && e.length === 4 && schmal < 17 && A < 1100) { art = 1; dh = Math.min(6.5, Math.max(1.6, schmal * .42)); }
      else if (spitz && e.length <= 10 && A < 420) { let ok = true; for (let j = 0; j < e.length; j++) { const a = e[j], b = e[(j + 1) % e.length]; if ((a[0] - cx) * (b[1] - cy) - (a[1] - cy) * (b[0] - cx) < 0) ok = false; } if (ok) { dh = Math.min(4, Math.sqrt(A) * .26); art = 2; } }
      if (!art && !h0 && h > 7.5 && h < 30 && A > 60 && A < 5000 && s > .22 && !halle) { const d = Math.min(3.2, Math.sqrt(A) * .16), a = e.length > 2 ? einwaerts(e, d) : null; if (a) { const loch = rs.slice(1).map(g => { const gg = glatt(g); return [gg, einwaerts(gg, d)]; }); if (loch.every(l => l[1])) { art = 3; dh = Math.min(3.6, h * .3); mid = [[e, a], ...loch]; } } }
      const hw = Math.max(2.4, h - dh), brust = !art && A > 45 && h > 4 ? .7 : 0;
      for (const g of (art === 3 ? mid.map(x2 => x2[0]) : rs)) for (let j = 0; j < g.length; j++) { const a = g[j], b = g[(j + 1) % g.length]; wandb(a, b, h0, hw + brust, wand, k, saat); if (brust) { wandb(b, a, hw, hw + brust, wand, 0, 0); } }
      if (art === 1) { // Satteldach mit Überstand entlang der langen Seite
        const o = L1 >= L2 ? 0 : 1, le = Math.max(L1, L2), a0 = e[o], b0 = e[(o + 1) % 4], c0 = e[(o + 2) % 4], ux = (b0[0] - a0[0]) / le, uy = (b0[1] - a0[1]) / le, vx = (c0[0] - b0[0]) / schmal, vy = (c0[1] - b0[1]) / schmal, ue = A > 60 ? .35 : .15, zt = hw - ue * dh / schmal * 2;
        const V = (q2, su, sv, z2) => [q2[0] + ux * su * ue + vx * sv * ue, q2[1] + uy * su * ue + vy * sv * ue, z2], a = V(a0, -1, -1, zt), b = V(b0, 1, -1, zt), c = V(c0, 1, 1, zt), d = V(e[(o + 3) % 4], -1, 1, zt);
        const M1 = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, hw + dh], M2 = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2, hw + dh];
        tri(a, b, M1, dc, 4); tri(a, M1, M2, dc, 4); tri(c, d, M2, dc, 4); tri(c, M2, M1, dc, 4);
        const gi = (q1, q2) => tri([...q1, hw], [...q2, hw], [(q1[0] + q2[0]) / 2, (q1[1] + q2[1]) / 2, hw + dh - .05], wand, ks ? 8 : 0); gi(b0, c0); gi(e[(o + 3) % 4], a0);
        if (A > 55 && q.detail) { const t = .25 + s3 * .5, kx = M2[0] + (M1[0] - M2[0]) * t + vx * .9, ky = M2[1] + (M1[1] - M2[1]) * t + vy * .9; kasten(kx, ky, ux, uy, .9, .7, hw + dh - 1.2, hw + dh + 1, KAMIN);
          if (dh > 3 && le > 9) { const ng = Math.min(4, Math.floor(le / 5.5)); for (const sv of [-1, 1]) for (let i = 0; i < ng; i++) { if (rnd(saat * 97 + i * 5 + sv) < .35) continue; const g = (i + .5) / ng, ax = a0[0] + (b0[0] - a0[0]) * g + vx * schmal * (sv < 0 ? .17 : .83), ay = a0[1] + (b0[1] - a0[1]) * g + vy * schmal * (sv < 0 ? .17 : .83), zg = hw + dh * .2; kasten(ax + vx * sv * -.5, ay + vy * sv * -.5, ux, uy, 1.7, 2.2, zg - .6, zg + 1.5, wand, 9); } } }
      } else if (art === 2) { const T = [cx, cy, hw + dh]; for (let j = 0; j < e.length; j++) { const a = e[j], b = e[(j + 1) % e.length]; tri([a[0], a[1], hw], [b[0], b[1], hw], T, dc, 4); } if (e.length !== r.length) decke(rs, hw, dc, 0); }
      else if (art === 3) { // Mansarddach: schräger Rand, oben flach
        for (const [g, a] of mid) for (let j = 0; j < g.length; j++) { const k2 = (j + 1) % g.length, A0 = [...g[j], hw], B0 = [...g[k2], hw], B1 = [...a[k2], h], A1 = [...a[j], h]; tri(A0, B0, B1, dc, 4); tri(A0, B1, A1, dc, 4);
          const l = Math.hypot(g[k2][0] - g[j][0], g[k2][1] - g[j][1]); if (q.detail && l > 7 && dh > 2.2) { const ux = (g[k2][0] - g[j][0]) / l, uy = (g[k2][1] - g[j][1]) / l, ng = Math.min(8, Math.floor(l / 4.6)); for (let i = 0; i < ng; i++) { if (rnd(saat * 31 + i * 7 + j) < .3) continue; const g1 = (i + .5) / ng * l; kasten(g[j][0] + ux * g1 - uy * 1.4, g[j][1] + uy * g1 + ux * 1.4, ux, uy, 1.5, 1.9, hw + .5, hw + 2.3, wand, 9); } } }
        decke(mid.map(x2 => x2[1]), h, grau, 5);
      } else { decke(rs, hw, grau, hoch ? 5 : 5); if (q.detail && A > 180) { const ux = (e[1][0] - e[0][0]) / (Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]) || 1), uy = (e[1][1] - e[0][1]) / (Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]) || 1), g = Math.sqrt(A) * .3; for (let i = 0; i < 4; i++) { const px = cx + (rnd(saat * 7 + i) - .5) * 2 * g, py = cy + (rnd(saat * 11 + i) - .5) * 2 * g; if (innen(r, px, py) && innen(r, px + 3, py + 3) && innen(r, px - 3, py - 3)) kasten(px, py, ux, uy, 2 + i, 1.8 + s * 2, hw, hw + 1.2 + s2, TECHNIK); } } }
    }
  });

  // Straßen: Laternen, Fahrspuren, und dort keine Bäume
  const breite = { motorway: 11.5, trunk: 10.5, primary: 10, secondary: 8.6, tertiary: 7.6, minor: 6, service: 3.4, busway: 6 };
  const band = (netz, l, d, hb, voll) => { const N = l.length, O = []; for (let i = 0; i < N; i++) { const a = l[Math.max(0, i - 1)], b = l[i], c = l[Math.min(N - 1, i + 1)]; let x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - b[0], y2 = c[1] - b[1]; const l1 = Math.hypot(x1, y1), l2 = Math.hypot(x2, y2); if (!l1) { x1 = x2; y1 = y2; } if (!l2) { x2 = x1; y2 = y1; } const q1 = l1 || l2 || 1, q2 = l2 || l1 || 1, nx = -(y1 / q1 + y2 / q2) / 2, ny = (x1 / q1 + x2 / q2) / 2, k = Math.max(.35, nx * nx + ny * ny); O.push([nx / k, ny / k]); }
    const V = (i, t) => netz.add(l[i][0] + O[i][0] * hb * t, l[i][1] + O[i][1] * hb * t, t * hb, d[i], hb, voll, 0); for (let i = 1; i < N; i++) { V(i - 1, -1); V(i, -1); V(i, 1); V(i - 1, -1); V(i, 1); V(i - 1, 1); }
    for (const [i, r] of [[0, -1], [N - 1, 1]]) { const w0 = Math.atan2(O[i][1], O[i][0]), c = l[i]; for (let j = 0; j < 6; j++) { const a = w0 - r * j / 6 * Math.PI, b = w0 - r * (j + 1) / 6 * Math.PI; netz.add(c[0], c[1], 0, 0, hb, voll, 1); netz.add(c[0] + Math.cos(a) * hb, c[1] + Math.sin(a) * hb, hb, 0, hb, voll, 1); netz.add(c[0] + Math.cos(b) * hb, c[1] + Math.sin(b) * hb, hb, 0, hb, voll, 1); } } };
  jede('transportation', (f, p, m) => {
    const B = breite[p.class], b = B / 2; if (f.type !== 2 || !B || p.brunnel === 'tunnel') return;
    for (const l0 of f.loadGeometry()) { const l = [], d = [0]; l0.forEach(a => { const c = [a.x * m, S - a.y * m], v = l[l.length - 1]; if (!v || Math.hypot(c[0] - v[0], c[1] - v[1]) > .3) l.push(c); }); if (l.length < 2) continue; let weg2 = 0;
      for (let i = 1; i < l.length; i++) { const a = l[i - 1], c = l[i], e = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / e, uy = (c[1] - a[1]) / e;
        for (let s = 0; s < e; s += 3) { const X = (a[0] + ux * s) / S * G | 0, Y = (a[1] + uy * s) / S * G | 0; for (let o = -1; o <= 1; o++) for (let w = -1; w <= 1; w++) { const xx = X + o, yy = Y + w; if (xx >= 0 && yy >= 0 && xx < G && yy < G) besetzt[yy * G + xx] = 1; } }
        if (B >= 6 && B < 11 && lampe.n < q.lampen) for (let s = 34 - weg2 % 34; s < e; s += 34) { const o = (Math.round((weg2 + s) / 34) % 2 ? 1 : -1) * (b + .9), X = a[0] + ux * s - uy * o, Y = a[1] + uy * s + ux * o; if (X >= 0 && Y >= 0 && X < S && Y < S) { lampe.add(X, Y); const R = 9, cx = X + uy * Math.sign(o) * 2, cy = Y - ux * Math.sign(o) * 2; for (const [i2, j2] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) pfuetze.add(cx + i2 * R, cy + j2 * R, i2, j2); } }
        weg2 += e; d.push(weg2); }
      if (strasse.n < q.strassen) { if (B >= 6 && B < 11) band(gehweg, l, d, b + 2.3, weg2); band(strasse, l, d, b, weg2); }
      if (B >= 6 && weg2 > 50) wege.push({ p: l, d, l: weg2, b: B * .55, v: B >= 10.5 ? 30 : B >= 8 ? 14 : 9, e: !!p.oneway }); } });

  // Bäume
  for (const [art, schritt, chance] of [[2, 13, .92], [3, 20, .55], [1, 19, .34], [4, 30, .3]]) {
    const nn = Math.floor(S / schritt); for (let i = 0; i < nn * nn && baum.n < q.baeume; i++) { const j = Math.imul(i, 7919) % (nn * nn), a = Math.abs(j), gx = a % nn, gy = a / nn | 0, r1 = rnd(a * 3 + art), r2 = rnd(a * 3 + 1 + art), r3 = rnd(a * 3 + 2 + art); if (r3 > chance) continue; const X = (gx + .15 + r1 * .7) * schritt, Y = (gy + .15 + r2 * .7) * schritt, g = (Y / S * G | 0) * G + (X / S * G | 0); if (besetzt[g] || boden[g] !== art) continue; baum.add(X, Y, (art === 2 ? 1.05 : .72) * (.75 + r1 * .6), r2); } }

  // Häuser platzsparend packen: 24 Byte je Ecke
  const nb = bau.n, wnd = new Uint16Array(nb * 2), pos = new Float32Array(nb * 3), uv = new Float32Array(nb * 2), nor = new Int8Array(nb * 4), col = new Uint8Array(nb * 4), B = bau.a;
  for (let i = 0; i < nb; i++) { const o = i * 14; wnd[i * 2] = Math.min(65535, B[o + 12] * 20); wnd[i * 2 + 1] = Math.min(65535, B[o + 13] * 20); pos.set([B[o], B[o + 1], B[o + 2]], i * 3); nor.set([B[o + 3] * 127, B[o + 4] * 127, B[o + 5] * 127, 0], i * 4); col.set([B[o + 6], B[o + 7], B[o + 8], B[o + 9]], i * 4); uv.set([B[o + 10], B[o + 11]], i * 2); }
  return { wnd, strasse: strasse.fertig(), gehweg: gehweg.fertig(), pfuetze: pfuetze.fertig(), S, lat, pos, nor, col, uv, acker: acker.fertig(), wasser: wasser.fertig(), baum: baum.fertig(), lampe: lampe.fertig(), wege };
}

self.onmessage = async e => {
  const { id, url, z, x, y, q, weg } = e.data;
  try {
    const r = await fetch(url); if (r.status === 404 || r.status === 204) { self.postMessage({ id, leer: true }); return; } if (!r.ok) throw new Error(r.status);
    const o = baue(await r.arrayBuffer(), z, x, y, q, weg);
    self.postMessage({ id, ...o }, [o.wnd.buffer, o.strasse.buffer, o.gehweg.buffer, o.pfuetze.buffer, o.pos.buffer, o.nor.buffer, o.col.buffer, o.uv.buffer, o.acker.buffer, o.wasser.buffer, o.baum.buffer, o.lampe.buffer]);
  } catch (err) { self.postMessage({ id, fehler: String(err) }); }
};
