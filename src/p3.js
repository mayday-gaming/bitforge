/* ================= STATE ================= */
function defState(){return{inv:{},bits:0,xp:0,lvl:1,sp:0,sk:{},tool:0,hp:6,ch:0,intro:{},got:{},made:{},built:{},kills:0,owned:['0,0'],frags:[],npc:{},time:.1,story:0,ver:0,tk:[],bossDead:0,unl:{},flags:{},px:6.5,py:7.5,structs:[]}}
let S=defState();
const G={state:'title',demo:false,sx:0,sy:0,shake:0,slow:0,hurt:0,dead:false,nodeT:1,enT:6,evT:70,saveT:20,storyT:0,regen:0,wall:1,boss:null,merchant:null,markers:[],banT:0,banEv:false,banOn:false,hudT:0};
let lands=new Map(),OL=[],nodes=[],structs=[],enemies=[],drops=[],parts=[],projs=[],ftexts=[],npcs=[],terms=[],fx=[];
let ev=null;
const P={x:6.5,y:7.5,dir:0,ph:0,walk:false,atk:0,atkA:0,cd:0,inv:0,kx:0,ky:0,face:1.57,speed:0,dustT:0,slash:0};
const ADA={x:5.5,y:6.5,blink:0};
const cam={x:6.5*T,y:7.5*T};
const build={on:false,t:null,tx:0,ty:0,manual:false};
const sk=id=>S.sk[id]||0;
const maxHp=()=>6+2*sk('fw');
const cnt=it=>it==='bit'?S.bits:(S.inv[it]||0);
function has(c,m){m=m||1;for(const k in c)if(cnt(k)<c[k]*m)return false;return true}
function pay(c,m){m=m||1;for(const k in c){if(k==='bit')S.bits-=c[k]*m;else S.inv[k]=(S.inv[k]||0)-c[k]*m}}
function prodMult(){return(1+.2*sk('multi')+.06*S.ver)*(ev&&ev.id==='hackathon'?2:1)}
function nightAmt(){const t=S.time;let n=0;if(t<.55)n=0;else if(t<.65)n=(t-.55)/.1*.7;else if(t<.9)n=.7;else n=(1-t)/.1*.7;if(ev&&ev.id==='blackout')n=Math.max(n,.78);return n}
const unlocked=st=>S.ch>=STRUCT[st].ch||!!S.unl[st];
const xpNeed=l=>Math.round(18+l*l*7);

/* ================= LANDS ================= */
const LK=(x,y)=>x+','+y;
function getLand(lx,ly){const k=LK(lx,ly);let L=lands.get(k);if(!L){const inS=lx>=-2&&lx<=2&&ly>=-2&&ly<=2;const b=inS?MAP[ly+2][lx+2]:'VMSFC'[Math.floor(hash(lx,ly,11)*5)];
 L={lx,ly,k,b,owned:false,rise:1,cv:null,tier:inS?0:Math.max(Math.abs(lx),Math.abs(ly))-2,inS,npc:NPC_AT[k]||null,term:TERM_AT.includes(k)};lands.set(k,L)}return L}
function own(lx,ly){const L=lands.get(LK(lx,ly));return !!(L&&L.owned)}
function isGround(tx,ty){const lx=Math.floor(tx/LAND),ly=Math.floor(ty/LAND);if(!own(lx,ly))return false;const x=tx-lx*LAND,y=ty-ly*LAND;
 if(x===0&&y===0&&!own(lx-1,ly)&&!own(lx,ly-1))return false;
 if(x===LAND-1&&y===0&&!own(lx+1,ly)&&!own(lx,ly-1))return false;
 if(x===0&&y===LAND-1&&!own(lx-1,ly)&&!own(lx,ly+1))return false;
 if(x===LAND-1&&y===LAND-1&&!own(lx+1,ly)&&!own(lx,ly+1))return false;return true}
function deco(g,bi,px,py,h,tx,ty){const h2=hash(tx,ty,9),dx=px+((h2*10)|0)+2,dy=py+(((h2*97)%10)|0)+3;
 switch(bi){
 case'V':if(h<.22){R(g,dx,dy,1,2,'#5aa83a');R(g,dx+2,dy-1,1,3,'#5aa83a');R(g,dx+4,dy,1,2,'#5aa83a')}else if(h<.28){R(g,dx,dy,3,1,'#fff');R(g,dx+1,dy-1,1,3,'#fff');R(g,dx+1,dy,1,1,'#ffd23f')}else if(h<.32){R(g,dx,dy,2,2,'#ff9ec7');R(g,dx,dy,1,1,'#fff')}else if(h<.36)R(g,dx,dy,2,1,'#a9a1b4');break;
 case'M':if(h<.25){R(g,dx,dy,2,1,'#b57a48');R(g,dx+3,dy+2,1,1,'#b57a48')}else if(h<.33){R(g,dx,dy,3,2,'#9a8a7e');R(g,dx,dy,2,1,'#c9b9ac')}else if(h<.37){R(g,dx,dy,1,1,'#e8803a');R(g,dx+1,dy+1,1,1,'#ffc08a')}break;
 case'S':if(h<.25){R(g,dx,dy,1,1,'#fff');R(g,dx+2,dy+1,1,1,'#fff');R(g,dx+1,dy+2,1,1,'#cfe2ea')}else if(h<.34){R(g,dx,dy,4,1,'#cddde6');R(g,dx+3,dy+1,3,1,'#cddde6')}else if(h<.38)R(g,dx,dy,2,2,'#ffd3e6');break;
 case'F':if(h<.25){R(g,dx,dy,1,3,'#2a755a');R(g,dx+2,dy-1,1,4,'#2f8063');R(g,dx+4,dy+1,1,2,'#2a755a')}else if(h<.31){R(g,dx,dy,2,2,'#9ff8ff');R(g,dx,dy+2,1,2,'#d8f0e8')}else if(h<.35)R(g,dx,dy,3,1,'#5dff8a');break;
 case'C':if(h<.22){R(g,dx,dy,5,2,'#f1ebff');R(g,dx+1,dy-1,3,1,'#f1ebff')}else if(h<.3){R(g,dx,dy,1,3,'#a08ad6');R(g,dx+2,dy,2,3,'#a08ad6')}else if(h<.34)R(g,dx,dy,2,2,'#5ef0ff');break;
 case'X':if(h<.3){R(g,dx,dy,3,1,'#ff3864');R(g,dx+2,dy+1,2,1,'#ff3864');R(g,dx+3,dy+2,1,1,'#a01c40')}else if(h<.45)R(g,dx,dy,2,2,'#1a0d15');break}}
