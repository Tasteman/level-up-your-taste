// Level up YOUR Taste – Food-RPG-Erweiterung der Street-Food-Map
// Profile, XP, Level, Erfolge, Quests, Gastro-Ränge, Bestenlisten, Filter,
// My Taste Map, Official Taste Missions, QR-Aufsteller und Meldefunktion.
// Die Karte funktioniert auch ohne diese Datei; alles hier ist ein Zusatz.
(function(){
'use strict';
const S = window.SFM, STORE = window.levelupStore && window.levelupStore._;
if(!S) return;
const $ = id => document.getElementById(id);
const fmt = n => Number(n||0).toLocaleString('de-DE');
const f1 = n => Number(n).toFixed(1).replace('.', ',');
const LS = { get(k, d){ try{ const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }catch(e){ return d; } },
             set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };
const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

// kleines DOM-Hilfsmittel: h('div', {class:'x', onclick:fn}, 'Text', kind, ...)
function h(tag, props, ...kids){
  const e = document.createElement(tag);
  if(props) for(const k in props){ const v = props[k]; if(v == null || v === false) continue;
    if(k === 'class') e.className = v; else if(k === 'text') e.textContent = v; else if(k === 'html') e.innerHTML = v;
    else if(k.startsWith('on')) e.addEventListener(k.slice(2), v); else if(k === 'style' && typeof v === 'object') Object.assign(e.style, v);
    else e.setAttribute(k, v === true ? '' : v); }
  kids.flat().forEach(c => { if(c == null || c === false) return; e.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c); });
  return e;
}

// ---------- Standardwerte (gelten, bis die Datenbank-Einstellungen geladen sind) ----------
const DEF = {
  xp: { rate:50, add_shop:100, first_rater:100, photo:25, new_city:150, new_category:100, ten_shops:250 },
  gastro: { provisional_min:5, leaderboard_min:25, provisional_cap:'Gold',
    ranks:[{min:9.5,name:'Legendary Boss'},{min:9,name:'Diamond'},{min:8,name:'Platinum'},{min:7,name:'Gold'},{min:6,name:'Silber'},{min:5,name:'Bronze'},{min:0,name:'Newcomer'}] },
  lands: [{code:'SH',name:'Schleswig-Holstein',enabled:true}],
  levels: null, achievements: []
};
let CFG = Object.assign({}, DEF), ONLINE = false, ME = null, QUESTS = [], PUBLIC_SHOPS = [];

// ---------- Server ----------
function jwt(tok){ try{ return JSON.parse(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))); }catch(e){ return {}; } }
async function fetchJSON(path, opt, token){
  const s = token ? null : await STORE.getSession();
  const r = await fetch(STORE.url + path, Object.assign({}, opt, { headers: Object.assign({ apikey: STORE.key, 'Content-Type':'application/json',
    Authorization: 'Bearer ' + (token || s.access_token) }, (opt && opt.headers) || {}) }));
  let j = null; try{ j = await r.json(); }catch(e){}
  if(!r.ok){ const err = new Error((j && (j.message || j.msg || j.error_description)) || ('http ' + r.status)); err.code = j && (j.error_code || j.code); err.status = r.status; throw err; }
  return j;
}
const rpc = (name, args) => fetchJSON('/rest/v1/rpc/' + name, { method:'POST', body: JSON.stringify(args || {}) });
async function session(){ return STORE.getSession(); }
async function isAnon(){ const s = await session(); return jwt(s.access_token).is_anonymous !== false; }

const ERR = {
  'rpg:rate_limit':'Du warst gerade sehr fleißig. Bitte versuch es später noch einmal.',
  'rpg:text':'Bitte ohne Beleidigungen und ohne Links.',
  'rpg:invalid':'Da stimmt etwas mit den Angaben nicht. Bitte prüf sie noch einmal.',
  'rpg:banned':'Dieses Konto ist gesperrt. Schreib uns, falls das ein Irrtum ist.',
  'rpg:username_taken':'Dieser Name ist schon vergeben.',
  'rpg:username_invalid':'Der Name darf 3 bis 20 Zeichen haben: Buchstaben, Zahlen, Leerzeichen, Punkt, Minus oder Unterstrich.',
  'rpg:username_blocked':'Dieser Name ist leider nicht erlaubt. Bitte nimm einen anderen.',
  'rpg:privacy':'Bitte bestätige kurz die Datenschutzerklärung.',
  'rpg:not_registered':'Bitte melde dich zuerst an.',
  'rpg:not_signed_in':'Bitte lade die Seite neu.'
};
const errText = e => { const m = String(e && e.message || ''); for(const k in ERR) if(m.includes(k)) return ERR[k]; return null; };
window.SFM_ERR = errText;

// ---------- Gastro-Ränge ----------
const RANK_STYLE = {
  'Unentdeckt':{c:'unentdeckt', i:'❔'}, 'Newcomer':{c:'newcomer', i:'🌱'}, 'Bronze':{c:'bronze', i:'🥉'}, 'Silber':{c:'silber', i:'🥈'},
  'Gold':{c:'gold', i:'🥇'}, 'Platinum':{c:'platinum', i:'💠'}, 'Diamond':{c:'diamond', i:'💎'}, 'Legendary Boss':{c:'legendary', i:'👑'}
};
function rankOf(total, n){
  const G = CFG.gastro || DEF.gastro, ranks = G.ranks || DEF.gastro.ranks;
  if(!n) return { name:'Unentdeckt', n:0, provisional:false };
  let i = ranks.findIndex(r => total >= r.min); if(i < 0) i = ranks.length - 1;
  const provisional = n < (G.provisional_min || 5);
  if(provisional){ const cap = ranks.findIndex(r => r.name === G.provisional_cap); if(cap >= 0 && i < cap) i = cap; }
  return { name: ranks[i].name, n, total, provisional, board: n >= (G.leaderboard_min || 25) };
}
function shopRank(id, cat){ const a = S.agg(id, cat); return a ? rankOf(a.total, a.n) : rankOf(0, 0); }
function rankChip(r, label){
  const st = RANK_STYLE[r.name] || RANK_STYLE.Newcomer;
  return h('span', { class:'rk rk-' + st.c, title: r.provisional ? 'Vorläufiger Rang: unter ' + (CFG.gastro.provisional_min||5) + ' Bewertungen' : null },
    h('b', null, st.i + ' ' + r.name), label ? ' · ' + label : '',
    ' · ' + (r.n === 1 ? '1 Bewertung' : fmt(r.n) + ' Bewertungen'), r.provisional ? h('i', null, ' vorläufig') : '');
}

// ---------- Abzeichen- und Avatar-Grafiken ----------
const GLYPH = {
  bite:'<path d="M8 3v7a2 2 0 0 0 4 0V3M10 10v11M17 3c-2.5 2-2.5 7 0 9v9"/>',
  flag:'<path d="M6 21V3M6 4h11l-2.5 4L17 12H6"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  doener:'<path d="M6 4h12l-2.5 16h-7z"/><path d="M7.5 9h9M8 13h8"/>',
  doener2:'<path d="M6 4h12l-2.5 16h-7z"/><path d="M7.5 9h9M8 13h8"/>',
  doener3:'<path d="M6 4h12l-2.5 16h-7z"/><path d="M7.5 9h9M8 13h8M12 1v2"/>',
  burger:'<path d="M4 10a8 6 0 0 1 16 0z"/><path d="M3 13.5h18"/><path d="M5 17h14a2 2 0 0 1-2 3H7a2 2 0 0 1-2-3z"/>',
  pizza:'<path d="M12 3l9 17H3z"/><circle cx="12" cy="11" r="1.2"/><circle cx="9" cy="16" r="1.2"/><circle cx="15" cy="16" r="1.2"/>',
  anchor:'<circle cx="12" cy="5" r="2"/><path d="M12 7v14M8 10h8M5 14a7 7 0 0 0 14 0"/>',
  map:'<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  gem:'<path d="M6 4h12l4 5-10 12L2 9z"/><path d="M2 9h20M12 21L8 9l4-5 4 5z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  crown:'<path d="M3 18h18M4 17L3 7l5 4 4-6 4 6 5-4-1 10z"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  fire:'<path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-10 3 2 4 4 4 6 1-1 2-2 2-3 2 2 2 4 2 7 0 3-2 6-6 6z"/>'
};
function tierOf(a){ if(a.kind === 'quest') return 'quest'; const t = +a.target || 1; return t >= 100 ? 'legend' : t >= 50 ? 'gold' : t >= 10 ? 'silver' : 'bronze'; }
function badgeSVG(icon, tier, size){
  const id = 'g' + Math.random().toString(36).slice(2, 8);
  const T = { bronze:['#f0b27a','#a0522d','#5a2d12'], silver:['#f4f6f8','#a9b3bc','#4c565f'], gold:['#ffe08a','#f2a51a','#7a4a00'],
              legend:['#ffd27a','#ff5a1f','#5c0f00'], quest:['#e3c8ff','#8a4dff','#2c0f5c'] }[tier] || ['#ffe08a','#f2a51a','#7a4a00'];
  return '<svg viewBox="0 0 100 110" width="' + (size||64) + '" height="' + Math.round((size||64)*1.1) + '" aria-hidden="true">' +
    '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + T[0] + '"/><stop offset=".55" stop-color="' + T[1] + '"/><stop offset="1" stop-color="' + T[2] + '"/></linearGradient>' +
    '<radialGradient id="' + id + 'b" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0b0b0b"/></radialGradient></defs>' +
    '<path d="M50 4 92 19v33c0 27-18 46-42 54C26 98 8 79 8 52V19z" fill="url(#' + id + ')"/>' +
    '<path d="M50 14 83 26v26c0 21-14 37-33 44-19-7-33-23-33-44V26z" fill="url(#' + id + 'b)"/>' +
    '<g transform="translate(26 28) scale(2)" fill="none" stroke="url(#' + id + ')" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (GLYPH[icon] || GLYPH.shield) + '</g>' +
    (tier === 'legend' ? '<path d="M50 4 92 19v33c0 27-18 46-42 54C26 98 8 79 8 52V19z" fill="none" stroke="#ffd27a" stroke-width="2" opacity=".7"/>' : '') + '</svg>';
}
const AVATARS = { knight:'⚔️', ninja:'🥷', wizard:'🧙', chef:'👨‍🍳', viking:'🪓', robot:'🤖', dragon:'🐉', wolf:'🐺', lion:'🦁', fox:'🦊', skull:'💀', crown:'👑' };
// Neue Comic-Avatare (Bilder in img/avatare). Die alten Emoji-Avatare oben bleiben für bestehende Profile gültig.
const AV_IMG = [['doenerman','DönerMan'], ['burgerman','BurgerMan'], ['pizzaman','PizzaMan'], ['shawarmaman','ShawarmaMan'], ['chickenman','ChickenMan'],
  ['curryman','CurryMan'], ['sushiman','SushiMan'], ['breadman','BreadMan'], ['alman','Alman'], ['tasteman','TasteMan']];
