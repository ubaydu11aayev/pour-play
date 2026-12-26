// 3D sahna (Three.js). 1 birlik = 100 "dunyo pikseli", y pastga qarab o'sadi: Y(y) = -y/100.
// Studiya yorug'ligi: metall va shisha shu panellarni aks ettiradi (paketlar ham shundan foydalanadi)
window.studioLight=function(R){
const T3=THREE,e=new T3.Scene(),box=(w,h,d,x,y,z,c,i)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),new T3.MeshBasicMaterial({color:new T3.Color(c).multiplyScalar(i),side:T3.DoubleSide}));m.position.set(x,y,z);e.add(m)};
box(30,30,30,0,0,0,'#c9a88c',.55);box(.2,12,9,-11,3,3,'#fff4e4',7);box(.2,14,3,11,0,5,'#ffeeda',4);box(12,.2,10,0,12,0,'#fff',4);box(5,16,.2,4,0,13,'#2b1a12',1);box(4,16,.2,-7,0,13,'#3b261b',1);box(30,.2,30,0,-12,0,'#8a6a55',.5);
const p=new T3.PMREMGenerator(R),t=p.fromScene(e,.02).texture;p.dispose();return t};
window.makeScene=function(canvas,small){
const T3=THREE,PI=Math.PI,Y=y=>-y/100;
T3.ColorManagement.legacyMode=false;
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const cl=x=>Math.max(0,Math.min(1,x)),seg=(t,a,b)=>cl((t-a)/(b-a)),mix=(a,b,x)=>a+(b-a)*x,mv=(t,a,b)=>{const x=seg(t,a,b);return x*x*(3-2*x)};
const R=new T3.WebGLRenderer({canvas,alpha:true,antialias:true});
R.debug.checkShaderErrors=false; // xatoni kutish shaderlarni navbatga qo'yib qo'yadi
R.outputEncoding=T3.sRGBEncoding;R.toneMapping=T3.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
R.shadowMap.enabled=true;R.shadowMap.type=T3.PCFSoftShadowMap;
const S=new T3.Scene(),cam=new T3.PerspectiveCamera(20,1,1,80);

S.environment=studioLight(R);
// videokarta uzilib qayta ulansa, aks etish xaritasi qayta tayyorlanadi
canvas.addEventListener('webglcontextrestored',()=>S.environment=studioLight(R));
const sun=new T3.DirectionalLight('#fff0dc',1.6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.radius=6;sun.shadow.bias=-.0008;sun.shadow.normalBias=.03;
Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:40});S.add(sun,sun.target);

/* Materiallar */
const std=o=>new T3.MeshStandardMaterial(o);
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.encoding=T3.sRGBEncoding;return t};
const grain=tex(256,256,(g,w,h)=>{g.fillStyle='#808080';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=rnd()*255|0;g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(rnd()*w,rnd()*h,2,2)}});
const dents=tex(512,512,(g,w,h)=>{g.fillStyle='#888';g.fillRect(0,0,w,h);for(let y=0;y<9;y++)for(let x=0;x<9;x++){const X=(x+(y%2)/2+.25)*w/9,Q=(y+.5)*h/9,q=g.createRadialGradient(X,Q,2,X,Q,36);q.addColorStop(0,'#111');q.addColorStop(1,'#8880');g.fillStyle=q;g.fillRect(X-40,Q-40,80,80)}});
const steel=std({color:'#b9b4ad',metalness:1,roughness:.24}),dark=std({color:'#2a2522',metalness:.75,roughness:.42}),black=std({color:'#141110',metalness:.3,roughness:.38}),copper=std({color:'#8a5b41',metalness:1,roughness:.35}),
 clay=std({color:'#a4583a',roughness:.86,bumpMap:grain,bumpScale:.008}),clayIn=std({color:'#7d3f28',roughness:.95,side:T3.DoubleSide}),liquid=std({color:'#2a0e05',roughness:.08,metalness:.1});
const hammered=std({color:'#c6c1ba',metalness:1,roughness:.2,bumpMap:dents,bumpScale:.09});
// shisha: chetlari va yaltirashlari ko'rinadi, o'rtasi shaffof
const glass=(color,op,edge)=>{const m=new T3.MeshStandardMaterial({color,roughness:.06,metalness:.05,transparent:true,opacity:op,depthWrite:false,side:T3.DoubleSide});
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <output_fragment>',`float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.2);vec3 sp=reflectedLight.directSpecular+reflectedLight.indirectSpecular;diffuseColor.a=clamp(opacity+fr*${edge.toFixed(2)}+max(sp.r-.25,0.)*.7,0.,1.);\n#include <output_fragment>`)};return m};
const clear=glass('#d9c9ba',.09,.75),smoke=glass('#a37b66',.2,.45),water=glass('#ffffff',.22,.6);

const add=(p,g,m,x=0,y=0,z=0)=>{const o=new T3.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=!m.transparent;p.add(o);return o};
const lathe=(pts,seg=72,a=0,l=PI*2)=>new T3.LatheGeometry(pts.map(p=>new T3.Vector2(...p)),seg,a,l);
const smooth=(pts,n=60)=>new T3.SplineCurve(pts.map(p=>new T3.Vector2(...p))).getPoints(n).map(p=>[Math.max(0,p.x),p.y]);
const curve=pts=>new T3.CatmullRomCurve3(pts.map(p=>new T3.Vector3(...p)));
const tube=(pts,r,n=60)=>new T3.TubeGeometry(curve(pts),n,r,14);
const group=(p,x=0,y=0,z=0)=>{const g=new T3.Group();g.position.set(x,y,z);p.add(g);return g};
const shadowTex=tex(128,128,(g)=>{const q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(70,32,14,.62)');q.addColorStop(1,'rgba(70,32,14,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const blob=(x,y,z,w,h,o=1)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:o,depthWrite:false,toneMapped:false}));m.position.set(x,y,z);m.renderOrder=-1;S.add(m);return m};

