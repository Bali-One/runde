// Eigene Kartenbilder als SVG
(function(root){
  var P={herz:'M0 9C-9 1-11-3-11-6.500-11-10-8.500-12-6-12-3.500-12-1.200-10.500 0-8 1.200-10.500 3.500-12 6-12 8.500-12 11-10 11-6.500 11-3 9 1 0 9z',karo:'M0-13L9.500 0 0 13-9.500 0z',pik:'M0-13C8-5 11-1 11 3.500 11 7 8.600 9 6 9 4 9 2.200 8 1 6.200 1.200 9 2.500 11.500 4.500 13H-4.500C-2.500 11.500-1.200 9-1 6.200-2.200 8-4 9-6 9-8.600 9-11 7-11 3.500-11-1-8-5 0-13z',kreuz:'M0-13a5.800 5.800 0 0 1 4.700 9.200A5.800 5.800 0 1 1 1.200 5.200C1.300 8.500 2.500 11.300 4.600 13H-4.600C-2.500 11.300-1.300 8.500-1.200 5.200A5.800 5.800 0 1 1-4.700-3.800 5.800 5.800 0 0 1 0-13z'};
  var R='#b3202e',S='#1d2430',G='#d49a34',N={kreuz:'Kreuz',pik:'Pik',herz:'Herz',karo:'Karo'},WN={B:'Bube',D:'Dame',K:'König',A:'Ass'};
  function farbe(f){return f==='herz'||f==='karo'?R:S;}
  function pip(f,x,y,s,um){return'<path transform="translate('+x+' '+y+') scale('+s+(um?' -'+s:'')+')" fill="'+farbe(f)+'" d="'+P[f]+'"/>';}
  var L={2:[[50,36],[50,104,1]],3:[[50,36],[50,70],[50,104,1]],4:[[32,36],[68,36],[32,104,1],[68,104,1]],5:[[32,36],[68,36],[50,70],[32,104,1],[68,104,1]],6:[[32,36],[68,36],[32,70],[68,70],[32,104,1],[68,104,1]],7:[[32,36],[68,36],[50,53],[32,70],[68,70],[32,104,1],[68,104,1]],8:[[32,36],[68,36],[50,53],[32,70],[68,70],[50,87,1],[32,104,1],[68,104,1]],9:[[32,34],[68,34],[32,58],[68,58],[50,70],[32,82,1],[68,82,1],[32,106,1],[68,106,1]],10:[[32,34],[68,34],[50,46],[32,58],[68,58],[32,82,1],[68,82,1],[50,94,1],[32,106,1],[68,106,1]]};
  // Halbfigur, wird gespiegelt: Kopfschmuck unterscheidet Bube, Dame und König
  function bild(f,w){var c=farbe(f),h=f==='herz'||f==='karo'?'#e8b04a':'#7a4a2a',haut='#f3c9a4',t=f==='herz'||f==='karo'?'#1f4e6b':'#7c1f35',k='';
    if(w==='D')k+='<path d="M35 44c-4 12-3 20-6 27h42c-3-7-2-15-6-27a15 17 0 0 0-30 0z" fill="'+h+'"/>';
    k+='<path d="M22 70c2-10 10-14 20-15h16c10 1 18 5 20 15z" fill="'+c+'"/><path d="M41 55l9 15 9-15z" fill="'+(w==='K'?'#fff6e0':G)+'"/><path d="M28 62l6 8M72 62l-6 8" stroke="'+G+'" stroke-width="2.400"/>';
    k+='<path d="M45 48h10v8q-5 5-10 0z" fill="#dda983"/><ellipse cx="50" cy="42" rx="10" ry="11.500" fill="'+haut+'"/>';
    if(w==='K')k+='<path d="M40 43c0 14 4 18 10 18s10-4 10-18c-2 5-5 5-10 5s-8 0-10-5z" fill="'+h+'"/><path d="M45 47.500q5-2.500 10 0" stroke="#fff6e0" stroke-width="1.500" fill="none"/>';
    if(w==='B')k+='<path d="M39.500 40c-3 8-2 12 0 15 2-2 2-8 2-13zM60.500 40c3 8 2 12 0 15-2-2-2-8-2-13z" fill="'+h+'"/><path d="M46 48.500q4 2.500 8 0" stroke="#a5563c" stroke-width="1.400" fill="none"/>';
    if(w==='D')k+='<path d="M39 42c1-9 6-11 11-11s10 2 11 11c-4-2-6-5-11-5s-7 3-11 5z" fill="'+h+'"/><path d="M47 48.500q3 2.200 6 0" stroke="#b3202e" stroke-width="2" fill="none"/>';
    k+='<circle cx="46" cy="42.500" r="1.300" fill="#241a18"/><circle cx="54" cy="42.500" r="1.300" fill="#241a18"/>';
    if(w==='K')k+='<path d="M37 33l-2-13 8 6 7-10 7 10 8-6-2 13z" fill="'+G+'"/><path d="M37 33h26v3.500H37z" fill="'+t+'"/><circle cx="50" cy="16" r="2.300" fill="'+R+'"/><circle cx="35" cy="20" r="1.800" fill="'+R+'"/><circle cx="65" cy="20" r="1.800" fill="'+R+'"/>';
    if(w==='D')k+='<path d="M40 32q10-7 20 0l-2-7-4 3-4-7-4 7-4-3z" fill="'+G+'"/><circle cx="50" cy="20.500" r="2" fill="'+t+'"/>';
    if(w==='B')k+='<path d="M36 35c0-10 8-13 15-13s13 4 13 11c-8-3-18-3-28 2z" fill="'+t+'"/><path d="M61 27c8-3 12-9 11-15-7 2-12 7-13 14z" fill="'+G+'"/>';
    return'<rect x="21" y="17" width="58" height="106" rx="4" fill="#fbeecb" stroke="'+G+'" stroke-width="1.200"/><g>'+k+'</g><g transform="rotate(180 50 70)">'+k+'</g><path d="M21 70h58" stroke="'+G+'" stroke-width="2"/>'+pip(f,30,28,.5)+pip(f,70,112,.5,1);}
  function karte(k){var c=farbe(k.f),m='';if(k.w==='A')m='<circle cx="50" cy="70" r="30" fill="none" stroke="'+G+'" stroke-width="1.200"/><circle cx="50" cy="70" r="33.500" fill="none" stroke="'+G+'" stroke-width=".6" stroke-dasharray="1.500 3"/>'+pip(k.f,50,70,1.75);else if(L[k.w])m=L[k.w].map(function(p){return pip(k.f,p[0],p[1],.72,p[2]);}).join('');else m=bild(k.f,k.w);
    var e='<text x="11.500" y="19" font-size="'+(k.w==='10'?15:18)+'" text-anchor="middle" fill="'+c+'" font-family="Yeseva One,Georgia,serif"'+(k.w==='10'?' letter-spacing="-1.500"':'')+'>'+k.w+'</text>'+pip(k.f,11.5,29,.5);
    return'<svg viewBox="0 0 100 140" role="img" aria-label="'+N[k.f]+' '+(WN[k.w]||k.w)+'"><rect x=".7" y=".7" width="98.600" height="138.600" rx="8" fill="#fffaf0" stroke="#d9ccb0" stroke-width="1.200"/>'+m+e+'<g transform="rotate(180 50 70)">'+e+'</g></svg>';}
  function ruecken(){var s='';for(var y=0;y<8;y++)for(var x=0;x<5;x++)s+='<path d="M'+(18+x*16)+' '+(14+y*16)+'l7 7-7 7-7-7z" fill="none" stroke="#e8b44c" stroke-width=".9" opacity=".75"/><circle cx="'+(18+x*16)+'" cy="'+(21+y*16)+'" r="1.500" fill="#e8b44c"/>';
    return'<svg viewBox="0 0 100 140" aria-hidden="true"><rect x=".7" y=".7" width="98.600" height="138.600" rx="8" fill="#fffaf0" stroke="#d9ccb0" stroke-width="1.200"/><rect x="6" y="6" width="88" height="128" rx="5" fill="#12454a"/>'+s+'<circle cx="50" cy="70" r="17" fill="#12454a" stroke="#e8b44c" stroke-width="1.500"/><path d="M50 57l3.600 9.400 9.400 3.600-9.400 3.600L50 83l-3.600-9.400L37 70l9.400-3.600z" fill="#e8b44c"/></svg>';}
  function symbol(f){return'<svg viewBox="-15 -15 30 30" aria-label="'+N[f]+'"><path fill="'+farbe(f)+'" d="'+P[f]+'"/></svg>';}
  root.Karten={karte:karte,ruecken:ruecken,symbol:symbol,N:N,WN:WN};
})(window);
