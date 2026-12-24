// 霧骨島的世界：地形、河湖、植被、走到哪載到哪
import*as T from'./three.module.min.js';import{ground,farMat,waterMat,ML}from'./mats.js';import{lite}from'./gfx.js';
export const HALF=1200,ST=3,N=HALF*2/ST+1,CS=48;const H=new Float32Array(N*N);
export const h2=(i,j,k=0)=>{let n=(i|0)*374761393+(j|0)*668265263+(k|0)*1274126177|0;n=Math.imul(n^n>>>13,1274126177);n^=n>>>16;return(n>>>0)/4294967296};
export const noise=(x,z,k=0)=>{const i=Math.floor(x),j=Math.floor(z);let u=x-i,v=z-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=h2(i,j,k),b=h2(i+1,j,k),c=h2(i,j+1,k),d=h2(i+1,j+1,k);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,z,o,k)=>{let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f,z*f,k+i);a*=.5;f*=2.03}return s};
export const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
// 湖與河（x,z,水面高）
export const LAKE={x:140,z:-40,r:118,y:27};
export const RIV=[[[-210,-470,150],[-170,-400,112],[-90,-330,78],[-30,-250,54],[40,-170,34],[95,-110,27.4]],[[190,50,27],[215,120,22.5],[160,200,17.5],[70,260,12.5],[30,350,8.5],[-40,430,5.2],[-20,520,2.6],[30,610,.7],[60,720,-.4]],[[-330,-190,46],[-380,-90,33],[-470,-10,22],[-560,90,12],[-640,150,5],[-760,190,.3],[-860,210,-.6]]];
const SEG=RIV.flatMap((r,k)=>r.slice(1).map((b,i)=>{const a=r[i];return{a,b,k,l:Math.hypot(b[0]-a[0],b[2-1]-a[1])}}));
export function river(x,z){let best=1e9,y=0;for(const s of SEG){const dx=s.b[0]-s.a[0],dz=s.b[1]-s.a[1],t=clamp(((x-s.a[0])*dx+(z-s.a[1])*dz)/(s.l*s.l),0,1),d=Math.hypot(x-s.a[0]-dx*t,z-s.a[1]-dz*t);if(d<best){best=d;y=lerp(s.a[2],s.b[2],t)}}return[best,y]}
// 重要地點：會先把地整平
export const POI=[{id:'crash',n:'墜機海灘',x:430,z:640,r:26,y:2.6},{id:'camp',n:'研究隊營地',x:250,z:330,r:24},{id:'caveA',n:'滴水洞',x:-150,z:260,r:14},{id:'vilA',n:'林中部落',x:-420,z:330,r:34},{id:'bunkA',n:'一號設施',x:470,z:60,r:18},{id:'caveB',n:'骨廊',x:-560,z:-200,r:14},{id:'bunkB',n:'二號設施',x:330,z:-420,r:18},{id:'vilB',n:'獵場部落',x:60,z:-560,r:34},{id:'tower',n:'無線電塔',x:-230,z:-690,r:20},{id:'deep',n:'霧之口',x:-90,z:-880,r:18},{id:'cabin',n:'老獵人小屋',x:-20,z:-130,r:16},{id:'wreck',n:'擱淺貨船',x:-770,z:480,r:20,y:1.6},{id:'plane',n:'墜毀貨機',x:560,z:-230,r:22}];
const base=(x,z)=>{const w=(fbm(x/260,z/260,3,3)-.44)*190,a=Math.atan2(z,x),d=Math.hypot(x*1.02+w*.6,z+w),R=930+80*Math.sin(a*3+1)+60*Math.sin(a*5+2.4);const e=1-sm(R-330,R+110,d);let y=-34+e*46;y+=(fbm(x/190,z/190,5,11)-.47)*62*sm(.3,.95,e);
 const m=Math.exp(-(((x+150)/300)**2+((z+610)/260)**2)),rg=1-Math.abs(fbm(x/230,z/230,5,29)*2-1);y+=m*(150+150*rg*rg)*sm(.1,.7,e);const m2=Math.exp(-(((x+470)/170)**2+((z+300)/190)**2));y+=m2*(35+75*rg)*e;const m3=Math.exp(-(((x-560)/170)**2+((z+330)/200)**2));y+=m3*(20+60*rg)*e;
 y+=(fbm(x/28,z/28,3,41)-.45)*4.2*sm(3,14,y);if(y<9)y+=(9-y)*.8*sm(.62,.92,e);return y};
