// Scroll, kartochkalar va savat
{
const $=i=>document.getElementById(i),cl=x=>Math.max(0,Math.min(1,x)),mv=(t,a,b)=>{const x=cl((t-a)/(b-a));return x*x*(3-2*x)};
const still=matchMedia('(prefers-reduced-motion:reduce)'),phone=matchMedia('(max-width:759px)');
const story=$('story'),stage=$('stage'),worlds=[...document.querySelectorAll('.world')];
let k=1,off=0,span=1,cur=0,scene=null,bags=null,W=0,H=0,dt=0,mx=0,my=0,px=0,py=0;
let live=false,full=false; // live: birinchi sahna tayyor, full: hamma sahna tayyor

const camera=t=>570*mv(t,.09,.24)+930*mv(t,.33,.47)+750*mv(t,.68,.8)+1000*mv(t,.87,.98);
const fades=[...document.querySelectorAll('.small,.intro')],bigs=[...document.querySelectorAll('.big')];
let sea=false;const head=()=>document.documentElement.classList.toggle('dark',sea||below);
function draw(time){
 const c=camera(cur);
 // matn yuqori qatorga yetganda so'nadi, ulkan so'z esa sahnasi kelganda chiqadi
 for(const e of fades)e.style.opacity=cl(((e.offsetTop/k-c+off)*k-(e.offsetHeight>60?-40:12))/45)*(phone.matches&&e.classList.contains('intro')?1-mv(cur,.05,.12):1);
 for(const e of bigs)e.style.opacity=mv(cur,.05,.13);
 for(const w of worlds)w.style.transform=`translate3d(0,${(off-c)*k}px,0)`;
 sea=c-off+40/k>2950&&c-off+30/k<(phone.matches?3135:3265);head();mark(cur);
 live&&scene.draw(cur,c,time,px,py);
}
function size(){
 W=stage.clientWidth;H=stage.clientHeight;
 k=phone.matches?Math.min(H/1000,W/480):Math.min(H/900,W/1060);
 off=phone.matches?100:0;
 document.documentElement.style.setProperty('--u',k);span=story.offsetHeight-H;
 document.querySelectorAll('#story>i').forEach(i=>i.style.top=i.dataset.t*span+'px');
 scene&&scene.size(W,H,k,off);place();draw(performance.now()/1000);
}
const goal=()=>cl((scrollY-story.offsetTop)/span);
let last=-1,vis=true,was=0,slow=0,q=Math.min(devicePixelRatio||1,phone.matches?1.5:2);
function loop(ms){
 requestAnimationFrame(loop);if(!vis)return;
 const g=full?goal():Math.min(goal(),FIRST),d=g-cur;dt=Math.min(.5,(ms-was)/1000);was=ms;
 cur=still.matches||Math.abs(d)<.0002?g:cur+d*(1-Math.exp(-dt*7));
 // kompyuter sekin bo'lsa, tasvir aniqligini biroz pasaytiradi
 if(full)slow=dt>.03&&dt<.2?slow+1:Math.max(0,slow-1);if(slow>40&&q>.8&&scene){q=Math.max(.8,q*.8);slow=0;scene.quality(q)}
 const f=1-Math.exp(-dt*4);px+=(mx-px)*f;py+=(my-py)*f;
 const fresh=full&&bags&&cur>.86&&bags.draw(sel,ms/1000,dt,still.matches);
 if(still.matches&&cur===last&&!fresh)return;last=cur;if(fresh)picture();draw(still.matches?0:ms/1000);
}
// sichqoncha harakati kamerani ozgina suradi (telefonda va "kam harakat" rejimida o'chiq)
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!still.matches){
 addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>mx=my=0)}
const io=new IntersectionObserver(e=>vis=e[0].isIntersecting);io.observe(stage);

/* ---- Qahvalar: nom, narx, rang va ta'm (nordonlik, shirinlik, quyuqlik, 1-5) shu yerda; tavsifi lang.js da: d_<id> ---- */
const C=[
 {id:'yirga',tag:'Origin',n:'Yirgacheffe',p:98000,c:'#86b3bf',v:[5,4,2]},
 {id:'nyeri',tag:'Roast',n:'Nyeri',p:105000,c:'#b9474c',v:[5,3,3]},
 {id:'huila',tag:'House',n:'Huila',p:89000,c:'#cf8f45',v:[3,4,3]},
 {id:'santos',tag:'Flavor',n:'Santos',p:76000,c:'#b9a47f',v:[2,3,4]},
 {id:'gayo',tag:'Dark',n:'Gayo',p:92000,c:'#5b3d30',v:[1,2,5]}];
