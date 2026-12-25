// Mau-Mau: reine Spielregeln, ohne Anzeige. Läuft nur auf dem Tisch-Gerät (Fernseher).
(function(root){
  var F=['kreuz','pik','herz','karo'],W=['7','8','9','10','B','D','K','A'];
  function mische(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function Spiel(){this.spieler=[];this.phase='lobby';this.stapel=[];this.ablage=[];this.dran=0;this.ziehen=0;this.wunsch=null;this.gezogen=false;this.runde=0;this.melde=function(){};this.sieger=null;}
  Spiel.prototype={
    dazu:function(id,name,bot){var s=this.finde(id);if(s){s.name=name||s.name;s.da=true;return s;}if(this.spieler.length>=(this.max||6))return null;s={id:id,name:name,bot:!!bot,da:true,hand:[],siege:0,mau:false,frist:0,wartet:this.phase==='spiel'};this.spieler.push(s);return s;},
    finde:function(id){for(var i=0;i<this.spieler.length;i++)if(this.spieler[i].id===id)return this.spieler[i];return null;},
    weg:function(id){var i=this.spieler.indexOf(this.finde(id));if(i<0)return;var s=this.spieler[i];this.stapel=mische(this.stapel.concat(s.hand));this.spieler.splice(i,1);if(this.phase!=='spiel')return;
      if(this.aktive().length<2){this.phase='lobby';this.spieler.forEach(function(x){x.hand=[];x.wartet=false;});return;}if(i<this.dran)this.dran--;else if(i===this.dran){this.dran=(this.dran+this.spieler.length-1)%this.spieler.length;this.weiter();}},
    aktive:function(){return this.spieler.filter(function(s){return !s.wartet;});},
    start:function(){if(this.spieler.filter(function(s){return!s.aus;}).length<2)return false;var n=this.spieler.length>4?2:1,d=[],k=0;for(var i=0;i<n;i++)F.forEach(function(f){W.forEach(function(w){d.push({f:f,w:w,n:k++});});});this.stapel=mische(d);this.ablage=[];
      this.spieler.forEach(function(s){s.hand=s.aus?[]:this.stapel.splice(0,5);s.mau=false;s.frist=0;s.wartet=!!s.aus;},this);
      // Startkarte ohne Sonderwirkung
      for(i=0;i<this.stapel.length;i++)if(['7','8','B'].indexOf(this.stapel[i].w)<0)break;this.ablage.push(this.stapel.splice(i,1)[0]);
      this.phase='spiel';this.ziehen=0;this.wunsch=null;this.gezogen=false;this.sieger=null;this.dran=this.runde%this.spieler.length;while(this.spieler[this.dran].wartet)this.dran=(this.dran+1)%this.spieler.length;this.runde++;this.melde({art:'start'});return true;},
    oben:function(){return this.ablage[this.ablage.length-1];},
    passt:function(k){var o=this.oben();if(this.ziehen)return k.w==='7';if(k.w==='B')return o.w!=='B';if(this.wunsch)return k.f===this.wunsch;return k.f===o.f||k.w===o.w;},
    nimm:function(s,n){var g=[];for(var i=0;i<n;i++){if(!this.stapel.length){var o=this.ablage.pop();this.stapel=mische(this.ablage);this.ablage=[o];}if(!this.stapel.length)break;g.push(this.stapel.pop());}s.hand=s.hand.concat(g);if(s.hand.length>1){s.mau=false;s.frist=0;}return g.length;},
    weiter:function(){this.gezogen=false;var n=this.spieler.length;for(var i=0;i<n;i++){this.dran=(this.dran+1)%n;if(!this.spieler[this.dran].wartet&&!this.spieler[this.dran].pause)return;}},
    istDran:function(id){return this.phase==='spiel'&&this.spieler[this.dran]&&this.spieler[this.dran].id===id;},
    lege:function(id,nr,wunsch,jetzt){if(!this.istDran(id))return false;var s=this.finde(id),i=-1;s.hand.forEach(function(k,q){if(k.n===nr)i=q;});if(i<0||!this.passt(s.hand[i]))return false;var k=s.hand[i];if(k.w==='B'&&s.hand.length>1&&F.indexOf(wunsch)<0)return false;
      s.hand.splice(i,1);this.ablage.push(k);this.wunsch=null;this.melde({art:'legen',wer:id,karte:k});
      if(!s.hand.length){this.phase='ende';this.sieger=id;s.siege++;this.melde({art:'sieg',wer:id});return true;}
      if(s.hand.length===1){if(s.mau)this.melde({art:'mau',wer:id});else s.frist=(jetzt===undefined?Date.now():jetzt)+4000;}
      if(k.w==='B'){this.wunsch=wunsch;this.melde({art:'wunsch',wer:id,farbe:wunsch});}
      if(k.w==='7')this.ziehen+=2;this.weiter();if(k.w==='8'){this.melde({art:'aussetzen',wer:this.spieler[this.dran].id});this.weiter();}return true;},
    zieh:function(id){if(!this.istDran(id)||this.gezogen)return false;var s=this.finde(id);if(this.ziehen){var n=this.nimm(s,this.ziehen);this.ziehen=0;this.melde({art:'ziehen',wer:id,n:n,strafe:true});this.weiter();return true;}
      n=this.nimm(s,1);this.gezogen=true;this.melde({art:'ziehen',wer:id,n:n});if(!s.hand.some(this.passt,this))this.weiter();return true;},
    passe:function(id){if(!this.istDran(id)||!this.gezogen)return false;this.weiter();return true;},
    mau:function(id){var s=this.finde(id);if(!s||this.phase!=='spiel')return false;if(s.hand.length===2&&this.istDran(id)&&!s.mau){s.mau=true;return true;}if(s.hand.length===1&&s.frist){s.frist=0;s.mau=true;this.melde({art:'mau',wer:id});return true;}return false;},
    uhr:function(jetzt){var r=false;if(this.phase!=='spiel')return r;this.spieler.forEach(function(s){if(s.frist&&jetzt>s.frist){s.frist=0;var n=this.nimm(s,2);this.melde({art:'vergessen',wer:s.id,n:n});r=true;}},this);return r;},
    // Computerzug: spart Buben auf, wünscht die häufigste Farbe
    bot:function(id,jetzt){if(!this.istDran(id))return;var s=this.finde(id),m=s.hand.filter(this.passt,this),z={};s.hand.forEach(function(k){if(k.w!=='B')z[k.f]=(z[k.f]||0)+1;});var w=F.slice().sort(function(a,b){return(z[b]||0)-(z[a]||0);})[0];
      if(!m.length){if(this.gezogen)this.passe(id);else this.zieh(id);return;}m.sort(function(a,b){return(a.w==='B')-(b.w==='B');});if(s.hand.length===2&&Math.random()<.85)this.mau(id);this.lege(id,m[0].n,w,jetzt);},
    // Was ein einzelner Spieler wissen darf: nur die eigenen Karten
    sicht:function(id,jetzt){var s=this.finde(id),d=this.istDran(id),t=this;return{t:'stand',phase:this.phase,oben:this.oben()||null,wunsch:this.wunsch,ziehen:this.ziehen,sieger:this.sieger,ich:s?{id:id,hand:s.hand.map(function(k){return{f:k.f,w:k.w,n:k.n,ok:d&&t.passt(k)};}),dran:d,gezogen:this.gezogen,mau:s.mau,mauMoeglich:(s.hand.length===2&&d&&!s.mau&&s.hand.some(this.passt,this))||(s.hand.length===1&&s.frist>0),wartet:s.wartet}:null,
      spieler:this.spieler.map(function(x,i){return{id:x.id,name:x.name,n:x.hand.length,dran:t.phase==='spiel'&&i===t.dran,siege:x.siege,da:x.da,bot:x.bot};})};}
  };
  root.MauMau={Spiel:Spiel,F:F,W:W};if(typeof module!=='undefined')module.exports=root.MauMau;
})(typeof window!=='undefined'?window:globalThis);
