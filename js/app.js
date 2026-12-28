/* ===== Розміри, які варто крутити ===== */
const GROW=1.2;   // розмір екранів відносно макета: 1.2 = на 20% більші
const GAP=8;      // відступ обводки від головної роботи, px
const EDGE=.05;    // розмите поле біля краю: частка висоти екрана, 0 = вимкнути
const BLUR=24;    // сила розмиття на самому краю, px
const FLARE=0;    // форма біля краю: мінус = звужується і тікає вглиб разом із колесом, 0 = рівно, плюс = розтікається назовні

/* останнє слово абзацу «чіпляється» нерозривним пробілом до попереднього, щоб не лишалось самотнім у рядку (для браузерів без text-wrap:pretty) */
const noOrphan=t=>t.replace(/ ([^ \u00a0]+\s*)$/,'\u00a0$1'),noOrphans=root=>root.querySelectorAll('p,li,dd,blockquote,h3').forEach(e=>{const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n,last=null;while(n=w.nextNode())if(n.data.trim())last=n;if(last&&/ \S+\s*$/.test(last.data))last.data=noOrphan(last.data)});
const $=s=>document.querySelector(s),N=PROJECTS.length,mix=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
/* на телефоні назви стоять стрічкою під рамкою і їдуть разом із колесом */
$('#rib').innerHTML=PROJECTS.map((p,i)=>`<button data-i="${i}">${p.name}</button>`).join('');const ribs=[...$('#rib').children];
$('#list').innerHTML=PROJECTS.map((p,i)=>`<li><button data-i="${i}">${p.name}</button></li>`).join('');

