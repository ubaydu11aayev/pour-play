// Retsept: miqdor kalkulyatori va damlash taymeri
{
const $=i=>document.getElementById(i),t=L.t,ML=300,RATIO={light:18,medium:50/3,strong:15};
let S={cups:1,str:'medium',us:/-(US|LR|MM)$/i.test(navigator.language)},run=0,base=0,shown=-1,tick=0,lock=null,audio=null;
try{const s=JSON.parse(localStorage.getItem('pp-recipe')||'{}');if(s.cups>=1&&s.cups<=6)S.cups=Math.round(s.cups);if(RATIO[s.str])S.str=s.str;if(typeof s.us==='boolean')S.us=s.us}catch{}
const water=()=>S.cups*ML,dose=()=>water()/RATIO[S.str];
const grams=g=>S.us?L.num(g/28.35,1)+' oz':L.num(Math.round(g))+(L.lang==='ru'?' г':' g');
const vol=m=>S.us?L.num(m/29.574,1)+' fl oz':L.num(m)+(L.lang==='ru'?' мл':' ml');
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
// ko'proq finjon sekinroq damlanadi: har finjonga 20 soniya
const total=()=>180+(S.cups-1)*20;
const plan=()=>{const T=total(),r=x=>Math.round(T*x/5)*5;return[[0,'s1',Math.min(dose()*2.5,water()*.2)],[r(.25),'s2',water()*.6],[r(.5),'s3',water()],[r(.75),'s4',0]]};
const now=()=>Math.min(total(),run?base+(Date.now()-run)/1000:base);
const label=()=>$('go').textContent=t(run?'pause':base>=total()||!base?'start':'resume');
function render(){
 $('cupsN').textContent=S.cups;$('less').disabled=S.cups<=1;$('plus').disabled=S.cups>=6;
 document.querySelectorAll('[name=str]').forEach(e=>e.checked=e.value===S.str);document.querySelectorAll('[name=unit]').forEach(e=>e.checked=(e.value==='us')===S.us);
 $('rC').textContent=grams(dose());$('rW').textContent=vol(water());$('rT').textContent=S.us?'199 °F':'93 °C';
 $('steps').innerHTML=plan().map(([s,k,w])=>`<li><time>${clock(s)}</time><span>${t(k,{w:grams(w)})}</span></li>`).join('');
 shown=-1;label();paint();try{localStorage.setItem('pp-recipe',JSON.stringify(S))}catch{}
}
function beep(n){if(!audio)return;try{for(let i=0;i<n;i++){const o=audio.createOscillator(),g=audio.createGain(),a=audio.currentTime+i*.22;o.frequency.value=n>1?880:660;g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.16,a+.02);g.gain.exponentialRampToValueAtTime(.0001,a+.18);o.connect(g).connect(audio.destination);o.start(a);o.stop(a+.2)}}catch{}navigator.vibrate&&navigator.vibrate(n>1?[120,80,120]:120)}
function paint(){
 const s=now(),T=total(),p=plan(),end=s>=T;let i=-1;if(run||base)p.forEach((x,n)=>{if(s>=x[0])i=n});if(end)i=4;
 $('clock').textContent=clock(s);$('arc').style.strokeDashoffset=1.003-s/T*1.003;
 if(i!==shown){[...$('steps').children].forEach((e,n)=>{e.classList.toggle('past',n<i);n===i?e.setAttribute('aria-current','step'):e.removeAttribute('aria-current')});
  $('say').textContent=i<0?'':end?t('done'):t(p[i][1],{w:grams(p[i][2])});if(run&&shown>=-1&&i>=0)beep(end?3:1);shown=i}
 if(end&&run){base=T;stop()}
}
function stop(){run=0;clearInterval(tick);lock&&lock.release().catch(()=>{});lock=null;label()}
async function wake(){try{lock=await navigator.wakeLock.request('screen');if(!run){lock.release();lock=null}}catch{}} // damlash paytida ekran o'chib qolmaydi
$('go').onclick=()=>{
 if(run){base=now();stop();paint();return}
 if(base>=total())base=0;try{audio=audio||new AudioContext();audio.resume()}catch{}
 shown=-1;run=Date.now();tick=setInterval(paint,200);label();paint();wake()};
$('again').onclick=()=>{base=0;stop();shown=-1;paint()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&run){paint();if(run)wake()}});
const change=f=>{f();base=0;stop();render()};
$('less').onclick=()=>change(()=>S.cups=Math.max(1,S.cups-1));$('plus').onclick=()=>change(()=>S.cups=Math.min(6,S.cups+1));
$('recipe').addEventListener('change',e=>{if(e.target.name==='str')change(()=>S.str=e.target.value);if(e.target.name==='unit'){S.us=e.target.value==='us';render()}});
L.on(render);render();
}
