/* ---------- HUD, views, layout ---------- */
function needsDesk(){return S.jobs.filter(j=>j.stage==='lobby'||j.stage==='ready'||j.stage==='talk').length}
function needsShop(){return S.jobs.filter(j=>(j.stage==='assess'&&!S.mgr.assess)||(j.stage==='quote')||(j.stage==='qc'&&!S.mgr.qc&&!j.qc)).length}
function unread(){return S.mail.filter(m=>!m.read).length}
const TABIC={
 office:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" fill="currentColor"/><rect x="5" y="6" width="14" height="8" fill="#140f24"/><rect x="9" y="17" width="6" height="3" fill="currentColor"/></svg>',
 shop:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3 17.7 6.3 21l6.3-6.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z" fill="currentColor"/></svg>',
 desk:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="12" width="18" height="3" rx="1" fill="currentColor"/><rect x="5" y="15" width="3" height="6" fill="currentColor"/><rect x="16" y="15" width="3" height="6" fill="currentColor"/><circle cx="12" cy="6" r="3.5" fill="currentColor"/></svg>'
};
function hud(){
 const h=$('#hud');h.hidden=false;$('#status').hidden=false;
 const sp=[[0,'❚❚'],[1,'▶'],[2,'▶▶'],[4,'▶▶▶']];
 const dp=clamp((mins()-480)/720,0,1);
 h.innerHTML=`<div class="logo"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="9" fill="#ff8a2a"/><ellipse cx="20" cy="20" rx="18" ry="6" fill="none" stroke="#38e8ff" stroke-width="3" transform="rotate(-20 20 20)"/></svg><span>ORBITAL<b>MECHANICS CO.</b></span></div>
 <div class="lcd" id="mnybox"><small>CREDITS</small><span class="lcdv mny" data-k="money">${fmt(S.money)}</span></div>
 <button class="lcd repb" id="repb" title="See your reviews"><small>REPUTATION</small><span class="lcdv">${starsSvg(S.rep/20,74)} <b class="rp" data-k="rep">${Math.round(S.rep)}</b></span></button>
 <div class="lcd clockbox"><small>DAY ${day()} · ${esc(P().short.toUpperCase())}</small><span class="lcdv"><span class="clk" data-k="clock">${clock5(S.t)}</span><span class="daybar" title="Working day: 08:00 to 20:00"><i data-k="daybar" style="width:${pct(dp)}"></i></span></span></div>
 <div class="speed" role="group" aria-label="Game speed">${sp.map(([v,l])=>`<button class="${S.speed===v?'on':''}" data-speed="${v}" aria-label="${v?'Speed '+v+'x':'Pause'}" title="${v?v+'x speed':'Pause (space)'}">${l}</button>`).join('')}</div>
 <nav class="tabs">${[['office','Office',unread()+badRevs()],['shop','Workshop',needsShop()],['desk','Waiting room',needsDesk()]].map(([v,l,n],i)=>`<button class="${view===v?'on':''}" data-go="${v}" title="${l} (${i+1})">${TABIC[v]}<span class="tl">${l}</span>${n?`<span class="badge">${n}</span>`:''}</button>`).join('')}</nav>
 <button class="sndb" data-sound aria-label="Sound ${S.sound?'on':'off'}" title="Sound ${S.sound?'on':'off'}">${S.sound?'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8q3 4 0 8M18.5 6q5 6 0 12" stroke="currentColor" stroke-width="2" fill="none"/></svg>':'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" stroke-width="2"/></svg>'}</button>`;
 h.querySelectorAll('[data-speed]').forEach(b=>b.onclick=()=>{S.speed=+b.dataset.speed;sfx('click');dirty()});
 h.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{sfx('click');go(b.dataset.go)});
 h.querySelector('#repb').onclick=()=>{S.app='reviews';S.revFilter='all';sfx('click');go('office')};
 h.querySelector('[data-sound]').onclick=toggleSound;
}
function toggleSound(){S.sound=!S.sound;if(S.sound)sfx('ding');dirty()}
function youTxt(){
 const y=S.you;if(!y)return'You: free';
 const j=jobById(y.jid);return`You: ${y.kind==='scan'?'scanning '+SYSN[y.sys].toLowerCase():'checking work'} in Bay ${j?j.bay+1:'?'} (${y.left}m)`;
}
function mgrTxt(){const m=manager();if(!m)return'';const y=S.mgrBusy;if(!y)return`${m.name.split(' ')[0]} (manager): free`;const j=jobById(y.jid);return`${m.name.split(' ')[0]} (manager): ${y.kind==='scan'?'scanning '+SYSN[y.sys].toLowerCase():'checking work'} in Bay ${j?j.bay+1:'?'}`}
function flagTxt(){const f=[];if(!S.open)f.push('Closed to walk-ins');if(S.outUntil>S.t)f.push('Power out');if(S.partsMod<1)f.push('Parts sale');if(S.partsMod>1)f.push('Parts embargo');if(S.slowUntil>S.t)f.push('Void-mites');return f.join(' · ')}
function bayPct(b){const j=bayJob(b);if(!j)return 0;if(j.stage==='work')return jobPct(j);if(j.stage==='assess'||j.stage==='quote')return Object.keys(j.scan).length/SYS.length;if(j.stage==='qc'||j.stage==='ready')return 1;return 0}
function live(){
 if(!S||view==='title')return;
 document.querySelectorAll('[data-k]').forEach(el=>{
  const k=el.dataset.k;
  if(k==='money')el.textContent=fmt(S.money);
  else if(k==='rep')el.textContent=Math.round(S.rep);
  else if(k==='clock')el.textContent=clock5(S.t);
  else if(k==='daybar')el.style.width=pct(clamp((mins()-480)/720,0,1));
  else if(k==='wch')el.setAttribute('transform',`rotate(${(mins()/60%12)*30})`);
  else if(k==='wcm')el.setAttribute('transform',`rotate(${(mins()%60)*6})`);
  else if(k==='you')el.textContent=youTxt();
  else if(k==='mgr')el.textContent=mgrTxt();
  else if(k==='flags')el.textContent=flagTxt();
  else if(k.startsWith('holo'))el.textContent=holoText(+k.slice(4));
  else if(k.startsWith('bp:'))el.style.width=pct(bayPct(+k.slice(3)));
  else if(k.startsWith('tp:')){const[,jid,ti]=k.split(':');const j=jobById(+jid);if(j&&j.tasks[ti])el.style.width=pct(j.tasks[ti].prog/j.tasks[ti].h)}
  else if(k.startsWith('pat:')){const j=jobById(+k.slice(4));if(j)el.style.width=pct(clamp(j.patience/(j.pat0||400),0,1))}
  else if(k.startsWith('pb:')){const j=jobById(+k.slice(3));if(j){const f=clamp(j.patience/(j.pat0||400),0,1);el.setAttribute('width',(30*f).toFixed(1));el.setAttribute('fill',f>.5?'#4fffb0':f>.25?'#ffd23f':'#ff4f6d')}}
  else if(k.startsWith('fat:')){const s=S.staff.find(s=>s.id===+k.slice(4));if(s)el.style.width=pct(s.fat)}
 });
}
function go(v){view=v;startOpen=false;dirty()}
function render(){
 if(view==='title'){renderTitle();return}
 hud();
 const V=$('#view');V.className='v-'+view;
 if(view==='shop')V.innerHTML=renderShop();
 else if(view==='desk')V.innerHTML=renderDesk();
 else V.innerHTML=renderOffice();
 bindView(V);
 if(view==='shop'){actorSig='';mountActors()}
 if(view==='office'){fitScreen();if(S.app==='term')termAfterRender()}
 live();
}
let tsId=0;
function renderTitle(){
 $('#hud').hidden=true;$('#status').hidden=true;
 const V=$('#view');V.className='v-title';
 const ship=`<svg viewBox="0 0 640 280" class="tship" aria-hidden="true"><defs><radialGradient id="teng"><stop offset="0" stop-color="#fff2c0"/><stop offset=".4" stop-color="#ff9a3a" stop-opacity=".9"/><stop offset="1" stop-color="#ff4f2a" stop-opacity="0"/></radialGradient></defs><ellipse cx="320" cy="250" rx="200" ry="20" fill="#000" opacity=".35"/><g class="tbob"><g transform="matrix(2.2,1.1,-2.2,1.1,320,120)">${shipShape('courier',20,true)}<ellipse cx="-78" cy="-25" rx="14" ry="9" fill="url(#teng)"/><ellipse cx="-78" cy="25" rx="14" ry="9" fill="url(#teng)"/></g></g></svg>`;
 V.innerHTML=`<div class="title"><div class="stars s1"></div><div class="stars s2"></div><div class="tgrid"></div><div class="tcard">${ship}<h1><span>ORBITAL</span><b>MECHANICS CO.</b></h1>
 <p class="tag">Fix starships. Keep customers happy. Build an empire, one bolt at a time.</p>
 <div class="tbtns"><button class="pri big" id="ng">▶ New game</button>${hasSave()?'<button class="big" id="cg">Continue</button>':''}</div>
 <p class="press">INSERT COIN</p>
 <p class="tfoot">Saves automatically at the start of each day, in this browser only. · v3</p></div></div>`;
 $('#ng').onclick=()=>{newGame();view='desk';sfx('win');dirty();welcome()};
 const c=$('#cg');if(c)c.onclick=()=>{if(load()){view='desk';S.speed=1;sfx('win');dirty()}};
}
function welcome(){
 modal(`<h2>Welcome to Orbital Mechanics Co.!</h2>
 <p>You did it. The keys to a dusty little two-bay garage on Ruskin's Rest are finally yours. Tekka and Juno have the coffee on, the tool wall is (mostly) organised, and your first customer is already circling to land.</p>
 <div class="steps">${[
  ['Waiting room',"Say hello, hear what's bugging them, and roll their ship into a bay. Busy? Ask them to wait. Most people will."],
  ['Workshop',"Scan the systems to find what's really wrong. Click the ship to lend a hand and speed things up."],
  ['Quote','Pick the fixes, set a fair price, and talk it through at the counter.'],
  ['Repairs','Put your crew on the job. Everyone slips up now and then, so check their work.'],
  ['Office','Your trusty StarDOS computer handles hiring, gear, mail, reviews and the books. Poke around. It knows things.']
 ].map((x,i)=>`<div class="step"><span class="n">${i+1}</span><div><b>${x[0]}</b>${x[1]}</div></div>`).join('')}</div>
 <p class="mute">Look after your customers and they'll look after you. Wages and rent go out at 20:00 each night. Good luck, boss!</p>
 <div class="opts"><button class="pri" id="ok">Open the doors</button></div>`,el=>el.querySelector('#ok').onclick=closeModal);
}