for(const c of C)Object.defineProperty(c,'d',{get:()=>L.t('d_'+c.id)});
const som=L.money;
let sel=1,cart={},love={};
try{const s=JSON.parse(localStorage.getItem('pp-cart')||'{}');for(const c of C)if(s[c.id]>0)cart[c.id]=Math.min(99,Math.floor(s[c.id])||0);love=JSON.parse(localStorage.getItem('pp-love')||'{}')||{}}catch{}
const bag=c=>`<svg class="bag" viewBox="0 0 200 140" aria-hidden="true"><defs><linearGradient id="b-${c.id}"><stop stop-color="#fff" stop-opacity=".28"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-opacity=".34"/></linearGradient></defs><ellipse cx="112" cy="129" rx="56" ry="6" fill="#5a2f1a" opacity=".25"/><path id="p-${c.id}" d="M66 12H134L137 34 141 122Q141 130 133 130H67Q59 130 59 122L63 34Z" fill="${c.c}"/><path d="M66 12H134L137 34 141 122Q141 130 133 130H67Q59 130 59 122L63 34Z" fill="url(#b-${c.id})"/><path d="M65 22H135M63 34H137" stroke="#000" stroke-opacity=".2" stroke-width="1.5"/><path d="M70 38Q76 80 68 126M131 38Q124 84 133 124" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none"/><rect x="76" y="58" width="48" height="44" rx="2" fill="#f7f0e4"/><path d="M82 82h36M82 88h28M82 94h32" stroke="#33190f" stroke-opacity=".45" stroke-width="1.6"/><text x="100" y="74" text-anchor="middle" font-size="9.5" fill="#33190f" style="font-family:var(--title)">${c.n}</text></svg>`;
$('ring').innerHTML=C.map((c,i)=>`<article class="card" data-i="${i}"><div class="tag">${c.tag}<button class="heart" data-love="${c.id}" aria-pressed="${!!love[c.id]}" data-la="loveA|${c.n}"><svg viewBox="0 0 24 24"><path d="M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z"/></svg></button></div>${bag(c)}<h3>${c.n}</h3><p data-l="d_${c.id}"></p><p><b data-p="${c.p}"></b></p><div class="two"><button class="full" data-add="${c.id}" data-la="addA|${c.n}" data-l="add"></button><button data-sel="${i}" data-la="selectA|${c.n}" data-l="select"></button></div></article>`).join('');
$('dots').innerHTML=C.map((c,i)=>`<button data-sel="${i}" aria-label="${c.n}"></button>`).join('');
const choose=i=>{if(i!==sel){bags&&bags.spin(i);scene&&scene.kick()}sel=i;place();mine()};
// tanlangan kartochka finjonning chap yonida, qolganlari atrofida turadi
function place(){
 const small=phone.matches,far=Math.min(500,W/k/2-140);
 document.querySelectorAll('.card').forEach((e,i)=>{
  const s=(i-sel+C.length)%C.length;
  const big=[[-275,535,1,3,3,1],[318,515,1,-3,2,1],[far+30,415,.82,-8,1,.72],[0,600,.6,0,0,0],[-far-10,465,.86,6,1,.75]][s];
  const sm=[[0,0,1,0,3,1],[205/k,14,.9,3,2,.8],[430/k,20,.8,0,0,0],[-430/k,20,.8,0,0,0],[-205/k,14,.9,-3,2,.8]][s];
  const[x,y,z,r,o,a]=small?sm:big,f=small?1:Math.max(.72,Math.min(1.2,k));
  e.style.transformOrigin='50% 0';e.style.transform=`translate(${x*k}px,${y*k}px) rotate(${r}deg) scale(${z*f})`;e.style.zIndex=o;e.style.opacity=a;e.inert=!a;
 });
 document.querySelectorAll('#dots button').forEach((b,i)=>b.setAttribute('aria-current',i===sel));
}
const toCart=id=>{cart[id]=Math.min(99,(cart[id]||0)+1);basket();scene&&!still.matches&&scene.pop()};
const said=(b,n)=>{b.textContent=L.t('added');$('live').textContent=n+': '+L.t('added');clearTimeout(b.tm);b.tm=setTimeout(()=>{b.textContent=L.t(b.dataset.l);$('live').textContent=''},1200)};
stage.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const q=b.dataset;
 if(q.add){toCart(q.add);said(b,C.find(c=>c.id===q.add).n)}
 else if(q.sel)choose(+q.sel)
 else if(q.love){love[q.love]=!love[q.love];b.setAttribute('aria-pressed',love[q.love]);try{localStorage.setItem('pp-love',JSON.stringify(love))}catch{}}
 else if(b.id==='pick'){toCart(C[sel].id);said(b,C[sel].n)}});