/* ===== КОЛЕСО. M карток по колу (роботи повторюються), STEPA: кут між ними ===== */
const M=Math.max(2,Math.ceil(9/N))*N,STEPA=Math.PI*2/M,imgs=[],texD=[],texM=[],mod=(a,n)=>((a%n)+n)%n;
$('#flat .in').innerHTML=Array.from({length:M},()=>'<img alt="">').join('');
const flats=[...$('#flat .in').children],cv=$('#wheel');let gl=null,glOk=false,U={},dpr=1;
try{gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})}catch{}
function toFlat(){document.querySelectorAll('#case img[data-src]').forEach(m=>{m.src=m.dataset.src;m.removeAttribute('data-src')});glOk=false;root.classList.add('nogl');root.classList.remove('gl');cv.style.display='none';$('#flat').classList.add('on');sig=''}      // запасний режим без WebGL: ті самі картки, але рівні
if(gl){const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},P=gl.createProgram();
 gl.attachShader(P,sh(gl.VERTEX_SHADER,`#version 300 es
 in vec2 q;out vec2 uv;out float dz;uniform vec2 v,c,sz;uniform float a,R,fl,ry,zo,pr,un,hz;
 void main(){uv=q;float t=hz>.5?(q.x-.5)*sz.x:(q.y-.5)*sz.y,b=a+t/R;
  vec3 k=vec3(0.,R*sin(b),R*cos(b));                                   // точка на барабані
  float e=un*smoothstep(1.75,1.05,abs(b));k=mix(k,vec3(0.,R*b,R),e);          // спереду барабан трохи розгорнутий, щоб картки виходили за край екрана
  vec3 f=vec3(0.,R*sin(a)+t*cos(a),R*cos(a)-t*sin(a));                 // та сама точка на рівній картці
  vec3 p=mix(k,f,fl);
  if(hz>.5){p=vec3(p.y,(q.y-.5)*sz.y,p.z);p=vec3(p.x,p.y*cos(ry)-p.z*sin(ry),p.z*cos(ry)+p.y*sin(ry));}   // телефон: вісь вертикальна
  else{p.x=(q.x-.5)*sz.x;p=vec3(p.x*cos(ry)+p.z*sin(ry),p.y,p.z*cos(ry)-p.x*sin(ry));}p.z-=R+zo;
  dz=-p.z/(2.*R);float w=(pr-p.z)/pr;vec2 s=c*w+p.xy;
  gl_Position=vec4(s.x/v.x*2.-w,w-s.y/v.y*2.,(-p.z/(pr*4.))*w,w);}`));
 gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 uv;in float dz;out vec4 o;uniform sampler2D t;uniform vec4 f;uniform vec2 v;uniform float dp,dk,al,vel,front,hzf;uniform vec3 bg;
 vec3 S(vec2 u,float l){vec3 c=vec3(0.);for(int i=0;i<16;i++){float n=float(i)+.5,r=sqrt(n/16.)*.0075*l,h=n*2.39996;c+=textureLod(t,clamp(u+vec2(cos(h),sin(h)*1.5)*r,0.,1.),l).rgb;}return c/16.;}
 void main(){bool back=!gl_FrontFacing;vec2 u=back?(hzf>.5?vec2(1.-uv.x,uv.y):vec2(uv.x,1.-uv.y)):uv;                      // на задньому боці екрани не догори дриґом
  float d=clamp(dz,0.,1.),l=back?mix(1.2,2.6,d):0.;vec3 c;
  if(back)c=S(u,l);else{vec2 k=vel*.006*(hzf>.5?vec2(1.,0.):vec2(0.,1.));c=vec3(texture(t,u+k).r,texture(t,u).g,texture(t,u-k).b);}
  vec2 p=vec2(gl_FragCoord.x/dp,v.y-gl_FragCoord.y/dp);
  float inn=front*step(f.x,p.x)*step(p.x,f.z)*step(f.y,p.y)*step(p.y,f.w),g=dot(c,vec3(.3,.59,.11));
  vec3 side=mix(mix(vec3(g),c,.9)*.88+.1,mix(vec3(g),c,.9)*.62,dk);side=mix(side,bg,clamp(d*2.2,0.,.5));   // бокові: кольорові, лише трохи світліші (темна тема – темніші), далі від рамки зливаються з фоном
  vec3 rear=mix(mix(vec3(g),c,.85)*mix(.88,.55,dk),bg,.22);
  o=vec4(back?rear:mix(side,c,inn),1.)*al;}`));
 gl.linkProgram(P);if(gl.getProgramParameter(P,gl.LINK_STATUS)){gl.useProgram(P);for(const n of ['v','c','sz','a','R','fl','ry','zo','pr','un','f','dp','dk','al','vel','front','bg','hz','hzf'])U[n]=gl.getUniformLocation(P,n);
 const Q=24,A=[],E=[];for(let y=0;y<=Q;y++)for(let x=0;x<=Q;x++){A.push(x/Q,y/Q);if(x<Q&&y<Q){const i=y*(Q+1)+x;E.push(i,i+Q+1,i+1,i+1,i+Q+1,i+Q+2)}}
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW);const L=gl.getAttribLocation(P,'q');gl.enableVertexAttribArray(L);gl.vertexAttribPointer(L,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(E),gl.STATIC_DRAW);U.n=E.length;gl.enable(gl.DEPTH_TEST);glOk=true}}
if(glOk)root.classList.add('gl');
/* ===== РОЗМИТІ КРАЇ. Колесо спершу малюється в текстуру, а тоді другий шейдер розтягує, розмиває й розчиняє її біля країв ===== */
let post=null;
if(glOk){const mk=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o},Q=gl.createProgram();
 gl.attachShader(Q,mk(gl.VERTEX_SHADER,`#version 300 es
 void main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}`));
 gl.attachShader(Q,mk(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;out vec4 o;uniform sampler2D t;uniform vec2 v,c;uniform float dp,zone,blur,flare,hz,fd,ins;uniform vec3 bg;
 void main(){vec2 p=gl_FragCoord.xy/dp;bool h=hz>.5;float L=h?v.x:v.y,a=h?p.x:p.y,d=min(a-ins,L-ins-a),k=zone>0.?clamp(1.-d/zone,0.,1.):0.;
  if(k<=0.){o=texelFetch(t,ivec2(gl_FragCoord.xy),0);return;}
  float side=a<L*.5?-1.:1.,cr=h?p.y:p.x,cc=h?c.y:c.x;
  float a2=a-side*zone*.38*k*k*step(.001,flare);                                         // край тягнеться назовні
  float w=1./(1.+flare*pow(k,flare<0.?1.8:2.4)),r=blur*pow(k,1.6)+.001,lod=max(0.,log2(r*dp*.7)),ch=.018*k*k;
  vec3 col=vec3(0.),al=vec3(0.);
  for(int i=0;i<20;i++){float n=(float(i)+.5)/20.,q=sqrt(n)*r,g=float(i)*2.39996;vec2 off=vec2(cos(g)*1.35,sin(g)*.8)*q;
   for(int j=0;j<3;j++){float m=w*(1.+float(j-1)*ch);float X=cc+(cr-cc)*m+off.x,Y=a2+off.y;vec4 s=textureLod(t,(h?vec2(Y,X):vec2(X,Y))/v,lod);col[j]+=s[j];al[j]+=s.a;}}
  col/=20.;al/=20.;float A=dot(al,vec3(1./3.));col+=(A-al)*bg;           // кольорові краї поверх фону сторінки
  o=vec4(max(col,0.),A)*(1.-fd*k*k*(flare<=0.?1.:k));}`));
 gl.linkProgram(Q);if(!gl.getProgramParameter(Q,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(Q));
 else{const u={};for(const n of ['v','c','dp','zone','blur','flare','hz','bg','fd','ins'])u[n]=gl.getUniformLocation(Q,n);post={Q,u,P:gl.getParameter(gl.CURRENT_PROGRAM),fb:gl.createFramebuffer(),ms:gl.createFramebuffer(),w:0,h:0}}}
