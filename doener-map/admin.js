// Admin-Bereich der Street-Food-Map (nur für Konten in der Tabelle rpg_admins)
(function(){
'use strict';
const ST = window.levelupStore && window.levelupStore._;
const app = document.getElementById('app');
const fmt = n => Number(n || 0).toLocaleString('de-DE');
const dt = s => s ? new Date(s).toLocaleString('de-DE', { dateStyle:'short', timeStyle:'short' }) : '';
const CATS = { d:'Döner', p:'Pizza', b:'Burger', o:'Bowl', s:'Schnitzel', x:'Sonstiges' };
const ICONS = ['bite','flag','compass','doener','doener2','doener3','burger','pizza','anchor','map','star','gem','globe','crown','shield','fire'];
const KINDS = [['shops','Verschiedene Läden bewertet (Filter: cat, ort, kreis, land)'],['ratings','Bewertungen insgesamt (Filter: cat)'],['cities','Verschiedene Städte'],['lands','Verschiedene Bundesländer'],
  ['categories','Verschiedene Kategorien'],['first_rater','Erste Bewertung eines Ladens'],['added','Freigeschaltete eigene Läden'],['level','Level erreicht'],['quest','Nur über eine Quest']];
function h(tag, props, ...kids){
  const e = document.createElement(tag);
  if(props) for(const k in props){ const v = props[k]; if(v == null || v === false) continue;
    if(k === 'class') e.className = v; else if(k === 'text') e.textContent = v; else if(k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if(k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v); }
  kids.flat().forEach(c => { if(c == null || c === false) return; e.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c))); });
  return e;
}
async function api(name, args){
  const s = await ST.getSession();
  const r = await fetch(ST.url + '/rest/v1/rpc/' + name, { method:'POST', headers:{ apikey:ST.key, Authorization:'Bearer ' + s.access_token, 'Content-Type':'application/json' }, body: JSON.stringify(args || {}) });
  let j = null; try{ j = await r.json(); }catch(e){}
  if(!r.ok) throw new Error((j && j.message) || 'Fehler ' + r.status);
  return j;
}
const msgEl = () => h('p', { class:'muted msg', role:'status' });
async function run(msg, fn, ok){ msg.textContent = 'Speichert …'; try{ const r = await fn(); msg.textContent = ok || 'Gespeichert.'; return r; }catch(e){ msg.textContent = 'Fehler: ' + e.message; } }
let SHOPN = new Map();
async function loadShopNames(){
  const s = await ST.getSession();
  const r = await fetch(ST.url + '/rest/v1/shops?select=id,name,ort,status&limit=5000', { headers:{ apikey:ST.key, Authorization:'Bearer ' + s.access_token } });
  if(r.ok) SHOPN = new Map((await r.json()).map(x => [x.id, x]));
}
const shopName = id => { const s = SHOPN.get(id); return s ? s.name + (s.ort ? ' (' + s.ort + ')' : '') : id; };
const mapLink = id => h('a', { href:'./?laden=' + encodeURIComponent(id), target:'_blank', rel:'noopener' }, shopName(id));

// ---------- Anmeldung ----------
async function start(){
  if(!ST || !ST.enabled()){ app.textContent = 'Supabase ist nicht eingerichtet.'; return; }
  let ok = false; try{ ok = await api('is_admin'); }catch(e){}
  if(!ok) return loginForm();
  await loadShopNames();
  shell();
}
function loginForm(){
  app.textContent = '';
  const mail = h('input', { type:'email', autocomplete:'email', 'aria-label':'E-Mail' }), pw = h('input', { type:'password', autocomplete:'current-password', 'aria-label':'Passwort' }), msg = msgEl();
  app.appendChild(h('div', { class:'card', style:'max-width:420px' }, h('h2', null, 'Anmelden'),
    h('p', { class:'muted' }, 'Nur für Admins. Melde dich mit deinem Profil an.'),
    h('form', { onsubmit: async e => { e.preventDefault(); msg.textContent = '…';
      try{ const j = await ST.authPost('token?grant_type=password', { email:mail.value.trim(), password:pw.value }); ST.saveSession(ST.fromAuth(j)); location.reload(); }
      catch(err){ msg.textContent = 'E-Mail oder Passwort stimmt nicht.'; } }, style:'display:flex;flex-direction:column;gap:10px' },
      h('label', null, 'E-Mail', mail), h('label', null, 'Passwort', pw), h('button', { class:'btn', type:'submit' }, 'Anmelden'), msg),
    h('p', { class:'muted' }, 'Angemeldet, aber kein Zugang? Dann ist dieses Konto noch nicht als Admin eingetragen (siehe Anleitung).')));
}

// ---------- Rahmen ----------
const TABS = [['dash','Dashboard'],['anfragen','Anfragen'],['feedback','Feedback'],['mod','Moderation'],['shops','Läden'],['users','Benutzer'],['ach','Erfolge'],['quests','Quests'],['settings','Einstellungen']];
let pane;
function shell(){
  app.textContent = '';
  const bar = h('div', { class:'tabs', role:'tablist' }, TABS.map(([k, l]) => h('button', { type:'button', role:'tab', 'data-k':k, 'aria-selected':'false', onclick:() => show(k) }, l)));
  pane = h('div'); app.append(bar, pane);
  const show = k => { [...bar.children].forEach(b => b.setAttribute('aria-selected', String(b.dataset.k === k))); pane.textContent = ''; history.replaceState(null, '', '#' + k);
    ({ dash, anfragen, feedback, mod, shops, users, ach, quests, settings })[k]().catch(e => pane.appendChild(h('p', { class:'muted' }, 'Fehler: ' + e.message))); };
  const first = (location.hash || '').slice(1);
  show(TABS.some(t => t[0] === first) ? first : 'dash');
}

