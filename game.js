const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const W = canvas.width, H = canvas.height;
const jungleBackground = new Image();
jungleBackground.src = "jungle-background.png";

const ui = {
  panel: document.getElementById("infoPanel"),
  title: document.getElementById("panelTitle"),
  body: document.getElementById("panelBody"),
  tag: document.getElementById("panelTag"),
  status: document.getElementById("statusText"),
  progress: document.getElementById("progress"),
  coins: document.getElementById("coinCount")
};

const sections = [
  {
    title: "JERICSON L. SIARON",
    tag: "PLAYER PROFILE UNLOCKED",
    body: `<p class="subhead">COMPUTER ENGINEERING STUDENT</p>
           <p>Welcome to my interactive resume! Move through the adventure and discover my background, experience, and projects.</p>`
  },
  {
    title: "PROFILE",
    tag: "ABOUT ME",
    body: `<p>A dedicated Bachelor of Science in Computer Engineering student at Polytechnic University of the Philippines-Parañaque. I am eager to develop my knowledge and skills in computer hardware, software development, and information technology. I am willing to learn new technologies, improve my technical abilities, and gain practical experience that will help me grow professionally.</p>`
  },
  {
    title: "EDUCATION",
    tag: "LEARNING JOURNEY",
    body: `<p class="subhead">CABBO NATIONAL HIGH SCHOOL</p>
           <p>General Academic Strand · 2021–2023</p>
           <p class="subhead">POLYTECHNIC UNIVERSITY OF THE PHILIPPINES – PARAÑAQUE</p>
           <p>BS Computer Engineering · 2024–Present</p>`
  },
  {
    title: "EXPERIENCE",
    tag: "WORK IMMERSION",
    body: `<p class="subhead">MUNICIPAL DISASTER RISK REDUCTION AND MANAGEMENT OFFICE (MDRRMO)</p>
           <ul><li>Encoded office data and digital records accurately.</li>
           <li>Assisted with clerical and administrative tasks.</li>
           <li>Organized physical and electronic files.</li></ul>`
  },
  {
    title: "SKILLS",
    tag: "WHAT I CAN DO",
    body: `<p class="subhead">PROFESSIONAL</p>
           <ul><li>Basic Programming</li><li>Data Encoding &amp; Management</li><li>AutoCAD</li></ul>
           <p class="subhead">PERSONAL</p>
           <ul><li>Adaptable and quick learner</li><li>Self-motivated and hardworking</li><li>Organized and detail-oriented</li><li>Strong listener and communicator</li><li>Positive and solution-oriented</li></ul>`
  },
  {
    title: "ACADEMIC PROJECTS",
    tag: "BUILT AND CREATED",
    body: `<ul><li><b>The Blind's Eye:</b> Sonar-Based Distance Measurement for Collision Prevention</li>
           <li>Project Arduino Tutorial</li></ul>`
  },
  {
    title: "SEMINARS & TRAININGS",
    tag: "CONTINUOUS LEARNING",
    body: `<ul><li>Urban Gardening and Hydroponics Training – F.A.I.T.H.</li>
           <li>RA 11313 Safe Spaces Act Training</li>
           <li>CWTS Community Project: Colors of Pride Seminar</li>
           <li>ACES – Association of Computer Engineering Students</li></ul>`
  },
  {
    title: "CHARACTER REFERENCES",
    tag: "PEOPLE WHO CAN vouch FOR ME",
    body: `<ul><li><b>Ms. Paulene B. Marquez</b> – College Instructor</li>
           <li><b>Mr. Kenneth E. Abaja</b> – College Instructor</li></ul>
           <p>Contact details can be provided upon request.</p>`
  }
];

const contactSlides = [
  { label: "CONTACT NUMBER", value: "09934680285" },
  { label: "COURSE", value: "BS Computer Engineering Student" },
  { label: "ADDRESS", value: "Phase 2A Aguila St., Bukid, Manuyo, Las Piñas City" },
  { label: "EMAIL", value: "siaronjericson09@gmail.com" }
];