function buildLand(L){const b=BIOMES[L.b];const c=cvs(LP,LP+9),g=c.getContext('2d');const ox=L.lx*LAND,oy=L.ly*LAND;
 for(let y=0;y<LAND;y++)for(let x=0;x<LAND;x++){const tx=ox+x,ty=oy+y;if(!isGround(tx,ty))continue;R(g,x*T,y*T,T,T,b.g[(x+y)&1]);deco(g,L.b,x*T,y*T,hash(tx,ty,7),tx,ty)}
 // tracce di circuito
 g.globalCompositeOperation='source-atop';let sd=hash(L.lx,L.ly,5)*1e6|0;const rn=()=>{sd=(sd*1103515245+12345)&0x7fffffff;return sd/0x7fffffff};
 for(let k=0;k<3;k++){let x=1+Math.floor(rn()*10),y=1+Math.floor(rn()*10);let d=Math.floor(rn()*4);const pads=[[x,y]];
  for(let seg=0;seg<2;seg++){const len=(seg?2:3)+Math.floor(rn()*4);const[ddx,ddy]=[[1,0],[0,1],[-1,0],[0,-1]][d];for(let i=0;i<len;i++){const nx=x+ddx,ny=y+ddy;if(nx<1||ny<1||nx>10||ny>10)break;R(g,Math.min(x,nx)*T+8,Math.min(y,ny)*T+8,ddx?T+1:1,ddy?T+1:1,b.tr);x=nx;y=ny}d=(d+(rn()<.5?1:3))%4}pads.push([x,y]);
  for(const[px,py]of pads){R(g,px*T+7,py*T+7,3,3,b.tr);R(g,px*T+8,py*T+8,1,1,L.b==='X'?'#ff3864':'#ffd23f')}}
 g.globalCompositeOperation='source-over';
 for(let y=0;y<LAND;y++)for(let x=0;x<LAND;x++){const tx=ox+x,ty=oy+y;if(!isGround(tx,ty))continue;const px=x*T,py=y*T;
  const up=isGround(tx,ty-1),dn=isGround(tx,ty+1),lf=isGround(tx-1,ty),rt=isGround(tx+1,ty);
  if(!up)R(g,px,py,T,1,shade(b.g[0],28));if(!lf)R(g,px,py,1,T,shade(b.g[0],14));if(!rt)R(g,px+T-1,py,1,T,shade(b.g[0],-18));
  if(!dn){R(g,px,py+T-1,T,1,shade(b.g[0],-24));R(g,px,py+T,T,6,b.cl[0]);R(g,px,py+T+6,T,3,b.cl[1]);R(g,px,py+T,T,1,shade(b.cl[0],22));for(let i=0;i<3;i++){const hh=hash(tx,ty,i+20);R(g,px+((hh*14)|0),py+T+2+(i%2)*2,2,1,b.cl[1])}if(!lf)R(g,px,py+T,1,9,b.cl[1]);if(!rt)R(g,px+T-1,py+T,1,9,b.cl[1])}}
 L.cv=c}
function rebuildAround(L){for(const[dx,dy]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const N=lands.get(LK(L.lx+dx,L.ly+dy));if(N&&N.owned)buildLand(N)}}
function refreshOwned(){OL=S.owned.map(k=>{const[a,b]=k.split(',').map(Number);return getLand(a,b)});computeMarkers()}
function canShow(L){if(L.owned)return false;if(L.inS)return L.b!=='X'||S.ch>=6;return !!S.story}
function computeMarkers(){const m=new Map();for(const L of OL)for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const N=getLand(L.lx+dx,L.ly+dy);if(canShow(N))m.set(N.k,N)}G.markers=[...m.values()]}
function landCost(L){if(L.b==='X')return 0;const n=S.owned.length;return Math.round((20+25*(n-1)+5*(n-1)*(n-1))*(1-.08*sk('comp')))}
function onLandOwned(L){if(L.npc&&!npcs.find(n=>n.id===L.npc))npcs.push({id:L.npc,x:L.lx*LAND+4.5,y:L.ly*LAND+5.5,dir:0,bob:rnd()*6});if(L.term&&!terms.find(t=>t.k===L.k))terms.push({k:L.k,x:L.lx*LAND+7.5,y:L.ly*LAND+5.5})}
function buyLand(L){const c=landCost(L);if(S.bits<c||!G.markers.includes(L))return false;S.bits-=c;L.owned=true;S.owned.push(L.k);L.rise=0;refreshOwned();rebuildAround(L);onLandOwned(L);
 if(L.b!=='X')for(let i=0;i<4;i++)spawnNode(L,null,-.5-i*.18);
 const cx=(L.lx*LAND+6)*T,cy=(L.ly*LAND+6)*T;for(let i=0;i<70;i++){const a=rnd()*6.28;part(cx+Math.cos(a)*90,cy+Math.sin(a)*90,(rnd()-.5)*40,-40-rnd()*90,.6+rnd()*.7,rnd()<.5?'#e6fffb':'#9ff8ff',2+ri(0,1),170)}
 shake(7);sfx.buy();sfx.splash();banner('Isola online',BIOMES[L.b].n+(L.tier>0?' · Livello '+(L.tier+1):''),'teal',3);gainXP(10+S.owned.length*2);
 if(L.b==='X')setTimeout(bossIntro,1200);save();return true}

/* ================= NODES ================= */
const MAXN=7;
function nodeAt(x,y,r){for(const n of nodes)if((n.x-x)**2+(n.y-y)**2<r*r)return n;return null}
function structAtTile(tx,ty){for(const s of structs)if(tx>=s.x&&tx<s.x+2&&ty>=s.y&&ty<s.y+2)return s;return null}
function spawnNode(L,type,pop,ftx,fty){if(L.b==='X')return null;const b=BIOMES[L.b];
 if(!type){const w=Object.assign({},b.nodes);if(L.tier>0){w.oro=(w.oro||0)+.4+.2*L.tier;w.litio=(w.litio||0)+.3;w.rovina=(w.rovina||0)+.2;if(L.tier>1)w.cache=.12}type=wpick(w)}
 for(let tr=0;tr<25;tr++){const tx=ftx!=null?ftx:L.lx*LAND+ri(1,10),ty=fty!=null?fty:L.ly*LAND+ri(1,10);if(!isGround(tx,ty))return null;const x=tx+.5,y=ty+.5;
  if(nodeAt(x,y,1.05)||structAtTile(tx,ty)||structAtTile(tx,ty-1)||structAtTile(tx,ty-2)){if(ftx!=null)return null;continue}
  if(ftx==null&&Math.hypot(P.x-x,P.y-y)<1.4)continue;
  if(npcs.some(n=>Math.hypot(n.x-x,n.y-y)<1.5)||terms.some(t=>Math.hypot(t.x-x,t.y-y)<1.6)){if(ftx!=null)return null;continue}
  if(G.merchant&&Math.hypot(G.merchant.x-x,G.merchant.y-y)<1.4)continue;
  const d=NODES[type],hp=Math.round(d.hp*(1+.4*L.tier));const n={t:type,x,y,hp,mx:hp,hitT:0,pop:pop||0,lk:L.k,r:d.r,tier:L.tier};nodes.push(n);return n}return null}
function nodeSpawnTick(dt){G.nodeT-=dt;if(G.nodeT>0)return;G.nodeT=1.3;const c={};for(const n of nodes)c[n.lk]=(c[n.lk]||0)+1;
 const ls=OL.filter(L=>L.b!=='X'&&L.rise>=1&&(c[L.k]||0)<MAXN);if(!ls.length)return;ls.sort((a,b)=>(c[a.k]||0)-(c[b.k]||0)+rnd()*2-1);const n=spawnNode(ls[0]);
 if(n&&Math.hypot(n.x-P.x,n.y-P.y)<12)for(let i=0;i<6;i++)part(n.x*T+(rnd()-.5)*10,n.y*T-rnd()*8,(rnd()-.5)*20,-20-rnd()*20,.6,'#fff',1,0)}
const dmgVal=()=>TOOLS[S.tool].dmg+sk('bigO');
const critRoll=()=>rnd()<.06+(S.flags.duck?.1:0);
function hitNode(n){let d=dmgVal();const cr=critRoll();if(cr)d*=2;n.hp-=d;n.hitT=.16;const px=n.x*T,py=n.y*T,c=NODES[n.t].c;
 for(let i=0;i<5;i++)part(px+(rnd()-.5)*8,py-4-rnd()*6,(rnd()-.5)*70,-30-rnd()*60,.35+rnd()*.3,c,2,300);
 sfx.hit(.8+rnd()*.4);if(cr)ftext(px,py-20,'CRIT!','#ffd23f',1.1);if(n.hp<=0)breakNode(n)}
function breakNode(n){const d=NODES[n.t];const i=nodes.indexOf(n);if(i<0)return;nodes.splice(i,1);const px=n.x*T,py=n.y*T;
 for(let k=0;k<16;k++)part(px+(rnd()-.5)*10,py-4-rnd()*8,(rnd()-.5)*140,-50-rnd()*110,.5+rnd()*.5,k%3?d.c:'#fff',2+ri(0,1),380);
 shake(2);sfx.brk();const dbl=(ev&&ev.id==='bitflip')?2:1;
 for(const[it,a,b]of d.dr){let k=ri(a,b);if(!k)continue;k=Math.round(k*(1+.5*n.tier));if(rnd()<.12*sk('cache'))k*=2;if(rnd()<.1*S.ver)k++;spawnDrops(it,k*dbl,n.x,n.y)}
 gainXP(Math.round(d.xp*(1+.3*n.tier)))}
