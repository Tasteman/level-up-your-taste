// Anfrageformular auf der Startseite. Klappt das Senden nicht, wird die Anfrage als fertige E-Mail angeboten.
(function(){
'use strict';
const form = document.getElementById('anfrageForm'), region = document.getElementById('region');
const msg = document.getElementById('anfrageMsg'), btn = form.querySelector('button[type=submit]');
const C = window.LEVELUP_CONFIG || {};
const KONTAKT = { sh:{ name:'Botan Food', mail:'level.up.tasteman@gmail.com' }, op:{ name:'OP Solution Food', mail:'info@op-solution.food' } };
const kontakt = () => region.value === 'sh' ? KONTAKT.sh : KONTAKT.op;

function zeigeKontakt(){
  const r = region.value, s = { showNone: r === '', showSH: r === 'sh', showPartner: r === 'de' || r === 'at' };
  document.querySelectorAll('[data-show]').forEach(el => { el.hidden = !s[el.dataset.show]; });
}
region.addEventListener('change', zeigeKontakt);
zeigeKontakt(); // Der Browser füllt die Auswahl nach „Zurück“ manchmal wieder aus.

function daten(){
  const f = new FormData(form), d = { interesse: f.getAll('interesse') };
  ['region','betrieb','name','ort','email','telefon','nachricht','webseite'].forEach(k => { d[k] = String(f.get(k) || '').trim(); });
  return d;
}
function mailLink(d){
  const text = ['Laden: ' + d.betrieb, 'Name: ' + d.name, 'Ort: ' + d.ort, 'E-Mail: ' + d.email, 'Telefon: ' + d.telefon,
    'Interesse: ' + d.interesse.join(', '), '', d.nachricht].join('\r\n');
  return 'mailto:' + kontakt().mail + '?subject=' + encodeURIComponent('Muster-Anfrage: ' + d.betrieb) + '&body=' + encodeURIComponent(text);
}
function melde(text, link){
  msg.textContent = text;
  if(link){ const a = document.createElement('a'); a.href = link; a.textContent = 'Anfrage als E-Mail öffnen'; msg.append(' ', a); }
}
// E-Mail oder Telefon: eins von beiden reicht.
function pruefeKontakt(){
  form.telefon.setCustomValidity(form.email.value.trim() || form.telefon.value.trim() ? '' : 'Bitte gib eine E-Mail-Adresse oder Telefonnummer an.');
}
form.email.addEventListener('input', pruefeKontakt);
form.telefon.addEventListener('input', pruefeKontakt);
btn.addEventListener('click', pruefeKontakt);

form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = daten();
  btn.disabled = true; melde('Wird gesendet …');
  const stopp = new AbortController(), uhr = setTimeout(() => stopp.abort(), 20000);
  try{
    const r = await fetch(C.SUPABASE_URL + '/functions/v1/anfrage', { method:'POST', signal:stopp.signal,
      headers:{ apikey:C.SUPABASE_ANON_KEY, 'Content-Type':'application/json' }, body: JSON.stringify(d) });
    if(r.status === 400){ melde('Bitte prüf deine Angaben, vor allem die E-Mail-Adresse.'); return; }
    if(!r.ok) throw new Error('Status ' + r.status);
    const ok = document.getElementById('anfrageOk');
    document.getElementById('anfrageOkName').textContent = kontakt().name;
    form.hidden = true; ok.hidden = false; ok.focus();
  }catch(err){
    melde('Das Senden hat gerade nicht geklappt. Deine Angaben sind noch da.', mailLink(d));
  }finally{ clearTimeout(uhr); btn.disabled = false; }
});
})();