/* Qahva donasi */
const beanG=new T3.SphereGeometry(1,28,20);{const p=beanG.attributes.position,c=[];for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=0;
 if(z>0){const s=y-.13*Math.sin(x*3.1);k=Math.exp(-(s*s)/.012);z=z*.62-k*.3*(1-x*x*.7)}
 p.setXYZ(i,x*.205,y*.145,z*.125);const v=1-.72*k;c.push(v,v,v)}
 beanG.setAttribute('color',new T3.Float32BufferAttribute(c,3));beanG.computeVertexNormals()}
const beanM=std({color:'#fff',roughness:.36,vertexColors:true});
const D=new T3.Object3D(),shade=['#3a1a0d','#442010','#2e1409','#4d2715'].map(c=>new T3.Color(c));
const beans=(p,n)=>{const m=new T3.InstancedMesh(beanG,beanM,n);for(let i=0;i<n;i++)m.setColorAt(i,shade[i%4]);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;p.add(m);return m};

/* ---------- 1. Tegirmon ---------- */
const G=group(S),hop=group(G);
const HP=[[1.5,Y(335)],[1.52,Y(420)],[1.42,Y(500)],[1.05,Y(575)],[.72,Y(630)],[.66,Y(652)]];
const hopR=y=>{for(let i=1;i<HP.length;i++)if(y>=HP[i][1])return mix(HP[i][0],HP[i-1][0],(y-HP[i][1])/(HP[i-1][1]-HP[i][1]));return .66};
add(hop,lathe(smooth(HP)),smoke).renderOrder=3;
add(hop,lathe([[1.44,Y(343)],[1.62,Y(343)],[1.64,Y(336)],[1.64,Y(322)],[1.6,Y(317)],[1.44,Y(317)],[1.44,Y(343)]]),black);
add(hop,lathe([[.6,Y(645)],[.82,Y(645)],[.84,Y(650)],[.84,Y(668)],[.8,Y(672)],[.8,Y(690)],[0,Y(690)]]),steel);
const knurl=(p,r,h,y,n,m)=>{add(p,new T3.CylinderGeometry(r-.03,r-.03,h,64),m,0,y);const q=new T3.InstancedMesh(new T3.BoxGeometry(.05,h*.86,.07),m,n);for(let i=0;i<n;i++){const a=i/n*PI*2;D.position.set(Math.sin(a)*r,y,Math.cos(a)*r);D.rotation.set(0,a,0);D.scale.set(1,1,1);D.updateMatrix();q.setMatrixAt(i,D.matrix)}p.add(q)};
knurl(hop,1.16,.17,Y(696),80,steel);
add(hop,new T3.CylinderGeometry(1.0,1.0,.1,64),dark,0,Y(709));
{const l=add(hop,new T3.CapsuleGeometry(.045,.75,6,12),black,1.3,Y(660),.3);l.rotation.z=PI/2;const e=add(hop,new T3.CapsuleGeometry(.075,.2,6,12),black,1.72,Y(660),.3);e.rotation.z=PI/2}
// donalar: ustma-ust turgan joylari oldindan topiladi, keyin har biri o'z joyiga tushadi
const slots=[];for(let y=Y(646);y<Y(440)&&slots.length<330;y+=.012)for(let q=0;q<5;q++){const r=Math.max(.05,hopR(y)-.2)*Math.sqrt(rnd()),a=rnd()*PI*2,s={x:Math.sin(a)*r,y,z:Math.cos(a)*r};let ok=true;for(let i=slots.length-1;i>=0&&i>slots.length-70;i--){const o=slots[i];if((o.x-s.x)**2+((o.y-s.y)*1.15)**2+(o.z-s.z)**2<.066){ok=false;break}}if(ok)slots.push(s)}
slots.forEach((s,i)=>{s.s=-.27+i/slots.length*.38;s.fx=(rnd()-.5)*1.7;s.fz=(rnd()-.5)*1.2;s.r=[rnd()*6,rnd()*6,rnd()*6];s.v=(rnd()-.5)*7});
const BM=beans(G,slots.length);

// ichki mexanizm
const core=group(G),spin=group(core);
add(core,lathe([[0,Y(722)],[.42,Y(722)],[.45,Y(726)],[.45,Y(748)],[.66,Y(752)],[.68,Y(758)],[.68,Y(772)],[.98,Y(778)],[1.02,Y(784)],[1.02,Y(812)],[.98,Y(818)],[.72,Y(824)],[.72,Y(842)],[1.0,Y(846)],[1.0,Y(860)],[.8,Y(872)],[.62,Y(884)],[0,Y(886)]]),std({color:'#6f6a65',metalness:1,roughness:.3}));
for(let i=0;i<10;i++){const a=i/10*PI*2;add(core,new T3.BoxGeometry(.2,.3,.16),steel,Math.sin(a)*1.0,Y(800),Math.cos(a)*1.0).rotation.y=a;add(core,new T3.CylinderGeometry(.045,.045,.1,12),black,Math.sin(a+.3)*.55,Y(750),Math.cos(a+.3)*.55)}
const fin=std({color:'#8b847d',metalness:1,roughness:.36});
add(spin,new T3.CylinderGeometry(.24,.24,.6,32),steel,0,Y(905));
add(spin,lathe([[0,Y(918)],[.36,Y(918)],[.4,Y(924)],[.4,Y(936)],[.52,Y(944)],[.98,Y(1015)],[1.0,Y(1024)],[0,Y(1024)]]),std({color:'#4d4642',metalness:1,roughness:.34}));
for(let i=0;i<18;i++){const p=[];for(let j=0;j<=10;j++){const t=j/10,a=i/18*PI*2+t*.95,r=mix(.5,1.0,t);p.push([Math.sin(a)*r,mix(Y(942),Y(1020),t),Math.cos(a)*r])}add(spin,tube(p,.036,16),fin)}
knurl(spin,1.1,.1,Y(1030),46,copper);add(core,lathe([[.7,Y(1038)],[1.06,Y(1038)],[1.06,Y(1046)],[.7,Y(1052)],[.7,Y(1038)]]),copper);