function spawnDrops(it,k,x,y,home){const vis=Math.min(k,it==='bit'?6:5);let left=k;for(let i=0;i<vis;i++){const n=i===vis-1?left:Math.floor(k/vis);left-=n;if(n<=0)continue;const a=rnd()*6.28,sp=.8+rnd()*1.6;
 drops.push({it,n,x,y,z:4,vz:110+rnd()*80,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp*.7,t:0,mag:false,home:!!home})}}
function outDrop(it,n,s){if(Math.hypot(s.x+1-P.x,s.y+1-P.y)>16){addItem(it,n);return}drops.push({it,n,x:s.x+1,y:s.y+1.5,z:16,vz:130,vx:(rnd()-.5)*1.5,vy:.6,t:0,mag:false,home:true})}
function addItem(it,n,quiet){if(it==='bit'){S.bits+=n;bumpBits()}else S.inv[it]=(S.inv[it]||0)+n;S.got[it]=(S.got[it]||0)+n;if(!quiet){toastItem(it,n);sfx.pick()}}
function dropsTick(dt){const mr=2.2+1.2*sk('gc');for(let i=drops.length-1;i>=0;i--){const d=drops[i];d.t+=dt;
 if(d.z>0||d.vz>0){d.vz-=520*dt;d.z+=d.vz*dt;if(d.z<=0){d.z=0;if(d.vz<-70){d.vz=-d.vz*.42;if(d.fall){d.fall=0;part(d.x*T,d.y*T,0,-10,.3,'#fff',2,0)}}else d.vz=0}}
 if(!d.mag){d.x+=d.vx*dt;d.y+=d.vy*dt;d.vx*=Math.exp(-5*dt);d.vy*=Math.exp(-5*dt);if(!isGround(Math.floor(d.x),Math.floor(d.y))){d.x-=d.vx*dt*1.5;d.y-=d.vy*dt*1.5;d.vx=d.vy=0}}
 const dd=Math.hypot(P.x-d.x,P.y-.3-d.y);
 if(d.t>.45&&d.z<20&&(dd<mr||d.home))d.mag=true;
 if(d.mag&&!G.dead){const sp=(5+d.t*9)*dt;if(dd<.45||dd<sp){drops.splice(i,1);addItem(d.it,d.n);continue}d.x+=(P.x-d.x)/dd*sp;d.y+=(P.y-.3-d.y)/dd*sp;d.z=Math.max(d.z,5)}
 else if(d.t>300)drops.splice(i,1)}}

/* ================= ENEMIES ================= */
function spawnEnemy(type,x,y,tier){const d=EN[type];const hp=Math.round(d.hp*(1+.6*(tier||0))*(1+.15*S.ver));const e={t:type,x,y,hp,mx:hp,hitT:0,kx:0,ky:0,spawn:0,wx:0,wy:0,wt:0,tp:2+rnd()*2,face:1,ph:rnd()*6,tier:tier||0,r:d.r};
 enemies.push(e);for(let i=0;i<10;i++)part(x*T+(rnd()-.5)*10,y*T-4,(rnd()-.5)*50,-40-rnd()*40,.5,type==='glitch'?'#ff5dd6':type==='virus'?'#5dff8a':'#9b5de5',2,0);return e}
function enemySpawnTick(dt){if(S.ch<2||G.boss)return;G.enT-=dt;if(G.enT>0)return;const n=nightAmt();G.enT=(n>.3?3.5:7)*(.7+rnd()*.6);
 const cap=Math.min(3+Math.floor(S.owned.length/2),14)*(n>.3?1.5:1);if(enemies.length>=cap)return;
 for(let tr=0;tr<24;tr++){const L=pick(OL);if(L.b==='X')continue;if(L.k==='0,0'&&n<.3)continue;const tx=L.lx*LAND+ri(1,10),ty=L.ly*LAND+ri(1,10);if(!isGround(tx,ty))continue;const x=tx+.5,y=ty+.5;const d=Math.hypot(P.x-x,P.y-y);if(d<6||d>18)continue;if(nodeAt(x,y,.8)||structAtTile(tx,ty))continue;
  let type='bug';const r=rnd();if((L.b==='C'||L.b==='F')&&r<.4)type='glitch';else if((n>.3||L.tier>0||Math.max(Math.abs(L.lx),Math.abs(L.ly))>=2)&&r<.3&&S.ch>=3)type='virus';
  spawnEnemy(type,x,y,L.tier);return}}
function enemyTick(dt){const nt=nightAmt();for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];e.ph+=dt*10;
 if(e.spawn<1){e.spawn=Math.min(1,e.spawn+dt*1.6);continue}
 e.hitT-=dt;e.kx*=Math.exp(-9*dt);e.ky*=Math.exp(-9*dt);
 if(e.t==='segfault'){bossAI(e,dt);continue}
 const d=EN[e.t],dx=P.x-e.x,dy=P.y-e.y,dd=Math.hypot(dx,dy)||1;let mx=0,my=0;
 if(dd<7&&!G.dead){mx=dx/dd;my=dy/dd}else{e.wt-=dt;if(e.wt<=0){e.wt=1+rnd()*2;const a=rnd()*6.28;e.wx=rnd()<.3?0:Math.cos(a);e.wy=rnd()<.3?0:Math.sin(a)}mx=e.wx*.5;my=e.wy*.5}
 if(e.t==='glitch'){e.tp-=dt;if(e.tp<=0&&dd<9){e.tp=2.4+rnd()*2;for(let k=0;k<12;k++){const a=rnd()*6.28,r=1.5+rnd()*1.2;const nx=P.x+Math.cos(a)*r,ny=P.y+Math.sin(a)*r;if(isGround(Math.floor(nx),Math.floor(ny))){burst(e.x*T,e.y*T-6,'#ff5dd6',10);e.x=nx;e.y=ny;e.spawn=.7;burst(nx*T,ny*T-6,'#5ef0ff',10);sfx.tele();break}}}}
 const sp=d.sp*(nt>.3?1.15:1)*(e.hitT>0?.3:1);if(Math.abs(mx)>.05)e.face=mx<0?-1:1;
 moveEnt(e,(mx*sp+e.kx)*dt,(my*sp+e.ky)*dt,.26,false);
 if(dd<d.r+.32)hurtPlayer(d.dmg,e)}}
function hitEnemy(e,d,crit,src){src=src||P;e.hp-=d;e.hitT=.15;const a=Math.atan2(e.y-src.y,e.x-src.x);const kb=e.t==='segfault'?0:e.t==='critico'?2.5:7;e.kx=Math.cos(a)*kb;e.ky=Math.sin(a)*kb;
 ftext(e.x*T+(rnd()-.5)*6,e.y*T-(e.t==='segfault'?44:16),(crit?'CRIT ':'')+'-'+d,crit?'#ffd23f':'#fff',crit?1.15:.95);burst(e.x*T,e.y*T-(e.t==='segfault'?16:5),'#fff',4);sfx.hit(1.3);
 if(e===G.boss)updBoss();if(e.hp<=0)killEnemy(e)}
function killEnemy(e){const i=enemies.indexOf(e);if(i<0)return;enemies.splice(i,1);const d=EN[e.t];
 if(e.t==='segfault'){bossDeath(e);return}
 S.kills++;const col=e.t==='glitch'?'#ff5dd6':e.t==='virus'?'#5dff8a':e.t==='critico'?'#ff3864':'#9b5de5';burst(e.x*T,e.y*T-6,col,18);burst(e.x*T,e.y*T-6,'#fff',8);sfx.kill();shake(e.t==='critico'?9:2);
 const dbl=(ev&&ev.id==='bitflip')?2:1;
 if(rnd()<.55||e.t!=='bug')spawnDrops('patch',(e.t==='critico'?6:1)*dbl,e.x,e.y);
 spawnDrops('bit',ri(1,3)*(e.t==='critico'?15:e.t==='virus'?3:1)*dbl*(1+e.tier),e.x,e.y);
 if(e.t==='critico'){spawnDrops('chip',2,e.x,e.y);if(ev&&ev.id==='critico')endEvent(true)}
 gainXP(Math.round(d.xp*(1+.4*e.tier)));
 if(ev&&ev.id==='ddos'&&e.ddos){ev.left--;if(ev.left<=0)endEvent(true)}}
