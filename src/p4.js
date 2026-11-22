/* ================= RENDER ================= */
const lc=cvs(4,4),lg=lc.getContext('2d');
let OX=0,OY=0;
function s2w(sx,sy){return{x:((sx*DPR-OX)/Z)/T,y:((sy*DPR-OY)/Z)/T}}
function w2s(wx,wy){return[wx*Z+OX,wy*Z+OY]}
function ell(g,x,y,rx,ry,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.283);g.fill()}
const PPAL={skin:'#f2c094',hair:'#4a2c20',body:'#ff5d73',bodyD:'#c23a52',pants:'#3a3f66'};
function drawChar(g,px,py,p,dir,ph,walk,o){o=o||{};const x=Math.round(px)-4,y=Math.round(py);const bob=walk&&Math.sin(ph*2)>0?1:0;const lA=walk?Math.sin(ph):0;
 ell(g,x+4,y,5,2,'rgba(20,10,30,.22)');
 R(g,x+1,y-4-(lA>.3?1:0),2,4,p.pants);R(g,x+5,y-4-(lA<-.3?1:0),2,4,p.pants);R(g,x+1,y-1-(lA>.3?1:0),2,1,INK);R(g,x+5,y-1-(lA<-.3?1:0),2,1,INK);
 const bt=y-10-bob;R(g,x,bt,8,7,p.body);R(g,x,bt+6,8,1,p.bodyD);R(g,x+1,bt,6,1,shade(p.body,30));
 if(dir<2){R(g,x-1,bt+1+(lA>.3?1:0),1,4,p.bodyD);R(g,x+8,bt+1+(lA<-.3?1:0),1,4,p.bodyD);R(g,x-1,bt+5+(lA>.3?1:0),1,1,p.skin);R(g,x+8,bt+5+(lA<-.3?1:0),1,1,p.skin)}
 else{const ax=dir===2?x+5:x+2;R(g,ax,bt+1+Math.round(lA),2,4,p.bodyD);R(g,ax,bt+5+Math.round(lA),2,1,p.skin)}
 if(dir===0){R(g,x+3,bt+1,2,1,p.bodyD)}
 const ht=bt-7;R(g,x,ht,8,7,p.skin);
 if(o.hood){R(g,x-1,ht-1,10,3,p.body);R(g,x-1,ht+1,1,6,p.body);R(g,x+8,ht+1,1,6,p.body)}
 if(dir===1)R(g,x,ht-1,8,7,p.hair);else{R(g,x,ht-1,8,3,p.hair);if(dir===0){R(g,x,ht+2,1,2,p.hair);R(g,x+7,ht+2,1,2,p.hair)}else if(dir===2)R(g,x+5,ht+2,3,3,p.hair);else R(g,x,ht+2,3,3,p.hair)}
 if(o.hood&&dir!==1)R(g,x,ht-1,8,1,p.body);
 const eye=INK;if(dir===0){R(g,x+2,ht+3,1,2,eye);R(g,x+5,ht+3,1,2,eye);R(g,x+1,ht+5,1,1,'#ff9e9e');R(g,x+6,ht+5,1,1,'#ff9e9e')}else if(dir===2)R(g,x+1,ht+3,1,2,eye);else if(dir===3)R(g,x+6,ht+3,1,2,eye);
 if(o.glasses&&dir!==1){if(dir===0){R(g,x+1,ht+3,3,1,o.glasses);R(g,x+4,ht+3,3,1,o.glasses)}else R(g,dir===2?x:x+5,ht+3,3,1,o.glasses)}
 if(o.cap){R(g,x-1,ht-2,10,2,o.cap);if(dir===0)R(g,x,ht,8,1,shade(o.cap,-30));else if(dir===2)R(g,x-3,ht,4,1,o.cap);else if(dir===3)R(g,x+7,ht,4,1,o.cap)}
 if(o.headset){R(g,x,ht-2,8,1,INK);if(dir!==3)R(g,x-1,ht+1,1,4,INK);if(dir!==2)R(g,x+8,ht+1,1,4,INK);if(dir===0||dir===2){R(g,x-1,ht+5,3,1,INK);R(g,x+1,ht+5,1,1,'#23c4b4')}else if(dir===3){R(g,x+7,ht+5,3,1,INK);R(g,x+7,ht+5,1,1,'#23c4b4')}}}
function drawDuck(g,px,py,b){const x=Math.round(px)-6,y=Math.round(py)-b;ell(g,x+6,py,6,2,'rgba(20,10,30,.2)');R(g,x,y-8,12,7,'#ffd23f');R(g,x+1,y-9,9,1,'#ffd23f');R(g,x,y-2,12,1,'#e0a020');R(g,x+6,y-14,6,6,'#ffd23f');R(g,x+12,y-11,3,2,'#ff8a3d');R(g,x+9,y-12,1,1,INK);R(g,x+1,y-7,3,2,'#fff6c0');R(g,x+7,y-13,2,1,'#fff6c0')}
function drawAdaAt(g,x,y,fl,bl){R(g,x-5,y-20+fl,10,9,INK);R(g,x-4,y-19+fl,8,7,'#5ef0ff');R(g,x-4,y-19+fl,8,1,'#c8fdff');R(g,x-3,y-18+fl,6,4,'#13314a');
 R(g,x-2,y-17+fl,1,bl?1:2,'#9ff8ff');R(g,x+1,y-17+fl,1,bl?1:2,'#9ff8ff');R(g,x,y-23+fl,1,3,INK);R(g,x,y-24+fl,1,1,Math.sin(time*6)>0?'#ffb627':'#ff5d73')}
