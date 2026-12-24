// Zeichnet die neueren Spiele auf dem Handy. H: {$, send, name, wakt, falsch, chef, schluss}
(function(root){
  var Z=root.Zeichen;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined&&x!==null)e.textContent=x;return e;}
  root.SzeneHandy=function(H){var $=H.$,alt='',uhren=[],t0=0,eing='',weg={},wfall='',letzt=-1,TITEL={quiz:'Buzzer-Quiz',schaetz:'Schätzfragen',hoeher:'Höher oder tiefer',reakt:'Reaktion',grimasse:'Grimassen',escape:'Escape Room',fall:'Detektivfall'};
    var tx=function(t){return String(t||'').replace(/§([^§]+)§/g,function(_,i){return H.name(i);});};
    function fest(o){H.send(Object.assign({t:'fest'},o));}
    function signal(e,s){e.innerHTML='';e.style.background=s&&s.c||'';e.className='tapf'+(s?' an':'');if(!s)return;if(s.b)e.appendChild(el('div','em',s.b));if(s.x){var x=el('b','',s.x);if(s.f)x.style.color=s.f;e.appendChild(x);}}
    var K={
      text:function(){},
      rang:function(h,z,m){h.l.forEach(function(x,i){var p=el('p',x.id===m.ich.id?'ich':'');p.appendChild(el('span','',i+1+'. '+H.name(x.id)));p.appendChild(el('b','',x.z));z.appendChild(p);});return H.schluss();},
      los:function(h){return[[h.b,function(){fest({});}]];},
      buzz:function(h,z){z.className='eins';var b=el('button','buzz','BUZZ');t0=performance.now();b.onpointerdown=function(e){e.preventDefault();if(b.disabled)return;b.disabled=true;b.textContent='…';fest({was:'buzz',ziel:Math.round(performance.now()-t0)});};z.appendChild(b);},
      opt:function(h,z){z.className='eins';h.o.forEach(function(o,i){var b=el('button','ow o'+i+(o.aus?' aus':''),o.x);b.disabled=!!o.aus;b.onclick=function(){fest({ziel:o.x});};z.appendChild(b);});},
      zwei:function(h,z){z.className='eins hoch';['a','b'].forEach(function(k,i){var b=el('button','ow o'+(i?0:1),h[k]);b.onclick=function(){fest({ziel:k});};z.appendChild(b);});},
      namen:function(h,z){h.l.forEach(function(i){var b=el('button','',H.name(i));b.onclick=function(){fest({ziel:i});};z.appendChild(b);});},
      bild:function(h,z){z.className='eins';var d=el('div','bild');d.appendChild(el('div','em',h.b));d.appendChild(el('b','',h.x));z.appendChild(d);},
      zahl:function(h,z){z.className='eins';z.appendChild(feld('decimal','Deine Schätzung'+(h.e?' in '+h.e:''),function(v){fest({ziel:v});}));},
      tap:function(h,z){z.className='eins hoch';var b=el('button','tapf');z.appendChild(b);var ab=0,war=h.fertig,n=h.s.length;signal(b,null);b.appendChild(el('b','','Gleich …'));
        h.s.forEach(function(s,i){uhren.push(setTimeout(function(){if(war)return;signal(b,s);if(i===n-1)ab=performance.now();},s.ab));});uhren.push(setTimeout(function(){if(!war){war=true;signal(b,null);fest({was:'nix'});}},h.s[n-1].ab+2600));
        b.onpointerdown=function(e){e.preventDefault();if(war)return;war=true;if(ab){var ms=Math.round(performance.now()-ab);signal(b,null);b.appendChild(el('b','',ms+' ms'));fest({was:'zeit',ziel:ms});}else{signal(b,null);b.appendChild(el('b','','Zu früh oder falsch!'));if(navigator.vibrate)navigator.vibrate(200);fest({was:'falsch'});}};},
      raum:function(h,z){z.className='frei';var e=h.e,k=el('div','karten');h.l.forEach(function(x){var c=el('div','karte '+x.a);if(x.a==='text')c.textContent=x.x;if(x.a==='sym')x.l.forEach(function(q){var s=el('span','');s.innerHTML=Z.sym(q[0]);s.appendChild(el('b','','= '+q[1]));c.appendChild(s);});if(x.a==='formel')x.f.forEach(function(q){if(q.s){var i=el('i');i.innerHTML=Z.sym(q.s);c.appendChild(i);}else c.appendChild(el('b','',q));});if(x.a==='fallen'){c.id='sbod';c.dataset.f=JSON.stringify(x.f);}k.appendChild(c);});z.appendChild(k);
        var A=[];if(e.a==='ziffern')z.appendChild(feld('numeric',e.n+' Ziffern',function(v){fest({ziel:v,nr:h.nr});},e.n));if(e.a==='zeit')z.appendChild(feld('numeric','Uhrzeit, z. B. 0945',function(v){fest({ziel:v,nr:h.nr});},5));if(e.a==='zahl')z.appendChild(feld('numeric','Ergebnis',function(v){fest({ziel:v,nr:h.nr});},5));if(e.a==='wort')z.appendChild(feld('text',e.n+' Buchstaben',function(v){fest({ziel:v,nr:h.nr});},e.n));
        if(e.a==='wahl'){var w=el('div','reihe');e.o.forEach(function(o){var b=el('button','',o);b.onclick=function(){fest({ziel:o,nr:h.nr});};w.appendChild(b);});z.appendChild(w);}
        if(e.a==='pfeile'){var q=el('div','pfeile');[['h','▲','oben'],['l','◀','links'],['t','▼','unten'],['r','▶','rechts']].forEach(function(o){var b=el('button',o[0],o[1]);b.setAttribute('aria-label',o[2]);b.onclick=function(){fest({was:'schritt',ziel:o[0],nr:h.nr});};q.appendChild(b);});z.appendChild(q);}
        if(e.a==='hebel'){var b=el('button','buzz','ZIEHEN');b.id='szug';b.onpointerdown=function(ev){ev.preventDefault();fest({was:'zug',nr:h.nr});};z.appendChild(b);}
        z.appendChild(el('p','smeld'));z.appendChild(el('div','shin'));A.push(['Hinweis (kostet 1 Minute)',function(){fest({was:'hinweis',nr:h.nr});},1]);return A;},
      fall:function(h,z){z.className='frei';var k=el('div','karten');h.l.slice().reverse().forEach(function(x){k.appendChild(el('div','karte text'+(x.neu?' neu':''),x.x));});z.appendChild(k);z.appendChild(el('p','klein','Verdächtige zum Durchstreichen antippen:'));var w=el('div','reihe drei');h.leute.forEach(function(x){var b=el('button',x.x||weg[x.n]?'weg':'',x.n);b.disabled=x.x;b.onclick=function(){weg[x.n]=!weg[x.n];b.className=weg[x.n]?'weg':'';};w.appendChild(b);});z.appendChild(w);return[[h.b,function(){fest({was:h.ok?'zurueck':''});}]];},
      anklage:function(h,z){h.l.forEach(function(x){var b=el('button',x.x||weg[x.n]?'weg':'',x.n);b.disabled=x.x;b.onclick=function(){fest({ziel:String(x.i)});};z.appendChild(b);});}
    };
    function feld(mode,ph,fn,n){var f=el('form','feld'),i=el('input'),b=el('button','kn','OK');i.type='text';i.inputMode=mode;i.placeholder=ph;i.autocomplete='off';i.setAttribute('autocorrect','off');i.setAttribute('aria-label',ph);if(n)i.maxLength=n;i.value=eing;i.oninput=function(){eing=i.value;};f.onsubmit=function(e){e.preventDefault();var v=i.value.trim();if(!v)return;fn(v);i.value=eing='';};f.appendChild(i);f.appendChild(b);return f;}
    this.mal=function(m,neu){var h=m.ich.hd,o=m.offen,W=$('wolf');W.className='v an szene '+o.spiel;$('wrolle').style.display='none';$('wph').textContent=TITEL[o.spiel]+(m.ich.punkte!==undefined&&m.phase!=='ende'?' · '+m.ich.punkte+' Punkte':'');
      if(h.k==='fall'&&m.phase==='ermitteln'&&wfall!==h.t+h.leute.map(function(x){return x.n;}).join()){wfall=h.t+h.leute.map(function(x){return x.n;}).join();weg={};}
      var key=JSON.stringify([m.phase,o.nr,o.wdh,h],function(k,v){return['m','mn','h','mehr','pos','stufe','gez','fertig','ok'].indexOf(k)>=0?undefined:v;});
      if(key!==alt){alt=key;uhren.forEach(clearTimeout);uhren=[];if(h.k!=='raum'||h.nr!==letzt)eing='';letzt=h.k==='raum'?h.nr:-1;var z=$('wz'),y=z.scrollTop;z.innerHTML='';z.className='';$('wt2').textContent=tx(h.t);$('wp2').textContent=tx(h.u);$('wp2').style.display=h.u?'':'none';var A=K[h.k](h,z,m)||[];
        if(m.phase==='ende'&&h.k!=='rang')A=H.schluss();H.wakt(A);z.scrollTop=neu?0:y;}
      if(h.k==='raum'){var q=$('wz').querySelector('.smeld');q.textContent=h.m||'';if(h.m&&h.mn!==this.mn){this.mn=h.mn;H.falsch(q);}$('wz').querySelector('.shin').textContent=(h.h||[]).join('\n');$('wa').style.display=h.mehr?'':'none';var bo=$('sbod');if(bo){bo.innerHTML='';h.l.forEach(function(x){bo.appendChild(boden(x));});}var zg=$('szug');if(zg){zg.disabled=h.e.gez;zg.textContent=h.e.gez?'Warte …':h.e.stufe+' von 3 · ZIEHEN';}}else $('wa').style.display='';
      if(h.k==='fall'){var kb=$('wa').querySelector('button');if(kb){kb.textContent=h.ok?'Doch noch warten':h.b;kb.className='kn'+(h.ok?' leer':'');kb.onclick=function(){fest({was:h.ok?'zurueck':''});};}}};
    function boden(x){var g=el('div','bod');for(var i=0;i<36;i++){var e=el('i',x.f.indexOf(i)>=0?'fal':'');if(i===x.pos)e.appendChild(el('u'));else if(i===5)e.innerHTML=Z.sym('schluessel');g.appendChild(e);}return g;}
    this.weg=function(){alt='';uhren.forEach(clearTimeout);uhren=[];};
  };
})(window);
