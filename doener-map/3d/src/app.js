import { Szene, merc } from './szene.js';
import { stil } from './stil.js';
import { WAHRZEICHEN } from './wahrzeichen.js';
const ml = window.maplibregl, $ = id => document.getElementById(id);
const mobil = matchMedia('(pointer:coarse)').matches || innerWidth < 760, ruhig = matchMedia('(prefers-reduced-motion:reduce)').matches;
const CATS = { d: ['Döner', '🥙', '#ff3f9e'], p: ['Pizza', '🍕', '#ff7a3c'], b: ['Burger', '🍔', '#ffc23d'], o: ['Bowl', '🥗', '#2fd6a0'], s: ['Schnitzel', '🍖', '#c77dff'], x: ['Sonstiges', '🌮', '#36c9ea'] };
const LMITTE = { 'DE-SH': [9.75, 54.2], 'DE-HH': null, 'DE-HB': null, 'DE-BE': null, 'DE-NI': [9.0, 52.78], 'DE-MV': [12.6, 53.78], 'DE-BB': [13.5, 51.95], 'DE-ST': [11.75, 51.7], 'DE-NW': [7.75, 51.45], 'DE-HE': [9.1, 50.65], 'DE-TH': [11.1, 50.8], 'DE-SN': [13.2, 51.15], 'DE-RP': [7.35, 49.95], 'DE-SL': [6.95, 49.42], 'DE-BW': [9.1, 48.55], 'DE-BY': [11.6, 48.95] };
const json = async (id, url) => $(id) ? JSON.parse($(id).textContent) : (await fetch(url)).json();

async function laeden() { // dieselben Läden wie auf der Street-Food-Map, ohne zweite Liste
  let l; if ($('laeden')) l = JSON.parse($('laeden').textContent);
  else { const h = await (await fetch('../index.html')).text(); l = JSON.parse(new DOMParser().parseFromString(h, 'text/html').getElementById('shopdata').textContent); }
  for (const [id, t] of Object.entries(window.TASTEMAN || {})) if (t.laden && !l.some(s => s.id === id)) l.push({ id, ...t.laden });
  return l;
}
const feat = (lon, lat, p) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [lon, lat] }, properties: p });
function fehler(t) { $('laden').innerHTML = ''; const p = document.createElement('p'); p.textContent = t; const a = document.createElement('a'); a.href = '../'; a.textContent = 'Zur normalen Street-Food-Map'; $('laden').append(p, a); $('laden').classList.remove('weg'); }