function drawPlayer(){if(P.inv>0&&Math.floor(time*16)%2&&!G.dead)return;if(G.dead)return;const px=P.x*T,py=P.y*T;
 const back=P.atk>0&&P.dir===1;if(back)drawTool(px,py);
 drawChar(ctx,px,py,PPAL,P.dir,P.ph,P.walk,{headset:1});
 if(!back)drawTool(px,py)}
function drawTool(px,py){const tl=TOOLS[S.tool];let a,hx=px,hy=py-7;
 if(P.atk>0){const u=1-P.atk/.18;a=P.atkA-1.5+3*easeOutBack(u)}else{a=P.dir===2?Math.PI+.6:P.dir===3?-.6:P.dir===0?.9:-2.2;hx+=P.dir===2?-4:P.dir===3?4:P.dir===0?4:-3;if(P.dir===1)return}
 ctx.save();ctx.translate(Math.round(hx),Math.round(hy));ctx.rotate(a);R(ctx,1,-1,6,2,'#6b4a2e');R(ctx,6,-2,5,4,tl.c);R(ctx,6,-2,5,1,'#fff');R(ctx,10,-1,2,2,shade(tl.c,-40));ctx.restore();
 if(P.slash>0){ctx.strokeStyle='rgba(255,255,255,'+(P.slash*4)+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px,py-7,15,P.atkA-1.2,P.atkA+1.2);ctx.stroke()}}
function drawNode(n){if(n.pop<=0)return;const s=NSPR[n.t];const sc=n.pop<1?easeOutBack(n.pop):1;const shk=n.hitT>0?Math.sin(time*90)*n.hitT*7:0;const bx=Math.round(n.x*T+shk),by=Math.round(n.y*T+5);
 ell(ctx,bx,by-1,s.width*.38*sc,3*sc,'rgba(20,10,30,.2)');
 const sw=NODES[n.t].sway?Math.sin(time*1.7+n.x*1.3+n.y)*.07:0;const sq=n.hitT>0?1+n.hitT*1.3:1;
 ctx.save();ctx.translate(bx,by);ctx.transform(sc*sq,0,sw,sc/sq,0,0);ctx.drawImage(n.hitT>.08?NSPRW[n.t]:s,-Math.floor(s.width/2),-s.height);ctx.restore();
 if(n.hp<n.mx){R(ctx,bx-8,by-s.height-6,16,3,INK);R(ctx,bx-7,by-s.height-5,Math.max(1,Math.round(14*n.hp/n.mx)),1,'#5dff8a')}}
function drawEnemy(e){const x=Math.round(e.x*T),y=Math.round(e.y*T);const sc=easeOutBack(e.spawn);if(e.spawn<=0)return;const fl=e.hitT>.07;
 if(e.t==='segfault')return drawBoss(e);
 const big=e.t==='critico';const fr=Math.abs(Math.floor(e.ph/2))%2;let spr;
 if(e.t==='bug'||e.t==='critico')spr=fl?ESPR[e.t+'W']:ESPR[e.t][fr];else if(e.t==='virus')spr=fl?ESPR.virusW:ESPR.virus[fr];else spr=fl?ESPR.glitchW:ESPR.glitch[0];
 const k=(big?2:1)*sc;const pul=e.t==='virus'?1+Math.sin(e.ph*.8)*.06:1;const hop=e.t==='glitch'?Math.abs(Math.sin(e.ph*.5))*2:0;
 ell(ctx,x,y,7*k,2.5*k,'rgba(20,10,30,.25)');
 ctx.save();ctx.translate(x,y-hop);ctx.scale(k*pul*e.face,k/pul);
 if(e.t==='glitch'&&!fl){ctx.globalAlpha=.6;ctx.drawImage(ESPR.glitch[1],-spr.width/2-1.5,-spr.height);ctx.drawImage(ESPR.glitch[2],-spr.width/2+1.5,-spr.height);ctx.globalAlpha=1;
  if(hash(Math.floor(time*12),e.x*10|0,3)<.3){for(let s=0;s<3;s++){const sy=s*4,off=Math.round((hash(Math.floor(time*12),s,e.y*7|0)-.5)*5);ctx.drawImage(spr,0,sy,spr.width,4,-spr.width/2+off,-spr.height+sy,spr.width,4)}}else ctx.drawImage(spr,-spr.width/2,-spr.height)}
 else ctx.drawImage(spr,-spr.width/2,-spr.height);ctx.restore();
 if(e.hp<e.mx){const w=big?26:14,h0=y-(big?26:16)*1;R(ctx,x-w/2-1,h0,w+2,3,INK);R(ctx,x-w/2,h0+1,Math.max(1,Math.round(w*e.hp/e.mx)),1,'#ff5d73')}}