export const hAt=(x,z)=>{const u=clamp((x+HALF)/ST,0,N-1.001),v=clamp((z+HALF)/ST,0,N-1.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*N+i;const p=H[k],q=H[k+1],r=H[k+N],s=H[k+N+1];return a+b<1?p+(q-p)*a+(r-p)*b:s+(r-s)*(1-a)+(q-s)*(1-b)};
export function gen(){for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i*ST-HALF,z=j*ST-HALF;let y=base(x,z);
  {const w=LAKE.r+14*Math.sin(Math.atan2(z-LAKE.z,x-LAKE.x)*3),d=Math.hypot(x-LAKE.x,z-LAKE.z);if(d<w+60){const b=LAKE.y-9*(1-sm(0,w,d))-.6+2.4*sm(w-8,w+14,d);y=lerp(b,y,sm(w+4,w+60,d))}}
  if(y>-20){const[d,l]=river(x,z);if(d<34&&l>-1.2){const b=l-1.5+2.6*sm(4.5,11,d);y=lerp(b,y,sm(8,34,d))}}H[j*N+i]=y}
 // 海灘上的地點：從內陸往外走，走到水邊為止
 for(const[id,x0,z0,a]of[['crash',240,360,.5],['wreck',-420,330,-1.15]]){const p=POI.find(q=>q.id===id);let d=0;while(d<900&&hAt(x0+Math.sin(a)*d,z0+Math.cos(a)*d)>2.7)d+=3;d-=id==='crash'?22:4;p.x=x0+Math.sin(a)*d;p.z=z0+Math.cos(a)*d}
 for(const p of POI){p.y??=hAt(p.x,p.z);p.y=Math.max(p.y,1.6);const R=p.r+20,a=Math.floor((p.x-R+HALF)/ST),b=Math.floor((p.z-R+HALF)/ST),n=Math.ceil(2*R/ST);for(let j=b;j<=b+n;j++)for(let i=a;i<=a+n;i++){if(i<0||j<0||i>=N||j>=N)continue;const d=Math.hypot(i*ST-HALF-p.x,j*ST-HALF-p.z);H[j*N+i]=lerp(p.y,H[j*N+i],sm(p.r*.62,R,d))}}}