// korpusning ikki yarmi
const shell=(a)=>{const g=group(G),t=Y(712),b=Y(1130);add(g,lathe([[1.17,t],[1.28,t],[1.33,t-.05],[1.36,b+.05],[1.33,b],[1.17,b],[1.17,t]],48,a,PI),dark);
 for(const z of[-1,1]){const e=add(g,new T3.BoxGeometry(.02,t-b-.06,.17),black,0,(t+b)/2,z*1.255)}
 const sx=a?-1:1;for(const y of[790,1075]){const s=add(g,new T3.CylinderGeometry(.065,.065,.05,20),steel,sx*.28,Y(y),1.32);s.rotation.x=PI/2}return g};
const sl=shell(PI),sr=shell(0);
const dial=group(sl,-.52,Y(838),1.3);dial.rotation.y=-.1;
{const h=add(dial,new T3.CylinderGeometry(.78,.8,.42,72),std({color:'#77716b',metalness:1,roughness:.3}));h.rotation.x=PI/2;
 const q=new T3.InstancedMesh(new T3.BoxGeometry(.035,.05,.36),steel,90);for(let i=0;i<90;i++){const a=i/90*PI*2;D.position.set(Math.sin(a)*.8,Math.cos(a)*.8,0);D.rotation.set(0,0,-a);D.scale.set(1,1,1);D.updateMatrix();q.setMatrixAt(i,D.matrix)}dial.add(q);
 const face=tex(512,512,g=>{g.fillStyle='#171312';g.fillRect(0,0,512,512);g.translate(256,256);g.fillStyle='#efe6da';for(let i=0;i<24;i++){g.save();g.rotate(i/24*PI*2);g.fillRect(-(i%2?2:4),-222,i%2?4:8,i%2?26:52);g.restore()}g.font='600 34px Figtree,Arial';g.textAlign='center';g.fillText('18 g',112,12)});
 const f=add(dial,new T3.CircleGeometry(.7,64),std({map:face,roughness:.45}),0,0,.215)}
const hand=add(dial,new T3.BoxGeometry(.05,.34,.02),std({color:'#c9704a',roughness:.4}),0,0,.23);hand.geometry.translate(0,.17,0);

/* Kukun */
const PN=1500,PW=new T3.InstancedMesh(new T3.IcosahedronGeometry(1,0),std({color:'#fff',roughness:.95}),PN);PW.frustumCulled=false;PW.castShadow=true;S.add(PW);
const pw=Array.from({length:PN},(_,i)=>{PW.setColorAt(i,new T3.Color(['#2e1409','#40200f','#4f2917','#210d05'][i%4]));return{u:rnd(),a:rnd()*PI*2,r:Math.pow(rnd(),.7),s:.014+rnd()**3*.055,k:rnd()}});

/* ---------- 2. Quyish sahnasi ---------- */
const P=group(S);
const top=Y(1965),bot=Y(2232),H=top-bot,cr=t=>mix(.4,1.72,t); // konus radiusi
const dr=group(P,0,bot,0);dr.rotation.x=.12;
add(dr,lathe([[.36,0],[cr(.03),.08],[cr(.5),H*.5],[cr(.97),H*.97],[cr(1),H],[cr(1)-.03,H+.02]]),clear).renderOrder=6;
add(dr,new T3.TorusGeometry(cr(1),.028,12,96),glass('#fff',.35,.5),0,H).rotation.x=PI/2;
const rib=glass('#fffaf2',.42,.6);
for(let i=0;i<16;i++){const p=[];for(let j=0;j<=14;j++){const t=j/14*.93+.03,a=i/16*PI*2+t*1.15,r=cr(t)+.015;p.push([Math.sin(a)*r,H*t,Math.cos(a)*r])}add(dr,tube(p,.026,28),rib).renderOrder=7}
add(dr,tube([[1.55,H*.86,.1],[2.05,H*.95,.1],[2.42,H*.78,.1],[2.32,H*.46,.1],[1.85,H*.24,.1],[1.05,H*.3,.1]],.062,70),glass('#fff',.22,.65)).renderOrder=6;
add(dr,lathe([[.3,-.02],[1.18,-.02],[1.22,.02],[1.18,.06],[.42,.08]]),clear).renderOrder=6;
// qog'oz filtr
{const g=new T3.CylinderGeometry(cr(1.1)-.09,.3,H*1.09,140,14,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),h=cl(y/(H*1.09)+.5),a=Math.atan2(x,z),w=1+h**4*(.035*Math.sin(a*17)+.03*Math.sin(a*7+1));p.setXYZ(i,x*w,y+h**5*(.09*Math.sin(a*9)+.06*Math.sin(a*4)),z*w)}g.computeVertexNormals();
 const m=add(dr,g,std({color:'#ead3b0',roughness:.9,side:T3.DoubleSide,transparent:true,opacity:.86}),0,H*.545+.03);m.renderOrder=2}
