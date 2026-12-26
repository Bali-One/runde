// Zuschauer werfen aus dem Chat: Der Haupttisch liest den Twitch-Chat mit, ohne Konto und ohne etwas zu schreiben.
// Gespeichert wird nichts davon, der Name steht nur kurz am Fernseher
(function(root){
  var WAS={fisch:'fisch',torte:'torte',kissen:'kissen',schneeball:'schnee',schnee:'schnee',wasserbombe:'wasser',wasser:'wasser',herz:'herz',kuss:'kuss',konfetti:'konfetti','tröte':'konfetti',troete:'konfetti',box:'box',fish:'fisch',cake:'torte',pillow:'kissen',heart:'herz',kiss:'kuss'};
  var PAUSE=20000,ALLE=1200,HOECHSTENS=4;
  // h: leute(), wirf(name,ding,ziel) gibt true bei Erfolg, neu() Anzeige auffrischen, ws(url) zum Testen
  function Chat(h){this.h=h;this.kanal='';this.an=true;this.stand='aus';this.zu={};this.letzt=0;this.wer=null;this.nr=0;}
  var P=Chat.prototype;
  Chat.kanal=function(t){t=String(t||'').trim().toLowerCase().replace(/^(https?:\/\/)?(www\.|m\.)?twitch\.tv\//,'').replace(/^[@#]/,'').replace(/[\/?].*$/,'');return/^[a-z0-9_]{3,25}$/.test(t)?t:'';};
  // Aus einer Chatzeile einen Wurf lesen: „!fisch Bali“
  Chat.lies=function(t){var m=/^\s*!([a-zäöüß]{2,14})(?:\s+@?(.{1,30}))?\s*$/i.exec(String(t).replace(/[\u0000-\u001f\u{e0000}-\u{e007f}]/gu,''));if(!m)return null;var a=m[1].toLowerCase();return Object.prototype.hasOwnProperty.call(WAS,a)?{a:WAS[a],z:(m[2]||'').trim().toLowerCase()}:null;};
  P.start=function(k){this.ende();k=Chat.kanal(k);if(!k)return false;this.kanal=k;this.versuch=0;this.an=true;this.zu={};this.wer=null;this.verbinde();return true;};
  P.ende=function(){this.kanal='';this.setz('aus');clearTimeout(this.t);clearTimeout(this.t2);var w=this.w;this.w=null;if(w)try{w.close();}catch(e){}};
  P.setz=function(s){if(this.stand===s)return;this.stand=s;this.h.neu();};
  P.verbinde=function(){var ich=this,k=this.kanal,w;if(!k)return;clearTimeout(this.t);clearTimeout(this.t2);if(this.stand!=='an')this.setz('sucht');
    try{w=this.w=this.h.ws?this.h.ws():new WebSocket('wss://irc-ws.chat.twitch.tv:443');}catch(e){return this.spaeter();}
    w.onopen=function(){w.send('NICK justinfan'+(10000+Math.floor(Math.random()*80000)));w.send('JOIN #'+k);};
    // Einen Kanal, den es nicht gibt, meldet Twitch nicht. Kommt keine Bestätigung, stimmt der Name nicht
    this.t2=setTimeout(function(){if(ich.w===w&&ich.stand!=='an')ich.setz('fehlt');},9000);
    w.onmessage=function(e){if(ich.w!==w)return;ich.still=Date.now();String(e.data).split('\r\n').forEach(function(z){if(!z)return;if(z.indexOf('PING')===0){w.send('PONG'+z.slice(4));return;}if(z.charAt(0)==='@')z=z.slice(z.indexOf(' ')+1);var q=z.split(' ');
      if(q[1]==='366'||q[1]==='JOIN'){ich.versuch=0;clearTimeout(ich.t2);ich.setz('an');return;}
      if(q[1]!=='PRIVMSG'||q[2]!=='#'+k)return;var n=/^:([a-z0-9_]{1,25})!/.exec(z),i=z.indexOf(' :');if(n&&i>0)ich.zeile(n[1],z.slice(i+2),Date.now());});};
    w.onclose=function(){if(ich.w===w){ich.w=null;ich.spaeter();}};w.onerror=function(){};};
  P.spaeter=function(){var ich=this;if(!this.kanal)return;clearTimeout(this.t2);this.setz('sucht');this.versuch=(this.versuch||0)+1;this.t=setTimeout(function(){ich.verbinde();},Math.min(30000,1500*Math.pow(2,this.versuch-1)));};
  P.zeile=function(n,t,j){if(!this.an)return'aus';var w=Chat.lies(t);if(!w)return'';if(j-(this.zu[n]||-1e9)<PAUSE)return'pause';if(j-this.letzt<ALLE)return'voll';
    var l=this.h.leute();if(!l.length)return'';var z=w.z?l.filter(function(x){return x.name.toLowerCase()===w.z;})[0]||l.filter(function(x){return w.z.length>1&&x.name.toLowerCase().indexOf(w.z)===0;})[0]:l[Math.floor(Math.random()*l.length)];if(!z)return'wer';
    if(!this.h.wirf(n,w.a,z.id,HOECHSTENS))return'nein';this.zu[n]=j;this.letzt=j;this.wer=[n,w.a,z.name,j];if(++this.nr%200===0){var ich=this;Object.keys(this.zu).forEach(function(k){if(j-ich.zu[k]>PAUSE)delete ich.zu[k];});}this.h.neu();return'ok';};
  P.bild=function(){return this.kanal?{k:this.kanal,s:this.stand,an:this.an?1:0,w:this.wer&&Date.now()-this.wer[3]<6000?this.wer.slice(0,3):null}:null;};
  root.Chat=Chat;if(typeof module!=='undefined')module.exports=Chat;
})(typeof window!=='undefined'?window:globalThis);
