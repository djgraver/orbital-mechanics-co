/* ---------- status bar news ticker ---------- */
const NEWS=['Rim racing league announces zero-g drift category','Local void-mite population "under control", says nobody','Hydrospanner prices steady for third cycle running','Jump-gate 7 reopens after sneezing incident','Scientists confirm space is still big','Halo Ring council approves new coffee tax','Pirates seen near the Kessler belt. Lock your bays.','Ondari bioship spotted humming a tune','Guild of Starship Mechanics: "Always check the coolant"','Freighter captain wins lottery, buys second freighter','GalaxyNet down for 4 minutes. Society collapses briefly.','Rubber duck sales surge among mechanics'];
function newsText(){
 if(!S)return'';
 const live=[];
 const best=S.reviews&&S.reviews[0];if(best)live.push(`New review: ${'★'.repeat(best.stars)} "${best.text.slice(0,60)}${best.text.length>60?'…':''}"`);
 live.push(`Orbital Mechanics Co. has serviced ${S.stats.served} ship${S.stats.served===1?'':'s'}`);
 if(S.partsMod<1)live.push('PARTS SALE on across the Rim');if(S.partsMod>1)live.push('Parts embargo pushes prices up');
 const pool=[...live,...NEWS.slice().sort(()=>R()-.5).slice(0,4)];
 return pool.join('   ◆   ');
}
function tickerInit(){
 const t=document.getElementById('tick');if(!t)return;
 const set=()=>{t.textContent=newsText();t.style.animationDuration=Math.max(30,t.textContent.length*.22)+'s'};
 t.addEventListener('animationiteration',set);
 let tries=0;const iv=setInterval(()=>{if(S){set();clearInterval(iv)}if(++tries>600)clearInterval(iv)},500);
}
tickerInit();
