// Bildhilfe auf dem Fernseher: „Es flackert“ melden, den besten anderen Weg vorschlagen und ausprobieren, fehlende Bilder von selbst melden.
// In die Datenbank gehen nur Art des Fernsehers, Problem, Einstellung und eine Zufallszahl des Geräts. Nie Namen, Bilder oder Tischcodes
(function(root){
  var DB='https://puiminvcplnfqfvrcqqt.supabase.co/rest/v1/rpc/',KEY='sb_publishable_jkutk0FYHxibwa6FxI9p1A_6F6uOuxh',VERSION='2026-12-25',WOCHE=6048e5;
  var WAS={feld:'Das Video läuft dann direkt über den Videochip des Fernsehers.',mal:'Der Fernseher zeichnet das Video dann selbst. Das Bild bleibt genauso scharf.',einzel:'Die Handys schicken dann einzelne Fotos statt Video. Etwas weniger flüssig, dafür ruhig.',umweg:'Die Bilder kommen dann über den Haupttisch. Das klappt fast immer, ist aber etwas weniger flüssig.'};
  var ls={g:function(k){try{return localStorage.getItem('mm_'+k);}catch(e){return null;}},s:function(k,v){try{localStorage.setItem('mm_'+k,v);}catch(e){}}};
  function zahl(){var z=ls.g('tvz');if(z&&z.length===36)return z;z='xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,function(){return(Math.random()*16|0).toString(16);});ls.s('tvz',z);return z;}
  // w: Weg; h: test
  function Hilfe(w,h){this.w=w;this.h=h||{};this.rat={start:null,hilft:[]};this.f=null;this.r={};this.sam=[];this.post=[];this.typ=root.Weg.geraet().slice(0,40);try{var r=JSON.parse(ls.g('rat')||'null');if(r&&r.typ===this.typ&&Date.now()-r.j<WOCHE)this.nimmRat(r.rat,true);}catch(e){}}
  var P=Hilfe.prototype;
  P.ruf=function(was,d){this.post.push([was,d]);if(this.h.test||typeof fetch!=='function')return Promise.resolve(null);return fetch(DB+was,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify(d)}).then(function(a){return a.ok?a.json():null;}).catch(function(){return null;});};
  // Was hat bei Fernsehern dieser Art geholfen?
  P.fragRat=function(){var t=this;return this.ruf('bild_rat',{t:this.typ}).then(function(r){if(!r||typeof r!=='object')return;ls.s('rat',JSON.stringify({typ:t.typ,j:Date.now(),rat:r}));t.nimmRat(r,!t.w.h.leute().length);});};
  P.nimmRat=function(r,gleich){this.rat={start:WAS[r.start]?r.start:null,hilft:(Array.isArray(r.hilft)?r.hilft:[]).filter(function(x){return WAS[x];})};if(gleich&&this.rat.start)this.w.vorgabe(this.rat.start);};
  P.melde=function(problem,vor,nach,gut,o){o=o||{};var m={tv:zahl(),typ:this.typ,problem:problem,von_selbst:!!o.selbst,weg_vorher:vor,weg_nachher:nach,geholfen:!!gut,personen:Math.max(1,Math.min(12,o.n||1)),version:VERSION};if(o.g)m.grund=String(o.g).slice(0,160);this.ruf('bild_melden',{m:m});};
  // ---------- Jemand meldet am Handy ----------
  P.nimm=function(von,m,sag,j){var t=this,f=this.f,w=this.w;j=j||Date.now();if(f&&j-f.j>90000)f=this.f=null;
    if(m.a==='start'){if(f&&f.von!==von)return sag({k:'info',h:'Einen Moment',x:'Hier probiert gerade schon jemand etwas aus.'});if(f)this.zurueck();
      var l=w.h.leute(),fehlt=l.filter(function(p){return p.kam&&!w.bild(p.id);}),ohne=l.filter(function(p){return!p.kam;}),fl=m.p==='flackern';
      if(!fl&&!fehlt.length&&ohne.length)return sag({k:'info',h:'Am Fernseher liegt es nicht',x:ohne.map(function(p){return p.name+': '+(root.Weg.KEIN[p.kg]||'Handy schickt kein Bild')+'.';}).join(' ')});
      if(!l.length)return sag({k:'info',h:'Noch niemand da',x:'Es sitzt noch niemand mit Kamera am Tisch.'});
      var wer=!fl&&fehlt.length?fehlt:l,vor=w.art(wer[0].id),r=this.reihe(fl?'flackern':'kein_bild',vor);f=this.f={von:von,j:j,p:fl?'flackern':'kein_bild',wer:wer.map(function(p){return p.id;}),alle:wer.length===l.length,vor:vor,war:{},r:r,g:fl?'':(w.x[wer[0].id]||{}).g,ja:!fl&&!fehlt.length};wer.forEach(function(p){f.war[p.id]=w.art(p.id);});this.vor(sag);return;}
    if(!f||f.von!==von)return sag({k:'info',h:'Schon vorbei',x:'Melde es einfach noch einmal, wenn es wieder auftritt.'});f.j=j;
    if(m.a==='los'&&f.w&&!f.los){f.los=true;f.wer.forEach(function(i){w.nutze(f.w,i);});sag({k:'probe'});var n=0,ich=f,p=function(){if(t.f!==ich||!ich.los)return;var da=ich.wer.every(function(i){var q=w.h.leute().filter(function(x){return x.id===i;})[0];return!q||!q.kam||w.bild(i);});if((da&&n>2)||n>13){ich.j=Date.now();return sag({k:'besser',ok:da?1:0});}n++;setTimeout(p,1000);};setTimeout(p,1000);return;}
    if(m.a==='besser'&&f.los){f.los=false;this.melde(f.p,f.vor,w.art(f.wer[0]),!!m.w,{n:f.wer.length,g:f.g});if(m.w){if(f.alle)w.merke(f.w);this.f=null;return sag({k:'info',h:'Super, so bleibt es',x:f.alle?'Dieser Fernseher merkt sich das. Anderen mit so einem Gerät hilft deine Meldung auch.':'Deine Meldung hilft auch anderen mit so einem Gerät.'});}
      this.vor(sag);return;}
    if(m.a==='lass'){this.zurueck();sag({k:'zu'});}};
  P.vor=function(sag){var f=this.f,n=f.r.shift();if(!n){var v=f;this.zurueck();return sag({k:'info',h:'Das ist gemeldet',x:'Mehr kann ich hier gerade nicht umstellen, es ist alles wieder wie vorher. '+(v.p==='flackern'?'Starte den Fernseher einmal ganz neu, das hilft oft.':'Lade die Seite am Fernseher und am Handy einmal neu.')});}f.w=n;sag({k:'frage',x:(f.ja?'Für den Fernseher sehen alle Bilder gut aus. Wir können trotzdem etwas anderes probieren. ':'')+WAS[n]});};
  P.zurueck=function(){var f=this.f,w=this.w;this.f=null;if(f)f.wer.forEach(function(i){if(w.art(i)!==f.war[i])w.nutze(f.war[i],i);});};
  // Beste Reihenfolge: zuerst, was bei gleichen Fernsehern half, dann volle Videoqualität vor Einzelbildern
  P.reihe=function(p,vor){var k=this.w.kann(),a=p==='flackern'?['mal','einzel','umweg','feld']:['einzel','umweg','mal','feld'],b=this.rat.hilft.concat(a);return b.filter(function(x,i){return x!==vor&&b.indexOf(x)===i&&(x!=='mal'||k);}).slice(0,3);};
  // ---------- Von selbst: fehlende Bilder bemerken und melden, auch wenn der Wechsel schon geholfen hat ----------
  P.takt=function(j){var t=this,w=this.w;j=j||Date.now();w.h.leute().forEach(function(p){var i=p.id,a=w.art(i),ok=w.bild(i),mz=w.mz&&w.mz[i]||0,r=t.r[i]||(t.r[i]={gut:null,a0:a,weg:0,ok:0,mz:mz});if(mz===r.mz)r.a0=a;if(!p.kam||j-(w.hand[i]||0)<15000||(t.f&&t.f.wer.indexOf(i)>=0)){r.weg=r.ok=0;r.a0=a;r.mz=mz;r.gem=false;return;}
      if(ok){r.ok=r.ok||j;if(j-r.ok>=4000){if(r.weg&&(a!==r.a0||r.gem))t.sammel(r,r.a0,a,true,j);r.weg=0;r.mz=mz;r.g='';r.gem=false;r.a0=a;r.gut=a;}if(j-r.ok>60000&&!(j-(+ls.g('okm')||0)<WOCHE)){ls.s('okm',j);t.melde('ok',a,a,true,{selbst:true});}return;}
      r.ok=0;if(!r.weg){r.weg=j;r.p=r.gut?'steht':'kein_bild';}var g=(w.war&&w.war[i]||[]).slice(-1)[0]||(w.x[i]||{}).g||'';if(g)r.g=g;if(/schwarz/.test(g))r.p='schwarz';if(j-r.weg>45000&&!r.gem&&!(j-(r.gj||0)<6e5)){r.gem=true;r.gj=j;t.sammel(r,r.a0,a,false,j);}});
    Object.keys(this.r).forEach(function(i){if(!w.h.leute().some(function(p){return p.id===i;}))delete t.r[i];});
    // Fehlt es bei mehreren gleichzeitig, ist das eine Meldung
    this.sam=this.sam.filter(function(s){if(j-s.j<6000)return true;t.melde(s.p,s.v,s.n,s.ok,{selbst:true,g:s.g,n:s.z});return false;});};
  P.sammel=function(r,v,n,ok,j){var s=this.sam.filter(function(q){return q.p===r.p&&q.v===v&&q.n===n&&q.ok===ok;})[0];if(s)s.z++;else this.sam.push({p:r.p,v:v,n:n,ok:ok,g:r.g,z:1,j:j});};
  root.Hilfe=Hilfe;
})(window);
