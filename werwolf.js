// Werwolf: reine Spielregeln, ohne Anzeige. Läuft nur auf dem Tisch-Gerät (Fernseher).
(function(root){
  // 0: keine Uhr, es geht weiter, wenn alle so weit sind. Nur die Ansagen des Fernsehers laufen von selbst durch
  var ZEIT={rollen:0,nacht:0,hexe:0,morgen:10e3,jaeger:0,schuss:8e3,tag:0,wahl:0,ergebnis:11e3},IMPULS=28e3;
  // Womit der Fernseher das Gespräch in Gang hält. A wird angesprochen, B ist jemand anders
  var REDE=['A, wen verdächtigst du? Und warum?','A, was hältst du von B?','Wer war bis jetzt auffällig still?','A, warum bist du es nicht?','Zeigt alle gleichzeitig auf jemanden: 3, 2, 1, jetzt!','A, wem vertraust du am meisten?','Wer hat gerade gelogen?','A, stell B eine Frage. Alle achten auf die Antwort.','Wer wechselt ständig das Thema?','A, auf wen würdest du jetzt tippen?'];
  function mische(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function zufall(a){return a[Math.floor(Math.random()*a.length)];}
  function Wolf(){this.s=[];this.phase='aus';this.melde=function(){};this.zeit=Object.assign({},ZEIT);}
  Wolf.rollen=function(n){var r=[],w=n<8?1:n<12?2:3;for(var i=0;i<w;i++)r.push('wolf');r.push('seherin');if(n>5)r.push('hexe');if(n>7)r.push('jaeger');while(r.length<n)r.push('dorf');return r;};
  Wolf.prototype={
    laeuft:function(){return this.phase!=='aus'&&this.phase!=='ende';},
    finde:function(id){for(var i=0;i<this.s.length;i++)if(this.s[i].id===id)return this.s[i];return null;},
    leben:function(){return this.s.filter(function(x){return x.lebt;});},
    // plaetze: die Sitzplätze des Tisches ({id,name,bot,da})
    start:function(plaetze,j){if(plaetze.length<4)return false;var r=mische(Wolf.rollen(plaetze.length));this.s=plaetze.map(function(p,i){return{id:p.id,p:p,rolle:r[i],lebt:true};});this.nacht=0;this.ruhig=plaetze.length<6;this.heil=true;this.gift=true;this.hatHexe=r.indexOf('hexe')>=0;this.blick={};this.tote=[];this.schuetze=null;this.sieger=null;this.stimmen=null;this.geh('rollen',j);return true;},
    geh:function(ph,j){this.phase=ph;this.wahl={};this.ok={};this.botAb={};this.seit=j;this.bis=this.zeit[ph]?j+this.zeit[ph]:0;if(ph==='tag'){this.impuls=null;this.rede=[0].concat(mische(REDE.map(function(x,i){return i;}).slice(1)));this.dranR=mische(this.s.map(function(x){return x.id;}));this.sprich(j);}this.melde({art:ph});},
    stirb:function(ids,grund){var t=this;ids.forEach(function(id){var x=t.finde(id);if(!x||!x.lebt)return;x.lebt=false;t.tote.push(id);if(x.rolle==='jaeger')t.schuetze=id;});this.grund=grund;},
    // Nächste Frage am Fernseher: reihum wird jeder einmal angesprochen, Computer nicht
    sprich:function(j){var t=this,i=this.rede.shift(),l=this.leben(),q=this.dranR.filter(function(k){var x=t.finde(k);return x.lebt&&!x.p.bot&&x.p.da;}),s=REDE[i],a=null,b;this.rede.push(i);if(/A/.test(s.charAt(0))){if(!q.length){this.impuls={text:'Wer benimmt sich verdächtig?',wer:null,j:j};return;}a=q[0];this.dranR=this.dranR.filter(function(k){return k!==a;}).concat(a);b=zufall(l.filter(function(x){return x.id!==a;}));s=t.finde(a).p.name+s.slice(1).replace(/\bB\b/,function(){return b.p.name;});}this.impuls={text:s,wer:a,j:j};},
    // Genug geredet: der Fernseher springt zur Abstimmung
    abstimmen:function(j){if(this.phase!=='tag')return false;this.kand=null;this.geh('wahl',j);return true;},
    // Wie viele Menschen sind fertig, und wer fehlt noch?
    stand:function(){var t=this,m=this.s.filter(function(x){return!x.p.bot&&x.p.da&&t.frage(x.id);}),o=m.filter(function(x){return!t.ok[x.id];});return{n:m.length,ok:m.length-o.length,fehlt:this.phase==='rollen'||this.phase==='wahl'?o.map(function(x){return x.id;}):[]};},
    gewinner:function(){var l=this.leben(),w=l.filter(function(x){return x.rolle==='wolf';}).length;return!w?'dorf':w*2>=l.length?'wolf':null;},
    // Was wird dieser Spieler gerade gefragt?
    frage:function(id){var x=this.finde(id),t=this,l=this.leben().map(function(y){return y.id;}),o=l.filter(function(y){return y!==id;});if(!x)return null;
      if(this.phase==='rollen')return{art:'bereit'};
      if(this.phase==='jaeger')return id===this.schuetze?{art:'schuss',ziele:o}:null;
      if(!x.lebt)return null;
      if(this.phase==='nacht'){if(x.rolle==='wolf')return{art:this.stille()?'merken':'fressen',ziele:l.filter(function(y){return t.finde(y).rolle!=='wolf';})};if(x.rolle==='seherin')return{art:'sehen',ziele:o};return{art:'ahnen',ziele:o};}
      if(this.phase==='hexe')return x.rolle==='hexe'&&(this.heil||this.gift)?{art:'hexe',opfer:this.opfer,heil:this.heil&&!!this.opfer,gift:this.gift,ziele:o}:{art:'mond'};
      if(this.phase==='tag')return{art:'reden'};
      if(this.phase==='wahl')return{art:'stimme',ziele:(this.kand||l).filter(function(y){return y!==id;}),enthalten:true};return null;},
    stille:function(){return this.ruhig&&this.nacht===1;},
    tu:function(id,m,j){var f=this.frage(id);if(!f||this.ok[id])return false;var z=m.ziel,gut=f.ziele&&f.ziele.indexOf(z)>=0;
      if(m.t==='ziel'){if(!gut||f.art==='hexe')return false;this.wahl[id]=z;return true;}
      if(m.t!=='fest')return false;
      if(f.art==='hexe'){if(m.was==='heil'&&f.heil)this.wahl[id]='heil';else if(m.was==='gift'&&f.gift&&gut)this.wahl[id]=z;else if(m.was!=='nichts')return false;}
      else if(f.ziele){if(gut)this.wahl[id]=z;else if(m.was==='enthalten'&&f.enthalten)this.wahl[id]=null;else if(!this.wahl[id])return false;}
      if(f.art==='sehen'){(this.blick[id]=this.blick[id]||[]).push({id:this.wahl[id],wolf:this.finde(this.wahl[id]).rolle==='wolf'});}
      this.ok[id]=true;return true;},
    fertig:function(j){var t=this,g=this.s.filter(function(x){return t.frage(x.id);});if(this.phase==='tag'){var m=g.filter(function(x){return!x.p.bot&&x.p.da;});return m.length?m.filter(function(x){return t.ok[x.id];}).length*2>m.length:j-this.seit>9000;}
      if(['rollen','nacht','hexe','jaeger','wahl'].indexOf(this.phase)<0)return false;if(this.phase==='hexe'&&j-this.seit<5000)return false;return g.every(function(x){return t.ok[x.id]||(!x.p.bot&&!x.p.da&&(x.p.weg||j-t.seit>12000));});},
    meiste:function(ids){var z={},t=this,m=0;ids.forEach(function(i){var w=t.wahl[i];if(w)z[w]=(z[w]||0)+1;});Object.keys(z).forEach(function(k){m=Math.max(m,z[k]);});return Object.keys(z).filter(function(k){return z[k]===m;});},
    nachts:function(j){this.nacht++;this.tote=[];this.stimmen=null;this.kand=null;this.opfer=null;this.geh('nacht',j);},
    danach:function(j){if(this.schuetze){this.geh('jaeger',j);return;}var g=this.gewinner();if(g){this.sieger=g;this.s.forEach(function(x){if((x.rolle==='wolf')===(g==='wolf'))x.p.siege++;});this.geh('ende',j);return;}if(this.nachTag)this.nachts(j);else{this.tote=[];this.geh('tag',j);}},
    morgens:function(j){var a=[],h=this.s.filter(function(x){return x.rolle==='hexe';})[0],w=h&&this.phase==='hexe'?this.wahl[h.id]:null;if(this.opfer){if(w==='heil')this.heil=false;else a.push(this.opfer);}if(w&&w!=='heil'){this.gift=false;if(a.indexOf(w)<0)a.push(w);}this.stirb(a,'nacht');this.nachTag=false;this.geh('morgen',j);},
    // Einmal pro Takt aufrufen. true: es hat sich etwas geändert
    uhr:function(j){if(!this.laeuft())return false;var r=this.bots(j);if(this.phase==='tag'&&j-this.impuls.j>=IMPULS){this.sprich(j);r=true;}if((!this.bis||j<this.bis)&&!this.fertig(j))return r;var t=this;
      switch(this.phase){
        case'rollen':this.nachts(j);break;
        case'nacht':var m=this.meiste(this.leben().filter(function(x){return x.rolle==='wolf';}).map(function(x){return x.id;}));this.opfer=m.length&&!this.stille()?zufall(m):null;var h=this.s.filter(function(x){return x.rolle==='hexe';})[0];if(h&&h.lebt)this.geh('hexe',j);else this.morgens(j);break;
        case'hexe':this.morgens(j);break;
        case'morgen':case'schuss':case'ergebnis':this.danach(j);break;
        case'jaeger':var z=this.ok[this.schuetze]?this.wahl[this.schuetze]:null;this.letzter=this.schuetze;this.schuetze=null;this.tote=[];if(z)this.stirb([z],'schuss');this.geh('schuss',j);break;
        case'tag':this.abstimmen(j);break;
        case'wahl':var l=this.leben().map(function(x){return x.id;});l.forEach(function(i){if(!t.ok[i])t.wahl[i]=null;});var q=this.meiste(l),st=this.wahl;if(q.length>1&&!this.kand){this.kand=q;this.geh('wahl',j);this.melde({art:'stich'});break;}this.tote=[];if(q.length===1)this.stirb(q,'wahl');this.stimmen=st;this.nachTag=true;this.geh('ergebnis',j);break;}
      return true;},
    bots:function(j){var r=false,t=this;this.s.forEach(function(x){if(!x.p.bot||t.ok[x.id])return;var f=t.frage(x.id);if(!f)return;if(!t.botAb[x.id]){t.botAb[x.id]=j+1500+Math.random()*(t.phase==='tag'?9000:4500);return;}if(j<t.botAb[x.id])return;r=true;var m={t:'fest'},wolf=(t.blick[x.id]||[]).filter(function(b){return b.wolf&&t.finde(b.id).lebt;})[0];
        if(f.art==='fressen'){var v=t.meiste(t.s.filter(function(y){return y.lebt&&y.rolle==='wolf'&&y!==x;}).map(function(y){return y.id;}));m.ziel=v[0]||zufall(f.ziele);}
        else if(f.art==='sehen'){var b=(t.blick[x.id]||[]).map(function(y){return y.id;}),n=f.ziele.filter(function(y){return b.indexOf(y)<0;});m.ziel=zufall(n.length?n:f.ziele);}
        else if(f.art==='hexe')m.was=f.heil&&(f.opfer===x.id||Math.random()<.6)?'heil':'nichts';
        else if(f.art==='reden'){t.verdacht=t.verdacht||{};var k=t.verdaechtig(x,t.leben().map(function(y){return y.id;}),wolf);t.verdacht[x.id]=k;t.melde({art:'verdacht',wer:x.id,ziel:k,sicher:!!wolf});}
        else if(f.art==='stimme'){var g=t.verdacht&&t.verdacht[x.id];m.ziel=!wolf&&f.ziele.indexOf(g)>=0&&Math.random()<.7?g:t.verdaechtig(x,f.ziele,wolf);if(!m.ziel)m.was='enthalten';}
        else if(f.ziele)m.ziel=zufall(f.ziele);
        t.tu(x.id,m,j);});return r;},
    verdaechtig:function(x,z,wolf){var t=this;z=z.filter(function(y){return y!==x.id;});if(wolf&&z.indexOf(wolf.id)>=0)return wolf.id;if(x.rolle==='wolf'){var o=z.filter(function(y){return t.finde(y).rolle!=='wolf';});z=o.length?o:z;}var gut=(this.blick[x.id]||[]).filter(function(b){return!b.wolf;}).map(function(b){return b.id;}),r=z.filter(function(y){return gut.indexOf(y)<0;});return zufall(r.length?r:z);},
    // Was ein einzelner Spieler wissen darf: eigene Rolle, Wölfe kennen sich, aufgedeckte Rollen der Ausgeschiedenen
    sicht:function(id,j){var x=this.finde(id),t=this,aus=this.phase==='ende',w=x&&x.rolle==='wolf',f=x&&this.frage(id);if(!x)return null;
      return{t:'wolf',phase:this.phase,nacht:this.nacht,rest:0,sieger:this.sieger,tote:this.tote,stich:!!this.kand,rollenZahl:Wolf.rollen(this.s.length),
        ich:{id:id,rolle:x.rolle,lebt:x.lebt,frage:f,wahl:this.wahl[id]||null,fertig:!!this.ok[id],blick:this.blick[id]||[]},
        spieler:this.s.map(function(y){var o={id:y.id,name:y.p.name,lebt:y.lebt,rolle:aus||!y.lebt||y===x||(w&&y.rolle==='wolf')?y.rolle:null};if(w&&x.lebt&&y.lebt&&y.rolle==='wolf'&&t.phase==='nacht'&&y!==x)o.will=t.wahl[y.id]||null;return o;})};}
  };
  root.Werwolf={Spiel:Wolf,NAME:{wolf:'Werwolf',seherin:'Seherin',hexe:'Hexe',jaeger:'Jäger',dorf:'Dorfbewohner'}};if(typeof module!=='undefined')module.exports=root.Werwolf;
})(typeof window!=='undefined'?window:globalThis);
