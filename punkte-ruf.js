// Aufruf der Datenbank ohne Konto, für die Einladungsseite
window.Ruf=function(was,d){return fetch('https://puiminvcplnfqfvrcqqt.supabase.co/rest/v1/rpc/'+was,{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_jkutk0FYHxibwa6FxI9p1A_6F6uOuxh'},body:JSON.stringify(d)}).then(function(a){if(!a.ok)throw new Error('ruf');return a.json();});};
