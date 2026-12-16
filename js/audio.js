/* ---------- sound + floaty numbers ---------- */
let AC=null;
const SFX={
 click:[[660,.04,'square',.05]],
 blip:[[520,.06,'square',.05],[780,.06,'square',.04,.06]],
 coin:[[988,.07,'square',.06],[1319,.16,'square',.06,.07]],
 bell:[[1568,.5,'sine',.12],[2093,.4,'sine',.06,.02]],
 ding:[[880,.12,'triangle',.09],[1175,.2,'triangle',.08,.1]],
 good:[[523,.08,'square',.05],[659,.08,'square',.05,.08],[784,.18,'square',.05,.16]],
 bad:[[220,.14,'sawtooth',.06],[165,.25,'sawtooth',.06,.13]],
 boost:[[300,.05,'square',.05],[600,.07,'square',.04,.04]],
 key:[[1200,.015,'square',.025]],
 boot:[[220,.12,'square',.05],[330,.12,'square',.05,.12],[440,.12,'square',.05,.24],[880,.3,'square',.05,.36]],
 win:[[523,.1,'square',.05],[659,.1,'square',.05,.1],[784,.1,'square',.05,.2],[1047,.3,'square',.05,.3]],
 lose:[[392,.15,'triangle',.07],[330,.15,'triangle',.07,.15],[262,.4,'triangle',.07,.3]]
};
function sfx(k){
 if(!S||!S.sound||!SFX[k])return;
 try{
  if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
  if(AC.state==='suspended')AC.resume();
  const t0=AC.currentTime;
  SFX[k].forEach(([f,d,type,v,off])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t0+(off||0));g.gain.exponentialRampToValueAtTime(.0001,t0+(off||0)+d);o.connect(g).connect(AC.destination);o.start(t0+(off||0));o.stop(t0+(off||0)+d+.02)});
 }catch(e){}
}
function floatAt(sel,txt,kind,xy){
 const host=typeof sel==='string'?document.querySelector(sel):sel;
 let x,y;
 if(xy){x=xy[0];y=xy[1]}else if(host){const r=host.getBoundingClientRect();if(!r.width)return;x=r.left+r.width/2;y=r.bottom-4}else return;
 const el=document.createElement('div');el.className='floaty '+(kind||'');el.textContent=txt;el.style.left=x+'px';el.style.top=y+'px';
 document.body.appendChild(el);setTimeout(()=>el.remove(),1300);
}
