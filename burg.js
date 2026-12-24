// Burgfunk: zwei Burgen, drei Wege, Nebel. Reine Regeln ohne Bild, laufen nur auf dem Fernseher, der den Tisch führt
(function(root){
  var WEG=[[[15,27],[24,14],[50,11],[76,14],[85,27]],[[19,38],[50,38],[81,38]],[[15,49],[24,62],[50,65],[76,62],[85,49]]];
  var LG=WEG.map(function(w){var s=0;for(var i=1;i<w.length;i++)s+=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);return s;});
  function ort(l,p){var w=WEG[l];p=Math.max(0,Math.min(LG[l],p));for(var i=1;i<w.length;i++){var d=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);if(p<=d||i===w.length-1){var f=d?p/d:0;return[w[i-1][0]+(w[i][0]-w[i-1][0])*f,w[i-1][1]+(w[i][1]-w[i-1][1])*f];}p-=d;}}
  // Kämpfer: Preis, Leben, Schaden je Sekunde, Reichweite, Tempo, Ausbildungszeit, Gebäude, schlägt
  var K={ritter:{g:50,hp:130,s:14,w:2.4,v:2.5,z:5,b:'kaserne',schlaegt:'bogen'},bogen:{g:45,hp:65,s:14,w:12,v:2.5,z:5,b:'schiess',schlaegt:'reiter'},reiter:{g:60,hp:105,s:16,w:2.8,v:4.2,z:6,b:'kaserne',schlaegt:'ritter'},riese:{g:170,hp:620,s:15,w:3.2,v:1.6,z:13,b:'werkstatt'},spion:{g:60,hp:30,s:0,w:0,v:3.4,z:10,b:'versteck'}};
  var B={kaserne:{g:70,g2:140},schiess:{g:70,g2:140},werkstatt:{g:140,g2:200},versteck:{g:90},tueftler:{g:130,g2:160},turm:{g:75,g2:90},leucht:{g:55},mauer:{g:60},flick:{g:40}};
  var ARB=40,TURMHP=380,TICK=.1,DAUER=20*60;
  var IT={rakete:'Raketen-Ritter',kuh:'Katapult-Kuh',rad:'Brennendes Riesenrad',bazooka:'Holz-Bazooka',drache:'Drachenflieger',suppe:'Riesenkessel Suppe',stroh:'Strohpuppen-Armee',trompete:'Riesentrompete',nebel:'Nebelhorn',tauben:'Taubenschwarm'};
  var MINE=[[[4,17],[96,17]],[50,17.5],[50,58.500]];
  function Spiel(){this.phase='aus';this.s=[];this.bis=0;this.seit=0;this.ok={};this.wahl={};this.zeit={intro:6500};}
  var P=Spiel.prototype;
  P.melde=function(){};P.dran=function(){return null;};P.leben=function(){return this.s;};P.stille=function(){return false;};
  P.finde=function(id){return this.s.filter(function(x){return x.id===id;})[0]||null;};
  P.laeuft=function(){return this.phase==='team'||this.phase==='intro'||this.phase==='schlacht';};
  P.start=function(plaetze,j){this.s=plaetze.map(function(p){return{id:p.id,p:p,bot:!!p.bot,lebt:true,rolle:'dorf',team:0,laut:0,wahl:1,denk:0,zug:{}};});this.stufe=this.stufe||1;this.sieger=null;this.verteile();this.phase='team';this.bis=0;this.seit=j;};
  // Menschen zuerst zusammen gegen Computer, sonst abwechselnd
  P.verteile=function(){var m=this.s.filter(function(x){return!x.bot;}),b=this.s.filter(function(x){return x.bot;}),gr=Math.ceil(this.s.length/2);if(!b.length)m.forEach(function(x,i){x.team=i%2;});else{m.forEach(function(x,i){x.team=i<gr?0:1;});var a=Math.min(m.length,gr);b.forEach(function(x){if(a<Math.floor(this.s.length/2)&&this.s.length-a>gr){x.team=0;a++;}else x.team=1;},this);var n=this.zahl();b.forEach(function(x){if(n[1]-n[0]>1&&x.team===1){x.team=0;n=this.zahl();}},this);}};
  P.zahl=function(){var n=[0,0];this.s.forEach(function(x){n[x.team]++;});return n;};
  P.hinder=function(){var n=this.zahl();if(!n[0]||!n[1])return'Jedes Team braucht jemanden.';if(Math.abs(n[0]-n[1])>1)return'Die Teams sind zu ungleich. Höchstens einer mehr.';return'';};
  P.beginn=function(j){var n=this.zahl(),ich=this;this.T=[0,1].map(function(t){var u=n[1-t]>n[t],f=u?1.08:1,h=Math.round(1000*f);return{gold:u?190:160,ein:u?1.06:1,f:f,lv:{},versteck:null,wand:[0,1,2].map(function(){return{hp:h,max:h,v:0};}),kern:Math.round(1500*f),kmax:Math.round(1500*f),turm:[],reihe:{},items:[],kiste:0,arb:[],nebel:0,taub:0,kills:0,ges:0};});
    this.e=[];this.fx=[];this.nr=1;this.fnr=1;this.uhrz=0;this.takt=j;this.gesehen=[{},{}];this.nachricht=[[],[]];[0,1].forEach(function(t){ich.arbeiter(t,0);ich.arbeiter(t,0);});this.s.forEach(function(x){x.laut=0;x.denk=2+Math.random()*2;});this.phase='intro';this.seit=j;this.bis=j+this.zeit.intro;this.melde({art:'intro'});};
  P.arbeiter=function(t,m){this.T[t].arb.push({nr:this.nr++,t:t,m:m,z:0,w:0,hp:45,g:0});};
  P.sag=function(t,x){this.nachricht[t].push({x:x,z:this.uhrz});if(this.nachricht[t].length>3)this.nachricht[t].shift();};
  P.zeige=function(a,x,y,t,o){var f={n:this.fnr++,a:a,x:+x.toFixed(1),y:+y.toFixed(1),t:t,z:this.uhrz};for(var k in o||{})f[k]=o[k];this.fx.push(f);return f;};
  P.arbOrt=function(a){var L=LG[a.m===1?0:2];if(a.m===0){var m=MINE[0][a.t],b=a.t?[90,30]:[10,30],f=Math.min(1,a.w);return[b[0]+(m[0]-b[0])*f,b[1]+(m[1]-b[1])*f];}var p=a.w*L/2,o=ort(a.m===1?0:2,a.t?L-p:p),q=MINE[a.m],g=Math.max(0,(a.w-.9)*10),v=a.nr%3-1;return[o[0]+(q[0]+(a.t?2.5:-2.500)+v-o[0])*g,o[1]+(a.m===1?1.2:-1.2)+(q[1]+v-o[1])*g*.8];};
  P.pos=function(u){if(u.heim){var i=u.nr*7919%11,k=u.nr*104729%7,x=21.5+i*.8+(u.l===1?1:0),y=[27,38,49][u.l]+(k-3)*1.7;return[u.t?100-x:x,y];}var o=ort(u.l,u.p),q=[o[0]+u.ox,o[1]+u.oy];if(u.ab>0&&u.az){q[0]+=(u.az[0]-q[0])*u.ab*.8;q[1]+=(u.az[1]-q[1])*u.ab*.8;}return q;};
  P.neu=function(t,k,o){var c=K[k]||{hp:o.hp,s:o.s||0,w:2.4,v:o.v||0},lv=c.b&&this.T[t].lv[c.b]===2?1.28:1,u={nr:this.nr++,t:t,k:k,hp:c.hp*lv,max:c.hp*lv,s:c.s*lv,w:c.w,v:c.v,l:1,p:0,ox:0,oy:((this.nr*37)%9-4)*.6,ab:0,heim:true,stumm:0};for(var i in o||{})u[i]=o[i];if(u.hp>u.max)u.max=u.hp;this.e.push(u);return u;};
  // ---------- Sicht ----------
  P.kreise=function(t){var T=this.T[t],r=[[t?93:7,38,T.nebel>this.uhrz?12:27]],ich=this,m=T.nebel>this.uhrz?.35:1;T.turm.forEach(function(x){r.push([x.x,x.y,(x.a==='leucht'?25:15)*m]);});this.e.forEach(function(u){if(u.t!==t||u.k==='stroh')return;var q=ich.pos(u);r.push([q[0],q[1],(u.k==='spion'?16:u.k==='riese'?13:11)*m]);if(u.k==='spion'&&u.da)r.push([t?9:91,38,24]);});T.arb.forEach(function(a){if(a.m){var q=ich.arbOrt(a);r.push([q[0],q[1],7*m]);}});if(T.versteck)r.push([T.versteck.x,T.versteck.y,8*m]);(T.auge||[]).forEach(function(a){if(a[3]>ich.uhrz)r.push([a[0],a[1],a[2]]);});return r;};
  function drin(kr,x,y){for(var i=0;i<kr.length;i++){var a=x-kr[i][0],b=y-kr[i][1];if(a*a+b*b<kr[i][2]*kr[i][2])return true;}return false;}
  P.enttarnt=function(u){var g=this.T[1-u.t],q=this.pos(u);return g.turm.some(function(x){return x.a==='leucht'&&Math.hypot(x.x-q[0],x.y-q[1])<16;});};
  // ---------- Befehle ----------
  P.zahle=function(T,g){if(T.gold<g)return false;T.gold-=g;return true;};
  P.tu=function(id,m,j){var x=this.finde(id),l=+m.l;if(!x)return false;
    if(this.phase==='team'){if(m.a==='team'){var z=m.wen&&m.chef?this.finde(m.wen):x;if(!z)return false;z.team=m.w===undefined?1-z.team:+m.w?1:0;return true;}if(m.a==='stufe'&&m.chef){this.stufe=(this.stufe||1)%3+1;return true;}if(m.a==='beginn'&&m.chef&&!this.hinder()){this.beginn(j);return true;}return false;}
    if(this.phase!=='schlacht')return false;var t=x.team,T=this.T[t],ich=this;if([0,1,2].indexOf(l)<0)l=x.wahl;else x.wahl=l;
    if(m.a==='weg')return true;
    if(m.a==='bau'){var b=String(m.b),c=B.hasOwnProperty(b)&&B[b];if(!c)return false;
      if(b==='turm'||b==='leucht'){var da=T.turm.filter(function(o){return o.l===l&&o.a===b;}),frei=b==='leucht'?(da.length?[]:[15]):[9,23].filter(function(d){return!da.some(function(o){return o.d===d;});});if(!frei.length){var alt=da.filter(function(o){return!o.v2;})[0];if(b==='turm'&&alt&&this.zahle(T,c.g2)){alt.v2=true;alt.max=alt.hp=TURMHP*1.5;alt.s=27;return true;}return false;}if(!this.zahle(T,c.g))return false;var d=frei[0],q=ort(l,t?LG[l]-d:d),s=l===2||(l===1&&d>15)?1:-1;T.turm.push({nr:this.nr++,a:b,l:l,d:d,p:t?LG[l]-d:d,x:q[0],y:q[1]+s*3.6,hp:b==='turm'?TURMHP:180,max:b==='turm'?TURMHP:180,s:b==='turm'?18:0,t:t,lahm:0});this.zeige('bau',q[0],q[1]+s*3.6,t);return true;}
      if(b==='mauer'){var w=T.wand[l];if(w.v>=2||w.hp<=0||!this.zahle(T,c.g))return false;w.v++;w.max+=450;w.hp+=450;return true;}
      if(b==='flick'){w=T.wand[l];if(w.hp>=w.max||!this.zahle(T,c.g))return false;if(w.hp<=0&&this.e.some(function(u){return u.t!==t&&!u.heim&&u.l===l&&(t?LG[l]-u.p:u.p)<12;})){T.gold+=c.g;this.sag(t,'Da stehen noch Gegner. Erst vertreiben, dann flicken.');return true;}w.hp=Math.min(w.max,Math.max(0,w.hp)+260);return true;}
      if(b==='versteck'){if(T.versteck||!this.zahle(T,c.g))return false;var o=[[31,5],[4,59],[31,71]][l];T.versteck={nr:this.nr++,x:t?100-o[0]:o[0],y:o[1],l:l,hp:260,max:260,t:t};this.zeige('bau',T.versteck.x,T.versteck.y,t);return true;}
      var n=T.lv[b]||0;if(n>1||!this.zahle(T,n?c.g2:c.g))return false;T.lv[b]=n+1;if(b==='tueftler')T.kiste=n?Math.min(T.kiste,this.uhrz+60):this.uhrz+45;this.zeige('bau',t?92:8,38,t);return true;}
    if(m.a==='kampf'){var k=K.hasOwnProperty(m.k)&&K[m.k];if(!k)return false;if(k.b==='versteck'?!T.versteck:!T.lv[k.b])return false;var r=T.reihe[k.b]=T.reihe[k.b]||[];if(r.length>=8||(m.k==='spion'&&(r.length||this.e.some(function(u){return u.t===t&&u.k==='spion';}))))return false;if(!this.zahle(T,k.g))return false;r.push({k:m.k,wer:id,z:k.z,l:l});return true;}
    if(m.a==='los'){var c2=0;this.e.forEach(function(u){if(u.t===t&&u.wer===id&&u.heim&&u.k!=='spion'&&(!m.k||u.k===m.k)){u.heim=false;u.l=l;u.p=t?LG[l]:0;u.p+=(t?-1:1)*(1+c2%4);u.zur=false;c2++;}});return c2>0;}
    if(m.a==='zurueck'){this.e.forEach(function(u){if(u.t===t&&u.wer===id&&!u.heim&&u.k!=='spion')u.zur=true;});return true;}
    if(m.a==='arb'){var w2=+m.m;if([0,1,2].indexOf(w2)<0||T.arb.filter(function(a){return a.m===w2;}).length>=5||!this.zahle(T,ARB))return false;this.arbeiter(t,w2);return true;}
    if(m.a==='sabo'){var sp=this.e.filter(function(u){return u.t===t&&u.k==='spion'&&u.da;})[0];if(!sp||!this.zahle(T,40))return false;this.T[1-t].turm.forEach(function(o){if(o.l===sp.l){o.lahm=ich.uhrz+18;ich.zeige('funken',o.x,o.y,t);}});this.e.splice(this.e.indexOf(sp),1);this.sag(1-t,'Sabotage! Eure Türme '+['oben','in der Mitte','unten'][sp.l]+' stehen kurz still.');return true;}
    if(m.a==='item'){var i=T.items.indexOf(m.i);if(i<0)return false;T.items.splice(i,1);this.erfindung(x,t,m.i,l);return true;}
    return false;};
  P.treffe=function(u,s){u.hp-=s;};
  P.flaeche=function(t,x,y,r,s){var ich=this;this.e.forEach(function(u){if(u.t===t||u.heim&&u.k==='spion')return;var q=ich.pos(u);if(Math.hypot(q[0]-x,q[1]-y)<r)u.hp-=s*(u.k==='riese'?1.6:1);});this.T[1-t].turm.forEach(function(o){if(Math.hypot(o.x-x,o.y-y)<r)o.hp-=s;});};
  P.erfindung=function(x,t,i,l){var ich=this,g=1-t,G=this.T[g],T=this.T[t],L=LG[l],z=this.uhrz,di=t?-1:1,ziel=ort(l,t?0:L),druebn=function(){x.laut=Math.max(x.laut,z+9);};
    if(i==='rakete'){this.zeige('rakete',t?92:8,38,t,{x2:ziel[0],y2:ziel[1],d:2.6});this.plan.push({z:z+2.6,f:function(){ich.wandSchaden(g,l,300);ich.flaeche(t,ziel[0],ziel[1],7,120);ich.zeige('knall',ziel[0],ziel[1],t);ich.neu(t,'ritter',{wer:x.id,heim:false,l:l,p:t?4:L-4,hp:260,s:20,held:1});}});druebn();}
    else if(i==='kuh'){var kx=ort(l,t?14:L-14);this.zeige('kuh',t?92:8,38,t,{x2:kx[0],y2:kx[1],d:2});for(var k=0;k<4;k++)(function(k){ich.plan.push({z:z+2+k*.7,f:function(){var o=ort(l,t?14+(k-1)*4:L-14-(k-1)*4);ich.flaeche(t,o[0],o[1],8,55);ich.zeige('stampf',o[0],o[1],t);}});})(k);druebn();}
    else if(i==='rad'){this.zeige('rad',0,0,t,{l:l,d:L/11});for(k=0;k<=L/11*2;k++)(function(k){ich.plan.push({z:z+k*.5,f:function(){var p=k*5.5,o=ort(l,t?L-p:p);ich.flaeche(t,o[0],o[1],5,85);}});})(k);this.plan.push({z:z+L/11,f:function(){ich.wandSchaden(g,l,180);ich.zeige('knall',ziel[0],ziel[1],t);}});druebn();}
    else if(i==='bazooka'){for(k=0;k<3;k++)(function(k){ich.plan.push({z:z+k*1.1,f:function(){var o=G.turm.filter(function(q){return q.l===l;})[0],b=o?[o.x,o.y]:ziel;ich.zeige('bazooka',t?88:12,38,t,{x2:b[0],y2:b[1],d:.9});ich.plan.push({z:ich.uhrz+.9,f:function(){ich.zeige('knall',b[0],b[1],t);if(o)o.hp-=260;else ich.wandSchaden(g,l,130);}});}});})(k);druebn();}
    else if(i==='drache'){this.zeige('drache',0,0,t,{l:l,d:9});for(k=0;k<18;k++)(function(k){ich.plan.push({z:z+k*.5,f:function(){var p=L*k/17,o=ort(l,t?L-p:p);T.auge=(T.auge||[]).filter(function(a){return a[3]>ich.uhrz;});T.auge.push([o[0],o[1],15,ich.uhrz+6]);ich.flaeche(t,o[0],o[1],5,26);}});})(k);druebn();}
    else if(i==='suppe'){var a=[10,20,30].map(function(p){return ort(l,t?L-p:p);});a.forEach(function(o){ich.zeige('suppe',o[0],o[1],t,{d:12});});this.pfuetze.push({t:t,l:l,a:t?L-36:4,b:t?L-4:36,bis:z+12});}
    else if(i==='stroh'){for(k=0;k<8;k++)this.neu(t,'stroh',{wer:null,heim:false,l:l,p:t?L-26-k%2*2:26+k%2*2,hp:130,s:0,v:0,oy:(k-3.5)*.9});}
    else if(i==='trompete'){this.zeige('trompete',t?88:12,38,t);this.e.forEach(function(u){if(u.t===g&&!u.heim&&(u.t?u.p<LG[u.l]/2:u.p>LG[u.l]/2))u.stumm=z+5;});}
    else if(i==='nebel'){G.nebel=z+22;this.zeige('nebelhorn',t?88:12,38,t);this.sag(g,'Ein Nebelhorn! Ihr seht kurz fast nichts mehr.');}
    else if(i==='tauben'){G.turm.forEach(function(o){o.lahm=z+16;o.taub=1;});G.taub=z+16;this.zeige('tauben',t?20:80,38,t,{d:16});this.sag(g,'Tauben! Eure Türme sind abgelenkt.');}
    this.sag(t,(x.p.name||'Jemand')+' setzt ein: '+IT[i]);this.melde({art:'erfindung',i:i,wer:x.id});};
  // Je länger es dauert, desto mürber werden die Burgen, damit es nicht ewig hin und her geht
  P.wandSchaden=function(t,l,s){s*=1+Math.max(0,this.uhrz-240)/65;var T=this.T[t],w=T.wand[l];if(w.hp>0){w.hp-=s;if(w.hp<=0){w.hp=0;var o=ort(l,t?LG[l]:0);this.zeige('bruch',o[0],o[1],1-t);this.sag(t,'Eure Mauer '+['oben','in der Mitte','unten'][l]+' ist gefallen!');this.sag(1-t,'Die Mauer '+['oben','in der Mitte','unten'][l]+' ist gefallen. Auf den Burgkern!');this.melde({art:'bruch',t:t});}}else T.kern-=s;};
  // ---------- Ablauf ----------
  P.uhr=function(j){if(this.phase==='intro'&&j>=this.bis){this.phase='schlacht';this.plan=[];this.pfuetze=[];this.uhrz=0;this.takt=j;this.seit=j;this.bis=j+DAUER*1000;this.melde({art:'los'});return true;}
    if(this.phase!=='schlacht')return false;var n=0;while(this.takt+TICK*1000<=j&&n++<8){this.takt+=TICK*1000;this.schritt(TICK);if(this.phase!=='schlacht')return true;}if(this.takt<j-1000)this.takt=j;return false;};
  P.schritt=function(dt){var ich=this,j=this.uhrz+=dt,E=this.e,T=this.T;
    for(var i=0;i<this.plan.length;i++)if(this.plan[i].z<=j){this.plan.splice(i--,1)[0].f();}
    this.pfuetze=this.pfuetze.filter(function(p){return p.bis>j;});if(this.fx.length&&this.fx[0].z<j-3)this.fx=this.fx.filter(function(f){return f.z>j-3;});
    T.forEach(function(X,t){X.gold+=1.6*X.ein*dt;X.ges+=1.6*X.ein*dt;
      X.arb.forEach(function(a){var lang=a.m?LG[a.m===1?0:2]/2/4.4:14/3.600;if(a.z===0){a.w+=dt/lang;if(a.w>=1){a.w=1;a.z=1;a.g=2;}}else if(a.z===1){a.g-=dt;if(a.g<=0)a.z=2;}else{a.w-=dt/lang;if(a.w<=0){a.w=0;a.z=0;var g=(a.m?27:8)*X.ein;X.gold+=g;X.ges+=g;}}});
      for(var b in X.reihe){var r=X.reihe[b];if(!r.length)continue;r[0].z-=dt;if(r[0].z<=0){var q=r.shift();if(q.k==='spion'&&X.versteck){var L=LG[q.l];ich.neu(t,'spion',{wer:q.wer,heim:false,l:q.l,p:t?L-18:18});}else if(q.k!=='spion')ich.neu(t,q.k,{wer:q.wer,l:q.l});}}
      if(X.lv.tueftler&&j>=X.kiste){X.kiste=j+(X.lv.tueftler>1?120:180);if(X.items.length<3){var al=Object.keys(IT),neu;do neu=al[Math.random()*al.length|0];while(X.items.indexOf(neu)>=0||neu===X.letzt);X.letzt=neu;X.items.push(neu);ich.sag(t,'Neue Erfindung: '+IT[neu]+'!');ich.melde({art:'kiste',t:t});}}
    });
    var kr=[this.kreise(0),this.kreise(1)];this.kr=kr;
    // Feinde je Weg vorsortieren
    var bahn=[[[],[]],[[],[]],[[],[]]];E.forEach(function(u){if(!u.heim)bahn[u.l][u.t].push(u);});
    E.forEach(function(u){var L=LG[u.l],di=u.t?-1:1,d=u.t?L-u.p:u.p,g=1-u.t;u.kampf=0;
      if(u.k==='spion'){u.sicht=ich.enttarnt(u);if(u.da){u.rest-=dt;if(u.rest<=0)u.hp=0;return;}u.p+=di*u.v*dt;if((u.t?u.p:L-u.p)<4){u.da=true;u.rest=32;ich.sag(u.t,'Euer Spion ist drin. Ihr seht jetzt ihre Burg.');}if(u.sicht)u.hp-=9*dt;return;}
      if(u.stumm>j)return;
      if(u.heim){ // Wer zu Hause steht, verteidigt den Weg, auf dem jemand kommt
        for(var l=0;l<3;l++)for(var k=0;k<bahn[l][g].length;k++){var f=bahn[l][g][k];if(f.k!=='spion'&&(u.t?LG[l]-f.p:f.p)<17){u.heim=false;u.wehr=true;u.l=l;u.p=u.t?LG[l]-3:3;bahn[l][u.t].push(u);return;}}return;}
      var tempo=u.v*(ich.pfuetze.some(function(p){return p.t!==u.t&&p.l===u.l&&u.p>p.a&&u.p<p.b;})?.22:1);
      if(tempo<u.v&&!u.rutsch){u.rutsch=1;u.stumm=j+1.6;return;}
      // Ziel suchen: Kämpfer, Turm, Arbeiter, Versteck, Mauer
      var z=null,zd=1e9,ar;bahn[u.l][g].forEach(function(f){if(f.hp<=0||(f.k==='spion'&&!f.sicht))return;var a=Math.abs(f.p-u.p);if(a<zd&&(!u.zur||a<u.w)){zd=a;z=f;}});
      if(z&&zd<=Math.max(u.w,2.4)){u.ab=Math.max(0,u.ab-dt*2);u.kampf=1;var s=u.s*(K[u.k]&&K[u.k].schlaegt===z.k?1.85:1)*(z.k==='riese'&&u.k==='bogen'?1.25:1);z.hp-=s*dt;if(z.hp<=0)T[u.t].kills++;u.schuss=(u.schuss||0)-dt;if(u.k==='bogen'&&u.schuss<=0){u.schuss=1.1;var a1=ich.pos(u),a2=ich.pos(z);ich.zeige('pfeil',a1[0],a1[1],u.t,{x2:+a2[0].toFixed(1),y2:+a2[1].toFixed(1),d:.35});}return;}
      if(z&&zd<11&&!u.zur){u.p+=Math.sign(z.p-u.p)*tempo*dt;u.ab=Math.max(0,u.ab-dt*2);return;}
      if(u.zur||u.wehr){u.ab=Math.max(0,u.ab-dt*2);u.p-=di*tempo*1.1*dt;if((u.t?L-u.p:u.p)<=2){u.heim=true;u.zur=u.wehr=false;u.rutsch=0;u.p=0;}return;}
      if(u.k==='stroh')return;
      var o=null;T[g].turm.forEach(function(q){if(q.l===u.l&&Math.abs(q.p-u.p)<Math.max(4,u.w)&&q.hp>0)o=q;});
      if(!o){ar=ich.pos({l:u.l,p:u.p,ox:0,oy:0,ab:0});var v=T[g].versteck;if(v&&Math.hypot(v.x-ar[0],v.y-ar[1])<10)o=v;else if(u.k!=='riese'){T[g].arb.forEach(function(a){if(o||!a.m||(a.m===1?0:2)!==u.l)return;var q=ich.arbOrt(a);if(Math.hypot(q[0]-ar[0],q[1]-ar[1])<8.500){o=a;o.x=q[0];o.y=q[1];}});}}
      if(o){u.az=[o.x,o.y];u.ab=Math.min(1,u.ab+dt*1.2);u.kampf=1;if(u.ab>.7||u.w>6)o.hp-=u.s*(u.k==='riese'?4.5:u.k==='bogen'?.7:1)*dt*(o.max===undefined?2:1);return;}
      u.ab=Math.max(0,u.ab-dt*2);
      var rest=u.t?u.p:L-u.p;if(rest<=Math.max(1.6,u.w*.8)){u.kampf=2;ich.wandSchaden(g,u.l,u.s*(u.k==='riese'?4.2:u.k==='bogen'?.55:.8)*dt);if(u.k==='bogen'){u.schuss=(u.schuss||0)-dt;if(u.schuss<=0){u.schuss=1.3;var b1=ich.pos(u),b2=ort(u.l,u.t?0:L);ich.zeige('pfeil',b1[0],b1[1],u.t,{x2:b2[0],y2:b2[1],d:.35});}}return;}
      u.p+=di*tempo*dt;
      // Über der Grenze: Wer sie geschickt hat, ist für die Gegner zu hören
      if((u.t?u.p<L/2-1:u.p>L/2+1)&&u.wer){var x=ich.finde(u.wer);if(x)x.laut=Math.max(x.laut,j+3);}
    });
    // Wer drüben kämpft, bleibt hörbar
    E.forEach(function(u){if(u.wer&&!u.heim&&u.k!=='spion'&&u.k!=='stroh'&&(u.t?u.p<LG[u.l]/2-1:u.p>LG[u.l]/2+1)){var x=ich.finde(u.wer);if(x)x.laut=Math.max(x.laut,j+3);}});
    // Türme und Burgen schießen
    T.forEach(function(X,t){var g=1-t;X.turm.forEach(function(o){if(o.lahm>j||!o.s)return;ich.schiess(o,o.x,o.y,14,o.s,t,bahn[o.l][g],dt);});[0,1,2].forEach(function(l){var w=X.wand[l],o=ort(l,t?LG[l]:0);X.sch=X.sch||[{},{},{}];ich.schiess(X.sch[l],o[0],o[1],12,w.hp>0?15:9,t,bahn[l][g],dt);});X.kern=Math.min(X.kern,X.kmax);});
    // Aufräumen
    for(i=E.length-1;i>=0;i--)if(E[i].hp<=0){var u=E[i],q=this.pos(u);this.zeige(u.k==='spion'?'puff':'tot',q[0],q[1],u.t,{k:u.k});if(u.k==='spion'&&!u.da)this.sag(u.t,'Euer Spion wurde erwischt.');E.splice(i,1);}
    T.forEach(function(X,t){X.turm=X.turm.filter(function(o){if(o.hp>0)return true;ich.zeige('knall',o.x,o.y,1-t);ich.sag(t,(o.a==='turm'?'Ein Turm ':'Der Leuchtturm ')+['oben','in der Mitte','unten'][o.l]+' ist gefallen.');return false;});X.arb=X.arb.filter(function(a){if(a.hp>0)return true;var q=ich.arbOrt(a);ich.zeige('tot',q[0],q[1],t);ich.sag(t,'Ein Arbeiter wurde erwischt!');return false;});if(X.versteck&&X.versteck.hp<=0){ich.zeige('knall',X.versteck.x,X.versteck.y,1-t);X.versteck=null;X.reihe.versteck=[];ich.sag(t,'Euer Versteck wurde entdeckt und zerstört!');}
      // Gebautes, das der Gegner einmal gesehen hat, bleibt auf seiner Karte
      var s=ich.gesehen[1-t];X.turm.forEach(function(o){if(!s[o.nr]&&drin(kr[1-t],o.x,o.y))s[o.nr]=1;});if(X.versteck&&!s[X.versteck.nr]&&drin(kr[1-t],X.versteck.x,X.versteck.y)){s[X.versteck.nr]=1;ich.sag(1-t,'Ihr habt ihr Versteck gefunden!');}});
    (Math.round(j*10)%2?this.s:this.s.slice().reverse()).forEach(function(x){if(x.bot){x.denk-=dt;if(x.denk<=0){x.denk=[0,3.4,1.9,1][ich.stufe]*(.7+Math.random()*.6);ich.denke(x);}}});
    var weg=[0,1].map(function(t){return ich.s.every(function(x){return x.team!==t||(!x.bot&&x.p.da===false);});});this.leer=weg[0]!==weg[1]?(this.leer||0)+dt:0;
    var si=null;if(T[0].kern<=0||T[1].kern<=0)si=T[0].kern<=0?1:0;else if(this.leer>45)si=weg[0]?1:0;else if(j>=DAUER){var r=T.map(function(X){return ich.rest(X);});si=Math.abs(r[0]-r[1])<.005?2:r[0]>r[1]?0:1;}
    if(si!==null){this.sieger=si;this.phase='ende';this.grund=j>=DAUER?'zeit':this.leer>45?'weg':'burg';this.bis=0;if(si<2){var bo=si?9:91;this.zeige('einsturz',bo,38,si);this.s.forEach(function(x){if(x.team===si&&x.p.siege!==undefined)x.p.siege++;});}this.melde({art:'ende'});}};
  P.rest=function(X){var a=Math.max(0,X.kern),b=X.kmax;X.wand.forEach(function(w){a+=Math.max(0,w.hp);b+=w.max;});return a/b;};
  P.schiess=function(o,x,y,r,s,t,feinde,dt){var z=null,zd=r,ich=this;feinde.forEach(function(f){if(f.hp<=0||(f.k==='spion'&&!f.sicht))return;var q=ich.pos(f),d=Math.hypot(q[0]-x,q[1]-y);if(d<zd){zd=d;z=f;}});o.takt=(o.takt||0)-dt;if(!z||o.takt>0)return;o.takt=.8;z.hp-=s*.8;if(z.hp<=0)this.T[t].kills++;var q=this.pos(z);this.zeige('pfeil',x,y,t,{x2:+q[0].toFixed(1),y2:+q[1].toFixed(1),d:.3,h:1});};
  // ---------- Computer: sieht nur, was sein Team sieht ----------
  P.denke=function(x){var t=x.team,g=1-t,T=this.T[t],ich=this,j=this.uhrz,mensch=this.s.some(function(y){return y.team===t&&!y.bot;}),puffer=mensch?50:0,kr=this.kr[t],n=this.s.filter(function(y){return y.team===t;}).length;
    var hat=function(p){return T.gold>=p+puffer;},tu=function(m){return ich.tu(x.id,m,0);},wo=[0,0,0],typ={ritter:0,bogen:0,reiter:0},druck=[0,0,0];
    this.e.forEach(function(u){if(u.t!==g||u.k==='stroh')return;var q=ich.pos(u);if(!drin(kr,q[0],q[1])||(u.k==='spion'&&!u.sicht))return;if(typ[u.k]!==undefined)typ[u.k]++;if(!u.heim){wo[u.l]++;if((t?LG[u.l]-u.p:u.p)<LG[u.l]*.55)druck[u.l]+=u.k==='riese'?4:1;}});
    var schlimm=druck.indexOf(Math.max.apply(0,druck)),meine=this.e.filter(function(u){return u.t===t&&u.wer===x.id&&u.k!=='spion';}),wart=meine.filter(function(u){return u.heim;}),arb=function(m){return T.arb.filter(function(a){return a.m===m;}).length;};
    // Erfindungen
    if(T.items.length&&Math.random()<.5){var i=T.items[0],zl=['suppe','stroh','trompete'].indexOf(i)>=0;if(zl?druck[schlimm]>=3:j>60)if(!zl||Math.random()<.8)if(tu({a:'item',i:i,l:zl?schlimm:x.plan===undefined?1:x.plan}))return;}
    if(druck[schlimm]>=2){if(hat(B.turm.g)&&T.turm.filter(function(o){return o.l===schlimm&&o.a==='turm';}).length<2&&tu({a:'bau',b:'turm',l:schlimm}))return;}
    for(var l=0;l<3;l++)if(T.wand[l].hp<T.wand[l].max*.45&&!druck[l]&&hat(40)&&Math.random()<.4&&tu({a:'bau',b:'flick',l:l}))return;
    if(arb(0)<3&&hat(ARB)&&tu({a:'arb',m:0}))return;
    if(!T.lv.kaserne){if(hat(70))tu({a:'bau',b:'kaserne'});return;}
    if(j>25&&arb(0)<5&&hat(ARB)&&Math.random()<.6&&tu({a:'arb',m:0}))return;
    if(j>40&&arb(1)+arb(2)<(this.stufe>1?6:3)&&hat(ARB)&&Math.random()<.55){var mm=wo[0]>wo[2]?2:wo[2]>wo[0]?1:1+(Math.random()*2|0);if(tu({a:'arb',m:mm}))return;}
    if(!T.lv.schiess&&j>45){if(hat(70))tu({a:'bau',b:'schiess'});else if(Math.random()<.6)return;}
    if(!T.lv.tueftler&&j>75){if(hat(130)&&tu({a:'bau',b:'tueftler'}))return;if(Math.random()<.5)return;}
    if(!T.lv.werkstatt&&j>150&&T.lv.tueftler){if(hat(140)&&tu({a:'bau',b:'werkstatt'}))return;if(Math.random()<.5)return;}
    if(!T.versteck&&j>170&&this.stufe>1&&Math.random()<.12){if(hat(90)&&tu({a:'bau',b:'versteck',l:Math.random()*3|0}))return;}
    if(T.versteck&&Math.random()<.12&&hat(60))tu({a:'kampf',k:'spion',l:Math.random()*3|0});
    if(this.stufe>1&&j>150&&Math.random()<.12){var bb=['kaserne','schiess','werkstatt'][Math.random()*3|0];if(T.lv[bb]===1&&hat(B[bb].g2)&&tu({a:'bau',b:bb}))return;}
    if(j>80&&Math.random()<.14){var ll=Math.random()*3|0;if(hat(B.turm.g)&&tu({a:'bau',b:Math.random()<.85?'turm':'leucht',l:ll}))return;}
    if(this.stufe>1&&Math.random()<.1&&hat(60))tu({a:'bau',b:'mauer',l:Math.random()*3|0});
    if(x.plan===undefined||Math.random()<.06){var ws=this.T[g].wand,be=[0,1,2].map(function(l){return{l:l,w:(kr&&drin(kr,ort(l,t?0:LG[l])[0],ort(l,t?0:LG[l])[1])?ws[l].hp/1000:.8)+Math.random()*.7+wo[l]*.05};}).sort(function(a,b){return a.w-b.w;});x.plan=be[0].l;x.spar=5+Math.random()*4+Math.min(6,j/150);}
    var k,wert=this.stufe===1?0:Math.max(typ.ritter,typ.bogen,typ.reiter);if(T.lv.werkstatt&&Math.random()<.3)k='riese';else if(wert>1&&Math.random()<.7)k=typ.ritter===wert?'reiter':typ.bogen===wert?'ritter':'bogen';else k=['ritter','bogen','reiter'][Math.random()*3|0];
    if(k==='bogen'&&!T.lv.schiess)k='ritter';if(hat(K[k].g))tu({a:'kampf',k:k,l:x.plan});
    var kraft=wart.reduce(function(a,u){return a+(u.k==='riese'?3.5:1);},0);if(druck[0]+druck[1]+druck[2]<3&&kraft>=x.spar*(n>1?.75:1)){tu({a:'los',l:x.plan});x.spar=5+Math.random()*4+Math.min(8,j/110);if(Math.random()<.5)x.plan=undefined;}
    var sp=this.e.some(function(u){return u.t===t&&u.k==='spion'&&u.da;});if(sp&&hat(40)&&this.e.some(function(u){return u.t===t&&!u.heim&&(t?u.p<LG[u.l]*.4:u.p>LG[u.l]*.6);}))tu({a:'sabo'});};
  // ---------- Was wer zu sehen bekommt ----------
  function r1(x){return Math.round(x*10)/10;}
  // b: 0 oder 1 = Team, 2 = beide Teams sitzen hier, 3 = niemand zugeordnet (nur was beide sehen)
  P.bild=function(b){var ich=this,T=this.T,kr=this.phase==='ende'?null:this.kr||[this.kreise(0),this.kreise(1)],se=function(t,x,y){if(!kr||b===2||(b<2&&t===b))return true;if(b===3)return drin(kr[1-t],x,y)&&drin(kr[t],x,y);return drin(kr[b],x,y);};
    var o={v:b,z:Math.round(this.uhrz),d:DAUER,e:[],a:[],b:[],w:[],fx:[],kr:kr&&b<2?kr[b].map(function(k){return k.map(r1);}):kr&&b===3?[[50,38,16]]:null};
    this.e.forEach(function(u){var q=ich.pos(u);if(!se(u.t,q[0],q[1]))return;if(u.k==='spion'&&b!==2&&u.t!==b&&!u.sicht)return;if(b===2&&u.k==='spion'&&!u.sicht)return;o.e.push([u.nr,u.k,u.t,r1(q[0]),r1(q[1]),Math.max(1,Math.round(u.hp/u.max*20)),u.stumm>ich.uhrz?3:u.kampf||0,u.held||0]);});
    T.forEach(function(X,t){X.arb.forEach(function(a){var q=ich.arbOrt(a);if(se(t,q[0],q[1]))o.a.push([a.nr,t,r1(q[0]),r1(q[1]),a.z===2?1:0]);});X.turm.forEach(function(c){var s=se(t,c.x,c.y);if(s||(b<2&&ich.gesehen[b][c.nr]))o.b.push([c.nr,c.a,t,r1(c.x),r1(c.y),Math.max(1,Math.round(c.hp/c.max*20)),c.v2?1:0,c.lahm>ich.uhrz?1:0]);});var v=X.versteck;if(v&&(b===2?ich.gesehen[1-t][v.nr]:se(t,v.x,v.y)||(b<2&&ich.gesehen[b][v.nr])))o.b.push([v.nr,'versteck',t,v.x,v.y,Math.round(v.hp/v.max*20),0,0]);
      var ei=b===2||b===t||!kr,lv=ei||se(t,t?91:9,38)?X.lv:null;o.w.push({w:X.wand.map(function(w,l){var q=ort(l,t?LG[l]:0),s=ei||se(t,q[0],q[1]);return s?[Math.round(w.hp/w.max*100),w.v]:[w.hp<=0?0:-1,0];}),k:ei||se(t,t?91:9,38)?Math.round(Math.max(0,X.kern)/X.kmax*100):-1,lv:lv});});
    this.fx.forEach(function(f){if(f.z<ich.uhrz-1.5)return;if(['rakete','kuh','rad','drache','bazooka','trompete','nebelhorn','tauben','bruch','einsturz'].indexOf(f.a)>=0||se(f.t,f.x,f.y)||(f.x2!==undefined&&se(f.t,f.x2,f.y2))){if(f.a==='bau'&&!se(f.t,f.x,f.y))return;if(f.a==='puff'&&b!==f.t&&b!==2)return;o.fx.push(f);}});
    o.na=b<2?this.nachricht[b].filter(function(n){return n.z>ich.uhrz-6;}).map(function(n){return n.x;}):[];o.hb=this.s.filter(function(x){return x.laut>ich.uhrz&&ich.phase==='schlacht';}).map(function(x){return x.id;});return o;};
  P.teams=function(){return[0,1].map(function(t){return this.s.filter(function(x){return x.team===t;}).map(function(x){return{id:x.id,n:x.p.name,bot:x.bot};});},this);};
  P.offen=function(){return{teams:this.teams(),stufe:this.stufe,hinder:this.phase==='team'?this.hinder():'',sieger:this.sieger,grund:this.grund,dauer:Math.round(this.uhrz||0),schild:null,boese:null};};
  P.sicht=function(id){var x=this.finde(id),o={t:'burg',ph:this.phase,of:this.offen()},ich=this;if(!x){o.ich={id:id,wartet:true};return o;}
    o.ich={id:id,team:x.team};if(this.phase!=='schlacht')return o;var t=x.team,T=this.T[t];o.g=Math.floor(T.gold);o.z=Math.round(this.uhrz);o.d=DAUER;o.lv=T.lv;o.ver=!!T.versteck;o.it=T.items;o.ki=T.lv.tueftler?Math.max(0,Math.ceil(T.kiste-this.uhrz)):-1;o.wa=T.wand.map(function(w){return[Math.round(w.hp/w.max*100),w.v];});o.ke=Math.round(T.kern/T.kmax*100);o.tu=[0,1,2].map(function(l){var a=T.turm.filter(function(c){return c.l===l&&c.a==='turm';});return[a.length,a.filter(function(c){return c.v2;}).length,T.turm.some(function(c){return c.l===l&&c.a==='leucht';})?1:0];});o.ar=[0,1,2].map(function(m){return T.arb.filter(function(a){return a.m===m;}).length;});
    o.da={};o.un={};this.e.forEach(function(u){if(u.t===t&&u.wer===id&&K[u.k]){var q=u.heim?o.da:o.un;q[u.k]=(q[u.k]||0)+1;}});o.re={};for(var b in T.reihe)T.reihe[b].forEach(function(r,i){var q=o.re[r.k]=o.re[r.k]||{n:0,m:0,f:0};q.n++;if(r.wer===id)q.m++;if(!i)q.f=Math.round((1-r.z/K[r.k].z)*100);});o.sp=this.e.filter(function(u){return u.t===t&&u.k==='spion';}).map(function(u){return u.da?2:1;})[0]||0;
    o.la=x.laut>this.uhrz;o.hoer=this.s.filter(function(y){return y.team!==t&&y.laut>ich.uhrz;}).map(function(y){return y.id;});o.na=this.nachricht[t].filter(function(n){return n.z>ich.uhrz-6;}).map(function(n){return n.x;});var bi=this.bild(t);o.k={e:bi.e.map(function(e){return[e[1].charAt(0)==='r'?e[1].slice(0,3):e[1].charAt(0),e[2],e[3],e[4],0];}),b:bi.b.map(function(e){return[e[1],e[2],e[3],e[4]];}),a:bi.a.map(function(e){return[e[1],e[2],e[3]];}),kr:bi.kr,w:bi.w.map(function(w){return[w.w.map(function(q){return q[0];}),w.k];})};return o;};
  Spiel.K=K;Spiel.B=B;Spiel.IT=IT;Spiel.ARB=ARB;Spiel.WEG=WEG;Spiel.LG=LG;Spiel.ort=ort;Spiel.MINE=MINE;root.Burg=Spiel;if(typeof module!=='undefined')module.exports=Spiel;
})(typeof window!=='undefined'?window:this);