// ---------- Dashboard ----------
function barChart(title, days, key){
  const W = 300, H = 110, n = days.length, max = Math.max(1, ...days.map(d => d[key])), bw = W / n;
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', title + ': ' + days.reduce((a, d) => a + d[key], 0) + ' in ' + n + ' Tagen');
  const tip = h('div', { class:'tip' }), box = h('div', { class:'chart' });
  const base = document.createElementNS(NS, 'line'); base.setAttribute('x1', 0); base.setAttribute('x2', W); base.setAttribute('y1', H - 0.5); base.setAttribute('y2', H - 0.5); base.setAttribute('stroke', '#3a3a3a'); svg.appendChild(base);
  days.forEach((d, i) => {
    const v = d[key], bh = v ? Math.max(3, (v / max) * (H - 8)) : 0, g = document.createElementNS(NS, 'g');
    const hit = document.createElementNS(NS, 'rect'); hit.setAttribute('class', 'hit'); hit.setAttribute('x', i * bw); hit.setAttribute('y', 0); hit.setAttribute('width', bw); hit.setAttribute('height', H);
    const r = document.createElementNS(NS, 'rect'); r.setAttribute('class', 'bar'); r.setAttribute('x', i * bw + 1); r.setAttribute('y', H - 1 - bh); r.setAttribute('width', Math.max(1, bw - 2)); r.setAttribute('height', bh); r.setAttribute('rx', Math.min(4, (bw - 2) / 2));
    g.append(hit, r); svg.appendChild(g);
    g.addEventListener('mouseenter', () => { tip.textContent = new Date(d.d).toLocaleDateString('de-DE') + ': ' + v; tip.style.display = 'block'; tip.style.left = Math.min(box.clientWidth - 110, (i / n) * box.clientWidth) + 'px'; tip.style.top = '28px'; });
    g.addEventListener('mouseleave', () => { tip.style.display = 'none'; });
  });
  const sum = days.reduce((a, d) => a + d[key], 0);
  box.append(h('div', { class:'row', style:'justify-content:space-between;align-items:baseline' }, h('strong', null, title), h('span', { class:'muted' }, fmt(sum) + ' in ' + n + ' Tagen')), svg, tip);
  return box;
}
async function dash(){
  const days = +(localStorage.getItem('admin_days') || 30);
  const st = await api('admin_stats', { p_days: days });
  const t = st.totals;
  const sel = h('select', { 'aria-label':'Zeitraum', onchange:() => { localStorage.setItem('admin_days', sel.value); pane.textContent = ''; dash(); } },
    [7, 30, 90, 365].map(d => h('option', { value:d, selected: d === days || null }, 'Letzte ' + d + ' Tage')));
  pane.append(h('div', { class:'card' },
    h('div', { class:'row', style:'justify-content:space-between' }, h('h2', null, 'Überblick'), sel),
    h('div', { class:'kpis' }, [[t.users, 'Profile'], [t.visitors, 'Besucher-Konten (auch ohne Profil)'], [t.ratings, 'Bewertungen'], [t.shops, 'Aktive Läden'],
      [t.pending_shops, 'Läden zu prüfen'], [t.open_reports, 'Offene Meldungen'], [t.quests_done, 'Abgeschlossene Quests'], [t.xp, 'Vergebene XP']].map(([v, l]) => h('div', { class:'kpi' }, h('b', null, fmt(v)), h('span', null, l)))),
    h('div', { class:'charts' }, barChart('Neue Profile', st.days, 'users'), barChart('Neue Bewertungen', st.days, 'ratings'), barChart('Freigeschaltete Läden', st.days, 'shops'), barChart('Abgeschlossene Quests', st.days, 'quests')),
    h('details', { style:'margin-top:12px' }, h('summary', { class:'muted', style:'cursor:pointer' }, 'Als Tabelle anzeigen'),
      h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Tag', 'Profile', 'Bewertungen', 'Läden', 'Quests'].map(x => h('th', null, x)))),
        h('tbody', null, st.days.slice().reverse().map(d => h('tr', null, h('td', null, new Date(d.d).toLocaleDateString('de-DE')), h('td', null, d.users), h('td', null, d.ratings), h('td', null, d.shops), h('td', null, d.quests)))))))));
}

// ---------- Anfragen vom Formular der Startseite ----------
async function anfragen(){
  const list = await api('admin_anfragen'), msg = msgEl();
  const reload = () => { pane.textContent = ''; return anfragen(); };
  const act = (label, fn) => h('button', { type:'button', class:'btn small ghost', onclick: async () => { let ok = false; await run(msg, async () => { await fn(); ok = true; }); if(ok) reload(); } }, label);
  const wo = { sh:'Schleswig-Holstein', de:'Anderes Bundesland', at:'Österreich' };
  // Ohne automatischen Mailversand muss die Anfrage von Hand an den Vertriebspartner gehen.
  const weiterleiten = a => a.empfaenger === 'op' && !a.mail_ok && a.status === 'neu';
  const opMail = a => 'mailto:info@op-solution.food?subject=' + encodeURIComponent('Muster-Anfrage: ' + a.betrieb + ', ' + a.ort) + '&body=' + encodeURIComponent(
    ['Laden: ' + a.betrieb, 'Name: ' + a.name, 'Ort: ' + a.ort + ' (' + wo[a.region] + ')', 'E-Mail: ' + (a.email || 'nicht angegeben'), 'Telefon: ' + (a.telefon || 'nicht angegeben'),
      'Interesse: ' + a.interesse.join(', '), '', a.nachricht || ''].join('\r\n'));
  pane.append(h('div', { class:'card' }, h('h2', null, 'Anfragen (' + list.filter(a => a.status === 'neu').length + ' neu)'), msg,
    list.length ? h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Wann', 'Laden', 'Kontakt', 'Wunsch', ''].map(x => h('th', null, x)))),
      h('tbody', null, list.map(a => h('tr', null,
        h('td', null, dt(a.created_at), h('div', null, h('span', { class:'pill ' + (a.status === 'neu' ? 'gold' : 'ok') }, a.status === 'neu' ? 'Neu' : 'Erledigt')), weiterleiten(a) ? h('div', null, h('span', { class:'pill red' }, 'Noch weiterleiten')) : null),
        h('td', null, h('strong', null, a.betrieb), h('div', { class:'muted' }, a.ort + ', ' + wo[a.region]), h('div', { class:'muted' }, 'Für ' + (a.empfaenger === 'botan' ? 'Botan Food' : 'OP Solution Food'))),
        h('td', null, a.name, a.email ? h('div', null, h('a', { href:'mailto:' + encodeURIComponent(a.email) }, a.email)) : null, a.telefon ? h('div', null, h('a', { href:'tel:' + a.telefon.replace(/[^+0-9]/g, '') }, a.telefon)) : null),
        h('td', null, a.interesse.join(', '), a.nachricht ? h('div', { class:'muted', style:'white-space:pre-wrap' }, a.nachricht) : null),
        h('td', null, h('div', { class:'row' }, weiterleiten(a) ? h('a', { class:'btn small', style:'color:#111;text-decoration:none;display:inline-flex;align-items:center;box-sizing:border-box', href:opMail(a) }, 'An OP Solution weiterleiten') : null, act(a.status === 'neu' ? 'Erledigt' : 'Wieder öffnen', () => api('admin_anfrage_status', { p_id:a.id, p_status: a.status === 'neu' ? 'erledigt' : 'neu' })),
          h('button', { type:'button', class:'btn small red', onclick: async () => { if(!confirm('Diese Anfrage endgültig löschen?')) return; let ok = false; await run(msg, async () => { await api('admin_anfrage_loeschen', { p_id:a.id }); ok = true; }); if(ok) reload(); } }, 'Löschen')))))))) : h('p', { class:'muted' }, 'Noch keine Anfragen.')));
}