const worldWidth = 6900;
const player = { x: 75, y: 350, w: 34, h: 48, vx: 0, vy: 0, grounded: false, face: 1 };
const platforms = [
  {x:0,y:465,w:900,h:100},{x:1030,y:465,w:780,h:100},{x:1940,y:465,w:900,h:100},
  {x:2970,y:465,w:900,h:100},{x:4000,y:465,w:900,h:100},{x:5030,y:465,w:900,h:100},
  {x:6060,y:465,w:840,h:100},
  {x:330,y:370,w:150,h:18},{x:700,y:320,w:150,h:18},
  {x:1250,y:365,w:150,h:18},{x:1660,y:315,w:150,h:18},
  {x:2200,y:365,w:150,h:18},{x:2600,y:315,w:150,h:18},
  {x:3250,y:365,w:150,h:18},{x:3650,y:315,w:150,h:18},
  {x:4300,y:365,w:150,h:18},{x:4700,y:315,w:150,h:18},
  {x:5350,y:365,w:150,h:18},{x:5750,y:315,w:150,h:18}
];
const blockXs = [220, 1080, 1940, 2800, 3660, 4520, 5380, 6240];
const blocks = blockXs.map((x, i) => ({x, y:260, w:62, h:58, index:i, hit:false, bob:i*0.7}));
const coins = [];
for (let i=0;i<55;i++) coins.push({x:180+i*118, y: i%2 ? 405 : 395, taken:false});
const keys = {left:false,right:false};
let camera=0, score=0, unlocked=0, panelOpen=false, contactIndex=0;
let contactTimer=0, contactVisible=false, contactText="", contactLabel="", finalMode=false;
let fireworks=[], frame=0;
// Fantasy combat: a harmless star-energy launcher and magical jungle creatures.
let shots=[], shootCooldown=0, health=5, hurtTimer=0;
const weapons = [
  {name:"SPARK WAND", damage:1, cooldown:18, speed:9, spread:1, color:"#9ffcff", label:"Basic energy"},
  {name:"PRISM BLASTER", damage:2, cooldown:15, speed:11, spread:1, color:"#ff8df2", label:"Stronger single shot"},
  {name:"TRIPLE NOVA", damage:2, cooldown:25, speed:10, spread:3, color:"#ffe27a", label:"Three-way energy burst"},
  {name:"CELESTIAL CANNON", damage:4, cooldown:30, speed:14, spread:1, color:"#a8ff9e", label:"High-power energy orb"}
];
let weaponIndex=0;
const weaponPickups = [
  {x:390,y:420,weapon:1,taken:false},
  {x:1420,y:420,weapon:2,taken:false},
  {x:2440,y:420,weapon:3,taken:false},
  {x:3460,y:420,weapon:2,taken:false},
  {x:4480,y:420,weapon:3,taken:false},
  {x:5500,y:420,weapon:3,taken:false}
];
const monsters = [
  {x:590,y:427,w:38,h:38,min:520,max:850,vx:1.15,type:0,alive:true,hp:1},
  {x:1510,y:427,w:42,h:38,min:1360,max:1740,vx:-1.3,type:1,alive:true,hp:2},
  {x:2440,y:427,w:40,h:38,min:2100,max:2780,vx:1.45,type:2,alive:true,hp:3},
  {x:3440,y:427,w:42,h:38,min:3100,max:3800,vx:-1.25,type:0,alive:true,hp:1},
  {x:4510,y:427,w:40,h:38,min:4120,max:4850,vx:1.4,type:1,alive:true,hp:2},
  {x:5520,y:427,w:42,h:38,min:5150,max:5880,vx:-1.35,type:2,alive:true,hp:3}
];

function showPanel(index) {
  const s=sections[index];
  ui.tag.textContent=s.tag;
  ui.title.textContent=s.title;
  ui.body.innerHTML=s.body;
  ui.panel.classList.remove("hidden");
  panelOpen=true;
  ui.status.textContent="Resume section unlocked! Press Continue.";
}
function closePanel() {
  if (!panelOpen) return;
  ui.panel.classList.add("hidden");
  panelOpen=false;
  if (unlocked===1 && contactIndex===0) {
    contactTimer=35; // reveal contact facts one at a time after the name card
  }
  if (unlocked===sections.length) {
    finalMode=true;
    ui.status.textContent="You completed the resume adventure!";
  } else {
    ui.status.textContent="Keep moving and hit the next glowing block!";
  }
}
document.getElementById("continueBtn").addEventListener("click",closePanel);
document.getElementById("closePanel").addEventListener("click",closePanel);

function hitBlock(block) {
  if (block.hit || block.index!==unlocked || panelOpen) return;
  block.hit=true;
  unlocked++;
  ui.progress.textContent=`${unlocked} / 8 BLOCKS`;
  showPanel(block.index);
  if (block.index===7) {
    setTimeout(()=>startFireworks(),250);
  }
}

