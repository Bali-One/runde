// Zeichnet die Bühne der neueren Spiele am Fernseher. H: Helfer der Tisch-Seite (nm, ton, klack, konfetti, sitze)
(function(root){
  var Z=root.Zeichen;
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!==undefined&&x!==null)e.textContent=x;return e;}
  function BuehneTV(b,H){var alt='',lauf=[],self=this;
    var tx=function(t){return String(t||'').replace(/§([^§]+)§/g,function(_,i){return H.nm(i);});};
    function liste(l,f){var u=el('div','li'+(l.length>6?' eng':''));l.forEach(function(x,i){var p=el('p');p.appendChild(el('span','',(f?i+1+'. ':'')+H.nm(x.id)));p.appendChild(el('span','',x.x!==undefined?x.x:x.z));u.appendChild(p);});return u;}
    function signal(s){var d=el('div','sig');if(!s){d.className='sig leer';return d;}if(s.c)d.style.background=s.c;if(s.b)d.appendChild(el('div','em',s.b));if(s.x){var x=el(s.b?'small':'div','',s.x);if(s.f)x.style.color=s.f;d.appendChild(x);}return d;}
    var K={
      frage:function(v){b.appendChild(el('div','fr'+(v.f.length>60?' lang':''),v.f));if(!v.o)return;var g=el('div','opt');v.o.forEach(function(o,i){var d=el('div','o'+i+' '+o.s);d.appendChild(el('i','','ABCD'[i]));d.appendChild(el('span','',o.x));g.appendChild(d);});b.appendChild(g);},
      schaetz:function(v){b.appendChild(el('div','fr',v.f));if(v.wert)b.appendChild(el('div','wert',v.wert));if(v.l)b.appendChild(liste(v.l,true));},
      paar:function(v){b.appendChild(el('div','fr',v.f));var p=el('div','paar');[v.a,v.b].forEach(function(o,i){var d=el('div','o'+(i?1:0)+' '+o.s);d.appendChild(el('span','',o.x));d.appendChild(el('b','',o.w||''));d.appendChild(el('p','',o.l.map(H.nm).join(', ')));p.appendChild(d);});b.appendChild(p);},
      reakt:function(v){if(v.l){b.appendChild(liste(v.l,true));return;}if(!v.s){b.appendChild(el('div','fr',v.f));if(v.vor){var s0=signal(v.vor);s0.style.height='400px';b.appendChild(s0);}return;}var d=el('div');b.appendChild(d);d.appendChild(signal(null));v.s.forEach(function(s){lauf.push(setTimeout(function(){d.innerHTML='';d.appendChild(signal(s));H.klack(.25);},s.ab));});},
      grim:function(v){b.appendChild(el('div','fr',tx(v.f)));if(v.b){b.appendChild(el('div','em',v.b));b.appendChild(el('div','fr',v.x));}else b.appendChild(el('div','wert','?'));},
      rang:function(v){b.appendChild(liste(v.l,true));},
      raum:function(v){var l=el('div','lampen');for(var i=0;i<v.n;i++)l.appendChild(el('i',i<v.nr?'an':i===v.nr&&v.d?'jetzt':''));b.appendChild(l);var w=el('div','wand'),d=v.d;b.appendChild(w);
        if(!d){w.innerHTML=v.ende==='gut'?'<svg viewBox="0 0 400 260"><rect width="400" height="260" fill="#ffe9b0"/><circle cx="200" cy="120" r="60" fill="#ffd36b"/><path d="M0 200q200-60 400 0v60H0z" fill="#6f9f5a"/><path d="M60 0h50v260H60z" fill="#8a5432"/><path d="M60 0L110 24v212L60 260z" fill="#5a3220"/></svg>':'<svg viewBox="0 0 400 260"><rect x="130" y="10" width="140" height="240" rx="6" fill="#8a5432"/><path d="M145 25h50v95h-50zM205 25h50v95h-50zM145 135h50v100h-50zM205 135h50v100h-50z" fill="#6b3f24"/><circle cx="252" cy="130" r="8" fill="#ffd36b"/><rect x="120" y="112" width="160" height="22" rx="8" fill="#3a3a44"/><rect x="180" y="104" width="40" height="44" rx="8" fill="#c9a77a"/></svg>';return;}
        if(d.a==='symbole')d.s.forEach(function(s){var e=el('div','sy');e.innerHTML=Z.sym(s);w.appendChild(e);});
        if(d.a==='uhr'){var t='';for(var k=1;k<13;k++){var a=k*Math.PI/6;t+='<text x="'+(200+150*Math.sin(a)).toFixed(0)+'" y="'+(212-150*Math.cos(a)).toFixed(0)+'" text-anchor="middle" font-size="34" font-weight="900" fill="#3b1018">'+k+'</text>';}w.innerHTML='<svg viewBox="0 0 400 400" style="height:100%;width:auto"><circle cx="200" cy="200" r="190" fill="#8a6a3a"/><circle cx="200" cy="200" r="176" fill="#fffaf0"/>'+t+'<circle cx="200" cy="200" r="12" fill="#7a1d32"/><text x="200" y="275" text-anchor="middle" font-size="60" fill="#7a1d32">?</text></svg>';}
        if(d.a==='draht')w.innerHTML=Z.drahtBild(d.d,860,460);
        if(d.a==='formel'){var f=el('div','fo');d.f.forEach(function(x){if(x.s){var e=el('div','sy');e.innerHTML=Z.sym(x.s);f.appendChild(e);}else f.appendChild(el('span','',x));});w.appendChild(f);}
        if(d.a==='boden')w.appendChild(self.boden(d));
        if(d.a==='wort')for(i=0;i<d.n;i++)w.appendChild(el('div','kas',i+1+'.'.slice(1)));
        if(d.a==='hebel')for(i=0;i<3;i++){var h=el('div');h.innerHTML='<svg viewBox="0 0 160 260" style="width:200px;height:auto"><rect x="30" y="180" width="100" height="60" rx="12" fill="#8a6a3a"/><g transform="rotate('+(i<d.stufe?40:-40)+' 80 190)"><rect x="70" y="50" width="20" height="150" rx="10" fill="#c9a77a"/><circle cx="80" cy="46" r="28" fill="'+(i<d.stufe?'#7fbf5a':'#b3202e')+'"/></g></svg>';w.appendChild(h);}
        b.appendChild(el('div','meld',v.m||''));(v.h||[]).slice(-1).forEach(function(x){b.appendChild(el('div','hin','Hinweis: '+x));});},
      fall:function(v){if(v.intro)b.appendChild(el('div','akte',v.u));var g=el('div','leute');v.l.forEach(function(x){var d=el('div',(x.x?'raus ':'')+(x.ta?'ta':''));d.innerHTML=Z.kopf(x.g);d.appendChild(el('b','',x.n));d.appendChild(el('span','',x.b));if(x.w||x.s)d.appendChild(el('em','',x.w||x.s));g.appendChild(d);});b.appendChild(g);}
    };
    this.boden=function(d,fal){var g=el('div','bod');for(var i=0;i<36;i++){var e=el('i',(d.kaputt||[]).indexOf(i)>=0?'kap':(fal||[]).indexOf(i)>=0?'fal':(d.spur||[]).indexOf(i)>=0?'spur':'');if(i===d.pos)e.innerHTML='<svg viewBox="0 0 64 64"><path d="M22 18h20v-6a10 10 0 0 0-20 0z" fill="none" stroke="#3b1018" stroke-width="4"/><rect x="16" y="18" width="32" height="38" rx="6" fill="#3b1018"/><rect x="22" y="24" width="20" height="26" rx="4" fill="#ffd36b"/></svg>';else if(i===5)e.innerHTML=Z.sym('schluessel');g.appendChild(e);}return g;};
    this.titel=function(v,o,sieger){if(v.k==='rang'){var s=sieger||[];return[s.length?s.map(H.nm).join(' und ')+(s.length>1?' gewinnen!':' gewinnt!'):'Niemand hat Punkte','Die meisten Punkte zählen.'];}if(v.k==='fall')return[v.t,v.intro?'Lest die Geschichte. Dann schaut jeder aufs Handy.':v.u];return[tx(v.kopf||v.t),tx(v.u)];};
    this.mal=function(v){var j=JSON.stringify(v,function(k,x){return k==='u'||k==='kopf'?undefined:x;})+(v&&v.intro?v.u:'')+(v&&v.k!=='raum'?v.kopf||'':'');if(j===alt)return;alt=j;lauf.forEach(clearTimeout);lauf=[];b.innerHTML='';b.className=v&&v.intro?'intro':'';if(v&&K[v.k])K[v.k](v);};
    this.weg=function(){alt='';lauf.forEach(clearTimeout);lauf=[];b.innerHTML='';};
  }
  root.BuehneTV=BuehneTV;
})(window);
