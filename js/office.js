/* ----- office ----- */
const APPS=[
 {id:'mail',n:'Mail',ic:'<rect x="4" y="10" width="32" height="22" fill="#fff" stroke="#000" stroke-width="2"/><path d="M4 10 L20 24 L36 10" fill="none" stroke="#000" stroke-width="2"/>'},
 {id:'staff',n:'Staff',ic:'<circle cx="14" cy="14" r="6" fill="#ffd59a" stroke="#000"/><rect x="6" y="21" width="16" height="13" fill="#ff7a2f" stroke="#000"/><circle cx="27" cy="15" r="5" fill="#c9a" stroke="#000"/><rect x="20" y="21" width="14" height="12" fill="#5ad1b5" stroke="#000"/>'},
 {id:'hire',n:'Hiring',ic:'<rect x="6" y="6" width="28" height="30" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="20" cy="16" r="5" fill="#888"/><rect x="11" y="24" width="18" height="3" fill="#000"/><rect x="11" y="29" width="12" height="3" fill="#000"/>'},
 {id:'shop',n:'Equipment',ic:'<rect x="8" y="16" width="24" height="18" fill="#c0c0c0" stroke="#000" stroke-width="2"/><path d="M14 16 V10 H26 V16" fill="none" stroke="#000" stroke-width="2"/><rect x="18" y="22" width="4" height="6" fill="#ff7a2f"/>'},
 {id:'ledger',n:'Ledger',ic:'<rect x="8" y="4" width="24" height="32" fill="#ffe873" stroke="#000" stroke-width="2"/><path d="M12 12 H28 M12 18 H28 M12 24 H22" stroke="#000" stroke-width="2"/>'},
 {id:'prop',n:'Property',ic:'<path d="M4 20 L20 6 L36 20 V36 H4Z" fill="#6ec3ff" stroke="#000" stroke-width="2"/><rect x="16" y="24" width="8" height="12" fill="#ff7a2f"/>'},
 {id:'mgr',n:'Manager',ic:'<rect x="8" y="6" width="24" height="30" fill="#e9f2ef" stroke="#000" stroke-width="2"/><path d="M12 14 l3 3 l5 -6 M12 24 l3 3 l5 -6" stroke="#006b3c" stroke-width="2" fill="none"/>'},
 {id:'reviews',n:'Reviews',ic:'<path d="M20 4l4.5 9.5 10.5 1.4-7.6 7.2 1.9 10.3L20 27.5l-9.3 4.9 1.9-10.3L5 14.9l10.5-1.4z" fill="#ffc845" stroke="#000" stroke-width="2"/>'},
 {id:'term',n:'Terminal',ic:'<rect x="3" y="6" width="34" height="27" fill="#000" stroke="#c0c0c0" stroke-width="2"/><path d="M8 14 l6 4 l-6 4" stroke="#3f3" stroke-width="2.5" fill="none"/><rect x="17" y="21" width="10" height="2.5" fill="#3f3"/>'},
 {id:'notepad',n:'Notepad',ic:'<rect x="8" y="5" width="24" height="30" fill="#fff" stroke="#000" stroke-width="2"/><rect x="8" y="5" width="24" height="5" fill="#6ec3ff" stroke="#000" stroke-width="2"/><path d="M12 16H28M12 21H28M12 26H24" stroke="#000"/>'},
 {id:'recycle',n:'Recycle Bin',ic:'<path d="M10 12 H30 L27 36 H13Z" fill="#c9d2d6" stroke="#000" stroke-width="2"/><rect x="8" y="8" width="24" height="4" fill="#9aa7ad" stroke="#000"/><path d="M16 16 V32 M20 16 V32 M24 16 V32" stroke="#666"/>'},
 {id:'help',n:'Help',ic:'<circle cx="20" cy="20" r="15" fill="#ffc845" stroke="#000" stroke-width="2"/><text x="20" y="27" text-anchor="middle" font-size="20" font-family="VT323">?</text>'}
];
const DISPLAY={id:'display',n:'Display',ic:'<rect x="5" y="7" width="30" height="20" fill="#008080" stroke="#000" stroke-width="2"/><rect x="15" y="27" width="10" height="5" fill="#888"/><rect x="10" y="32" width="20" height="3" fill="#888"/>'};
const BIN=[
 {n:'invoice_FINAL_final_v3.txt',t:'Labour: 3 hours. Parts: one (1) bolt. Total: ₢4,000. Too much? Ask Tekka.'},
 {n:'karaoke_night.wav',t:'[44 seconds of someone singing the Rim anthem into a hydrospanner]'},
 {n:'resume_glint_and_sons.doc',t:'Objective: to work somewhere that pays more than this place.'},
 {n:'pirate_letter.msg',t:'We know where your bay is. Also, nice paint job on that corvette.'},
 {n:'coolant_recipe.txt',t:'2 parts coolant, 1 part mint. Smells better. Probably fine.'},
 {n:'DO_NOT_OPEN.exe',t:'You opened it. Nothing happened. Or did it?'}
];
const WALLS={teal:'#008080',
 stars:'radial-gradient(1px 1px at 20% 30%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 70% 60%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 40% 80%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 85% 15%,#fff 50%,transparent 51%),radial-gradient(1px 1px at 55% 45%,#fff 50%,transparent 51%),radial-gradient(1.5px 1.5px at 10% 70%,#fff 50%,transparent 51%),#050a20',
 clouds:'radial-gradient(ellipse 18% 9% at 25% 30%,#fff 60%,transparent 62%),radial-gradient(ellipse 22% 10% at 70% 55%,#fff 60%,transparent 62%),radial-gradient(ellipse 15% 7% at 40% 82%,#fff 60%,transparent 62%),linear-gradient(#4a7fd6,#a9c8f0)',
 hazard:'repeating-linear-gradient(45deg,#2a2a2a 0 22px,#9c7d1d 22px 44px)',plum:'#5b2a6e'};
