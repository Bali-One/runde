// Leiste zum Werfen am Handy: erst aussuchen, dann auf ein Gesicht tippen
(function(root){
  var D=Wurf.DING,Z=Wurf.zeichen,esc=function(t){return String(t).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';';});};
  function WurfH(send,ich,blatt){var t=this;this.send=send;this.ich=ich;this.blatt=blatt;this.m=null;this.w='kissen';this.fo={};this.offen=false;
    var k=this.kn=document.createElement('button');k.id='twurf';k.setAttribute('aria-label','Werfen');k.innerHTML=Z('kissen')+'<b></b>';var ton=document.getElementById('ton');ton.insertBefore(k,document.getElementById('tmen'));k.onclick=function(){t.auf(!t.offen);};
    var p=this.p=document.createElement('div');p.id='wpan';p.innerHTML='<div class="wf"></div><div class="wd"></div><div class="wg"></div><p></p>';document.body.appendChild(p);var wd=p.querySelector('.wd');Object.keys(D).forEach(function(a){var b=document.createElement('button');b.dataset.a=a;b.innerHTML=Z(a)+'<span>'+D[a].n+'</span><i>'+D[a].p+'</i>';b.onclick=function(){t.w=a;t.mal();};wd.appendChild(b);});
    p.querySelector('.wg').addEventListener('pointerdown',function(e){var b=e.target.closest('button');if(b){t.start=[e.clientX,b];}});p.querySelector('.wg').addEventListener('click',function(e){var b=e.target.closest('button');if(b)t.wirf(b);});
    var w=this.warn=document.createElement('button');w.id='wwarn';document.body.appendChild(w);w.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();if(t.wn&&t.ws){t.send({t:'wurf',a:'s',n:t.wn});t.ws=0;w.className='an ab';w.querySelector('b').textContent='Abgewehrt!';w.querySelector('small').textContent='';}});
    this.rand=document.createElement('div');this.rand.id='wrand';document.body.appendChild(this.rand);}
  var P=WurfH.prototype;
  P.auf=function(an){this.offen=an;this.p.className=an?'an':'';this.kn.classList.toggle('an',an);this.mal();};
  P.weg=function(){this.m=null;this.auf(false);this.kn.style.display='none';this.warn.className='';this.fo={};};
  P.wirf=function(b){var z=b.dataset.id,m=this.m;if(!m)return;this.send({t:'wurf',a:'w',d:this.w,z:z});b.animate([{transform:'scale(1)'},{transform:'scale(.86)'},{transform:'scale(1)'}],{duration:170});};
  P.hinweis=function(t,ms){var e=this.p.querySelector('p');this.ht=t;e.textContent=t;clearTimeout(this.hz);var ich=this;this.hz=setTimeout(function(){ich.ht='';ich.mal();},ms||2600);};
  P.mal=function(){var m=this.m,ich=this;if(!m)return;this.kn.style.display=m.an?'':'none';if(!m.an&&this.offen)return this.auf(false);this.kn.querySelector('b').textContent=m.test?'Test':m.k;this.kn.classList.toggle('blitz',!!m.f||!!m.n);if(!this.offen)return;
    var frei=m.f>0;[].forEach.call(this.p.querySelectorAll('.wd button'),function(b){var a=b.dataset.a,na=m.n&&!D[a].gut&&!D[a].besuch;b.className=(a===ich.w?'an':'')+(!frei&&!na&&!m.test&&m.k<D[a].p?' arm':'');});
    var f=this.p.querySelector('.wf'),h=m.test===2?'<div><button data-t="ff"'+(frei?' disabled':'')+'>Freifeuer</button><button data-t="rad">Rad drehen</button></div><div><button data-t="hut" data-d="esel">Eselsmütze</button><button data-t="hut" data-d="clown">Clown</button></div>':m.f<0?'<button>Freifeuer starten<small>Du hast gewonnen: 10 Sekunden lang kostet nichts etwas</small></button>':'';if(f._h!==h){f._h=h;f.innerHTML=h;[].forEach.call(f.querySelectorAll('button'),function(b){b.onclick=function(){ich.send({t:'wurf',a:b.dataset.t||'ff',d:b.dataset.d});};});}
    var g=this.p.querySelector('.wg'),l=m.l.filter(function(x){return m.test===2||x.id!==ich.ich;}),gh=l.map(function(x){var fo=ich.fo[x.id];return'<button data-id="'+esc(x.id)+'">'+(fo?'<img alt="" src="'+fo+'">':'<u>'+esc((x.n||'?').charAt(0).toUpperCase())+'</u>')+'<span>'+(x.id===ich.ich?'Ich':esc(x.n))+'</span></button>';}).join('');if(g._h!==gh){g._h=gh;g.innerHTML=gh||'<em>Noch niemand sonst am Tisch</em>';}g.classList.toggle('viele',l.length>5);
    var nn=m.n&&m.l.filter(function(x){return x.id===m.n.id;})[0];if(!this.ht)this.p.querySelector('p').textContent=frei?'Freifeuer! Tippt auf alle Gesichter':nn?'Macht '+nn.n+' nicht mit? '+m.n.r+' Würfe gratis':D[this.w].n+' ausgesucht. Jetzt auf ein Gesicht tippen.'+(m.z?' ('+m.z+(this.eig?'. Handy schickt '+this.eig:'')+')':'');};
  P.nimm=function(m){var ich=this;
    if(m.t==='wurf'){var vor=this.m;this.m=m;if((m.f<0&&!(vor&&vor.f<0))||(m.n&&!(vor&&vor.n))){if(!this.offen)this.auf(true);if(navigator.vibrate)navigator.vibrate([40,60,40]);}if(m.f>0&&this.w!=='torte'&&!(vor&&vor.f>0))this.w='kissen';this.mal();return true;}
    if(m.t==='gesichter'){Object.keys(m.d).forEach(function(i){if(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(m.d[i]))ich.fo[i]=m.d[i];});this.mal();return true;}
    if(m.t==='wnein'){this.hinweis(m.x);if(navigator.vibrate)navigator.vibrate(70);return true;}
    if(m.t==='ok'){return true;}
    if(m.t==='raddran'){var r=[['Rad drehen',function(){ich.send({t:'wurf',a:'rad'});}]];this.blatt('Du bist Letzter','Dreh am Glücksrad. Was herauskommt, zeigt der Fernseher.',r);if(navigator.vibrate)navigator.vibrate([80,60,80]);return true;}
    if(m.t==='warn'){var w=this.warn,d=D[m.a];if(!d)return true;clearTimeout(this.wz);this.wn=m.n;this.ws=m.ms&&m.s;var gut=d.gut;w.innerHTML='<span class="wi">'+Z(this.ws?'schild':m.a)+'</span><span><b>'+d.n+' von '+esc(m.v)+'!</b><small>'+(this.ws?'Schnell hier tippen, dann fliegt es zurück':gut?'Für dich':m.ms?'Dein Schild lädt noch':'')+'</small></span><i></i>';w.className='an'+(gut?' gut':'')+(this.ws?'':' ohne');
      if(m.ms){var b=w.querySelector('i');b.style.transition='none';b.style.transform='scaleX(1)';void b.offsetWidth;b.style.transition='transform '+m.ms+'ms linear';b.style.transform='scaleX(0)';}if(navigator.vibrate)navigator.vibrate(gut?25:[70,50,70]);if(!gut){this.rand.className='';void this.rand.offsetWidth;this.rand.className='an';}this.wz=setTimeout(function(){w.className='';ich.wn=0;ich.ws=0;},m.ms?m.ms+150:1900);return true;}
    return false;};
  root.WurfH=WurfH;
})(window);