function basket(){
 const I=C.filter(c=>cart[c.id]);
 $('count').textContent=I.reduce((s,c)=>s+cart[c.id],0);$('total').textContent=som(I.reduce((s,c)=>s+cart[c.id]*c.p,0));
 $('lines').innerHTML=I.map(c=>`<div class="item">${bags?`<img src="${bags.image(C.indexOf(c)).toDataURL()}" alt="">`:`<i style="background:${c.c}"></i>`}<span>${c.n}<br>${som(c.p)}</span><button data-q="-1" data-c="${c.id}" data-la="lessA|${c.n}">−</button><b>${cart[c.id]}</b><button data-q="1" data-c="${c.id}" data-la="moreA|${c.n}">+</button></div>`).join('')||`<p>${L.t('empty')}</p>`;L.apply($('lines'));
 try{localStorage.setItem('pp-cart',JSON.stringify(cart))}catch{}
}
$('lines').onclick=e=>{const{q,c}=e.target.dataset;if(!q)return;cart[c]=Math.min(99,cart[c]+ +q);if(!cart[c])delete cart[c];basket();(document.querySelector(`[data-c="${c}"][data-q="${q}"]`)||$('close')).focus()};
$('open').onclick=()=>{basket();$('cart').showModal()};$('close').onclick=()=>$('cart').close();
$('cart').onclick=e=>{if(e.target===$('cart'))$('cart').close()};
const menu=o=>{$('menu').hidden=!o;$('menuB').setAttribute('aria-expanded',o)};
$('menuB').onclick=e=>{e.stopPropagation();menu($('menu').hidden)};
addEventListener('click',()=>menu(false));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* ---- Tanlangan qahva paneli (retsept bo'limi) ---- */
$('swatch').innerHTML=C.map((c,i)=>`<button data-i="${i}" style="--c:${c.c}" data-la="selectA|${c.n}"></button>`).join('');
$('swatch').onclick=e=>{const i=e.target.dataset.i;if(i)choose(+i)};
const picture=()=>{const g=$('shot').getContext('2d'),c=C[sel];g.clearRect(0,0,440,300);if(bags)g.drawImage(bags.image(sel),0,0);else{g.fillStyle=c.c;g.fillRect(150,40,140,210)}};
function mine(){const c=C[sel];$('mName').textContent=c.n;$('mDesc').textContent=c.d;c.v.forEach((v,i)=>{$('v'+i).textContent=v+'/5';$('v'+i).style.setProperty('--v',v/5)});
 [...$('swatch').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===sel));picture()}
const words=()=>{document.querySelectorAll('[data-p]').forEach(e=>e.textContent=som(+e.dataset.p));basket();mine()};
L.on(()=>{words();bags&&bags.relabel()});L.apply(stage);L.apply($('swatch'));words();

