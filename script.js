/* =========================================================
   SON GOKU — THE ULTIMATE SAIYAN LEGACY
   All content data + interactive behavior.
   Fan tribute by REXU. Not affiliated with Toei/Shueisha.
   ========================================================= */
'use strict';

/* ============================================================
   1. DATA
   ============================================================ */
const TRANSFORMATIONS = [
  { id:'oozaru', name:'Great Ape', jp:'Ōzaru', color:'#b5451f', tagline:'An uncontrolled rampage powered by moonlight.',
    desc:'Under a full moon, a Saiyan with a tail loses all reason and transforms into a colossal ape, fighting on raw instinct rather than skill.',
    power:'Roughly 10× base power, but with almost no technique behind it.', first:'Dragon Ball, early Pilaf Saga', battles:'Triggered unwittingly near Pilaf\u2019s castle; later used against Goku himself by Vegeta',
    stats:{power:5,speed:2,control:1,strain:3} },
  { id:'kaioken', name:'Kaioken', jp:'Kaiō-ken', color:'#ff4d4d', tagline:'Borrowed power, paid for in damage to the body.',
    desc:'A forbidden technique taught by King Kai that multiplies a fighter\u2019s current strength on demand — the higher the multiplier, the more it burns the user from the inside.',
    power:'Stacks as a multiplier (x2, x3, x10, x20+) on top of whatever form is already active.', first:'Dragon Ball Z, Vegeta Saga', battles:'Goku vs. Vegeta',
    stats:{power:6,speed:7,control:4,strain:8} },
  { id:'ssj', name:'Super Saiyan', jp:'Sūpā Saiya-jin', color:'#ffcc33', tagline:'Legend made real — golden hair, gold eyes, grief as the spark.',
    desc:'The legendary Saiyan transformation, triggered for the first time by overwhelming rage and grief. Hair turns gold, eyes turn teal-green, and raw power multiplies dramatically.',
    power:'Roughly 50× base power.', first:'Dragon Ball Z, Namek/Frieza Saga', battles:'Goku vs. Frieza',
    stats:{power:6,speed:6,control:6,strain:3} },
  { id:'ssj-grades', name:'Super Saiyan Grade Forms', jp:'Daini/Sandankai', color:'#ffaa00', tagline:'Bigger isn\u2019t always better.',
    desc:'Intermediate, bulkier evolutions of Super Saiyan (sometimes called Ascended or Full-Power Super Saiyan) that trade speed for raw muscle mass. Mostly explored by Vegeta and Future Trunks; Goku\u2019s own path favored refining speed and control instead of bulk.',
    power:'Above base Super Saiyan, but at a real cost to mobility.', first:'Dragon Ball Z, Android/Cell Saga', battles:'Primarily Vegeta and Trunks vs. the Androids',
    stats:{power:7,speed:4,control:5,strain:4} },
  { id:'ssj2', name:'Super Saiyan 2', jp:'Sūpā Saiya-jin Ni', color:'#ffe066', tagline:'Sharper edges, crackling electricity.',
    desc:'A refined leap beyond Super Saiyan with visible static-like energy around the body. Goku attains it, though it\u2019s his son Gohan who famously wields it to end the Cell Saga.',
    power:'Roughly double Super Saiyan, with far better control than the Grade Forms.', first:'Dragon Ball Z, Cell Saga', battles:'Gohan vs. Cell (with Goku having attained the form first)',
    stats:{power:7,speed:7,control:6,strain:4} },
  { id:'ssj3', name:'Super Saiyan 3', jp:'Sūpā Saiya-jin Surī', color:'#e6ff66', tagline:'Hair to the floor, power to match.',
    desc:'An extreme evolution marked by dramatically longer hair and lost eyebrows. Devastatingly strong, but so costly to maintain that Goku rarely uses it for long outside Other World, where he isn\u2019t limited by a living body\u2019s stamina.',
    power:'Roughly 4× Super Saiyan 2.', first:'Dragon Ball Z, Majin Buu Saga', battles:'Goku vs. Majin Buu',
    stats:{power:8,speed:6,control:5,strain:7} },
  { id:'ssg', name:'Super Saiyan God', jp:'Sūpā Saiya-jin Goddo', color:'#ff3355', tagline:'Crimson ki that doesn\u2019t come from anger.',
    desc:'Reached through a ritual where multiple Saiyans lend their energy to one, granting godly ki entirely separate from the Super Saiyan line\u2019s usual rage-fueled power.',
    power:'A leap large enough to meaningfully challenge an actual God of Destruction.', first:'Dragon Ball Z: Battle of Gods / Dragon Ball Super', battles:'Goku vs. Beerus',
    stats:{power:8,speed:7,control:7,strain:5} },
  { id:'ssb', name:'Super Saiyan Blue', jp:'Sūpā Saiya-jin Burū', color:'#3399ff', tagline:'Godly ki, finally stable.',
    desc:'Super Saiyan infused permanently with the godly ki of Super Saiyan God, creating a calmer, sky-blue aura that\u2019s vastly more powerful and far more sustainable than its predecessor.',
    power:'A major multiplier over Super Saiyan God, becoming Goku\u2019s default top form for most of Dragon Ball Super.', first:'Dragon Ball Super, Resurrection \u2018F\u2019 Saga', battles:'Goku vs. Frieza, Goku vs. Hit, Goku vs. Jiren',
    stats:{power:9,speed:8,control:8,strain:4} },
  { id:'ssbkk', name:'Super Saiyan Blue Kaioken', jp:'Burū Kaiō-ken', color:'#6a5cff', tagline:'Stacking a forbidden technique onto a god-tier form.',
    desc:'Kaioken layered directly on top of Super Saiyan Blue for a short, explosive burst of speed and power, well past what the body can safely sustain.',
    power:'Pushes Super Saiyan Blue\u2019s output even higher for brief, decisive bursts.', first:'Dragon Ball Super, Resurrection \u2018F\u2019 finale', battles:'Goku vs. Frieza',
    stats:{power:9,speed:9,control:6,strain:9} },
  { id:'ui-sign', name:'Ultra Instinct Sign', jp:'Migatte no Gokui \u2014 Chō', color:'#b9c4d6', tagline:'The body starts answering before the mind decides.',
    desc:'An early, unstable glimpse of Ultra Instinct: silver-grey hair and a faint aura, with the body dodging and countering on pure reflex — but only in flashes, and only under extreme pressure.',
    power:'Lower than full Ultra Instinct, but already enough to startle a top-tier fighter.', first:'Dragon Ball Super, Tournament of Power', battles:'Goku vs. Jiren (first exchange)',
    stats:{power:8,speed:9,control:7,strain:6} },
  { id:'ui-mastered', name:'Mastered Ultra Instinct', jp:'Migatte no Gokui Enchō', color:'#e8eef5', tagline:'Total calm. Total control.',
    desc:'A fully sustained Ultra Instinct state — the body moves in perfect, instinctive harmony with raw power, with none of the previous instability or fatigue crashes.',
    power:'Among the highest output Goku has shown, with reactions faster than conscious thought.', first:'Dragon Ball Super, Tournament of Power finale', battles:'Goku vs. Jiren (decisive exchange)',
    stats:{power:10,speed:10,control:9,strain:5} },
  { id:'ui-true', name:'True Ultra Instinct', jp:'Migatte no Gokui (Kanzentai)', color:'#cfe8ff', tagline:'No anger left to burn — just pure, effortless force.',
    desc:'A further-refined Ultra Instinct explored in later manga chapters: an even calmer, more efficient state that sustains peak power with minimal physical cost.',
    power:'The most efficient form on record — maximum output for the least visible strain.', first:'Dragon Ball Super manga, later chapters', battles:'Used against threats powerful enough to demand it',
    stats:{power:10,speed:10,control:10,strain:3} },
];