// ---------- Feedback von Besuchern (/feedback/) ----------
async function feedback(){
  const list = await api('admin_feedback'), msg = msgEl();
  const reload = () => { pane.textContent = ''; return feedback(); };
  const act = async fn => { let ok = false; await run(msg, async () => { await fn(); ok = true; }); if(ok) reload(); };
  const art = { idee:'Verbesserung', fehler:'Fehler', frage:'Frage' };
  const antwort = f => 'mailto:' + encodeURIComponent(f.email) + '?subject=' + encodeURIComponent('Deine Nachricht an Level Up Your Taste') +
    '&body=' + encodeURIComponent('\r\n\r\nDeine Nachricht:\r\n' + f.nachricht.slice(0, 1000));
  pane.append(h('div', { class:'card' }, h('h2', null, 'Feedback (' + list.filter(f => f.status === 'neu').length + ' neu)'), msg,
    list.length ? h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Wann', 'Art', 'Nachricht', ''].map(x => h('th', null, x)))),
      h('tbody', null, list.map(f => h('tr', null,
        h('td', null, dt(f.created_at), h('div', null, h('span', { class:'pill ' + (f.status === 'neu' ? 'gold' : 'ok') }, f.status === 'neu' ? 'Neu' : 'Erledigt'))),
        h('td', null, h('strong', null, art[f.art]), f.seite ? h('div', { class:'muted' }, f.seite) : null),
        h('td', null, h('div', { style:'white-space:pre-wrap;overflow-wrap:anywhere' }, f.nachricht), f.email ? h('div', { class:'muted' }, f.email) : null),
        h('td', null, h('div', { class:'row' },
          f.email ? h('a', { class:'btn small', style:'color:#111;text-decoration:none;display:inline-flex;align-items:center;box-sizing:border-box', href:antwort(f) }, 'Antworten') : null,
          h('button', { type:'button', class:'btn small ghost', onclick:() => act(() => api('admin_feedback_status', { p_id:f.id, p_status: f.status === 'neu' ? 'erledigt' : 'neu' })) }, f.status === 'neu' ? 'Erledigt' : 'Wieder öffnen'),
          h('button', { type:'button', class:'btn small red', onclick:() => { if(confirm('Diese Nachricht endgültig löschen?')) act(() => api('admin_feedback_loeschen', { p_id:f.id })); } }, 'Löschen')))))))) : h('p', { class:'muted' }, 'Noch kein Feedback.')));
}

