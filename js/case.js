/* ===== СТОРІНКА ПРОЄКТУ (макет Desktop - 13) =====
   Ліворуч шкала з розділами, посередині колонка екранів 415×251 з проміжком 14, праворуч опис. */
const FISH=.035;       // риб'яче око під час скролу: 0 = вимкнути, .035 = ледь помітно, .1 = сильно
const CASE_BLUR=11;
const FISH_ROW=.07;    // телефон: риб'яче око стрічки (постійне), 0 = вимкнути    // розмиття країв, px (на головній 24)
const SHOT=[415,251,14],AR_OLD=415/251,AR_DESK=2000/1149,TICKS=57;let SHOT_AR=AR_OLD;
/* комп'ютер: скриншоти іншого формату (широкі меню) отримують свою рамку — ширина та сама, висота за пропорцією картинки */
const SHOT_ARS={'img/vetlyx-cover.jpg':1.5,'img/finmap-cover.jpg':1.5,'img/jorg-cover.jpg':1.5,'img/nexus-cover.jpg':1.5,'img/jorg-06.jpg':1710/622,'img/jorg-14.jpg':1710/497,'img/jorg-15.jpg':1710/622,'img/jorg-16.jpg':1710/622};let slotH=[],slotTop=[];const arOf=k=>mob?SHOT_AR:SHOT_ARS[slots[k]]||SHOT_AR;   // комп'ютер: рамка у форматі скриншотів 2000×1149 (ширша, висота та сама)
const DIM=1;           // наскільки видно сусідні картки, поки читаєш текст до активної (1 = не приглушувати)
/* розділи-чернетки для проєктів, яких ще немає в cases.js */
const SECTIONS=[['ЗАДАЧА',2],['ДО І ПІСЛЯ',2],['ПРОЦЕС',3],['ЕКРАНИ',2],['ДЕТАЛІ',2],['УСІ СТОРІНКИ',3],['РЕЗУЛЬТАТ',1]];

/* тимчасові екрани: ті самі малюнки, скадровані по-різному */
const SIDES={vetlix:[[-518,340],[555,340]],finmap:[[-550,300],[550,300]],jorg:[[-470,300],[470,300]],'tasty-bakery':[[-355,380],[357,380]],nexus:[[-640,300],[640,300]]},MAINS={vetlix:[620,388],finmap:[540,372],jorg:[420,420],'tasty-bakery':[232,470],nexus:[720,360]},FLOWS={vetlix:1400,finmap:1460,jorg:1240,'tasty-bakery':960,nexus:1640};
function drafts(p){const [mw,mh]=MAINS[p.id],[l,r]=SIDES[p.id],v=(x,y,h)=>[x,y,h*SHOT_AR,h],hm=Math.max(mh*1.16,mw*1.12/SHOT_AR),M=v(0,0,hm),L=v(l[0],0,l[1]*1.16),R=v(r[0],0,r[1]*1.16),A=v(0,0,FLOWS[p.id]/SHOT_AR),soft='#ececea',ink='#1b1b1b',s=(view,o={})=>src(p,{view,part:'main',...(o.wire?{bg:'#f1f1ef'}:{}),...o});
 return [[s(M),s(A,{part:'all'})],[s(M,{wire:1}),s(M)],[s(L,{wire:1,part:'side'}),s(A,{wire:1,part:'all'}),s(R,{wire:1,part:'side'})],[s(L,{part:'side'}),s(R,{part:'side'})],[s(v(-mw*.2,-mh*.22,hm*.5)),s(v(mw*.18,mh*.16,hm*.5))],[s(M,{bg:soft}),s(L,{part:'side',bg:ink}),s(R,{part:'side',bg:soft})],[s(M)]]}