function startFireworks() {
  for(let i=0;i<9;i++) {
    const x= camera + 100 + Math.random()*(W-200);
    const y=70+Math.random()*180;
    const hue=Math.floor(Math.random()*360);
    for(let j=0;j<42;j++) {
      const a=Math.PI*2*j/42, speed=1.2+Math.random()*3.5;
      fireworks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:65+Math.random()*25,hue});
    }
  }
}

function updateContactSlides() {
  if (contactTimer>0) { contactTimer--; return; }
  if (!panelOpen && unlocked>=1 && contactIndex<contactSlides.length) {
    const slide=contactSlides[contactIndex];
    contactLabel=slide.label; contactText=slide.value; contactVisible=true;
    contactIndex++; contactTimer=175;
  } else if (contactIndex>=contactSlides.length) {
    contactVisible=false;
  }
}
function update() {
  frame++;
  if (!panelOpen && !finalMode) {
    if(keys.left){player.vx-=0.7;player.face=-1;}
    if(keys.right){player.vx+=0.7;player.face=1;}
    player.vx*=0.82;
    player.vx=Math.max(-5.5,Math.min(5.5,player.vx));
    player.x+=player.vx;
    player.x=Math.max(0,Math.min(worldWidth-player.w,player.x));
    const oldBottom=player.y+player.h;
    player.vy=Math.min(player.vy+0.52,13);
    player.y+=player.vy;
    player.grounded=false;
    for(const p of platforms) {
      const overlap=player.x+player.w>p.x && player.x<p.x+p.w;
      if(overlap && oldBottom<=p.y && player.y+player.h>=p.y && player.vy>=0) {
        player.y=p.y-player.h; player.vy=0; player.grounded=true;
      }
    }
    if(player.y>H+120) {
      player.x=Math.max(50,player.x-150); player.y=300; player.vy=0;
    }
    for(const b of blocks) {
      const horizontal=player.x+player.w>b.x && player.x<b.x+b.w;
      const hitFromBelow=horizontal && player.vy<0 && player.y<=b.y+b.h && player.y-player.vy>=b.y+b.h;
      if(hitFromBelow) { player.y=b.y+b.h; player.vy=1; hitBlock(b); }
    }
    for(const c of coins) {
      if(!c.taken && Math.abs(player.x+player.w/2-c.x)<19 && Math.abs(player.y+player.h/2-c.y)<22) {
        c.taken=true; score++; ui.coins.textContent=score;
      }
    }
    // Collect fantasy weapon upgrades placed along the path.
    for (const pickup of weaponPickups) {
      if (pickup.taken) continue;
      const nearX = Math.abs((player.x + player.w/2) - pickup.x) < 27;
      const nearY = Math.abs((player.y + player.h/2) - pickup.y) < 34;
      if (nearX && nearY) {
        pickup.taken = true;
        weaponIndex = Math.max(weaponIndex, pickup.weapon);
        const w = weapons[weaponIndex];
        ui.status.textContent = `Weapon upgrade: ${w.name}! ${w.label}.`;
        const weaponEl = document.getElementById("weaponName");
        if (weaponEl) weaponEl.textContent = w.name;
      }
    }
    updateContactSlides();
    updateCombat();
  }
  if (shootCooldown>0) shootCooldown--;
  if (hurtTimer>0) hurtTimer--;
  camera=Math.max(0,Math.min(worldWidth-W,player.x-W*0.36));
  for(const f of fireworks) {f.x+=f.vx;f.y+=f.vy;f.vy+=0.035;f.life--;}
  fireworks=fireworks.filter(f=>f.life>0);
}

