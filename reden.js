// Wer würde eher, Zwei Wahrheiten, Sag's anders, Stadt Land Fluss
(function(root){
  const {Basis,L,esc,zuf,misch,tab,kn}=root.Modul;
  const bildk=k=>root.Kacheln?'<div class="kbild">'+Kacheln(k)+'</div>':'';
  // ================= Wer würde eher …? =================
  const EHER=['im Supermarkt das Auto nicht wiederfinden','bei einem Horrorfilm als Erstes aus dem Zimmer rennen','im Lotto gewinnen und den Schein verlieren','eine Woche ohne Handy durchhalten','beim Karaoke das Mikrofon nicht mehr hergeben','ein Haustier mit ins Restaurant schmuggeln','sich in der eigenen Stadt verlaufen','aus Versehen die falsche Hochzeit besuchen','nachts heimlich den Kühlschrank leeren','einen Marathon anmelden und nie hingehen','im Flugzeug mit allen Sitznachbarn Freundschaft schließen','beim Lügen sofort rot werden','eine Verschwörungstheorie erfinden, die alle glauben','bei einer Quizshow die Millionenfrage schaffen','auf einer einsamen Insel überleben','auf einer einsamen Insel nach zwei Stunden aufgeben','ein Tattoo mit Rechtschreibfehler bekommen','im Kino zu laut lachen','den eigenen Geburtstag vergessen','eine Spinne mit der Hand nach draußen tragen','beim Umzug helfen und nur Pizza essen','ein Restaurant eröffnen','berühmt werden','berühmt werden wegen etwas Peinlichem','im Zoo für einen Mitarbeiter gehalten werden','mit einem Navi in den See fahren','eine Rede halten und dabei weinen','beim Mensch ärgere dich nicht das Brett umwerfen','den Wecker fünfmal wegdrücken','mit Socken ins Wasser fallen','einem Fremden aus Versehen die Hand halten','eine Sprachnachricht von zehn Minuten schicken','auf ein Selfie mit einem Promi drei Stunden warten','beim Kochen die Küche unter Wasser setzen','im Winter barfuß den Müll rausbringen','Bürgermeister werden','einen Geist sehen und ihn begrüßen','bei Rot über die Ampel gehen und stolpern','einen Weltrekord in etwas Sinnlosem aufstellen','heimlich ein Superheld sein','das letzte Stück Kuchen nehmen und es abstreiten','im Bus einschlafen und an der Endstation aufwachen','ein Möbelstück ohne Anleitung aufbauen','beim Möbelaufbau Schrauben übrig haben','sich mit einer Ente anfreunden','bei einem Streich als Erstes verraten, wer es war','ein Geheimnis für immer behalten','ein Geheimnis keine fünf Minuten behalten','den Chef aus Versehen „Mama“ nennen','im Urlaub nur im Hotel bleiben','spontan ans andere Ende der Welt fliegen','einen Pinguin adoptieren','mit Pflanzen reden','beim Friseur etwas ganz Verrücktes machen','eine Woche nur Nudeln essen','auf einer Party als Letztes gehen','auf einer Party als Erstes einschlafen','beim Bowling die Nachbarbahn treffen','eine Zeitreise machen und alles durcheinanderbringen','den Schlüssel im Kühlschrank wiederfinden','beim Escape Room den Ausgang als Erstes finden','in einem Film den Bösewicht spielen','bei Regen ohne Schirm tanzen','eine Beschwerde schreiben, die zum Klassiker wird','sich im Spiegel selbst zuwinken','in eine Glastür laufen','ein eigenes Lied schreiben und es allen vorsingen','beim Wandern Abkürzungen nehmen, die länger dauern','sein Passwort „Passwort“ nennen','im Wald einen Bären für einen Hund halten','die Fernbedienung bis aufs Letzte verteidigen','bei einer Wette Senf mit Schokolade essen','aus Versehen einen Trend starten','in der Achterbahn die Augen zulassen'];
  class Eher extends Basis{
    constructor(){super('eher',{intro:4500,frage:25e3,zeigen:9000});this.kurz=['zeigen','intro'];}
    neu(j){this.fr=misch(EHER).slice(0,10);this.nr=0;this.titel={};this.geh('intro',j);}
    weiter(j){if(this.phase==='zeigen'&&this.nr>=this.fr.length)return this.schluss(j);if(this.phase!=='frage'){this.w={};this.nr++;return this.geh('frage',j);}
      const z={};this.da().forEach(x=>{const w=this.w[x.id];if(w)z[w]=(z[w]||0)+1;});const m=Math.max(0,...Object.values(z)),top=Object.keys(z).filter(i=>z[i]===m);this.z=z;this.top=top;this.s.forEach(x=>{x.plus=m>1&&top.includes(this.w[x.id])?1:0;x.pkt+=x.plus;});if(m>1)top.forEach(i=>(this.titel[i]=this.titel[i]||[]).push(this.fr[this.nr-1]));this.geh('zeigen',j);}
    takt(j){if(this.phase==='frage'&&this.alleFertig(this.w)&&j-this.seit>1200)this.fertig=true;}
    macht(x,m){if(this.phase==='frage'&&m.a==='w'&&this.finde(m.i)){this.w[x.id]=m.i;return true;}}
    schilder(){const o={};if(this.phase==='frage')this.s.forEach(x=>{if(this.w[x.id])o[x.id]={m:'fertig'};});return o;}
    fuer(x){return{f:this.fr[this.nr-1],l:this.s.map(y=>[y.id,y.p.name]),w:this.w&&this.w[x.id],plus:x.plus};}
    zeig(){const o={f:this.fr[this.nr-1],nr:this.nr,von:this.fr.length};if(this.phase==='zeigen')o.z=this.s.map(y=>[y.p.name,this.z[y.id]||0,this.s.filter(q=>this.w[q.id]===y.id).map(q=>q.p.name),Object.values(this.z).some(v=>v>1)&&this.top.includes(y.id)]).sort((a,b)=>b[1]-a[1]);if(this.phase==='frage')o.n=Object.keys(this.w).length+' von '+this.da().length;return o;}
    ende(){return{t:this.s.map(x=>[x.p.name,zuf(this.titel[x.id]||[''])]).filter(t=>t[1])};}
  }
  L.eher={def:['<span style="font-size:.72em">Wer würde<br>eher?</span>','Losfragen',2,12,'Wer würde eher?'],E:Eher,
    tv:(b,e)=>b.ph==='intro'?{t:'Wer würde eher …?',p:'Tippt heimlich auf jemanden am Tisch. Wer mit der Mehrheit tippt, bekommt einen Punkt.',h:bildk('eher')}:b.ph==='frage'?{t:'Wer würde eher …',p:'Frage '+b.d.nr+' von '+b.d.von,h:'<div class="gfr">… '+e(b.d.f)+'?</div><div class="unt">'+b.d.n+' haben getippt</div>'}:{t:'Wer würde eher …',p:'… '+e(b.d.f)+'?',ton:'tata',h:'<div class="balk">'+b.d.z.map(z=>'<div class="'+(z[3]?'an':'')+'"><b>'+e(z[0])+'</b><i style="width:'+(z[1]/Math.max(1,...b.d.z.map(q=>q[1]))*100)+'%"></i><em>'+z[1]+'</em><small>'+z[2].map(e).join(', ')+'</small></div>').join('')+'</div>'},
    tvEnde:(b,e)=>({t:'Jetzt wisst ihr Bescheid',p:b.sieger?e(b.sieger)+' kennt euch am besten':'Ihr kennt euch alle gleich gut',h:'<div class="zwei"><div class="spr">'+b.d.t.slice(0,6).map(t=>'<p><b>'+e(t[0])+'</b> würde am ehesten '+e(t[1])+'.</p>').join('')+'</div>'+tab(b.stand)+'</div>'}),
    handy:(m,e)=>m.ph==='intro'?'<h2>Wer würde eher …?</h2><p>Tippe gleich heimlich auf jemanden.</p>':m.ph==='frage'?'<p>Wer würde eher …</p><h2>'+e(m.d.f)+'?</h2><div class="gitter">'+m.d.l.map(x=>kn(e(x[1])+(x[0]===m.ich.id?' (ich)':''),{a:'w',i:x[0]},m.d.w===x[0]?'an':'leer')).join('')+'</div>':'<h2>'+(m.d.plus?'+1 Punkt':'Knapp daneben')+'</h2><p>'+(m.d.plus?'Du hast mit der Mehrheit getippt.':'Die meisten haben anders getippt, oder ihr wart euch nicht einig.')+'</p>'};
  // ================= Zwei Wahrheiten, eine Lüge =================
  const IDEE=['Ich war schon mal in …','Als Kind hatte ich Angst vor …','Ich kann … auswendig','Ich habe einmal … gewonnen','Mein erstes Haustier hieß …','Ich habe noch nie … gegessen','Ich bin schon mal in … eingeschlafen','Mein peinlichster Moment war …'];
  class Luege extends Basis{
    constructor(){super('luege',{schreiben:150e3,raten:35e3,loesen:10e3});this.kurz=['loesen'];}
    neu(j){this.t={};this.geh('schreiben',j);}
    dranN(j){const l=this.reihe.shift();if(!l)return this.schluss(j);this.amZug=l;this.w={};const t=this.t[l];this.karten=misch([0,1,2]);this.geh('raten',j);}
    weiter(j){if(this.phase==='schreiben'){this.reihe=misch(Object.keys(this.t));this.von=this.reihe.length;return this.dranN(j);}if(this.phase==='raten'){let f=0;const lu=this.karten.indexOf(2);this.s.forEach(x=>{x.plus=0;if(x.id===this.amZug||this.w[x.id]===undefined)return;if(this.w[x.id]===lu){x.plus=10;x.pkt+=10;}else f++;});const a=this.finde(this.amZug);a.plus=f*5;a.pkt+=f*5;return this.geh('loesen',j);}this.dranN(j);}
    takt(j){if(j-this.seit<1000)return;if(this.phase==='schreiben'&&this.alleFertig(this.t))this.fertig=true;if(this.phase==='raten'&&this.alleFertig(this.w,this.da().filter(x=>x.id!==this.amZug)))this.fertig=true;}
    macht(x,m){if(this.phase==='schreiben'&&m.a==='t'&&Array.isArray(m.w)&&m.w.length===3){const w=m.w.map(q=>String(q).trim().slice(0,80));if(w.some(q=>q.length<3)){x.f='Bitte alle drei Felder ausfüllen.';return true;}x.f='';this.t[x.id]=w;return true;}if(this.phase==='raten'&&m.a==='w'&&x.id!==this.amZug&&[0,1,2].includes(m.i)){this.w[x.id]=m.i;return true;}}
    schilder(){const o={},f=this.phase==='schreiben'?this.t:this.phase==='raten'?this.w:{};this.s.forEach(x=>{if(f[x.id]!==undefined)o[x.id]={m:'fertig'};});return o;}
    liste(){return this.karten.map(i=>this.t[this.amZug][i]);}
    fuer(x){if(this.phase==='schreiben')return{fertig:!!this.t[x.id],f:x.f||'',idee:IDEE[(x.nr*3)%IDEE.length],id2:IDEE[(x.nr*3+4)%IDEE.length]};return{n:this.name(this.amZug),ich:x.id===this.amZug,l:this.liste(),w:this.w[x.id],plus:x.plus};}
    zeig(){if(this.phase==='schreiben')return{n:Object.keys(this.t).length+' von '+this.da().length};const o={n:this.name(this.amZug),l:this.liste()};if(this.phase==='loesen'){o.lu=this.karten.indexOf(2);o.w=[0,1,2].map(i=>this.s.filter(x=>this.w[x.id]===i).map(x=>x.p.name));}return o;}
  }
  L.luege={def:['Eine<br>Lüge','Losschreiben',2,10,'Zwei Wahrheiten'],E:Luege,
    tv:(b,e)=>b.ph==='schreiben'?{t:'Zwei Wahrheiten, eine Lüge',p:'Schreibt am Handy drei Dinge über euch. Eins davon ist gelogen.',h:'<div class="gfr">'+b.d.n+' sind fertig</div>'}:{t:b.ph==='raten'?'Was ist gelogen?':'Die Lüge ist …',p:e(b.d.n)+' sagt:',ton:b.ph==='raten'?'karte':'tata',h:'<div class="aus3">'+b.d.l.map((t,i)=>'<div class="'+(b.ph==='loesen'?(i===b.d.lu?'falsch':'wahr'):'')+'"><i>'+(i+1)+'</i><span>'+e(t)+'</span>'+(b.ph==='loesen'?'<small>'+(b.d.w[i].length?'getippt: '+b.d.w[i].map(e).join(', '):'')+'</small>':'')+'</div>').join('')+'</div>'},
    handy:(m,e)=>{const d=m.d;if(m.ph==='schreiben')return d.fertig?'<h2>Fertig!</h2><p>Warte auf die anderen. Verrate nichts.</p>':'<h2>Drei Dinge über dich</h2><form data-f=\'{"a":"t"}\'><label>Das stimmt</label><input maxlength="80" placeholder="'+e(d.idee)+'"><label>Das stimmt auch</label><input maxlength="80" placeholder="'+e(d.id2)+'"><label class="rot">Das ist gelogen</label><input maxlength="80" placeholder="Klingt echt, stimmt aber nicht"><p class="feh">'+e(d.f)+'</p><button class="kn">Fertig</button></form>';
      if(m.ph==='raten')return d.ich?'<h2>Du bist dran</h2><p>Die anderen raten gerade. Mach ein unschuldiges Gesicht!</p>':'<h2>Was ist gelogen?</h2>'+d.l.map((t,i)=>kn(e(t),{a:'w',i},'lang '+(d.w===i?'an':'leer'))).join('');return'<h2>'+(d.plus?'+'+d.plus+' Punkte':d.ich?'Alle haben dich durchschaut':'Reingefallen!')+'</h2>';}};
  // ================= Sag's anders =================
  const KARTEN=`Fernseher|Bild,gucken,Programm,Film
Regenschirm|nass,Wetter,aufspannen,Wasser
Zahnbürste|putzen,Mund,Bad,Pasta
Pizza|Italien,Käse,rund,Ofen
Schneemann|Winter,Karotte,kalt,bauen
Fahrrad|Räder,treten,Helm,Kette
Kaffee|trinken,Tasse,müde,Bohne
Flughafen|fliegen,Koffer,Urlaub,Pilot
Elefant|Rüssel,groß,grau,Afrika
Geburtstag|Kuchen,feiern,älter,Geschenk
Kühlschrank|kalt,Essen,Küche,Tür
Feuerwehr|löschen,rot,brennen,Auto
Handy|telefonieren,App,Nachricht,Akku
Fußball|Tor,Ball,spielen,Mannschaft
Weihnachten|Baum,Geschenke,Dezember,Engel
Zahnarzt|bohren,Mund,Schmerzen,Praxis
Schwimmbad|Wasser,Rutsche,Becken,Badehose
Vampir|Blut,Zähne,Nacht,Knoblauch
Brille|sehen,Augen,Nase,Glas
Staubsauger|Dreck,sauber,Teppich,Beutel
Hochzeit|Ring,Braut,heiraten,Kleid
Pinguin|Eis,Vogel,schwarz,watscheln
Achterbahn|Freizeitpark,schnell,Looping,schreien
Toilettenpapier|Klo,Rolle,abwischen,Bad
Friseur|Haare,schneiden,Schere,Frisur
Spiegel|sehen,Gesicht,Glas,Wand
Lagerfeuer|Holz,Stockbrot,heiß,zelten
Schildkröte|langsam,Panzer,alt,Tier
Polizei|Verbrecher,Uniform,Streife,Blaulicht
Popcorn|Kino,Mais,salzig,knallen
Schatz|Pirat,Gold,suchen,Truhe
Wecker|aufstehen,morgens,klingeln,Uhr
Büro|arbeiten,Computer,Chef,Schreibtisch
Schokolade|süß,braun,Tafel,Kakao
Kaktus|Stacheln,Wüste,Pflanze,grün
Zirkus|Clown,Zelt,Manege,Artist
Ampel|rot,grün,Straße,warten
Socken|Füße,Schuhe,Paar,anziehen
Gewitter|Blitz,Donner,Regen,Wolken
Bibliothek|Bücher,leihen,leise,lesen
Müllabfuhr|Tonne,Abfall,Auto,orange
Sonnenbrand|rot,Haut,Creme,Sommer
Dinosaurier|ausgestorben,Knochen,groß,Urzeit
Karneval|verkleiden,Umzug,Kamelle,Februar
Rakete|Weltall,fliegen,Mond,Start
Bauernhof|Kuh,Tiere,Land,Traktor
Kopfhörer|Musik,Ohren,hören,Kabel
Tattoo|Haut,Nadel,Farbe,stechen
Zebra|Streifen,Pferd,Afrika,schwarz
Aufzug|hoch,Knopf,Etage,fahren
Gitarre|Saiten,Musik,spielen,Instrument
Badewanne|baden,Schaum,Wasser,Ente
Nikolaus|Stiefel,Dezember,Rute,Geschenke
Führerschein|Auto,Prüfung,fahren,Karte
Spaghetti|Nudeln,lang,Soße,Italien
Zauberer|Hut,Kaninchen,Trick,Stab
Regenbogen|Farben,Sonne,bunt,Himmel
Krankenhaus|Arzt,krank,Bett,Operation
Camping|Zelt,draußen,schlafen,Urlaub
Hund|bellen,Leine,Haustier,Gassi
Mond|Nacht,rund,Himmel,Astronaut
Quizshow|Fragen,Fernsehen,gewinnen,Kandidat
Lehrer|Schule,Klasse,Unterricht,Noten
Eisbär|weiß,kalt,Nordpol,Fell
Muskelkater|Sport,Schmerzen,Training,Körper
Schnarchen|schlafen,laut,Nacht,Nase
Stau|Auto,Autobahn,warten,stehen
Parfüm|riechen,Duft,Flasche,sprühen
Schach|König,Brett,Dame,Figuren
Fallschirm|springen,Flugzeug,Luft,landen
Ketchup|rot,Tomate,Pommes,Soße
Gespenst|spuken,weiß,Schloss,Angst
Lottogewinn|Geld,Zahlen,reich,Millionen
Luftballon|platzen,Party,Helium,aufblasen
Trampolin|springen,hüpfen,Garten,hoch
Nachbar|nebenan,wohnen,Haus,Zaun
Kaugummi|kauen,Blase,Zähne,kleben
Leuchtturm|Meer,Licht,Schiff,Küste
Ritter|Burg,Schwert,Rüstung,Pferd
Selfie|Foto,Handy,selbst,Kamera
Sauna|heiß,schwitzen,Aufguss,nackt
Taschenlampe|dunkel,Licht,Batterie,leuchten
Krokodil|Zähne,Fluss,grün,Maul
Umzug|Kisten,Wohnung,schleppen,neu
Karaoke|singen,Mikrofon,Lied,Text
Bügeleisen|heiß,Hemd,Falten,Wäsche
Schaukel|Spielplatz,Kinder,hin,sitzen
Vulkan|Lava,Berg,ausbrechen,heiß
Detektiv|Lupe,Fall,suchen,Spuren
Oktoberfest|Bier,München,Dirndl,Zelt
Bumerang|werfen,zurück,Australien,Holz
Matratze|Bett,schlafen,weich,liegen
Rolltreppe|Kaufhaus,hoch,Stufen,fahren
Kugelschreiber|schreiben,Papier,Tinte,Stift
Biene|Honig,stechen,gelb,summen
Wasserhahn|tropfen,Waschbecken,Küche,aufdrehen
Pyjama|schlafen,anziehen,Nacht,Bett
Grill|Fleisch,Wurst,Sommer,Kohle
Meerjungfrau|Fisch,Wasser,Schwanz,Frau
Hängematte|liegen,Baum,schaukeln,entspannen`.split('\n').map(z=>{const[a,b]=z.split('|');return[a,b.split(',')];});
  class Anders extends Basis{
    constructor(){super('anders',{bereit:25e3,reden:60e3,bilanz:9000});this.kurz=['bilanz'];}
    neu(j){this.st=misch(KARTEN);const n=this.s.length;this.reihe=[];for(let r=0;r<(n<5?2:1);r++)this.s.forEach(x=>this.reihe.push(x.id));this.von=this.reihe.length;this.nx(j);}
    nx(j){let i;do i=this.reihe.shift();while(i&&!this.da().some(x=>x.id===i));if(!i)return this.schluss(j);this.amZug=i;this.l=[];this.geh('bereit',j);}
    karte(){if(!this.st.length)this.st=misch(KARTEN);this.kt=this.st.pop();}
    weiter(j){if(this.phase==='bereit'){this.karte();this.wer=false;return this.geh('reden',j);}if(this.phase==='reden')return this.geh('bilanz',j);this.nx(j);}
    macht(x,m,j){if(x.id!==this.amZug)return;if(this.phase==='bereit'&&m.a==='los'){this.fertig=true;return true;}if(this.phase!=='reden')return;const an=this.da().filter(y=>y!==x);if(m.a==='weg'){this.l.push([this.kt[0],0]);this.wer=false;this.karte();return true;}if(m.a==='gut'){if(an.length===1)m.i=an[0].id;else if(!m.i){this.wer=true;return true;}const y=an.find(q=>q.id===m.i);if(!y)return;x.pkt++;y.pkt++;this.l.push([this.kt[0],y.p.name]);this.melde({art:'treffer'});this.wer=false;this.karte();return true;}if(m.a==='doch'){this.wer=false;return true;}}
    schilder(){return this.amZug?{[this.amZug]:{m:'erklärt'}}:{};}
    fuer(x){const d={ich:x.id===this.amZug,dran:x.id===this.amZug,n:this.name(this.amZug)};if(d.ich&&this.phase==='reden'){d.k=this.kt;d.wer=this.wer?this.da().filter(y=>y!==x).map(y=>[y.id,y.p.name]):null;}return d;}
    zeig(){return{n:this.name(this.amZug),l:this.l,nr:this.von-this.reihe.length,von:this.von};}
  }
  L.anders={def:['Sag’s<br>anders','Karten mischen',2,10,'Sag’s anders'],E:Anders,
    tv:(b,e)=>{const g=b.d.l.filter(x=>x[1]);return b.ph==='bereit'?{t:e(b.d.n)+' erklärt',p:'Ohne die verbotenen Wörter. Alle anderen raten laut.',h:'<div class="gfr">Bereit?</div><div class="unt">Runde '+b.d.nr+' von '+b.d.von+'</div>'}:b.ph==='reden'?{t:e(b.d.n)+' erklärt',p:'Ruft einfach rein!',h:'<div class="gzahl">'+g.length+'</div><div class="unt">'+(g.length?'Zuletzt: '+e(g[g.length-1][0]):'erraten')+'</div>'}:{t:g.length+(g.length===1?' Wort':' Wörter')+' erraten',p:'Je ein Punkt für '+e(b.d.n)+' und für alle, die richtig lagen',ton:'tata',h:'<div class="wort">'+b.d.l.map(x=>'<span class="'+(x[1]?'an':'')+'">'+e(x[0])+(x[1]?'<small>'+e(x[1])+'</small>':'')+'</span>').join('')+'</div>'};},
    handy:(m,e)=>{const d=m.d;if(!d.ich)return m.ph==='bilanz'?'<h2>Schau zum Fernseher</h2>':'<h2>'+e(d.n)+' erklärt</h2><p>Hör zu und ruf laut, was es ist.</p>';if(m.ph==='bereit')return'<h2>Du erklärst</h2><p>Du siehst ein Wort und vier, die du nicht sagen darfst. Du hast 60 Sekunden.</p>'+kn('Los!',{a:'los'},'riesig');if(m.ph==='bilanz')return'<h2>Zeit um!</h2>';if(d.wer)return'<h2>Wer hat’s erraten?</h2><div class="gitter">'+d.wer.map(w=>kn(e(w[1]),{a:'gut',i:w[0]})).join('')+'</div>'+kn('Doch nicht',{a:'doch'},'leer');return'<div class="tk"><h2>'+e(d.k[0])+'</h2>'+d.k[1].map(w=>'<p>'+e(w)+'</p>').join('')+'</div>'+kn('Erraten!',{a:'gut'},'riesig')+kn('Überspringen',{a:'weg'},'leer');}};
  // ================= Stadt, Land, Fluss =================
  const SPALTEN=['Stadt','Land','Fluss oder See','Tier','Beruf','Essen','Vorname','Im Haushalt','Film oder Serie','Ausrede','Das nervt','Kleidung'],ABC='ABDEFGHIKLMNOPRSTUVWZ';
  const nor=t=>String(t).toLowerCase().trim().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').replace(/^(der|die|das|ein|eine) /,'').replace(/[^a-z0-9]/g,'');
  // Tippfehler sind egal: fast gleiche Wörter zählen als dasselbe Wort
  const fast=(a,b)=>{if(a===b)return true;if(Math.min(a.length,b.length)<5||Math.abs(a.length-b.length)>1)return false;let i=0,j=0,f=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;}else{if(++f>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++;}}}return f+(a.length-i)+(b.length-j)<=1;};
  class Slf extends Basis{
    constructor(){super('slf',{buchstabe:4200,schreiben:100e3,pruefen:45e3,punkte:9000});this.kurz=['punkte'];}
    neu(j){this.ab=misch([...ABC]);this.nr=0;this.von=4;this.runde(j);}
    runde(j){this.nr++;this.b=this.ab.pop();const f=['Stadt','Land'],r=misch(SPALTEN.slice(2));this.sp=[...f,...r.slice(0,3)];this.a={};this.stopp=null;this.geh('buchstabe',j);}
    weiter(j){if(this.phase==='buchstabe')return this.geh('schreiben',j);if(this.phase==='schreiben'){this.nein={};this.ok2={};return this.geh('pruefen',j);}if(this.phase==='pruefen'){this.werte();return this.geh('punkte',j);}if(this.nr>=this.von)return this.schluss(j);this.runde(j);}
    gilt(x,i){const w=(this.a[x.id]||[])[i]||'',n=nor(w);if(!n||n[0]!==this.b.toLowerCase())return false;const an=this.da().filter(y=>y!==x&&!y.bot).length,v=Object.keys(this.nein).filter(k=>this.nein[k][x.id+'|'+i]).length;return!(an&&v>an/2);}
    werte(){this.p={};this.s.forEach(x=>{this.p[x.id]=this.sp.map((_,i)=>{if(!this.gilt(x,i))return 0;const n=nor(this.a[x.id][i]),an=this.s.filter(y=>y!==x&&this.gilt(y,i));return!an.length?20:an.some(y=>fast(n,nor(this.a[y.id][i])))?5:10;});x.plus=this.p[x.id].reduce((a,b)=>a+b,0);x.pkt+=x.plus;});}
    takt(j){if(this.phase==='pruefen'&&this.alleFertig(this.ok2)&&j-this.seit>1500)this.fertig=true;}
    macht(x,m,j){if(this.phase==='schreiben'){if(m.a==='s'&&Array.isArray(m.w)){this.a[x.id]=this.sp.map((_,i)=>String(m.w[i]||'').trim().slice(0,32));if(m.stopp&&!this.stopp&&this.a[x.id].every(w=>nor(w)[0]===this.b.toLowerCase())){this.stopp=x.id;this.bis=j+10e3;this.seit=j;this.melde({art:'stopp'});return true;}return false;}}
      if(this.phase==='pruefen'){if(m.a==='nein'&&this.finde(m.i)&&m.i!==x.id){const n=this.nein[x.id]=this.nein[x.id]||{},k=m.i+'|'+(+m.n);if(n[k])delete n[k];else n[k]=1;return true;}if(m.a==='ok'){this.ok2[x.id]=1;return true;}}}
    schilder(){const o={};if(this.stopp&&this.phase==='schreiben')o[this.stopp]={m:'Stopp!'};if(this.phase==='pruefen')this.s.forEach(x=>{if(this.ok2[x.id])o[x.id]={m:'fertig'};});return o;}
    fuer(x){const o={b:this.b,sp:this.sp,nr:this.nr,st:this.stopp?this.name(this.stopp):'',plus:x.plus};if(this.phase==='pruefen'){o.l=this.s.filter(y=>y!==x&&this.a[y.id]).map(y=>[y.id,y.p.name,this.a[y.id]]);o.nein=Object.keys(this.nein[x.id]||{});o.ok=!!this.ok2[x.id];}return o;}
    zeig(){const o={b:this.b,sp:this.sp,nr:this.nr,von:this.von,st:this.stopp?this.name(this.stopp):''};if(this.phase==='pruefen'||this.phase==='punkte')o.l=this.s.map(x=>[x.p.name,(this.a[x.id]||this.sp.map(()=>'')).map((w,i)=>[w,this.phase==='punkte'?this.p[x.id][i]:this.gilt(x,i)?1:0]),this.phase==='punkte'?x.plus:null]);return o;}
  }
  L.slf={def:['<span style="font-size:.68em">Stadt Land<br>Fluss</span>','Buchstabe ziehen',2,8,'Stadt Land Fluss'],E:Slf,
    tv:(b,e)=>{const d=b.d;if(b.ph==='buchstabe')return{t:'Stadt, Land, Fluss',p:'Runde '+d.nr+' von '+d.von,ton:'trommel',h:'<div class="buch dreh">'+d.b+'</div>'};if(b.ph==='schreiben')return{t:d.st?e(d.st)+' ist fertig!':'Schreibt los!',p:d.st?'Noch zehn Sekunden':'Wer alles hat, drückt Stopp',h:'<div class="slfk"><div class="buch">'+d.b+'</div><div class="wort">'+d.sp.map(s=>'<span class="an">'+e(s)+'</span>').join('')+'</div></div>'};
      return{t:b.ph==='pruefen'?'Gilt das alles?':'Punkte',p:b.ph==='pruefen'?'Tippt am Handy an, was nicht stimmt. Tippfehler sind egal.':'20 für allein, 10 für einmalig, 5 für doppelt',ton:b.ph==='punkte'?'tata':'',h:'<table class="slft"><tr><th>'+d.b+'</th>'+d.sp.map(s=>'<th>'+e(s)+'</th>').join('')+'</tr>'+d.l.map(z=>'<tr><td><b>'+e(z[0])+'</b>'+(z[2]!==null?'<em>+'+z[2]+'</em>':'')+'</td>'+z[1].map(w=>'<td class="'+(w[1]?'':'aus')+'">'+(e(w[0])||'–')+(z[2]!==null&&w[1]?'<i>'+w[1]+'</i>':'')+'</td>').join('')+'</tr>').join('')+'</table>'};},
    feld:class{constructor(el,tu){this.el=el;this.tu=tu;this.k='';}
      mal(m,chef){const d=m.d,k=m.ph+d.nr;if(k!==this.k){this.k=k;clearInterval(this.iv);if(m.ph==='schreiben'){this.el.innerHTML='<div class="mfe slfh"><h2><b>'+d.b+'</b><span></span></h2>'+d.sp.map((s,i)=>'<label>'+esc(s)+'</label><input maxlength="32" autocomplete="off" autocorrect="off" enterkeyhint="next" data-i="'+i+'">').join('')+'<button class="kn riesig">Stopp!</button></div>';const I=[...this.el.querySelectorAll('input')],b=this.el.querySelector('.kn'),ok=()=>I.every(i=>nor(i.value)[0]===d.b.toLowerCase());let lz='';this.send=s=>{const w=I.map(i=>i.value),j=JSON.stringify(w);if(j===lz&&!s)return;lz=j;this.tu({a:'s',w,stopp:s?1:0});};b.classList.add('zu');I.forEach((i,n)=>{i.oninput=()=>b.classList.toggle('zu',!ok());i.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();(I[n+1]||i).focus();if(!I[n+1])i.blur();}};});b.onclick=()=>{if(ok())this.send(1);};this.iv=setInterval(()=>this.send(),700);}else this.el.innerHTML='<div class="mfe"></div>';this.h='';}
        if(m.ph==='schreiben'){const s=this.el.querySelector('h2 span'),t=d.st?esc(d.st)+' ruft Stopp!':'Alles mit '+d.b;if(s.innerHTML!==t){s.innerHTML=t;if(d.st&&navigator.vibrate)navigator.vibrate([90,50,90]);}if(d.st)this.el.querySelector('.kn').style.display='none';return;}
        const h=m.ph==='buchstabe'?'<h2>Gleich geht’s los</h2><p>Schreib zu jedem Feld ein Wort mit dem Buchstaben.</p>':m.ph==='pruefen'?'<h2>Was stimmt nicht?</h2><p>Tippe falsche Antworten an. Tippfehler sind egal.</p>'+d.l.map(z=>'<div class="slfp"><b>'+esc(z[1])+'</b>'+z[2].map((w,i)=>w?'<button data-a=\''+JSON.stringify({a:'nein',i:z[0],n:i})+'\' class="'+(d.nein.includes(z[0]+'|'+i)?'nein':'')+'"><small>'+esc(d.sp[i])+'</small>'+esc(w)+'</button>':'').join('')+'</div>').join('')+(d.ok?'<p><b>Warte auf die anderen.</b></p>':kn('Passt so',{a:'ok'})):'<h2>+'+(d.plus||0)+' Punkte</h2><p>Du hast jetzt '+m.ich.pkt+'.</p>'+(chef?kn('Weiter',{a:'skip'},'leer'):'');if(h!==this.h){this.h=h;this.el.firstChild.innerHTML=h;}}
      weg(){clearInterval(this.iv);}},handy:()=>''};
  root.Reden={EHER,KARTEN,nor,fast};
})(typeof window!=='undefined'?window:global);
