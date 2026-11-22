<script>
{
'use strict';
/* ================= CORE ================= */
const $=s=>document.querySelector(s);
const cv=$('#cv');let ctx=cv.getContext('2d');
const T=16,LAND=12,LP=T*LAND,INK='#2b1d36';
let W=0,H=0,DPR=1,Z=3,time=0;
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=Math.random;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const easeOutBack=t=>{t=clamp(t,0,1);const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)};
function hash(x,y,s){let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul((s|0)+1,982451653);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function wpick(w){let s=0;for(const k in w)s+=w[k];let r=rnd()*s;for(const k in w){r-=w[k];if(r<=0)return k}return Object.keys(w)[0]}
function shade(hex,a){const n=parseInt(hex.slice(1,7),16);const r=clamp((n>>16)+a,0,255),g=clamp((n>>8&255)+a,0,255),b=clamp((n&255)+a,0,255);return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const isTouch=('ontouchstart' in window)||matchMedia('(pointer:coarse)').matches;
let SET={music:1,sfx:1};
try{Object.assign(SET,JSON.parse(localStorage.getItem('bitforge_set')||'{}'))}catch(e){}
function saveSet(){try{localStorage.setItem('bitforge_set',JSON.stringify(SET))}catch(e){}}

/* ================= AUDIO ================= */
const AU={ctx:null};
function auInit(){
 if(AU.ctx){if(AU.ctx.state==='suspended')AU.ctx.resume().catch(()=>{});return}
 try{const C=window.AudioContext||window.webkitAudioContext;const a=new C();AU.ctx=a;
  AU.m=a.createGain();AU.m.gain.value=.5;AU.m.connect(a.destination);
  AU.s=a.createGain();AU.s.connect(AU.m);AU.mu=a.createGain();AU.mu.gain.value=.16;AU.mu.connect(AU.m);
  const len=a.sampleRate*.6|0;AU.nb=a.createBuffer(1,len,a.sampleRate);const d=AU.nb.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 }catch(e){AU.ctx=null}}
function tone(f,d,type,v,slide,delay,dest){const a=AU.ctx;if(!a)return;if(!dest&&!SET.sfx)return;
 try{const t=a.currentTime+(delay||0);const o=a.createOscillator(),g=a.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);
 if(slide&&slide!==1)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.1,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g);g.connect(dest||AU.s);o.start(t);o.stop(t+d+.05)}catch(e){}}
