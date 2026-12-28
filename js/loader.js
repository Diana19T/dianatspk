/* ===== ЗАВАНТАЖЕННЯ: кінетична літера D =====
   Літера не зі шрифту: вона будується з двох чисел, ширини й висоти, тому плавно перетікає з тонкої в надшироку.
   Кадри нижче описують сітку: частки чотирьох колонок і двох рядів. */
{
const STEP=.48;          // секунд на один перехід
const FRAMES=[
 {c:[.07,.93,0,0],r:[1,0]},          // вузька + широка
 {c:[.93,.07,0,0],r:[1,0]},          // міняються місцями
 {c:[.44,.06,.44,.06],r:[1,0]},      // стає чотири
 {c:[.06,.44,.06,.44],r:[.5,.5]},    // два ряди
 {c:[.44,.06,.44,.06],r:[.5,.5]}];
const LAST={c:[0,1,0,0],r:[1,0]};    // одна D, що стає сайтом
const box=document.getElementById('loader'),cv=box.querySelector('canvas'),x=cv.getContext('2d'),mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const inout=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2;
const dark=()=>document.documentElement.classList.contains('dark');
let W,H,d,ready=false,skip=false,from=FRAMES[0],i=0,t0=performance.now(),born=t0,mode='play';
const size=()=>{d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d};size();addEventListener('resize',size);
addEventListener('site:ready',()=>ready=true);
const hurry=()=>skip=true;addEventListener('pointerdown',hurry);addEventListener('keydown',hurry);     // клік або клавіша пропускає

/* D: зовнішній контур мінус отвір */
function shape(w,h){const k=cl((w/h-.09)/.62,0,1),e=k*k*(3-2*k),cw=mix(w*.36,Math.min(w*.1,h*.075),e),ch=mix(h-w*.8,h*.2,Math.pow(e,.55)),sx=mix(w*.36,(w-cw)*.47,e),rx=mix(w*.5,Math.min(w*.62,h*.62),e),ry=Math.min(h/2,mix(w*.55,h/2,e));return{cw,ch:Math.max(2,ch),sx,rx,ry}}
function D(X,Y,w,h){if(w<1.5||h<1.5)return;const {cw,ch,sx,rx,ry}=shape(w,h),q=.6;
 x.moveTo(X,Y);x.lineTo(X+w-rx,Y);x.bezierCurveTo(X+w-rx+rx*q,Y,X+w,Y+ry-ry*q,X+w,Y+ry);x.lineTo(X+w,Y+h-ry);x.bezierCurveTo(X+w,Y+h-ry+ry*q,X+w-rx+rx*q,Y+h,X+w-rx,Y+h);x.lineTo(X,Y+h);x.closePath();
 const a=X+sx,b=Y+(h-ch)/2,r=Math.min(cw*.75,ch/2);x.moveTo(a,b);x.lineTo(a,b+ch);x.lineTo(a+cw-r,b+ch);x.quadraticCurveTo(a+cw,b+ch,a+cw,b+ch-r);x.lineTo(a+cw,b+r);x.quadraticCurveTo(a+cw,b,a+cw-r,b);x.closePath()}
/* частки -> місця: проміжок з'являється разом із літерою */
function lay(p,L,g){const on=p.map(v=>cl(v/.05,0,1));let gaps=0,seen=0;const gg=on.map(v=>{const s=Math.min(v,seen)*g;seen=Math.max(seen,v);gaps+=s;return s}),sum=p.reduce((a,b)=>a+b,0);let o=0;return p.map((v,k)=>{o+=gg[k];const s=v/sum*(L-gaps),r=[o,s];o+=s;return r})}
function stage(){const m=Math.min(36,W*.05),w=W-m*2,h=W<=800&&H>W?H-m*2:Math.min(H-m*2,w*1.25);/* телефон (вертикальний екран): букви на всю висоту */return{X:m,Y:(H-h)/2,w,h,g:Math.max(10,Math.min(w,h)*.028)}}
function draw(f,zoom=0){const s=stage(),dk=dark();x.setTransform(d,0,0,d,0,0);x.fillStyle=dk?'#080808':'#000';x.fillRect(0,0,W,H);
 if(zoom){const {cw,sx}=shape(s.w,s.h),px=s.X+(dk?sx+cw*.45:sx*.5),py=s.Y+s.h/2,k=Math.exp(zoom*Math.log(dk?Math.max(W/cw,H/(s.h*.2))*2.6:Math.max(W/sx,1)*2.6));x.translate(mix(px,W/2,zoom),mix(py,H/2,zoom));x.scale(k,k);x.translate(-px,-py)}   // світла тема: влітаємо в біле тіло літери, темна: в її отвір
 x.fillStyle='#fff';x.beginPath();const C=lay(f.c,s.w,s.g),R=lay(f.r,s.h,s.g);for(const [ry,rh] of R)for(const [cx,cw] of C)D(s.X+cx,s.Y+ry,cw,rh);x.fill('evenodd')}
const between=(a,b,t)=>({c:a.c.map((v,k)=>mix(v,b.c[k],t)),r:a.r.map((v,k)=>mix(v,b.r[k],t))});
function done(){removeEventListener('pointerdown',hurry);removeEventListener('keydown',hurry);removeEventListener('resize',size);window.loaderDone=true;dispatchEvent(new Event('loader:done'));box.classList.add('out');setTimeout(()=>box.remove(),350)}
function tick(now){const t=(now-t0)/1000;
 if(mode=='play'){const next=FRAMES[(i+1)%FRAMES.length],p=cl(t/STEP,0,1),f=between(from,next,inout(p));draw(f);
  const over=(ready||now-born>9000)&&(i==FRAMES.length-2||i>=FRAMES.length&&p>=1);
  if(skip&&ready||p>=1&&over){from=f;t0=now;mode='gather'}else if(p>=1){from=next;i++;if(i>=FRAMES.length*50)i=FRAMES.length;t0=now}}
 else if(mode=='gather'){const p=cl(t/(STEP*1.05),0,1);draw(between(from,LAST,inout(p)));if(p>=1){t0=now;mode='zoom'}}
 else{const p=cl(t/.62,0,1);draw(LAST,Math.max(.0001,p*p*(3-2*p)*mix(.6,1,p)));if(p>=1)return done()}
 requestAnimationFrame(tick)}
if(matchMedia('(prefers-reduced-motion:reduce)').matches){window.loaderDone=true;box.remove()}else{draw(FRAMES[0]);requestAnimationFrame(n=>{t0=born=n;tick(n)})}
}
