// Nächster Abend: Der Gastgeber legt am Ende den nächsten Termin fest, lädt per WhatsApp ein und trägt ihn in den Kalender ein.
// Der Termin selbst steht nur im Link. Erst am Abend meldet das Handy des Gastgebers, welcher Tisch dazu gehört
(function(root){
  // WhatsApp direkt öffnen, ohne Umweg über eine Browserseite. Ist es nicht da, kommt das Teilen-Menü vom Handy
  function whatsapp(t){var weg=false,f=function(){weg=true;};document.addEventListener('visibilitychange',f);root.addEventListener('blur',f);setTimeout(function(){document.removeEventListener('visibilitychange',f);root.removeEventListener('blur',f);if(weg||document.hidden)return;if(navigator.share)navigator.share({text:t}).catch(function(){});else root.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');},1500);location.href='whatsapp://send?text='+encodeURIComponent(t);}
  var TERMIN='https://puiminvcplnfqfvrcqqt.supabase.co/functions/v1/termin',TAG=864e5;
  function lies(){try{var l=JSON.parse(localStorage.getItem('mm_treffen')||'[]');return Array.isArray(l)?l.filter(function(x){return x&&/^[0-9a-f]{48}$/.test(x.s)&&/^[0-9a-f]{24}$/.test(x.t)&&x.z*6e4>Date.now()-TAG;}):[];}catch(e){return[];}}
  function merk(l){try{localStorage.setItem('mm_treffen',JSON.stringify(l.slice(-5)));}catch(e){}}
  function hex(b){return Array.from(new Uint8Array(b),function(x){return('0'+x.toString(16)).slice(-2);}).join('');}
  function tagText(z){var d=new Date(z*6e4);return d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})+', '+d.getHours()+(d.getMinutes()?':'+('0'+d.getMinutes()).slice(-2):'')+'\u00a0Uhr';}
  function feld(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
  var N={text:tagText,kalender:function(z,t){return TERMIN+'?z='+z+'&t='+t;},link:function(z,t){return new URL('termin.html',location.href.split(/[?#]/)[0]).href+'#'+z+'.'+t;},
    offen:function(){return lies().filter(function(x){return x.z*6e4>Date.now()+36e5*3;})[0]||null;},
    // Blatt zum Festlegen. Steht schon ein Termin, wird derselbe verschoben
    auf:function(h){var alt=N.offen(),g=alt?Promise.resolve(alt):(function(){var s=hex(crypto.getRandomValues(new Uint8Array(24)));return crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)).then(function(b){return{s:s,t:hex(b).slice(0,24)};});})();
      g.then(function(a){h.blatt('Nächster Abend','',[['Per WhatsApp einladen',null],['In meinen Kalender',null,'leer'],['Schließen',null,'leer']]);
        var c=document.getElementById('karte'),b=c.querySelectorAll('.kn'),w=document.createElement('div'),d=alt?new Date(alt.z*6e4):new Date(Date.now()+14*TAG);if(!alt)d.setHours(20,0,0,0);
        w.className='nab';w.innerHTML='<div class="nch"></div><div class="nfe"><input type="date" class="pfeld" aria-label="Tag"><input type="time" class="pfeld" aria-label="Uhrzeit"></div><p class="ntx" role="status"></p>';c.insertBefore(w,b[0]);
        var dt=w.querySelector('[type=date]'),ti=w.querySelector('[type=time]'),tx=w.querySelector('.ntx'),ch=w.querySelector('.nch');dt.value=feld(d);dt.min=feld(new Date());ti.value=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
        [1,2,4].forEach(function(n){var k=document.createElement('button');k.type='button';k.textContent=n===1?'1 Woche':n+' Wochen';k.onclick=function(){dt.value=feld(new Date(Date.now()+7*n*TAG));zeig();};k.dataset.d=feld(new Date(Date.now()+7*n*TAG));ch.appendChild(k);});
        function wann(){var x=new Date(dt.value+'T'+ti.value),z=Math.round(x.getTime()/6e4);return z&&z*6e4>Date.now()&&z*6e4<Date.now()+700*TAG?z:0;}
        function zeig(){var z=wann();tx.textContent=z?tagText(z):'Bitte einen Termin wählen, der noch kommt.';b[0].disabled=b[1].disabled=!z;[].forEach.call(ch.children,function(k){k.className=k.dataset.d===dt.value?'an':'';});}
        function fest(){var z=wann();if(!z)return 0;merk(lies().filter(function(x){return x.t!==a.t;}).concat([{s:a.s,t:a.t,z:z}]));return z;}
        dt.oninput=ti.oninput=dt.onchange=ti.onchange=zeig;zeig();
        b[0].onclick=function(){var z=fest();if(z)whatsapp('Nächster Runde-Abend: '+tagText(z)+'. Hier in den Kalender eintragen, und am Abend geht es über denselben Link an den Tisch:\n'+N.link(z,a.t));};
        b[1].onclick=function(){var z=fest();if(z)root.open(N.kalender(z,a.t),'_blank');};});},
    // Am Abend selbst: Tisch zur Einladung melden, solange der Gastgeber dran sitzt
    melde:function(code,ort,ruf){if(!/^\d{3}$/.test(code))return;var j=Date.now();lies().forEach(function(x){var a=x.z*6e4;if(j>a-3*36e5&&j<a+8*36e5)ruf('runde_treffen_an',{s:x.s,c:code,o:/^[A-Za-z0-9]{0,8}$/.test(ort)?ort:''}).catch(function(){});});}};
  root.Naechster=N;
})(window);
