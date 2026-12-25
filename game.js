'use strict';
const $=s=>document.querySelector(s), main=$('#main'), say=$('#say');
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};

const RECIPES={
 pizza:{t:'Pizza',mix:'#f0d9a6',steps:[
  {do:'add',say:'Put everything in the bowl!',items:['flour','water','oil']},{do:'stir',say:'Stir, stir, stir!'},
  {do:'top',say:'Add the sauce, then the cheese!',items:['sauce','cheese']},
  {do:'deco',say:'Add your toppings!',items:['pepperoni','mushroom','olive','pepper','pineapple']},{do:'cook',say:'Tap the oven to bake!'},{do:'feed'}]},
 pancakes:{t:'Pancakes',mix:'#f8dc9a',steps:[
  {do:'add',say:'Put everything in the bowl!',items:['flour','egg','milk','butter']},{do:'stir',say:'Stir, stir, stir!'},
  {do:'flip',say:'Tap the pancake to flip it!'},
  {do:'deco',say:'Make it yummy!',items:['strawberry','blueberry','banana','cream','heart']},{do:'feed'}]},
 soup:{t:'Soup',mix:'#f58b4a',pot:1,steps:[
  {do:'add',say:'Put the veggies in the pot!',items:['tomato','carrot','potato','corn']},{do:'stir',say:'Stir, stir, stir!'},
  {do:'cook',say:'Tap the pot to cook!'},
  {do:'deco',say:'Add something on top!',items:['pasta','crouton','basil','cream','heart']},{do:'feed'}]},
 cupcake:{t:'Cupcake',mix:'#fbe3a4',steps:[
  {do:'add',say:'Put everything in the bowl!',items:['flour','sugar','egg','butter']},{do:'stir',say:'Stir, stir, stir!'},
  {do:'cook',say:'Tap the oven to bake!'},{do:'frost',say:'Pick a frosting!',items:['pink','choco','blue']},
  {do:'deco',say:'Make it pretty!',items:['cherry','sprinkles','star','strawberry','candy']},{do:'feed'}]}
};
const FROST={pink:'#f79ac0',choco:'#8a5636',blue:'#7cc4ee'};
const SAMPLE={
 pizza:{sauce:1,cheese:1,baked:1,tops:[['pepperoni',140,140],['olive',250,130],['pepper',200,205],['mushroom',130,245],['pepperoni',265,245]]},
 pancakes:{tops:[['strawberry',160,160],['blueberry',245,165],['cream',200,235]]},
 soup:{tops:[['pasta',150,160],['basil',250,170],['crouton',195,250]]},
 cupcake:{frost:'#f79ac0',tops:[['cherry',200,40],['sprinkles',160,150],['sprinkles',245,175]]}};
for(const k in SAMPLE)SAMPLE[k].tops=SAMPLE[k].tops.map(([k,x,y])=>({k,x,y,r:0}));

/* ---------- sound ---------- */
let soundOn=store.get('sound',true), ac;
function tone(f,t=0,d=.14,type='sine',v=.18){
 if(!soundOn)return;
 try{ac??=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
 const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);
 g.gain.setValueAtTime(0.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.015);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d+.02)}catch{}
}
const sfx={plop(){tone(520);tone(320,.06)},stir(){tone(210+Math.random()*60,0,.09,'triangle',.1)},good(){[523,659,784].forEach((f,i)=>tone(f,i*.1,.2))},
 ding(){tone(1318,0,.7);tone(1760,.12,.7)},bite(){tone(170,0,.09,'square',.07);tone(140,.14,.09,'square',.07)},win(){[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.28))}};
function speak(t){
 if(!soundOn||!('speechSynthesis' in window))return;
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;u.pitch=1.2;speechSynthesis.speak(u)}catch{}
}
const tell=t=>{say.textContent=t;speak(t)};
function drawSound(){
 $('#sound').setAttribute('aria-pressed',soundOn);
 $('#sound').innerHTML=`<svg viewBox="0 0 48 48"><path d="M6 18h9l12-10v32L15 30H6z" fill="currentColor"/><path d="${soundOn?'M33 17q6 7 0 14M38 11q11 13 0 26':'M33 18l11 12M44 18 33 30'}" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`;
}
$('#sound').onclick=()=>{soundOn=!soundOn;store.set('sound',soundOn);drawSound();if(soundOn)speak(say.textContent);else window.speechSynthesis?.cancel()};