const WALLN={teal:'Teal',stars:'Starfield',clouds:'Clouds',hazard:'Hazard',plum:'Plum'};
const FLAV=["Call Mum back!","WHO keeps taking my hydrospanner??","Do NOT feed the void-mites","Coolant order goes in Tuesday","Buy more coffee. MORE.","Password: hunter2","Space is big. Be nice to customers.","Return Ferro's plasma cutter","Someone left a lizard in bay 1. Whose lizard?","Renew pilot licence","Remember: Drask = trouble","Ships don't have tyres. Stop asking.","Lunch in fridge is MINE","Fix the wobbly lobby chair","Bay door squeaks. Oil it.","Ask {t} about that clunking noise","Postcard from Mipp-4 for {t}","Practise smiling at customers","Find the remote for the bay door","{t} owes me 20 credits"];
const RUNMAP={term:'term',terminal:'term',cmd:'term',command:'term',dos:'term',prompt:'term',shell:'term',mail:'mail',staff:'staff',hiring:'hire',hire:'hire',equipment:'shop',shop:'shop',ledger:'ledger',property:'prop',manager:'mgr',reviews:'reviews',notepad:'notepad',notes:'notepad',recycle:'recycle',help:'help',display:'display'};
let startOpen=false,crt='on',crtDlg=null,idleT=performance.now(),svStars=null;
['pointermove','pointerdown','keydown','wheel','touchstart'].forEach(n=>document.addEventListener(n,()=>{idleT=performance.now();const c=document.querySelector('.saver');if(c)c.remove()},{passive:true,capture:true}));
function saverTick(now){
 const scr=document.querySelector('.screen');if(!scr||crt!=='on'||!S||!S.saver||!$('#modal').hidden||now-idleT<30000)return;
 let c=scr.querySelector('.saver');
 if(!c){c=document.createElement('canvas');c.className='saver';scr.appendChild(c)}
 if(!svStars)svStars=Array.from({length:160},()=>({x:rf(-1,1),y:rf(-1,1),z:rf(.05,1)}));
 const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;if(c.width!==w)c.width=w;if(c.height!==h)c.height=h;
 const g=c.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,w,h);g.fillStyle='#fff';
 svStars.forEach(p=>{p.z-=.005;if(p.z<=.02){p.x=rf(-1,1);p.y=rf(-1,1);p.z=1}const px=w/2+p.x/p.z*w/2,py=h/2+p.y/p.z*h/2,r=Math.max(.6,(1-p.z)*2.6);g.fillRect(px,py,r,r)});
 g.fillStyle='#ff9b3a';g.font='22px VT323, monospace';g.fillText('Orbital Mechanics Co.',16+(Math.sin(now/4000)+1)*(w/2-120),h-18);
}
function stickies(){
 const todo=[],t=techs(),rd=S.jobs.filter(j=>j.stage==='ready').length,bad=badRevs();
 if(rd)todo.push(`${rd} ship${rd>1?'s':''} ready for pickup!`);
 if(bad)todo.push(`Reply to ${bad} bad review${bad>1?'s':''}`);
 if(unread())todo.push(`Read mail (${unread()})`);
 if(t.length<2&&S.staff.length<P().staff)todo.push('Hire another mechanic');
 if(!hasEq('diag'))todo.push('Buy a diag scanner');else if(!hasEq('welder'))todo.push('Get a plasma welder');
 if(S.prop>=1&&!S.staff.some(s=>s.role==='mgr'))todo.push('Hire a manager');
 if(S.prop>=1&&!hasEq('lift'))todo.push('Grav-lift for the big ships');
 const goal=S.prop<2?`${PROPS[S.prop+1].short}: ${fmt(PROPS[S.prop+1].c)} + rep ${S.prop===0?40:60}`:'Be the best dock on the Rim';
 const notes=[{title:'TO DO',lines:[...todo.slice(0,3),goal],c:'#ffe873'}];
 const rem=[];
 S.staff.filter(s=>s.offTo>=day()).forEach(s=>rem.push(`${s.name.split(' ')[0]} off ${s.offFrom===s.offTo?'day '+s.offFrom:'days '+s.offFrom+'-'+s.offTo}`));
 if(S.partsUntil)rem.push(`Parts ${S.partsMod<1?'sale':'embargo'} ends day ${Math.floor(S.partsUntil/1440)+1}`);
 if(S.slowUntil>S.t)rem.push('VOID-MITES. Call the exterminator!!');
 if(S.flags.blogger)rem.push('Reviewer in town? Be perfect.');
 if(S.stats.botched>=2)rem.push('Remind the team: measure twice');
 const best=t.slice().sort((a,b)=>b.done-a.done)[0];if(best&&best.done>=3)rem.push(`Employee of the week: ${best.name.split(' ')[0]}`);
 const low=S.staff.find(s=>s.morale<.35);if(low)rem.push(`Talk to ${low.name.split(' ')[0]}. Seems down.`);
 if(S.money<1500)rem.push('PAY THE BANK!!!');
 if(S.stats.served>=1&&S.stats.served<3)rem.push('First happy customers!');
 if(rem.length)notes.push({title:'REMEMBER',lines:rem.slice(0,4),c:'#ffb8cf'});
 const tn=(t[0]&&t[0].name.split(' ')[0])||'Tekka',d=day();
 const fl=k=>FLAV[(d*7+k*11)%FLAV.length].replace('{t}',tn);
 notes.push({title:'',lines:[fl(1)],c:'#a8e6ff'});
 if(notes.length<4)notes.push({title:'',lines:[fl(2)],c:'#bdf5b4'});
 return notes;
}
function badgeFor(id){const n=id==='mail'?unread():id==='reviews'?badRevs():0;return n?`<span class="badge">${n}</span>`:''}
function screenHtml(){
 const a=S.app,ap=a&&[...APPS,DISPLAY].find(x=>x.id===a);
 const max=a==='term';
 const winHtml=ap?`<div class="win${max?' max':''}"><div class="wtitle"><span>${esc(ap.n)}${ap.id==='notepad'?' - notes.txt':ap.id==='term'?' - C:\\OMC':'.exe'}</span><button data-app="" aria-label="Close window">x</button></div><div class="wbody${ap.id==='notepad'?' npw':''}${max?' termw':''}">${a==='term'?termBody():appBody(a)}</div></div>`:'';
 if(crt==='off')return`<button class="crtoff" data-boot><span>It's now safe to turn off<br>your computer.<br><br><small>Click to switch it back on</small></span></button>`;
 if(crt==='boot')return`<div class="crtboot">StarDOS 95<br><br>HIMEM is testing extended memory... done.<br>Loading BAYDRV.SYS<br>Loading SPANNER.EXE<br>Loading DUCK.COM<br>Starting StarDOS...</div>`;
 return`<div class="desktop" style="background:${WALLS[S.wall]||WALLS.teal}"><div class="icons">${APPS.map(x=>`<button class="icon" data-app="${x.id}"><svg viewBox="0 0 40 40">${x.ic}</svg>${x.n}${badgeFor(x.id)}</button>`).join('')}</div>${winHtml}${startOpen?startMenu():''}${crtDlg?dlgHtml():''}</div>
 <div class="taskbar"><button class="startb${startOpen?' on':''}" data-start aria-expanded="${startOpen}"><svg viewBox="0 0 40 40" width="18" height="18"><circle cx="20" cy="20" r="12" fill="#ff8a2a"/><ellipse cx="20" cy="20" rx="19" ry="6" fill="none" stroke="#000080" stroke-width="3" transform="rotate(-20 20 20)"/></svg>Start</button>${ap?`<span class="tbtn">${esc(ap.n)}</span>`:''}<span class="tray"><button class="traybtn" data-sound title="Sound ${S.sound?'on':'off'}"><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M3 8h4l5-4v12l-5-4H3z" fill="#000"/>${S.sound?'<path d="M14 7q2 3 0 6" stroke="#000" fill="none"/>':'<path d="M14 7l4 6M18 7l-4 6" stroke="#a00" stroke-width="1.6"/>'}</svg></button><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><rect x="2" y="3" width="10" height="8" fill="#008080" stroke="#000"/><rect x="8" y="9" width="10" height="8" fill="#008080" stroke="#000"/></svg><span data-k="clock">${clock5(S.t)}</span></span></div>`;
}
const STICKPOS=[[52,64,-3],[216,72,2],[56,240,2],[222,250,-2]];
function officeScene(){
 const st=P().where==='station',un=unread(),cands=S.cands.length,mug=S.mug&&S.mug.day===day()?S.mug.sips:0;
 const wall=st?'#262048':'#3a2a2a',wall2=st?'#1d1838':'#2e2020',desk1=st?'#4a4070':'#7a4a2e',desk2=st?'#2e2650':'#4e2e1c';
 const trophies=[S.stats.served>=10,S.stats.served>=50,S.stats.served>=150,S.rep>=80,S.prop>=1,S.prop>=2];
 let s=`<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" class="osvg" aria-hidden="false" role="img" aria-label="Your office desk"><defs>
 <linearGradient id="ow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${wall}"/><stop offset="1" stop-color="${wall2}"/></linearGradient>
 <linearGradient id="od" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${desk1}"/><stop offset="1" stop-color="${desk2}"/></linearGradient>
 <linearGradient id="osky" x1="0" y1="0" x2="0" y2="1">${st?'<stop offset="0" stop-color="#03020c"/><stop offset="1" stop-color="#241466"/>':'<stop offset="0" stop-color="#ff6a4a"/><stop offset=".6" stop-color="#ffab5e"/><stop offset="1" stop-color="#ffe0a0"/>'}</linearGradient>
 <radialGradient id="olamp" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#fff3c4" stop-opacity=".45"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
 <radialGradient id="oglow"><stop offset="0" stop-color="#38e8ff" stop-opacity=".25"/><stop offset="1" stop-color="#38e8ff" stop-opacity="0"/></radialGradient>
 <pattern id="cork" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#b9874f"/><circle cx="3" cy="4" r="1.2" fill="#a0703e"/><circle cx="9" cy="9" r="1" fill="#cf9d62"/></pattern>
 <pattern id="wood" width="200" height="30" patternUnits="userSpaceOnUse"><rect width="200" height="30" fill="none"/><path d="M0 15 q50 -6 100 0 t100 0" stroke="#0002" fill="none" stroke-width="2"/></pattern>
 </defs>
 <rect x="-2000" y="-400" width="5600" height="1040" fill="url(#ow)"/>
 ${st?'':'<rect x="-2000" y="440" width="5600" height="200" fill="#0002"/>'}
 <rect x="-2000" y="626" width="5600" height="16" fill="${desk2}"/>
 <rect x="-2000" y="640" width="5600" height="700" fill="url(#od)"/><rect x="-2000" y="640" width="5600" height="700" fill="url(#wood)"/>`;
 // window
 s+=`<g><rect x="1236" y="36" width="336" height="276" rx="8" fill="#140f24"/><rect x="1248" y="48" width="312" height="252" fill="url(#osky)"/>`;
 if(st){let sd=5;const r=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<46;i++)s+=`<circle cx="${(1250+r()*308).toFixed(0)}" cy="${(50+r()*246).toFixed(0)}" r="${(r()*1.6+.4).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.6).toFixed(2)}"/>`;s+=`<circle cx="1330" cy="250" r="70" fill="#d1604a"/><path d="M1260 250 a70 70 0 0 0 140 0" fill="#9c3a2a"/><ellipse cx="1330" cy="250" rx="110" ry="16" fill="none" stroke="#ffd9a8" stroke-width="3" opacity=".6" transform="rotate(-10 1330 250)"/>`}
 else s+=`<circle cx="1480" cy="110" r="26" fill="#fff4d6"/><polygon points="1248,300 1248,210 1330,180 1400,226 1500,190 1560,214 1560,300" fill="#b4502f"/><polygon points="1248,300 1248,256 1380,240 1560,262 1560,300" fill="#8e3a1f"/>`;
 s+=`<g><path d="M0 0 l30 -6 l-8 10z" fill="${st?'#c9d2ff':'#3a2b22'}"/><animateMotion dur="13s" repeatCount="indefinite" path="M1230 ${st?120:140} L1580 ${st?90:120}"/></g><line x1="1404" y1="48" x2="1404" y2="300" stroke="#140f24" stroke-width="8"/><rect x="1248" y="48" width="312" height="252" fill="#fff" opacity=".05"/><rect x="1228" y="306" width="352" height="16" rx="4" fill="#140f24"/></g>`;
 // calendar
 s+=`<g class="hot" data-app="ledger" role="button" aria-label="Calendar: open the ledger"><title>Calendar (opens the Ledger)</title><rect x="1262" y="360" width="150" height="176" fill="#f4ecff" stroke="#140f24" stroke-width="4"/><rect x="1262" y="360" width="150" height="40" fill="#ff4f6d"/><text x="1337" y="388" text-anchor="middle" font-family="Pixelify Sans" font-size="22" fill="#fff">DAY</text><text x="1337" y="482" text-anchor="middle" font-family="VT323" font-size="100" fill="#140f24">${day()}</text><text x="1337" y="516" text-anchor="middle" font-family="VT323" font-size="20" fill="#6a5a7a">${['MON','TUE','WED','THU','FRI','SAT','SUN'][(day()-1)%7]}DAY</text><circle cx="1290" cy="364" r="5" fill="#140f24"/><circle cx="1384" cy="364" r="5" fill="#140f24"/></g>`;
 // trophy shelf
 s+=`<rect x="1430" y="520" width="150" height="10" fill="${desk2}"/>`;
 trophies.forEach((on,i)=>{if(!on)return;const x=1446+(i%3)*48,y=i<3?520:470;if(i>=3)return;s+=`<g transform="translate(${x},${y})"><path d="M-12 -40 h24 v10 a12 12 0 0 1 -24 0z" fill="#ffd23f"/><rect x="-3" y="-20" width="6" height="10" fill="#ffd23f"/><rect x="-10" y="-10" width="20" height="10" fill="#6a5a7a"/></g>`});
 if(trophies[3]||trophies[4]||trophies[5])s+=`<g transform="translate(1505,470)"><rect x="-60" y="-120" width="120" height="78" fill="#140f24" stroke="#ffd23f" stroke-width="3"/><text y="-90" text-anchor="middle" font-family="Pixelify Sans" font-size="14" fill="#ffd23f">${trophies[5]?'GRAND DOCK':trophies[4]?'ORBITAL PORT':'TOP RATED'}</text><text y="-66" text-anchor="middle" font-family="VT323" font-size="16" fill="#f4ecff">EST. DAY 1</text></g>`;
 // corkboard
 s+=`<rect x="30" y="40" width="380" height="390" rx="6" fill="#6b4a2e"/><rect x="42" y="52" width="356" height="366" fill="url(#cork)"/>`;
 s+=`<g transform="translate(330,386)"><rect x="-38" y="-24" width="76" height="40" fill="#f4ecff" transform="rotate(4)"/><text x="0" y="0" text-anchor="middle" font-family="VT323" font-size="15" fill="#140f24" transform="rotate(4)">GUILD CERT.</text></g>`;
 // lamp light
 s+=`<g class="hot" data-lamp role="button" aria-label="Desk lamp: turn ${S.lampOff?'on':'off'}"><title>Desk lamp</title>${S.lampOff?'':'<polygon points="150,480 210,480 400,900 -60,900" fill="url(#olamp)" opacity=".7"/>'}<rect x="40" y="704" width="120" height="22" rx="8" fill="#ff4fa3"/><path d="M100 706 L70 560 L170 470" stroke="#ff4fa3" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M140 446 L216 470 L196 506 L126 482Z" fill="#ff4fa3"/><ellipse cx="180" cy="490" rx="26" ry="8" fill="${S.lampOff?'#5a4a6a':'#fff3c4'}" transform="rotate(20 180 490)"/></g>`;
 // phone
 s+=`<g class="hot" data-app="mail" role="button" aria-label="Phone: ${un} new messages"><title>Phone (opens Mail)</title><path d="M180 770 q-30 40 20 70 t120 -10" stroke="#140f24" stroke-width="4" fill="none"/><rect x="170" y="700" width="150" height="74" rx="14" fill="#d8d0bb"/><rect x="164" y="680" width="162" height="32" rx="16" fill="#c4b99c"/><rect x="200" y="722" width="90" height="40" rx="4" fill="#bdb399"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${206+c*28}" y="${726+r*12}" width="20" height="8" rx="2" fill="#f4ecff"/>`).join('')).join('')}<circle cx="304" cy="722" r="7" fill="${un?'#ff4f6d':'#5a4a4a'}">${un?'<animate attributeName="opacity" values="1;.2;1" dur="1s" repeatCount="indefinite"/>':''}</circle>${un?`<text x="304" y="704" text-anchor="middle" font-family="Pixelify Sans" font-size="16" fill="#ff4f6d">${un}</text>`:''}</g>`;
 // in-tray
 s+=`<g class="hot" data-app="hire" role="button" aria-label="In-tray: ${cands} job applications"><title>In-tray (opens Hiring)</title><path d="M340 760 l20 -40 h160 l-10 40z" fill="#3a3550"/>${Array.from({length:Math.min(cands,5)},(_,i)=>`<rect x="${362+i*2}" y="${734-i*5}" width="140" height="8" fill="#f4ecff" transform="rotate(${i%2?-2:2} 430 730)"/>`).join('')}<rect x="340" y="756" width="172" height="18" rx="3" fill="#4a4570"/><text x="426" y="770" text-anchor="middle" font-family="VT323" font-size="15" fill="#f4ecff">APPLICATIONS</text></g>`;
 // nameplate
 s+=`<g><path d="M150 880 l20 -46 h250 l20 46z" fill="#140f24"/><rect x="176" y="840" width="238" height="30" fill="#ffd23f"/><text x="295" y="862" text-anchor="middle" font-family="Pixelify Sans" font-size="20" fill="#140f24">THE BOSS</text></g>`;
 // monitor glow + monitor
 s+=`<ellipse cx="800" cy="340" rx="560" ry="380" fill="url(#oglow)"/>`;
 s+=`<g><rect x="726" y="640" width="148" height="44" fill="#bdb399"/><path d="M660 700 L700 660 H900 L940 700Z" fill="#c4b99c"/><rect x="386" y="14" width="828" height="640" rx="34" fill="#d8d0bb"/><rect x="386" y="610" width="828" height="44" rx="20" fill="#c4b99c"/><rect x="420" y="44" width="760" height="572" rx="20" fill="#2b2a26"/>
 <text x="440" y="640" font-family="Chakra Petch" font-size="16" letter-spacing="3" fill="#6b6250">STARCOM 486</text>
 <g class="hot" data-power role="button" aria-label="Power button"><title>Power</title><rect x="1120" y="622" width="40" height="22" rx="4" fill="#bdb399" stroke="#8a826c"/><circle cx="1100" cy="633" r="5" fill="${crt==='off'?'#555':'#5f5'}"/></g>
 <g transform="translate(1186,96) rotate(8)"><rect width="74" height="70" fill="#ffd23f"/><text x="37" y="28" text-anchor="middle" font-family="VT323" font-size="15" fill="#3a2f1f">TYPE</text><text x="37" y="46" text-anchor="middle" font-family="VT323" font-size="15" fill="#3a2f1f">"HELP"</text><text x="37" y="62" text-anchor="middle" font-family="VT323" font-size="12" fill="#3a2f1f">in Terminal</text></g></g>`;
 // keyboard + mouse
 s+=`<g><path d="M560 720 L1040 720 L1070 812 L530 812Z" fill="#d8d0bb"/><path d="M530 812 L1070 812 L1070 826 L530 826Z" fill="#bdb399"/>${[0,1,2,3].map(r=>Array.from({length:14},(_,c)=>`<rect x="${566+c*33+r*-6}" y="${728+r*20}" width="27" height="15" rx="3" fill="${r===3&&c>3&&c<10?'#c4b99c':'#ece4cf'}"/>`).join('')).join('')}</g>`;
 s+=`<g><rect x="1100" y="724" width="150" height="110" rx="12" fill="#38e8ff" opacity=".35"/><path d="M1060 730 q-20 -40 -60 -12" stroke="#d8d0bb" stroke-width="4" fill="none"/><ellipse cx="1170" cy="776" rx="26" ry="36" fill="#d8d0bb"/><line x1="1170" y1="744" x2="1170" y2="770" stroke="#8a826c" stroke-width="2"/></g>`;
 // mug
 s+=`<g class="hot" data-mug role="button" aria-label="Coffee mug"><title>Coffee</title><rect x="1280" y="680" width="62" height="74" rx="8" fill="#ff8a2a"/><path d="M1342 696 a18 18 0 0 1 0 40" stroke="#ff8a2a" stroke-width="8" fill="none"/><ellipse cx="1311" cy="682" rx="31" ry="7" fill="${mug>=4?'#5a3a2a':'#3a1a0a'}"/><text x="1311" y="726" text-anchor="middle" font-family="Pixelify Sans" font-size="14" fill="#140f24">#1 BOSS</text>${mug>=4?'':'<path d="M1300 670 q-8 -14 0 -28 M1320 670 q8 -14 0 -28" stroke="#fff" stroke-width="3" fill="none" opacity=".5"><animate attributeName="opacity" values=".1;.6;.1" dur="2.4s" repeatCount="indefinite"/></path>'}</g>`;
 // photo frame
 s+=`<g class="hot" data-app="staff" role="button" aria-label="Team photo: open Staff"><title>Team photo (opens Staff)</title><rect x="1376" y="590" width="120" height="100" fill="#140f24"/><rect x="1386" y="600" width="100" height="80" fill="#7ad1ff"/>${S.staff.slice(0,4).map((p,i)=>`<circle cx="${1404+i*22}" cy="${638}" r="9" fill="${p.skin}"/><rect x="${1394+i*22}" y="648" width="20" height="32" rx="6" fill="${p.color}"/>`).join('')}<path d="M1436 690 l-20 40" stroke="#140f24" stroke-width="6"/></g>`;
 // radio = sound toggle
 s+=`<g class="hot" data-sound role="button" aria-label="Radio: sound ${S.sound?'on':'off'}"><title>Radio (sound ${S.sound?'on':'off'})</title><rect x="1440" y="736" width="150" height="86" rx="12" fill="#6a2ad1"/><rect x="1452" y="748" width="70" height="62" rx="6" fill="#3a1a7a"/>${[0,1,2,3,4].map(i=>`<line x1="1458" y1="${756+i*11}" x2="1516" y2="${756+i*11}" stroke="#140f24" stroke-width="4"/>`).join('')}<circle cx="1555" cy="766" r="14" fill="#ffd23f"/><circle cx="1555" cy="800" r="8" fill="${S.sound?'#4fffb0':'#555'}"/><line x1="1580" y1="736" x2="1600" y2="660" stroke="#a8b3c9" stroke-width="3"/>${S.sound?'<g opacity=".8"><path d="M1420 750 q-12 14 0 28" stroke="#ffd23f" stroke-width="3" fill="none"><animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite"/></path></g>':''}</g>`;
 // duck + pens + floppies
 s+=`<g class="hot" data-duck role="button" aria-label="Rubber duck"><title>Rubber duck</title><ellipse cx="1300" cy="846" rx="34" ry="20" fill="#ffd23f"/><circle cx="1318" cy="816" r="17" fill="#ffd23f"/><path d="M1332 814 l16 4 l-16 6z" fill="#ff8a2a"/><circle cx="1322" cy="810" r="3" fill="#140f24"/></g>`;
 s+=`<g><rect x="1194" y="590" width="40" height="56" rx="4" fill="#3a3550"/><line x1="1204" y1="592" x2="1198" y2="556" stroke="#ff4f6d" stroke-width="5"/><line x1="1214" y1="592" x2="1216" y2="550" stroke="#38e8ff" stroke-width="5"/><line x1="1224" y1="592" x2="1232" y2="560" stroke="#ffd23f" stroke-width="5"/></g>`;
 s+=`<g>${[0,1,2].map(i=>`<g transform="translate(${1400+i*16},${850-i*6}) rotate(${-8+i*6})"><rect width="58" height="58" fill="${['#140f24','#38e8ff','#ff4fa3'][i]}"/><rect x="12" width="34" height="20" fill="#a8b3c9"/><rect x="8" y="30" width="42" height="24" fill="#f4ecff"/></g>`).join('')}</g>`;
 if(S.lampOff)s+=`<rect x="-2000" y="-400" width="5600" height="1700" fill="#05030f" opacity=".45" pointer-events="none"/>`;
 return s+'</svg>';
}
function renderOffice(){
 const notes=stickies();
 return`<div class="officev${S.lampOff?' dark':''}">${officeScene()}<div class="ostage"><div class="screenwrap"><div class="screen">${screenHtml()}</div></div><div class="stickies">${notes.map((n,i)=>{const p=STICKPOS[i]||STICKPOS[0];return`<div class="sticky" style="background:${n.c};left:${(p[0]/16).toFixed(2)}%;top:${(p[1]/9).toFixed(2)}%;--r:${p[2]}deg">${n.title?`<b>${esc(n.title)}</b><br>`:''}${n.lines.map(l=>(n.title==='TO DO'?'- ':'')+esc(l)).join('<br>')}</div>`}).join('')}</div></div></div>`;
}
function fitScreen(){
 const w=document.querySelector('.screenwrap');if(!w)return;const sc=w.querySelector('.screen');
 const mob=innerWidth<900,LW=mob?560:760,LH=mob?720:570;
 sc.style.width=LW+'px';sc.style.height=LH+'px';
 const k=mob?w.clientWidth/LW:Math.min(w.clientWidth/LW,w.clientHeight/LH);
 sc.style.transform=`scale(${k})`;
 if(mob)w.style.height=(LH*k)+'px';else w.style.height='';
}
function serviceCost(id){return id==='basic'?150:Math.round(EQN[id].c*.1/10)*10}
function serviceEq(id){
 if(!hasEq(id))return'You don\'t own that.';
 const c=S.cond[id]??100;if(c>=100)return`${EQN[id].n} is already in perfect shape.`;
 const cost=serviceCost(id);if(S.money<cost)return`Servicing costs ${fmt(cost)}. You can't afford it.`;
 addMoney(-cost);S.cond[id]=100;sfx('good');dirty();return null;
}
function startMenu(){
 return`<div class="smenu" role="menu"><div class="sside">Star<b>DOS 95</b></div><div class="sitems">${APPS.map(x=>`<button role="menuitem" data-app="${x.id}"><svg viewBox="0 0 40 40">${x.ic}</svg>${x.n}</button>`).join('')}<hr><button role="menuitem" data-app="display"><svg viewBox="0 0 40 40">${DISPLAY.ic}</svg>Display settings</button><button role="menuitem" data-run><svg viewBox="0 0 40 40"><rect x="6" y="10" width="28" height="20" fill="#fff" stroke="#000" stroke-width="2"/><path d="M10 20h12" stroke="#000" stroke-width="2"/></svg>Run…</button><button role="menuitem" data-shut><svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="11" fill="none" stroke="#a00" stroke-width="3"/><path d="M20 6v14" stroke="#a00" stroke-width="3"/></svg>Shut Down…</button></div></div>`;
}
function dlgHtml(){
 const d=crtDlg;
 if(d.type==='run')return`<div class="dlgwin"><div class="wtitle"><span>Run</span><button data-dlgclose>x</button></div><div class="wbody"><p>Type the name of a program, and StarDOS will open it for you.</p><input type="text" id="runin" aria-label="Program name" placeholder="staff" autocomplete="off"><div class="row" style="margin-top:8px;justify-content:flex-end"><button data-runok>OK</button><button data-dlgclose>Cancel</button></div></div></div>`;
 if(d.type==='shut')return`<div class="dlgwin"><div class="wtitle"><span>Shut Down StarDOS</span><button data-dlgclose>x</button></div><div class="wbody"><p>Are you sure you want to shut down the computer? The shop keeps running without it.</p><div class="row" style="justify-content:flex-end"><button data-shutok>Yes</button><button data-dlgclose>No</button></div></div></div>`;
 return`<div class="dlgwin"><div class="wtitle"><span>${esc(d.title||'StarDOS')}</span><button data-dlgclose>x</button></div><div class="wbody"><p>${esc(d.text)}</p><div class="row" style="justify-content:flex-end"><button data-dlgclose>OK</button></div></div></div>`;
}
function runProgram(){
 const el=document.getElementById('runin');if(el)el.blur();const v=((el&&el.value)||'').trim().toLowerCase().replace(/\.exe$/,'');
 if(RUNMAP[v]){crtDlg=null;S.app=RUNMAP[v];S.mailOpen=null}
 else if(v==='doom')crtDlg={title:'DOOM.EXE',text:'Not enough memory to run DOOM.EXE. Try closing a bay or two.'};
 else if(['solitaire','minesweeper','sol','winmine','games'].includes(v))crtDlg={title:'Nice try',text:'There are ships waiting. Games are for the lunch break.'};
 else crtDlg={title:'Run',text:`Cannot find '${v||' '}'. Make sure you typed the name correctly, and then try again.`};
 dirty();
}
function reviewCard(r){
 return`<div class="card"><div class="between"><b>${esc(r.name)}</b><span class="mute">day ${r.day}</span></div>${starsSvg(r.stars,90)}<p style="margin:6px 0">${esc(r.text)}</p>${r.reply?`<div style="border-left:3px solid #000080;padding-left:8px"><b>Response from the owner:</b> ${esc(r.reply)}</div>`:`<div class="mute">Reply with:</div><div class="list" style="margin:4px 0 0">${respFor(r).map((o,i)=>`<button style="text-align:left" data-resp="${r.id}:${i}">${esc(o.t)}${o.cost?` (costs ${fmt(o.cost)})`:''}</button>`).join('')}</div>`}</div>`;
}
function skillBar(v){return`<span style="display:inline-block;width:70px" class="bar"><i style="width:${v*10}%"></i></span> ${v}`}
function appBody(a){
 if(a==='mail'){
  const open=S.mail.find(m=>m.id===S.mailOpen);
  if(open){open.read=true;return`<button data-mailback>&lt; Inbox</button><div class="card" style="margin-top:8px"><b>${esc(open.subj)}</b><div class="mute">From ${esc(open.from)} · day ${open.day}</div><p>${esc(open.body)}</p></div>`}
  return S.mail.length?S.mail.map(m=>`<div class="card" style="cursor:pointer" data-mail="${m.id}">${m.read?'':'<b>[NEW]</b> '}${esc(m.subj)}<div class="mute">${esc(m.from)} · day ${m.day}</div></div>`).join(''):'No mail.';
 }
 if(a==='staff'){
  return`<p>${S.staff.length}/${P().staff} staff. Payroll ${fmt(S.staff.reduce((x,s)=>x+s.wage,0))}/day.</p>`+S.staff.map(s=>`<div class="card"><div class="between"><b>${esc(s.name)}</b><span>${s.role==='mgr'?'MANAGER':'Technician'} · ${fmt(s.wage)}/day</span></div>
  <div class="mute">${esc(s.species)}${s.trait?' · '+TRAITS[s.trait].n+': '+TRAITS[s.trait].d:''}</div>
  <table><tr><td>Mechanical</td><td>${skillBar(s.mech)}</td><td>Electrical</td><td>${skillBar(s.elec)}</td></tr><tr><td>Diagnostics</td><td>${skillBar(s.diag)}</td><td>${s.role==='mgr'?'Leadership':'Jobs / errors'}</td><td>${s.role==='mgr'?skillBar(s.lead):s.done+' / '+s.mistakes}</td></tr>
  <tr><td>Morale</td><td class="${s.morale<.35?'bad':s.morale>.7?'ok':''}">${pct(s.morale)}</td><td>Fatigue</td><td><span style="display:inline-block;width:70px" class="bar"><i data-k="fat:${s.id}" style="width:${pct(s.fat)}"></i></span></td></tr></table>
  <div>${!avail(s)?`<span class="warn">On leave until day ${s.offTo}.</span> `:s.offFrom>day()?`<span class="warn">Leave booked: days ${s.offFrom}–${s.offTo}.</span> `:''}${s.role==='tech'?`Bay: ${S.bays.map((_,i)=>`<button data-assign="${s.id}:${i}" ${s.bay===i?'disabled':''}>${i+1}</button>`).join(' ')} <button data-assign="${s.id}:-1" ${s.bay<0?'disabled':''}>Bench</button>`:''}</div>
  <div class="row" style="margin-top:6px"><button data-dayoff="${s.id}" ${s.offFrom>day()||!avail(s)?'disabled':''}>Give tomorrow off</button><button data-raise="${s.id}">Raise +10%</button><button data-fire="${s.id}">Fire (${fmt(s.wage*3)})</button></div></div>`).join('');
 }
 if(a==='hire'){
  const left=3-(day()-S.candDay);
  return`<p>Job board refreshes in ${left} day${left===1?'':'s'}. Signing fee is four days' wages. ${S.staff.length}/${P().staff} staff.</p>${S.prop===0?'<p class="mute">Managers only apply to shops with three or more bays.</p>':''}`+(S.cands.map((c,i)=>`<div class="card"><div class="between"><b>${esc(c.name)}</b><span>${c.role==='mgr'?'MANAGER':'Technician'} · ${fmt(c.wage)}/day</span></div><div class="mute">${esc(c.species)}${c.trait?' · '+TRAITS[c.trait].n+': '+TRAITS[c.trait].d:''}</div>
  <table><tr><td>Mechanical</td><td>${skillBar(c.mech)}</td><td>Electrical</td><td>${skillBar(c.elec)}</td></tr><tr><td>Diagnostics</td><td>${skillBar(c.diag)}</td><td>${c.role==='mgr'?'Leadership':''}</td><td>${c.role==='mgr'?skillBar(c.lead):''}</td></tr></table>
  ${c.role==='mgr'?'<div class="mute">Can automate greeting, diagnosis, quoting and quality checks.</div>':''}
  <button data-hire="${i}" ${S.money<c.wage*4||S.staff.length>=P().staff?'disabled':''}>Hire (${fmt(c.wage*4)})</button></div>`).join('')||'No applicants right now.');
 }
 if(a==='shop'){
  const cbar=id=>{const c=Math.round(S.cond[id]??100);return`<div class="between" style="margin-top:4px"><span>Condition <span style="display:inline-block;width:90px" class="bar"><i style="width:${c}%;background:${c<30?'#a00':c<60?'#b80':'#000080'}"></i></span> ${c}%${c<30?' <span class="bad">WORN: slow, risky</span>':c<60?' <span class="warn">needs a service</span>':''}</span>${c<100?`<button data-service="${id}" ${S.money<serviceCost(id)?'disabled':''}>Service (${fmt(serviceCost(id))})</button>`:''}</div>`};
  return`<p>Equipment is shared by every bay. Every job wears it down a little. Worn gear is slower and causes more mistakes.</p><div class="card"><div class="between"><b>${esc(EQN.basic.n)}</b><span class="ok">OWNED</span></div><div>${esc(EQN.basic.d)}</div>${cbar('basic')}</div>`+EQ.filter(e=>e.c>0).map(e=>{const own=hasEq(e.id),lock=e.tier>S.prop;return`<div class="card"><div class="between"><b>${esc(e.n)}</b><span>${own?'<span class="ok">OWNED</span>':fmt(e.c)}</span></div><div>${esc(e.d)}</div>${own?cbar(e.id):lock?`<div class="warn">Needs ${e.tier===1?'an orbital port':'the grand dock'}.</div>`:`<button data-buy="${e.id}" ${S.money<e.c?'disabled':''}>Buy</button>`}</div>`}).join('');
 }
 if(a==='ledger'){
  return`<p>Cash: <b>${fmt(S.money)}</b> · Ships serviced: ${S.stats.served} · Lifetime income: ${fmt(S.stats.earned)}</p><p>Today so far: income ${fmt(S.today.inc)}, spending ${fmt(S.today.exp)}.</p><p>Daily costs: wages ${fmt(S.staff.reduce((x,s)=>x+s.wage,0))} + rent ${fmt(P().rent)}.</p>
  <table><tr><th>Day</th><th class="r">Income</th><th class="r">Spending</th><th class="r">Profit</th><th class="r">Rep</th></tr>${S.hist.map(h=>`<tr><td>${h.day}</td><td class="r">${fmt(h.inc)}</td><td class="r">${fmt(h.exp)}</td><td class="r ${h.inc-h.exp>=0?'ok':'bad'}">${fmt(h.inc-h.exp)}</td><td class="r">${h.rep>=0?'+':''}${h.rep}</td></tr>`).join('')||'<tr><td colspan="5">No history yet.</td></tr>'}</table>`;
 }
 if(a==='prop'){
  return PROPS.map((p,i)=>`<div class="card"><div class="between"><b>${esc(p.n)}</b><span>${i===S.prop?'<span class="ok">CURRENT</span>':i<S.prop?'Moved on':fmt(p.c)}</span></div><div>${p.bays} bay${p.bays>1?'s':''} · up to ${p.staff} staff · rent ${fmt(p.rent)}/day · ${p.where==='station'?'orbital station: bigger ships, richer customers, heavy equipment':'planet surface'}</div>${i===S.prop+1?`<button data-move="${i}" ${S.money<p.c||S.rep<(i===1?40:60)?'disabled':''}>Buy and move (${fmt(p.c)})</button> <span class="mute">Needs reputation ${i===1?40:60}.</span>`:''}</div>`).join('');
 }
 if(a==='mgr'){
  const m=S.staff.find(s=>s.role==='mgr');
  if(!m)return`<p>You don't have a manager.</p><p class="mute">${S.prop===0?'Move to an orbital port (three bays) and managers will start applying in the Hiring app.':'Check the Hiring app for manager applicants.'}</p>`;
  const tg=(k,l,d)=>`<div class="card"><label class="between"><span><b>${l}</b><br><span class="mute">${d}</span></span><input type="checkbox" data-mgr="${k}" ${S.mgr[k]?'checked':''}></label></div>`;
  return`<p>${esc(m.name)} · diagnostics ${m.diag}/10${avail(m)?'':' · <span class="warn">on leave</span>'}</p>`+
   tg('intake','Greet customers','Takes walk-ins straight into free bays.')+tg('assess','Assess ships','Scans every system. Accuracy depends on diagnostics skill.')+tg('quote','Write and agree quotes','Quotes everything found at the markup below and handles haggling.')+tg('qc','Check and hand back','Runs the quality check and hands the ship back.')+
   `<div class="card"><label>Manager markup <b id="mmk">×${S.mgr.markup.toFixed(2)}</b><input type="range" id="mmu" min="0.8" max="1.6" step="0.05" value="${S.mgr.markup}"></label></div>`;
 }
 if(a==='reviews'){
  const rv=S.reviews,avg=rv.length?rv.reduce((x,r)=>x+r.stars,0)/rv.length:0,need=rv.filter(r=>!r.reply);
  const list=S.revFilter==='need'?need:rv;
  return`<div class="card"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><b style="font-size:30px">${avg.toFixed(1)}</b> ${starsSvg(avg,110)}<br><span class="mute">${rv.length} review${rv.length===1?'':'s'} on GalaxyNet</span><br>Reputation score: <b>${Math.round(S.rep)}/100</b></div><div style="min-width:190px;flex:1;max-width:280px">${[5,4,3,2,1].map(k=>{const n=rv.filter(r=>r.stars===k).length;return`<div class="row" style="gap:6px;flex-wrap:nowrap"><span style="width:76px;white-space:nowrap">${k} star${k>1?'s':''}</span><span class="bar" style="flex:1"><i style="width:${rv.length?n/rv.length*100:0}%"></i></span><span style="width:20px;text-align:right">${n}</span></div>`}).join('')}</div></div></div>
  <div class="row" style="margin-bottom:8px"><button data-rf="all" ${S.revFilter!=='need'?'disabled':''}>All reviews</button><button data-rf="need" ${S.revFilter==='need'?'disabled':''}>Needs a reply (${need.length})</button></div>
  ${list.map(reviewCard).join('')||'<p>No reviews yet. Finish a few jobs and customers will start talking.</p>'}`;
 }
 if(a==='notepad')return`<div class="npbar">File Edit Search Help</div><textarea id="np" class="np" aria-label="Notes" spellcheck="false">${esc(S.notes)}</textarea>`;
 if(a==='recycle'){
  if(!S.bin.length)return`<p>The Recycle Bin is empty.</p><p class="mute">Somewhere, an invoice is gone forever.</p>`;
  return`<div class="row" style="justify-content:space-between;margin-bottom:8px"><span>${S.bin.length} object${S.bin.length>1?'s':''}</span><button data-binempty>Empty Recycle Bin</button></div>${S.bin.map(n=>{const b=BIN.find(x=>x.n===n);return`<div class="card" style="cursor:pointer" data-bin="${esc(n)}"><b>${esc(n)}</b>${S.binOpen===n&&b?`<p>${esc(b.t)}</p>`:''}</div>`}).join('')}`;
 }
 if(a==='display'){
  return`<p>Wallpaper</p><div class="row">${Object.keys(WALLS).map(k=>`<button data-wall="${k}" ${S.wall===k?'disabled':''}><span style="display:inline-block;width:28px;height:18px;vertical-align:middle;border:1px solid #000;background:${WALLS[k]}"></span> ${WALLN[k]}</button>`).join('')}</div><div class="card" style="margin-top:10px"><label class="between"><span>Starfield screensaver after 30 seconds</span><input type="checkbox" data-saver ${S.saver?'checked':''}></label></div>`;
 }
 if(a==='help'){
  return`<div class="card"><b>The service loop</b><p>1. Waiting room: greet the customer, listen to their complaints and bring the ship into a free bay.<br>2. Workshop: scan systems. Yellow-edged systems match what the customer complained about, but customers can be wrong, and some faults have no symptoms. Tick the systems you want or hit Scan all. Scans can miss things, so scanning again helps. A diagnostic scanner array makes scans much better.<br>3. Write a quote, set your markup, present it at the desk and haggle.<br>4. Assign mechanics to the bay. Electrical and mechanical skills matter. Tired or unhappy staff make more mistakes.<br>5. Check the work (or skip it), then hand the ship back and get paid.</p></div>
  <div class="card"><b>Reputation</b><p>Good, fair work raises it. Overcharging, slow service, missed faults and botched repairs lower it, often days later. Reputation brings more customers and unlocks property upgrades.</p></div>
  <div class="card"><b>Growing</b><p>Garage (2 bays) → orbital port (3 bays, reputation 40) → grand dock (5 bays, reputation 60). At the station you can hire a manager to automate the front desk, diagnosis, quoting and quality checks.</p></div>
  <div class="card"><b>Reviews</b><p>Customers post reviews on GalaxyNet. Click your reputation at the top, or open the Reviews app, to read them and reply. A good reply can win back an unhappy customer. A rude one will cost you.</p></div>
  <div class="card"><b>Ships</b><p>The garage sees skiffs, shuttles and couriers. The orbital port adds yachts and freighters. The grand dock brings corvettes, mining barges, custom racers and living Ondari bioships. Some customers ask for custom work like paint jobs and underglow.</p></div>
  <div class="card"><b>Lend a hand</b><p>Click the ship in the workshop to pitch in yourself. It speeds up scans, checks and repairs.</p></div>
  <div class="card"><b>Waiting room</b><p>Customers wait in the waiting room. Ask them to wait and they'll stay much longer, even overnight. Upgrades like a coffee machine or holo-TV keep everyone patient. Flip the sign in the window to CLOSED to stop walk-ins.</p></div>
  <div class="card"><b>Money</b><p>Wages and rent are paid at 20:00 each day. Go more than ₢3,000 into debt and the bank takes the shop.</p></div>`;
 }
 return'';
}

