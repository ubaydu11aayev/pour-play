// Tillar. Yangi til qo'shish: NAMES ga nomini, W dagi har qatorga shu tartibda tarjimasini qo'shing.
window.L=(()=>{
const NAMES={uz:'O‘zbekcha',en:'English',ru:'Русский',es:'Español',tr:'Türkçe'},ids=Object.keys(NAMES);
const W={
title:['Pour / Play — 3D qahva','Pour / Play — coffee in 3D','Pour / Play — кофе в 3D','Pour / Play — café en 3D','Pour / Play — 3D kahve'],
desc:['Donadan finjongacha: 3D qahva sayohati, retsept kalkulyatori va damlash taymeri.','From bean to cup: a 3D coffee journey with a recipe calculator and brew timer.','От зерна до чашки: 3D-путешествие, калькулятор рецепта и таймер заваривания.','Del grano a la taza: un viaje en 3D con calculadora de receta y temporizador.','Çekirdekten fincana: tarif hesaplayıcılı ve demleme zamanlayıcılı 3D kahve yolculuğu.'],
skip:['Qahvalarga o‘tish','Skip to coffees','Перейти к кофе','Ir a los cafés','Kahvelere geç'],
loading:['Damlanmoqda','Brewing','Завариваем','Preparando','Demleniyor'],
loadingA:['Sahifa yuklanmoqda','Page is loading','Страница загружается','Cargando la página','Sayfa yükleniyor'],
recipe:['Retsept','Recipe','Рецепт','Receta','Tarif'],
cart:['Savat','Cart','Корзина','Carrito','Sepet'],
menu:['Menyu','Menu','Меню','Menú','Menü'],
language:['Til','Language','Язык','Idioma','Dil'],
stages:['Bosqichlar','Stages','Этапы','Etapas','Aşamalar'],
grind:['Maydalash','Grind','Помол','Moler','Öğütme'],
pour:['Quyish','Pour','Пролив','Verter','Dökme'],
sip:['Ho‘plash','Sip','Глоток','Sorbo','Yudum'],
coffees:['Qahvalar','Coffees','Кофе','Cafés','Kahveler'],
crumb:['Qahva  ›  Tegirmon','Coffee  ›  Grinder','Кофе  ›  Кофемолка','Café  ›  Molinillo','Kahve  ›  Değirmen'],
intro:['Donani damlashdan oldin maydalang: hidi va ta’mi shunda eng kuchli bo‘ladi.','Grind right before you brew: that is when aroma and flavour are at their best.','Мелите зерно прямо перед завариванием: так аромат и вкус ярче всего.','Muele justo antes de preparar: es cuando el aroma y el sabor están en su punto.','Demlemeden hemen önce öğütün: aroma ve lezzet o an en yoğundur.'],
choose:['Qahva tanlash','Choose coffee','Выбрать кофе','Elegir café','Kahve seç'],
next:['Keyingi bosqich','Next stage','Следующий этап','Siguiente etapa','Sonraki aşama'],
spec:['18 g qahva, 300 ml suv, 93 °C','18 g coffee, 300 ml water, 93 °C','18 г кофе, 300 мл воды, 93 °C','18 g de café, 300 ml de agua, 93 °C','18 g kahve, 300 ml su, 93 °C'],
after:['3 daqiqadan keyin','3 minutes later','Через 3 минуты','3 minutos después','3 dakika sonra'],
sweet:['Issig‘i tushgani sari shirinligi ochiladi.','As it cools, the sweetness opens up.','Остывая, кофе раскрывает сладость.','Al enfriarse, aparece su dulzor.','Soğudukça tatlılığı ortaya çıkar.'],
addLong:['Savatga qo‘shish','Add to cart','Добавить в корзину','Añadir al carrito','Sepete ekle'],
add:['Savatga','Add','В корзину','Añadir','Ekle'],
added:['Qo‘shildi','Added','Готово','Añadido','Eklendi'],
select:['Tanlash','Select','Выбрать','Elegir','Seç'],
addA:['{n}: savatga qo‘shish','Add {n} to cart','{n}: в корзину','Añadir {n} al carrito','{n}: sepete ekle'],
selectA:['{n}: tanlash','Select {n}','Выбрать {n}','Elegir {n}','{n}: seç'],
loveA:['{n}: yoqdi','Like {n}','{n}: нравится','Me gusta {n}','{n}: beğen'],
lessA:['{n}: kamaytirish','Remove one {n}','{n}: убавить','Quitar un {n}','{n}: azalt'],
moreA:['{n}: ko‘paytirish','Add one {n}','{n}: добавить','Añadir un {n}','{n}: artır'],
total:['Jami','Total','Итого','Total','Toplam'],
demo:['Bu namuna sayt: buyurtma va to‘lov ulanmagan.','This is a demo site: ordering and payment are not connected.','Это демо-сайт: заказ и оплата не подключены.','Sitio de demostración: los pedidos y pagos no están activos.','Bu bir demo sitedir: sipariş ve ödeme bağlı değildir.'],
empty:['Savat hozircha bo‘sh.','Your cart is empty.','Корзина пока пуста.','Tu carrito está vacío.','Sepetiniz boş.'],
close:['Yopish','Close','Закрыть','Cerrar','Kapat'],
sample:['Qahvalar, narxlar va ta’m ko‘rsatkichlari namuna uchun yozilgan.','Coffees, prices and taste profiles are sample data.','Кофе, цены и вкусовые профили приведены для примера.','Los cafés, precios y perfiles de sabor son datos de ejemplo.','Kahveler, fiyatlar ve tat profilleri örnek verilerdir.'],
d_yirga:['Yasmin, limon va asal','Jasmine, lemon and honey','Жасмин, лимон и мёд','Jazmín, limón y miel','Yasemin, limon ve bal'],
d_nyeri:['Smorodina va karamel','Blackcurrant and caramel','Смородина и карамель','Grosella negra y caramelo','Frenk üzümü ve karamel'],
d_huila:['Qizil olma va yong‘oq','Red apple and nuts','Красное яблоко и орех','Manzana roja y nueces','Kırmızı elma ve fındık'],
d_santos:['Shokolad va yeryong‘oq','Chocolate and peanut','Шоколад и арахис','Chocolate y cacahuete','Çikolata ve yer fıstığı'],
d_gayo:['Achchiq shokolad, ziravor','Dark chocolate and spice','Тёмный шоколад, специи','Chocolate negro y especias','Bitter çikolata, baharat'],
rLead:['Finjon sonini tanlang, taymerni bosing va ko‘rsatmaga qarab quying.','Pick your cups, start the timer and pour along.','Выберите число чашек, запустите таймер и наливайте по шагам.','Elige las tazas, inicia el temporizador y vierte paso a paso.','Fincan sayısını seçin, zamanlayıcıyı başlatın ve adımları izleyin.'],
yours:['Sizning qahvangiz','Your coffee','Ваш кофе','Tu café','Kahveniz'],
acid:['Nordonlik','Acidity','Кислотность','Acidez','Asidite'],
sugar:['Shirinlik','Sweetness','Сладость','Dulzor','Tatlılık'],
body:['Quyuqlik','Body','Плотность','Cuerpo','Gövde'],
amount:['Miqdor','Amounts','Пропорции','Cantidades','Ölçüler'],
cups:['Finjon','Cups','Чашки','Tazas','Fincan'],
fewer:['Finjonni kamaytirish','Fewer cups','Меньше чашек','Menos tazas','Daha az fincan'],
more:['Finjonni ko‘paytirish','More cups','Больше чашек','Más tazas','Daha çok fincan'],
strength:['Kuchi','Strength','Крепость','Intensidad','Sertlik'],
light:['Yengil','Light','Мягкий','Suave','Hafif'],
medium:['O‘rtacha','Balanced','Средний','Medio','Dengeli'],
strong:['Kuchli','Strong','Крепкий','Fuerte','Sert'],
units:['O‘lchov birligi','Units','Единицы','Unidades','Birimler'],
coffee:['Qahva','Coffee','Кофе','Café','Kahve'],
water:['Suv','Water','Вода','Agua','Su'],
temp:['Harorat','Temperature','Температура','Temperatura','Sıcaklık'],
timer:['Taymer','Timer','Таймер','Temporizador','Zamanlayıcı'],
start:['Boshlash','Start','Старт','Iniciar','Başlat'],
pause:['To‘xtatish','Pause','Пауза','Pausar','Duraklat'],
resume:['Davom etish','Resume','Продолжить','Seguir','Devam et'],
reset:['Qaytadan','Reset','Сброс','Reiniciar','Sıfırla'],
s1:['Namlang, {w} gacha','Bloom, up to {w}','Смочите, до {w}','Humedece, hasta {w}','Islatın, {w} olana dek'],
s2:['Aylantirib quying, {w} gacha','Pour in circles, up to {w}','Лейте по кругу, до {w}','Vierte en círculos, hasta {w}','Dairesel dökün, {w} olana dek'],
s3:['Oxirigacha quying, {w}','Finish the pour, {w}','Долейте до {w}','Termina de verter, {w}','Dökmeyi bitirin, {w}'],
s4:['Tomib bo‘lishini kuting','Let it drip through','Дождитесь стекания','Deja que gotee','Süzülmesini bekleyin'],
done:['Tayyor. Yoqimli ishtaha!','Ready. Enjoy!','Готово. Приятного!','Listo. ¡Disfruta!','Hazır. Afiyet olsun!']};
const read=k=>{try{return localStorage.getItem(k)}catch{}};
const ask=new URLSearchParams(location.search).get('lang'),pick=x=>ids.includes(x)&&x;
let cur=pick(ask)||pick(read('pp-lang'))||(navigator.languages||[]).map(x=>x.slice(0,2).toLowerCase()).find(pick)||'en';
const subs=[],t=(k,v={})=>{const r=W[k];return r?(r[ids.indexOf(cur)]||r[1]).replace(/\{(\w+)\}/g,(_,x)=>v[x]??''):k};
// data-l="kalit" matnni, data-la="kalit|nom" aria-label ni almashtiradi
function apply(root=document){
 root.querySelectorAll('[data-l]').forEach(e=>e.textContent=t(e.dataset.l));
 root.querySelectorAll('[data-la]').forEach(e=>{const[k,n]=e.dataset.la.split('|');e.setAttribute('aria-label',t(k,{n}))})}
function set(x){
 if(pick(x)&&x!==cur){cur=x;try{localStorage.setItem('pp-lang',x)}catch{}}
 document.documentElement.lang=cur;document.title=t('title');document.querySelector('meta[name=description]').content=t('desc');
 document.querySelectorAll('.lang').forEach(s=>s.value=cur);apply();subs.forEach(f=>f(cur))}
document.querySelectorAll('.lang').forEach(s=>{s.innerHTML=ids.map(i=>`<option value="${i}" lang="${i}">${NAMES[i]}</option>`).join('');s.onchange=()=>set(s.value)});
set(cur);
const num=(n,d=0)=>new Intl.NumberFormat(cur,{maximumFractionDigits:d,minimumFractionDigits:d}).format(n);
const group=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0');
return{t,set,apply,num,on:f=>subs.push(f),get lang(){return cur},
 money:n=>cur==='uz'?group(n)+' so‘m':cur==='ru'?group(n)+' сум':new Intl.NumberFormat(cur,{style:'currency',currency:'UZS',currencyDisplay:'code',maximumFractionDigits:0}).format(n)};
})();