function hurtPlayer(d,src){if(P.inv>0||G.dead||DLG.q)return;S.hp-=d;P.inv=1.1;G.hurt=.5;shake(6);sfx.hurt();if(src){const a=Math.atan2(P.y-src.y,P.x-src.x);P.kx=Math.cos(a)*9;P.ky=Math.sin(a)*9}
 ftext(P.x*T,P.y*T-24,'-'+d,'#ff5d73',1.1);const h=$('#hearts');h.classList.remove('hit');void h.offsetWidth;h.classList.add('hit');G.regen=0;
 if(S.hp<=0){S.hp=0;die()}}
function die(){G.dead=true;sfx.boom();burst(P.x*T,P.y*T-8,'#ff5d73',30);burst(P.x*T,P.y*T-8,'#fff',20);setTimeout(()=>openPanel('death'),800)}
function respawn(){S.bits=Math.floor(S.bits*.9);S.hp=maxHp();P.x=6.5;P.y=7.5;P.inv=2;G.dead=false;closePanel();
 enemies=enemies.filter(e=>Math.hypot(e.x-6.5,e.y-7.5)>8||e.t==='segfault');if(G.boss){G.boss.hp=G.boss.mx;G.boss.ph=0;projs=[];updBoss()}cam.x=P.x*T;cam.y=P.y*T}

/* ================= BOSS ================= */
function spawnBoss(){const x=-24+6,y=-24+6.5;const b=spawnEnemy('segfault',x,y,0);b.hp=b.mx=EN.segfault.hp;b.t1=2.5;b.t2=5;b.ang=0;b.ph=0;b.dash=0;b.warn=0;b.dvx=0;b.dvy=0;G.boss=b;$('#bossbar').classList.remove('hide');updBoss();return b}
function bossIntro(){const b=spawnBoss();shake(14);sfx.boom();flash(.6);enemies=enemies.filter(e=>e===b||Math.hypot(e.x-b.x,e.y-b.y)>12);
 say([['seg','ACCESSO NON CONSENTITO ALL\'INDIRIZZO 0x00000000.'],['seg','IO SONO L\'ERRORE CHE NESSUN TRY/CATCH PUÒ CATTURARE.'],['ada','Sta leggendo memoria che non gli appartiene! Colpiscilo finché non va in core dump, e schiva i suoi puntatori.']])}
function updBoss(){if(!G.boss)return;$('#bossbar u').style.width=(100*Math.max(0,G.boss.hp)/G.boss.mx)+'%'}
function bossAI(e,dt){const lx=-24,ly=-24;const fr=e.hp/e.mx;const ph=fr>.66?0:fr>.33?1:2;
 if(ph>e.ph){e.ph=ph;shake(10);sfx.boom();flash(.35);ftext(e.x*T,e.y*T-50,'FASE '+(ph+1),'#ff3864',1.6);e.t1=1.2;e.t2=2}
 e.t1-=dt;e.t2-=dt;e.ang+=dt*2.3;
 const dx=P.x-e.x,dy=P.y-e.y,dd=Math.hypot(dx,dy)||1;
 if(e.dash>0){e.dash-=dt;e.x+=e.dvx*dt*12;e.y+=e.dvy*dt*12;if(rnd()<.7)burst(e.x*T,e.y*T-16,'#ff3864',2)}
 else if(e.warn<=0){const sp=EN.segfault.sp*(ph===2?1.3:1),dir=dd>2.6?1:-.5;e.x+=dx/dd*sp*dt*dir;e.y+=dy/dd*sp*dt*dir}
 e.x=clamp(e.x,lx+1.8,lx+10.2);e.y=clamp(e.y,ly+2.2,ly+10.6);
 const fire=(n,spd,off)=>{for(let i=0;i<n;i++){const a=off+i*6.283/n;projs.push({x:e.x,y:e.y-1,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,boss:true,life:4.5})}sfx.shoot()};
 if(ph===0&&e.t1<=0){fire(12,4,e.ang);e.t1=1.9}
 if(ph===1){if(e.t1<=0){fire(3,4.4,e.ang*1.3);e.t1=.24}if(e.t2<=0){e.t2=7;for(let k=0;k<2;k++)spawnEnemy(rnd()<.5?'bug':'glitch',clamp(e.x+(rnd()-.5)*5,lx+1.5,lx+10.5),clamp(e.y+(rnd()-.5)*5,ly+1.5,ly+10.5),0)}}
 if(ph===2){if(e.t1<=0){fire(16,4.8,e.ang);e.t1=1.6}if(e.t2<=0&&e.dash<=0&&e.warn<=0){e.warn=.8;e.dvx=dx/dd;e.dvy=dy/dd;e.t2=3.4}if(e.warn>0){e.warn-=dt;if(e.warn<=0){e.dash=.42;sfx.boom();shake(5)}}}
 if(Math.hypot(P.x-e.x,P.y-(e.y-.6))<e.r+.2)hurtPlayer(2,e);
 if(Math.floor(P.x/LAND)!==-2||Math.floor(P.y/LAND)!==-2)e.hp=Math.min(e.mx,e.hp+dt*5)}
function bossDeath(e){G.boss=null;S.bossDead=1;projs=[];$('#bossbar').classList.add('hide');G.slow=2.5;shake(16);sfx.boom();
 for(let k=0;k<6;k++)setTimeout(()=>{burst(e.x*T+(rnd()-.5)*40,e.y*T-16+(rnd()-.5)*40,pick(['#ff3864','#fff','#ffd23f','#5ef0ff']),34);sfx.boom();shake(8)},k*260);
 enemies.forEach(x=>burst(x.x*T,x.y*T,'#fff',8));enemies=[];
 spawnDrops('bit',400,e.x,e.y);spawnDrops('ia',1,e.x,e.y);spawnDrops('oro',12,e.x,e.y);gainXP(600);save();
 setTimeout(()=>{flash(1);setTimeout(ending,800)},1900)}
function ending(){say([['seg','…core… dumped…'],['ada','Ce l\'hai fatta. Il Kernel compila senza un solo warning. Per la prima volta da secoli.'],['ada','Sai qual è la cosa bella dei sistemi vivi? Non terminano mai.'],['ada','while(true) { esplora(); costruisci(); impara(); }'],['ada','Grazie, ingegnere. È stato un onore fare pair programming con te.']],showCredits)}
function showCredits(){const c=$('#credits');const L=[['','<code>while(true) {</code>'],['Il mondo','Arcipelago Von Neumann, ricompilato'],['Assistente di Debug','ADA'],['Errore di sistema','SEGFAULT (ora in /dev/null)'],['Stagisti, sysadmin e paperelle','Tutti salvi'],['Bug eliminati',S.kills],['Isole riportate online',S.owned.length],['Livello raggiunto',S.lvl],['','Il mondo ora è infinito.<br>Ogni Versione che rilasci lo fa crescere.'],['','<code>}</code>']];
 c.innerHTML='<div class="roll">'+L.map(([a,b])=>'<div>'+(a?'<b>'+a+'</b>':'')+b+'</div>').join('')+'</div><button class="btn" id="crBtn">Continua all\'infinito</button>';c.classList.remove('hide');
 $('#crBtn').onclick=()=>{auInit();c.classList.add('hide');finishStory()}}
function finishStory(){S.story=1;S.ch=7;refreshOwned();G.wall=1;banner('MODALITÀ INFINITA','Il mondo non ha più confini','gold',5);sfx.lvl();confetti();save()}

