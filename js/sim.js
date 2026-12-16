/* ---------- state ---------- */
let S=null, D=true, DS=true, view='title';
const sprites={};
const T=()=>S.t, day=()=>Math.floor(S.t/1440)+1, mins=()=>S.t%1440;
const clock5=t=>clock(t-t%5);
const clock=t=>{const m=t%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const dirty=()=>{D=true};
const P=()=>PROPS[S.prop];
const nid=()=>S.nid++;
const hasEq=id=>!!S.eq[id];

function genName(){return pick(FIRST)+' '+pick(LAST)}
function genPortrait(shady){return{h:ri(0,359),s:ri(25,70),shape:ri(0,2),eyes:pick([1,2,2,2,3]),ant:pick([0,0,1,2]),mouth:ri(0,2),acc:shady?4:pick([0,0,0,1,2,3]),cloth:ri(0,359)}}
function genStaff(role){
 const id=nid();
 const s={id,name:genName(),species:pick(SPECIES),role,trait:null,morale:rf(.6,.8),fat:0,bay:-1,offFrom:0,offTo:-1,done:0,mistakes:0,
  color:`hsl(${ri(0,359)},60%,52%)`,skin:`hsl(${ri(10,200)},${ri(20,60)}%,${ri(45,70)}%)`};
 if(role==='tech'){s.mech=ri(2,7);s.elec=ri(2,7);s.diag=ri(1,5);if(R()<.6)s.trait=pick(['careful','fast','lazy','ace','cheer','shady']);if(s.trait==='ace'){s.mech=Math.min(10,s.mech+2);s.elec=Math.min(10,s.elec+2)}
  s.wage=Math.round((70+(s.mech+s.elec)*11+s.diag*4)/5)*5}
 else{s.mech=ri(2,5);s.elec=ri(2,5);s.diag=ri(4,9);s.lead=ri(3,9);if(R()<.4)s.trait=pick(['careful','cheer','shady']);s.wage=Math.round((180+s.diag*18+s.lead*10)/5)*5}
 return s;
}
function newGame(){
 S={t:8*60,money:7000,rep:30,prop:0,eq:{basic:1},staff:[],cands:[],jobs:[],bays:[-1,-1],speed:1,nid:1,lobby:{},open:true,sound:true,cond:{basic:100},
  mgr:{intake:false,assess:false,quote:false,qc:false,markup:1.15},markup:1.15,you:null,mgrBusy:null,
  pending:[],mail:[],talk:null,flags:{},partsMod:1,partsUntil:0,outUntil:0,slowUntil:0,lastEvent:0,
  today:{inc:0,exp:0,rep:30,jobs:0},hist:[],stats:{served:0,earned:0,botched:0},over:false,welcomed:false,bay:0};
 migrate();
 const t=genStaff('tech');Object.assign(t,{name:'Tekka Marsh',mech:5,elec:4,diag:3,trait:'cheer',wage:150,bay:0});S.staff.push(t);
 const t2=genStaff('tech');Object.assign(t2,{name:'Juno Ferro',mech:4,elec:5,diag:2,trait:'careful',wage:140,bay:1});S.staff.push(t2);
 refreshCands();
 mail('Halo Ring Realty','Welcome to Ruskin\'s Rest',"Congratulations on your new garage. When you outgrow it, our orbital service ports have room for three bays, then five. Check the Property app.");
 S.nextCust=S.t+20;
}
function migrate(){
 S.reviews=S.reviews||[];if(S.notes==null)S.notes="Things to remember:\n- Tekka takes two sugars\n- ";S.wall=S.wall||'teal';if(S.saver==null)S.saver=true;
 if(S.bin==null)S.bin=BIN.map(b=>b.n);S.lastAccident=S.lastAccident||1;
 S.jobs.forEach(j=>{j.customs=j.customs||[];j.pat0=j.pat0||380});
 S.lobby=S.lobby||{};if(S.open==null)S.open=true;if(S.sound==null)S.sound=true;S.cond=S.cond||{};Object.keys(S.eq).forEach(k=>{if(S.cond[k]==null)S.cond[k]=100});
 while(S.bays.length<PROPS[S.prop].bays)S.bays.push(-1);S.vend=S.vend||0;
}
function refreshCands(){
 S.cands=[];const n=ri(3,4);for(let i=0;i<n;i++)S.cands.push(genStaff('tech'));
 if(S.prop>=1&&!S.staff.some(s=>s.role==='mgr'))S.cands.push(genStaff('mgr'));
 S.candDay=day();
}
const REVTXT={5:["Flying like new. These folks know their stuff.","Fair price, honest work, friendly crew. Five stars.","Found a fault three other shops missed!","Best shop on the Rim. Don't tell anyone."],4:["Good work. A little pricey.","Solid job. Took a while, but solid.","Friendly staff, ship runs great."],3:["It's fixed, I guess. Took forever.","Okay service. Nothing special.","Fine. The coffee in the lobby is terrible."],2:["Overpriced and slow.","They charged more than I expected.","Meh. Wouldn't rush back."],1:["Never again.","Rude, slow and expensive. Pick two? No, all three.","My ship came out worse than it went in."]};
const RESP={pos:[{t:"Thanks so much! See you at your next service.",rep:.5},{t:"Glad she's flying smooth. Tell your friends!",rep:.5},{t:"Thank you! Here's 10% off your next visit.",rep:1,cost:100}],
 mid:[{t:"Thanks for the honest feedback. We'll do better next time.",rep:1},{t:"Sorry about the wait. We're hiring more hands.",rep:.5}],
 neg:[{t:"We're so sorry. Bring it back and we'll make it right, free of charge.",rep:2,cost:300,fix:true},{t:"Thanks for letting us know. We're looking into it.",rep:1},{t:"Our records show the work was done correctly.",rep:0},{t:"Maybe learn to fly before blaming your mechanic.",rep:-3}]};
const respFor=r=>r.stars>=4?RESP.pos:r.stars===3?RESP.mid:RESP.neg;
function addReview(name,stars,text,pf){S.reviews.unshift({id:nid(),day:day(),name,stars,text,reply:null,pf:pf||null});if(S.reviews.length>80)S.reviews.pop();dirty()}
const badRevs=()=>S.reviews.filter(r=>!r.reply&&r.stars<=2).length;
function reply(r,i){const o=respFor(r)[i];if(!o||r.reply)return;r.reply=o.t;S.rep=clamp(S.rep+o.rep,0,100);if(o.cost)addMoney(-o.cost);
 if(o.fix&&R()<.55){r.stars=3;r.text+=' UPDATE: They made it right. Respect.';toast(`${r.name} updated their review to 3 stars.`,'good')}
 else if(o.rep<0)toast('Ouch. Other customers saw that reply. Reputation -3.','badt');else toast('Reply posted.');dirty()}
function mail(from,subj,body){S.mail.unshift({id:nid(),day:day(),from,subj,body,read:false});if(S.mail.length>60)S.mail.pop();dirty()}
function toast(msg,kind){sfx(kind==='good'?'good':kind==='badt'?'bad':'blip');const el=document.createElement('div');el.className='toast '+(kind||'');el.textContent=msg;$('#toasts').appendChild(el);setTimeout(()=>el.remove(),4200);while($('#toasts').children.length>4)$('#toasts').firstChild.remove()}
function addMoney(v,why){S.money+=v;if(v>0){S.today.inc+=v;S.stats.earned+=v}else S.today.exp-=v;if(Math.abs(v)>=1)floatAt('#mnybox',(v>0?'+':'')+fmt(v),v>0?'ok':'bad');if(v>=100)sfx('coin');dirty()}
function addRep(v){const m=S.flags.blogger?3:1;S.rep=clamp(S.rep+v*m,0,100);if(v)floatAt('#repb',(v>0?'+':'')+Math.round(v*m)+' rep',v>0?'ok':'bad');dirty();return v*m}
const avail=s=>!(day()>=s.offFrom&&day()<=s.offTo);
const techs=()=>S.staff.filter(s=>s.role==='tech');
const manager=()=>S.staff.find(s=>s.role==='mgr'&&avail(s));
const jobById=id=>S.jobs.find(j=>j.id===id);
const bayJob=b=>S.bays[b]>=0?jobById(S.bays[b]):null;
const fairPrice=i=>(i.p*S.partsMod+i.h*RATE);

/* ---------- customers & jobs ---------- */
function genJob(){
 const vip=!!S.flags.vip;S.flags.vip=false;
 const pool=CLASSES.filter(c=>c.tier<=S.prop);
 let tot=pool.reduce((a,c)=>a+c.w,0),r=R()*tot,cls=pool[0];for(const c of pool){r-=c.w;if(r<=0){cls=c;break}}
 if(vip)cls=CLN.yacht;
 const n=ri(cls.iss[0],cls.iss[1]);
 const avail=ISS.filter(i=>!(cls.nowarp&&i.sys==='warp')&&(S.prop>0||i.id!=='coil')&&(!i.only||i.only.includes(cls.id)));
 const issues=[];let guard=0;const spc=ISS.find(i=>i.only&&i.only.includes(cls.id));if(spc&&R()<.65)issues.push(spc.id);while(issues.length<n&&guard++<200){const i=pick(avail);if(issues.includes(i.id))continue;if(!hasEq(i.eq)&&R()>.35)continue;issues.push(i.id)}
 const claims=[];
 issues.forEach(id=>{if(R()<.7)claims.push({txt:pick(ISSN[id].sym),sys:ISSN[id].sys})});
 if(!claims.length||R()<.2)claims.push({txt:pick(FALSE_SYM),sys:null});
 const customs=[];if(cls.cust&&R()<cls.cust){const k=cls.id==='racer'?ri(1,2):1;while(customs.length<k){const c=pick(CUSTOM);if(!customs.includes(c.id))customs.push(c.id)}}
 customs.forEach(id=>claims.push({txt:CUSTOMN[id].ask,sys:null,req:true}));
 let pers=pick(Object.keys(PERS));if(cls.rich&&R()<.6)pers='wealthy';
 const fair=issues.reduce((a,id)=>a+fairPrice(ISSN[id]),0)+customs.reduce((a,id)=>a+fairPrice(CUSTOMN[id])*1.2,0);
 const pat=ri(320,480);
 const budget=Math.round(fair*rf(.85,1.45)*PERS[pers].b*(vip?2.5:1)/10)*10;
 return{id:nid(),stage:'lobby',bay:-1,cls:cls.id,hue:ri(0,359),vip,
  cust:{name:vip?'Nova Kessling':genName(),species:pick(SPECIES),pers,budget,pf:genPortrait(false)},
  issues,claims,customs,scan:{},finds:[],tasks:[],patience:pat,pat0:pat,arrived:S.t,inAt:0,markup:1,discount:0,qcDone:false,scanning:null,qc:null,fee:0};
}
function spawn(){
 if(!S.open||S.jobs.filter(j=>j.stage==='lobby').length>=seats())return;
 const j=genJob();S.jobs.push(j);sfx('bell');
 toast(`${j.cust.name} has arrived with a ${CLN[j.cls].n.toLowerCase()}${j.vip?' (VIP!)':''}.`);dirty();
}
function seats(){return P().seats+(S.lobby.sofa?2:0)}
function patMult(){return 1+LOBBY.reduce((a,l)=>a+(S.lobby[l.id]?l.pat:0),0)}
function freeBays(){const r=[];S.bays.forEach((v,i)=>{if(v<0)r.push(i)});return r}
function canTake(j){return!(CLN[j.cls].large&&!hasEq('lift'))}
function takeIn(j,b){
 j.stage='assess';j.bay=b;j.inAt=S.t;S.bays[b]=j.id;
 if(S.talk&&S.talk.jid===j.id)S.talk=null;
 toast(`${j.cust.name}'s ${CLN[j.cls].n.toLowerCase()} rolled into Bay ${b+1}.`);dirty();
}
function leave(j){S.jobs=S.jobs.filter(x=>x.id!==j.id);if(j.bay>=0&&S.bays[j.bay]===j.id)S.bays[j.bay]=-1;if(S.talk&&S.talk.jid===j.id)S.talk=null;dirty()}

/* ---------- diagnosis ---------- */
function scanTime(who){return who==='you'?(hasEq('diag')?7:10):(hasEq('diag')?4:6)}
function startScan(j,sys,who,queue){
 if(who==='you'){if(S.you)return;S.you={kind:'scan',jid:j.id,sys,left:scanTime('you'),queue:queue||[]}}
 else{S.mgrBusy={kind:'scan',jid:j.id,sys,left:scanTime('mgr')}}
 j.scanning={sys,who};dirty();
}
function finishScan(j,sys,who,quiet){
 j.scanning=null;
 const m=manager();
 let pd=who==='you'?.72:(m?.5+m.diag*.04:.5);if(hasEq('diag'))pd+=.2;pd=Math.min(.97,pd);
 const pf=hasEq('diag')?.02:(who==='you'?.06:.08);
 let found=0;
 j.issues.filter(id=>ISSN[id].sys===sys).forEach(id=>{if(!j.finds.some(f=>f.iid===id)&&R()<pd){j.finds.push({iid:id,fake:false});found++}});
 if(!found&&R()<pf){const cand=ISS.filter(i=>i.sys===sys&&!j.issues.includes(i.id)&&!j.finds.some(f=>f.iid===i.id));if(cand.length){j.finds.push({iid:pick(cand).id,fake:true});found++}}
 j.scan[sys]=(j.scan[sys]||0)+1;
 if(who==='you'&&(found||!quiet))toast(found?`Bay ${j.bay+1}: found a fault in ${SYSN[sys].toLowerCase()}.`:`Bay ${j.bay+1}: ${SYSN[sys].toLowerCase()} looks clear.`,found?'badt':'good');
 return found;
 dirty();
}

/* ---------- quoting ---------- */
function itemPrice(i,markup){return Math.round((i.p*S.partsMod+i.h*RATE)*markup/5)*5}
function buildTasks(j,ids,upsell,customs){
 const t=ids.map(f=>{const i=ISSN[f.iid];return{iid:i.id,n:i.n,h:i.h,sk:i.sk,eq:i.eq,sys:i.sys,sev:i.sev,fake:f.fake,prog:0,done:false,botch:false,by:null}});
 (customs||[]).forEach(id=>{const c=CUSTOMN[id];t.push({iid:c.id,n:c.n,h:c.h,sk:c.sk,eq:c.eq,sys:c.sys,sev:0,fake:false,custom:true,prog:0,done:false,botch:false,by:null})});
 if(upsell)t.push({iid:'polish',n:UPSELL.n,h:1,sk:'mech',eq:'basic',sys:'hull',sev:0,fake:false,up:true,prog:0,done:false,botch:false,by:null});
 return t;
}
function quoteTotal(j){return j.tasks.reduce((a,t)=>a+itemPrice(itemDef(t),j.markup),0)*(1-j.discount)}
function presentQuote(j,ids,upsell,markup,customs){
 j.markup=markup;j.discount=0;j.tasks=buildTasks(j,ids,upsell,customs);j.stage='talk';j.haggles=0;
 S.talk={type:'quote',jid:j.id,step:'present'};
 customerReact(j);go('desk');dirty();
}
function customerReact(j){
 const tot=quoteTotal(j),b=j.cust.budget,p=j.cust.pers;
 const tk=S.talk;
 if(!j.tasks.length){tk.step='empty';return}
 if(tot<=b&&!(p==='haggler'&&j.markup>1.1&&!j.haggles)&&!(j.markup>1.45&&!j.haggles)){tk.step='accept';return}
 tk.step='haggle';
}
function acceptQuote(j){
 j.stage='work';j.quoted=quoteTotal(j);S.talk=null;
 toast(`${j.cust.name} approved the quote: ${fmt(j.quoted)}.`,'good');dirty();
}
function declineAll(j,fee){
 if(fee){addMoney(fee,'Diagnostic fee');}
 toast(`${j.cust.name} left${fee?' after paying a '+fmt(fee)+' diagnostic fee':''}.`);leave(j);
}
function autoQuote(j){
 const ids=j.finds.filter(f=>hasEq(ISSN[f.iid].eq));
 j.markup=S.mgr.markup;j.discount=0;j.tasks=buildTasks(j,ids,j.cust.pers==='wealthy',j.customs);
 if(!j.tasks.length){declineAll(j,j.finds.length?0:120);mail('Your manager','Job closed',`Nothing we could fix on ${j.cust.name}'s ship. They paid a small fee and left.`);return}
 if(quoteTotal(j)>j.cust.budget){j.tasks=j.tasks.filter(t=>!t.up)}
 if(quoteTotal(j)>j.cust.budget){j.discount=.1}
 if(quoteTotal(j)>j.cust.budget){j.tasks.sort((a,b)=>b.sev-a.sev);while(j.tasks.length>1&&quoteTotal(j)>j.cust.budget)j.tasks.pop()}
 if(quoteTotal(j)>j.cust.budget*1.1){declineAll(j,120);return}
 j.stage='work';j.quoted=quoteTotal(j);dirty();
}

/* ---------- work ---------- */
function speedOf(s,t){
 let sk=t.sk==='mech'?s.mech:s.elec;
 let v=(.55+sk*.07);
 if(s.trait==='fast')v*=1.3;if(s.trait==='careful')v*=.9;if(s.trait==='lazy')v*=.8;
 if(hasEq('drones'))v*=1.25;if(S.slowUntil>S.t)v*=.7;if((S.cond[t.eq]??100)<30)v*=.8;
 v*=1-s.fat*.35;return v*2.6/60;
}
function mistakeChance(s,t){
 let sk=t.sk==='mech'?s.mech:s.elec;
 let p=.17-sk*.014+s.fat*.12+(s.morale<.4?.05:0)+(t.sev>=3?.03:0);
 if(s.trait==='careful')p*=.5;if(s.trait==='fast')p*=1.4;if(s.trait==='ace')p*=.6;
 const c=S.cond[t.eq]??100;if(c<60)p+=.05;if(c<30)p+=.08;
 return clamp(p,.02,.5);
}
function completeTask(j,t,s){
 t.done=true;t.prog=t.h;
 if(s){s.done++;if(R()<mistakeChance(s,t)){t.botch=true;t.botchBy=s.id;s.mistakes++}}
 if(S.cond[t.eq]!=null)S.cond[t.eq]=Math.max(0,S.cond[t.eq]-ri(1,3));
 sfx('ding');dirty();
}
/* the player lends a hand by clicking the ship */
function boost(b){
 const j=bayJob(b);if(!j||S.outUntil>S.t)return null;
 if(S.you&&S.you.jid===j.id){S.you.left=Math.max(1,S.you.left-2);return S.you.kind==='scan'?'Scanning faster!':'Checking faster!'}
 if(j.stage==='work'){
  const crew=S.staff.some(s=>s.role==='tech'&&s.bay===b&&avail(s));
  const t=j.tasks.find(t=>!t.done&&t.by&&hasEq(t.eq))||j.tasks.find(t=>!t.done&&hasEq(t.eq));if(!t)return null;
  t.prog+=crew?.08:.04;if(t.prog>=t.h)completeTask(j,t,null);
  return '+work';
 }
 return null;
}
function workBay(j){
 const crew=S.staff.filter(s=>s.role==='tech'&&s.bay===j.bay&&avail(s));
 j.tasks.forEach(t=>t.by=null);
 for(const s of crew){
  let t=j.tasks.find(t=>!t.done&&!t.by&&hasEq(t.eq));
  let help=false;
  if(!t){t=j.tasks.find(t=>!t.done&&hasEq(t.eq));help=true}
  if(!t){s.task=null;continue}
  if(!help)t.by=s.id;s.task=t.sys;
  t.prog+=speedOf(s,t)*(help?.6:1);
  if(s.trait!=='tireless')s.fat=Math.min(1,s.fat+(s.trait==='lazy'?.0008:.0012));
  if(t.prog>=t.h&&!t.done)completeTask(j,t,s);
 }
 if(j.tasks.length&&j.tasks.every(t=>t.done||!hasEq(t.eq))){j.stage='qc';j.qcDone=false;toast(`Bay ${j.bay+1}: work finished. Ready for a quality check.`,'good');dirty()}
}
function startQC(j,who){
 const left=who==='you'?15:20;
 if(who==='you'){if(S.you)return;S.you={kind:'qc',jid:j.id,left}}else S.mgrBusy={kind:'qc',jid:j.id,left};
 j.qc={who};dirty();
}
function finishQC(j,who){
 j.qc=null;const m=manager();
 let pd=who==='you'?.82:(m?.5+m.diag*.04:.5);if(hasEq('diag'))pd+=.12;
 let n=0;j.tasks.forEach(t=>{if(t.botch&&R()<pd){t.botch=false;t.done=false;t.prog=0;n++}});
 if(n){j.stage='work';toast(`QC on Bay ${j.bay+1}: ${n} botched job${n>1?'s':''} found. Sent back for rework.`,'badt')}
 else{j.stage='ready';j.qcDone=true;toast(`QC on Bay ${j.bay+1} passed. Ready for pickup.`,'good')}
 dirty();
}
function finalize(j,auto){
 const pay=Math.round(quoteTotal(j)*(S.lobby.tank?1.05:1));
 addMoney(pay);S.stats.served++;S.today.jobs++;
 const vipM=j.vip?2:1;
 let rep=2;
 const notes=[];
 if(j.markup>1.3){rep-=Math.round((j.markup-1.3)*15);notes.push('felt overcharged')}
 const hrs=(S.t-j.inAt)/60;if(hrs>14){rep-=1;notes.push('waited a long time')}
 if(j.cust.pers==='friendly')rep+=1;if(j.cust.pers==='grumpy')rep-=1;
 if((j.customs||[]).some(id=>!j.tasks.some(t=>t.iid===id))){rep-=1;notes.push("didn't get the custom work they asked for")}
 const r=addRep(rep*vipM);
 const stars=rep>=3?5:rep===2?(R()<.4?5:4):rep===1?4:rep===0?3:rep===-1?2:1;
 if(stars<=2||j.vip||R()<.65)addReview(j.cust.name,stars,pick(REVTXT[stars])+(notes.length&&stars<=3?' They '+notes[0]+'? No, I '+notes[0]+'.':''),j.cust.pf);
 // delayed consequences
 const missed=j.issues.filter(id=>!j.tasks.some(t=>t.iid===id)&&!j.finds.some(f=>f.iid===id));
 const unfixedKnown=j.issues.filter(id=>!j.tasks.some(t=>t.iid===id&&t.done)&&j.finds.some(f=>f.iid===id));
 missed.forEach(id=>{if(R()<.6)S.pending.push({t:S.t+ri(600,2400),type:'breakdown',name:j.cust.name,iid:id,vip:j.vip})});
 j.tasks.filter(t=>t.botch).forEach(t=>{S.stats.botched++;if(R()<.8)S.pending.push({t:S.t+ri(400,2000),type:'botch',name:j.cust.name,iid:t.iid,refund:itemPrice(itemDef(t),j.markup),vip:j.vip})});
 j.tasks.filter(t=>t.fake).forEach(t=>{if(R()<.35)S.pending.push({t:S.t+ri(600,2400),type:'unneeded',name:j.cust.name,iid:t.iid})});
 if(!missed.length&&!j.tasks.some(t=>t.botch)&&unfixedKnown.length===0&&R()<.45)S.pending.push({t:S.t+ri(300,1500),type:'review',name:j.cust.name,vip:j.vip});
 if(S.flags.blogger){S.flags.blogger=false;S.pending.push({t:S.t+ri(200,900),type:'blog',good:!missed.length&&!j.tasks.some(t=>t.botch)&&j.markup<=1.3,name:j.cust.name})}
 leave(j);
 if(!auto)S.talk={type:'done',pay,rep:r,notes,name:j.cust.name,pf:j.cust.pf,unfixed:unfixedKnown};
 toast(`${j.cust.name} paid ${fmt(pay)}. Reputation ${r>=0?'+':''}${r}.`,'good');
}

/* ---------- pending consequences ---------- */
function fire(p){
 const vm=p.vip?2:1;
 if(p.type==='breakdown'){const r=addRep(-3*ISSN[p.iid].sev*vm);addReview(p.name,1,`Broke down two jumps out. They missed ${ISSN[p.iid].n.toLowerCase()}. Avoid.`);mail(p.name,'My ship broke down!',`Two jumps out of your shop my ship failed: ${ISSN[p.iid].n.toLowerCase()}. You should have caught that. I'm telling everyone. (Reputation ${r})`);toast(`${p.name} broke down after leaving. Reputation ${r}.`,'badt')}
 if(p.type==='botch'){const r=addRep(-4*vm);addMoney(-p.refund);addReview(p.name,1,`Their repair on my ${(ISSN[p.iid]||CUSTOMN[p.iid]||UPSELL).n.toLowerCase()} fell apart in a day. Had to demand a refund.`);mail(p.name,'Your repair failed',`The ${ISSN[p.iid]?ISSN[p.iid].n.toLowerCase():'work'} you did came apart within a day. I want my money back. (Refunded ${fmt(p.refund)}, reputation ${r})`);toast(`Botched repair came back: refund ${fmt(p.refund)}, reputation ${r}.`,'badt')}
 if(p.type==='unneeded'){const r=addRep(-2);addReview(p.name,2,`Another shop says my ${SYSN[ISSN[p.iid].sys].toLowerCase()} was fine. They charged me for ${ISSN[p.iid].n.toLowerCase()} anyway.`);mail(p.name,'Charged for nothing?',`Another shop says my ${SYSN[ISSN[p.iid].sys].toLowerCase()} was fine all along. You charged me for "${ISSN[p.iid].n.toLowerCase()}". (Reputation ${r})`)}
 if(p.type==='review'){const r=addRep(2*vm);addReview(p.name,5,pick(["Coming back to say: still flying perfectly. These people are the real deal.","Told my whole convoy about this place. Honest mechanics exist!"]));toast(`${p.name} left a great review. Reputation +${r}.`,'good')}
 if(p.type==='blog'){const r=addRep(p.good?6:-6);addReview('Orbit Gear Weekly',p.good?5:1,p.good?'Our undercover reviewer calls it a hidden gem on the Rim: honest diagnosis, fair prices, tidy work.':'Our undercover reviewer left unimpressed. Sloppy work and a bill to match.');mail('Orbit Gear Weekly',p.good?'Hidden gem on the rim':'Avoid this shop',p.good?`Our undercover reviewer had their ship serviced at your shop and came away impressed. (Reputation +${Math.abs(r)})`:`Our undercover reviewer was not impressed with your shop. (Reputation ${r})`)}
 if(p.type==='raid'){addMoney(-p.fine);const r=addRep(-p.rep);mail('Port Authority','Notice of penalty',`Investigators traced illegal work back to your shop. Fine: ${fmt(p.fine)}. Reputation ${r}.`);toast(`Port Authority raid! Fined ${fmt(p.fine)}.`,'badt')}
 if(p.type==='vandal'){addMoney(-800);mail('Night shift log','Vandalism','Someone smashed the bay door sensors overnight. Repairs cost ₢800. Funny timing, after you turned down that hooded customer.')}
 if(p.type==='revenge'){addMoney(-2000);S.outUntil=S.t+240;mail('Station security','Sabotage',"Someone cut your shop's power feed. Repairs ₢2,000, and four hours without power. Looks like a message from the people you reported.");toast('Sabotage! Power is out for 4 hours.','badt')}
 if(p.type==='pirates'){addMoney(-3000);S.outUntil=S.t+240;mail('Night shift log','Pirate raid','Pirates hit the shop overnight. ₢3,000 in damage and the power grid is down for four hours.');toast('Pirates raided the shop!','badt')}
 if(p.type==='scrap'){addMoney(p.v);mail('Scrap broker','Derelict sold',`The derelict hulk sold for ${fmt(p.v)}.`);toast(`Derelict scrap sold for ${fmt(p.v)}.`,'good')}
 dirty();
}

/* ---------- random events ---------- */
const E=[
 {w:()=>1+(S.staff.some(s=>s.trait==='shady')?1.5:0),run(){
  ev({title:'A quiet word',pf:genPortrait(true),who:'Hooded Gravvian',text:'"My courier needs a new identity. Wipe the transponder, grind off the hull numbers, no records. I pay well."',opts:[
   ['Do it quietly (+₢5,000)',()=>{addMoney(5000);if(R()<.4)S.pending.push({t:S.t+ri(1200,4300),type:'raid',fine:9000,rep:15});toast('Credits received. Hope nobody finds out.')}],
   ['Refuse politely',()=>{if(R()<.3)S.pending.push({t:S.t+ri(700,1500),type:'vandal'})}],
   ['Report them to Port Authority (+₢1,200 reward)',()=>{addMoney(1200);addRep(4);toast('Port Authority thanks you. Reputation +4.','good');if(R()<.3)S.pending.push({t:S.t+ri(800,2900),type:'revenge'})}]]})}},
 {w:()=>1,run(){
  const bad=S.staff.some(s=>s.fat>.7||s.morale<.3);
  ev({title:'Safety inspection',pf:{h:210,s:20,shape:1,eyes:2,ant:0,mouth:0,acc:1,cloth:220},who:'Inspector Halloran, Guild of Starship Mechanics',text:`"Routine inspection. I'll be checking your bays, your equipment and your staff's rest logs."${bad?' (Some of your team look exhausted or miserable.)':''}`,opts:[
   ['Show them around',()=>{if(R()<(bad?.6:.15)){addMoney(-1500);addRep(-3);toast('Inspection failed: ₢1,500 fine, reputation -3.','badt')}else{addRep(2);toast('Inspection passed. Reputation +2.','good')}}],
   ['Slip them ₢800',()=>{addMoney(-800);if(R()<.3){addMoney(-3000);addRep(-8);toast('Bribe reported! ₢3,000 fine, reputation -8.','badt')}else toast('The inspector pockets it and signs off.')}]]})}},
 {w:()=>1,run(){
  ev({title:'Solar flare!',icon:'flare',text:'A coronal mass ejection is about to hit. The power grid will be down for about three hours. No scans, no tools.',opts:[
   ['Ride it out',()=>{S.outUntil=S.t+180}],
   ['Rent a backup generator (₢1,200)',()=>{addMoney(-1200)},S.money>=1200]]})}},
 {w:()=>1,run(){
  if(R()<.5)ev({title:'Parts clearance sale',icon:'crate',text:'Your parts wholesaler is clearing stock. Parts cost 30% less for the next two days.',opts:[['Nice',()=>{S.partsMod=.7;S.partsUntil=S.t+2880}]]});
  else ev({title:'Trade embargo',icon:'crate',text:'A trade dispute between the Rim colonies has spiked part prices by 40% for two days.',opts:[['Ugh',()=>{S.partsMod=1.4;S.partsUntil=S.t+2880}]]})}},
 {w:()=>S.rep>40?1:.3,run(){
  ev({title:'A famous caller',pf:{h:320,s:70,shape:0,eyes:2,ant:1,mouth:1,acc:1,cloth:300},who:'Nova Kessling, sky-racing champion',text:'"I hear good things. My yacht needs a full look-over and I want it done today. Treat her right and I\'ll tell the whole circuit."',opts:[
   ['Clear a slot for Nova',()=>{S.flags.vip=true;S.nextCust=S.t+10}],
   ['Sorry, we\'re booked',()=>{}]]})}},
 {w:()=>S.jobs.some(j=>j.stage==='work')?1:0,run(){
  const j=pick(S.jobs.filter(j=>j.stage==='work'));const t=pick(techs())||{name:'You'};
  ev({title:'Something in the cargo hold',icon:'crate',text:`While opening a panel on ${j.cust.name}'s ${CLN[j.cls].n.toLowerCase()}, ${t.name} finds crates of glowing Selkari spice. Very illegal.`,opts:[
   ['Report it (customer is arrested)',()=>{addRep(3);addMoney(800);toast('Port Authority pays ₢800 and takes the ship. Reputation +3.','good');leave(j)}],
   ['Close the panel and say nothing',()=>{}],
   ['Help yourself to a cut (+₢2,000)',()=>{addMoney(2000);if(R()<.3)S.pending.push({t:S.t+ri(1400,4300),type:'raid',fine:4000,rep:10})}]]})}},
 {w:()=>techs().length?1.2:0,run(){
  const s=pick(techs());
  ev({title:'Time-off request',pf:null,staff:s,text:`${s.name} asks for two days off, starting tomorrow. "${pick(['My sister is getting married on Mipp-4.','I really need to recharge.','My kid has a school play on the moon base.','My lizard is sick. Please.'])}"`,opts:[
   ['Approve',()=>{s.offFrom=day()+1;s.offTo=day()+2;s.morale=Math.min(1,s.morale+.15);toast(`${s.name} is off tomorrow and the day after.`)}],
   ['Deny',()=>{s.morale=Math.max(0,s.morale-.2);toast(`${s.name} is not happy.`,'badt')}]]})}},
 {w:()=>techs().length?.8:0,run(){
  const s=pick(S.staff);const nw=Math.round(s.wage*1.2/5)*5;
  ev({title:'Raise request',staff:s,text:`${s.name} wants a raise from ${fmt(s.wage)} to ${fmt(nw)} a day. "I've been carrying this place."`,opts:[
   ['Give them the raise',()=>{s.wage=nw;s.morale=Math.min(1,s.morale+.25)}],
   ['Not right now',()=>{s.morale=Math.max(0,s.morale-.15);if(s.morale<.3&&R()<.4){fireStaff(s,true);mail(s.name,'I quit','Without the raise I can\'t stay. Good luck.')}}]]})}},
 {w:()=>S.jobs.some(j=>j.stage==='work')&&techs().length?1:0,run(){
  const s=pick(techs());
  ev({title:'Workshop accident',staff:s,text:`${s.name} dropped a hydrospanner into a live coolant loop. Nobody's hurt, but replacement parts cost ₢400.`,opts:[
   ['Pay for it and move on',()=>{addMoney(-400);S.lastAccident=day()}],
   ['Dock it from their pay',()=>{s.morale=Math.max(0,s.morale-.3);S.lastAccident=day()}]]})}},
 {w:()=>.7,run(){
  ev({title:'Void-mites!',icon:'bug',text:'Void-mites are nesting in the vents and chewing through wiring. Work will be 30% slower until they are gone.',opts:[
   ['Call an exterminator (₢500)',()=>{addMoney(-500)}],
   ['Ignore them for now',()=>{S.slowUntil=S.t+2880}]]})}},
 {w:()=>techs().some(s=>s.mech+s.elec>=11)?.7:0,run(){
  const s=techs().filter(s=>s.mech+s.elec>=11).sort((a,b)=>b.mech+b.elec-a.mech-a.elec)[0];const nw=Math.round(s.wage*1.35/5)*5;
  ev({title:'Poached!',staff:s,text:`Rival shop Glint & Sons has offered ${s.name} ${fmt(nw)} a day to jump ship.`,opts:[
   [`Match it (${fmt(nw)}/day)`,()=>{s.wage=nw;s.morale=Math.min(1,s.morale+.1)}],
   ['Appeal to their loyalty',()=>{if(R()<s.morale){toast(`${s.name} stays!`,'good')}else{fireStaff(s,true);toast(`${s.name} left for Glint & Sons.`,'badt')}}],
   ['Let them go',()=>{fireStaff(s,true)}]]})}},
 {w:()=>.7,run(){
  ev({title:'Protection money',pf:{h:10,s:60,shape:2,eyes:3,ant:2,mouth:2,acc:2,cloth:0},who:'Drask raider',text:'"Nice shop. Shame if something happened to it. ₢1,500 and we make sure nothing does."',opts:[
   ['Pay up (₢1,500)',()=>{addMoney(-1500)}],
   ['Tell them to get lost',()=>{if(R()<.45)S.pending.push({t:S.t+ri(600,1400),type:'pirates'})}],
   ...(S.prop>0?[['Call station security',()=>{addRep(2);if(R()<.2)S.pending.push({t:S.t+ri(800,2000),type:'pirates'})}]]:[])]})}},
 {w:()=>techs().length?.7:0,run(){
  const ts=techs().slice(0,3);
  ev({title:'Training course',icon:'book',text:'The Mechanics Guild is running a weekend course. ₢900 raises one technician\'s weakest skill by one point.',opts:[
   ...ts.map(s=>[`Send ${s.name}`,()=>{addMoney(-900);if(s.mech<=s.elec)s.mech++;else s.elec++;s.morale=Math.min(1,s.morale+.1);toast(`${s.name} came back sharper.`,'good')},S.money>=900]),
   ['Not this time',()=>{}]]})}},
 {w:()=>.6,run(){
  ev({title:'Overheard in the lobby',icon:'eye',text:'Someone in the lobby is quietly dictating notes into a recorder and photographing your price board. A reviewer, maybe? Your next finished job will count triple for reputation.',opts:[['Better do this one right',()=>{S.flags.blogger=true}]]})}},
 {w:()=>S.staff.length<P().staff&&!S.staff.some(s=>s.trait==='tireless')?.4:0,run(){
  ev({title:'A droid looking for work',icon:'droid',text:'A battered maintenance droid rolls in. "UNIT K-77 SEEKS EMPLOYMENT. REQUIRES ONLY OIL. DOES NOT SLEEP."',opts:[
   ['Hire K-77 (₢20/day)',()=>{const s=genStaff('tech');Object.assign(s,{name:'K-77',species:'Droid',mech:4,elec:6,diag:2,trait:'tireless',wage:20,color:'#9aa7ad',skin:'#c9d2d6'});S.staff.push(s);toast('K-77 joined the team.','good')}],
   ['Send it on its way',()=>{}]]})}},
 {w:()=>S.money>3000?.5:0,run(){
  ev({title:'Derelict for sale',icon:'crate',text:'A tug captain is offering scrap rights to a derelict hauler for ₢2,500. Could be worth a lot more, or nothing.',opts:[
   ['Buy it (₢2,500)',()=>{addMoney(-2500);S.pending.push({t:S.t+ri(500,1400),type:'scrap',v:R()<.6?ri(4000,6500):ri(500,1200)})}],
   ['Pass',()=>{}]]})}}
];
let evQueue=[];
function ev(e){evQueue.push(e);if(!$('#modal').hidden)return;showEv()}
function showEv(){
 const e=evQueue.shift();if(!e)return;
 const face=e.staff?portraitStaff(e.staff):e.pf?portrait(e.pf):iconSvg(e.icon||'comm');
 modal(`<div class="mhead"><div class="pf">${face}</div><div><h2>${esc(e.title)}</h2>${e.who?`<div class="mute">${esc(e.who)}</div>`:''}${e.staff?`<div class="mute">${esc(e.staff.name)}, ${e.staff.role==='mgr'?'manager':'technician'}</div>`:''}</div></div><p>${esc(e.text)}</p><div class="opts">${e.opts.map((o,i)=>`<button data-o="${i}" ${o[2]===false?'disabled':''}>${esc(o[0])}</button>`).join('')}</div>`,
  el=>{el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{closeModal();e.opts[+b.dataset.o][1]();dirty();setTimeout(showEv,50)})});
}
function maybeEvent(){
 if(S.t-S.lastEvent<240||R()>.07)return;
 const pool=E.map(e=>({e,w:e.w()})).filter(x=>x.w>0);let tot=pool.reduce((a,x)=>a+x.w,0),r=R()*tot;
 for(const x of pool){r-=x.w;if(r<=0){S.lastEvent=S.t;x.e.run();return}}
}