function noise(d,v,f,delay){const a=AU.ctx;if(!a||!SET.sfx)return;
 try{const t=a.currentTime+(delay||0);const s=a.createBufferSource();s.buffer=AU.nb;const fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f||1000;fl.Q.value=.9;
 const g=a.createGain();g.gain.setValueAtTime(v||.2,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(AU.s);s.start(t);s.stop(t+d+.02)}catch(e){}}
let pickCombo=0,pickT=0;
const sfx={
 hit:p=>{p=p||1;noise(.07,.2,1500*p);tone(170*p,.07,'square',.06,.6)},
 brk:()=>{noise(.2,.28,650);tone(320,.2,'square',.08,.35);tone(640,.08,'square',.05,1.5,.02)},
 pick:()=>{if(time-pickT>.6)pickCombo=0;pickT=time;pickCombo=Math.min(pickCombo+1,12);tone(620*Math.pow(1.06,pickCombo),.07,'square',.055,1.4)},
 swing:()=>noise(.05,.06,3200),
 craft:()=>{[523,659,784].forEach((f,i)=>tone(f,.09,'square',.055,1,i*.055))},
 buy:()=>{[392,523,659,784,1046].forEach((f,i)=>tone(f,.13,'triangle',.13,1,i*.07))},
 hurt:()=>{tone(240,.28,'sawtooth',.12,.35);noise(.15,.2,500)},
 kill:()=>{tone(520,.13,'square',.08,.3);noise(.13,.16,1300)},
 lvl:()=>{[523,659,784,1046,784,1046,1318].forEach((f,i)=>tone(f,.15,'square',.065,1,i*.08))},
 ev:()=>{[880,660,880,660].forEach((f,i)=>tone(f,.1,'square',.07,1,i*.12))},
 blip:()=>tone(1150+Math.random()*350,.022,'square',.022),
 boom:()=>{noise(.7,.45,280);tone(110,.55,'sawtooth',.16,.3)},
 ok:()=>{tone(784,.08,'square',.07);tone(1046,.13,'square',.07,1,.08)},
 no:()=>{tone(220,.12,'square',.07);tone(160,.16,'square',.07,1,.1)},
 shoot:()=>tone(980,.05,'square',.025,.5),
 tele:()=>tone(300,.22,'sine',.09,4),
 ui:()=>tone(900,.04,'square',.04,1.3),
 splash:()=>{noise(.4,.22,900);noise(.3,.12,2400,.05)},
 step:()=>noise(.03,.025,500)
};
/* --- music: piccolo sequencer chiptune --- */
const MUS={step:0,next:0};
const mtof=m=>440*Math.pow(2,(m-69)/12);
const CH_DAY=[[48,55,60,64],[45,52,57,60],[41,48,53,57],[43,50,55,59]];
const CH_BOSS=[[45,52,57,60],[41,48,53,57],[44,51,56,59],[40,47,52,56]];
const MEL=[0,-1,2,-1,3,-1,2,1,-1,2,-1,3,2,-1,1,-1];
function musicTick(boss,night){const a=AU.ctx;if(!a||!SET.music)return;const spb=60/(boss?132:100)/4;
 if(MUS.next<a.currentTime)MUS.next=a.currentTime+.06;
 while(MUS.next<a.currentTime+.25){const s=MUS.step,bar=Math.floor(s/16)%4,st=s%16,C=(boss?CH_BOSS:CH_DAY)[bar],t=MUS.next-a.currentTime;
  if(st%4===0)tone(mtof(C[0]-12),spb*3.4,'triangle',.24,1,t,AU.mu);
  if(boss&&st%4===2)tone(mtof(C[0]-12),spb*1.5,'triangle',.18,1,t,AU.mu);
  if(st%2===0){const arp=[0,1,2,3,2,1,2,3][(st/2)%8];tone(mtof(C[arp]+12),spb*1.5,'square',night>.4?.025:.04,1,t,AU.mu)}
  const m=MEL[st];if(m>=0&&Math.floor(s/64)%2===1&&!boss)tone(mtof(C[m]+24),spb*1.8,'triangle',.06,1,t,AU.mu);
  if(boss&&st%2===1)tone(mtof(C[(st>>1)%4]+24),spb*.9,'square',.03,1,t,AU.mu);
  MUS.step++;MUS.next+=spb}}

/* ================= SPRITES ================= */
function cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function mk(w,h,f){const c=cvs(w,h);const g=c.getContext('2d');f(g);return c}
function R(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function D(g,cx,cy,rx,ry,c){if(c)g.fillStyle=c;for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<=1){if(c)g.fillRect(x,y,1,1);else g.clearRect(x,y,1,1)}}}
function tint(c,col){return mk(c.width,c.height,t=>{t.drawImage(c,0,0);t.globalCompositeOperation='source-in';R(t,0,0,c.width,c.height,col)})}
function outline(c,col){const o=cvs(c.width+2,c.height+2),g=o.getContext('2d');const tm=tint(c,col||INK);
 for(const[dx,dy]of[[0,1],[2,1],[1,0],[1,2]])g.drawImage(tm,dx,dy);g.drawImage(c,1,1);return o}
function crystal(g,x,b,w,h,cl,cd,hi){const m=(w-1)/2;for(let i=0;i<w;i++){const ch=h-Math.round(Math.abs(i-m)*1.4);R(g,x+i,b-ch,1,ch,i<=m?cl:cd)}R(g,x+Math.floor(m),b-h+2,1,2,hi)}

