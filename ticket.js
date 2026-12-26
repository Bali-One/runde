// Videozeit am Tisch: ein Ticket gilt zwei Stunden für bis zu acht Personen. Läuft nur auf dem Haupttisch, die Datenbank führt die Uhr mit.
// st: '' kein Ticket, warte bis eine Kamera an ist, laeuft, nach (Runde darf zu Ende gespielt werden), vorbei. pf: Bild nur mit Ticket, in der Testversion schaltet das der Leiter ein
(function(root){
  var U='https://puiminvcplnfqfvrcqqt.supabase.co/rest/v1/rpc/',KEY='sb_publishable_jkutk0FYHxibwa6FxI9p1A_6F6uOuxh',VORHER=600,NACH=1800,PERSONEN=8;
  // h: kamera() ist eine an?, laeuft() ein Spiel?, neu() anzeigen, sag(text) am Fernseher, zehn(von) Handys fragen, nein(von) Ticket gilt nicht, test
  function Zeit(h){this.h=h;this.id='';this.von='';this.st='';this.rest=0;this.pf=false;this.zehn=false;this.letzt=0;this.puls=0;this.nb=0;this.ruht=false;}
  var P=Zeit.prototype;
  P.ruf=function(was,d){return(this.h.ruf||function(w,x){return fetch(U+w,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify(x)}).then(function(a){if(!a.ok)throw new Error('Datenbank');return a.json();});})(was,d);};
  P.ein=function(t,von,j){var ich=this;if(!/^[0-9a-f-]{36}$/.test(String(t))||t===this.id&&this.st!=='vorbei')return;this.von=von;
    if(this.st==='laeuft'&&this.rest>0){return this.ruf('runde_ticket_start',{t:t,dazu:this.id}).then(function(r){if(!r||r.st!=='laeuft')return ich.h.nein(von);if(r.id!==ich.id)ich.id=r.id;ich.setz(r.rest);ich.h.sag('Die Videozeit ist verlängert.');},function(){ich.h.nein(von);});}
    this.id=t;this.st='warte';this.ruht=false;this.h.neu();this.takt(j);};
  P.setz=function(r){this.rest=r;if(r>VORHER)this.zehn=false;this.h.neu();};
  P.start=function(j){var ich=this,t=this.id;this.ruht=true;this.ruf('runde_ticket_start',{t:t}).then(function(r){if(ich.id!==t||ich.st!=='warte')return;if(!r||r.st!=='laeuft'){ich.id='';ich.st='';ich.h.neu();return ich.h.nein(ich.von);}ich.id=r.id;ich.st='laeuft';ich.letzt=ich.puls=0;ich.setz(r.rest);ich.h.sag('Videozeit läuft: '+Zeit.text(r.rest)+'.');},function(){setTimeout(function(){ich.ruht=false;},8000);});};
  P.takt=function(j){if(this.st==='warte'){if(!this.ruht&&this.h.kamera())this.start(j);return;}
    if(this.st==='laeuft'){var d=this.letzt?Math.min(150,(j-this.letzt)/1000):0;this.letzt=j;this.rest=Math.max(0,this.rest-d);if(!this.puls)this.puls=j;
      if(j-this.puls>=60000){this.puls=j;var ich=this,t=this.id;this.ruf('runde_ticket_puls',{t:t}).then(function(r){if(!r||ich.id!==t||ich.st!=='laeuft')return;if(r.st==='erstattet'){ich.rest=0;ich.ende();}else{ich.rest=r.rest;ich.h.neu();}},function(){});}
      if(this.rest<=VORHER&&this.rest>0&&!this.zehn){this.zehn=true;this.h.sag('Noch '+Zeit.text(this.rest)+' Video.');this.h.neu();this.h.zehn(this.von);}
      if(this.rest<=0){if(this.h.laeuft()){this.st='nach';this.nb=j+NACH*1000;this.h.sag('Die Videozeit ist um. Diese Runde spielt ihr noch mit Bild zu Ende.');this.h.neu();}else this.ende();}}
    else if(this.st==='nach'&&(!this.h.laeuft()||j>this.nb))this.ende();};
  P.ende=function(){this.st='vorbei';this.h.sag(this.pf?'Die Videozeit ist vorbei. Ihr könnt ohne Bild weiterspielen oder am Handy verlängern.':'Die Videozeit ist vorbei. In der Testversion läuft das Bild weiter.');this.h.neu();};
  // Darf die Person auf diesem Platz zu sehen sein?
  P.bild=function(platz){return!this.pf||(this.st==='laeuft'||this.st==='nach')&&platz<PERSONEN;};
  P.merk=function(){return{id:this.id,von:this.von,st:this.st,rest:Math.round(this.rest),pf:this.pf,z:this.zehn,nb:this.nb};};
  P.auf=function(m){if(!m)return;this.id=m.id;this.von=m.von;this.st=m.st;this.rest=m.rest;this.pf=!!m.pf;this.zehn=!!m.z;this.nb=m.nb;this.letzt=this.puls=0;this.ruht=false;};
  Zeit.text=function(s){var m=Math.max(1,Math.ceil(s/60)),h=Math.floor(m/60);m%=60;return(h?h+(h>1?' Stunden':' Stunde'):'')+(h&&m?' ':'')+(m?m+(m>1?' Minuten':' Minute'):'');};
  root.Zeit=Zeit;if(typeof module!=='undefined')module.exports=Zeit;
})(typeof window!=='undefined'?window:globalThis);