const AV_NAME = Object.fromEntries(AV_IMG);
const AV_DEFAULT = 'doenerman';
function avatarEl(key, big){
  if(AV_NAME[key]) return h('span', { class:'av img' + (big ? ' big' : ''), 'aria-hidden':'true' }, h('img', { src:'img/avatare/' + key + '.webp', alt:'', loading:'lazy', decoding:'async' }));
  return h('span', { class:'av' + (big ? ' big' : ''), 'aria-hidden':'true' }, AVATARS[key] || AVATARS.knight);
}
function avatarPicker(start, onPick){
  let cur = AV_NAME[start] ? start : AV_DEFAULT;
  const box = h('div', { class:'rpg-avpick', role:'radiogroup', 'aria-label':'Avatar' }, AV_IMG.map(([k, name]) => {
    const b = h('button', { type:'button', role:'radio', 'aria-checked':String(k === cur), 'aria-label':name, title:name, onclick:() => { cur = k; [...box.children].forEach(c => c.setAttribute('aria-checked', String(c === b))); if(onPick) onPick(k); } },
      h('img', { src:'img/avatare/' + k + '.webp', alt:'', loading:'lazy', decoding:'async' }), h('span', null, name));
    return b; }));
  box.value = () => cur;
  return box;
}

// ---------- Level-Trophäen ----------
// Level 1–5: Pommes (Bronze bis Diamant), Level 6–10: Döner-Box, Level 11–15: Döner. Ab Level 15 bleibt der Diamant-Döner.
const TROPHY_TIERS = ['Bronze', 'Silber', 'Gold', 'Platin', 'Diamant'], TROPHY_SETS = ['Pommes', 'Döner-Box', 'Döner'], TROPHY_MAX = 15;
function trophyOf(level){
  const n = Math.min(TROPHY_MAX, Math.max(1, parseInt(level, 10) || 1));
  return { n, src:'img/trophaen/level-' + String(n).padStart(2, '0') + '.webp', name: TROPHY_SETS[Math.floor((n - 1) / 5)] + ' ' + TROPHY_TIERS[(n - 1) % 5] };
}
function trophyEl(level, size, cls){
  const t = trophyOf(level);
  return h('img', { class:'rpg-trophy' + (cls ? ' ' + cls : ''), src:t.src, alt:'Trophäe ' + t.name, title:'Trophäe: ' + t.name, width:String(size), height:String(size), decoding:'async' });
}
function trophyGallery(level){
  const lv = parseInt(level, 10) || 1, L = CFG.levels || [];
  const xpFor = n => { const r = L.find(l => l[0] === n); return r ? r[1] : null; };
  return h('div', null,
    h('p', { class:'muted', style:{ margin:'2px 0 12px', fontSize:'14px' } }, 'Mit jedem Level bekommst du eine neue Trophäe: erst Pommes, dann die Döner-Box, dann den Döner. Jeweils von Bronze bis Diamant.'),
    TROPHY_SETS.map((set, si) => h('div', { class:'rpg-trow' }, h('div', { class:'eyebrow', style:{ color:'var(--mute)', margin:'6px 0 8px' } }, set),
      h('div', { class:'rpg-trophies' }, TROPHY_TIERS.map((tier, ti) => {
        const n = si * 5 + ti + 1, on = lv >= n, xp = xpFor(n);
        return h('div', { class:'rpg-tcard' + (on ? '' : ' locked') + (n === Math.min(lv, TROPHY_MAX) ? ' cur' : ''), title: on ? 'Freigeschaltet' : 'Ab Level ' + n },
          trophyEl(n, 96), h('b', null, 'Level ' + n), h('small', null, on ? tier : (xp != null ? 'ab ' + fmt(xp) + ' XP' : 'gesperrt')));
      })))));
}

// ---------- Level ----------
function levelInfo(xp){
  const L = CFG.levels; if(!L || !L.length) return null;
  let cur = L[0]; for(const l of L){ if(l[1] <= xp) cur = l; else break; }
  const next = L.find(l => l[1] > xp) || null;
  return { level:cur[0], title:cur[2], cur_xp:cur[1], next_level:next && next[0], next_xp:next && next[1] };
}
function xpBar(xp, li, cls){
  const pct = li && li.next_xp ? Math.max(2, Math.min(100, (xp - li.cur_xp) / (li.next_xp - li.cur_xp) * 100)) : 100;
  const bar = h('div', { class:'rpg-xp ' + (cls||'') }, h('i', { style:{ width:'0%' } }));
  requestAnimationFrame(() => requestAnimationFrame(() => { bar.firstChild.style.width = pct.toFixed(1) + '%'; }));
  return bar;
}

// ---------- Sound (standardmäßig aus) ----------
let actx = null;
function sound(kind){
  if(!LS.get('levelup_sound', false)) return;
  try{
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = kind === 'level' ? [523, 659, 784, 1047, 1319] : kind === 'badge' ? [784, 988, 1319] : [880, 1175];
    notes.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = 'square'; o.frequency.value = f;
      const t = actx.currentTime + i * 0.09; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.08, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + 0.18); });
  }catch(e){}
}

// ---------- Hinweise (Toasts) ----------
const toastBox = h('div', { class:'rpg-toasts', 'aria-live':'polite' }); document.body.appendChild(toastBox);
function toast(content, ms){
  const t = h('div', { class:'rpg-toast' }, content, h('button', { type:'button', class:'x', 'aria-label':'Schließen', onclick:() => t.remove() }, '✕'));
  toastBox.appendChild(t); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, ms || 6000);
  return t;
}

// ---------- LEVEL UP! ----------
function levelUp(level, title){
  sound('level');
  const parts = reduceMotion ? [] : Array.from({ length: 28 }, (_, i) => h('i', { style:{ '--a': (i * 360 / 28) + 'deg', '--d': (0.6 + Math.random() * 0.6) + 's', '--r': (90 + Math.random() * 120) + 'px' } }));
  const ov = h('div', { class:'lvlup', role:'alertdialog', 'aria-label':'Level up! Du bist jetzt Level ' + level },
    h('div', { class:'lvlup-rays' }), h('div', { class:'lvlup-sparks' }, parts),
    h('div', { class:'lvlup-box' }, trophyEl(level, 180, 'lvlup-tr'), h('div', { class:'lvlup-t' }, 'LEVEL UP!'), h('div', { class:'lvlup-n' }, 'LEVEL ', h('b', null, String(level))),
      h('div', { class:'lvlup-r' }, title || ''), level <= TROPHY_MAX ? h('div', { class:'lvlup-new' }, 'Neue Trophäe: ' + trophyOf(level).name) : null, h('button', { type:'button', class:'btn', onclick:() => close() }, 'Weiter')));
  const close = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 300); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if(e.key === 'Escape' || e.key === 'Enter') close(); };
  ov.addEventListener('click', e => { if(e.target === ov) close(); });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(ov); ov.querySelector('button').focus({ preventScroll:true });
  setTimeout(close, 4200);
}

// ---------- Dialoge ----------
function sheet(title, build, opts){
  const box = h('div', { class:'card rpg-sheet-card' });
  const dlg = h('div', { class:'dialog open rpg-sheet', role:'dialog', 'aria-modal':'true', 'aria-label':title }, box);
  const close = () => { dlg.remove(); document.removeEventListener('keydown', onKey); if(last && last.focus) last.focus(); };
  const onKey = e => { if(e.key === 'Escape') close(); };
  const last = document.activeElement;
  box.appendChild(h('div', { class:'sp' }, h('div', null, h('div', { class:'eyebrow' }, (opts && opts.eyebrow) || 'Level up YOUR Taste'), h('h2', { style:{ marginTop:'6px', fontSize:'26px' } }, title)),
    h('button', { type:'button', class:'btn ghost', 'aria-label':'Schließen', onclick:close }, '✕')));
  const body = h('div', { class:'rpg-body' }); box.appendChild(body);
  dlg.addEventListener('click', e => { if(e.target === dlg) close(); });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(dlg);
  build(body, close);
  const f = box.querySelector('input,button.btn:not(.ghost)'); if(f) f.focus({ preventScroll:true });
  return { close, body };
}

// ---------- Konto ----------
async function restAs(token, method, path, body){
  const r = await fetch(STORE.url + '/rest/v1/' + path, { method, headers:{ apikey:STORE.key, Authorization:'Bearer ' + token, 'Content-Type':'application/json',
    Prefer: method === 'POST' ? 'resolution=merge-duplicates,return=minimal' : '' }, body: body ? JSON.stringify(body) : undefined });
  if(!r.ok) throw new Error('rest ' + r.status);
  return method === 'GET' ? r.json() : null;
}
// gleiche Regel wie in der Datenbank: 3 bis 20 Zeichen, Leerzeichen nur zwischen Wörtern
const NAME_RE = /^[A-Za-z0-9ÄÖÜäöüß_.-](?:[A-Za-z0-9ÄÖÜäöüß_. -]{1,18})[A-Za-z0-9ÄÖÜäöüß_.-]$/;
function nameProblem(n){
  n = String(n || '').trim().replace(/\s+/g, ' ');
  if(!NAME_RE.test(n)) return 'rpg:username_invalid';
  if(/admin|tasteman|levelup|moderator/i.test(n.replace(/[\s_.-]/g, ''))) return 'rpg:username_blocked';
  return null;
}
async function register(email, password, username, avatar){
  username = String(username || '').trim().replace(/\s+/g, ' ');
  const bad = nameProblem(username); if(bad) throw new Error(bad);
  const free = await rpc('rpg_username_free', { p_username: username });
  if(!free) throw new Error('rpg:username_taken');
  const s = await session();
  try{
    await fetchJSON('/auth/v1/user', { method:'PUT', body: JSON.stringify({ email, password, data:{ privacy_accepted_at: new Date().toISOString(), privacy_version: '2026-12' } }) }, s.access_token);
  }catch(e){
    if(e.code === 'email_exists' || /already/i.test(e.message)) { const x = new Error('Diese E-Mail hat schon ein Konto. Melde dich einfach an.'); x.exists = true; throw x; }
    if(e.code === 'weak_password' || /password/i.test(e.message)) throw new Error('Das Passwort ist zu schwach. Nimm mindestens 8 Zeichen.');
    throw e;
  }
  const ns = STORE.fromAuth(await STORE.authPost('token?grant_type=refresh_token', { refresh_token: s.refresh_token }));
  STORE.saveSession(ns);
  LS.set('levelup_pending_profile', { username, avatar });
  if(jwt(ns.access_token).is_anonymous !== false) return 'confirm';
  await rpc('rpg_save_profile', { p_username: username, p_avatar: avatar });
  LS.set('levelup_pending_profile', null);
  return 'ok';
}
async function login(email, password){
  const old = await session(); const oldAnon = jwt(old.access_token).is_anonymous !== false;
  let oldShops = null;
  if(oldAnon){ try{ const rows = await restAs(old.access_token, 'GET', 'docs?select=data&collection=eq.ratings&id=eq.' + old.uid); oldShops = rows[0] && rows[0].data && rows[0].data.shops; }catch(e){} }
  let j;
  try{ j = await STORE.authPost('token?grant_type=password', { email, password }); }
  catch(e){ throw new Error('E-Mail oder Passwort stimmt nicht.'); }
  const ns = STORE.fromAuth(j); STORE.saveSession(ns);
  // Bewertungen, die auf diesem Gerät ohne Konto abgegeben wurden, ins Konto übernehmen
  if(oldShops && Object.keys(oldShops).length && ns.uid !== old.uid){
    try{
      const rows = await restAs(ns.access_token, 'GET', 'docs?select=data&collection=eq.ratings&id=eq.' + ns.uid);
      const mine = (rows[0] && rows[0].data && rows[0].data.shops) || {};
      const merged = Object.assign({}, oldShops, mine);
      if(Object.keys(merged).length > Object.keys(mine).length){
        await restAs(ns.access_token, 'POST', 'docs?on_conflict=collection,id', { collection:'ratings', id:ns.uid, data:{ shops:merged } });
        await restAs(old.access_token, 'POST', 'docs?on_conflict=collection,id', { collection:'ratings', id:old.uid, data:{ shops:{} } });
      }
    }catch(e){ LS.set('levelup_merge_failed', true); }
  }
  location.reload();
}
async function logout(){
  try{ const s = STORE.loadSession(); if(s) await fetch(STORE.url + '/auth/v1/logout', { method:'POST', headers:{ apikey:STORE.key, Authorization:'Bearer ' + s.access_token } }); }catch(e){}
  try{ localStorage.removeItem('levelup_session_v1'); }catch(e){}
  LS.set('levelup_seen', null);
  location.reload();
}

