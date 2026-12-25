// „Wer bin ich?“ und „Zeichnen und Raten“: reine Spielregeln, ohne Anzeige. Läuft nur auf dem Tisch-Gerät.
(function(root){
  var W=root.Woerter||(typeof require!=='undefined'&&require('./woerter.js'));
  function mische(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function norm(s){return String(s||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9]/g,'');}
  function abstand(a,b){if(Math.abs(a.length-b.length)>1)return 9;var v=[],i,j;for(j=0;j<=b.length;j++)v[j]=j;for(i=1;i<=a.length;i++){var d=v[0];v[0]=i;for(j=1;j<=b.length;j++){var t=v[j];v[j]=Math.min(v[j]+1,v[j-1]+1,d+(a[i-1]===b[j-1]?0:1));d=t;}}return v[b.length];}
  var BASIS={
    laeuft:function(){return this.phase!=='aus'&&this.phase!=='ende';},
    finde:function(id){for(var i=0;i<this.s.length;i++)if(this.s[i].id===id)return this.s[i];return null;},
    leben:function(){return this.s;},stille:function(){return false;},
    geh:function(ph,j){this.phase=ph;this.ok={};this.wahl={};this.seit=j;this.bis=ph==='ende'?0:j+this.zeit[ph];this.melde({art:ph});},
    ziehe:function(a,n){var t=this,o=a.filter(function(x){return t.gehabt.indexOf(x)<0;});if(o.length<n){this.gehabt=[];o=a;}return mische(o).slice(0,n);},
    neu:function(plaetze){this.s=plaetze.map(function(p){return{id:p.id,p:p,lebt:true};});this.reihe=mische(this.s).map(function(x){return x.id;});this.zug=0;this.sieger=null;this.tote=[];this.kand=null;this.stimmen=null;},
    huelle:function(id,j,ich){return{t:'party',phase:this.phase,rest:this.bis?Math.max(0,this.bis-j):0,offen:this.offen(),ich:Object.assign({id:id,fertig:!!this.ok[id]},ich),spieler:this.s.map(function(y){return{id:y.id,name:y.p.name};})};}
  };
  function mach(spiel,zeit,m){var K=function(){this.spiel=spiel;this.s=[];this.phase='aus';this.ok={};this.wahl={};this.gehabt=[];this.melde=function(){};this.zeit=Object.assign({},zeit);};K.prototype=Object.assign({},BASIS,m);return K;}

  // ---------- Wer bin ich? ----------
  var WerBin=mach('werbin',{lesen:45e3,dran:150e3,pruefen:30e3,antwort:6e3},{
    start:function(pl,j,opt){if(pl.length<2)return false;this.neu(pl);var b=this.ziehe(W.figuren[opt&&opt.wort]||W.figuren.alle,pl.length),t=this;this.gehabt=this.gehabt.concat(b);this.s.forEach(function(x,i){x.wer=b[i];x.platz=0;});this.plaetze=0;this.letzt=null;this.geh('lesen',j);return true;},
    offenViele:function(){return this.s.filter(function(x){return!x.platz;});},
    dran:function(){return['dran','pruefen','antwort'].indexOf(this.phase)>=0?this.reihe[this.zug]:null;},
    weiter:function(j){var o=this.offenViele();if(!o.length||(o.length===1&&this.s.length>1)){this.sieger=this.s.filter(function(x){return x.platz===1;}).map(function(x){return x.id;})[0]||null;var g=this.finde(this.sieger);if(g)g.p.siege++;this.geh('ende',j);return;}do{this.zug=(this.zug+1)%this.reihe.length;}while(this.finde(this.reihe[this.zug]).platz);this.geh('dran',j);},
    tu:function(id,m,j){var x=this.finde(id);if(!x||m.t!=='fest')return false;var p=this.phase;
      if(p==='lesen'){this.ok[id]=true;return true;}
      if(p==='dran'&&id===this.dran()){if(m.was==='weiter'){this.weiter(j);return true;}if(m.was==='rate'){this.geh('pruefen',j);return true;}}
      if(p==='pruefen'&&id!==this.dran()&&!this.ok[id]&&(m.was==='ja'||m.was==='nein')){this.ok[id]=true;this.wahl[id]=m.was;return true;}return false;},
    uhr:function(j){if(!this.laeuft())return false;var t=this,p=this.phase,ab=j>=this.bis,l=j-this.seit,da=this.s.filter(function(x){return x.p.da||(!x.p.weg&&l<12000);});
      if(p==='lesen'&&(ab||da.every(function(x){return t.ok[x.id];}))){this.geh('dran',j);return true;}
      if(p==='dran'&&(ab||(!this.finde(this.dran()).p.da&&l>10000))){if(!this.s.some(function(x){return x.p.da;}))return false;this.weiter(j);return true;}
      if(p==='pruefen'){var a=da.filter(function(x){return x.id!==t.dran();}),ja=0,nein=0;Object.keys(this.wahl).forEach(function(i){if(t.wahl[i]==='ja')ja++;else nein++;});if(ab||ja*2>a.length||nein*2>=a.length&&ja+nein>=a.length||nein*2>a.length){var r=ja>nein,d=this.finde(this.dran());if(r)d.platz=++this.plaetze;this.letzt=r;this.geh('antwort',j);return true;}}
      if(p==='antwort'&&ab){this.weiter(j);return true;}return false;},
    offen:function(){var t=this,s={},e=this.phase==='ende';this.s.forEach(function(x){if(x.platz||e)s[x.id]={o:x.wer,m:x.platz?x.platz+'. Platz':'nicht erraten'};});return{spiel:'werbin',dran:this.dran(),letzt:this.phase==='antwort'?this.letzt:null,schild:s,sieger:e?this.sieger:null,fertig:Object.keys(this.ok).length,n:this.s.length};},
    sicht:function(id,j){var x=this.finde(id),t=this,p=this.phase;if(!x)return null;return this.huelle(id,j,{dran:this.dran()===id,frage:p==='lesen'||(p==='dran'&&this.dran()===id)||(p==='pruefen'&&this.dran()!==id),wer:this.s.map(function(y){return{id:y.id,wer:y.id!==id||y.platz||p==='ende'?y.wer:null,platz:y.platz};})});}
  });

  // ---------- Zeichnen und Raten ----------
  var Malen=mach('malen',{waehlen:20e3,malen:90e3,loesung:8e3},{
    start:function(pl,j,opt){if(pl.length<2)return false;this.neu(pl);this.liste=W.malbar(opt&&opt.wort);this.s.forEach(function(x){x.punkte=0;});this.zuege=pl.length*(pl.length<5?2:1);this.zugStart(j);return true;},
    zugStart:function(j){this.maler=this.reihe[this.zug%this.reihe.length];this.auswahl=this.ziehe(this.liste,3);this.wort=null;this.hat={};this.plus={};this.tipps={};this.striche=[];this.geh('waehlen',j);},
    dran:function(){return this.laeuft()?this.maler:null;},
    tu:function(id,m,j){var x=this.finde(id);if(!x||m.t!=='fest')return false;
      if(this.phase==='waehlen'&&id===this.maler&&this.auswahl.indexOf(m.ziel)>=0){this.nimmWort(m.ziel,j);return true;}
      if(this.phase==='malen'&&id!==this.maler&&!this.hat[id]&&m.was==='wort'){var r=norm(m.ziel).slice(0,40),w=norm(this.wort);if(!r)return false;
        if(r===w){var g=this.zeit.malen,p=Math.round((50+50*Math.max(0,this.bis-j)/g)/5)*5;this.hat[id]=true;this.plus[id]=p;x.punkte+=p;var a=this.finde(this.maler);this.plus[this.maler]=(this.plus[this.maler]||0)+30;a.punkte+=30;this.tipps[id]=null;this.melde({art:'treffer',wer:id});}
        else{var kn=w.length>3&&(abstand(r,w)<2);this.tipps[id]={w:String(m.ziel).slice(0,24),knapp:kn};if(!kn)this.melde({art:'tipp',wer:id,wort:String(m.ziel).slice(0,24)});}return true;}return false;},
    nimmWort:function(w,j){this.wort=w;this.gehabt.push(w);this.geh('malen',j);},
    // Malbefehle des Zeichners; true: gültig
    mal:function(id,m){if(this.phase!=='malen'||id!==this.maler)return false;if(m.a==='leer'){this.striche=[];return true;}if(m.a==='zurueck'){this.striche.pop();return true;}
      if(m.a!=='s'||!Array.isArray(m.p)||m.p.length>400)return false;var p=[];for(var i=0;i<m.p.length;i++){var v=+m.p[i];if(!isFinite(v))return false;p.push(Math.max(-20,Math.min(1020,Math.round(v))));}if(p.length%2)return false;if(!m.n&&this.striche.length){var l=this.striche[this.striche.length-1];if(l.p.length<6000)l.p=l.p.concat(p);}else if(this.striche.length<900)this.striche.push({f:/^#[0-9a-f]{6}$/i.test(m.f)?m.f:'#1d2430',b:Math.max(4,Math.min(60,+m.b||10)),p:p});return true;},
    uhr:function(j){if(!this.laeuft())return false;var t=this,p=this.phase,ab=j>=this.bis,l=j-this.seit,fort=!this.finde(this.maler).p.da;
      if(p==='waehlen'){if(fort&&l>8000){if(!this.s.some(function(x){return x.p.da;}))return false;this.naechster(j);return true;}if(ab){this.nimmWort(this.auswahl[0],j);return true;}return false;}
      if(p==='malen'){var r=this.s.filter(function(x){return x.id!==t.maler&&(x.p.da||(!x.p.weg&&l<12000)||t.hat[x.id]);});if(ab||(r.length&&r.every(function(x){return t.hat[x.id];}))||(fort&&l>25000)){this.geh('loesung',j);return true;}return false;}
      if(p==='loesung'&&ab){this.naechster(j);return true;}return false;},
    naechster:function(j){this.zug++;if(this.zug<this.zuege){this.zugStart(j);return;}var m=Math.max.apply(null,this.s.map(function(x){return x.punkte;}));this.sieger=m>0?this.s.filter(function(x){return x.punkte===m;}).map(function(x){return x.id;}):[];this.sieger.forEach(function(i){this.finde(i).p.siege++;},this);this.geh('ende',j);},
    offen:function(){var t=this,s={},p=this.phase,z=p==='loesung'||p==='ende';this.s.forEach(function(x){s[x.id]={z:x.punkte,m:p==='malen'&&t.hat[x.id]?'hat es!':p==='loesung'&&t.plus[x.id]?'+'+t.plus[x.id]:''};});return{spiel:'malen',dran:this.dran(),maler:this.maler,zug:this.zug,zuege:this.zuege,schild:s,muster:p==='malen'?this.wort.replace(/[^\s-]/g,'_'):null,wort:p==='loesung'?this.wort:null,sieger:p==='ende'?this.sieger:null};},
    sicht:function(id,j){var x=this.finde(id),m=id===this.maler,p=this.phase;if(!x)return null;return this.huelle(id,j,{dran:m&&this.laeuft(),frage:m?p==='waehlen'||p==='malen':p==='malen'&&!this.hat[id],auswahl:m&&p==='waehlen'?this.auswahl:null,wort:m&&p==='malen'?this.wort:null,hat:!!this.hat[id],tipp:this.tipps[id]||null,punkte:x.punkte});}
  });
  root.Party={WerBin:WerBin,Malen:Malen,mach:mach,mische:mische,norm:norm};if(typeof module!=='undefined')module.exports=root.Party;
})(typeof window!=='undefined'?window:globalThis);