function drawBoss(e){const x=Math.round(e.x*T),y=Math.round(e.y*T);const sc=easeOutBack(e.spawn);const fl=Math.round(Math.sin(time*2.5)*3);const spr=e.hitT>.07?ESPR.bossW:ESPR.boss;
 ell(ctx,x,y,20*sc,5*sc,'rgba(40,0,20,.35)');
 if(e.warn>0){ctx.strokeStyle='rgba(255,56,100,'+(.4+.4*Math.sin(time*30))+')';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y-14);ctx.lineTo(x+e.dvx*200,y-14+e.dvy*200);ctx.stroke()}
 ctx.save();ctx.translate(x,y-8+fl);const p=e.hitT>0?1.06:1;ctx.scale(sc*p,sc*p);
 if(e.ph>=2){ctx.globalAlpha=.35+.2*Math.sin(time*10);ctx.drawImage(ESPR.bossW,-22,-46,44,44);ctx.globalAlpha=1}
 if(hash(Math.floor(time*10),7,1)<.35){for(let s=0;s<5;s++){const sy=s*9,off=Math.round((hash(Math.floor(time*10),s,2)-.5)*8);ctx.drawImage(spr,0,sy,spr.width,9,-spr.width/2+off,-spr.height+sy,spr.width,9)}}else ctx.drawImage(spr,-spr.width/2,-spr.height);
 ctx.restore()}