function authForm(body, mode, close){
  body.textContent = '';
  const pend = ME && ME.xp ? ME.xp : 0;
  body.appendChild(h('div', { class:'rpg-seg', role:'tablist', 'aria-label':'Profil' },
    h('button', { type:'button', role:'tab', 'aria-selected':String(mode !== 'login'), onclick:() => mode === 'login' && authForm(body, 'register', close) }, 'Neues Profil'),
    h('button', { type:'button', role:'tab', 'aria-selected':String(mode === 'login'), onclick:() => mode !== 'login' && authForm(body, 'login', close) }, 'Anmelden')));
  if(mode === 'login') body.appendChild(h('p', { class:'muted', style:{ marginBottom:'6px' } }, 'Willkommen zurück! Melde dich mit deiner E-Mail und deinem Passwort an.'));
  if(mode !== 'login'){
    body.appendChild(h('div', { class:'rpg-benefits' },
      h('p', { class:'muted' }, 'Kostenlos und freiwillig. Bewerten geht weiterhin auch ohne Konto.'),
      h('ul', null, h('li', null, '⚡ Erfahrungspunkte und Level bis 99'), h('li', null, '🏅 Erfolge und Abzeichen sammeln'),
        h('li', null, '🗺️ Deine persönliche Entdeckerkarte'), h('li', null, '⚔️ Quests und Community-Ranglisten')),
      pend ? h('p', { class:'notice', style:{ marginTop:'10px' } }, '🔥 ' + fmt(pend) + ' XP aus deinen bisherigen Bewertungen auf diesem Gerät warten auf dich und werden gutgeschrieben.') : null));
  }
  const msg = h('p', { class:'muted', role:'status', style:{ minHeight:'20px' } });
  const email = h('input', { type:'email', id:'rpgMail', autocomplete:'email', required:true, maxlength:'120' });
  const pw = h('input', { type:'password', id:'rpgPw', autocomplete: mode === 'login' ? 'current-password' : 'new-password', required:true, minlength:'8', maxlength:'72' });
  const name = h('input', { type:'text', id:'rpgName', autocomplete:'nickname', maxlength:'20', placeholder:'z. B. TasteHunter' });
  let avatar = AV_DEFAULT;
  const avs = avatarPicker(avatar, k => { avatar = k; });
  const btn = h('button', { class:'btn', type:'submit' }, mode === 'login' ? 'Anmelden' : 'Profil anlegen');
  const consent = h('input', { type:'checkbox', id:'rpgPrivacy' });
  const consentRow = mode === 'login' ? null : h('label', { class:'rpg-consent', for:'rpgPrivacy' }, consent,
    h('span', null, 'Ich habe die ', h('a', { href:'../datenschutz/', target:'_blank', rel:'noopener' }, 'Datenschutzerklärung'), ' gelesen und bin damit einverstanden, dass mein Profil (Name, Avatar, Level, Erfolge) öffentlich angezeigt wird.'));
  const form = h('form', { class:'rpg-form', onsubmit: async e => {
    e.preventDefault(); if(btn.disabled) return; btn.disabled = true; msg.textContent = 'Einen Moment …';
    try{
      if(mode === 'login'){ await login(email.value.trim(), pw.value); return; }
      if(!consent.checked) throw new Error('rpg:privacy');
      const res = await register(email.value.trim(), pw.value, name.value.trim(), avatar);
      if(res === 'confirm'){ msg.textContent = 'Fast geschafft: Wir haben dir eine E-Mail geschickt. Tipp auf den Link darin, dann geht es hier weiter.'; return; }
      close(); await loadMe(true); openProfile();
    }catch(err){ msg.textContent = errText(err) || err.message || 'Das hat nicht geklappt.'; if(err.exists) setTimeout(() => authForm(body, 'login', close), 1600); }
    finally{ btn.disabled = false; }
  } },
    mode === 'login' ? null : h('div', null, h('label', { class:'lbl', for:'rpgName' }, 'Dein Name in der Community'), name,
      h('p', { class:'muted', style:{ fontSize:'13px', marginTop:'4px' } }, 'Öffentlich sichtbar. 3 bis 20 Zeichen, keine echten Namen nötig.')),
    mode === 'login' ? null : h('div', null, h('span', { class:'lbl' }, 'Avatar'), avs),
    h('div', null, h('label', { class:'lbl', for:'rpgMail' }, 'E-Mail'), email, mode === 'login' ? null : h('p', { class:'muted', style:{ fontSize:'13px', marginTop:'4px' } }, 'Nur zum Anmelden. Nie öffentlich.')),
    h('div', null, h('label', { class:'lbl', for:'rpgPw' }, 'Passwort'), pw,
      mode === 'login' ? null : h('p', { class:'muted', style:{ fontSize:'13px', marginTop:'4px' } }, 'Mindestens 8 Zeichen.')),
    consentRow,
    h('div', { class:'row' }, btn,
      mode === 'login' ? h('button', { type:'button', class:'linkbtn', onclick: async () => {
        if(!email.value.trim()){ msg.textContent = 'Gib oben deine E-Mail ein, dann schicken wir dir einen Link.'; return; }
        try{ await STORE.authPost('recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { email: email.value.trim() }); msg.textContent = 'Wenn es ein Konto gibt, ist ein Link zum Zurücksetzen unterwegs.'; }
        catch(e){ msg.textContent = 'Das hat gerade nicht geklappt. Versuch es später noch einmal.'; } } }, 'Passwort vergessen?') : null),
    msg,
    h('p', { class:'muted', style:{ fontSize:'13px' } }, mode === 'login' ? 'Noch kein Profil? ' : 'Schon ein Profil? ',
      h('button', { type:'button', class:'linkbtn', onclick:() => authForm(body, mode === 'login' ? 'register' : 'login', close) }, mode === 'login' ? 'Kostenlos anlegen' : 'Anmelden')),
    mode === 'login' ? h('p', { class:'muted', style:{ fontSize:'12px' } }, 'Es gilt unsere ', h('a', { href:'../datenschutz/', target:'_blank', rel:'noopener' }, 'Datenschutzerklärung'), '.') : null);
  if(mode !== 'login') name.required = true;
  body.appendChild(form);
}
function openAuth(mode){ sheet(mode === 'login' ? 'Anmelden' : 'Dein Profil', (b, close) => authForm(b, mode || 'register', close), { eyebrow:'Kostenloses Profil' }); }

function profileSetup(){
  const pend = LS.get('levelup_pending_profile', {}) || {};
  sheet('Profil fertigstellen', (body, close) => {
    let avatar = AV_NAME[pend.avatar] ? pend.avatar : AV_DEFAULT;
    const name = h('input', { type:'text', id:'rpgName2', maxlength:'20', value: pend.username || '' });
    const avs = avatarPicker(avatar, k => { avatar = k; });
    const msg = h('p', { class:'muted', role:'status' });
    body.appendChild(h('form', { class:'rpg-form', onsubmit: async e => { e.preventDefault();
      try{ await rpc('rpg_save_profile', { p_username: name.value.trim(), p_avatar: avatar }); LS.set('levelup_pending_profile', null); close(); await loadMe(true); openProfile(); }
      catch(err){ msg.textContent = errText(err) || 'Das hat nicht geklappt.'; } } },
      h('p', { class:'muted' }, 'Deine E-Mail ist bestätigt. Wähl noch deinen Namen und Avatar.'),
      h('div', null, h('label', { class:'lbl', for:'rpgName2' }, 'Dein Name in der Community'), name), h('div', null, h('span', { class:'lbl' }, 'Avatar'), avs),
      h('button', { class:'btn', type:'submit' }, 'Los geht’s'), msg));
  });
}
function passwordReset(){
  sheet('Neues Passwort', (body, close) => {
    const pw = h('input', { type:'password', id:'rpgPw3', minlength:'8', maxlength:'72', autocomplete:'new-password', required:true });
    const msg = h('p', { class:'muted', role:'status' });
    body.appendChild(h('form', { class:'rpg-form', onsubmit: async e => { e.preventDefault();
      try{ const s = await session(); await fetchJSON('/auth/v1/user', { method:'PUT', body: JSON.stringify({ password: pw.value }) }, s.access_token); msg.textContent = 'Gespeichert.'; setTimeout(close, 900); }
      catch(err){ msg.textContent = 'Das hat nicht geklappt. Nimm mindestens 8 Zeichen.'; } } },
      h('div', null, h('label', { class:'lbl', for:'rpgPw3' }, 'Neues Passwort'), pw), h('button', { class:'btn', type:'submit' }, 'Speichern'), msg));
  });
}

// ---------- Profil ----------
const EVT = {
  rate: e => 'Bewertung' + (e.meta && e.meta.shop ? ': ' + e.meta.shop : ''),
  first_rater: e => 'Erste Bewertung überhaupt' + (e.meta && e.meta.shop ? ': ' + e.meta.shop : ''),
  new_city: e => 'Neue Stadt entdeckt' + (e.meta && e.meta.ort ? ': ' + e.meta.ort : ''),
  new_category: e => 'Neue Kategorie' + (e.meta && S.CATS[e.meta.cat] ? ': ' + S.CATS[e.meta.cat].e + ' ' + S.CATS[e.meta.cat].n : ''),
  photo: () => 'Essensfoto', ten_shops: () => '10 verschiedene Läden entdeckt', add_shop: e => 'Laden freigeschaltet' + (e.meta && e.meta.shop ? ': ' + e.meta.shop : ''),
  quest: e => 'Quest geschafft' + (e.meta && e.meta.title ? ': ' + e.meta.title : ''), achievement: () => 'Erfolg freigeschaltet', admin: e => 'Bonus' + (e.meta && e.meta.note ? ': ' + e.meta.note : '')
};
const achByCode = code => (CFG.achievements || []).find(a => a.code === code);

function profileHeader(p){
  const li = p.level, wrap = h('div', { class:'rpg-head' });
  wrap.appendChild(avatarEl(p.avatar, true));
  wrap.appendChild(h('div', { class:'rpg-head-t' },
    h('div', { class:'eyebrow', style:{ color:'var(--mute)' } }, 'Level up YOUR Taste'),
    h('div', { class:'rpg-name' }, p.username),
    h('div', { class:'rpg-lvl' }, 'LEVEL ' + li.level + ' · ' + (li.title || '')),
    xpBar(p.xp, li),
    h('div', { class:'muted', style:{ fontSize:'14px', marginTop:'6px' } }, li.next_xp ? fmt(p.xp) + ' / ' + fmt(li.next_xp) + ' XP · Nächstes Level: ' + li.next_level : fmt(p.xp) + ' XP · Höchstes Level erreicht')));
  wrap.appendChild(h('div', { class:'rpg-head-tr' }, trophyEl(li.level, 104), h('small', null, trophyOf(li.level).name)));
  return wrap;
}
function statsRow(st){
  return h('div', { class:'rpg-stats' },
    [[st.shops, 'Food-Spots'], [st.cities, 'Städte'], [st.achievements, 'Erfolge'], [st.lands, 'Bundesländer'], [st.categories, 'Kategorien'], [st.first_rater, 'Erstentdeckungen']]
      .map(([v, l]) => h('div', null, h('b', null, fmt(v)), h('span', null, l))));
}
function achievementGrid(unlocked){
  const got = new Map((unlocked || []).map(a => [a.code, a.at]));
  const list = (CFG.achievements || []).slice().sort((a, b) => (got.has(b.code) - got.has(a.code)));
  return h('div', { class:'rpg-badges' }, list.map(a => {
    const on = got.has(a.code);
    return h('div', { class:'rpg-badge' + (on ? '' : ' locked'), title: a.description },
      h('div', { class:'rpg-badge-ic', html: badgeSVG(a.icon, tierOf(a), 72) }),
      h('b', null, a.name), h('small', null, on ? 'Freigeschaltet am ' + new Date(got.get(a.code)).toLocaleDateString('de-DE') : a.description));
  }));
}
function questList(qs, compact){
  if(!qs || !qs.length) return h('p', { class:'muted' }, 'Gerade laufen keine Quests. Schau bald wieder vorbei.');
  return h('div', { class:'rpg-quests' }, qs.map(q => {
    const pct = Math.min(100, q.progress / q.target * 100);
    const bar = h('div', { class:'rpg-xp' }, h('i', { style:{ width:'0%' } }));
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.firstChild.style.width = pct + '%'; }));
    const per = q.period === 'week' ? 'Weekly' : q.period === 'month' ? 'Monthly' : 'Event';
    return h('div', { class:'rpg-quest' + (q.done ? ' done' : '') },
      h('div', { class:'sp' }, h('div', null, h('div', { class:'eyebrow', style:{ fontSize:'11px' } }, per + ' Quest' + (q.ends ? ' · bis ' + new Date(new Date(q.ends) - 1000).toLocaleDateString('de-DE') : '')), h('strong', null, q.title)),
        h('b', { class:'rpg-qn' }, q.done ? '✓' : q.progress + '/' + q.target)),
      compact ? null : h('p', { class:'muted', style:{ margin:'4px 0 8px' } }, q.description), bar,
      h('div', { class:'rpg-reward' }, q.done ? 'Geschafft! +' + fmt(q.xp) + ' XP' : 'Belohnung: +' + fmt(q.xp) + ' XP' + (q.badge && achByCode(q.badge) ? ' und Abzeichen „' + achByCode(q.badge).name + '“' : '')));
  }));
}
function openProfile(tab){
  if(!ONLINE){ toast(h('span', null, 'Profile sind gleich startklar. Bitte lade die Seite gleich noch einmal.')); return; }
  if(!ME || !ME.profile){ if(ME && ME.registered) return profileSetup(); return openAuth('register'); }
  sheet('Mein Profil', body => {
    const p = Object.assign({}, ME.profile, { xp: ME.xp, level: ME.level });
    body.appendChild(profileHeader(p));
    body.appendChild(statsRow(ME.stats));
    const tabs = [['trophaen','Trophäen'], ['erfolge','Erfolge'], ['quests','Quests'], ['ranglisten','Ranglisten'], ['verlauf','Verlauf'], ['einstellungen','Einstellungen']];
    const pane = h('div', { class:'rpg-pane' });
    const bar = h('div', { class:'rpg-tabs', role:'tablist' }, tabs.map(([k, l]) => h('button', { type:'button', role:'tab', 'aria-selected':'false', 'data-k':k, onclick:() => show(k) }, l)));
    body.append(bar, pane);
    const show = k => {
      [...bar.children].forEach(b => b.setAttribute('aria-selected', String(b.dataset.k === k))); pane.textContent = '';
      if(k === 'trophaen') pane.appendChild(trophyGallery(ME.level.level));
      if(k === 'erfolge') pane.appendChild(achievementGrid(ME.achievements));
      if(k === 'quests'){ pane.appendChild(h('div', { class:'eyebrow', style:{ color:'var(--mute)', margin:'4px 0 10px' } }, 'Aktive Missionen')); pane.appendChild(questList(QUESTS)); }
      if(k === 'ranglisten') pane.appendChild(communityBoards());
      if(k === 'verlauf'){
        const fav = (ME.stats.favorites || []).filter(f => S.byId.get(f.shop));
        if(fav.length) pane.appendChild(h('div', null, h('h3', { style:{ margin:'4px 0 8px', fontSize:'16px' } }, 'Deine Lieblingsgerichte'),
          h('ol', { class:'rpg-list' }, fav.map(f => h('li', null, h('button', { type:'button', onclick:() => { closeAll(); S.select(f.shop, true); } },
            h('span', null, (S.CATS[f.cat] ? S.CATS[f.cat].e + ' ' : '') + S.byId.get(f.shop).name), h('span', { class:'tag on' }, f1(f.total))))))));
        pane.appendChild(h('h3', { style:{ margin:'14px 0 8px', fontSize:'16px' } }, 'Letzte Erfahrungspunkte'));
        pane.appendChild(h('ul', { class:'rpg-events' }, (ME.events || []).map(e => h('li', null, h('span', null, (EVT[e.kind] || (() => e.kind))(e)), h('b', null, '+' + fmt(e.xp) + ' XP')))));
      }
      if(k === 'einstellungen'){
        const snd = h('input', { type:'checkbox', id:'rpgSnd' }); snd.checked = !!LS.get('levelup_sound', false);
        snd.addEventListener('change', () => { LS.set('levelup_sound', snd.checked); if(snd.checked) sound('xp'); });
        const hist = h('input', { type:'checkbox', id:'rpgHist' }); hist.checked = !!ME.profile.show_history;
        hist.addEventListener('change', async () => { try{ await rpc('rpg_save_profile', { p_username: ME.profile.username, p_avatar: ME.profile.avatar, p_show_history: hist.checked }); ME.profile.show_history = hist.checked; }catch(e){ hist.checked = !hist.checked; } });
        const avMsg = h('p', { class:'muted', role:'status', style:{ fontSize:'13px', minHeight:'18px', margin:'6px 0 0' } });
        const avPick = avatarPicker(ME.profile.avatar, async k => {
          avMsg.textContent = 'Wird gespeichert …';
          try{ await rpc('rpg_save_profile', { p_username: ME.profile.username, p_avatar: k, p_show_history: !!ME.profile.show_history }); ME.profile.avatar = k; avMsg.textContent = 'Avatar gespeichert.'; renderChip();
            const head = body.querySelector('.rpg-head .av'); if(head) head.replaceWith(avatarEl(k, true)); }
          catch(e){ avMsg.textContent = errText(e) || 'Das hat nicht geklappt.'; }
        });
        pane.append(
          h('div', { style:{ marginBottom:'14px' } }, h('span', { class:'lbl' }, 'Dein Avatar'), avPick, avMsg),
          h('label', { class:'rpg-check', for:'rpgSnd' }, snd, ' Soundeffekte (Level up, Erfolge)'),
          h('label', { class:'rpg-check', for:'rpgHist' }, hist, ' Meine Bewertungshistorie im öffentlichen Profil zeigen'),
          h('p', { class:'muted', style:{ margin:'10px 0' } }, 'Dein öffentliches Profil: ', h('button', { type:'button', class:'linkbtn', onclick:() => openPublic(ME.profile.username) }, ME.profile.username)),
          ME.is_admin ? h('p', null, h('a', { class:'btn ghost', href:'admin.html' }, '🛠️ Admin-Bereich')) : '',
          h('button', { type:'button', class:'btn ghost', onclick:logout }, 'Abmelden'));
      }
    };
    show(tab || 'trophaen');
  }, { eyebrow:'Food-RPG' });
}
function closeAll(){ document.querySelectorAll('.rpg-sheet').forEach(d => d.remove()); }