/* ================= PLAYER ================= */
function walkable(x,y,r,isP){const pts=[[x-r,y-r*.5],[x+r,y-r*.5],[x-r,y+r*.35],[x+r,y+r*.35]];for(const[a,b]of pts)if(!isGround(Math.floor(a),Math.floor(b)))return false;
 if(isP){for(const n of nodes){if(n.pop<.5)continue;const dx=n.x-x,dy=(n.y-y)*1.3;if(dx*dx+dy*dy<(n.r+r*.7)**2)return false}
  for(const s of structs){if(x+r*.8>s.x+.15&&x-r*.8<s.x+1.85&&y>s.y+.55&&y<s.y+2.05)return false}
  for(const n of npcs)if(Math.hypot(n.x-x,n.y-y)<.5)return false;
  for(const t of terms)if(Math.abs(t.x-x)<.6&&y>t.y-.45&&y<t.y+.3)return false}return true}
function moveEnt(e,dx,dy,r,isP){if(!walkable(e.x,e.y,r,isP)){if(isGround(Math.floor(e.x+dx),Math.floor(e.y+dy))){e.x+=dx;e.y+=dy}return}if(dx&&walkable(e.x+dx,e.y,r,isP))e.x+=dx;if(dy&&walkable(e.x,e.y+dy,r,isP))e.y+=dy}
const keys={};let btnA=false;const mouse={x:0,y:0,down:false,on:false};const joy={id:null,sx:0,sy:0,x:0,y:0,t:0};
function inputVec(){let mx=0,my=0;if(keys.KeyA||keys.ArrowLeft)mx--;if(keys.KeyD||keys.ArrowRight)mx++;if(keys.KeyW||keys.ArrowUp)my--;if(keys.KeyS||keys.ArrowDown)my++;
 if(joy.id!==null){const dx=joy.x-joy.sx,dy=joy.y-joy.sy,l=Math.hypot(dx,dy);if(l>6){const m=Math.max(l,46);mx=dx/m;my=dy/m}}
 const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}return[mx,my]}
const actCd=()=>.34/(1+.2*sk('overclock'));
function updatePlayer(dt){if(G.dead)return;const[mx,my]=inputVec();const l=Math.hypot(mx,my);
 const sp=4.4*(1+.1*sk('agile'))*(P.speed>0?1.35:1);P.speed=Math.max(0,P.speed-dt);
 P.walk=l>.12;if(P.walk){P.ph+=dt*13*Math.min(1,l+.3);if(P.atk<=0){if(Math.abs(mx)>Math.abs(my))P.dir=mx<0?2:3;else P.dir=my<0?1:0;P.face=Math.atan2(my,mx)}P.dustT-=dt;if(P.dustT<=0){P.dustT=.17;part(P.x*T+(rnd()-.5)*4,P.y*T,(rnd()-.5)*20,-8-rnd()*10,.35,'#ffffff',2,0);if(rnd()<.5)sfx.step()}}
 P.kx*=Math.exp(-10*dt);P.ky*=Math.exp(-10*dt);moveEnt(P,(mx*sp+P.kx)*dt,(my*sp+P.ky)*dt,.28,true);
 P.inv-=dt;P.cd-=dt;if(P.atk>0)P.atk-=dt;if(P.slash>0)P.slash-=dt;
 G.regen+=dt;if(G.regen>18&&S.hp<maxHp()){G.regen=0;S.hp++;ftext(P.x*T,P.y*T-24,'+♥','#ff9aa8',.9)}
 const held=btnA||mouse.down||keys.Space||keys.KeyJ;
 if(held&&P.cd<=0){let tgt=null;if(mouse.down){const w=s2w(mouse.x,mouse.y);tgt=entityAt(w.x,w.y);P.face=Math.atan2(w.y-P.y,w.x-P.x)}P.cd=doAction(tgt)?actCd():.08}}
function doAction(tgt){let en=null,best=1.5;for(const e of enemies){if(e.spawn<1)continue;const d=Math.hypot(e.x-P.x,e.y-P.y)-e.r;if(d<best){best=d;en=e}}
 if(tgt&&enemies.includes(tgt)&&Math.hypot(tgt.x-P.x,tgt.y-P.y)-tgt.r<1.6)en=tgt;
 if(en){swingAt(en.x,en.y);let d=dmgVal();const cr=critRoll();if(cr)d*=2;
  for(const e of enemies.slice()){if(e.spawn<1)continue;const dd=Math.hypot(e.x-P.x,e.y-P.y)-e.r;if(dd>1.5)continue;let da=Math.atan2(e.y-P.y,e.x-P.x)-P.atkA;da=Math.atan2(Math.sin(da),Math.cos(da));if(e===en||Math.abs(da)<1.2)hitEnemy(e,d,cr)}P.slash=.2;return true}
 let n=null;if(tgt&&nodes.includes(tgt)&&Math.hypot(tgt.x-P.x,tgt.y-P.y)-tgt.r<1.4)n=tgt;
 if(!n){let bs=99;for(const k of nodes){if(k.pop<1)continue;const d=Math.hypot(k.x-P.x,k.y-P.y)-k.r;if(d>1.05)continue;let da=Math.atan2(k.y-P.y,k.x-P.x)-P.face;da=Math.abs(Math.atan2(Math.sin(da),Math.cos(da)));const sc=d+da*.35;if(sc<bs){bs=sc;n=k}}}
 if(n){swingAt(n.x,n.y);hitNode(n);return true}return false}
function canAct(){for(const e of enemies)if(e.spawn>=1&&Math.hypot(e.x-P.x,e.y-P.y)-e.r<1.5)return true;for(const k of nodes)if(k.pop>=1&&Math.hypot(k.x-P.x,k.y-P.y)-k.r<1.05)return true;return false}
function swingAt(x,y){P.atkA=Math.atan2(y-P.y,x-P.x);P.face=P.atkA;const c=Math.cos(P.atkA),s=Math.sin(P.atkA);if(Math.abs(c)>Math.abs(s))P.dir=c<0?2:3;else P.dir=s<0?1:0;P.atk=.18;sfx.swing()}
function interactables(){const a=[];for(const s of structs)a.push({k:'s',o:s,x:s.x+1,y:s.y+1.3,r:1.1,n:STRUCT[s.t].n});for(const n of npcs)a.push({k:'n',o:n,x:n.x,y:n.y,r:.4,n:NPCS[n.id].n});
 for(const t of terms)a.push({k:'t',o:t,x:t.x,y:t.y,r:.5,n:'Terminale'});if(G.merchant)a.push({k:'m',o:G.merchant,x:G.merchant.x,y:G.merchant.y,r:.4,n:'Mercante'});return a}
function nearestInter(range){let b=null,bd=range;for(const i of interactables()){const d=Math.hypot(i.x-P.x,i.y-P.y)-i.r;if(d<bd){bd=d;b=i}}return b}
function interact(i){if(!i)return;sfx.ui();if(i.k==='s')openPanel('struct',i.o);else if(i.k==='n')talkNpc(i.o.id);else if(i.k==='t')openTerminal(i.o);else if(i.k==='m')openPanel('shop')}
function entityAt(wx,wy){for(const e of enemies)if(Math.hypot(e.x-wx,e.y-(e.t==='segfault'?1:.3)-wy)<e.r+.45)return e;for(const n of nodes)if(Math.hypot(n.x-wx,n.y-.3-wy)<n.r+.4)return n;return null}
function worldTap(wx,wy){if(G.dead||DLG.q||UI.panel||G.state!=='play')return;
 if(build.on){const tx=Math.floor(wx-.5),ty=Math.floor(wy-.5);if(build.tx===tx&&build.ty===ty&&canPlace(build.t,tx,ty))placeBuild();else{build.tx=tx;build.ty=ty;build.manual=true;sfx.ui()}return}
 let best=null,bd=.9;for(const i of interactables()){let d;if(i.k==='s'){const s=i.o;d=(wx>=s.x&&wx<=s.x+2&&wy>=s.y-.7&&wy<=s.y+2)?0:9}else d=Math.hypot(i.x-wx,i.y-.5-wy);if(d<bd){bd=d;best=i}}
 if(best){if(Math.hypot(best.x-P.x,best.y-P.y)-best.r<3.2)interact(best);else toastMsg('Avvicinati per usarlo');return}
 if(!isGround(Math.floor(wx),Math.floor(wy))){const L=getLand(Math.floor(wx/LAND),Math.floor(wy/LAND));if(G.markers.includes(L)){openPanel('land',L);return}}
 const t=entityAt(wx,wy);if(t&&P.cd<=0)P.cd=doAction(t)?actCd():.05}