// ---------- Moderation ----------
async function mod(){
  const [reports, sus] = await Promise.all([api('admin_reports', { p_status:'open' }), api('admin_suspicious')]);
  const msg = msgEl();
  const reload = () => { pane.textContent = ''; mod(); };
  const act = (label, fn, cls) => h('button', { type:'button', class:'btn small ' + (cls || 'ghost'), onclick: async () => { await run(msg, fn, 'Erledigt.'); reload(); } }, label);
  const ratingActions = (uid, key, photo) => [act('Bewertung entfernen', () => confirm('Diese Bewertung wirklich entfernen? Sie wird gesichert.') && api('admin_remove_rating', { p_user:uid, p_key:key, p_only_photo:false }), 'red'),
    photo === false ? null : act('Nur Foto entfernen', () => api('admin_remove_rating', { p_user:uid, p_key:key, p_only_photo:true })),
    act('Konto sperren', () => confirm('Konto sperren? Es kann dann nichts mehr bewerten.') && api('admin_ban', { p_user:uid, p_ban:true, p_reason:'Moderation' }))];
  pane.append(h('div', { class:'card' }, h('h2', null, 'Meldungen (' + reports.length + ' offen)'), msg,
    reports.length ? h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Was', 'Grund', 'Gemeldet', 'Aktionen'].map(x => h('th', null, x)))),
      h('tbody', null, reports.map(r => {
        const [uid, key] = r.target.split(':');
        const what = r.type === 'shop' ? h('span', null, 'Laden: ', mapLink(r.target)) : r.type === 'user' ? h('span', null, 'Profil: ' + r.target)
          : h('span', null, (r.type === 'photo' ? 'Foto' : 'Bewertung') + ' zu ', mapLink((key || '').split('|')[0]), h('br'), h('button', { type:'button', class:'btn small ghost', onclick: async e => {
              const d = await api('admin_user_ratings', { p_user:uid }); const v = d.doc && d.doc.shops && d.doc.shops[key];
              e.target.replaceWith(h('div', { class:'muted' }, v ? '„' + (v.text || '(kein Text)') + '“ · Noten ' + [v.f, v.b, v.s, v.p].join('/') : 'Schon entfernt.', v && v.ph ? h('div', null, h('img', { class:'ph', src: ST.url + '/storage/v1/object/public/photos/' + v.ph, alt:'gemeldetes Foto' })) : null)); } }, 'Ansehen'));
        const acts = r.type === 'rating' || r.type === 'photo' ? ratingActions(uid, key) : [];
        return h('tr', null, h('td', null, what), h('td', null, h('span', { class:'pill gold' }, r.reason), r.note ? h('div', { class:'muted' }, r.note) : null),
          h('td', null, dt(r.at), h('div', { class:'muted' }, r.reporter || 'ohne Profil')),
          h('td', null, h('div', { class:'row' }, acts, act('Erledigt', () => api('admin_resolve_report', { p_id:r.id, p_status:'done' }), ''), act('Abweisen', () => api('admin_resolve_report', { p_id:r.id, p_status:'rejected' })))));
      })))) : h('p', { class:'muted' }, 'Keine offenen Meldungen. 🎉')));
  const susTable = (title, hint, rows, cols, extra) => h('div', { class:'card' }, h('h2', null, title), h('p', { class:'muted' }, hint),
    rows.length ? h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, cols.map(c => h('th', null, c[0])), extra ? h('th', null, '') : null)),
      h('tbody', null, rows.map(r => h('tr', null, cols.map(c => h('td', null, c[1](r))), extra ? h('td', null, extra(r)) : null))))) : h('p', { class:'muted' }, 'Nichts Auffälliges.'));
  const who = r => r.username || h('span', { class:'muted' }, 'ohne Profil ' + String(r.user_id).slice(0, 8));
  const userBtn = r => h('button', { type:'button', class:'btn small ghost', onclick:() => showUser(r.user_id, r.username) }, 'Prüfen');
  pane.append(
    susTable('Viele Bewertungen in einer Stunde', 'Mindestens 8 Bewertungen innerhalb einer Stunde (letzte 7 Tage). Kann ein Bot sein.', sus.bursts, [['Konto', who], ['Anzahl', r => r.n], ['Zeitraum', r => dt(r.von) + ' – ' + dt(r.bis)]], userBtn),
    susTable('Nur Extremnoten', 'Mindestens 5 Bewertungen, und alle sind nur Tiefst- oder nur Höchstwerte.', sus.extreme, [['Konto', who], ['Anzahl', r => r.n], ['Schnitt', r => String(r.schnitt).replace('.', ',')]], userBtn),
    susTable('Welle neuer Konten an einem Laden', 'Mindestens 4 Bewertungen in 3 Tagen von Konten, die jünger als 1 Tag waren. Typisch für gezielte Bewertungen durch Betreiber oder Konkurrenz.', sus.shop_waves, [['Laden', r => mapLink(r.shop_id)], ['Anzahl', r => r.n], ['Schnitt', r => String(r.schnitt).replace('.', ',')]]),
    susTable('Mehrere Konten, gleiches Netz', 'Verschiedene Konten haben denselben Laden aus demselben Netzwerk bewertet (gleicher anonymer IP-Hash, letzte 30 Tage). Kann eine WG sein, kann Manipulation sein.', sus.same_ip, [['Laden', r => mapLink(r.shop_id)], ['Konten', r => r.konten], ['Schnitt', r => String(r.schnitt).replace('.', ',')]]),
    h('div', { class:'card' }, h('h2', null, 'Neueste Bewertungen'), h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Wann', 'Konto', 'Laden', 'Note', 'Text', ''].map(x => h('th', null, x)))),
      h('tbody', null, sus.recent.map(r => h('tr', null, h('td', null, dt(r.updated_at), r.edits ? h('div', { class:'muted' }, r.edits + '× geändert') : null), h('td', null, who(r)),
        h('td', null, mapLink(r.shop_id), ' ', h('span', { class:'pill' }, CATS[(r.rkey.split('|')[1] || 'd')])), h('td', null, String(r.total).replace('.', ',')),
        h('td', null, r.text || '', r.photo ? h('div', null, h('img', { class:'ph', src: ST.url + '/storage/v1/object/public/photos/' + r.photo, alt:'Foto', loading:'lazy' })) : null),
        h('td', null, h('div', { class:'row' }, ratingActions(r.user_id, r.rkey, !!r.photo))))))))));
}
async function showUser(uid, name){
  const d = await api('admin_user_ratings', { p_user:uid });
  const box = h('div', { class:'card' }, h('h2', null, 'Konto ' + (name || String(uid).slice(0, 8))),
    h('p', { class:'muted' }, d.ratings.length + ' Bewertungen, ' + fmt(d.events.reduce((a, e) => a + e.xp, 0)) + ' XP'),
    h('div', { class:'tbl' }, h('table', null, h('tbody', null, d.ratings.map(r => h('tr', null, h('td', null, dt(r.first_at)), h('td', null, mapLink(r.shop_id)), h('td', null, CATS[r.cat]), h('td', null, String(r.total).replace('.', ','))))))),
    h('div', { class:'row', style:'margin-top:10px' }, h('button', { type:'button', class:'btn red', onclick: async () => { if(confirm('Konto sperren?')){ await api('admin_ban', { p_user:uid, p_ban:true, p_reason:'Moderation' }); box.appendChild(h('p', { class:'muted' }, 'Gesperrt.')); } } }, 'Konto sperren')));
  pane.insertBefore(box, pane.firstChild); box.scrollIntoView({ behavior:'smooth' });
}