const ERAS = [
  { id:'db', label:'Dragon Ball', note:'Childhood through the original World Martial Arts Tournament years.',
    bars:[ ['Childhood training',8], ['First Tenkaichi Budōkai',18], ['Red Ribbon Army',26], ['vs. Piccolo Jr.',38] ] },
  { id:'dbz', label:'Dragon Ball Z', note:'From the Saiyan invasion to the defeat of Kid Buu.',
    bars:[ ['vs. Raditz',45], ['vs. Vegeta',55], ['vs. Frieza (Super Saiyan)',70], ['vs. Cell (Super Saiyan 2)',80], ['vs. Kid Buu (Super Saiyan 3 + Spirit Bomb)',88] ] },
  { id:'dbs', label:'Dragon Ball Super', note:'From the Battle of Gods to the Tournament of Power.',
    bars:[ ['vs. Beerus (Super Saiyan God)',90], ['vs. Frieza (Super Saiyan Blue)',94], ['vs. Jiren (Ultra Instinct Sign)',97], ['vs. Jiren (Mastered Ultra Instinct)',100] ] },
  { id:'gt', label:'Dragon Ball GT (alt. continuity)', note:'An alternate-continuity sequel, not based on Akira Toriyama\u2019s original manga.',
    bars:[ ['Super Saiyan 4',92], ['vs. Omega Shenron',99] ] },
];

const ACHIEVEMENTS = [
  { icon:'\u2604', title:'Defeated Frieza', desc:'Avenged Namek and ended the galactic tyrant\u2019s reign after a brutal duel on a dying planet.' },
  { icon:'\u2726', title:'Defeated Majin Buu', desc:'Helped end the threat of Kid Buu using the combined energy of an entire planet.' },
  { icon:'\u26E8', title:'Saved Earth, Repeatedly', desc:'From Raditz to Broly, Earth has needed Goku more times than its people will ever know.' },
  { icon:'\u26A1', title:'Mastered Ultra Instinct', desc:'Reached a divine combat state that reacts faster than conscious thought.' },
  { icon:'\u{1F3C6}', title:'Tournament Champion', desc:'Claimed multiple World Martial Arts Tournament titles across decades of competition.' },
  { icon:'\u2604\uFE0F', title:'Protected Universe 7', desc:'Stood as one of its strongest defenders against threats from other universes — and beyond.' },
  { icon:'\u2694', title:'Tournament of Power Survivor', desc:'Helped Universe 7 survive an entire multiverse\u2019s strongest fighters, erasure on the line.' },
];

