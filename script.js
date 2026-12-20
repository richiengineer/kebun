/* KEBUN BERCAHAYA untuk Titi */
const QUOTES=[
  "Mencintaimu terasa seperti pulang.",
  "Aku mencintaimu bukan karena alasan, tapi karena itu kamu.",
  "Mencintai itu memilihmu, hari ini dan esok.",
  "Bersamamu, hal biasa pun jadi indah.",
  "Mencintaimu adalah doa yang kuulang setiap hari.",
  "Kamu alasan senyumku datang tanpa diminta.",
  "Aku mencintaimu pelan-pelan, tapi tak pernah berhenti.",
  "Cintaku tumbuh seperti bunga ini, karena kamu merawatnya.",
  "Dari semua kemungkinan, aku tetap memilihmu."
];
const $=id=>document.getElementById(id),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>t*t*(3-2*t),rnd=(a,b)=>a+Math.random()*(b-a),TAU=6.2832;

/* ================= SUARA (WebAudio, tanpa file) ================= */
const Snd=(()=>{
  let ac,master,nb,on=true;const L={};
  const ok=()=>!!ac;
  function lp(type,f,q){const s=ac.createBufferSource();s.buffer=nb;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(master);s.start();return g}
  function init(){
    if(ac){if(ac.state==='suspended')ac.resume();return}
    const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    ac=new A();master=ac.createGain();master.gain.value=on?.7:0;master.connect(ac.destination);
    const n=ac.sampleRate*2;nb=ac.createBuffer(1,n,ac.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    L.water=lp('bandpass',1700,.8);L.spray=lp('highpass',4300,.5);L.wind=lp('lowpass',420,.7);
    const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();   // jangkrik pelan
    o.frequency.value=4300;g.gain.value=.004;l.type='square';l.frequency.value=6.5;lg.gain.value=.004;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(master);o.start();l.start();
  }
  const lvl=(g,v)=>{if(ok()&&g)g.gain.setTargetAtTime(v,ac.currentTime,.07)};
  function tone(f,t,d,type,v,f2){if(!ok())return;const n=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v||.2,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(master);o.start(n);o.stop(n+d+.05)}
  function puff(f,d,v,type){if(!ok())return;const s=ac.createBufferSource();s.buffer=nb;const fl=ac.createBiquadFilter();fl.type=type||'bandpass';fl.frequency.value=f;const g=ac.createGain(),n=ac.currentTime;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(fl);fl.connect(g);g.connect(master);s.start(n,Math.random());s.stop(n+d+.05)}
  let lastWind=0;
  return{init,
    water:o=>lvl(L.water,o?.16:0),spray:o=>lvl(L.spray,o?.12:0),
    wind:v=>{if(Math.abs(v-lastWind)>.02){lastWind=v;lvl(L.wind,v*.35)}},
    toggle(){on=!on;if(ok())master.gain.setTargetAtTime(on?.7:0,ac.currentTime,.05);return on},
    cough(){[0,.24,.5].forEach((t,i)=>{tone(300-i*25,t,.16,'sawtooth',.11,150);setTimeout(()=>puff(1100,.12,.28,'bandpass'),t*1000)})},
    aaa(){if(!ok())return;const n=ac.currentTime,o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter();
      o.type='sawtooth';o.frequency.setValueAtTime(700,n);o.frequency.linearRampToValueAtTime(420,n+.9);l.frequency.value=9;lg.gain.value=35;l.connect(lg);lg.connect(o.frequency);
      f.type='bandpass';f.frequency.value=900;f.Q.value=2.2;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(.25,n+.05);g.gain.setValueAtTime(.25,n+.6);g.gain.exponentialRampToValueAtTime(.0001,n+1);
      o.connect(f);f.connect(g);g.connect(master);o.start(n);l.start(n);o.stop(n+1.05);l.stop(n+1.05)},
    chime(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.9,'sine',.16))},
    squish(){puff(500,.12,.35,'lowpass');tone(260,0,.12,'sine',.25,90)},
    munch(){puff(900,.07,.22,'bandpass')},
    fert(){[880,1175,1568].forEach((f,i)=>tone(f,i*.07,.35,'triangle',.1))},
    warn(){tone(660,0,.18,'square',.06);tone(520,.2,.25,'square',.06)},
    die(){tone(330,0,.5,'sine',.2,110)},
    good(){tone(660,0,.14,'sine',.16);tone(990,.12,.3,'sine',.16)},
    bad(){tone(180,0,.3,'sawtooth',.1,120)},
    plant(){tone(300,0,.15,'sine',.2,600)},
    brace(){tone(440,0,.1,'triangle',.18);puff(1200,.1,.1)},
    win(){[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,i*.13,1.2,'sine',.15))}};
})();

/* ================= LOGIN: SOAL PENJUMLAHAN ACAK ================= */
const ses=v=>{try{if(v===undefined)return sessionStorage.getItem('kb')==='1';v?sessionStorage.setItem('kb','1'):sessionStorage.removeItem('kb')}catch(e){return false}};
let ans=0;
function newQ(){const r=()=>window.crypto?crypto.getRandomValues(new Uint32Array(1))[0]/4294967296:Math.random();let a,b,pv=0;try{pv=+localStorage.getItem('kbq')||0}catch(e){}
  do{a=7+Math.floor(r()*43);b=7+Math.floor(r()*43)}while(a+b===pv);
  ans=a+b;try{localStorage.setItem('kbq',ans)}catch(e){}$('q').textContent=a+' + '+b+' = ?'}
