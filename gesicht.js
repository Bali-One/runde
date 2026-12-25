// Gesichtserkennung am Handy. Rechnet nur im eigenen Gerät; hinaus gehen Zahlen zur Lage des Kopfes, nie ein Bild
(function(root){
  var ls={g:function(k){try{return localStorage.getItem('mm_'+k);}catch(e){return null;}},s:function(k,v){try{localStorage.setItem('mm_'+k,v);}catch(e){}}};
  function Gesicht(video,raus){this.v=video;this.raus=raus;this.bis=0;this.da=false;this.lade=false;this.letzt=null;this.zeit=0;this.dauer=0;}
  var P=Gesicht.prototype;
  // Ist das Laden beim letzten Mal abgestürzt, lässt dieses Handy es einen Tag lang sein. Alles andere geht auch ohne
  P.laden=function(){if(this.da||this.lade||this.aus)return;if(!root.WebAssembly||!root.Promise){this.aus=true;return;}var f=ls.g('gesicht')||'';if(f&&f!=='ok'&&Date.now()-f<864e5){this.aus=true;return;}this.lade=true;ls.s('gesicht',''+Date.now());
    var ich=this,s=document.createElement('script'),pf=new URL('lib/gesicht/',location.href.split('#')[0]).href,kaputt=function(e){ich.lade=false;ich.aus=true;ich.fehler=String(e&&e.message||e);ls.s('gesicht','ok');};s.src=pf+'face_mesh.js';s.onerror=function(){kaputt('Netz');};
    s.onload=function(){try{var m=ich.m=new root.FaceMesh({locateFile:function(n){return pf+n;}});m.setOptions({maxNumFaces:1,refineLandmarks:false,minDetectionConfidence:.5,minTrackingConfidence:.5});m.onResults(function(r){ich.fund(r);});m.initialize().then(function(){return ich.bereit()?m.send({image:ich.bild()}):null;}).then(function(){ich.lade=false;ich.da=true;ls.s('gesicht','ok');ich.fertig&&ich.fertig();ich.lauf();},kaputt);}catch(e){kaputt(e);}};document.head.appendChild(s);};
  P.bereit=function(){var v=this.v;return v&&v.videoWidth>0&&v.readyState>1&&!v.paused&&!document.hidden;};
  // So lange verfolgen. Danach ruht die Erkennung, das schont den Akku
  P.an=function(ms){this.bis=Math.max(this.bis,Date.now()+Math.min(120000,ms));this.laden();this.lauf();};
  // Der Erkennung immer eine frische Kopie geben: Manche Handys liefern ihr aus dem Videofeld sonst stets dasselbe alte Bild
  P.bild=function(){var v=this.v,s=Math.min(1,360/Math.max(v.videoWidth,v.videoHeight)),w=Math.round(v.videoWidth*s),h=Math.round(v.videoHeight*s),c=this.k||(this.k=document.createElement('canvas'));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}c.getContext('2d').drawImage(v,0,0,w,h);
    // Einzelne Punkte vergleichen. Eine echte Kamera rauscht immer; bleiben alle gleich, steht das Bild im Videofeld
    var p=this.pk||(this.pk=document.createElement('canvas'));if(p.width!==24){p.width=p.height=24;}var x=this.px||(this.px=p.getContext('2d',{willReadFrequently:true}));x.imageSmoothingEnabled=false;x.drawImage(c,0,0,24,24);var d=x.getImageData(0,0,24,24).data,z=0;for(var i=0;i<d.length;i+=4)z=(z*31+d[i]+d[i+1]*7+d[i+2]*13)|0;this.gl=z===this.pz?(this.gl||0)+1:0;this.pz=z;if(this.gl>15){var t=this;setTimeout(function(){t.neu('Bild stand');},0);}return c;};
  // Hängt die Erkennung oder liefert sie immer dieselben Zahlen, neu aufsetzen
  P.neu=function(g){var j=Date.now();if(!this.da||j-(this.nj||0)<8000)return;this.nj=j;this.nz=(this.nz||0)+1;this.grund=g;this.gl=0;var ich=this,alt=this.m;this.lf=(this.lf||0)+1;this.dreht=false;
    if(g==='Bild stand'){var v=this.v,st=v.srcObject;if(st){v.srcObject=null;v.srcObject=st;v.play().catch(function(){});}try{alt.reset();}catch(e){}setTimeout(function(){ich.lauf();},300);return;}
    try{var m=new root.FaceMesh({locateFile:function(n){return new URL('lib/gesicht/',location.href.split('#')[0]).href+n;}});m.setOptions({maxNumFaces:1,refineLandmarks:false,minDetectionConfidence:.5,minTrackingConfidence:.5});m.onResults(function(r){if(ich.m===m)ich.fund(r);});this.da=false;m.initialize().then(function(){ich.m=m;ich.da=true;ich.dreht=false;try{alt.close();}catch(e){}ich.lauf();},function(){ich.da=true;ich.dreht=false;ich.lauf();});}catch(e){this.da=true;}};
  P.wache=function(){if(this.da&&this.dreht&&this.bereit()&&performance.now()-(this.ab||0)>3000)this.neu('haengt');};
  P.stand=function(){var j=performance.now(),n=this.fn||0,r=this.sj?Math.round((n-this.sn)/(j-this.sj)*1000):0;this.sj=j;this.sn=n;return this.aus?'Erkennung aus':!this.da?'Erkennung lädt':Date.now()>this.bis?'Erkennung ruht':'Gesicht '+r+' pro Sekunde'+(this.letzt?'':', keins gefunden')+(this.nz?', '+this.nz+'x neu ('+this.grund+')':'');};
  P.lauf=function(){if(!this.da||this.dreht||Date.now()>this.bis)return;this.dreht=true;var ich=this,lf=this.lf=(this.lf||0)+1,naechst=function(){if(ich.lf!==lf)return;ich.dreht=false;if(Date.now()<ich.bis)setTimeout(function(){ich.lauf();},Math.max(25,85-ich.dauer));};if(!this.bereit()){this.ab=performance.now();setTimeout(naechst,300);return;}var a=this.ab=performance.now();var bi;try{bi=this.bild();}catch(e){bi=this.v;}this.m.send({image:bi}).then(function(){if(ich.lf!==lf)return;ich.dauer=performance.now()-a;ich.fe=0;naechst();},function(){if(ich.lf!==lf)return;if((ich.fe=(ich.fe||0)+1)>4){ich.aus=true;ich.da=false;ich.dreht=false;}else{ich.neu('Fehler');naechst();}});};
  P.fund=function(r){var l=r.multiFaceLandmarks&&r.multiFaceLandmarks[0],W=this.v.videoWidth,H=this.v.videoHeight;if(!l||!W){if(this.letzt){this.letzt=null;this.raus(null,this.alt());}return;}
    // Punkte in Einheiten der Bildbreite: 234 und 454 Schläfen, 10 Stirn, 152 Kinn, 1 Nase, 13 und 14 Lippen
    var q=H/W,p=function(i){return[l[i].x,l[i].y*q,l[i].z];},a=p(234),b=p(454),o=p(10),u=p(152),n=p(1),x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[o[0]-u[0],o[1]-u[1],o[2]-u[2]],R=function(z){return Math.round(z*1e4)/1e4;};
    this.letzt=[(a[0]+b[0])/2,(a[1]+b[1])/2].concat(x,y,[n[0],n[1],Math.abs(l[14].y-l[13].y)*q]).map(R);this.fn=(this.fn||0)+1;this.zeit=Date.now();if(Date.now()<this.bis)this.raus(this.letzt,this.alt());};
  // Wie alt ist das Kamerabild, zu dem die Zahlen gehören? Rechenzeit plus im Schnitt ein halbes Bild
  P.alt=function(){return Math.round(Math.min(900,performance.now()-(this.ab||performance.now())+33));};
  // Kleines Bild nur vom Gesicht, für die Leiste der anderen Handys
  P.foto=function(n){var v=this.v;if(!v||!v.videoWidth)return null;var W=v.videoWidth,H=v.videoHeight,l=this.letzt,g=l?Math.min(W,H,Math.hypot(l[2],l[3],l[4])*W*1.750):Math.min(W,H)*.8,x=l?l[0]*W:W/2,y=l?l[1]*W:H*.42,c=document.createElement('canvas');c.width=c.height=n;var k=c.getContext('2d');k.translate(n,0);k.scale(-1,1);try{k.drawImage(v,Math.max(0,Math.min(W-g,x-g/2)),Math.max(0,Math.min(H-g,y-g*.5)),g,g,0,0,n,n);return c.toDataURL('image/jpeg',.72);}catch(e){return null;}};
  root.Gesicht=Gesicht;
})(window);