function shootEnergy() {
  if (panelOpen || finalMode || shootCooldown>0) return;
  const direction=player.face;
  const weapon=weapons[weaponIndex];
  const startX=direction>0?player.x+player.w:player.x-14;
  const angles = weapon.spread===3 ? [-0.22,0,0.22] : [0];
  for (const angle of angles) {
    shots.push({x:startX,y:player.y+22,vx:direction*weapon.speed,vy:Math.sin(angle)*weapon.speed,damage:weapon.damage,color:weapon.color,life:70});
  }
  shootCooldown=weapon.cooldown;
  playShootSound();
}
function updateCombat() {
  for (const m of monsters) {
    if (!m.alive) continue;
    m.x+=m.vx;
    if (m.x<m.min || m.x+m.w>m.max) m.vx*=-1;
    // Contact with a creature costs one heart and briefly grants invulnerability.
    const touching=player.x+player.w>m.x && player.x<m.x+m.w && player.y+player.h>m.y+5 && player.y<m.y+m.h;
    if (touching && hurtTimer===0) {
      health=Math.max(0,health-1); hurtTimer=85;
      player.vx=player.x<m.x?-5:5; player.vy=-5;
      const healthEl=document.getElementById("healthCount");
      if (healthEl) healthEl.textContent="♥ ".repeat(health).trim() || "0";
      if (health===0) {
        health=5; if (healthEl) healthEl.textContent="♥ ♥ ♥ ♥ ♥";
        player.x=Math.max(0,player.x-180); player.y=300; player.vx=0; player.vy=0;
        ui.status.textContent="The jungle creatures sent you back. Try again!";
      }
    }
  }
  for (const shot of shots) {
    shot.x+=shot.vx; shot.y+=shot.vy; shot.life--;
    for (const m of monsters) {
      if (!m.alive) continue;
      if (shot.x+12>m.x && shot.x<m.x+m.w && shot.y+5>m.y && shot.y-5<m.y+m.h) {
        m.hp = (m.hp ?? (m.type+1)) - shot.damage;
        shot.life=0;
        if (m.hp<=0) {
          m.alive=false; score++; ui.coins.textContent=score;
          ui.status.textContent="Monster cleared! Keep exploring the jungle.";
          for(let i=0;i<14;i++) fireworks.push({x:m.x+m.w/2,y:m.y+15,vx:(Math.random()-.5)*3,vy:(Math.random()-.8)*3,life:32,hue:180+Math.random()*130});
        } else {
          ui.status.textContent=`Monster hit! ${m.hp} energy points remaining.`;
        }
        break;
      }
    }
  }
  shots=shots.filter(s=>s.life>0 && s.x>-30 && s.x<worldWidth+30);
}