const BATTLES = [
  { vs:'Goku vs. Vegeta', saga:'Saiyan Saga', summary:'A near-death brawl against the Saiyan prince, decided only after Goku rides the Great Ape transformation and a last-second Spirit Bomb attempt from Krillin and Gohan.',
    outcome:'Goku wins on points, but a wounded Vegeta escapes.', impact:'Plants the seed for one of anime\u2019s longest-running rivalries-turned-alliances.' },
  { vs:'Goku vs. Frieza', saga:'Namek Saga', summary:'A drawn-out clash across a dying planet that pushes Goku past grief and into Super Saiyan for the first time.',
    outcome:'Frieza is defeated and left for dead.', impact:'The birth of the Super Saiyan legend reshapes the entire series.' },
  { vs:'Goku vs. Cell', saga:'Cell Games', summary:'Goku fights Perfect Cell to a standstill, then makes the controversial call to forfeit and hand the fight to his son.',
    outcome:'Goku steps aside; Gohan ultimately finishes Cell.', impact:'A defining moment about passing the torch instead of always being the one who saves the day.' },
  { vs:'Goku vs. Majin Buu', saga:'Buu Saga', summary:'After a saga of escalating threats, Goku faces the purely evil Kid Buu with help from across the universe.',
    outcome:'A planet-fueled Spirit Bomb finally erases Kid Buu.', impact:'Closes out the Z era\u2019s final and most cosmic threat.' },
  { vs:'Goku vs. Beerus', saga:'Battle of Gods', summary:'A god of destruction shows up bored and curious — and Goku, predictably, just wants to fight him.',
    outcome:'Goku runs out of energy moments before what might have been a win.', impact:'Introduces Super Saiyan God and resets the scale of every threat that follows.' },
  { vs:'Goku vs. Jiren', saga:'Tournament of Power', summary:'A brutal, repeated clash against arguably the strongest mortal in the multiverse, across a tournament where losing means erasure.',
    outcome:'Neither fighter can finish the other alone — it takes a full team effort to close it out.', impact:'Forces Goku past his limits and into Ultra Instinct for the first time.' },
  { vs:'Goku vs. Broly', saga:'Dragon Ball Super: Broly', summary:'A legendary Super Saiyan with near-bottomless rage forces Goku and Vegeta to team up just to survive.',
    outcome:'A combined effort forces Broly into retreat rather than a clean victory.', impact:'Recontextualizes Saiyan history and shows Goku\u2019s limits even at Super Saiyan Blue.' },
];

const TECHNIQUES = [
  { name:'Kamehameha', desc:'Goku\u2019s signature beam attack, channeling gathered ki through cupped hands into a focused blast. Created by Master Roshi over decades; Goku absorbed it almost instantly.' },
  { name:'Instant Transmission', desc:'Locks onto a sensed energy signature and closes any distance instantly. Learned from the Yardrats after the fight with Frieza.' },
  { name:'Spirit Bomb', desc:'Gathers energy borrowed from living things and nature into one overwhelming sphere. A King Kai technique reserved for foes ki alone can\u2019t handle.' },
  { name:'Kaioken', desc:'Multiplies current power on command at a steep cost to the body — a forbidden technique Goku pushes well past its intended limits.' },
  { name:'Dragon Fist', desc:'Channels overwhelming ki into a dragon-shaped strike, used as an absolute last resort against foes who shrug off everything else.' },
  { name:'Solar Flare', desc:'A blinding flash used to disable an opponent\u2019s sight or simply create an opening to escape — tactical rather than destructive.' },
  { name:'Ultra Instinct Reflexes', desc:'The body dodges, blocks, and counters on pure instinct, reacting faster than conscious thought ever could.' },
];