async function openPublic(name){
  let p = null; try{ p = await rpc('rpg_public_profile', { p_username: name }); }catch(e){}
  if(!p){ toast(h('span', null, 'Dieses Profil gibt es nicht (mehr).')); return; }
  sheet(p.username, body => {
    body.appendChild(profileHeader(p));
    body.appendChild(statsRow(p.stats));
    body.appendChild(h('h3', { style:{ margin:'16px 0 8px', fontSize:'16px' } }, 'Trophäen'));
    body.appendChild(trophyGallery(p.level && p.level.level));
    body.appendChild(h('h3', { style:{ margin:'16px 0 8px', fontSize:'16px' } }, 'Erfolge'));
    body.appendChild(achievementGrid(p.achievements));
    if(p.history && p.history.length){
      body.appendChild(h('h3', { style:{ margin:'16px 0 8px', fontSize:'16px' } }, 'Bewertungshistorie'));
      body.appendChild(h('ol', { class:'rpg-list' }, p.history.filter(x => S.byId.get(x.shop)).slice(0, 30).map(x => h('li', null, h('button', { type:'button', onclick:() => { closeAll(); S.select(x.shop, true); } },
        h('span', null, (S.CATS[x.cat] ? S.CATS[x.cat].e + ' ' : '') + S.byId.get(x.shop).name + ' · ' + S.byId.get(x.shop).ort), h('span', { class:'tag on' }, f1(x.total)))))));
    }
    body.appendChild(h('button', { type:'button', class:'linkbtn', style:{ marginTop:'14px' }, onclick:() => report('user', p.username) }, 'Profil melden'));
  }, { eyebrow:'Öffentliches Profil' });
}

// ---------- Kopfzeile: Profil-Chip ----------
const chip = h('button', { type:'button', class:'rpg-chip', onclick:() => openProfile() });
function renderChip(){
  chip.textContent = '';
  if(!ONLINE){ chip.hidden = true; return; }
  chip.hidden = false;
  if(ME && ME.profile){
    const li = ME.level;
    chip.append(avatarEl(ME.profile.avatar), h('span', { class:'rpg-chip-t' }, h('b', null, ME.profile.username), h('small', null, 'LVL ' + li.level + ' · ' + fmt(ME.xp) + ' XP'), xpBar(ME.xp, li, 'mini')), trophyEl(li.level, 44, 'tr-chip'));
    chip.setAttribute('aria-label', 'Mein Profil: ' + ME.profile.username + ', Level ' + li.level);
  } else {
    chip.append(avatarEl(AV_DEFAULT), h('span', { class:'rpg-chip-t' }, h('b', null, 'Profil anlegen'), h('small', null, ME && ME.xp ? fmt(ME.xp) + ' XP warten auf dich' : 'oder anmelden')));
    chip.setAttribute('aria-label', 'Kostenloses Profil anlegen');
  }
}
{ const stats = document.querySelector('header.top .stats'); if(stats) stats.appendChild(chip); else document.querySelector('header.top').appendChild(chip); }