/* ----- workshop ----- */
function stageName(j){return{lobby:'lobby',assess:'diagnosis',quote:'quote',talk:'with customer',work:'repairing',qc:'quality check',ready:'ready'}[j.stage]}
function renderShop(){
 if(S.bay>=S.bays.length)S.bay=0;
 const b=S.bay,j=bayJob(b);
 const hint=j?(S.you&&S.you.jid===j.id?'Click the ship to help yourself go faster':j.stage==='work'?'Click the ship to lend your crew a hand':j.stage==='assess'?'Pick systems to scan on the right':''):'';
 return`<aside class="rail">${bayCards()}${crewCards(b)}</aside>
 <div class="scene3"><div class="scenelab"><b>BAY ${b+1}</b>${j?` · ${esc(j.cust.name)}'s ${esc(CLN[j.cls].n.toLowerCase())}`:''}</div>${bayScene(b)}${hint?`<div class="scenehint">${hint}</div>`:''}</div>
 <aside class="panel side">${bayPanel(b,j)}</aside>`;
}
function bayCards(){
 return`<h3>Bays</h3><div class="baycards">${S.bays.map((v,i)=>{const j=bayJob(i),crew=S.staff.filter(s=>s.role==='tech'&&s.bay===i&&avail(s));
  return`<button class="baycard ${i===S.bay?'on':''} ${j?'st-'+j.stage:''}" data-bay="${i}"><span class="between"><b>BAY ${i+1}</b><span class="chip">${j?stageName(j):'empty'}</span></span><span class="bcship">${j?esc(CLN[j.cls].n)+' · '+esc(j.cust.name.split(' ')[0]):'—'}</span><span class="bar"><i data-k="bp:${i}" style="width:${pct(bayPct(i))}"></i></span><span class="dots">${crew.map(s=>`<span class="dot" style="background:${s.color}" title="${esc(s.name)}"></span>`).join('')}</span></button>`}).join('')}</div>`;
}
function crewCards(b){
 const ts=techs();
 return`<h3>Crew</h3><div class="crewcards">${ts.map(s=>{const here=s.bay===b,off=!avail(s);return`<div class="crewc ${here?'here':''}"><span class="between"><span><span class="dot" style="background:${s.color}"></span> <b>${esc(s.name.split(' ')[0])}</b></span><span class="mute sm">${off?'off today':s.bay>=0?'Bay '+(s.bay+1):'bench'}</span></span><span class="mute xs">MECH ${s.mech} · ELEC ${s.elec}${s.trait?' · '+TRAITS[s.trait].n:''}</span><span class="bar thin" title="Fatigue"><i data-k="fat:${s.id}" style="width:${pct(s.fat)};background:var(--pink)"></i></span><button class="sm ${here?'':'pri'}" data-crew="${s.id}" ${off?'disabled':''}>${here?'Send to bench':'Work in Bay '+(b+1)}</button></div>`}).join('')||'<span class="mute sm">No mechanics. Hire some in the office.</span>'}</div>`;
}
const SEL={};const selFor=j=>SEL[j.id]||(SEL[j.id]=new Set());
function bayPanel(b,j){
 if(!j)return`<h2>Bay ${b+1} is empty</h2><p class="mute">Bring a customer's ship in from the waiting room.</p>${S.jobs.some(x=>x.stage==='lobby')?'<button class="pri" data-go="desk">Go to the waiting room</button>':'<p class="mute">Nobody is waiting right now.</p>'}`;
 const cl=CLN[j.cls];
 let h=`<div class="jobhead"><div class="pfmini">${portrait(j.cust.pf)}</div><div><h2>${esc(j.cust.name)}</h2><div class="mute sm">${esc(cl.n)} · ${esc(j.cust.species)} · ${PERS[j.cust.pers].n}${j.vip?' · <b class="warn">VIP</b>':''}</div></div></div>`;
 h+=`<h3>Customer says</h3>${j.claims.map(c=>`<div class="quote">"${esc(c.txt)}"</div>`).join('')}`;
 if(j.stage==='assess'||j.stage==='quote'){
  const hint=new Set(j.claims.map(c=>c.sys).filter(Boolean)),sl=selFor(j);
  const busy=!!(S.you||j.scanning||S.outUntil>S.t);
  const myq=S.you&&S.you.jid===j.id&&S.you.queue?S.you.queue.length:0;
  h+=`<h3>Diagnostics</h3><div class="mute sm">Tick systems or scan everything. Yellow edges match the customer's complaints. Scans can miss things.</div>
  <div class="row" style="margin-top:8px"><button class="sm pri" data-scanall ${busy?'disabled':''}>Scan all (${SYS.length*scanTime('you')}m)</button><button class="sm" data-scansel ${busy||!sl.size?'disabled':''}>Scan ticked (${sl.size})</button><button class="sm ghost" data-tickhint ${hint.size?'':'disabled'}>Tick complaints</button>${myq?`<button class="sm bad" data-stopscan>Stop (${myq} queued)</button>`:''}</div>
  <div class="sysgrid">${SYS.map(s=>{const f=j.finds.filter(f=>ISSN[f.iid].sys===s.id),n=j.scan[s.id]||0,sc=j.scanning&&j.scanning.sys===s.id,q=S.you&&S.you.jid===j.id&&(S.you.queue||[]).includes(s.id);
   return`<div class="sys ${f.length?'found':n?'clear':''} ${hint.has(s.id)?'hint':''} ${sc?'scanning':''}"><label><input type="checkbox" data-sel="${s.id}" ${sl.has(s.id)?'checked':''} aria-label="Tick ${s.n}"><b>${s.n}</b></label><span class="sres ${f.length?'bad':n?'ok':'mute'}">${sc?'Scanning…':q?'Queued':f.length?f.map(x=>esc(ISSN[x.iid].n)).join(', '):n?'No fault found':'Not scanned'}</span><button class="xs" data-scan="${s.id}" ${busy?'disabled':''}>${n?'Rescan':'Scan'} ${scanTime('you')}m</button></div>`}).join('')}</div>
  <div class="row"><button class="pri" data-quote ${j.scanning||!Object.keys(j.scan).length?'disabled':''}>Write the quote (${j.finds.length} fault${j.finds.length===1?'':'s'}${(j.customs||[]).length?' + '+j.customs.length+' request'+(j.customs.length>1?'s':''):''})</button>${S.mgr.assess&&manager()?'<span class="mute sm">Your manager is assessing this ship.</span>':''}</div>`;
 }
 if(j.stage==='talk')h+=`<p>The quote is waiting for the customer in the waiting room.</p><button class="pri" data-go="desk">Go to the waiting room</button>`;
 if(j.stage==='work'||j.stage==='qc'||j.stage==='ready'){
  h+=`<h3>Work order · ${fmt(quoteTotal(j))}</h3><div class="list">${j.tasks.map((t,i)=>{const who=S.staff.find(s=>s.id===t.by);const blocked=!hasEq(t.eq);
   return`<div class="item"><div class="between"><b>${esc(t.n)}</b><span class="sm">${t.done?'<span class="ok">Done ✓</span>':blocked?`<span class="bad">Needs ${esc(EQN[t.eq].n)}</span>`:who?`<span class="cyan">${esc(who.name.split(' ')[0])}</span>`:'<span class="mute">Waiting</span>'}</span></div><div class="bar"><i data-k="tp:${j.id}:${i}" style="width:${pct(t.prog/t.h)}"></i></div><div class="mute xs">${t.sk==='mech'?'Mechanical':'Electrical'} · ${t.h}h</div></div>`}).join('')}</div>`;
  const crew=S.staff.filter(s=>s.role==='tech'&&s.bay===b&&avail(s));
  if(j.stage==='work'&&!crew.length)h+=`<p class="warn">Nobody is working in this bay. Pick a mechanic on the left.</p>`;
  if(j.stage==='qc'){h+=j.qc?`<p>${j.qc.who==='you'?'You are':'Your manager is'} checking the work…</p>`:`<p>Work is finished. Your team may have made mistakes. Check it yourself, or hand it back and hope for the best.</p><div class="row"><button class="pri" data-qc ${S.you||S.outUntil>S.t?'disabled':''}>Check the work (15m)</button><button data-skipqc>Skip the check</button></div>`}
  if(j.stage==='ready')h+=`<p class="ok">${j.qcDone?'Quality check passed. ':''}Ready for the customer to collect.</p><button class="pri" data-go="desk">Hand it back in the waiting room</button>`;
 }
 return h;
}