function postSize(w,h){if(!post||!glOk||!w||!h||post.w==w&&post.h==h)return;post.w=w;post.h=h;gl.deleteTexture(post.tex||null);gl.deleteRenderbuffer(post.rc||null);gl.deleteRenderbuffer(post.rd||null);
 post.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,post.tex);gl.texStorage2D(gl.TEXTURE_2D,Math.floor(Math.log2(Math.max(w,h)))+1,gl.RGBA8,w,h);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const n=Math.min(4,gl.getParameter(gl.MAX_SAMPLES));post.rc=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,post.rc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.RGBA8,w,h);post.rd=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,post.rd);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,gl.DEPTH_COMPONENT24,w,h);
 gl.bindFramebuffer(gl.FRAMEBUFFER,post.ms);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,post.rc);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,post.rd);const ok1=gl.checkFramebufferStatus(gl.FRAMEBUFFER);
 gl.bindFramebuffer(gl.FRAMEBUFFER,post.fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,post.tex,0);const ok2=gl.checkFramebufferStatus(gl.FRAMEBUFFER);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 if(ok1!=gl.FRAMEBUFFER_COMPLETE||ok2!=gl.FRAMEBUFFER_COMPLETE){console.error('post',ok1,ok2);post=null}}
function edges(cx,cy,zone,b,bl,fd=.7,ins=0){const hz=mob&&bl==null;const {Q,u,P,w,h}=post;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,post.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,post.fb);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 gl.bindTexture(gl.TEXTURE_2D,post.tex);gl.generateMipmap(gl.TEXTURE_2D);gl.useProgram(Q);gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform2f(u.v,V,H);gl.uniform2f(u.c,cx,H-cy);gl.uniform1f(u.dp,dpr);gl.uniform1f(u.zone,zone);gl.uniform1f(u.fd,fd);gl.uniform1f(u.ins,ins);gl.uniform1f(u.blur,bl??(mob?BLUR*.6:BLUR*H/824));gl.uniform1f(u.flare,mob?FLARE*.6:FLARE);gl.uniform1f(u.hz,hz?1:0);gl.uniform3f(u.bg,b,b,b);gl.drawArrays(gl.TRIANGLES,0,3);
 gl.useProgram(P);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
cv.addEventListener('webglcontextlost',()=>toFlat());
/* картинка вписується в картку цілком, решту заливає колір проєкту */
function toTex(m,bg,ar,lim){ev('tex');const mw=m.naturalWidth||m.width,mh=m.naturalHeight||m.height;
 if(mw&&Math.abs(mw/mh/ar-1)<.01&&mw<=1400){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}   // пропорції вже як у картки: без проміжного 2D-полотна (у Safari воно дуже повільне)
 const W=lim?lim:ar>1?Math.min(2048,gl.getParameter(gl.MAX_TEXTURE_SIZE)):1024,c=document.createElement('canvas'),x=c.getContext('2d');c.width=W;c.height=Math.round(W/ar);x.fillStyle=bg;x.fillRect(0,0,W,c.height);
 const r=m.width/m.height,d=Math.abs(r/ar-1),k=d<(mob?.006:.06)?Math.max(W/m.width,c.height/m.height):Math.min(W/m.width,c.height/m.height),dw=m.width*k,dh=m.height*k,dx=(W-dw)/2,dy=(c.height-dh)/2;x.drawImage(m,dx,dy,dw,dh);if(mob&&d<.12&&dy>.5){const px=(X,Y)=>{const q=x.getImageData(X,Y,1,1).data;return`rgb(${q[0]},${q[1]},${q[2]})`};const e=Math.round(dh*.02);x.fillStyle=px(Math.ceil(dx)+1,Math.ceil(dy)+e);x.fillRect(0,0,W,Math.ceil(dy)+.5);x.fillStyle=px(Math.ceil(dx)+1,Math.floor(dy+dh)-e);x.fillRect(0,Math.floor(dy+dh)-.5,W,c.height)}   /* телефон: скріншот видно повністю, без обрізання; тонкі поля зверху/знизу кольору кутового пікселя (фон сторінки) */
 const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const an=gl.getExtension('EXT_texture_filter_anisotropic');if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,8);return t}
/* два набори карток: 3:2 для комп'ютера і 4:5 для телефону; кожен вантажиться тоді, коли потрібен */
let pics=null,picsM=null;
/* картинка з папки береться через fetch: так вона не «чужа» для WebGL. Якщо файл відкрито подвійним кліком, fetch не працює і картки будуть рівні */
const pic=async u=>{const m=new Image();let s=u;if(!/^(data|blob):/.test(u))try{const r=await fetch(u);if(r.ok)s=URL.createObjectURL(await r.blob())}catch{}m.src=s;try{await m.decode()}catch{await new Promise(r=>m.complete?r():m.onload=m.onerror=r)}if(!m.naturalWidth&&s!=u){m.src=u;try{await m.decode()}catch{}}return m};
function loadSet(m){const store=m?texM:texD;return PROJECTS.map((p,i)=>{const o={src:'',ready:null};o.ready=pic(src(p,m?{card:1}:{})).then(im=>{if(!im.naturalWidth)return;o.src=im.src;if(!imgs[i])imgs[i]=im;if((mob?1:0)==m)flats.forEach((e,j)=>{if(j%N==i)e.src=im.src});if(glOk)try{store[i]=toTex(im,p.bg,m?.8:1.5)}catch{toFlat()}sig='';if(i==cur)ambient()});return o})}
function useSet(){if(mob)picsM??=loadSet(1);else pics??=loadSet(0);const P=mob?picsM:pics;flats.forEach((e,j)=>{const p=PROJECTS[j%N];if(P[j%N].src&&e.src!=P[j%N].src)e.src=P[j%N].src;e.style.background=p.bg});delete $('#lens').dataset.i}
if(!glOk)setTimeout(toFlat);
/* ===== СТАН ===== */
const W0=9,wh={t:-1e9,s:0,dir:0,mag:0,peak:0,hold:0,n:9,done:true};   // W0: жвавість переходу, більше = швидше

