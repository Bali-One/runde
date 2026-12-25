// Zweiter Bildweg für Fernseher: Einzelbilder statt Videos.
// LG und andere Fernseher können offiziell nur ein Video auf einmal zeigen; ab mehreren werden sie schwarz. Bilder kann man beliebig viele malen
(function(root){
  // ---------- Handy: Kamera klein rechnen und schicken ----------
  function Sender(video){this.v=video;this.z={};this.nr=0;this.art=null;}
  Sender.prototype.ziele=function(p,l,ich,an){var t=this;Object.keys(this.z).forEach(function(k){if(l.indexOf(k)<0)t.zu(k);});l.forEach(function(k){if(!t.z[k])t.auf(p,k,ich,an);});this.lauf();};
  Sender.prototype.auf=function(p,k,ich,an){var t=this;if(!p||p.destroyed)return;var c=p.connect(k,{serialization:'raw',reliable:false,metadata:{art:'bild',id:ich}});if(!c)return;this.z[k]=c;var weg=function(){if(t.z[k]!==c)return;t.z[k]=null;setTimeout(function(){if(t.z[k]===null){delete t.z[k];if(an(k,p))t.auf(p,k,ich,an);}},1500);};c.on('close',weg);c.on('error',weg);c.on('open',function(){t.lauf();});setTimeout(function(){if(t.z[k]===c&&!c.open){try{c.close();}catch(e){}weg();}},15000);};
  Sender.prototype.zu=function(k){var c=this.z[k];delete this.z[k];if(c)try{c.close();}catch(e){}};
  Sender.prototype.alleZu=function(){var t=this;Object.keys(this.z).forEach(function(k){t.zu(k);});};
  Sender.prototype.lauf=function(){if(this.an)return;this.an=true;var t=this,f=function(){var o=Object.keys(t.z).map(function(k){return t.z[k];}).filter(Boolean);if(!o.length){t.an=false;return;}var a=performance.now(),dann=function(){setTimeout(f,Math.max(20,82-(performance.now()-a)));};
      o=o.filter(function(c){return c.open&&c.dataChannel&&c.dataChannel.bufferedAmount<24000;});var v=t.v;if(!o.length||!v.videoWidth||v.readyState<2||document.hidden)return dann();
      var s=Math.min(1,440/Math.max(v.videoWidth,v.videoHeight)),w=Math.round(v.videoWidth*s),h=Math.round(v.videoHeight*s),c=t.c||(t.c=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}try{c.getContext('2d').drawImage(v,0,0,w,h);}catch(e){return dann();}
      c.toBlob(function(b){if(!b)return dann();if(!t.art){t.art=b.type==='image/webp'?'image/webp':'image/jpeg';if(b.type!==t.art)return dann();}b.arrayBuffer?b.arrayBuffer().then(raus,dann):new Response(b).arrayBuffer().then(raus,dann);function raus(d){var u=new Uint8Array(d.byteLength+4);new DataView(u.buffer).setUint32(0,++t.nr);u.set(new Uint8Array(d),4);o.forEach(function(x){try{if(x.open)x.send(u.buffer);}catch(e){}});t.kb=d.byteLength/1024;dann();}},t.art||'image/webp',t.art==='image/jpeg'?.5:.45);};f();};
  // ---------- Fernseher: annehmen und malen ----------
  function Empfang(neu){this.neu=neu;this.B={};this.an=false;}
  Empfang.prototype.nimm=function(c,wer){var t=this,letzt=0,offen=false,naechst=null;
    var mal=function(d){offen=true;var fertig=function(b){offen=false;if(b){var i=wer(),e;if(i){e=t.B[i];if(!e){e=t.B[i]=document.createElement('canvas');e.className='cam';e.readyState=4;e.paused=false;e.play=function(){return Promise.resolve();};e.n=0;}var w=b.width,h=b.height,gr=e.width!==w||e.height!==h||!e.videoWidth;if(gr){e.width=w;e.height=h;e.videoWidth=w;e.videoHeight=h;}e.getContext('2d').drawImage(b,0,0);e.n++;e.zeit=Date.now();e.c=c;if(gr||!e.parentNode)t.neu();}if(b.close)b.close();}if(naechst){var q=naechst;naechst=null;mal(q);}};
      var bl=new Blob([new Uint8Array(d,4)]);if(root.createImageBitmap)createImageBitmap(bl).then(fertig,function(){fertig(null);});else{var u=URL.createObjectURL(bl),m=new Image();m.onload=function(){fertig(m);URL.revokeObjectURL(u);};m.onerror=function(){fertig(null);URL.revokeObjectURL(u);};m.src=u;}};
    c.on('data',function(d){if(d&&d.buffer&&d.byteLength!==undefined&&!(d instanceof ArrayBuffer))d=d.buffer.slice(d.byteOffset,d.byteOffset+d.byteLength);if(!(d instanceof ArrayBuffer)||d.byteLength<60||d.byteLength>150000)return;var n=new DataView(d).getUint32(0);if(n<=letzt&&letzt-n<1000)return;letzt=n;if(offen)naechst=d;else mal(d);});
    var weg=function(){var i=wer();setTimeout(function(){var e=i&&t.B[i];if(e&&e.c===c){delete t.B[i];if(e.parentNode)e.remove();t.neu();}},8000);};c.on('close',weg);c.on('error',weg);};
  root.Einzel={Sender:Sender,Empfang:Empfang};
})(window);
