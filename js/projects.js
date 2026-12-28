/* ===== КОНТЕНТ. cover: твій скріншот 3:2, наприклад 2048×1365. coverMobile: портретний екран 4:5 для телефону, наприклад 1024×1280; якщо порожньо, береться cover.
   повні тексти й екрани сторінки проєкту лежать окремо, у файлі js/cases.js ===== */
const PROJECTS=[
 {id:'vetlyx',accent:'#12777b',name:'VETLYX',a:'UX DESIGN',b:'UX RESEARCH',bg:'#cfe9e6',cover:'img/vetlyx-cover.jpg',coverMobile:'img/vetlyx-mob.jpg',
  desc:'Екосистема для ветклінік і власників тварин: CRM Vetlyx\u00a0Pro і безкоштовний застосунок Vetlyx\u00a0Care.'},
 {id:'finmap',accent:'#0c8a63',name:'FINMAP',a:'UX RESEARCH',b:'UX DESIGN',bg:'#bdf1dc',cover:'img/finmap-cover.jpg',coverMobile:'img/finmap-mob.jpg',
  desc:'Редизайн онбордингу Finmap, сервісу управлінського обліку для малого й середнього бізнесу.',},
 {id:'jorg',site:'https://jorg-website.vercel.app/',accent:'#9a6a35',name:'JORG',a:'UI DESIGN',b:'E-COMMERCE',bg:'#ffffff',cover:'img/jorg-cover.jpg',coverMobile:'img/jorg-mob.jpg',
  desc:'Концепт інтернет-магазину для ювелірного бренду: від дослідження до Hi-Fi екранів і базової реалізації в коді.',},
 {id:'tasty-bakery',hidden:1,accent:'#0b7a48',meta:[['РІК','2026'],['СФЕРА','КОНДИТЕРСЬКА, B2B']],card:[0,0,430,538],name:'TASTY BAKERY',a:'UI DESIGN',b:'FRONTEND',bg:'#0B3924',box:[780,520],cover:'',coverMobile:'',desc:'Мобільне B2B-меню кондитерської: каталог для перегляду, замовлення йдуть у Telegram. Дизайн і код, 2026.'},
 {id:'nexus',site:'https://nexus-pink-five-58.vercel.app/index.html',accent:'#e0481c',meta:[['РІК','2026'],['СФЕРА','DIGITAL-СТУДІЯ']],card:[0,0,790,988],name:'NEXUS',a:'WEB DESIGN',b:'FRONTEND',bg:'#f3f3f1',box:[790,527],solo:1,cover:'img/nexus-cover.jpg',coverMobile:'img/nexus-mob.jpg',desc:'Сайт креативної digital-студії: п’ять сторінок і скрол\u2011анімації. Дизайн і код, 2026.'}].filter(p=>!p.hidden);   // hidden:1 — не показувати на колесі
