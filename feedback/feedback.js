// Feedback-Formular. Klappt das Senden nicht, wird die Nachricht als fertige E-Mail angeboten.
(function(){
'use strict';
const C = window.LEVELUP_CONFIG || {};
const form = document.getElementById('fbForm'), msg = document.getElementById('fbMsg'), ok = document.getElementById('fbOk');
const btn = form.querySelector('button[type=submit]'), mailText = document.getElementById('fbMailText');
const ART = {
  idee:{ name:'Verbesserungsvorschlag', hilfe:'Was sollen wir besser machen?' },
  fehler:{ name:'Fehler', hilfe:'Was hast du gemacht, und was ist passiert? Schreib gern dazu, ob du am Handy oder Computer warst.' },
  frage:{ name:'Frage', hilfe:'Was möchtest du wissen?' }
};
const SEITEN = { start:'Startseite', karte:'Street-Food-Map', serie:'Level-Serie', tasteman:'Tasteman-Urteile' };
// Die Links auf den anderen Seiten geben mit, woher jemand kommt (?von=karte).
const von = new URLSearchParams(location.search).get('von');
if(Object.hasOwn(SEITEN, von || '')) form.seite.value = SEITEN[von];

function zeigeArt(){
  const a = form.art.value;
  document.getElementById('fbHilfe').textContent = (ART[a] || ART.idee).hilfe;
  form.email.required = a === 'frage';
  mailText.textContent = a === 'frage' ? 'E-Mail (für unsere Antwort)' : 'E-Mail (freiwillig, falls wir dir antworten sollen)';
}
form.addEventListener('change', zeigeArt);
zeigeArt(); // Der Browser füllt die Auswahl nach „Zurück“ manchmal wieder aus.
form.nachricht.addEventListener('input', () => form.nachricht.setCustomValidity(''));

function melde(text, link){
  msg.textContent = text;
  if(link){ const a = document.createElement('a'); a.href = link; a.textContent = 'Nachricht als E-Mail öffnen'; msg.append(' ', a); }
}
const mailLink = d => 'mailto:level.up.tasteman@gmail.com?subject=' + encodeURIComponent('Feedback zur Webseite: ' + ART[d.art].name) +
  '&body=' + encodeURIComponent((d.seite ? 'Seite: ' + d.seite + '\r\n\r\n' : '') + d.nachricht);

form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = {};
  ['art','nachricht','email','seite','webseite'].forEach(k => { d[k] = form.elements[k].value.trim(); });
  if(!d.nachricht){ form.nachricht.setCustomValidity('Bitte schreib uns eine Nachricht.'); form.nachricht.reportValidity(); return; }
  btn.disabled = true; melde('Wird gesendet …');
  const stopp = new AbortController(), uhr = setTimeout(() => stopp.abort(), 20000);
  try{
    const r = await fetch(C.SUPABASE_URL + '/rest/v1/rpc/feedback_senden', { method:'POST', signal:stopp.signal,
      headers:{ apikey:C.SUPABASE_ANON_KEY, 'Content-Type':'application/json' }, body: JSON.stringify({ p:d }) });
    if(!r.ok){
      const j = await r.json().catch(() => null);
      if(j && j.message === 'feedback:ungueltig'){ melde('Bitte prüf deine Angaben, vor allem die E-Mail-Adresse.'); return; }
      throw new Error('Status ' + r.status);
    }
    melde(''); form.hidden = true; ok.hidden = false; ok.focus();
  }catch(err){
    melde('Das Senden hat gerade nicht geklappt. Deine Nachricht ist noch da.', mailLink(d));
  }finally{ clearTimeout(uhr); btn.disabled = false; }
});
document.getElementById('fbNochmal').addEventListener('click', () => {
  form.nachricht.value = ''; ok.hidden = true; form.hidden = false; form.nachricht.focus();
});
})();