/* ================= BUILD ================= */
function canPlace(t,tx,ty){for(let y=ty;y<ty+2;y++)for(let x=tx;x<tx+2;x++){if(!isGround(x,y))return false;if(getLand(Math.floor(x/LAND),Math.floor(y/LAND)).b==='X')return false;if(structAtTile(x,y))return false}
 for(const n of nodes)if(n.x>tx-.2&&n.x<tx+2.2&&n.y>ty-.2&&n.y<ty+2.5)return false;
 for(const n of npcs.concat(terms))if(n.x>tx-.6&&n.x<tx+2.6&&n.y>ty-.3&&n.y<ty+2.7)return false;
 if(G.merchant&&G.merchant.x>tx-.6&&G.merchant.x<tx+2.6&&G.merchant.y>ty-.3&&G.merchant.y<ty+2.7)return false;
 if(P.x>tx-.3&&P.x<tx+2.3&&P.y>ty+.3&&P.y<ty+2.4)return false;return true}
function startBuild(t){closePanel();build.on=true;build.t=t;build.manual=false;$('#buildbar').classList.remove('hide');$('#bbName').textContent=STRUCT[t].n;autoGhost()}
function autoGhost(){if(!build.on)return;if(!isTouch&&mouse.on){const w=s2w(mouse.x,mouse.y);build.tx=Math.floor(w.x-.5);build.ty=Math.floor(w.y-.5);return}if(build.manual)return;
 const dx=Math.cos(P.face),dy=Math.sin(P.face);build.tx=Math.round(P.x+dx*2-1);build.ty=Math.round(P.y+dy*2-1.4)}
function placeBuild(){const t=build.t,D=STRUCT[t];if(!canPlace(t,build.tx,build.ty)){sfx.no();toastMsg('Qui non si può costruire');return}if(!has(D.cost)){sfx.no();toastMsg('Risorse insufficienti');cancelBuild();return}
 pay(D.cost);const s={t,x:build.tx,y:build.ty,q:[],p:0,acc:0,acc2:0,a:0,cd:0,born:0,anim:0};structs.push(s);S.built[t]=(S.built[t]||0)+1;
 for(let i=0;i<28;i++)part((s.x+rnd()*2)*T,(s.y+2)*T-rnd()*4,(rnd()-.5)*90,-20-rnd()*70,.6+rnd()*.3,rnd()<.5?'#e6d6b8':'#fff',2+ri(0,1),220);
 shake(4);sfx.craft();sfx.splash();gainXP(8);cancelBuild();toastMsg('Costruito: '+D.n);save()}
function cancelBuild(){build.on=false;$('#buildbar').classList.add('hide')}
function emitFx(s){const bx=s.x*T,by=s.y*T;switch(s.t){
 case'fornace':part(bx+23,by-7,(rnd()-.5)*8,-18-rnd()*10,1.4,rnd()<.5?'#c9c2d0':'#a39aa8',2+ri(0,1),-6);if(rnd()<.4)part(bx+16,by+22,(rnd()-.5)*30,-30,.4,'#ffd23f',1,80);break;
 case'macchina':part(bx+16,by+20,(rnd()-.5)*6,-14,.9,'#ffffff',2,-4);break;
 case'fab':part(bx+6+rnd()*20,by+14,0,-10,.5,'#9ff8ff',1,0);break;
 case'officina':part(bx+23,by-10,(rnd()-.5)*70,-30-rnd()*30,.35,'#ffd23f',1,300);break}}
function structTick(dt){const bo=ev&&ev.id==='blackout';for(const s of structs){s.born=Math.min(1,s.born+dt*2.5);s.anim+=dt;const D=STRUCT[s.t];if(bo&&D.sp!=='turret')continue;
 if(D.rec&&s.q.length){const r=REC[s.q[0]];s.p+=dt*prodMult();if(rnd()<dt*7)emitFx(s);
  if(s.p>=r.t){s.p=0;const it=s.q.shift();S.made[it]=(S.made[it]||0)+1;outDrop(it,1,s);gainXP(r.xp);if(Math.hypot(s.x+1-P.x,s.y+1-P.y)<14){sfx.craft();burst((s.x+1)*T,(s.y+.6)*T,'#fff',8)}}}
 if(D.sp==='server'){s.acc+=dt*prodMult();if(s.acc>=4){s.acc-=4;const n=Math.round(2*(1+.15*S.ver));S.bits+=n;S.got.bit=(S.got.bit||0)+n;bumpBits();if(Math.hypot(s.x+1-P.x,s.y+1-P.y)<14)ftext((s.x+1)*T,s.y*T-8,'+'+n,'#ffd23f',.85)}
  s.acc2+=dt*prodMult();if(s.acc2>=15){s.acc2-=15;outDrop('dati',1,s)}}
 if(D.sp==='turret'){s.cd-=dt;let tg=null,bd=5.5;for(const e of enemies){if(e.spawn<1)continue;const d=Math.hypot(e.x-(s.x+1),e.y-(s.y+1));if(d<bd){bd=d;tg=e}}
  if(tg){const ta=Math.atan2(tg.y-.3-(s.y+1),tg.x-(s.x+1));const da=Math.atan2(Math.sin(ta-s.a),Math.cos(ta-s.a));s.a+=da*Math.min(1,dt*10);
   if(s.cd<=0&&Math.abs(da)<.3&&!UI.panel){s.cd=.75;projs.push({x:s.x+1+Math.cos(s.a)*.7,y:s.y+1+Math.sin(s.a)*.7,vx:Math.cos(s.a)*11,vy:Math.sin(s.a)*11,boss:false,life:.8,dmg:2+Math.floor(S.ver/2)+S.tool,src:{x:s.x+1,y:s.y+1}});sfx.shoot()}}else s.a+=dt*.6}
 if(D.sp==='sing'&&rnd()<dt*5)part((s.x+1)*T+(rnd()-.5)*22,(s.y+.4)*T+(rnd()-.5)*10,(rnd()-.5)*10,-15-rnd()*15,1,pick(['#c77dff','#9ff8ff','#fff']),1,0)}}
