// Merkt, wenn die Street-Food-Map seit dem Laden aktualisiert wurde, und bietet dann „Neu laden“ an.
// Geprüft wird beim Öffnen und wenn jemand auf den Tab zurückkommt. Es wird nie ungefragt neu geladen.
(function () {
  'use strict';
  const PAUSE = 5 * 60000, stand = new Map();
  let zuletzt = 0, gezeigt = false;
  const dateien = () => [location.pathname, ...[...document.querySelectorAll('script[src],link[rel="stylesheet"]')].map(e => e.src || e.href)]
    .map(u => new URL(u, location.href)).filter(u => u.origin === location.origin && !u.pathname.includes('/lib/')).map(u => u.href);
  // „force-cache“ liefert die Fassung, mit der die Seite gerade läuft, „no-cache“ fragt den Server und frischt den Zwischenspeicher auf.
  const marke = async (url, cache) => { const r = await fetch(url, { cache }); await r.arrayBuffer(); return r.ok ? r.headers.get('etag') || r.headers.get('last-modified') : null; };
  function hinweis() {
    if (gezeigt) return; gezeigt = true;
    const d = document.createElement('div'); d.className = 'frisch'; d.setAttribute('role', 'status');
    d.innerHTML = '<span>Es gibt eine neue Fassung der Karte.</span><button type="button" class="btn">Neu laden</button><button type="button" class="x" aria-label="Schließen">✕</button>';
    d.children[1].onclick = () => location.reload(); d.children[2].onclick = () => d.remove();
    document.body.append(d);
  }
  async function pruefe() {
    if (gezeigt || document.hidden || Date.now() - zuletzt < PAUSE) return; zuletzt = Date.now();
    try {
      const neu = await Promise.all([...stand.keys()].map(async u => [u, await marke(u, 'no-cache')]));
      if (neu.some(([u, m]) => m && stand.get(u) && m !== stand.get(u))) hinweis();
    } catch (e) { /* offline: beim nächsten Mal */ }
  }
  addEventListener('load', async () => {
    try { await Promise.all(dateien().map(async u => stand.set(u, await marke(u, 'force-cache')))); } catch (e) { return; }
    pruefe(); document.addEventListener('visibilitychange', pruefe); addEventListener('pageshow', e => { if (e.persisted) pruefe(); });
  });
})();
