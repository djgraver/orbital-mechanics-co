/* ---------- modal ---------- */
function modal(html,bind){const m=$('#modal');m.innerHTML=`<div class="mbox" role="dialog" aria-modal="true">${html}</div>`;m.hidden=false;bind&&bind(m);const f=m.querySelector('button.pri,button');f&&f.focus()}
function closeModal(){$('#modal').hidden=true;$('#modal').innerHTML='';dirty()}

/* ---------- art ---------- */
function portrait(p){
 if(!p)return'';
 const sk=`hsl(${p.h},${p.s}%,58%)`,dk=`hsl(${p.h},${p.s}%,36%)`,cl=`hsl(${p.cloth},45%,40%)`;
 const head=['<ellipse cx="100" cy="92" rx="50" ry="56"/>','<rect x="56" y="34" width="88" height="116" rx="40"/>','<ellipse cx="100" cy="98" rx="66" ry="46"/>'][p.shape];
 const ex={1:[100],2:[80,120],3:[70,100,130]}[p.eyes];
 const ant=p.ant===1?`<path d="M85 45 L72 12 M115 45 L128 12" stroke="${dk}" stroke-width="4"/><circle cx="72" cy="12" r="6" fill="#ffd34d"/><circle cx="128" cy="12" r="6" fill="#ffd34d"/>`:p.ant===2?`<path d="M60 70 L28 50 L40 82Z M140 70 L172 50 L160 82Z" fill="${dk}"/>`:'';
 const mouth=['<path d="M82 122 Q100 136 118 122" stroke="#2a1410" stroke-width="4" fill="none"/>','<rect x="84" y="118" width="32" height="8" rx="4" fill="#2a1410"/>','<path d="M80 120 L90 128 L100 120 L110 128 L120 120" stroke="#2a1410" stroke-width="3" fill="none"/>'][p.mouth];
 const eyes=ex.map(x=>`<ellipse cx="${x}" cy="88" rx="10" ry="12" fill="#fff"/><circle cx="${x+2}" cy="90" r="5" fill="#111"/>`).join('');
 let acc='';
 if(p.acc===1)acc=`<rect x="58" y="76" width="84" height="22" rx="10" fill="#6ec3ff" opacity=".55"/>`;
 if(p.acc===2)acc=`<path d="M48 54 Q100 0 152 54 Z" fill="#333"/><rect x="40" y="50" width="120" height="8" rx="4" fill="#222"/>`;
 if(p.acc===3)acc=`<circle cx="50" cy="104" r="6" fill="#ffd34d"/><circle cx="150" cy="104" r="6" fill="#ffd34d"/>`;
 if(p.acc===4)acc=`<path d="M30 220 L36 80 Q100 -20 164 80 L170 220 Z M60 90 Q100 40 140 90 L140 150 Q100 175 60 150Z" fill="#1d1f24" fill-rule="evenodd"/><rect x="62" y="80" width="76" height="16" rx="6" fill="#000"/>`;
 return`<svg viewBox="0 0 200 220" aria-hidden="true"><path d="M30 220 Q36 160 100 154 Q164 160 170 220Z" fill="${cl}"/><rect x="88" y="138" width="24" height="22" fill="${dk}"/>${ant}<g fill="${sk}">${head}</g>${eyes}${mouth}${acc}</svg>`;
}
function portraitStaff(s){return`<svg viewBox="0 0 200 220" aria-hidden="true"><path d="M30 220 Q36 160 100 154 Q164 160 170 220Z" fill="${s.color}"/><rect x="92" y="130" width="16" height="30" fill="${s.skin}"/><circle cx="100" cy="92" r="48" fill="${s.skin}"/><circle cx="82" cy="88" r="6" fill="#111"/><circle cx="118" cy="88" r="6" fill="#111"/><path d="M84 116 Q100 126 116 116" stroke="#2a1410" stroke-width="4" fill="none"/><path d="M52 78 Q100 20 148 78 Q100 58 52 78Z" fill="${s.color}"/></svg>`}
function iconSvg(k){
 const m={
  flare:'<circle cx="100" cy="110" r="40" fill="#ffc845"/><g stroke="#ff7a2f" stroke-width="8">'+[0,45,90,135,180,225,270,315].map(a=>`<line x1="${100+Math.cos(a*Math.PI/180)*52}" y1="${110+Math.sin(a*Math.PI/180)*52}" x2="${100+Math.cos(a*Math.PI/180)*80}" y2="${110+Math.sin(a*Math.PI/180)*80}"/>`).join('')+'</g>',
  crate:'<rect x="44" y="70" width="112" height="90" fill="#a8683a" stroke="#5a3418" stroke-width="6"/><path d="M44 70 L156 160 M156 70 L44 160" stroke="#5a3418" stroke-width="6"/>',
  bug:'<ellipse cx="100" cy="115" rx="34" ry="44" fill="#7bd36a"/><circle cx="100" cy="64" r="20" fill="#5aa84b"/><g stroke="#5aa84b" stroke-width="6">'+[90,115,140].map(y=>`<line x1="66" y1="${y}" x2="36" y2="${y-10}"/><line x1="134" y1="${y}" x2="164" y2="${y-10}"/>`).join('')+'</g>',
  book:'<rect x="50" y="56" width="100" height="120" rx="6" fill="#6ec3ff"/><rect x="62" y="56" width="10" height="120" fill="#2d6f9c"/><rect x="84" y="80" width="50" height="8" fill="#fff"/>',
  eye:'<ellipse cx="100" cy="110" rx="70" ry="38" fill="#fff"/><circle cx="100" cy="110" r="26" fill="#3fb8a9"/><circle cx="100" cy="110" r="12" fill="#111"/>',
  droid:'<rect x="62" y="70" width="76" height="90" rx="12" fill="#9aa7ad"/><circle cx="100" cy="60" r="30" fill="#c9d2d6"/><circle cx="100" cy="58" r="10" fill="#ff5a74"/><rect x="70" y="160" width="18" height="24" fill="#5c676c"/><rect x="112" y="160" width="18" height="24" fill="#5c676c"/>',
  comm:'<rect x="60" y="50" width="80" height="130" rx="10" fill="#334"/><rect x="70" y="64" width="60" height="70" fill="#6ec3ff"/>'
 };
 return`<svg viewBox="0 0 200 220" aria-hidden="true">${m[k]||m.comm}</svg>`;
}
/* ship shapes in local coords (nose +u) */
function shipShape(cls,hue,lit){
 const L=lit?62:44,c=`hsl(${hue},55%,${L}%)`,c2=`hsl(${hue},45%,${L-14}%)`,gl=lit?'#9be7ff':'#3a6b80',en=lit?'#ffb067':'#6b4a34';
 const S_={
  skiff:`<path d="M48 0 L-20 -16 L-34 -9 L-34 9 L-20 16Z" fill="${c}"/><path d="M4 -10 L-24 -40 L-34 -36 L-18 -8Z M4 10 L-24 40 L-34 36 L-18 8Z" fill="${c2}"/><ellipse cx="16" cy="0" rx="12" ry="6" fill="${gl}"/><rect x="-40" y="-6" width="7" height="12" fill="${en}"/>`,
  shuttle:`<rect x="-44" y="-20" width="84" height="40" rx="16" fill="${c}"/><path d="M-6 -20 L-24 -46 L-38 -46 L-32 -20Z M-6 20 L-24 46 L-38 46 L-32 20Z" fill="${c2}"/><rect x="18" y="-12" width="18" height="24" rx="6" fill="${gl}"/><rect x="-52" y="-14" width="9" height="10" fill="${en}"/><rect x="-52" y="4" width="9" height="10" fill="${en}"/>`,
  courier:`<path d="M70 0 L22 -13 L-44 -15 L-50 0 L-44 15 L22 13Z" fill="${c}"/><rect x="-62" y="-32" width="40" height="13" rx="5" fill="${c2}"/><rect x="-62" y="19" width="40" height="13" rx="5" fill="${c2}"/><path d="M-30 -15 L-36 -20 M-30 15 L-36 20" stroke="${c2}" stroke-width="5"/><ellipse cx="34" cy="0" rx="14" ry="6" fill="${gl}"/><rect x="-68" y="-30" width="7" height="9" fill="${en}"/><rect x="-68" y="21" width="7" height="9" fill="${en}"/>`,
  yacht:`<path d="M80 0 C46 -30 -44 -30 -66 -8 L-66 8 C-44 30 46 30 80 0Z" fill="${c}"/><path d="M-30 -24 L-58 -48 L-66 -40 L-50 -20Z M-30 24 L-58 48 L-66 40 L-50 20Z" fill="${c2}"/><path d="M50 0 C34 -12 4 -12 -6 0 C4 12 34 12 50 0Z" fill="${gl}"/><rect x="-74" y="-7" width="9" height="14" fill="${en}"/>`,
  freighter:`<rect x="-80" y="-30" width="118" height="60" rx="6" fill="${c2}"/>${[0,1,2,3].map(i=>[0,1].map(k=>`<rect x="${-76+i*28}" y="${-26+k*27}" width="24" height="23" fill="hsl(${(hue+i*40+k*90)%360},40%,${lit?52:36}%)"/>`).join('')).join('')}<rect x="38" y="-16" width="30" height="32" rx="6" fill="${c}"/><rect x="52" y="-9" width="12" height="18" fill="${gl}"/><rect x="-90" y="-22" width="10" height="16" fill="${en}"/><rect x="-90" y="6" width="10" height="16" fill="${en}"/>`,
  corvette:`<path d="M88 0 L34 -22 L-56 -40 L-66 -22 L-66 22 L-56 40 L34 22Z" fill="${c}"/><path d="M34 -22 L-56 -40 L-40 -14 L30 -8Z M34 22 L-56 40 L-40 14 L30 8Z" fill="${c2}"/><circle cx="0" cy="-16" r="7" fill="${c2}"/><circle cx="0" cy="16" r="7" fill="${c2}"/><path d="M40 0 L20 -7 L20 7Z" fill="${gl}"/><rect x="-74" y="-16" width="9" height="12" fill="${en}"/><rect x="-74" y="4" width="9" height="12" fill="${en}"/>`
 ,barge:`<rect x="-74" y="-34" width="120" height="68" rx="8" fill="${c2}"/><rect x="-64" y="-26" width="74" height="52" rx="4" fill="hsl(28,35%,${lit?40:28}%)"/>${[0,1,2,3,4].map(i=>`<circle cx="${-56+i*15}" cy="${-8+(i%2)*14}" r="5" fill="hsl(30,30%,${lit?52:36}%)"/>`).join('')}<rect x="20" y="-18" width="28" height="36" rx="6" fill="${c}"/><rect x="34" y="-10" width="11" height="20" fill="${gl}"/><path d="M48 -10 L84 0 L48 10Z" fill="${lit?'#c9d2d6':'#6c7f88'}"/><rect x="-84" y="-26" width="10" height="16" fill="${en}"/><rect x="-84" y="10" width="10" height="16" fill="${en}"/>`,
  racer:`<path d="M86 0 L14 -9 L-48 -12 L-56 0 L-48 12 L14 9Z" fill="${c}"/><path d="M-20 -10 L-46 -34 L-58 -32 L-44 -10Z M-20 10 L-46 34 L-58 32 L-44 10Z" fill="${c2}"/><rect x="-46" y="-2.5" width="126" height="5" fill="#fff" opacity="${lit?.85:.4}"/><ellipse cx="22" cy="0" rx="14" ry="5" fill="${gl}"/><rect x="-68" y="-11" width="14" height="9" rx="3" fill="${en}"/><rect x="-68" y="2" width="14" height="9" rx="3" fill="${en}"/>`,
  bioship:`<path d="M72 0 C62 -30 2 -40 -38 -28 C-72 -16 -72 16 -38 28 C2 40 62 30 72 0Z" fill="hsl(${hue},42%,${L}%)"/>${[[-20,-14,9],[10,-18,7],[30,8,8],[-10,14,10],[-40,0,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="hsl(${(hue+30)%360},50%,${L+(lit?8:-6)}%)"/>`).join('')}<path d="M-50 -14 C-70 -24 -80 -10 -92 -18 M-52 0 C-74 4 -82 -4 -96 2 M-50 14 C-70 24 -80 12 -92 20" stroke="hsl(${hue},40%,${L-10}%)" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="0" rx="10" ry="7" fill="${lit?'#ffe27a':'#7a6a30'}"/>`
 };
 return S_[cls];
}

let sid=0;
function starsSvg(v,w){
 w=w||84;const id='stc'+(sid++);const p='M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 15l-5.2 2.7 1-5.9L1.5 7.7l5.9-.8z';
 const row=[0,1,2,3,4].map(i=>`<path transform="translate(${i*20},0)" d="${p}"/>`).join('');
 return`<svg viewBox="0 0 100 20" width="${w}" height="${w/5}" role="img" aria-label="${(+v).toFixed(1)} out of 5 stars"><defs><clipPath id="${id}"><rect width="${clamp(v,0,5)*20}" height="20"/></clipPath></defs><g fill="#3a2f5c">${row}</g><g fill="#ffd23f" clip-path="url(#${id})">${row}</g></svg>`;
}
