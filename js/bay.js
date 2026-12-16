/* ---------- workshop bay scene ---------- */
const CX=320,CY=230,TW=30,TH=15;
const iso=(x,y)=>[CX+(x-y)*TW,CY+(x+y)*TH];
const pts=a=>a.map(p=>iso(p[0],p[1]).map(v=>v.toFixed(1)).join(',')).join(' ');
const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const SPOT={hull:[[0,-1.7],[0,1.7]],prop:[[-2.9,0]],reac:[[-1,-1.6],[-1,1.6]],shld:[[1,-1.6],[1,1.6]],life:[[.3,-1.7]],avio:[[2.9,0]],warp:[[-2,-1.5],[-2,1.5]],gear:[[.5,1.7]],powr:[[-.4,1.7]]};
const REAR={skiff:-36,shuttle:-50,courier:-66,yacht:-70,freighter:-88,corvette:-72,barge:-82,racer:-64,bioship:-92};
function isoBox(x,y,w,d,h,top,lf,rf,z){
 z=z||0;const a=iso(x,y),b=iso(x+w,y),c=iso(x+w,y+d),e=iso(x,y+d);
 const U=p=>[p[0],p[1]-h-z],B=p=>[p[0],p[1]-z],P=a=>a.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ');
 return`<polygon points="${P([B(e),B(c),U(c),U(e)])}" fill="${lf}"/><polygon points="${P([B(c),B(b),U(b),U(c)])}" fill="${rf}"/><polygon points="${P([U(a),U(b),U(c),U(e)])}" fill="${top}"/>`;
}
function equip(layer){
 const at=(x,y,html)=>{const q=iso(x,y);return`<g transform="translate(${q[0].toFixed(1)},${q[1].toFixed(1)})">${html}</g>`};
 const back=[],front=[];
 if(hasEq('diag'))back.push(at(-3.5,-2.4,`<rect x="-11" y="-64" width="22" height="64" rx="3" fill="#2b3550"/><rect x="-8" y="-59" width="16" height="16" fill="#38e8ff" opacity=".85"/><path d="M-6 -50 l3 -4 l3 6 l3 -5 l3 3" stroke="#0a2030" stroke-width="1.5" fill="none"/><rect x="-8" y="-38" width="16" height="4" fill="#4fffb0"/><circle cx="0" cy="-26" r="3" fill="#ff4fa3"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>`));
 if(hasEq('harm'))back.push(at(3.3,-2.5,`<ellipse cx="0" cy="-32" rx="15" ry="23" fill="none" stroke="#38e8ff" stroke-width="5"/><ellipse cx="0" cy="-32" rx="15" ry="23" fill="none" stroke="#38e8ff" stroke-width="9" opacity=".25"/><rect x="-7" y="-9" width="14" height="9" fill="#3a3550"/>`));
 if(hasEq('reactor'))back.push(at(.2,-2.6,`<rect x="-15" y="-48" width="30" height="48" rx="7" fill="#d9b23a"/><path d="M-15 -37 L15 -29 M-15 -21 L15 -13" stroke="#231d10" stroke-width="5"/><circle cy="-52" r="4" fill="#4fffb0"/>`));
 if(hasEq('lift'))back.push(at(-1.5,-2.8,`<rect x="-4" y="-124" width="8" height="124" fill="#ffd23f"/><rect x="-4" y="-124" width="80" height="8" fill="#ffd23f" transform="rotate(26 0 -120)"/><path d="M60 -88 v26" stroke="#888" stroke-width="2"/><path d="M56 -62 h8 v6 h-8z" fill="#888"/>`));
 if(hasEq('bio'))back.push(at(-2.6,-2.1,`<rect x="-12" y="-52" width="24" height="52" rx="10" fill="#4fffb0" opacity=".45" stroke="#a8b3c9" stroke-width="3"/><circle cy="-30" r="5" fill="#c9ffd6"><animate attributeName="cy" values="-12;-46;-12" dur="3s" repeatCount="indefinite"/></circle>`));
 if(hasEq('welder'))front.push(at(-3.4,2.3,`<rect x="-13" y="-28" width="26" height="24" rx="3" fill="#c4452f"/><rect x="-9" y="-24" width="10" height="6" fill="#ffd23f"/><circle cx="-8" cy="-2" r="4" fill="#1a1630"/><circle cx="8" cy="-2" r="4" fill="#1a1630"/><rect x="-3" y="-40" width="6" height="12" fill="#a8b3c9"/>`));
 if(hasEq('stand'))front.push(at(3.3,2.3,`<rect x="-17" y="-32" width="34" height="32" fill="none" stroke="#a8b3c9" stroke-width="4"/><circle cx="0" cy="-16" r="8" fill="#ff8a2a"/><circle cx="0" cy="-16" r="3" fill="#1a1630"/>`));
 if(hasEq('warpcal'))front.push(at(-.6,2.6,`<rect x="-17" y="-15" width="34" height="15" rx="3" fill="#2b2547"/><path d="M-12 -15 q6 -22 12 0 q6 -22 12 0" stroke="#a98bff" stroke-width="4" fill="none"/><path d="M-12 -15 q6 -22 12 0 q6 -22 12 0" stroke="#a98bff" stroke-width="9" fill="none" opacity=".25"/>`));
 return(layer==='back'?back:front).join('');
}
function bayScene(b){
 const j=bayJob(b),st=P().where==='station';
 const L0=iso(-4,3),T0=iso(-4,-3),R0=iso(4,-3),H=136;
 const neon=st?'#38e8ff':'#ff8a2a';
 let s=`<svg viewBox="78 -26 484 380" id="baysvg" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Isometric view of bay ${b+1}"><defs>
 <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${st?'<stop offset="0" stop-color="#03020c"/><stop offset="1" stop-color="#1a1050"/>':'<stop offset="0" stop-color="#ff7a4a"/><stop offset=".6" stop-color="#ffb36b"/><stop offset="1" stop-color="#ffe0a0"/>'}</linearGradient>
 <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${st?'#2a2550':'#5a4436'}"/><stop offset="1" stop-color="${st?'#16122e':'#2e231c'}"/></linearGradient>
 <linearGradient id="wr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${st?'#211d44':'#4a372c'}"/><stop offset="1" stop-color="${st?'#110e24':'#261c16'}"/></linearGradient>
 <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".24"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient>
 <radialGradient id="flr" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
 <radialGradient id="eng"><stop offset="0" stop-color="#fff2c0"/><stop offset=".35" stop-color="#ff9a3a" stop-opacity=".9"/><stop offset="1" stop-color="#ff4f2a" stop-opacity="0"/></radialGradient>
 <radialGradient id="hov"><stop offset="0" stop-color="#38e8ff" stop-opacity=".55"/><stop offset="1" stop-color="#38e8ff" stop-opacity="0"/></radialGradient>
 <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
 <filter id="glw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
 <filter id="soft"><feGaussianBlur stdDeviation="6"/></filter></defs>`;
 // walls
 s+=`<polygon points="${L0[0]},${L0[1]} ${T0[0]},${T0[1]} ${T0[0]},${T0[1]-H} ${L0[0]},${L0[1]-H}" fill="url(#wl)"/>`;
 s+=`<polygon points="${T0[0]},${T0[1]} ${R0[0]},${R0[1]} ${R0[0]},${R0[1]-H} ${T0[0]},${T0[1]-H}" fill="url(#wr)"/>`;
 for(let t=.125;t<1;t+=.125){const a=lerp(T0,R0,t),c=lerp(L0,T0,t);s+=`<line x1="${a[0]}" y1="${a[1]}" x2="${a[0]}" y2="${a[1]-H}" stroke="#000" stroke-opacity=".22"/><line x1="${c[0]}" y1="${c[1]}" x2="${c[0]}" y2="${c[1]-H}" stroke="#000" stroke-opacity=".22"/>`}
 // bay door window
 const w1=lerp(L0,T0,.18),w2=lerp(L0,T0,.82);
 const wp=[[w1[0],w1[1]-16],[w2[0],w2[1]-16],[w2[0],w2[1]-114],[w1[0],w1[1]-114]];
 s+=`<polygon points="${wp.map(p=>p.join(',')).join(' ')}" fill="url(#sky)" stroke="#0b0818" stroke-width="6"/>`;
 let seed=b*97+7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 if(st){for(let i=0;i<46;i++){const p=lerp(w1,w2,rnd());const tw=rnd()<.3;s+=`<circle cx="${p[0].toFixed(1)}" cy="${(p[1]-22-rnd()*88).toFixed(1)}" r="${(rnd()*1.3+.3).toFixed(1)}" fill="#fff" opacity="${(.4+rnd()*.6).toFixed(2)}">${tw?`<animate attributeName="opacity" values="1;.2;1" dur="${(1.5+rnd()*3).toFixed(1)}s" repeatCount="indefinite"/>`:''}</circle>`}
  const pc=lerp(w1,w2,.62);s+=`<circle cx="${pc[0]}" cy="${pc[1]-44}" r="28" fill="#e0844a"/><path d="M${pc[0]-28} ${pc[1]-44} a28 28 0 0 0 56 0" fill="#a8502e"/><ellipse cx="${pc[0]}" cy="${pc[1]-44}" rx="44" ry="8" fill="none" stroke="#ffd9a8" stroke-width="2" opacity=".6" transform="rotate(-26 ${pc[0]} ${pc[1]-44})"/>`;
  const a=lerp(w1,w2,.05),c=lerp(w1,w2,.95);s+=`<path d="M0 0 l10 -2 l-2 4z" fill="#c9d2ff"><animateMotion dur="11s" repeatCount="indefinite" path="M${a[0]} ${a[1]-90} L${c[0]} ${c[1]-96}"/></path>`}
 else{const a=lerp(w1,w2,0),c=lerp(w1,w2,1);s+=`<polygon points="${a[0]},${a[1]-16} ${a[0]},${a[1]-46} ${(a[0]+c[0])/2},${(a[1]+c[1])/2-66} ${c[0]},${c[1]-42} ${c[0]},${c[1]-16}" fill="#c0603a"/><polygon points="${a[0]},${a[1]-16} ${a[0]},${a[1]-30} ${c[0]},${c[1]-28} ${c[0]},${c[1]-16}" fill="#8e4024"/>`;const sp=lerp(w1,w2,.3);s+=`<circle cx="${sp[0]}" cy="${sp[1]-90}" r="10" fill="#fff4d6"/><circle cx="${sp[0]+26}" cy="${sp[1]-82}" r="5" fill="#fff4d6" opacity=".8"/>`;
  for(let i=0;i<8;i++){const p=lerp(w1,w2,rnd());s+=`<circle cx="${p[0].toFixed(1)}" cy="${(p[1]-30-rnd()*70).toFixed(1)}" r="1.2" fill="#fff4d6" opacity=".6"><animate attributeName="cx" values="${p[0].toFixed(1)};${(p[0]+40).toFixed(1)}" dur="${(4+rnd()*4).toFixed(1)}s" repeatCount="indefinite"/></circle>`}}
 s+=`<polyline points="${wp[0].join(',')} ${wp[1].join(',')}" stroke="#ffd23f" stroke-width="7" stroke-dasharray="10 8" fill="none"/>`;
 // right wall: pegboard, shelf, holo screen, lamps
 const pb=lerp(T0,R0,.07),pbW=(R0[0]-T0[0])*.45;
 const tools=[
  x=>`<line x1="${x}" y1="16" x2="${x}" y2="58" stroke="#c9d2d6" stroke-width="4"/><circle cx="${x}" cy="11" r="6" fill="none" stroke="#c9d2d6" stroke-width="3"/>`,
  x=>`<line x1="${x}" y1="22" x2="${x}" y2="62" stroke="#a0704a" stroke-width="4"/><rect x="${x-9}" y="13" width="18" height="9" fill="#9aa7ad"/>`,
  x=>`<rect x="${x-3}" y="14" width="6" height="16" rx="2" fill="#ff8a2a"/><line x1="${x}" y1="30" x2="${x}" y2="56" stroke="#c9d2d6" stroke-width="2"/>`,
  x=>`<rect x="${x-3}" y="14" width="6" height="16" rx="2" fill="#ffd23f"/><line x1="${x}" y1="30" x2="${x}" y2="48" stroke="#c9d2d6" stroke-width="2"/>`,
  x=>`<circle cx="${x}" cy="36" r="11" fill="none" stroke="#ff4fa3" stroke-width="3"/><circle cx="${x}" cy="36" r="6" fill="none" stroke="#ff4fa3" stroke-width="3"/>`,
  x=>`<path d="M${x-8} 14 h16 v10 h-6 v8 h-4 v-8 h-6z" fill="#38e8ff"/><rect x="${x-2}" y="32" width="4" height="8" fill="#9aa7ad"/>`,
  x=>`<path d="M${x-4} 16 L${x+4} 16 L${x+6} 58 L${x-6} 58Z" fill="#c9d2d6" opacity=".85"/><rect x="${x-5}" y="10" width="10" height="7" fill="#a0704a"/>`
 ];
 let pg=`<rect width="${pbW.toFixed(1)}" height="72" fill="#2f3a46" stroke="#12101f" stroke-width="2"/>`;
 for(let yy=6;yy<72;yy+=9)for(let xx=6;xx<pbW-2;xx+=9)pg+=`<circle cx="${xx}" cy="${yy}" r=".9" fill="#12101f"/>`;
 const stp=pbW/(tools.length+1);tools.forEach((fn,i)=>pg+=`<g opacity=".3" transform="translate(1.5,1.5)" fill="#000" stroke="#000">${fn(Math.round(stp*(i+1)))}</g>`+fn(Math.round(stp*(i+1))));
 s+=`<g transform="matrix(1,.5,0,1,${pb[0].toFixed(1)},${(pb[1]-106).toFixed(1)})">${pg}</g>`;
 const sh=lerp(T0,R0,.56),shW=(R0[0]-T0[0])*.38;
 let shf=`<rect width="3" height="70" fill="#4a3d30"/><rect x="${(shW-3).toFixed(1)}" width="3" height="70" fill="#4a3d30"/>`;
 [0,30].forEach((yy,r)=>{shf+=`<rect y="${yy+30}" width="${shW.toFixed(1)}" height="4" fill="#6b5a46"/>`;let xx=5,k=0;while(xx<shW-16){const w=10+((xx*7+yy)%13),hh=9+((xx+yy*3)%13);shf+=`<rect x="${xx}" y="${yy+30-hh}" width="${w}" height="${hh}" fill="${['#b5803f','#38e8ff','#ff4fa3','#c9d2d6','#ffd23f','#4fffb0'][(k+r)%6]}"/>`;xx+=w+3;k++}});
 s+=`<g transform="matrix(1,.5,0,1,${sh[0].toFixed(1)},${(sh[1]-72).toFixed(1)})">${shf}</g>`;
 const hs=lerp(T0,R0,.56);
 s+=`<g transform="matrix(1,.5,0,1,${hs[0].toFixed(1)},${(hs[1]-128).toFixed(1)})"><rect width="${shW.toFixed(1)}" height="40" rx="3" fill="#06131c" opacity=".85" stroke="${neon}" stroke-width="2"/><rect width="${shW.toFixed(1)}" height="40" rx="3" fill="none" stroke="${neon}" stroke-width="6" opacity=".25"/><text x="6" y="15" font-family="VT323" font-size="14" fill="${neon}">BAY ${b+1}</text><text x="6" y="32" font-family="VT323" font-size="12" fill="#f4ecff" data-k="holo${b}">${esc(holoText(b))}</text></g>`;
 const LAMPS=[lerp(T0,R0,.25),lerp(T0,R0,.5),lerp(L0,T0,.5)];
 LAMPS.forEach(l=>{s+=`<rect x="${(l[0]-8).toFixed(1)}" y="${(l[1]-130).toFixed(1)}" width="16" height="7" rx="2" fill="#12101f"/><rect x="${(l[0]-6).toFixed(1)}" y="${(l[1]-124).toFixed(1)}" width="12" height="3" fill="#fff3c4"/>`});
 const ck=lerp(L0,T0,.09);
 s+=`<g transform="matrix(1,-.5,0,1,${ck[0].toFixed(1)},${(ck[1]-100).toFixed(1)})"><circle r="12" fill="#f4ecff" stroke="#12101f" stroke-width="2.5"/><line y2="-6" stroke="#12101f" stroke-width="2.5" stroke-linecap="round" data-k="wch"/><line y2="-9.5" stroke="#ff4f6d" stroke-width="1.5" stroke-linecap="round" data-k="wcm"/><circle r="1.6" fill="#12101f"/></g>`;
 s+=`<g transform="matrix(1,-.5,0,1,${(ck[0]-12).toFixed(1)},${(ck[1]-76).toFixed(1)})"><rect width="26" height="16" fill="#ffd23f"/><path d="M13 3 L22 13 L4 13Z" fill="#1b1b1b"/></g>`;
 const ex=lerp(L0,T0,.91);
 s+=`<g transform="matrix(1,-.5,0,1,${ex[0].toFixed(1)},${(ex[1]-58).toFixed(1)})"><rect x="-5" width="10" height="24" rx="4" fill="#e0303a"/><rect x="-3" y="-5" width="6" height="5" fill="#222"/><path d="M3 -3 q8 2 6 12" stroke="#222" stroke-width="2" fill="none"/></g>`;
 if(st)[.2,.45,.7,.95].forEach((t,i)=>{const q=lerp(T0,R0,t);s+=`<circle cx="${q[0].toFixed(1)}" cy="${(q[1]-16).toFixed(1)}" r="2.5" fill="${i%2?'#4fffb0':'#ff4f6d'}"><animate attributeName="opacity" values="1;.2;1" dur="${1.4+i*.5}s" repeatCount="indefinite"/></circle>`});
 // neon edge strips
 const top=`${L0[0]},${L0[1]-H} ${T0[0]},${T0[1]-H} ${R0[0]},${R0[1]-H}`;
 s+=`<polyline points="${top}" stroke="${neon}" stroke-width="6" fill="none" filter="url(#glw)" opacity=".8"/><polyline points="${top}" stroke="${neon}" stroke-width="2" fill="none"/>`;
 s+=`<polyline points="${L0[0]},${L0[1]-3} ${T0[0]},${T0[1]-3} ${R0[0]},${R0[1]-3}" stroke="#ffd23f" stroke-width="5" stroke-dasharray="9 7" fill="none" opacity=".7"/>`;
 s+=`<rect x="${T0[0]-4}" y="${T0[1]-H}" width="8" height="${H}" fill="#0006"/>`;
 // floor
 for(let x=-4;x<4;x++)for(let y=-3;y<3;y++)s+=`<polygon points="${pts([[x,y],[x+1,y],[x+1,y+1],[x,y+1]])}" fill="${(x+y)&1?(st?'#24203f':'#4a3d34'):(st?'#2b2649':'#54463b')}" stroke="${st?'#171330':'#382d25'}" stroke-width="1"/>`;
 s+=`<polygon points="${pts([[-4,-3],[4,-3],[4,3],[-4,3]])}" fill="url(#flr)"/>`;
 const c0=iso(0,0);
 s+=`<ellipse cx="${c0[0]}" cy="${c0[1]}" rx="120" ry="60" fill="${st?'#1c1838':'#3e332b'}" stroke="#12101f" stroke-width="3"/><ellipse cx="${c0[0]}" cy="${c0[1]}" rx="112" ry="56" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="14 9" opacity=".8"/><ellipse cx="${c0[0]}" cy="${c0[1]}" rx="92" ry="46" fill="none" stroke="${j&&j.stage==='ready'?'#4fffb0':neon}" stroke-width="2" opacity="${j?.9:.35}"/>`;
 if(j)s+=`<ellipse cx="${c0[0]}" cy="${c0[1]}" rx="92" ry="46" fill="none" stroke="${neon}" stroke-width="2"><animate attributeName="rx" values="60;118" dur="2.6s" repeatCount="indefinite"/><animate attributeName="ry" values="30;59" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="2.6s" repeatCount="indefinite"/></ellipse>`;
 [[-2.6,1.6,9,4],[2.4,1.4,7,3],[-2.2,-1.9,8,3]].forEach(([x,y,rx,ry])=>{const q=iso(x,y);s+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="${rx}" ry="${ry}" fill="#000" opacity=".25"/>`});
 const dr=iso(.2,2.75);s+=`<g transform="translate(${dr[0]},${dr[1]})"><polygon points="-14,0 0,-7 14,0 0,7" fill="#12101f" stroke="#555"/><path d="M-7 -3.5 L7 3.5 M-3.5 -5 L10 2 M-10 -2 L3.5 5" stroke="#555"/></g>`;
 LAMPS.slice(0,2).forEach((l,i)=>{const fx=-4+8*(i?.5:.25);const c1=iso(fx-.9,-1.1),c2=iso(fx+.9,-1.1);s+=`<polygon points="${(l[0]-6).toFixed(1)},${(l[1]-121).toFixed(1)} ${(l[0]+6).toFixed(1)},${(l[1]-121).toFixed(1)} ${c2[0]},${c2[1]} ${c1[0]},${c1[1]}" fill="url(#cone)"/>`});
 const o1=iso(1.3,-2.95),o2=iso(.9,-1.6),o3=iso(.4,-1.2);s+=`<rect x="${o1[0]-3}" y="${o1[1]-22}" width="6" height="8" fill="#12101f"/><path d="M${o1[0]} ${o1[1]-14} Q${o1[0]} ${o1[1]} ${o2[0]} ${o2[1]} T${o3[0]} ${o3[1]}" stroke="#0a0814" stroke-width="3" fill="none"/>`;
 s+=isoBox(-2.95,-2.9,.75,.45,34,'#ff5a3a','#c23a22','#8f2c18');
 {const e=iso(-2.95,-2.45),c=iso(-2.2,-2.45);[9,17,25].forEach(hh=>s+=`<line x1="${e[0]}" y1="${e[1]-hh}" x2="${c[0]}" y2="${c[1]-hh}" stroke="#5a1a12" stroke-width="1.5"/>`)}
 s+=isoBox(.9,-2.95,1.5,.5,24,'#b08456','#7a5a3a','#5e4430')+isoBox(2.0,-2.85,.25,.22,8,'#a8b3c9','#6c7f88','#56656c',24);
 s+=isoBox(2.6,-2.95,.5,.5,22,'#c79a5a','#a07a42','#8a6634')+isoBox(2.66,-2.88,.38,.38,16,'#d8ab6a','#b08848','#97733a',22);
 [[3.35,-1.95,'#ffd23f','#c99a20'],[3.6,-1.4,'#3f7fd1','#2a5a9c']].forEach(([x,y,c,c2])=>{const q=iso(x,y);s+=`<g transform="translate(${q[0]},${q[1]})"><ellipse rx="9" ry="4.5" fill="${c2}"/><rect x="-9" y="-26" width="18" height="26" fill="${c}"/><rect x="-9" y="-17" width="18" height="3" fill="#0003"/><ellipse cy="-26" rx="9" ry="4.5" fill="${c2}"/></g>`});
 s+=equip('back');
 s+=`<g id="stBack"></g>`;
 if(j){
  const cl=CLN[j.cls],sc=cl.sc*.034;
  const m=(dz)=>`matrix(${(TW*sc).toFixed(3)},${(TH*sc).toFixed(3)},${(-TW*sc).toFixed(3)},${(TH*sc).toFixed(3)},${CX},${CY-dz})`;
  s+=`<ellipse cx="${c0[0]}" cy="${c0[1]}" rx="${80*cl.sc}" ry="${40*cl.sc}" fill="url(#hov)"><animate attributeName="opacity" values=".6;1;.6" dur="3s" repeatCount="indefinite"/></ellipse>`;
  s+=`<g transform="${m(0)}" opacity=".45" filter="url(#soft)">${shipShape(j.cls,0,false).replace(/fill="[^"]+"/g,'fill="#000"')}</g>`;
  [[-1.4,-.5],[-1.4,.5],[1.3,-.45],[1.3,.45]].forEach(p=>{const q=iso(p[0],p[1]);s+=`<ellipse cx="${q[0]}" cy="${q[1]}" rx="6" ry="3" fill="#38e8ff" opacity=".7"/><rect x="${q[0]-1.5}" y="${q[1]-22}" width="3" height="22" fill="#38e8ff" opacity=".25"/>`});
  const rear=REAR[j.cls]||-60,eng=j.cls==='bioship'?'':`<ellipse cx="${rear-6}" cy="0" rx="16" ry="22" fill="url(#eng)"><animate attributeName="rx" values="12;18;12" dur=".5s" repeatCount="indefinite"/></ellipse>`;
  let over='';
  if(j.scanning)over=`<g stroke="#38e8ff" stroke-width=".8" opacity=".55">${[-80,-60,-40,-20,0,20,40,60,80].map(x=>`<line x1="${x}" y1="-48" x2="${x}" y2="48"/>`).join('')}${[-40,-20,0,20,40].map(y=>`<line x1="-90" y1="${y}" x2="90" y2="${y}"/>`).join('')}<animate attributeName="opacity" values=".2;.7;.2" dur="1.2s" repeatCount="indefinite"/></g><rect x="-92" y="-52" width="10" height="104" fill="#38e8ff" opacity=".55"><animate attributeName="x" values="-92;84;-92" dur="2.2s" repeatCount="indefinite"/></rect>`;
  if(j.qc)over=`<g stroke="#4fffb0" stroke-width="1" opacity=".5" fill="none">${[20,40,60].map(r=>`<ellipse rx="${r*1.4}" ry="${r*.7}"/>`).join('')}<animate attributeName="opacity" values=".1;.7;.1" dur="1s" repeatCount="indefinite"/></g>`;
  s+=`<g data-boost="1" style="cursor:pointer"><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="3s" repeatCount="indefinite"/><g transform="${m(22)}">${shipShape(j.cls,j.hue,false)}</g><g transform="${m(25)}">${shipShape(j.cls,j.hue,false)}</g><g transform="${m(28)}">${shipShape(j.cls,j.hue,true)}${eng}${over}</g></g>`;
  if(j.stage==='ready'){s+=`<text x="${c0[0]}" y="${c0[1]-84}" text-anchor="middle" font-family="Pixelify Sans" font-size="20" fill="#4fffb0" stroke="#0b0818" stroke-width="4" paint-order="stroke">READY FOR PICKUP</text>`}
 }else s+=`<text x="${c0[0]}" y="${c0[1]+6}" text-anchor="middle" font-family="Pixelify Sans" font-size="18" fill="${neon}" opacity=".6">BAY EMPTY<animate attributeName="opacity" values=".3;.8;.3" dur="2.5s" repeatCount="indefinite"/></text>`;
 s+=`<g id="stFront"></g>`;
 s+=equip('front');
 {const q=iso(3.65,1.6);s+=`<g transform="translate(${q[0]},${q[1]})"><rect x="-2" y="-30" width="4" height="30" fill="#555"/><circle cy="-22" r="10" fill="#2d6f9c"/><circle cy="-22" r="5" fill="#12101f"/><path d="M-10 -22 q-14 10 -30 14" stroke="#2d6f9c" stroke-width="3" fill="none"/></g>`}
 s+=`<g id="fx"></g>`;
 if(hasEq('drones'))s+=`<g id="drones">${[0,1,2].map(i=>`<g class="drone" data-i="${i}"><ellipse rx="10" ry="4" fill="#a8b3c9"/><circle r="2.5" cy="-1" fill="#ff4f6d"/><ellipse ry="2" rx="14" cy="6" fill="#38e8ff" opacity=".25"/></g>`).join('')}</g>`;
 if(S.outUntil>S.t)s+=`<rect x="-2000" y="-1000" width="4640" height="2400" fill="#000" opacity=".6" pointer-events="none"/><text x="320" y="160" text-anchor="middle" font-family="Pixelify Sans" font-size="26" fill="#ff4f6d">POWER OUTAGE</text>`;
 return s+'</svg>';
}
function holoText(b){
 const j=bayJob(b);if(!j)return'STANDBY';
 if(j.stage==='work'){const tot=j.tasks.reduce((a,t)=>a+t.h,0)||1,done=j.tasks.reduce((a,t)=>a+Math.min(t.prog,t.h),0);return`${stageName(j).toUpperCase()} ${Math.round(done/tot*100)}%`}
 return stageName(j).toUpperCase();
}
function staffSprite(s,kind){
 const c=kind==='you'?'#ff8a2a':kind==='mgr'?'#f4ecff':s.color,sk=kind==='you'?'#e8b48a':s.skin,hat=kind==='mgr'?'#38e8ff':kind==='you'?'#ff4fa3':'#ffd23f';
 const lab=kind==='you'?'You':s.name.split(' ')[0];
 return`<g class="spr" data-id="${kind==='you'?'you':s.id}"><ellipse rx="11" ry="4.5" fill="#000" opacity=".45"/><g class="bod">
 <rect x="-6" y="-17" width="5" height="17" rx="2" fill="#26213a"/><rect x="1" y="-17" width="5" height="17" rx="2" fill="#26213a"/>
 <rect x="-9" y="-37" width="18" height="22" rx="5" fill="${c}"/><rect x="-9" y="-28" width="18" height="4" fill="#000" opacity=".18"/>
 <rect x="7" y="-35" width="4" height="13" rx="2" fill="${c}"/>
 <circle cy="-45" r="8" fill="${sk}"/><path d="M-9 -46 a9 9 0 0 1 18 0 z" fill="${hat}"/><rect x="-10" y="-47" width="20" height="3" rx="1.5" fill="${hat}"/><rect x="-5" y="-45" width="10" height="3" rx="1" fill="#1a1630" opacity=".8"/>
 ${kind==='mgr'?'<rect x="-14" y="-33" width="8" height="11" fill="#f4ecff" stroke="#1a1630"/>':'<g transform="translate(11,-22)"><rect x="-1.5" y="-8" width="3" height="12" fill="#c9d2d6"/><circle cy="-9" r="3" fill="none" stroke="#c9d2d6" stroke-width="2"/></g>'}
 </g><g class="bub" opacity="0"><rect x="-10" y="-76" width="20" height="17" rx="5" fill="#f4ecff"/><path d="M-3 -59 l3 5 l3 -5z" fill="#f4ecff"/><path class="icm" d="M-5 -62 l7 -7 m-2 -2 a3 3 0 1 0 4 4" stroke="#1a1630" stroke-width="2" fill="none"/><path class="ice" d="M1 -73 l-5 7 h4 l-2 6 l6 -8 h-4z" fill="#ff8a2a" style="display:none"/></g>
 <g class="spark" opacity="0"><circle cx="14" cy="-26" r="6" fill="#fff6c4" opacity=".7"/><circle cx="14" cy="-26" r="2.5" fill="#fff"/></g>
 <text y="13" text-anchor="middle" font-family="VT323" font-size="12" fill="#f4ecff" stroke="#0b0818" stroke-width="3" paint-order="stroke">${esc(lab)}</text></g>`;
}
function bayActors(b){
 const j=bayJob(b);const a=[];
 S.staff.filter(s=>s.role==='tech'&&s.bay===b&&avail(s)).forEach(s=>a.push({key:s.id,s,kind:'tech'}));
 if(S.you&&j&&S.you.jid===j.id)a.push({key:'you',kind:'you'});
 if(S.mgrBusy&&j&&S.mgrBusy.jid===j.id){const m=manager();if(m)a.push({key:m.id,s:m,kind:'mgr'})}
 return a;
}
let actorSig='';const FX=[];
function mountActors(){
 const svg=$('#baysvg');if(!svg)return;
 const b=S.bay,acts=bayActors(b);
 actorSig=b+':'+acts.map(a=>a.key).join(',');
 const back=svg.querySelector('#stBack'),front=svg.querySelector('#stFront');
 back.innerHTML='';front.innerHTML='';FX.length=0;
 acts.forEach((a,i)=>{
  const k='b'+b+'_'+a.key;
  if(!sprites[k]){const st=[[-1.5,2.4],[1.5,2.4],[-3.3,.8],[2.9,.9]][i%4];sprites[k]={x:st[0],y:st[1],tx:st[0],ty:st[1],wait:0}}
  a.k=k;front.insertAdjacentHTML('beforeend',staffSprite(a.s,a.kind));
 });
 svg._acts=acts;
}
function targetFor(a,b){
 const j=bayJob(b);
 if(!j)return pick([[-1.5,2.4],[1.5,2.4],[-3.3,.8],[2.9,.9],[-.5,-2.4]]);
 if(a.kind==='you'||a.kind==='mgr'){if(j.scanning&&SPOT[j.scanning.sys])return pick(SPOT[j.scanning.sys]);return pick([[3,.4],[3,-.4],[0,1.8],[0,-1.8]])}
 if(j.stage==='work'&&a.s.task&&SPOT[a.s.task])return pick(SPOT[a.s.task]);
 return pick([[-1.5,2.4],[1.5,2.4],[-3.3,.8],[2.9,.9]]);
}
function spawnSparks(x,y,n,col){
 const fx=document.querySelector('#fx');if(!fx)return;
 for(let i=0;i<n&&FX.length<80;i++){const el=document.createElementNS('http://www.w3.org/2000/svg','line');el.setAttribute('stroke',col||(R()<.5?'#ffd23f':'#fff3c4'));el.setAttribute('stroke-width','1.6');el.setAttribute('stroke-linecap','round');fx.appendChild(el);
  FX.push({x,y,vx:rf(-2.2,2.2),vy:rf(-3.2,-.4),life:rf(14,28),el})}
}
function popSvg(x,y,txt,col){
 const fx=document.querySelector('#fx');if(!fx)return;
 const t=document.createElementNS('http://www.w3.org/2000/svg','text');t.setAttribute('x',x);t.setAttribute('y',y);t.setAttribute('text-anchor','middle');t.setAttribute('class','svgpop');t.setAttribute('fill',col||'#ffd23f');t.textContent=txt;fx.appendChild(t);setTimeout(()=>t.remove(),1000);
}
function animate(now){
 if(view==='office'){saverTick(now);return}
 if(view==='desk'){lobbyAnim(now);return}
 if(view!=='shop')return;
 const svg=$('#baysvg');if(!svg)return;
 const b=S.bay,acts=bayActors(b);
 if(b+':'+acts.map(a=>a.key).join(',')!==actorSig||!svg._acts)mountActors();
 const back=svg.querySelector('#stBack'),front=svg.querySelector('#stFront');
 const paused=!$('#modal').hidden||S.speed===0||S.outUntil>S.t;
 const j=bayJob(b);
 (svg._acts||[]).forEach(a=>{
  const sp=sprites[a.k];if(!sp)return;
  const el=svg.querySelector(`.spr[data-id="${a.kind==='you'?'you':a.key}"]`);if(!el)return;
  const dx=sp.tx-sp.x,dy=sp.ty-sp.y,d=Math.hypot(dx,dy);
  const moving=d>.05;
  if(!paused){
   if(moving){const v=Math.min(d,.02*(S.speed||1));sp.x+=dx/d*v;sp.y+=dy/d*v}
   else{sp.wait-=1;if(sp.wait<=0){const t=targetFor(a,b),ai=(svg._acts||[]).indexOf(a),off=[[0,0],[.55,.45],[-.5,.5],[.5,-.5]][ai%4];sp.tx=t[0]+off[0]+rf(-.15,.15);sp.ty=t[1]+off[1]+rf(-.12,.12);sp.wait=ri(200,500)/(S.speed||1)}}
  }
  const q=iso(sp.x,sp.y);
  const busy=!moving&&!paused&&j&&((a.kind==='tech'&&j.stage==='work'&&a.s.task)||(a.kind!=='tech'&&(j.scanning||j.qc)));
  const bob=moving&&!paused?Math.abs(Math.sin(now/90))*-2.5:busy?Math.sin(now/110)*1.2:0;
  el.setAttribute('transform',`translate(${q[0].toFixed(1)},${(q[1]).toFixed(1)})`);
  el.querySelector('.bod').setAttribute('transform',`translate(0,${bob.toFixed(1)})${q[0]>sp.tx*30+CX?'':''}`);
  el.querySelector('.spark').setAttribute('opacity',busy&&R()<.55?'1':'0');
  const bub=el.querySelector('.bub');bub.setAttribute('opacity',busy?'1':'0');
  if(busy&&a.kind==='tech'){const t=j.tasks.find(t=>t.by===a.s.id);const e=t&&t.sk==='elec';bub.querySelector('.icm').style.display=e?'none':'';bub.querySelector('.ice').style.display=e?'':'none'}
  if(busy&&R()<.18)spawnSparks(q[0]+14,q[1]-26,2,a.kind==='tech'?null:'#38e8ff');
  const behind=sp.x+sp.y<-.2;const par=behind?back:front;if(el.parentNode!==par)par.appendChild(el);
 });
 for(let i=FX.length-1;i>=0;i--){const p=FX[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.18;p.life--;p.el.setAttribute('x1',p.x.toFixed(1));p.el.setAttribute('y1',p.y.toFixed(1));p.el.setAttribute('x2',(p.x-p.vx*1.6).toFixed(1));p.el.setAttribute('y2',(p.y-p.vy*1.6).toFixed(1));p.el.setAttribute('opacity',(p.life/28).toFixed(2));if(p.life<=0){p.el.remove();FX.splice(i,1)}}
 svg.querySelectorAll('.drone').forEach(d=>{const i=+d.dataset.i,t=now/1000+i*2.1;const q=iso(Math.cos(t*.7)*2.4,Math.sin(t*.9)*1.6);d.setAttribute('transform',`translate(${q[0].toFixed(1)},${(q[1]-64+Math.sin(t*3)*4).toFixed(1)})`)});
}
