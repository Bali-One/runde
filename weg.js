// Wie die Kamerabilder zu diesem Fernseher kommen, je Person: 0 Video, 1 Einzelbilder direkt vom Handy, 2 Einzelbilder über den Haupttisch.
// Kommt auf einem Weg nichts an, geht es von selbst zum nächsten. Der letzte nutzt nur die Leitung, über die auch das Spiel läuft
(function(root){
  var NAME=['Video','Einzelbilder','Umweg über den Haupttisch'],WARTE=12000;
  // h: leute() [{id,name,kam}], video(id), ruf(id) Anruf oder null, ez Einzel.Empfang, melde() Stufen haben sich geändert, zeig() neu zeichnen
  function Weg(h){this.h=h;this.st={};this.x={};this.um={};}
  var P=Weg.prototype;
  P.stufe=function(i){return Math.max(this.h.ez.an?1:0,this.st[i]||0);};
  P.setz=function(i,n){this.st[i]=n;this.x[i]=null;var e=this.h.ez.B[i];if(e){delete this.h.ez.B[i];if(e.parentNode)e.remove();}};
  // Bild, das der Haupttisch weiterreicht. Nach einer Pause zählt das Handy vielleicht wieder von vorn, deshalb frisch anfangen
  P.nimm=function(i,d){if(this.stufe(i)!==2)return;var j=Date.now(),u=this.um[i];if(!u||j-u.j>3000){u=this.um[i]={on:function(n,f){if(n==='data')this.f=f;}};this.h.ez.nimm(u,function(){return i;});}u.j=j;u.f(d);};
  P.bild=function(i){if(this.stufe(i)){var e=this.h.ez.B[i];return!!e&&e.n>0&&Date.now()-e.zeit<4000;}var v=this.h.video(i),q=v&&v.getVideoPlaybackQuality?v.getVideoPlaybackQuality().totalVideoFrames:v&&v.webkitDecodedFrameCount;return!!v&&v.videoWidth>0&&v.currentTime>0&&q!==0;};
  P.takt=function(){var t=this,neu=false,j=Date.now();this.h.leute().forEach(function(p){var i=p.id,x=t.x[i]||(t.x[i]={seit:j,alt:t.x[i]&&t.x[i].alt});if(!p.kam){x.seit=j;return;}if(t.bild(i)){x.ok=true;x.seit=j;return;}
      // Stehendes Video hat einen eigenen Wächter in tisch.html, stehende Einzelbilder gehen hier weiter
      var s=t.stufe(i);if(x.ok&&!s)return;t.grund(i,x);if(j-x.seit<(x.ok?6000:WARTE))return;var da=s&&t.h.ez.ein&&j-(t.h.ez.ein[i]||0)<2500;
      if(da){/* kommt an, wird nur nicht gemalt: andere Art zu malen, der Weg selbst ist gut */if((t.mal||0)<2){t.mal=(t.mal||0)+1;t.merk(i,x.g);t.h.ez.weiter();t.x={};}return;}
      if(s<2){t.merk(i,(x.ok?'blieb stehen, ':'')+(x.g||'nichts angekommen'));t.setz(i,s+1);neu=true;}});if(neu){this.h.melde();this.h.zeig();}};
  P.merk=function(i,g){this.war=this.war||{};var l=this.war[i]=this.war[i]||[];l.push(NAME[this.stufe(i)]+': '+g);this.war[i]=l.slice(-4);};
  // Warum kein Bild? Für die Prüfung am Handy des Spielleiters
  P.grund=function(i,x){if(this.stufe(i)){var ein=this.h.ez.ein&&this.h.ez.ein[i];x.g=ein&&Date.now()-ein<2500?'Bilder kommen an, werden aber nicht gemalt':ein?'es kommen keine Bilder mehr':'keine Verbindung';return;}var a=this.h.ruf(i),c=a&&a.peerConnection;if(!c){x.g='kein Anruf angekommen';return;}var z=c.iceConnectionState;if(z!=='connected'&&z!=='completed'){x.g='Leitung kommt nicht zustande ('+z+')';return;}if(!c.getStats)return;var v=this.h.video(i);c.getStats().then(function(st){var r=null,co={};st.forEach(function(e){if(e.type==='codec')co[e.id]=e.mimeType;if(e.type==='inbound-rtp'&&(e.kind||e.mediaType)==='video')r=e;});if(!r){x.g='Leitung steht, aber kein Video';return;}var f=String(co[r.codecId]||'').replace('video/','');x.g=!(r.packetsReceived>0)?'Leitung steht, es kommt nichts':!(r.framesDecoded>0)?'Video kommt an, der Fernseher kann es nicht lesen'+(f?' ('+f+')':''):'Video wird gelesen, aber nicht angezeigt ('+[f,v?v.videoWidth+'x'+v.videoHeight:'kein Videofeld',v&&v.paused?'angehalten':'',v&&v.pf||'',v?'Zustand '+v.readyState:''].filter(Boolean).join(', ')+')';},function(){});};
  // Von Hand weiter: Video, Einzelbilder, Umweg, dann zwei andere Arten zu malen, dann von vorn
  P.weiter=function(){var t=this,l=this.h.leute(),m=l.reduce(function(a,p){return Math.max(a,t.stufe(p.id));},0),ez=this.h.ez;if(m===2){ez.weiter();if(ez.weg)return this.h.zeig();}var n=m===2?0:m+1;l.forEach(function(p){t.setz(p.id,n);});this.h.melde();this.h.zeig();};
  P.lage=function(){var t=this,l=this.h.leute();return{g:geraet(),l:l.map(function(p){var i=p.id,s=t.stufe(i),e=t.h.ez.B[i],x=t.x[i]||{},ok=t.bild(i),w=(t.war&&t.war[i]||[]).join('; ');return p.name+': '+(!p.kam?'Handy schickt gerade kein Bild':(ok?'Bild da':x.ok?'Bild steht':'noch kein Bild')+', '+NAME[s]+(s&&t.h.ez.weg?' (Anzeigeart '+(t.h.ez.weg+1)+')':'')+(s&&ok&&e?', '+e.fps+' pro Sekunde':'')+(!ok&&x.g?' ('+x.g+')':''))+(w?'. Vorher ging nicht: '+w:'');})};};
  function geraet(){var u=navigator.userAgent,m=/Titan|Philips|NETTV/i.test(u)?'Philips':/Web0S|webOS/i.test(u)?'LG':/Tizen/i.test(u)?'Samsung':/BRAVIA/i.test(u)?'Sony':/VIDAA|Hisense/i.test(u)?'Hisense':/AFT[A-Z]/.test(u)?'Fire TV':/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(u)?'Android':/Windows|Macintosh|CrOS|Linux/.test(u)?'Computer':'Gerät',v=(u.match(/Chrome\/(\d+)/)||[])[1],s=(u.match(/Version\/([\d.]+)/)||[])[1];return m+(v?', Chrome '+v:s?', Safari '+s:'');}
  root.Weg=Weg;
})(window);
