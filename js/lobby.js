/* ---------- front desk: the waiting room ---------- */
const pfG=pf=>portrait(pf).replace(/^<svg[^>]*>|<\/svg>$/g,'');
const CHAT=["Nice place you've got. Smells like coolant and ambition.","My cousin says you're the best on the Rim. My cousin also eats rocks.","Is that coffee free? I'm asking for a friend. The friend is me.","I've been flying since I was three. Crashing since I was four.","Do you validate parking? Orbital parking?","Long day. Long week. Long light-year.","Your sign is very shiny. I approve of shiny.","I once outran a pirate cruiser in this thing. Well, she did. I screamed.","Are those magazines from this century?","I like your hat. Do you have a hat? You should get a hat."];
function lobbyPeople(){
 const tk=S.talk&&S.talk.jid;
 return S.jobs.filter(j=>(j.stage==='lobby'||j.stage==='talk'||j.stage==='ready')&&j.id!==tk);
}
function seatSpots(){
 const n=seats()-(S.lobby.sofa?2:0),sp=[];
 for(let i=0;i<n;i++)sp.push({x:584+i*58,y:372,kind:"chair"});
 if(S.lobby.sofa){sp.push({x:312,y:376,kind:'sofa'});sp.push({x:408,y:376,kind:'sofa'})}
 return sp;
}
function ghost(id,x,y,w,h){
 const l=LOBN[id];
 return`<g class="ghost" data-lobbybuy="${id}" role="button" aria-label="Buy ${esc(l.n)} for ${fmt(l.c)}"><title>${esc(l.n)}: ${esc(l.d)}</title><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#ffffff08" stroke="#a99cc9" stroke-width="2" stroke-dasharray="7 6"/><text x="${x+w/2}" y="${y+h/2-4}" text-anchor="middle" font-family="Pixelify Sans" font-size="26" fill="#a99cc9">+</text><text x="${x+w/2}" y="${y+h/2+18}" text-anchor="middle" font-family="VT323" font-size="17" fill="#a99cc9">${fmt(l.c)}</text></g>`;
}
function bubble(j,x,y){
 const st=j.stage,ico=st==='talk'?'$':st==='ready'?'✓':j.asked?'':'!';
 const col=st==='talk'?'#ffd23f':st==='ready'?'#4fffb0':j.asked?'#38e8ff':'#ff4fa3';
 let s=`<g class="bub2"><rect x="${x-14}" y="${y-24}" width="28" height="24" rx="7" fill="${col}" stroke="#140f24" stroke-width="2"/><path d="M${x-4} ${y} l4 6 l4 -6z" fill="${col}"/>`;
 s+=ico?`<text x="${x}" y="${y-6}" text-anchor="middle" font-family="Pixelify Sans" font-size="18" fill="#140f24">${ico}</text>`:`<path d="M${x-7} ${y-17} h11 v9 a5 5 0 0 1 -5 5 h-1 a5 5 0 0 1 -5 -5z M${x+4} ${y-15} a3 3 0 0 1 0 6" fill="#140f24" stroke="#140f24" stroke-width="1.5"/>`;
 if(st==='lobby'){const f=clamp(j.patience/(j.pat0||400),0,1);s+=`<rect x="${x-16}" y="${y+8}" width="32" height="5" rx="2" fill="#140f24"/><rect x="${x-15}" y="${y+9}" width="${(30*f).toFixed(1)}" height="3" rx="1.5" fill="${f>.5?'#4fffb0':f>.25?'#ffd23f':'#ff4f6d'}" data-k="pb:${j.id}"/>`}
 return s+'</g>';
}
function seatedCust(j,x,y,i){
 const pf=j.cust.pf,cl=`hsl(${pf.cloth},40%,26%)`;
 const act=j.stage==='lobby'?'greet':j.stage==='talk'?'quotetalk':'pickup';
 return`<g class="cust" data-${act}="${j.id}" role="button" aria-label="Talk to ${esc(j.cust.name)}" style="animation-delay:-${(j.id%7)*.45}s"><title>${esc(j.cust.name)}: ${esc(CLN[j.cls].n)}</title>
 <rect x="${x-18}" y="${y}" width="14" height="${430-y-6}" rx="4" fill="${cl}"/><rect x="${x+4}" y="${y}" width="14" height="${430-y-6}" rx="4" fill="${cl}"/><rect x="${x-22}" y="${424}" width="18" height="7" rx="3" fill="#140f24"/><rect x="${x+4}" y="${424}" width="18" height="7" rx="3" fill="#140f24"/>
 <g transform="translate(${x-34},${y-74}) scale(.34)">${pfG(pf)}</g>${bubble(j,x,y-80)}</g>`;
}
function deskScene(){
 const st=P().where==='station',L=S.lobby;
 const t=S.talk,tj=t&&t.jid?jobById(t.jid):null,pf=t?(t.type==='done'?t.pf:tj&&tj.cust.pf):null;
 const wall=st?'#221a40':'#4a2f2a',wall2=st?'#2a2150':'#5a3a31',flr=st?'#1a1430':'#2e1f1c',neon=st?'#38e8ff':'#ff8a2a';
 const best=techs().slice().sort((a,b)=>b.done-a.done)[0];
 let s=`<svg viewBox="0 0 1120 560" preserveAspectRatio="xMidYMid meet" id="desksvg" role="img" aria-label="The waiting room"><defs>
 <filter id="ng" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1">${st?'<stop offset="0" stop-color="#03020c"/><stop offset="1" stop-color="#241466"/>':'<stop offset="0" stop-color="#ff6a4a"/><stop offset=".55" stop-color="#ffab5e"/><stop offset="1" stop-color="#ffe0a0"/>'}</linearGradient>
 <pattern id="wp" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="${wall}"/><rect width="32" height="64" fill="${wall2}"/>${st?'<circle cx="16" cy="8" r="2" fill="#3a2f6e"/>':''}</pattern>
 <pattern id="fl" width="80" height="40" patternUnits="userSpaceOnUse"><rect width="80" height="40" fill="${flr}"/><rect width="40" height="20" fill="#0002"/><rect x="40" y="20" width="40" height="20" fill="#0002"/></pattern>
 <linearGradient id="ctr2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${st?'#3a3170':'#7a4a32'}"/><stop offset="1" stop-color="${st?'#1d1740':'#4a2a1c'}"/></linearGradient>
 <radialGradient id="lamp"><stop offset="0" stop-color="#fff3c4" stop-opacity=".25"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient>
 </defs>
 <rect x="-1400" y="-600" width="3920" height="1030" fill="url(#wp)"/>
 <rect x="-1400" y="430" width="3920" height="700" fill="url(#fl)"/>
 <rect x="-1400" y="-600" width="3920" height="620" fill="#120d22"/>
 <rect x="-1400" y="420" width="3920" height="12" fill="${st?'#14102a':'#2a1a14'}"/><rect x="-1400" y="418" width="3920" height="3" fill="${neon}" opacity=".7"/>
 ${[140,420,700,980].map(x=>`<rect x="${x-40}" y="18" width="80" height="6" rx="3" fill="#fff3c4"/><ellipse cx="${x}" cy="60" rx="140" ry="80" fill="url(#lamp)"/>`).join('')}`;
 // window + open sign
 s+=`<g><rect x="244" y="64" width="232" height="242" rx="10" fill="#120d22"/><rect x="254" y="74" width="212" height="222" fill="url(#wsky)"/>`;
 if(st){let sd=11;const r=()=>(sd=(sd*9301+49297)%233280)/233280;for(let i=0;i<40;i++)s+=`<circle cx="${(256+r()*208).toFixed(0)}" cy="${(76+r()*170).toFixed(0)}" r="${(r()*1.4+.4).toFixed(1)}" fill="#fff" opacity="${(.4+r()*.6).toFixed(2)}"/>`;
  s+=`<circle cx="420" cy="250" r="54" fill="#5a4ad1"/><path d="M366 250 a54 54 0 0 0 108 0" fill="#3a2a9c"/><ellipse cx="420" cy="250" rx="84" ry="12" fill="none" stroke="#ff4fa3" stroke-width="3" opacity=".7" transform="rotate(-12 420 250)"/>`}
 else s+=`<circle cx="300" cy="120" r="20" fill="#fff4d6"/><polygon points="254,296 254,220 320,196 380,236 466,206 466,296" fill="#b4502f"/><polygon points="254,296 254,256 360,244 466,262 466,296" fill="#8e3a1f"/><g><rect x="330" y="232" width="60" height="20" rx="4" fill="#3a2b22"/><circle cx="360" cy="232" r="14" fill="#3a2b22"/></g>`;
 s+=`<g><path d="M0 0 l26 -5 l-6 9z" fill="${st?'#c9d2ff':'#3a2b22'}"/><animateMotion dur="${st?14:18}s" repeatCount="indefinite" path="M240 ${st?150:110} L480 ${st?118:96}"/></g>`;
 s+=`<rect x="254" y="74" width="212" height="222" fill="#fff" opacity=".05"/><line x1="360" y1="74" x2="360" y2="296" stroke="#120d22" stroke-width="8"/><line x1="254" y1="185" x2="466" y2="185" stroke="#120d22" stroke-width="6"/></g>`;
 s+=`<g data-opensign="1" role="button" aria-label="Turn the sign to ${S.open?'closed':'open'}" style="cursor:pointer"><title>Click to ${S.open?'close up for the day (no new walk-ins)':'open the doors to new customers'}</title><line x1="330" y1="64" x2="320" y2="108" stroke="#999" stroke-width="2"/><line x1="390" y1="64" x2="400" y2="108" stroke="#999" stroke-width="2"/><rect x="300" y="104" width="120" height="44" rx="10" fill="#140a14" stroke="#333" stroke-width="2"/><text x="360" y="135" text-anchor="middle" font-family="Pixelify Sans" font-size="26" fill="${S.open?'#ff4fa3':'#6a5a7a'}" ${S.open?'filter="url(#ng)" class="flick"':''}>${S.open?'OPEN':'CLOSED'}</text></g>`;
 // arcade + vending
 if(L.arcade)s+=`<g class="arc"><rect x="30" y="210" width="92" height="220" rx="6" fill="#6a2ad1"/><path d="M30 250 l92 -14 v-26 h-92z" fill="#ff4fa3"/><text x="76" y="236" text-anchor="middle" font-family="Pixelify Sans" font-size="13" fill="#fff" transform="rotate(-8 76 236)">ASTEROID PANIC</text><rect x="42" y="256" width="68" height="58" fill="#05030f"/><g class="arcscr"><circle cx="60" cy="276" r="6" fill="none" stroke="#9dff5a" stroke-width="2"><animate attributeName="cx" values="50;100;50" dur="4s" repeatCount="indefinite"/></circle><path d="M76 304 l6 -10 l6 10z" fill="#38e8ff"/><circle cx="90" cy="268" r="3" fill="#ffd23f"><animate attributeName="cy" values="260;310" dur="1.4s" repeatCount="indefinite"/></circle></g><rect x="38" y="320" width="76" height="20" fill="#3a1a7a"/><circle cx="58" cy="330" r="5" fill="#ff4f6d"/><circle cx="76" cy="330" r="5" fill="#ffd23f"/><rect x="92" y="322" width="4" height="14" fill="#140f24"/><circle cx="94" cy="322" r="4" fill="#ff4f6d"/></g>`;
 else s+=ghost('arcade',30,230,92,200);
 if(L.vend)s+=`<g><rect x="134" y="196" width="98" height="234" rx="6" fill="#d13a3a"/><rect x="144" y="210" width="62" height="160" fill="#140f24"/>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${150+c*19}" y="${218+r*38}" width="14" height="24" rx="2" fill="${['#ffd23f','#4fffb0','#ff4fa3','#38e8ff'][(r+c)%4]}"/>`).join('')).join('')}<rect x="212" y="216" width="14" height="40" fill="#140f24"/><rect x="214" y="220" width="10" height="5" fill="#9dff5a"/><rect x="144" y="384" width="62" height="20" rx="3" fill="#140f24"/><text x="183" y="208" text-anchor="middle" font-family="Pixelify Sans" font-size="11" fill="#fff">SNAX</text></g>`;
 else s+=ghost('vend',138,230,90,200);
 // sofa or plain floor
 if(L.sofa)s+=`<g><rect x="250" y="318" width="220" height="64" rx="18" fill="#b0367a"/><rect x="242" y="350" width="34" height="74" rx="12" fill="#8e2a62"/><rect x="444" y="350" width="34" height="74" rx="12" fill="#8e2a62"/><rect x="270" y="372" width="180" height="40" rx="10" fill="#c94590"/><rect x="262" y="408" width="196" height="16" rx="5" fill="#6e1f4c"/></g>`;
 else s+=ghost('sofa',260,330,200,92);
 // tank
 if(L.tank)s+=`<g><rect x="488" y="196" width="68" height="234" rx="12" fill="#0a2a4a" stroke="#a8b3c9" stroke-width="5"/><rect x="494" y="204" width="56" height="200" rx="8" fill="#1a5a9a" opacity=".85"/>${[[506,330,0],[530,270,1.2],[514,230,2.1]].map(([x,y,d])=>`<g><animateTransform attributeName="transform" type="translate" values="0 0;0 -26;0 0" dur="${4+d}s" begin="-${d}s" repeatCount="indefinite"/><path d="M${x-8} ${y} a8 7 0 0 1 16 0z" fill="#ff9ad5" opacity=".9"/><path d="M${x-5} ${y} q-2 8 0 14 M${x} ${y} q2 10 0 16 M${x+5} ${y} q-2 8 0 13" stroke="#ff9ad5" stroke-width="1.5" fill="none"/></g>`).join('')}<circle cx="520" cy="380" r="3" fill="#cfe"><animate attributeName="cy" values="400;206" dur="3s" repeatCount="indefinite"/></circle><rect x="486" y="404" width="72" height="26" rx="4" fill="#2b2547"/></g>`;
 else s+=ghost('tank',488,250,68,180);
 // clock + now serving
 s+=`<g transform="translate(522,120)"><circle r="26" fill="#f4ecff" stroke="#120d22" stroke-width="5"/><line y2="-12" stroke="#120d22" stroke-width="4" stroke-linecap="round" data-k="wch"/><line y2="-19" stroke="#ff4f6d" stroke-width="2.5" stroke-linecap="round" data-k="wcm"/><circle r="3" fill="#120d22"/></g>`;
 s+=`<g transform="translate(600,40)"><rect width="104" height="54" rx="6" fill="#05030f" stroke="#3a2f5c" stroke-width="3"/><text x="52" y="18" text-anchor="middle" font-family="VT323" font-size="14" fill="#a99cc9">NOW SERVING</text><text x="52" y="46" text-anchor="middle" font-family="VT323" font-size="30" fill="#ff4f6d" filter="url(#ng)">${String((S.stats.served+1)%100).padStart(2,'0')}</text></g>`;
 // tv or posters
 if(L.tv){
  const news=['RIM RACING: Vexa Strand wins again','WEATHER: solar flares, light chance of meteors','MARKETS: hydrospanner futures up 3%','LOCAL: '+(S.stats.served)+' ships serviced at Orbital Mechanics Co.','SPORTS: zero-g handball final tonight','TRAFFIC: jump-gate 7 backed up for 40 light-minutes'];
  s+=`<g><rect x="604" y="112" width="232" height="148" rx="8" fill="#120d22"/><rect x="612" y="120" width="216" height="118" fill="#0a1a3a"/><g opacity=".9"><circle cx="680" cy="170" r="28" fill="#38e8ff" opacity=".3"><animate attributeName="r" values="22;30;22" dur="3s" repeatCount="indefinite"/></circle><rect x="660" y="150" width="40" height="40" rx="6" fill="#ff4fa3" opacity=".6"/><text x="770" y="160" text-anchor="middle" font-family="Pixelify Sans" font-size="16" fill="#fff">GNN</text><text x="770" y="182" text-anchor="middle" font-family="VT323" font-size="15" fill="#ffd23f">LIVE</text></g><clipPath id="tvc"><rect x="612" y="216" width="216" height="22"/></clipPath><rect x="612" y="216" width="216" height="22" fill="#d13a3a"/><text y="233" font-family="VT323" font-size="17" fill="#fff" clip-path="url(#tvc)"><animate attributeName="x" values="830;-1700" dur="30s" repeatCount="indefinite"/>${esc(news.join('   ◆   '))}</text><rect x="612" y="120" width="216" height="118" fill="url(#lamp)" opacity=".6"/><rect x="700" y="260" width="40" height="8" fill="#120d22"/></g>`;
 }else{
  s+=`<g transform="translate(620,124)"><rect width="70" height="96" fill="#f4ecff" stroke="#120d22" stroke-width="4"/><rect x="10" y="10" width="50" height="48" fill="#a8b3c9"/>${best?`<circle cx="35" cy="28" r="11" fill="${best.skin}"/><rect x="21" y="40" width="28" height="18" rx="5" fill="${best.color}"/>`:'<text x="35" y="42" text-anchor="middle" font-size="22" fill="#666">?</text>'}<text x="35" y="72" text-anchor="middle" font-family="VT323" font-size="12" fill="#3a2f1f">EMPLOYEE OF</text><text x="35" y="86" text-anchor="middle" font-family="VT323" font-size="14" fill="#3a2f1f">${esc(best?best.name.split(' ')[0].toUpperCase():'THE MONTH')}</text></g>`;
  s+=ghost('tv',712,118,118,110);
 }
 // chairs
 const spots=seatSpots();
 spots.filter(p=>p.kind==='chair').forEach(p=>{s+=`<rect x="${p.x-28}" y="${p.y-58}" width="56" height="60" rx="8" fill="${st?'#38e8ff':'#ff8a2a'}" opacity=".85"/><rect x="${p.x-30}" y="${p.y}" width="60" height="10" rx="4" fill="${st?'#1f9ab0':'#c4602a'}"/><rect x="${p.x-26}" y="${p.y+10}" width="4" height="${420-p.y-10}" fill="#120d22"/><rect x="${p.x+22}" y="${p.y+10}" width="4" height="${420-p.y-10}" fill="#120d22"/>`});
 // customers in seats
 const ppl=lobbyPeople();
 ppl.forEach((j,i)=>{const p=spots[i];if(p)s+=seatedCust(j,p.x,p.y-2,i);else{const x=500+((i-spots.length)%3)*-50;s+=`<g class="cust stand" data-${j.stage==='lobby'?'greet':j.stage==='talk'?'quotetalk':'pickup'}="${j.id}"><g transform="translate(${x-34},${300}) scale(.34)">${pfG(j.cust.pf)}</g><rect x="${x-14}" y="375" width="12" height="52" fill="#140f24"/><rect x="${x+2}" y="375" width="12" height="52" fill="#140f24"/>${bubble(j,x,294)}</g>`}});
 if(!ppl.length&&!t)s+=`<text x="${spots[0].x+60}" y="300" text-anchor="middle" font-family="Pixelify Sans" font-size="20" fill="#a99cc9" opacity=".8">${S.open?'Nobody waiting… yet':'Closed to new customers'}</text>`;
 // counter + sign
 s+=`<g><rect x="862" y="26" width="252" height="92" rx="12" fill="#05030f" stroke="#3a2f5c" stroke-width="3"/>
 <g filter="url(#ng)" fill="none" stroke-linecap="round"><circle cx="902" cy="72" r="16" stroke="#ff8a2a" stroke-width="3.5"/><ellipse cx="902" cy="72" rx="28" ry="8" stroke="#38e8ff" stroke-width="3" transform="rotate(-18 902 72)"/></g>
 <text x="940" y="70" font-family="Pixelify Sans" font-size="30" fill="#ffb27a" filter="url(#ng)">ORBITAL</text>
 <text x="941" y="98" font-family="Chakra Petch" font-weight="700" font-size="16" fill="#7af4ff" filter="url(#ng)" letter-spacing="2.6" class="flick">MECHANICS CO.</text></g>`;
 s+=`<g transform="translate(920,140)"><rect width="176" height="104" rx="6" fill="#05030f" stroke="#3a2f5c" stroke-width="3"/><text x="88" y="22" text-anchor="middle" font-family="Pixelify Sans" font-size="16" fill="#ffd23f">SERVICE MENU</text><text x="12" y="46" font-family="VT323" font-size="18" fill="#4fffb0">DIAGNOSTICS</text><text x="164" y="46" text-anchor="end" font-family="VT323" font-size="18" fill="#4fffb0">₢120</text><text x="12" y="66" font-family="VT323" font-size="18" fill="#4fffb0">LABOUR /HR</text><text x="164" y="66" text-anchor="end" font-family="VT323" font-size="18" fill="#4fffb0">₢${RATE}</text><g transform="translate(38,76)">${starsSvg(S.rep/20,100)}</g></g>`;
 if(pf){s+=`<g class="talker"><g transform="translate(906,152) scale(.86)">${pfG(pf)}</g></g>`}
 s+=`<rect x="852" y="322" width="290" height="14" rx="4" fill="${st?'#8a7ad1':'#c09060'}"/><rect x="860" y="336" width="276" height="96" fill="url(#ctr2)"/><rect x="860" y="400" width="276" height="10" fill="${neon}" opacity=".5"/><text x="998" y="380" text-anchor="middle" font-family="Pixelify Sans" font-size="20" fill="#f4ecff" opacity=".6">RECEPTION</text>`;
 s+=`<g transform="translate(1080,322)"><rect x="-26" y="-44" width="52" height="40" rx="4" fill="#d8d0bb"/><rect x="-21" y="-40" width="42" height="28" fill="#0b2a1e"/><text x="-17" y="-27" font-family="VT323" font-size="11" fill="#5f5">BAYS ${S.bays.filter(v=>v>=0).length}/${S.bays.length}</text><text x="-17" y="-17" font-family="VT323" font-size="11" fill="#5f5">${clock5(S.t)}</text></g>`;
 s+=`<g transform="translate(1030,322)"><rect x="-14" y="-3" width="28" height="4" rx="2" fill="#555"/><path d="M-11 -3 a11 11 0 0 1 22 0z" fill="#ffd23f"/><circle cy="-15" r="2.5" fill="#ffd23f"/></g>`;
 if(L.coffee)s+=`<g transform="translate(888,322)"><rect x="-22" y="-64" width="44" height="64" rx="5" fill="#3a3550"/><rect x="-16" y="-58" width="32" height="14" rx="3" fill="#38e8ff" opacity=".8"/><rect x="-8" y="-38" width="16" height="10" fill="#120d22"/><rect x="-7" y="-14" width="14" height="14" rx="2" fill="#f4ecff"/><path d="M-3 -18 q-4 -8 0 -16 M3 -18 q4 -8 0 -16" stroke="#fff" stroke-width="2" fill="none" opacity=".6"><animate attributeName="opacity" values=".1;.7;.1" dur="2s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 2;0 -4" dur="2s" repeatCount="indefinite"/></path></g>`;
 else s+=ghost('coffee',866,262,48,58);
 // coffee table + magazines
 s+=`<g><rect x="580" y="470" width="240" height="14" rx="5" fill="${st?'#3a3170':'#7a4a32'}"/><rect x="596" y="484" width="8" height="40" fill="#120d22"/><rect x="796" y="484" width="8" height="40" fill="#120d22"/>`;
 if(L.mags)s+=`<rect x="610" y="458" width="54" height="12" fill="#ff4fa3" transform="rotate(-4 637 464)"/><rect x="660" y="460" width="50" height="10" fill="#38e8ff" transform="rotate(5 685 465)"/><rect x="716" y="456" width="48" height="14" fill="#ffd23f"/><text x="740" y="467" text-anchor="middle" font-family="VT323" font-size="10" fill="#140f24">THRUST</text>`;
 s+=`</g>`;
 if(!L.mags)s+=ghost('mags',680,436,60,32).replace('font-size="26"','font-size="14"');
 // plant foreground
 s+=`<g transform="translate(46,560)"><path d="M-22 0 L-16 -46 L16 -46 L22 0Z" fill="#c4602a"/><rect x="-20" y="-50" width="40" height="8" rx="3" fill="#a04a20"/>${[[-30,-90,-30],[24,-100,25],[-6,-128,-5],[-40,-60,-55],[34,-66,50]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="34" fill="#3fbf6a" transform="rotate(${r} ${x} ${y})"/><path d="M0 -46 L${x} ${y}" stroke="#2a8a4a" stroke-width="3"/>`).join('')}</g>`;
 if(!S.open)s+=`<rect x="-1400" y="0" width="3920" height="560" fill="#000" opacity=".25" pointer-events="none"/>`;
 return s+'</svg>';
}
function vnBox(){
 const t=S.talk;const j=t&&t.jid?jobById(t.jid):null;
 if(t&&t.jid&&!j&&t.type!=='done')S.talk=null;
 const box=(who,txt,opts)=>`<div class="vn"><div class="vnname">${esc(who)}</div><div class="vntxt">${txt}</div><div class="vnopts">${opts}</div></div>`;
 const o=(attr,label,cls='')=>`<button class="${cls}" ${attr}><span class="tri">▶</span> ${label}</button>`;
 if(!S.talk){
  const n=S.jobs.filter(j=>j.stage==='lobby').length,q=S.jobs.filter(j=>j.stage==='talk').length,r=S.jobs.filter(j=>j.stage==='ready').length;
  const bits=[];if(n)bits.push(`<b class="pink">${n}</b> waiting to be seen`);if(q)bits.push(`<b class="warn">${q}</b> waiting on a quote`);if(r)bits.push(`<b class="ok">${r}</b> ready to collect`);
  return`<div class="vn idle"><div class="vntxt">${bits.length?'Click a customer in the waiting room to talk to them. '+bits.join(' · ')+'.':S.open?'The waiting room is quiet. Grab a coffee, or spruce the place up with an upgrade.':'The sign says CLOSED, so no new walk-ins. Click the sign in the window to open up again.'}</div></div>`;
 }
 if(t.type==='done'){
  return box(t.name,`<p>"${t.rep>=2?'Brilliant work, thanks! She purrs like a void-cat.':t.rep>=0?'Fine. Thanks.':'Hmph. Expensive. And slow.'}"</p><p class="small">Paid <b class="ok">${fmt(t.pay)}</b>. Reputation ${t.rep>=0?'+':''}${t.rep}${t.notes.length?' ('+t.notes.join(', ')+')':''}.${t.unfixed.length?` You told them about ${t.unfixed.length} fault${t.unfixed.length>1?'s':''} you couldn't fix here.`:''}</p>`,o('data-talk="close"','Next customer','pri'));
 }
 if(!j)return'';
 const c=j.cust,cl=CLN[j.cls],who=`${c.name} · ${c.species}`;
 if(t.say)return box(who,`<p>"${esc(t.say)}"</p>`,o('data-talk="back"','Anyway…'));
 if(t.type==='intake'){
  const fb=freeBays(),ok=canTake(j);
  let ops=ok?fb.map(b=>o(`data-takein="${b}"`,`"Let's take a look. Pull her into Bay ${b+1}."`,'pri')).join(''):o('disabled',`"She's too big for our lifts." (needs a heavy grav-lift)`);
  if(!j.asked)ops+=o('data-talk="wait"',fb.length?'"Grab a seat and a coffee, we\'ll be right with you."':'"All our bays are full. Can you wait? It\'s worth it."');
  if(!j.chatted)ops+=o('data-talk="chat"','"So, how\'s your day going?"');
  ops+=o('data-talk="turnaway"','"Sorry, we can\'t help you today."','bad');
  return box(who,`<p>"${esc(pick0(PERS[c.pers].hi,j.id))} I've got a ${esc(cl.n.toLowerCase())}${j.vip?', and the whole racing circuit is watching':''}."</p>${j.claims.map(x=>`<div class="quote">"${esc(x.txt)}"</div>`).join('')}${j.asked?'<p class="small cyan">They agreed to wait. They\'re in no rush now.</p>':''}`,ops);
 }
 if(t.type==='quote'){
  const tot=quoteTotal(j),lines=j.tasks.map(x=>`<li>${esc(x.n)}</li>`).join('');
  const qtxt=`<p class="small">You present the quote: <b class="warn">${fmt(tot)}</b>${j.discount?` (after ${pct(j.discount)} off)`:''}</p><ul class="qlist">${lines}</ul>`;
  if(t.step==='empty')return box(who,`<p>"You didn't find anything? Then what am I doing here?"</p>`,o('data-talk="fee"','Charge a ₢120 diagnostic fee')+o('data-talk="free"','"No charge. Fly safe."'));
  if(t.step==='accept')return box(who,qtxt+`<p>"${c.pers==='wealthy'?'Fine, fine. Just get it done.':'Okay, that sounds fair. Go ahead.'}"</p>`,o('data-talk="go"','Shake hands and start the work','pri'));
  if(t.step==='haggle'){
   const over=tot>c.budget;
   return box(who,qtxt+`<p>"${over?(c.pers==='thrifty'?'That is way more than I have.':'That\'s too steep. Can you do better?'):j.markup>1.45?'Are you serious? That\'s robbery.':'Hmm, I bet you can do better than that.'}"</p>`,
   o('data-talk="disc"','"I can knock off 10%."')+(j.tasks.some(x=>x.up||x.sev<=1)?o('data-talk="trim"','"Let\'s drop the optional and minor stuff."'):'')+o('data-talk="choose"','"Pick what you can afford, most urgent first."')+o('data-talk="firm"','"That\'s my price."','bad'));
  }
  if(t.step==='leave')return box(who,`<p>"Forget it. I'm taking my ship elsewhere."</p>`,o('data-talk="fee"','Charge a ₢120 diagnostic fee')+o('data-talk="free"','Let them go'));
 }
 if(t.type==='pickup'){
  return box(who,`<p>"Is she ready?"</p><p class="small">${j.tasks.filter(x=>x.done).length} fix${j.tasks.length>1?'es':''} completed. Total due <b class="warn">${fmt(quoteTotal(j)*(S.lobby.tank?1.05:1))}</b>${S.lobby.tank?' (with a tip)':''}.${j.qcDone?'':' <span class="bad">You never checked the work.</span>'}</p>`,o('data-talk="pay"','Hand over the keys and take payment','pri'));
 }
 return'';
}
function pick0(a,seed){return a[seed%a.length]}
function lobbyPanel(){
 const lob=S.jobs.filter(j=>j.stage==='lobby'),q=S.jobs.filter(j=>j.stage==='talk'),rd=S.jobs.filter(j=>j.stage==='ready');
 const row=(j,lab,act,extra='')=>`<div class="item"><div class="between"><div><b>${esc(j.cust.name)}</b><div class="mute sm">${esc(CLN[j.cls].n)}${j.vip?' · <span class="warn">VIP</span>':''}${j.bay>=0?' · Bay '+(j.bay+1):''}${j.asked?' · <span class="cyan">happy to wait</span>':''}</div></div><button class="sm ${S.talk&&S.talk.jid===j.id?'pri':''}" data-${act}="${j.id}">${lab}</button></div>${extra}</div>`;
 const pm=patMult();
 return`<div class="between"><h2>Waiting room</h2><button class="sm ${S.open?'ok2':'bad'}" data-opensign="1">${S.open?'● Open':'○ Closed'}</button></div>
 <div class="mute sm">${lob.length}/${seats()} seats taken · patience ×${pm.toFixed(2)}</div>
 <h3>To be seen (${lob.length})</h3><div class="list">${lob.map(j=>row(j,'Talk','greet',`<div class="bar" title="Patience"><i data-k="pat:${j.id}" style="width:${pct(clamp(j.patience/(j.pat0||400),0,1))}"></i></div>`)).join('')||'<span class="mute sm">Nobody waiting.</span>'}</div>
 ${q.length?`<h3>Quote ready to discuss</h3><div class="list">${q.map(j=>row(j,'Talk','quotetalk')).join('')}</div>`:''}
 <h3>Ready for pickup (${rd.length})</h3><div class="list">${rd.map(j=>row(j,'Hand back','pickup')).join('')||'<span class="mute sm">None yet.</span>'}</div>
 ${S.mgr.intake&&manager()?'<p class="mute sm">Your manager is greeting customers and filling free bays.</p>':''}
 <h3 style="margin-top:14px">Upgrades</h3><div class="upgrid">${LOBBY.map(l=>{const own=!!S.lobby[l.id];return`<div class="upg ${own?'own':''}"><div class="between"><b>${esc(l.n)}</b>${own?'<span class="ok sm">OWNED</span>':`<button class="sm pri" data-lobbybuy="${l.id}" ${S.money<l.c?'disabled':''}>${fmt(l.c)}</button>`}</div><div class="mute sm">${esc(l.d)}</div></div>`}).join('')}</div>`;
}
function buyLobby(id){
 const l=LOBN[id];if(!l||S.lobby[id])return;
 if(S.money<l.c){toast(`You need ${fmt(l.c)} for the ${l.n.toLowerCase()}.`,'badt');return}
 addMoney(-l.c);S.lobby[id]=1;sfx('win');toast(`New in the waiting room: ${l.n}!`,'good');dirty();
}
function talkAct(a){
 const t=S.talk;const j=t&&t.jid?jobById(t.jid):null;
 if(a==='close'){S.talk=null;dirty();return}
 if(!j){S.talk=null;dirty();return}
 if(a==='back'){t.say=null;dirty();return}
 if(a==='chat'){j.chatted=true;j.patience+=90;t.say=pick(CHAT);dirty();return}
 if(a==='wait'){j.asked=true;j.patience+=600;S.talk=null;toast(`${j.cust.name} is happy to wait.`,'good');dirty();return}
 if(a==='turnaway'){leave(j);toast(`${j.cust.name} left.`);return}
 if(a==='go'){acceptQuote(j);return}
 if(a==='fee'){declineAll(j,120);S.talk=null;return}
 if(a==='free'){addRep(1);declineAll(j,0);S.talk=null;return}
 if(a==='pay'){finalize(j,false);dirty();return}
 j.haggles=(j.haggles||0)+1;
 const b=j.cust.budget;
 if(a==='disc'){j.discount=Math.min(.3,j.discount+.1);t.step=quoteTotal(j)<=b*1.03||(R()<.35&&quoteTotal(j)<=b*1.15)?'accept':(j.haggles>=3?'leave':'haggle')}
 if(a==='trim'){j.tasks=j.tasks.filter(x=>!x.up&&x.sev>1);if(!j.tasks.length){t.step='empty'}else t.step=quoteTotal(j)<=b?'accept':'haggle'}
 if(a==='choose'){j.tasks.sort((x,y)=>y.sev-x.sev);while(j.tasks.length&&quoteTotal(j)>b)j.tasks.pop();t.step=j.tasks.length?'accept':'leave'}
 if(a==='firm'){const tot=quoteTotal(j);t.step=(tot<=b*1.2&&R()<(j.cust.pers==='wealthy'?.75:.4))?'accept':'leave';if(t.step==='leave')addRep(-1)}
 dirty();
}
function renderDesk(){
 return`<div class="deskv"><div class="scene2">${deskScene()}</div>${vnBox()}</div><aside class="panel side">${lobbyPanel()}</aside>`;
}
function lobbyAnim(){}
