# 3D-Karte bauen

`app.js` ist aus den Dateien in `src/` gebaut. Nach einer Änderung in `src/`:

    cd doener-map/3d/src
    npm install
    npm run bau

`lib/` enthält MapLibre GL JS 5.24.2 (BSD-3-Clause). In `app.js` stecken three.js, earcut, pbf und @mapbox/vector-tile.

Eine einzelne Datei zum Doppelklicken: `node einzeldatei.mjs ziel.html`
