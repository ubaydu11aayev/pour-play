// Kartochkalardagi 3D qahva paketlari. Asosiy sahnaning rendereri ularni navbat bilan chizadi,
// natija kartochkaga ko'chiriladi. Shu sabab ikkinchi WebGL oynasi kerak emas.
window.makeBags=function(list,R,env){
const T3=THREE,W=440,H=300,PI=Math.PI,cl=x=>Math.max(0,Math.min(1,x));
const S=new T3.Scene(),cam=new T3.PerspectiveCamera(22,W/H,1,30);cam.position.set(0,.55,7.1);cam.lookAt(0,0,0);
S.environment=env();
R.domElement.addEventListener('webglcontextrestored',()=>items.forEach(o=>o.dirty=true));
const sun=new T3.DirectionalLight('#fff0dc',1.3);sun.position.set(-3,4,6);S.add(sun);

// paket shakli: pasti to'la, tepasi yassi, yuzasi biroz g'ijim
const geo=new T3.BoxGeometry(1.42,2,.72,36,48,14);{const p=geo.attributes.position;for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const h=y+1,top=cl((h-1.15)/.6),t=top*top*(3-2*top),mid=Math.sin(cl(h/1.75)*PI);
 const side=1-(x/.71)**2;
 z*=(1-.93*t);z+=Math.sign(z)*(.1*mid*side*(1-t));z+=(.014*Math.sin(x*9+y*5)+.01*Math.sin(y*17-x*6))*(.4+t);
 x*=1-.05*mid+.03*t;x+=.012*Math.sin(y*13);
 p.setXYZ(i,x,y,z)}geo.computeVertexNormals()}
const tie=new T3.BoxGeometry(1.54,.1,.1),valve=new T3.CylinderGeometry(.07,.07,.03,24),shadow=new T3.PlaneGeometry(3,1.3);
const canvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=4;return t};
const shadowM=new T3.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,map:canvas(128,128,g=>{const q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(70,32,14,.6)');q.addColorStop(1,'rgba(70,32,14,0)');g.fillStyle=q;g.fillRect(0,0,128,128)})});
const metal=new T3.MeshStandardMaterial({color:'#d8c9b0',metalness:.9,roughness:.35});
const front=c=>canvas(512,720,g=>{
 g.fillStyle=c.c;g.fillRect(0,0,512,720);
 g.fillStyle='#ffffff26';for(let i=0;i<4;i++){g.beginPath();g.arc(256,720,330-i*62,PI,0);g.lineWidth=20;g.strokeStyle=i%2?'#33190f30':'#fff3e040';g.stroke()}
 g.fillStyle='#f7f0e4';g.fillRect(76,236,360,270);g.strokeStyle='#33190f';g.lineWidth=3;g.strokeRect(90,250,332,242);
 g.fillStyle='#33190f';g.textAlign='center';let s=78;do g.font=`${s-=2}px "Spicy Rice",serif`;while(g.measureText(c.n).width>300);g.fillText(c.n,256,350);
 g.font='500 25px Figtree,sans-serif';g.fillText(c.d,256,404,310);g.font='700 23px Figtree,sans-serif';g.fillStyle='#b9623f';g.fillText('POUR / PLAY  ·  250 g',256,458,310)});
const items=list.map((c,i)=>{
 const g=new T3.Group(),side=new T3.MeshStandardMaterial({color:c.c,envMapIntensity:.5,roughness:.42,metalness:.12}),face=new T3.MeshStandardMaterial({envMapIntensity:.5,roughness:.42,metalness:.12,map:front(c)});
 g.add(new T3.Mesh(geo,[side,side,side,side,face,side]));
 const t=new T3.Mesh(tie,metal);t.position.y=.84;g.add(t);
 const v=new T3.Mesh(valve,metal);v.rotation.x=PI/2;v.position.set(0,.5,.33);g.add(v);
 const s=new T3.Mesh(shadow,shadowM);s.rotation.x=-PI/2;s.position.y=-1;s.renderOrder=-1;
 const w=new T3.Group();w.add(g,s);w.visible=false;S.add(w);
 const out=document.createElement('canvas');out.className='bag';out.width=W;out.height=H;out.setAttribute('aria-hidden','true');
 return{c,w,g,face,out,ctx:out.getContext('2d'),yaw:-.45,vel:0,drag:false,hover:false,dirty:true,i}});
const paint=o=>{o.w.visible=true;o.g.rotation.y=o.yaw;
 const v=R.domElement,r=R.getPixelRatio(),w=Math.min(W,v.width),h=Math.round(w*H/W),ex=R.toneMappingExposure;
 S.environment=env();R.toneMappingExposure=.82;R.setViewport(0,0,w/r,h/r);R.render(S,cam);R.toneMappingExposure=ex;R.setViewport(0,0,v.width/r,v.height/r);
 o.w.visible=false;o.ctx.clearRect(0,0,W,H);o.ctx.drawImage(v,0,v.height-h,w,h,0,0,W,H);o.dirty=false};
// shriftlar yuklangach yorliqlar qayta chiziladi
const relabel=()=>items.forEach(o=>{o.face.map.dispose();o.face.map=front(o.c);o.dirty=true});
if(document.fonts)Promise.all(['40px "Spicy Rice"','500 20px Figtree','700 20px Figtree'].map(f=>document.fonts.load(f))).then(relabel).catch(()=>{});
return{
 scene:S,cam,relabel,image:i=>items[i].out,
 mount(card,i,onTap){const o=items[i],e=o.out;let x0=0,moved=0;card.querySelector('.bag').replaceWith(e);
  e.onpointerenter=()=>o.hover=true;e.onpointerleave=()=>o.hover=false;
  e.onpointerdown=v=>{o.drag=true;x0=v.clientX;moved=0;e.setPointerCapture(v.pointerId)};
  e.onpointermove=v=>{if(!o.drag)return;const d=v.clientX-x0;x0=v.clientX;moved+=Math.abs(d);o.yaw+=d*.018;o.vel=d*.5;o.dirty=true};
  e.onpointerup=()=>{o.drag=false;if(moved<5)onTap(i)};e.onpointercancel=()=>o.drag=false},
 spin(i){items[i].vel=9},
 // faqat tanlangan, ushlangan yoki hali to'xtamagan paket chiziladi; chizilgan bo'lsa true qaytadi
 draw(sel,time,dt,still){let n=0;for(const o of items){
  if(!o.drag&&!still){
   if(Math.abs(o.vel)>.05){o.yaw+=o.vel*dt;o.vel*=Math.exp(-dt*2.4);o.dirty=true}
   else{const rest=o.i===sel?.42*Math.sin(time*.9):o.hover?.35:-.45,near=rest+2*PI*Math.round((o.yaw-rest)/(2*PI)),d=near-o.yaw;if(Math.abs(d)>.002){o.yaw+=d*(1-Math.exp(-dt*4));o.dirty=true}}}
  if(o.dirty){paint(o);n++}}return n>0}
}};
