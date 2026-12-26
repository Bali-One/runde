// Wer spielt mit? „Alle da?“ vor der Runde, „Kurz weg“ mittendrin, und merken, wenn auf jemanden gewartet wird, der nicht reagiert.
// Reine Regeln ohne Anzeige, läuft nur auf dem Haupttisch. Merkmale am Platz: aus = setzt diese Runde aus, pause = kurz weg
(function(root){
  var OHNE=10000,STILL=40000,WARTET=25000,ANTWORT=15000;
  // h: leute() Plätze, laeuft(), chef(), wartet(id) wird gerade auf diese Person gewartet?, neu() es hat sich etwas geändert, pause(platz) wurde gesetzt
  function Dabei(h){this.h=h;this.f=null;this.zu={};this.seit={};this.wach={};this.ruhe={};}
  var P=Dabei.prototype;
  P.menschen=function(){return this.h.leute().filter(function(s){return!s.bot&&s.da;});};
  P.finde=function(id){return this.h.leute().filter(function(s){return s.id===id;})[0]||null;};
  P.lebt=function(id,j){this.zu[id]=j;if(this.wach[id]){delete this.wach[id];delete this.seit[id];this.h.neu();}};
  // Vor der Runde fragen. false: es gibt niemanden zu fragen, sofort anfangen. kann(id): Handy kennt die Frage schon
  P.frag=function(spiel,wer,los,j,kann){var m=this.menschen(),a={};if(m.length<2)return false;m.forEach(function(s){if(s.id===wer||kann&&!kann(s.id))a[s.id]=1;});this.f={spiel:spiel,a:a,bis:j+OHNE,los:los};this.h.neu();return true;};
  P.antwort=function(id,ja){if(!this.f)return;this.f.a[id]=ja?1:0;this.h.neu();};
  // Wer hat noch nicht geantwortet?
  P.fehlt=function(){var f=this.f;return f?this.menschen().filter(function(s){return f.a[s.id]===undefined;}):[];};
  P.ab=function(){if(this.f){this.f=null;this.h.neu();}};
  P.los=function(){var f=this.f;if(!f)return;this.f=null;this.wach={};this.seit={};this.h.leute().forEach(function(s){s.pause=false;s.aus=!s.bot&&f.a[s.id]!==1;});f.los();};
  P.mit=function(){return this.h.leute().filter(function(s){return!s.aus&&(s.bot||s.da);});};
  P.setz=function(id,weg){var s=this.finde(id);if(!s||s.bot||!!s.pause===weg||(weg&&!this.h.laeuft()))return;s.pause=weg;delete this.wach[id];delete this.seit[id];if(weg)this.h.pause(s);this.h.neu();};
  P.takt=function(j){var t=this,neu=false,l=this.h.leute();
    if(this.f){var m=this.menschen();if(m.length<2&&j<this.f.bis&&!m.some(function(s){return t.f.a[s.id]===1;}))return this.ab();/* Gestartet wird erst, wenn alle geantwortet haben. Nach zehn Sekunden darf der Leiter ausdrücklich ohne die anderen anfangen */if(!this.fehlt().length)this.los();else if(!this.f.reif&&j>=this.f.bis){this.f.reif=true;this.h.neu();}return;}
    if(!this.h.laeuft()){l.forEach(function(s){if(s.aus||s.pause){s.aus=s.pause=false;s.wartet=false;neu=true;}});this.wach={};this.seit={};if(neu)this.h.neu();return;}
    l.forEach(function(s){var i=s.id;if(s.bot||!s.da||s.aus||s.pause||!t.h.wartet(i)){delete t.seit[i];if(t.wach[i]){delete t.wach[i];neu=true;}return;}
      if(!t.seit[i])t.seit[i]=j;var w=t.wach[i];
      if(!w){if(j-t.seit[i]>WARTET&&j-(t.zu[i]||0)>STILL&&j>(t.ruhe[i]||0)){t.wach[i]={j:j,s:1};neu=true;}}
      else if(w.s===1&&j-w.j>ANTWORT){w.s=2;neu=true;}});
    if(neu)this.h.neu();};
  P.warte=function(id,j){delete this.wach[id];this.ruhe[id]=j+60000;this.h.neu();};
  // Wer entscheidet über jemanden, der nicht reagiert? Der Leiter, und wenn er es selbst ist, die nächste Person
  P.richter=function(id){var c=this.h.chef();if(c!==id)return c;var o=this.menschen().filter(function(s){return s.id!==id&&!s.pause;})[0];return o?o.id:null;};
  P.liste=function(){var f=this.f;return this.menschen().map(function(s){return[s.name,f.a[s.id]===undefined?2:f.a[s.id]];});};
  P.sicht=function(id,j){var t=this,s=this.finde(id),r={};if(!s)return r;if(this.f)r.f={n:this.f.spiel,o:this.f.reif?1:0,ich:this.f.a[id]===undefined?2:this.f.a[id],l:this.liste()};if(s.pause)r.p=1;if(s.aus)r.x=1;if(this.wach[id])r.w=1;
    Object.keys(this.wach).forEach(function(i){if(t.wach[i].s===2&&!r.o&&t.richter(i)===id){var q=t.finde(i);if(q)r.o=[i,q.name];}});return r;};
  P.bild=function(j){return this.f?{n:this.f.spiel,l:this.liste()}:null;};
  // Die Spiele sehen ihre Mitspieler nur durch diese Hülle: Wer kurz weg ist, gilt dort als nicht da
  Dabei.huelle=function(s){if(!s._h){var h={};['id','name','bot','hand'].forEach(function(k){Object.defineProperty(h,k,{get:function(){return s[k];},enumerable:true});});Object.defineProperty(h,'da',{get:function(){return s.da&&!s.pause;}});Object.defineProperty(h,'weg',{get:function(){return!!s.pause;}});Object.defineProperty(h,'siege',{get:function(){return s.siege;},set:function(v){s.siege=v;}});s._h=h;}return s._h;};
  // Hat jemand anders in dieser Phase schon geantwortet, diese Person aber nicht?
  Dabei.offen=function(W,id){if(W.dran&&W.dran())return W.dran()===id;var l=['ok','ok2','w','t','hat','fe','bl'];for(var n=0;n<l.length;n++){var o=W[l[n]];if(o&&typeof o==='object'&&!Array.isArray(o)&&o[id]===undefined&&Object.keys(o).some(function(k){return k!==id&&/^s-/.test(k)&&o[k]!==undefined&&o[k]!==false;}))return true;}return false;};
  root.Dabei=Dabei;if(typeof module!=='undefined')module.exports=Dabei;
})(typeof window!=='undefined'?window:globalThis);