function projTick(dt){for(let i=projs.length-1;i>=0;i--){const p=projs[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;let dead=p.life<=0;
 if(p.boss){if(Math.hypot(p.x-P.x,p.y-(P.y-.45))<.42){hurtPlayer(1,p);dead=true}}
 else{for(const e of enemies){if(e.spawn<1)continue;if(Math.hypot(p.x-e.x,p.y-(e.y-(e.t==='segfault'?1:.3)))<e.r+.2){hitEnemy(e,p.dmg,false,p.src);dead=true;break}}if(rnd()<.6)part(p.x*T,p.y*T,0,0,.2,'#9ff8ff',1,0)}
 if(dead)projs.splice(i,1)}}

/* ================= EVENTS ================= */
function freeTileNear(r0,r1){for(let k=0;k<30;k++){const a=rnd()*6.28,r=r0+rnd()*(r1-r0);const tx=Math.floor(P.x+Math.cos(a)*r),ty=Math.floor(P.y+Math.sin(a)*r);if(!isGround(tx,ty))continue;const L=getLand(Math.floor(tx/LAND),Math.floor(ty/LAND));if(L.b==='X')continue;if(nodeAt(tx+.5,ty+.5,1)||structAtTile(tx,ty)||structAtTile(tx,ty-1))continue;if(npcs.some(n=>Math.hypot(n.x-tx-.5,n.y-ty-.5)<1.4))continue;return[tx,ty,L]}return null}
function evTick(dt){if(S.ch<2)return;if(ev){ev.t-=dt;evUpdate(dt);if(ev&&G.banEv)$('#banner u').style.width=(100*Math.max(0,ev.t)/ev.dur)+'%';if(ev&&ev.t<=0)endEvent();return}
 if(G.boss)return;G.evT-=dt;if(G.evT<=0){G.evT=(S.story?55:75)+rnd()*60;startEvent()}}
function startEvent(id){const pool={};for(const k in EVS){const e=EVS[k];if(e.minCh&&S.ch<e.minCh)continue;pool[k]=e.w}id=id||wpick(pool);const E=EVS[id];ev={id,t:E.dur,dur:E.dur,acc:0,left:0};banner(E.n,E.d,E.c,E.dur,true);sfx.ev();
 if(id==='ddos'){const n=5+Math.floor(S.owned.length/2);for(let i=0;i<n*4&&ev.left<n;i++){const a=rnd()*6.28,r=4+rnd()*2.5;const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(!isGround(Math.floor(x),Math.floor(y)))continue;const L=getLand(Math.floor(x/LAND),Math.floor(y/LAND));if(L.b==='X')continue;const e=spawnEnemy(rnd()<.6?'bug':'glitch',x,y,L.tier);e.ddos=1;ev.left++}if(!ev.left)ev.t=.01}
 if(id==='meteora'){const f=freeTileNear(3,7);if(f)fx.push({k:'met',x:f[0]+.5,y:f[1]+.5,L:f[2],t:0});else ev.t=.01}
 if(id==='mercante'){const f=freeTileNear(1.5,3.2);if(!f){ev.t=.01}else{const pool=[['oro',ri(4,8)],['litio',ri(4,8)],['espresso',2],['patch',ri(4,8)],['caffe',6]];if(S.ch>=3)pool.push(['chip',2]);if(S.ch>=5)pool.push(['cpu',1]);if(S.story)pool.push(['ia',1]);
  G.merchant={x:f[0]+.5,y:f[1]+.5,bob:0,offers:shuffle(pool).slice(0,4).map(([it,n])=>({it,n,price:Math.round((ITEMS[it].p*n*2.2+10)*(1+S.ver*.1)),sold:0}))};burst(G.merchant.x*T,G.merchant.y*T-8,'#fff',16)}}
 if(id==='critico'){const f=freeTileNear(5,8);if(f)spawnEnemy('critico',f[0]+.5,f[1]+.5,f[2].tier);else ev.t=.01}
 if(id==='hackathon')confetti();
 if(id==='bitflip')cv.style.filter='hue-rotate(180deg) saturate(1.25)'}
function evUpdate(dt){
 if(ev.id==='pioggia'){ev.acc+=dt;while(ev.acc>.22){ev.acc-=.22;const a=rnd()*6.28,r=rnd()*7;const x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;if(isGround(Math.floor(x),Math.floor(y))){const it=wpick({dati:3,bit:4,silicio:1.5,rame:1.5,fibra:1,oro:S.ch>=3?.6:0});drops.push({it,n:it==='bit'?ri(2,5):1,x,y,z:200+rnd()*80,vz:0,vx:0,vy:0,t:0,mag:false,home:false,fall:1})}}}
 if(ev.id==='hackathon'&&rnd()<dt*10)part(P.x*T+(rnd()-.5)*160,P.y*T-90,(rnd()-.5)*30,20,1.8,pick(['#ffb627','#ff5d73','#23c4b4','#9b5de5','#7bd14b']),2,40);
 if(ev.id==='critico'&&!enemies.some(e=>e.t==='critico'))endEvent()}
function endEvent(win){if(!ev)return;const id=ev.id;ev=null;G.banEv=false;hideBanner();cv.style.filter='';
 if(id==='ddos'){enemies.forEach(e=>{e.ddos=0});if(win){const b=40+S.owned.length*8;spawnDrops('bit',b,P.x,P.y-.5);banner('DDoS respinto!','Ricompensa: '+b+' Bit','gold',3);sfx.lvl()}}
 if(id==='critico'&&win){banner('Bug Critico risolto!','Hotfix rilasciato in produzione','gold',3);sfx.lvl()}
 if(id==='mercante'&&G.merchant){burst(G.merchant.x*T,G.merchant.y*T-8,'#fff',14);G.merchant=null;if(UI.panel&&UI.panel.k==='shop')closePanel()}}
function fxTick(dt){for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.t+=dt;if(f.k==='met'){if(rnd()<.9){const u=Math.min(1,f.t/1.1);part((f.x+(1-u)*9)*T,(f.y-(1-u)*14)*T,(rnd()-.5)*20,(rnd()-.5)*20,.5,pick(['#ffd23f','#ff9a3d','#fff']),2,0)}
  if(f.t>=1.1){fx.splice(i,1);shake(12);sfx.boom();burst(f.x*T,f.y*T,'#ffd23f',30);burst(f.x*T,f.y*T,'#fff',20);for(let k=0;k<30;k++){const a=rnd()*6.28;part(f.x*T+Math.cos(a)*6,f.y*T+Math.sin(a)*4,Math.cos(a)*120,Math.sin(a)*60-40,.7,'#c9b9ac',3,200)}
   const n=spawnNode(f.L,'cache',1,Math.floor(f.x),Math.floor(f.y));if(!n)spawnDrops('bit',30,f.x,f.y);for(const e of enemies.slice())if(e.t!=='segfault'&&Math.hypot(e.x-f.x,e.y-f.y)<2.2)hitEnemy(e,10,false,f)}}}}

/* ================= QUESTS / STORY ================= */
function giveReward(rw){if(rw.bits){S.bits+=rw.bits;toastItem('bit',rw.bits);bumpBits()}if(rw.xp)gainXP(rw.xp);if(rw.items)for(const k in rw.items)addItem(k,rw.items[k]);if(rw.sp){S.sp+=rw.sp;toastMsg('+'+rw.sp+' punto abilità')}if(rw.unlock){S.unl[rw.unlock]=1}if(rw.flag)S.flags[rw.flag]=1;sfx.buy();confetti()}
function questReady(id){const q=NPCS[id].q,st=S.npc[id];if(!st||st.st!==1)return false;if(q.type==='give')return cnt(q.it)>=q.n;if(q.type==='kill')return S.kills-st.base>=q.n;if(q.type==='timed')return !st.failed&&cnt(q.it)>=q.n;return false}
function questProg(id){const q=NPCS[id].q,st=S.npc[id];if(q.type==='give')return' ('+Math.min(cnt(q.it),q.n)+'/'+q.n+' '+ITEMS[q.it].n+')';if(q.type==='kill')return' ('+Math.min(S.kills-st.base,q.n)+'/'+q.n+' bug)';if(q.type==='timed')return' ('+Math.min(cnt(q.it),q.n)+'/'+q.n+', '+Math.max(0,Math.ceil(st.t))+'s)';return''}
function talkNpc(id){const N=NPCS[id];const st=S.npc[id]||(S.npc[id]={st:0});const q=N.q;
 if(st.st===0){say(N.intro.map(t=>[id,t]),()=>{st.st=1;if(q.type==='kill')st.base=S.kills;if(q.type==='timed'){st.t=q.time;st.failed=0}
   if(q.type==='quiz')startQuiz(id,false);else if(q.type==='duck')say([['ada','È una Paperella di Gomma. Gli ingegneri le spiegano i bug ad alta voce finché la soluzione non arriva da sola.'],[id,N.done[0]]],()=>{st.st=2;giveReward(q.rw)});else toastMsg('Missione accettata: '+N.n.split(' ')[0])});return}
 if(st.st===1){if(q.type==='quiz'){if((st.cd||0)>time){say([[id,'Riposa i neuroni e torna tra poco.']]);return}say([[id,N.again]],()=>startQuiz(id,false));return}
  if(q.type==='timed'&&st.failed){say([[id,N.fail]],()=>{st.t=q.time;st.failed=0});return}
  if(questReady(id)){if(q.type!=='kill')pay({[q.it]:q.n});st.st=2;say(N.done.map(t=>[id,t]),()=>giveReward(q.rw));return}
  say([[id,N.wait+questProg(id)]]);return}
 if(id==='hacker'&&(st.cd||0)<time){say([[id,pick(N.after)],[id,'Vuoi un\'altra sfida? Stesse regole, premio in Bit.']],()=>startQuiz(id,true));return}
 say([[id,pick(N.after)]])}
