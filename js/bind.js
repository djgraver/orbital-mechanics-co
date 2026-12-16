/* ----- binding ----- */
function bindView(V){
 V.onclick=e=>{
  const ae=document.activeElement;if(ae&&ae.id==='termin'&&!e.target.closest('.term'))ae.blur();
  if(startOpen&&!e.target.closest('[data-start],.smenu')){startOpen=false;dirty()}
  if(e.target.closest('[data-termfocus]')&&!e.target.closest('button')){const i=document.getElementById('termin');if(i&&!getSelection().toString())i.focus({preventScroll:true});return}
  const b=e.target.closest('button,[data-mail],[data-bin],.hot,.cust,.ghost,[data-opensign],[data-boost]');if(!b||b.disabled)return;const d=b.dataset;
  if(b.tagName==='BUTTON')sfx('click');
  if(d.boost!==undefined){const r=boost(S.bay);if(r){sfx('boost');floatAt(null,r==='+work'?pick(['+work','Clank!','Whirr!','Bonk!','+work']):r,'ok',[e.clientX,e.clientY-10]);const c=iso(0,0);spawnSparks(c[0]+rf(-40,40),c[1]-40+rf(-10,10),6)}return}
  if(d.opensign!==undefined){S.open=!S.open;sfx(S.open?'bell':'blip');toast(S.open?'The sign says OPEN. Walk-ins welcome!':'The sign says CLOSED. No new walk-ins.');dirty();return}
  if(d.lobbybuy){const l=LOBN[d.lobbybuy];if(!l||S.lobby[l.id])return;if(e.target.closest('svg')){modal(`<h2>${esc(l.n)}</h2><p>${esc(l.d)}</p><p>Cost: <b class="warn">${fmt(l.c)}</b> · You have ${fmt(S.money)}</p><div class="opts"><button class="pri" id="y" ${S.money<l.c?'disabled':''}>Buy it</button><button id="n">Maybe later</button></div>`,el=>{el.querySelector('#y').onclick=()=>{closeModal();buyLobby(l.id)};el.querySelector('#n').onclick=closeModal});return}buyLobby(l.id);return}
  if(d.lamp!==undefined){S.lampOff=!S.lampOff;sfx('click');dirty();return}
  if(d.mug!==undefined){if(!S.mug||S.mug.day!==day())S.mug={day:day(),sips:0};if(S.mug.sips>=4){floatAt(null,'Empty. Sad.','bad',[e.clientX,e.clientY]);return}S.mug.sips++;sfx('blip');floatAt(null,pick(['Ahh, coffee.','Sip.','Fuel for the boss.','Mmm.']),'ok',[e.clientX,e.clientY]);dirty();return}
  if(d.duck!==undefined){sfx('ding');floatAt(null,pick(['Squeak!','Quack.','The duck knows.','Squeak squeak!']),'ok',[e.clientX,e.clientY]);return}
  if(d.power!==undefined){if(crt==='off'){crt='boot';sfx('boot');dirty();setTimeout(()=>{crt='on';dirty()},1800)}else{crtDlg=null;S.app=null;startOpen=false;crt='off';dirty()}return}
  if(d.sound!==undefined){toggleSound();return}
  if(d.service){const err=serviceEq(d.service);if(err)toast(err,'badt');else toast(`${EQN[d.service].n} serviced.`,'good');return}
  if(d.start!==undefined){startOpen=!startOpen;dirty();return}
  if(d.run!==undefined){startOpen=false;crtDlg={type:'run'};dirty();setTimeout(()=>{const i=document.getElementById('runin');i&&i.focus()},60);return}
  if(d.runok!==undefined){runProgram();return}
  if(d.shut!==undefined){startOpen=false;crtDlg={type:'shut'};dirty();return}
  if(d.shutok!==undefined){crtDlg=null;S.app=null;crt='off';dirty();return}
  if(d.boot!==undefined){crt='boot';sfx('boot');dirty();setTimeout(()=>{crt='on';dirty()},1800);return}
  if(d.dlgclose!==undefined){if(document.activeElement&&document.activeElement.id==='runin')document.activeElement.blur();crtDlg=null;dirty();return}
  if(d.wall){S.wall=d.wall;dirty();return}
  if(d.rf){S.revFilter=d.rf;dirty();return}
  if(d.resp){const[id,i]=d.resp.split(':').map(Number);const r=S.reviews.find(x=>x.id===id);if(r)reply(r,i);return}
  if(d.bin){S.binOpen=S.binOpen===d.bin?null:d.bin;dirty();return}
  if(d.binempty!==undefined){S.bin=[];toast('Recycle Bin emptied. Those invoices are gone for good.');dirty();return}
  if(d.scanall!==undefined){const j=bayJob(S.bay);if(j){const ord=[...new Set([...j.claims.filter(c=>c.sys).map(c=>c.sys),...SYS.map(x=>x.id)])];startScan(j,ord[0],'you',ord.slice(1))}return}
  if(d.scansel!==undefined){const j=bayJob(S.bay);if(j){const sl=selFor(j),ord=SYS.map(x=>x.id).filter(x=>sl.has(x));sl.clear();if(ord.length)startScan(j,ord[0],'you',ord.slice(1))}return}
  if(d.tickhint!==undefined){const j=bayJob(S.bay);if(j){const sl=selFor(j);j.claims.forEach(c=>c.sys&&sl.add(c.sys));dirty()}return}
  if(d.stopscan!==undefined){if(S.you)S.you.queue=[];dirty();return}
  if(d.go){go(d.go);return}
  if(d.bay!==undefined){S.bay=+d.bay;dirty();return}
  if(d.crew){const s=S.staff.find(x=>x.id===+d.crew);s.bay=s.bay===S.bay?-1:S.bay;if(s.bay>=0)floatAt(b,`${s.name.split(' ')[0]} → Bay ${s.bay+1}`,'ok');dirty();return}
  if(d.scan){const j=bayJob(S.bay);if(j)startScan(j,d.scan,'you');return}
  if(d.quote!==undefined){const j=bayJob(S.bay);if(j){j.stage='quote';openQuote(j)}return}
  if(d.qc!==undefined){const j=bayJob(S.bay);if(j)startQC(j,'you');return}
  if(d.skipqc!==undefined){const j=bayJob(S.bay);if(j){j.stage='ready';dirty()}return}
  if(d.greet){S.talk={type:'intake',jid:+d.greet};sfx('blip');dirty();return}
  if(d.quotetalk){const j=jobById(+d.quotetalk);S.talk={type:'quote',jid:j.id,step:'present'};customerReact(j);dirty();return}
  if(d.pickup){S.talk={type:'pickup',jid:+d.pickup};dirty();return}
  if(d.takein!==undefined){const j=jobById(S.talk.jid);takeIn(j,+d.takein);S.talk=null;return}
  if(d.talk){talkAct(d.talk);return}
  if(d.app!==undefined){startOpen=false;S.app=d.app||null;S.mailOpen=null;if(d.app&&R()<.04)crtDlg={title:pick(['SPANNER.EXE','BAYDRV.SYS','COOLANT.DLL']),text:pick(['This program has performed an illegal operation and will be shut down. If the problem persists, hit it with a hydrospanner.','General protection fault in module COOLANT.DLL at 0042:BEEF.','Not enough memory. Have you tried closing some bays?'])};dirty();return}
  if(d.mail){S.mailOpen=+d.mail;dirty();return}
  if(d.mailback!==undefined){S.mailOpen=null;dirty();return}
  if(d.assign){const[id,bb]=d.assign.split(':').map(Number);S.staff.find(s=>s.id===id).bay=bb;dirty();return}
  if(d.dayoff){const s=S.staff.find(x=>x.id===+d.dayoff);s.offFrom=day()+1;s.offTo=day()+1;s.morale=Math.min(1,s.morale+.08);toast(`${s.name} has tomorrow off.`);dirty();return}
  if(d.raise){const s=S.staff.find(x=>x.id===+d.raise);s.wage=Math.round(s.wage*1.1/5)*5;s.morale=Math.min(1,s.morale+.15);toast(`${s.name} now earns ${fmt(s.wage)}/day.`,'good');dirty();return}
  if(d.fire){const s=S.staff.find(x=>x.id===+d.fire);modal(`<h2>Fire ${esc(s.name)}?</h2><p>Severance is ${fmt(s.wage*3)} and the rest of the team won't love it.</p><div class="opts"><button class="bad" id="y">Fire them</button><button id="n">Keep them</button></div>`,el=>{el.querySelector('#y').onclick=()=>{closeModal();fireStaff(s,false)};el.querySelector('#n').onclick=closeModal});return}
  if(d.hire){hire(S.cands[+d.hire]);return}
  if(d.buy){const e2=EQN[d.buy];if(S.money>=e2.c){addMoney(-e2.c);S.eq[e2.id]=1;S.cond[e2.id]=100;sfx('win');toast(`Bought: ${e2.n}.`,'good')}return}
  if(d.move){const i=+d.move,p=PROPS[i];if(S.money>=p.c){addMoney(-p.c);S.prop=i;while(S.bays.length<p.bays)S.bays.push(-1);toast(`Welcome to the ${p.n}!`,'good');mail('Halo Ring Realty','Keys to your new port',`You now have ${p.bays} bays. ${i===1?'Larger ships and managers are now available. Check the Hiring app and the Equipment catalogue.':'Five bays. You run one of the biggest service docks on the Rim.'}`);if(i===1)refreshCands()}return}
 };
 V.onchange=e=>{const t=e.target;if(t.dataset.mgr){S.mgr[t.dataset.mgr]=t.checked;dirty()}
  if(t.dataset.saver!==undefined){S.saver=t.checked;dirty()}
  if(t.dataset.sel){const j=bayJob(S.bay);if(j){const sl=selFor(j);t.checked?sl.add(t.dataset.sel):sl.delete(t.dataset.sel);dirty()}}};
 V.onkeydown=e=>{if(e.target.id==='runin'&&e.key==='Enter'){e.preventDefault();runProgram()}if(e.target.id==='termin')termKey(e)};
 V.oninput=e=>{const t=e.target;if(t.id==='np')S.notes=t.value;if(t.id==='mmu'){S.mgr.markup=+t.value;const l=document.getElementById('mmk');if(l)l.textContent='×'+S.mgr.markup.toFixed(2)}};
}
document.addEventListener('keydown',e=>{if(view==='title'||!S||!$('#modal').hidden||e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;if(e.key===' '){e.preventDefault();S.speed=S.speed?0:1;dirty()}else if(e.key>='1'&&e.key<='3'){go(['office','shop','desk'][+e.key-1])}});

let rzT=0;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(view==='office')fitScreen();else dirty()},120)});
render();requestAnimationFrame(loop);
