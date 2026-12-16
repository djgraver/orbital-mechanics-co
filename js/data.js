/* ---------- utils ---------- */
const $=s=>document.querySelector(s);
const R=Math.random, ri=(a,b)=>a+Math.floor(R()*(b-a+1)), rf=(a,b)=>a+R()*(b-a), pick=a=>a[Math.floor(R()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>(n<0?'-':'')+'₢'+Math.abs(Math.round(n)).toLocaleString();
const pct=v=>Math.round(v*100)+'%';
const SAVE='warpwrench_save_v1';

/* ---------- data ---------- */
const RATE=110;
const SYS=[{id:'hull',n:'Hull'},{id:'prop',n:'Propulsion'},{id:'reac',n:'Reactor'},{id:'shld',n:'Shields'},{id:'life',n:'Life support'},{id:'avio',n:'Avionics'},{id:'warp',n:'Warp drive'},{id:'gear',n:'Landing gear'},{id:'powr',n:'Power grid'}];
const SYSN=Object.fromEntries(SYS.map(s=>[s.id,s.n]));
const ISS=[
 {id:'frac',sys:'hull',n:'Hull plating micro-fractures',eq:'welder',sk:'mech',h:3,p:220,sev:2,sym:["There's a whistling noise when I hit atmosphere.","I keep getting a pressure warning on the aft deck."]},
 {id:'dent',sys:'hull',n:'Asteroid impact dent',eq:'basic',sk:'mech',h:2,p:90,sev:1,sym:["I clipped a rock in the belt. Probably fine?","There's a big dent on the port side."]},
 {id:'foul',sys:'prop',n:'Carbon-fouled thruster nozzles',eq:'basic',sk:'mech',h:2,p:80,sev:1,sym:["She sputters on takeoff.","Thrust feels weak, like she's tired."]},
 {id:'gimb',sys:'prop',n:'Misaligned thruster gimbal',eq:'stand',sk:'mech',h:3,p:300,sev:2,sym:["The ship pulls to the left.","I have to fight the stick to fly straight."]},
 {id:'leak',sys:'reac',n:'Reactor coolant leak',eq:'reactor',sk:'mech',h:5,p:900,sev:3,sym:["The reactor temp gauge keeps creeping up.","Something smells like hot metal and mint."]},
 {id:'rods',sys:'reac',n:'Degraded fuel rods',eq:'reactor',sk:'elec',h:4,p:1200,sev:2,sym:["Fuel economy has gone way down.","Power dips every time I accelerate."]},
 {id:'emit',sys:'shld',n:'Shield emitter desync',eq:'harm',sk:'elec',h:3,p:450,sev:2,sym:["The shields flicker when I raise them.","There are gaps in the shield display."]},
 {id:'scrb',sys:'life',n:'Clogged CO₂ scrubbers',eq:'basic',sk:'mech',h:1,p:60,sev:1,sym:["The cabin air feels stuffy.","My crew keeps getting headaches."]},
 {id:'grav',sys:'life',n:'Faulty gravity plate',eq:'basic',sk:'elec',h:2,p:260,sev:2,sym:["Sometimes my coffee floats.","Gravity goes funny in the galley."]},
 {id:'firm',sys:'avio',n:'Corrupted nav firmware',eq:'basic',sk:'elec',h:2,p:40,sev:1,sym:["The nav computer reboots mid-jump.","My star charts show the wrong sector."]},
 {id:'sens',sys:'avio',n:'Misaligned sensor dish',eq:'basic',sk:'mech',h:1.5,p:90,sev:1,sym:["Sensors keep showing ghost contacts.","Scanner range is terrible lately."]},
 {id:'coil',sys:'warp',n:'Warp coil phase drift',eq:'warpcal',sk:'elec',h:6,p:1400,sev:3,sym:["Warp jumps land me way off target.","There's a horrible hum when the warp spools up."]},
 {id:'strt',sys:'gear',n:'Worn landing struts',eq:'basic',sk:'mech',h:2,p:150,sev:1,sym:["Landings are really bumpy.","The ship leans when it's parked."]},
 {id:'cond',sys:'powr',n:'Frayed power conduit',eq:'basic',sk:'elec',h:2,p:120,sev:2,sym:["Lights flicker all over the ship.","I got a shock touching the console."]},
 {id:'cell',sys:'powr',n:'Dead backup power cell',eq:'basic',sk:'elec',h:1,p:180,sev:1,sym:["The backup power alarm won't stop beeping."]},
 {id:'burn',sys:'prop',n:'Overtuned afterburner',eq:'stand',sk:'mech',h:3,p:500,sev:2,only:['racer'],sym:["Engine temps redline every time I hit the afterburner."]},
 {id:'memb',sys:'hull',n:'Infected hull membrane',eq:'bio',sk:'mech',h:4,p:700,sev:3,only:['bioship'],sym:["The hull has gone grey and it's weeping.","My ship seems... sad? It keeps sighing."]},
 {id:'lasr',sys:'powr',n:'Burnt-out mining laser coupling',eq:'basic',sk:'elec',h:3,p:400,sev:2,only:['barge'],sym:["The mining laser cuts out after a few seconds."]},
 {id:'turr',sys:'shld',n:'Jammed point-defence turret',eq:'basic',sk:'mech',h:3,p:350,sev:2,only:['corvette'],sym:["Turret two won't track. Command is not pleased."]}
];
const ISSN=Object.fromEntries(ISS.map(i=>[i.id,i]));
const UPSELL={id:'polish',n:'Valet & hull polish',eq:'basic',sk:'mech',h:1,p:40,sev:0,sys:'hull'};
const FALSE_SYM=["Honestly, I think it just needs a once-over.","My cousin says the flux manifold is shot.","It makes a sort of 'bwoop' noise. Is that bad?","The cup holder is broken. That counts, right?","It smells weird. Not bad weird. Just weird."];
const EQ=[
 {id:'basic',n:'Basic tool wall',c:0,d:'Spanners, hydro-drivers and patience.',tier:0},
 {id:'welder',n:'Plasma welder',c:2500,d:'Repairs hull plating fractures.',tier:0},
 {id:'stand',n:'Thruster test stand',c:3200,d:'Aligns thruster gimbals.',tier:0},
 {id:'diag',n:'Diagnostic scanner array',c:4000,d:'Faults show up far more reliably in scans, and scans are quicker.',tier:0},
 {id:'harm',n:'Shield harmonizer',c:5000,d:'Recalibrates shield emitters.',tier:0},
 {id:'reactor',n:'Reactor containment rig',c:9000,d:'Lets your team open up reactors safely.',tier:0},
 {id:'drones',n:'Auto-wrench drones',c:7000,d:'Every tech works 25% faster.',tier:1},
 {id:'lift',n:'Heavy grav-lift',c:12000,d:'Lets you take freighters and patrol corvettes.',tier:1},
 {id:'warpcal',n:'Warp coil calibrator',c:15000,d:'Tunes warp coils. Big money jobs.',tier:1},
 {id:'bio',n:'Bio-regeneration tank',c:18000,d:'Heals living hulls. Needed for Ondari bioships.',tier:2}
];
const EQN=Object.fromEntries(EQ.map(e=>[e.id,e]));
const CLASSES=[
 {id:'skiff',n:'Skiff',w:5,tier:0,iss:[1,2],sc:.8,nowarp:1,cust:.08},
 {id:'shuttle',n:'Shuttle',w:5,tier:0,iss:[1,3],sc:.9,nowarp:1,cust:.08},
 {id:'courier',n:'Courier',w:4,tier:0,iss:[2,3],sc:1,cust:.1},
 {id:'yacht',n:'Luxury yacht',w:3,tier:1,iss:[2,4],sc:1.05,rich:1,cust:.45},
 {id:'freighter',n:'Freighter',w:4,tier:1,iss:[2,4],sc:1.1,large:1},
 {id:'corvette',n:'Patrol corvette',w:2,tier:2,iss:[2,4],sc:1.1,large:1},
 {id:'barge',n:'Mining barge',w:3,tier:2,iss:[2,4],sc:1.1,large:1},
 {id:'racer',n:'Custom racer',w:2,tier:2,iss:[1,3],sc:.95,rich:1,cust:1,nowarp:1},
 {id:'bioship',n:'Ondari bioship',w:2,tier:2,iss:[2,3],sc:1,cust:.15}
];
const CUSTOM=[
 {id:'flame',n:'Custom flame paint job',sys:'hull',sk:'mech',eq:'basic',h:3,p:350,sev:0,ask:"While she's in, can you paint flames down the side? Big ones."},
 {id:'glow',n:'Neon underglow kit',sys:'powr',sk:'elec',eq:'basic',h:2,p:280,sev:0,ask:"I want underglow. Purple. Non-negotiable."},
 {id:'tint',n:'Tinted canopy',sys:'avio',sk:'mech',eq:'basic',h:1,p:150,sev:0,ask:"Could you tint the canopy? The suns out here are brutal."},
 {id:'horn',n:'Musical proximity horn',sys:'avio',sk:'elec',eq:'basic',h:1,p:90,sev:0,ask:"Can you fit a horn that plays the Rim anthem?"},
 {id:'seats',n:'Grav-foam racing seats',sys:'life',sk:'mech',eq:'basic',h:2,p:420,sev:0,ask:"New seats, please. The good grav-foam ones."}
];
const CUSTOMN=Object.fromEntries(CUSTOM.map(c=>[c.id,c]));
const itemDef=t=>ISSN[t.iid]||CUSTOMN[t.iid]||UPSELL;
const CLN=Object.fromEntries(CLASSES.map(c=>[c.id,c]));
const PROPS=[
 {n:"Dusty garage, Ruskin's Rest",short:'Planet garage',bays:2,staff:4,c:0,rent:150,where:'planet',seats:3},
 {n:'Halo Ring service port',short:'Orbital port',bays:3,staff:8,c:30000,rent:600,where:'station',seats:4},
 {n:'Halo Ring grand dock',short:'Grand dock',bays:5,staff:13,c:70000,rent:1300,where:'station',seats:5}
];
const FIRST=['Zix','Orla','Brannoc','Tekka','Vim','Juno','Kas','Mirelle','Dro','Pell','Quorra','Sabin','Yuli','Hekk','Ansel','Nyx','Rook','Tamsin','Ozzo','Lira','Gub','Fenna','Corvo','Ilsa','Baz','Wen','Pim','Thora','Ekko','Marlo','Desh','Arlo','Veska','Mox'];
const LAST=['Vance','Okonkwo','Drel','Marsh','Quill','Sorensen','Ferro','Kade','Lumen','Brask','Hollow','Tanaka','Reyes','Voss','Achter','Nkemelu','Strand','Pryce','Halloran','Ibarra','Szabo','Morrow'];
const SPECIES=['Human','Vrelli','Kossk','Ondari','Thrune','Mipp','Selkari','Gravvian'];
const TRAITS={careful:{n:'Careful',d:'Half the mistakes, a little slower'},fast:{n:'Speedy',d:'Works fast, more mistakes'},lazy:{n:'Laid-back',d:'Slower, never stressed'},ace:{n:'Ace',d:'Gifted. Fewer mistakes'},cheer:{n:'Cheerful',d:'Morale stays high'},shady:{n:'Knows people',d:'Shady customers find you more often'},tireless:{n:'Tireless',d:'Never gets tired'}};
const PERS={
 friendly:{n:'Friendly',b:1,hi:["Hi there! Hope you're having a good cycle.","Oh, lovely place you've got here!"]},
 thrifty:{n:'Thrifty',b:.75,hi:["I'll be honest, money's tight.","How much is this going to cost me?"]},
 haggler:{n:'Haggler',b:.95,hi:["I've heard you lot overcharge.","Let's keep this reasonable, yes?"]},
 wealthy:{n:'Wealthy',b:1.7,hi:["I need this done properly. Cost is no object.","My time is valuable. Let's be quick."]},
 grumpy:{n:'Grumpy',b:1,hi:["Third shop this week. Don't waste my time.","Ugh. Just fix it."]}
};


/* lobby upgrades: pat = patience bonus, seats = extra seats */
const LOBBY=[
 {id:'mags',n:'Magazine rack',c:250,pat:.15,d:'Old copies of Thrust Monthly. Customers wait 15% longer.'},
 {id:'coffee',n:'Coffee machine',c:900,pat:.4,d:'Free coffee. Customers wait 40% longer.'},
 {id:'sofa',n:'Comfy sofa',c:1200,pat:.2,seats:2,d:'Two more seats and 20% more patience.'},
 {id:'tv',n:'Holo-TV',c:1800,pat:.3,d:'Plays the GalaxyNet news. Customers wait 30% longer.'},
 {id:'vend',n:'Snack vending machine',c:1500,pat:.1,earn:1,d:'Waiting customers buy snacks: about ₢15 an hour each.'},
 {id:'arcade',n:'Arcade cabinet',c:2600,pat:.35,d:'"Asteroid Panic!" Customers wait 35% longer.'},
 {id:'tank',n:'Space jellyfish tank',c:3500,pat:.25,tips:1,d:'Calm customers tip better: +5% on every bill.'}
];
const LOBN=Object.fromEntries(LOBBY.map(l=>[l.id,l]));