const CIRCLE = [
  { name:'Vegeta', role:'Rival & Ally', color:'#3399ff', desc:'Once Goku\u2019s deadliest enemy, now the Saiyan prince who refuses to let anyone but Goku surpass him.' },
  { name:'Gohan', role:'Son & Scholar', color:'#ffcc33', desc:'A reluctant warrior with hidden potential that occasionally eclipses his father\u2019s.' },
  { name:'Goten', role:'Youngest Son', color:'#ff9933', desc:'Practically Goku\u2019s clone in looks and personality, raised mostly without him around.' },
  { name:'Chi-Chi', role:'Wife', color:'#ff5c8a', desc:'Fierce and protective — the one person who can make Goku nervous without throwing a single punch.' },
  { name:'Krillin', role:'Oldest Friend', color:'#66ccff', desc:'Goku\u2019s training partner since childhood, proof that heart can matter as much as raw power.' },
  { name:'Piccolo', role:'Former Enemy, Trusted Ally', color:'#33cc88', desc:'Earth\u2019s guardian and Gohan\u2019s mentor, transformed from villain to family.' },
  { name:'Master Roshi', role:'First True Teacher', color:'#ffdd66', desc:'Taught Goku the Kamehameha — and the discipline behind it.' },
  { name:'Whis', role:'Divine Mentor', color:'#99e6ff', desc:'Beerus\u2019 attendant, guiding Goku toward godly ki control and, eventually, Ultra Instinct.' },
  { name:'Beerus', role:'God of Destruction', color:'#cc66ff', desc:'The being whose mere curiosity about Goku raised the stakes of the entire universe.' },
];

const STATS = [
  ['Race','Saiyan'], ['Home Planet','Vegeta (destroyed)'], ['Height','\u2248 175 cm / 5\u20329"'],
  ['Weight','\u2248 62 kg / 137 lb'], ['Status','Active \u2014 Universe 7 defender'],
  ['Forms on Record','12 documented transformations'], ['Signature Move','Kamehameha'],
  ['Notable Trait','Never stops looking for a stronger opponent'],
];

const FACTS = [
  'Goku\u2019s birth name, Kakarot, is a pun on "carrot" — full-blooded Saiyans are often named after vegetables.',
  'The character draws loose inspiration from Sun Wukong, the Monkey King of the classic novel Journey to the West.',
  'Goku was born with a monkey-like tail, a Saiyan trait he eventually loses for good.',
  'His appetite borders on superhuman — he routinely eats enough food for an entire family in one sitting.',
  'Goku has been voiced by the same Japanese actress, Masako Nozawa, through every stage of his life: child, teen, and adult.',
  'His iconic orange gi is styled after traditional Chinese kung-fu training wear.',
  'Master Roshi spent decades perfecting the Kamehameha; Goku picked it up almost immediately just from watching.',
  'Goku has died more than once over the course of the series — and used the afterlife to train rather than rest.',
  'The Flying Nimbus cloud can only be ridden by someone with a truly pure heart, which is how young Goku first proved his.',
  'His biological father, Bardock, appears in side specials exploring the destruction of Planet Vegeta.',
  'Despite being Earth\u2019s strongest protector, Goku barely understands money and rarely carries any.',
  'He\u2019s usually far more excited about finding a stronger sparring partner than about fame or prize money.',
  'Goku regularly spares defeated enemies who show a genuine change of heart — including Piccolo, Vegeta, and eventually Majin Buu.',
  'His fighting style draws on real martial-arts influence, with Bruce Lee frequently cited as a stylistic inspiration.',
  'The original manga began serialization in Japan in 1984, making Goku one of the longest-running action protagonists in print.',
  'Goku named his first son Gohan, in honor of the grandfather who raised him.',
  'His signature powering-up battle cry is one of the most recognizable sounds in anime.',
  'Goku never attended a single day of school growing up — a running source of tension with Chi-Chi.',
  'Asking living beings to lend energy for a Spirit Bomb didn\u2019t always go smoothly — early on, Earth\u2019s people were hesitant simply because they didn\u2019t trust him yet.',
  'Goku has a habit of bringing his sons along on dangerous training trips, much to Chi-Chi\u2019s frustration.',
  'One popular account says the golden Super Saiyan hairstyle partly solved a production problem — less black hair to ink, panel after panel.',
  'Goku\u2019s general philosophy in a fight is to match an opponent\u2019s escalation rather than overwhelm them outright from the start.',
  'Whis can rewind time by a small number of seconds — and has used it to give Goku a literal second chance mid-fight.',
  'After dying to Raditz, Goku chose to train under King Kai in the afterlife instead of simply waiting around — and made it back just in time for Nappa and Vegeta.',
  'Goku once nearly died to a foretold heart virus during the Android Saga, narrowly surviving thanks to medicine sent from the future.',
  'The four-star Dragon Ball Goku carried as a child was a memento from the grandfather who raised him.',
];