/* ---------- staff ops ---------- */
function fireStaff(s,quit){
 S.staff=S.staff.filter(x=>x!==s);delete sprites[s.id];
 if(!quit){addMoney(-s.wage*3);S.staff.forEach(o=>o.morale=Math.max(0,o.morale-.05));toast(`${s.name} was let go (severance ${fmt(s.wage*3)}).`)}
 if(s.role==='mgr')Object.keys(S.mgr).forEach(k=>{if(k!=='markup')S.mgr[k]=false});
 dirty();
}
function hire(c){
 if(S.staff.length>=P().staff){toast('No room. Upgrade your property for more staff.','badt');return}
 const fee=c.wage*4;if(S.money<fee){toast('Not enough credits for the signing fee.','badt');return}
 addMoney(-fee);S.cands=S.cands.filter(x=>x!==c);c.hired=day();S.staff.push(c);toast(`${c.name} joined as ${c.role==='mgr'?'manager':'a technician'}.`,'good');dirty();
}

/* ---------- day cycle ---------- */
function endDay(){
 const wages=S.staff.reduce((a,s)=>a+s.wage,0),rent=P().rent;
 addMoney(-wages);addMoney(-rent);
 S.staff.forEach(s=>{
  s.morale=clamp(s.morale+.02+(s.fat>.75?-.06:0)+(s.trait==='cheer'?.04:0)+(s.trait==='lazy'?.02:0),0,1);
  s.fat=Math.max(0,s.fat-.55);
 });
 const quitters=S.staff.filter(s=>s.morale<.15&&R()<.4);
 quitters.forEach(s=>{fireStaff(s,true);mail(s.name,'Resignation','I can\'t work like this anymore. Consider this my notice, effective immediately.')});
 const lobby=S.jobs.filter(j=>j.stage==='lobby'&&!j.asked);lobby.forEach(j=>leave(j));
 const stay=S.jobs.filter(j=>j.stage==='lobby'&&j.asked);stay.forEach(j=>{j.patience=Math.max(j.patience,j.pat0||400)});
 const sum={day:day(),inc:S.today.inc,exp:S.today.exp,rep:S.rep-S.today.rep,jobs:S.today.jobs,wages,rent};
 S.hist.unshift(sum);if(S.hist.length>14)S.hist.pop();
 const broke=S.money<-3000;
 modal(`<h2>End of day ${sum.day}</h2>
  <table><tr><td>Income</td><td class="r ok">${fmt(sum.inc)}</td></tr><tr><td>Wages</td><td class="r bad">${fmt(-wages)}</td></tr><tr><td>Rent (${esc(P().short)})</td><td class="r bad">${fmt(-rent)}</td></tr><tr><td>Other spending</td><td class="r bad">${fmt(-(sum.exp-wages-rent))}</td></tr>
  <tr><th>Profit today</th><th class="r ${sum.inc-sum.exp>=0?'ok':'bad'}">${fmt(sum.inc-sum.exp)}</th></tr><tr><td>Ships handed back</td><td class="r">${sum.jobs}</td></tr><tr><td>Reputation change</td><td class="r ${sum.rep>=0?'ok':'bad'}">${sum.rep>=0?'+':''}${sum.rep}</td></tr></table>
  ${quitters.length?`<p class="bad">${quitters.map(q=>esc(q.name)).join(', ')} quit overnight.</p>`:''}
  ${lobby.length?`<p class="mute">${lobby.length} customer${lobby.length>1?'s':''} in the lobby went home.</p>`:''}
  ${stay.length?`<p class="mute">${stay.length} customer${stay.length>1?'s':''} you asked to wait will be back first thing tomorrow.</p>`:''}
  ${broke?'<p class="bad"><b>You are more than ₢3,000 in debt. The bank has repossessed the shop.</b></p>':''}
  <div class="opts"><button class="pri" id="nd">${broke?'See final results':'Open up for day '+(sum.day+1)}</button></div>`,el=>{
   el.querySelector('#nd').onclick=()=>{closeModal();if(broke){gameOver();return}startDay()}});
}
function startDay(){
 S.t=(day())*1440+8*60;
 S.today={inc:0,exp:0,rep:S.rep,jobs:0};S.you=null;S.mgrBusy=null;
 S.jobs.forEach(j=>{j.scanning=null;j.qc=null});
 if(day()-S.candDay>=3)refreshCands();
 S.nextCust=S.t+ri(5,30);
 save();dirty();
}
function gameOver(){
 try{localStorage.removeItem(SAVE)}catch(e){}
 S.over=true;
 modal(`<h2>Game over</h2><p>You ran ${esc(P().short.toLowerCase())} for ${day()} days, serviced ${S.stats.served} ships and earned ${fmt(S.stats.earned)}.</p><div class="opts"><button class="pri" id="ng">Back to the title screen</button></div>`,el=>el.querySelector('#ng').onclick=()=>{closeModal();view='title';render()});
}