function drawStruct(s){const bx=s.x*T,by=s.y*T,t=s.anim,work=s.q&&s.q.length>0;const sc=s.born<1?easeOutBack(s.born):1;
 ell(ctx,bx+16,by+29,16,4,'rgba(20,10,30,.22)');
 ctx.save();if(sc!==1){ctx.translate(bx+16,by+31);ctx.scale(sc,sc);ctx.translate(-bx-16,-by-31)}
 const g=ctx;switch(s.t){
 case'fornace':{R(g,bx+19,by-8,7,14,'#5a5462');R(g,bx+19,by-8,7,2,'#8a8094');R(g,bx+3,by+4,26,26,'#7a2f22');R(g,bx+4,by+5,24,24,'#c2563e');R(g,bx+4,by+5,24,2,'#e88466');
  for(let r=0;r<5;r++){R(g,bx+4,by+10+r*4,24,1,'#9c412f');for(let c=0;c<4;c++)R(g,bx+6+c*6+(r%2)*3,by+6+r*4,1,4,'#9c412f')}
  const f=work?.75+.25*Math.sin(t*22)+.1*Math.sin(t*37):.2;R(g,bx+9,by+15,14,13,INK);R(g,bx+10,by+16,12,12,work?'#ff7a1d':'#4a2018');if(work){R(g,bx+11,by+20,10,8,f>.8?'#ffd23f':'#ffb627');R(g,bx+13,by+23,6,5,'#fff3b0')}R(g,bx+9,by+28,14,2,'#5a5462');break}
 case'mercato':{R(g,bx+3,by+6,2,24,'#5a3c24');R(g,bx+27,by+6,2,24,'#5a3c24');R(g,bx+2,by+17,28,13,'#8a5c30');R(g,bx+2,by+17,28,2,'#c99560');R(g,bx+2,by+23,28,1,'#74502a');
  g.drawImage(ICON.rame,bx+4,by+5+Math.round(Math.sin(t*2)));g.drawImage(ICON.silicio,bx+15,by+4+Math.round(Math.sin(t*2+1)));
  for(let i=0;i<8;i++){R(g,bx+i*4,by,4,8,i%2?'#fff6e5':'#23c4b4');R(g,bx+i*4+1,by+8,2,2,i%2?'#fff6e5':'#23c4b4')}R(g,bx,by,32,1,'#fff');g.drawImage(ICON.bit,bx+9,by-14+Math.round(Math.sin(t*3)*2));break}
 case'macchina':{R(g,bx+4,by+27,24,4,'#5a6478');R(g,bx+6,by+3,20,25,'#9aa3b5');R(g,bx+6,by+3,20,2,'#d0d6e4');R(g,bx+6,by,20,5,'#d8343f');R(g,bx+6,by,20,1,'#ff8a8a');R(g,bx+9,by+8,14,6,INK);R(g,bx+10,by+9,Math.round(5+4*Math.sin(t*3)),1,'#5dff8a');R(g,bx+10,by+11,8,1,'#5ef0ff');
  R(g,bx+12,by+16,8,3,'#5a5f70');R(g,bx+13,by+22,6,5,'#fff6e5');R(g,bx+13,by+23,6,1,'#5a2e18');R(g,bx+19,by+23,2,2,'#fff6e5');if(work&&Math.sin(t*8)>0)R(g,bx+15,by+19,1,3,'#5a2e18');break}
 case'fab':{R(g,bx+1,by+6,30,24,'#dfe5ef');R(g,bx+1,by+6,30,2,'#fff');R(g,bx+1,by+28,30,2,'#aab4c6');R(g,bx,by+3,32,4,'#8b97ae');R(g,bx+5,by-1,5,4,'#6e7a92');R(g,bx+22,by-1,5,4,'#6e7a92');
  R(g,bx+4,by+10,24,10,'#1e4a80');R(g,bx+5,by+11,22,8,'#4f8fd8');R(g,bx+5,by+11,22,2,'#8fc0f0');if(work){const lx=bx+5+Math.floor((t*18)%22);R(g,lx,by+11,1,8,'#ff5dd6');R(g,lx-1,by+11,1,8,'rgba(255,93,214,.4)')}
  R(g,bx+13,by+22,6,8,'#7d889e');R(g,bx+14,by+23,4,7,'#9aa3b5');for(let i=0;i<3;i++)R(g,bx+4+i*3,by+23,2,1,Math.sin(t*5+i*2)>0?'#5dff8a':'#1c7a44');R(g,bx+23,by+23,5,4,'#2b2b3a');R(g,bx+24,by+24,3,2,'#5ef0ff');break}
 case'officina':{R(g,bx+1,by+6,30,24,'#4e5668');R(g,bx+1,by+6,30,2,'#7d889e');R(g,bx,by+3,32,4,'#353c4c');R(g,bx+5,by+13,22,17,'#c9cfe0');for(let i=0;i<8;i++)R(g,bx+5,by+14+i*2,22,1,'#9aa3b5');
  for(let i=0;i<6;i++){R(g,bx+5+i*4,by+10,2,2,'#ffd23f');R(g,bx+7+i*4,by+10,2,2,INK)}
  const a=Math.sin(t*(work?5:1.5))*.7-.3;R(g,bx+20,by,7,4,'#ffb627');R(g,bx+20,by,7,1,'#ffe08a');g.save();g.translate(bx+23,by+1);g.rotate(a);R(g,-1,-11,3,11,'#ffb627');R(g,-1,-11,1,11,'#ffe08a');g.translate(0,-11);g.rotate(-a*1.6+.5);R(g,-1,-8,3,8,'#ffb627');R(g,-2,-10,5,3,INK);g.restore();break}
 case'bacheca':{R(g,bx+5,by+14,2,16,'#5a3c24');R(g,bx+25,by+14,2,16,'#5a3c24');R(g,bx+1,by+1,30,17,'#5a3c24');R(g,bx+2,by+2,28,15,'#c99560');
  const nc=['#ffe66d','#ff9ec7','#9ff8ff'];for(let i=0;i<3;i++){const ok=S.tk[i]&&cnt(S.tk[i].it)>=S.tk[i].n;R(g,bx+4+i*9,by+4+(i%2),7,8,nc[i]);R(g,bx+5+i*9,by+6+(i%2),5,1,'#8a7a6a');R(g,bx+5+i*9,by+8+(i%2),4,1,'#8a7a6a');R(g,bx+7+i*9,by+3+(i%2),1,2,'#ff5d73');
   if(ok){const b=Math.round(Math.abs(Math.sin(t*4))*3);R(g,bx+7+i*9,by-9-b,2,5,'#ffb627');R(g,bx+7+i*9,by-3-b,2,2,'#ffb627')}}break}
 case'server':{R(g,bx+5,by-4,22,34,'#16161f');R(g,bx+6,by-3,20,32,'#23232f');R(g,bx+6,by-3,20,1,'#4a4a60');
  for(let r=0;r<6;r++){R(g,bx+8,by+r*5,16,4,'#2e2e40');R(g,bx+8,by+r*5,16,1,'#3a3a50');R(g,bx+17,by+r*5+2,6,1,'#0e0e14');for(let k=0;k<3;k++){const on=hash(r,k+s.x*3,Math.floor(t*(6+k)))>.35;R(g,bx+9+k*2,by+r*5+2,1,1,on?(k===2?'#5ef0ff':'#5dff8a'):'#1a3a2a')}}R(g,bx+4,by+29,24,2,'#0e0e14');break}
 case'firewall':{R(g,bx+6,by+27,20,4,'#353c4c');R(g,bx+8,by+18,16,10,'#5a6478');R(g,bx+8,by+18,16,2,'#7d889e');R(g,bx+12,by+21,8,4,'#ff5d73');R(g,bx+15,by+20,2,6,'#ffd23f');
  g.save();g.translate(bx+16,by+15);g.rotate(s.a);R(g,-6,-5,12,10,'#c2384f');R(g,-6,-5,12,10,'#ff5d73');R(g,-6,-5,12,2,'#ff9aa8');R(g,-5,3,10,2,'#a8283e');R(g,5,-2,9,4,INK);R(g,5,-2,9,1,'#5a6478');R(g,-3,-2,3,3,'#fff');g.restore();break}
 case'singolarita':{R(g,bx+5,by+22,22,9,'#2a1d3a');R(g,bx+5,by+22,22,2,'#6a5480');R(g,bx+8,by+20,16,3,'#3a2a4a');const cy=by+6+Math.sin(t*2)*2,cx=bx+16;
  const gr=g.createRadialGradient(cx,cy,0,cx,cy,16);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.3,'rgba(199,125,255,.8)');gr.addColorStop(1,'rgba(199,125,255,0)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,16,0,6.283);g.fill();
  g.lineWidth=1;g.strokeStyle='#9ff8ff';g.beginPath();g.ellipse(cx,cy,14,4,t*.8,0,6.283);g.stroke();g.strokeStyle='#ffd23f';g.beginPath();g.ellipse(cx,cy,12,3.5,-t*1.1+1,0,6.283);g.stroke();
  R(g,cx-2,cy-2,4,4,'#fff');break}}
 ctx.restore();
 const D=STRUCT[s.t];if(D.rec&&work){const r=REC[s.q[0]],u=clamp(s.p/r.t,0,1);const yy=by-16+Math.round(Math.sin(t*3)*1.5);R(ctx,bx+5,by-4,22,4,INK);R(ctx,bx+6,by-3,Math.round(20*u),2,'#5dff8a');ctx.drawImage(ICON[s.q[0]],bx+9,yy-8);if(s.q.length>1){R(ctx,bx+23,yy-8,8,7,'#ff5d73')}}
}
function drawNpc(n){const N=NPCS[n.id],st=S.npc[n.id];const b=Math.round(Math.abs(Math.sin(n.bob*2))*1);
 if(n.id==='duck')drawDuck(ctx,n.x*T,n.y*T,b);else drawChar(ctx,n.x*T,n.y*T-b,Object.assign({},N.pal),n.dir,0,false,N.o);
 let mark=null;if(!st||st.st===0)mark='!';else if(questReady(n.id)||(n.id==='hacker'&&st.st===1))mark='?';
 if(mark){const yy=n.y*T-30-Math.round(Math.abs(Math.sin(time*4))*3);R(ctx,n.x*T-3,yy-1,7,12,INK);R(ctx,n.x*T-2,yy,5,10,mark==='!'?'#ffb627':'#5dff8a');R(ctx,n.x*T,yy+1,1,mark==='!'?5:4,INK);R(ctx,n.x*T,yy+7,1,1,INK)}}