newQ();
$('loginForm').addEventListener('submit',e=>{
  e.preventDefault();Snd.init();
  if(parseInt($('pw').value.trim(),10)!==ans){const f=$('loginForm');f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake');typeInto($('err'),'Waduh, Kak Ichii meragukanmu, ulangi jika kamu benar Titi. 🤨',26);$('pw').value='';Snd.bad();return}
  $('pw').value='';$('err').textContent='';Snd.good();level=0;begin();
});
$('logout').onclick=()=>{playing=false;level=0;resetDemo();newQ();Snd.water(false);Snd.spray(false);Snd.wind(0);gust=0;$('login').classList.add('on');$('win').classList.remove('on');$('hud').hidden=true;$('tools').hidden=true;$('msg').className='';typeCard($('login'))};
$('snd').onclick=()=>{Snd.init();$('snd').textContent=Snd.toggle()?'🔊':'🔇'};

const EM=/\p{Extended_Pictographic}/u,HE=['💖','💗','💕','💘'];
const emoCls=g=>/[❤♥💖💗💕💘💓]/u.test(g)?'h':/[😞😢😔]/u.test(g)?'sad':/[🌸🌺🌷🌼🌻🌹]/u.test(g)?'fl':'sm';
function typeInto(el,t,ms=38,done){
  t=t.replace(/<3/g,'❤️');clearInterval(el._id);el.style.minHeight='';el.textContent=t;el.style.minHeight=el.offsetHeight+'px';el.textContent='';el.classList.add('typing');
  const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('id',{granularity:'grapheme'}).segment(t)].map(x=>x.segment):Array.from(t);
  let i=0;el._id=setInterval(()=>{const g=seg[i++];
    if(g===undefined){clearInterval(el._id);el.classList.remove('typing');if(done)done();return}
    if(EM.test(g)){const e=document.createElement('span');e.className='emo '+emoCls(g);e.textContent=g;el.appendChild(e)}else el.appendChild(document.createTextNode(g))},ms);
}
function typeCard(root){const els=[...root.querySelectorAll('.ty')],go=k=>{if(k<els.length){const e=els[k];typeInto(e,e.dataset.t,e.tagName==='H1'?55:30,()=>go(k+1))}};go(0)}
let msgT;
function say(t,kind,ms=5200){const m=$('msg');clearTimeout(msgT);m.className='';void m.offsetWidth;m.className='on '+kind;typeInto(m,t,kind==='love'?34:22);msgT=setTimeout(()=>{m.className=kind},ms+t.length*25)}
let pool=[];const nextQuote=()=>{if(!pool.length)pool=[...QUOTES].sort(()=>Math.random()-.5);return pool.pop()};

/* ================= STATE ================= */
const cv=$('c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1,groundY=0,step=0,playing=false,won=false,last=0,T=0,bugClock=0,tool='air',lastW=0,bgc=null,winFx=0,lastN=-1,uiT=0,wasW=false,wasS=false;
let plants=[],drops=[],sparks=[],mist=[],fallers=[],pops=[],stars=[],motes=[],streaks=[],blades=[],midG=[],frontG=[];
const ptr={x:0,y:0,down:false,seen:false},tank={pupuk:1,hama:1},wnd={st:0,el:0,cd:26};
let shoot=null,shootT=3,gust=0,acc=0,macc=0;

const FH=[176,330,48,280,200,350,20,160],mk=(i,demo)=>({hue:rnd(165,188),fh:FH[Math.floor(Math.random()*FH.length)],np:5+Math.floor(Math.random()*4),hv:rnd(.78,1.05),pp:0,pk:0,g:demo?1:0,water:demo?1:.3,health:1,rot:0,eat:0,boost:0,brace:0,stress:0,shield:0,bt:0,dead:false,bloomed:demo,bug:null,warned:false,
  ph:rnd(0,6),sd:rnd(-1,1),nl:4+(i%2),bush:Array.from({length:9},(_,k)=>({a:-1.3+k*.325+rnd(-.06,.06),s:rnd(.65,1.15)}))});
function resetDemo(){plants=[0,1,2,3,4].map(i=>mk(i,true));layout();won=false;wnd.st=0}
function layout(){const n=plants.length,m=W*.1,s0=n>1?Math.min((W-2*m)/(n-1),170):0;step=Math.max(s0,56);const x0=W/2-s0*(n-1)/2,mh=Math.min(H*.5,330);plants.forEach((p,i)=>{p.x=n>1?x0+s0*i:W/2;p.maxH=mh*p.hv;p.hit=Math.min(80,Math.max(24,step/2))})}

/* ---------- sprite cahaya (pengganti shadowBlur yang berat) ---------- */
const GS={};
function glow(h,s,l){const k=h+'_'+s+'_'+l;if(GS[k])return GS[k];const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);
  r.addColorStop(0,`hsla(${h},${s}%,${l}%,1)`);r.addColorStop(1,`hsla(${h},${s}%,${l}%,0)`);g.fillStyle=r;g.fillRect(0,0,64,64);return GS[k]=c}
function halo(x,y,r,spr,a){ctx.globalAlpha=a;ctx.drawImage(spr,x-r,y-r,r*2,r*2);ctx.globalAlpha=1}