const ICON={},ICONURL={};
const icDraw={
 silicio:g=>{crystal(g,1,11,4,7,'#cbb8ff','#8f78d6','#fff');crystal(g,4,11,5,10,'#e0d4ff','#9c86e0','#fff');crystal(g,8,11,4,6,'#cbb8ff','#8f78d6','#fff')},
 rame:g=>{D(g,6,7,5.5,4.2,'#9c4a1c');D(g,5.6,6.4,4.6,3.4,'#e8803a');D(g,4.4,5.2,2,1.4,'#ffc08a');R(g,8,8,1,1,'#ffb26b')},
 oro:g=>{D(g,6,7,5.5,4.2,'#b8860b');D(g,5.6,6.4,4.6,3.4,'#ffd23f');D(g,4.4,5.2,2,1.4,'#fff3b0');R(g,8,8,1,1,'#fff3b0')},
 fibra:g=>{R(g,1,9,10,2,'#2b6f8a');for(let k=0;k<3;k++){for(let i=0;i<9;i++){const x=2+k*3+Math.round(Math.sin(i*.7+k*2));R(g,x,i,1,1,k===1?'#9ff8ff':'#3fd0e6')}R(g,2+k*3+Math.round(Math.sin(k*2)),0,1,1,'#fff')}},
 caffe:g=>{D(g,6,6,4.2,5.2,'#4a2414');D(g,5.6,5.6,3.4,4.4,'#8a4b2a');for(let i=0;i<8;i++)R(g,6+Math.round(Math.sin(i*.8)*.8),2+i,1,1,'#3a1c0e');R(g,4,3,1,2,'#c07a50')},
 litio:g=>{crystal(g,2,11,6,11,'#ffd3e6','#ff7fb0','#fff');crystal(g,8,11,3,5,'#ffd3e6','#ff7fb0','#fff')},
 dati:g=>{R(g,1,2,10,9,'#1c7a44');R(g,2,3,8,7,'#2fbf66');R(g,1,2,10,1,'#8affb0');R(g,3,4,1,4,'#e6fff0');R(g,5,4,3,1,'#e6fff0');R(g,5,7,3,1,'#e6fff0');R(g,5,4,1,4,'#e6fff0');R(g,7,4,1,4,'#e6fff0');R(g,9,4,1,4,'#e6fff0')},
 patch:g=>{R(g,1,3,10,6,'#5aa9ff');R(g,1,3,10,1,'#bfe0ff');R(g,4,3,4,6,'#e8f4ff');R(g,5,5,2,2,'#5aa9ff');R(g,1,8,10,1,'#3577c4')},
 wafer:g=>{for(let y=0;y<12;y++)for(let x=0;x<12;x++){const dx=x+.5-6,dy=y+.5-6,r=dx*dx+dy*dy;if(r<=30)R(g,x,y,1,1,r>22?'#8d93a8':(x%3===0||y%3===0)?'#aab1c7':'#dde1ee')}R(g,3,3,2,1,'#fff');R(g,3,4,1,1,'#fff')},
 filo:g=>{D(g,6,6,5.5,5.5,'#9c4a1c');D(g,6,6,4.6,4.6,'#e8803a');for(let y=1;y<12;y+=2)for(let x=0;x<12;x++){const dx=x+.5-6,dy=y+.5-6;if(dx*dx+dy*dy<=21)R(g,x,y,1,1,'#c8642a')}D(g,6,6,2,2,null);R(g,3,2,2,1,'#ffc08a')},
 espresso:g=>{R(g,2,4,7,6,'#f4f0ea');R(g,2,4,7,1,'#fff');R(g,3,5,5,1,'#5a2e18');R(g,9,5,2,3,'#f4f0ea');R(g,10,6,1,1,'#c9c2b8');R(g,1,10,10,1,'#c9c2b8');R(g,4,0,1,3,'#e8e0f0');R(g,6,1,1,2,'#e8e0f0')},
 transistor:g=>{R(g,2,1,8,6,'#2b2b3a');R(g,3,0,6,1,'#2b2b3a');R(g,3,1,6,1,'#4a4a60');R(g,2,6,8,1,'#1a1a24');R(g,4,3,4,1,'#8c8ca0');R(g,3,7,1,5,'#b8bdc8');R(g,6,7,1,5,'#b8bdc8');R(g,8,7,1,5,'#b8bdc8')},
 chip:g=>{for(let i=0;i<4;i++){R(g,3+i*2,0,1,2,'#d0d4de');R(g,3+i*2,10,1,2,'#d0d4de');R(g,0,3+i*2,2,1,'#d0d4de');R(g,10,3+i*2,2,1,'#d0d4de')}R(g,2,2,8,8,'#22222e');R(g,2,2,8,1,'#454558');R(g,3,3,1,1,'#fff');R(g,5,5,3,3,'#33334a')},
 cpu:g=>{R(g,0,0,12,12,'#1e7a3c');R(g,0,0,12,1,'#3fb860');for(let i=1;i<11;i+=2){R(g,i,0,1,1,'#ffd23f');R(g,i,11,1,1,'#ffd23f');R(g,0,i,1,1,'#ffd23f');R(g,11,i,1,1,'#ffd23f')}R(g,3,3,6,6,'#c9cfe0');R(g,3,3,6,1,'#fff');R(g,4,4,4,4,'#8d93a8');R(g,5,5,2,2,'#5ef0ff')},
 batteria:g=>{R(g,4,0,4,2,'#b8bdc8');R(g,2,2,8,10,'#2b2b3a');R(g,3,6,6,5,'#5dff8a');R(g,3,6,2,5,'#b8ffd0');R(g,5,7,2,3,'#1c7a44');R(g,3,3,6,1,'#4a4a60')},
 cavo:g=>{const pts=[[1,10],[2,10],[3,9],[4,9],[4,8],[5,7],[6,7],[6,6]];for(const[x,y]of pts){R(g,x,y,2,2,'#2f6fe0');R(g,x,y,1,1,'#7aa8ff')}R(g,6,0,6,6,'#cfe6f5');R(g,6,0,6,1,'#fff');R(g,7,1,1,2,'#ffd23f');R(g,9,1,1,2,'#ffd23f');R(g,11,1,1,2,'#ffd23f');R(g,7,4,4,2,'#9fbfd8')},
 ia:g=>{R(g,1,1,10,10,'#3a1e5c');R(g,1,1,10,1,'#7a4fc0');for(let i=0;i<4;i++){R(g,3+i*2,0,1,1,'#ffd23f');R(g,3+i*2,11,1,1,'#ffd23f')}D(g,6,6,3.6,3.1,'#ff6ad5');D(g,6,6,2.4,2,'#ffc2f0');R(g,6,3,1,6,'#a03c8c');R(g,4,5,2,1,'#a03c8c');R(g,7,7,2,1,'#a03c8c')},
 frammento:g=>{crystal(g,2,11,8,11,'#b8fbff','#23c4b4','#fff');R(g,5,4,2,2,'#ffd23f');R(g,5,7,1,1,'#ffd23f')},
 bit:g=>{D(g,6,6,5.6,5.6,'#b07a08');D(g,6,5.6,4.9,4.9,'#ffd23f');R(g,5,3,2,6,'#c98a10');R(g,4,3,1,1,'#c98a10');R(g,4,8,4,1,'#c98a10');R(g,3,3,1,2,'#fff6c0')},
 t0:g=>{R(g,5,0,2,6,'#c9cfe0');R(g,5,0,1,6,'#fff');R(g,4,6,4,6,'#ffb627');R(g,4,6,1,6,'#ffe08a')},
 t1:g=>{R(g,5,0,2,4,'#ff8a3d');R(g,5,0,1,1,'#ffe08a');R(g,4,4,4,8,'#6b4a2e');R(g,4,4,4,1,'#8a6440');R(g,8,9,2,1,'#2b1d36');R(g,9,10,1,2,'#2b1d36')},
 t2:g=>{R(g,1,1,10,7,'#2b2b3a');R(g,2,2,8,5,'#5ef0ff');R(g,3,3,3,1,'#fff');R(g,3,5,5,1,'#1c7a8a');R(g,5,8,2,4,'#7d889e')},
 t3:g=>{R(g,1,4,8,4,'#ff5d73');R(g,1,4,8,1,'#ff9aa8');R(g,9,5,3,2,'#ffd23f');R(g,2,8,3,4,'#3e4556');R(g,3,6,2,1,'#fff')},
 t4:g=>{R(g,1,1,10,5,'#c77dff');R(g,1,1,10,1,'#f0d8ff');R(g,3,3,6,1,'#5ef0ff');R(g,5,6,2,6,'#3a2a4a');R(g,5,6,1,6,'#6a5480')},
 zaino:g=>{R(g,2,2,8,10,'#c2563e');R(g,3,1,6,2,'#8f3b2b');R(g,2,3,8,4,'#e07a5a');R(g,4,7,4,3,'#8f3b2b');R(g,5,8,2,1,'#ffd23f');R(g,2,2,8,1,'#ff9a7a')},
 build:g=>{R(g,1,1,8,4,'#7d889e');R(g,1,1,8,1,'#c9cfe0');R(g,5,5,2,7,'#a0703a');R(g,5,5,1,7,'#c99560');R(g,8,2,3,2,'#5a6478')},
 map:g=>{R(g,1,2,10,9,'#23c4b4');R(g,1,2,10,1,'#9ff8ff');R(g,3,4,3,3,'#7bd14b');R(g,7,6,3,3,'#7bd14b');R(g,6,3,1,7,'#e6fff8');R(g,7,7,1,1,'#ff5d73')},
 menu:g=>{R(g,2,2,8,2,'#2b1d36');R(g,2,5,8,2,'#2b1d36');R(g,2,8,8,2,'#2b1d36')},
 lock:g=>{R(g,3,1,6,6,'#7d889e');R(g,4,2,4,5,'#fff6e5');R(g,2,5,8,7,'#ffb627');R(g,5,7,2,3,'#2b1d36')}
};
const HEART={};
function heartSpr(fill){return outline(mk(9,8,g=>{const rows=['.##.##.','#######','#######','.#####.','..###..','...#...'];
 rows.forEach((r,y)=>{for(let x=0;x<7;x++)if(r[x]==='#'){const c=fill==='e'?'#7a6a7e':fill==='f'||(fill==='h'&&x<4)?(y<2&&x<3?'#ff9aa8':'#ff3864'):'#7a6a7e';R(g,x+1,y+1,1,1,c)}})}))}