// ---------- Daten vom Server ----------
async function loadConfig(){
  if(!STORE || !STORE.enabled()) return;
  try{
    const c = await rpc('rpg_config');
    CFG = Object.assign({}, DEF, c, { gastro: Object.assign({}, DEF.gastro, c.gastro || {}) });
    ONLINE = true;
    PUBLIC_SHOPS = c.shops || [];
    applyServerShops();
  }catch(e){ ONLINE = false; }
}
function applyServerShops(){
  let changed = false;
  PUBLIC_SHOPS.forEach(x => {
    if(x.status === 'merged'){ if(S.byId.has(x.id)){ S.removeShop(x.id); changed = true; } return; }
    if(x.source === 'osm' || x.source === 'osm-edit'){
      const s = S.byId.get(x.id);
      if(s){ if(x.source === 'osm-edit') Object.assign(s, { name:x.name, ort:x.ort, addr:x.addr, plz:x.plz, lat:x.lat, lon:x.lon, cats:x.cats || s.cats });
        s.land = x.land; s.info = x.info; if(x.mission) s.mission = x.mission; changed = true; }
      return;
    }
    if(x.lat == null || x.lon == null) return;
    S.addShop(x.id, { name:x.name, ort:x.ort, addr:x.addr, plz:x.plz, lat:x.lat, lon:x.lon, cats:x.cats, source:x.source, land:x.land, kreis:x.kreis });
    const s = S.byId.get(x.id); if(s){ s.info = x.info; s.mission = x.mission; s.pending = x.status === 'pending'; s.fan = x.source === 'fan' && !s.pending; }
    changed = true;
  });
  if(changed) S.reapply();
}
async function loadMe(quiet){
  if(!ONLINE) return;
  const prev = ME;
  try{ ME = await rpc('rpg_me'); }catch(e){ return; }
  try{ QUESTS = await rpc('rpg_my_quests'); }catch(e){}
  if(!ME.level || !ME.level.level) ME.level = levelInfo(ME.xp) || { level:1, title:'Food Rookie', cur_xp:0 };
  renderChip(); renderQuestCard(); if(MODE === 'mine') renderMyStats();
  if(!quiet) celebrate(prev);
  rememberSeen();
}
function rememberSeen(){ if(ME) LS.set('levelup_seen', { uid: ME.uid, ev: (ME.events[0] || {}).id || 0, level: ME.level.level, ach: (ME.achievements || []).map(a => a.code) }); }
// zeigt neue XP, Level-ups und Erfolge an (auch solche, die seit dem letzten Besuch dazukamen)
function celebrate(){
  if(!ME || !ME.profile) return;
  const seen = LS.get('levelup_seen', null);
  if(!seen || seen.uid !== ME.uid) return;
  const fresh = (ME.events || []).filter(e => e.id > seen.ev).reverse();
  if(fresh.length){
    const sum = fresh.reduce((a, e) => a + e.xp, 0);
    toast(h('div', null, h('div', { class:'rpg-toast-xp' }, '+' + fmt(sum) + ' XP'), h('ul', null, fresh.slice(-5).map(e => h('li', null, (EVT[e.kind] || (() => e.kind))(e) + ' +' + e.xp)))), 6500);
    sound('xp');
  }
  const newAch = (ME.achievements || []).filter(a => !(seen.ach || []).includes(a.code));
  newAch.forEach((a, i) => { const d = achByCode(a.code); if(!d) return;
    setTimeout(() => { sound('badge'); toast(h('div', { class:'rpg-toast-badge' }, h('span', { html: badgeSVG(d.icon, tierOf(d), 48) }), h('div', null, h('small', null, 'Erfolg freigeschaltet'), h('b', null, d.name))), 7000); }, 600 + i * 500); });
  if(ME.level.level > (seen.level || 1)) setTimeout(() => levelUp(ME.level.level, ME.level.title), 250);
}

// nach einer Bewertung
document.addEventListener('sfm:rated', async ev => {
  if(!ONLINE) return;
  await loadMe(false);
  if(ME && !ME.profile && !LS.get('levelup_nudge_off', false)){
    const last = LS.get('levelup_nudge_at', 0);
    if(Date.now() - last > 3 * 864e5){
      LS.set('levelup_nudge_at', Date.now());
      toast(h('div', null, h('b', null, 'Danke für deine Bewertung!'), h('p', { style:{ margin:'4px 0 8px' } }, ME.xp ? 'Mit einem kostenlosen Profil gehören dir schon ' + fmt(ME.xp) + ' XP. Dazu Level, Erfolge und deine eigene Entdeckerkarte.' : 'Mit einem kostenlosen Profil sammelst du XP, steigst im Level auf und schaltest Erfolge frei.'),
        h('div', { class:'row' }, h('button', { type:'button', class:'btn', style:{ minHeight:'40px', padding:'8px 14px', fontSize:'14px' }, onclick:e => { e.target.closest('.rpg-toast').remove(); openAuth('register'); } }, 'Profil anlegen'),
          h('button', { type:'button', class:'linkbtn', onclick:e => { LS.set('levelup_nudge_off', true); e.target.closest('.rpg-toast').remove(); } }, 'Nicht mehr zeigen'))), 12000);
    }
  }
  computeFacts(); if(MODE === 'mine') S.refresh();
});

// ---------- Fotos und Zusatzangaben im Bewertungsformular ----------
let photoFile = null, photoKeep = null;
const DIETS = ['vegetarisch', 'vegan', 'halal'];
const dietBox = h('div', { class:'chips', id:'rpgDiet' }, DIETS.map(d => h('button', { type:'button', class:'chip', 'aria-pressed':'false', 'data-v':d,
  onclick: e => { const b = e.currentTarget; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); } }, d === 'halal' ? 'Halal' : d[0].toUpperCase() + d.slice(1))));
const photoIn = h('input', { type:'file', accept:'image/*', id:'rpgPhoto', class:'rpg-file' });
const photoPrev = h('div', { class:'rpg-photo-prev' });
photoIn.addEventListener('change', () => { photoFile = photoIn.files && photoIn.files[0] || null; photoPrev.textContent = '';
  if(photoFile){ const u = URL.createObjectURL(photoFile); photoPrev.append(h('img', { src:u, alt:'Vorschau deines Fotos' }), h('button', { type:'button', class:'linkbtn', onclick:() => { photoFile = null; photoIn.value = ''; photoPrev.textContent = ''; } }, 'Foto entfernen')); } });
{
  const opt = document.querySelector('#rate .opt');
  const txt = $('txt');
  if(opt && txt){
    const holder = txt.parentElement;
    opt.insertBefore(h('fieldset', null, h('legend', null, 'Gibt es hier …? ', h('small', null, '(optional, deine Beobachtung)')), dietBox), holder);
    opt.insertBefore(h('div', { class:'rpg-photo' }, h('label', { class:'lbl', for:'rpgPhoto' }, '📷 Foto von deinem Essen ', h('small', { class:'muted' }, '(optional, nur das Essen, keine Personen)')), photoIn, photoPrev), holder.nextSibling);
  }
}
window.SFM_FILL = r => {
  photoFile = null; photoIn.value = ''; photoPrev.textContent = ''; photoKeep = r && r.ph || null;
  if(photoKeep) photoPrev.append(h('img', { src: photoUrl(photoKeep), alt:'Dein bisheriges Foto' }), h('button', { type:'button', class:'linkbtn', onclick:() => { photoKeep = null; photoPrev.textContent = ''; } }, 'Foto entfernen'));
  const v = r && Array.isArray(r.veg) ? r.veg : [];
  [...dietBox.children].forEach(b => b.setAttribute('aria-pressed', String(v.includes(b.dataset.v))));
};
const photoUrl = p => STORE.url + '/storage/v1/object/public/photos/' + p.split('/').map(encodeURIComponent).join('/');
async function shrink(file){
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  const k = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);   // neu gezeichnet: Ortsdaten (EXIF) fallen weg
  return new Promise(res => c.toBlob(res, 'image/jpeg', 0.82));
}
window.SFM_BEFORE_SAVE = async (r, id, cat) => {
  const veg = [...dietBox.children].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.v);
  if(veg.length) r.veg = veg;
  if(photoFile && ONLINE){
    const s = await session();
    const blob = await shrink(photoFile);
    const path = s.uid + '/' + id + '_' + cat + '_' + Date.now().toString(36) + '.jpg';
    const res = await fetch(STORE.url + '/storage/v1/object/photos/' + path, { method:'POST', headers:{ apikey:STORE.key, Authorization:'Bearer ' + s.access_token, 'Content-Type':'image/jpeg', 'x-upsert':'true' }, body: blob });
    if(!res.ok) throw new Error('Das Foto konnte nicht hochgeladen werden. Versuch es ohne Foto oder mit einem kleineren Bild.');
    r.ph = path;
  } else if(photoKeep) r.ph = photoKeep;
};
{ const orig = window.SFM_ERR; window.SFM_ERR = e => orig(e) || (/Foto/.test(e && e.message) ? e.message : null); }

// ---------- Fakten pro Laden (für Filter und Angaben) ----------
const FACTS = new Map();
const TM_WORDS = [[/steak/i, 'art', 'Steak'], [/hähnchen|chicken/i, 'art', 'Hähnchen'], [/gemüse-?d|gemüse-hähnchen/i, 'art', 'Gemüse'], [/sauerteig/i, 'brot', 'Sauerteigbrot'],
  [/fladenbrot/i, 'brot', 'Fladenbrot'], [/brot selbst|signature/i, 'brot', 'Signature-Brot'], [/hausgemacht|selbst gemacht/i, 'selbst', 'Ja, hausgemacht'], [/sumak/i, 'extras', 'Sumak'], [/limette/i, 'extras', 'Limette']];
function computeFacts(){
  FACTS.clear();
  S.ratings().forEach((list, id) => {
    const f = { art:{}, brot:{}, selbst:{}, extras:{}, diet:{} };
    list.forEach(r => {
      (Array.isArray(r.art) ? r.art : []).forEach(x => f.art[x] = (f.art[x] || 0) + 1);
      if(r.brot) f.brot[r.brot] = (f.brot[r.brot] || 0) + 1;
      if(r.selbst) f.selbst[r.selbst] = (f.selbst[r.selbst] || 0) + 1;
      (Array.isArray(r.extras) ? r.extras : []).forEach(x => f.extras[x] = (f.extras[x] || 0) + 1);
      (Array.isArray(r.veg) ? r.veg : []).forEach(x => f.diet[x] = (f.diet[x] || 0) + 1);
    });
    FACTS.set(id, f);
  });
  Object.entries(S.TM).forEach(([id, t]) => {
    const f = FACTS.get(id) || { art:{}, brot:{}, selbst:{}, extras:{}, diet:{} }; f.tm = {};
    (t.fakten || []).forEach(x => TM_WORDS.forEach(([re, k, v]) => { if(re.test(x)) f.tm[k + ':' + v] = true; }));
    FACTS.set(id, f);
  });
}
// hat ein Laden ein Merkmal? Quelle: geprüft, Betreiber, Tasteman, Community
function factSources(s, key, val){
  const f = FACTS.get(s.id), out = [];
  const info = s.info && s.info[val] || (s.info && s.info[key + ':' + val]);
  if(info && info.v) out.push(info.src === 'verified' ? 'Geprüft' : info.src === 'operator' ? 'Betreiberangabe' : 'Community-Angabe');
  if(f && f.tm && f.tm[key + ':' + val]) out.push('Tasteman');
  const n = f && f[key] && f[key][val]; if(n) out.push('Community (' + n + ')');
  return out;
}