export const slope=(x,z)=>Math.hypot(hAt(x+1.5,z)-hAt(x-1.5,z),hAt(x,z+1.5)-hAt(x,z-1.5))/3;
export const W={season:0,cold:0,snow:260,ice:0,ver:1,R:4,den:1,cut:new Set,gone:new Map};
// 水面高度；沒有水回傳 -999
export function waterAt(x,z,y=hAt(x,z)){const dl=Math.hypot(x-LAKE.x,z-LAKE.z);if(dl<LAKE.r+22&&y<LAKE.y)return W.ice?-999:LAKE.y;if(y<0)return 0;if(y<152){const[d,l]=river(x,z);if(d<11&&y<l)return l}return-999}
export const iceAt=(x,z)=>W.ice&&Math.hypot(x-LAKE.x,z-LAKE.z)<LAKE.r+22&&hAt(x,z)<LAKE.y;
export const floorH=(x,z)=>iceAt(x,z)?LAKE.y+.05:hAt(x,z);
// 生態：0 沙灘 1 雨林 2 沼澤 3 混合林 4 針葉林 5 雪山 6 岩坡
export function biome(x,z,y=hAt(x,z)){if(y<2.6)return 0;const n=(noise(x/120,z/120,7)-.5)*130,t=z+n;if(y>175)return 5;if(slope(x,z)>1.05)return 6;if(x<-330&&z>90&&y<13&&z+n<520)return 2;if(t>30)return 1;if(t>-190)return 3;return 4}
export const BN=['海灘','雨林','沼澤','混合林','針葉林','雪山','岩坡'];
const poiAt=(x,z,m=0)=>POI.find(p=>Math.hypot(p.x-x,p.z-z)<p.r*.8+m);
// ── 每一格的植物與資源 ──
const TINT=[[.62,.56,.40],[.20,.30,.10],[.24,.25,.12],[.30,.36,.14],[.24,.29,.15],[.42,.44,.42],[.40,.38,.34]];
function plants(cx,cz){const trees=[],res=[],x0=cx*CS,z0=cz*CS;let id=0;const r=k=>h2(cx*613+k,cz*977+k*3,k);
 for(let i=0;i<Math.round(60*(.55+.45*W.den));i++){const x=x0+r(i*7+1)*CS,z=z0+r(i*7+2)*CS,y=hAt(x,z);id=i;if(y<1.2||poiAt(x,z))continue;const b=biome(x,z,y),q=r(i*7+3),s=r(i*7+4),[rd]=river(x,z);if(waterAt(x,z,y)>-900||rd<7)continue;const sl=slope(x,z);if(sl>1.1)continue;const key=cx+','+cz+','+i;let sp=-1,sc=1,hy=1,hp=0;
  const big=(p,m,a,b2)=>{sp=p;sc=a+(b2-a)*s;hy=.9+.3*r(i*7+5);hp=m*sc};
  if(b===0){if(y>1.9&&q<.16)big(2,60,.9,1.35)}
  else if(b===1){if(q<.33*W.den+.05)big(4,76,1.0,2.1);else if(q<.40)big(2,60,.8,1.5);else if(q<.52)big(8,20,.8,1.35);else if(q<.86)big(7,0,.8,2.1);else big(6,0,1,2)}
  else if(b===2){if(q<.10)big(9,50,.8,1.4);else if(q<.2)big(4,70,.7,1.2);else if(q<.5)big(7,0,.7,1.5)}
  else if(b===3){if(q<.26*W.den+.05)big(0,58,1.1,2.1);else if(q<.45)big(1,52,.9,1.7);else if(q<.6)big(6,0,.9,1.7);else if(q<.72)big(7,0,.6,1.1)}
  else if(b===4){if(q<.52*W.den+.08)big(1,55,1.05,2.4);else if(q<.63)big(9,50,.9,1.5);else if(q<.72)big(6,0,.7,1.2)}
  else if(b===5){if(q<.16&&y<215)big(1,80,.7,1.3);else if(q<.2)big(9,50,.7,1.1)}
  if(sp<0)continue;if(W.cut.has(key)){if(hp)res.push({k:'stump',x,y,z,s:sc,key});continue}trees.push({sp,v:Math.floor(q*97)%2,r0:q*44,sc,hy,x,y:y-.05,z,hp,m:hp,key,rad:hp?({4:.36,1:.2,0:.24,2:.18,9:.19,8:.1}[sp]||.2)*sc:0})}
 for(let i=0;i<26;i++){const x=x0+r(i*5+401)*CS,z=z0+r(i*5+402)*CS,y=hAt(x,z);if(y<.5||waterAt(x,z,y)>-900||slope(x,z)>1)continue;const key='r'+cx+','+cz+','+i,g=W.gone.get(key);if(g!==undefined&&g>W.day)continue;const b=biome(x,z,y),q=r(i*5+403),P=RES[b];let a=0,k=null;for(const[n,w]of P)if(q<(a+=w)){k=n;break}if(!k)continue;const cold=W.season===3&&!EVER.has(k);if(cold)continue;res.push({k,x,y,z,r:r(i*5+404)*6.28,s:.8+.4*r(i*5+405),key})}
 return{trees,res}}