let V,H,mob,u,gu,FW,FH,ARC,AR,TOP=0,view='index',cur=-1,I=0,Iv=0,F=0,turn=0,drag=null,moved=false,sig='',amb=0,t0=performance.now();const S={x:0,o:0,p:0,k:calm?1:0};   // p: колесо відійшло вглиб і зникло (Про мене, Контакти)
const portrait=matchMedia('(max-width:800px) and (orientation:portrait)');
function measure(){V=innerWidth;H=innerHeight;mob=portrait.matches;root.classList.toggle('hz',mob);u=mob?V/390:Math.min(H/824,V/1440*1.2);gu=u*(mob?1:GROW);AR=mob?.8:1.5;FW=497*gu;FH=331*gu;ARC=382*gu-22;
 if(mob){FH=Math.min(V*.66/AR,H*.44);FW=FH*AR;ARC=FW*1.095;gu=FW/360;TOP=((b=>b>0?b:64)($("#theme").getBoundingClientRect().bottom))+110+GAP;root.style.setProperty('--col',FW-8+'px')}useSet();caseLayout();if(caseI>=0)scaleTicks();dpr=Math.min(maxDpr,devicePixelRatio||1);cv.width=V*dpr;cv.height=H*dpr;if(gl)gl.viewport(0,0,cv.width,cv.height);postSize(cv.width,cv.height);sig='';sig=''}
function ambient(){const c=document.querySelectorAll('#amb canvas');if(!imgs[cur])return;amb^=1;c[amb].getContext('2d').drawImage(imgs[cur],0,0,48,32);c[amb].className='on';c[amb^1].className=''}
const pre={};   // перший екран проєкту в кадрі розпаковуємо заздалегідь, щоб натискання не чекало на картинку
function preFirst(p){const st=typeof CASES!='undefined'&&CASES[p.id],f=st&&st[0]&&st[0].img[0];if(!f)return;const u=`img/${f}.jpg`;if(pre[u])return;const m=new Image();m.decoding='async';m.src=u;m.decode?.().catch(()=>{});pre[u]=m}
function setCur(i){if(i==cur)return;cur=i;const p=PROJECTS[i];if(mob)preFirst(p);document.querySelectorAll('#list li').forEach((l,k)=>{l.className=k==i?'a':'';l.firstChild.setAttribute('aria-current',k==i)});
 $('#tagA').textContent=p.a;$('#tagB').textContent=p.b;$('#desc').textContent=noOrphan(p.desc);$('#frame').setAttribute('aria-label','Відкрити '+p.name);ambient()}