// ---------- Läden ----------
async function shops(){
  const pend = await api('admin_shops', { p_status:'pending', p_q:'' });
  const msg = msgEl();
  pane.append(h('div', { class:'card' }, h('h2', null, 'Neue Läden prüfen (' + pend.length + ')'), msg,
    pend.length ? h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Laden', 'Von', 'Kategorien', ''].map(x => h('th', null, x)))),
      h('tbody', null, pend.map(s => h('tr', null, h('td', null, h('strong', null, s.name), h('div', { class:'muted' }, [s.addr, s.plz, s.ort].filter(Boolean).join(', ')),
          h('a', { href:'https://www.openstreetmap.org/?mlat=' + s.lat + '&mlon=' + s.lon + '#map=18/' + s.lat + '/' + s.lon, target:'_blank', rel:'noopener' }, 'Lage prüfen')),
        h('td', null, s.added_by_name || 'ohne Profil', h('div', { class:'muted' }, dt(s.created_at))), h('td', null, s.cats.split('').map(c => CATS[c]).join(', ')),
        h('td', null, h('div', { class:'row' },
          h('button', { type:'button', class:'btn small', onclick: async () => { await run(msg, () => api('admin_review_shop', { p_id:s.id, p_approve:true }), 'Freigeschaltet. XP vergeben.'); pane.textContent = ''; shops(); } }, 'Freischalten'),
          h('button', { type:'button', class:'btn small ghost', onclick:() => editShop(s) }, 'Bearbeiten'),
          h('button', { type:'button', class:'btn small ghost', onclick: async () => { await run(msg, () => api('admin_review_shop', { p_id:s.id, p_approve:false }), 'Abgelehnt.'); pane.textContent = ''; shops(); } }, 'Ablehnen')))))))) : h('p', { class:'muted' }, 'Nichts zu prüfen.')));
  const q = h('input', { type:'search', placeholder:'Name, Ort oder ID', 'aria-label':'Laden suchen' }), res = h('div');
  const search = async () => { res.textContent = 'Sucht …'; const list = await api('admin_shops', { p_status:'', p_q:q.value.trim() }); res.textContent = '';
    res.appendChild(h('div', { class:'tbl' }, h('table', null, h('tbody', null, list.slice(0, 60).map(s => h('tr', null,
      h('td', null, h('strong', null, s.name), h('div', { class:'muted' }, s.id + ' · ' + s.ort + ' · ' + s.land)), h('td', null, h('span', { class:'pill' + (s.status === 'active' ? ' ok' : '') }, s.status), s.mission ? ' 🎬' : ''),
      h('td', null, s.ratings + ' Bew.'),
      h('td', null, h('div', { class:'row' }, h('button', { type:'button', class:'btn small ghost', onclick:() => editShop(s) }, 'Bearbeiten'),
        h('a', { class:'btn small ghost', href:'aufsteller.html?laden=' + encodeURIComponent(s.id), target:'_blank', rel:'noopener', style:'display:inline-flex;align-items:center;text-decoration:none' }, 'QR'))))))))); };
  const from = h('input', { placeholder:'ID des doppelten Eintrags', 'aria-label':'Doppelter Eintrag' }), into = h('input', { placeholder:'ID des richtigen Eintrags', 'aria-label':'Richtiger Eintrag' }), mmsg = msgEl();
  pane.append(h('div', { class:'card' }, h('h2', null, 'Läden suchen und bearbeiten'),
      h('form', { class:'row', onsubmit:e => { e.preventDefault(); search(); } }, q, h('button', { class:'btn', type:'submit' }, 'Suchen')), res),
    h('div', { class:'card' }, h('h2', null, 'Doppelte Einträge zusammenführen'),
      h('p', { class:'muted' }, 'Alle Bewertungen wandern zum richtigen Eintrag. Hat jemand beide bewertet, bleibt die neuere Bewertung. Der doppelte Eintrag verschwindet von der Karte.'),
      h('div', { class:'row' }, h('label', null, 'Doppelt', from), h('label', null, 'Richtig', into),
        h('button', { type:'button', class:'btn', onclick: async () => { if(!confirm('Wirklich zusammenführen? ' + shopName(from.value.trim()) + ' → ' + shopName(into.value.trim()))) return;
          const n = await run(mmsg, () => api('admin_merge_shops', { p_from:from.value.trim(), p_into:into.value.trim() })); if(n != null) mmsg.textContent = n + ' Bewertungen verschoben.'; } }, 'Zusammenführen')), mmsg));
}
function editShop(s){
  const f = {}; const inp = (k, label, val, type) => { f[k] = h('input', { type: type || 'text', value: val == null ? '' : String(val), 'aria-label':label }); return h('label', null, label, f[k]); };
  const info = s.info || {}, m = s.mission || {}, v = m.videos || {};
  const diet = ['vegetarisch', 'vegan', 'halal'].map(d => { const cur = info[d] && info[d].v ? info[d].src : '';
    const sel = h('select', { 'aria-label':d }, [['', '–'], ['operator', 'Betreiberangabe'], ['verified', 'Geprüft'], ['community', 'Community-Angabe']].map(([x, t]) => h('option', { value:x, selected: x === cur || null }, t)));
    f['diet_' + d] = sel; return h('label', null, d, sel); });
  const status = h('select', { 'aria-label':'Status' }, ['active', 'pending', 'rejected', 'merged'].map(x => h('option', { value:x, selected: x === s.status || null }, x)));
  const msg = msgEl();
  const box = h('div', { class:'card' }, h('h2', null, 'Laden bearbeiten: ' + s.name),
    h('div', { class:'grid2' }, inp('name', 'Name', s.name), inp('ort', 'Ort', s.ort), inp('kreis', 'Kreis/Region', s.kreis), inp('land', 'Bundesland (Kürzel)', s.land),
      inp('addr', 'Straße', s.addr), inp('plz', 'PLZ', s.plz), inp('lat', 'Breite', s.lat), inp('lon', 'Länge', s.lon), inp('cats', 'Kategorien (d p b o s x)', s.cats), h('label', null, 'Status', status)),
    h('h3', null, 'Ernährung (mit Quelle)'), h('div', { class:'row' }, diet),
    h('h3', null, 'Official Taste Mission (Folge der Serie)'),
    h('div', { class:'grid2' }, inp('m_folge', 'Folgennummer', m.folge), inp('m_titel', 'Titel', m.titel), inp('m_cover', 'Comic-Cover (Bild-URL, z. B. ../assets/…jpg)', m.cover),
      inp('m_gerichte', 'Getestete Gerichte (mit Komma)', (m.gerichte || []).join(', ')), inp('m_tiktok', 'TikTok-Link', v.tiktok), inp('m_instagram', 'Instagram-Link', v.instagram), inp('m_youtube', 'YouTube-Link', v.youtube)),
    h('p', { class:'muted' }, 'Die persönliche Tasteman-Bewertung steht weiter in tasteman.js und wird getrennt von der Community-Wertung gezeigt.'),
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick: () => run(msg, () => {
      const inf = Object.assign({}, info); ['vegetarisch', 'vegan', 'halal'].forEach(d => { const x = f['diet_' + d].value; if(x) inf[d] = { v:true, src:x }; else delete inf[d]; });
      const mission = f.m_folge.value.trim() ? { folge:f.m_folge.value.trim(), titel:f.m_titel.value.trim(), cover:f.m_cover.value.trim() || null,
        gerichte: f.m_gerichte.value.split(',').map(x => x.trim()).filter(Boolean), videos:{ tiktok:f.m_tiktok.value.trim() || undefined, instagram:f.m_instagram.value.trim() || undefined, youtube:f.m_youtube.value.trim() || undefined } } : null;
      return api('admin_save_shop', { p: { id:s.id, name:f.name.value.trim(), ort:f.ort.value.trim(), kreis:f.kreis.value.trim(), land:f.land.value.trim().toUpperCase(), addr:f.addr.value.trim(), plz:f.plz.value.trim(),
        lat:+f.lat.value, lon:+f.lon.value, cats:f.cats.value.trim(), status:status.value, source:s.source, info:inf, mission } });
    }) }, 'Speichern'), h('a', { href:'./?laden=' + encodeURIComponent(s.id), target:'_blank', rel:'noopener' }, 'Auf der Karte'),
      h('a', { href:'aufsteller.html?laden=' + encodeURIComponent(s.id), target:'_blank', rel:'noopener' }, 'QR-Aufsteller drucken')), msg);
  pane.insertBefore(box, pane.firstChild); box.scrollIntoView({ behavior:'smooth' });
}

