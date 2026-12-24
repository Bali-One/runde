// Gemeinsames Gerüst der neueren Spiele: Ablauf, Anzeige am Fernseher, Bedienung am Handy
(function(root){
  const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),zuf=l=>l[Math.floor(Math.random()*l.length)],misch=l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]];}return l;};
  class Basis{
    constructor(k,zeit){this.k=k;this.zeit=zeit||{};this.phase='aus';this.s=[];this.ok={};this.wahl={};this.bis=0;this.seit=0;this.sieger=null;this.letzt=0;}
    melde(){}dran(){return this.amZug||null;}leben(){return this.s;}stille(){return false;}
    finde(id){return this.s.find(x=>x.id===id)||null;}
    laeuft(){return this.phase!=='aus'&&this.phase!=='ende';}
    da(){return this.s.filter(x=>x.p.bot||x.p.da!==false);}
    name(id){const x=this.finde(id);return x?x.p.name:'';}
    start(pl,j,opt){this.opt=opt||{};this.s=pl.map((p,i)=>({id:p.id,p,nr:i,bot:!!p.bot,lebt:true,rolle:'dorf',pkt:0}));this.sieger=null;this.amZug=null;this.letzt=j;this.neu(j);}
    geh(p,j,ms){this.phase=p;this.seit=j;ms=ms===undefined?this.zeit[p]||0:ms;this.bis=ms?j+ms:0;this.fertig=false;this.melde({art:p});}
    schluss(j){const l=this.s.slice().sort((a,b)=>b.pkt-a.pkt);this.sieger=l.length>1&&l[0].pkt===l[1].pkt?null:l[0]&&l[0].id;l.forEach(x=>{if(x.id===this.sieger&&x.p.siege!==undefined)x.p.siege++;});this.amZug=null;this.geh('ende',j,0);}
    // Ist kein Mensch mehr da, bleibt die Zeit stehen
    uhr(j){if(!this.laeuft())return false;if(!this.s.some(x=>!x.bot&&x.p.da!==false)){if(this.bis)this.bis+=Math.max(0,j-this.letzt);this.seit+=Math.max(0,j-this.letzt);this.letzt=j;return false;}this.letzt=j;const a=this.takt?this.takt(j):false;if(!this.laeuft())return true;if(this.fertig||this.bis&&j>=this.bis){this.weiter(j);return true;}return!!a;}
    alleFertig(o,l){return(l||this.da()).every(x=>o[x.id]!==undefined);}
    offen(){return{schild:this.schilder?this.schilder():{},boese:null,dran:this.dran(),sieger:this.sieger};}
    stand(){return this.s.slice().sort((a,b)=>b.pkt-a.pkt).map(x=>[x.p.name,x.pkt,x.id]);}
    sicht(id,j){const x=this.finde(id),o={t:'modul',k:this.k,ph:this.phase,re:this.bis?Math.max(0,this.bis-(j||this.letzt)):0,ich:{id,pkt:x?x.pkt:0}};if(!x)o.ich.wartet=true;else if(this.phase==='ende'){o.stand=this.stand();o.sieger=this.sieger;o.d=this.ende?this.ende():null;}else{o.d=this.fuer(x)||{};if(this.kurz&&this.kurz.includes(this.phase))o.skip=1;}return o;}
    bild(j){return{ph:this.phase,re:this.bis?Math.max(0,this.bis-(j||this.letzt)):0,ganz:this.bis?this.bis-this.seit:0,stand:this.stand(),sieger:this.sieger?this.name(this.sieger):null,d:this.phase==='ende'?this.ende&&this.ende():this.zeig()};}
    tu(id,m,j){const x=this.finde(id);if(!x||!this.laeuft())return false;if(m.a==='skip'){if(m.chef&&this.kurz&&this.kurz.includes(this.phase)&&j-this.seit>700){this.fertig=true;return true;}return false;}return!!this.macht(x,m,j);}
  }
  const L={};
  // ---------- Fernseher ----------
  class TV{
    constructor(el){this.el=el;this.k=null;el.innerHTML='<div class="mka"></div><div class="mko"><h2></h2><p></p></div><div class="mzt"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="43"/><circle cx="50" cy="50" r="43" class="b" pathLength="100"/></svg><b></b></div><div class="min"></div>';this.$=q=>el.querySelector(q);setInterval(()=>this.uhr(),200);}
    h(q,t){const e=this.$(q);if(e._h!==t){e._h=t;e.innerHTML=t;}}
    uhr(){if(!this.k)return;const z=this.$('.mzt'),r=this.bis?Math.max(0,this.bis-Date.now()):0;z.style.display=this.bis&&this.ganz>9000?'':'none';this.h('.mzt b',''+Math.ceil(r/1000));z.querySelector('.b').style.strokeDashoffset=100-r/this.ganz*100;z.classList.toggle('knapp',r<6000);if(r<5500&&r>0&&this.ganz>9000){const s=Math.ceil(r/1000);if(s!==this.ls){this.ls=s;root.Klang&&Klang.spiel('tick',0,.7);}}}
    zeig(k,b){const m=L[k];if(k!==this.k){this.aus();this.k=k;this.el.className='m-'+k;if(m.buehne){this.bu=new m.buehne(this.$('.mka'));this.bu.an();}}this.bis=b.re?Date.now()+b.re:0;this.ganz=b.ganz||1;const neu=b.ph!==this.ph;this.ph=b.ph;this.el.classList.toggle('schluss',b.ph==='ende');let r;if(b.ph==='ende'){r=m.tvEnde&&m.tvEnde(b,esc)||{t:b.sieger?esc(b.sieger)+' gewinnt!':'Unentschieden!',h:tab(b.stand)};}else r=m.tv(b,esc,neu)||{};this.h('.mko h2',r.t||'');this.h('.mko p',r.p||'');this.$('.mko').classList.toggle('lang',(r.t||'').length>24);this.h('.min',r.h||'');if(this.bu)this.bu.zeig(b,neu);if(neu&&root.Klang&&r.ton)Klang.spiel(r.ton,0);this.uhr();}
    aus(){if(this.bu){this.bu.aus();this.bu=null;this.$('.mka').innerHTML='';}this.k=null;this.ph='';['.mko h2','.mko p','.min'].forEach(q=>this.h(q,''));}
  }
  const tab=s=>'<div class="mta">'+s.map((x,i)=>'<p class="'+(i?'':'an')+'"><span>'+esc(x[0])+'</span><b>'+x[1]+'</b></p>').join('')+'</div>';
  // ---------- Handy: jedes Spiel liefert HTML, Knöpfe tragen ihre Nachricht in data-a ----------
  class Handy{
    constructor(el,send){this.el=el;this.send=send;this.k=null;el.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const m=JSON.parse(b.dataset.a);if(navigator.vibrate)navigator.vibrate(18);if(m.t)send(m);else this.tu(m);});el.addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=JSON.parse(f.dataset.f);m.w=[...f.querySelectorAll('input')].map(i=>i.value.trim().slice(0,80));if(document.activeElement)document.activeElement.blur();this.tu(m);});}
    tu(m){m.t='modul';this.send(m,1);}
    weg(){if(!this.k)return;this.fe&&this.fe.weg&&this.fe.weg();this.fe=null;this.k=null;this.el.innerHTML='';this.el._h='';}
    mal(m,chef){const g=L[m.k];if(!g)return;if(this.k!==m.k){this.weg();this.k=m.k;}this.el.className='v an m-'+m.k;const k=m.ph+(m.ich.wartet?'w':'');if(k!==this.ph){this.ph=k;if(navigator.vibrate)navigator.vibrate(m.d&&m.d.dran?[60,40,60]:25);}
      if(g.feld&&!m.ich.wartet&&m.ph!=='ende'){if(!this.fe){this.el.innerHTML='';this.el._h='';this.fe=new g.feld(this.el,x=>this.tu(x));}this.fe.mal(m,chef);return;}if(this.fe){this.fe.weg&&this.fe.weg();this.fe=null;this.el.innerHTML='';this.el._h='';}
      let h;if(m.ich.wartet)h='<h2>Gleich bist du dabei</h2><p>In der nächsten Runde spielst du mit.</p>';else if(m.ph==='ende')h=(g.handyEnde&&g.handyEnde(m,esc)||'<h2>'+(m.sieger===null?'Unentschieden!':m.sieger===m.ich.id?'Gewonnen!':esc(m.stand[0][0])+' gewinnt!')+'</h2>'+tab(m.stand))+(chef?'<button class="kn" data-a=\'{"t":"start"}\'>Noch einmal</button><button class="kn leer" data-a=\'{"t":"lobby"}\'>Anderes Spiel</button>':'');else{h=g.handy(m,esc);if(m.skip&&chef)h+='<button class="kn leer" data-a=\'{"a":"skip"}\'>Weiter</button>';}
      if(this.el._h!==h){this.el._h=h;const st=this.el.scrollTop;this.el.innerHTML='<div class="mfe">'+h+'</div>';this.el.scrollTop=st;}}
  }
  const kn=(t,m,c)=>'<button class="kn '+(c||'')+'" data-a=\''+JSON.stringify(m).replace(/'/g,'&#39;')+'\'>'+t+'</button>';
  root.Modul={Basis,TV,Handy,L,esc,zuf,misch,tab,kn};
})(typeof window!=='undefined'?window:global);