/* ===== Тимчасові малюнки замість скріншотів ===== */
const G='#9b9b9b';
function draw(wire,fn,card){let o='';const e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 const S=wire?`fill="#fff" stroke="${G}" pathLength="1"`:'';
 const g={wire,
 r(x,y,w,h,f,q=0){o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" ${wire?S:`fill="${f}"`}/>`},
 c(x,y,r,f){o+=`<circle cx="${x}" cy="${y}" r="${r}" ${wire?S:`fill="${f}"`}/>`},
 p(d,f){o+=`<path d="${d}" ${wire?S:`fill="${f}"`}/>`},
 l(d,f,w=1){o+=`<path d="${d}" fill="none" stroke="${wire?G:f}" stroke-width="${wire?1:w}" stroke-linecap="round" pathLength="1"/>`},
 t(x,y,s,str,f,w=500,a='start'){if(wire&&s<17){const W=str.length*s*.52,X=a=='middle'?x-W/2:a=='end'?x-W:x;o+=`<rect x="${X}" y="${y-s*.62}" width="${W}" height="${s*.5}" fill="#dedede"/>`}
  else o+=`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" letter-spacing="${s>17?-s*.03:0}" ${wire?`fill="none" stroke="${G}" stroke-width=".8"`:`fill="${f}"`}>${e(str)}</text>`},
 x(x,y,w,h,q,col){if(wire){g.r(x,y,w,h,'',q);o+=`<path d="M${x} ${y}l${w} ${h}M${x+w} ${y}l${-w} ${h}" stroke="#cfcfcf" fill="none"/>`}else col()},
 ring(x,y,rx,ry,rot,f,w){o+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${wire?G:f}" stroke-width="${wire?1:w}"/>`+(wire?`<ellipse cx="${x}" cy="${y}" rx="${rx-w/2}" ry="${ry-w/2}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${G}" stroke-dasharray="4 4"/>`:`<ellipse cx="${x}" cy="${y}" rx="${rx-w/2.4}" ry="${ry-w/2.4}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.5"/>`)},
 arrow(x1,x2,y,f){if(!card)g.l(`M${x1} ${y}H${x2}M${x2-7} ${y-5}l7 5l-7 5`,f,1.5)},
 raw(s){o+=s},side(k){o+='<g class="side">';k();o+='</g>'}};
 fn(g);return o}
const cat=(g,x,y,s,f,eye)=>{g.p(`M${x-s} ${y-s*.2}L${x-s*.86} ${y-s*1.25}L${x-s*.3} ${y-s*.86}Q${x} ${y-s*.95} ${x+s*.3} ${y-s*.86}L${x+s*.86} ${y-s*1.25}L${x+s} ${y-s*.2}Q${x+s} ${y+s*.8} ${x} ${y+s*.8}Q${x-s} ${y+s*.8} ${x-s} ${y-s*.2}Z`,f);g.c(x-s*.4,y-s*.1,s*.11,eye);g.c(x+s*.4,y-s*.1,s*.11,eye);g.l(`M${x-s*.12} ${y+s*.2}L${x} ${y+s*.3}L${x+s*.12} ${y+s*.2}`,eye,1.5)};
const cake=(g,x,y,w,a,b,c)=>{const h=w*.2;g.r(x-w/2,y-h,w,h,a,3);g.r(x-w/2,y-h*2,w,h,b,3);g.r(x-w/2,y-h*3,w,h,a,3);g.p(`M${x-w/2} ${y-h*3}q0 ${-h*.7} ${h*.7} ${-h*.7}H${x+w/2-h*.7}q${h*.7} 0 ${h*.7} ${h*.7}v${h*.7}q${-w*.08} ${h*.6} ${-w*.16} 0q${-w*.09} ${h*.9} ${-w*.18} 0q${-w*.08} ${h*.5} ${-w*.16} 0q${-w*.09} ${h*1.1} ${-w*.18} 0q${-w*.08} ${h*.5} ${-w*.16} 0q${-w*.08} ${h*.8} ${-w*.16} 0Z`,c);[-.28,0,.28].forEach(k=>g.c(x+w*k,y-h*4.05,h*.42,'#c8253c'))};

const ART={
vetlix(g){const I='#11233f',A='#2456e6';
 g.r(-310,-194,620,388,'#fff',0);g.r(-310,-194,138,388,I);cat(g,-280,-160,11,'#fff',I);g.t(-262,-155,17,'VetLix',"#fff",700);
 ['Розклад','Пацієнти','Аналізи','Склад','Команда'].forEach((s,i)=>{if(!i)g.r(-300,-128,118,28,A,6);g.t(-288,-109+i*34,12,s,'#fff')});
 g.t(-150,-154,24,'Сьогодні, 18 прийомів',I,700);g.r(200,-176,90,30,A,15);g.t(245,-157,12,'Записати','#fff',500,'middle');
 ['09:00','10:00','11:00','12:00','13:00'].forEach((s,i)=>{const y=-104+i*62;g.t(-150,y+4,11,s,'#6a7890');g.l(`M-108 ${y}H290`,'#dfe7f2')});
 [[-104,-100,122,54,'#ffd9c9','Мурка','Вакцинація'],[-104,-38,122,84,'#cfe3ff','Барні','Огляд'],[26,-69,122,86,'#d8f3d4','Рижик','УЗД'],[156,-100,130,116,'#e6dcff','Луна','Операція'],[26,24,122,54,'#ffe9a8','Сімба','Аналізи'],[156,24,130,86,'#ffd9c9','Тедді','Контроль'],[-104,86,122,54,'#d8f3d4','Боня','Щеплення']].forEach(([x,y,w,h,f,n,k])=>{g.r(x,y,w,h,f,6);g.t(x+10,y+20,13,n,I,700);g.t(x+10,y+36,11,k,I);cat(g,x+w-20,y+20,8,I,f)});
 g.side(()=>{g.arrow(-430,-322,40,I);g.r(-600,-170,164,340,'#fff',20);g.t(-582,-134,18,'Мої улюбленці',I,700);g.x(-588,-118,140,130,12,()=>{g.r(-588,-118,140,130,'#ff8a5c',12);cat(g,-518,-42,40,'#fff','#11233f')});g.t(-582,38,19,'Мурка',I,700);g.t(-582,56,11,'Вакцинація завтра','#6a7890');g.r(-588,74,140,34,A,17);g.t(-518,95,12,'Підтвердити','#fff',500,'middle');g.r(-588,116,140,34,'#e6eefb',17);g.t(-518,137,12,'Перенести',I,500,'middle');
 g.arrow(322,430,-60,I);g.r(440,-170,230,340,'#fff',8);g.x(454,-156,62,62,8,()=>{g.r(454,-156,62,62,'#cfe3ff',8);cat(g,485,-122,20,I,'#fff')});g.t(528,-128,20,'Барні',I,700);g.t(528,-108,11,'Кіт, 4 роки','#6a7890');g.l('M456 0L486 -26L516 -14L546 -50L576 -36L606 -66L650 -58',A,3);['Вага','Температура','Алергії','Щеплення'].forEach((s,i)=>{g.l(`M454 ${26+i*32}H656`,'#dfe7f2');g.t(454,47+i*32,12,s,I)})})},
finmap(g){const I='#161616';
 g.r(-270,-186,540,372,'#fff');g.t(-240,-148,17,'Finmap',I,800);[0,1,2,3].forEach(i=>g.r(30+i*54,-156,46,6,i<2?I:'#e3e3e3',3));
 g.t(-240,-82,30,'Де зараз ваші гроші?',I,800);g.t(-240,-56,13,'Оберіть усе, що підходить. Змінити можна будь-коли.','#666');
 [['Банк',1,'#ffd43b'],['Каса',0,'#f1f1ee'],['Картка',1,'#ffd43b'],['Крипта',0,'#f1f1ee']].forEach(([s,k,f],i)=>{const x=-240+i*122;g.r(x,-26,112,112,f,14);
  if(i==0)g.p(`M${x+16} 14l24 -16l24 16zM${x+20} 18h6v16h-6zM${x+37} 18h6v16h-6zM${x+54} 18h6v16h-6z`,I);if(i==1){g.r(x+16,4,48,30,I,4);g.c(x+40,19,8,f)}if(i==2){g.r(x+16,2,48,32,I,5);g.r(x+16,10,48,6,f)}if(i==3){g.c(x+38,18,17,I);g.c(x+38,18,9,f)}
  g.t(x+16,72,15,s,I,700);if(k){g.c(x+94,-8,9,I);g.l(`M${x+90} -8l3 3l6 -6`,'#fff',2)}});
 g.r(-240,118,150,44,I,22);g.t(-165,145,15,'Далі','#fff',700,'middle');g.t(-70,145,14,'Пропустити','#666');
 g.side(()=>{g.arrow(-392,-284,20,I);g.r(-700,-150,300,300,'#fff');g.t(-676,-108,22,'Вітаємо!',I,800);g.t(-676,-84,12,'Кілька питань, і все готово','#666');g.r(-676,-60,252,40,'#f1f1ee',8);g.t(-662,-36,13,'Назва бізнесу','#666');g.r(-676,-10,252,40,'#f1f1ee',8);g.t(-662,14,13,'Сфера','#666');g.r(-676,90,110,38,I,19);g.t(-621,113,13,'Почати','#fff',700,'middle');
 g.arrow(284,392,-40,I);g.r(400,-150,300,300,'#fff');g.t(424,-108,22,'Перший звіт',I,800);[60,96,72,130,112,150].forEach((h,i)=>g.r(424+i*42,110-h,32,h,i==5?'#ffd43b':I,4));g.t(424,134,12,'Приклад даних','#666')})},
jorg(g){const C='#f2e6d8';
 g.r(-210,-210,420,420,'#3a2622');g.t(-186,-176,17,'JORG',C,800);g.t(186,-176,13,'Кошик',C,500,'end');
 g.ring(-38,-4,98,104,-18,'url(#gold)',26);g.ring(52,24,82,88,14,'url(#plat)',20);
 g.t(-186,182,26,'Двоє. Одна форма.',C,500);
 g.side(()=>{g.arrow(-340,-226,0,C);g.r(-590,-150,240,300,C);g.x(-574,-134,208,170,0,()=>{g.r(-574,-134,208,170,'#c98f6b');g.ring(-470,-50,54,58,-10,'url(#gold)',18)});g.t(-574,66,18,'Обручка з фаскою','#241a18',700);g.t(-574,88,12,'Жовте золото','#6d554c');g.r(-574,104,208,32,'#241a18');g.t(-470,124,12,'Обрати розмір',C,500,'middle');
 g.arrow(226,340,0,C);g.r(350,-150,240,300,C);g.t(370,-112,20,'Ваш розмір','#241a18',700);[15,15.5,16,16.5,17,17.5,18,18.5,19].forEach((n,i)=>{const x=370+(i%3)*70,y=-88+(i/3|0)*62;g.r(x,y,60,52,i==4?'#241a18':'#e2cfbb');g.t(x+30,y+32,15,String(n).replace('.',','),i==4?C:'#241a18',500,'middle')});g.t(370,126,12,'Як дізнатися свій розмір','#6d554c')})},
'tasty-bakery'(g){const D='#0B3924',L='#F5FDE2';
 const ph=(x,y,w,h)=>g.r(x,y,w,h,'#fff',0);
 ph(-116,-235,232,470);g.t(-102,-204,17,'Tasty Bakery',D,800);g.x(-104,-188,208,104,12,()=>{g.r(-104,-188,208,104,D,12);cake(g,52,-104,74,'#7a4326','#f3dcc0','#fff6e6');g.t(-92,-146,18,'Новинки',L,800);g.t(-92,-126,12,'Подивитися',L)});
 ['Торти','Брауні','Печиво'].forEach((s,i)=>{g.r(-104+i*71,-72,66,28,i?'#F1F2F4':D,8);g.t(-71+i*71,-54,12,s,i?'#495057':'#fff',500,'middle')});
 [['Снікерс','1,5 кг','#7a4326','#d9a25f','#4a2414'],['Полуничний','1,2 кг','#f6d3c8','#fff','#e8566f'],['Фісташковий','1,5 кг','#a9c46c','#f3f0d8','#7f9d45']].forEach(([n,k,a,b,c],i)=>{const y=-32+i*86;g.x(-104,y,92,76,10,()=>{g.r(-104,y,92,76,i==1?'#ffe9e4':L,10);cake(g,-58,y+66,56,a,b,c)});g.t(-2,y+22,14,n,'#000',700);g.t(-2,y+42,12,k,'#495057');g.t(-2,y+66,16,['980 ₴','860 ₴','1040 ₴'][i],D,700)});
 g.side(()=>{g.arrow(-252,-132,0,L);ph(-450,-190,190,380);g.t(-436,-158,18,'Категорії',D,800);['Торти','Тарти','Тістечка','Печиво','Брауні','Чізкейки'].forEach((s,i)=>{g.r(-438,-140+i*52,166,44,i?'#F1F2F4':D,8);g.t(-424,-113+i*52,16,s,i?'#000':L,800)});
 g.arrow(132,252,0,L);ph(262,-190,190,380);g.x(262,-190,190,170,0,()=>{g.r(262,-190,190,170,'#ffe9e4');cake(g,357,-44,120,'#f6d3c8','#fff','#e8566f')});g.t(276,14,18,'Полуничний',D,700);g.t(276,40,17,'860 ₴',D,700);['Склад','Зберігання','Термін'].forEach((s,i)=>{g.l(`M276 ${64+i*36}H438`,'#d9dcdf');g.t(276,87+i*36,13,s,'#000')})})},
nexus(g){const K='#0A0A0A',W='#F4F4F0';
 g.r(-360,-180,720,360,K);g.t(-336,-146,17,'NEXUS®',W,700);['Work','Services','About'].forEach((s,i)=>g.t(150+i*70,-146,12,s,W));
 g.raw(g.wire?`<circle cx="210" cy="10" r="118" fill="none" stroke="${G}"/><ellipse cx="210" cy="10" rx="50" ry="118" fill="none" stroke="${G}"/><ellipse cx="210" cy="10" rx="118" ry="44" fill="none" stroke="${G}"/>`:Array.from({length:19},(_,i)=>`<ellipse cx="210" cy="10" rx="${118*Math.abs(Math.cos(i*.174))}" ry="118" fill="none" stroke="#ff5b2e" stroke-width="1.4" transform="rotate(24 210 10)"/>`).join(''));
 g.t(-338,24,68,'GOOD DESIGN',W,500);g.t(-338,90,68,'IS INVISIBLE.',W,500);g.t(-336,152,12,'Digital Creative Studio, Kyiv','#858585');
 g.side(()=>{g.arrow(-480,-374,30,K);g.r(-790,-150,300,300,W);g.t(-770,-112,22,'What we do',K,500);['Digital design','Brand identity','Development'].forEach((s,i)=>{g.r(-770,-92+i*76,110,66,['#ff5b2e',K,'#c9c9c2'][i]);g.t(-646,-54+i*76,14,s,K)});
 g.arrow(374,480,30,K);g.r(490,-150,300,300,W);g.t(510,-112,22,'Selected work',K,500);g.x(510,-92,260,170,0,()=>{g.r(510,-92,260,170,K);g.t(640,12,54,'MONO',W,500,'middle')});g.t(510,106,14,'Digital Experience',K)})}};

const DEFS='<defs><linearGradient id="gold" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff1cf"/><stop offset=".35" stop-color="#d9a860"/><stop offset=".6" stop-color="#8a5a26"/><stop offset=".8" stop-color="#f6d79c"/><stop offset="1" stop-color="#a8733a"/></linearGradient><linearGradient id="plat" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#a9adb5"/><stop offset=".65" stop-color="#5d616a"/><stop offset=".85" stop-color="#eef0f4"/><stop offset="1" stop-color="#8b8f98"/></linearGradient></defs>';
/* o.wire: вайрфрейм; o.flow: ряд екранів; o.card: портретна картка 4:5 для телефону */
const src=(p,o={})=>{if(o.card&&(p.coverMobile||p.cover))return p.coverMobile||p.cover;if(p.cover&&!o.wire&&!o.flow&&!o.view)return p.cover;
 const [cx,cy,w,h]=o.view||(o.card?p.card:[0,0,...(o.flow||p.box)]),W=o.view?1245:o.card?1024:o.flow?2000:1488,H=Math.round(W*h/w);let a=draw(!!o.wire,ART[p.id],o.card||o.part=='side');if(o.part){const m=a.match(/<g class="side">.*<\/g>/s)?.[0]||'';if(o.part=='main')a=a.replace(m,'');if(o.part=='side')a=m}else if(o.card?!cx:p.solo&&!o.flow)a=a.replace(/<g class="side">.*<\/g>/s,'');
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${cx-w/2} ${cy-h/2} ${w} ${h}" font-family="Helvetica Neue,Arial,sans-serif">${DEFS}<rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" fill="${o.bg||(o.wire?'#fff':p.bg)}"/>${a}</svg>`)};