function drawTerm(t){const x=Math.round(t.x*T),y=Math.round(t.y*T);const ok=S.frags.includes(t.k);ell(ctx,x,y+2,9,3,'rgba(20,10,30,.25)');
 R(ctx,x-7,y-4,14,6,'#5a5462');R(ctx,x-7,y-4,14,1,'#8a8094');R(ctx,x-8,y-17,16,13,'#c9c2b0');R(ctx,x-8,y-17,16,1,'#e8e2d0');R(ctx,x-6,y-15,12,9,INK);
 const on=Math.sin(time*5)>0;R(ctx,x-5,y-14,10,7,ok?'#1c7a44':'#13314a');if(ok){R(ctx,x-3,y-11,2,1,'#5dff8a');R(ctx,x-1,y-10,1,1,'#5dff8a');R(ctx,x,y-12,3,1,'#5dff8a')}else{R(ctx,x-4,y-13,5,1,'#5dff8a');R(ctx,x-4,y-11,3,1,'#5dff8a');if(on)R(ctx,x,y-11,2,1,'#5dff8a')}
 R(ctx,x-9,y-6,18,3,'#8a8094');R(ctx,x-8,y-6,16,1,'#a8a0b0');
 if(!ok){const yy=y-30-Math.round(Math.abs(Math.sin(time*4))*3);ctx.drawImage(ICON.frammento,x-7,yy)}}
function drawMerchant(m){const b=Math.round(Math.abs(Math.sin(time*3))*1);drawChar(ctx,m.x*T,m.y*T-b,{skin:'#e0b48a',hair:'#2b1d36',body:'#9b5de5',bodyD:'#6a3cb0',pants:'#3a2a4a'},0,0,false,{});
 R(ctx,Math.round(m.x*T)-7,Math.round(m.y*T)-22-b,14,2,'#ffb627');R(ctx,Math.round(m.x*T)-4,Math.round(m.y*T)-27-b,8,5,'#ffb627');R(ctx,Math.round(m.x*T)-4,Math.round(m.y*T)-24-b,8,1,'#ff5d73');
 R(ctx,Math.round(m.x*T)+5,Math.round(m.y*T)-9,7,7,'#a0703a');R(ctx,Math.round(m.x*T)+5,Math.round(m.y*T)-9,7,1,'#c99560')}