let csX=0,cs=0,csV=0,cA=0,caseI=-1,slots=[],starts=[],total=1,strip=null,shotTex=[],LAY={x:0,w:1,h:1,g:14,k:1},actSec=-1,steps=[],stepOf=[],actStep=-1,txts=[],figs=[],tops=[],dimA=[];
function caseLayout(){SHOT_AR=mob?AR_OLD:AR_DESK;if(caseI>=0&&$('#case')._mob!=null&&$('#case')._mob!=mob){fillCase(caseI);return}const k=cl(Math.min(V/1440,H/829*1.2),.68,1.6);const cm0=Math.round(cl(V*.026,22,48)),cmx=cm0+20,cm=cm0+28,cp=Math.round(56*k),cw=V-2*cmx,iw=Math.round(Math.min((cw*.5-cp)*SHOT_AR/AR_OLD,(H-2*cm-2*cp)*SHOT_AR*1.15));
 LAY=mob?{k:1,x:32,w:V-64,h:(V-64)/SHOT_AR,g:10,top:64,hero:0,cm:10}:{k,x:V-cmx-cp-iw,w:iw,h:iw/SHOT_AR,g:Math.round(16*k),top:cm+cp,hero:0,cm,cmx,cp};
 const s=root.style;for(const [n,v] of mob?[['--cx',LAY.x],['--cw',LAY.w],['--ch',LAY.h],['--cg',LAY.g],['--ct',LAY.top],['--tx',760*k],['--tw',Math.min(Math.max(440*k,360),V-760*k-22)],['--rh',293*k]]:[['--cx',LAY.x],['--cw',LAY.w],['--ch',LAY.h],['--cg',LAY.g],['--ct',LAY.top],['--cm',LAY.cm],['--cmx',LAY.cmx],['--cp',LAY.cp],['--tx',LAY.cmx+LAY.cp-16],['--tw',Math.max(300,Math.min(460*k,LAY.x-LAY.cmx-LAY.cp-90*k))],['--sx',LAY.x-205*k],['--rh',Math.min(293*k,H-2*LAY.cm-2*LAY.cp)]])s.setProperty(n,v+'px');
 slotH=slots.map((_,k)=>LAY.w/arOf(k));slotTop=[];let acc=0;slotH.forEach((h,k)=>{slotTop[k]=acc;acc+=h+LAY.g});total=LAY.hero+LAY.top*2+acc-LAY.g;caseMeasure()}
/* телефон: текст стоїть під своєю карткою, тому місця карток міряємо; комп'ютер: довгий текст піднімається вище, короткий стоїть як у макеті */
function caseMeasure(){ev('measure');if(!figs.length)return;if(mob){MS.base=null;tops=figs.map(f=>f.offsetTop);total=$('#case').scrollHeight;return}tops=[];const t=$('#case .ttl'),a=t?t.offsetTop+t.offsetHeight+64:52,sc=$('#case .secs'),b=LAY.cm?LAY.cm+LAY.cp-22+(sc?sc.offsetHeight:20)+28:64;txts.forEach(e=>{const h=e.offsetHeight,y=a;e.style.top=y+'px';e._o=Math.max(0,h+y+b-H)});actStep=-1}
const slotY=i=>mob&&tops[i]!=null?tops[i]:LAY.hero+LAY.top+(slotTop[i]??i*(LAY.h+LAY.g));
/* куди летить картка з головної */
function caseRect(){if(mob&&figs[0]){const r=mobRects()[0];return{x:r.left,w:r.width,h:r.height,y:Math.max(-r.height-40,r.top)}}const h=slotH[0]||LAY.h;return{x:LAY.x,w:LAY.w,h,y:Math.max(-h-40,slotY(0)-cs)}}

