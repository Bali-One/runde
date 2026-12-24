// Verbindung: PeerJS vermittelt nur, Karten und Bild laufen direkt zwischen Handy und Tisch
(function(root){
  var q=new URLSearchParams(location.search),opt={debug:1};if(q.get('peer')){var h=q.get('peer').split(':');opt.host=h[0];opt.port=+h[1];opt.path='/';opt.secure=false;opt.config={iceServers:[]};}
  root.Netz={opt:opt,tisch:function(c){return'maumau-bali-tisch-'+c.toLowerCase();},code:function(){var a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',s='',r=new Uint32Array(5);crypto.getRandomValues(r);for(var i=0;i<5;i++)s+=a[r[i]%a.length];return s;}};
})(window);
