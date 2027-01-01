// Nebel über Schleswig-Holstein als Bild, das flach auf der Karte liegt. Aufgedeckte Läden lichten ihn im Umkreis.
const W = 7.8, O = 11.4, N = 55.15, S = 53.3, KM = 30, my = la => (1 - Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) / Math.PI) / 2;
export const NEBEL_ECKEN = [[W, N], [O, N], [O, S], [W, S]];

function wolken() {
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), b = x.createImageData(n, n), glatt = t => t * t * (3 - 2 * t);
  const okt = [[4, .42], [8, .28], [16, .17], [32, .09], [64, .04]].map(([g, a]) => ({ g, a, v: Float32Array.from({ length: g * g }, Math.random) }));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let s = 0; for (const { g, a, v } of okt) { const fx = i / n * g, fy = j / n * g, x0 = fx | 0, y0 = fy | 0, tx = glatt(fx - x0), ty = glatt(fy - y0), x1 = (x0 + 1) % g, y1 = (y0 + 1) % g, p = v[y0 * g + x0] * (1 - tx) + v[y0 * g + x1] * tx, q = v[y1 * g + x0] * (1 - tx) + v[y1 * g + x1] * tx; s += (p + (q - p) * ty) * a; }
    const k = Math.max(0, Math.min(1, (s - .34) * 2.6)), o = (j * n + i) * 4; b.data[o] = 205 + 50 * k; b.data[o + 1] = 176 + 58 * k; b.data[o + 2] = 214 + 24 * k; b.data[o + 3] = 255;
  }
  x.putImageData(b, 0, 0); return c;
}

export function nebelBild(land, breite) {
  const oben = my(N), hoehe = my(S) - oben, c = document.createElement('canvas'); c.width = breite; c.height = Math.round(breite * hoehe / ((O - W) / 360));
  const x = c.getContext('2d'), P = (lo, la) => [(lo - W) / (O - W) * breite, (my(la) - oben) / hoehe * c.height], decke = document.createElement('canvas'); decke.width = c.width; decke.height = c.height;
  const d = decke.getContext('2d'), m = d.createPattern(wolken(), 'repeat'), teile = land.type === 'Polygon' ? [land.coordinates] : land.coordinates;
  d.beginPath(); for (const p of teile) for (const r of p) { r.forEach((q, i) => d[i ? 'lineTo' : 'moveTo'](...P(...q))); d.closePath(); } d.clip('evenodd');
  m.setTransform(new DOMMatrix().scale(breite / 640)); d.fillStyle = m; d.globalAlpha = 1; d.fillRect(0, 0, c.width, c.height);
  const male = punkte => {
    x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.width, c.height); x.drawImage(decke, 0, 0); x.globalCompositeOperation = 'destination-out';
    for (const [lo, la] of punkte) { const [px, py] = P(lo, la), r = Math.abs(P(lo, la + KM / 111.32)[1] - py), g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.6, 'rgba(0,0,0,.95)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
  };
  return { canvas: c, male };
}