const ARW=d=>`<svg viewBox="0 0 17 16" width="18" height="17" fill="none" stroke="currentColor" stroke-width="1.5"${d<0?' style="transform:scaleX(-1)"':''}><path d="M2 8h13M11 4l4 4-4 4"/></svg>`;
function fillCase(i){ev('fill');const p=PROJECTS[i],n=PROJECTS[(i+1)%N],story=typeof CASES!='undefined'&&CASES[p.id],box=$('#case');caseI=i;slots=[];starts=[];steps=[];stepOf=[];
 const names=[],add=(u,k)=>{slots.push(u);stepOf.push(k)};
 if(story)story.forEach((c,k)=>{if(c.s){names.push(c.s);starts.push(slots.length)}steps.push({at:slots.length,html:`<h2>${c.t}</h2>${c.x}`});c.img.forEach(f=>add(`img/${f}.jpg`,k))});
 else{steps=[{at:0,html:`<p>${p.desc}</p><p class="hint">Тут буде повний опис проєкту: проблема, дослідження, рішення, результат.</p><dl><dt>ПРОЄКТ</dt><dd>${p.name}</dd>${(p.meta||[]).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}<dt>РОЛЬ</dt><dd class="hint">ЩО РОБИЛА ТИ</dd></dl>`}];drafts(p).forEach((a,k)=>{names.push(SECTIONS[k][0]);starts.push(slots.length);a.forEach(u=>add(u,0))})}
 if(p.site&&steps[0])steps[0].html+=`<p class="site"><a href="${p.site}" target="_blank" rel="noopener">Відкрити сайт</a></p>`;
 const fig=k=>`<figure${!mob&&SHOT_ARS[slots[k]]?` style="height:auto;aspect-ratio:${SHOT_ARS[slots[k]]}"`:''}><img alt="${p.name}, екран ${k+1}" ${mob&&glOk?'data-src':'src'}="${slots[k]}"${k?' loading="lazy" decoding="async"':''}></figure>`,art=k=>`<article class="txt" data-s="${k}">${steps[k].html}</article>`;
 root.style.setProperty('--ac',p.accent||'#4885dd');$('#cbg i').style.backgroundImage=`url(${p.cover})`;
 box.innerHTML=`<div id="scale" role="navigation" aria-label="Розділи"><div>${'<i></i>'.repeat(TICKS)}</div>${names.map((t,k)=>`<button data-k="${k}"><span>${t}</span></button>`).join('')}</div>
 <div class="wrap"><h1 class="ttl">${p.name}</h1>${mob?`<div class="sw"><div class="sl">${slots.map((_,k)=>fig(k)).join('')}</div></div><div class="tx">${steps.map((_,j)=>art(j)).join('')}</div>`:story?slots.map((_,k)=>fig(k)+(stepOf[k+1]!=stepOf[k]?art(stepOf[k]):'')).join(''):fig(0)+art(0)+slots.slice(1).map((_,k)=>fig(k+1)).join('')}</div>
 <button id="next"><span>ДАЛІ</span><b>${n.name}</b></button>${mob?'':`<nav class="secs" aria-label="Розділи">${names.map((t,k)=>`<button data-k="${k}"><span>${t}</span></button>`).join('')}</nav>`}${mob?`<nav class="mbar" aria-label="Проєкти"><button data-go="${PROJECTS[(i-1+N)%N].id}" aria-label="Попередній проєкт">${ARW(-1)}</button><a href="#works" aria-label="Закрити"><svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3l10 10M13 3L3 13"/></svg></a><button data-go="${n.id}" aria-label="Наступний проєкт">${ARW(1)}</button></nav>`:''}<div id="chip" aria-hidden="true"></div><div class="ec"><i></i><i></i><i></i><i></i></div><div class="ec"><i></i><i></i><i></i><i></i></div>`;
 txts=[...box.querySelectorAll('.txt')];figs=[...box.querySelectorAll('figure')];dimA=slots.map(()=>1);box.scrollTop=0;cs=csV=0;cA=0;actSec=actStep=-1;box._mob=mob;Object.assign(MS,{fv:0,y:0,ty:0,vy:0,x:0,tx:0,g:null,ay:-1,ax:-1,base:null});caseLayout();document.fonts?.ready.then(()=>{if(caseI==i){caseMeasure();scaleTicks()}});
 $('#next').onclick=()=>location.hash=n.id;box.querySelectorAll('.mbar [data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);
 box.querySelectorAll('#scale button,.secs button').forEach(b=>b.onclick=()=>box.scrollTo({top:secScroll(+b.dataset.k),behavior:calm?'auto':'smooth'}));
 if(glOk){shotTex.forEach(t=>t&&!cachedTex.has(t)&&gl.deleteTexture(t));shotTex=slots.map(u=>shotCache[u]||null);loadShots(i,p)}
 scaleTicks()}
/* текстури екранів: по одній за кадр, щоб не застигав перехід. Картинка розпаковується у фоні (Image.decode), без createImageBitmap: у Safari він може гальмувати головний потік.
   На телефоні все це починається лише після того, як сторінка відкрилась: під час переходу видно картинку-лінзу */
const frame=()=>new Promise(r=>requestAnimationFrame(r));
async function loadShots(i,p){const W=Math.min(1400,Math.max(700,Math.ceil(LAY.w*dpr*1.1)));
 const ok=m=>m&&(m.naturalWidth||m.width);
 if(mob){while(caseI==i&&S.o<.99)await frame();await frame();for(let k=0;k<slots.length;k++){if(caseI!=i||!glOk)return;if(shotTex[k])continue;const m=await pic(slots[k]);if(caseI!=i||!glOk)return;if(ok(m))try{shotTex[k]=toTex(m,k?'#fff':p.bg,SHOT_AR,W);sig=''}catch{root.classList.remove('gl')}await frame()}return}
 /* комп'ютер: усі картинки качаються й розпаковуються одразу й паралельно (поза головним потоком); у WebGL перші два екрани йдуть одразу, решта по одній за кадр ближче до кінця переходу, щоб він не застигав */
 const ms=slots.map(u=>pic(u)),one=async k=>{if(shotTex[k])return;const m=await ms[k];if(caseI!=i||!glOk||!ok(m))return;try{shotTex[k]=toTex(m,k?'#fff':p.bg,arOf(k),W);sig=''}catch{root.classList.remove('gl')}};
 await one(0);await frame();await one(1);while(caseI==i&&S.o<.9)await frame();for(let k=2;k<slots.length;k++){if(caseI!=i||!glOk)return;await frame();await one(k)}}
/* телефон: скрол рахуємо самі, щоб картинки в WebGL і текст рухались в одному кадрі.
   Сторінку й стрічку зсуваємо через transform (без перерахунку макета), палець задає ціль, показ м'яко її наздоганяє,
   швидкість для інерції беремо з останніх 100 мс руху, гальмування як у iOS */
const MS={fv:0,y:0,ty:0,vy:0,x:0,tx:0,g:null,moved:false,t:0,ay:-1,ax:-1,base:null};
const stepW=()=>(figs[0]?figs[0].offsetWidth:LAY.w)+LAY.g,maxSX=()=>Math.max(0,slots.length*stepW()-LAY.g+LAY.x*2-V);
/* опір за краєм, як в iOS: чим далі тягнеш, тим важче */
const band=(x,m,k=.55)=>x<0?-(1-1/(-x*k/H+1))*H:x>m?m+(1-1/((x-m)*k/H+1))*H:x;
function mobMax(){const n=$('#next');return n?Math.max(0,n.offsetTop+n.offsetHeight+104-H):0}
function mobTick(){if(MS.t==0)ev('mob');const box=$('#case'),sl=box.querySelector('.sl'),now=performance.now(),dt=Math.min(.05,(now-(MS.t||now))/1000);MS.t=now;if(!sl)return;
 const maxY=mobMax(),maxX=maxSX(),f=k=>calm?1:1-Math.pow(1-k,dt*60);
 /* вертикаль: під пальцем 1:1; після відпускання інерція; за краєм пружина тягне назад (як «гумовий» край в iOS) */
 if(MS.g&&MS.g.ax=='y')MS.y=MS.ty;else if(!MS.g&&!calm){const n=4,h=dt/n;for(let j=0;j<n;j++){const b=MS.y<0?0:MS.y>maxY?maxY:null;
   if(b==null){MS.y+=MS.vy*h;MS.vy*=Math.exp(-h*2)}else{MS.vy+=(-170*(MS.y-b)-26*MS.vy)*h;MS.y+=MS.vy*h;if(Math.abs(MS.y-b)<.4&&Math.abs(MS.vy)<8){MS.y=b;MS.vy=0}}}
  if(Math.abs(MS.vy)<4&&MS.y>=0&&MS.y<=maxY)MS.vy=0;MS.ty=MS.y}else if(calm){MS.y=cl(MS.ty,0,maxY)}
 if(!MS.g){MS.x+=(MS.tx-MS.x)*f(.16);if(Math.abs(MS.tx-MS.x)<.3)MS.x=MS.tx}MS.x=cl(MS.x,-90,maxX+90);
 if(MS.y!=MS.ay){MS.ay=MS.y;const t=`translate3d(0,${-MS.y}px,0)`;box.querySelector('.wrap').style.transform=t;$('#next').style.transform=t}
 {const d=MS.ax<0?0:Math.abs(MS.x-MS.ax),t=calm?0:cl(d/28,0,1);MS.fv+=(t-MS.fv)*f(t>MS.fv?.25:.08);if(MS.fv<.003)MS.fv=0}
 if(MS.x!=MS.ax){MS.ax=MS.x;sl.style.transform=`translate3d(${-MS.x}px,0,0)`;slidePick()}}
/* де зараз картинки на екрані: рахуємо, а не міряємо, щоб не смикати макет щокадру */
function mobRects(){if(!figs[0])return[];if(!MS.base){const r=figs[0].getBoundingClientRect();MS.base={top:r.top+Math.max(0,MS.ay),left:r.left+Math.max(0,MS.ax),w:r.width,h:r.height}}const b=MS.base,w=stepW();return figs.map((_,i)=>({left:b.left+i*w-MS.x,top:b.top-MS.y,width:b.w,height:b.h}))}
function slidePick(){const box=$('#case'),i=cl(Math.round(MS.x/stepW()),0,slots.length-1),a=stepOf[i]??0;
 if(a!=actStep){actStep=a;txts.forEach((e,k)=>e.classList.toggle('on',k==a))}let c=0;starts.forEach((t,k)=>{if(t<=i)c=k});if(c!=actSec){actSec=c;const n=box.querySelectorAll('#scale button')[c];if(n)$('#chip').innerHTML=n.innerHTML}}
function mobTouch(box){const vel=g=>{const q=g.q,l=q[q.length-1];let k=q.length-1;while(k>0&&l.t-q[k-1].t<=100)k--;const o=q[k],d=l.t-o.t;return d<12?0:(l.p-o.p)/d*1000};
 box.addEventListener('pointerdown',e=>{if(!mob||view!='case'||!e.isPrimary)return;MS.vy=0;MS.ty=MS.y;MS.moved=false;MS.g={raw:MS.y,rx:MS.x,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,ax:null,sl:!!e.target.closest('.sl'),i0:Math.round(MS.x/stepW()),q:[]}});
 box.addEventListener('pointermove',e=>{const g=MS.g;if(!g||!e.isPrimary)return;
  if(!g.ax){if(Math.hypot(e.clientX-g.x0,e.clientY-g.y0)<6)return;g.ax=g.sl&&Math.abs(e.clientX-g.x0)>Math.abs(e.clientY-g.y0)?'x':'y';MS.moved=true;g.x=e.clientX;g.y=e.clientY}
  const cs=e.getCoalescedEvents?.();for(const c of cs&&cs.length?cs:[e]){const dx=c.clientX-g.x,dy=c.clientY-g.y;g.x=c.clientX;g.y=c.clientY;
   if(g.ax=='y'){const m=mobMax();g.raw-=dy;MS.ty=band(g.raw,m);g.q.push({p:g.raw,t:c.timeStamp||e.timeStamp})}else{const m=maxSX();g.rx-=dx;MS.x=band(g.rx,m,.35);MS.tx=MS.x;g.q.push({p:g.rx,t:c.timeStamp||e.timeStamp})}}
  if(g.q.length>40)g.q.splice(0,g.q.length-40)});
 const up=e=>{const g=MS.g;if(!g)return;MS.g=null;const last=g.q[g.q.length-1],v=!last||e.timeStamp-last.t>100?0:vel(g);
  if(g.ax=='y'){const m=mobMax();MS.vy=MS.y<0||MS.y>m?0:cl(v,-7000,7000)}else if(g.ax=='x'){const w=stepW(),n=slots.length-1;let i=Math.round((MS.x+v*.12)/w);i=cl(i,g.i0-1,g.i0+1);const dd=MS.x-g.i0*w;if(i==g.i0)i=Math.abs(v)>300?g.i0+Math.sign(v):Math.abs(dd)>w*.18?g.i0+Math.sign(dd):i;MS.tx=cl(cl(i,0,n)*w,0,maxSX())}};
 box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
 box.addEventListener('click',e=>{if(MS.moved){e.preventDefault();e.stopPropagation();MS.moved=false}},true);
 box.addEventListener('wheel',e=>{if(!mob||view!='case')return;e.preventDefault();MS.vy=0;if(e.target.closest('.sl')&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){MS.x+=e.deltaX;MS.tx=MS.x;clearTimeout(MS.wt);MS.wt=setTimeout(()=>{const w=stepW();MS.tx=cl(cl(Math.round(MS.x/w),0,slots.length-1)*w,0,maxSX())},120)}else{MS.ty=cl(MS.y+e.deltaY*(e.deltaMode==1?33:1),0,mobMax());MS.y=MS.ty}},{passive:false})}
/* фокус їде від верху до низу вікна разом зі скролом, тому й перший, і останній розділ досяжні */
const maxS=()=>Math.max(1,total-H),focusAt=c=>{const m=maxS(),h=LAY.h,a=h*.5,z=H-h*.5,M=mob?H*.5:H*.42,r=Math.min(m*.3,h*2),e=Math.min(m*.3,h*3);return c+(c<r?a+(M-a)*c/r:c>m-e?z+(M-z)*(m-c)/e:M)},focus=()=>focusAt(cs),
 scrollFor=y=>{let a=0,b=maxS();for(let i=0;i<24;i++){const c=(a+b)/2;focusAt(c)<y?a=c:b=c}return a},secScroll=k=>k?scrollFor(slotY(starts[k])+LAY.h*.45):0;
let tickEls=[],tickOf=[],lastF=-1;
function scaleTicks(){tickEls=[...document.querySelectorAll('#scale i')];lastF=-1;tickOf=starts.map(s=>Math.round((slotY(s)-LAY.top)/total*(TICKS-1)));document.querySelectorAll('#scale button').forEach((b,k)=>b.style.top=tickOf[k]/(TICKS-1)*100+'%')}
/* який текст показувати: той, чия картка зараз у фокусі */
function stepDraw(){const f=focus();let a=LAY.hero?-1:0;steps.forEach((s,k)=>{if(slotY(s.at)-LAY.g/2<=f)a=k});
 if(a!=actStep){const dir=a>actStep?1:-1;actStep=a;txts.forEach((e,k)=>{if(k==a){if(!mob){e.style.transition='none';e.style.transform=`translateY(${dir*16}px)`;e.offsetHeight;e.style.transition='';e.style.transform=''}e.classList.add('on')}else if(e.classList.contains('on')){e.classList.remove('on');if(!mob)e.style.transform=`translateY(${-dir*12}px)`}});$('#next').classList.toggle('ov',!mob&&!!txts[a]?._o);$('#case .secs')?.classList.toggle('ov',!mob&&!!txts[a]?._o);if(!mob)figs.forEach((e,k)=>e.classList.toggle('dim',steps.length>1&&a>=0&&stepOf[k]!=a))}
 const e=txts[a];if(!mob&&e){const y0=slotY(steps[a].at),y1=a<steps.length-1?slotY(steps[a+1].at):total;e.style.setProperty('--sh',e._o?-e._o*cl(((f-y0)/(y1-y0)-.2)/.6,0,1)+'px':'0px')}}
function scaleDraw(){const f=focus()/total*(TICKS-1);if(Math.abs(f-lastF)<.01||!tickEls.length)return;lastF=f;let a=0;starts.forEach((s,k)=>{if(slotY(s)<=focus()+1)a=k});const cur=Math.round(f);
 tickEls.forEach((e,i)=>{const d=i-f,w=(tickOf.includes(i)?16:i%5==0?12:8.5)+9*Math.exp(-d*d/3.2);e.style.transform=`scaleX(${(w/25).toFixed(3)})`;e.className=i==cur?'now':i<cur?'past':''});
 if(a!=actSec){actSec=a;document.querySelectorAll('#scale button,.secs button').forEach(b=>b.setAttribute('aria-current',+b.dataset.k==a));const b=$(`#scale button[data-k="${a}"]`);if(b)$('#chip').innerHTML=b.innerHTML}}

function caseTick(kk){const on=view=='case';if(!on&&S.o<=0)return;const t=mob?MS.y:$('#case').scrollTop,d=t-cs;if(on)cs=calm||mob||!glOk?t:Math.abs(d)<.3?t:cs+d*kk(.14);
 const v=calm?0:cl(Math.abs(d)/240,0,1);csV+=(v-csV)*kk(v>csV?.12:.07);if(csV<.002)csV=0;cA+=((on&&S.o>.55?1:0)-cA)*kk(.11);if(cA>.997&&on)cA=1;if(on&&!mob){stepDraw();scaleDraw()}if(mob&&on)mobTick();if(mob)csX=MS.x;dimA.forEach((v,k)=>{const t=steps.length>1&&on&&S.o>.9&&actStep>=0&&stepOf[k]!=actStep?DIM:1;dimA[k]=Math.abs(t-v)<.004?t:v+(t-v)*(calm?1:kk(.13))})}

/* колонка в WebGL: ті самі картинки, крізь ледь помітну лінзу, з розмитими краями */
function makeStrip(){const mk=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},main=gl.getParameter(gl.CURRENT_PROGRAM),P=gl.createProgram();
 gl.attachShader(P,mk(gl.VERTEX_SHADER,`#version 300 es
 in vec2 q;out vec2 uv;uniform vec2 v,c;uniform vec4 rc;uniform float A,rho;
 void main(){uv=q;vec2 d=rc.xy+(q-.5)*rc.zw-c;d*=1.+A*(1.-dot(d,d)/(rho*rho));vec2 p=c+d;gl_Position=vec4(p.x/v.x*2.-1.,1.-p.y/v.y*2.,0.,1.);}`));
 gl.attachShader(P,mk(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 uv;out vec4 o;uniform sampler2D t;uniform float al,has;void main(){o=(has>.5?vec4(texture(t,uv).rgb,1.):vec4(.75,.75,.75,1.)*.5)*al;}`));
 gl.bindAttribLocation(P,gl.getAttribLocation(main,'q'),'q');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(P));return}
 const u={};for(const n of ['v','c','rc','A','rho','al','has'])u[n]=gl.getUniformLocation(P,n);strip={P,u,main}}
/* телефон: поки крутиться заставка, готуємо все, що інакше робилось би в момент відкриття проєкту:
   перші екрани кожного проєкту (розпаковані й уже в WebGL), сама картинка для лінзи, і один пробний кадр сторінки проєкту з розмиттям */
const shotCache={},cachedTex=new Set(),firstShots=p=>{const st=typeof CASES!='undefined'&&CASES[p.id];return st?st.flatMap(c=>c.img).slice(0,2).map(f=>`img/${f}.jpg`):drafts(p).flat().slice(0,2)};
async function prewarm(){if(!mob||!glOk)return;warmStrip();const W=Math.min(1400,Math.max(700,Math.ceil(LAY.w*dpr*1.1))),box=document.createElement('div');
 box.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;z-index:1;pointer-events:none';document.body.appendChild(box);let any=null;
 for(const p of PROJECTS)for(const [k,u] of firstShots(p).entries()){if(shotCache[u])continue;const m=await pic(u);if(!glOk)return;if(!m.naturalWidth)continue;
  try{const t=toTex(m,k?'#fff':p.bg,SHOT_AR,W);shotCache[u]=t;cachedTex.add(t);any=any||t}catch{}
  if(!k){const e=new Image();e.src=u;e.style.cssText=`width:${LAY.w}px;height:${LAY.h}px;display:block`;box.appendChild(e)}await frame()}
 await frame();await frame();box.remove();
 if(any&&strip){const {P,u,main}=strip;if(post)gl.bindFramebuffer(gl.FRAMEBUFFER,post.ms);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P);gl.disable(gl.DEPTH_TEST);
  gl.uniform2f(u.v,V,H);gl.uniform2f(u.c,V/2,H/2);gl.uniform1f(u.rho,H/2);gl.uniform1f(u.A,0);gl.uniform1f(u.al,1);gl.uniform1f(u.has,1);gl.bindTexture(gl.TEXTURE_2D,any);gl.uniform4f(u.rc,V/2,H/2,LAY.w,LAY.h);gl.drawElements(gl.TRIANGLES,U.n,gl.UNSIGNED_SHORT,0);
  gl.useProgram(main);if(post)edges(V/2,H/2,EDGE?V*EDGE*1.7:0,1);else gl.enable(gl.DEPTH_TEST);sig='';await frame()}}
/* шейдер стрічки компілюємо й один раз малюємо наперед, поки йде заставка: інакше Safari робить це в момент відкриття проєкту і перехід завмирає */
function warmStrip(){if(!glOk||strip)return;makeStrip();if(!strip)return;const {P,u,main}=strip;
 if(post)gl.bindFramebuffer(gl.FRAMEBUFFER,post.ms);gl.useProgram(P);gl.disable(gl.DEPTH_TEST);gl.uniform2f(u.v,V,H);gl.uniform2f(u.c,V/2,H/2);gl.uniform1f(u.rho,H/2);gl.uniform1f(u.A,0);gl.uniform1f(u.al,0);gl.uniform1f(u.has,0);
 gl.uniform4f(u.rc,-9999,-9999,1,1);gl.drawElements(gl.TRIANGLES,U.n,gl.UNSIGNED_SHORT,0);gl.useProgram(main);gl.enable(gl.DEPTH_TEST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);sig=''}
/* телефон: та сама стрічка, але вбік; краї розмиває той самий шейдер, що й на головній */
function drawRow(dk){if(!strip)makeStrip();if(!strip)return;const {P,u,main}=strip;
 if(post)gl.bindFramebuffer(gl.FRAMEBUFFER,post.ms);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P);gl.disable(gl.DEPTH_TEST);
 const R=mobRects(),r0=R[0];gl.uniform2f(u.v,V,H);gl.uniform2f(u.c,V/2,r0?r0.top+r0.height/2:H/2);gl.uniform1f(u.rho,V*.62);gl.uniform1f(u.A,FISH_ROW);   // риб'яче око стрічки: постійне, і в русі, і в спокої
 gl.enable(gl.SCISSOR_TEST);gl.scissor(LAY.cm*dpr,LAY.cm*dpr,(V-2*LAY.cm)*dpr,(H-2*LAY.cm)*dpr);
 R.forEach((r,i)=>{if(r.left+r.width<-20||r.left>V+20||r.top+r.height<0||r.top>H)return;if(!i&&S.o<1)return;gl.uniform1f(u.al,i?cA:1);gl.uniform1f(u.has,shotTex[i]?1:0);gl.bindTexture(gl.TEXTURE_2D,shotTex[i]||texM[0]||null);gl.uniform4f(u.rc,r.left+r.width/2,r.top+r.height/2,r.width,r.height);gl.drawElements(gl.TRIANGLES,U.n,gl.UNSIGNED_SHORT,0)});
 gl.disable(gl.SCISSOR_TEST);gl.useProgram(main);if(post)edges(V/2,H/2,EDGE?V*EDGE*1.7:0,dk?.04:1);else gl.enable(gl.DEPTH_TEST)}
function drawStrip(dk){if(!strip)makeStrip();if(!strip)return;const {P,u,main}=strip,X=LAY.x+LAY.w/2;
 if(post)gl.bindFramebuffer(gl.FRAMEBUFFER,post.ms);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P);gl.disable(gl.DEPTH_TEST);
 gl.uniform2f(u.v,V,H);gl.uniform2f(u.c,X,H/2);gl.uniform1f(u.rho,H/2);gl.uniform1f(u.A,FISH*csV);
 if(LAY.cm){gl.enable(gl.SCISSOR_TEST);gl.scissor(0,LAY.cm*dpr,V*dpr,(H-2*LAY.cm)*dpr)}
 slots.forEach((_,i)=>{const sh=slotH[i]||LAY.h,y=slotY(i)+sh/2-cs;if(y<-sh||y>H+sh)return;if(!i&&S.o<1)return;gl.uniform1f(u.al,(i?cA:1)*(dimA[i]??1));gl.uniform1f(u.has,shotTex[i]?1:0);gl.bindTexture(gl.TEXTURE_2D,shotTex[i]||texD[0]||null);gl.uniform4f(u.rc,X,y,LAY.w,sh);gl.drawElements(gl.TRIANGLES,U.n,gl.UNSIGNED_SHORT,0)});
 gl.disable(gl.SCISSOR_TEST);gl.useProgram(main);if(post)edges(X,H/2,EDGE?H*EDGE*1.3:0,dk?.04:1,(CASE_BLUR+4*csV)*H/824,.7,LAY.cm||0);else gl.enable(gl.DEPTH_TEST)}

/* клік по порожньому місцю закриває роботу, біля курсора видно підказку */
/* комп'ютер: мишка як на головній — ліва половина картки «попередній проєкт», права «наступний», фон навколо картки «закрити» */
function caseEvents(){mobTouch($('#case'));const pill=$('#pill'),Z={prev:'← ПОПЕРЕДНІЙ ПРОЄКТ',next:'НАСТУПНИЙ ПРОЄКТ →',close:'ЗАКРИТИ'};
 const zone=e=>{if(view!='case'||mob||S.o<.9||caseI<0||e.target.closest?.('button,a,header,#close'))return null;const x=e.clientX,y=e.clientY,mx=LAY.cmx||0,my=LAY.cm||0;
  if(x<mx||x>V-mx||y<my||y>H-my)return'close';return x<V/2?'prev':'next'};
 addEventListener('pointermove',e=>{const z=e.pointerType=='mouse'?zone(e):null;if(view!='case')return;pill.classList.toggle('on',!!z);if(z){pill.textContent=Z[z];pill.style.transform=`translate(${e.clientX+14}px,${e.clientY+16}px)`}});
 addEventListener('click',e=>{const z=zone(e);if(!z||String(getSelection()))return;pill.classList.remove('on');location.hash=z=='close'?'works':PROJECTS[(caseI+(z=='next'?1:-1)+N)%N].id});
 document.addEventListener('pointerleave',()=>{if(view=='case')pill.classList.remove('on')})}