// ---------- Benutzer ----------
async function users(){
  const q = h('input', { type:'search', placeholder:'Name oder E-Mail', 'aria-label':'Benutzer suchen' }), res = h('div'), msg = msgEl();
  const load = async () => { const list = await api('admin_users', { p_q:q.value.trim() }); res.textContent = '';
    res.appendChild(h('div', { class:'tbl' }, h('table', null, h('thead', null, h('tr', null, ['Profil', 'E-Mail', 'Level', 'Bewertungen', ''].map(x => h('th', null, x)))),
      h('tbody', null, list.map(u => h('tr', null, h('td', null, h('strong', null, u.username), u.admin ? ' ' : null, u.admin ? h('span', { class:'pill gold' }, 'Admin') : null, u.banned ? h('span', { class:'pill red' }, 'gesperrt') : null, h('div', { class:'muted' }, 'seit ' + dt(u.since))),
        h('td', null, u.email || ''), h('td', null, u.level + ' (' + fmt(u.xp) + ' XP)'), h('td', null, u.ratings),
        h('td', null, h('div', { class:'row' },
          h('button', { type:'button', class:'btn small ghost', onclick:() => showUser(u.id, u.username) }, 'Bewertungen'),
          h('button', { type:'button', class:'btn small ghost', onclick: async () => { const x = prompt('Wie viele XP? (negativ zum Abziehen)', '100'); if(!x) return; const note = prompt('Grund (sieht die Person im Verlauf)', 'Bonus') || 'Bonus'; await run(msg, () => api('admin_adjust_xp', { p_user:u.id, p_xp:parseInt(x, 10), p_note:note })); load(); } }, 'XP anpassen'),
          h('button', { type:'button', class:'btn small ' + (u.banned ? '' : 'red'), onclick: async () => { if(!confirm(u.banned ? 'Sperre aufheben?' : 'Konto sperren?')) return; await run(msg, () => api('admin_ban', { p_user:u.id, p_ban:!u.banned, p_reason:'Admin' })); load(); } }, u.banned ? 'Entsperren' : 'Sperren'),
          h('button', { type:'button', class:'btn small ghost', onclick: async () => { if(!confirm(u.admin ? 'Admin-Rechte entziehen?' : 'Zum Admin machen?')) return; await run(msg, () => api('admin_set_admin', { p_user:u.id, p_admin:!u.admin })); load(); } }, u.admin ? 'Kein Admin' : 'Admin'))))))))); };
  pane.append(h('div', { class:'card' }, h('h2', null, 'Benutzer'), h('form', { class:'row', onsubmit:e => { e.preventDefault(); load(); } }, q, h('button', { class:'btn', type:'submit' }, 'Suchen')), msg, res));
  load();
}

// ---------- Erfolge ----------
async function ach(){
  const s = await ST.getSession();
  const list = await (await fetch(ST.url + '/rest/v1/achievements?select=*&order=sort', { headers:{ apikey:ST.key, Authorization:'Bearer ' + s.access_token } })).json();
  pane.append(h('div', { class:'card' }, h('h2', null, 'Erfolge'), h('button', { type:'button', class:'btn', onclick:() => achForm({ code:'', name:'', description:'', icon:'shield', kind:'shops', params:{}, target:1, xp:0, sort:200, active:true }) }, '+ Neuer Erfolg'),
    h('div', { class:'tbl' }, h('table', null, h('tbody', null, list.map(a => h('tr', null, h('td', null, h('strong', null, a.name), h('div', { class:'muted' }, a.description)),
      h('td', null, a.kind + ' ≥ ' + a.target, Object.keys(a.params || {}).length ? h('div', { class:'muted' }, JSON.stringify(a.params)) : null), h('td', null, a.active ? h('span', { class:'pill ok' }, 'aktiv') : h('span', { class:'pill' }, 'aus')),
      h('td', null, h('button', { type:'button', class:'btn small ghost', onclick:() => achForm(a) }, 'Bearbeiten')))))))));
}
function achForm(a){
  const f = {}, msg = msgEl(); const inp = (k, l, v, t) => { f[k] = h('input', { type:t || 'text', value:v == null ? '' : String(v), 'aria-label':l }); return h('label', null, l, f[k]); };
  f.icon = h('select', { 'aria-label':'Symbol' }, ICONS.map(i => h('option', { value:i, selected: i === a.icon || null }, i)));
  f.kind = h('select', { 'aria-label':'Bedingung' }, KINDS.map(([k, l]) => h('option', { value:k, selected: k === a.kind || null }, l)));
  f.params = h('input', { value: JSON.stringify(a.params || {}), 'aria-label':'Filter' }); f.active = h('input', { type:'checkbox' }); f.active.checked = a.active !== false;
  const box = h('div', { class:'card' }, h('h2', null, a.code ? 'Erfolg bearbeiten' : 'Neuer Erfolg'),
    h('div', { class:'grid2' }, inp('code', 'Kürzel (klein, z. B. kebab-king)', a.code), inp('name', 'Name', a.name), inp('description', 'Freischaltbedingung (Text)', a.description), h('label', null, 'Symbol', f.icon),
      h('label', null, 'Bedingung', f.kind), h('label', null, 'Filter als JSON, z. B. {"cat":"d"} oder {"ort":"Kiel"}', f.params), inp('target', 'Ziel (Anzahl)', a.target, 'number'), inp('xp', 'Bonus-XP beim Freischalten', a.xp || 0, 'number'), inp('sort', 'Reihenfolge', a.sort, 'number'),
      h('label', { style:'flex-direction:row;align-items:center' }, f.active, ' aktiv')),
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(msg, () => api('admin_save_achievement', { p: { code:f.code.value.trim(), name:f.name.value.trim(), description:f.description.value.trim(), icon:f.icon.value, kind:f.kind.value,
      params: JSON.parse(f.params.value || '{}'), target:+f.target.value, xp:+f.xp.value, sort:+f.sort.value, active:f.active.checked } })) }, 'Speichern'),
      a.code ? h('button', { type:'button', class:'btn ghost', onclick:() => confirm('Erfolg löschen? Freigeschaltete Abzeichen verschwinden dann auch.') && run(msg, () => api('admin_delete_achievement', { p_code:a.code }), 'Gelöscht.') }, 'Löschen') : null), msg);
  pane.insertBefore(box, pane.firstChild); box.scrollIntoView({ behavior:'smooth' });
}