// qahva: konus uchidan bir tekis o'sadi
const cof=group(dr),cR=1,grainB=grain.clone();grainB.repeat.set(7,3);grainB.needsUpdate=true;
const bed=add(cof,new T3.CylinderGeometry(1,1,1,80,1,true),std({color:'#3d1e10',roughness:.95,bumpMap:grainB,bumpScale:.012}));const bedP=bed.geometry.attributes.position,bed0=bedP.array.slice();
const level=L=>{const y=H*L,r=cr(L)+.004;for(let i=0;i<bedP.count;i++){const u=bed0[i*3+1]>0,R2=u?r:.4;bedP.setXYZ(i,bed0[i*3]*R2,u?y:.03,bed0[i*3+2]*R2)}bedP.needsUpdate=true;bed.geometry.computeVertexNormals();mound.position.y=y;foam.position.y=y+.012;mound.scale.set(r,mound.scale.y,r);foam.scale.set(r,r,1)};bed.renderOrder=3;
const moundG=new T3.SphereGeometry(cR,64,24,0,PI*2,0,PI/2);const mound=add(cof,moundG,std({color:'#4a2412',roughness:1,bumpMap:grainB,bumpScale:.03}));
const foamT=tex(512,512,g=>{g.fillStyle='#5c3018';g.fillRect(0,0,512,512);for(let i=0;i<420;i++){const a=rnd()*PI*2,r=256*Math.sqrt(rnd()),s=4+rnd()**3*34,x=256+Math.cos(a)*r,y=256+Math.sin(a)*r;g.fillStyle=['#c99a6c','#a87146','#e0bd92','#7d4a2a'][i%4]+'c0';g.beginPath();g.arc(x,y,s,0,7);g.fill();g.strokeStyle='#f0d8b680';g.stroke()}});
const foam=add(cof,new T3.CircleGeometry(cR*.995,80),std({map:foamT,roughness:.3}));foam.rotation.x=-PI/2;
// shisha idish
const svY=Y(2612)+.38,sv=group(P,0,svY,0);sv.rotation.x=.05;
const sp=smooth([[1.62,.04],[1.72,.5],[1.58,1.5],[1.22,2.5],[1.02,2.95],[1.1,3.2]]);
add(sv,lathe([[0,.02],...sp]),clear).renderOrder=6;add(sv,lathe([[0,3.24],[1.2,3.24],[1.42,3.2],[1.42,3.12],[1.2,3.1]]),clear).renderOrder=6;
add(sv,tube([[1.12,2.9,.1],[1.9,3.02,.1],[2.35,2.6,.1],[2.4,1.7,.1],[2.1,.9,.1],[1.7,.7,.1]],.075,70),glass('#fff',.2,.65)).renderOrder=6;
const pool=add(sv,lathe([[0,0],[1.58,.05],[1.66,.5],[1.6,1.1],[1.52,1.5],[0,1.5]]),std({color:'#3a1206',roughness:.12}));
const drips=[-.1,.13,.3].map((x,i)=>{const m=add(P,new T3.CylinderGeometry(.035+.012*(i==1),.022,1,12),std({color:'#8a3f12',roughness:.1}),x,0,.12);return m});
// tarozi: ekranida gramm va vaqt scroll bilan birga o'zgaradi
const sc=group(P,0,Y(2612),0);sc.rotation.x=.05;
const slab=(w,h,d,r,m,y)=>{const a=w/2-r,b=d/2-r,q=new T3.Shape();q.absarc(a,b,r,0,PI/2);q.absarc(-a,b,r,PI/2,PI);q.absarc(-a,-b,r,PI,PI*1.5);q.absarc(a,-b,r,PI*1.5,PI*2);const e=.025,o=add(sc,new T3.ExtrudeGeometry(q,{depth:h-e*2,bevelSize:e,bevelThickness:e,bevelSegments:3,curveSegments:10}),m,0,y+e);o.rotation.x=-PI/2;return o};
slab(3.9,.3,2.7,.16,dark,0);slab(3.66,.06,2.5,.14,steel,.31);
const lcdC=document.createElement('canvas');lcdC.width=640;lcdC.height=96;const lcdT=new T3.CanvasTexture(lcdC);lcdT.encoding=T3.sRGBEncoding;let lcdS='';
const lcd=(gr,sec)=>{const a=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),n=a+gr;if(n===lcdS)return;lcdS=n;const g=lcdC.getContext('2d');g.fillStyle='#120c09';g.fillRect(0,0,640,96);g.fillStyle='#ffb27d';g.font='700 76px Consolas,Menlo,monospace';g.textBaseline='middle';g.textAlign='left';g.fillText(a,34,52);g.textAlign='right';g.fillText(gr+' g',606,52);lcdT.needsUpdate=true};lcd(0,0);
{const m=new T3.Mesh(new T3.PlaneGeometry(1.6,.24),new T3.MeshBasicMaterial({map:lcdT,toneMapped:false}));m.position.set(0,.155,1.382);sc.add(m)}
for(const x of[-1.45,1.45]){const b=add(sc,new T3.CylinderGeometry(.07,.07,.03,24),x<0?copper:steel,x,.155,1.38);b.rotation.x=PI/2}
// choynak; markazi jo'mrak uchida
const kt=group(P,.72,Y(1686),.25);
{const b=group(kt,5.35,-2.95,-.25);b.scale.setScalar(1.1);
 add(b,lathe([[0,0],[1.72,0],[1.78,.08],...smooth([[1.76,.25],[1.62,1.7],[1.36,3.2],[1.2,3.75]],30),[1.24,3.8],[1.24,3.9]]),hammered);
 add(b,lathe([[1.28,3.88],[1.28,3.96],[1.05,4.12],[.5,4.24],[.16,4.27],[.14,4.4]]),steel);add(b,new T3.SphereGeometry(.24,32,20),black,0,4.55).scale.y=.75;
 add(b,tube([[1.2,3.6,0],[2.2,3.85,0],[2.75,3.2,0],[2.6,1.9,0],[2.25,1.2,0]],.14,60),black);
 const pts=[[3.75,-2.45,-.2],[2.95,-2.35,-.1],[2.35,-1.65,0],[1.75,-.65,0],[1.1,-.08,0],[.45,.12,0],[0,0,0]],c=curve(pts),g=new T3.TubeGeometry(c,90,.2,20),p=g.attributes.position,v=new T3.Vector3(),q=new T3.Vector3();
 for(let i=0;i<=90;i++){c.getPointAt(i/90,q);const s=mix(1.25,.52,Math.pow(i/90,.6));for(let j=0;j<=20;j++){const n=i*21+j;v.fromBufferAttribute(p,n).sub(q).multiplyScalar(s).add(q);p.setXYZ(n,v.x,v.y,v.z)}}
 add(kt,g,steel);steel.side=T3.DoubleSide}