function buildIcons(){for(const k in icDraw){const c=outline(mk(12,12,icDraw[k]));ICON[k]=c;ICONURL[k]=c.toDataURL()}
 for(const f of['f','h','e']){HEART[f]=heartSpr(f).toDataURL()}}

/* ---- node sprites ---- */
const NSPR={},NSPRW={};
function buildNodeSprites(){
 NSPR.quarzo=outline(mk(15,15,g=>{R(g,0,13,15,2,'#7d7890');R(g,1,12,13,1,'#a09ab2');crystal(g,1,13,5,8,'#cbb8ff','#8f78d6','#fff');crystal(g,5,13,5,12,'#e3d8ff','#9c86e0','#fff');crystal(g,10,13,4,7,'#cbb8ff','#8f78d6','#fff')}));
 NSPR.rame=outline(mk(15,11,g=>{D(g,7.5,6.5,7.2,4.4,'#5e5462');D(g,7,6,6.4,3.8,'#a39aa8');D(g,5.5,4.5,3,1.6,'#c8c0cc');[[3,6],[9,4],[11,7],[6,8]].forEach(([x,y])=>{R(g,x,y,2,2,'#e8803a');R(g,x,y,1,1,'#ffc08a')})}));
 NSPR.oro=outline(mk(16,12,g=>{D(g,8,7,7.8,4.8,'#3a3040');D(g,7.5,6.5,7,4.2,'#6e6075');D(g,6,5,3,1.6,'#8e8096');[[3,6],[9,4],[12,7],[6,9],[10,8]].forEach(([x,y],i)=>{R(g,x,y,2,2,'#ffd23f');R(g,x,y,1,1,'#fff3b0')});R(g,8,2,1,3,'#fff6c0');R(g,7,3,3,1,'#fff6c0')}));
 NSPR.albero=outline(mk(17,25,g=>{R(g,7,14,3,11,'#6b4a2e');R(g,7,14,1,11,'#8a6440');R(g,5,23,7,2,'#5a3c24');D(g,8.5,9,8,7.5,'#17607a');D(g,8.5,8.5,7,6.4,'#2aa5b8');D(g,7,6.5,4,3.4,'#56d6e6');
  [[3,4],[12,4],[8,1],[5,12],[11,12],[15,8],[1,8],[9,7],[14,11]].forEach(([x,y])=>R(g,x,y,1,1,'#e6feff'));R(g,6,9,1,1,'#ffb627')}));
 NSPR.litio=outline(mk(12,17,g=>{R(g,0,15,12,2,'#b9c8d2');crystal(g,2,16,6,15,'#ffe3ef','#ff86b6','#fff');crystal(g,7,16,4,8,'#ffd3e6','#e86a9c','#fff')}));
 NSPR.caffe=outline(mk(15,12,g=>{D(g,7.5,7,7.2,5,'#2a6a26');D(g,7,6,6.2,4.2,'#4fae3c');D(g,5.5,4.5,3,2,'#7fd860');[[3,6],[8,4],[10,8],[5,9],[12,5]].forEach(([x,y])=>{R(g,x,y,2,2,'#d8343f');R(g,x,y,1,1,'#ff8a8a')})}));
 NSPR.fiore=outline(mk(11,16,g=>{R(g,5,7,1,9,'#2f7a2a');R(g,3,11,2,1,'#4fae3c');R(g,6,9,2,1,'#4fae3c');R(g,2,10,1,1,'#4fae3c');D(g,5.5,4.5,4.6,4.6,'#13603a');D(g,5.5,4.5,3.6,3.6,'#5dff8a');R(g,4,3,1,3,'#eafff0');R(g,6,3,2,1,'#eafff0');R(g,6,5,2,1,'#eafff0');R(g,7,3,1,3,'#eafff0')}));
 NSPR.rovina=outline(mk(18,23,g=>{R(g,2,3,14,20,'#23232f');R(g,2,3,14,1,'#4a4a60');for(let i=0;i<4;i++){R(g,4,6+i*4,10,2,'#33334a');R(g,12,6+i*4,1,1,i%2?'#5dff8a':'#5ef0ff');R(g,10,6+i*4,1,1,'#ff5d73')}
  g.clearRect(11,3,5,3);R(g,11,6,5,1,'#4a4a60');R(g,13,5,2,1,'#4a4a60');R(g,1,19,7,4,'#4fae3c');R(g,12,21,5,2,'#4fae3c');R(g,1,18,3,1,'#7fd860');R(g,14,20,2,1,'#7fd860')}));
 NSPR.cache=outline(mk(19,14,g=>{D(g,9.5,8,9.2,5.8,'#2e2040');D(g,9,7.5,8,4.8,'#5a4670');D(g,7,5.5,3,1.6,'#8a76a0');[[4,6],[9,5],[13,8],[7,9],[12,10],[15,6]].forEach(([x,y],i)=>{R(g,x,y,2,2,i%2?'#ffd23f':'#ff9ec7');R(g,x,y,1,1,'#fff')})}));
 for(const k in NSPR)NSPRW[k]=tint(NSPR[k],'#ffffff');
}