// ---------- Filter ----------
const FIL = { art:new Set(), brot:new Set(), selbst:false, extras:new Set(), diet:new Set(), minScore:0, minRank:'', dist:0, pos:null, mission:false, pl:0 };
const RANK_ORDER = ['Newcomer', 'Bronze', 'Silber', 'Gold', 'Platinum', 'Diamond', 'Legendary Boss'];
function filterCount(){ return FIL.art.size + FIL.brot.size + (FIL.selbst ? 1 : 0) + FIL.extras.size + FIL.diet.size + (FIL.minScore ? 1 : 0) + (FIL.minRank ? 1 : 0) + (FIL.dist ? 1 : 0) + (FIL.mission ? 1 : 0) + (FIL.pl ? 1 : 0); }
function km(a, b, c, d){ const R = 6371, r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
function passFilter(s){
  if(MODE === 'mine' && !myShopIds().has(s.id)) return false;
  if(MODE === 'tm' && !isTasteman(s)) return false;
  if(!filterCount()) return true;
  for(const v of FIL.art) if(!factSources(s, 'art', v).length) return false;
  for(const v of FIL.brot) if(!factSources(s, 'brot', v).length) return false;
  if(FIL.selbst && !factSources(s, 'selbst', 'Ja, hausgemacht').length) return false;
  for(const v of FIL.extras) if(!factSources(s, 'extras', v).length) return false;
  for(const v of FIL.diet) if(!factSources(s, 'diet', v).length) return false;
  if(FIL.mission && !missionOf(s)) return false;
  const cat = S.catF() || undefined;
  if(FIL.minScore || FIL.minRank || FIL.pl){
    const a = S.agg(s.id, cat); if(!a) return false;
    if(FIL.minScore && a.total < FIL.minScore) return false;
    if(FIL.pl && a.avg.p < FIL.pl) return false;
    if(FIL.minRank){ const r = rankOf(a.total, a.n); if(RANK_ORDER.indexOf(r.name) < RANK_ORDER.indexOf(FIL.minRank)) return false; }
  }
  if(FIL.dist && FIL.pos && km(FIL.pos[0], FIL.pos[1], s.lat, s.lon) > FIL.dist) return false;
  return true;
}
window.SFM_FILTER = passFilter;
const filBtn = h('button', { type:'button', class:'chip rpg-filbtn', 'aria-expanded':'false', 'aria-controls':'rpgFil', onclick:() => { const open = filPanel.hidden; filPanel.hidden = !open; filBtn.setAttribute('aria-expanded', String(open)); } });
const filPanel = h('div', { class:'card rpg-filters', id:'rpgFil', hidden:true });
function setFilLabel(){ const n = filterCount(); filBtn.textContent = '⚙️ Filter' + (n ? ' (' + n + ')' : ''); filBtn.setAttribute('aria-pressed', String(!!n)); }
function chipToggle(label, on, fn){ const b = h('button', { type:'button', class:'chip', 'aria-pressed':String(!!on), onclick:() => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(v)); fn(v); applyFilters(); } }, label); return b; }
function applyFilters(){ setFilLabel(); S.refresh(); }
function buildFilters(){
  filPanel.textContent = '';
  const grp = (title, ...kids) => h('fieldset', null, h('legend', null, title), h('div', { class:'chips' }, kids));
  const setT = (set, v) => on => on ? set.add(v) : set.delete(v);
  const sel = (label, opts, cur, fn) => { const s = h('select', { 'aria-label':label, onchange:() => { fn(s.value); applyFilters(); } }, opts.map(([v, t]) => h('option', { value:v, selected: String(v) === String(cur) || null }, t))); return h('label', { class:'rpg-sel' }, h('span', null, label), s); };
  const distSel = sel('Entfernung', [[0, 'egal'], [2, 'bis 2 km'], [5, 'bis 5 km'], [10, 'bis 10 km'], [25, 'bis 25 km'], [50, 'bis 50 km']], FIL.dist, v => {
    FIL.dist = +v;
    if(FIL.dist && !FIL.pos){
      if(!navigator.geolocation){ FIL.dist = 0; toast(h('span', null, 'Dein Gerät kann den Standort nicht bestimmen.')); return; }
      navigator.geolocation.getCurrentPosition(p => { FIL.pos = [p.coords.latitude, p.coords.longitude]; applyFilters(); S.map.setView(FIL.pos, 11); },
        () => { FIL.dist = 0; buildFilters(); applyFilters(); toast(h('span', null, 'Ohne Standortfreigabe geht der Entfernungsfilter leider nicht.')); }, { enableHighAccuracy:false, timeout:10000, maximumAge:300000 });
    }
  });
  filPanel.append(
    h('div', { class:'sp' }, h('strong', null, 'Genauer suchen'), h('button', { type:'button', class:'linkbtn', onclick:() => { FIL.art.clear(); FIL.brot.clear(); FIL.extras.clear(); FIL.diet.clear(); Object.assign(FIL, { selbst:false, minScore:0, minRank:'', dist:0, mission:false, pl:0 }); buildFilters(); applyFilters(); } }, 'Alles zurücksetzen')),
    grp('Döner', ...['Steak', 'Hähnchen', 'Gemüse', 'Drehspieß'].map(v => chipToggle(v === 'Drehspieß' ? 'Drehspieß' : v + '-Döner', FIL.art.has(v), setT(FIL.art, v)))),
    grp('Brot', ...['Sauerteigbrot', 'Fladenbrot', 'Signature-Brot'].map(v => chipToggle(v, FIL.brot.has(v), setT(FIL.brot, v)))),
    grp('Extras', chipToggle('Hausgemachte Saucen', FIL.selbst, v => FIL.selbst = v), ...['Sumak', 'Limette'].map(v => chipToggle(v, FIL.extras.has(v), setT(FIL.extras, v)))),
    grp('Ernährung', ...DIETS.map(v => chipToggle(v === 'halal' ? 'Halal' : v[0].toUpperCase() + v.slice(1), FIL.diet.has(v), setT(FIL.diet, v)))),
    grp('Besonders', chipToggle('🎬 Official Taste Mission', FIL.mission, v => FIL.mission = v)),
    h('div', { class:'rpg-sels' },
      sel('Bewertung', [[0, 'egal'], [6, 'ab 6'], [7, 'ab 7'], [8, 'ab 8'], [9, 'ab 9']], FIL.minScore, v => FIL.minScore = +v),
      sel('Preis-Leistung', [[0, 'egal'], [7, 'ab 7'], [8, 'ab 8'], [9, 'ab 9']], FIL.pl, v => FIL.pl = +v),
      sel('Gastro-Rang', [['', 'egal']].concat(RANK_ORDER.map(r => [r, 'ab ' + r])), FIL.minRank, v => FIL.minRank = v),
      distSel),
    h('p', { class:'muted', style:{ fontSize:'13px' } }, 'Die Merkmale stammen aus Community-Bewertungen, Tasteman-Tests, Betreiberangaben oder sind von uns geprüft. Im Laden-Profil steht jeweils die Quelle.'));
  setFilLabel();
}

// ---------- Community Map / My Taste Map / Tasteman Map ----------
// Community Map: nur Bewertungen von Fans decken auf. Neue Läden liegen nach der Freischaltung im Nebel, bis sie jemand bewertet.
// Level- und Tasteman-Läden bleiben als Punkte sichtbar, lichten dort aber keinen Nebel.
// Tasteman Map: nur die Level-Läden und die vom Tasteman getesteten Läden.
let MODE = 'all';
function myShopIds(){ const d = S.myDoc(); const set = new Set(); if(d && d.shops) Object.keys(d.shops).forEach(k => set.add(k.split('|')[0])); return set; }
function isTasteman(s){ return !!(s.boss || S.TM[s.id]); }
// Community Map: Level- und Tasteman-Läden zeigen kein L/T, sondern nur, was Fans dort gemacht haben.
window.SFM_PINKIND = s => MODE === 'all' && isTasteman(s) ? (s.fan ? 'N' : S.agg(s.id) ? 'F' : '') : undefined;
window.SFM_REVEAL = (s, base) => MODE === 'mine' ? myShopIds().has(s.id) : MODE === 'tm' ? isTasteman(s) : !s.pending && !!S.agg(s.id);
const modeBar = h('div', { class:'rpg-mode', role:'group', 'aria-label':'Kartenansicht' },
  h('button', { type:'button', 'aria-pressed':'true', 'data-m':'all', onclick:() => setMode('all') }, '🌍 Community Map'),
  h('button', { type:'button', 'aria-pressed':'false', 'data-m':'mine', onclick:() => setMode('mine') }, '🗺️ My Taste Map'),
  h('button', { type:'button', 'aria-pressed':'false', 'data-m':'tm', onclick:() => setMode('tm') }, '⭐ Tasteman Map'));
const myStats = h('div', { class:'card rpg-mystats', hidden:true });
const tmStats = h('div', { class:'card rpg-mystats', hidden:true });
function renderTmStats(){
  tmStats.textContent = '';
  const lv = S.SHOPS.filter(s => s.boss), tm = S.SHOPS.filter(s => S.TM[s.id] && !s.boss);
  const item = s => h('li', null, h('button', { type:'button', onclick:() => S.select(s.id, true) }, h('span', null, (s.boss ? '🎬 ' : '⭐ ') + s.name), h('span', { class:'muted' }, s.boss ? s.boss : String(Number(S.TM[s.id].gesamt).toFixed(1)).replace('.', ',') + ' / 10')));
  tmStats.append(h('div', { class:'eyebrow' }, 'Tasteman Map'), h('h2', { style:{ marginTop:'6px', fontSize:'24px' } }, 'Level- und Test-Orte'),
    h('p', { class:'muted', style:{ marginTop:'8px', fontSize:'14px' } }, 'Hier siehst du nur die Läden aus der Level-Serie und die, die der Tasteman getestet hat. Die Community Map bleibt davon unberührt.'),
    lv.length ? h('div', { style:{ marginTop:'12px' } }, h('strong', null, 'Level-Läden (' + lv.length + ')'), h('ol', { class:'rpg-list' }, lv.map(item))) : null,
    tm.length ? h('div', { style:{ marginTop:'12px' } }, h('strong', null, 'Vom Tasteman getestet (' + tm.length + ')'), h('ol', { class:'rpg-list' }, tm.map(item))) : null,
    h('p', { style:{ marginTop:'12px', display:'flex', flexWrap:'wrap', gap:'14px' } }, h('a', { href:'../tasteman/' }, 'Alle Tasteman-Urteile →'), h('a', { href:'../level-serie/' }, 'Alle Level-Folgen →')));
}
function syncLegend(){ document.querySelectorAll('.legend .lg-tm').forEach(r => { r.hidden = MODE === 'all'; }); }
syncLegend();
function setMode(m){
  MODE = m; [...modeBar.children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.m === m)));
  myStats.hidden = m !== 'mine'; if(m === 'mine') renderMyStats();
  tmStats.hidden = m !== 'tm'; if(m === 'tm') renderTmStats();
  syncLegend();
  S.map.closePopup(); S.refresh();
}
function renderMyStats(){
  myStats.textContent = '';
  const ids = myShopIds(), shops = [...ids].map(i => S.byId.get(i)).filter(Boolean);
  const cities = new Set(shops.map(s => s.ort).filter(Boolean)), lands = new Set(shops.map(s => s.land || 'SH'));
  const cats = new Set(); const d = S.myDoc(); if(d && d.shops) Object.keys(d.shops).forEach(k => cats.add(k.split('|')[1] || 'd'));
  const fav = d && d.shops ? Object.entries(d.shops).map(([k, r]) => ({ id:k.split('|')[0], cat:k.split('|')[1] || 'd', t:[ 'f', 'b', 's', 'p' ].reduce((a, x) => a + S.sc(r, x), 0) / 4 })).filter(x => S.byId.get(x.id)).sort((a, b) => b.t - a.t).slice(0, 3) : [];
  const total = S.SHOPS.length;
  myStats.append(...[h('div', { class:'eyebrow' }, 'My Taste Map'), h('h2', { style:{ marginTop:'6px', fontSize:'24px' } }, 'Deine Entdeckungen'),
    h('div', { class:'rpg-stats small' }, [[shops.length, 'Läden'], [cities.size, 'Städte'], [lands.size, 'Bundesländer'], [cats.size + '/6', 'Kategorien'], [ME && ME.stats ? ME.stats.achievements : '–', 'Erfolge']].map(([v, l]) => h('div', null, h('b', null, String(v)), h('span', null, l)))),
    h('div', { class:'muted', style:{ fontSize:'13px', marginTop:'8px' } }, Math.round(shops.length / Math.max(1, total) * 1000) / 10 + ' % der Karte entdeckt'), xpBar(shops.length, { cur_xp:0, next_xp:Math.max(1, total) }),
    fav.length ? h('div', { style:{ marginTop:'12px' } }, h('strong', null, 'Lieblingsgerichte'), h('ol', { class:'rpg-list' }, fav.map(x => h('li', null, h('button', { type:'button', onclick:() => S.select(x.id, true) }, h('span', null, S.CATS[x.cat].e + ' ' + S.byId.get(x.id).name), h('span', { class:'tag on' }, f1(x.t))))))) : h('p', { class:'muted', style:{ marginTop:'10px' } }, 'Noch nichts entdeckt. Bewerte deinen ersten Laden, dann lichtet sich hier der Nebel.'),
    ME && ME.profile ? null : h('p', { class:'notice', style:{ marginTop:'12px' } }, 'Deine Karte liegt nur auf diesem Gerät. ', h('button', { type:'button', class:'linkbtn', onclick:() => openAuth('register') }, 'Mit einem Profil'), ' nimmst du sie überallhin mit und sammelst XP.')].filter(Boolean));
}
{
  const cb = $('catbar');
  if(cb){ const row = h('div', { class:'rpg-toolbar' }, modeBar, filBtn); cb.parentNode.insertBefore(row, cb); cb.parentNode.insertBefore(filPanel, $('mapbox')); }
  const side = document.querySelector('aside.side'); if(side){ side.insertBefore(myStats, side.firstChild); side.insertBefore(tmStats, side.firstChild); }
  buildFilters();
  S.refresh(); // Karte und Zähler einmal mit den Regeln für Community/Tasteman neu zeichnen
}

