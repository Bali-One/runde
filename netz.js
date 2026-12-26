// Verbindung: PeerJS vermittelt nur, Karten und Bild laufen direkt zwischen Handy und Tisch
(function(root){
  var q=new URLSearchParams(location.search),opt={debug:1};if(q.get('peer')){var h=q.get('peer').split(':');opt.host=h[0];opt.port=+h[1];opt.path='/';opt.secure=false;opt.config={iceServers:[]};}
  // Ohne diese Erweiterung dreht das Handy sein Bild selbst, bevor es sendet. Manche Fernseher werten die mitgeschickte Drehung nicht aus.
  root.Netz={gerade:function(sdp){return sdp.replace(/a=extmap:[^\r\n]*video-orientation[^\r\n]*\r?\n/g,'');},opt:opt,tisch:function(c){return'maumau-bali-tisch-'+c.toLowerCase();},lang:function(){return Array.from(crypto.getRandomValues(new Uint32Array(3)),function(x){return x.toString(36);}).join('');},code:function(){var r=new Uint32Array(1);crypto.getRandomValues(r);return''+(100+r[0]%900);}};
  // Umweg-Server von Cloudflare für Wohnungen, die keine direkte Verbindung schaffen. Nur der Haupttisch holt einen Zugang
  // und reicht ihn an Handys und andere Fernseher weiter. Ohne Zugang (Tageslimit, Ausfall) bleibt alles wie von PeerJS vorgegeben
  var U='https://puiminvcplnfqfvrcqqt.supabase.co/functions/v1/umweg',naechst=0,D=root.peerjs&&root.peerjs.util.defaultConfig,REST=36e5;
  function gut(i){return!!i&&typeof i.bis==='number'&&i.bis>Date.now()&&i.bis<Date.now()+864e5&&Array.isArray(i.s)&&i.s.length>0&&i.s.length<9;}
  var Netz=root.Netz;Netz.ice=null;
  // Alle Verbindungen lesen ihre Server aus derselben Vorgabe, deshalb reicht es, sie dort auszutauschen
  Netz.setzIce=function(i,still){if(!gut(i)||!D||q.get('peer')||Netz.ice&&Netz.ice.bis>=i.bis)return false;var l=[];i.s.forEach(function(x){if(!x)return;var u=[].concat(x.urls||[]).filter(function(a){return/^(stun|turns?):[a-z0-9.-]+\.cloudflare\.com:\d+/.test(a)&&!/:53(\?|$)/.test(a);});if(!u.length)return;var o={urls:u};if(x.username){o.username=String(x.username);o.credential=String(x.credential);}l.push(o);});
    if(!l.some(function(x){return x.username;}))return false;Netz.ice={s:l,bis:i.bis};D.iceServers=l;if(!still)try{localStorage.setItem('mm_umweg',JSON.stringify(Netz.ice));}catch(e){}return true;};
  try{Netz.setzIce(JSON.parse(localStorage.getItem('mm_umweg')||'null'),true);}catch(e){}
  Netz.holIce=function(){var j=Date.now();if(q.get('peer')||!D||j<naechst||Netz.ice&&Netz.ice.bis-j>REST)return;naechst=j+6e5;try{fetch(U,{method:'POST'}).then(function(r){return r.ok?r.json():null;}).then(function(i){Netz.setzIce(i);}).catch(function(){});}catch(e){}};
})(window);