const T=(e,x,y,w,h)=>{const s=e.style;s.transform=`translate(${x}px,${y}px)`;if(w!=null)s.width=w+'px';if(h!=null)s.height=h+'px'};
/* діагностика: dianatspk.vercel.app/?perf показує внизу екрана кадри, що тривали довше 60 мс */
const PERF=/[?&]perf/.test(location.search),evs=[],ev=n=>{if(PERF)evs.push(n)};let jsT=0;let perfEl=null;function perfLog(t){if(!perfEl){perfEl=document.createElement('pre');perfEl.style.cssText='position:fixed;left:6px;bottom:6px;z-index:99;margin:0;padding:6px;font:11px/1.3 monospace;background:#000c;color:#0f0;pointer-events:none;max-height:40vh;overflow:hidden';document.body.appendChild(perfEl)}perfEl.textContent=(t+'\n'+perfEl.textContent).slice(0,600)}
let cvClear=false,wasCol=false,zbOn=false;let started=false,maxDpr=2,slow=0;let last=performance.now();
function tick(now){const raw=now-last,dt=Math.min(.05,raw/1000);last=now;if(PERF&&raw>60)perfLog(Math.round(raw)+'ms (js '+Math.round(jsT)+') '+view+' o='+S.o.toFixed(2)+(evs.length?' after: '+evs.join(','):''));evs.length=0;const tj=performance.now();
 if(started&&raw<400&&(Iv||S.k<1)){slow=raw>26?slow+1:Math.max(0,slow-2);if(slow>18&&maxDpr>1){maxDpr=maxDpr>1.5?1.5:1;slow=0;measure()}}   // якщо комп'ютер не встигає, малюємо з меншою чіткістю
 const kk=k=>calm?1:1-Math.pow(1-k,dt*60);         // ті самі коефіцієнти, однакова швидкість на 60 і 120 Гц
 if(view=='index'){settle(now);
  /* м'яка пружина: плавний розгін і гальмування, без ривка на старті */
  if(calm){I=F;Iv=0}else if(drag&&moved){const p=I;I+=(F-I)*kk(.5);Iv=cl((I-p)/Math.max(dt,.001),-5.5,5.5)}else{const n=Math.max(1,Math.ceil(dt/.008)),hh=dt/n;for(let j=0;j<n;j++){Iv+=(W0*W0*(F-I)-2*W0*Iv)*hh;Iv=cl(Iv,-5.5,5.5);I+=Iv*hh}if(Math.abs(F-I)<.0004&&Math.abs(Iv)<.002){I=F;Iv=0}}
  setCur(mod(Math.round(I),N))}
 const tt=view=='index'&&!calm?ease(cl((Math.abs(Iv)-.4)/3.2,0,1)):0;turn+=(tt-turn)*kk(tt>turn?.09:.06);if(Math.abs(turn)<.0005)turn=0;   // під час обертання колесо трохи відходить назад, без повороту вбік
 const q=calm?1:1-Math.exp(-dt*6),tx=0,to=view=='case'?1:0,tp=view=='about'||view=='contacts'?1:0;S.p+=(tp-S.p)*q;
 S.x+=(tx-S.x)*q;S.o+=(to-S.o)*q;if(started)S.k+=(1-S.k)*(1-Math.exp(-dt*3));for(const [k,v] of [['x',tx],['o',to],['p',tp],['k',1]])if(Math.abs(S[k]-v)<.0008)S[k]=v;
 caseTick(kk);const cr=caseRect(),o1=OI=view=='case'?openPath(S.o):S.o,fw=FW,fh=FH,ap=S.k,out=GAP*(1-cl(o1,0,1)),w=mix(fw,cr.w,o1),h=mix(fh,cr.h,o1),cx=mix(V/2+S.x,cr.x+cr.w/2,o1),cy=mix(mob?TOP+fh/2:H*.5,cr.y+cr.h/2,o1),x=cx-w/2,y=cy-h/2;
 const g=[x,y,w,h,cs,csX,typeof MS!='undefined'?MS.fv.toFixed(3):0,csV,cA,S.o,S.p,I.toFixed(4),turn.toFixed(4),view,cur,ap,root.className].join();
 if(g!=sig){sig=g;
  if(mob){T($('#l3'),x-out,0);T($('#l4'),x+w+out-1,0);T($('#frame'),x-out,y-out,w+out*2,h+out*2);
   root.style.setProperty('--fb',y+h+out+'px');T($('#tagA'),x-out+8,y-out-20);T($('#tagB'),x+w+out-8-$('#tagB').offsetWidth,y+h+out+9);ribbon(y+h+out+58);$('#desc').style.top=y+h+out+56+'px'}
  else{T($('#l3'),0,y-out);T($('#l4'),0,y+h+out-1);T($('#frame'),x-out,y-out,w+out*2,h+out*2);$('#desc').style.top='';
   T($('#tagA'),x-out-31-$('#tagA').offsetWidth,y-out+7);T($('#tagB'),x+w+out+24,y+h+out-20)}
  const f=ease(cl(Math.abs(I-Math.round(I))*2.2,0,1));   // підписи й опис зникають посеред переходу
  for(const q of ['#tagA','#tagB','#desc'])$(q).style.opacity=view=='index'?(1-f).toFixed(3):'';
  paint(x,y,w,h,cx,cy,fw,fh,ap)}
 jsT=performance.now()-tj;requestAnimationFrame(tick)}