// ---------- Quests ----------
async function quests(){
  const s = await ST.getSession();
  const list = await (await fetch(ST.url + '/rest/v1/quests?select=*&order=created_at.desc', { headers:{ apikey:ST.key, Authorization:'Bearer ' + s.access_token } })).json();
  pane.append(h('div', { class:'card' }, h('h2', null, 'Quests'),
    h('button', { type:'button', class:'btn', onclick:() => questForm({ title:'', description:'', kind:'shops', params:{}, target:3, xp:300, period:'week', published:false }) }, '+ Neue Quest'),
    h('div', { class:'tbl' }, h('table', null, h('tbody', null, list.map(q => h('tr', null, h('td', null, h('strong', null, q.title), h('div', { class:'muted' }, q.description)),
      h('td', null, { week:'jede Woche', month:'jeden Monat', none:'einmalig' }[q.period], h('div', { class:'muted' }, dt(q.starts_at) + (q.ends_at ? ' bis ' + dt(q.ends_at) : ''))),
      h('td', null, '+' + q.xp + ' XP'), h('td', null, q.published ? h('span', { class:'pill ok' }, 'veröffentlicht') : h('span', { class:'pill' }, 'Entwurf')),
      h('td', null, h('button', { type:'button', class:'btn small ghost', onclick:() => questForm(q) }, 'Bearbeiten')))))))));
}
function questForm(q){
  const f = {}, msg = msgEl(); const inp = (k, l, v, t) => { f[k] = h('input', { type:t || 'text', value:v == null ? '' : String(v), 'aria-label':l }); return h('label', null, l, f[k]); };
  const loc = v => v ? new Date(new Date(v).getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16) : '';
  f.kind = h('select', { 'aria-label':'Aufgabe' }, KINDS.filter(k => k[0] !== 'quest' && k[0] !== 'level').map(([k, l]) => h('option', { value:k, selected: k === q.kind || null }, l)));
  f.period = h('select', { 'aria-label':'Wiederholung' }, [['week', 'Jede Woche neu (Mo–So)'], ['month', 'Jeden Monat neu'], ['none', 'Einmalig im Zeitraum']].map(([k, l]) => h('option', { value:k, selected: k === q.period || null }, l)));
  f.params = h('input', { value: JSON.stringify(q.params || {}), 'aria-label':'Filter' }); f.published = h('input', { type:'checkbox' }); f.published.checked = !!q.published;
  const box = h('div', { class:'card' }, h('h2', null, q.id ? 'Quest bearbeiten' : 'Neue Quest'),
    h('div', { class:'grid2' }, inp('title', 'Titel', q.title), inp('description', 'Beschreibung', q.description), h('label', null, 'Aufgabe', f.kind), h('label', null, 'Filter als JSON, z. B. {"cat":"d"}', f.params),
      inp('target', 'Ziel (Anzahl)', q.target, 'number'), inp('xp', 'Belohnung (XP)', q.xp, 'number'), inp('badge_code', 'Abzeichen-Kürzel (optional, z. B. monthly-boss)', q.badge_code), h('label', null, 'Wiederholung', f.period),
      inp('starts_at', 'Start', loc(q.starts_at), 'datetime-local'), inp('ends_at', 'Ende (optional)', loc(q.ends_at), 'datetime-local'), h('label', { style:'flex-direction:row;align-items:center' }, f.published, ' veröffentlicht')),
    h('p', { class:'muted' }, 'Es zählen nur Bewertungen, die im Zeitraum der Quest neu abgegeben werden.'),
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(msg, () => api('admin_save_quest', { p: { id:q.id || '', title:f.title.value.trim(), description:f.description.value.trim(), kind:f.kind.value,
      params:JSON.parse(f.params.value || '{}'), target:+f.target.value, xp:+f.xp.value, badge_code:f.badge_code.value.trim(), period:f.period.value,
      starts_at:f.starts_at.value ? new Date(f.starts_at.value).toISOString() : '', ends_at:f.ends_at.value ? new Date(f.ends_at.value).toISOString() : '', published:f.published.checked } })) }, 'Speichern'),
      q.id ? h('button', { type:'button', class:'btn ghost', onclick:() => confirm('Quest löschen?') && run(msg, () => api('admin_delete_quest', { p_id:q.id }), 'Gelöscht.') }, 'Löschen') : null), msg);
  pane.insertBefore(box, pane.firstChild); box.scrollIntoView({ behavior:'smooth' });
}

