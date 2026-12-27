// Eigene Vermittlung: Handy und Fernseher finden sich über unsere Datenbank (Supabase) statt über den Gratis-Server von PeerJS.
// Der alte Weg bleibt als Reserve gleichzeitig offen. Bild, Ton und Spiel laufen wie bisher direkt zwischen den Geräten.
(function(root){
  if(!root.peerjs)return;
  var q=new URLSearchParams(location.search),test=q.get('peer'),v=q.get('verm'),ort=/^localhost:\d+$/.test(v||'')?v:'';if(test&&!ort)return;
  var REST=ort?'http://'+ort+'/rest/v1/rpc/':'https://puiminvcplnfqfvrcqqt.supabase.co/rest/v1/rpc/',KEY='sb_publishable_jkutk0FYHxibwa6FxI9p1A_6F6uOuxh',
    WS=(ort?'ws://'+ort:'wss://puiminvcplnfqfvrcqqt.supabase.co')+'/realtime/v1/websocket?vsn=1.0.0&apikey='+KEY,PP=root.peerjs.Peer.prototype,alt=PP._createServerConnection;
  function zufall(n){return Array.from(crypto.getRandomValues(new Uint8Array(n)),function(x){return(x%36).toString(36);}).join('');}
  function rpc(was,d,noch){var ab=root.AbortController?new AbortController():null,t=setTimeout(function(){if(ab)ab.abort();},6000);
    return fetch(REST+was,{method:'POST',keepalive:!!noch,signal:ab?ab.signal:undefined,headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify(d)}).then(function(a){return a.text().then(function(x){clearTimeout(t);if(!a.ok)throw new Error('rpc');return x?JSON.parse(x):null;});});}
  // Der eigene Weg: ein Postfach mit geheimem Namen zum Empfangen, Senden über die Datenbank
  function Eigen(auf){this.auf=auf;this.k=zufall(40);this.f='v-'+zufall(32);this.an=false;this.zu=true;this.nr=0;this.vers=0;}
  Eigen.prototype.start=function(id){this.id=id;this.zu=false;this.los();};
  Eigen.prototype.los=function(){var me=this,w,nr=++me.nr,hz,frist;if(me.zu)return;clearTimeout(me.neu);
    var weg=function(){if(nr!==me.nr)return;me.nr++;clearInterval(hz);clearTimeout(frist);try{w.close();}catch(e){}var war=me.an;me.an=false;if(me.zu)return;me.auf(war?'weg':'geht nicht');me.neu=setTimeout(function(){me.los();},Math.min(20000,800*Math.pow(2,me.vers++))+Math.random()*500);};
    me.weg=weg;frist=setTimeout(weg,8000);
    try{w=me.w=new WebSocket(WS);}catch(e){return setTimeout(weg,0);}
    var platz=function(erst){return rpc('runde_platz',{i:me.id,k:me.k,f:me.f}).then(function(r){if(nr!==me.nr||me.zu)return;if(r==='ok'){me.fehl=0;if(erst){clearTimeout(frist);me.an=true;me.vers=0;me.auf('an');}}else if(r==='belegt'){if(erst||me.an){me.nr++;clearInterval(hz);clearTimeout(frist);me.an=false;try{w.close();}catch(e){}me.auf('belegt');}}else weg();},function(){if(erst||++me.fehl>3)weg();});};
    var n=1,stumm=0,schick=function(t,e,p){try{w.send(JSON.stringify({topic:t,event:e,payload:p,ref:String(++n),join_ref:t==='phoenix'?null:'1'}));}catch(x){}};
    w.onopen=function(){schick('realtime:'+me.f,'phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},private:false}});
      var i=0;hz=setInterval(function(){if(stumm>1)return weg();stumm++;schick('phoenix','heartbeat',{});if(me.an)platz();},18000);};
    w.onmessage=function(e){var m;if(nr!==me.nr)return;stumm=0;try{m=JSON.parse(e.data);}catch(x){return;}if(m.topic!=='realtime:'+me.f)return;
      if(m.event==='phx_reply'&&!me.an&&!me.ruft){if(m.payload&&m.payload.status==='ok'){me.ruft=1;platz(true).then(function(){me.ruft=0;});}else weg();}
      else if(m.event==='phx_error'||m.event==='phx_close')weg();
      else if(m.event==='broadcast'&&m.payload&&m.payload.event==='v'){var p=m.payload.payload;if(p&&typeof p.von==='string'&&Array.isArray(p.m))p.m.forEach(function(x){if(x&&typeof x.type==='string')me.auf('post',{type:x.type,payload:x.payload,src:p.von});});}};
    w.onclose=w.onerror=weg;};
  Eigen.prototype.sende=function(z,l){return rpc('runde_ruf',{i:this.id,k:this.k,z:z,m:l});};
  Eigen.prototype.ende=function(){if(this.zu)return;this.zu=true;this.nr++;clearTimeout(this.neu);this.an=false;this.ruft=0;try{this.w.close();}catch(e){}if(this.id)rpc('runde_frei',{i:this.id,k:this.k},true).catch(function(){});};
  // Nach außen sieht beides zusammen aus wie die gewohnte Verbindung von PeerJS
  function Beide(peer){var me=this;me.p=peer;me.h={};me.weg={};me.post={};me.A=new Eigen(function(w,m){me.eigen(w,m);});me.an=false;me.zu=true;me.bAn=false;me.reserve();}
  Beide.prototype.on=function(n,f){(this.h[n]=this.h[n]||[]).push(f);return this;};
  Beide.prototype.emit=function(n,x){(this.h[n]||[]).slice().forEach(function(f){f(x);});};
  Beide.prototype.removeAllListeners=function(){this.h={};return this;};
  // Reserve: die ursprüngliche Verbindung, deren Meldungen hier ankommen statt direkt bei PeerJS
  Beide.prototype.reserve=function(){var me=this,o={_options:me.p._options,disconnected:false,_handleMessage:function(m){if(me.B===b)me.fremd(m);},emitError:function(){},disconnect:function(){if(me.B===b)me.bWeg();},_abort:function(){if(me.B===b)me.bWeg();}},b=alt.call(o);me.B=b;return b;};
  Beide.prototype.bWeg=function(){var me=this;me.bAn=false;me.bTot=true;try{me.B.close();}catch(e){}me.B=null;if(me.zu)return;me.pruef();clearTimeout(me.bNeu);me.bNeu=setTimeout(function(){if(me.zu)return;me.reserve().start(me.id,me.tok);},15000+Math.random()*5000);};
  Beide.prototype.fremd=function(m){var me=this;if(m.type==='OPEN'){me.bAn=true;me.bTot=false;if(!me.an){if(me.aTot)me.offen();else setTimeout(function(){if(!me.zu&&!me.an&&me.bAn)me.offen();},4000);}return;}
    // Belegt zählt auf der Reserve nur, solange der eigene Weg nicht geht
    if(m.type==='ID-TAKEN'){me.bBelegt=!me.an;return me.bWeg();}if(m.type==='ERROR'||m.type==='INVALID-KEY')return me.bWeg();
    if(m.type==='HEARTBEAT')return;if(m.type!=='EXPIRE'&&m.type!=='LEAVE')me.weg[m.src]='B';me.emit('message',m);};
  Beide.prototype.offen=function(){this.an=true;this.emit('message',{type:'OPEN'});};
  Beide.prototype.eigen=function(w,m){var me=this;if(me.zu)return;if(w==='post'){me.weg[m.src]='A';return me.emit('message',m);}
    if(w==='an'){me.aTot=false;if(!me.an)me.offen();return;}
    if(w==='belegt'){if(me.an&&!me.A.zu&&me.bAn&&!/tisch-\d+$/.test(me.id))return;me.emit('message',{type:'ID-TAKEN'});return;}
    me.aTot=true;if(!me.an&&me.bAn)me.offen();me.pruef();};
  // Geht am Anfang gar nichts, erfährt es die App wie gewohnt und versucht es neu. Später heilt sich die Verbindung selbst
  Beide.prototype.pruef=function(){var me=this;if(me.zu||me.an||!me.aTot||!me.bTot)return;if(me.bBelegt){me.bBelegt=false;return me.emit('message',{type:'ID-TAKEN'});}me.close();me.emit('disconnected');};
  Beide.prototype.start=function(id,tok){var me=this;if(!me.zu)return;me.id=id;me.tok=tok;me.zu=false;me.an=false;me.aTot=me.bTot=me.bBelegt=false;me.A.start(id);(me.B||me.reserve()).start(id,tok);};
  Beide.prototype.send=function(m){var me=this,z=m.dst;if(me.zu||!z)return;if(m.type==='HEARTBEAT')return;if(m.type==='OFFER'&&me.A.an)me.weg[z]='A';
    if(!me.A.an||me.weg[z]==='B')return me.sendB(m);var p=me.post[z];if(p){p.push(m);return;}me.post[z]=[m];/* kurz sammeln, dann alles auf einmal */setTimeout(function(){me.leer(z,0);},m.type==='CANDIDATE'?60:10);};
  Beide.prototype.leer=function(z,n){var me=this,l=me.post[z],i=l&&l.length;if(!i||me.zu){delete me.post[z];return;}l=l.slice(0,50);
    me.A.sende(z,l.map(function(m){return{type:m.type,payload:m.payload};})).then(function(r){if(r!=='ok')throw r;me.post[z].splice(0,l.length);me.leer(z,0);}).catch(function(r){if(me.zu)return;if(r==='fremd'&&me.A.weg)me.A.weg();if(typeof r!=='string'&&n<1)return setTimeout(function(){me.leer(z,n+1);},300);
      var a=me.post[z]||[];delete me.post[z];me.weg[z]='B';if(me.bAn)a.forEach(function(m){me.sendB(m);});else if(a.some(function(m){return m.type==='OFFER';}))me.emit('message',{type:'EXPIRE',src:z});});};
  Beide.prototype.sendB=function(m){if(this.B&&this.bAn)this.B.send(m);else if(m.type==='OFFER')this.emit('message',{type:'EXPIRE',src:m.dst});};
  Beide.prototype.close=function(){if(this.zu)return;this.zu=true;this.an=false;this.post={};clearTimeout(this.bNeu);this.A.ende();this.A=new Eigen(this.A.auf);this.bAn=false;if(this.B)try{this.B.close();}catch(e){}this.B=null;};
  var ALLE=[];PP._createServerConnection=function(){var me=this,b=new Beide(me);ALLE=ALLE.filter(function(x){return!x.zu;});ALLE.push(b);b.on('message',function(m){me._handleMessage(m);});b.on('disconnected',function(){if(!me.disconnected){me.emitError('network','Lost connection to server.');me.disconnect();}});return b;};
  // Seite zu: Platz sofort freigeben, damit derselbe Tisch gleich wieder aufmachen kann
  addEventListener('pagehide',function(e){if(!e.persisted)ALLE.forEach(function(b){if(!b.zu)b.A.ende();});});
  root.Vermittler={stand:function(){return ALLE.filter(function(b){return!b.zu;}).map(function(b){return{id:b.id,eigen:b.A.an,reserve:b.bAn,wege:b.weg};});}};
})(window);