/* стрічка назв: активна посередині, сусідні визирають з боків */
function ribbon(y){ribs.forEach((b,i)=>{const d=mod(i-I+N/2,N)-N/2,a=cl(1-Math.abs(d),0,1),k=mix(.46,1,ease(a)),s=b.style;s.transform=`translate(${V/2+d*V*.41}px,${y}px) translate(-50%,-50%) scale(${k})`;s.opacity=Math.abs(d)>1.7?0:mix(.85,1,a);s.visibility=Math.abs(d)>1.7?'hidden':'';b.setAttribute('aria-current',i==cur)})}
/* відкриття: перше зображення йде з тією самою швидкістю на старті, що й решта переходу (S.o – експонента), але приходить на місце рівно за 0.5 с і м'яко зупиняється, без довгого «доповзання» в кінці. Закриття не змінюється */
let OI=0;const openPath=o=>{const t=-Math.log(Math.max(1e-6,1-o))/6,T=.5;return t>=T?1:1-(1-t/T)**3};
function paint(x,y,w,h,cx,cy,fw,fh){const op=S.o>0,dk=root.classList.contains('dark')?1:0;
 /* відкрита робота: рівне зображення в рамці, що росте */
 /* картка проєкту росте разом із зображенням і так само стискається при закритті: її край іде від рамки зображення до країв картки, прозорість теж за S.o, а не за CSS-таймером */
 {const C=$('#cbg'),B=C.querySelector('b'),e=S.o;if(e>0){const m=mob?10:(LAY.cm||36),mx=mob?10:(LAY.cmx||36),k=ease(e);const fw2=V-2*mx,fh2=H-2*m,L0=mix(x,mx,k),T0=mix(y,m,k),W0=mix(w,fw2,k),H0=mix(h,fh2,k);B.style.transform=`translate(${L0-mx}px,${T0-m}px) scale(${W0/fw2},${H0/fh2})`;C.style.opacity=cl(e*2.2,0,1);C.style.visibility='visible'}else if(C.style.visibility!='hidden'){C.style.opacity=0;C.style.visibility='hidden'}
  const Pc=$('#case');Pc.style.opacity=view=='case'?cl((e-.55)/.3,0,1):''}
 const Z=$('#lens'),zb=Z.children[1]||Z.appendChild(document.createElement('img')),hold=mob&&glOk&&view=='case'&&!shotTex[0];Z.style.opacity=op&&(OI<1||hold)?1:0;
 if(op){if(Z.dataset.i!=cur){Z.dataset.i=cur;Z.firstChild.src=(mob?picsM:pics)[cur].src;Z.style.background=PROJECTS[cur].bg}T(Z,x,y,w,h);const W=mix(fw,Math.min(w,h*AR),OI);T(Z.firstChild,(w-W)/2,(h-W/AR)/2,W,W/AR);
  /* телефон: обкладинка 4:5 плавно перетікає в перший екран проєкту, тож наприкінці переходу WebGL підхоплює ту саму картинку без стрибка */
  if(mob&&caseI==cur&&slots[0]){if(zb.dataset.u!=slots[0]){zb.dataset.u=slots[0];zb.src=slots[0]}T(zb,0,0,w,h);const zo=ease(cl((S.o-.25)/.6,0,1));if(zo>0&&!zbOn)ev('zb');zbOn=zo>0;zb.style.opacity=zo}else{zb.style.opacity=0;zbOn=false}}
 /* барабан: крок дуги 382 px у масштабі макета, тож сусідні картки стоять там, де в Wireframe - 5 */
 const tex=mob?texM:texD,solo=mob&&view!='index',Rr=ARC/STEPA,pr=1600*gu,zo=turn*200*gu+(1-S.k)*900*gu+ease(S.p)*700*gu,ry=(1-S.k)*.7,al=(1-cl(S.o*3,0,1))*(1-cl(S.p*1.7,0,1))*cl(S.k*1.6,0,1),hide=al<=0;
 const col=glOk&&(!mob||view=='case')&&S.o>.4&&al<=0;if(glOk&&hide&&!col){if(!cvClear){cvClear=true;ev('clear');if(post)gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)}}else cvClear=false;   // полотно не ховаємо (Safari тоді перестворює шар і завмирає), а просто очищаємо
 $('#flat').style.visibility=hide?'hidden':'';if(col){if(!wasCol)ev('strip');mob?drawRow(dk):drawStrip(dk)}wasCol=col;if(hide)return;
 if(glOk){if(post)gl.bindFramebuffer(gl.FRAMEBUFFER,post.ms);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniform2f(U.v,V,H);gl.uniform2f(U.c,cx,cy);gl.uniform2f(U.sz,fw,fh);gl.uniform1f(U.R,Rr);gl.uniform1f(U.ry,ry);gl.uniform1f(U.zo,zo);gl.uniform1f(U.pr,pr);gl.uniform1f(U.un,(mob?.2:unroll(Rr,pr,cy))*S.k);gl.uniform4f(U.f,x,y,x+w,y+h);gl.uniform1f(U.dp,dpr);gl.uniform1f(U.dk,dk);gl.uniform1f(U.hz,mob?1:0);gl.uniform1f(U.hzf,mob?1:0);gl.uniform1f(U.al,al);gl.uniform1f(U.vel,cl(Iv*.35,-1,1));const b=dk?.04:1;gl.uniform3f(U.bg,b,b,b)}
 else $('#flat').style.cssText=`visibility:${hide?'hidden':'visible'};perspective:${pr}px;perspective-origin:${cx}px ${cy}px;opacity:${al}`,$('#flat .in').style.transform=`translate3d(${cx}px,${cy}px,${-Rr-zo}px) ${mob?'rotateX':'rotateY'}(${ry}rad)`;
 for(let j=0;j<M;j++){let a=mod((j-I)*STEPA+Math.PI,Math.PI*2)-Math.PI;const near=1-cl(Math.abs(a)/STEPA,0,1),skip=solo&&near<.5;
  if(glOk){if(!tex[j%N]||skip)continue;gl.uniform1f(U.a,a);gl.uniform1f(U.fl,ease(near));gl.uniform1f(U.front,Math.abs(a)<STEPA?1:0);gl.bindTexture(gl.TEXTURE_2D,tex[j%N]);gl.drawElements(gl.TRIANGLES,U.n,gl.UNSIGNED_SHORT,0)}
  else{const e=flats[j].style,bk=Math.abs(a)>Math.PI/2;e.width=fw+'px';e.height=fh+'px';e.left=-fw/2+'px';e.top=-fh/2+'px';e.visibility=skip?'hidden':'';e.transform=mob?`rotateY(${a}rad) translateZ(${Rr}px)${bk?' scaleX(-1)':''}`:`rotateX(${-a}rad) translateZ(${Rr}px)${bk?' scaleY(-1)':''}`;e.filter=near>.5?'none':`saturate(.9) ${bk?'blur(3px) ':''}${dk?'brightness(.62)':'contrast(.9) brightness(1.08)'}`}}
 if(glOk&&post)edges(cx,cy,EDGE?mob?Math.max(0,Math.min(V*EDGE*1.7,x-8)):Math.max(0,Math.min(H*EDGE,y-34)):0,dk?.04:1);
 if(glOk&&!checked&&tex.filter(Boolean).length==N&&S.k==1&&view=='index'&&S.o<=0&&S.p<=0&&!cvClear){const px=new Uint8Array(4);gl.readPixels(cx*dpr|0,(H-cy)*dpr|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(!px[3]||gl.getError()){if(++badPx>=3)toFlat()}else checked=true}   // WebGL справді не малює: перевіряємо лише на спокійній головній і вимикаємо після трьох невдач поспіль, а не через один порожній кадр переходу
}
let checked=false,badPx=0;
/* скільки треба розгорнути барабан, щоб верхня й нижня картки гарантовано заходили за край вікна, як у макеті */
function unroll(R,pr,cy){const need=Math.max(cy,H-cy)+14,b=STEPA+165.5*gu/R;for(let e=.2;e<1;e+=.05){const z=mix(R*Math.cos(b),R,e)-R;if(mix(R*Math.sin(b),R*b,e)*pr/(pr-z)>=need)return e}return 1}
/* ===== ПРО МЕНЕ, КОНТАКТИ: мініатюри в тексті збільшуються біля курсора ===== */
{const P=$('#peek');for(const a of document.querySelectorAll('.th')){const at=e=>{const w=P.offsetWidth,h=P.offsetHeight;T(P,cl(e.clientX+18,8,V-w-8),e.clientY+22+h>H-8?e.clientY-h-18:e.clientY+22)};
 a.addEventListener('pointerenter',e=>{if(e.pointerType!='mouse')return;P.firstChild.src=a.dataset.pic;at(e);P.classList.add('on')});a.addEventListener('pointermove',at);a.addEventListener('pointerleave',()=>P.classList.remove('on'));a.addEventListener('click',()=>P.classList.remove('on'))}}