// ---------- Official Taste Missions ----------
function missionOf(s){ return s.mission || (window.MISSIONS || {})[s.id] || null; }
function missionBox(m){
  const v = m.videos || {};
  return h('div', { class:'rpg-mission' },
    m.cover ? h('img', { src:m.cover, alt:'Comic-Cover: ' + (m.titel || ''), loading:'lazy' }) : null,
    h('div', null,
      h('div', { class:'eyebrow', style:{ color:'#fff' } }, '🎬 Official Taste Mission'),
      h('div', { class:'rpg-ep' }, 'Folge ' + (m.folge || '?')),
      h('strong', { style:{ display:'block', marginTop:'4px' } }, m.titel || ''),
      m.gerichte && m.gerichte.length ? h('p', { class:'muted', style:{ marginTop:'6px' } }, 'Getestet: ' + m.gerichte.join(', ')) : null,
      h('div', { class:'rpg-links' }, v.youtube ? h('a', { href:v.youtube, target:'_blank', rel:'noopener' }, '▶ YouTube') : null,
        v.tiktok ? h('a', { href:v.tiktok, target:'_blank', rel:'noopener' }, '▶ TikTok') : null, v.instagram ? h('a', { href:v.instagram, target:'_blank', rel:'noopener' }, '▶ Instagram') : null),
      h('p', { class:'muted', style:{ fontSize:'12px', marginTop:'6px' } }, 'Die Folgennummer ist kein Rang. Den Rang vergibt die Community.')));
}

