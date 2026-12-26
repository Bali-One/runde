// Merker: Schreibt den ganzen Stand eines laufenden Spiels auf, damit ein anderer Fernseher genau dort weitermachen kann.
// Funktionen bleiben, wo sie sind. Plätze werden nur mit ihrer Kennung notiert. Zeitpunkte rechnet auf() auf die Uhr des neuen Geräts um
(function(root){
  var Merker={
    // wurzel: Spiel, plaetze: G.spieler, huelle: Dabei.huelle
    ein:function(wurzel,plaetze){var l=[],nr=new Map(),fremd={};
      function w(x){if(x===undefined)return{u:1};if(typeof x==='number')return isFinite(x)?x:{z:String(x)};if(x===null||typeof x==='string'||typeof x==='boolean')return x;if(typeof x!=='object')return{u:1};
        if(nr.has(x))return{r:nr.get(x)};for(var i=0;i<plaetze.length;i++){if(plaetze[i]===x)return{p:x.id};if(plaetze[i]._h===x)return{h:x.id};}
        if(root.Node&&x instanceof root.Node)return{u:1};
        var n=l.length,e={};nr.set(x,n);l.push(e);
        if(Array.isArray(x))e.a=x.map(w);else if(x instanceof Set)e.s=Array.from(x).map(w);else if(x instanceof Map)e.m=Array.from(x).map(function(q){return[w(q[0]),w(q[1])];});else if(ArrayBuffer.isView(x)){e.t=x.constructor.name;e.v=Array.from(x);}
        else{var p=Object.getPrototypeOf(x);if(n&&p&&p!==Object.prototype){var kn=p.constructor.name;if((root.MerkArt||{})[kn]===p.constructor)e.k=kn;else fremd[kn]=1;}e.o={};Object.keys(x).forEach(function(k){if(typeof x[k]!=='function'&&k!=='_h')e.o[k]=w(x[k]);});}
        return{r:n};}
      w(wurzel);var d={j:Date.now(),l:l};if(Object.keys(fremd).length)d.fremd=Object.keys(fremd);return d;},
    // In das Spiel ziel zurückschreiben
    auf:function(ziel,d,plaetze,huelle,jetzt){var um=(jetzt||Date.now())-d.j,f=[],finde=function(i){return plaetze.filter(function(s){return s.id===i;})[0];};
      function r(x){if(typeof x==='number')return x>1.5e12&&Math.abs(x-d.j)<2e8?x+um:x;if(x===null||typeof x!=='object')return x;if(x.u)return undefined;if(x.z)return+x.z;if(x.p!==undefined)return finde(x.p)||{id:x.p,name:'',hand:[]};if(x.h!==undefined){var s=finde(x.h);return s?huelle(s):{id:x.h,name:'',hand:[],da:false};}return bau(x.r);}
      function bau(n){if(f[n])return f[n];var e=d.l[n],o;
        if(e.a){o=f[n]=[];e.a.forEach(function(x){o.push(r(x));});}else if(e.s){o=f[n]=new Set();e.s.forEach(function(x){o.add(r(x));});}else if(e.m){o=f[n]=new Map();e.m.forEach(function(q){o.set(r(q[0]),r(q[1]));});}else if(e.t)o=f[n]=new root[e.t](e.v);
        else{o=f[n]=!n?ziel:e.k&&(root.MerkArt||{})[e.k]?Object.create(root.MerkArt[e.k].prototype):{};if(!n)Object.keys(o).forEach(function(k){if(typeof o[k]!=='function'&&!(k in e.o))delete o[k];});Object.keys(e.o).forEach(function(k){if(k!=='__proto__')o[k]=r(e.o[k]);});}
        return o;}
      return bau(0);}
  };
  root.Merker=Merker;if(typeof module!=='undefined')module.exports=Merker;
})(typeof window!=='undefined'?window:globalThis);
