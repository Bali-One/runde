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
    knister:function(p,t){for(var i=0;i<3;i++)rausch(p,t+R()*.5,'highpass',2400+R()*2600,2400,1,.05,.001,.03);}
  };
  // Jedes Geräusch höchstens so oft, dass es bei vielen Kämpfern kein Brei wird
  var PAUSE={schwert:85,schild:110,bogen:100,huf:260,stapf:300,ramme:190,faellt:140,pick:240,knall:110,stampf:130,hack:120,schlag:120,schatten:500,knister:300,busch:150};
  function spiel(n,x,laut){if(!A||A.state!=='running'||!L[n])return false;var j=performance.now();if(j-(zu[n]||0)<(PAUSE[n]||60))return false;zu[n]=j;an++;var p=weg(x),g=A.createGain();g.gain.value=laut===undefined?1:laut;g.connect(p);L[n](g,A.currentTime+.005);return true;}
  root.Klang={start:start,spiel:spiel,namen:Object.keys(L),get zahl(){return an;},get da(){return!!A;},roh:L,setz:function(c,g,b){A=c;aus=g;ra=b;}};
})(window);