const EVER=new Set(['stick','rock','smallrock','shell','mush','bones','clay','flint','coco']);
// 各生態長什麼
export const RES=[[['shell',.10],['stick',.12],['smallrock',.12],['coco',.10],['crab',.04]],[['stick',.13],['smallrock',.08],['herbM',.07],['banana',.07],['taro',.06],['redberry',.05],['bluemush',.04],['vine',.09],['hive',.02],['flower',.05],['cassava',.05],['frogpl',.03]],[['stick',.12],['clay',.10],['bluemush',.07],['herbL',.07],['vine',.08],['bones',.03],['taro',.06]],[['stick',.17],['smallrock',.10],['blueberry',.09],['mush',.07],['aloe',.06],['flower',.05],['flint',.04],['redberry',.04]],[['stick',.18],['smallrock',.10],['mush',.08],['blueberry',.07],['resin',.06],['flint',.05],['yarrow',.06]],[['smallrock',.14],['flint',.06],['bones',.03],['stick',.05]],[['smallrock',.2],['flint',.08],['rock',.05]]];
// ── 近處地塊 ──
export const chunks=new Map();export const grp=new T.Group();const key=(a,b)=>a+','+b;
export function paint(x,z,y,s,o){const b=biome(x,z,y),t=TINT[b],n=noise(x/19,z/19,5),n2=noise(x/6,z/6,6);let sand=1-sm(2.2,4.2,y+n*1.6),rock=sm(.62,1.05,s+n2*.12),snow=sm(W.snow-26,W.snow+26,y+n*26)*(1-sm(.7,1.3,s)*.75);const[rd,rl]=y<155?river(x,z):[99,0];if(rd<9)sand=Math.max(sand,.75*(1-sm(6,9,rd)));if(b===2)sand=0;rock*=1-sand*.8;let grass=(1-rock-0)*(b===1?.55+.4*n:b===2?.35:b===4?.4+.4*n:b===5?.25:b===6?.2:.65+.35*n);const pk=poiAt(x,z,-4);if(pk)grass*=.3;if(snow>0){grass*=1-snow;rock*=1-snow*.8;sand*=1-snow}const tot=grass+rock+sand+snow;if(tot>1){grass/=tot;rock/=tot;sand/=tot;snow/=tot}o.g=[grass,rock,sand,snow];const au=W.season===2&&(b===3||b===4)?1:0;const k=.8+.4*n;o.c=rock>.5?[.42,.41,.39]:sand>.6?[.72,.64,.47]:[t[0]*k+au*.16,t[1]*k+au*.02,t[2]*k];if(rd<6||y<-.4)o.c=[.30,.29,.24];return b}
const cn=CS/ST;
function make(cx,cz){const x0=cx*CS,z0=cz*CS,n=cn+1,P=[],Nn=new Int8Array(n*n*4),C=[],G=[],L=[],I=[],o={};let k=0;for(let j=0;j<n;j++)for(let i=0;i<n;i++,k++){const x=x0+i*ST,z=z0+j*ST,y=hAt(x,z);P.push(x,y,z);const a=(hAt(x-ST,z)-hAt(x+ST,z))/(2*ST),b=(hAt(x,z-ST)-hAt(x,z+ST))/(2*ST),l=Math.hypot(a,1,b);Nn[k*4]=a/l*127;Nn[k*4+1]=127/l;Nn[k*4+2]=b/l*127;paint(x,z,y,Math.hypot(a,b),o);C.push(...o.c);G.push(...o.g);L.push(ML.dirt)}
 for(let j=0;j<cn;j++)for(let i=0;i<cn;i++){const a=j*n+i;I.push(a,a+n,a+1,a+1,a+n,a+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,4,true));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('gw',new T.Float32BufferAttribute(G,4));g.setAttribute('gl2',new T.Float32BufferAttribute(L,1));g.setIndex(I);g.computeBoundingSphere();const m=new T.Mesh(lite(g),ground);m.receiveShadow=true;m.castShadow=false;grp.add(m);const c={cx,cz,m,...plants(cx,cz)};return c}
const drop=c=>{grp.remove(c.m);c.m.geometry.dispose()};
export function replant(c){const p=plants(c.cx,c.cz);c.trees=p.trees;c.res=p.res;W.ver++}
export function clearAll(){for(const c of chunks.values())drop(c);chunks.clear();W.ver++}
export function update(px,pz,ms=4){const cx=Math.floor(px/CS),cz=Math.floor(pz/CS),R=W.R,t0=performance.now();for(const[k,c]of chunks)if(Math.max(Math.abs(c.cx-cx),Math.abs(c.cz-cz))>R+1){drop(c);chunks.delete(k);W.ver++}
 for(let r=0;r<=R;r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const X=cx+a,Z=cz+b,k=key(X,Z);if(chunks.has(k)||Math.abs(X*CS)>HALF-CS||Math.abs(Z*CS)>HALF-CS)continue;chunks.set(k,make(X,Z));W.ver++;if(performance.now()-t0>ms)return 0}return 1}