const GALLERY = [
  { slug:'kamehameha-charge', title:'Kamehameha Charge', caption:'Cupped hands, gathered light, one decisive release.', c1:'#2fc8ff', c2:'#0a1120' },
  { slug:'super-saiyan-awakening', title:'Super Saiyan Awakening', caption:'The moment grief turned gold.', c1:'#ffcc33', c2:'#7a1f00' },
  { slug:'spirit-bomb-finale', title:'Spirit Bomb Finale', caption:'Borrowed energy from an entire world.', c1:'#fff3b0', c2:'#1a2a4a' },
  { slug:'great-ape-rage', title:'Great Ape Rage', caption:'Power without a mind behind it.', c1:'#b5451f', c2:'#1a0a06' },
  { slug:'god-ki-ascension', title:'God Ki Ascension', caption:'Crimson light, an entirely new tier of power.', c1:'#ff3355', c2:'#1a0a14' },
  { slug:'blue-intensity', title:'Blue Intensity', caption:'Calm on the surface, devastating underneath.', c1:'#3399ff', c2:'#06101f' },
  { slug:'ultra-instinct-calm', title:'Ultra Instinct Calm', caption:'No anger left — just instinct.', c1:'#e8eef5', c2:'#222b3a' },
  { slug:'final-clash-universe-7', title:'Final Clash, Universe 7', caption:'Everything on the line, down to the last second.', c1:'#ff7a26', c2:'#101622' },
  { slug:'homecoming', title:'Homecoming', caption:'Mt. Paozu, long after the fight is over.', c1:'#ffaa55', c2:'#1a1206' },
];

const QUOTES = [
  { context:'On strong opponents', line:'A fight only really matters if it pushes him somewhere he\u2019s never been before.' },
  { context:'On giving up', line:'As long as he can still stand and still think of one more option, the fight isn\u2019t over.' },
  { context:'On enemies who change', line:'The moment someone genuinely stops fighting for the wrong reasons, Goku\u2019s quick to call them a friend instead of a threat.' },
  { context:'On training', line:'Getting stronger was never just a means to an end for him — the training itself is most of the joy.' },
  { context:'On family', line:'He loves fiercely, even when his version of love means leaving to get strong enough to keep protecting them.' },
  { context:'On fear', line:'Facing something stronger than himself excites Goku far more than it scares him.' },
  { context:'On Ultra Instinct', line:'The calmest he\u2019s ever been in a fight is also the most dangerous he\u2019s ever been.' },
  { context:'On what comes next', line:'However the last fight ends, Goku\u2019s already looking forward to whoever\u2019s strong enough to be next.' },
];

const TIMELINE = [
  { era:'Childhood', title:'A Saiyan Infant Lands on Earth', text:'A head injury wipes away his violent Saiyan instincts; a kind grandfather raises him as his own, far from anything resembling a battlefield.' },
  { era:'The Original Quest', title:'Seven Dragon Balls, One Wish', text:'A chance meeting with Bulma pulls Goku into the hunt for the Dragon Balls — and into a world far bigger than Mt. Paozu.' },
  { era:'Tournament Years', title:'Training Under Master Roshi', text:'Formal training and the World Martial Arts Tournament turn raw strength into real technique.' },
  { era:'Saiyan Saga', title:'The Truth About Kakarot', text:'Goku\u2019s brother Raditz arrives, revealing his Saiyan heritage and bringing Earth\u2019s first true alien invasion.' },
  { era:'Namek & Frieza Saga', title:'Super Saiyan, Born from Grief', text:'A journey across the stars ends with a legendary transformation and the fall of a galactic tyrant.' },
  { era:'Android & Cell Saga', title:'Training the Next Generation', text:'New engineered threats force Goku to focus as much on raising a successor as on fighting himself.' },
  { era:'Majin Buu Saga', title:'A Threat Older Than the Saiyans', text:'An ancient evil is unleashed, ending only when an entire planet lends its hope to one final Spirit Bomb.' },
  { era:'Battle of Gods', title:'A God of Destruction Comes Looking for a Fight', text:'Beerus\u2019 curiosity about Goku resets the scale of every threat that follows, introducing Super Saiyan God.' },
  { era:'Tournament of Power', title:'Survival Across Universes', text:'Goku reaches Ultra Instinct for the first time under the threat of total erasure for his entire universe.' },
  { era:'Modern Era', title:'New Rivals, Old Limits Tested Again', text:'Broly, the Androids\u2019 legacy, and new threats keep testing exactly how far Goku\u2019s power can still grow.' },
];

/* ============================================================
   2. HELPERS
   ============================================================ */
function el(tag, cls, html){
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(html !== undefined) e.innerHTML = html;
  return e;
}
function rand(min,max){ return Math.random()*(max-min)+min; }

/* ============================================================
   3. LOADING SCREEN
   ============================================================ */
(function loading(){
  const screen = document.getElementById('loading-screen');
  const pct = document.getElementById('loader-pct');
  let n = 0;
  const iv = setInterval(()=>{
    n += Math.floor(rand(8,20));
    if(n >= 100){ n = 100; clearInterval(iv); }
    pct.textContent = n + '%';
    if(n === 100){
      setTimeout(()=>{ screen.classList.add('hide'); }, 250);
    }
  }, 110);
  // safety: never block the page for more than ~3s
  setTimeout(()=> screen.classList.add('hide'), 3000);
})();

/* ============================================================
   4. AMBIENT FLOATING DRAGON BALLS
   ============================================================ */