/* ---------- main tick ---------- */
function tick(){
 if(mins()>=20*60){S.speedBefore=S.speed;endDay();return false}
 S.t++;
 if(S.partsUntil&&S.t>S.partsUntil){S.partsMod=1;S.partsUntil=0}
 const out=S.outUntil>S.t;
 if(S.t>=S.nextCust){
  spawn();
  const rate=(0.0022+S.rep*.00003)*(1+S.prop*.9);
  S.nextCust=S.t+Math.max(60,Math.round(-Math.log(1-R())/rate));
 }
 const pm=patMult();let inLobby=0;
 S.jobs.forEach(j=>{if(j.stage==='lobby')inLobby++;if(j.stage==='lobby'&&!(S.talk&&S.talk.jid===j.id)){j.patience-=(j.asked?.3:1)/pm;if(j.patience<=0){if(freeBays().length){addRep(-1);toast(`${j.cust.name} got tired of waiting and left. Reputation -1.`,'badt')}else toast(`${j.cust.name} couldn't wait for a free bay and left.`);leave(j)}}});
 if(!out){
  if(S.you){S.you.left--;if(S.you.left<=0){const y=S.you;S.you=null;const j=jobById(y.jid);if(j){if(y.kind==='scan'){const q=(y.queue||[]).filter(s=>s!==y.sys);finishScan(j,y.sys,'you',q.length>0);if(q.length&&j.stage==='assess')startScan(j,q.shift(),'you',q);else if(y.queue&&y.queue.length)toast(`Bay ${j.bay+1}: scans finished. ${j.finds.length} fault${j.finds.length===1?'':'s'} on the list.`)}else finishQC(j,'you')}dirty()}}
  const m=manager();
  if(S.mgrBusy){if(!m)S.mgrBusy=null;else{S.mgrBusy.left--;if(S.mgrBusy.left<=0){const y=S.mgrBusy;S.mgrBusy=null;const j=jobById(y.jid);if(j){if(y.kind==='scan')finishScan(j,y.sys,'mgr');else finishQC(j,'mgr')}}}}
  if(m)mgrThink(m);
  S.jobs.forEach(j=>{if(j.stage==='work')workBay(j)});
 }
 if(S.lobby.vend&&inLobby){S.vend+=inLobby*.25;if(S.vend>=15){addMoney(Math.floor(S.vend),'Vending');S.vend-=Math.floor(S.vend)}}
 S.pending=S.pending.filter(p=>{if(S.t>=p.t){fire(p);return false}return true});
 if(S.t%60===0)maybeEvent();
 return true;
}
function mgrThink(m){
 if(S.mgr.intake){
  for(const j of S.jobs.filter(j=>j.stage==='lobby'&&!(S.talk&&S.talk.jid===j.id))){const fb=freeBays();if(!fb.length)break;if(canTake(j))takeIn(j,fb[0])}
 }
 if(S.mgr.quote)S.jobs.filter(j=>j.stage==='assess'&&!j.scanning&&SYS.every(s=>j.scan[s.id])).forEach(j=>autoQuote(j));
 if(S.mgrBusy)return;
 if(S.mgr.assess){
  for(const j of S.jobs.filter(j=>j.stage==='assess'&&!j.scanning)){
   const order=[...new Set([...j.claims.filter(c=>c.sys).map(c=>c.sys),...SYS.map(s=>s.id)])];
   const nx=order.find(s=>!j.scan[s]);if(nx){startScan(j,nx,'mgr');return}
  }
 }
 if(S.mgr.qc){
  for(const j of S.jobs){if(j.stage==='qc'&&!j.qc){startQC(j,'mgr');return}
   if(j.stage==='ready'){finalize(j,true);return}}
 }
}

/* ---------- loop ---------- */
const TICK=250;let acc=0,last=performance.now(),ptr=false;
document.addEventListener('pointerdown',()=>{ptr=true},true);
const ptrUp=()=>setTimeout(()=>{ptr=false},0);document.addEventListener('pointerup',ptrUp,true);document.addEventListener('pointercancel',ptrUp,true);
function loop(now){
 const dt=Math.min(250,now-last);last=now;
 if(view!=='title'&&S&&!S.over&&$('#modal').hidden&&S.speed>0){
  acc+=dt*S.speed;
  while(acc>=TICK){acc-=TICK;if(!tick()){acc=0;break}}
 }
 const ae=document.activeElement,typing=ae&&$('#view').contains(ae)&&(ae.type==='range'||ae.type==='text'||ae.tagName==='TEXTAREA');
 if(D&&!ptr&&!typing){D=false;render()}
 else live();
 animate(now);
 requestAnimationFrame(loop);
}

/* ---------- save/load ---------- */
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
function hasSave(){try{return!!localStorage.getItem(SAVE)}catch(e){return false}}
function load(){try{S=JSON.parse(localStorage.getItem(SAVE));if(S)migrate();return!!S}catch(e){return false}}

