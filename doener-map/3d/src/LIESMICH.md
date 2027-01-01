# 3D-Karte bauen

`app.js` ist aus den Dateien in `src/` gebaut. Nach einer Änderung in `src/`:

    cd doener-map/3d/src
    npm install
    npm run bau

`lib/` enthält MapLibre GL JS 5.24.2 (BSD-3-Clause). In `app.js` stecken three.js, earcut, pbf und @mapbox/vector-tile.

Die Karte steckt in `doener-map/index.html`. `doener-map/karte.js` lädt sie nach und gibt Läden, Nebel und Auswahl weiter, `doener-map/karte.css` enthält das Aussehen.
`nebel.js` zeichnet die Nebelmaske für ganz Deutschland (den Dunst selbst rechnet `schleier` in `shader.js`), `koelnerdom.js` den Kölner Dom im Detail, `hohenzollernbruecke.js` die Hohenzollernbrücke. `doener-map/3d/index.html` leitet alte Links auf die Street-Food-Map um.

Nach dem Bauen in `doener-map/karte.js` die Zahl hinter `app.js?v=` erhöhen, und in `doener-map/index.html` die Zahl hinter `karte.js?v=`, damit Browser die neue Fassung laden.

`doener-map/frisch.js` merkt, wenn eine offene oder zwischengespeicherte Seite älter ist als die auf dem Server, und bietet „Neu laden“ an.

`auto.js` baut das Street-Food-SUV, sein Aussehen kommt aus `../auto.webp` (Seite links, Seite rechts, oben, Front, Heck aus der Vorlage).

`doener-map/orte.json` enthält rund 4.900 Orte in Deutschland mit Lage (aus OpenStreetMap über OpenFreeMap), damit vorgeschlagene Läden ungefähr an der richtigen Stelle landen.