(function ambient(){
  const wrap = document.getElementById('ambient-dragonballs');
  const count = window.innerWidth < 700 ? 5 : 9;
  for(let i=0;i<count;i++){
    const b = el('div','ambient-ball');
    const size = rand(10,22);
    b.style.left = rand(0,100)+'vw';
    b.style.width = b.style.height = size+'px';
    b.style.animationDuration = rand(14,28)+'s';
    b.style.animationDelay = rand(0,20)+'s';
    wrap.appendChild(b);
  }
})();

/* ============================================================
   5. HERO PARTICLES + POWER COUNTER
   ============================================================ */
(function heroFx(){
  const wrap = document.getElementById('hero-particles');
  const count = window.innerWidth < 700 ? 16 : 32;
  for(let i=0;i<count;i++){
    const p = el('span');
    p.style.left = rand(0,100)+'%';
    p.style.animationDuration = rand(3,7)+'s';
    p.style.animationDelay = rand(0,6)+'s';
    wrap.appendChild(p);
  }

  const counter = document.getElementById('hero-power-counter');
  let val = 0;
  const target = 9001; // a number every Dragon Ball fan will recognize
  const step = ()=>{
    val += Math.max(40, (target-val)*0.12);
    if(val >= target){ val = target; counter.textContent = val.toLocaleString(); return; }
    counter.textContent = Math.floor(val).toLocaleString();
    requestAnimationFrame(step);
  };
  setTimeout(()=> requestAnimationFrame(step), 800);
})();

/* ============================================================
   6. RENDER: TRANSFORMATIONS + COMPARE TOOL
   ============================================================ */
function renderTransformations(){
  const grid = document.getElementById('transformations-grid');
  TRANSFORMATIONS.forEach((t,i)=>{
    const card = el('article','t-card reveal');
    card.style.setProperty('--aura-color', t.color);
    card.innerHTML = `
      <div class="t-visual">
        <img class="t-img" src="images/transformations/${t.id}.jpg" alt="${t.name}" loading="lazy" onerror="this.style.display='none'">
        <div class="t-silhouette"></div>
      </div>
      <div class="t-body">
        <span class="t-number">FORM ${String(i+1).padStart(2,'0')} \u00B7 ${t.jp}</span>
        <h3>${t.name}</h3>
        <p>${t.tagline} ${t.desc}</p>
        <div class="t-meta">
          <div><b>Power:</b> ${t.power}</div>
          <div><b>First seen:</b> ${t.first}</div>
          <div><b>Key battles:</b> ${t.battles}</div>
        </div>
      </div>`;
    grid.appendChild(card);
  });

  const selA = document.getElementById('compare-a');
  const selB = document.getElementById('compare-b');
  TRANSFORMATIONS.forEach((t,i)=>{
    selA.appendChild(new Option(t.name, t.id));
    selB.appendChild(new Option(t.name, t.id));
  });
  selA.selectedIndex = 2; // Super Saiyan
  selB.selectedIndex = 7; // Super Saiyan Blue

  function statBar(label, value){
    return `<div class="stat-row"><span>${label}</span><span style="color:var(--gold)">${value}/10</span></div>`;
  }
  function renderCompare(){
    const a = TRANSFORMATIONS.find(t=>t.id===selA.value);
    const b = TRANSFORMATIONS.find(t=>t.id===selB.value);
    const result = document.getElementById('compare-result');
    if(!a || !b){ result.innerHTML=''; return; }
    result.innerHTML = [a,b].map(t=>`
      <div class="compare-card" style="border-color:${t.color}55">
        <h5 style="color:${t.color}">${t.name}</h5>
        ${statBar('Power', t.stats.power)}
        ${statBar('Speed', t.stats.speed)}
        ${statBar('Control', t.stats.control)}
        ${statBar('Body Strain', t.stats.strain)}
      </div>
    `).join('');
  }
  selA.addEventListener('change', renderCompare);
  selB.addEventListener('change', renderCompare);
  renderCompare();
}

/* ============================================================
   7. RENDER: POWER EVOLUTION ERAS
   ============================================================ */
function renderEras(){
  const tabs = document.getElementById('era-tabs');
  const panel = document.getElementById('era-panel');

  function showEra(id){
    const era = ERAS.find(e=>e.id===id);
    tabs.querySelectorAll('.era-tab').forEach(btn=> btn.classList.toggle('active', btn.dataset.id===id));
    panel.innerHTML = `
      <h3>${era.label}</h3>
      <p>${era.note} <em>(Relative power index below is an illustrative fan-made comparison for this site, not an official statistic.)</em></p>
      <div class="power-bars">
        ${era.bars.map(b=>`
          <div class="power-bar-row">
            <span>${b[0]}</span>
            <div class="power-bar-track"><div class="power-bar-fill" data-w="${b[1]}"></div></div>
          </div>`).join('')}
      </div>`;
    requestAnimationFrame(()=>{
      panel.querySelectorAll('.power-bar-fill').forEach(f=>{ f.style.width = f.dataset.w + '%'; });
    });
  }

  ERAS.forEach(e=>{
    const btn = el('button','era-tab', e.label);
    btn.dataset.id = e.id;
    btn.addEventListener('click', ()=> showEra(e.id));
    tabs.appendChild(btn);
  });
  showEra('db');
}

