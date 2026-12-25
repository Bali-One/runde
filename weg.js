// Wie die Kamerabilder zu diesem Fernseher kommen, je Person: 0 Video, 1 Einzelbilder direkt vom Handy, 2 Einzelbilder über den Haupttisch.
// Kommt auf einem Weg nichts an, geht es von selbst zum nächsten. Der letzte nutzt nur die Leitung, über die auch das Spiel läuft
(function(root){
  var NAME=['Video','Einzelbilder','Umweg über den Haupttisch'],WARTE=12000;
  // h: leute() [{id,name,kam}], video(id), ruf(id) Anruf oder null, ez Einzel.Empfang, melde() Stufen haben sich geändert, zeig() neu zeichnen
  function Weg(h){this.M={};this.feld={};this.h=h;this.st={};this.x={};this.um={};}
  var P=Weg.prototype;
  P.stufe=function(i){return Math.max(this.h.ez.an?1:0,this.st[i]||0);};
  // Manche Fernseher (Philips mit Titan OS) entschlüsseln das Video, ihr Videofeld startet aber nie. Dann die fertigen Bilder selbst abholen und malen
  P.kann=function(){return typeof root.MediaStreamTrackProcessor==='function';};
  P.malen=function(i){var t=this,st=this.h.strom(i),tr=st&&st.getVideoTracks()[0];if(!tr||!this.kann())return false;var kl=tr.clone(),r;try{r=new root.MediaStreamTrackProcessor({track:kl}).readable.getReader();}catch(x){kl.stop();return false;}
    var e=document.createElement('div'),c=document.createElement('canvas'),k=c.getContext('2d');e.className='cam';e.bild=c;e.appendChild(c);e.readyState=4;e.paused=false;e.play=function(){return Promise.resolve();};e.n=e.fps=e.fn=0;e.ft=e.zeit=Date.now();e.strom=st;e.vz=85;e.tz=performance.now();var wart=[],frei=[],lz=false;this.M[i]=e;
    var zeigen=function(){var j=performance.now(),l=null;while(wart.length&&j-wart[0].t>=(j<(e.haltBis||0)?e.halt:0)){if(l)frei.push(l.c);l=wart.shift();}if(l){try{k.drawImage(l.c,0,0);}catch(x){}e.tz=l.t;frei.push(l.c);}if(wart.length&&t.M[i]===e)requestAnimationFrame(zeigen);else lz=false;};
    var aus=function(){try{r.cancel().catch(function(){});}catch(x){}kl.stop();},f=function(){r.read().then(function(q){var b=q.value;if(q.done||t.M[i]!==e){if(b)b.close();return aus();}var w=b.displayWidth,h=b.displayHeight,neu=c.width!==w||c.height!==h||!e.n;if(neu){c.width=w;c.height=h;}var jt=performance.now(),tz=jt-e.vz;e.videoWidth=w;e.videoHeight=h;
      // Liegt gerade etwas auf dem Gesicht, wartet das Bild kurz auf die Zahlen vom Handy. Sonst sofort zeigen
      if(e.halt&&jt<(e.haltBis||0)&&!neu&&wart.length<8){var z=frei.pop()||document.createElement('canvas');if(z.width!==w||z.height!==h){z.width=w;z.height=h;}try{z.getContext('2d').drawImage(b,0,0,w,h);}catch(x){}wart.push({c:z,t:tz});if(!lz){lz=true;requestAnimationFrame(zeigen);}}else{wart.length=0;try{k.drawImage(b,0,0,w,h);}catch(x){}e.tz=tz;}
      b.close();e.n++;e.fn++;e.zeit=Date.now();if(e.zeit-e.ft>2000){e.fps=Math.round(e.fn/(e.zeit-e.ft)*1000);e.fn=0;e.ft=e.zeit;}if(neu)t.h.zeig();f();},aus);};f();return true;};
  // Auf Fernsehern gar kein Videofeld benutzen: dort flackert es am Anfang, liegt über allem oder bleibt schwarz
  P.gleich=function(i){if(root.Spiegel!==false||this.stufe(i)||this.feld[i]||!this.kann()||/[?&]feld/.test(location.search))return false;if(!this.M[i]&&!this.malen(i)){this.feld[i]=1;return false;}return true;};
  // Wie lange braucht ein Bild vom Handy bis hierher: Verpacken und Auspacken fest, der Puffer gemessen
  P.puffer=function(){var t=this;Object.keys(this.M).forEach(function(i){var e=t.M[i],a=t.h.ruf(i),c=a&&a.peerConnection;if(!c||!c.getStats)return;c.getStats().then(function(st){st.forEach(function(q){if(q.type!=='inbound-rtp'||(q.kind||q.mediaType)!=='video'||!q.jitterBufferEmittedCount)return;var n=q.jitterBufferEmittedCount-(e.jn||0),d=q.jitterBufferDelay-(e.jd||0);e.jn=q.jitterBufferEmittedCount;e.jd=q.jitterBufferDelay;if(n>0)e.vz=e.vz*.4+.6*(45+Math.max(0,Math.min(400,d/n*1000)));});},function(){});});};
  P.ohne=function(i){var e=this.M[i];delete this.M[i];if(e&&e.parentNode)e.remove();};
  P.setz=function(i,n){this.ohne(i);this.st[i]=n;this.x[i]=null;var e=this.h.ez.B[i];if(e){delete this.h.ez.B[i];if(e.parentNode)e.remove();}};
  // Bild, das der Haupttisch weiterreicht. Nach einer Pause zählt das Handy vielleicht wieder von vorn, deshalb frisch anfangen
  P.nimm=function(i,d){if(this.stufe(i)!==2)return;var j=Date.now(),u=this.um[i];if(!u||j-u.j>3000){u=this.um[i]={on:function(n,f){if(n==='data')this.f=f;}};this.h.ez.nimm(u,function(){return i;});}u.j=j;u.f(d);};
  P.bild=function(i){var m=this.M[i];if(m)return m.n>0&&Date.now()-m.zeit<4000;if(this.stufe(i)){var e=this.h.ez.B[i];return!!e&&e.n>0&&Date.now()-e.zeit<4000;}var v=this.h.video(i),q=v&&v.getVideoPlaybackQuality?v.getVideoPlaybackQuality().totalVideoFrames:v&&v.webkitDecodedFrameCount;return!!v&&v.videoWidth>0&&v.currentTime>0&&q!==0;};
  P.takt=function(){var t=this,neu=false,j=Date.now();this.h.leute().forEach(function(p){var i=p.id,x=t.x[i]||(t.x[i]={seit:j,alt:t.x[i]&&t.x[i].alt});var ma=t.M[i],sm=t.h.strom(i);if(ma&&!sm){t.ohne(i);ma=null;}if(ma&&sm!==ma.strom){t.ohne(i);t.malen(i);x.seit=j;}if(!p.kam){x.seit=j;return;}if(ma&&!t.M[i])return;
      if(t.M[i]&&!t.M[i].n&&j-x.seit>5000&&!t.feld[i]){t.merk(i,'selbst gemalt: es kommt nichts');t.ohne(i);t.feld[i]=1;x.seit=j;t.h.zeig();return;}
      if(t.bild(i)){x.ok=true;x.seit=j;
        // Bilder kommen, sind aber völlig schwarz: Das kann dieser Fernseher nicht lesen. Eine echte Kamera rauscht auch im Dunkeln
        var m=t.M[i];if(m&&!t.stufe(i)){if(j-(m.hz||0)>1500){m.hz=j;m.schw=root.Einzel.hell(m.bild)<4?(m.schw||0)+1:0;}if(m.schw>3){t.merk(i,'Video kommt an, ist aber schwarz');t.setz(i,1);t.h.melde();t.h.zeig();}}return;}
      // Stehendes Video hat einen eigenen Wächter in tisch.html, stehende Einzelbilder gehen hier weiter
      var s=t.stufe(i);if(x.ok&&!s&&!t.M[i])return;t.grund(i,x);
      var vf=t.h.video(i);if(!s&&!t.M[i]&&sm&&vf&&!vf.videoWidth&&j-x.seit>(merkt()?1500:5000)&&t.malen(i)){t.merk(i,x.g||'Videofeld startet nicht');merkt(1);x.seit=j;return;}if(j-x.seit<(x.ok?6000:WARTE))return;var da=s&&t.h.ez.ein&&j-(t.h.ez.ein[i]||0)<2500;
      if(da){/* kommt an, wird nur nicht gemalt: andere Art zu malen, der Weg selbst ist gut */if((t.mal||0)<2){t.mal=(t.mal||0)+1;t.merk(i,x.g);t.h.ez.weiter();t.x={};}return;}
      if(!s&&x.ok&&!(x.fr&&j-x.fr<180000)){/* erst einmal frisch verbinden */x.fr=j;x.seit=j;t.h.frisch(i);return;}
      if(s<2){t.merk(i,(x.ok?'blieb stehen, ':'')+(x.g||'nichts angekommen'));t.setz(i,s+1);neu=true;}});if(neu){this.h.melde();this.h.zeig();}};
  P.merk=function(i,g){this.war=this.war||{};var l=this.war[i]=this.war[i]||[];l.push(NAME[this.stufe(i)]+': '+g);this.war[i]=l.slice(-4);};
  // Warum kein Bild? Für die Prüfung am Handy des Spielleiters
  P.grund=function(i,x){if(this.M[i]){x.g='selbst gemalt, es kommt nichts';return;}if(this.stufe(i)){var ein=this.h.ez.ein&&this.h.ez.ein[i];x.g=ein&&Date.now()-ein<2500?'Bilder kommen an, werden aber nicht gemalt':ein?'es kommen keine Bilder mehr':'keine Verbindung';return;}var a=this.h.ruf(i),c=a&&a.peerConnection;if(!c){x.g='kein Anruf angekommen';return;}var z=c.iceConnectionState;if(z!=='connected'&&z!=='completed'){x.g='Leitung kommt nicht zustande ('+z+')';return;}if(!c.getStats)return;var v=this.h.video(i);c.getStats().then(function(st){var r=null,co={};st.forEach(function(e){if(e.type==='codec')co[e.id]=e.mimeType;if(e.type==='inbound-rtp'&&(e.kind||e.mediaType)==='video')r=e;});if(!r){x.g='Leitung steht, aber kein Video';return;}var f=String(co[r.codecId]||'').replace('video/','');x.g=!(r.packetsReceived>0)?'Leitung steht, es kommt nichts':!(r.framesDecoded>0)?'Video kommt an, der Fernseher kann es nicht lesen'+(f?' ('+f+')':''):'Video wird gelesen, aber nicht angezeigt ('+[f,v?v.videoWidth+'x'+v.videoHeight:'kein Videofeld',v&&v.paused?'angehalten':'',v&&v.pf||'',v?'Zustand '+v.readyState:''].filter(Boolean).join(', ')+')';},function(){});};
  // Von Hand weiter: Video, Einzelbilder, Umweg, dann zwei andere Arten zu malen, dann von vorn
  P.weiter=function(){var t=this,l=this.h.leute(),m=l.reduce(function(a,p){return Math.max(a,t.stufe(p.id));},0),ez=this.h.ez;if(m===2){ez.weiter();if(ez.weg)return this.h.zeig();}var n=m===2?0:m+1;l.forEach(function(p){t.setz(p.id,n);});this.h.melde();this.h.zeig();};
  P.lage=function(){var t=this,l=this.h.leute();return{g:geraet(),l:l.map(function(p){var i=p.id,s=t.stufe(i),e=t.h.ez.B[i],x=t.x[i]||{},ok=t.bild(i),w=(t.war&&t.war[i]||[]).join('; ');return p.name+': '+(!p.kam?'Handy schickt kein Bild'+(KEIN[p.kg]?', '+KEIN[p.kg]:''):(ok?'Bild da':x.ok?'Bild steht':'noch kein Bild')+', '+NAME[s]+(t.M[i]?' selbst gemalt':'')+(s&&t.h.ez.weg?' (Anzeigeart '+(t.h.ez.weg+1)+')':'')+(ok&&(e=t.M[i]||s&&e)?', '+e.fps+' pro Sekunde':'')+(!ok&&x.g?' ('+x.g+')':''))+(w?'. Vorher ging nicht: '+w:'');})};};
  function geraet(){var u=navigator.userAgent,m=/Titan|Philips|NETTV/i.test(u)?'Philips':/Web0S|webOS/i.test(u)?'LG':/Tizen/i.test(u)?'Samsung':/BRAVIA/i.test(u)?'Sony':/VIDAA|Hisense/i.test(u)?'Hisense':/AFT[A-Z]/.test(u)?'Fire TV':/iPhone/.test(u)?'iPhone':/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?'iPad':/Android/.test(u)?'Android':/Windows|Macintosh|CrOS|Linux/.test(u)?'Computer':'Gerät',v=(u.match(/Chrome\/(\d+)/)||[])[1],s=(u.match(/Version\/([\d.]+)/)||[])[1];return m+(v?', Chrome '+v:s?', Safari '+s:'');}
  // Hat das Videofeld hier schon einmal versagt, beim nächsten Mal nicht mehr lange warten
  function merkt(n){try{if(n)localStorage.setItem('mm_malen','1');return localStorage.getItem('mm_malen')==='1';}catch(e){return false;}}
  var KEIN={aus:'Kamera beim Hinsetzen ausgeschaltet',nein:'Kamera nicht erlaubt',belegt:'Kamera von einer anderen App belegt',fehlt:'keine Kamera gefunden',zu:'Seite nicht vorne offen oder Bildschirm aus',ende:'Kamera wurde unterbrochen'};
  root.Weg=Weg;
})(window);