/* ---------- state ---------- */
let R,name,idx,step,S,stage,shelf,run=0,busy=false,hintT;
const later=(f,ms)=>{const r=run;setTimeout(()=>{if(r===run)f()},ms)};
function hintSoon(){clearTimeout(hintT);hintT=setTimeout(()=>{const n=[...document.querySelectorAll('.item:not(.used)')].slice(0,1)[0];if(n&&!busy){n.classList.remove('hint');void n.offsetWidth;n.classList.add('hint')}hintSoon()},6000)}

function home(){
 run++;busy=false;clearTimeout(hintT);$('#home').hidden=true;tell('What shall we cook?');
 const done=store.get('stars',{});
 main.className='';main.innerHTML='<div class="menu">'+Object.keys(RECIPES).map(k=>`<button class="card" data-k="${k}"><svg class="pic" viewBox="0 0 400 400" aria-hidden="true">${dish(k,SAMPLE[k])}</svg>${RECIPES[k].t}${done[k]?`<svg class="star" viewBox="0 0 100 100" role="img" aria-label="Cooked before">${ICON.star[1]}</svg>`:''}</button>`).join('')+'</div>';
 main.querySelectorAll('.card').forEach(b=>b.onclick=()=>{sfx.good();start(b.dataset.k)});
}
$('#home').onclick=home;

function start(k){
 run++;name=k;R=RECIPES[k];idx=-1;S={inBowl:[],tops:[],angle:0,mixed:0,bites:0,baked:k==='cupcake'?false:0};
 $('#home').hidden=false;main.className='play';
 main.innerHTML='<div class="stagewrap"><svg id="stage" viewBox="0 0 400 400" tabindex="0" role="button" aria-label="Kitchen"></svg></div><div class="shelf"></div>';
 stage=$('#stage');shelf=$('.shelf');stage.onpointerdown=down;stage.onpointermove=move;stage.onpointerup=up;stage.onpointercancel=()=>{ptr=null;if(step.do==='feed'){S.fx=200;S.fy=318;draw()}};
 stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tapStage()}};
 next();
}
function next(){
 busy=false;step=R.steps[++idx];S.tops.forEach(t=>t.fresh=0);
 shelf.innerHTML=(step.items||[]).map(k=>`<button class="item" data-k="${k}">${icon(k)}${ICON[k][0]}</button>`).join('')+(step.do==='deco'?'<button class="item go" id="ok" hidden><svg viewBox="0 0 100 100"><path d="M20 54l20 20 40-46" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>Done!</button>':'');
 shelf.querySelectorAll('[data-k]').forEach(dragItem);
 const ok=$('#ok');if(ok)ok.onclick=()=>{if(!busy)win()};
 if(step.do==='feed'){S.fx=200;S.fy=318;S.mood='open';tell(`Feed the hungry ${FRIEND[name].n}!`)}else tell(step.say);
 if(step.do==='flip'){S.flips=0}
 draw();hintSoon();
}
function win(){if(busy)return;busy=true;sfx.good();later(next,650)}