/* ============================================================
   8. RENDER: ACHIEVEMENTS / BATTLES / TECHNIQUES / CIRCLE
   ============================================================ */
function renderAchievements(){
  const grid = document.getElementById('achievements-grid');
  ACHIEVEMENTS.forEach(a=>{
    const card = el('div','ach-card reveal', `
      <div class="ach-icon">${a.icon}</div>
      <h4>${a.title}</h4>
      <p>${a.desc}</p>`);
    grid.appendChild(card);
  });
}

function renderBattles(){
  const grid = document.getElementById('battles-grid');
  BATTLES.forEach(b=>{
    const card = el('div','b-card reveal', `
      <span class="b-saga">${b.saga.toUpperCase()}</span>
      <div class="b-vs">${b.vs}</div>
      <p>${b.summary}</p>
      <div class="b-outcome"><b>Outcome:</b> ${b.outcome}<br><b>Impact:</b> ${b.impact}</div>`);
    grid.appendChild(card);
  });
}

function renderTechniques(){
  const grid = document.getElementById('techniques-grid');
  TECHNIQUES.forEach(t=>{
    const card = el('div','tech-card reveal', `<h4>${t.name}</h4><p>${t.desc}</p>`);
    grid.appendChild(card);
  });
}

function renderCircle(){
  const grid = document.getElementById('circle-grid');
  CIRCLE.forEach(c=>{
    const initials = c.name.split(' ').map(w=>w[0]).join('').slice(0,2);
    const card = el('div','c-card reveal', `
      <div class="c-avatar" style="background:linear-gradient(135deg, ${c.color}, #fff2)">${initials}</div>
      <h4>${c.name}</h4>
      <span class="c-role">${c.role}</span>
      <p>${c.desc}</p>`);
    grid.appendChild(card);
  });
}

/* ============================================================
   9. RENDER: STATS / FACTS / GALLERY / QUOTES / TIMELINE
   ============================================================ */
function renderStats(){
  const panel = document.getElementById('stats-panel');
  const wrap = el('div','stats-grid');
  STATS.forEach(([k,v])=>{
    wrap.appendChild(el('div','stat-item', `<span class="k">${k.toUpperCase()}</span><span class="v">${v}</span>`));
  });
  panel.appendChild(wrap);
}

function renderFacts(){
  const wrap = document.getElementById('facts-accordion');
  FACTS.forEach((fact,i)=>{
    const item = el('div','acc-item');
    item.innerHTML = `
      <button class="acc-trigger" aria-expanded="false">
        <span><span class="num">${String(i+1).padStart(2,'0')}</span>${fact.split(' ').slice(0,6).join(' ')}…</span>
        <span class="plus">+</span>
      </button>
      <div class="acc-panel"><div class="acc-panel-inner">${fact}</div></div>`;
    const trigger = item.querySelector('.acc-trigger');
    const acc = item.querySelector('.acc-panel');
    trigger.addEventListener('click', ()=>{
      const isOpen = item.classList.toggle('open');
      trigger.setAttribute('aria-expanded', isOpen);
      acc.style.maxHeight = isOpen ? acc.scrollHeight+'px' : '0px';
    });
    wrap.appendChild(item);
  });
}

function renderGallery(){
  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const content = document.getElementById('lightbox-content');

  GALLERY.forEach(g=>{
    const tile = el('div','g-tile reveal');
    tile.innerHTML = `
      <div class="g-tile-visual" style="background:radial-gradient(circle at 30% 20%, ${g.c1}, ${g.c2} 75%)">
        <img class="g-img" src="images/gallery/${g.slug}.jpg" alt="${g.title}" loading="lazy" onerror="this.style.display='none'">
      </div>
      <div class="g-tile-caption">${g.title}</div>`;
    tile.addEventListener('click', ()=>{
      content.innerHTML = `
        <div style="aspect-ratio:4/3;position:relative;background:radial-gradient(circle at 30% 20%, ${g.c1}, ${g.c2} 75%);display:flex;align-items:flex-end;padding:24px;overflow:hidden;">
          <img class="lightbox-img" style="position:absolute;inset:0;" src="images/gallery/${g.slug}.jpg" alt="${g.title}" onerror="this.style.display='none'">
          <div style="position:relative;z-index:1;">
            <h3 style="margin:0 0 6px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.8);">${g.title}</h3>
            <p style="margin:0;color:rgba(255,255,255,.9);text-shadow:0 2px 12px rgba(0,0,0,.8);">${g.caption}</p>
          </div>
        </div>`;
      lightbox.classList.add('show');
    });
    grid.appendChild(tile);
  });

  document.getElementById('lightbox-close').addEventListener('click', ()=> lightbox.classList.remove('show'));
  lightbox.addEventListener('click', (e)=>{ if(e.target===lightbox) lightbox.classList.remove('show'); });
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') lightbox.classList.remove('show'); });
}