function drawDrop(d){const ic=ICON[d.it];const bob=d.z>0?0:Math.sin(time*4+d.x*3)*1.5;const x=Math.round(d.x*T-ic.width/2),y=Math.round(d.y*T-ic.height-d.z-bob-2);
 ell(ctx,d.x*T,d.y*T,4+Math.max(0,3-d.z*.05),1.6,'rgba(20,10,30,.2)');ctx.drawImage(ic,x,y)}
function drawAda(){const x=Math.round(ADA.x*T),y=Math.round(ADA.y*T);const fl=Math.round(Math.sin(time*3)*2);ell(ctx,x,y,4,1.5,'rgba(20,10,30,.15)');drawAdaAt(ctx,x,y,fl,(time%3.2)<.12);
 if(Math.sin(time*20)>0)R(ctx,x-2,y-11+fl,4,1,'#ffb627')}
function render(){
 ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;
 const night=G.state==='title'?0:nightAmt();
 const wg=ctx.createLinearGradient(0,0,0,H);wg.addColorStop(0,'#3cc9d2');wg.addColorStop(1,'#1fa0b6');ctx.fillStyle=wg;ctx.fillRect(0,0,W,H);
 const cx=Math.round((cam.x+G.sx)*Z)/Z,cy=Math.round((cam.y+G.sy)*Z)/Z;OX=Math.round(W/2-cx*Z);OY=Math.round(H/2-cy*Z);ctx.setTransform(Z,0,0,Z,OX,OY);
 const x0=Math.floor((cx-W/2/Z)/T)-1,x1=Math.floor((cx+W/2/Z)/T)+1,y0=Math.floor((cy-H/2/Z)/T)-1,y1=Math.floor((cy+H/2/Z)/T)+2;
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(isGround(tx,ty))continue;const h=hash(tx,ty,1);if(h<.09){const a=.5+.5*Math.sin(time*2.2+h*90);ctx.globalAlpha=a*.6;const wx=tx*T+((h*1000)%11|0),wy=ty*T+((h*3000)%13|0);R(ctx,wx,wy,5,1,'#d6fffb');R(ctx,wx+1,wy-1,3,1,'#d6fffb')}else if(h<.13){ctx.globalAlpha=.35;R(ctx,tx*T+((h*500)%10|0),ty*T+((h*900)%14|0),6,1,'#178ea6')}}
 ctx.globalAlpha=1;
 const vis=L=>L.lx*LP<cx+W/2/Z+20&&(L.lx+1)*LP>cx-W/2/Z-20&&L.ly*LP<cy+H/2/Z+20&&(L.ly+1)*LP+10>cy-H/2/Z-20;
 for(const L of OL)if(vis(L)){ctx.fillStyle='rgba(6,70,92,.26)';ctx.fillRect(L.lx*LP+4,L.ly*LP+14,LP,LP)}
 for(const L of OL)if(vis(L)&&L.cv){if(L.rise<1){ctx.globalAlpha=clamp(L.rise*2.5,0,1);ctx.drawImage(L.cv,L.lx*LP,L.ly*LP+Math.round((1-easeOutBack(L.rise))*30));ctx.globalAlpha=1}else ctx.drawImage(L.cv,L.lx*LP,L.ly*LP)}
 // schiuma
 for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(!isGround(tx,ty))continue;const ph=Math.sin(time*2.4+(tx+ty)*.7),o=ph>0?1:0;ctx.fillStyle='rgba(235,255,252,'+(.42+.25*ph).toFixed(2)+')';
  if(!isGround(tx,ty-1))ctx.fillRect(tx*T,ty*T-2-o,T,1);if(!isGround(tx-1,ty))ctx.fillRect(tx*T-2-o,ty*T,1,T+8);if(!isGround(tx+1,ty))ctx.fillRect(tx*T+T+1+o,ty*T,1,T+8);if(!isGround(tx,ty+1))ctx.fillRect(tx*T,ty*T+T+10+o,T,1)}
 // muro corrotto
 const wa=S.story?G.wall:1;if(wa>0.01&&G.state==='play'){const bx0=-2*LAND,bx1=3*LAND;const step=Math.floor(time*8);
  for(let ty=y0;ty<=y1;ty++)for(let tx=x0;tx<=x1;tx++){if(tx>=bx0&&tx<bx1&&ty>=bx0&&ty<bx1)continue;ctx.fillStyle='rgba(42,18,62,'+(.5*wa).toFixed(2)+')';ctx.fillRect(tx*T,ty*T,T,T);const h=hash(tx,ty,step);if(h<.07){ctx.globalAlpha=wa;R(ctx,tx*T+((h*300)%12|0),ty*T+((h*700)%14|0),3+((h*90)%6|0),1,h<.035?'#ff5dd6':'#5ef0ff');ctx.globalAlpha=1}}
  ctx.globalAlpha=(.5+.3*Math.sin(time*3))*wa;ctx.strokeStyle='#ff5dd6';ctx.lineWidth=2;ctx.strokeRect(bx0*T-1,bx0*T-1,5*LP+2,5*LP+2);ctx.globalAlpha=1}
 // segnaposto isole
 if(G.state==='play'){ctx.setLineDash([4,4]);ctx.lineDashOffset=-time*10;ctx.lineWidth=1;for(const L of G.markers){if(!vis(L))continue;ctx.strokeStyle=L.b==='X'?'rgba(255,56,100,.7)':'rgba(255,255,255,.3)';ctx.strokeRect(L.lx*LP+12.5,L.ly*LP+12.5,LP-25,LP-25)}ctx.setLineDash([])}
 // sprite ordinati per profondità
 const list=[];const inV=(x,y)=>x*T>cx-W/2/Z-40&&x*T<cx+W/2/Z+40&&y*T>cy-H/2/Z-40&&y*T<cy+H/2/Z+60;
 for(const n of nodes)if(inV(n.x,n.y))list.push([n.y*T+5,0,n]);for(const s of structs)if(inV(s.x+1,s.y+1))list.push([(s.y+2)*T-2,1,s]);for(const e of enemies)if(inV(e.x,e.y))list.push([e.y*T,2,e]);
 for(const n of npcs)if(inV(n.x,n.y))list.push([n.y*T,3,n]);for(const t of terms)if(inV(t.x,t.y))list.push([t.y*T+2,4,t]);if(G.merchant)list.push([G.merchant.y*T,5,G.merchant]);
 if(G.state==='play'){list.push([P.y*T,6,P]);list.push([ADA.y*T+1,8,ADA])}for(const d of drops)if(inV(d.x,d.y))list.push([d.y*T+1,7,d]);
 list.sort((a,b)=>a[0]-b[0]);
 for(const[,k,o]of list){switch(k){case 0:drawNode(o);break;case 1:drawStruct(o);break;case 2:drawEnemy(o);break;case 3:drawNpc(o);break;case 4:drawTerm(o);break;case 5:drawMerchant(o);break;case 6:drawPlayer();break;case 7:drawDrop(o);break;case 8:drawAda();break}}
 // fantasma costruzione
 if(build.on){const ok=canPlace(build.t,build.tx,build.ty);const bx=build.tx*T,by=build.ty*T;ctx.globalAlpha=.55+.15*Math.sin(time*6);R(ctx,bx,by,32,32,ok?'#5dff8a':'#ff5d73');ctx.globalAlpha=1;ctx.strokeStyle=ok?'#fff':'#ff3864';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.lineDashOffset=-time*12;ctx.strokeRect(bx+.5,by+.5,31,31);ctx.setLineDash([])}
 // proiettili
 for(const p of projs){if(p.boss){R(ctx,Math.round(p.x*T)-3,Math.round(p.y*T)-3,6,6,'#5a0a1e');R(ctx,Math.round(p.x*T)-2,Math.round(p.y*T)-2,4,4,'#ff3864');R(ctx,Math.round(p.x*T)-1,Math.round(p.y*T)-1,2,2,'#ffd0d8')}else{R(ctx,Math.round(p.x*T)-2,Math.round(p.y*T)-2,4,4,'#5ef0ff');R(ctx,Math.round(p.x*T)-1,Math.round(p.y*T)-1,2,2,'#fff')}}
 // meteore
 for(const f of fx)if(f.k==='met'){const u=Math.min(1,f.t/1.1);const mx=(f.x+(1-u)*9)*T,my=(f.y-(1-u)*14)*T;R(ctx,mx-4,my-4,8,8,'#ff9a3d');R(ctx,mx-3,my-3,6,6,'#ffd23f');R(ctx,mx-1,my-1,3,3,'#fff');ctx.globalAlpha=.4*u;ell(ctx,f.x*T,f.y*T,10*u,4*u,'#2b1d36');ctx.globalAlpha=1}
 // particelle
 for(const p of parts){ctx.globalAlpha=clamp(p.l/p.m*1.4,0,1);ctx.fillStyle=p.c;ctx.fillRect(Math.round(p.x),Math.round(p.y),p.s,p.s)}ctx.globalAlpha=1;
 // notte
 ctx.setTransform(1,0,0,1,0,0);
 if(night>.01){const sc=lc.width/W;lg.setTransform(1,0,0,1,0,0);lg.globalCompositeOperation='source-over';lg.clearRect(0,0,lc.width,lc.height);lg.fillStyle='rgba(14,8,44,'+night.toFixed(3)+')';lg.fillRect(0,0,lc.width,lc.height);lg.globalCompositeOperation='destination-out';
  const lights=[[P.x*T,P.y*T-8,95,null],[ADA.x*T,ADA.y*T-16,34,'#5ef0ff']];
  for(const s of structs){const D=STRUCT[s.t];if(D.light&&(D.sp||s.q.length||s.t==='mercato'))lights.push([(s.x+1)*T,(s.y+.8)*T,s.t==='singolarita'?90:55,D.light])}
  for(const n of nodes)if(n.t==='albero'||n.t==='fiore'||n.t==='litio'||n.t==='cache'||n.t==='rovina')lights.push([n.x*T,n.y*T-8,26,NODES[n.t].c]);
  for(const t of terms)lights.push([t.x*T,t.y*T-10,30,'#5dff8a']);for(const p of projs)lights.push([p.x*T,p.y*T,18,p.boss?'#ff3864':'#5ef0ff']);
  if(G.boss)lights.push([G.boss.x*T,G.boss.y*T-20,90,'#ff3864']);if(G.merchant)lights.push([G.merchant.x*T,G.merchant.y*T-10,40,'#ffb627']);
  for(const l of lights){const[sx,sy]=w2s(l[0],l[1]);const r=l[2]*Z*sc;const x=sx*sc,y=sy*sc;if(x<-r||y<-r||x>lc.width+r||y>lc.height+r)continue;const gr=lg.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.5,'rgba(0,0,0,.7)');gr.addColorStop(1,'rgba(0,0,0,0)');lg.fillStyle=gr;lg.beginPath();lg.arc(x,y,r,0,6.283);lg.fill()}
  ctx.imageSmoothingEnabled=true;ctx.drawImage(lc,0,0,W,H);
  ctx.globalCompositeOperation='lighter';for(const l of lights){if(!l[3])continue;const[sx,sy]=w2s(l[0],l[1]);const r=l[2]*Z*.8;if(sx<-r||sy<-r||sx>W+r||sy>H+r)continue;const gr=ctx.createRadialGradient(sx,sy,0,sx,sy,r);gr.addColorStop(0,l[3]+'55');gr.addColorStop(1,l[3]+'00');ctx.globalAlpha=night;ctx.fillStyle=gr;ctx.fillRect(sx-r,sy-r,r*2,r*2)}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.imageSmoothingEnabled=false}
 // testo in overlay
 const fs=n=>Math.round(n*DPR)+'px "Pixelify Sans",monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 if(G.state==='play'){
  for(const L of G.markers){if(!vis(L))continue;const[sx,sy]=w2s((L.lx*LAND+6)*T,(L.ly*LAND+6)*T+Math.sin(time*2+L.lx)*3);const c=landCost(L);const lbl=L.b==='X'?'???':c+'';ctx.font='700 '+fs(15);const tw=ctx.measureText(lbl).width;const w=tw+30*DPR,h=26*DPR;
   ctx.fillStyle=INK;rr(sx-w/2,sy-h/2+3*DPR,w,h,8*DPR);ctx.fillStyle=L.b==='X'?'#ff5d73':S.bits>=c?'#ffb627':'#fff6e5';rr(sx-w/2,sy-h/2,w,h,8*DPR);ctx.drawImage(ICON.bit,sx-w/2+5*DPR,sy-8*DPR,16*DPR,16*DPR);ctx.fillStyle=INK;ctx.fillText(lbl,sx+10*DPR,sy+1);
   ctx.font=fs(12);ctx.fillStyle='rgba(255,255,255,.9)';ctx.fillText(BIOMES[L.b].n,sx,sy+24*DPR)}
  if(!isTouch&&!DLG.q&&!UI.panel){const it=nearestInter(1.6);if(it){const[sx,sy]=w2s(it.x*T,(it.y-(it.k==='s'?2.4:2.3))*T);ctx.font='700 '+fs(13);const lb='E · '+it.n;const w=ctx.measureText(lb).width+16*DPR;ctx.fillStyle='rgba(43,29,54,.88)';rr(sx-w/2,sy-11*DPR,w,22*DPR,6*DPR);ctx.fillStyle='#fff6e5';ctx.fillText(lb,sx,sy+1)}}}
 for(const f of ftexts){const[sx,sy]=w2s(f.x,f.y);ctx.globalAlpha=clamp(f.l*2,0,1);ctx.font='700 '+fs(15*f.s);ctx.fillStyle=INK;ctx.fillText(f.t,sx+2*DPR,sy+2*DPR);ctx.fillStyle=f.c;ctx.fillText(f.t,sx,sy)}ctx.globalAlpha=1;
 if(G.hurt>0){const gr=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(255,56,100,0)');gr.addColorStop(1,'rgba(255,56,100,'+(G.hurt*.8).toFixed(2)+')');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H)}
 if(joy.id!==null){ctx.globalAlpha=.5;ctx.fillStyle='#fff6e5';ctx.beginPath();ctx.arc(joy.sx*DPR,joy.sy*DPR,46*DPR,0,6.283);ctx.fill();ctx.globalAlpha=.9;const dx=joy.x-joy.sx,dy=joy.y-joy.sy,l=Math.hypot(dx,dy),m=Math.min(l,46);const kx=joy.sx+(l?dx/l*m:0),ky=joy.sy+(l?dy/l*m:0);ctx.fillStyle=INK;ctx.beginPath();ctx.arc(kx*DPR,ky*DPR,22*DPR,0,6.283);ctx.fill();ctx.fillStyle='#ffb627';ctx.beginPath();ctx.arc(kx*DPR,ky*DPR,18*DPR,0,6.283);ctx.fill();ctx.globalAlpha=1}}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.fill()}
