// Die 3D-Szene: Himmel, Dunst, Häuser, Bäume, Autos, Laternen und Wahrzeichen. Läuft in derselben Grafikfläche wie die Karte.
import * as THREE from 'three';
import workerCode from 'worker:kachel';
import { WAHRZEICHEN, baue } from './wahrzeichen.js';

const UMF = 40075016.68, N14 = 16384, D = Math.PI / 180;
export const merc = (lon, lat) => [(lon + 180) / 360, (1 - Math.log(Math.tan(Math.PI / 4 + lat * D / 2)) / Math.PI) / 2];
const proM = lat => 1 / (UMF * Math.cos(lat * D)); // ein Meter in Weltkoordinaten
const SONNE = new THREE.Vector3(Math.sin(262 * D) * Math.cos(21 * D), Math.cos(262 * D) * Math.cos(21 * D), Math.sin(21 * D)).normalize();

const LICHT = `
  uniform vec3 uSonne; uniform vec3 uCam; uniform float uNebel; uniform float uZeit;
  vec3 dunst(vec3 d){ float s=max(dot(normalize(vec3(d.xy,0.001)),normalize(vec3(uSonne.xy,0.))),0.); return mix(vec3(.94,.58,.63),vec3(1.,.72,.45),pow(s,2.5)); }
  float nebel(float d){ float t=max(d/uNebel-.42,0.); return 1.-exp(-t*t*.95); }
  vec3 beleuchte(vec3 c, vec3 n){ float s=max(dot(n,uSonne),0.); vec3 h=mix(vec3(.50,.36,.52),vec3(.66,.55,.86),n.z*.5+.5); return c*(h+vec3(1.02,.66,.40)*s); }
`;
const HAUS_V = `
  attribute vec4 aNor; attribute vec4 aCol; attribute vec2 aUv; uniform float uHoch;
  varying vec3 vN; varying vec3 vC; varying float vK; varying vec2 vU; varying vec3 vP; varying float vZ;
  void main(){ vN=normalize(mat3(modelMatrix)*aNor.xyz); vC=aCol.rgb; vK=floor(aCol.a*255.+.5); vU=aUv; vec3 p=position; p.z*=uHoch; vZ=position.z; vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const HAUS_F = `
  varying vec3 vN; varying vec3 vC; varying float vK; varying vec2 vU; varying vec3 vP; varying float vZ; uniform float uFlut;
  ${LICHT}
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  void main(){
    vec3 n=normalize(vN), c=vC, e=vec3(0.); vec3 zurCam=uCam-vP; float d=length(zurCam); vec3 r=-zurCam/d;
    if(vK>.5&&vK<2.5){
      bool glas=vK>1.5; float saat=floor((vU.x+8.)/512.); vec2 u=vec2(vU.x-saat*512.,vU.y); vec2 g=glas?vec2(2.6,3.6):vec2(3.1,3.1);
      vec2 q=u/g, z=floor(q), f=fract(q); vec2 w=fwidth(q); float fern=clamp(max(w.x,w.y)*1.6-.25,0.,1.);
      vec2 a=glas?vec2(.08,.10):vec2(.27,.28), b=glas?vec2(.92,.86):vec2(.73,.80); vec2 k=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));
      float win=mix(k.x*k.y,glas?.62:.24,fern); float an=step(glas?.50:.60,h21(z+saat*7.3)); an=mix(an,.4,fern);
      vec3 spiegel=mix(vec3(.30,.22,.42),dunst(reflect(r,n)),.35+.65*pow(1.-max(dot(-r,n),0.),2.));
      vec3 warm=mix(vec3(1.,.74,.36),vec3(1.,.50,.62),step(.82,h21(z*1.7+saat)));
      c=beleuchte(c,n); c=mix(c,mix(spiegel*(glas?.95:.55),warm*1.12,an*(glas?.62:.9)),win);
    } else if(vK>2.5&&vK<3.5){ c=vC*1.18; }
    else { if(vK>3.5&&vK<4.5){ float l=fract(vZ*2.2), w=fwidth(vZ*2.2); c*=1.-.16*(1.-smoothstep(.0,.35,l))*(1.-clamp(w*2.,0.,1.)); } c=beleuchte(c,n); if(vK>4.5) c+=vec3(.16,.03,.12); }
    c+=uFlut*vC*vec3(1.,.62,.32)*.42*exp(-max(vZ,0.)/22.)*(1.-max(n.z,0.));
    c*=mix(.80,1.,clamp(vZ/5.,0.,1.));
    gl_FragColor=vec4(mix(c,dunst(r),nebel(d)),1.);
  }`;
const SCHATTEN_V = `
  uniform vec3 uSonne; uniform float uHoch; varying vec3 vP;
  #ifdef BAUM
  attribute vec4 aBaum;
  #endif
  void main(){ vec3 p=position; 
  #ifdef BAUM
  p=p*aBaum.z+vec3(aBaum.xy,0.);
  #endif
  p.z*=uHoch; vec4 w=modelMatrix*vec4(p,1.); float z=max(w.z,0.); w.xy-=uSonne.xy/uSonne.z*z*.72; w.z=0.; vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const SCHATTEN_F = `varying vec3 vP; ${LICHT} void main(){ float d=length(uCam-vP); gl_FragColor=vec4(.13,.06,.27,.46*(1.-nebel(d))); }`;
const BAUM_V = `
  attribute vec4 aBaum; attribute vec3 aFarbe; varying vec3 vN; varying vec3 vC; varying vec3 vP; uniform float uHoch;
  void main(){ vN=normalize(normal); vec3 p=position; p.z*=.85+.4*fract(aBaum.w*7.); p=p*aBaum.z*uHoch+vec3(aBaum.xy,0.); vC=aFarbe*mix(vec3(.82,.95,.9),vec3(1.22,1.02,.72),aBaum.w); vec4 w=modelMatrix*vec4(p,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
const BAUM_F = `varying vec3 vN; varying vec3 vC; varying vec3 vP; ${LICHT} void main(){ vec3 v=uCam-vP; float d=length(v); vec3 c=beleuchte(vC,normalize(vN)); gl_FragColor=vec4(mix(c,dunst(-v/d),nebel(d)),1.); }`;
const BODEN_V = `uniform vec2 uVer; uniform float uMass; varying vec2 vW; varying vec3 vP; void main(){ vW=position.xy*uMass+uVer; vec4 w=modelMatrix*vec4(position.xy,0.,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
// Felder: unregelmäßige Parzellen mit Saatreihen, Raps, Korn und Wiese
const ACKER_F = `varying vec2 vW; varying vec3 vP; ${LICHT}
  vec2 h22(vec2 p){ p=mod(p,512.); vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); a+=dot(a,a.yzx+33.33); return fract((a.xx+a.yz)*a.zy); }
  void main(){ vec2 g=vec2(210.,150.), q=vW/g, c=floor(q), f=fract(q); float d1=9.,d2=9.; vec2 id=c;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ vec2 o=vec2(float(i),float(j)), h=h22(c+o); vec2 r=o+.15+.7*h-f; float d=max(abs(r.x),abs(r.y))+.25*(abs(r.x)+abs(r.y)); if(d<d1){d2=d1;d1=d;id=c+o;} else if(d<d2) d2=d; }
    vec2 h=h22(id+17.); float a=h.y*3.1416, s=dot(vW,vec2(cos(a),sin(a)));
    vec3 k= h.x<.22?vec3(.93,.76,.27): h.x<.42?vec3(.86,.66,.38): h.x<.60?vec3(.50,.62,.27): h.x<.78?vec3(.38,.53,.29): h.x<.90?vec3(.62,.43,.34): vec3(.66,.70,.33);
    float w=fwidth(s/5.), rei=(.5+.5*sin(s/5.*6.2831))*(1.-clamp(w*1.8,0.,1.)); float w2=fwidth(s/24.), spur=smoothstep(.90,.96,fract(s/24.))*(1.-clamp(w2*3.,0.,1.));
    k*=.90+.17*rei; k=mix(k,k*.72,spur); float rand=1.-smoothstep(.015,.045,d2-d1); k=mix(k,vec3(.25,.38,.22),rand*.8);
    k*=vec3(1.04,.86,.84); gl_FragColor=vec4(k,1.); }`;
const WASSER_F = `varying vec2 vW; varying vec3 vP; ${LICHT}
  float n1(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 h=fract(sin(mod(vec4(i.x+i.y*57.,i.x+1.+i.y*57.,i.x+(i.y+1.)*57.,i.x+1.+(i.y+1.)*57.),6283.))*43758.5); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
  void main(){ vec3 v=uCam-vP; float d=length(v); vec3 r=v/d; vec2 p=mod(vW,4096.); float px=fwidth(p.x)+fwidth(p.y); float nah=1.-clamp(px/10.,0.,1.);
    float a=n1(p*.11+uZeit*.35)+n1(p*.27-uZeit*.5)*.5, b=n1(p.yx*.13-uZeit*.3)+n1(p.yx*.31+uZeit*.45)*.5; vec3 n=normalize(vec3((a-.75)*.34*nah,(b-.75)*.34*nah,1.));
    vec3 refl=reflect(-r,n); float fr=.16+.84*pow(1.-max(dot(n,r),0.),3.); vec3 himmel=mix(dunst(refl),vec3(.42,.34,.74),clamp(refl.z*1.25,0.,1.));
    vec3 c=mix(vec3(.05,.40,.50),himmel,clamp(fr,0.,1.)); c+=vec3(1.,.72,.42)*pow(max(dot(refl,uSonne),0.),90.)*1.3; c+=vec3(1.,.8,.7)*smoothstep(1.16,1.34,a)*.16*nah; gl_FragColor=vec4(c,1.); }`;
const HIMMEL_V = `attribute vec3 aStrahl; varying vec3 vR; varying vec2 vS; void main(){ vR=aStrahl; vS=position.xy; gl_Position=vec4(position.xy,0.,1.); }`;
const HIMMEL_F = `varying vec3 vR; varying vec2 vS; uniform float uUebersicht; ${LICHT}
  float h(vec2 p){ return fract(sin(dot(mod(p,289.),vec2(12.99,78.23)))*43758.5); } float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*n(p); p=p*2.03+7.; a*=.5; } return s; }
  void main(){ vec3 r=normalize(vR); vec3 du=dunst(r);
    if(r.z<0.){ float d=uCam.z/max(-r.z,1e-4); gl_FragColor=vec4(du,nebel(d)*mix(1.,.9,uUebersicht)); return; }
    float y=r.z; vec3 c=mix(du,vec3(.96,.42,.58),smoothstep(0.,.10,y)); c=mix(c,vec3(.52,.28,.66),smoothstep(.07,.26,y)); c=mix(c,vec3(.16,.14,.42),smoothstep(.22,.62,y));
    float s=max(dot(r,uSonne),0.); c+=vec3(1.,.55,.25)*pow(s,7.)*.55; c=mix(c,vec3(1.,.93,.72),smoothstep(.9975,.9985,s));
    vec2 w=r.xy/(y+.09)*.75; float wo=smoothstep(.46,.78,fbm(w*vec2(1.1,2.)+uZeit*.004)); vec3 wf=mix(vec3(.98,.50,.60),vec3(1.,.80,.56),pow(s,2.)); c=mix(c,wf,wo*.75*smoothstep(.0,.05,y)*(1.-smoothstep(.45,.9,y)));
    gl_FragColor=vec4(mix(du,c,smoothstep(0.,.03,y)*.9+.1),1.); }`;
const LAMPE_V = `uniform float uPx; varying float vA; ${LICHT} void main(){ vec4 w=modelMatrix*vec4(position.xy,5.5,1.); float d=length(uCam-w.xyz); vA=1.-nebel(d); gl_Position=projectionMatrix*viewMatrix*w; gl_PointSize=clamp(uPx*9./d,2.,46.); }`;
const LAMPE_F = `varying float vA; void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*.75+exp(-d*d*60.); if(d>1.) discard; gl_FragColor=vec4(vec3(1.,.70,.34)*a*vA,1.); }`;

export class Szene {
  constructor(map, { mobil, ruhig }) {
    this.map = map; this.mobil = mobil; this.ruhig = ruhig;
    this.q = mobil ? { kacheln: 7, haeuser: 2600, baeume: 1100, lampen: 260, autos: 36 } : { kacheln: 18, haeuser: 9000, baeume: 5000, lampen: 700, autos: 120 };
    this.kacheln = new Map(); this.offen = new Map(); this.warte = new Map(); this.id = 0;
    this.U = { uSonne: { value: SONNE }, uCam: { value: new THREE.Vector3() }, uNebel: { value: 1e6 }, uZeit: { value: 0 }, uPx: { value: 800 }, uUebersicht: { value: 0 } };
    this.boden = new THREE.Scene(); this.himmel = new THREE.Scene(); this.schatten = new THREE.Scene(); this.haupt = new THREE.Scene(); this.licht = new THREE.Scene();
    for (const s of [this.boden, this.himmel, this.schatten, this.haupt, this.licht]) { s.matrixWorldAutoUpdate = true; }
    this.cam = new THREE.PerspectiveCamera(); this.cam.matrixAutoUpdate = false;
    this.ur = merc(10.2, 51.2); this.m0 = proM(51.2);
    const mat = (v, f, o = {}) => new THREE.ShaderMaterial({ vertexShader: v, fragmentShader: f, uniforms: { ...this.U, ...(o.u || {}) }, side: THREE.DoubleSide, ...(o.p || {}), defines: o.d || {} });
    this.mat = mat;
    this.schattenOpt = { transparent: true, depthTest: false, depthWrite: false, stencilWrite: true, stencilFunc: THREE.EqualStencilFunc, stencilRef: 0, stencilZPass: THREE.IncrementStencilOp };
    this.mAcker = (u) => mat(BODEN_V, ACKER_F, { u, p: { depthTest: false, depthWrite: false } }); this.mWasser = (u) => mat(BODEN_V, WASSER_F, { u, p: { depthTest: false, depthWrite: false } });
    this.himmelBau(); this.baumBau(); this.wahrzeichenBau(); this.autoBau();
    const url = URL.createObjectURL(new Blob([workerCode], { type: 'text/javascript' }));
    this.arbeiter = [0, 1].slice(0, mobil ? 1 : 2).map(() => { const w = new Worker(url); w.onmessage = e => this.fertig(e.data); w.frei = true; return w; });
  }

  himmelBau() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); this.strahl = new THREE.BufferAttribute(new Float32Array(12), 3); g.setAttribute('aStrahl', this.strahl); g.setIndex([0, 1, 2, 0, 2, 3]); const m = new THREE.Mesh(g, this.mat(HIMMEL_V, HIMMEL_F, { p: { transparent: true, depthTest: false, depthWrite: false } })); m.frustumCulled = false; this.himmel.add(m); }

  baumBau() {
    const teil = (g, c, z) => { g.rotateX(Math.PI / 2); g.translate(0, 0, z); g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); const k = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < k.length; i++) k[i] = c[i % 3]; g.setAttribute('aFarbe', new THREE.BufferAttribute(k, 3)); return g; };
    const a = [teil(new THREE.CylinderGeometry(.35, .5, 4, 5, 1, true), [.42, .27, .25], 2), teil(new THREE.IcosahedronGeometry(3.5, this.mobil ? 0 : 1), [.30, .50, .29], 6.2), ...(this.mobil ? [] : [teil(new THREE.IcosahedronGeometry(2.3, 0), [.37, .57, .30], 9)])];
    const zus = (n, k) => { const f = new Float32Array(a.reduce((s, g) => s + g.attributes[n].array.length, 0)); let o = 0; a.forEach(g => { f.set(g.attributes[n].array, o); o += g.attributes[n].array.length; }); return new THREE.BufferAttribute(f, k); };
    this.baumG = { position: zus('position', 3), normal: zus('normal', 3), aFarbe: zus('aFarbe', 3) };
  }

  form(b) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(b.p), 3)); const n = b.n.length / 3, nn = new Int8Array(n * 4), cc = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { nn.set([b.n[i * 3] * 127, b.n[i * 3 + 1] * 127, b.n[i * 3 + 2] * 127, 0], i * 4); cc.set([b.c[i * 4] * 255, b.c[i * 4 + 1] * 255, b.c[i * 4 + 2] * 255, b.c[i * 4 + 3]], i * 4); } g.setAttribute('aNor', new THREE.BufferAttribute(nn, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(cc, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(new Float32Array(b.u), 2)); g.computeBoundingSphere(); g.computeBoundingBox(); return g; }

  wahrzeichenBau() {
    const u = { uHoch: { value: 1 }, uFlut: { value: 1 } }, m = this.mat(HAUS_V, HAUS_F, { u }), s = this.mat(SCHATTEN_V, SCHATTEN_F, { u: { uHoch: { value: 1 } }, p: this.schattenOpt });
    this.wz = WAHRZEICHEN.map(w => { const g = this.form(baue(w.id)), b = g.boundingBox, k = new THREE.Mesh(g, m), t = new THREE.Mesh(g, s); k.rotation.z = t.rotation.z = -w.rot * D; t.frustumCulled = false; this.haupt.add(k); this.schatten.add(t); const [mx, my] = merc(w.lon, w.lat); return { ...w, mx, my, k, t, bb: w.nurFern || w.id === 'zugspitze' ? null : [b.min.x - 5, b.max.x + 5, b.min.y - 5, b.max.y + 5], h: b.max.z, br: Math.max(b.max.x - b.min.x, b.max.y - b.min.y), s: 0, ziel: 0 }; });
  }

  autoBau() {
    const b = { p: [], n: [], c: [], u: [] }; const kasten = new THREE.BoxGeometry(1, 1, 1).toNonIndexed(), pos = kasten.attributes.position, nor = kasten.attributes.normal;
    const add = (x, y, z, l, w, h, c, k) => { for (let i = 0; i < pos.count; i++) { b.p.push(pos.getX(i) * l + x, pos.getY(i) * w + y, pos.getZ(i) * h + z); b.n.push(nor.getX(i), nor.getY(i), nor.getZ(i)); b.c.push(...c, k); b.u.push(0, 9); } };
    add(0, 0, .75, 4.6, 1.9, .8, [1, 1, 1], 0); add(-.3, 0, 1.45, 2.5, 1.65, .65, [.16, .13, .24], 0); for (const s of [-1, 1]) { add(2.3, s * .62, .8, .12, .42, .25, [1, .95, .7], 3); add(-2.3, s * .62, .85, .12, .42, .22, [1, .12, .2], 3); } for (const x of [-1.5, 1.5]) for (const s of [-1, 1]) add(x, s * .85, .35, .7, .3, .7, [.1, .08, .14], 0);
    const g = this.form(b); this.auto = new THREE.Group(); this.haupt.add(this.auto);
    const farben = [0xff3f7f, 0x2fd6c8, 0xffc23d, 0xf7f1ff, 0x5a4bd6, 0xff7a3c, 0x2a2438]; const u = { uHoch: { value: 1 }, uFlut: { value: 0 } };
    this.autos = []; for (let i = 0; i < this.q.autos; i++) { const gg = i < farben.length ? g.clone() : this.autos[i % farben.length].m.geometry; if (i < farben.length) { const c = new THREE.Color().setHex(farben[i], THREE.LinearSRGBColorSpace), a = gg.attributes.aCol.array; for (let j = 0; j < 36; j++) a.set([c.r * 255, c.g * 255, c.b * 255], j * 4); } this.autoMat = this.autoMat || this.mat(HAUS_V, HAUS_F, { u }); const m = new THREE.Mesh(gg, this.autoMat); m.visible = false; this.auto.add(m); this.autos.push({ m, w: null, s: 0 }); }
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
  weg(k, t) { t.g.forEach(o => { o.parent.remove(o); o.geometry.dispose(); o.material.dispose(); }); this.kacheln.delete(k); }

  fertig(o) {
    const w = this.offen.get(o.id); if (w) { w.frei = true; this.offen.delete(o.id); }
    if (o.fehler) { this.fehler = (this.fehler || 0) + 1; this.pumpe(); return; }
    const [x, y] = o.id.split('/').map(Number), t = { g: [], x, y, t0: performance.now(), wege: o.wege || [], f: 1, hoch: { value: this.ruhig ? 1 : .02 } };
    if (!o.leer && (!this.soll || this.soll.has(o.id))) {
      const setze = (szene, m) => { m.frustumCulled = m.geometry.boundingSphere !== null; m.matrixAutoUpdate = true; m.userData.kachel = t; szene.add(m); t.g.push(m); return m; };
      t.S = o.S; const kugel = new THREE.Sphere(new THREE.Vector3(o.S / 2, o.S / 2, 20), o.S * .76), f51 = Math.cos(51 * D), fl = Math.cos(o.lat * D), mass = f51 / fl, weite = UMF * f51 / N14;
      const uB = { uMass: { value: mass }, uVer: { value: new THREE.Vector2((x % 512) * weite, ((N14 - y) % 512) * weite) } };
      for (const [n, mm] of [['acker', this.mAcker], ['wasser', this.mWasser]]) if (o[n].length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o[n], 2)); g.setDrawRange(0, o[n].length / 2); g.boundingSphere = kugel; const m = setze(this.boden, new THREE.Mesh(g, mm(uB))); m.renderOrder = n === 'acker' ? 0 : 1; }
      if (o.pos.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.pos, 3)); g.setAttribute('aNor', new THREE.BufferAttribute(o.nor, 4, true)); g.setAttribute('aCol', new THREE.BufferAttribute(o.col, 4, true)); g.setAttribute('aUv', new THREE.BufferAttribute(o.uv, 2)); g.boundingSphere = kugel; setze(this.haupt, new THREE.Mesh(g, this.mat(HAUS_V, HAUS_F, { u: { uHoch: t.hoch, uFlut: { value: 0 } } }))); setze(this.schatten, new THREE.Mesh(g, this.mat(SCHATTEN_V, SCHATTEN_F, { u: { uHoch: t.hoch }, p: this.schattenOpt }))); }
      if (o.baum.length) { const g = new THREE.InstancedBufferGeometry(); for (const n in this.baumG) g.setAttribute(n, this.baumG[n]); g.setAttribute('aBaum', new THREE.InstancedBufferAttribute(o.baum, 4)); g.instanceCount = o.baum.length / 4; g.boundingSphere = kugel; setze(this.haupt, new THREE.Mesh(g, this.mat(BAUM_V, BAUM_F, { u: { uHoch: t.hoch } }))); if (!this.mobil) setze(this.schatten, new THREE.Mesh(g, this.mat(SCHATTEN_V, SCHATTEN_F, { u: { uHoch: t.hoch }, p: this.schattenOpt, d: { BAUM: 1 } }))); }
      if (o.lampe.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(o.lampe, 2)); g.setDrawRange(0, o.lampe.length / 2); g.boundingSphere = kugel; setze(this.licht, new THREE.Points(g, this.mat(LAMPE_V, LAMPE_F, { p: { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, depthWrite: false } }))); }
    }
    this.kacheln.set(o.id, t); this.pumpe(); this.map.triggerRepaint();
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
      if (!nah) { if (z < 7.2 && w.stufe > 1 || z < 9 && w.stufe > 2) zeigen = false; const ab = ziel * .82; if (zeigen && frei.some(f => Math.hypot(f[0] - sx, (f[1] - sy) * 1.1) < ab)) zeigen = false; if (zeigen) frei.push([sx, sy]); }
      const s = Math.max(1, mind); w.ziel = zeigen ? 1 : 0; w.s += (w.ziel - w.s) * (this.ruhig ? 1 : .22); if (Math.abs(w.ziel - w.s) < .01) w.s = w.ziel; else laeuft = true;
      w.zeigen = zeigen; const S = s * w.s / k; for (const o of [w.k, w.t]) { o.visible = w.s > .02; o.position.set(x, y, 0); o.scale.setScalar(Math.max(S, 1e-6)); }
      w.oben = S * w.h;
    }
    this.autosFahren(z, jetzt); for (const s of [this.boden, this.schatten, this.haupt, this.licht]) s.updateMatrixWorld();
    this.laeuft = laeuft || (!this.ruhig && z >= 14.4);
  }

  autosFahren(z, jetzt) {
    const dt = Math.min(.1, (jetzt - (this.tAuto || jetzt)) / 1000); this.tAuto = jetzt; this.auto.visible = z >= 14.8 && !this.ruhig; if (!this.auto.visible) return;
    const nah = [...this.kacheln.entries()].filter(([k, t]) => t.S && t.wege.length && this.soll && this.soll.has(k)).sort((a, b) => this.soll.get(a[0])[2] - this.soll.get(b[0])[2]).slice(0, 4).map(e => e[1]); if (!nah.length) return;
    for (const a of this.autos) {
      if (!a.w || !nah.includes(a.t) || a.s > a.w.l || a.s < 0) { a.t = nah[Math.floor(Math.random() * Math.random() * nah.length)]; let best = 1e9; for (let i = 0; i < 7; i++) { const w = a.t.wege[Math.floor(Math.random() * a.t.wege.length)], c = w.p[w.p.length >> 1], e = Math.hypot(a.t.px + c[0] * a.t.s, a.t.py + c[1] * a.t.s) * (w.b > 3.5 ? .6 : 1); if (e < best) { best = e; a.w = w; } } a.r = a.w.e || Math.random() < .5 ? 1 : -1; a.s = a.neu ? (a.r > 0 ? 0 : a.w.l) : Math.random() * a.w.l; a.neu = true; a.i = 1; }
      a.s += a.r * a.w.v * dt; const { p, d, b } = a.w; let i = 1; while (i < d.length - 1 && d[i] < a.s) i++; const l = d[i] - d[i - 1] || 1, f = Math.min(1, Math.max(0, (a.s - d[i - 1]) / l)), A = p[i - 1], B = p[i], ux = (B[0] - A[0]) / l * a.r, uy = (B[1] - A[1]) / l * a.r, o = a.w.e ? 0 : b * .42;
      const X = A[0] + (B[0] - A[0]) * f + uy * o, Y = A[1] + (B[1] - A[1]) * f - ux * o; a.m.visible = true; a.m.position.set(a.t.px + X * a.t.s, a.t.py + Y * a.t.s, 0); a.m.rotation.z = Math.atan2(uy, ux); a.m.scale.setScalar(a.t.s * 1.5);
    }
  }

  male(szenen, tiefe) { this.r.resetState(); if (tiefe) { this.gl.clearStencil(0); this.gl.stencilMask(255); this.gl.clear(this.gl.STENCIL_BUFFER_BIT); } for (const s of szenen) this.r.render(s, this.cam); if (tiefe) { this.gl.stencilMask(255); this.gl.clear(this.gl.STENCIL_BUFFER_BIT); } this.r.resetState(); }

  ebenen() {
    const s = this; return {
      boden: { id: '3d-boden', type: 'custom', renderingMode: '2d', onAdd(m, gl) { s.an(gl); }, render(gl, a) { s.vorbereiten(a); s.male([s.boden]); } },
      himmel: { id: '3d-himmel', type: 'custom', renderingMode: '2d', onAdd(m, gl) { s.an(gl); }, render() { s.male([s.himmel]); } },
      haupt: { id: '3d-haupt', type: 'custom', renderingMode: '3d', onAdd(m, gl) { s.an(gl); }, render() { s.male([s.schatten, s.haupt, s.licht], true); if (s.laeuft && !document.hidden) { if (!s.mobil) s.map.triggerRepaint(); else if (!s.takt) s.takt = setTimeout(() => { s.takt = 0; s.map.triggerRepaint(); }, 33); } } },
    };
  }
}