function renderQuotes(){
  const grid = document.getElementById('quotes-grid');
  QUOTES.forEach(q=>{
    const card = el('div','q-card reveal', `
      <span class="q-mark">\u201C</span>
      <p>${q.line}</p>
      <span class="q-context">${q.context.toUpperCase()}</span>`);
    grid.appendChild(card);
  });
}

function renderTimeline(){
  const rail = document.getElementById('timeline-rail');
  TIMELINE.forEach(t=>{
    const item = el('div','tl-item reveal', `
      <span class="tl-era">${t.era.toUpperCase()}</span>
      <h4>${t.title}</h4>
      <p>${t.text}</p>`);
    rail.appendChild(item);
  });
}

/* ============================================================
   10. SEARCH
   ============================================================ */
function buildSearchIndex(){
  const idx = [];
  TRANSFORMATIONS.forEach(t=> idx.push({label:t.name, tag:'Form', anchor:'#transformations'}));
  BATTLES.forEach(b=> idx.push({label:b.vs, tag:'Battle', anchor:'#battles'}));
  TECHNIQUES.forEach(t=> idx.push({label:t.name, tag:'Technique', anchor:'#techniques'}));
  CIRCLE.forEach(c=> idx.push({label:c.name, tag:'Circle', anchor:'#circle'}));
  ACHIEVEMENTS.forEach(a=> idx.push({label:a.title, tag:'Achievement', anchor:'#achievements'}));
  idx.push({label:'About Goku', tag:'Section', anchor:'#about'});
  idx.push({label:'Power Evolution', tag:'Section', anchor:'#power-evolution'});
  idx.push({label:'Statistics Dashboard', tag:'Section', anchor:'#stats'});
  idx.push({label:'Fun Facts', tag:'Section', anchor:'#facts'});
  idx.push({label:'Gallery', tag:'Section', anchor:'#gallery'});
  idx.push({label:'Quotes', tag:'Section', anchor:'#quotes'});
  idx.push({label:'Timeline', tag:'Section', anchor:'#timeline'});
  return idx;
}
function initSearch(){
  const index = buildSearchIndex();
  const input = document.getElementById('site-search');
  const results = document.getElementById('search-results');

  function render(list){
    if(!list.length){ results.innerHTML = '<div class="search-empty">No matches found.</div>'; return; }
    results.innerHTML = list.slice(0,8).map(r=>`<a href="${r.anchor}"><span>${r.label}</span><span class="tag">${r.tag}</span></a>`).join('');
  }
  input.addEventListener('input', ()=>{
    const q = input.value.trim().toLowerCase();
    if(!q){ results.classList.remove('show'); return; }
    render(index.filter(r=> r.label.toLowerCase().includes(q)));
    results.classList.add('show');
  });
  input.addEventListener('focus', ()=>{ if(input.value.trim()) results.classList.add('show'); });
  document.addEventListener('click', (e)=>{
    if(!e.target.closest('.search-wrap')) results.classList.remove('show');
  });
  results.addEventListener('click', ()=> results.classList.remove('show'));
}

/* ============================================================
   11. NAV: SCROLLSPY, MOBILE TOGGLE, HIDE-ON-SCROLL
   ============================================================ */
function initNav(){
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('nav-links');
  const toggle = document.getElementById('nav-toggle');
  const links = Array.from(navLinks.querySelectorAll('a'));
  const sections = links.map(a => document.querySelector(a.getAttribute('href')));

  toggle.addEventListener('click', ()=>{
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.forEach(a=> a.addEventListener('click', ()=> navLinks.classList.remove('open')));

  let lastY = window.scrollY;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    navbar.classList.toggle('nav-hidden', y > lastY && y > 200);
    lastY = y;

    let current = sections[0];
    sections.forEach((sec,i)=>{ if(sec && y >= sec.offsetTop - 140) current = sec; });
    links.forEach((a,i)=> a.classList.toggle('active', sections[i] === current));
  }, {passive:true});
}

/* ============================================================
   12. SCROLL PROGRESS + BACK TO TOP + REVEAL OBSERVER
   ============================================================ */
function initScrollFx(){
  const bar = document.getElementById('scroll-progress');
  const toTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', ()=>{
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + '%';
    toTop.classList.toggle('show', window.scrollY > 600);
  }, {passive:true});

  toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){ entry.target.classList.add('in'); observer.unobserve(entry.target); }
    });
  }, { threshold:0.12 });
  document.querySelectorAll('.reveal').forEach(elx => observer.observe(elx));
}

/* ============================================================
   13. INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', ()=>{
  renderTransformations();
  renderEras();
  renderAchievements();
  renderBattles();
  renderTechniques();
  renderCircle();
  renderStats();
  renderFacts();
  renderGallery();
  renderQuotes();
  renderTimeline();
  initSearch();
  initNav();
  initScrollFx();
});