/* ---- Klaviatura, barmoq bilan surish va bosqich ko'rsatkichi ---- */
const turn=d=>choose((sel+d+C.length)%C.length);
$('ring').addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();turn(d)}});
let sx=null,sy=0;$('ring').addEventListener('pointerdown',e=>{sx=e.pointerType==='touch'&&!e.target.closest('canvas')?e.clientX:null;sy=e.clientY});
$('ring').addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(Math.abs(d)>40&&Math.abs(d)>Math.abs(e.clientY-sy))turn(d<0?1:-1)});
// Tab bilan ko'rinmayotgan tugmaga o'tilsa, sahifa o'sha sahnaga boradi
stage.addEventListener('scroll',()=>{stage.scrollTop=stage.scrollLeft=0});
stage.addEventListener('focusin',e=>{stage.scrollTop=0;const at=e.target.closest('.intro')?0:1;if(e.target.matches(':focus-visible')&&Math.abs(goal()-at)>.08)scrollTo(0,story.offsetTop+at*span)});
const rail=[...document.querySelectorAll('#rail a')];let railAt=-1,below=false;
const mark=t=>{const i=t<.38?0:t<.77?1:t<.93?2:3;if(i!==railAt){railAt=i;rail.forEach((a,n)=>n===i?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current'))}};
new IntersectionObserver(e=>{below=e[0].isIntersecting;head()},{rootMargin:'-40px 0px -95% 0px'}).observe($('recipe'));
new IntersectionObserver(e=>$('rail').classList.toggle('off',e[0].isIntersecting),{rootMargin:'0px 0px -45% 0px'}).observe($('recipe'));

/* ---- Ishga tushirish: yuklanish ekrani har bosqichda to'lib boradi ---- */
const loader=$('loader'),step=x=>{loader.style.setProperty('--p',x);$('pct').textContent=Math.round(x*100)+'%'};
const breathe=()=>new Promise(r=>{const t=setTimeout(r,120);requestAnimationFrame(()=>setTimeout(()=>{clearTimeout(t);r()},0))}); // brauzerga ekranni yangilashga vaqt beradi
const FIRST=.2; // birinchi sahna tugaydigan joy: qolganlari tayyor bo'lguncha animatsiya shu yerda kutadi
const reveal=()=>{step(1);performance.mark('pp-ready');setTimeout(()=>{loader.classList.add('done');setTimeout(()=>loader.remove(),700)},still.matches?0:200)};
// qolgan sahnalar va 3D paketlar
async function rest(onp){
 try{bags=makeBags(C,scene.renderer,scene.env);document.querySelectorAll('.card').forEach((e,i)=>bags.mount(e,i,choose))}catch(e){bags=null;console.warn('3D paketlar ishga tushmadi:',e)} // xato bo'lsa SVG rasm qoladi
 await breathe();await scene.prepare(false,bags?[[bags.scene,bags.cam]]:[],onp);
 // har sahnani bir martadan chizib qo'yadi, shunda scroll paytida qotmaydi
 for(const t of[.33,.63,.84,1]){const now=still.matches?0:performance.now()/1000;scene.draw(t,camera(t),now);draw(now);await breathe()}
 if(bags){bags.draw(sel,0,0,true);basket();picture()}draw(still.matches?0:performance.now()/1000);
}
async function boot(){
 basket();size();step(.15);await breathe();
 // sahifa o'rtasida yoki #cup kabi havola bilan ochilsa, hammasi yuklanish ekrani ostida tayyorlanadi
 const aim=document.querySelector(`#story>i[id="${CSS.escape(location.hash.slice(1))}"]`);let deep=goal()>FIRST||!!aim&&+aim.dataset.t>FIRST;
 try{
  scene=makeScene($('gl'),phone.matches);step(.5);size();await breathe();
  await scene.prepare(true,[],x=>step(.5+(deep?.15:.4)*x));cur=Math.min(goal(),FIRST);live=true;draw(0);deep=deep||goal()>FIRST;
  if(deep)await rest(x=>step(.65+.3*x));
 }catch(e){live=false;scene=bags=null;console.warn('3D ishga tushmadi:',e)}
 full=deep||!scene;cur=full?goal():Math.min(goal(),FIRST);draw(0);
 new ResizeObserver(size).observe(stage);
 phone.addEventListener('change',()=>location.reload()); // sahna telefon/kompyuter uchun boshqacha quriladi
 requestAnimationFrame(loop);reveal();
 if(!full){await new Promise(r=>setTimeout(r,60));try{await rest(()=>{})}catch(e){console.warn('Sahnalarni oldindan tayyorlab bo‘lmadi:',e)}full=true}
 performance.mark('pp-full');
 // offline rejim: internet yo'q bo'lsa ham sayt ochiladi
 if('serviceWorker'in navigator&&isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
boot();
}