const jp=[];for(let i=0;i<=20;i++){const t=i/20;jp.push([.72-.02-.66*t,Y(1686)-3.15*t*t-.05*t,.25-.1*t])}
const jetG=tube(jp,.062,80),jet=add(P,jetG,water);jet.renderOrder=8;const jetIn=add(P,tube(jp,.03,80),glass('#fff',.5,.3));jetIn.renderOrder=8;
// ko'za va kosa
blob(-3.4,Y(2392),-2.2,5.2,.75);blob(-3.1,Y(2455),.3,2.4,.4);blob(.5,Y(2612),-1.8,5.4,.6,.7);
const jug=group(P,-4.35,Y(2392),-1.2);jug.rotation.x=.07;jug.rotation.y=.25;
{const g=lathe([...smooth([[0,0],[.75,.0],[1.15,.55],[1.3,1.25],[1.08,2.0],[.66,2.55],[.6,2.8],[.78,3.12]],70),[.72,3.13],[.54,2.8],[.6,2.5]],80),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i),z=p.getZ(i),k=cl((y-2.7)/.45);if(x>0)p.setX(i,x*(1+k*.55*Math.max(0,1-Math.abs(z)*1.6)));if(x>0)p.setY(i,y+k*.12*x)}g.computeVertexNormals();clay.side=T3.DoubleSide;add(jug,g,clay);
 add(jug,tube([[-.62,2.85,0],[-1.25,2.98,0],[-1.6,2.5,0],[-1.5,1.9,0],[-1.12,1.65,0]],.13,50),clay)}
