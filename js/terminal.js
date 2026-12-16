/* ---------- StarDOS command prompt ---------- */
const TERM={lines:null,hist:[],hi:-1,game:null};
const cr=n=>(n<0?'-':'')+Math.abs(Math.round(n)).toLocaleString()+'cr';
const abar=(f,w=20)=>{f=clamp(f,0,1);const n=Math.round(f*w);return'['+'#'.repeat(n)+'.'.repeat(w-n)+']'};
const padR=(s,n)=>{s=String(s);return s.length>=n?s.slice(0,n):s+' '.repeat(n-s.length)};
const padL=(s,n)=>{s=String(s);return s.length>=n?s:' '.repeat(n-s.length)+s};
const HANG=['','\n\n\n\n\n\n=========','      +\n      |\n      |\n      |\n      |\n      |\n=========','  +---+\n      |\n      |\n      |\n      |\n      |\n=========','  +---+\n  |   |\n  O   |\n      |\n      |\n      |\n=========','  +---+\n  |   |\n  O   |\n  |   |\n      |\n      |\n=========','  +---+\n  |   |\n  O   |\n /|\\  |\n      |\n      |\n=========','  +---+\n  |   |\n  O   |\n /|\\  |\n / \\  |\n      |\n========='];
const WORDS=['HYDROSPANNER','THRUSTER','REACTOR','NEBULA','ASTEROID','GIMBAL','PLASMA','WARPCOIL','STARDOCK','AVIONICS','COOLANT','GRAVLIFT','FREIGHTER','CORVETTE','BIOSHIP','QUASAR','SPROCKET','TORQUE','HYPERSPACE','MECHANIC','SHIELDS','COMET','ORBIT','WRENCH','VOIDMITE','LANDINGGEAR','DILITHIUM','SUPERNOVA','PULSAR','CARBURETOR'];
const FORT=['A clean bay is a happy bay.','Measure twice, weld once.','The customer is always right. Except about the noise. The noise is never what they think.','You will meet a tall, dark freighter.','Today is a good day to check the coolant.','He who skips the quality check reads the one-star review.','Fortune favours the well-calibrated.','If it hums, leave it. If it clunks, quote it.','Every ship is a puzzle. Some puzzles are on fire.','Your lucky numbers are 4, 8, 15, 16, 23 and 42.','Beware of customers who say "it was fine yesterday".','In space, no one can hear you drop a spanner. Tekka can, though.','A smooth landing begins with good gear.','The duck knows.','Coffee is a renewable resource. Probably.','The bigger the dent, the bigger the story.'];
const SHIPS=[
'        __\n   ___/  \\___\n  <__ OMC  __>==-\n      \\__/',
'          /\\\n         /  \\\n        | () |\n       /|    |\\\n      /_|____|_\\\n        /_||_\\\n          VV',
'     _____________\n ===|  [] [] []  |>\n     ~~~~~~~~~~~~~\n   =====FREIGHT====='];
function tPrint(txt,cls){
 TERM.lines.push([String(txt),cls||'']);if(TERM.lines.length>400)TERM.lines.splice(0,TERM.lines.length-400);
 const o=document.getElementById('termout');if(o){const d=document.createElement('div');if(cls)d.className=cls;d.textContent=String(txt);o.appendChild(d);o.scrollTop=o.scrollHeight}
}
function termInit(){
 if(TERM.lines)return;TERM.lines=[];
 tPrint('StarDOS 95 [Version 4.95.1138]','h');tPrint('(C) Copyright Orbital Mechanics Co. All rights reserved.','m');tPrint('');
 tPrint("Type 'help' and press Enter.",'c');tPrint('');
}
function termBody(){
 termInit();
 const col=S.termColor||'green';
 return`<div class="term t-${col}" data-termfocus><div id="termout" aria-live="polite">${TERM.lines.map(([t,c])=>`<div class="${c}">${esc(t)}</div>`).join('')}</div><div class="tline"><span class="tps">${TERM.game?TERM.game.prompt:'C:\\OMC&gt;'}</span><input id="termin" type="text" autocomplete="off" spellcheck="false" aria-label="Command"></div></div>`;
}
function termAfterRender(){
 const o=document.getElementById('termout');if(o)o.scrollTop=o.scrollHeight;
 const i=document.getElementById('termin');if(i&&S.app==='term'&&!crtDlg&&!startOpen)setTimeout(()=>{if(document.getElementById('termin')===i&&$('#modal').hidden)i.focus({preventScroll:true})},30);
}
function setPrompt(p){TERM.game&&(TERM.game.prompt=p);const el=document.querySelector('.tps');if(el)el.innerHTML=p||'C:\\OMC&gt;'}
const CMDS={
 help:['help [command]','List commands, or explain one.'],
 status:['status','Shop overview: money, reputation, bays, crew.'],
 bays:['bays','Every bay at a glance, with progress bars.'],
 bay:['bay <n>','Close look at one bay and its work order.'],
 equip:['equip','Workshop equipment and its condition.'],
 service:['service <id|all>','Service worn equipment back to 100%. Costs credits.'],
 crew:['crew','Your staff: where they are, fatigue and morale.'],
 finger:['finger <name>','Look up one staff member.'],
 lobby:['lobby','Who is in the waiting room and how patient they are.'],
 money:['money','Cash, today so far, and a profit chart.'],
 reviews:['reviews','The latest GalaxyNet reviews.'],
 weather:['weather','Local space weather report.'],
 hangman:['hangman','Guess the word before the mechanic is hanged.'],
 guess:['guess','Guess a number from 1 to 100.'],
 roll:['roll [NdM]','Roll dice. Default 2d6.'],
 fortune:['fortune','A fortune cookie, minus the cookie.'],
 cowsay:['cowsay <text>','A cow says it.'],
 ship:['ship','Draws a ship.'],
 date:['date','Current day and time.'],
 whoami:['whoami','Who are you, really?'],
 dir:['dir','List files. (ls works too.)'],
 type:['type <file>','Print a file. (cat works too.)'],
 color:['color <name>','Terminal colour: green, amber, white, cyan or pink.'],
 history:['history','Commands you have typed.'],
 echo:['echo <text>','Repeat after me.'],
 beep:['beep','Beep.'],
 cls:['cls','Clear the screen. (clear works too.)'],
 exit:['exit','Close the terminal.']
};
const ALIAS={ls:'dir',cat:'type',clear:'cls',staff:'crew',ledger:'money',time:'date',equipment:'equip','?':'help',man:'help',quit:'exit'};
function FILES(){return{
 'README.TXT':"Welcome to StarDOS, boss.\nThe computer knows a lot about the shop. Ask it nicely.\nNot everything is in 'help'. Curious mechanics find things.",
 'TODO.TXT':stickies()[0].lines.map(l=>'- '+l).join('\n'),
 'NOTES.TXT':S.notes||'(empty)',
 'AUTOEXEC.BAT':'@ECHO OFF\nLOADHIGH BAYDRV.SYS\nLOADHIGH SPANNER.EXE\nDUCK.COM /QUACK\nWIN',
 'SECRET.TXT':'If you are reading this, you are the boss.\nThe duck knows the password. The password is not "hunter2".\nTry being polite to the computer.',
 'BAYS.LOG':S.bays.map((v,i)=>{const j=bayJob(i);return`BAY ${i+1}: ${j?j.cust.name+' / '+CLN[j.cls].n+' / '+stageName(j):'idle'}`}).join('\n')
}}
function runCmd(raw){
 const line=raw.trim();
 tPrint((TERM.game?TERM.game.prompt.replace(/&gt;/g,'>'):'C:\\OMC>')+' '+line,'p');
 if(!line)return;
 TERM.hist.push(line);if(TERM.hist.length>50)TERM.hist.shift();TERM.hi=-1;
 if(TERM.game){t_gameInput(line);return}
 const parts=line.split(/\s+/),c0=parts[0].toLowerCase(),arg=parts.slice(1).join(' '),cmd=ALIAS[c0]||c0;
 const low=line.toLowerCase();
 // secrets first
 if(low==='sudo make me a sandwich'){tPrint('Okay.','h');return}
 if(low==='make me a sandwich'){tPrint('What? Make it yourself.','e');return}
 if(low.startsWith('open the pod bay doors')){tPrint("I'm sorry, boss. I'm afraid I can't do that.",'e');return}
 if(low==='rm -rf /'||low==='format c:'||low==='deltree c:'){tPrint('Absolutely not. Tekka keeps the only backup on a floppy in her lunchbox.','e');return}
 if(low==='please'||low.startsWith('please ')){tPrint('Since you asked nicely: the hidden commands are sudo, xyzzy, coffee, ping, matrix, duck, konami and 42. Shh.','h');return}
 switch(cmd){
  case'help':return t_help(arg);
  case'status':return t_status();
  case'bays':S.bays.forEach((v,i)=>t_bayLine(i));return;
  case'bay':{const n=parseInt(arg,10);if(!n||n<1||n>S.bays.length){tPrint(`Usage: bay <1-${S.bays.length}>`,'e');return}return t_bayDetail(n-1)}
  case'equip':return t_equip();
  case'service':return t_service(arg.toLowerCase());
  case'crew':return t_crew();
  case'finger':return t_finger(arg);
  case'lobby':return t_lobby();
  case'money':return t_money();
  case'reviews':return t_reviews();
  case'weather':return t_weather();
  case'hangman':return t_hangman();
  case'guess':TERM.game={type:'guess',n:ri(1,100),tries:0,prompt:'GUESS&gt;'};setPrompt(TERM.game.prompt);tPrint("I'm thinking of a number from 1 to 100. You have 7 tries. Type 'quit' to give up.",'c');return;
  case'roll':{const m=(arg||'2d6').match(/^(\d*)d(\d+)$/i);if(!m){tPrint('Usage: roll 3d6','e');return}const n=Math.min(20,+m[1]||1),d=Math.min(1000,+m[2]);if(!d){tPrint('A zero-sided die? Bold.','e');return}const r=Array.from({length:n},()=>ri(1,d));tPrint(`${r.join(' + ')} = ${r.reduce((a,b)=>a+b,0)}`,'h');return}
  case'fortune':tPrint(pick(FORT),'c');return;
  case'cowsay':return t_cowsay(arg||'Moo. Service your gear.');
  case'ship':tPrint(pick(SHIPS),'c');return;
  case'date':tPrint(`Day ${day()}, ${clock(S.t)} Galactic Standard Time. ${P().short}.`);return;
  case'whoami':tPrint('boss  (owner, chief mechanic, chief coffee drinker)');return;
  case'dir':{const f=FILES();tPrint(' Volume in drive C is ORBITAL');tPrint(' Directory of C:\\OMC');tPrint('');Object.keys(f).forEach(k=>tPrint(`${padR(k,14)} ${padL(f[k].length*7,8)} bytes`));tPrint(`        ${Object.keys(f).length} file(s)`);return}
  case'type':{const f=FILES(),k=arg.toUpperCase();if(!arg){tPrint('Usage: type <file>','e');return}if(f[k]){f[k].split('\n').forEach(l=>tPrint(l));return}tPrint(`File not found - ${arg}`,'e');return}
  case'color':{const c=arg.toLowerCase();if(!['green','amber','white','cyan','pink'].includes(c)){tPrint('Usage: color green|amber|white|cyan|pink','e');return}S.termColor=c;const t=document.querySelector('.term');if(t)t.className='term t-'+c;tPrint('Colour set.');return}
  case'history':TERM.hist.forEach((h,i)=>tPrint(`${padL(i+1,3)}  ${h}`));return;
  case'echo':tPrint(arg);return;
  case'beep':sfx('ding');tPrint('*BEEP*');return;
  case'cls':TERM.lines=[];{const o=document.getElementById('termout');if(o)o.innerHTML=''}return;
  case'exit':S.app=null;dirty();const i=document.getElementById('termin');i&&i.blur();return;
  // hidden
  case'sudo':tPrint('boss is not in the sudoers file. This incident will be reported to Tekka.','e');return;
  case'xyzzy':tPrint('Nothing happens.');return;
  case'coffee':tPrint('418: I\'m a teapot. Try the machine in the waiting room.','e');return;
  case'ping':tPrint('pong');return;
  case'42':tPrint('Yes, but what was the question?','h');return;
  case'hello':case'hi':case'hey':tPrint(`Hello, boss. It's ${clock5(S.t)} on day ${day()}. ${S.jobs.filter(j=>j.stage==='lobby').length} customer(s) are waiting.`);return;
  case'duck':tPrint('    __\n___( o)>\n\\ <_. )\n `---\'   Quack. Explain your problem to the duck. Out loud.','h');sfx('blip');return;
  case'konami':case'uuddlrlrba':S.flags.konami=(S.flags.konami||0)+1;if(S.flags.konami===1){addMoney(30,'Konami');tPrint('+30 lives! Well, +30 credits. Only works once.','h')}else tPrint('Nice try. Once was enough.','e');return;
  case'matrix':return t_matrix();
  case'win':tPrint('You are already in StarDOS, boss.');return;
  case'doom':tPrint('Not enough memory to run DOOM.EXE.','e');return;
  case'dance':tPrint('  o   \\o/   o/   \\o   o\n /|\\   |    /|    |\\  /|\\\n / \\  / \\   / \\  / \\  / \\','c');return;
 }
 tPrint(`Bad command or file name: ${parts[0]}`,'e');
}
function t_help(arg){
 if(arg){const k=ALIAS[arg.toLowerCase()]||arg.toLowerCase();const c=CMDS[k];if(!c){tPrint(`No help for '${arg}'.`,'e');return}tPrint(c[0],'h');tPrint('  '+c[1]);return}
 tPrint('StarDOS commands:','h');
 Object.values(CMDS).forEach(([u,d])=>tPrint(`  ${padR(u,18)} ${d}`));
 tPrint('');tPrint('Up/Down arrows recall history. Tab completes a command.','m');
 tPrint('Some commands are not listed. Curious mechanics find them.','m');
}
function t_status(){
 tPrint(`ORBITAL MECHANICS CO.  ${P().short.toUpperCase()}   DAY ${day()}  ${clock5(S.t)}`,'h');
 tPrint('-'.repeat(60),'m');
 tPrint(`CREDITS ${padR(cr(S.money),14)} REPUTATION ${abar(S.rep/100,10)} ${Math.round(S.rep)}/100`);
 tPrint(`DOORS   ${padR(S.open?'OPEN':'CLOSED',14)} WAITING ${S.jobs.filter(j=>j.stage==='lobby').length}/${seats()}   READY ${S.jobs.filter(j=>j.stage==='ready').length}`);
 S.bays.forEach((v,i)=>t_bayLine(i));
 const worn=Object.keys(S.eq).filter(k=>(S.cond[k]??100)<60);
 tPrint(`CREW    ${techs().map(s=>s.name.split(' ')[0]+(avail(s)?s.bay>=0?'@'+(s.bay+1):'@bench':'(off)')).join('  ')||'none'}`);
 if(worn.length)tPrint(`WARNING ${worn.length} piece(s) of equipment need a service.`,'e');
 if(unread())tPrint(`MAIL    ${unread()} unread`,'c');
}
function jobPct(j){const tot=j.tasks.reduce((a,t)=>a+t.h,0)||1;return j.tasks.reduce((a,t)=>a+Math.min(t.prog,t.h),0)/tot}
function t_bayLine(i){
 const j=bayJob(i);
 if(!j){tPrint(`BAY ${i+1}   -- empty --`,'m');return}
 const p=j.stage==='work'?jobPct(j):j.stage==='assess'?Object.keys(j.scan).length/SYS.length:j.stage==='ready'||j.stage==='qc'?1:0;
 tPrint(`BAY ${i+1}   ${padR(CLN[j.cls].n,14)} ${padR(stageName(j).toUpperCase(),14)} ${abar(p,16)} ${padL(Math.round(p*100),3)}%`);
}
function t_bayDetail(b){
 const j=bayJob(b);
 if(!j){tPrint(`Bay ${b+1} is empty.`,'m');return}
 tPrint(`BAY ${b+1}: ${j.cust.name}'s ${CLN[j.cls].n} (${j.cust.species})`,'h');
 tPrint(`Stage: ${stageName(j)}${j.vip?'   *** VIP ***':''}`);
 const crew=S.staff.filter(s=>s.role==='tech'&&s.bay===b&&avail(s)).map(s=>s.name.split(' ')[0]);
 tPrint(`Crew: ${crew.join(', ')||'nobody assigned'}`);
 if(j.stage==='assess'||j.stage==='quote'){SYS.forEach(s=>{const f=j.finds.filter(f=>ISSN[f.iid].sys===s.id);tPrint(`  ${padR(s.n,14)} ${j.scan[s.id]?f.length?'FAULT: '+f.map(x=>ISSN[x.iid].n).join(', '):'ok':'not scanned'}`,f.length?'e':j.scan[s.id]?'':'m')});return}
 j.tasks.forEach(t=>{const who=S.staff.find(s=>s.id===t.by);tPrint(`  ${padR(t.n,34)} ${abar(t.prog/t.h,12)} ${t.done?'DONE':who?who.name.split(' ')[0]:hasEq(t.eq)?'waiting':'NO GEAR'}`,t.done?'c':hasEq(t.eq)?'':'e')});
 if(j.tasks.length)tPrint(`Quote: ${cr(quoteTotal(j))}`);
}
function t_equip(){
 tPrint(`${padR('ID',10)}${padR('EQUIPMENT',28)}CONDITION`,'h');
 Object.keys(S.eq).forEach(k=>{const c=Math.round(S.cond[k]??100);tPrint(`${padR(k,10)}${padR(EQN[k].n,28)}${abar(c/100,10)} ${padL(c,3)}%${c<30?'  !! WORN OUT':c<60?'  ! service soon':''}`,c<30?'e':c<60?'w':'')});
 tPrint('');tPrint("Worn gear works slower and causes mistakes. 'service <id>' fixes it up.",'m');
}
function t_service(id){
 if(!id){tPrint('Usage: service <id|all>','e');return}
 const ids=id==='all'?Object.keys(S.eq).filter(k=>(S.cond[k]??100)<100):[id];
 if(!ids.length){tPrint('Everything is already in perfect shape.');return}
 if(id==='all'){const tot=ids.reduce((a,k)=>a+serviceCost(k),0);tPrint(`Servicing ${ids.length} item(s) for ${cr(tot)}...`)}
 ids.forEach(k=>{if(!EQN[k]){tPrint(`Unknown equipment '${k}'. Type 'equip' for IDs.`,'e');return}const err=serviceEq(k);if(err)tPrint(err,'e');else tPrint(`${EQN[k].n} serviced: 100%. (${cr(serviceCost(k))})`,'c')});
}
function t_crew(){
 tPrint(`${padR('NAME',18)}${padR('ROLE',8)}${padR('WHERE',8)}${padR('FATIGUE',14)}MORALE`,'h');
 S.staff.forEach(s=>tPrint(`${padR(s.name,18)}${padR(s.role==='mgr'?'MGR':'TECH',8)}${padR(!avail(s)?'OFF':s.role==='mgr'?'office':s.bay>=0?'bay '+(s.bay+1):'bench',8)}${abar(s.fat,10)}  ${abar(s.morale,10)}`,s.morale<.35?'e':''));
}
function t_finger(n){
 if(!n){tPrint('Usage: finger <name>','e');return}
 const s=S.staff.find(x=>x.name.toLowerCase().includes(n.toLowerCase()));
 if(!s){if(n.toLowerCase()==='boss'||n.toLowerCase()==='me'){tPrint('Login: boss          Name: You\nPlan: Run the best shop on the Rim. Drink coffee.');return}tPrint(`finger: ${n}: no such user.`,'e');return}
 const plans=['Fix the bay door squeak. Eventually.','Win the zero-g darts league.','Find out who keeps taking my hydrospanner.','Save up for a hover-bike.','Learn warp coil calibration.','Nap. Strategically.','Teach the void-mites to fetch.'];
 tPrint(`Login: ${padR(s.name.split(' ')[0].toLowerCase(),14)}Name: ${s.name}`,'h');
 tPrint(`Role:  ${padR(s.role==='mgr'?'Manager':'Technician',14)}Species: ${s.species}`);
 tPrint(`Wage:  ${padR(cr(s.wage)+'/day',14)}Trait: ${s.trait?TRAITS[s.trait].n:'none'}`);
 tPrint(`MECH ${abar(s.mech/10,10)} ${s.mech}   ELEC ${abar(s.elec/10,10)} ${s.elec}   DIAG ${abar(s.diag/10,10)} ${s.diag}`);
 tPrint(`Morale ${abar(s.morale,10)} ${pct(s.morale)}   Fatigue ${abar(s.fat,10)} ${pct(s.fat)}`);
 tPrint(`Jobs done: ${s.done}   Mistakes: ${s.mistakes}`);
 tPrint(`Plan: ${plans[s.id%plans.length]}`,'m');
}
function t_lobby(){
 const l=S.jobs.filter(j=>j.stage==='lobby');
 tPrint(`WAITING ROOM  ${l.length}/${seats()} seats  ${S.open?'OPEN':'CLOSED'}  patience x${patMult().toFixed(2)}`,'h');
 if(!l.length)tPrint('Nobody here. The magazines are lonely.','m');
 l.forEach(j=>tPrint(`  ${padR(j.cust.name,18)} ${padR(CLN[j.cls].n,12)} ${abar(j.patience/(j.pat0||400),12)}${j.asked?' (asked to wait)':''}`,j.patience/(j.pat0||400)<.25?'e':''));
 const own=LOBBY.filter(x=>S.lobby[x.id]).map(x=>x.n);tPrint(`Upgrades: ${own.join(', ')||'none. The coffee machine is a good start.'}`,'m');
}
function t_money(){
 tPrint(`CASH ${cr(S.money)}   TODAY +${cr(S.today.inc)} / -${cr(S.today.exp)}`,'h');
 tPrint(`Daily costs: wages ${cr(S.staff.reduce((a,s)=>a+s.wage,0))} + rent ${cr(P().rent)}`);
 const h=S.hist.slice(0,8).reverse();
 if(!h.length){tPrint('No history yet. Come back tomorrow.','m');return}
 const mx=Math.max(1,...h.map(x=>Math.abs(x.inc-x.exp)));
 h.forEach(x=>{const p=x.inc-x.exp,n=Math.round(Math.abs(p)/mx*24);tPrint(`DAY ${padL(x.day,3)} ${padL(cr(p),10)} ${p>=0?'|'+'#'.repeat(n):'|'+'-'.repeat(n)}`,p>=0?'c':'e')});
}
function t_reviews(){
 if(!S.reviews.length){tPrint('No reviews yet.','m');return}
 S.reviews.slice(0,5).forEach(r=>{tPrint(`${'*'.repeat(r.stars)}${'.'.repeat(5-r.stars)}  ${r.name}, day ${r.day}${r.reply?'':'  [no reply]'}`,r.stars>=4?'c':r.stars<=2?'e':'h');tPrint('  "'+r.text+'"')});
}
function t_weather(){
 const st=P().where==='station',rng=(day()*37)%100;
 tPrint(`SPACE WEATHER: ${st?'Halo Ring, high orbit':"Ruskin's Rest, surface"}`,'h');
 tPrint(`Solar wind ${300+rng*3} km/s   Flare risk ${['LOW','LOW','MODERATE','HIGH'][rng%4]}   ${st?'Debris: scattered':'Dust: '+['light','gusty','thick'][rng%3]}`);
 if(S.slowUntil>S.t)tPrint('ALERT: void-mite swarm in the workshop. Work is slower.','e');
 if(S.outUntil>S.t)tPrint('ALERT: power outage in progress.','e');
 if(S.partsMod<1)tPrint('Market: parts sale on!','c');if(S.partsMod>1)tPrint('Market: parts embargo. Prices up.','e');
 tPrint(pick(['Good flying weather.','Bring a jacket. Space is cold.','Chance of meteors: 12%.','Perfect day to fix a thruster.']),'m');
}
function t_hangman(){
 const w=pick(WORDS);TERM.game={type:'hang',w,g:[],bad:0,prompt:'LETTER&gt;'};setPrompt(TERM.game.prompt);
 tPrint("HANGMAN! Guess the word one letter at a time. 'quit' to stop.",'h');t_hangShow();
}
function t_hangShow(){
 const g=TERM.game;tPrint(HANG[g.bad+1]||HANG[7],'c');
 tPrint('Word:   '+g.w.split('').map(c=>g.g.includes(c)?c:'_').join(' '),'h');
 const miss=g.g.filter(c=>!g.w.includes(c));if(miss.length)tPrint('Misses: '+miss.join(' '),'e');
}
function t_gameInput(line){
 const g=TERM.game,v=line.trim().toUpperCase();
 if(v==='QUIT'||v==='EXIT'){tPrint(g.type==='hang'?`The word was ${g.w}.`:`It was ${g.n}.`,'m');TERM.game=null;setPrompt('');return}
 if(g.type==='guess'){const n=parseInt(v,10);if(!n){tPrint('A number, please.','e');return}g.tries++;
  if(n===g.n){tPrint(`Yes! ${n} in ${g.tries} ${g.tries===1?'try':'tries'}.`,'h');sfx('win');TERM.game=null;setPrompt('');return}
  if(g.tries>=7){tPrint(`Out of tries. It was ${g.n}.`,'e');sfx('lose');TERM.game=null;setPrompt('');return}
  tPrint(n<g.n?'Higher.':'Lower.');return}
 if(g.type==='hang'){
  if(v.length>1){if(v===g.w){g.g.push(...g.w.split(''))}else{g.bad+=2;tPrint('Nope.','e')}}
  else if(!/^[A-Z]$/.test(v)){tPrint('One letter, please.','e');return}
  else if(g.g.includes(v)){tPrint('Already guessed that.','m');return}
  else{g.g.push(v);if(!g.w.includes(v)){g.bad++;sfx('bad')}else sfx('blip')}
  const won=g.w.split('').every(c=>g.g.includes(c));
  if(won){tPrint('Word:   '+g.w.split('').join(' '),'h');tPrint('You saved the mechanic! Nice.','h');sfx('win');S.flags.hang=(S.flags.hang||0)+1;TERM.game=null;setPrompt('');return}
  if(g.bad>=6){tPrint(HANG[7],'e');tPrint(`Game over. The word was ${g.w}.`,'e');sfx('lose');TERM.game=null;setPrompt('');return}
  t_hangShow();
 }
}
function t_cowsay(t){
 t=t.slice(0,48);tPrint(' '+'_'.repeat(t.length+2)+'\n< '+t+' >\n '+'-'.repeat(t.length+2)+'\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||');
}
function t_matrix(){
 let n=0;const ch='01アイウエオカキクケコｱｲｳ#$%&*';
 const iv=setInterval(()=>{if(!document.getElementById('termout')||n++>24){clearInterval(iv);if(document.getElementById('termout'))tPrint('Wake up, boss... the coolant needs changing.','h');return}tPrint(Array.from({length:58},()=>R()<.3?' ':ch[ri(0,ch.length-1)]).join(''),'c')},70);
}
function termKey(e){
 const i=e.target;
 if(e.key==='Enter'){e.preventDefault();const v=i.value;i.value='';sfx('key');runCmd(v);return}
 if(e.key==='ArrowUp'){e.preventDefault();if(!TERM.hist.length)return;TERM.hi=TERM.hi<0?TERM.hist.length-1:Math.max(0,TERM.hi-1);i.value=TERM.hist[TERM.hi];return}
 if(e.key==='ArrowDown'){e.preventDefault();if(TERM.hi<0)return;TERM.hi++;if(TERM.hi>=TERM.hist.length){TERM.hi=-1;i.value=''}else i.value=TERM.hist[TERM.hi];return}
 if(e.key==='Tab'){e.preventDefault();const v=i.value.toLowerCase();if(!v)return;const m=[...Object.keys(CMDS),...Object.keys(ALIAS)].filter(k=>k.startsWith(v));if(m.length===1)i.value=m[0]+' ';else if(m.length)tPrint(m.join('  '),'m');return}
 if(e.key==='l'&&e.ctrlKey){e.preventDefault();runCmd('cls')}
}
