// Farben und Ebenen der Karte im Sonnenuntergang-Look. Daten: OpenStreetMap über OpenFreeMap.
export const KACHELN = 'https://tiles.openfreemap.org';
const z = (...a) => ['interpolate', ['linear'], ['zoom'], ...a], ze = (...a) => ['interpolate', ['exponential', 1.6], ['zoom'], ...a];
const F = ['Noto Sans Bold'], K = c => ['==', ['get', 'class'], c], IN = (...c) => ['in', ['get', 'class'], ['literal', c]];
// Unter der Hohenzollernbrücke zeichnet die flache Karte keine Gleise und Wege, die liegen oben auf dem 3D-Modell
const neben = ['any', ['!=', ['get', 'brunnel'], 'bridge'], ['>', ['distance', { type: 'LineString', coordinates: [[6.9634, 50.94142], [6.968, 50.94142]] }], 25]];
const offen = ['!=', ['get', 'brunnel'], 'tunnel'];
const NAME = ['coalesce', ['get', 'name:de'], ['get', 'name']];

export function stil(laender, orte) {
  const S = 'osm', strasse = (id, kl, farbe, breite, o = {}) => ({ id, type: 'line', source: S, 'source-layer': 'transportation', minzoom: o.min || 5, maxzoom: o.max || 24, filter: ['all', IN(...kl), offen], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': farbe, 'line-width': o.m ? ['interpolate', ['exponential', 2], ['zoom'], ...breite.slice(0, -4), 14, o.m * .36, 19, o.m * 11.5] : ze(...breite), ...(o.paint || {}) } });
  const flaeche = (id, sl, filter, farbe, o = {}) => ({ id, type: 'fill', source: S, 'source-layer': sl, ...(filter ? { filter } : {}), ...(o.min ? { minzoom: o.min } : {}), paint: { 'fill-color': farbe, 'fill-antialias': false, ...(o.paint || {}) } });
  const ort = (id, filter, min, max, groesse, o = {}) => ({ id, type: 'symbol', source: S, 'source-layer': 'place', minzoom: min, maxzoom: max, filter, layout: { 'text-field': NAME, 'text-font': F, 'text-size': z(...groesse), 'text-max-width': 8, 'text-padding': 6, 'symbol-sort-key': ['coalesce', ['get', 'rank'], 20], ...(o.layout || {}) }, paint: { 'text-color': '#fff6ec', 'text-halo-color': 'rgba(58,22,84,.85)', 'text-halo-width': 1.6, 'text-halo-blur': .6, ...(o.paint || {}) } });
  return {
    version: 8, glyphs: KACHELN + '/fonts/{fontstack}/{range}.pbf',
    sources: {
      osm: { type: 'vector', url: KACHELN + '/planet', attribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> Daten © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>' },
      relief: { type: 'raster-dem', tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'], encoding: 'terrarium', tileSize: 256, maxzoom: 11, bounds: [4, 46, 17, 56], attribution: 'Relief: <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md" target="_blank" rel="noopener">Terrain Tiles</a>' },
      laender: { type: 'geojson', data: laender }, wahrzeichen: { type: 'geojson', data: orte },
    },
    layers: [
      { id: 'grund', type: 'background', paint: { 'background-color': z(6, '#74608c', 9, '#8d9a62', 13, '#b3a58c') } },
      flaeche('wohnen', 'landuse', IN('residential', 'suburb', 'neighbourhood', 'quarter'), '#c3a394', { min: 8, paint: { 'fill-opacity': z(8, .5, 12, 1) } }),
      flaeche('gewerbe', 'landuse', IN('commercial', 'retail', 'industrial', 'railway'), '#a890a8', { min: 9 }),
      flaeche('oeffentlich', 'landuse', IN('school', 'university', 'hospital', 'stadium', 'military'), '#c9a79a', { min: 11 }),
      flaeche('acker', 'landcover', K('farmland'), '#b7a457', { min: 7 }),
      flaeche('wiese', 'landcover', K('grass'), '#7ea456', { min: 7 }),
      flaeche('wald', 'landcover', K('wood'), z(7, '#567a52', 13, '#47704a'), { min: 7, paint: { 'fill-opacity': z(7, .8, 10, 1) } }),
      flaeche('moor', 'landcover', K('wetland'), '#7c9a78', { min: 9 }), flaeche('strand', 'landcover', IN('sand', 'rock'), '#f2cf9b', { min: 9 }), flaeche('eis', 'landcover', K('ice'), '#fdeef4'),
      flaeche('park', 'park', K('public_park'), '#6fa352', { min: 11 }), flaeche('friedhof', 'landuse', K('cemetery'), '#6f9a60', { min: 11 }), flaeche('platz', 'landuse', IN('pitch', 'playground', 'track'), '#58b06a', { min: 13 }),
      { id: 'de-flaeche', type: 'fill', source: 'laender', maxzoom: 9.5, paint: { 'fill-antialias': false, 'fill-opacity': z(7, 1, 9.3, 0), 'fill-color': ['match', ['get', 'k'], 'DE-SH', '#a9c65f', 'DE-NI', '#94b45a', 'DE-MV', '#b4c064', 'DE-BB', '#9db65c', 'DE-NW', '#a7b85e', 'DE-HE', '#8cab58', 'DE-TH', '#a3b55c', 'DE-BY', '#9db45a', 'DE-RP', '#a9b860', 'DE-BW', '#8fae58', '#98b05c'] } },
      { id: 'relief', type: 'hillshade', source: 'relief', maxzoom: 14, paint: { 'hillshade-shadow-color': '#3b1f63', 'hillshade-highlight-color': '#ffd28f', 'hillshade-accent-color': '#8a3f74', 'hillshade-illumination-direction': 262, 'hillshade-illumination-anchor': 'map', 'hillshade-exaggeration': z(5, .55, 10, .4, 13, .15) } },
      flaeche('wasser', 'water', ['!=', ['get', 'brunnel'], 'tunnel'], z(5, '#2c94ab', 11, '#2f8ea8')),
      { id: 'bach', type: 'line', source: S, 'source-layer': 'waterway', minzoom: 7, filter: offen, paint: { 'line-color': '#2f8ea8', 'line-width': ze(7, ['match', ['get', 'class'], 'river', .8, 0], 12, ['match', ['get', 'class'], 'river', 2.4, .6], 18, ['match', ['get', 'class'], 'river', 16, 5]) } },
      '3d-wasser',
      flaeche('rollfeld', 'aeroway', ['==', ['geometry-type'], 'Polygon'], '#8d829c', { min: 11 }), { id: 'startbahn', type: 'line', source: S, 'source-layer': 'aeroway', minzoom: 11, paint: { 'line-color': '#6a5f7e', 'line-width': ze(11, 1, 16, 24) } },
      { id: 'weg', type: 'line', source: S, 'source-layer': 'transportation', minzoom: 14, filter: ['all', IN('path', 'track', 'pedestrian'), offen, neben], paint: { 'line-color': '#dcc3a6', 'line-width': ze(14, .6, 18, 6) } },
      strasse('str-klein-rand', ['minor', 'service', 'busway'], '#cdb5b4', [12, .4, 14, 3, 18, 34], { m: 10.4, min: 12.5 }),
      strasse('str-mittel-rand', ['secondary', 'tertiary'], '#d9bfb6', [9, .6, 14, 7, 18, 48], { m: 12.6, min: 10 }),
      strasse('str-gross-rand', ['motorway', 'trunk', 'primary'], z(6, '#ff8a5c', 12, '#ffb26b', 15, '#e5cbb9'), [5, .6, 9, 2.4, 14, 11, 18, 64], { m: 14 }),
      strasse('str-klein', ['minor', 'service', 'busway'], '#5d5170', [12, .2, 14, 2, 18, 26], { m: 6, min: 12.5 }),
      strasse('str-mittel', ['secondary', 'tertiary'], '#564a6a', [9, .3, 14, 5, 18, 38], { m: 8, min: 11 }),
      strasse('str-gross', ['motorway', 'trunk', 'primary'], z(6, '#ffc07a', 11, '#8a5a78', 14, '#4d4262'), [5, .3, 9, 1.2, 14, 8, 18, 52], { m: 10.5 }),
      strasse('str-licht', ['motorway', 'trunk', 'primary', 'secondary'], '#ffae5e', [12, 2, 14, 12, 18, 60], { min: 12, max: 15, paint: { 'line-blur': ze(12, 2, 14, 10, 18, 44), 'line-opacity': .30 } }),
      strasse('str-mitte', ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], '#ffe3a8', [14, .4, 18, 2.2], { min: 14.5, max: 15.2, paint: { 'line-dasharray': [6, 7], 'line-opacity': .85 } }),
      { id: 'bahn', type: 'line', source: S, 'source-layer': 'transportation', minzoom: 11, filter: ['all', IN('rail', 'transit'), offen, neben], paint: { 'line-color': '#6b5a78', 'line-width': ze(11, .5, 14, 1.6, 18, 7), 'line-dasharray': [2, 1] } },
      { id: 'haus-flach', type: 'fill', source: S, 'source-layer': 'building', minzoom: 12.8, maxzoom: 14.4, paint: { 'fill-color': '#b98a80', 'fill-opacity': z(12.8, 0, 13.3, .9, 14, .9, 14.4, 0) } },
      { id: 'grenze', type: 'line', source: S, 'source-layer': 'boundary', filter: ['==', ['get', 'admin_level'], 2], paint: { 'line-color': '#f3c6e4', 'line-opacity': .45, 'line-width': 1 } },
      { id: 'de-glut', type: 'line', source: 'laender', maxzoom: 11, paint: { 'line-color': '#ff3f9e', 'line-width': z(5, 5, 9, 10), 'line-blur': z(5, 5, 9, 9), 'line-opacity': z(8, .6, 11, 0) } },
      { id: 'de-linie', type: 'line', source: 'laender', maxzoom: 12, paint: { 'line-color': '#ffe1f0', 'line-width': z(5, .7, 9, 1.4), 'line-opacity': z(8, .9, 12, 0) } },
      '3d-himmel',
      { id: 'strassenname', type: 'symbol', source: S, 'source-layer': 'transportation_name', minzoom: 15.8, filter: ['all', ['!', IN('ferry')], ['!=', ['get', 'name'], 'Hohenzollernbrücke']], layout: { 'symbol-placement': 'line', 'symbol-spacing': 420, 'text-field': NAME, 'text-font': F, 'text-size': 11.5 }, paint: { 'text-color': '#fff3e2', 'text-halo-color': '#45305f', 'text-halo-width': 1.6 } },
      '3d-haupt',
      ort('ort-klein', IN('village', 'suburb', 'town'), 10, 16, [10, 11, 15, 15]),
      ort('ort-stadt', IN('city'), 6.6, 14.5, [6, 11, 12, 22], { layout: { 'text-transform': 'uppercase', 'text-letter-spacing': .05 } }),
      { id: 'land-name', type: 'symbol', source: 'wahrzeichen', filter: ['==', ['get', 'art'], 'land'], minzoom: 5, maxzoom: 7.4, layout: { 'text-field': ['get', 'name'], 'text-font': F, 'text-size': z(5, 9, 7, 14), 'text-transform': 'uppercase', 'text-letter-spacing': .12, 'text-max-width': 8 }, paint: { 'text-color': 'rgba(255,255,255,.8)', 'text-halo-color': 'rgba(70,25,95,.55)', 'text-halo-width': 1.2 } },
      { id: 'wz-name', type: 'symbol', source: 'wahrzeichen', filter: ['==', ['get', 'id'], ''], layout: { 'text-field': ['step', ['zoom'], ['get', 'name'], 9, ['concat', ['get', 'name'], '\n', ['get', 'ort']]], 'text-font': F, 'text-size': z(5, 10.5, 9, 13, 16, 15), 'text-anchor': 'top', 'text-offset': [0, .5], 'text-max-width': 9, 'symbol-sort-key': ['get', 'stufe'] }, paint: { 'text-color': '#ffe08a', 'text-halo-color': '#5a1550', 'text-halo-width': 1.8 } },
    ],
  };
}
