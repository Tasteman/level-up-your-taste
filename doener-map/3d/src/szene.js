// Die 3D-Szene: Himmel, Dunst, Häuser, Bäume, Autos, Laternen und Wahrzeichen. Läuft in derselben Grafikfläche wie die Karte.
import { MASKE, wolken } from './nebel.js';
import * as THREE from 'three';
import workerCode from 'worker:kachel';
import { WAHRZEICHEN, DEKO, baue } from './wahrzeichen.js';
import { autoForm } from './auto.js';
import * as X from './shader.js';

const UMF = 40075016.68, N14 = 16384, D = Math.PI / 180;
export const merc = (lon, lat) => [(lon + 180) / 360, (1 - Math.log(Math.tan(Math.PI / 4 + lat * D / 2)) / Math.PI) / 2];
const proM = lat => 1 / (UMF * Math.cos(lat * D)); // ein Meter in Weltkoordinaten
const SONNE = new THREE.Vector3(Math.sin(262 * D) * Math.cos(21 * D), Math.cos(262 * D) * Math.cos(21 * D), Math.sin(21 * D)).normalize();

export class Szene {
  constructor(map, { mobil, ruhig, basis }) { this.basis = basis;
    this.map = map; this.mobil = mobil; this.ruhig = ruhig;
    this.q = mobil ? { kacheln: 7, haeuser: 2600, baeume: 1100, lampen: 260, autos: 16, strassen: 90000, detail: false } : { kacheln: 18, haeuser: 9000, baeume: 5000, lampen: 900, autos: 30, strassen: 400000, detail: true };
    this.kacheln = new Map(); this.offen = new Map(); this.warte = new Map(); this.id = 0;
    this.U = { uSonne: { value: SONNE }, uCam: { value: new THREE.Vector3() }, uNebel: { value: 1e6 }, uZeit: { value: 0 }, uPx: { value: 800 }, uUebersicht: { value: 0 }, uSch: { value: null }, uSchM: { value: new THREE.Matrix4() }, uSchT: { value: new THREE.Vector2(1, .001) }, uSpg: { value: null }, uSpgAn: { value: 0 }, uBild: { value: new THREE.Vector2(1, 1) },
      uMaske: { value: null }, uWolken: { value: null }, uMasL: { value: new THREE.Vector4(-1, -1, 0, 0) }, uWolL: { value: new THREE.Vector2() }, uDicht: { value: new THREE.Vector3(0, 28, 0) } };
    this.stufe = mobil ? 1 : 2; this.schattenNeu = true;
    this.boden = new THREE.Scene(); this.himmel = new THREE.Scene(); this.schatten = new THREE.Scene(); this.haupt = new THREE.Scene(); this.licht = new THREE.Scene(); this.wege = new THREE.Scene(); this.bodenSch = new THREE.Scene();
    for (const s of [this.wege, this.bodenSch, this.boden, this.himmel, this.schatten, this.haupt, this.licht]) { s.matrixWorldAutoUpdate = true; }
    this.cam = new THREE.PerspectiveCamera(); this.cam.matrixAutoUpdate = false;
    this.ur = merc(10.2, 51.2); this.m0 = proM(51.2);
    const mat = (v, f, o = {}) => new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { ...this.U, ...(o.u || {}) }, side: THREE.DoubleSide, ...(o.p || {}), defines: o.d || {} });
    this.mat = mat;
    const flach = { depthTest: false, depthWrite: false };
    this.mAcker = u => mat(X.BODEN_V, X.ACKER_F, { u, p: flach }); this.mWasser = u => mat(X.BODEN_V, X.WASSER_F, { u, p: flach });
    this.mStr = mat(X.STR_V, X.STR_F, { u: { uGeh: { value: 0 } }, p: flach }); this.mGeh = mat(X.STR_V, X.STR_F, { u: { uGeh: { value: 1 } }, p: flach });
    this.mPlus = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthWrite: false };
    const bs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat(X.BSCH_V, X.BSCH_F, { p: { transparent: true, ...flach } })); bs.frustumCulled = false; this.bs = bs; this.bodenSch.add(bs);
    this.sonne = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.sonne.up.set(0, 0, 1);
    this.himmelBau(); this.baumBau(); this.wahrzeichenBau(); this.autoBau();
    const url = URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' }));
    this.arbeiter = [0, 1].slice(0, mobil ? 1 : 2).map(() => { const w = new Worker(url); w.onmessage = e => this.fertig(e.data); w.frei = true; return w; });
  }

  himmelBau() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); this.strahl = new THREE.BufferAttribute(new Float32Array(12), 3); g.setAttribute('aStrahl', this.strahl); g.setIndex([0, 1, 2, 0, 2, 3]); const m = new THREE.Mesh(g, this.mat(X.HIMMEL_V, X.HIMMEL_F, { p: { transparent: true, depthTest: false, depthWrite: false } })); m.frustumCulled = false; this.himmel.add(m); }

  baumBau() {
    const teil = (g, c, x, y, z, r, rau) => { if (rau) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = p.getX(i), b = p.getY(i), d = p.getZ(i), k = 1 + rau * (Math.sin(a * 2.1 + b * 1.3 + x) + Math.sin(b * 2.7 + d * 1.9 + y) + Math.sin(d * 3.1 + a * 2.3)) / 3; p.setXYZ(i, a * k, b * k, d * k); } } else g.rotateX(Math.PI / 2); g.translate(x, y, z); g = g.index ? g.toNonIndexed() : g; if (!rau || this.mobil) g.computeVertexNormals(); else { const p = g.attributes.position, n = g.attributes.normal; g.computeVertexNormals(); for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3(p.getX(i) - x, p.getY(i) - y, p.getZ(i) - z).normalize().multiplyScalar(1.1).add(new THREE.Vector3().fromBufferAttribute(n, i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } } const k = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < k.length; i++) { const h = Math.min(1, Math.max(0, (g.attributes.position.getZ(i / 3 | 0) - 3) / 7)); k[i] = c[i % 3] * (rau ? .58 + .62 * h : 1); } g.setAttribute('aFarbe', new THREE.BufferAttribute(k, 3)); return g; };
    const I = (r, d) => new THREE.IcosahedronGeometry(r, d), L1 = [.30, .48, .26], L2 = [.38, .55, .28];
    const a = this.mobil ? [teil(new THREE.CylinderGeometry(.35, .5, 4, 5, 1, true), [.42, .27, .25], 0, 0, 2), teil(I(3.5, 1), L1, 0, 0, 6.2, 0, .2)] : [teil(new THREE.CylinderGeometry(.28, .48, 5, 6, 1, true), [.40, .27, .25], 0, 0, 2.5), teil(I(2.9, 2), L1, .3, .2, 6.2, 0, .24), teil(I(2.1, 1), L2, -1.5, .9, 7.5, 0, .26), teil(I(2.0, 1), L1, 1.4, -1.1, 7.7, 0, .26), teil(I(1.8, 1), L2, .1, .2, 9.1, 0, .26)];
    const zus = (n, k) => { const f = new Float32Array(a.reduce((s, g) => s + g.attributes[n].array.length, 0)); let o = 0; a.forEach(g => { f.set(g.attributes[n].array, o); o += g.attributes[n].array.length; }); return new THREE.BufferAttribute(f, k); };
    this.baumG = { position: zus('position', 3), normal: zus('normal', 3), aFarbe: zus('aFarbe', 3) };
  }

  form(b) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b.p), 3)); const n = b.n.length / 3, nn = new Int8Array(n * 4), cc = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { nn.set([b.n[i * 3] * 127, b.n[i * 3 + 1] * 127, b.n[i * 3 + 2] * 127, 0], i * 4); cc.set([b.c[i * 4] * 255, b.c[i * 4 + 1] * 255, b.c[i * 4 + 2] * 255, b.c[i * 4 + 3]], i * 4); } g.setAttribute('aNor', new THREE.BufferAttribute(nn, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(new Float32Array(b.u), 2)); g.setAttribute('aWand', new THREE.BufferAttribute(new Float32Array(b.w || n * 2), 2)); g.computeBoundingSphere(); g.computeBoundingBox(); return g; }

  wahrzeichenBau() {
    const u = { uHoch: { value: 1 }, uFlut: { value: 1 } }, m = this.mat(X.HAUS_V, X.HAUS_F, { u }), s = this.mat(X.TIEFE_V, X.TIEFE_F, { u: { uHoch: { value: 1 } } });
    this.wz = [...WAHRZEICHEN, ...DEKO].map(w => { const g = this.form(baue(w.id)), b = g.boundingBox, k = new THREE.Mesh(g, m), t = new THREE.Mesh(g, s); k.rotation.z = t.rotation.z = -w.rot * D; this.haupt.add(k); this.schatten.add(t); const [mx, my] = merc(w.lon, w.lat); return { ...w, mx, my, k, t, bb: w.deko && !w.raum || w.nurFern || w.id === 'zugspitze' ? null : [b.min.x - 5, b.max.x + 5, b.min.y - 5, b.max.y + 5], h: b.max.z, br: Math.max(b.max.x - b.min.x, b.max.y - b.min.y), s: 0, ziel: 0 }; });
  }

  // Nebel: eine Fläche knapp am Boden, dazu rechnen alle Shader den Dunst auf Häuser, Bäume und Autos (siehe schleier in shader.js)
  nebelBau({ canvas, male }) {
    const t = new THREE.CanvasTexture(canvas); t.flipY = false; t.format = THREE.RedFormat; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; const w = new THREE.CanvasTexture(wolken()); w.wrapS = w.wrapT = THREE.RepeatWrapping; w.flipY = false;
    this.U.uMaske.value = t; this.U.uWolken.value = w; this.decke = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat(X.BSCH_V, X.DECKE_F, { p: { transparent: true, depthWrite: false } })); this.decke.frustumCulled = false; this.decke.renderOrder = -5; this.haupt.add(this.decke);
    let alt = ''; return p => { const neu = p.join(); if (neu === alt) return; alt = neu; male(p); t.needsUpdate = true; this.map.triggerRepaint(); };
  }
  nebelStellen(dist, z, mpx) {
    if (!this.decke) return; const m = this.m0, [x, y] = this.ur, nah = Math.min(1, Math.max(0, (z - 10.5) / 2.5)), F = 9000, rest = a => a - Math.floor(a), R = Math.min(9e5, dist * 60);
    this.U.uMasL.value.set((x - MASKE.x) / MASKE.b, (y - MASKE.y) / MASKE.h, m / MASKE.b, -m / MASKE.h); this.U.uWolL.value.set(rest(x * F), rest(y * F)); this.U.uDicht.value.set(nah * nah * (3 - 2 * nah), Math.max(28, mpx * 12), m * F); this.decke.scale.set(R, R, 1); this.decke.position.z = .03;
  }

  autoBau() { // alle Autos sind ein Modell und werden in einem Rutsch gezeichnet
    const f = autoForm(), g = new THREE.BufferGeometry(), A = (n, a, k) => g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(a), k)); A('position', f.p, 3); A('aNor', f.n, 4); A('aUv', f.u, 2); A('aRad', f.r, 2);
    this.auto = new THREE.Group(); this.haupt.add(this.auto); this.autos = Array.from({ length: this.q.autos }, () => ({ w: null, s: 0 }));
    const tex = new THREE.TextureLoader().load(this.basis + 'auto.webp?v=2', () => { this.autoDa = true; }); tex.flipY = false; tex.anisotropy = 4;
    const sg = new THREE.PlaneGeometry(6, 3.1); sg.translate(-.1, .1, .06);
    this.autoI = new THREE.InstancedMesh(g, this.mat(X.AUTO_V, X.AUTO_F, { u: { uTex: { value: tex } } }), this.q.autos); this.autoS = new THREE.InstancedMesh(sg, this.mat(X.AUTOS_V, X.AUTOS_F, { p: { transparent: true, depthWrite: false } }), this.q.autos); this.autoS.instanceMatrix = this.autoI.instanceMatrix;
    for (const m of [this.autoS, this.autoI]) { m.frustumCulled = false; this.auto.add(m); } this.autoI.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }

  /* ---------- Kacheln laden ---------- */
  setzeQuelle(v) { this.vorlage = v; this.kachelWahl(); }
  kachelWahl() {
    const map = this.map, z = map.getZoom(); if (!this.vorlage) return;
    const soll = new Map();
    if (z >= 13.7) {
      const c = map.getCenter(), p = map.getPitch() * D, br = map.getBearing() * D, [mx, my] = merc(c.lng, c.lat), hoehe = map.getContainer().clientHeight, mpx = UMF * Math.cos(c.lat * D) / (512 * 2 ** z), voraus = hoehe * .42 * Math.tan(p) * mpx / (UMF * Math.cos(c.lat * D)) * N14;
      const fx = mx * N14, fy = my * N14, zx = fx + Math.sin(br) * voraus, zy = fy - Math.cos(br) * voraus, liste = [], R = 4, b = map.getBounds();
      const [x0, y0] = merc(b.getWest(), b.getNorth()), [x1, y1] = merc(b.getEast(), b.getSouth());
      for (let x = Math.floor(zx) - R; x <= zx + R; x++) for (let y = Math.floor(zy) - R; y <= zy + R; y++) { if (x + 1 < x0 * N14 || x > x1 * N14 || y + 1 < y0 * N14 || y > y1 * N14) continue; const d1 = Math.hypot(Math.max(x - fx, 0, fx - x - 1), Math.max(y - fy, 0, fy - y - 1)), d2 = Math.hypot(x + .5 - zx, y + .5 - zy); liste.push([d1 * 1.5 + d2, x, y]); }
      liste.sort((a, b2) => a[0] - b2[0]).slice(0, this.q.kacheln).forEach(([, x, y], i) => soll.set(x + '/' + y, [x, y, i]));
    }
    this.soll = soll;
    for (const [k, t] of this.kacheln) if (!soll.has(k) && (this.kacheln.size > this.q.kacheln * 1.6 || z < 13)) this.weg(k, t);
    for (const [k, t] of this.kacheln) t.g.forEach(o => { o.visible = soll.has(k) || z >= 13.7; });
    this.warte = new Map([...soll].filter(([k]) => !this.kacheln.has(k) && !this.offen.has(k))); this.pumpe();
  }
  pumpe() {
    for (const w of this.arbeiter) { if (!w.frei) continue; const e = this.warte.entries().next().value; if (!e) return; const [k, [x, y]] = e; const S = 1 / N14, weg = this.wz.filter(w => w.bb && Math.abs(w.mx * N14 - x - .5) < .8 && Math.abs(w.my * N14 - y - .5) < .8).map(w => { const m = proM(w.lat); return { x: (w.mx - x * S) / m, y: ((y + 1) * S - w.my) / m, c: Math.cos(w.rot * D), s: -Math.sin(w.rot * D), b: w.bb }; }); this.warte.delete(k); w.frei = false; w.key = k; this.offen.set(k, w); w.postMessage({ id: k, url: this.vorlage.replace('{z}', 14).replace('{x}', x).replace('{y}', y), z: 14, x, y, q: this.q, weg }); }
  }
  weg(k, t) { t.g.forEach(o => { o.parent.remove(o); o.geometry.dispose(); if (![this.mStr, this.mGeh, this.mPf, this.mL].includes(o.material)) o.material.dispose(); }); this.schattenNeu = true; this.kacheln.delete(k); }

  fertig(o) {
    const w = this.offen.get(o.id); if (w) { w.frei = true; this.offen.delete(o.id); }
    if (o.fehler) { this.fehler = (this.fehler || 0) + 1; this.pumpe(); return; }
    const [x, y] = o.id.split('/').map(Number), t = { g: [], x, y, t0: performance.now(), wege: o.wege || [], f: 1, hoch: { value: this.ruhig ? 1 : .02 } };
    if (!o.leer && (!this.soll || this.soll.has(o.id))) {
      const setze = (szene, m) => { m.frustumCulled = m.geometry.boundingSphere !== null; m.matrixAutoUpdate = true; m.userData.kachel = t; szene.add(m); t.g.push(m); return m; };
      t.S = o.S; const kugel = new THREE.Sphere(new THREE.Vector3(o.S / 2, o.S / 2, 20), o.S * .76), f51 = Math.cos(51 * D), fl = Math.cos(o.lat * D), mass = f51 / fl, weite = UMF * f51 / N14;
      const uB = { uMass: { value: mass }, uVer: { value: new THREE.Vector2((x % 512) * weite, ((N14 - y) % 512) * weite) } };
      const netz = (feld, n, teile, szene, m, ord = 0) => { const a = o[feld]; if (!a.length) return; const g = new THREE.BufferGeometry(), b = new THREE.InterleavedBuffer(a, n); let v = 0; for (const [name, k] of teile) { g.setAttribute(name, new THREE.InterleavedBufferAttribute(b, k, v)); v += k; } g.boundingSphere = kugel; const q = setze(szene, new THREE.Mesh(g, m)); q.renderOrder = ord; return q; };
      netz('acker', 2, [['position', 2]], this.boden, this.mAcker(uB), 0); t.wasser = !!netz('wasser', 2, [['position', 2]], this.boden, this.mWasser(uB), 1);
      const str = [['position', 2], ['aS', 4], ['aE', 1]]; netz('gehweg', 7, str, this.wege, this.mGeh, 0); netz('strasse', 7, str, this.wege, this.mStr, 1);
      netz('pfuetze', 4, [['position', 2], ['aQ', 2]], this.licht, this.mPf = this.mPf || this.mat(X.PFUETZE_V, X.PFUETZE_F, { p: this.mPlus }), 0);
      if (o.pos.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.pos, 3)); g.setAttribute('aNor', new THREE.BufferAttribute(o.nor, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(o.col, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(o.uv, 2)); g.setAttribute('aWand', new THREE.BufferAttribute(o.wnd, 2)); g.boundingSphere = kugel; setze(this.haupt, new THREE.Mesh(g, this.mat(X.HAUS_V, X.HAUS_F, { u: { uHoch: t.hoch, uFlut: { value: 0 } } }))); setze(this.schatten, new THREE.Mesh(g, this.mat(X.TIEFE_V, X.TIEFE_F, { u: { uHoch: t.hoch } }))); }
      if (o.baum.length) { const g = new THREE.InstancedBufferGeometry(); for (const n in this.baumG) g.setAttribute(n, this.baumG[n]); g.setAttribute('aBaum', new THREE.InstancedBufferAttribute(o.baum, 4)); g.instanceCount = o.baum.length / 4; g.boundingSphere = kugel; setze(this.haupt, new THREE.Mesh(g, this.mat(X.BAUM_V, X.BAUM_F, { u: { uHoch: t.hoch } }))); setze(this.schatten, new THREE.Mesh(g, this.mat(X.TIEFE_V, X.TIEFE_F, { u: { uHoch: t.hoch }, d: { BAUM: 1 } }))); }
      if (o.lampe.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.lampe, 2)); g.boundingSphere = kugel; setze(this.licht, new THREE.Points(g, this.mL = this.mL || this.mat(X.LAMPE_V, X.LAMPE_F, { p: this.mPlus }))); }
    }
    this.schattenNeu = true; this.kacheln.set(o.id, t); this.pumpe(); this.map.triggerRepaint();
  }

  /* ---------- Zeichnen ---------- */
  an(gl) { if (this.r) return; this.r = new THREE.WebGLRenderer({ canvas: this.map.getCanvas(), context: gl, antialias: true }); this.r.autoClear = false; this.r.outputColorSpace = THREE.LinearSRGBColorSpace; this.gl = gl; }

  vorbereiten(args) { // einmal je Bild: Kamera und Lage aller Teile, relativ zur Kartenmitte
    const c = this.map.getCenter(); this.ur = merc(c.lng, c.lat); this.m0 = proM(c.lat); const m = this.m0;
    const M = new THREE.Matrix4().fromArray(args.defaultProjectionData.mainMatrix).multiply(new THREE.Matrix4().makeTranslation(this.ur[0], this.ur[1], 0)).multiply(new THREE.Matrix4().makeScale(m, -m, m));
    this.cam.projectionMatrix.copy(M); const I = this.cam.projectionMatrixInverse.copy(M).invert(), e = I.elements;
    const C = this.U.uCam.value.set(e[8] / e[11], e[9] / e[11], e[10] / e[11]);
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b], i) => { const v = new THREE.Vector3(a, b, .5).applyMatrix4(I).sub(C); const w = new THREE.Vector3(0, 0, .5).applyMatrix4(I).sub(C); v.divideScalar(w.length()); this.strahl.setXYZ(i, v.x, v.y, v.z); }); this.strahl.needsUpdate = true;
    const z = this.map.getZoom(), H = this.map.getContainer().clientHeight, W = this.map.getContainer().clientWidth, dist = C.length(), mpx = UMF * Math.cos(c.lat * D) / (512 * 2 ** z);
    this.U.uNebel.value = dist * (z < 9 ? 3.4 : z < 13 ? 3. : 2.5); this.U.uUebersicht.value = z < 9 ? 1 : 0; this.U.uPx.value = H * 1.5 * (window.devicePixelRatio || 1);
    this.U.uZeit.value = this.ruhig ? 0 : performance.now() / 1000 % 1000;
    const jetzt = performance.now(); let laeuft = false;
    for (const t of this.kacheln.values()) { if (!t.S) continue; const s = (1 / N14) / m / t.S, px = (t.x / N14 - this.ur[0]) / m, py = -((t.y + 1) / N14 - this.ur[1]) / m; t.px = px; t.py = py; t.s = s; for (const o of t.g) { o.position.set(px, py, 0); o.scale.setScalar(s); } const a = this.ruhig ? 1 : Math.min(1, (jetzt - t.t0) / 900); t.hoch.value = .02 + .98 * (1 - (1 - a) ** 3); if (a < 1) laeuft = true; }
    // Wahrzeichen: von weitem vergrößert, damit man sie schon in der Deutschland-Ansicht sieht
    const ziel = Math.max(.72, Math.min(1, W / 900)) * Math.min(72, Math.max(40, 40 + (z - 5) * 16)), frei = [], schmal = { portaNigra: .62, hohenzollern: .72, langeAnna: .7, voelklingen: .8, elbphilharmonie: .8, zugspitze: 1.1, arkona: .85 };
    for (const w of this.wz) {
      const k = m / proM(w.lat), x = (w.mx - this.ur[0]) / m, y = -(w.my - this.ur[1]) / m, groesse = Math.max(w.h, w.br * .62), mind = ziel * mpx / groesse * (schmal[w.id] || 1), nah = z > 12.6;
      const p = new THREE.Vector3(x, y, 0).applyMatrix4(M), vorn = new THREE.Vector4(x, y, 0, 1).applyMatrix4(M).w > 0, sx = p.x * W / 2, sy = p.y * H / 2; let zeigen = vorn && !(w.nurFern && z > 14);
      if (!nah && !w.deko) { if (z < 7.2 && w.stufe > 1 || z < 9 && w.stufe > 2) zeigen = false; const ab = ziel * .82; if (zeigen && frei.some(f => Math.hypot(f[0] - sx, (f[1] - sy) * 1.1) < ab)) zeigen = false; if (zeigen) frei.push([sx, sy]); }
      if (w.deko && z < 13.2) zeigen = false; const s = w.deko ? 1 : Math.max(1, mind); w.ziel = zeigen ? 1 : 0; w.s += (w.ziel - w.s) * (this.ruhig ? 1 : .22); if (Math.abs(w.ziel - w.s) < .01) w.s = w.ziel; else laeuft = true;
      w.zeigen = zeigen; const S = s * w.s / k; for (const o of [w.k, w.t]) { o.visible = w.s > .02; o.position.set(x, y, 0); o.scale.setScalar(Math.max(S, 1e-6)); }
      w.oben = S * w.h;
    }
    for (const l of this.level || []) { const k = m / proM(l.lat), S = Math.max(1, mpx * 62 / 30) / k; l.g.visible = l.licht.visible = z > 11.5 && (!this.levelAn || this.levelAn.has(l.id)); for (const g of [l.g, l.licht]) { g.position.set((l.mx - this.ur[0]) / m, -(l.my - this.ur[1]) / m, 0); g.scale.setScalar(S); } l.dreh.rotation.z = this.ruhig ? 0 : jetzt / 1400; l.schild.rotation.z = -this.map.getBearing() * D; }
    this.nebelStellen(dist, z, mpx); this.autosFahren(z, jetzt); this.wachse = laeuft; this.zoom = z; this.sonneStellen(dist, z); for (const s of [this.boden, this.wege, this.schatten, this.haupt, this.licht]) s.updateMatrixWorld();
    this.laeuft = laeuft || (!this.ruhig && z >= 14.4);
  }

  autosFahren(z, jetzt) {
    const dt = Math.min(.1, (jetzt - (this.tAuto || jetzt)) / 1000); this.tAuto = jetzt; this.auto.visible = z >= 14.8 && !this.ruhig && !!this.autoDa; if (!this.auto.visible) return;
    const nah = [...this.kacheln.entries()].filter(([k, t]) => t.S && t.wege.length && this.soll && this.soll.has(k)).sort((a, b) => this.soll.get(a[0])[2] - this.soll.get(b[0])[2]).slice(0, 4).map(e => e[1]); if (!nah.length) return;
    let nr = 0; const fest = this.autoI.instanceMatrix.array;
    for (const a of this.autos) {
      if (!a.w || !nah.includes(a.t) || a.s > a.w.l || a.s < 0) { a.t = nah[Math.floor(Math.random() * Math.random() * nah.length)]; let best = 1e9; for (let i = 0; i < 7; i++) { const w = a.t.wege[Math.floor(Math.random() * a.t.wege.length)], c = w.p[w.p.length >> 1], e = Math.hypot(a.t.px + c[0] * a.t.s, a.t.py + c[1] * a.t.s) * (w.b > 3.5 ? .6 : 1); if (e < best) { best = e; a.w = w; } } a.r = a.w.e || Math.random() < .5 ? 1 : -1; a.s = a.neu ? (a.r > 0 ? 0 : a.w.l) : Math.random() * a.w.l; a.neu = true; a.i = 1; }
      a.s += a.r * a.w.v * dt; const { p, d, b } = a.w; let i = 1; while (i < d.length - 1 && d[i] < a.s) i++; const l = d[i] - d[i - 1] || 1, f = Math.min(1, Math.max(0, (a.s - d[i - 1]) / l)), A = p[i - 1], B = p[i], ux = (B[0] - A[0]) / l * a.r, uy = (B[1] - A[1]) / l * a.r, o = a.w.e ? 0 : b * .42;
      const X = A[0] + (B[0] - A[0]) * f + uy * o, Y = A[1] + (B[1] - A[1]) * f - ux * o; const k = a.t.s * 1.5, ul = Math.hypot(ux, uy) || 1, cx = ux / ul * k, cy = uy / ul * k; fest.set([cx, cy, 0, 0, -cy, cx, 0, 0, 0, 0, k, 0, a.t.px + X * a.t.s, a.t.py + Y * a.t.s, 0, 1], nr++ * 16);
    }
    this.autoI.instanceMatrix.needsUpdate = true;
  }

  /* ---------- Schatten, Spiegelung, Leuchten ---------- */
  sonneStellen(dist, z) { // Schattenkarte nur neu rechnen, wenn sich etwas geändert hat
    const R = Math.max(220, dist * (z < 13 ? 2.2 : 1.9)), a = this.schS, br = this.map.getBearing() * D, vor = Math.min(R * .45, dist * .7 * Math.sin(this.map.getPitch() * D));
    const mx = this.ur[0] + Math.sin(br) * vor * this.m0, my = this.ur[1] - Math.cos(br) * vor * this.m0;
    if (!a || this.schattenNeu || this.wachse || R / a.R > 1.35 || R / a.R < .7 || Math.hypot(mx - a.mx, my - a.my) / this.m0 > a.R * .22) { this.schS = { R, mx, my, m: this.m0, ur: [...this.ur] }; this.schattenMalen = true; this.schattenNeu = false; }
    const s = this.schS, c = this.sonne; const mitte = new THREE.Vector3((s.mx - s.ur[0]) / s.m, -(s.my - s.ur[1]) / s.m, 0);
    if (this.schattenMalen) { c.left = c.bottom = -s.R; c.right = c.top = s.R; c.near = 0; c.far = s.R * 6; c.position.copy(mitte).addScaledVector(SONNE, s.R * 3); c.lookAt(mitte); c.updateProjectionMatrix(); c.updateMatrixWorld(true); s.M = c.projectionMatrix.clone().multiply(c.matrixWorldInverse); }
    const f = this.m0 / s.m; this.U.uSchM.value.copy(s.M).multiply(new THREE.Matrix4().makeTranslation((this.ur[0] - s.ur[0]) / s.m, -(this.ur[1] - s.ur[1]) / s.m, 0)).multiply(new THREE.Matrix4().makeScale(f, f, f));
    const n = this.mobil ? 1024 : 4096; this.U.uSchT.value.set(2 * s.R / n, 1 / n * (this.mobil ? .8 : 1.4)); this.bs.scale.set(s.R * 2.4, s.R * 2.4, 1); this.bs.position.set((s.mx - this.ur[0]) / this.m0, -(s.my - this.ur[1]) / this.m0, 0); this.bodenSch.updateMatrixWorld();
  }
  ziele() {
    const w = this.gl.drawingBufferWidth, h = this.gl.drawingBufferHeight; if (this.zw === w && this.zh === h) return; this.zw = w; this.zh = h; this.U.uBild.value.set(w, h); this.r.setPixelRatio(1); this.r.setViewport(0, 0, w, h);
    if (!this.schZ) { const n = this.mobil ? 1024 : 4096; this.schZ = new THREE.WebGLRenderTarget(n, n, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter }); this.schZ.depthTexture = new THREE.DepthTexture(n, n, THREE.UnsignedIntType); this.U.uSch.value = this.schZ.depthTexture; }
    for (const k of ['spg', 'b1', 'b2']) if (this[k]) this[k].dispose(); if (this.kopie) this.kopie.dispose(); if (this.stufe < 2) return;
    const o = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }; this.spg = new THREE.WebGLRenderTarget(w >> 1, h >> 1, o); this.b1 = new THREE.WebGLRenderTarget(w >> 2, h >> 2, { ...o, depthBuffer: false }); this.b2 = this.b1.clone(); this.kopie = new THREE.FramebufferTexture(w, h); this.kopie.minFilter = this.kopie.magFilter = THREE.LinearFilter; this.U.uSpg.value = this.spg.texture;
    if (!this.voll) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); const m = f => new THREE.ShaderMaterial({ vertexShader: X.VOLL_V, fragmentShader: f, uniforms: { uT: { value: null }, uB: { value: null }, uR: { value: new THREE.Vector2() } }, depthTest: false, depthWrite: false }); this.pHell = m(X.HELL_F); this.pWeich = m(X.WEICH_F); this.pBild = m(X.BILD_F); this.vollM = new THREE.Mesh(g, this.pHell); this.vollM.frustumCulled = false; this.voll = new THREE.Scene(); this.voll.add(this.vollM); }
  }
  auf(ziel, szenen, cam) { const r = this.r; r.setRenderTarget(ziel); if (ziel && !szenen.includes(this.voll)) { r.setClearColor(0, 0); r.clear(true, true, false); } for (const s of szenen) r.render(s, cam); }
  zurueck() { this.r.setRenderTarget(null); this.r.setViewport(0, 0, this.zw, this.zh); this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null); this.gl.viewport(0, 0, this.zw, this.zh); }
  vorab() { // vor dem ersten Zeichnen auf den Bildschirm
    this.r.resetState(); this.ziele(); const sch = this.U.uSch.value;
    if (this.schattenMalen) { this.U.uSch.value = null; this.auf(this.schZ, [this.schatten], this.sonne); this.U.uSch.value = sch; this.schattenMalen = false; }
    const sp = this.stufe >= 2 && this.zoom >= 14 && [...this.kacheln.entries()].some(([k, t]) => t.wasser && this.soll && this.soll.has(k)); this.U.uSpgAn.value = sp ? 1 : 0;
    if (sp) { const p = this.cam.projectionMatrix.clone(), i = this.cam.projectionMatrixInverse.clone(); this.cam.projectionMatrix.multiply(new THREE.Matrix4().makeScale(1, 1, -1)); this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(); this.U.uSpg.value = null; if (this.decke) this.decke.visible = false; this.auf(this.spg, [this.haupt, this.licht], this.cam); if (this.decke) this.decke.visible = true; this.U.uSpg.value = this.spg.texture; this.cam.projectionMatrix.copy(p); this.cam.projectionMatrixInverse.copy(i); }
    this.zurueck(); this.r.resetState();
  }
  glanz() {
    if (this.stufe < 2) return; const r = this.r; r.resetState(); this.zurueck(); r.copyFramebufferToTexture(this.kopie); const V = (m, t, z, x = 0, y = 0) => { this.vollM.material = m; m.uniforms.uT.value = t; m.uniforms.uR.value.set(x, y); this.auf(z, [this.voll], this.cam); };
    V(this.pHell, this.kopie, this.b1); const w = 1 / this.b1.width, h = 1 / this.b1.height; V(this.pWeich, this.b1.texture, this.b2, w, 0); V(this.pWeich, this.b2.texture, this.b1, 0, h); V(this.pWeich, this.b1.texture, this.b2, w * 2.3, 0); V(this.pWeich, this.b2.texture, this.b1, 0, h * 2.3);
    this.zurueck(); this.pBild.uniforms.uB.value = this.b1.texture; V(this.pBild, this.kopie, null); r.resetState();
  }
  messen() { // ruckelt es, schaltet die Karte selbst Effekte ab
    const t = performance.now(), d = t - (this.tM || t); this.tM = t; if (document.hidden || d > 400 || d <= 0 || this.offen.size) return; this.mn = (this.mn || 0) + 1; this.ms = (this.ms || 0) + d; if (this.mn < 50) return; const s = this.ms / this.mn; this.mn = this.ms = 0;
    if (s > (this.mobil ? 70 : 42)) { if (this.stufe > 1) { this.stufe = 1; this.U.uSpgAn.value = 0; this.zw = 0; } else if (!this.klein) { this.klein = true; this.map.setPixelRatio(1); this.zw = 0; } }
  }

  /* ---------- Level-Läden aus der Serie ---------- */
  levelLaeden(liste) {
    const u = { uHoch: { value: 1 }, uFlut: { value: 1 } }, mh = this.mat(X.HAUS_V, X.HAUS_F, { u }), mt = this.mat(X.TIEFE_V, X.TIEFE_F, { u: { uHoch: { value: 1 } } }), spiess = this.form(baue('spiess')), fuss = this.form(baue('ladenfuss'));
    this.level = liste.map(s => {
      const g = new THREE.Group(), licht = new THREE.Group(), dreh = new THREE.Mesh(spiess, mh), schild = new THREE.Group(); dreh.position.z = 32.5; g.add(new THREE.Mesh(fuss, mh), dreh, schild);
      const c = document.createElement('canvas'); c.width = 1024; c.height = 400; const x = c.getContext('2d'); x.fillStyle = 'rgba(24,10,44,.94)'; x.beginPath(); x.roundRect(20, 20, 984, 360, 46); x.fill(); x.lineWidth = 12; for (const [f, b] of [['#ff3f9e', 34], ['#ffd9ee', 0]]) { x.strokeStyle = f; x.shadowColor = '#ff3f9e'; x.shadowBlur = b; x.lineWidth = b ? 14 : 5; x.stroke(); }
      x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '150px Anton,Impact,sans-serif'; x.shadowColor = '#ff9a3c'; x.shadowBlur = 30; x.fillStyle = '#ffd27a'; x.fillText(s.boss.replace(' der Serie', '').toUpperCase(), 512, 135, 900); x.shadowColor = '#28e0d8'; x.fillStyle = '#c9fffb'; let n = 104; do { x.font = n + 'px Anton,Impact,sans-serif'; n -= 4; } while (x.measureText(s.name).width > 890 && n > 40); x.fillText(s.name, 512, 285);
      const tx = new THREE.CanvasTexture(c); tx.anisotropy = 4; const tafel = new THREE.Mesh(new THREE.PlaneGeometry(23, 9), new THREE.ShaderMaterial({ vertexShader: X.SCHILD_V, fragmentShader: X.SCHILD_F, uniforms: { uTex: { value: tx } }, side: THREE.DoubleSide, transparent: true })); tafel.rotation.x = Math.PI / 2; tafel.position.set(0, -1.3, 21); schild.add(tafel);
      const st = new THREE.Mesh(new THREE.CylinderGeometry(5, 3.2, 120, 20, 1, true), this.mStrahl = this.mStrahl || this.mat(X.SCHILD_V, X.STRAHL_F, { u: { uF: { value: new THREE.Vector3(1, .22, .62) } }, p: this.mPlus })); st.rotation.x = Math.PI / 2; st.position.z = 60; licht.add(st);
      const sg = new THREE.Group(); this.haupt.add(g); this.licht.add(licht); const [mx, my] = merc(s.lon, s.lat); g.traverse(o => { o.frustumCulled = false; }); return { id: s.id, lat: s.lat, mx, my, g, licht, dreh, schild };
    }); this.map.triggerRepaint();
  }

  male(szenen) { this.r.resetState(); this.r.setViewport(0, 0, this.zw, this.zh); for (const s of szenen) this.r.render(s, this.cam); this.r.resetState(); }

  ebenen() {
    const s = this; return {
      boden: { id: '3d-boden', type: 'custom', renderingMode: '2d', onAdd(m, gl) { s.an(gl); }, prerender(gl, a) { if (!a || !a.defaultProjectionData) return; s.vorbereiten(a); s.vorab(); s.bereit = true; }, render(gl, a) { if (!s.bereit) { s.vorbereiten(a); s.vorab(); } s.bereit = false; s.male([s.boden]); } },
      himmel: { id: '3d-himmel', type: 'custom', renderingMode: '2d', onAdd(m, gl) { s.an(gl); }, render() { s.male([s.wege, s.bodenSch, s.himmel]); } },
      haupt: { id: '3d-haupt', type: 'custom', renderingMode: '3d', onAdd(m, gl) { s.an(gl); }, render() { s.male([s.haupt, s.licht]); s.glanz(); s.messen(); if (s.laeuft && !document.hidden && !s.pause) { if (!s.mobil) s.map.triggerRepaint(); else if (!s.takt) s.takt = setTimeout(() => { s.takt = 0; s.map.triggerRepaint(); }, 33); } } },
    };
  }
}
