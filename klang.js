// Geräusche für den Fernseher, alles im Gerät erzeugt. Stimmen laufen nie hierüber
(function(root){
  var A=null,aus=null,ra=null,zu={},an=0;
  function start(ctx){if(A===ctx||!ctx)return;A=ctx;var k=A.createDynamicsCompressor();k.threshold.value=-20;k.ratio.value=6;aus=A.createGain();aus.gain.value=.85;aus.connect(k);k.connect(A.destination);ra=A.createBuffer(1,A.sampleRate*2,A.sampleRate);var d=ra.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
  function weg(p){if(!A.createStereoPanner)return aus;var n=A.createStereoPanner();n.pan.value=Math.max(-.7,Math.min(.7,p||0));n.connect(aus);return n;}
  function huelle(z,t,an_,v,ab){var g=z.gain;g.setValueAtTime(.0001,t);g.exponentialRampToValueAtTime(Math.max(.0002,v),t+an_);g.exponentialRampToValueAtTime(.0001,t+an_+ab);}
  // Rauschen durch einen Filter: Zischen, Krachen, Rumpeln, Wasser
  function rausch(p,t,typ,f1,f2,q,v,an_,ab){var s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=ra;s.loop=true;f.type=typ;f.Q.value=q;f.frequency.setValueAtTime(f1,t);f.frequency.exponentialRampToValueAtTime(f2,t+an_+ab);huelle(g,t,an_,v,ab);s.connect(f);f.connect(g);g.connect(p);s.start(t,Math.random());s.stop(t+an_+ab+.05);}
  function ton(p,t,typ,f1,f2,v,an_,ab){var o=A.createOscillator(),g=A.createGain();o.type=typ;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+an_+ab);huelle(g,t,an_,v,ab);o.connect(g);g.connect(p);o.start(t);o.stop(t+an_+ab+.05);}
  var R=Math.random;
  var L={
    schwert:function(p,t){var g=1900+R()*1100;[1,1.47,2.09,2.76].forEach(function(m,i){ton(p,t,i%2?'triangle':'square',g*m,g*m*.985,.05/(i+1),.002,.14+R()*.16);});rausch(p,t,'highpass',4200,5200,.6,.13,.001,.05);},
    schild:function(p,t){ton(p,t,'triangle',240+R()*70,110,.24,.002,.11);rausch(p,t,'bandpass',900,500,1.2,.16,.001,.07);},
    bogen:function(p,t){ton(p,t,'triangle',330,120,.1,.002,.07);rausch(p,t+.02,'bandpass',2600,1100,2.200,.12,.02,.17);},
    huf:function(p,t){[0,.09,.2].forEach(function(d){ton(p,t+d,'sine',150+R()*40,70,.16,.002,.05);rausch(p,t+d,'bandpass',700,400,1.500,.06,.001,.04);});},
    stapf:function(p,t){ton(p,t,'sine',78,38,.42,.004,.22);rausch(p,t,'lowpass',420,120,.7,.14,.003,.16);},
    ramme:function(p,t){ton(p,t,'sine',105,46,.4,.002,.19);rausch(p,t,'lowpass',1500,260,.8,.24,.001,.17);rausch(p,t+.05,'bandpass',2100,900,1,.07,.002,.12);},
    faellt:function(p,t){ton(p,t,'sawtooth',210+R()*60,95,.07,.01,.22);rausch(p,t+.12,'lowpass',700,200,.8,.14,.002,.1);},
    pick:function(p,t){ton(p,t,'triangle',1500+R()*500,1300,.07,.001,.09);rausch(p,t,'highpass',3000,3600,.7,.05,.001,.03);},
    hammer:function(p,t){[0,.19,.4].forEach(function(d){ton(p,t+d,'triangle',420,190,.18,.001,.07);rausch(p,t+d,'bandpass',1600,900,1.200,.1,.001,.05);});},
    knall:function(p,t){rausch(p,t,'lowpass',2600,70,.7,.65,.003,.75);ton(p,t,'sine',95,28,.6,.003,.55);},
    stampf:function(p,t){ton(p,t,'sine',92,34,.5,.003,.26);rausch(p,t,'lowpass',620,110,.8,.25,.003,.22);},
    bruch:function(p,t){rausch(p,t,'lowpass',1700,60,.7,.7,.01,1.700);ton(p,t,'sine',62,26,.5,.01,1.200);for(var i=0;i<9;i++){var d=.08+R()*1.100;ton(p,t+d,'triangle',170+R()*260,70,.13,.001,.07);rausch(p,t+d,'bandpass',1300+R()*1400,500,1.500,.12,.001,.08);}},
    einsturz:function(p,t){L.bruch(p,t);L.bruch(p,t+.7);L.bruch(p,t+1.600);rausch(p,t,'lowpass',420,50,.7,.6,.05,3);},
    muh:function(p,t){var o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter(),h=A.createBiquadFilter(),q=A.createGain(),v=A.createOscillator(),w=A.createGain();o.type='sawtooth';o.frequency.setValueAtTime(128,t);o.frequency.linearRampToValueAtTime(176,t+.28);o.frequency.linearRampToValueAtTime(165,t+.9);o.frequency.linearRampToValueAtTime(104,t+1.450);v.frequency.value=6;w.gain.value=3.500;v.connect(w);w.connect(o.frequency);f.type='bandpass';f.Q.value=4;f.frequency.setValueAtTime(250,t);f.frequency.linearRampToValueAtTime(640,t+.42);f.frequency.linearRampToValueAtTime(400,t+1.400);h.type='lowpass';h.frequency.value=950;q.gain.value=.35;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.85,t+.14);g.gain.setValueAtTime(.85,t+1);g.gain.exponentialRampToValueAtTime(.0001,t+1.500);o.connect(f);f.connect(g);o.connect(h);h.connect(q);q.connect(g);g.connect(p);o.start(t);v.start(t);o.stop(t+1.550);v.stop(t+1.550);},
    kuh:function(p,t){L.muh(p,t);rausch(p,t,'bandpass',500,1500,1.500,.16,.4,1.200);},
    rakete:function(p,t){rausch(p,t,'bandpass',420,2300,.9,.5,.3,2.200);ton(p,t,'sawtooth',90,520,.12,.3,2.200);},
    rad:function(p,t){rausch(p,t,'lowpass',330,260,1,.45,.3,5);for(var i=0;i<22;i++)rausch(p,t+i*.25+R()*.12,'highpass',2600+R()*2000,2000,1,.07,.001,.05);},
    drache:function(p,t){for(var i=0;i<8;i++)rausch(p,t+i*.34,'bandpass',750,300,1.300,.2,.07,.2);ton(p,t,'triangle',620,880,.07,.1,.5);},
    bazooka:function(p,t){L.knall(p,t);rausch(p,t+.05,'bandpass',1800,500,1.500,.25,.02,.6);},
    suppe:function(p,t){rausch(p,t,'lowpass',1600,300,1,.4,.02,.5);for(var i=0;i<9;i++)ton(p,t+.25+i*.13+R()*.08,'sine',170+R()*160,380+R()*200,.13,.01,.08);},
    trompete:function(p,t){[[392,0,.16],[392,.2,.1],[392,.34,.1],[523,.48,.75]].forEach(function(n){[1,2,3].forEach(function(m,i){ton(p,t+n[1],'sawtooth',n[0]*m,n[0]*m*1.004,.15/(i+1),.03,n[2]);});});},
    nebelhorn:function(p,t){[82,123].forEach(function(f){ton(p,t,'sawtooth',f,f*.97,.26,.25,1.900);});rausch(p,t,'lowpass',300,180,1,.14,.2,1.900);},
    tauben:function(p,t){for(var i=0;i<16;i++)rausch(p,t+i*.075+R()*.04,'bandpass',1500+R()*700,900,1.500,.13,.01,.045);for(i=0;i<3;i++)ton(p,t+.3+i*.5,'sine',420,350,.1,.06,.25);},
    funken:function(p,t){for(var i=0;i<6;i++)ton(p,t+i*.05,'square',900+R()*1800,500,.05,.001,.04);},
    horn:function(p,t){[196,294].forEach(function(f){ton(p,t,'sawtooth',f*.97,f,.14,.12,1.100);});},
    // Insel
    hack:function(p,t){ton(p,t,'triangle',310+R()*50,120,.26,.001,.08);rausch(p,t,'bandpass',1500,700,1.200,.2,.001,.06);},
    baumfall:function(p,t){for(var i=0;i<6;i++)rausch(p,t+i*.07,'bandpass',1900-i*180,900,3,.12,.001,.05);rausch(p,t+.35,'lowpass',1500,160,.7,.34,.1,.45);},
    busch:function(p,t){rausch(p,t,'bandpass',3200,2100,1,.15,.03,.14);ton(p,t+.07,'sine',620,900,.09,.005,.07);},
    platsch:function(p,t){rausch(p,t,'bandpass',1500,480,.9,.28,.01,.32);ton(p,t+.03,'sine',500,170,.11,.005,.13);},
    schlag:function(p,t){rausch(p,t,'bandpass',900,2600,1.300,.16,.03,.1);},
    au:function(p,t){ton(p,t,'sawtooth',330,150,.12,.01,.17);},
    schatten:function(p,t){ton(p,t,'sawtooth',72+R()*20,49,.2,.1,.8);rausch(p,t,'bandpass',420,160,4,.2,.12,.8);},
    zisch:function(p,t){rausch(p,t,'bandpass',2600,350,1.600,.25,.01,.42);ton(p,t,'sine',420,60,.13,.01,.35);},
    glueck:function(p,t){[523,659,784,1047].forEach(function(f,i){ton(p,t+i*.09,'triangle',f,f,.16,.005,.34);});},
    morgen:function(p,t){[392,494,587,784].forEach(function(f,i){ton(p,t+i*.2,'triangle',f,f,.13,.03,.8);});for(var i=0;i<5;i++)ton(p,t+.9+i*.17,'sine',2300+R()*700,3100,.05,.01,.08);},
    abend:function(p,t){[330,262,220].forEach(function(f,i){ton(p,t+i*.32,'triangle',f,f*.99,.16,.05,1.100);});},
    welle:function(p,t){rausch(p,t,'lowpass',400,1700,.7,.5,.7,1.100);},
    // Neuere Spiele
    tick:function(p,t){ton(p,t,'square',1150,1050,.09,.001,.035);},
    karte:function(p,t){rausch(p,t,'bandpass',2600,1100,1,.3,.002,.07);ton(p,t,'sine',190,120,.16,.001,.05);},
    chip:function(p,t){[0,.05,.09].forEach(function(d){ton(p,t+d,'triangle',2700+R()*700,2400,.12,.001,.05);});},
    klopf:function(p,t){[0,.16].forEach(function(d){ton(p,t+d,'sine',190,110,.45,.001,.08);rausch(p,t+d,'lowpass',900,300,1,.3,.001,.04);});},
    klack:function(p,t){ton(p,t,'triangle',900+R()*500,500,.2,.001,.05);rausch(p,t,'bandpass',1700,900,2,.14,.001,.04);},
    golf:function(p,t){rausch(p,t,'highpass',1500,3200,1,.18,.06,.05);ton(p,t+.08,'triangle',1700,800,.4,.001,.05);rausch(p,t+.08,'bandpass',2300,1200,1,.3,.001,.05);},
    loch:function(p,t){for(var i=0;i<5;i++)ton(p,t+i*.07,'triangle',700-i*70,500-i*60,.24/(1+i*.4),.001,.06);[523,659,784].forEach(function(f,i){ton(p,t+.42+i*.09,'triangle',f,f,.16,.005,.25);});},
    // Katapult
    katapult:function(p,t){rausch(p,t,'bandpass',500,2600,1.200,.35,.03,.22);ton(p,t,'triangle',160,60,.5,.003,.3);for(var i=0;i<6;i++)ton(p,t+.12+i*.055,'triangle',230-i*18,190-i*18,.16/(i+1),.004,.07);},
    schrei:function(p,t){[1,2,3].forEach(function(m,i){var o=A.createOscillator(),g=A.createGain(),v=A.createOscillator(),w=A.createGain();o.type='sawtooth';o.frequency.setValueAtTime(360*m,t);o.frequency.linearRampToValueAtTime(620*m,t+.35);o.frequency.linearRampToValueAtTime(300*m,t+1.700);v.frequency.value=11;w.gain.value=26*m;v.connect(w);w.connect(o.frequency);var f=A.createBiquadFilter();f.type='bandpass';f.frequency.value=[850,1250,2600][i];f.Q.value=4;huelle(g,t,.06,.34/(i+1),1.650);o.connect(f);f.connect(g);g.connect(p);o.start(t);v.start(t);o.stop(t+1.800);v.stop(t+1.800);});},
    uff:function(p,t){ton(p,t,'sawtooth',290+R()*90,120,.16,.01,.2);rausch(p,t,'bandpass',700,400,1.200,.18,.004,.12);},
    quietsch:function(p,t){ton(p,t,'sine',700+R()*300,1500,.16,.01,.09);ton(p,t+.1,'sine',1400,800,.13,.01,.1);},
    boing:function(p,t){for(var i=0;i<7;i++)ton(p,t+i*.06,'triangle',170+(i%2)*110+i*14,220+(i%2)*90,.26/(1+i*.4),.004,.07);},
    matsch:function(p,t){rausch(p,t,'lowpass',1500,220,3,.42,.004,.2);rausch(p,t+.07,'bandpass',900,320,4,.24,.01,.16);},
    klirr:function(p,t){for(var i=0;i<9;i++)ton(p,t+R()*.22,'triangle',2100+R()*3200,1900+R()*1500,.07,.001,.1);rausch(p,t,'highpass',3200,5200,.7,.2,.001,.16);},
    gack:function(p,t){[0,.11,.22].forEach(function(d,i){ton(p,t+d,'square',i===2?980:640,i===2?560:480,.08,.006,i===2?.19:.06);});},
    pups:function(p,t){for(var i=0;i<14;i++)ton(p,t+i*.028+R()*.006,'sawtooth',96+R()*34-i*2,66,.19,.003,.024);rausch(p,t,'lowpass',420,150,2,.2,.01,.42);},
    nies:function(p,t){rausch(p,t,'bandpass',900,1500,1,.12,.2,.05);rausch(p,t+.27,'highpass',1700,900,.8,.42,.004,.25);ton(p,t+.27,'sawtooth',420,190,.14,.004,.2);},
    summ:function(p,t){ton(p,t,'sawtooth',210+R()*40,250,.09,.03,.3);ton(p,t,'sawtooth',228,196,.07,.03,.3);},
    plopp:function(p,t){ton(p,t,'sine',240,900,.3,.004,.07);},
    spuel:function(p,t){rausch(p,t,'bandpass',500,1700,1,.34,.15,.6);rausch(p,t+.7,'bandpass',1500,260,2.500,.3,.05,.8);},
    ueberr:function(p,t){[392,370,349,494].forEach(function(f,i){ton(p,t+i*.09,'square',f,f,.08,.005,i===3?.35:.07);});},
    foto:function(p,t){rausch(p,t,'highpass',2600,3600,1,.22,.001,.03);rausch(p,t+.08,'highpass',2000,2900,1,.2,.001,.05);},
    trommel:function(p,t){for(var i=0;i<26;i++)rausch(p,t+i*.055,'bandpass',360+R()*60,240,1.500,.07+i*.004,.001,.045);},
    tata:function(p,t){[523,523,784].forEach(function(f,i){[1,2].forEach(function(m){ton(p,t+[0,.13,.27][i],'sawtooth',f*m,f*m,.09/m,.01,i===2?.6:.09);});});},
    oje:function(p,t){[311,294,277,247].forEach(function(f,i){ton(p,t+i*.27,'sawtooth',f,i===3?f*.88:f*.985,.13,.03,i===3?.8:.2);});},
    // Werfen
    kissen:function(p,t){rausch(p,t,'lowpass',900,160,.7,.6,.004,.2);ton(p,t,'sine',150,60,.4,.004,.14);rausch(p,t+.08,'bandpass',2600,1500,.8,.1,.05,.35);},
    wumm:function(p,t){ton(p,t,'sine',150,32,1,.002,.55);ton(p,t,'triangle',210,48,.6,.001,.2);rausch(p,t,'lowpass',3200,90,.7,.85,.001,.28);rausch(p,t,'highpass',2400,1500,.7,.35,.001,.035);},
    wusch:function(p,t){rausch(p,t,'bandpass',500,3400,1.300,.5,.3,.09);},
    patsch:function(p,t){rausch(p,t,'bandpass',2600,900,.7,1,.001,.06);rausch(p,t,'highpass',3000,1800,.6,.5,.001,.03);rausch(p,t+.02,'lowpass',1300,280,2,.5,.002,.14);ton(p,t,'sine',420,130,.3,.001,.07);rausch(p,t+.09,'bandpass',900,500,3,.16,.01,.1);},
    troete:function(p,t){var h=.8+R()*.55;[1,2.01,3,4.02].forEach(function(m,i){var o=A.createOscillator(),g=A.createGain(),v=A.createOscillator(),w=A.createGain();o.type=i%2?'square':'sawtooth';o.frequency.setValueAtTime(270*m*h,t);o.frequency.linearRampToValueAtTime(430*m*h,t+.08);o.frequency.setValueAtTime(430*m*h,t+.6);o.frequency.linearRampToValueAtTime(250*m*h,t+.8);v.frequency.value=24;w.gain.value=9*m;v.connect(w);w.connect(o.frequency);huelle(g,t,.02,.2/(i+1),.82);o.connect(g);g.connect(p);o.start(t);v.start(t);o.stop(t+.9);v.stop(t+.9);});rausch(p,t,'bandpass',1400,1800,2,.1,.02,.65);},
    hauch:function(p,t){[523,659,784,988].forEach(function(f,i){ton(p,t+i*.16,'sine',f,f*1.01,.09,.08,.7);});},
    puls:function(p,t){ton(p,t,'sine',78,52,.4,.008,.1);ton(p,t+.13,'sine',68,46,.28,.008,.1);},
    schnueff:function(p,t){[0,.2,.4].forEach(function(d){rausch(p,t+d,'bandpass',900,1900,2,.22,.09,.04);});},
    baeh:function(p,t){[1,2,3].forEach(function(m,i){var o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter(),v=A.createOscillator(),w=A.createGain();o.type='sawtooth';o.frequency.setValueAtTime(190*m,t);o.frequency.linearRampToValueAtTime(120*m,t+.9);v.frequency.value=17;w.gain.value=20*m;v.connect(w);w.connect(o.frequency);f.type='bandpass';f.Q.value=5;f.frequency.setValueAtTime([500,1100,2400][i],t);f.frequency.linearRampToValueAtTime([850,1700,2600][i],t+.4);huelle(g,t,.05,.5/(i+1),.9);o.connect(f);f.connect(g);g.connect(p);o.start(t);v.start(t);o.stop(t+1);v.stop(t+1);});},
    klatsch:function(p,t){rausch(p,t,'bandpass',1900,700,.8,.6,.001,.07);rausch(p,t+.03,'lowpass',900,260,1.500,.28,.002,.12);ton(p,t,'sine',330,120,.2,.001,.06);},
    herz:function(p,t){[659,880].forEach(function(f,i){ton(p,t+i*.09,'sine',f,f*1.02,.18,.01,.22);});},
    kuss:function(p,t){ton(p,t,'sine',620,1500,.2,.03,.09);rausch(p,t+.1,'highpass',2600,4600,1,.26,.002,.05);ton(p,t+.12,'sine',1250,700,.13,.002,.07);},
    zombie:function(p,t){[1,2,3].forEach(function(m,i){var o=A.createOscillator(),g=A.createGain(),f=A.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(74*m,t);o.frequency.linearRampToValueAtTime(104*m,t+.5);o.frequency.linearRampToValueAtTime(62*m,t+1.700);f.type='bandpass';f.Q.value=5;f.frequency.setValueAtTime([420,900,2100][i],t);f.frequency.linearRampToValueAtTime([700,1200,2500][i],t+.6);f.frequency.linearRampToValueAtTime([360,800,2000][i],t+1.700);huelle(g,t,.2,.5/(i+1),1.600);o.connect(f);f.connect(g);g.connect(p);o.start(t);o.stop(t+1.900);});rausch(p,t,'bandpass',500,260,3,.12,.2,1.500);},
    knabber:function(p,t){for(var i=0;i<4;i++)rausch(p,t+i*.12,'bandpass',1500+R()*900,700,2.500,.26,.002,.05);},
    knister:function(p,t){for(var i=0;i<3;i++)rausch(p,t+R()*.5,'highpass',2400+R()*2600,2400,1,.05,.001,.03);}
  };
  // Jedes Geräusch höchstens so oft, dass es bei vielen Kämpfern kein Brei wird
  var PAUSE={schwert:85,schild:110,bogen:100,huf:260,stapf:300,ramme:190,faellt:140,pick:240,knall:110,stampf:130,hack:120,schlag:120,schatten:500,knister:300,busch:150,uff:260,quietsch:140,klirr:110,matsch:110,gack:200,schrei:900,summ:260};
  function spiel(n,x,laut){if(!A||A.state!=='running'||!L[n])return false;var j=performance.now();if(j-(zu[n]||0)<(PAUSE[n]||60))return false;zu[n]=j;an++;var p=weg(x),g=A.createGain();g.gain.value=laut===undefined?1:laut;g.connect(p);L[n](g,A.currentTime+.005);return true;}
  root.Klang={start:start,spiel:spiel,namen:Object.keys(L),get zahl(){return an;},get da(){return!!A;},roh:L,setz:function(c,g,b){A=c;aus=g;ra=b;}};
})(window);