/* ---------- drawing ---------- */
const mixCol=()=>`<circle cx="200" cy="200" r="148" fill="${R.mix}" opacity="${S.mixed}"/>`;
function draw(){
 const d=step.do;let h='';
 if(d==='add'||d==='stir'){
  const sc=.95-.75*S.mixed, a=S.angle*180/Math.PI;
  h=(R.pot?c(200,200,148,'#8fd0ee',''):'')+mixCol()+S.inBowl.map((k,i)=>{const t=i*2*Math.PI/S.inBowl.length+S.angle*.7,r=68*(1-S.mixed*.2);return S.mixed>.97?'':put(k,200+r*Math.cos(t),200+r*Math.sin(t),sc,0,i===S.inBowl.length-1&&S.fresh?'pop':'')}).join('');
  if(d==='stir'){
   const x=200+88*Math.cos(S.angle),y=200+88*Math.sin(S.angle);
   h+=`<path d="M${200+112*Math.cos(S.angle-.4)} ${200+112*Math.sin(S.angle-.4)}A112 112 0 0 0 ${200+112*Math.cos(S.angle-1.6)} ${200+112*Math.sin(S.angle-1.6)}" fill="none" stroke="#fff" opacity=".6" stroke-width="9" stroke-linecap="round"/>`+
   `<path d="M${x} ${y}L${x+105} ${y-150}" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M${x} ${y}L${x+105} ${y-150}" stroke="#d79a5b" stroke-width="18" stroke-linecap="round"/>`+el(x,y,34,28,'#d79a5b')+
   `<rect x="60" y="384" width="280" height="22" rx="11" fill="#fffaf0" ${O}/><rect x="64" y="388" width="${Math.max(14,272*S.mixed)}" height="14" rx="7" fill="#3f9a55"/>`;
  }
  h=bowl(R.pot,h);
 }else if(d==='cook'){
  if(name==='soup'){
   h=(S.cooking?`<circle class="glow" cx="200" cy="200" r="197" fill="#ff9a3c"/>`:'')+bowl(1,c(200,200,148,R.mix,'')+(S.cooking?[[140,150,18],[240,130,24],[270,230,16],[180,250,26],[120,220,14],[205,190,18]].map((b,i)=>`<circle class="bub" style="animation-delay:${i*.2}s" cx="${b[0]}" cy="${b[1]}" r="${b[2]}" fill="#ffc08c" ${O}/>`).join(''):''));
  }else h=oven(name,S.cooking)+dish(name,S)+'</g>';
  if(!S.cooking&&!busy)h=`<g class="tapme">${h}</g>`;
 }else if(d==='flip'){
  h=el(200,226,180,166,'#8a5a30','opacity=".35"')+p('M176 340h48v120h-48z','#5a3532')+c(200,196,174,'#4b5359')+c(200,196,146,'#343b40','')+
  `<g class="${S.flying?'pop':'tapme'}">${c(200,196,112,['#fbe3a4','#e8ae5c','#e0a04c'][S.flips])}${c(200,196,88,['#fdeeba','#f3c47c','#eeb566'][S.flips],'')}</g>`;
 }else if(d==='feed'){
  const bites=[[330,120],[70,150],[200,60]].slice(0,S.bites).map(b=>`<circle cx="${b[0]}" cy="${b[1]}" r="105" fill="#000"/>`).join('');
  h=friend(name,S.mood);
  if(S.mood!=='happy'||S.bites<4)h+=S.bites>3?'':`<mask id="bm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="440" height="440"><rect x="-20" y="-20" width="440" height="440" fill="#fff"/>${bites}</mask><g class="raw" transform="translate(${S.fx} ${S.fy}) scale(.4) translate(-200 -200)">${vessel(name)}<g mask="url(#bm)">${dish(name,S)}</g></g>`;
  if(S.mood==='happy')h+=Array.from({length:22},(_,i)=>`<rect class="fall" style="animation-delay:-${(i*.37)%2.6}s" x="${(i*83)%400}" y="0" width="14" height="20" rx="4" fill="${['#e8503a','#ffd05a','#3f9a55','#4d9be0','#f2688f'][i%5]}"/>`).join('');
 }else h=dish(name,S);
 stage.innerHTML=h;
}

/* ---------- using ingredients ---------- */
const AREA={pizza:[200,200,118,118],pancakes:[200,194,95,95],soup:[200,200,110,110],cupcake:[200,155,72,82]};
function use(k,at){
 if(busy)return;hintSoon();sfx.plop();const d=step.do,b=shelf.querySelector(`[data-k="${k}"]`);
 if(d==='deco'){
  const [cx,cy,rx,ry]=AREA[name];let x,y;
  if(at){let u=(at.x-cx)/rx,v=(at.y-cy)/ry,m=Math.hypot(u,v);if(m>1){u/=m;v/=m}x=cx+u*rx;y=cy+v*ry}
  else{let best=-1;for(let i=0;i<14;i++){const t=Math.random()*6.283,r=Math.sqrt(Math.random()),X=cx+rx*r*Math.cos(t),Y=cy+ry*r*Math.sin(t),q=Math.min(999,...S.tops.map(o=>Math.hypot(o.x-X,o.y-Y)));if(q>best){best=q;x=X;y=Y}}}
  S.tops.forEach(t=>t.fresh=0);S.tops.push({k,x,y,r:Math.random()*50-25,fresh:1});if(S.tops.length>30)S.tops.shift();
  S.last=k;$('#ok').hidden=false;speak(ICON[k][0]);draw();return;
 }
 if(d==='frost'){S.frost=FROST[k];speak(ICON[k][0]);draw();win();return}
 if(b.classList.contains('used'))return;
 if(d==='top'){if(k==='cheese'&&!S.sauce){speak('Sauce first!');const s=shelf.querySelector('[data-k=sauce]');s.classList.remove('hint');void s.offsetWidth;s.classList.add('hint');return}S[k]=1}
 else{S.inBowl.push(k);S.fresh=1}
 speak(ICON[k][0]);b.classList.add('used');draw();S.fresh=0;
 if(!shelf.querySelector('.item:not(.used)'))win();
}
function dragItem(b){
 let g,x0,y0,id=null;
 const pos=e=>{g.style.transform=`translate(${e.clientX}px,${e.clientY}px)`};
 const end=()=>{g?.remove();g=null;id=null};
 b.onpointerdown=e=>{if(busy||id!==null||b.classList.contains('used'))return;id=e.pointerId;b.setPointerCapture(id);x0=e.clientX;y0=e.clientY;g=document.createElement('div');g.className='ghost';g.innerHTML=icon(b.dataset.k);document.body.append(g);pos(e)};
 b.onpointermove=e=>{if(e.pointerId===id)pos(e)};
 b.onpointercancel=end;
 b.onpointerup=e=>{if(e.pointerId!==id)return;end();
  if(Math.hypot(e.clientX-x0,e.clientY-y0)<16)return use(b.dataset.k);
  const q=toSvg(e);if(q.x>-10&&q.x<410&&q.y>-10&&q.y<410)use(b.dataset.k,q)};
 b.onclick=e=>{if(e.detail===0)use(b.dataset.k)}; // keyboard and switch access
}

