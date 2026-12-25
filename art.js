'use strict';
/* All pictures. Icons are drawn in a 100x100 box, scenes in 400x400. */
const INK='#4a2c2a', O=`stroke="${INK}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${O} ${x}/>`;
const c=(x,y,r,f,s=O)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`;
const el=(x,y,a,b,f,s=O)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s}/>`;
const bottle=(f,cap)=>p('M36 32V14h28v18l10 16v40H26V48z',f)+p('M36 8h28v12H36z',cap);
const STAR='M50 10l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z';
const berry=p('M50 26c30-8 36 16 26 36C68 78 56 88 50 88S32 78 24 62C14 42 20 18 50 26z','#e8443c')+p('M50 30 30 20l14-4 6-10 6 10 14 4z','#58ad5b')+[[38,46],[58,42],[48,60],[64,58],[52,75]].map(a=>c(a[0],a[1],2.6,'#ffe08a','')).join('');
const ICON={
 flour:['Flour',p('M24 26h52l6 62H18z','#f3e3c3')+p('M22 14h56l-4 14H26z','#fffaf0')+p('M50 74V44M50 56l-12-9M50 56l12-9M50 68l-12-9M50 68l12-9','none')],
 water:['Water',p('M22 18h52l-6 70H28z','#e9f8fd')+p('M25 42h47l-4 46H28z','#69c1ea')+p('M74 30c20 0 18 36-4 34','none')],
 oil:['Oil',bottle('#f2c838','#5b9c4a')+c(50,66,11,'#7da544')],
 egg:['Egg',p('M50 10c20 0 32 30 32 48a32 32 0 0 1-64 0c0-18 12-48 32-48z','#fbe4cd')+el(38,42,6,11,'#fff','opacity=".8"')],
 milk:['Milk',p('M26 34 38 12h24l12 22v54H26z','#fff')+p('M26 52h48v22H26z','#5aa6e0')+p('M26 34h48','none')],
 butter:['Butter',p('M12 46 34 30h54v30L68 78H12z','#ffdc62')+p('M12 46h56v32M68 46l20-16','none')],
 sugar:['Sugar',p('M20 34h60v46q0 8-8 8H28q-8 0-8-8z','#fff')+p('M16 20h68v14H16z','#f27fa5')+c(40,60,4,'#f6b8cd','')+c(58,54,4,'#f6b8cd','')+c(54,72,4,'#f6b8cd','')],
 tomato:['Tomato',el(50,56,38,33,'#e8443c')+p('M50 28 30 32l12-12 8-10 8 10 12 12z','#58ad5b')],
 carrot:['Carrot',p('M30 38c10-16 32-16 40 0L52 92q-3 4-6 0z','#f58a33')+p('M50 28C36 24 34 12 38 8c8 2 12 8 12 14 0-8 6-14 12-14 4 8-2 18-12 20z','#58ad5b')+p('M36 52h14M52 66h10','none')],
 potato:['Potato',p('M20 60c-6-26 18-42 40-38s34 26 24 44-56 24-64-6z','#d9a566')+c(42,46,3,INK,'')+c(62,58,3,INK,'')+c(44,68,3,INK,'')],
 corn:['Corn',p('M50 8c20 10 22 50 0 80C28 58 30 18 50 8z','#ffd34d')+p('M41 24v44M50 18v56M59 24v44','none','opacity=".35"')+p('M50 92C22 88 20 58 24 44c14 8 24 26 26 48 2-22 12-40 26-48 4 14 2 44-26 48z','#58ad5b')],
 sauce:['Sauce',p('M24 30h52v50q0 8-8 8H32q-8 0-8-8z','#df4030')+p('M20 14h60v16H20z','#fff')+c(50,60,13,'#ff8a6b')],
 cheese:['Cheese',p('M8 52 62 20q28 8 30 32v30H8z','#ffcc47')+p('M8 52h84','none')+c(34,67,7,'#e9a92c')+c(66,64,5,'#e9a92c')],
 pepperoni:['Salami',c(50,50,38,'#d8442f')+c(38,40,4,'#f59a85','')+c(60,38,4,'#f59a85','')+c(64,60,4,'#f59a85','')+c(42,64,4,'#f59a85','')],
 mushroom:['Mushroom',p('M38 52h24l4 32q-16 8-32 0z','#fff3df')+p('M10 54C10 8 90 8 90 54q-40 12-80 0z','#c99a74')],
 olive:['Olive',c(50,50,32,'#5d6b3a')+c(50,50,12,'#e0493a')],
 pepper:['Pepper',`<circle cx="50" cy="50" r="30" fill="none" stroke="${INK}" stroke-width="20"/><circle cx="50" cy="50" r="30" fill="none" stroke="#5fb84f" stroke-width="12"/>`+p('M50 26v14M30 62l12-7M70 62l-12-7','none')],
 pineapple:['Pineapple',p('M24 22q26-14 52 0L62 82q-12 6-24 0z','#ffd84a')+p('M38 24l6 54M62 24l-6 54','none','opacity=".3"')],
 basil:['Leaf',p('M12 78C10 30 44 14 88 14c2 44-20 78-76 64z','#4fa856')+p('M14 80 66 36','none')],
 strawberry:['Strawberry',berry],
 blueberry:['Blueberry',c(50,52,34,'#4d6fc4')+p('M50 34l5 9 10 1-7 7 2 10-10-5-10 5 2-10-7-7 10-1z','#2f4a94')],
 banana:['Banana',c(50,50,36,'#fff0a8')+c(50,42,3,INK,'')+c(43,55,3,INK,'')+c(57,55,3,INK,'')],
 cream:['Cream',p('M14 78c-8-18 8-24 14-24-4-14 8-20 14-20 0-14 8-18 14-24 0 14 10 14 6 26 12 0 14 14 8 20 16 0 20 14 14 22q-36 14-70 0z','#fff')],
 heart:['Heart',p('M50 86C0 52 14 16 36 18q10 1 14 13 4-12 14-13c22-2 36 34-14 68z','#f2688f')],
 cherry:['Cherry',p('M50 46Q52 20 74 10','none')+c(50,64,26,'#d92f45')+el(41,55,5,8,'#ff9cab','')],
 star:['Star',p(STAR,'#ffd34d')],
 sprinkles:['Sprinkles',[[20,30,'#e8443c',30],[55,18,'#4d9be0',-40],[74,46,'#ffc93a',15],[40,52,'#5fb84f',70],[22,74,'#f2688f',-20],[62,76,'#9a6ad0',40]].map(a=>`<rect x="${a[0]-13}" y="${a[1]-5}" width="26" height="11" rx="5.5" fill="${a[2]}" stroke="${INK}" stroke-width="3" transform="rotate(${a[3]} ${a[0]} ${a[1]})"/>`).join('')],
 candy:['Candy',p('M30 50 8 32v36zM70 50l22-18v36z','#6cc6dd')+c(50,50,24,'#f2688f')+p('M38 36q18 12 8 36M56 28q14 18 4 44','none')],
 crouton:['Bread',p('M20 30 58 18l24 22-6 38-38 8-22-20z','#e2a856')+p('M20 30l24 18 38-8M44 48l-6 38','none')],
 pasta:['Pasta',p(STAR,'#ffe39a')+c(50,52,8,'#eab94e')],
 pink:['Pink',swirl('#f79ac0')], choco:['Chocolate',swirl('#8a5636')], blue:['Blue',swirl('#7cc4ee')]
};
function swirl(f){return p('M14 84c-10-16 4-26 12-26-4-14 8-20 14-20 0-14 6-18 12-28 2 14 12 16 8 28 12 0 14 14 10 20 14 0 22 14 14 26q-36 10-70 0z',f)}
const icon=k=>`<svg viewBox="0 0 100 100" aria-hidden="true">${ICON[k][1]}</svg>`;
const put=(k,x,y,s,r=0,cls='')=>`<g class="raw" transform="translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-50 -50)"><g${cls?` class="${cls}" style="transform-origin:50px 50px"`:''}>${ICON[k][1]}</g></g>`;

