// Baut die 3D-Karte als eine einzige HTML-Datei zum Öffnen per Doppelklick: node einzeldatei.mjs ziel.html
import { readFileSync as r, writeFileSync } from 'fs';
const t = f => r(f, 'utf8'), js = s => s.replace(/<\/script/gi, '<\\/script'), live = 'https://level-up-your-taste.com/doener-map/';
const shops = t('../../index.html').match(/id="shopdata"[^>]*>([\s\S]*?)<\/script>/)[1];
const fonts = t('../../../fonts/fonts.css').replace(/url\((['"]?)([^)'"]+)\1\)/g, (_, q, f) => `url(data:font/woff2;base64,${r('../../../fonts/' + f.split('/').pop()).toString('base64')})`);
let h = t('../index.html'); const e = (a, b) => { if (!h.includes(a)) throw new Error(a); h = h.replace(a, () => b); };
e('<link href="../../fonts/fonts.css" rel="stylesheet">', `<style>${fonts}</style>`); e('<link href="lib/maplibre-gl.css" rel="stylesheet">', `<style>${t('../lib/maplibre-gl.css')}</style>`);
e('href="../"', `href="${live}"`); e('<script src="../tasteman.js"></script>', `<script id="laeden" type="application/json">${shops}</script><script id="laender" type="application/json">${t('../bundeslaender.json')}</script><script>${js(t('../../tasteman.js'))}</script>`);
e('<script src="lib/maplibre-gl.js"></script>', `<script>${js(t('../lib/maplibre-gl.js'))}</script>`); e('<script src="app.js"></script>', `<script>${js(t('../app.js').replaceAll('"../?laden="', `"${live}?laden="`))}</script>`);
writeFileSync(process.argv[2], h);