// ---------- Laden-Profil erweitern ----------
window.SFM_DETAIL = (d, s, a) => {
  const tags = d.firstChild;
  if(tags && tags.classList.contains('row')){
    // altes "LVL x auf der Map" ersetzen wir durch Gastro-Ränge je Kategorie
    [...tags.children].forEach(t => { if(/^LVL \d/.test(t.textContent)) t.remove(); });
    [...d.querySelectorAll('p.muted')].forEach(p => { if(/bis Level \d/.test(p.textContent)) p.remove(); });
    const m = missionOf(s); if(m) tags.insertBefore(h('span', { class:'tag tm' }, '🎬 Official Taste Mission'), tags.firstChild);
    if(s.pending) tags.appendChild(h('span', { class:'tag fog' }, '⏳ Wird von uns geprüft'));
  }
  const ranks = h('div', { class:'rpg-ranks' });
  const rated = S.catsOf(s).split('').filter(k => S.agg(s.id, k));
  if(rated.length) rated.forEach(k => ranks.appendChild(rankChip(shopRank(s.id, k), S.CATS[k].e + ' ' + S.CATS[k].n)));
  else ranks.appendChild(rankChip(rankOf(0, 0)));
  const addrP = d.querySelector('h2') && d.querySelector('h2').nextSibling;
  d.insertBefore(ranks, addrP || null);
  const m = missionOf(s);
  const anchor = d.querySelector('.tmbox') || d.querySelector('.cattags');
  if(m) d.insertBefore(missionBox(m), anchor || null);
  if(S.TM[s.id]){ const tb = d.querySelector('.tmbox .eyebrow'); if(tb) tb.textContent = 'Persönliche Bewertung des Tasteman (nicht Teil der Community-Wertung)'; }
  // Angaben mit Quelle
  const facts = [];
  [['art', ['Steak', 'Hähnchen', 'Gemüse']], ['brot', ['Sauerteigbrot', 'Fladenbrot', 'Signature-Brot']], ['selbst', ['Ja, hausgemacht']], ['extras', ['Sumak', 'Limette']], ['diet', DIETS]].forEach(([k, vals]) =>
    vals.forEach(v => { const src = factSources(s, k, v); if(src.length) facts.push([k === 'selbst' ? 'Hausgemachte Saucen' : k === 'art' ? v + '-Döner' : v === 'halal' ? 'Halal' : v[0].toUpperCase() + v.slice(1), src]); }));
  if(facts.length){
    const btn = h('button', { type:'button', class:'linkbtn', 'aria-expanded':'false' }, 'Angaben und Quellen (' + facts.length + ') ▾');
    const box = h('ul', { class:'rpg-facts', hidden:true }, facts.map(([n, src]) => h('li', null, h('span', null, n), h('small', null, src.join(' · ')))));
    btn.addEventListener('click', () => { box.hidden = !box.hidden; btn.setAttribute('aria-expanded', String(!box.hidden)); });
    d.appendChild(h('div', { style:{ marginTop:'12px' } }, btn, box));
  }
  // Fotos der Community
  const photos = []; (S.ratings().get(s.id) || []).forEach(r => { if(r.ph && typeof r.ph === 'string' && /^[0-9a-f-]{36}\//.test(r.ph)) photos.push(r); });
  if(photos.length && STORE){
    d.appendChild(h('div', { class:'rpg-photos' }, photos.slice(-8).reverse().map(r => h('figure', null,
      h('img', { src: photoUrl(r.ph), alt:'Essensfoto aus der Community: ' + (S.CATS[r.k] ? S.CATS[r.k].n : ''), loading:'lazy' }),
      h('button', { type:'button', class:'rpg-rep', title:'Foto melden', 'aria-label':'Foto melden', onclick:() => report('photo', r._u + ':' + r._key) }, '⚑')))));
  }
  d.appendChild(h('div', { class:'rpg-shopacts' },
    h('a', { class:'linkbtn', href:'aufsteller.html?laden=' + encodeURIComponent(s.id), target:'_blank', rel:'noopener' }, '▦ QR-Code und Aufsteller'),
    h('button', { type:'button', class:'linkbtn', onclick:() => report('shop', s.id) }, '⚑ Eintrag melden'),
    h('button', { type:'button', class:'linkbtn', onclick:() => share(s) }, '↗ Teilen')));
};
window.SFM_RANKNAME = a => { const r = rankOf(a.total, a.n); return (RANK_STYLE[r.name] || {}).i + ' ' + r.name; };
window.SFM_POP = (box, s) => {
  const cat = S.catF() || S.catsOf(s)[0];
  const r = shopRank(s.id, cat);
  if(r.n) box.appendChild(rankChip(r, S.CATS[cat] ? S.CATS[cat].n : ''));
  if(missionOf(s)) box.appendChild(h('div', { class:'tag tm', style:{ alignSelf:'flex-start' } }, '🎬 Official Taste Mission'));
};
window.SFM_COMMENT = (li, t) => { if(!t.u) return; li.appendChild(h('button', { type:'button', class:'rpg-rep', title:'Kommentar melden', 'aria-label':'Kommentar melden', onclick:() => report('rating', t.u + ':' + t.key) }, '⚑')); };
function share(s){
  const url = location.origin + location.pathname + '?laden=' + encodeURIComponent(s.id);
  if(navigator.share) navigator.share({ title:s.name + ' – Street-Food-Map', url }).catch(() => {});
  else if(navigator.clipboard) navigator.clipboard.writeText(url).then(() => toast(h('span', null, 'Link kopiert.')));
}

// ---------- Melden ----------
function report(type, target){
  if(!ONLINE){ toast(h('span', null, 'Melden geht gleich wieder. Schreib uns sonst an level.up.tasteman@gmail.com.')); return; }
  const reasons = type === 'shop' ? [['duplikat', 'Doppelter Eintrag'], ['geschlossen', 'Geschlossen'], ['falsch', 'Falsche Angaben'], ['fake', 'Gekaufte oder gefälschte Bewertungen'], ['sonstiges', 'Etwas anderes']]
    : [['beleidigung', 'Beleidigend'], ['spam', 'Spam oder Werbung'], ['fake', 'Gefälscht'], ['falsch', 'Falsch'], ['sonstiges', 'Etwas anderes']];
  sheet('Melden', (body, close) => {
    let reason = '';
    const box = h('div', { class:'chips', role:'radiogroup' }, reasons.map(([k, l]) => { const b = h('button', { type:'button', class:'chip', role:'radio', 'aria-checked':'false', 'aria-pressed':'false', onclick:() => { reason = k; [...box.children].forEach(c => { c.setAttribute('aria-pressed', String(c === b)); c.setAttribute('aria-checked', String(c === b)); }); } }, l); return b; }));
    const note = h('textarea', { rows:'3', maxlength:'500', id:'rpgRepNote', placeholder:'Optional: Was genau stimmt nicht?' });
    const msg = h('p', { class:'muted', role:'status' });
    body.appendChild(h('form', { class:'rpg-form', onsubmit: async e => { e.preventDefault(); if(!reason){ msg.textContent = 'Bitte wähl einen Grund.'; return; }
      try{ await rpc('rpg_report', { p_type:type, p_target:target, p_reason:reason, p_note:note.value.trim() || null }); msg.textContent = 'Danke! Wir schauen es uns an.'; setTimeout(close, 1200); }
      catch(err){ msg.textContent = errText(err) || 'Das hat nicht geklappt.'; } } },
      h('p', { class:'muted' }, 'Wir prüfen jede Meldung von Hand. Was stimmt nicht?'), box, h('label', { class:'lbl', for:'rpgRepNote' }, 'Hinweis'), note, h('button', { class:'btn', type:'submit' }, 'Meldung senden'), msg));
  }, { eyebrow:'Meldung' });
}

// ---------- Laden vorschlagen (wird nach Prüfung freigeschaltet) ----------
window.SFM_SUGGEST = async (shop, msgEl) => {
  if(!ONLINE) return null;
  const say = t => { if(msgEl) msgEl.textContent = t; };
  try{
    const res = await rpc('rpg_suggest_shop', { p: { name:shop.name, ort:shop.ort, addr:shop.addr, plz:shop.plz, cats:shop.cats, lat:shop.lat, lon:shop.lon, land:shop.land || '' } });
    if(res.duplicate){ say('Den gibt es schon: ' + res.name + '.'); if(S.byId.get(res.duplicate)) setTimeout(() => S.select(res.duplicate, true), 800); return null; }
    S.addShop(res.id, Object.assign({}, shop, { source:'fan' })); const s = S.byId.get(res.id); if(s){ s.pending = true; s.fan = false; }
    S.refresh(); S.select(res.id, true);
    toast(h('div', null, h('b', null, 'Danke für den Tipp!'), h('p', { style:{ marginTop:'4px' } }, 'Wir prüfen den Laden und schalten ihn für alle frei. ' + (ME && ME.profile ? 'Dann bekommst du +' + fmt(CFG.xp.add_shop) + ' XP.' : 'Mit Profil gibt es dafür +' + fmt(CFG.xp.add_shop) + ' XP.') + ' Du kannst ihn schon jetzt bewerten.')), 9000);
    return res;
  }catch(e){ say(errText(e) || 'Das hat nicht geklappt. Bitte versuch es später noch einmal.'); return null; }
};
function hookSuggestButtons(){
  ['addOpen', 'addOpen2'].forEach(id => { const a = $(id); if(!a || a._rpg) return; a._rpg = true;
    a.addEventListener('click', e => { if(!ONLINE) return; e.preventDefault(); S.openAdd(); }); });
}

// ---------- Quest-Karte und Bestenlisten in der Seitenleiste ----------
const questCard = h('div', { class:'card rpg-qcard', hidden:true });
function renderQuestCard(){
  questCard.textContent = '';
  if(!ONLINE || !QUESTS.length){ questCard.hidden = true; return; }
  questCard.hidden = false;
  const open = QUESTS.filter(q => !q.done).slice(0, 2), list = open.length ? open : QUESTS.slice(0, 1);
  questCard.append(h('div', { class:'eyebrow' }, 'Aktive Missionen'), h('h2', { style:{ marginTop:'6px', fontSize:'24px' } }, 'Quests'), questList(list, true),
    h('div', { class:'row', style:{ marginTop:'12px' } }, h('button', { type:'button', class:'linkbtn', onclick:() => openProfile('quests') }, 'Alle Quests ansehen'),
      ME && !ME.profile ? h('span', { class:'muted', style:{ fontSize:'13px' } }, 'Fortschritt zählt ab sofort, XP gibt es mit Profil.') : null));
}
const LISTS = [
  ['d', 'Bester Döner', { cat:'d' }], ['d-steak', 'Bester Steak-Döner', { cat:'d', art:'Steak' }], ['d-chicken', 'Bester Hähnchen-Döner', { cat:'d', art:'Hähnchen' }],
  ['b', 'Bester Burger', { cat:'b' }], ['p', 'Beste Pizza', { cat:'p' }], ['o', 'Beste Bowl', { cat:'o' }], ['s', 'Bestes Schnitzel', { cat:'s' }],
  ['pl', 'Bestes Preis-Leistungs-Verhältnis', { score:'p' }], ['brot', 'Bestes Brot (Döner)', { cat:'d', score:'b' }], ['sauce', 'Beste Sauce (Döner)', { cat:'d', score:'s' }]
];
const COMMUNITY = [['level', 'Höchstes Level', 'XP'], ['shops', 'Meiste entdeckte Läden', 'Läden'], ['cities', 'Meiste entdeckte Städte', 'Städte'], ['achievements', 'Meiste Erfolge', 'Erfolge'], ['month', 'Aktivste Entdecker des Monats', 'XP im Monat']];
const LB = { list:'d', land:'', kreis:'', ort:'' };
const boardCard = h('div', { class:'card rpg-boards' });
function shopBoard(def){
  const min = CFG.gastro.leaderboard_min || 25, rows = [];
  S.ratings().forEach((list, id) => {
    const s = S.byId.get(id); if(!s) return;
    if(LB.land && (s.land || 'SH') !== LB.land) return; if(LB.kreis && s.kreis !== LB.kreis) return; if(LB.ort && s.ort !== LB.ort) return;
    const rs = list.filter(r => (!def.cat || r.k === def.cat) && (!def.art || (Array.isArray(r.art) && r.art.includes(def.art))));
    if(!rs.length) return;
    const val = def.score ? rs.reduce((a, r) => a + S.sc(r, def.score), 0) / rs.length : rs.reduce((a, r) => a + ['f', 'b', 's', 'p'].reduce((b, k) => b + S.sc(r, k), 0) / 4, 0) / rs.length;
    rows.push({ s, val, n:rs.length, ok: rs.length >= min });
  });
  rows.sort((a, b) => (b.ok - a.ok) || (b.val - a.val) || (b.n - a.n));
  return rows;
}
function renderBoards(){
  boardCard.textContent = '';
  const def = LISTS.find(l => l[0] === LB.list), shops = S.SHOPS;
  const lands = (CFG.lands || DEF.lands).filter(l => l.enabled || shops.some(s => (s.land || 'SH') === l.code)), kreise = [...new Set(shops.filter(s => !LB.land || (s.land || 'SH') === LB.land).map(s => s.kreis).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'de'));
  const orte = [...new Set(shops.filter(s => (!LB.kreis || s.kreis === LB.kreis) && (!LB.land || (s.land || 'SH') === LB.land)).map(s => s.ort).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'de'));
  const sel = (label, val, opts, fn) => { const s = h('select', { 'aria-label':label, onchange:() => { fn(s.value); renderBoards(); } }, opts.map(([v, t]) => h('option', { value:v, selected: v === val || null }, t))); return s; };
  boardCard.append(h('div', { class:'eyebrow' }, 'Bestenlisten'), h('h2', { style:{ marginTop:'6px', fontSize:'24px' } }, def ? def[1] : 'Bestenliste'),
    h('div', { class:'rpg-sels' },
      sel('Liste', LB.list, LISTS.map(l => [l[0], l[1]]), v => LB.list = v),
      sel('Bundesland', LB.land, [['', 'Alle Bundesländer']].concat(lands.map(l => [l.code, l.name])), v => { LB.land = v; LB.kreis = ''; LB.ort = ''; }),
      sel('Region', LB.kreis, [['', 'Alle Regionen']].concat(kreise.map(k => [k, k])), v => { LB.kreis = v; LB.ort = ''; }),
      sel('Stadt', LB.ort, [['', 'Alle Städte']].concat(orte.map(o => [o, o])), v => LB.ort = v)));
  const rows = shopBoard(def[2]), min = CFG.gastro.leaderboard_min || 25;
  const ok = rows.filter(r => r.ok).slice(0, 10), pre = rows.filter(r => !r.ok).slice(0, 10);
  const li = (r, i) => h('li', null, h('button', { type:'button', onclick:() => S.select(r.s.id, true) },
    h('span', { class:'rank' }, String(i + 1)), h('span', null, h('strong', null, r.s.name), h('br'), h('small', { class:'muted' }, r.s.ort + ' · ' + r.n + (r.n === 1 ? ' Bewertung' : ' Bewertungen'))),
    h('span', { class:'tag ' + (r.ok ? 'on' : 'fog') }, f1(r.val))));
  if(ok.length) boardCard.appendChild(h('ol', { class:'toplist' }, ok.map(li)));
  if(pre.length) boardCard.append(h('p', { class:'muted', style:{ marginTop:'12px', fontSize:'13px' } }, ok.length ? 'Vorläufige Wertung (unter ' + min + ' Bewertungen):' : 'Noch kein Laden hat ' + min + ' Bewertungen. Vorläufige Wertung:'), h('ol', { class:'toplist rpg-pre' }, pre.map(li)));
  if(!rows.length) boardCard.appendChild(h('p', { class:'muted', style:{ marginTop:'10px' } }, 'Hier gibt es noch keine Bewertungen. Sei die erste Person!'));
  boardCard.appendChild(h('p', { class:'muted', style:{ fontSize:'12px', marginTop:'10px' } }, 'Platzierungen sind nicht käuflich. Sie ergeben sich nur aus den Bewertungen der Community.'));
  if(ONLINE) boardCard.appendChild(h('button', { type:'button', class:'linkbtn', style:{ marginTop:'6px' }, onclick:() => sheet('Community-Ranglisten', b => b.appendChild(communityBoards()), { eyebrow:'Food-RPG' }) }, '🏆 Community-Ranglisten'));
}
function communityBoards(){
  const wrap = h('div'), out = h('div');
  let kind = 'level';
  const bar = h('div', { class:'rpg-tabs small', role:'tablist' }, COMMUNITY.map(([k, l]) => h('button', { type:'button', role:'tab', 'aria-selected':String(k === kind), 'data-k':k, onclick:() => { kind = k; load(); } }, l)));
  wrap.append(bar, out);
  const load = async () => {
    [...bar.children].forEach(b => b.setAttribute('aria-selected', String(b.dataset.k === kind)));
    out.textContent = 'Lädt …';
    let rows = []; try{ rows = await rpc('rpg_leaderboard', { p_kind: kind }); }catch(e){}
    out.textContent = '';
    if(!rows.length){ out.appendChild(h('p', { class:'muted' }, 'Noch niemand auf der Liste. Leg ein Profil an und hol dir Platz 1!')); return; }
    const unit = COMMUNITY.find(c => c[0] === kind)[2];
    out.appendChild(h('ol', { class:'toplist' }, rows.map((r, i) => h('li', null, h('button', { type:'button', onclick:() => openPublic(r.username) },
      h('span', { class:'rank' }, String(i + 1)), h('span', { class:'rpg-lbname' }, avatarEl(r.avatar), h('span', null, h('strong', null, r.username), h('br'), h('small', { class:'muted' }, 'Level ' + r.level)), trophyEl(r.level, 30, 'tr-lb')),
      h('span', { class:'tag on' }, fmt(r.value) + ' ' + unit))))));
  };
  load();
  return wrap;
}
{
  const side = document.querySelector('aside.side');
  const top = $('top') && $('top').closest('.card');
  if(side){ side.insertBefore(questCard, top ? top.nextSibling : null); side.insertBefore(boardCard, questCard.nextSibling); }
}

// ---------- Start ----------
document.addEventListener('sfm:data', () => { computeFacts(); renderBoards(); if(MODE === 'mine') renderMyStats(); });
computeFacts(); renderBoards();
(async () => {
  await loadConfig();
  hookSuggestButtons(); renderChip(); renderBoards();
  if(!ONLINE) return;
  await loadMe(false);
  const type = (() => { try{ const t = sessionStorage.getItem('levelup_auth_type'); sessionStorage.removeItem('levelup_auth_type'); return t; }catch(e){ return null; } })();
  const aerr = (() => { try{ const t = sessionStorage.getItem('levelup_auth_error'); sessionStorage.removeItem('levelup_auth_error'); return t; }catch(e){ return null; } })();
  if(aerr) toast(h('span', null, 'Der Link hat nicht geklappt oder ist abgelaufen. Bitte fordere einen neuen an.'), 9000);
  if(type === 'recovery') passwordReset();
  else if(ME && ME.registered && !ME.profile) profileSetup();
  if(LS.get('levelup_merge_failed', false)){ LS.set('levelup_merge_failed', false); toast(h('span', null, 'Deine Bewertungen von diesem Gerät konnten nicht ins Profil übernommen werden. Schreib uns, dann helfen wir.'), 9000); }
})();
// Direktlink, z. B. vom QR-Code: ?laden=ID&bewerten=1
(() => {
  const q = new URLSearchParams(location.search), id = q.get('laden'); if(!id) return;
  let tries = 0;
  const go = () => { const s = S.byId.get(id); if(!s){ if(++tries < 20) setTimeout(go, 400); return; }
    S.select(id, true); $('detail').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block:'start' });
    if(q.get('bewerten')) setTimeout(() => S.openRate(id), 500); };
  setTimeout(go, 300);
})();
})();