/* контакти: пошта на всю ширину блока, клік копіює, підказка їде за курсором */
{const say=t=>$('#said').textContent=t;for(const r of document.querySelectorAll('[data-copy]'))r.onclick=async e=>{e.preventDefault();const l=r.lastElementChild,a=r.dataset.copy;let ok=true;try{await navigator.clipboard.writeText(a)}catch{ok=false;getSelection().selectAllChildren(r.children[1])}l.textContent=ok?'Скопійовано':'Натисніть Ctrl/Cmd + C';say(l.textContent);clearTimeout(r._t);r._t=setTimeout(()=>{l.textContent='Скопіювати';say('')},1800)}}

/* ===== КЕРУВАННЯ ===== */
const go=i=>{const c=Math.round(F);let d=mod(i-c,N);if(d>N/2)d-=N;F=c+d;wh.done=true},turnBy=d=>{F=Math.round(F)+d;wh.done=true};   // найкоротшим шляхом по колу
function route(){const h=location.hash.slice(1),i=PROJECTS.findIndex(p=>p.id==h);
 if(i>=0){if(mod(Math.round(F),N)!=i){I=F=i;Iv=0}setCur(i);if(caseI!=i||view!='case')fillCase(i)}
 view=i>=0?'case':h=='about'||h=='contacts'?h:'index';ev('route');document.body.dataset.view=view;$('#pill').classList.remove('on');if(view=='case')$('#case').focus({preventScroll:true});drag=null;wh.done=true;F=Math.round(F);sig='';if(view=='about'||view=='contacts'){const e=$('#'+view);e.scrollTop=0;e.focus({preventScroll:true})}
 document.querySelectorAll('nav a').forEach(a=>a.hash=='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
$('#rib').onclick=e=>{const b=e.target.closest('button');if(b&&!moved)go(+b.dataset.i)};
$('#list').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
/* клік по картці над або під рамкою (на телефоні: збоку від рамки) повертає колесо на один крок */
addEventListener('click',e=>{if(moved||view!='index'||e.target!=document.body&&e.target!=document.documentElement)return;const r=$('#frame').getBoundingClientRect();if(mob){if(e.clientY>r.top&&e.clientY<r.bottom)turnBy(e.clientX<r.left?-1:1);return}if(e.clientX<r.left||e.clientX>r.right)return;turnBy(e.clientY<r.top?-1:1)});
document.querySelectorAll('.page').forEach(noOrphans);
$('#desc').onclick=()=>{if(view=='index')location.hash=PROJECTS[cur].id};
$('#frame').onclick=()=>{if(!moved)location.hash=view=='index'?PROJECTS[cur].id:'works'};
{const f=$('#frame'),P=$('#pill');f.addEventListener('pointermove',e=>{const on=e.pointerType=='mouse'&&view=='index'&&!drag;P.classList.toggle('on',on);if(on){P.textContent='ВІДКРИТИ ПРОЄКТ →';P.style.transform=`translate(${e.clientX+14}px,${e.clientY+16}px)`}});f.addEventListener('pointerleave',()=>P.classList.remove('on'))}
const theme=d=>{root.classList.toggle('dark',d);$('#theme').textContent=d?'СВІТЛА ВЕРСІЯ':'ТЕМНА ВЕРСІЯ';try{localStorage.setItem('dt-wheel-theme',d?1:0)}catch{}};
$('#theme').onclick=()=>theme(!root.classList.contains('dark'));try{if(localStorage.getItem('dt-wheel-theme')==1)theme(true)}catch{}
/* Скрол. Сторінка не прокручується: рух додається до цілі F, а картки плавно її наздоганяють.
   Мишка: один клік коліщатка = одна робота. Тачпад: ціль їде за пальцями; коли рух стихає, доводиться до найближчої роботи.
   Хвіст інерції тачпада не перемикає зайвого, новий рух приймається одразу. */
const intent=()=>{const g=F-wh.s;if(!moved&&wh.n<=2&&wh.peak>=3)return wh.s+wh.dir;return Math.abs(g)<.08?wh.s:Math.abs(g)<1?wh.s+Math.sign(g):Math.round(F)};
function settle(now){if(!drag&&!wh.done&&now-wh.t>100){F=intent();wh.done=true}}
addEventListener('wheel',e=>{if(view!='index'||e.ctrlKey)return;e.preventDefault();
 const d=(Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX)*(e.deltaMode==1?33:e.deltaMode==2?H:1);if(!d)return;
 const now=performance.now(),m=Math.abs(d),dir=Math.sign(d),gap=now-wh.t,fresh=gap>140||dir!=wh.dir||(wh.done&&m>wh.mag*1.8+6);
 if(fresh){wh.s=Math.round(F);wh.done=false;wh.dir=dir;wh.peak=wh.mag=m;wh.hold=0;wh.n=1}else{wh.n++;wh.mag+=(m-wh.mag)*.3;wh.peak=Math.max(wh.peak,m)}
 wh.t=now;
 if(gap>40&&m>=50){const i=Math.round(F)+dir;if(Math.abs(i-I)<2.2)F=i;wh.s=F;wh.n=9;wh.done=false;wh.hold=now+240;return}
 if(wh.done||now<wh.hold)return;
 if(wh.mag<wh.peak*.25){F=intent();wh.done=true;return}
 F=cl(F+dir*Math.min(m*.01,Math.min(gap,24)*.0028),I-1.3,I+1.3)},{passive:false});
addEventListener('pointerdown',e=>{moved=false;if(!e.button&&e.isPrimary&&view=='index'){drag={y:e.clientY,y0:e.clientY,x:e.clientX,x0:e.clientX,v:0,t:e.timeStamp};wh.s=Math.round(F)}});
addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;const p=mob?e.clientX:e.clientY,k=mob?'x':'y';if(!moved&&Math.abs(p-drag[k+'0'])<6)return;moved=true;const dF=-(p-drag[k])/(mob?ARC:240),now=e.timeStamp,dt=Math.max(4,now-drag.t);drag.v+=(dF/dt*1000-drag.v)*.4;drag.t=now;F+=dF;drag[k]=p});
const drop=e=>{if(drag&&moved){const v=(e&&e.timeStamp||performance.now())-drag.t>100?0:drag.v;if(Math.abs(v)>1.1){const r=Math.round(I);F=cl(Math.round(F+v*.16),r-2,r+2);if(Math.sign(F-wh.s)!=Math.sign(v))F=wh.s+Math.sign(v)}else F=intent();wh.done=true}drag=null;setTimeout(()=>moved=false,0)};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);addEventListener('blur',drop);
addEventListener('dragstart',e=>e.preventDefault());
addEventListener('hashchange',route);
addEventListener('resize',()=>measure());caseEvents();
addEventListener('keydown',e=>{if(e.key=='Escape'&&view!='index')location.hash='works';if(view=='index'&&/^Arrow/.test(e.key)){e.preventDefault();turnBy(/Down|Right/.test(e.key)?1:-1)}});
measure();setCur(I);try{warmStrip()}catch(e){console.error(e)}route();
/* колесо й лінії стартують, коли літера D закінчила; сторінка повідомляє їй, що картинки й шрифти вже тут */
const begin=()=>{if(started)return;started=true;last=performance.now();document.body.classList.replace('wait','intro');setTimeout(()=>document.body.classList.remove('intro'),1200)};
if(window.loaderDone||!$('#loader'))begin();else addEventListener('loader:done',begin,{once:true});
Promise.all([...(mob?picsM:pics).map(m=>m.ready),document.fonts?.ready]).then(()=>Promise.race([prewarm(),new Promise(r=>setTimeout(r,7000))])).catch(e=>console.error(e)).then(()=>dispatchEvent(new Event('site:ready')));
requestAnimationFrame(tick);