async function start() {
  const laender = await json('laender', 'bundeslaender.json');
  const orte = { type: 'FeatureCollection', features: [...WAHRZEICHEN.map(w => feat(w.lon, w.lat, { art: 'wz', id: w.id, name: w.name, ort: w.ort, stufe: w.stufe })), ...laender.features.filter(f => LMITTE[f.properties.k]).map(f => feat(...LMITTE[f.properties.k], { art: 'land', name: f.properties.n }))] };
  const S = stil(laender, orte), DE = () => ({ center: [10.35, mobil ? 50.5 : 50.2], zoom: Math.min(Math.log2(innerWidth / 300) + (mobil ? 4.42 : 5.05), Math.log2(innerHeight / 560) + 5.3), pitch: mobil ? 42 : 52, bearing: 0 });
  let map;
  try {
    map = new ml.Map({ container: 'map', style: { ...S, layers: S.layers.filter(l => typeof l !== 'string') }, ...DE(), minZoom: 4, maxZoom: 18.5, maxPitch: 80, maxBounds: [[-1, 44.5], [21.5, 57.6]], attributionControl: false, hash: 'k', pixelRatio: Math.min(devicePixelRatio || 1, mobil ? 1.75 : 1.6), fadeDuration: 150, canvasContextAttributes: { antialias: !mobil || devicePixelRatio < 2, powerPreference: 'high-performance', stencil: true }, locale: { 'AttributionControl.ToggleAttribution': 'Quellen' } });
  } catch (e) { fehler('Dein Browser kann die 3D-Karte leider nicht anzeigen.'); return; }
  map.addControl(new ml.AttributionControl({ compact: true }), 'bottom-left');
  map.touchPitch.enable();
  const szene = new Szene(map, { mobil, ruhig }); window.__karte = { map, szene };
  let fehlt = 0; map.on('error', e => { console.warn(e.error && e.error.message); if (e.sourceId === 'osm' && ++fehlt === 3) $('hinweis').hidden = false; });

  await new Promise(r => map.once('style.load', r));
  const E = szene.ebenen(), vor = {}; S.layers.forEach((l, i) => { if (typeof l === 'string') { let j = i + 1; while (typeof S.layers[j] === 'string') j++; vor[l] = S.layers[j].id; } });
  map.addLayer(E.boden, vor['3d-wasser']); map.addLayer(E.himmel, vor['3d-himmel']); map.addLayer(E.haupt, vor['3d-haupt']);
  const quelle = () => { const s = map.getSource('osm'); if (s && s.tiles && s.tiles[0]) { szene.setzeQuelle(s.tiles[0]); return true; } };
  if (!quelle()) { const f = () => { if (quelle()) map.off('sourcedata', f); }; map.on('sourcedata', f); }

  /* Läden */
  const bild = (k, [, emo, farbe]) => { const c = document.createElement('canvas'); c.width = c.height = 88; const x = c.getContext('2d'); x.shadowColor = farbe; x.shadowBlur = 14; x.fillStyle = '#1d1030'; x.beginPath(); x.arc(44, 44, 27, 0, 7); x.fill(); x.lineWidth = 5; x.strokeStyle = farbe; x.stroke(); x.stroke(); x.shadowBlur = 0; x.font = '30px system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.fillText(emo, 44, 46); map.addImage('laden-' + k, x.getImageData(0, 0, 88, 88), { pixelRatio: 2 }); };
  Object.entries(CATS).forEach(([k, v]) => bild(k, v));
  laeden().then(l => {
    document.fonts.load('40px Anton').catch(() => {}).then(() => szene.levelLaeden(l.filter(s => s.boss)));
    const nach = new Map(l.map(s => [s.id, s]));
    map.addSource('laeden', { type: 'geojson', cluster: true, clusterRadius: 46, clusterMaxZoom: 12, data: { type: 'FeatureCollection', features: l.map(s => feat(s.lon, s.lat, { id: s.id, name: s.name, k: (s.cats || 'd')[0], boss: s.boss ? 1 : 0 })) } });
    map.addLayer({ id: 'laden-gruppe', type: 'circle', source: 'laeden', minzoom: 6.6, filter: ['has', 'point_count'], paint: { 'circle-radius': ['interpolate', ['linear'], ['get', 'point_count'], 2, 13, 60, 22], 'circle-color': '#1d1030', 'circle-stroke-color': '#ff3f9e', 'circle-stroke-width': 3, 'circle-opacity': .92 } });
    map.addLayer({ id: 'laden-zahl', type: 'symbol', source: 'laeden', minzoom: 6.6, filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-allow-overlap': true }, paint: { 'text-color': '#fff' } });
    map.addLayer({ id: 'laden', type: 'symbol', source: 'laeden', minzoom: 6.6, filter: ['!', ['has', 'point_count']], layout: { 'icon-image': ['concat', 'laden-', ['get', 'k']], 'icon-size': ['interpolate', ['linear'], ['zoom'], 8, .55, 13, .85, 16, 1.1], 'icon-allow-overlap': true, 'text-field': ['step', ['zoom'], '', 14, ['get', 'name']], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-anchor': 'top', 'text-offset': [0, 1.5], 'text-optional': true, 'text-max-width': 9 }, paint: { 'icon-opacity': ['step', ['zoom'], 1, 14.5, ['case', ['==', ['get', 'boss'], 1], .01, 1]], 'text-color': '#fff', 'text-halo-color': '#a3145f', 'text-halo-width': 1.8 } });
    for (const i of ['laden', 'laden-gruppe']) { map.on('mouseenter', i, () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', i, () => map.getCanvas().style.cursor = ''); }
    map.on('click', 'laden-gruppe', async e => { const f = e.features[0], z = await map.getSource('laeden').getClusterExpansionZoom(f.properties.cluster_id); map.easeTo({ center: f.geometry.coordinates, zoom: z + .6, pitch: 55 }); });
    map.on('click', 'laden', e => zeigeLaden(nach.get(e.features[0].properties.id)));
    const wunsch = new URLSearchParams(location.search).get('laden'); if (wunsch && nach.has(wunsch)) { const s = nach.get(wunsch); map.jumpTo({ center: [s.lon, s.lat], zoom: 17, pitch: 62, bearing: 20 }); zeigeLaden(s); }
  }).catch(e => console.warn('Läden', e));
  let pop; function zeigeLaden(s) {
    const d = document.createElement('div'), t = (n, x, c) => { const e = document.createElement(n); e.textContent = x; if (c) e.className = c; d.append(e); return e; };
    t('strong', s.name); if (s.boss) t('div', s.boss, 'boss'); t('div', [s.addr, [s.plz, s.ort].filter(Boolean).join(' ')].filter(Boolean).join(', ')); t('div', [...new Set(s.cats || 'd')].filter(k => CATS[k]).map(k => CATS[k][1] + ' ' + CATS[k][0]).join('  '), 'kat');
    const a = t('a', 'Ansehen & bewerten', 'knopf'); a.href = '../?laden=' + encodeURIComponent(s.id); if (pop) pop.remove(); pop = new ml.Popup({ offset: 20, maxWidth: '270px' }).setLngLat([s.lon, s.lat]).setDOMContent(d).addTo(map);
  }

  /* Wahrzeichen anfliegen */
  const flieg = (o) => ruhig ? map.jumpTo(o) : map.flyTo({ speed: 1.5, curve: 1.5, maxDuration: 6500, ...o });
  const zu = w => { const g = szene.wz.find(x => x.id === w.id), gr = Math.max(g.h * 1.25, g.br), c = map.getContainer(), z = Math.log2(40075016 * Math.cos(w.lat * Math.PI / 180) / 512 / (gr * 2.1 / Math.min(c.clientHeight, c.clientWidth * 1.25))); const winkel = { brandenburgerTor: 62, holstentor: 58, zugspitze: 0, allianzArena: 20, sanssouci: 12, laboe: 40, semperoper: 75, langeAnna: 10 }[w.id]; const br = winkel === undefined ? 38 : winkel, hoch = g.h * .42 / (111320), cb = br * Math.PI / 180; $('liste').hidden = true; flieg({ center: [w.lon + Math.sin(cb) * hoch * 1.5, w.lat + Math.cos(cb) * hoch], zoom: Math.min(17.6, z), pitch: 70, bearing: br }); };
  map.on('click', e => {
    if (map.getLayer('laden') && map.queryRenderedFeatures(e.point, { layers: ['laden', 'laden-gruppe'] }).length) return;
    const f = map.queryRenderedFeatures(e.point, { layers: ['wz-name'] })[0]; if (f) { zu(WAHRZEICHEN.find(w => w.id === f.properties.id)); return; }
    if (map.getZoom() > 13) return; let best, bd = 1; for (const w of szene.wz) if (w.zeigen && !w.deko) { const p = map.project([w.lon, w.lat]), dx = Math.abs(p.x - e.point.x) / 34, dy = (p.y - e.point.y) / 70; if (dy > -.15 && dy < 1 && dx < bd) { bd = dx; best = w; } } if (best) zu(best);
  });
  const g = $('liste-inhalt'); [...WAHRZEICHEN].sort((a, b) => a.ort.localeCompare(b.ort, 'de')).forEach(w => { const b = document.createElement('button'); b.type = 'button'; const s = document.createElement('small'); s.textContent = w.ort; b.append(w.name, s); b.onclick = () => zu(w); g.append(b); });
  $('b-wz').onclick = () => { $('liste').hidden = !$('liste').hidden; }; $('liste-zu').onclick = () => { $('liste').hidden = true; };
  $('b-kiel').onclick = () => flieg({ center: [10.1372, 54.3208], zoom: 16.1, pitch: 72, bearing: -62 });
  $('b-de').onclick = () => flieg(DE()); $('b-sh').onclick = () => flieg({ center: [9.75, 54.08], zoom: Math.min(8.2, Math.log2(innerWidth / 300) + 6.8), pitch: 50, bearing: 0 });
  $('plus').onclick = () => map.zoomIn(); $('minus').onclick = () => map.zoomOut(); $('kipp').onclick = () => map.easeTo({ pitch: map.getPitch() > 30 ? 0 : 62 }); $('links').onclick = () => map.easeTo({ bearing: map.getBearing() - 45 }); $('rechts').onclick = () => map.easeTo({ bearing: map.getBearing() + 45 });

  /* Ortsname groß einblenden, Beschriftung und Häuser unter den Wahrzeichen nachführen */
  const drin = (p, polys) => polys.some(q => { let i = false; const r = q[0]; for (let a = 0, b = r.length - 1; a < r.length; b = a++) if ((r[a][1] > p[1]) !== (r[b][1] > p[1]) && p[0] < (r[b][0] - r[a][0]) * (p[1] - r[a][1]) / (r[b][1] - r[a][1]) + r[a][0]) i = !i; return i; });
  let titel = '', uhr, sicht = '';
  const namen = () => { const ids = szene.wz.filter(w => w.zeigen && !w.deko).map(w => w.id), k = ids.join(); if (k !== sicht) { sicht = k; map.setFilter('wz-name', ['in', ['get', 'id'], ['literal', ids]]); } };
  const fertig = () => {
    szene.kachelWahl(); namen(); const c = map.getCenter(), z = map.getZoom(); let t = 'Deutschland', u = '';
    if (z > 7.2) { const l = laender.features.find(f => drin([c.lng, c.lat], f.geometry.coordinates)); t = l ? l.properties.n.replace('Freie Hansestadt ', '') : ''; }
    if (z > 11) { const d = (a, b) => Math.hypot((a - c.lng) * .62, b - c.lat) * 111; const w = szene.wz.filter(x => !x.deko).map(x => [d(x.lon, x.lat), x]).sort((a, b) => a[0] - b[0])[0]; const p = map.querySourceFeatures('osm', { sourceLayer: 'place', filter: ['in', ['get', 'class'], ['literal', ['city', 'town', 'village', 'suburb']]] }).map(f => [d(...f.geometry.coordinates) * ({ city: .25, town: .6, village: 1, suburb: 1.1 }[f.properties.class]), f.properties['name:de'] || f.properties.name]).sort((a, b) => a[0] - b[0])[0]; u = t; if (w[0] < 1) { u = w[1].ort; t = w[1].name; } else if (p && p[0] < 7) t = p[1]; else u = ''; }
    if (t && t + u !== titel) { titel = t + u; $('ort').firstElementChild.textContent = t; $('ort').lastElementChild.textContent = u; $('ort').classList.add('an'); clearTimeout(uhr); uhr = setTimeout(() => $('ort').classList.remove('an'), 4200); }
  };
  let letzte = 0; map.on('move', () => { const n = performance.now(); if (n - letzte > 250) { letzte = n; szene.kachelWahl(); namen(); } }); map.on('moveend', fertig);
  const wz = new URLSearchParams(location.search).get('ort'); const ziel = WAHRZEICHEN.find(w => w.id === wz); if (ziel) setTimeout(() => zu(ziel), 600);
  const auf = () => { $('laden').classList.add('weg'); fertig(); }; map.once('idle', auf); if (innerWidth < 700) setTimeout(() => document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'), 7000); setTimeout(auf, 5000);
}
start().catch(e => { console.error(e); fehler('Die Karte konnte nicht geladen werden. Bitte prüf deine Internetverbindung.'); });