/* ---------- latar statis (digambar sekali, bukan tiap frame) ---------- */
function buildBG(){
  bgc=document.createElement('canvas');bgc.width=W*DPR|0;bgc.height=H*DPR|0;const c=bgc.getContext('2d');c.scale(DPR,DPR);
  const sk=c.createLinearGradient(0,0,0,groundY);sk.addColorStop(0,'#020611');sk.addColorStop(.55,'#08183a');sk.addColorStop(1,'#0d3a4a');c.fillStyle=sk;c.fillRect(0,0,W,H);
  stars.forEach((s,i)=>{if(i<30)return;c.fillStyle=`rgba(200,235,255,${.35+.5*((s.ph*7)%1)})`;c.fillRect(s.x*W,s.y*groundY,s.s,s.s);
    if(s.s>2){c.fillRect(s.x*W-3,s.y*groundY+s.s/2-.5,s.s+6,1);c.fillRect(s.x*W+s.s/2-.5,s.y*groundY-3,1,s.s+6)}});
  const r=Math.max(26,Math.min(60,Math.min(W,H)*.075)),mx=W*.78,my=H*.16;
  let g=c.createRadialGradient(mx,my,r*.6,mx,my,r*5);g.addColorStop(0,'rgba(210,235,255,.4)');g.addColorStop(1,'rgba(210,235,255,0)');c.fillStyle=g;c.fillRect(mx-r*5,my-r*5,r*10,r*10);
  g=c.createRadialGradient(mx-r*.3,my-r*.3,r*.1,mx,my,r);g.addColorStop(0,'#fffdf0');g.addColorStop(1,'#dbe7f5');c.fillStyle=g;c.beginPath();c.arc(mx,my,r,0,TAU);c.fill();
  c.save();c.beginPath();c.arc(mx,my,r,0,TAU);c.clip();c.fillStyle='rgba(150,170,200,.28)';
  [[-.35,-.2,.22],[.25,.15,.3],[-.1,.5,.14],[.45,-.35,.12]].forEach(([a,b,d])=>{c.beginPath();c.arc(mx+a*r,my+b*r,d*r,0,TAU);c.fill()});c.restore();
  for(let L=1;L>=0;L--){c.beginPath();c.moveTo(0,groundY);for(let x=0;x<=W;x+=12)c.lineTo(x,groundY-(34+L*30+(20-L*6)*Math.sin(x*(.008+L*.004)+L*2)+10*Math.sin(x*.03+L))*H/700);c.lineTo(W,groundY);c.fillStyle=L?'#0a1d33':'#071320';c.fill()}
  // tanah
  g=c.createLinearGradient(0,groundY,0,H);g.addColorStop(0,'#62452f');g.addColorStop(.25,'#42301f');g.addColorStop(1,'#1c120a');c.fillStyle=g;c.fillRect(0,groundY,W,H-groundY);
  g=c.createRadialGradient(mx,groundY,0,mx,groundY,W*.6);g.addColorStop(0,'rgba(200,220,255,.14)');g.addColorStop(1,'rgba(200,220,255,0)');c.fillStyle=g;c.fillRect(0,groundY,W,H-groundY);
  c.fillStyle='rgba(170,140,105,.4)';c.fillRect(0,groundY,W,2);
  for(let i=0;i<340;i++){c.fillStyle=Math.random()<.5?'rgba(130,98,68,.5)':'rgba(12,7,3,.45)';c.beginPath();c.ellipse(rnd(0,W),rnd(groundY+4,H),rnd(1,3.2),rnd(.8,2),0,0,TAU);c.fill()}
  for(let i=0;i<20;i++){const x=rnd(0,W),y=rnd(groundY+14,H-6),pr=rnd(3,7);c.fillStyle='#6f5a46';c.beginPath();c.ellipse(x,y,pr,pr*.7,0,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.15)';c.beginPath();c.ellipse(x-pr*.25,y-pr*.25,pr*.4,pr*.25,0,0,TAU);c.fill()}
}
function mkGrass(){
  const kk=()=>Math.floor(rnd(0,3));
  blades=Array.from({length:Math.round(cl(W/26,10,26))},()=>({x:rnd(0,W),h:rnd(.1,.34)*H,w:rnd(3,6.5),ph:rnd(0,6),k:kk()}));
  midG=Array.from({length:Math.round(W/12)},()=>({x:rnd(0,W),h:rnd(26,62),w:rnd(2,3.4),ph:rnd(0,6),k:kk()}));
  frontG=Array.from({length:Math.round(W/7)},(_,i)=>({x:i*7+rnd(-3,3),h:rnd(10,28),w:2.2,ph:rnd(0,6),k:kk()}));
}
function resize(){
  DPR=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*DPR|0;cv.height=H*DPR|0;ctx.setTransform(DPR,0,0,DPR,0,0);groundY=H*.78;
  layout();buildBG();if(Math.abs(W-lastW)>40||!blades.length){lastW=W;mkGrass()}
}
stars=Array.from({length:200},(_,i)=>({x:Math.random(),y:Math.random()*.75,ph:rnd(0,6),s:i<30||Math.random()<.1?2.4:1.4}));
motes=Array.from({length:26},()=>({x:Math.random(),y:Math.random()*.7,s:rnd(5,10),ph:rnd(0,6),sp:rnd(.02,.06),c:Math.random()<.5?0:1}));
streaks=Array.from({length:26},()=>({x:Math.random(),y:rnd(.1,.8),l:rnd(60,160),v:rnd(500,900)}));
addEventListener('resize',resize);

let spr=null,sach=null,canA=.1,level=0;const D={bl:9.5,w:26,th:1};
function begin(){
  const L=level+1,cap=cl(Math.floor(W*.88/56),3,14),n=cl(Math.round(2+L*.7+rnd(-1.5,1.5)),2,cap);
  D.bl=Math.max(3.5,9.5-L*.4);D.w=Math.max(11,26-L*1.1);D.th=1+Math.min(1.2,L*.06);
  $('login').classList.remove('on');$('win').classList.remove('on');$('hud').hidden=false;$('tools').hidden=false;
  plants=Array.from({length:n},(_,i)=>mk(i,false));layout();drops=[];sparks=[];mist=[];fallers=[];pops=[];pool=[];won=false;spr=null;sach=null;bugClock=D.bl;wnd.st=0;wnd.cd=D.w;gust=0;tank.pupuk=1;tank.hama=1;lastN=-1;winFx=0;
  setTool('air');playing=true;count();
  say(level===0?'Pilih alat di bawah: air, saset pupuk, atau pestisida.':'Cinta x'+level+': '+n+' bunga menunggumu 💖','warn',5200);
}
function winText(){$('wt').dataset.t='Cinta Titi bertambah jadi x'+(level+1);$('wp').dataset.t='Titi makin cinta sama Kak Ichi. '+nextQuote();typeCard($('win'))}
function setTool(t){tool=t;ptr.down=false;document.querySelectorAll('.tool').forEach(b=>{const on=b.dataset.t===t;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
document.querySelectorAll('.tool').forEach(b=>b.onclick=()=>{Snd.init();setTool(b.dataset.t);Snd.brace()});
const bars=[...document.querySelectorAll('.tool u')];

/* ================= INPUT ================= */
const setP=e=>{ptr.x=e.clientX;ptr.y=e.clientY;ptr.seen=true};
cv.addEventListener('pointerdown',e=>{
  Snd.init();setP(e);if(!playing||won)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}
  for(const p of plants){
    if(p.bug&&p.bugPos&&Math.hypot(ptr.x-p.bugPos.x,ptr.y-p.bugPos.y)<34&&tool!=='hama'){killBug(p,true);return}
    if(p.dead&&Math.abs(ptr.x-p.x)<p.hit&&ptr.y>groundY-130){
      Object.assign(p,{g:0,water:.3,health:1,rot:0,eat:0,boost:0,brace:0,stress:0,dead:false,bloomed:false,bug:null,warned:false});
      pop(p.x,groundY,'255,225,90');Snd.plant();say('Benih baru ditanam. Siram dia pelan-pelan ya.','warn',3500);return}
  }
  const near=plants.filter(p=>!p.dead&&Math.abs(ptr.x-p.x)<p.hit&&ptr.y>groundY-p.maxH-50&&ptr.y<groundY+60).sort((a,b)=>Math.abs(ptr.x-a.x)-Math.abs(ptr.x-b.x))[0];
  if(near&&wnd.st>0&&near.g>.3&&near.brace<=0){near.brace=10;Snd.brace();pops.push({x:near.x,y:groundY-60,t:0,s:'disangga!',c:'#ffe9a8'})}
  if(tool==='pupuk'){if(near)fertilize(near);return}
  if(tool==='hama'&&!spr){const bp=plants.filter(p=>p.bug&&p.bugPos).sort((a,b)=>Math.hypot(ptr.x-a.bugPos.x,ptr.y-a.bugPos.y)-Math.hypot(ptr.x-b.bugPos.x,ptr.y-b.bugPos.y))[0];
    if(bp){if(tank.hama<.25){say('Pestisida belum terisi lagi, tunggu sebentar ya.','warn',2500);Snd.bad();return}tank.hama-=.25;spr={p:bp,t:0,x:ptr.x,y:ptr.y-20};return}}
  ptr.down=true;
});
cv.addEventListener('pointermove',setP);
['pointerup','pointercancel'].forEach(t=>cv.addEventListener(t,()=>ptr.down=false));
function fertilize(p){
  if(tank.pupuk<.3){say('Pupuk belum terisi lagi, tunggu sebentar ya.','warn',2500);Snd.bad();return}
  if(p.boost>3){say('Bunga ini sedang bertenaga penuh.','warn',2000);return}
  tank.pupuk-=.5;p.boost=12;Snd.fert();pops.push({x:p.x,y:groundY-p.maxH*.5,t:0,s:'tumbuh cepat!',c:'#ffe14a'});sach={x:p.x,y:groundY-p.maxH*.62,t:0};
  for(let i=0;i<18;i++)sparks.push({x:p.x+rnd(-20,20),y:groundY,vx:rnd(-20,20),vy:-rnd(60,160),gr:60,life:rnd(.8,1.4),c:'rgb(255,225,90)',r:2});
  if(p.water<.12)say('Siram juga ya, supaya pupuknya terserap.','warn',3000);
}
function pop(x,y,c){for(let i=0;i<12;i++){const a=rnd(0,TAU),s=rnd(30,110);if(sparks.length<170)sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,gr:60,life:rnd(.5,1),c:`rgb(${c})`,r:2})}}
function killBug(p,tap){
  const q=p.bugPos||{x:p.x,y:groundY-p.maxH*.5};fallers.push({x:q.x,y:q.y,vx:rnd(-30,30),vy:-50,rot:0,life:1.2});p.bug=null;
  pop(q.x,q.y,'190,255,90');pops.push({x:q.x,y:q.y-10,t:0,s:tap?'AAAAA!':'pok!',c:'#d6ff7a'});Snd.squish();if(tap)Snd.aaa();
}

/* ================= LOGIKA ================= */
function kill(p,t){p.dead=true;p.bloomed=false;p.bug=null;p.eat=0;Snd.die();say(t,'warn',5200);count()}
function count(){
  const n=plants.filter(p=>p.bloomed&&!p.dead).length,c=$('count');
  if(n!==lastN){lastN=n;c.textContent='Cinta x'+level+' · '+n+' / '+plants.length+' mekar';c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
  if(playing&&n===plants.length&&!won){won=true;wnd.st=0;gust=0;spr=null;plants.forEach(p=>p.bug=null);setTimeout(()=>{if(playing){$('win').classList.add('on');winText();Snd.win()}},2200)}
}
function update(dt){
  T+=dt;shootT-=dt;
  if(shootT<=0){shootT=rnd(6,12);shoot={x:rnd(.05,.6)*W,y:rnd(.03,.25)*H,vx:rnd(320,480),vy:rnd(120,200),life:1}}
  if(shoot){shoot.x+=shoot.vx*dt;shoot.y+=shoot.vy*dt;shoot.life-=dt*1.4;if(shoot.life<=0)shoot=null}
  for(let i=sparks.length-1;i>=0;i--){const s=sparks[i];s.life-=dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=s.gr*dt;if(s.life<=0)sparks.splice(i,1)}
  for(let i=pops.length-1;i>=0;i--){const q=pops[i];q.t+=dt;if(q.t>1.4)pops.splice(i,1)}
  for(let i=fallers.length-1;i>=0;i--){const f=fallers[i];f.life-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=600*dt;f.rot+=dt*9;if(f.life<=0)fallers.splice(i,1)}
  for(let i=mist.length-1;i>=0;i--){const m=mist[i];m.life-=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;m.vx*=.97;m.r+=dt*16;if(m.life<=0)mist.splice(i,1)}
  if(sach){sach.t+=dt;if(sach.t>.25&&sach.t<1.1&&sparks.length<190)sparks.push({x:sach.x+26+rnd(-3,3),y:sach.y+6,vx:rnd(-8,8),vy:rnd(20,60),gr:420,life:.9,c:'rgb(201,138,58)',r:2.2});if(sach.t>1.4)sach=null}
  if(!playing){gust=0;Snd.wind(0);return}
  canA+=((ptr.down&&tool==='air'?.95:.1)-canA)*Math.min(1,dt*10);
  if(spr){const q=spr.p.bugPos;if(!spr.p.bug||!q)spr=null;else{spr.t+=dt;const k=Math.min(1,dt*7);spr.x+=(q.x-34-spr.x)*k;spr.y+=(q.y-30-spr.y)*k;
    if(spr.t>.45&&mist.length<110){const ox=spr.x+25,oy=spr.y-15;mist.push({x:ox,y:oy,vx:(q.x-ox)*2+rnd(-20,20),vy:(q.y-oy)*2+rnd(-20,20),life:.5,r:rnd(5,8),v:1})}
    if(spr.t>.7){if(!spr.c){spr.c=1;Snd.cough()}if(Math.random()<dt*5)pops.push({x:q.x+rnd(-10,10),y:q.y-12,t:0,s:['uhuk!','ukh ukh','hoek!'][Math.floor(rnd(0,3))],c:'#d6ff7a'})}
    if(spr.t>1.5){spr.p.shield=14;killBug(spr.p,false);spr=null}}}
  /* angin kencang */
  if(!won){
    if(wnd.st===0){wnd.cd-=dt;if(wnd.cd<=0){wnd.st=1;wnd.el=0;say('Angin kencang datang! Ketuk bunga untuk menyangganya.','warn',4200);Snd.warn()}}
    else if(wnd.st===1){wnd.el+=dt;gust=.25*ease(cl(wnd.el/2.5));if(wnd.el>=2.5){wnd.st=2;wnd.el=0}}
    else{wnd.el+=dt;const u=wnd.el/7;gust=.25*(1-u)+.9*Math.sin(Math.PI*cl(u));if(u>=1){wnd.st=0;wnd.cd=rnd(D.w,D.w*1.3);gust=0}}
  }else gust=Math.max(0,gust-dt*.5);
  Snd.wind(gust);
  if(gust>.4&&Math.random()<gust*.5&&sparks.length<170)sparks.push({x:rnd(0,W*.3),y:rnd(.2,.75)*H,vx:rnd(250,420)*gust,vy:rnd(-20,40),gr:20,life:1.4,c:'rgb(120,255,170)',r:2.2});
  /* alat */
  const useW=ptr.down&&tool==='air'&&!won,useS=ptr.down&&tool==='hama'&&!won&&tank.hama>.02;
  if(useW!==wasW){wasW=useW;Snd.water(useW)}if(useS!==wasS){wasS=useS;Snd.spray(useS)}
  if(useW){acc+=dt*70;const k=canTip();while(acc>=1){acc--;drops.push({x:k.x+rnd(-1.5,1.5),y:k.y,vx:k.vx+rnd(-4,4),vy:k.vy+rnd(-4,4)})}}
  if(useS){tank.hama=Math.max(0,tank.hama-.2*dt);macc+=dt*55;while(macc>=1){macc--;if(mist.length<110)mist.push({x:ptr.x+rnd(20,40),y:ptr.y-30,vx:rnd(90,180),vy:rnd(-30,50),life:.7,r:rnd(5,8)})}}
  else tank.hama=Math.min(1,tank.hama+.06*dt);
  if(!(ptr.down&&tool==='pupuk'))tank.pupuk=Math.min(1,tank.pupuk+.04*dt);
  if(ptr.down&&tool==='hama'&&tank.hama<=.02&&!won){ptr.down=false;say('Pestisida habis, tunggu terisi lagi.','warn',2500);Snd.bad()}
  for(let i=drops.length-1;i>=0;i--){
    const d=drops[i];d.vy+=900*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;
    if(d.y>=groundY){const p=plants.find(p=>!p.dead&&Math.abs(d.x-p.x)<p.hit);
      if(p){p.pk=.6;if(p.water>=.97)p.rot+=.009;else p.water=Math.min(1,p.water+.013)}
      if(sparks.length<170)sparks.push({x:d.x,y:groundY,vx:rnd(-30,30),vy:-rnd(20,50),gr:200,life:.3,c:'rgb(159,233,255)',r:1.3});drops.splice(i,1)}
    else if(d.y>H)drops.splice(i,1);
  }
  if(mist.length)for(const m of mist){if(m.v)continue;
    for(const p of plants){
      if(p.bug&&p.bugPos&&Math.hypot(m.x-p.bugPos.x,m.y-p.bugPos.y)<m.r+14){p.bug.dose=(p.bug.dose||0)+.09;if(p.bug.dose>=1){killBug(p,false);break}}
      if(!p.dead&&Math.abs(m.x-p.x)<p.hit&&m.y>groundY-p.maxH-20&&m.y<groundY)p.shield=14;
    }}
  /* ulat */
  if(!won){bugClock-=dt;
    if(bugClock<=0){bugClock=rnd(D.bl,D.bl*1.45);const c=plants.filter(p=>!p.dead&&!p.bug&&p.g>.2&&p.shield<=0);
      if(c.length){const p=c[Math.floor(Math.random()*c.length)];p.bug={u:.08,ct:0};say('Ada ulat di bunga! Ketuk ulatnya atau semprot pestisida.','warn',4500);Snd.warn()}}}
  for(const p of plants){
    if(p.dead)continue;
    if(won){p.bug=null;p.stress=0;p.rot=0;p.health=1;p.water=Math.max(p.water,.5);p.eat=Math.max(0,p.eat-dt)}
    if(p.bloomed&&Math.random()<dt*.9&&sparks.length<170){const t=tipOf(p);sparks.push({x:t.x,y:t.y,vx:rnd(-14,14),vy:rnd(5,25),gr:16,life:rnd(2,3.2),c:'hsl('+p.fh+',85%,80%)',r:2.5})}
    p.pk=Math.max(0,p.pk-dt);p.pp=Math.max(0,p.pp-dt*1.2);p.water=Math.max(0,p.water-.05*D.th*dt);p.rot=Math.max(0,p.rot-.05*dt);p.boost=Math.max(0,p.boost-dt);p.brace=Math.max(0,p.brace-dt);p.shield=Math.max(0,p.shield-dt);
    if(p.boost>0){p.bt-=dt;if(p.bt<=0){p.bt=.35;if(sparks.length<170)sparks.push({x:p.x+rnd(-16,16),y:groundY-rnd(0,30),vx:0,vy:-rnd(30,70),gr:0,life:.9,c:'rgb(255,225,90)',r:1.8})}}
    if(p.bug){const b=p.bug,eating=b.u>.25;b.u=Math.min(1,b.u+dt*(eating?.03:.065));
      if(eating){p.eat=Math.min(1,p.eat+.09*dt);b.ct-=dt;
        if(b.ct<=0){b.ct=.3;const q=p.bugPos;if(q&&sparks.length<170)sparks.push({x:q.x,y:q.y,vx:rnd(-20,20),vy:rnd(0,30),gr:260,life:.8,c:'rgb(123,214,90)',r:1.8});
          if(Math.random()<.5)Snd.munch();if(q&&Math.random()<.2)pops.push({x:q.x+8,y:q.y-14,t:0,s:'nyam',c:'#ffd36b'})}}}
    else p.eat=Math.max(0,p.eat-.05*dt);
    if(gust>.3&&p.g>.35){if(p.brace<=0)p.stress+=gust*.28*dt}else p.stress=Math.max(0,p.stress-.15*dt);
    const dmg=(p.bug?(p.bug.u>.25?.1:.03):0)+(p.water<.04?.045:0);
    p.health=cl(p.health+(dmg?-dmg:.03)*dt);
    if(p.rot>.5&&!p.warned){p.warned=true;say('Terlalu banyak air! Akarnya bisa membusuk, biarkan dulu.','warn',4200)}
    if(p.rot<.2)p.warned=false;
    if(p.rot>=1)kill(p,'Akarnya busuk karena terlalu basah. Ketuk tanahnya untuk menanam lagi.');
    else if(p.stress>=1)kill(p,'Bunga patah diterjang angin. Ketuk tanahnya untuk menanam lagi.');
    else if(p.health<=0)kill(p,p.bug?'Ulat memakan habis bunganya. Ketuk tanahnya untuk menanam lagi.':'Bunganya layu kehausan. Ketuk tanahnya untuk menanam lagi.');
    else{
      if(p.water>.12&&p.health>.3&&p.g<1)p.g=Math.min(1,p.g+.045*(p.boost>0?2.6:1)*Math.min(1,p.water*2)*dt);
      if(p.g>=.995&&!p.bloomed){p.bloomed=true;const t=tipOf(p);Snd.chime();
        for(let i=0;i<36;i++){const a=rnd(0,TAU),s=rnd(40,130);if(sparks.length<190)sparks.push({x:t.x,y:t.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,gr:30,life:rnd(1,1.8),c:'rgb(191,252,240)',r:2})}
        p.pp=1;for(let k=0;k<7;k++)pops.push({x:t.x+rnd(-26,26),y:t.y-14-k*6,t:-k*.12,s:HE[k%4],c:'#fff',e:1});
        say(nextQuote(),'love',6500);count()}
    }
  }
  if(won){winFx-=dt;if(winFx<=0){winFx=.45;const p=plants[Math.floor(Math.random()*plants.length)],t=tipOf(p),col=['255,159,198','255,225,90','95,232,214'][Math.floor(Math.random()*3)];
    for(let i=0;i<22;i++){const a=rnd(0,TAU),s=rnd(40,150);if(sparks.length<190)sparks.push({x:t.x,y:t.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,gr:50,life:rnd(.8,1.5),c:`rgb(${col})`,r:2})}}}
  uiT-=dt;if(uiT<=0){uiT=.12;const f=[1,tank.pupuk,tank.hama];bars.forEach((u,i)=>{const w=(f[i]*100|0)+'%';if(u.style.width!==w)u.style.width=w})}
}

/* ================= GAMBAR ================= */
function tipOf(p){
  const h0=p.maxH*ease(cl((p.g-.08)/.62)),hh=p.dead?h0*.72:h0,br=p.brace>0?.12:1;
  const lean=p.dead?0:gust*hh*.32*br,sw=p.dead?0:Math.sin(T*1.2+p.ph)*(3+hh*.025)+lean+Math.sin(T*9+p.ph)*gust*2.5*br;
  return{x:p.x+sw,y:groundY-hh+Math.abs(lean)*.15,hh,sw,lean};
}
const bz=(c,u)=>{const v=1-u;return{x:v*v*v*c[0]+3*v*v*u*c[2]+3*v*u*u*c[4]+u*u*u*c[6],y:v*v*v*c[1]+3*v*v*u*c[3]+3*v*u*u*c[5]+u*u*u*c[7]}};
function leaf(x,y,a,len,w,fill){
  const c=Math.cos(a),s=Math.sin(a),mx=x+c*len*.5,my=y+s*len*.5;
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(mx-s*w,my+c*w,x+c*len,y+s*len);ctx.quadraticCurveTo(mx+s*w,my-c*w,x,y);ctx.fillStyle=fill;ctx.fill();
}
function petal(L,w){ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(w*.9,-L*.15,w*1.2,-L*.95,0,-L);ctx.bezierCurveTo(-w*1.2,-L*.95,-w*.9,-L*.15,0,0);ctx.fill()}
function flower(x,y,R,open,tilt,hue,sat,glw,np=5){
  if(glw>0&&R>4)halo(x,y,R*2.8,glow(hue,80,62),.5*glw);
  const L=R*(.55+.45*open),w=L*.62;ctx.save();ctx.translate(x,y);ctx.rotate(tilt);ctx.scale(1,.85);
  for(let i=0;i<np;i++){const a=(i-(np-1)/2)*(4.32/(np-1))*open;ctx.rotate(a);
    ctx.fillStyle=`hsla(${hue},${sat}%,56%,.95)`;petal(L,w);ctx.fillStyle=`hsla(${hue-4},${Math.min(sat,75)}%,82%,.9)`;petal(L*.7,w*.62);ctx.rotate(-a)}
  if(open>.25){ctx.globalAlpha=cl(open*1.4-.3);ctx.fillStyle='#effffb';ctx.beginPath();ctx.ellipse(0,-R*.05,R*.46,R*.26,0,0,TAU);ctx.fill();
    ctx.fillStyle=sat>20?'#ffe14a':'#b9b49a';ctx.beginPath();ctx.ellipse(0,-R*.08,R*.3,R*.14,0,0,TAU);ctx.fill();ctx.globalAlpha=1}
  ctx.restore();
}
function drawPlant(p){
  const dead=p.dead,sat=dead?6:35+55*p.health,glw=dead?0:.35+.65*p.water,h0=p.hue,sc=Math.min(1,step/105),baseY=groundY+4,wet=p.water,ea=p.eat;
  const hs=(l,a)=>`hsla(${h0},${sat}%,${l}%,${a})`,bra=p.brace>0?.3:1;
  ctx.fillStyle=`rgb(${92-wet*26|0},${64-wet*18|0},${44-wet*12|0})`;ctx.beginPath();ctx.ellipse(p.x,groundY+5,p.hit*.8,10,0,0,TAU);ctx.fill();
  ctx.fillStyle='rgba(200,160,120,.25)';ctx.beginPath();ctx.ellipse(p.x,groundY+1,p.hit*.55,5,0,0,TAU);ctx.fill();
  const bgv=ease(cl(p.g/.4));
  if(bgv>0)for(const b of p.bush){const d=26*bgv*sc*b.s,a=b.a+(dead?0:Math.sin(T+b.a*3+p.ph)*.04+gust*.25*bra),x=p.x+Math.sin(a)*d,y=baseY-Math.cos(a)*d*.8-4,rx=11*b.s*sc*bgv*(1-.4*ea),ry=20*b.s*sc*bgv*(1-.4*ea);
    ctx.fillStyle=hs(30,.8);ctx.beginPath();ctx.ellipse(x,y,rx,ry,a,0,TAU);ctx.fill();ctx.fillStyle=hs(50,.45);ctx.beginPath();ctx.ellipse(x,y-ry*.2,rx*.55,ry*.6,a,0,TAU);ctx.fill()}
  if(p.g<.1){const s=cl(p.g/.1);if(!dead)halo(p.x,groundY+6,18,glow(48,100,60),.8);ctx.fillStyle=dead?'#6a6655':'#ffe14a';ctx.beginPath();ctx.ellipse(p.x,groundY+8-s*6,5,7,0,0,TAU);ctx.fill()}
  if(p.g>=.08){
    const t=tipOf(p),wob=p.sd*16*sc,c=[p.x,baseY,p.x+wob+t.lean*.2,baseY-t.hh*.35,p.x-wob*.5+t.sw*.6,baseY-t.hh*.7,t.x,t.y];p.cv=c;
    if(p.brace>0){ctx.strokeStyle='#8a6a45';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(p.x+11,groundY+8);ctx.lineTo(p.x+11+t.lean*.1,groundY-t.hh*.55);ctx.stroke();
      const q=bz(c,.5);ctx.strokeStyle='#e9d9b0';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(q.x,q.y);ctx.lineTo(p.x+11+t.lean*.05,groundY-t.hh*.45);ctx.stroke()}
    ctx.lineCap='round';ctx.strokeStyle=p.stress>.4?'hsla(22,85%,62%,.95)':hs(46,.95);ctx.lineWidth=2.2+1.6*cl(p.g);
    ctx.beginPath();ctx.moveTo(c[0],c[1]);ctx.bezierCurveTo(c[2],c[3],c[4],c[5],c[6],c[7]);ctx.stroke();
    for(let i=0;i<p.nl;i++){const u=.25+.6*i/(p.nl-1),q=bz(c,u),gr=ease(cl((p.g-.15-u*.3)/.3));if(gr<=0)continue;
      const len=(20+26*(1-u*.5))*gr*sc*1.1*(1-.55*ea*(i%2?1:.7)),dr=dead?.5:0;
      for(const s of[-1,1])leaf(q.x,q.y,-Math.PI/2+s*(.95-dr)+Math.sin(T*1.4+i+p.ph)*.05*(1-dr)+Math.sin(T*13+i)*.14*p.pk+gust*.5*bra,len*(s>0?1:.85),len*.32,hs(s>0?46:40,.62))}
    if(p.g>.5){const bud=ease(cl((p.g-.5)/.2)),open=ease(cl((p.g-.75)/.25))*(1+(p.bloomed&&!dead?Math.sin(T*2+p.ph)*.04:0)),R=Math.min(32,step*.42)*(.28+.72*open)*bud*(1-.3*ea)*(1+.3*p.pp*Math.sin(T*18));
      flower(t.x,t.y,R,open,(dead?1.25:Math.sin(T*.9+p.ph)*.06)+t.lean/(t.hh||1)*1.2,p.fh,sat,glw,p.np);if(p.bloomed&&!dead)for(let k=0;k<3;k++){const a=T*1.3+k*2.09+p.ph;halo(t.x+Math.cos(a)*R*1.7,t.y+Math.sin(a)*R*.9,7,glow(50,100,62),.45+.45*Math.sin(T*5+k*2))}}
    if(p.bug){const b=p.bug,eating=b.u>.25,ch=eating?Math.abs(Math.sin(T*14)):0;
      for(let k=3;k>=0;k--){const q=bz(c,cl(b.u-k*.015)),wv=Math.sin(T*(eating?14:9)-k*1.2)*(eating?1:1.6);
        ctx.fillStyle=k%2?'#ffb347':'#b6ff5a';ctx.beginPath();ctx.arc(q.x+wv,q.y,(4.6-k*.3)*(eating&&k===0?1+ch*.15:1),0,TAU);ctx.fill()}
      const q=bz(c,b.u);p.bugPos=q;
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(q.x-2,q.y-2.5,1.7,0,TAU);ctx.arc(q.x+2,q.y-2.5,1.7,0,TAU);ctx.fill();
      ctx.fillStyle='#1a0d08';ctx.beginPath();ctx.arc(q.x-2,q.y-2.3,.8,0,TAU);ctx.arc(q.x+2,q.y-2.3,.8,0,TAU);ctx.fill();
      ctx.fillStyle='#3b1a12';ctx.beginPath();ctx.ellipse(q.x,q.y+2.6,2.3,.8+ch*2.4,0,0,TAU);ctx.fill();
      ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(q.x,q.y,16+Math.sin(T*6)*2,0,TAU);ctx.stroke()}
  }
  const ix=p.x,iy=groundY+28;ctx.lineWidth=3;ctx.lineCap='round';
  if(dead){ctx.strokeStyle='rgba(255,225,90,.85)';ctx.beginPath();ctx.arc(ix,iy,9+Math.sin(T*4)*2,0,TAU);ctx.stroke();ctx.fillStyle='#ffe14a';ctx.fillRect(ix-4,iy-1,8,2);ctx.fillRect(ix-1,iy-4,2,8)}
  else{ctx.strokeStyle='rgba(255,255,255,.14)';ctx.beginPath();ctx.arc(ix,iy,9,0,TAU);ctx.stroke();
    ctx.strokeStyle=p.rot>.3?'#ff7a8c':p.water<.2?'#ffb3c6':'#8fe9ff';ctx.beginPath();ctx.arc(ix,iy,9,-1.571,-1.571+TAU*Math.max(p.water,.02));ctx.stroke();
    if(p.boost>0){ctx.strokeStyle='#ffe14a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ix,iy,13,-1.571,-1.571+TAU*p.boost/12);ctx.stroke()}
    if(p.stress>.3){ctx.strokeStyle='#ffa05a';ctx.lineWidth=2;ctx.beginPath();ctx.arc(ix,iy,17,-1.571,-1.571+TAU*cl(p.stress));ctx.stroke()}}
}
function drawGrass(arr,cols,f,amp,wm){
  for(let k=0;k<3;k++){ctx.beginPath();
    for(const b of arr){if(b.k!==k)continue;const sw=Math.sin(T*f+b.ph)*b.h*amp+wm*b.h*.1,x=b.x;
      ctx.moveTo(x-b.w,groundY+2);ctx.quadraticCurveTo(x-b.w+sw*.3,groundY-b.h*.6,x+sw,groundY-b.h);ctx.quadraticCurveTo(x+b.w+sw*.3,groundY-b.h*.6,x+b.w,groundY+2)}
    ctx.fillStyle=cols[k];ctx.fill()}
}
const C1=['#0d3b2a','#10492f','#14583a'],C2=['#0f4a30','#136137','#1a7a3f'],C3=['#0c5a30','#12803c','#1c9a4a'];
function canTip(){const a=canA,c=Math.cos(a),s=Math.sin(a),cx=ptr.x-30,cy=ptr.y-56,d=a-.6;return{x:cx+50*c+17*s,y:cy+50*s-17*c,vx:70*Math.cos(d),vy:70*Math.sin(d),cx,cy,a}}
function sachet(x,y,r,k=1){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(k,k);
  ctx.fillStyle='#43b86a';ctx.strokeStyle='#e8ffe9';ctx.lineWidth=2;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-15,-20);
  for(let i=0;i<=6;i++)ctx.lineTo(-15+i*5,i%2?-25:-20);
  ctx.lineTo(15,22);ctx.lineTo(-15,22);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff8d6';ctx.fillRect(-13,-10,26,24);ctx.textAlign='center';ctx.font='11px serif';ctx.fillText('🌱',0,2);
  ctx.fillStyle='#2d8a4c';ctx.font='700 7.5px sans-serif';ctx.fillText('PUPUK',0,11);ctx.restore()}
function sprayer(x,y,r,k=1,pump=0){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(k,k);ctx.lineJoin='round';ctx.lineCap='round';
  ctx.fillStyle='#e85d8a';ctx.strokeStyle='#ffe3ee';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-13,-4,26,32,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff8d6';ctx.fillRect(-9,4,18,14);ctx.textAlign='center';ctx.font='10px serif';ctx.fillText('🐛',0,15);
  ctx.fillStyle='#ffe3ee';ctx.fillRect(-6,-10,12,7);
  ctx.fillStyle='#ff9fc6';ctx.beginPath();ctx.roundRect(-16,-18,32,9,4);ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffe3ee';ctx.fillRect(14,-16,9,4);
  ctx.strokeStyle='#ffe3ee';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(8,-9);ctx.lineTo(13-pump*4,-1);ctx.stroke();ctx.restore()}
function drawCan(){
  const k=canTip(),pour=ptr.down&&tool==='air';ctx.save();ctx.translate(k.cx,k.cy);ctx.rotate(k.a);ctx.lineCap='round';
  ctx.strokeStyle='#7fcfc4';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(14,8);ctx.lineTo(46,-14);ctx.stroke();
  ctx.strokeStyle='#e8fffa';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(45,-13);ctx.lineTo(50,-17);ctx.stroke();
  ctx.strokeStyle='#d8fff4';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-26,2,14,-1.4,1.4,true);ctx.stroke();
  ctx.lineWidth=3;ctx.beginPath();ctx.arc(-2,-14,16,Math.PI,0);ctx.stroke();
  const g=ctx.createLinearGradient(-26,0,22,0);g.addColorStop(0,'#2fa597');g.addColorStop(.5,'#8ff0e0');g.addColorStop(1,'#2a9488');
  ctx.fillStyle=g;ctx.strokeStyle='#d8fff4';ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(-26,-16,48,38,9);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(-26,-2,48,5);
  ctx.fillStyle='#ff9fc6';ctx.font='15px sans-serif';ctx.textAlign='center';ctx.fillText('♥',-2,14+(pour?Math.sin(T*10):0));ctx.restore();
  if(pour){const dy=groundY-k.y;if(dy>0){const t=(-k.vy+Math.sqrt(k.vy*k.vy+1800*dy))/900;ctx.strokeStyle='rgba(159,233,255,.55)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(k.x+k.vx*t,groundY+4,16+Math.sin(T*8)*2,5,0,0,TAU);ctx.stroke()}}
}
function drawTool(){
  if(!ptr.seen||!playing)return;
  if(tool==='pupuk'){if(!sach)sachet(ptr.x,ptr.y-46+Math.sin(T*5)*3,Math.sin(T*3)*.14);return}
  if(tool==='hama'){if(!spr)sprayer(ptr.x,ptr.y-20+Math.sin(T*5)*2,Math.sin(T*3)*.08,1,ptr.down?Math.abs(Math.sin(T*14)):0);return}
  drawCan()
}
function render(){
  ctx.drawImage(bgc,0,0,W,H);
  for(let i=0;i<30;i++){const s=stars[i],a=.2+.7*Math.abs(Math.sin(T*.9+s.ph)),x=s.x*W,y=s.y*groundY;ctx.fillStyle=`rgba(210,238,255,${a})`;ctx.fillRect(x,y,2.4,2.4);ctx.fillRect(x-3,y+.7,8.4,1);ctx.fillRect(x+.7,y-3,1,8.4)}
  if(shoot){const g=ctx.createLinearGradient(shoot.x,shoot.y,shoot.x-shoot.vx*.18,shoot.y-shoot.vy*.18);g.addColorStop(0,`rgba(255,255,255,${shoot.life})`);g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.strokeStyle=g;ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(shoot.x,shoot.y);ctx.lineTo(shoot.x-shoot.vx*.18,shoot.y-shoot.vy*.18);ctx.stroke()}
  for(const m of motes){const x=((m.x+Math.sin(T*m.sp*3+m.ph)*.03+1)%1)*W,y=(m.y+Math.cos(T*m.sp*2+m.ph)*.025)*H;halo(x,y,m.s,m.c?glow(175,90,65):glow(50,100,62),.35+.65*Math.abs(Math.sin(T*m.sp*9+m.ph)))}
  const wd=Math.sin(T*.7)*.5+Math.sin(T*1.7+1)*.3+gust*2.6;
  drawGrass(blades,C1,1.1,.05,wd);drawGrass(midG,C2,1.5,.08,wd);
  plants.forEach(drawPlant);
  drawGrass(frontG,C3,1.8,.12,wd);
  if(gust>.08){ctx.strokeStyle=`rgba(190,255,245,${.1+gust*.25})`;ctx.lineWidth=1.5;ctx.beginPath();
    for(const s of streaks){s.x+=s.v*(.016)*(.4+gust*2.2)/W;if(s.x>1.2)s.x=-.2;const x=s.x*W,y=s.y*H+Math.sin(T*3+s.l)*6;ctx.moveTo(x,y);ctx.lineTo(x-s.l*gust,y)}ctx.stroke()}
  if(drops.length){ctx.strokeStyle='rgba(150,225,255,.9)';ctx.lineWidth=2.6;ctx.beginPath();for(const d of drops){ctx.moveTo(d.x,d.y);ctx.lineTo(d.x-d.vx*.02,d.y-d.vy*.02)}ctx.stroke()}
  for(const m of mist){ctx.fillStyle=`rgba(190,255,120,${.28*m.life/.7})`;ctx.beginPath();ctx.arc(m.x,m.y,m.r,0,TAU);ctx.fill()}
  for(const s of sparks){ctx.globalAlpha=cl(s.life*1.5);ctx.fillStyle=s.c;ctx.fillRect(s.x-s.r,s.y-s.r,s.r*2,s.r*2)}
  ctx.globalAlpha=1;
  for(const f of fallers){ctx.globalAlpha=cl(f.life);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.fillStyle='#b6ff5a';ctx.beginPath();ctx.arc(0,0,4.4,0,TAU);ctx.fill();ctx.fillStyle='#ffb347';ctx.beginPath();ctx.arc(-7,0,3.6,0,TAU);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-1,-3,1.6,1.6);ctx.restore()}
  ctx.globalAlpha=1;
  if(pops.length){ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.55)';
    for(const q of pops){if(q.t<0)continue;ctx.globalAlpha=cl(1.4-q.t);const y=q.y-q.t*42;
      if(q.e){ctx.font=(20+Math.sin(T*12+q.x)*4|0)+'px serif';ctx.fillText(q.s,q.x+Math.sin(q.t*7+q.x)*10,y)}
      else{ctx.font='700 15px Figtree,system-ui,sans-serif';ctx.fillStyle=q.c;ctx.strokeText(q.s,q.x,y);ctx.fillText(q.s,q.x,y)}}ctx.globalAlpha=1}
  if(sach)sachet(sach.x+10,sach.y-10,ease(Math.min(1,sach.t/.35))*2.3,1.15);
  if(spr)sprayer(spr.x,spr.y,0,1.1,Math.abs(Math.sin(T*16)));
  drawTool();
}
function loop(now){const dt=Math.min(.05,(now-last)/1000);last=now;update(dt);render();requestAnimationFrame(loop)}

$('next').onclick=()=>{level++;begin()};

resetDemo();resize();requestAnimationFrame(t=>{last=t;loop(t)});
typeCard($('login'));
