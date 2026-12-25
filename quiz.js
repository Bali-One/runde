// Quiz, Schätzfragen, Höher oder tiefer, Reaktion, Grimassen: reine Spielregeln. Läuft nur auf dem Tisch-Gerät.
// tv(): was alle am Fernseher sehen. hd(id): was nur dieser Spieler auf dem Handy sieht.
(function(root){
  var W=root.Wissen||(typeof require!=='undefined'&&require('./wissen.js')),P=root.Party||(typeof require!=='undefined'&&require('./party.js')),mische=P.mische;
  var zahl=function(n){return Math.abs(n)<1000?String(n).replace('.',','):String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g,'.');};
  var GEM={
    beginn:function(pl){this.neu(pl);this.s.forEach(function(x){x.punkte=0;});this.nr=0;this.plus={};this.marke={};},
    da:function(j){var l=j-this.seit;return this.s.filter(function(x){return x.p.da||(!x.p.weg&&l<8000);});},
    gib:function(id,n){this.finde(id).punkte+=n;this.plus[id]=(this.plus[id]||0)+n;},
    schluss:function(j){var m=Math.max.apply(null,this.s.map(function(x){return x.punkte;}));this.sieger=m>0?this.s.filter(function(x){return x.punkte===m;}).map(function(x){return x.id;}):[];this.sieger.forEach(function(i){this.finde(i).p.siege++;},this);this.geh('ende',j);},
    dran:function(){return null;},
    rang:function(){return this.s.slice().sort(function(a,b){return b.punkte-a.punkte;}).map(function(x){return{id:x.id,z:x.punkte};});},
    offen:function(){var t=this,s={},e=this.phase==='ende',ein=this.zeigFertig&&this.zeigFertig();this.s.forEach(function(x){var p=t.plus&&t.plus[x.id];s[x.id]={z:x.punkte,m:t.marke&&t.marke[x.id]||(t.phase==='loesung'&&p?(p>0?'+':'')+p:ein&&t.ok[x.id]?'fertig':'')};});
      return{spiel:this.spiel,dran:this.dran(),schild:s,sieger:e?this.sieger:null,tv:this.phase==='aus'?null:e?{k:'rang',l:this.rang()}:this.tv()};},
    sicht:function(id,j){if(!this.finde(id))return null;var e=this.phase==='ende',h=this.huelle(id,j,{dran:this.dran()===id,hd:e?{k:'rang',t:this.sieger.indexOf(id)>=0?'Du hast gewonnen!':'Vorbei',l:this.rang()}:this.hd(id)});h.t='szene';h.offen={spiel:this.spiel,dran:this.dran(),nr:this.nr,wdh:this.wdh||0};h.ich.punkte=this.finde(id).punkte;return h;},
    alleOk:function(j){var t=this,d=this.da(j);return d.length>0&&d.every(function(x){return t.ok[x.id];});}
  };
  function mach(n,z,m){return P.mach(n,z,Object.assign({},GEM,m));}

  // ---------- Buzzer-Quiz ----------
  var Quiz=mach('quiz',{lesen:4500,frage:20e3,antwort:9e3,loesung:6e3},{
    start:function(pl,j,opt){if(pl.length<2)return false;this.beginn(pl);this.fragen=this.ziehe(W.quiz[opt&&opt.wort]||W.quiz.alle,10);this.gehabt=this.gehabt.concat(this.fragen);this.naechste(j);return true;},
    naechste:function(j){var q=this.fragen[this.nr];this.opt=mische(q.slice(1));this.richtig=q[1];this.raus=[];this.zu={};this.wer=null;this.plus={};this.marke={};this.wdh=0;this.buzz={};this.erst=0;this.geh('lesen',j);},
    dran:function(){return this.phase==='antwort'||(this.phase==='loesung'&&this.wer)?this.wer:null;},
    tu:function(id,m,j){if(m.t!=='fest'||!this.finde(id))return false;
      if(this.phase==='frage'&&m.was==='buzz'&&!this.zu[id]&&!(id in this.buzz)){var ms=+m.ziel;this.buzz[id]=isFinite(ms)&&ms>=0?Math.max(0,Math.min(20000,ms)):20000;if(!this.erst)this.erst=j;return true;}
      if(this.phase==='antwort'&&id===this.wer&&this.opt.indexOf(m.ziel)>=0&&this.raus.indexOf(m.ziel)<0){this.werte(m.ziel,j);return true;}return false;},
    werte:function(a,j){var t=this;if(a===this.richtig){this.gib(this.wer,100);this.marke[this.wer]='';this.melde({art:'richtig',wer:this.wer});this.geh('loesung',j);return;}
      if(a)this.raus.push(a);this.zu[this.wer]=true;this.gib(this.wer,-50);this.marke[this.wer]='raus';this.melde({art:'falsch',wer:this.wer});this.wer=null;this.buzz={};this.erst=0;this.wdh++;
      if(this.raus.length>2||!this.da(j).some(function(x){return!t.zu[x.id];})){this.marke={};this.geh('loesung',j);}else this.geh('frage',j);},
    uhr:function(j){if(!this.laeuft())return false;var t=this,ab=j>=this.bis;
      if(this.phase==='lesen'&&ab){this.geh('frage',j);return true;}
      if(this.phase==='frage'){var k=Object.keys(this.buzz);if(k.length&&(j-this.erst>380||k.length>=this.s.filter(function(x){return x.p.da&&!t.zu[x.id];}).length)){this.wer=k.sort(function(a,b){return t.buzz[a]-t.buzz[b];})[0];this.melde({art:'buzzer',wer:this.wer});this.geh('antwort',j);return true;}if(ab){this.marke={};this.geh('loesung',j);return true;}}
      if(this.phase==='antwort'&&ab){this.werte(null,j);return true;}
      if(this.phase==='loesung'&&ab){if(++this.nr<this.fragen.length)this.naechste(j);else{this.nr--;this.plus={};this.schluss(j);}return true;}return false;},
    tv:function(){var p=this.phase,t=this,l=p==='loesung';return{k:'frage',kopf:'Frage '+(this.nr+1)+' von '+this.fragen.length,u:p==='lesen'?'Lest erst einmal. Gleich wird der Buzzer frei.':p==='frage'?'Buzzern, sobald du es weißt!':p==='antwort'?'§'+this.wer+'§ hat gebuzzert und antwortet.':this.wer?'Richtig! 100 Punkte für §'+this.wer+'§.':'Das hat keiner gewusst.',f:this.fragen[this.nr][0],o:p==='lesen'?null:this.opt.map(function(o){return{x:o,s:l&&o===t.richtig?'gut':t.raus.indexOf(o)>=0?'aus':l?'matt':''};})};},
    hd:function(id){var p=this.phase,t=this,f=this.fragen[this.nr][0];if(p==='lesen')return{k:'text',t:'Gleich geht’s los',u:f};
      if(p==='frage')return this.zu[id]?{k:'text',t:'Leider falsch',u:'Bei dieser Frage bist du raus.'}:{k:'buzz',t:'Weißt du es?',u:f};
      if(p==='antwort')return id===this.wer?{k:'opt',t:'Was ist richtig?',u:f,o:this.opt.map(function(o){return{x:o,aus:t.raus.indexOf(o)>=0};})}:{k:'text',t:'§'+this.wer+'§ war schneller',u:'Vielleicht ist es ja falsch.'};
      var pl=this.plus[id]||0;return{k:'text',t:pl>0?'Richtig! +100':pl<0?'Leider falsch: −50':'Die Lösung',u:'Richtig ist: '+this.richtig};}
  });

  // ---------- Schätzfragen ----------
  var Schaetz=mach('schaetz',{raten:50e3,loesung:10e3},{
    start:function(pl,j,opt){if(pl.length<2)return false;this.beginn(pl);this.fragen=this.ziehe(W.schaetz[opt&&opt.wort]||W.schaetz.alle,8);this.gehabt=this.gehabt.concat(this.fragen);this.naechste(j);return true;},
    naechste:function(j){this.plus={};this.marke={};this.wert=+this.fragen[this.nr][1];this.tipp={};this.geh('raten',j);},
    zeigFertig:function(){return this.phase==='raten';},
    tu:function(id,m,j){if(m.t!=='fest'||this.phase!=='raten'||!this.finde(id)||this.ok[id])return false;var s=String(m.ziel).replace(/\s/g,'').replace(/\.(?=\d{3}(\D|$))/g,'').replace(',','.'),n=parseFloat(s);if(!isFinite(n)||Math.abs(n)>1e12||s==='')return false;this.tipp[id]=n;this.ok[id]=true;return true;},
    uhr:function(j){if(!this.laeuft())return false;var t=this,ab=j>=this.bis;
      if(this.phase==='raten'&&(ab||this.alleOk(j))){var l=this.reih(),d=l.length?l[0].d:0;l.forEach(function(x){if(x.d===d)t.gib(x.id,x.d===0?150:100);});if(this.s.length>2){var z=l.filter(function(x){return x.d>d;});z.forEach(function(x){if(x.d===z[0].d)t.gib(x.id,50);});}this.geh('loesung',j);return true;}
      if(this.phase==='loesung'&&ab){if(++this.nr<this.fragen.length)this.naechste(j);else{this.nr--;this.plus={};this.schluss(j);}return true;}return false;},
    reih:function(){var t=this;return Object.keys(this.tipp).map(function(i){return{id:i,w:t.tipp[i],d:Math.abs(t.tipp[i]-t.wert)};}).sort(function(a,b){return a.d-b.d;});},
    fz:function(n){var e=this.fragen[this.nr][2];return(e?zahl(n):String(n))+(e?' '+e:'');},
    tv:function(){var t=this,q=this.fragen[this.nr],l=this.phase==='loesung';return{k:'schaetz',kopf:'Schätzfrage '+(this.nr+1)+' von '+this.fragen.length,u:l?'Wer am nächsten dran ist, bekommt die Punkte.':'Tippt eure Schätzung ins Handy. '+Object.keys(this.ok).length+' von '+this.s.length+' sind fertig.',f:q[0],wert:l?this.fz(this.wert):null,l:l?this.reih().map(function(x){return{id:x.id,x:t.fz(x.w)};}):null};},
    hd:function(id){var q=this.fragen[this.nr];if(this.phase==='raten')return this.ok[id]?{k:'text',t:'Deine Schätzung: '+this.fz(this.tipp[id]),u:'Warte auf die anderen.'}:{k:'zahl',t:q[0],u:'',e:q[2]};var p=this.plus[id]||0;return{k:'text',t:p?'+'+p+' Punkte':'Leider zu weit weg',u:'Richtig ist: '+this.fz(this.wert)+(id in this.tipp?'\nDein Tipp: '+this.fz(this.tipp[id]):'')};}
  });

  // ---------- Höher oder tiefer ----------
  var Hoeher=mach('hoeher',{raten:20e3,loesung:6500},{
    start:function(pl,j){if(pl.length<2)return false;this.beginn(pl);this.runden=10;this.serie={};this.naechste(j);return true;},
    paar:function(){for(var i=0;i<400;i++){var k=W.hoeher[Math.floor(Math.random()*W.hoeher.length)],d=mische(k.d).slice(0,2),a=d[0],b=d[1],s=[a[0],b[0]].sort().join('|');if(this.gehabt.indexOf(s)>=0&&i<300)continue;var ok=k.k?Math.abs(a[1]-b[1])>=k.q:Math.max(a[1],b[1])/Math.min(a[1],b[1])>=k.q;if(ok){this.gehabt.push(s);return{k:k,a:a,b:b,r:(a[1]>b[1])!==!!k.k?'a':'b'};}}},
    naechste:function(j){this.plus={};this.marke={};this.q=this.paar();this.geh('raten',j);},
    zeigFertig:function(){return this.phase==='raten';},
    tu:function(id,m){if(m.t!=='fest'||this.phase!=='raten'||!this.finde(id)||this.ok[id]||(m.ziel!=='a'&&m.ziel!=='b'))return false;this.wahl[id]=m.ziel;this.ok[id]=true;return true;},
    uhr:function(j){if(!this.laeuft())return false;var t=this,ab=j>=this.bis;if(this.phase==='raten'&&(ab||this.alleOk(j))){var w=this.wahl;this.s.forEach(function(x){if(w[x.id]===t.q.r){t.serie[x.id]=(t.serie[x.id]||0)+1;t.gib(x.id,100+Math.min(50,(t.serie[x.id]-1)*10));}else t.serie[x.id]=0;});this.geh('loesung',j);this.wahl=w;return true;}
      if(this.phase==='loesung'&&ab){if(++this.nr<this.runden)this.naechste(j);else{this.nr--;this.plus={};this.schluss(j);}return true;}return false;},
    fw:function(n){var e=this.q.k.e;return n<0?zahl(-n).replace('.','')+' v. Chr.':e?zahl(n)+' '+e:String(n);},
    tv:function(){var l=this.phase==='loesung',q=this.q,t=this,w=function(s){return Object.keys(t.wahl).filter(function(i){return t.wahl[i]===s;});};return{k:'paar',kopf:'Runde '+(this.nr+1)+' von '+this.runden,u:l?'Richtige Antworten in Folge bringen mehr Punkte.':'Tippt auf dem Handy. '+Object.keys(this.ok).length+' von '+this.s.length+' sind fertig.',f:q.k.f,a:{x:q.a[0],w:l?this.fw(q.a[1]):null,s:l?(q.r==='a'?'gut':'matt'):'',l:l?w('a'):[]},b:{x:q.b[0],w:l?this.fw(q.b[1]):null,s:l?(q.r==='b'?'gut':'matt'):'',l:l?w('b'):[]}};},
    hd:function(id){var q=this.q;if(this.phase==='raten')return this.ok[id]?{k:'text',t:'Dein Tipp: '+q[this.wahl[id]][0],u:'Warte auf die anderen.'}:{k:'zwei',t:q.k.f,u:'',a:q.a[0],b:q.b[0]};var g=this.wahl[id]===q.r;return{k:'text',t:g?'Richtig! +'+this.plus[id]:this.wahl[id]?'Leider falsch':'Zu langsam',u:q.a[0]+': '+this.fw(q.a[1])+'\n'+q.b[0]+': '+this.fw(q.b[1])+(g&&this.serie[id]>1?'\n'+this.serie[id]+' in Folge richtig':'')};}
  });

  // ---------- Reaktion ----------
  function aufgabe(alt){var R=W.reakt,arten=['farbe','tier','essen','star','wort','rechnen','gross'].filter(function(x){return x!==alt;}),a=mische(arten)[0],n=2+Math.floor(Math.random()*5),sig=[],i,ziel,f,k;
    if(a==='farbe'){ziel=mische(R.farben)[0];f=R.farben.filter(function(x){return x!==ziel;});for(i=0;i<n;i++)sig.push({c:mische(f)[0][1]});sig.push({c:ziel[1]});return{a:a,t:'Tippe bei '+ziel[0]+'!',s:sig,vor:{c:ziel[1]}};}
    if(a==='tier'||a==='essen'){var L=a==='tier'?R.tiere:R.essen;ziel=mische(L)[0];f=L.filter(function(x){return x!==ziel;});for(i=0;i<n;i++){k=mische(f)[0];sig.push({b:k[0],x:k[1]});}sig.push({b:ziel[0],x:ziel[1]});return{a:a,t:'Tippe bei: '+ziel[1]+'!',s:sig,vor:{b:ziel[0],x:ziel[1]}};}
    if(a==='star'){var ks=Object.keys(R.stars),z=mische(ks)[0];for(i=0;i<n;i++)sig.push({x:mische(R.stars[mische(ks.filter(function(q){return q!==z;}))[0]])[0]});sig.push({x:mische(R.stars[z])[0]});return{a:a,t:'Tippe, wenn '+z+' kommt!',s:sig};}
    if(a==='wort'){var paar=function(g){var x=mische(R.farben);return{x:x[0][0],f:x[g?0:1][1]};};for(i=0;i<n;i++)sig.push(paar(false));sig.push(paar(true));return{a:a,t:'Tippe, wenn das Wort die richtige Farbe hat!',s:sig};}
    if(a==='rechnen'){var re=function(g){var p=2+Math.floor(Math.random()*8),q=2+Math.floor(Math.random()*8),e=p+q;if(!g)e+=[-2,-1,1,2][Math.floor(Math.random()*4)];return{x:p+' + '+q+' = '+e};};for(i=0;i<n;i++)sig.push(re(false));sig.push(re(true));return{a:a,t:'Tippe, wenn die Rechnung stimmt!',s:sig};}
    for(i=0;i<n;i++)sig.push({x:String(10+Math.floor(Math.random()*40))});sig.push({x:String(51+Math.floor(Math.random()*49))});return{a:a,t:'Tippe, wenn die Zahl größer als 50 ist!',s:sig};}
  var Reakt=mach('reakt',{erklaer:5e3,lauf:20e3,loesung:6500},{
    start:function(pl,j){if(pl.length<2)return false;this.beginn(pl);this.runden=8;this.naechste(j);return true;},
    naechste:function(j){this.plus={};this.marke={};this.zeiten={};var alt=this.q&&this.q.a;this.q=aufgabe(alt);var ab=900,l=this.q.a==='star'||this.q.a==='rechnen'?1500:1000;this.q.s.forEach(function(x){x.ab=Math.round(ab);ab+=l+Math.random()*900;});this.geh('erklaer',j);},
    tu:function(id,m,j){if(m.t!=='fest'||this.phase!=='lauf'||!this.finde(id)||id in this.zeiten)return false;if(m.was==='falsch')this.zeiten[id]=-1;else if(m.was==='zeit'){var z=+m.ziel;if(!isFinite(z))return false;this.zeiten[id]=z<90?-1:Math.min(9999,Math.round(z));}else if(m.was==='nix')this.zeiten[id]=-2;else return false;this.ok[id]=true;return true;},
    uhr:function(j){if(!this.laeuft())return false;var t=this,ab=j>=this.bis;if(this.phase==='erklaer'&&ab){this.geh('lauf',j);this.bis=j+this.q.s[this.q.s.length-1].ab+5200;return true;}
      if(this.phase==='lauf'&&(ab||this.alleOk(j))){var l=this.s.filter(function(x){return t.zeiten[x.id]>0;}).sort(function(a,b){return t.zeiten[a.id]-t.zeiten[b.id];});l.forEach(function(x,i){t.gib(x.id,i===0?100:i===1?60:30);});this.s.forEach(function(x){var z=t.zeiten[x.id];if(z===-1)t.gib(x.id,-30);t.marke[x.id]=z>0?z+' ms':z===-1?'zu früh':'verpasst';});this.geh('loesung',j);return true;}
      if(this.phase==='loesung'&&ab){if(++this.nr<this.runden)this.naechste(j);else{this.nr--;this.plus={};this.marke={};this.schluss(j);}return true;}return false;},
    tv:function(){var p=this.phase,t=this;return{k:'reakt',kopf:'Runde '+(this.nr+1)+' von '+this.runden,u:p==='erklaer'?'Gleich geht es los. Schaut hierher oder aufs Handy, beides läuft gleich.':p==='lauf'?this.q.t:'Falsch getippt kostet 30 Punkte.',f:this.q.t,vor:p==='erklaer'?this.q.vor||null:null,s:p==='lauf'?this.q.s:null,l:p==='loesung'?this.s.slice().sort(function(a,b){var x=t.zeiten[a.id],y=t.zeiten[b.id];return(x>0?x:99999)-(y>0?y:99999);}).map(function(x){return{id:x.id,x:t.marke[x.id]};}):null};},
    hd:function(id){var p=this.phase;if(p==='erklaer')return{k:'text',t:this.q.t,u:'Mach dich bereit. Zu früh tippen kostet Punkte.'};if(p==='lauf')return{k:'tap',t:this.q.t,s:this.q.s,fertig:id in this.zeiten,nr:this.nr};var z=this.zeiten[id],pl=this.plus[id]||0;return{k:'text',t:z>0?z+' Millisekunden':z===-1?'Zu früh oder falsch':'Verpasst',u:(pl>0?'+':'')+pl+' Punkte'};}
  });

  // ---------- Grimassen ----------
  var Grimasse=mach('grimasse',{mach:12e3,wahl:30e3,raten:50e3,loesung:7e3},{
    start:function(pl,j){if(pl.length<2)return false;this.beginn(pl);this.zwei=pl.length===2;this.runden=6;this.naechste(j);return true;},
    naechste:function(j){this.plus={};this.marke={};this.g=this.ziehe(W.grimassen,1)[0];this.gehabt.push(this.g);var t=this;if(this.zwei){this.macher=this.reihe[this.nr%this.reihe.length];this.opt=mische([this.g[1]].concat(mische(W.grimassen.filter(function(x){return x!==t.g;})).slice(0,3).map(function(x){return x[1];})));this.geh('raten',j);}else this.geh('mach',j);},
    dran:function(){return this.zwei&&this.laeuft()?this.macher:null;},
    zeigFertig:function(){return this.phase==='wahl';},
    tu:function(id,m){if(m.t!=='fest'||!this.finde(id)||this.ok[id])return false;if(this.phase==='wahl'){if(m.ziel===id||!this.finde(m.ziel))return false;this.wahl[id]=m.ziel;this.ok[id]=true;return true;}
      if(this.phase==='raten'&&id!==this.macher&&this.opt.indexOf(m.ziel)>=0){this.wahl[id]=m.ziel;this.ok[id]=true;return true;}return false;},
    uhr:function(j){if(!this.laeuft())return false;var t=this,ab=j>=this.bis,p=this.phase,w=this.wahl;
      if(p==='mach'&&ab){this.geh('wahl',j);return true;}
      if(p==='wahl'&&(ab||this.alleOk(j))){Object.keys(w).forEach(function(i){t.gib(w[i],50);});this.geh('loesung',j);this.wahl=w;return true;}
      if(p==='raten'){var r=this.reihe.filter(function(i){return i!==t.macher;})[0];if(ab||this.ok[r]||(!this.finde(r).p.da&&j-this.seit>15000)){this.treffer=w[r]===this.g[1];if(this.treffer){this.gib(r,100);this.gib(this.macher,50);}this.geh('loesung',j);this.wahl=w;return true;}}
      if(p==='loesung'&&ab){if(++this.nr<this.runden)this.naechste(j);else{this.nr--;this.plus={};this.schluss(j);}return true;}return false;},
    tv:function(){var p=this.phase,z=this.zwei,m=this.macher;return{k:'grim',kopf:'Runde '+(this.nr+1)+' von '+this.runden,u:p==='mach'?'Alle nachmachen! Wenn die Zeit um ist, wird das Bild eingefroren.':p==='wahl'?'Wer war am besten? Wählt auf dem Handy.':p==='raten'?'Schau §'+m+'§ genau ins Gesicht und rate auf dem Handy.':z?(this.treffer?'Richtig erkannt!':'Leider nicht erkannt.'):'Jede Stimme bringt 50 Punkte.',f:p==='raten'?'§'+m+'§ macht ein Gesicht':z?'Gemeint war:':p==='mach'?'Mach dieses Gesicht:':'Das Gesicht war:',b:p==='raten'?null:this.g[0],x:p==='raten'?null:this.g[1],foto:!z&&(p==='wahl'||p==='loesung')};},
    hd:function(id){var p=this.phase;if(p==='mach')return{k:'bild',t:'Mach dieses Gesicht',u:'Schau in die Kamera!',b:this.g[0],x:this.g[1]};if(p==='wahl')return this.ok[id]?{k:'text',t:'Fertig',u:'Warte auf die anderen.'}:{k:'namen',t:'Wer war am besten?',u:'Schau auf den Fernseher.',l:this.s.filter(function(x){return x.id!==id;}).map(function(x){return x.id;})};
      if(p==='raten')return id===this.macher?{k:'bild',t:'Nur du siehst das',u:'Mach dieses Gesicht in die Kamera. Nicht sprechen!',b:this.g[0],x:this.g[1]}:{k:'opt',t:'Welches Gesicht ist das?',u:'Lass dir Zeit, du hast nur einen Versuch.',o:this.opt.map(function(o){return{x:o};})};
      var pl=this.plus[id]||0;return{k:'text',t:pl?'+'+pl+' Punkte':'Keine Punkte',u:'Es war: '+this.g[1]};}
  });
  root.Quiz={quiz:Quiz,schaetz:Schaetz,hoeher:Hoeher,reakt:Reakt,grimasse:Grimasse,GEM:GEM,mach:mach};if(typeof module!=='undefined')module.exports=root.Quiz;
})(typeof window!=='undefined'?window:globalThis);
