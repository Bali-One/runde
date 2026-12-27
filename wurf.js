// Werfen und Verschenken: Herz, Kissen, Torte, Zombie … Preise, Regeln und Glücksrad. Der Ablauf läuft nur auf dem Tisch-Gerät
(function(root){
  const DING={
    herz:{n:'Herz',ms:1700,p:2,gut:1,gibt:2},kuss:{n:'Kuss',ms:2300,p:3,gut:1,gibt:2},konfetti:{n:'Tröte',ms:120,p:3,gut:1,gibt:1},
    kissen:{n:'Kissen',p:3},box:{n:'Boxschlag',ms:700,p:4},schnee:{n:'Schneeball',p:4},fisch:{n:'Fisch',ms:1000,p:5},wasser:{n:'Wasserbombe',p:5},torte:{n:'Torte',p:6},
    huhn:{n:'Huhn',p:8,besuch:1},zombie:{n:'Zombie',p:10,besuch:1},
    ente:{n:'Gummiente',p:4,shop:1},socke:{n:'Nasse Socke',p:5,shop:1},schleim:{n:'Schleim',p:6,shop:1},drache:{n:'Drache',p:10,besuch:1,shop:1}
  };
  // Felder am Glücksrad. sek: so lange läuft die Aufgabe, danach dürfen die anderen nachhelfen
  const RAD=[
    {k:'esel',n:'Eselsmütze',t:'trägt jetzt die Eselsmütze.',hut:'esel'},
    {k:'grimasse',n:'Grimasse',t:'hält zehn Sekunden lang die schlimmste Grimasse.',sek:10},
    {k:'zombie',n:'Zombie',t:'bekommt Besuch.',ding:'zombie'},
    {k:'singen',n:'Singen',t:'singt zehn Sekunden lang, was gerade passiert ist.',sek:10},
    {k:'torten',n:'Tortenregen',t:'bekommt Torten von allen Seiten.',torten:6},
    {k:'tier',n:'Tierlaut',t:'macht zehn Sekunden lang ein Tier nach, die anderen raten.',sek:10},
    {k:'clown',n:'Clown',t:'ist jetzt der Clown am Tisch.',hut:'clown'},
    {k:'glueck',n:'Glück gehabt',t:'kommt diesmal davon.'}
  ];
  const START=12,FLUG=1200,SCHNELL=600,SCHILD=120000,HUT=90000,FEUER=10000,DREH=4600;
  class Wurf{
    // h: leute() alle am Tisch, tv(e) an alle Fernseher, handy(id,m) an ein Handy, sperre() Grund, warum gerade nicht geworfen wird
    constructor(h){this.h=h;this.k={};this.flug=[];this.plan=[];this.nr=0;this.lief=false;this.an=true;this.zul=0;this.rad=null;this.ff=null;this.nach=null;this.stand={};this.tempo=1;this.test=false;this.tf=0;this.hab={};this.seit=0;}
    wer(id){return this.h.leute().find(x=>x.id===id)||null;}
    konto(id){return this.k[id]||(this.k[id]={t:START,sch:0,z:0});}
    sag(id,extra){const c=this.konto(id),j=Date.now(),f=this.ff&&this.ff.id===id?(this.ff.bis?Math.max(1,this.ff.bis-j):-1):0,n=this.nach&&this.nach.id!==id&&this.nach.bis>j&&(this.nach.r[id]===undefined?3:this.nach.r[id])>0?{id:this.nach.id,r:this.nach.r[id]===undefined?3:this.nach.r[id]}:null;
      const m={t:'wurf',an:this.an?1:0,k:c.t,s:c.sch<=j?1:0,f,n,test:this.test?2:0,l:this.h.leute().map(x=>({id:x.id,n:x.name}))};if(m.test===2&&this.h.zustand)m.z=this.h.zustand(id);const q=JSON.stringify([m.an,m.k,m.s,f>0?1:f,n,m.test,m.z,m.l]);if(!extra&&this.stand[id]===q)return;this.stand[id]=q;this.h.handy(id,m);}
    alle(){this.h.leute().forEach(x=>x.bot||this.sag(x.id));}
    neu(id){delete this.stand[id];this.sag(id);}
    spaeter(ms,f){this.plan.push([Date.now()+ms,f]);}
    schalt(an){this.an=!!an;if(!an){this.flug=[];this.plan=[];this.rad=this.ff=this.nach=null;this.h.tv({e:'leer'});}this.alle();}
    // Testmodus: nichts kostet, der Schild lädt nicht, jeder am Tisch startet Freifeuer und Rad selbst; einschalten kann ihn nur der Spielleiter (Felder der Reihe nach)
    darf(id){return this.an&&this.test;}
    pruef(an){this.test=!!an;this.tf=0;if(an)Object.keys(this.k).forEach(i=>{this.k[i].sch=0;});this.alle();}
    // Ein Wurf. frei: kostet nichts (Rache vom Computer, Tortenregen)
    wirf(von,a,zu,j,frei){const d=Object.prototype.hasOwnProperty.call(DING,a)?DING[a]:null,w=this.wer(von),z=this.wer(zu);if(!this.an||!d||!z||!w||(von===zu&&!this.darf(von)))return'';const c=this.konto(von);
      if(!frei){const s=this.h.sperre();if(s)return s;if(d.shop&&!this.test&&!(this.hab[von]||[]).includes(a))return d.n+' gibt es im Shop.';const ff=this.ff&&this.ff.id===von&&this.ff.bis>j,n=this.nach,na=n&&n.bis>j&&n.id===zu&&!d.gut&&!d.besuch&&(n.r[von]===undefined?3:n.r[von]);
        if(j-c.z<(ff||this.test?70:250))return'';const la=this.h.last?this.h.last():0,vo=la>45?2:la>22?4:7;/* la: so lange rechnet der Fernseher an einem Bild */if(this.flug.length>=vo*2||this.flug.filter(f=>f.zu===zu).length>=Math.min(vo,ff||this.test?7:5))return'Warte kurz, da fliegt schon genug.';if(d.besuch&&Object.keys(this.stand).filter(k=>k[0]==='b'&&k.slice(1)!==zu&&this.stand[k]>j).length>=(la>22?1:2))return'Warte kurz, es ist schon Besuch da.';if(d.besuch&&this.stand['b'+zu]>j)return z.name+' hat schon Besuch.';
        if(!ff&&!this.test){if(na)n.r[von]=na-1;else{if(c.t<d.p)return'Dafür fehlen dir noch '+(d.p-c.t)+' Taler.';c.t-=d.p;}}c.z=j;c.ff=ff;}
      if(d.besuch){this.stand['b'+zu]=j+8000;this.h.tv({e:'besuch',a,z:zu,v:von});this.kopf(zu,8500);if(!z.bot)this.h.handy(zu,{t:'warn',a,v:w.name,ms:0});this.sag(von);return'';}
      const ms=(c.ff&&!frei?SCHNELL:d.ms||FLUG)*this.tempo,f={n:++this.nr,a,von,zu,auf:j+ms,ms};this.flug.push(f);this.h.tv({e:'w',n:f.n,a,v:von,z:zu,ms});this.kopf(zu,ms+5500);
      if(!z.bot)this.h.handy(zu,{t:'warn',n:f.n,a,v:w.name,ms:d.gut?0:ms,s:this.konto(zu).sch<=j?1:0});else if(!d.gut&&Math.random()<.15)f.block=true;this.sag(von);return'';}
    // Ein Wurf aus dem Chat. Kostet niemanden etwas, kein Schild, und nie mehr als hoechst auf einmal bei einer Person
    gast(name,a,zu,j,hoechst){const d=Object.prototype.hasOwnProperty.call(DING,a)?DING[a]:null,z=this.wer(zu);if(!this.an||!d||d.besuch||d.shop||!z||this.h.sperre()||this.flug.filter(f=>f.zu===zu).length>=hoechst)return false;const ms=(d.ms||FLUG)*this.tempo,f={n:++this.nr,a,von:'chat',zu,auf:j+ms,ms};this.flug.push(f);this.h.tv({e:'w',n:f.n,a,v:'chat',z:zu,ms});this.kopf(zu,ms+5500);if(!z.bot)this.h.handy(zu,{t:'warn',n:f.n,a,v:name,ms:d.gut?0:ms,s:0,g:1});return true;}
    // Der Auftrag wird alle vier Sekunden erneuert: Lädt das Handy neu oder verliert kurz die Verbindung, geht die Erkennung trotzdem weiter
    kopf(id,ms){const x=this.wer(id),j=Date.now(),b=this.kb||(this.kb={});if(x&&!x.bot){if((b[id]||0)>j+ms-1500){b[id]=Math.max(b[id],j+ms);return;}b[id]=j+ms;this.h.handy(id,{t:'kopfan',ms:ms+1500});}}
    block(id,n,j){const f=this.flug.find(x=>x.n===n),c=this.konto(id);if(!f||f.von==='chat'||f.zu!==id||f.zurueck||DING[f.a].gut||c.sch>j)return false;if(!this.test)c.sch=j+SCHILD;f.block=true;this.sag(id);return true;}
    an_(f,j){const d=DING[f.a],z=this.wer(f.zu),v=this.wer(f.von);if(!z)return;
      if(f.block&&f.von===f.zu){this.h.tv({e:'ab',n:f.n,a:f.a,v:f.von,z:f.zu,ms:SCHNELL*this.tempo});return;}
      if(f.block&&!f.zurueck&&v){this.h.tv({e:'ab',n:f.n,a:f.a,v:f.von,z:f.zu,ms:SCHNELL*this.tempo});this.flug.push({n:f.n,a:f.a,von:f.zu,zu:f.von,auf:j+SCHNELL*this.tempo,zurueck:true});this.kopf(f.von,SCHNELL+5500);if(!z.bot)this.h.handy(f.zu,{t:'ok'});return;}
      this.h.tv({e:'i',n:f.n,a:f.a,v:f.von,z:f.zu,b:f.zurueck?1:0});if(d.gibt&&!z.bot){this.konto(f.zu).t+=d.gibt;this.sag(f.zu);}
      if(z.bot&&v&&!v.bot&&!f.zurueck&&!d.gut&&Math.random()<.4&&!(this.rache>j)){this.rache=j+5000;this.spaeter(900+Math.random()*900,()=>this.wirf(f.zu,['kissen','kissen','schnee','fisch','torte'][Math.floor(Math.random()*5)],f.von,Date.now(),true));}}
    takt(j,s){// s: {laeuft, ende, sieger, letzter}
      if(s.laeuft&&!this.lief)this.beginn(j);if(!s.laeuft&&this.lief&&s.ende)this.schluss(j,s);this.lief=!!s.laeuft;if(!this.an)return;
      if(this.kb&&!(j-this.kj<4000)){this.kj=j;Object.keys(this.kb).forEach(i=>{const r=this.kb[i]-j;if(r<500)delete this.kb[i];else if(this.wer(i))this.h.handy(i,{t:'kopfan',ms:r});});}
      if(s.laeuft&&j-this.zul>8000){this.zul=j;this.h.leute().forEach(x=>{if(!x.bot){const c=this.konto(x.id);if(c.t<40)c.t++;}});}
      const l=this.flug.filter(f=>j>=f.auf);if(l.length){this.flug=this.flug.filter(f=>j<f.auf);l.forEach(f=>this.an_(f,j));}
      const p=this.plan.filter(x=>j>=x[0]);if(p.length){this.plan=this.plan.filter(x=>j<x[0]);p.forEach(x=>x[1]());}
      if(this.ff&&this.ff.bis&&j>=this.ff.bis)this.ff=null;if(this.ff&&!this.ff.bis&&j>this.ff.weg)this.ff=null;if(this.nach&&j>this.nach.bis)this.nach=null;if(this.rad&&!this.rad.los&&j>this.rad.weg)this.rad=null;
      if(!this.z2||j-this.z2>900){this.z2=j;this.alle();}}
    // Was sich jemand im Shop freigeschaltet hat, meldet das Handy
    shop(id,l){this.hab[id]=(Array.isArray(l)?l:[]).filter(a=>typeof a==='string'&&Object.prototype.hasOwnProperty.call(DING,a)&&DING[a].shop).slice(0,30);}
    beginn(j){this.seit=j;this.plan=[];this.rad=this.ff=this.nach=null;this.zul=j;this.h.leute().forEach(x=>{const c=this.konto(x.id);c.sch=0;if(c.t<START)c.t=START;});this.h.tv({e:'los'});this.alle();}
    schluss(j,s){this.gut={};const mensch=i=>{const x=i&&this.wer(i);return x&&!x.bot&&x.da!==false;};const mi=Math.min(30,Math.floor((j-this.seit)/60000));this.h.leute().forEach(x=>{if(!x.bot){this.konto(x.id).t+=x.id===s.sieger?20:10;/* Punkte zum Behalten: lange Runden zählen mehr */if(!x.aus&&x.da!==false){const n=(x.id===s.sieger?20:10)+mi;this.gut[x.id]=n;this.h.handy(x.id,{t:'punkte',n:n});}}});if(!this.an)return;
      if(mensch(s.sieger)&&this.h.leute().length>1)this.ff={id:s.sieger,bis:0,weg:j+90000};
      if(mensch(s.letzter)&&s.letzter!==s.sieger){this.rad={id:s.letzter,weg:j+90000};this.spaeter(3800,()=>{if(this.rad&&!this.rad.los)this.h.handy(this.rad.id,{t:'raddran'});});}this.alle();}
    feuer(id,j){if(this.darf(id)&&!(this.ff&&this.ff.bis))this.ff={id,bis:0,weg:j+90000};const f=this.ff;if(!f||f.id!==id||f.bis)return;f.bis=j+FEUER;const w=this.wer(id);this.h.tv({e:'ff',id,n:w?w.name:'',ms:FEUER});this.sag(id);}
    dreh(id,j,feld){if(this.darf(id)&&!(this.rad&&this.rad.los)){this.rad={id,weg:j+90000};if(feld===undefined)feld=this.tf++%RAD.length;}const r=this.rad,w=this.wer(id);if(!r||r.id!==id||r.los||!w)return;r.los=true;const f=feld===undefined?Math.floor(Math.random()*RAD.length):feld,q=RAD[f];this.h.tv({e:'rad',id,n:w.name,f,ms:DREH-400,sek:q.sek||0});this.kopf(id,DREH+(q.sek||0)*1000+4000);
      this.spaeter(DREH,()=>{const d=Date.now();if(q.hut)this.hut(id,q.hut);if(q.ding)this.wirf2(q.ding,id);
        if(q.torten){const l=this.h.leute().filter(x=>x.id!==id);for(let i=0;i<q.torten;i++)this.spaeter(i*330,()=>{if(l.length)this.wirf(l[i%l.length].id,'torte',id,Date.now(),true);});}
        if(q.sek){this.spaeter(q.sek*1000,()=>{this.nach={id,bis:Date.now()+20000,r:{}};this.h.leute().forEach(x=>{if(!x.bot&&x.id!==id)this.sag(x.id);});});}});
      this.spaeter(DREH+(q.sek?q.sek*1000+1500:5500),()=>{this.rad=null;this.h.tv({e:'radweg'});});}
    wirf2(a,zu){const l=this.h.leute().filter(x=>x.id!==zu);if(l.length)this.wirf(l[Math.floor(Math.random()*l.length)].id,a,zu,Date.now(),true);}
    hut(id,a){this.h.tv({e:'hut',a,z:id,ms:HUT});this.kopf(id,HUT);}
    befehl(id,m,j){let t='';if(m.a==='w')t=this.wirf(id,String(m.d),String(m.z),j);else if(m.a==='s')this.block(id,+m.n,j);else if(m.a==='ff')this.feuer(id,j);else if(m.a==='rad')this.dreh(id,j);else if(m.a==='hut'&&this.darf(id)&&(m.d==='esel'||m.d==='clown'))this.hut(this.wer(String(m.z))?String(m.z):id,m.d);if(t)this.h.handy(id,{t:'wnein',x:t});}
  }
  // Zeichen für das Handy, 48 x 48
  const Z={
    esel:'<path d="M15 30C6 22 5 9 9 3c6 3 11 12 11 22zM33 30c9-8 10-21 6-27-6 3-11 12-11 22z" fill="#9aa3a8"/><path d="M14.500 24C11 18 10 12 11 8c3 3 5 9 6 14zM33.500 24c3.500-6 4.500-12 3.500-16-3 3-5 9-6 14z" fill="#f0b6b0"/><path d="M8 32c0-9 7-14 16-14s16 5 16 14v4H8z" fill="#b9c1c5"/><rect x="5" y="34" width="38" height="9" rx="4.500" fill="#2f8f8b"/>',
    clown:'<circle cx="8" cy="21" r="7.500" fill="#f0682c"/><circle cx="40" cy="21" r="7.500" fill="#f0682c"/><circle cx="9" cy="31" r="5.500" fill="#f0682c"/><circle cx="39" cy="31" r="5.500" fill="#f0682c"/><circle cx="24" cy="26" r="16" fill="#fff3d6"/><path d="M17 18v7M31 18v7" stroke="#12242a" stroke-width="3.500" stroke-linecap="round"/><path d="M14 31q10 11 20 0-10 4-20 0z" fill="#c4242f"/><circle cx="24" cy="26" r="4.800" fill="#e23b46"/><path d="M16 11L24 1l8 10z" fill="#2f8f8b"/><circle cx="24" cy="2.800" r="2.800" fill="#e8b44c"/>',
    rad:'<circle cx="24" cy="26" r="19" fill="#fff3d6"/><path d="M24 26V10a16 16 0 0 1 13.900 8z" fill="#e8b44c"/><path d="M24 26l13.900 8A16 16 0 0 1 24 42z" fill="#ff7a6b"/><path d="M24 26l-13.900 8a16 16 0 0 1 0-16z" fill="#2f8f8b"/><path d="M24 26L10.100 18A16 16 0 0 1 24 10z" fill="#7fb6c9"/><path d="M24 26l13.900-8a16 16 0 0 1 0 16z" fill="#8a5fc0"/><path d="M24 26v16a16 16 0 0 1-13.900-8z" fill="#7bbf6a"/><circle cx="24" cy="26" r="4" fill="#12242a"/><path d="M18 1h12l-6 12z" fill="#e23b46"/>',
    feuer:'<path d="M25 2c2 9 13 13 13 27 0 10-6 16-14 16S10 39 10 30c0-7 4-10 6-16 3 2 4 5 4 8 4-5 6-12 5-20z" fill="#f0682c"/><path d="M25 21c1 5 7 7 7 14 0 6-3 10-8 10s-8-4-8-9c0-4 3-6 4-9 2 1 2 3 2 4 2-3 3-6 3-10z" fill="#ffd36b"/>',
    herz:'<path d="M24 41C8 29 5 21 8 14.500c3-6 12-6 16 1 4-7 13-7 16-1C43 21 40 29 24 41z" fill="#ff7a6b"/><path d="M14 15c-2 2-2.500 5-1.500 8" fill="none" stroke="#ffd9cf" stroke-width="3" stroke-linecap="round"/>',
    kuss:'<path d="M4 23c6-3 11-10 15-10 2 0 3 2 5 2s3-2 5-2c4 0 9 7 15 10-5 8-12 13-20 13S9 31 4 23z" fill="#ee4f6a"/><path d="M4 23c8 0 12-2 20-1 8-1 12 1 20 1-8 2-12 4-20 4S12 25 4 23z" fill="#8e2440"/>',
    konfetti:'<path d="M4 33l25-12 3 7L7 40z" fill="#fff3d6"/><path d="M10 30l5-2.300 3.200 7-5 2.300zM20 25.300l5-2.300 3 7-5 2.300z" fill="#2f8f8b"/><path d="M30 25c7-5 13 1 10 7-3 5-10 2-8-2 1-3 5-2 4 0" fill="none" stroke="#ff7a6b" stroke-width="4.500" stroke-linecap="round"/><path d="M2 33l5-2 3.500 8.500L6 42z" fill="#e8b44c"/><g fill="#52c3b4"><rect x="12" y="8" width="5" height="5" transform="rotate(20 14 10)"/><rect x="38" y="10" width="5" height="5" transform="rotate(40 40 12)"/></g><rect x="25" y="5" width="5" height="5" fill="#e8b44c" transform="rotate(35 27 7)"/><rect x="19" y="14" width="4" height="4" fill="#ff7a6b"/>',
    kissen:'<path d="M7 9q17 6 34 0 3 1 2 4-5 11 0 22 1 3-2 4-17-6-34 0-3-1-2-4 5-11 0-22-1-3 2-4z" fill="#f6ead0"/><path d="M16 11.500v24.500M24 12v24M32 11.500v24.500" stroke="#2f8f8b" stroke-width="3"/>',
    box:'<path d="M13 27C6 14 13 5 25 5s18 8 16 18c-1 5-5 8-9 9l-1 4H16z" fill="#f0682c"/><path d="M13 27c1-6 7-8 12-5 3 2 1 6-3 6" fill="none" stroke="#9c3a10" stroke-width="3" stroke-linecap="round"/><rect x="14" y="35" width="19" height="9" rx="2" fill="#fff3d6"/>',
    schnee:'<circle cx="24" cy="25" r="17" fill="#e9f6fb"/><path d="M12 34a17 17 0 0 0 28-3 19 19 0 0 1-28 3z" fill="#a9d3e2"/><circle cx="18" cy="19" r="2" fill="#bfe0ec"/><circle cx="28" cy="15" r="1.700" fill="#bfe0ec"/><circle cx="29" cy="27" r="2" fill="#bfe0ec"/>',
    fisch:'<path d="M4 25c6-10 18-14 28-5l11-8c-2 8-2 16 1 25l-12-8C22 38 10 35 4 25z" fill="#7fb6c9"/><path d="M4 25c8 5 20 7 28 4C22 38 10 35 4 25z" fill="#d8ecf0"/><circle cx="13" cy="21" r="3" fill="#fff"/><circle cx="13" cy="21" r="1.500" fill="#12242a"/><path d="M20 17q4 7 0 14" fill="none" stroke="#3f7488" stroke-width="2"/>',
    wasser:'<path d="M24 6c11 0 17 8 17 17 0 11-9 17-15 18l2 4h-8l2-4C16 40 7 34 7 23 7 14 13 6 24 6z" fill="#3fa9d6"/><path d="M14 18c1-4 4-6 8-7" fill="none" stroke="#d6f1fb" stroke-width="3.500" stroke-linecap="round"/>',
    torte:'<path d="M6 28h36l-4 13H10z" fill="#d9964a"/><path d="M5 28c-1-6 4-7 6-7 0-6 6-8 10-6 3-7 12-5 12 1 5-1 7 3 6 6 4 0 5 3 4 6z" fill="#fffaf0"/><circle cx="25" cy="10" r="4" fill="#e0402f"/><path d="M14 31l2 8M24 31v8M34 31l-2 8" stroke="#a8682a" stroke-width="2"/>',
    huhn:'<path d="M8 27c0-6 6-3 10-6 4-4 4-13 11-13 6 0 8 6 7 11 3 12-3 21-13 21S8 34 8 27z" fill="#fff8ea"/><path d="M25 8c0-4 3-4 4-2 1-3 5-2 4 1 3 0 3 3 0 4z" fill="#e0402f"/><path d="M36 15l7 3-7 3z" fill="#e8a02c"/><circle cx="31" cy="15" r="2" fill="#12242a"/><path d="M14 28c5 6 12 5 14-1" fill="none" stroke="#d9c7a0" stroke-width="3" stroke-linecap="round"/><path d="M20 40v5M27 40v5" stroke="#e8a02c" stroke-width="3" stroke-linecap="round"/>',
    zombie:'<path d="M10 20C10 9 16 4 24 4s14 5 14 16v11c0 5-4 7-6 7v5H16v-5c-3 0-6-2-6-7z" fill="#8fb36a"/><path d="M10 18C9 6 18 3 24 3s15 3 14 15l-5-7-4 4-5-6-5 6-3-4z" fill="#39452e"/><circle cx="18" cy="23" r="5" fill="#f7f3d8"/><circle cx="31" cy="23" r="4" fill="#f7f3d8"/><circle cx="19" cy="24" r="1.800" fill="#1d241a"/><circle cx="31" cy="23" r="1.500" fill="#1d241a"/><path d="M16 33h16" stroke="#2b331f" stroke-width="5"/><path d="M19 31v4M24 31v4M29 31v4" stroke="#f7f3d8" stroke-width="2"/>',
    ente:'<path d="M5 25c4 2 8 1 12-1 3-2 4-4 4-7a9 9 0 0 1 18 0c0 4-1 6-2 8 3 4 3 15-9 16H17C9 41 4 34 5 25z" fill="#ffd21f"/><path d="M14 30c4 5 11 5 15-1-1 9-14 10-15 1z" fill="#e0a800"/><path d="M38 16l7 2-1 3-6 1z" fill="#f2791b"/><circle cx="33" cy="15" r="3" fill="#fff"/><circle cx="34" cy="15" r="1.600" fill="#10191c"/>',
    socke:'<path d="M15 5h14v20l11 7c4 3 3 11-4 11h-8c-2 0-4-1-6-2l-5-5c-2-2-2-4-2-6z" fill="#e9e2cf"/><path d="M15 10h14v4H15zM15 17h14v4H15z" fill="#2f8f8b"/><path d="M34 28l6 4c4 3 3 11-4 11h-2c3-4 3-10 0-15z" fill="#d99a34"/><path d="M8 26c-2 3-3 4-3 6a3 3 0 0 0 6 0c0-2-1-3-3-6zM10 38c-1 2-2 3-2 4a2 2 0 0 0 4 0c0-1-1-2-2-4z" fill="#7cc6dd"/>',
    schleim:'<path d="M5 18C5 9 14 5 24 5s19 4 19 13c0 4-3 4-3 8v8a3.500 3.500 0 0 1-7 0v-5a2.500 2.500 0 0 0-5 0v11a4 4 0 0 1-8 0V29a2.500 2.500 0 0 0-5 0v3a3.500 3.500 0 0 1-7 0c0-8-3-8-3-14z" fill="#7ed321"/><path d="M12 15c3-4 7-5 12-5" fill="none" stroke="#d6f7a6" stroke-width="3.500" stroke-linecap="round"/>',
    drache:'<path d="M9 20C7 12 10 6 14 3c0 5 2 7 5 8h8c4-1 6-3 7-8 4 4 6 10 3 17 1 9-3 14-6 16l-3 6h-9l-3-6c-4-3-8-8-7-16z" fill="#1f8f7a"/><path d="M14 3c0 5 2 7 5 8l-5 4C11 11 12 6 14 3zM34 3c0 5-3 7-7 8l6 4c3-4 3-9 1-12z" fill="#fff3d6"/><path d="M13 20l8 3c-1 5-7 5-8-3zM34 20l-8 3c1 5 7 5 8-3z" fill="#ffb01f"/><circle cx="17.500" cy="23" r="1.700" fill="#10191c"/><circle cx="29.500" cy="23" r="1.700" fill="#10191c"/><path d="M18 34h11l-2 8c-1 4-6 4-7 0z" fill="#ff7a1f"/><path d="M21 35h5l-1 6c-1 2-3 2-3 0z" fill="#ffd75e"/>',
    schild:'<path d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z" fill="#2f8f8b"/><path d="M24 9l11 4v9c0 8-5 13-11 16z" fill="#6fd0c4"/>',
    taler:'<circle cx="24" cy="24" r="18" fill="#b57e1c"/><circle cx="24" cy="22" r="18" fill="#f0c25a"/><circle cx="24" cy="22" r="12.500" fill="none" stroke="#b57e1c" stroke-width="2.500"/><path d="M24 14.500l2.300 4.900 5.300.6-3.900 3.700 1 5.300-4.700-2.600-4.700 2.600 1-5.300-3.900-3.700 5.300-.6z" fill="#b57e1c"/>'
  };
  root.Wurf={Ablauf:Wurf,DING,RAD,zeichen:k=>'<svg viewBox="0 0 48 48">'+(Z[k]||'')+'</svg>'};
})(typeof window!=='undefined'?window:global);
