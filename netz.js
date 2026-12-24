// Verbindung: PeerJS vermittelt nur, Karten und Bild laufen direkt zwischen Handy und Tisch
(function(root){
  var q=new URLSearchParams(location.search),opt={debug:1};if(q.get('peer')){var h=q.get('peer').split(':');opt.host=h[0];opt.port=+h[1];opt.path='/';opt.secure=false;opt.config={iceServers:[]};}
  root.Netz={opt:opt,tisch:function(c){return'maumau-bali-tisch-'+c.toLowerCase();},lang:function(){return Array.from(crypto.getRandomValues(new Uint32Array(3)),function(x){return x.toString(36);}).join('');},code:function(){var r=new Uint32Array(1);crypto.getRandomValues(r);return''+(100+r[0]%900);}};
})(window);