function drawBackground() {
  // Purple fantasy-jungle scenery, slowly moving behind the playable world.
  if (jungleBackground.complete && jungleBackground.naturalWidth > 0) {
    const tileWidth = W;
    const offset = (camera * 0.16) % (tileWidth * 2);
    const firstX = -offset;
    for (let i = -1; i < 4; i++) {
      const x = firstX + i * tileWidth;
      ctx.save();
      if (i % 2 !== 0) {
        ctx.translate(x + tileWidth, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(jungleBackground, 0, 0, tileWidth, H);
      } else {
        ctx.drawImage(jungleBackground, x, 0, tileWidth, H);
      }
      ctx.restore();
    }
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#7028b8");
    g.addColorStop(1, "#142b68");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
}

function drawWorld() {
  ctx.save();ctx.translate(-camera,0);
  // platforms
  for(const p of platforms) {
    ctx.fillStyle="#3b456d";ctx.fillRect(p.x,p.y,p.w,p.h);
    ctx.fillStyle="#78f5d0";ctx.fillRect(p.x,p.y,p.w,7);
    ctx.fillStyle="#56678f";
    for(let x=p.x+12;x<p.x+p.w-8;x+=32)ctx.fillRect(x,p.y+17,13,5);
  }
  // coins
  for(const c of coins) if(!c.taken) {
    ctx.fillStyle="#ffd45c";ctx.beginPath();ctx.ellipse(c.x,c.y,8,11,0,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle="#fff0a5";ctx.lineWidth=2;ctx.stroke();
  }
  // question/info blocks
  for(const b of blocks) {
    const pulse=Math.sin(frame*.08+b.bob)*3;
    ctx.fillStyle=b.hit?"#527b83":"#e6a93d";
    ctx.fillRect(b.x,b.y+pulse,b.w,b.h);
    ctx.fillStyle=b.hit?"#9ab7b5":"#fff0a8";
    ctx.fillRect(b.x+5,b.y+5+pulse,b.w-10,b.h-10);
    ctx.fillStyle="#27345d";ctx.font="bold 31px Arial";ctx.textAlign="center";
    ctx.fillText(b.hit?"✓":"?",b.x+b.w/2,b.y+42+pulse);
    ctx.strokeStyle="#fff2bd";ctx.lineWidth=2;ctx.strokeRect(b.x,b.y+pulse,b.w,b.h);
  }
  // Collectible fantasy weapon upgrades
  for (const pickup of weaponPickups) if (!pickup.taken) drawWeaponPickup(pickup);
  // Magical jungle monsters
  for (const m of monsters) if (m.alive) drawMonster(m);
  // Glowing energy orbs
  for (const shot of shots) {
    ctx.save(); ctx.shadowColor=shot.color || "#79f7ff"; ctx.shadowBlur=18;
    ctx.fillStyle=shot.color || "#a8ffff"; ctx.beginPath(); ctx.ellipse(shot.x,shot.y,11,6,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#ffffff"; ctx.beginPath(); ctx.arc(shot.x,shot.y,3,0,Math.PI*2); ctx.fill(); ctx.restore();
  }
  // hero
  drawHero();
  ctx.restore();
}
function drawWeaponPickup(pickup) {
  const w=weapons[pickup.weapon], bob=Math.sin(frame*.1+pickup.x)*5;
  ctx.save(); ctx.translate(pickup.x,pickup.y+bob);
  // Bright beam and pedestal make every upgrade easy to notice.
  ctx.globalAlpha=.28; ctx.fillStyle=w.color;
  ctx.beginPath(); ctx.moveTo(-13,8); ctx.lineTo(-27,-45); ctx.lineTo(27,-45); ctx.lineTo(13,8); ctx.closePath(); ctx.fill();
  ctx.globalAlpha=1; ctx.shadowColor=w.color; ctx.shadowBlur=28;
  ctx.fillStyle="#111b3d"; ctx.strokeStyle=w.color; ctx.lineWidth=4;
  ctx.beginPath(); ctx.arc(0,0,27,0,Math.PI*2); ctx.fill(); ctx.stroke();
  ctx.fillStyle="#263e72"; ctx.fillRect(-18,-7,29,14);
  ctx.fillStyle=w.color; ctx.fillRect(8,-4,18,8); ctx.fillRect(-10,7,8,10);
  ctx.fillStyle="#ffffff"; ctx.font="bold 13px Arial"; ctx.textAlign="center";
  ctx.fillText("UPGRADE",0,-36);
  ctx.font="bold 10px Arial"; ctx.fillText(w.name,0,43);
  ctx.restore();
}
function drawMonster(m) {
  const bob=Math.sin(frame*.12+m.x*.02)*2;
  ctx.save(); ctx.translate(m.x,m.y+bob);
  if(m.type===0) { // neon slime
    ctx.fillStyle="#55f2c2"; ctx.beginPath(); ctx.moveTo(2,34); ctx.quadraticCurveTo(-3,5,19,4); ctx.quadraticCurveTo(41,5,37,34); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#17345a"; ctx.fillRect(10,17,5,7); ctx.fillRect(24,17,5,7);
  } else if(m.type===1) { // tiny purple bat
    ctx.fillStyle="#a66bff"; ctx.beginPath(); ctx.moveTo(20,12); ctx.lineTo(0,2); ctx.lineTo(5,25); ctx.lineTo(15,21); ctx.lineTo(20,34); ctx.lineTo(25,21); ctx.lineTo(35,25); ctx.lineTo(40,2); ctx.closePath(); ctx.fill();
    ctx.fillStyle="#fff"; ctx.fillRect(13,15,5,6); ctx.fillRect(23,15,5,6);
  } else { // little armored crawler
    ctx.fillStyle="#e5a34e"; ctx.beginPath(); ctx.ellipse(20,22,18,15,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle="#713c76"; ctx.fillRect(7,31,5,6); ctx.fillRect(27,31,5,6);
    ctx.fillStyle="#fff"; ctx.fillRect(12,16,5,6); ctx.fillRect(24,16,5,6);
  }
  // Small health pips show tougher creatures need more hits.
  const hp=m.hp ?? (m.type+1);
  for(let i=0;i<hp;i++){ctx.fillStyle="#ff83b6";ctx.fillRect(7+i*8,0,5,3);}
  ctx.restore();
}
function drawHero() {
  const x=player.x,y=player.y;
  // legs
  ctx.fillStyle="#26365e";ctx.fillRect(x+5,y+34,10,13);ctx.fillRect(x+20,y+34,10,13);
  ctx.fillStyle="#ffbd69";ctx.fillRect(x+5,y+5,24,20);
  ctx.fillStyle="#78f5d0";ctx.fillRect(x+2,y+1,30,9);
  ctx.fillStyle="#26365e";ctx.fillRect(x+5,y+24,24,13);
  ctx.fillStyle="#fff";ctx.fillRect(player.face>0?x+21:x+8,y+11,6,6);
  ctx.fillStyle="#182344";ctx.fillRect(player.face>0?x+24:x+9,y+13,3,3);
  ctx.fillStyle="#ffbd69";ctx.fillRect(x,y+25,7,10);ctx.fillRect(x+29,y+25,7,10);
  // Star-energy launcher (fantasy gadget, not a realistic firearm)
  ctx.save();
  if(player.face<0){ctx.translate(x+18,y+29);ctx.scale(-1,1);ctx.translate(-(x+18),-(y+29));}
  ctx.shadowColor="#75faff";ctx.shadowBlur=9;
  const weapon=weapons[weaponIndex];
  ctx.shadowColor=weapon.color; ctx.shadowBlur=16;
  ctx.fillStyle="#101a3a";ctx.fillRect(x+23,y+23,22,12);
  ctx.fillStyle="#526da8";ctx.fillRect(x+25,y+24,16,8);
  ctx.fillStyle=weapon.color;ctx.fillRect(x+39,y+26,13,6);
  ctx.fillStyle="#ffffff";ctx.fillRect(x+47,y+27,5,4);
  ctx.fillStyle="#f4d76b";ctx.fillRect(x+27,y+34,7,8);
  ctx.beginPath();ctx.arc(x+51,y+29,3,0,Math.PI*2);ctx.fillStyle=weapon.color;ctx.fill();
  ctx.restore();
}
function drawContactTicker() {
  if(!contactVisible || panelOpen) return;
  ctx.save();
  const boxW=Math.min(560,W-50), boxX=(W-boxW)/2, boxY=28;
  ctx.fillStyle="#0b1738eF";ctx.strokeStyle="#78f5d0";ctx.lineWidth=2;
  ctx.beginPath();ctx.roundRect(boxX,boxY,boxW,72,13);ctx.fill();ctx.stroke();
  ctx.textAlign="center";ctx.fillStyle="#78f5d0";ctx.font="900 12px Nunito, Arial";
  ctx.fillText(contactLabel, W/2, boxY+23);
  ctx.fillStyle="#fff";ctx.font="bold 19px Nunito, Arial";
  ctx.fillText(contactText,W/2,boxY+51);
  ctx.restore();
}
function drawFireworks() {
  for(const f of fireworks) {
    ctx.globalAlpha=Math.max(0,f.life/85);
    ctx.fillStyle=`hsl(${f.hue},100%,68%)`;
    ctx.beginPath();ctx.arc(f.x-camera,f.y,2.5,0,Math.PI*2);ctx.fill();
  }
  ctx.globalAlpha=1;
}
function drawFinish() {
  if(!finalMode || panelOpen) return;
  ctx.save();
  ctx.fillStyle="#09142dbb";ctx.fillRect(0,0,W,H);
  ctx.textAlign="center";ctx.fillStyle="#fff";ctx.font="900 42px Nunito,Arial";
  ctx.fillText("THANK YOU!",W/2,H/2-12);
  ctx.fillStyle="#78f5d0";ctx.font="bold 19px Nunito,Arial";
  ctx.fillText("Thanks for exploring my resume adventure.",W/2,H/2+25);
  ctx.fillStyle="#dce8ff";ctx.font="15px Nunito,Arial";
  ctx.fillText("Jericson L. Siaron · Computer Engineering Student",W/2,H/2+55);
  ctx.restore();
}
function draw() {
  drawBackground();drawWorld();drawContactTicker();drawFireworks();drawFinish();
}
function loop(){update();draw();requestAnimationFrame(loop);}

function jump() {
  if(!panelOpen && player.grounded && !finalMode) {
    player.vy=-12;player.grounded=false;
  }
}
window.addEventListener("keydown",e=>{
  if(["ArrowLeft","ArrowRight","ArrowUp","Space"].includes(e.code))e.preventDefault();
  if(e.code==="ArrowLeft"||e.code==="KeyA")keys.left=true;
  if(e.code==="ArrowRight"||e.code==="KeyD")keys.right=true;
  if(e.code==="Space"||e.code==="ArrowUp"||e.code==="KeyW")jump();
  if(e.code==="KeyF")shootEnergy();
  if(e.code==="Enter" && panelOpen)closePanel();
});
window.addEventListener("keyup",e=>{
  if(e.code==="ArrowLeft"||e.code==="KeyA")keys.left=false;
  if(e.code==="ArrowRight"||e.code==="KeyD")keys.right=false;
});
function bindHold(id,key) {
  const el=document.getElementById(id);
  const on=e=>{e.preventDefault();keys[key]=true;};
  const off=e=>{e.preventDefault();keys[key]=false;};
  el.addEventListener("pointerdown",on);
  ["pointerup","pointerleave","pointercancel"].forEach(ev=>el.addEventListener(ev,off));
}
bindHold("leftBtn","left");bindHold("rightBtn","right");
document.getElementById("jumpBtn").addEventListener("pointerdown",e=>{e.preventDefault();jump();});
const shootBtn=document.getElementById("shootBtn");
if(shootBtn) shootBtn.addEventListener("pointerdown",e=>{e.preventDefault();shootEnergy();});
document.getElementById("restartBtn").addEventListener("click",()=>{
  player.x=75;player.y=350;player.vx=0;player.vy=0;player.grounded=false;
  camera=0;score=0;unlocked=0;panelOpen=false;contactIndex=0;contactTimer=0;
  contactVisible=false;finalMode=false;fireworks=[];shots=[];health=5;shootCooldown=0;hurtTimer=0;
  monsters.forEach((m,i)=>{m.alive=true;m.x=[590,1510,2440,3440,4510,5520][i];m.hp=m.type+1;});
  weaponIndex=0;weaponPickups.forEach(p=>p.taken=false);
  const weaponEl=document.getElementById("weaponName");if(weaponEl)weaponEl.textContent=weapons[0].name;
  const healthEl=document.getElementById("healthCount");if(healthEl)healthEl.textContent="♥ ♥ ♥ ♥ ♥";
  blocks.forEach(b=>b.hit=false);coins.forEach(c=>c.taken=false);
  ui.panel.classList.add("hidden");ui.coins.textContent="0";
  ui.progress.textContent="0 / 8 BLOCKS";ui.status.textContent="Move right and jump under the first block!";
});
loop();


// ================= OPENING INSTRUCTIONS (ADDED ONLY) =================
// This overlay is added without changing the original game mechanics or code.
const instructionStyle = document.createElement("style");
instructionStyle.textContent = `
  #gameInstructions {
    position: fixed;
    inset: 0;
    z-index: 99999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 18px;
    box-sizing: border-box;
    background: rgba(7, 5, 25, .94);
    font-family: Arial, sans-serif;
    color: #fff;
  }
  #gameInstructions .instruction-card {
    width: min(470px, 100%);
    max-height: 90vh;
    overflow-y: auto;
    box-sizing: border-box;
    padding: 26px;
    text-align: center;
    border-radius: 20px;
    background: linear-gradient(145deg, #35145a, #101d43);
    border: 2px solid #78f5d0;
    box-shadow: 0 0 28px rgba(120,245,208,.35);
  }
  #gameInstructions h1 {
    color: #a9ffe9;
    margin: 0 0 18px;
    font-size: 27px;
  }
  #gameInstructions p {
    margin: 11px 0;
    line-height: 1.45;
  }
  #gameInstructions .objective {
    color: #ffe27a;
    margin-top: 19px;
  }
  #startAdventure {
    margin-top: 18px;
    padding: 13px 30px;
    border: 0;
    border-radius: 10px;
    background: #8c4de8;
    color: white;
    font-size: 17px;
    font-weight: bold;
    cursor: pointer;
  }
  #startAdventure:hover { background: #a96cff; }
  #gameInstructions .hint {
    color: #b8c7e8;
    font-size: 12px;
    margin-top: 15px;
  }
`;
document.head.appendChild(instructionStyle);

const instructionOverlay = document.createElement("div");
instructionOverlay.id = "gameInstructions";
instructionOverlay.innerHTML = `
  <div class="instruction-card">
    <h1>🎮 HOW TO PLAY</h1>
    <p><b>← / → or A / D</b> — Move left and right</p>
    <p><b>SPACE / W / ↑</b> — Jump</p>
    <p><b>F</b> — Fire your energy blaster</p>
    <p><b>On-screen buttons</b> — Use the controls shown on the game screen</p>
    <p><b>❤️ Hearts</b> — Avoid touching monsters to protect your health</p>
    <p><b>Glowing blocks (?)</b> — Jump into them to unlock resume sections</p>
    <p><b>Weapon upgrades</b> — Collect them to improve your energy shots</p>
    <p class="objective"><b>OBJECTIVE</b><br>
      Explore the jungle, collect coins, defeat monsters, and unlock all 8 resume blocks.
    </p>
    <button id="startAdventure" type="button">START ADVENTURE</button>
    <p class="hint">Tip: Press ENTER to continue after reading a resume information panel.</p>
  </div>
`;
document.body.appendChild(instructionOverlay);

// Keep the original keyboard controls inactive until START ADVENTURE is clicked.
// This listener does not modify the original keyboard-control code.
window.addEventListener("keydown", function(event) {
  if (document.getElementById("gameInstructions")) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

window.addEventListener("keyup", function(event) {
  if (document.getElementById("gameInstructions")) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

document.getElementById("startAdventure").addEventListener("click", function() {
  instructionOverlay.remove();
  ui.status.textContent = "Adventure started! Move right and jump under the first block.";
});
// ================= END OF ADDED OPENING INSTRUCTIONS =================


// ================= GAME MUSIC + SHOOT SOUND + IN-GAME SHOOT BUTTON =================
// Music and sound effects are generated with Web Audio; no extra audio files needed.
let gameAudioContext = null;
let musicTimer = null;
let musicStep = 0;
let musicEnabled = true;
const gameTune = [523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];

function getGameAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!gameAudioContext) gameAudioContext = new AudioContextClass();
  if (gameAudioContext.state === "suspended") gameAudioContext.resume();
  return gameAudioContext;
}

function playMusicNote(frequency, startTime, duration) {
  const audio = getGameAudioContext();
  if (!audio || !musicEnabled) return;
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();
  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  volume.gain.setValueAtTime(0.0001, startTime);
  volume.gain.exponentialRampToValueAtTime(0.045, startTime + 0.025);
  volume.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(volume);
  volume.connect(audio.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

function startGameMusic() {
  const audio = getGameAudioContext();
  if (!audio || musicTimer || !musicEnabled) return;
  musicStep = 0;
  const playNextNote = () => {
    if (!musicEnabled || !gameAudioContext) return;
    const now = gameAudioContext.currentTime;
    const frequency = gameTune[musicStep % gameTune.length];
    playMusicNote(frequency, now, 0.23);
    if (musicStep % 4 === 0) playMusicNote(frequency / 2, now, 0.38);
    musicStep++;
  };
  playNextNote();
  musicTimer = window.setInterval(playNextNote, 280);
}

function stopGameMusic() {
  if (musicTimer) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

function playShootSound() {
  const audio = getGameAudioContext();
  if (!audio) return;
  const now = audio.currentTime;
  const oscillator = audio.createOscillator();
  const volume = audio.createGain();
  oscillator.type = "sawtooth";
  oscillator.frequency.setValueAtTime(620, now);
  oscillator.frequency.exponentialRampToValueAtTime(150, now + 0.16);
  volume.gain.setValueAtTime(0.0001, now);
  volume.gain.exponentialRampToValueAtTime(0.16, now + 0.012);
  volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
  oscillator.connect(volume);
  volume.connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + 0.2);
}

// The SHOOT control is part of the in-game control bar in index.html.
// Bind it directly so there is only one SHOOT button.
const inGameShootButton = document.getElementById("shootBtn");
if (inGameShootButton) {
  inGameShootButton.addEventListener("pointerdown", event => {
    event.preventDefault();
    event.stopPropagation();
    shootEnergy();
  });
}

// Browsers start audio only after a user action. Start music on START ADVENTURE.
document.getElementById("startAdventure").addEventListener("click", () => {
  getGameAudioContext();
  startGameMusic();
});

// In-game music toggle.
const musicToggle = document.createElement("button");
musicToggle.id = "musicToggle";
musicToggle.type = "button";
musicToggle.textContent = "♫ MUSIC ON";
musicToggle.style.cssText = `
  position:absolute; top:48px; right:20px; z-index:25;
  padding:6px 10px; border:1px solid #78f5d0; border-radius:8px;
  background:#14294a; color:#78f5d0;
  font:800 11px Nunito,Arial,sans-serif; cursor:pointer;
`;
document.querySelector(".game-shell").appendChild(musicToggle);
musicToggle.addEventListener("click", () => {
  musicEnabled = !musicEnabled;
  if (musicEnabled) {
    getGameAudioContext();
    startGameMusic();
    musicToggle.textContent = "♫ MUSIC ON";
  } else {
    stopGameMusic();
    musicToggle.textContent = "♫ MUSIC OFF";
  }
});
// ================= END OF GAME AUDIO + IN-GAME SHOOT BUTTON =================