/* ----- quote modal ----- */
function openQuote(j){
 const rows=j.finds.map((f,i)=>{const it=ISSN[f.iid];const ok=hasEq(it.eq);return{i,it,ok}});
 const pers=j.cust.pers;
 modal(`<h2>Quote for ${esc(j.cust.name)}</h2><p class="mute">${esc(CLN[j.cls].n)} · customer seems ${PERS[pers].n.toLowerCase()}. Labour ₢${RATE}/h${S.partsMod!==1?` · parts ${S.partsMod<1?'on sale':'embargo pricing'}`:''}.</p>
 <table id="qt"><tr><th></th><th>Fix</th><th class="r">Price</th></tr>
 ${rows.map(r=>`<tr><td><input type="checkbox" data-f="${r.i}" ${r.ok?'checked':'disabled'} aria-label="Include ${esc(r.it.n)}"></td><td>${esc(r.it.n)}<div class="mute" style="font-size:12px">${SYSN[r.it.sys]} · ${r.it.h}h · parts ${fmt(r.it.p*S.partsMod)}${r.ok?'':` · <span class="bad">needs ${esc(EQN[r.it.eq].n)}</span>`}</div></td><td class="r" data-p="${r.i}"></td></tr>`).join('')}
 ${(j.customs||[]).map((id,k)=>{const c=CUSTOMN[id];return`<tr><td><input type="checkbox" data-c="${k}" checked aria-label="Include ${esc(c.n)}"></td><td>${esc(c.n)}<div class="mute" style="font-size:12px">Customer request · ${c.h}h · parts ${fmt(c.p*S.partsMod)}</div></td><td class="r" data-cp="${k}"></td></tr>`}).join('')}
 <tr><td><input type="checkbox" id="up" aria-label="Include valet"></td><td>${UPSELL.n}<div class="mute" style="font-size:12px">Optional extra</div></td><td class="r" id="upp"></td></tr>
 <tr><th></th><th>Total</th><th class="r" id="tot"></th></tr></table>
 ${rows.length||(j.customs||[]).length?'':'<p class="warn">You haven\'t found any faults. Quoting nothing means the customer pays a small diagnostic fee and leaves.</p>'}
 <label style="display:block;margin-top:12px">Markup <b id="mk"></b> <span id="mkl" class="mute"></span><input type="range" id="mu" min="0.8" max="1.7" step="0.05" value="${S.markup}"></label>
 <div class="opts" style="flex-direction:row;flex-wrap:wrap"><button class="pri" id="pq">Present to the customer</button><button id="cq">Back to scanning</button></div>`,el=>{
  const upd=()=>{const mu=+el.querySelector('#mu').value;let t=0;
   rows.forEach(r=>{const p=itemPrice(r.it,mu);el.querySelector(`[data-p="${r.i}"]`).textContent=fmt(p);if(el.querySelector(`[data-f="${r.i}"]`).checked)t+=p});
   (j.customs||[]).forEach((id,k)=>{const p=itemPrice(CUSTOMN[id],mu);el.querySelector(`[data-cp="${k}"]`).textContent=fmt(p);if(el.querySelector(`[data-c="${k}"]`).checked)t+=p});
   const up=itemPrice(UPSELL,mu);el.querySelector('#upp').textContent=fmt(up);if(el.querySelector('#up').checked)t+=up;
   el.querySelector('#tot').textContent=fmt(t);el.querySelector('#mk').textContent='×'+mu.toFixed(2);
   el.querySelector('#mkl').textContent=mu<.95?'(cheap, thin margins)':mu<=1.2?'(fair)':mu<=1.35?'(pricey)':'(gouging: customers will notice)';};
  el.querySelectorAll('input').forEach(i=>i.oninput=upd);upd();
  el.querySelector('#cq').onclick=closeModal;
  el.querySelector('#pq').onclick=()=>{const mu=+el.querySelector('#mu').value;S.markup=mu;const ids=rows.filter(r=>el.querySelector(`[data-f="${r.i}"]`).checked).map(r=>j.finds[r.i]);const up=el.querySelector('#up').checked;const cs=(j.customs||[]).filter((id,k)=>el.querySelector(`[data-c="${k}"]`).checked);closeModal();presentQuote(j,ids,up,mu,cs)};
 });
}
