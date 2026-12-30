// Runde auf den Startbildschirm legen: eigenes Symbol, ohne Leiste vom Browser. Kein Store nötig
(function(root){
  var n=navigator,frage=null,ios=/iPhone|iPad|iPod/.test(n.userAgent)||n.platform==='MacIntel'&&n.maxTouchPoints>1,mobil=ios||/Android/.test(n.userAgent),neu=function(){};
  function ls(k,v){try{if(v===undefined)return localStorage.getItem('mm_'+k);localStorage.setItem('mm_'+k,v);}catch(e){}return null;}
  // Läuft Runde schon als App?
  function drin(){return n.standalone===true||!!(root.matchMedia&&(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches));}
  root.addEventListener('beforeinstallprompt',function(e){e.preventDefault();frage=e;ls('app','');neu();});
  root.addEventListener('appinstalled',function(){frage=null;ls('app','1');neu();});
  root.RundeApp={
    geht:function(){return!drin()&&(!!frage||mobil&&ls('app')!=='1');},
    wenn:function(f){neu=f;},
    // blatt(titel,text,knoepfe), sichern: Knopf zum Sichern des Kontos, wenn es etwas zu verlieren gibt
    auf:function(blatt,sichern){
      if(frage){var f=frage;frage=null;f.prompt();f.userChoice.then(function(a){if(a&&a.outcome==='accepted')ls('app','1');neu();}).catch(function(){});return;}
      if(ios)return blatt('Runde als App','Tippe unten auf das Teilen-Zeichen, das Viereck mit dem Pfeil, und dann auf „Zum Home-Bildschirm“.'+(sichern?' Die App fängt mit einem leeren Konto an. Sichere deins vorher, dann holst du es dort zurück.':''),(sichern?[['Mein Konto sichern',sichern]]:[]).concat([['Verstanden',null,sichern?'leer':'']]));
      blatt('Runde als App','Öffne das Menü deines Browsers und tippe auf „Zum Startbildschirm hinzufügen“ oder „App installieren“.',[['Verstanden',null]]);}};
})(window);