const bowl=group(P,-3.35,Y(2462),.6);bowl.rotation.x=.16;add(bowl,lathe([[0,0],[.42,0],[.56,.2],[.68,.62],[.62,.63],[.5,.3],[0,.2]]),clayIn);
{const b=beans(bowl,22);for(let i=0;i<22;i++){const a=i*2.4,r=.5*Math.sqrt(i/22);D.position.set(Math.sin(a)*r,.66+.16*(1-r*2)+rnd()*.06,Math.cos(a)*r);D.rotation.set(rnd()*6,rnd()*6,rnd()*6);D.scale.setScalar(.86);D.updateMatrix();b.setMatrixAt(i,D.matrix)}}
// bug'
const steamT=tex(128,128,g=>{const q=g.createRadialGradient(64,64,2,64,64,62);q.addColorStop(0,'rgba(255,250,244,.55)');q.addColorStop(1,'rgba(255,250,244,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
const steam=Array.from({length:9},(_,i)=>{const s=new T3.Sprite(new T3.SpriteMaterial({map:steamT,transparent:true,depthWrite:false,toneMapped:false}));s.renderOrder=9;S.add(s);return s});

/* ---------- 3. Qahva yuzasi ---------- */
const NX=120,NZ=26,SW=26,seaG=new T3.PlaneGeometry(SW,1,NX,NZ);
const sea=add(S,seaG,std({color:'#2e1207',roughness:.13,envMapIntensity:.55}));sea.castShadow=sea.receiveShadow=false;sea.frustumCulled=false;
const curG=new T3.PlaneGeometry(SW,1,NX,3);{const c=[],a=['#6b2a10','#481808','#331006','#2a0d06'].map(x=>new T3.Color(x));for(let r=0;r<4;r++)for(let i=0;i<=NX;i++)c.push(a[r].r,a[r].g,a[r].b);curG.setAttribute('color',new T3.Float32BufferAttribute(c,3))}
const cur=new T3.Mesh(curG,new T3.MeshBasicMaterial({vertexColors:true,toneMapped:false}));cur.frustumCulled=false;S.add(cur);
const st=add(S,new T3.CylinderGeometry(1,1,1,20,40,true),std({color:'#4a1c08',roughness:.08,emissive:'#6a2a08',emissiveIntensity:.35,envMapIntensity:.6}));st.frustumCulled=false;const stP=st.geometry.attributes.position.array.slice();

/* ---------- 4. Finjon ---------- */
const cupY=small?3745:4030;
blob(.9,Y(cupY+4),-1.6,5.6,.7);
const cup=group(S,0,Y(cupY),0);cup.rotation.x=.2;cup.scale.setScalar(small?.62:.8);
{const glaze=tex(1024,512,(g,w,h)=>{g.fillStyle='#a5785a';g.fillRect(0,0,w,h);const edge=x=>h*.60+46*Math.sin(x/w*PI*6+.6)+22*Math.sin(x/w*PI*14);g.fillStyle='#c8b9a1';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);for(let x=w;x>=0;x-=8)g.lineTo(x,edge(x)+12);g.fill();g.fillStyle='#d9cdb9';g.beginPath();g.moveTo(0,0);g.lineTo(w,0);for(let x=w;x>=0;x-=8)g.lineTo(x,edge(x));g.fill();for(let i=0;i<2600;i++){g.fillStyle=['#6b4a35','#efe6d6','#8f755c'][i%3]+'70';const s=rnd()*2.6;g.fillRect(rnd()*w,rnd()*h,s,s)}g.fillStyle='#8c6348';g.fillRect(0,0,w,9)});
 const o=smooth([[.82,0],[.92,.12],[1.22,.75],[1.44,1.6],[1.5,2.25]],50),m=std({map:glaze,roughness:.34,bumpMap:grain,bumpScale:.006});
 add(cup,lathe([[.8,0],...o],96),m);add(cup,lathe([[1.5,2.25],[1.48,2.29],[1.44,2.28],[1.38,1.7],[1.2,.9]],96),std({color:'#cdbfa8',roughness:.35,side:T3.DoubleSide}));
 add(cup,tube([[1.36,1.95,0],[1.95,2.02,0],[2.2,1.5,0],[1.98,.86,0],[1.2,.62,0]],.13,60),std({color:'#9b7c62',roughness:.4}));
 const crema=tex(512,512,g=>{const q=g.createRadialGradient(256,256,60,256,256,256);q.addColorStop(0,'#2c1208');q.addColorStop(.8,'#40200f');q.addColorStop(1,'#a87446');g.fillStyle=q;g.fillRect(0,0,512,512);for(let i=0;i<150;i++){const a=rnd()*7,r=215+rnd()*38;g.strokeStyle='#e8cba080';g.beginPath();g.arc(256+Math.cos(a)*r,256+Math.sin(a)*r,2+rnd()*7,0,7);g.stroke()}});
 const c=add(cup,new T3.CircleGeometry(1.42,80),std({map:crema,roughness:.16}),0,2.08);c.rotation.x=-PI/2}

/* Likopcha, qoshiq, qand */
const sugarM=std({color:'#f3e9da',roughness:.85,bumpMap:grain,bumpScale:.012}),cubeG=new T3.BoxGeometry(.34,.34,.34);
{const m=std({color:'#cdbfa8',roughness:.36,side:T3.DoubleSide,bumpMap:grain,bumpScale:.005});
 add(cup,lathe(smooth([[0,-.1],[.85,-.1],[1.3,-.03],[1.9,.16],[2.1,.27],[2.09,.31],[1.85,.22],[1.25,.04],[.9,0],[0,0]],80),96),m);
 const s=group(cup,-.55,.3,1.62);s.rotation.set(.1,.12,.03);const b=add(s,new T3.SphereGeometry(.24,28,16),steel,-.72,0,0);b.scale.set(1.45,.28,.95);
 add(s,tube([[-.42,.02,0],[-.1,.09,0],[.5,.1,0],[1.05,.05,0]],.04,30),steel);const e=add(s,new T3.SphereGeometry(.08,16,12),steel,1.07,.05,0);e.scale.set(1.8,.5,1)}
const drop=add(cup,cubeG,sugarM);
/* Finjon atrofida aylanadigan va sakraydigan donalar */
const ON=small?16:26,orb=beans(S,ON),oR=Array.from({length:ON},(_,i)=>({a:i/ON*PI*2+rnd()*.2,r:2.35+rnd()*.75,y:(rnd()-.5)*.5,s:.75+rnd()*.5,q:rnd()*6}));
const BN=22,burst=beans(S,BN),bR=Array.from({length:BN},()=>({a:rnd()*PI*2,v:.7+rnd()*1.3,u:3.6+rnd()*2.2,q:rnd()*6}));
let ang=0,kick=0,popAt=-9,prev=0;
/* Havoda suzuvchi donalar: har xil chuqurlikda, scrollda har xil tezlikda */
const FN=small?9:18,fly=beans(S,FN),fR=Array.from({length:FN},(_,i)=>({x:(i%2?1:-1)*(small?1.5+rnd()*.9:3.1+rnd()*3.4),y:840+i/FN*560,z:-3+rnd()*5.5,s:1+rnd()*.9,q:rnd()*6,w:.3+rnd()*.5}));
/* Qahva ustida suzuvchi ziravorlar va tomchilar */
const bark=std({color:'#6e3519',roughness:.85,bumpMap:grain,bumpScale:.02,side:T3.DoubleSide}),pod=std({color:'#4a200d',roughness:.7}),seed2=std({color:'#c07a3c',roughness:.25});
const cinnamon=()=>{const g=new T3.Group(),q=[];for(const s of[-1,1])for(let i=0;i<=34;i++){const u=i/34,a=u*PI*3.1,r=.21-.16*u;q.push(new T3.Vector2(s*(.02+r*Math.cos(a)+.1),r*Math.sin(a)))}
 for(const n of[0,1]){const pts=q.slice(n*35,n*35+35),L=1.9,v=[],id=[];pts.forEach(p=>v.push(-L/2,p.y,p.x,L/2,p.y,p.x));for(let i=0;i<34;i++){const b=i*2;id.push(b,b+1,b+2,b+1,b+3,b+2)}
  const e=new T3.BufferGeometry();e.setAttribute('position',new T3.Float32BufferAttribute(v,3));e.setAttribute('uv',new T3.Float32BufferAttribute(pts.flatMap((_,i)=>[0,i/34,2,i/34]),2));e.setIndex(id);e.computeVertexNormals();add(g,e,bark)}return g};
const anise=()=>{const g=new T3.Group();for(let i=0;i<8;i++){const h=group(g);h.rotation.y=i/8*PI*2;const p=add(h,new T3.SphereGeometry(.2,18,12),pod,.27,0,0);p.scale.set(1.35,.42,.55);add(h,new T3.SphereGeometry(.065,14,10),seed2,.3,.075,0).scale.set(1.3,.8,.8)}add(g,new T3.SphereGeometry(.08,14,10),pod);return g};
const floats=(small?[[cinnamon(),1.35,.2,.5,.8],[anise(),-1.35,.75,1,.85]]:[[cinnamon(),3.7,-.1,.45,1.05],[anise(),1.75,1,.4,1],[anise(),-2.5,.3,1.3,.85],[cinnamon(),-4.3,-.6,-.5,.95]]).map(([g,x,z,r,s])=>{g.scale.setScalar(s);S.add(g);return{g,x,z,r}});
const DN=34,dropl=new T3.InstancedMesh(new T3.SphereGeometry(1,12,10),std({color:'#4a1c08',roughness:.08,emissive:'#6a2a08',emissiveIntensity:.3}),DN);dropl.frustumCulled=false;S.add(dropl);
const dR=Array.from({length:DN},()=>({p:rnd(),a:rnd()*PI*2,v:.35+rnd()*.75,u:1.5+rnd()*1.7,s:.022+rnd()**2*.05}));
const put=(m,i,x,y,z,a,b,c,s)=>{D.position.set(x,y,z);D.rotation.set(a,b,c);D.scale.setScalar(s);D.updateMatrix();m.setMatrixAt(i,D.matrix)};

let W=1,Hh=1,k=1,off=0,D0=10;
const wave=(x,z,time,hit)=>{const d=Math.hypot(x,z*1.1);return Y(2895)-z*.19+.13*Math.sin(x*.55+time*.5+1)+.1*Math.sin(x*1.1-z*.8+time*.8)+hit*(.17*Math.sin(d*5.2-time*6)*Math.exp(-d*.75)-.25*Math.exp(-d*d*7))};
const seaEnd=small?3135:3265;
return{
 renderer:R,env:()=>S.environment,
 // shaderlarni birdan boshlaydi va tayyor bo'lishini sahifani qotirmasdan kutadi.
 // first=true: faqat birinchi sahna (tegirmon), qolganlari vaqtincha sahnadan olib turiladi
 async prepare(first,extra,step){
  const later=first?S.children.filter(o=>![sun,sun.target,G,fly].includes(o)):[];
  later.forEach(o=>S.remove(o));R.compile(S,cam);later.forEach(o=>S.add(o));for(const[s,c]of extra)R.compile(s,c);
  const gl=R.getContext(),x=gl.getExtension('KHR_parallel_shader_compile');if(!x)return;
  const all=R.info.programs.map(p=>p.program),end=performance.now()+15000;
  for(let n=0;n<all.length&&performance.now()<end&&!gl.isContextLost();){n=all.filter(p=>gl.getProgramParameter(p,x.COMPLETION_STATUS_KHR)).length;step(n/all.length);await new Promise(r=>setTimeout(r,30))}},
 quality(q){R.setPixelRatio(q);R.setSize(W,Hh,false)},
 size(w,h,kk,o){W=w;Hh=h;k=kk;off=o;R.setPixelRatio(Math.min(devicePixelRatio||1,small?1.5:2));R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();D0=h/k/200/Math.tan(PI/18)},
 // kartochka tanlanganda donalar tezlashadi, savatga qo'shilganda finjondan otiladi
 kick(){kick=5},pop(){popAt=prev;kick=3},
 draw(t,c,time,px=0,py=0){
  const dt=Math.max(0,Math.min(.1,time-prev));prev=time;
  const cy=c-off+Hh/k/2;cam.position.set(px*.9,Y(cy)-py*.45,D0);cam.lookAt(0,Y(cy),0);sun.position.set(-7,Y(cy)+8,11);sun.target.position.set(0,Y(cy),0);
  /* tegirmon */
  G.visible=core.visible=c<1500;hop.visible=true;
  if(G.visible){
   const ex=mv(t,.12,.25),gr=mv(t,.25,.44);
   hop.position.y=.62*ex;const w=(small?1.3:2.1)*ex;sl.position.set(-w,-.35*ex,0);sr.position.set(w,-.35*ex,0);sl.rotation.y=.3*ex;sr.rotation.y=-.3*ex;
   core.position.y=-.55*ex;spin.rotation.y=t*18+(ex>0?time*1.6:0);hand.rotation.z=1-t*9;hop.rotation.x=G.rotation.x=0;
   for(let i=0;i<slots.length;i++){const s=slots[i],u=seg(t,s.s,s.s+.085),e=u*u;let y=mix(Y(-140),s.y,.3*u+.7*e);
    D.position.set(mix(s.fx,s.x,u),y+hop.position.y-gr*.55*(u===1?1:0),mix(s.fz,s.z,u));D.rotation.set(s.r[0]+s.v*(1-u),s.r[1],s.r[2]+s.v*(1-u)*.7);D.scale.setScalar(u>0?1:0);D.updateMatrix();BM.setMatrixAt(i,D.matrix)}
   BM.instanceMatrix.needsUpdate=true;
  }
  /* kukun */
  const hd=seg(t,.23,.41),tl=seg(t,.43,.5);PW.visible=hd>0&&tl<1;
  if(PW.visible){const y0=1108,y1=2050;for(let i=0;i<PN;i++){const p=pw[i],u=(p.u+time*.22+t*2)%1,f=.3*u+.7*u*u,vis=f<=hd&&f>=tl,sw=1-.25*u;
    const a=p.a+u*3,r=p.r*(.85*sw)*(.62+.38*Math.sin(u*23+p.k*2.2));
    D.position.set(Math.sin(a)*r+.14*Math.sin(u*12),Y(mix(y0,y1,f)),Math.cos(a)*r*.8);D.rotation.set(p.a+time*3,p.k*6,time);D.scale.setScalar(vis?p.s:0);D.updateMatrix();PW.setMatrixAt(i,D.matrix)}PW.instanceMatrix.needsUpdate=true}
  /* quyish */
  P.visible=c>600&&c<2700;
  if(P.visible){
   const f=mv(t,.36,.49),wet=mv(t,.575,.67),out=mv(t,.74,.86);
   cof.visible=f>.01;level(mix(.05,.62,f)+.2*wet-.14*out);
   mound.scale.y=Math.max(.001,.34*(1-wet));mound.visible=wet<.99;foam.visible=wet>.02;foam.rotation.z=time*.05;
   bed.material.color.set('#4a2614').lerp(new T3.Color('#34180b'),wet);
   const kin=mv(t,.44,.54),tilt=mv(t,.53,.58),up=mv(t,.70,.75);kt.position.set(.72+(1-kin)*5+up*.6,Y(1686)+(1-kin)*1.2+up*.5,.25);kt.rotation.z=-.13+.19*tilt-.2*up;
   const h=seg(t,.565,.595),z=seg(t,.695,.715),n=jetG.index.count/80;
   for(const m of[jet,jetIn]){m.visible=h>0&&z<1;const a=Math.floor(z*80),b=Math.floor(h*80);m.geometry.setDrawRange(a*n,Math.max(0,b-a)*n);m.position.x=Math.sin(time*9)*.006}
   const lv=mv(t,.61,.8);pool.scale.y=Math.max(.001,.05+lv*.95);pool.visible=lv>.01;
   const py=svY+1.5*pool.scale.y;drips.forEach((m,i)=>{const s=seg(t,.60+i*.012,.625+i*.012),a=bot-.02,b=mix(a,py,s*s);m.visible=s>0&&t<.9;m.scale.y=Math.max(.01,a-b);m.position.y=(a+b)/2;m.position.x=[-.1,.13,.3][i]+Math.sin(time*5+i)*.008});
  }
  if(P.visible)lcd(Math.round(300*seg(t,.59,.7)),Math.round(180*seg(t,.59,.8)));
  steam.forEach((s,i)=>{const e=mv(t,.93,1),a=e?e:mv(t,.6,.66)*(1-mv(t,.76,.82)),u=(time*.13+i/9)%1;s.visible=a>0;const by=e?cupY-(small?145:185):1960;s.position.set(Math.sin(u*5+i*2)*.4+(i%3-1)*.35,Y(by)+u*(e?1.5:3),.3);s.scale.setScalar((e?.7:1)*(.6+u*1.7));s.material.opacity=a*Math.sin(u*PI)*.75});
  /* qahva yuzasi */
  sea.visible=cur.visible=c>1600&&c-off<seaEnd+10;
  if(sea.visible){const hit=mv(t,.79,.83),p=seaG.attributes.position,q=curG.attributes.position,zF=1.6,zB=-6;
   for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const x=(i/NX-.5)*SW,z=mix(zB,zF,j/NZ),y=wave(x,z,time,hit),n=j*(NX+1)+i;
     p.setXYZ(n,x,y,z);if(j===NZ){q.setXYZ(i,x,y,zF);for(const[r,f]of[[1,.9],[2,2.6]])q.setXYZ(r*(NX+1)+i,x,y-f,zF);q.setXYZ(3*(NX+1)+i,x,Y(seaEnd),zF)}}
   p.needsUpdate=q.needsUpdate=true;seaG.computeVertexNormals()}
  const s2=seg(t,.725,.8);st.visible=s2>0&&c<3240&&c>1700;
  if(st.visible){const a=Y(2619),b=mix(a,Y(2908),s2*s2),q=st.geometry.attributes.position;for(let i=0;i<q.count;i++){const f=.5-stP[i*3+1],y=mix(a,b,f),r=.105*(1-.25*f)*(1+.16*Math.sin(y*6+time*13))*(f>.96&&s2<1?.6:1);q.setXYZ(i,stP[i*3]*r+.025*Math.sin(y*3+time*7),y,stP[i*3+2]*r)}q.needsUpdate=true;st.geometry.computeVertexNormals()}
  for(const f of floats){f.g.visible=sea.visible;if(!sea.visible)continue;const h=mv(t,.79,.83),y=wave(f.x,f.z,time,h);f.g.position.set(f.x,y+.05,f.z);f.g.rotation.set(.34+(y-wave(f.x,f.z+.3,time,h))*-.6,f.r+time*.07,(wave(f.x+.3,f.z,time,h)-y)/.3)}
  dropl.visible=st.visible&&s2>=1;
  if(dropl.visible){dR.forEach((p,i)=>{const u=(time*.95+p.p)%1,T=u*.95;put(dropl,i,Math.sin(p.a)*(.1+p.v*T),Y(2905)+p.u*T-1.95*T*T,Math.cos(p.a)*(.1+p.v*T),0,0,0,p.s*Math.min(1,(1-u)*5))});dropl.instanceMatrix.needsUpdate=true}
  fly.visible=c<1500;
  if(fly.visible){const a=mv(t,.06,.14);fR.forEach((f,i)=>put(fly,i,f.x+.12*Math.sin(time*f.w+f.q),Y(f.y+(f.y-cy)*f.z*.12)+.15*Math.sin(time*f.w*1.3+f.q),f.z,f.q+time*f.w*.5+t*5,f.q*2+t*4,f.q+time*f.w*.3,a*f.s));fly.instanceMatrix.needsUpdate=true}
  cup.visible=c>2300;
  const e4=mv(t,.93,1);orb.visible=e4>0;burst.visible=time-popAt<1.6&&cup.visible;
  if(cup.visible){const cs=cup.scale.x,my=Y(cupY)+1.45*cs;kick*=Math.exp(-dt*1.6);ang+=dt*(.22+kick);cup.rotation.y=.12*Math.sin(time*.4);
   const u=seg(t,.94,.985);drop.position.set(-.1,mix(6.5,1.8,u*u),.15);drop.rotation.set(u*5,u*3,.4);drop.visible=u>0&&u<1;
   if(orb.visible){oR.forEach((o,i)=>{const a=o.a+ang+(1-e4)*2.5,r=o.r*cs*1.12*mix(.3,1,e4);put(orb,i,Math.sin(a)*r,my+(o.y+-1.5*Math.cos(a)+.35*Math.sin(a))*cs,Math.cos(a)*r,o.q+ang*2,o.q*2+ang,o.q,o.s*e4*(small?.7:.85))});orb.instanceMatrix.needsUpdate=true}
   if(burst.visible){const T=time-popAt;bR.forEach((b,i)=>put(burst,i,Math.sin(b.a)*b.v*T,Y(cupY)+2*cs+b.u*T-4.6*T*T,Math.cos(b.a)*b.v*T+.2,b.q+T*7,b.q+T*4,b.q,.8*Math.min(1,T*9)*cl((1.6-T)*3)));burst.instanceMatrix.needsUpdate=true}}
  R.render(S,cam);
 }}
};