/* ---------- touching the stage ---------- */
let ptr=null;
const toSvg=e=>{const m=stage.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)};
function down(e){if(ptr)return;const q=toSvg(e);try{stage.setPointerCapture(e.pointerId)}catch{}ptr={id:e.pointerId,x:q.x,y:q.y,sx:q.x,sy:q.y,a:Math.atan2(q.y-200,q.x-200),far:0,snd:0}}
function move(e){
 if(!ptr||e.pointerId!==ptr.id||busy)return;const q=toSvg(e);ptr.far=Math.max(ptr.far,Math.hypot(q.x-ptr.sx,q.y-ptr.sy));
 if(step.do==='stir'){
  const a=Math.atan2(q.y-200,q.x-200);let d=a-ptr.a;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;ptr.a=a;S.angle=a;
  stir(Math.min(Math.abs(d),.6)/20);ptr.snd+=Math.abs(d);if(ptr.snd>1.4){ptr.snd=0;sfx.stir()}
 }else if(step.do==='feed'){S.fx=q.x;S.fy=q.y;draw()}
}
function up(e){
 if(!ptr||e.pointerId!==ptr.id)return;const q=toSvg(e),tap=ptr.far<14;ptr=null;if(busy)return;
 if(tap)return tapStage(q);
 if(step.do==='feed'){if(Math.hypot(q.x-200,q.y-180)<115)bite();else{S.fx=200;S.fy=318;draw()}}
}
function stir(n){if(busy)return;S.mixed=Math.min(1,S.mixed+n);draw();if(S.mixed>=1)win()}
function tapStage(q){
 if(busy)return;const d=step.do;hintSoon();
 if(d==='stir'){S.angle+=.8;sfx.stir();stir(.1)}
 else if(d==='deco'&&S.last)use(S.last,q);
 else if(d==='cook')cook();
 else if(d==='flip')flip();
 else if(d==='feed')bite();
}
function cook(){
 busy=true;S.cooking=1;tell('Cooking!');draw();
 for(let i=0;i<6;i++)later(sfx.stir,i*500);
 later(()=>{S.cooking=0;S.baked=1;sfx.ding();tell('Ding! It is ready!');draw();later(next,1800)},3300);
}
function flip(){
 busy=true;S.flips++;S.flying=1;sfx.plop();draw();S.flying=0;
 later(()=>{busy=false;if(S.flips>=2){sfx.ding();tell('Perfect pancakes!');busy=true;later(next,1500)}else{tell('One more flip!');draw()}},800);
}
function bite(){
 busy=true;S.fx=200;S.fy=318;S.bites++;S.mood='chew';sfx.bite();speak(['Yum!','Mmm!','Tasty!','All gone!'][S.bites-1]);draw();
 later(()=>{if(S.bites<4){S.mood='open';busy=false;draw();return}
  S.mood='happy';const s=store.get('stars',{});s[name]=1;store.set('stars',s);sfx.win();tell('Yummy! You are a great cook!');draw();clearTimeout(hintT);
  shelf.innerHTML='<button class="big" id="again">Cook again</button><button class="big" id="other">New food</button>';
  $('#again').onclick=()=>start(name);$('#other').onclick=home;
 },1250);
}
addEventListener('contextmenu',e=>e.preventDefault());
drawSound();home();
