// Kleiner Speicher für die Döner-Map: gleiche Schnittstelle wie vorher
// (db.doc(...).set, db.collection(...).onSnapshot, user.id), aber mit Supabase.
(function(){
  'use strict';
  var C = window.LEVELUP_CONFIG || {};
  var URL_ = (C.SUPABASE_URL || '').replace(/\/+$/, ''), KEY = C.SUPABASE_ANON_KEY || '';
  var SKEY = 'levelup_session_v1', POLL_MS = 20000;
  function enabled(){ return !!(URL_ && KEY); }

  function loadSession(){ try{ return JSON.parse(localStorage.getItem(SKEY)); }catch(e){ return null; } }
  function saveSession(s){ try{ localStorage.setItem(SKEY, JSON.stringify(s)); }catch(e){} }
  function fromAuth(j){ return { access_token:j.access_token, refresh_token:j.refresh_token, expires_at:Math.floor(Date.now()/1000)+(j.expires_in||3600), uid:j.user&&j.user.id }; }

  async function authPost(path, body){
    var r = await fetch(URL_+'/auth/v1/'+path, { method:'POST', headers:{ apikey:KEY, 'Content-Type':'application/json' }, body:JSON.stringify(body||{}) });
    if(!r.ok) throw new Error('auth '+r.status);
    return r.json();
  }
  var sessionP = null;
  async function session(){
    var s = loadSession();
    if(s && s.uid && s.expires_at - 60 > Date.now()/1000) return s;
    if(s && s.refresh_token){
      try{ s = fromAuth(await authPost('token?grant_type=refresh_token', { refresh_token:s.refresh_token })); saveSession(s); return s; }catch(e){}
    }
    s = fromAuth(await authPost('signup', { data:{} }));   // anonymer Besucher
    saveSession(s); return s;
  }
  function getSession(){ if(!sessionP) sessionP = session().finally(function(){ sessionP=null; }); return sessionP; }

  async function rest(method, path, body, needAuth){
    var h = { apikey:KEY, 'Content-Type':'application/json' };
    h.Authorization = 'Bearer '+(needAuth ? (await getSession()).access_token : KEY);
    if(method==='POST') h.Prefer = 'resolution=merge-duplicates,return=minimal';
    var r = await fetch(URL_+'/rest/v1/'+path, { method:method, headers:h, body:body?JSON.stringify(body):undefined });
    if(!r.ok) throw new Error('rest '+r.status);
    return method==='GET' ? r.json() : null;
  }

  var listeners = {};
  async function refresh(coll){
    var rows = await rest('GET', 'docs?select=id,data&collection=eq.'+encodeURIComponent(coll), null, false);
    var snap = { metadata:{ fromCache:false }, docs: rows.map(function(row){ return { id:row.id, data:function(){ return row.data; } }; }) };
    (listeners[coll]||[]).forEach(function(cb){ try{ cb(snap); }catch(e){ console.error(e); } });
  }
  var db = {
    doc: function(path){
      var p = path.split('/'), coll = p[0], id = p[1];
      return { set: async function(data){
        var s = await getSession();
        if(id !== s.uid) throw new Error('not allowed');
        await rest('POST', 'docs?on_conflict=collection,id', { collection:coll, id:id, data:data }, true);
        refresh(coll).catch(function(){});
      } };
    },
    collection: function(coll){
      return { onSnapshot: function(cb, onErr){
        (listeners[coll] = listeners[coll] || []).push(cb);
        var tick = function(){ refresh(coll).catch(function(e){ if(onErr) onErr(e); }); };
        tick(); setInterval(function(){ if(!document.hidden) tick(); }, POLL_MS);
        document.addEventListener('visibilitychange', function(){ if(!document.hidden) tick(); });
      } };
    }
  };
  var user = { id: async function(){ return (await getSession()).uid; } };
  window.levelupStore = {
    use: async function(what){ if(!enabled()) return null; return what==='db' ? db : what==='user' ? user : null; }
  };
})();
