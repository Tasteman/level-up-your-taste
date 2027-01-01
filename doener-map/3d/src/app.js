import { Szene, merc } from './szene.js';
import { stil } from './stil.js';
import { WAHRZEICHEN } from './wahrzeichen.js';
import { nebelBild, NEBEL_ECKEN } from './nebel.js';
const ml = window.maplibregl, $ = id => document.getElementById(id);
const mobil = matchMedia('(pointer:coarse)').matches || innerWidth < 760, ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KAT = { d: '🥙', p: '🍕', b: '🍔', o: '🥗', s: '🍖', x: '🌮' }, ART = { L: '#ff3f9e', T: '#ffd400', F: '#a86bff', N: '#4fd1b5', G: '#c9bfd2' };
const LMITTE = { 'DE-SH': [9.75, 54.2], 'DE-HH': null, 'DE-HB': null, 'DE-BE': null, 'DE-NI': [9.0, 52.78], 'DE-MV': [12.6, 53.78], 'DE-BB': [13.5, 51.95], 'DE-ST': [11.75, 51.7], 'DE-NW': [7.75, 51.45], 'DE-HE': [9.1, 50.65], 'DE-TH': [11.1, 50.8], 'DE-SN': [13.2, 51.15], 'DE-RP': [7.35, 49.95], 'DE-SL': [6.95, 49.42], 'DE-BW': [9.1, 48.55], 'DE-BY': [11.6, 48.95] };
const feat = (lon, lat, p) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [lon, lat] }, properties: p });
// box: Rahmen der Karte in der Seite. o.melde(art, ...) meldet Tipps auf Läden und auf die Karte zurück.
window.starteKarte3D = async function (box, o) {
  const laender = await (await fetch(o.basis + 'bundeslaender.json')).json(), breit = () => box.clientWidth, hoch = () => box.clientHeight;
  const orte = { type: 'FeatureCollection', features: [...WAHRZEICHEN.map(w => feat(w.lon, w.lat, { art: 'wz', id: w.id, name: w.name, ort: w.ort, stufe: w.stufe })), ...laender.features.filter(f => LMITTE[f.properties.k]).map(f => feat(...LMITTE[f.properties.k], { art: 'land', name: f.properties.n }))] };
  const S = stil(laender, orte), DE = () => ({ center: [10.35, mobil ? 50.5 : 50.2], zoom: Math.min(Math.log2(breit() / 300) + (mobil ? 4.42 : 5.05), Math.log2(hoch() / 560) + 5.3), pitch: mobil ? 42 : 52, bearing: 0 }),
    SH = () => ({ center: [9.78, 54.1], zoom: Math.min(Math.log2(breit() / 300) + (mobil ? 6.35 : 6.7), Math.log2(hoch() / 560) + 7.5), pitch: 46, bearing: 0 });
  const k = (new URLSearchParams(location.hash.slice(1)).get('k') || '').split('/').map(Number), anfang = k.length > 2 && k.every(isFinite) ? { zoom: k[0], center: [k[2], k[1]], bearing: k[3] || 0, pitch: k[4] || 0 } : SH();
  const map = new ml.Map({ container: 'map', style: { ...S, layers: S.layers.filter(l => typeof l !== 'string') }, ...anfang, minZoom: 4, maxZoom: 18.5, maxPitch: 80, maxBounds: [[-1, 44.5], [21.5, 57.6]], attributionControl: false, pixelRatio: Math.min(devicePixelRatio || 1, mobil ? 1.75 : 1.6), fadeDuration: 150, canvasContextAttributes: { antialias: !mobil || devicePixelRatio < 2, powerPreference: 'high-performance', stencil: true }, locale: { 'AttributionControl.ToggleAttribution': 'Quellen' } });
  map.addControl(new ml.AttributionControl({ compact: true }), 'bottom-left');
  map.touchPitch.enable();
  const szene = new Szene(map, { mobil, ruhig, basis: o.basis }); window.__karte = { map, szene };
  let fehlt = 0; map.on('error', e => { console.warn(e.error && e.error.message); if (e.sourceId === 'osm' && ++fehlt === 3) $('kHinweis').hidden = false; });

  await new Promise(r => map.once('style.load', r));
  const E = szene.ebenen(), vor = {}; S.layers.forEach((l, i) => { if (typeof l === 'string') { let j = i + 1; while (typeof S.layers[j] === 'string') j++; vor[l] = S.layers[j].id; } });
  map.addLayer(E.boden, vor['3d-wasser']); map.addLayer(E.himmel, vor['3d-himmel']); map.addLayer(E.haupt, vor['3d-haupt']);
  const quelle = () => { const s = map.getSource('osm'); if (s && s.tiles && s.tiles[0]) { szene.setzeQuelle(s.tiles[0]); return true; } };
  if (!quelle()) { const f = () => { if (quelle()) map.off('sourcedata', f); }; map.on('sourcedata', f); }

  /* Nur zeichnen, solange die Karte zu sehen ist */
  new IntersectionObserver(e => { szene.pause = !e[e.length - 1].isIntersecting; if (!szene.pause) map.triggerRepaint(); }).observe(box);

  /* Nebel über Schleswig-Holstein, liegt am Boden unter den Häusern */
  const nebel = nebelBild(laender.features.find(f => f.properties.k === 'DE-SH').geometry, mobil ? 1024 : 1536);
  map.addSource('nebel', { type: 'canvas', canvas: nebel.canvas, animate: false, coordinates: NEBEL_ECKEN });
  map.addLayer({ id: 'nebel', type: 'raster', source: 'nebel', paint: { 'raster-fade-duration': 0, 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 5, .8, 7, .95, 9.5, .85, 12, .5, 14.5, .28, 17, .16] } }, '3d-haupt');

  /* Läden */
  const bild = (kat, art) => { const grau = art === 'G', c = document.createElement('canvas'); c.width = c.height = 88; const x = c.getContext('2d'), f = ART[art]; x.shadowColor = f; x.shadowBlur = grau ? 0 : 14; x.fillStyle = grau ? '#4a3d5c' : '#1d1030'; x.beginPath(); x.arc(44, 44, 27, 0, 7); x.fill(); x.lineWidth = grau ? 3 : 5; x.strokeStyle = f; x.stroke(); if (!grau) x.stroke(); x.shadowBlur = 0; x.globalAlpha = grau ? .6 : 1; x.font = '30px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(KAT[kat], 44, 46); map.addImage('l-' + kat + art, x.getImageData(0, 0, 88, 88), { pixelRatio: 2 }); };
  for (const a of Object.keys(KAT)) for (const b of Object.keys(ART)) bild(a, b);
  const sammlung = l => ({ type: 'FeatureCollection', features: l });
  map.addSource('laeden', { type: 'geojson', cluster: true, clusterRadius: 44, clusterMaxZoom: 12, data: sammlung([]) });
  map.addSource('versteckt', { type: 'geojson', data: sammlung([]) }); map.addSource('wahl', { type: 'geojson', data: sammlung([]) });
  const name = { 'text-field': ['step', ['zoom'], '', 14.3, ['get', 'name']], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-anchor': 'top', 'text-offset': [0, 1.5], 'text-optional': true, 'text-max-width': 9 };
  const symbol = (gr) => ({ 'icon-image': ['get', 'bild'], 'icon-size': gr, 'icon-allow-overlap': true, ...name }), schild = ['step', ['zoom'], 1, 14.5, ['case', ['==', ['get', 'boss'], 1], .01, 1]];
  map.addLayer({ id: 'versteckt-punkt', type: 'circle', source: 'versteckt', maxzoom: 12.5, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 6, 1.8, 9, 3.4, 12.5, 6], 'circle-color': '#4a3d5c', 'circle-opacity': .75, 'circle-stroke-color': '#efe4f4', 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 7, .4, 12, 1.4], 'circle-stroke-opacity': .85 } });
  map.addLayer({ id: 'versteckt', type: 'symbol', source: 'versteckt', minzoom: 12.5, layout: symbol(['interpolate', ['linear'], ['zoom'], 12.5, .6, 16, .95]), paint: { 'icon-opacity': schild, 'text-color': '#fff', 'text-halo-color': '#4a3d5c', 'text-halo-width': 1.8 } });
  map.addLayer({ id: 'laden-gruppe', type: 'circle', source: 'laeden', filter: ['has', 'point_count'], paint: { 'circle-radius': ['interpolate', ['linear'], ['get', 'point_count'], 2, 15, 60, 24], 'circle-color': '#1d1030', 'circle-stroke-color': '#ff3f9e', 'circle-stroke-width': 3, 'circle-opacity': .92 } });
  map.addLayer({ id: 'laden-zahl', type: 'symbol', source: 'laeden', filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-allow-overlap': true }, paint: { 'text-color': '#fff' } });
  map.addLayer({ id: 'laden', type: 'symbol', source: 'laeden', filter: ['!', ['has', 'point_count']], layout: symbol(['interpolate', ['linear'], ['zoom'], 6, ['+', .6, ['*', .05, ['get', 'lvl']]], 13, ['+', .85, ['*', .05, ['get', 'lvl']]], 16, ['+', 1, ['*', .06, ['get', 'lvl']]]]), paint: { 'icon-opacity': schild, 'text-color': '#fff', 'text-halo-color': '#a3145f', 'text-halo-width': 1.8 } });
  map.addLayer({ id: 'wahl', type: 'circle', source: 'wahl', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 13, 16, 21], 'circle-opacity': 0, 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } });
  const EBENEN = ['laden', 'laden-gruppe', 'versteckt', 'versteckt-punkt'], unter = (p, r) => { const l = map.queryRenderedFeatures([[p.x - r, p.y - r], [p.x + r, p.y + r]], { layers: EBENEN }), rang = f => EBENEN.indexOf(f.layer.id) >> 1, weit = f => { const q = map.project(f.geometry.coordinates); return Math.hypot(q.x - p.x, q.y - p.y); }; return l.sort((a, b) => rang(a) - rang(b) || weit(a) - weit(b))[0]; };
  if (!mobil) { let uhr = 0; map.on('mousemove', e => { const n = performance.now(); if (n - uhr < 80 || map.isMoving()) return; uhr = n; map.getCanvas().style.cursor = !box.classList.contains('adding') && unter(e.point, 3) ? 'pointer' : ''; }); }
  let pop = null, levelDa = false;
  const popupZu = () => { if (pop) { pop.remove(); pop = null; } };

  /* Wahrzeichen anfliegen */
  const flieg = (o) => (map.stop(), ruhig ? map.jumpTo(o) : map.flyTo({ speed: 1.5, curve: 1.5, maxDuration: 6500, ...o }));
  const zu = w => { const g = szene.wz.find(x => x.id === w.id), gr = Math.max(g.h * 1.25, g.br), c = box, z = Math.log2(40075016 * Math.cos(w.lat * Math.PI / 180) / 512 / (gr * 2.1 / Math.min(c.clientHeight, c.clientWidth * 1.25))); const winkel = { brandenburgerTor: 62, holstentor: 58, zugspitze: 0, allianzArena: 20, sanssouci: 12, laboe: 40, semperoper: 75, langeAnna: 10 }[w.id]; const br = winkel === undefined ? 38 : winkel, hh = g.h * .42 / (111320), cb = br * Math.PI / 180; $('kListe').hidden = true; popupZu(); flieg({ center: [w.lon + Math.sin(cb) * hh * 1.5, w.lat + Math.cos(cb) * hh], zoom: Math.min(17.6, z), pitch: 70, bearing: br }); };
  map.on('click', async e => {
    o.melde('klick', e.lngLat); if (box.classList.contains('adding')) return;
    const l = unter(e.point, mobil ? 12 : 6);
    if (l && l.properties.cluster) { const z = await map.getSource('laeden').getClusterExpansionZoom(l.properties.cluster_id); map.easeTo({ center: l.geometry.coordinates, zoom: z + .6, pitch: 55 }); return; }
    if (l) { o.melde('laden', l.properties.id); return; }
    const f = map.queryRenderedFeatures(e.point, { layers: ['wz-name'] })[0]; if (f) { zu(WAHRZEICHEN.find(w => w.id === f.properties.id)); return; }
    if (map.getZoom() > 13) return; let best, bd = 1; for (const w of szene.wz) if (w.zeigen && !w.deko) { const p = map.project([w.lon, w.lat]), dx = Math.abs(p.x - e.point.x) / 34, dy = (p.y - e.point.y) / 70; if (dy > -.15 && dy < 1 && dx < bd) { bd = dx; best = w; } } if (best) zu(best);
  });
  const weg = z => { popupZu(); $('kListe').hidden = true; flieg(z); };
  const g = $('kListeInhalt'); [...WAHRZEICHEN].sort((a, b) => a.ort.localeCompare(b.ort, 'de')).forEach(w => { const b = document.createElement('button'); b.type = 'button'; const s = document.createElement('small'); s.textContent = w.ort; b.append(w.name, s); b.onclick = () => zu(w); g.append(b); });
  $('b-wz').onclick = () => { $('kListe').hidden = !$('kListe').hidden; }; $('kListeZu').onclick = () => { $('kListe').hidden = true; };
  $('b-kiel').onclick = () => weg({ center: [10.1372, 54.3208], zoom: 16.1, pitch: 72, bearing: -62 });
  $('b-de').onclick = () => weg(DE()); $('b-sh').onclick = () => weg(SH());
  $('zin').onclick = () => map.zoomIn(); $('zout').onclick = () => map.zoomOut(); $('zkipp').onclick = () => map.easeTo({ pitch: map.getPitch() > 30 ? 0 : 62 }); $('zlinks').onclick = () => map.easeTo({ bearing: map.getBearing() - 45 }); $('zrechts').onclick = () => map.easeTo({ bearing: map.getBearing() + 45 });

  /* Ortsname groß einblenden, Beschriftung und Häuser unter den Wahrzeichen nachführen */
  const drin = (p, polys) => polys.some(q => { let i = false; const r = q[0]; for (let a = 0, b = r.length - 1; a < r.length; b = a++) if ((r[a][1] > p[1]) !== (r[b][1] > p[1]) && p[0] < (r[b][0] - r[a][0]) * (p[1] - r[a][1]) / (r[b][1] - r[a][1]) + r[a][0]) i = !i; return i; });
  let titel = '', uhr, sicht = '';
  const namen = () => { const ids = szene.wz.filter(w => w.zeigen && !w.deko).map(w => w.id), k = ids.join(); if (k !== sicht) { sicht = k; map.setFilter('wz-name', ['in', ['get', 'id'], ['literal', ids]]); } };
  const fertig = () => {
    szene.kachelWahl(); namen(); const c = map.getCenter(), z = map.getZoom(); let t = 'Deutschland', u = '';
    if (z > 6.2) { const l = laender.features.find(f => drin([c.lng, c.lat], f.geometry.coordinates)); t = l ? l.properties.n.replace('Freie Hansestadt ', '') : ''; }
    if (z > 11) { const d = (a, b) => Math.hypot((a - c.lng) * .62, b - c.lat) * 111; const w = szene.wz.filter(x => !x.deko).map(x => [d(x.lon, x.lat), x]).sort((a, b) => a[0] - b[0])[0]; const p = map.querySourceFeatures('osm', { sourceLayer: 'place', filter: ['in', ['get', 'class'], ['literal', ['city', 'town', 'village', 'suburb']]] }).map(f => [d(...f.geometry.coordinates) * ({ city: .25, town: .6, village: 1, suburb: 1.1 }[f.properties.class]), f.properties['name:de'] || f.properties.name]).sort((a, b) => a[0] - b[0])[0]; u = t; if (w[0] < 1) { u = w[1].ort; t = w[1].name; } else if (p && p[0] < 7) t = p[1]; else u = ''; }
    if (t && t + u !== titel) { titel = t + u; $('kOrt').firstElementChild.textContent = t; $('kOrt').lastElementChild.textContent = u; $('kOrt').classList.add('an'); clearTimeout(uhr); uhr = setTimeout(() => $('kOrt').classList.remove('an'), 4200); }
  };
  let letzte = 0; map.on('move', () => { const n = performance.now(); if (n - letzte > 250) { letzte = n; szene.kachelWahl(); namen(); } }); map.on('moveend', fertig);
  const wz = new URLSearchParams(location.search).get('ort'), ziel = o.start && WAHRZEICHEN.find(w => w.id === wz); if (ziel) setTimeout(() => zu(ziel), 600);
  const auf = () => { $('karteLaedt').classList.add('weg'); fertig(); }; map.once('idle', auf); if (breit() < 700) setTimeout(() => box.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'), 7000); setTimeout(auf, 5000);

  return {
    zoom: () => map.getZoom(),
    laeden(l) {
      const f = l.map(s => feat(s.lon, s.lat, { id: s.id, name: s.name, boss: s.boss ? 1 : 0, lvl: s.lvl, art: s.art, bild: 'l-' + (KAT[s.kat] ? s.kat : 'd') + (s.art || 'G') }));
      map.getSource('laeden').setData(sammlung(f.filter(x => x.properties.art))); map.getSource('versteckt').setData(sammlung(f.filter(x => !x.properties.art)));
      const b = l.filter(s => s.boss); szene.levelAn = new Set(b.map(s => s.id)); if (b.length && !levelDa) { levelDa = true; document.fonts.load('40px Anton').catch(() => {}).then(() => szene.levelLaeden(b)); } map.triggerRepaint();
    },
    nebel(p) { nebel.male(p); const q = map.getSource('nebel'); q.play(); q.pause(); map.triggerRepaint(); },
    waehle(s) { map.getSource('wahl').setData(sammlung(s ? [feat(s.lon, s.lat, {})] : [])); },
    sicht([lat, lon], zoom) { flieg({ center: [lon, lat], zoom, pitch: zoom > 13 ? 60 : 45, maxDuration: 3500 }); },
    popupZu,
    popup(s, inhalt) { popupZu(); pop = new ml.Popup({ offset: 22, maxWidth: '280px', focusAfterOpen: false }).setLngLat([s.lon, s.lat]).setDOMContent(inhalt).addTo(map); },
  };
};
