// Nebel über ganz Deutschland. Die Maske (weiß = Nebel) liegt als Bild über dem Land, die Shader legen daraus Dunst
// auf Boden, Häuser, Bäume und Autos. Bewertete Läden lichten ihn im Umkreis von 2 km.
const W = 5.6, O = 15.3, N = 55.2, S = 47.1, KM = 2.5, my = la => (1 - Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) / Math.PI) / 2;
export const MASKE = { x: (W + 180) / 360, y: my(N), b: (O - W) / 360, h: my(S) - my(N) };

export function wolken() { // nahtlos wiederholbares Wolkenbild
  const n = 256, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'), b = x.createImageData(n, n), glatt = t => t * t * (3 - 2 * t);
  const okt = [[4, .42], [8, .28], [16, .17], [32, .09], [64, .04]].map(([g, a]) => ({ g, a, v: Float32Array.from({ length: g * g }, Math.random) }));
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    let s = 0; for (const { g, a, v } of okt) { const fx = i / n * g, fy = j / n * g, x0 = fx | 0, y0 = fy | 0, tx = glatt(fx - x0), ty = glatt(fy - y0), x1 = (x0 + 1) % g, y1 = (y0 + 1) % g, p = v[y0 * g + x0] * (1 - tx) + v[y0 * g + x1] * tx, q = v[y1 * g + x0] * (1 - tx) + v[y1 * g + x1] * tx; s += (p + (q - p) * ty) * a; }
    const o = (j * n + i) * 4; b.data[o] = b.data[o + 1] = b.data[o + 2] = 255 * Math.max(0, Math.min(1, (s - .30) * 2.4)); b.data[o + 3] = 255;
  }
  x.putImageData(b, 0, 0); return c;
}

export function nebelMaske(laender, breite) {
  const c = document.createElement('canvas'); c.width = breite; c.height = Math.round(breite * MASKE.h / MASKE.b);
  const x = c.getContext('2d'), P = (lo, la) => [((lo + 180) / 360 - MASKE.x) / MASKE.b * breite, (my(la) - MASKE.y) / MASKE.h * c.height];
  const land = new Path2D(); for (const { geometry: g } of laender) for (const p of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) { p[0].forEach((q, i) => land[i ? 'lineTo' : 'moveTo'](...P(...q))); land.closePath(); }
  const male = punkte => {
    x.globalCompositeOperation = 'source-over'; x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = x.strokeStyle = '#fff'; x.lineWidth = 2; x.lineJoin = 'round'; x.fill(land, 'nonzero'); x.stroke(land);
    for (const [lo, la] of punkte) { const [px, py] = P(lo, la), r = Math.abs(P(lo, la + KM / 111.32)[1] - py), g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.64, 'rgba(0,0,0,.98)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
  };
  male([]); return { canvas: c, male };
}