export const chunkAt=(x,z)=>chunks.get(key(Math.floor(x/CS),Math.floor(z/CS)));
export function*around(x,z,r){const a=Math.floor((x-r)/CS),b=Math.floor((x+r)/CS),c=Math.floor((z-r)/CS),d=Math.floor((z+r)/CS);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const q=chunks.get(key(i,j));if(q)yield q}}
// ── 遠景與水 ──
let far,sea,lake,rivM,ice;const FS=20;
export function initFar(){const n=HALF*2/FS+1,g=new T.BufferGeometry(),I=[];g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*n*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*n*3),3));for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){const a=j*n+i;I.push(a,a+n,a+1,a+1,a+n,a+n+1)}g.setIndex(I);far=new T.Mesh(g,farMat);far.frustumCulled=false;grp.add(far);farPaint();
 const w=new T.BufferGeometry(),P=[],Q=[],A=80,Rr=46;for(let r=0;r<=Rr;r++)for(let a=0;a<=A;a++){const d=r?6*Math.pow(1.165,r):0,t=a/A*6.28318;P.push(Math.cos(t)*d,0,Math.sin(t)*d)}for(let r=0;r<Rr;r++)for(let a=0;a<A;a++){const k=r*(A+1)+a;Q.push(k,k+1,k+A+1,k+1,k+A+2,k+A+1)}w.setAttribute('position',new T.Float32BufferAttribute(P,3));w.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));w.setIndex(Q);sea=new T.Mesh(w,waterMat());sea.frustumCulled=false;sea.receiveShadow=true;grp.add(sea);
 const calm=()=>{const m=waterMat(),f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('am=(1.-smoothstep(60.,420.,dd))','am=.12');};m.customProgramCacheKey=()=>'waterC';return m},cm=calm();
 const lg=new T.CircleGeometry(LAKE.r+24,60).rotateX(-Math.PI/2);lake=new T.Mesh(lg,cm);lake.position.set(LAKE.x,LAKE.y,LAKE.z);grp.add(lake);ice=new T.Mesh(lg.clone(),new T.MeshStandardMaterial({color:0xb8cdd8,roughness:.22}));ice.position.copy(lake.position);ice.position.y+=.04;ice.receiveShadow=true;ice.visible=false;grp.add(ice);
 const rp=[],ri=[],rn=[];for(const r of RIV){const pts=[];for(let i=0;i<r.length-1;i++){const m=Math.ceil(Math.hypot(r[i+1][0]-r[i][0],r[i+1][1]-r[i][1])/5);for(let k=0;k<m+(i===r.length-2?1:0);k++){const t=k/m;pts.push([lerp(r[i][0],r[i+1][0],t),lerp(r[i][1],r[i+1][1],t),lerp(r[i][2],r[i+1][2],t)])}}const o=rp.length/3;pts.forEach((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;for(const s of[-1,1]){rp.push(p[0]+nx*s*10.5,p[2],p[1]+nz*s*10.5);rn.push(0,1,0)}});for(let i=0;i<pts.length-1;i++){const k=o+i*2;ri.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(rp,3));rg.setAttribute('normal',new T.Float32BufferAttribute(rn,3));rg.setIndex(ri);const rm=calm();rm.side=T.DoubleSide;rivM=new T.Mesh(rg,rm);grp.add(rivM)}
export function farPaint(){const g=far.geometry,p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,m=HALF*2/FS+1,o={};for(let j=0;j<m;j++)for(let i=0;i<m;i++){const k=(j*m+i)*3,x=i*FS-HALF,z=j*FS-HALF;let y=1e9;for(const[a,b]of[[0,0],[6,0],[-6,0],[0,6],[0,-6],[9,9],[-9,-9]])y=Math.min(y,hAt(x+a,z+b));const a=(hAt(x-12,z)-hAt(x+12,z))/24,b=(hAt(x,z-12)-hAt(x,z+12))/24,l=Math.hypot(a,1,b);p[k]=x;p[k+1]=y-2.2;p[k+2]=z;n[k]=a/l;n[k+1]=1/l;n[k+2]=b/l;const B=paint(x,z,y,Math.hypot(a,b),o),s=o.g[3],f=B===1||B===3||B===4?1:0;let q=o.c.map(v=>v*1.5);if(f)q=B===1?[.16,.25,.09]:B===3?(W.season===2?[.42,.27,.09]:[.22,.29,.11]):[.12,.18,.10];for(let e=0;e<3;e++)c[k+e]=lerp(q[e],1.25,s*(f?.75:1))}for(const k of['position','normal','color'])g.attributes[k].needsUpdate=true}
export function step(px,pz){sea.position.set(Math.round(px/6)*6,0,Math.round(pz/6)*6);sea.material.userData.uO.value.set(sea.position.x,sea.position.z);lake.visible=!W.ice;ice.visible=!!W.ice;lake.material.userData.uO.value.set(LAKE.x,LAKE.z)}
