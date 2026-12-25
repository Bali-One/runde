// Imposter und Spion: reine Spielregeln, ohne Anzeige. Läuft nur auf dem Tisch-Gerät (Fernseher).
(function(root){
  var W=root.Woerter||(typeof require!=='undefined'&&require('./woerter.js')),ZEIT={rollen:60e3,reihe:45e3,tag:120e3,fragen:420e3,wahl:45e3,ergebnis:8e3,raten:30e3};
  function mische(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function Bluff(spiel){this.spiel=spiel;this.s=[];this.phase='aus';this.gehabt=[];this.melde=function(){};this.zeit=Object.assign({},ZEIT);}
  Bluff.prototype={
    laeuft:function(){return this.phase!=='aus'&&this.phase!=='ende';},
    finde:function(id){for(var i=0;i<this.s.length;i++)if(this.s[i].id===id)return this.s[i];return null;},
    leben:function(){return this.s;},stille:function(){return false;},
    neu:function(a,f){var t=this,o=a.filter(function(x){return t.gehabt.indexOf(f(x))<0;});if(!o.length){this.gehabt=[];o=a;}var w=mische(o)[0];this.gehabt.push(f(w));return w;},
    // opt: {wort:'alle'|'kinder', art:'ohne'|'nah'}
    start:function(plaetze,j,opt){if(plaetze.length<3)return false;opt=opt||{};this.s=plaetze.map(function(p){return{id:p.id,p:p,lebt:true,rolle:'gut'};});this.boese=mische(this.s)[0].id;this.finde(this.boese).rolle='boese';this.kand=null;this.stimmen=null;this.sieger=null;this.grund='';this.tipp=null;this.tote=[];
      if(this.spiel==='spion'){var o=W.orte[opt.wort]||W.orte.alle;this.wort=this.neu(o,String);this.liste=mische([this.wort].concat(mische(o.filter(function(x){return x!==this.wort;},this)).slice(0,23))).sort(function(a,b){return a.localeCompare(b,'de');});}
      else{var p=W.paare[opt.wort]||W.paare.alle,q=this.neu(p,function(x){return x.kat+x.wort;}),d=Math.random()<.5;this.kat=q.kat;this.wort=d?q.wort:q.nah;this.nah=opt.art==='nah'?(d?q.nah:q.wort):null;var a=[];p.forEach(function(x){if(x.kat===q.kat&&x!==q)a.push(x.wort);});a=a.filter(function(x,i){return a.indexOf(x)===i&&x!==q.wort&&x!==q.nah;});this.liste=mische([this.wort].concat(mische(a).slice(0,7)));}
      this.reihe=mische(this.s).map(function(x){return x.id;});this.zug=0;this.geh('rollen',j);return true;},
    geh:function(ph,j){this.phase=ph;this.wahl={};this.ok={};this.seit=j;this.bis=ph==='ende'?0:j+this.zeit[ph];this.melde({art:ph});},
    dran:function(){return this.phase==='reihe'?this.reihe[this.zug%this.reihe.length]:null;},
    schluss:function(sieger,grund,j){this.sieger=sieger;this.grund=grund;this.s.forEach(function(x){if(x.rolle===sieger)x.p.siege++;});this.geh('ende',j);},
    frage:function(id){var p=this.phase,l=this.s.map(function(x){return x.id;}).filter(function(x){return x!==id;});if(!this.finde(id))return null;
      if(p==='rollen')return{art:'bereit'};if(p==='reihe')return this.dran()===id?{art:'sagen'}:null;if(p==='tag')return{art:'reden'};if(p==='fragen')return{art:'fragen'};
      if(p==='wahl')return{art:'stimme',ziele:(this.kand||l).filter(function(x){return x!==id;})};if(p==='raten')return id===this.boese?{art:'raten',woerter:this.liste}:null;return null;},
    tu:function(id,m,j){var f=this.frage(id);if(!f)return false;
      if(f.art==='fragen'&&m.was==='ort'){if(id!==this.boese||this.liste.indexOf(m.ziel)<0)return false;this.tipp=m.ziel;var g=m.ziel===this.wort;this.schluss(g?'boese':'gut',g?'erraten':'daneben',j);return true;}
      if(this.ok[id])return false;if(f.ziele){if(f.ziele.indexOf(m.ziel)<0)return false;this.wahl[id]=m.ziel;if(m.t!=='fest')return true;}
      if(m.t!=='fest')return false;if(f.art==='raten'){if(this.liste.indexOf(m.ziel)<0)return false;this.tipp=m.ziel;}this.ok[id]=true;return true;},
    fertig:function(j){var t=this,p=this.phase;if(p==='reihe'){var d=this.finde(this.dran());return this.ok[d.id]||(!d.p.da&&j-this.seit>8000);}
      var g=this.s.filter(function(x){return t.frage(x.id);}),da=g.filter(function(x){return x.p.da||(!x.p.weg&&j-t.seit<12000);});if(p==='tag'||p==='fragen')return da.length>0&&da.filter(function(x){return t.ok[x.id];}).length*2>da.length;
      if(['rollen','wahl','raten'].indexOf(p)<0)return false;return da.every(function(x){return t.ok[x.id];});},
    uhr:function(j){if(!this.laeuft()||(j<this.bis&&!this.fertig(j)))return false;var t=this;
      switch(this.phase){
        case'rollen':this.geh(this.spiel==='spion'?'fragen':'reihe',j);break;
        case'reihe':this.zug++;if(this.zug<this.reihe.length*2)this.geh('reihe',j);else this.geh('tag',j);break;
        case'tag':case'fragen':this.kand=null;this.geh('wahl',j);break;
        case'wahl':var z={},m=0;this.s.forEach(function(x){if(!t.ok[x.id])t.wahl[x.id]=null;var w=t.wahl[x.id];if(w)m=Math.max(m,z[w]=(z[w]||0)+1);});var q=Object.keys(z).filter(function(k){return z[k]===m;}),st=this.wahl;if(q.length>1&&!this.kand){this.kand=q;this.geh('wahl',j);break;}this.stimmen=st;this.tote=q.length===1?q:[];this.gefunden=this.tote[0]===this.boese;this.geh('ergebnis',j);break;
        case'ergebnis':if(!this.gefunden)this.schluss('boese','entkommen',j);else if(this.spiel==='spion')this.schluss('gut','erwischt',j);else this.geh('raten',j);break;
        case'raten':this.schluss(this.tipp===this.wort?'boese':'gut',this.tipp===this.wort?'erraten':'daneben',j);break;}
      return true;},
    // Öffentlich: nur was jeder am Tisch sehen darf
    offen:function(){var p=this.phase,auf=p==='raten'||p==='ende'||(p==='ergebnis'&&this.gefunden);return{spiel:this.spiel,zug:this.zug,reihe:this.reihe,dran:this.dran(),liste:this.spiel==='spion'?this.liste:null,erster:this.spiel==='spion'&&this.reihe?this.reihe[0]:null,kat:this.spiel==='spion'?null:this.kat,boese:auf?this.boese:null,gefunden:['ergebnis','raten','ende'].indexOf(p)>=0?this.gefunden:null,wort:p==='ende'?this.wort:null,nah:p==='ende'?this.nah:null,tipp:p==='ende'?this.tipp:null,grund:this.grund};},
    sicht:function(id,j){var x=this.finde(id);if(!x)return null;var b=id===this.boese,k=this.spiel==='spion'?(b?{typ:'boese',titel:'Du bist der Spion',text:'Finde heraus, an welchem Ort die anderen sind.'}:{typ:'ort',titel:this.wort,text:'Der Spion kennt diesen Ort nicht. Verrate nicht zu viel.'}):b&&!this.nah?{typ:'boese',titel:'Du bist der Imposter',text:'Kategorie: '+this.kat+'. Tu so, als würdest du das Wort kennen.'}:{typ:'wort',titel:b?this.nah:this.wort,text:this.nah?'Kategorie: '+this.kat+'. Einer hat ein anderes Wort. Vielleicht du?':'Kategorie: '+this.kat+'. Der Imposter kennt das Wort nicht.'};
      return{t:'bluff',phase:this.phase,rest:this.bis?Math.max(0,this.bis-j):0,stich:!!this.kand,sieger:this.sieger,offen:this.offen(),ich:{id:id,karte:k,frage:this.frage(id),fertig:!!this.ok[id],gewonnen:this.phase==='ende'&&x.rolle===this.sieger},spieler:this.s.map(function(y){return{id:y.id,name:y.p.name};})};}
  };
  root.Bluff=Bluff;if(typeof module!=='undefined')module.exports=Bluff;
})(typeof window!=='undefined'?window:globalThis);