/* Finished (or part finished) dish. tops: [{k,x,y,r}] */
function dish(name,s={}){
 const plate=el(200,215,185,172,'#c98a4b','opacity=".35"')+c(200,200,182,'#fff')+c(200,200,150,'#eef5f6',`stroke="${INK}" stroke-width="2" opacity=".7"`);
 let a='';
 if(name==='pizza'){
  a=el(200,214,178,172,'#8a5a30','opacity=".35"')+c(200,200,170,s.baked?'#dd9a48':'#f5e2b8');
  if(s.sauce)a+=c(200,200,140,'#df4b33','');
  if(s.cheese)a+=`<path d="M200 68c30-12 50 14 76 24s52 44 48 76 14 58-10 84-44 60-78 60-62 26-94 6-62-26-70-66-22-58-2-90 28-58 60-66 42-18 70-28z" fill="${s.baked?'#ffc64a':'#ffe08a'}" stroke="#e3a236" stroke-width="3"/>`;
 }else if(name==='pancakes'){
  a=plate+c(204,212,140,'#c67f38')+c(196,204,138,'#d8924a')+c(200,194,136,'#edb163')+c(200,194,112,'#f6c67e','');
  if(s.syrup)a+=`<path d="M130 130q70-50 140 6 40 50 8 100-14 60-34 12-24-10-34 24-16 50-30-6-56 20-66-40-16-60 16-96z" fill="#a8561f" opacity=".85"/>`;
 }else if(name==='soup'){
  a=el(200,218,182,172,'#8a5a30','opacity=".35"')+c(200,200,176,'#4d9be0')+c(200,200,148,'#f58b4a')+`<path d="M110 190q40-60 90-44M220 280q50 0 66-50" fill="none" stroke="#ffc08c" stroke-width="10" stroke-linecap="round"/>`;
 }else{
  a=el(200,372,110,14,'#8a5a30','opacity=".35"')+p('M92 232h216l-32 134q-76 14-152 0z','#e8503a')+p('M130 236l14 130M172 236l6 136M228 236l-6 136M270 236l-14 130','none','opacity=".45"')+p('M84 236c-6-60 44-96 116-96s122 36 116 96q-116 24-232 0z',s.baked===false?'#fbe9b7':'#e0a45a');
  if(s.frost)a+=`<g class="raw" transform="translate(62 2) scale(2.76)">${swirl(s.frost).replace('stroke-width="4"','stroke-width="1.5"')}</g>`;
 }
 return a+(s.tops||[]).map((t,i)=>put(t.k,t.x,t.y,name==='cupcake'?.5:.62,t.r,t.fresh?'pop':'')).join('');
}
/* What stays behind as the food is eaten */
const vessel=name=>name==='soup'?c(200,200,176,'#4d9be0')+c(200,200,148,'#dff0f7'):name==='pancakes'?c(200,200,182,'#fff')+c(200,200,150,'#eef5f6',`stroke="${INK}" stroke-width="2"`):'';
/* A bowl or pot seen from above */
function bowl(pot,inside){
 return el(200,222,184,172,'#8a5a30','opacity=".35"')+(pot?p('M4 168h50v64H4zM346 168h50v64h-50z','#c7402e'):'')+c(200,200,176,pot?'#e8503a':'#fff')+(pot?'':c(200,200,163,'#4d9be0',''))+c(200,200,150,pot?'#8d9aa3':'#dff0f7')+inside;
}
function oven(door,on){
 return `<rect x="30" y="16" width="340" height="368" rx="28" fill="#f7efe0" ${O}/><rect x="30" y="16" width="340" height="66" rx="24" fill="#e8503a" ${O}/>`+[90,310].map(x=>c(x,49,17,'#fff')+p(`M${x} 49v-12`,'none')).join('')+
 `<rect x="150" y="32" width="100" height="34" rx="10" fill="${on?'#ffd05a':'#5a3532'}" ${O}/><rect x="58" y="104" width="284" height="250" rx="22" fill="#fffaf0" ${O}/><rect x="112" y="116" width="176" height="14" rx="7" fill="#b9c4c9" ${O}/><rect x="80" y="146" width="240" height="186" rx="16" fill="${on?'#ff9a3c':'#5a3532'}" ${O} />`+
 (on?`<rect class="glow" x="84" y="150" width="232" height="178" rx="13" fill="#ffd05a"/>`:'')+`<path d="M82 306h236" stroke="#d9d3c8" stroke-width="7"/><g class="raw" transform="translate(120 ${door==='pizza'?232:150}) scale(.4 ${door==='pizza'?.2:.4})">`;
}
const FRIEND={
 pizza:{n:'cat',f:'#f3a04b',l:'#ffe3bd',e:p('M96 112 88 22l76 44zM304 112l8-90-76 44z','#f3a04b')+p('M108 88l-3-38 34 20zM292 88l3-38-34 20z','#ffb7bd'),x:`<path d="M60 150l50 6M58 184l52-6M340 150l-50 6M342 184l-52-6" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`},
 pancakes:{n:'bear',f:'#b57a4c',l:'#f2d3aa',e:c(108,64,36,'#b57a4c')+c(292,64,36,'#b57a4c')+c(108,64,17,'#f2b9a0','')+c(292,64,17,'#f2b9a0',''),x:''},
 soup:{n:'bunny',f:'#f4f0ea',l:'#fff',e:el(152,54,24,50,'#f4f0ea')+el(248,54,24,50,'#f4f0ea')+el(152,56,10,34,'#ffb7bd','')+el(248,56,10,34,'#ffb7bd',''),x:''},
 cupcake:{n:'mouse',f:'#a9b3c4',l:'#e6ebf3',e:c(92,72,52,'#a9b3c4')+c(308,72,52,'#a9b3c4')+c(92,72,31,'#ffb7bd','')+c(308,72,31,'#ffb7bd',''),x:''}
};
function friend(name,mood){ // mood: open, chew, happy
 const F=FRIEND[name];
 const eye=x=>mood==='happy'||mood==='chew'?`<path d="M${x-14} 126q14-18 28 0" fill="none" ${O} stroke-width="6"/>`:c(x,122,13,INK,'')+c(x+4,117,4.5,'#fff','');
 const mouth=mood==='open'?p('M160 176q40-10 80 0 2 52-40 52t-40-52z','#8f2f35')+el(200,212,22,12,'#f2858c',''):mood==='chew'?`<g class="chew">${el(200,190,26,16,'#8f2f35')}</g>`:p('M160 176q40 50 80 0z','#8f2f35');
 return `<g${mood==='happy'?' class="hop"':''}>${F.e}${el(200,142,126,108,F.f)}${el(200,184,72,52,F.l,'')}${c(118,166,16,'#ff9d94','opacity=".6"')}${c(282,166,16,'#ff9d94','opacity=".6"')}${eye(148)}${eye(252)}${F.x}${p('M186 146h28l-14 15z',INK)}${mouth}</g>`;
}