// ---------- Einstellungen ----------
async function settings(){
  const s = await ST.getSession(); const hd = { headers:{ apikey:ST.key, Authorization:'Bearer ' + s.access_token } };
  const rows = await (await fetch(ST.url + '/rest/v1/rpg_settings?select=key,value', hd)).json();
  const levels = await (await fetch(ST.url + '/rest/v1/rpg_levels?select=*&order=level', hd)).json();
  const S = Object.fromEntries(rows.map(r => [r.key, r.value]));
  const numForm = (key, title, hint, labels) => { const f = {}, msg = msgEl(), v = S[key] || {};
    return h('div', { class:'card' }, h('h2', null, title), hint ? h('p', { class:'muted' }, hint) : null,
      h('div', { class:'grid2' }, labels.map(([k, l]) => { f[k] = h('input', { type: typeof v[k] === 'string' ? 'text' : 'number', value: v[k] == null ? '' : String(v[k]), 'aria-label':l }); return h('label', null, l, f[k]); })),
      h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(msg, () => { const nv = Object.assign({}, v); labels.forEach(([k]) => { nv[k] = f[k].type === 'number' ? +f[k].value : f[k].value.trim(); }); return api('admin_set_setting', { p_key:key, p_value:nv }); }) }, 'Speichern')), msg); };
  pane.append(numForm('xp', 'Erfahrungspunkte', 'XP hängen nie von der Höhe einer Bewertung ab. Jede Aktion gibt es pro Laden und Kategorie nur einmal.',
    [['rate', 'Gericht bewerten'], ['add_shop', 'Neuer Laden (nach Freischaltung)'], ['first_rater', 'Erste Bewertung eines Ladens'], ['photo', 'Eigenes Essensfoto'], ['new_city', 'Erste Bewertung in neuer Stadt'], ['new_category', 'Erste Bewertung neuer Kategorie'], ['ten_shops', '10 verschiedene Läden']]));
  const g = S.gastro || {}, gmsg = msgEl(), ranksTa = h('textarea', { 'aria-label':'Ränge' }, (g.ranks || []).map(r => r.min + ';' + r.name).join('\n'));
  const gf = { provisional_min:h('input', { type:'number', value:g.provisional_min }), leaderboard_min:h('input', { type:'number', value:g.leaderboard_min }), provisional_cap:h('input', { value:g.provisional_cap }) };
  pane.append(h('div', { class:'card' }, h('h2', null, 'Gastro-Ränge'),
    h('div', { class:'grid2' }, h('label', null, 'Ab so vielen Bewertungen gilt der Rang (vorher „vorläufig“)', gf.provisional_min), h('label', null, 'Ab so vielen Bewertungen in die Bestenliste', gf.leaderboard_min),
      h('label', null, 'Höchster vorläufiger Rang', gf.provisional_cap)),
    h('label', { style:'margin-top:10px' }, 'Ränge (eine Zeile pro Rang: Mindestnote;Name, von oben nach unten)', ranksTa),
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(gmsg, () => api('admin_set_setting', { p_key:'gastro', p_value:{
      provisional_min:+gf.provisional_min.value, leaderboard_min:+gf.leaderboard_min.value, provisional_cap:gf.provisional_cap.value.trim(),
      ranks: ranksTa.value.split('\n').map(l => l.split(';')).filter(x => x.length === 2).map(([m, n]) => ({ min:parseFloat(m.replace(',', '.')), name:n.trim() })).sort((a, b) => b.min - a.min) } })) }, 'Speichern')), gmsg));
  pane.append(numForm('limits', 'Schutz vor Missbrauch', 'Grenzen pro Konto und pro Netzwerk (anonymer IP-Hash). Wer darüber liegt, muss warten.',
    [['ratings_per_hour', 'Bewertungen pro Stunde (Konto)'], ['ratings_per_day', 'Bewertungen pro Tag (Konto)'], ['ip_ratings_per_day', 'Bewertungen pro Tag (Netzwerk)'], ['suggestions_per_day', 'Ladenvorschläge pro Tag'], ['reports_per_day', 'Meldungen pro Tag']]));
  const lands = S.lands || [], lmsg = msgEl(), lbox = h('div', { class:'row' }, lands.map(l => { const c = h('input', { type:'checkbox', 'data-c':l.code }); c.checked = !!l.enabled; return h('label', { style:'flex-direction:row;align-items:center;gap:6px;min-width:200px' }, c, l.name); }));
  pane.append(h('div', { class:'card' }, h('h2', null, 'Bundesländer'), h('p', { class:'muted' }, 'Freigeschaltete Bundesländer erscheinen in den Filtern der Bestenlisten. Läden aus einem neuen Bundesland legst du unter „Läden“ an (Bundesland-Kürzel setzen).'), lbox,
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(lmsg, () => api('admin_set_setting', { p_key:'lands', p_value: lands.map(l => Object.assign({}, l, { enabled: lbox.querySelector('[data-c="' + l.code + '"]').checked })) })) }, 'Speichern')), lmsg));
  const lvTa = h('textarea', { style:'min-height:240px', 'aria-label':'Level' }, levels.map(l => l.level + ';' + l.xp + ';' + l.title).join('\n')), lvmsg = msgEl();
  pane.append(h('div', { class:'card' }, h('h2', null, 'Levelgrenzen'), h('p', { class:'muted' }, 'Eine Zeile pro Level: Level;benötigte Gesamt-XP;Rang. Die XP müssen von Level zu Level steigen.'), lvTa,
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(lvmsg, () => api('admin_set_levels', { p_levels: lvTa.value.split('\n').map(l => l.split(';')).filter(x => x.length === 3).map(([a, b, c]) => [parseInt(a, 10), parseInt(b, 10), c.trim()]) })) }, 'Speichern')), lvmsg));
  const bw = h('textarea', { 'aria-label':'Gesperrte Wörter' }, (S.blocked_words || []).join('\n')), bmsg = msgEl();
  pane.append(h('div', { class:'card' }, h('h2', null, 'Wortfilter'), h('p', { class:'muted' }, 'Ein Wort pro Zeile. Kommentare und Namen mit diesen Wörtern werden abgelehnt. Links sind in Kommentaren immer gesperrt.'), bw,
    h('div', { class:'row', style:'margin-top:12px' }, h('button', { type:'button', class:'btn', onclick:() => run(bmsg, () => api('admin_set_setting', { p_key:'blocked_words', p_value: bw.value.split('\n').map(x => x.trim().toLowerCase()).filter(Boolean) })) }, 'Speichern')), bmsg));
}

start();
})();