/* ---- enemy sprites ---- */
const ESPR={};
function bugSpr(f,p){return outline(mk(15,11,g=>{
 for(const lx of[3,6,9]){const up=(f+(lx===6?1:0))%2;R(g,lx,8,1,up?2:3,INK);R(g,lx-1,up?9:10,1,1,INK)}
 D(g,7,5.5,5.4,3.8,p.d);D(g,7,5,4.6,3,p.m);R(g,7,2,1,6,p.d);D(g,5,3.6,1.6,1,p.l);D(g,9.5,3.6,1.2,.8,p.l);
 D(g,12.5,6,2.2,2.2,INK);R(g,13,5,1,1,'#ff3864');R(g,12,2,1,2,INK);R(g,13,1,1,1,INK);R(g,11,1,1,2,INK)}))}
function buildEnemySprites(){
 const pb={d:'#4a2378',m:'#9b5de5',l:'#d9c0ff'},pc={d:'#7a1426',m:'#ff3864',l:'#ffc0cc'};
 ESPR.bug=[bugSpr(0,pb),bugSpr(1,pb)];ESPR.critico=[bugSpr(0,pc),bugSpr(1,pc)];
 const gl=outline(mk(12,12,g=>{R(g,0,0,12,12,'#ff5dd6');R(g,1,1,10,10,'#c43ab0');for(let i=0;i<9;i++)R(g,1+((i*7)%10),1+((i*5)%10),1,1,i%2?'#5ef0ff':'#ffd0f5');R(g,2,4,3,3,'#fff');R(g,7,4,3,3,'#fff');R(g,3,5,1,1,INK);R(g,8,5,1,1,INK);R(g,3,9,6,1,INK);R(g,0,0,12,1,'#ffb3ef')}));
 ESPR.glitch=[gl,tint(gl,'#5ef0ff'),tint(gl,'#ff3864')];
 const vi=f=>outline(mk(16,16,g=>{for(let i=0;i<8;i++){const a=i*Math.PI/4+(f?.39:0),x=Math.round(7.5+Math.cos(a)*6.2),y=Math.round(7.5+Math.sin(a)*6.2);R(g,x,y,2,2,'#1c7a44');R(g,Math.round(7.5+Math.cos(a)*7.2),Math.round(7.5+Math.sin(a)*7.2),1,1,'#ff3864')}
  D(g,8,8,5.2,5.2,'#1f9a52');D(g,7.6,7.6,4.4,4.4,'#5dff8a');D(g,6,6,1.6,1.2,'#d4ffe2');R(g,5,7,2,2,INK);R(g,9,7,2,2,INK);R(g,5,6,2,1,'#1c7a44');R(g,9,6,2,1,'#1c7a44');R(g,6,11,4,1,INK)}));
 ESPR.virus=[vi(0),vi(1)];
 ESPR.boss=outline(mk(42,42,g=>{for(let i=0;i<5;i++){const x=6+i*7;crystal(g,x,10,5,8+(i%2?2:5),'#5a1d3e','#3a1028','#ff3864')}
  D(g,21,24,19,16,'#14070f');D(g,21,23,17.5,14.5,'#3a1630');D(g,17,17,8,5,'#52203f');
  R(g,8,18,10,6,'#14070f');R(g,24,18,10,6,'#14070f');R(g,9,19,8,4,'#ff3864');R(g,25,19,8,4,'#ff3864');R(g,11,20,3,2,'#ffd0d8');R(g,27,20,3,2,'#ffd0d8');
  R(g,11,30,20,5,'#0a0408');for(let i=0;i<6;i++){R(g,12+i*3,30,2,2,'#e9edf5');R(g,13+i*3,33,2,2,'#c9cfe0')}
  [[6,12,1,6],[6,17,3,1],[34,26,1,7],[31,32,3,1],[20,10,1,5]].forEach(([x,y,w,h])=>R(g,x,y,w,h,'#ff3864'))}));
 ESPR.bossW=tint(ESPR.boss,'#ffffff');
 for(const k of['bug','critico','virus'])ESPR[k+'W']=tint(ESPR[k][0],'#ffffff');ESPR.glitchW=tint(gl,'#ffffff');
}