function storyTick(){if(DLG.q||UI.panel||G.dead||G.state!=='play')return;const c=CHAP[S.ch];if(!c)return;
 if(!S.intro[S.ch]){S.intro[S.ch]=1;const n=S.ch;say(CH_INTRO[n],()=>{if(n>=1&&n<7)banner('Capitolo '+n,c.n,'gold',3)});return}
 if(c.inf||S.ch===6)return;
 if(c.o.every(o=>(o[1]()||0)>=o[2])){const i=S.ch;S.ch++;computeMarkers();sfx.lvl();gainXP(25+i*20);confetti();banner('Capitolo completato!',CHAP[i].n,'gold',3.5);say([CH_END[i]]);save()}}
function ticketPool(){const p=['silicio','rame','fibra','caffe'];if(S.ch>=1)p.push('wafer','filo');if(S.ch>=3)p.push('oro','transistor','litio','espresso');if(S.ch>=4)p.push('chip','cavo','batteria','patch','dati');if(S.ch>=6)p.push('cpu');if(S.story)p.push('ia');return p}
function genTicket(){const it=pick(ticketPool()),pr=ITEMS[it].p;const n=clamp(Math.round((22+S.ver*14+S.ch*7)/pr*(.6+rnd()*.8)),1,60);return{id:ri(100,9999),title:pick(TK_TITLES),it,n,bits:Math.round((pr*n*1.7+15)*(1+S.ver*.25)),xp:Math.round(6+pr*n/3)}}
function ensureTickets(){while(S.tk.length<3)S.tk.push(genTicket())}
function singCost(){const v=S.ver;return{cpu:2+v,ia:1+Math.floor(v/2),dati:20+10*v,bit:Math.round(300*Math.pow(1.45,v))}}
function release(){const c=singCost();if(!has(c))return;pay(c);S.ver++;bumpBits();sfx.lvl();shake(8);flash(.5);confetti();
 const s=structs.find(x=>x.t==='singolarita');if(s)for(let i=0;i<80;i++){const a=rnd()*6.28,sp=40+rnd()*160;part((s.x+1)*T,(s.y+.4)*T,Math.cos(a)*sp,Math.sin(a)*sp-40,1+rnd(),pick(['#c77dff','#9ff8ff','#ffd23f','#fff']),2,120)}
 banner('RILASCIO v'+(S.ver+1)+'.0',pick(PATCH_NOTES),'lil',4);gainXP(100+S.ver*60);save()}
function gainXP(n){if(!n)return;S.xp+=n*(ev&&ev.id==='hackathon'?2:1);let up=false;while(S.xp>=xpNeed(S.lvl)){S.xp-=xpNeed(S.lvl);S.lvl++;S.sp++;up=true}
 if(up&&G.state==='play'){sfx.lvl();banner('Livello '+S.lvl+'!','Hai un punto abilità da spendere nello Zaino','gold',3);confetti();ftext(P.x*T,P.y*T-34,'LEVEL UP!','#ffd23f',1.5);S.hp=maxHp()}}

/* ================= FX HELPERS ================= */
function part(x,y,vx,vy,life,c,s,g){if(parts.length>1000)return;parts.push({x,y,vx,vy,l:life,m:life,c,s:s||2,g:g||0})}
function burst(x,y,c,n){for(let i=0;i<n;i++){const a=rnd()*6.28,sp=30+rnd()*90;part(x,y,Math.cos(a)*sp,Math.sin(a)*sp-30,.4+rnd()*.4,c,2,200)}}
function confetti(){for(let i=0;i<60;i++)part(P.x*T+(rnd()-.5)*20,P.y*T-20,(rnd()-.5)*220,-120-rnd()*160,1.2+rnd(),pick(['#ffb627','#ff5d73','#23c4b4','#9b5de5','#7bd14b','#fff']),2,260)}
function ftext(x,y,t,c,s){ftexts.push({x,y,t,c,s:s||1,l:1})}
function shake(n){G.shake=Math.max(G.shake,n)}
function flash(a){const f=$('#fade');f.style.transition='none';f.style.opacity=a;requestAnimationFrame(()=>requestAnimationFrame(()=>{f.style.transition='opacity .9s';f.style.opacity=0}))}

/* ================= SAVE ================= */
const SAVEK='bitforge_v1';
function save(){if(G.state!=='play'||G.demo)return;try{S.px=P.x;S.py=P.y;S.structs=structs.map(s=>({t:s.t,x:s.x,y:s.y,q:s.q,p:s.p}));localStorage.setItem(SAVEK,JSON.stringify(S))}catch(e){}}
function hasSave(){try{return !!localStorage.getItem(SAVEK)}catch(e){return false}}
function resetWorld(){lands=new Map();OL=[];nodes=[];structs=[];enemies=[];drops=[];parts=[];projs=[];ftexts=[];npcs=[];terms=[];fx=[];ev=null;
 Object.assign(G,{shake:0,slow:0,hurt:0,dead:false,nodeT:1,enT:6,evT:70,saveT:20,regen:0,boss:null,merchant:null,markers:[],banEv:false});cv.style.filter='';build.on=false;
 $('#buildbar').classList.add('hide');$('#bossbar').classList.add('hide');hideBanner()}
function setupWorld(){for(const k of S.owned){const[a,b]=k.split(',').map(Number);const L=getLand(a,b);L.owned=true;L.rise=1}refreshOwned();for(const L of OL)buildLand(L);for(const L of OL)onLandOwned(L);
 for(const s of S.structs||[])structs.push({t:s.t,x:s.x,y:s.y,q:s.q||[],p:s.p||0,acc:0,acc2:0,a:0,cd:0,born:1,anim:rnd()*5});
 P.x=S.px;P.y=S.py;P.inv=1;cam.x=P.x*T;cam.y=P.y*T;ADA.x=P.x-1;ADA.y=P.y;G.wall=S.story?0:1;ensureTickets();
 for(const L of OL)for(let i=0;i<5;i++)spawnNode(L,null,1);
 if(S.ch===6&&S.owned.includes('-2,-2')&&!S.bossDead)spawnBoss()}
function load(){try{const d=JSON.parse(localStorage.getItem(SAVEK));if(!d)return false;resetWorld();S=Object.assign(defState(),d);setupWorld();return true}catch(e){return false}}
function newGame(){resetWorld();S=defState();setupWorld();nodes=[];const L=getLand(0,0);
 [['quarzo',3,4],['quarzo',9,3],['quarzo',4,9],['rame',8,9],['rame',2,6],['rame',10,6],['albero',5,2],['albero',9,10],['caffe',2,10]].forEach(([t,x,y])=>spawnNode(L,t,1,x,y))}
function demoWorld(){resetWorld();S=defState();S.owned=['0,0','1,0','-1,0','0,1','0,-1','1,1','-1,-1','1,-1','-1,1'];S.structs=[{t:'fornace',x:2,y:2},{t:'server',x:8,y:2},{t:'fab',x:2,y:8},{t:'mercato',x:8,y:8}];S.time=.5;setupWorld();
 for(const L of OL)for(let i=0;i<3;i++)spawnNode(L,null,1);for(let i=0;i<5;i++){const L=pick(OL);if(L.k!=='0,0')spawnEnemy(pick(['bug','glitch','virus']),L.lx*LAND+ri(2,9)+.5,L.ly*LAND+ri(2,9)+.5,0).spawn=1}G.demo=true}
