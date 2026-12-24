// 共用狀態
export const G={t:0,dt:0,P:{x:430,z:640,y:3,h:0,vx:0,vy:0,vz:0,sp:0,act:'',hero:1,isP:1,on:true},cam:{yaw:3.4,pitch:.05,fp:1},foes:[],anim:[],ents:[],shots:[],fx:[],keys:{},stick:{x:0,y:0,m:0},in:null,wx:{rain:0,snow:0,fog:0,cl:.2},paused:true,noise:0};
export const DAYM=1440;
export const fresh=()=>({v:1,t:9*60,hp:70,c:55,p:55,f:55,h:60,st:100,sl:85,sn:90,warm:70,wet:20,fever:0,poison:0,worms:0,trip:0,wounds:[{k:'cut',l:'LA',t:540}],inv:{},hand:'',logs:0,wear:{},cut:[],gone:{},builds:[],stage:0,flag:{},notes:[],known:{},mode:'story',diff:1,x:430,z:640,hd:3.4,look:null,comp:null,ents:[],kills:0,days:0,pins:[],ang:0,box:{},snd:1});
export let sv=fresh();export const setSv=s=>{sv=s};const KEY='mistbone-save';
export const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(sv));return 1}catch{return 0}};export const load=()=>{try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v){sv=Object.assign(fresh(),s);return 1}}catch{}return 0};export const has=()=>{try{return!!localStorage.getItem(KEY)}catch{return 0}};export const wipe=()=>{try{localStorage.removeItem(KEY)}catch{}};
export const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0],dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),angd=(a,b)=>{let d=(b-a)%6.28318;if(d>3.14159)d-=6.28318;if(d<-3.14159)d+=6.28318;return d};
export const hour=()=>sv.t%DAYM/60,day=()=>Math.floor(sv.t/DAYM)+1,season=()=>Math.floor((sv.t/DAYM+(sv.s0||0))/5)%4;export const SN=['春','夏','秋','冬'];
export const fx=(k,x,y,z,o={})=>{if(G.fx.length<140)G.fx.push({k,x,y,z,t:0,l:.5,vx:0,vy:0,vz:0,s:.1,c:0xffffff,...o})};
export const burst=(x,y,z,n,c,s=.06,v=2.4,g=9)=>{for(let i=0;i<n;i++)fx('p',x,y,z,{vx:rnd(-v,v),vy:rnd(v*.1,v),vz:rnd(-v,v),s:s*rnd(.5,1.4),c,l:rnd(.3,.8),g})};
