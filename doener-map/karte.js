// Verbindet die Street-Food-Map mit der 3D-Karte (3d/app.js).
// Die Seite ist sofort bedienbar. Die 3D-Karte lädt danach und bekommt den letzten Stand.
window.SFMKarte = function (box) {
  'use strict';
  const basis = new URL('3d/', document.baseURI).href, stand = { laeden: [], nebel: [], wahl: null, sicht: null, popup: null };
  const hoerer = { laden: [], klick: [] };
  let k3 = null;
  const melde = (art, ...a) => hoerer[art].forEach(f => f(...a));
  const los = (name, ...a) => { if (k3) k3[name](...a); };
  const skript = url => new Promise((ok, nein) => { const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = nein; document.body.append(s); });
  const fehler = t => { const p = box.querySelector('#karteLaedt'); p.firstElementChild.textContent = t; p.lastElementChild.hidden = false; p.classList.remove('weg'); };
  const api = {
    on(art, f) { hoerer[art].push(f); },
    laeden(l) { stand.laeden = l; los('laeden', l); },
    nebel(p) { stand.nebel = p; los('nebel', p); },
    waehle(s) { stand.wahl = s; los('waehle', s); },
    setView(p, zoom) { stand.sicht = [p, zoom]; los('sicht', p, zoom); },
    popup(s, inhalt) { stand.popup = [s, inhalt]; los('popup', s, inhalt); },
    closePopup() { stand.popup = null; los('popupZu'); },
    getZoom() { return k3 ? k3.zoom() : 0; }
  };
  (async () => {
    try {
      await skript(basis + 'lib/maplibre-gl.js'); await skript(basis + 'app.js?v=3');
      const fertig = await window.starteKarte3D(box, { basis, melde, start: !stand.sicht });
      fertig.laeden(stand.laeden); fertig.nebel(stand.nebel); fertig.waehle(stand.wahl);
      if (stand.sicht) fertig.sicht(...stand.sicht); if (stand.popup) fertig.popup(...stand.popup);
      k3 = fertig;
    } catch (e) { console.error(e); fehler('Die 3D-Karte kann hier gerade nicht angezeigt werden.'); }
  })();
  return api;
};
