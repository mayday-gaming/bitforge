/* ================= UI ================= */
const UI={panel:null,sel:null,quiz:null,term:null,hint:false,confirmReset:false,qlen:-1};
const STRUCT_ICON={};
function makeStructIcons(){const main=ctx;for(const k in STRUCT){const c=cvs(36,50);ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.translate(2,15);drawStruct({t:k,x:0,y:0,q:[],p:0,anim:1,born:1,a:-.6});STRUCT_ICON[k]=c.toDataURL()}ctx=main}
const ic=(it,c)=>`<img class="ic ${c||''}" src="${ICONURL[it]}" alt="">`;
const sic=k=>`<img class="ic" style="width:36px;height:50px" src="${STRUCT_ICON[k]}" alt="">`;
const chips=(c,m)=>{m=m||1;return Object.keys(c).map(k=>`<span class="ch ${cnt(k)>=c[k]*m?'':'lack'}">${ic(k)}${c[k]*m}</span>`).join('')};
const head=(t,noX)=>`<div class="ph"><h2>${t}</h2>${noX?'':'<button class="x" data-a="close" aria-label="Chiudi">✕</button>'}</div>`;
function openPanel(k,arg,tab){if(DLG.q&&k!=='death')return;const same=UI.panel&&UI.panel.k===k;UI.panel={k,arg,tab:tab||(same?UI.panel.tab:null)};UI.confirmReset=false;UI.qlen=-1;$('#panel').classList.remove('hide');$('#veil').classList.remove('hide');renderPanel(true);sfx.ui();mouse.down=false;btnA=false}
function closePanel(){if(!UI.panel)return;if(UI.panel.k==='death'&&G.dead)return;UI.panel=null;UI.sel=null;$('#panel').classList.add('hide');$('#veil').classList.add('hide')}
function renderPanel(reset){const p=UI.panel;if(!p)return;const pb=$('#panel .pb');const st=pb&&!reset?pb.scrollTop:0;let h='';
 switch(p.k){case'zaino':h=pZaino(p.tab);break;case'build':h=pBuild();break;case'struct':h=pStruct(p.arg);break;case'map':h=pMap();break;case'pause':h=pPause();break;
  case'land':h=pLand(p.arg);break;case'shop':h=pShop();break;case'death':h=pDeath();break;case'quiz':h=pQuiz();break;case'term':h=pTerm();break}
 $('#panel').innerHTML=h;const nb=$('#panel .pb');if(nb)nb.scrollTop=st}
function pZaino(tab){tab=tab||'ogg';UI.panel.tab=tab;const tabs=[['ogg','Oggetti'],['crea','Crea'],['abil','Abilità'+(S.sp?' ('+S.sp+')':'')],['miss','Missioni']];let b='';
 if(tab==='ogg'){const its=INV_ORDER.filter(k=>cnt(k)>0);b=its.length?`<div class="grid">${its.map(k=>`<button class="cell ${UI.sel===k?'sel':''}" data-a="sel" data-v="${k}" aria-label="${ITEMS[k].n}">${ic(k)}<span>${cnt(k)}</span></button>`).join('')}</div>`:'<p class="muted">Lo zaino è vuoto. Raccogli qualcosa!</p>';
  const s=UI.sel&&cnt(UI.sel)>0?UI.sel:null;if(s){const I=ITEMS[s];b+=`<div class="info">${ic(s,'big')}<div><b>${I.n}</b> ×${cnt(s)}<p class="muted" style="margin:2px 0 0">${I.d}${I.p?' Valore: '+I.p+' Bit.':''}</p></div>${I.use?`<button class="btn teal" data-a="use" data-v="${s}">${I.use}</button>`:''}</div>`}
  b+=`<div class="info">${ic('t'+S.tool,'big')}<div><b>${TOOLS[S.tool].n}</b><p class="muted" style="margin:2px 0 0">Danno ${dmgVal()} · velocità ${Math.round(100*(1+.2*sk('overclock')))}% · ${S.kills} bug eliminati</p></div></div>`}
 if(tab==='crea'){b='<p class="muted">Strumenti migliori scavano più in fretta e fanno più male ai bug.</p>';TOOLS.forEach((t,i)=>{if(!i)return;const own=S.tool>=i,next=S.tool===i-1,lock=S.ch<t.ch;
  b+=`<div class="rec"><div class="rl">${ic('t'+i,'big')}<div><b>${t.n}</b><small>Danno ${t.dmg}${own?' · in uso':''}</small></div></div><div class="ins">${own?'':lock?`<span class="ch">${ic('lock')} Capitolo ${t.ch}</span>`:chips(t.i)}</div><div class="rb">${own?'<span class="ch">✓</span>':`<button class="btn sm" data-a="tool" data-v="${i}" ${next&&!lock&&has(t.i)?'':'disabled'}>Crea</button>`}</div></div>`})}
 if(tab==='abil'){const mx=S.story?5:3;b=`<p>Punti abilità: <b>${S.sp}</b>. Ne guadagni uno a ogni livello.</p>`+SKILLS.map(([id,n,d])=>{const r=sk(id);return`<div class="row"><div><b>${n}</b><span class="pips">${Array.from({length:mx},(_,i)=>`<i class="${i<r?'on':''}"></i>`).join('')}</span><small>${d}</small></div><button class="btn sm teal" data-a="skill" data-v="${id}" ${S.sp>0&&r<mx?'':'disabled'}>+1</button></div>`}).join('')}
 if(tab==='miss'){b='<p><b>Storia</b></p>'+CHAP.map((c,i)=>`<div class="chap ${i<S.ch?'done':i===S.ch?'cur':''}"><span>${i<S.ch?'✓':i===S.ch?'▶':'·'}</span><span>${i<=S.ch?'Capitolo '+i+' · '+c.n:'Capitolo '+i+' · ???'}</span></div>`).join('');
  const side=Object.keys(NPCS).filter(id=>S.npc[id]);b+='<p style="margin-top:14px"><b>Missioni secondarie</b></p>';
  b+=side.length?side.map(id=>{const st=S.npc[id],N=NPCS[id];const s=st.st===2?'Completata':st.st===1?(N.q.type==='quiz'?'Rispondi alle sue domande':'In corso'+questProg(id)):'Da scoprire';return`<div class="chap ${st.st===2?'done':''}"><span>${st.st===2?'✓':'◇'}</span><span>${N.n}: ${s}</span></div>`}).join(''):'<p class="muted">Esplora le isole: qualcuno avrà bisogno di te.</p>';
  b+=`<p class="muted" style="margin-top:12px">Ticket chiusi: ${S.tkDone||0} · Frammenti: ${S.frags.length}/4${S.story?' · Versione v'+(S.ver+1)+'.0':''}</p>`}
 return head('Zaino')+`<div class="tabs">${tabs.map(([k,n])=>`<button class="${k===tab?'on':''}" data-a="tab" data-v="${k}">${n}</button>`).join('')}</div><div class="pb">${b}</div>`}
function pBuild(){let b='<p class="muted">Scegli cosa costruire, poi tocca il punto dove piazzarlo.</p>';for(const k in STRUCT){const D=STRUCT[k];const u=unlocked(k);if(k==='singolarita'&&!u)continue;
 b+=`<div class="rec"><div class="rl">${sic(k)}<div><b>${D.n}</b><small>${D.d}</small></div></div><div class="ins">${u?chips(D.cost):`<span class="ch">${ic('lock')} Capitolo ${D.ch}</span>`}</div><div class="rb"><button class="btn sm" data-a="build" data-v="${k}" ${u&&has(D.cost)?'':'disabled'}>Costruisci</button></div></div>`}
 return head('Costruisci')+'<div class="pb">'+b+'</div>'}
const qtxt=s=>s.q.length?`${ITEMS[s.q[0]].n} · in coda ${s.q.length}`:'Inattiva: aggiungi qualcosa alla coda';
function pStruct(s){const D=STRUCT[s.t];let b=`<p class="muted">${D.d}</p>`;
 if(D.rec){b+=`<div class="qbox">${s.q.length?ic(s.q[0]):ic('lock')}<div style="flex:1"><div id="qtxt">${qtxt(s)}</div><div class="bar"><i id="qfill"></i></div></div>${s.q.length?'<button class="btn sm red" data-a="qclear">Svuota</button>':''}</div>`;
  b+=D.rec.map(r=>{const RR=REC[r];return`<div class="rec"><div class="rl">${ic(r,'big')}<div><b>${ITEMS[r].n}</b><small>${RR.t}s · ne hai ${cnt(r)}</small></div></div><div class="ins">${chips(RR.i)}</div><div class="rb"><button class="btn sm" data-a="q" data-v="${r}|1" ${has(RR.i)?'':'disabled'}>+1</button><button class="btn sm" data-a="q" data-v="${r}|5" ${has(RR.i,5)?'':'disabled'}>+5</button></div></div>`}).join('')}
 if(D.sp==='sell'){const its=INV_ORDER.filter(k=>cnt(k)>0&&ITEMS[k].p>0);const m=1+.1*S.ver;b+=its.length?its.map(k=>{const p=Math.round(ITEMS[k].p*m);return`<div class="row">${ic(k,'big')}<div><b>${ITEMS[k].n} ×${cnt(k)}</b><small>${p} Bit l'uno</small></div><button class="btn sm alt" data-a="sell1" data-v="${k}">Vendi 1</button><button class="btn sm" data-a="sellall" data-v="${k}">Tutto · ${Math.round(ITEMS[k].p*cnt(k)*m)}</button></div>`}).join(''):'<p class="muted">Non hai niente da vendere.</p>'}
 if(D.sp==='tickets'){b+=S.tk.map((t,i)=>`<div class="row">${ic(t.it,'big')}<div><b>TCK-${t.id} · ${t.title}</b><small>Consegna ${t.n} × ${ITEMS[t.it].n} (ne hai ${cnt(t.it)}) · ${t.bits} Bit e ${t.xp} XP</small></div><button class="btn sm" data-a="tk" data-v="${i}" ${cnt(t.it)>=t.n?'':'disabled'}>Chiudi</button><button class="btn sm alt" data-a="tkr" data-v="${i}" aria-label="Scarta ticket">↻</button></div>`).join('')+`<p class="muted">I ticket non finiscono mai. Proprio come nella vita reale.</p>`}
 if(D.sp==='server'){const bpm=Math.round(2*(1+.15*S.ver)*15*prodMult());b+=`<div class="row">${ic('bit','big')}<div><b>~${bpm} Bit al minuto</b><small>più 4 pacchetti di Dati al minuto, anche quando sei lontano</small></div></div>`}
 if(D.sp==='turret'){b+=`<div class="row">${ic('patch','big')}<div><b>Danno ${2+Math.floor(S.ver/2)+S.tool}</b><small>Raggio 5 caselle · funziona anche durante i blackout</small></div></div>`}
 if(D.sp==='sing'){const c=singCost();b+=`<div class="big">v${S.ver+1}.0</div><p class="center">Bonus attuali: produzione +${S.ver*6}%, resa +${S.ver*10}%, vendita +${S.ver*10}%, Server +${S.ver*15}%.</p><div class="row"><div><b>Prossima release: v${S.ver+2}.0</b><div class="ins" style="margin-top:4px">${chips(c)}</div></div><button class="btn" data-a="release" ${has(c)?'':'disabled'}>Rilascia</button></div><p class="muted">Ogni versione rende il mondo più ricco e i bug più agguerriti. Non c'è un'ultima versione.</p>`}
 b+='<div class="btns"><button class="btn sm alt" data-a="demolish">Smonta (rimborso completo)</button></div>';
 return head(D.n)+'<div class="pb">'+b+'</div>'}
function pLand(L){const c=landCost(L),B=BIOMES[L.b],boss=L.b==='X';const res=[...new Set(Object.keys(B.nodes).map(n=>NODES[n].dr[0][0]))];
 return head(boss?'Nucleo Corrotto':'Nuova isola')+`<div class="pb center"><div class="big" style="color:${boss?'#ff3864':INK}">${B.n}</div>${L.tier>0?`<p>Isola di livello ${L.tier+1}: risorse più ricche, bug più tosti.</p>`:''}${boss?'<p>Qui dentro si nasconde SEGFAULT. Entrare è gratis. Uscirne vivi, un po\' meno.</p>':`<p>Risorse: ${res.map(r=>ic(r)).join(' ')}</p>`}${L.npc?'<p class="muted">Qualcuno vive su quest\'isola…</p>':''}${L.term&&!S.frags.includes(L.k)?'<p class="muted">Un Terminale Antico emette un debole segnale.</p>':''}
 <div class="btns"><button class="btn" data-a="buy" data-v="${L.k}" ${S.bits>=c?'':'disabled'}>${boss?'Affronta SEGFAULT':'Acquista · '+c+' Bit'}</button></div>${S.bits<c?`<p class="muted">Ti mancano ${c-S.bits} Bit. Vendi risorse al Mercato!</p>`:''}</div>`}
function pMap(){let a=-2,b=2,c=-2,d=2;if(S.story)for(const L of OL.concat(G.markers)){a=Math.min(a,L.lx);b=Math.max(b,L.lx);c=Math.min(c,L.ly);d=Math.max(d,L.ly)}
 const px=Math.floor(P.x/LAND),py=Math.floor(P.y/LAND);let cells='';
 for(let y=c;y<=d;y++)for(let x=a;x<=b;x++){const L=getLand(x,y),me=px===x&&py===y;
  if(L.owned)cells+=`<button style="background:${BIOMES[L.b].m}" class="${me?'me':''}" data-a="noop" aria-label="${BIOMES[L.b].n}">${L.term?(S.frags.includes(L.k)?'✓':'◆'):''}${L.npc?'●':''}${L.b==='X'?'☠':''}</button>`;
  else if(G.markers.includes(L))cells+=`<button class="buy" data-a="mland" data-v="${L.k}">${L.b==='X'?'???':landCost(L)}</button>`;
  else cells+='<button class="un" data-a="noop" aria-label="Sconosciuta">?</button>'}
 return head('Mappa')+`<div class="pb"><div style="overflow-x:auto"><div class="mapg" style="grid-template-columns:repeat(${b-a+1},52px)">${cells}</div></div><div class="legend">${'VMSFC'.split('').map(k=>`<span><i style="background:${BIOMES[k].m}"></i>${BIOMES[k].n}</span>`).join('')}<span>◆ Terminale</span><span>● Abitante</span></div><p class="muted center">Isole possedute: ${S.owned.length}. Tocca una casella tratteggiata per acquistarla.</p></div>`}
function pPause(){return head('Menu')+`<div class="pb center"><div class="big">BITFORGE</div><p class="muted">Capitolo ${S.ch} · Livello ${S.lvl} · ${S.owned.length} isole${S.story?' · v'+(S.ver+1)+'.0':''}</p>
 <div class="btns"><button class="btn" data-a="close">Riprendi</button><button class="btn alt" data-a="music">Musica: ${SET.music?'sì':'no'}</button><button class="btn alt" data-a="sfxt">Effetti: ${SET.sfx?'sì':'no'}</button><button class="btn teal" data-a="savenow">Salva</button></div>
 <div class="row" style="margin-top:14px;text-align:left"><div><b>Comandi</b><small>${isTouch?'Trascina nella metà sinistra per muoverti · AZIONE per scavare e colpire · USA per interagire · puoi anche toccare edifici, persone e cartelli':'WASD o frecce per muoverti · tieni premuto il mouse o Spazio per scavare e colpire · E per usare · I zaino · B costruisci · M mappa · Esc menu'}</small></div></div>
 <p class="muted">La partita si salva da sola ogni 20 secondi in questo browser.</p>
 <div class="btns"><button class="btn sm red" data-a="reset">${UI.confirmReset?'Sicuro? Tocca di nuovo':'Ricomincia da zero'}</button><button class="btn sm alt" data-a="title">Torna al titolo</button></div></div>`}
function pShop(){const m=G.merchant;if(!m)return head('Mercante')+'<div class="pb"><p>Se n\'è andato.</p></div>';
 return head('Mercante di Licenze')+'<div class="pb"><p class="muted">«Roba di prima qualità, appena caduta da un camion di un datacenter.»</p>'+m.offers.map((o,i)=>`<div class="row">${ic(o.it,'big')}<div><b>${ITEMS[o.it].n} ×${o.n}</b><small>${ITEMS[o.it].d}</small></div><button class="btn sm" data-a="shop" data-v="${i}" ${!o.sold&&S.bits>=o.price?'':'disabled'}>${o.sold?'Venduto':o.price+' Bit'}</button></div>`).join('')+'</div>'}
function pDeath(){return head('Kernel Panic',true)+'<div class="pb center"><div class="big" style="color:#ff3864">KERNEL PANIC</div><p>Il processo è terminato in modo anomalo. ADA ha recuperato l\'ultimo backup.</p><p class="muted">Perdi il 10% dei Bit.</p><div class="btns"><button class="btn" data-a="respawn">Riavvia</button></div></div>'}
function startQuiz(id,rep){UI.quiz={id,rep,qs:shuffle(QUIZ).slice(0,3).map(([q,a])=>({q,o:shuffle(a.map((t,i)=>({t,ok:i===0})))})),i:0,ok:0,ans:null};openPanel('quiz')}
function pQuiz(){const Q=UI.quiz;if(Q.i>=3){const win=Q.ok===3;return head('Il Vecchio Hacker',true)+`<div class="pb center"><div class="big">${Q.ok}/3</div><p>${win?'Niente male, per un umano.':'Mmh. Ripassa e torna tra un po\'.'}</p><div class="btns"><button class="btn" data-a="qzend">${win?'Ritira il premio':'Chiudi'}</button></div></div>`}
 const q=Q.qs[Q.i];return head('Domanda '+(Q.i+1)+' di 3',true)+`<div class="pb qz"><p style="font-size:19px"><b>${q.q}</b></p>${q.o.map((o,i)=>`<button class="btn alt ${Q.ans!==null?(o.ok?'ok':i===Q.ans?'ko':''):''}" data-a="qz" data-v="${i}" ${Q.ans!==null?'disabled':''}>${o.t}</button>`).join('')}${Q.ans!==null?`<div class="btns"><button class="btn" data-a="qznext">${Q.i<2?'Avanti':'Risultato'}</button></div>`:''}</div>`}
function endQuiz(){const Q=UI.quiz,st=S.npc[Q.id];UI.panel=null;$('#panel').classList.add('hide');$('#veil').classList.add('hide');
 if(Q.ok===3){if(st.st!==2){st.st=2;say(NPCS[Q.id].done.map(t=>[Q.id,t]),()=>giveReward(NPCS[Q.id].q.rw))}else{const b=80+40*S.ver;say([[Q.id,'Bravo. Eccoti '+b+' Bit: compra qualcosa di carino.']],()=>giveReward({bits:b,xp:40}))}st.cd=time+120}
 else{st.cd=time+45;say([[Q.id,'Sbagliato. Torna tra un po\' e riprova.']])}}
const OPS={AND:(a,b)=>a&b,OR:(a,b)=>a|b,XOR:(a,b)=>a^b,NAND:(a,b)=>1-(a&b),NOR:(a,b)=>1-(a|b)};
function evalC(gates,v){const val={};v.forEach((x,i)=>val['i'+i]=x);gates.forEach((g,i)=>{val['g'+i]=OPS[g.op](val[g.a]^g.na,val[g.b]^g.nb)});return{val,out:val['g'+(gates.length-1)]}}
function genPuzzle(lvl){const n=[3,4,4,5][Math.min(lvl,3)],nots=lvl>=2;const topo=n===3?[['i0','i1'],['g0','i2']]:n===4?[['i0','i1'],['i2','i3'],['g0','g1']]:[['i0','i1'],['i2','i3'],['g0','g1'],['g2','i4']];
 for(let k=0;k<600;k++){const gates=topo.map(([a,b])=>({a,b,op:pick(Object.keys(OPS)),na:nots&&rnd()<.3?1:0,nb:nots&&rnd()<.3?1:0}));if(evalC(gates,Array(n).fill(0)).out)continue;let sol=0;
  for(let m=0;m<(1<<n);m++){const v=[];for(let i=0;i<n;i++)v.push((m>>i)&1);if(evalC(gates,v).out)sol++}if(sol>=1&&sol<=Math.max(1,(1<<n)/4))return{n,gates,inp:Array(n).fill(0)}}
 return{n:3,gates:[{a:'i0',b:'i1',op:'AND',na:0,nb:0},{a:'g0',b:'i2',op:'AND',na:0,nb:0}],inp:[0,0,0]}}
function openTerminal(t){if(S.frags.includes(t.k)){say([['sys','Terminale riparato. Il frammento è già al sicuro.']]);return}if(!UI.term||UI.term.k!==t.k)UI.term=Object.assign({k:t.k},genPuzzle(S.frags.length));openPanel('term')}
function pTerm(){const{n,gates,inp}=UI.term;const r=evalC(gates,inp),val=r.val;const pos={};for(let i=0;i<n;i++)pos['i'+i]={x:34,y:40+i*52,d:0};
 gates.forEach((g,i)=>{const A=pos[g.a],B=pos[g.b];const d=Math.max(A.d,B.d)+1;pos['g'+i]={x:40+d*100,y:(A.y+B.y)/2,d}});
 const last=pos['g'+(gates.length-1)],Wd=last.x+104,Hd=40+(n-1)*52+40,on='#5dff8a',off='#6e5a84';let s=`<svg viewBox="0 0 ${Wd} ${Hd}" role="img" aria-label="Circuito logico">`;
 const wire=(from,tx,ty,v)=>{const F=pos[from];const sx=from[0]==='i'?F.x+26:F.x+30;const mx=Math.round((sx+tx)/2);return`<path d="M${sx} ${F.y} H${mx} V${ty} H${tx}" fill="none" stroke="${v?on:off}" stroke-width="${v?4:3}" stroke-linecap="round" stroke-linejoin="round"/>`};
 gates.forEach((g,i)=>{const q=pos['g'+i];s+=wire(g.a,q.x-30,q.y-11,val[g.a])+wire(g.b,q.x-30,q.y+11,val[g.b])});
 s+=`<path d="M${last.x+30} ${last.y} H${last.x+54}" stroke="${r.out?on:off}" stroke-width="4"/>`;
 gates.forEach((g,i)=>{const q=pos['g'+i],v=val['g'+i];s+=`<rect x="${q.x-30}" y="${q.y-22}" width="60" height="44" rx="10" fill="#2b1d36" stroke="${v?on:'#9a86b0'}" stroke-width="3"/><text x="${q.x}" y="${q.y+5}" text-anchor="middle" font-family="Silkscreen,monospace" font-size="14" fill="#fff6e5">${g.op}</text>`;
  if(g.na)s+=`<circle cx="${q.x-35}" cy="${q.y-11}" r="5" fill="#1b1426" stroke="#ffb627" stroke-width="3"/>`;if(g.nb)s+=`<circle cx="${q.x-35}" cy="${q.y+11}" r="5" fill="#1b1426" stroke="#ffb627" stroke-width="3"/>`});
 for(let i=0;i<n;i++){const p=pos['i'+i],v=inp[i];s+=`<g data-a="sw" data-v="${i}"><rect x="${p.x-28}" y="${p.y-20}" width="56" height="40" rx="20" fill="${v?'#ffb627':'#4a3a5c'}" stroke="#fff6e5" stroke-width="2"/><circle cx="${v?p.x+10:p.x-10}" cy="${p.y}" r="13" fill="#fff6e5"/><text x="${v?p.x-11:p.x+11}" y="${p.y+5}" text-anchor="middle" font-family="Silkscreen,monospace" font-size="13" fill="${v?'#2b1d36':'#fff6e5'}">${'ABCDE'[i]}</text></g>`}
 s+=`<circle cx="${last.x+72}" cy="${last.y}" r="16" fill="${r.out?'#5dff8a':'#3a2a4a'}" stroke="#fff6e5" stroke-width="3"/>${r.out?`<circle cx="${last.x+72}" cy="${last.y}" r="25" fill="none" stroke="#5dff8a" stroke-opacity=".45" stroke-width="6"/>`:''}</svg>`;
 return head('Terminale Antico')+`<div class="pb term"><p>Accendi gli interruttori giusti per illuminare la lampada. Un cerchietto arancione su un ingresso è una porta NOT.</p>${s}<p class="center" style="margin-top:10px">${r.out?'<b style="color:#1c7a44">Uscita: 1. Circuito sbloccato!</b>':'Uscita: 0'}</p><div class="btns">${r.out?'<button class="btn" data-a="frag">Estrai il frammento</button>':''}<button class="btn sm alt" data-a="hint">Tabella delle porte</button></div>${UI.hint?'<p class="muted center">AND: 1 se entrambi sono 1 · OR: 1 se almeno uno è 1 · XOR: 1 se sono diversi · NAND: il contrario di AND · NOR: il contrario di OR</p>':''}</div>`}
function takeFrag(){const t=UI.term;if(!t||S.frags.includes(t.k)||!evalC(t.gates,t.inp).out)return;S.frags.push(t.k);UI.term=null;addItem('frammento',1);closePanel();sfx.lvl();confetti();shake(5);gainXP(60);banner('Frammento del Kernel',S.frags.length+' di 4 recuperati','teal',3.5);
 const L=['Il primo frammento! Sento qualcosa che si riallinea nella memoria.','Due su quattro. Il checksum comincia ad avere senso.','Tre frammenti. Manca poco, lo sento nei registri.','Quattro su quattro! Il Kernel è quasi integro.'];say([L[Math.min(S.frags.length-1,3)]]);save()}
function useItem(it){if(it==='caffe'){if(S.hp>=maxHp()){toastMsg('Sei già carico a mille');return}S.inv.caffe--;S.hp=Math.min(maxHp(),S.hp+2);sfx.ok();ftext(P.x*T,P.y*T-26,'+♥','#ff9aa8',1)}
 if(it==='espresso'){S.inv.espresso--;S.hp=maxHp();P.speed=30;sfx.lvl();ftext(P.x*T,P.y*T-26,'ESPRESSO!','#ffb627',1.2);burst(P.x*T,P.y*T-10,'#ffb627',14)}}
function act(a,v){const p=UI.panel;if(!p)return;if(a!=='noop')sfx.ui();switch(a){
 case'close':closePanel();break;case'noop':break;
 case'tab':UI.sel=null;p.tab=v;renderPanel(true);break;
 case'sel':UI.sel=v;renderPanel();break;
 case'use':useItem(v);renderPanel();break;
 case'tool':{const i=+v,t=TOOLS[i];if(S.tool===i-1&&has(t.i)&&S.ch>=t.ch){pay(t.i);S.tool=i;sfx.lvl();confetti();banner('Nuovo strumento',t.n+' · danno '+t.dmg,'gold',3);save()}renderPanel();break}
 case'skill':if(S.sp>0&&sk(v)<(S.story?5:3)){S.sp--;S.sk[v]=sk(v)+1;if(v==='fw')S.hp+=2;sfx.ok()}renderPanel();break;
 case'build':startBuild(v);break;
 case'q':{const[r,m]=v.split('|');const s=p.arg,RR=REC[r];let c=0;while(c<+m&&has(RR.i)&&s.q.length<30){pay(RR.i);s.q.push(r);c++}if(c)sfx.craft();renderPanel();break}
 case'qclear':{const s=p.arg;for(const r of s.q)for(const k in REC[r].i)S.inv[k]=(S.inv[k]||0)+REC[r].i[k];s.q=[];s.p=0;renderPanel();break}
 case'sell1':case'sellall':{const n=a==='sell1'?1:cnt(v);if(n>0){S.inv[v]-=n;const g=Math.round(ITEMS[v].p*n*(1+.1*S.ver));S.bits+=g;S.got.bit=(S.got.bit||0)+g;bumpBits();sfx.pick();toastItem('bit',g)}renderPanel();break}
 case'tk':{const i=+v,t=S.tk[i];if(t&&cnt(t.it)>=t.n){pay({[t.it]:t.n});S.tk.splice(i,1);S.bits+=t.bits;bumpBits();toastItem('bit',t.bits);gainXP(t.xp);sfx.buy();S.tkDone=(S.tkDone||0)+1;ensureTickets()}renderPanel();break}
 case'tkr':S.tk.splice(+v,1);ensureTickets();renderPanel();break;
 case'release':release();renderPanel();break;
 case'demolish':{const s=p.arg,D=STRUCT[s.t];for(const k in D.cost)addItem(k,D.cost[k],true);for(const r of s.q)for(const k in REC[r].i)S.inv[k]=(S.inv[k]||0)+REC[r].i[k];structs.splice(structs.indexOf(s),1);burst((s.x+1)*T,(s.y+1)*T,'#e6d6b8',20);closePanel();toastMsg('Smontato: '+D.n);save();break}
 case'buy':{const L=lands.get(v);closePanel();if(L)buyLand(L);break}
 case'mland':{const L=lands.get(v);if(L)openPanel('land',L);break}
 case'shop':{const o=G.merchant&&G.merchant.offers[+v];if(o&&!o.sold&&S.bits>=o.price){S.bits-=o.price;o.sold=1;addItem(o.it,o.n);bumpBits();sfx.buy()}renderPanel();break}
 case'music':SET.music=SET.music?0:1;saveSet();renderPanel();break;
 case'sfxt':SET.sfx=SET.sfx?0:1;saveSet();renderPanel();break;
 case'savenow':save();toastMsg('Partita salvata');break;
 case'reset':if(UI.confirmReset){UI.confirmReset=false;try{localStorage.removeItem(SAVEK)}catch(e){}UI.panel=null;$('#panel').classList.add('hide');$('#veil').classList.add('hide');startNew()}else{UI.confirmReset=true;renderPanel()}break;
 case'title':save();closePanel();toTitle();break;
 case'respawn':respawn();break;
 case'qz':{const Q=UI.quiz;if(Q.ans===null){Q.ans=+v;if(Q.qs[Q.i].o[+v].ok){Q.ok++;sfx.ok()}else sfx.no()}renderPanel();break}
 case'qznext':UI.quiz.i++;UI.quiz.ans=null;renderPanel();break;
 case'qzend':endQuiz();break;
 case'sw':{const t=UI.term;t.inp[+v]^=1;const o=evalC(t.gates,t.inp).out;renderPanel();if(o)sfx.ok();else sfx.blip();break}
 case'hint':UI.hint=!UI.hint;renderPanel();break;
 case'frag':takeFrag();break}}
function panelLive(){const p=UI.panel;if(!p)return;if(p.k==='struct'){const s=p.arg;if(UI.qlen!==s.q.length){UI.qlen=s.q.length;if(UI.qlen>=0)renderPanel()}const f=document.getElementById('qfill');if(f){const w=s.q.length?Math.min(100,100*s.p/REC[s.q[0]].t):0;f.style.width=w+'%'}}
 if(p.k==='shop'&&!G.merchant)closePanel()}

/* ================= TOAST / BANNER / HUD ================= */
const toastMap={};
function toastItem(it,n){if(G.state!=='play')return;const box=$('#toasts');const nm=it==='bit'?'Bit':ITEMS[it].n;const ex=toastMap[it];
 if(ex&&ex.el.isConnected&&!ex.el.classList.contains('out')){ex.n+=n;ex.el.querySelector('b').textContent='+'+ex.n+' '+nm;ex.el.classList.remove('pulse');void ex.el.offsetWidth;ex.el.classList.add('pulse');clearTimeout(ex.to);ex.to=setTimeout(()=>killToast(ex.el,it),1800);return}
 const el=document.createElement('div');el.className='toast';el.innerHTML=`<img src="${ICONURL[it]}" alt=""><b>+${n} ${nm}</b>`;box.appendChild(el);while(box.children.length>5)box.firstChild.remove();toastMap[it]={el,n,to:setTimeout(()=>killToast(el,it),1800)}}
function killToast(el,it){el.classList.add('out');setTimeout(()=>el.remove(),350);if(toastMap[it]&&toastMap[it].el===el)delete toastMap[it]}
function toastMsg(m){if(G.state!=='play')return;const el=document.createElement('div');el.className='toast msg';el.textContent=m;$('#toasts').appendChild(el);setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),350)},2300)}
function bumpBits(){const b=$('#bits');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}
function banner(t,s,c,dur,isEv){if(G.state!=='play'&&G.state!=='boot')return;const b=$('#banner');b.className='show '+(c||'');b.querySelector('b').textContent=t;b.querySelector('small').textContent=s||'';b.querySelector('i').style.display=isEv?'block':'none';G.banT=dur||3;G.banEv=!!isEv;G.banOn=true}
function hideBanner(){$('#banner').classList.remove('show');G.banOn=false}
function bannerTick(dt){if(!G.banOn||G.banEv)return;G.banT-=dt;if(G.banT<=0){if(ev){const E=EVS[ev.id];banner(E.n,E.d,E.c,ev.t,true)}else hideBanner()}}
const HC={};
function hudTick(){const mh=maxHp(),hk=S.hp+'/'+mh;if(HC.h!==hk){HC.h=hk;let h='';for(let i=0;i<mh/2;i++){const v=S.hp-i*2;h+=`<img src="${HEART[v>=2?'f':v===1?'h':'e']}" alt="">`}$('#hearts').innerHTML=h}
 const lv='LV '+S.lvl;if(HC.lv!==lv){HC.lv=lv;$('#lv').textContent=lv}const xw=Math.round(100*S.xp/xpNeed(S.lvl));if(HC.xw!==xw){HC.xw=xw;$('#xpf').style.width=xw+'%'}
 if(HC.b!==S.bits){HC.b=S.bits;$('#bitN').textContent=S.bits.toLocaleString('it-IT')}
 if(HC.sp!==S.sp){HC.sp=S.sp;$('#spDot').textContent=S.sp;$('#spDot').classList.toggle('hide',!S.sp)}
 if(isTouch){const it=!DLG.q&&!UI.panel?nearestInter(1.7):null;const lb=it?(it.k==='n'?'Parla':it.k==='t'?'Apri':it.k==='m'?'Compra':'Usa'):'';if(HC.bb!==lb){HC.bb=lb;$('#bB').textContent=lb;$('#bB').classList.toggle('hide',!lb)}}}
function questTick(){const c=CHAP[S.ch];if(!c)return;let h;
 if(c.inf){const hs=structs.some(s=>s.t==='singolarita');h=`<h4>∞ WHILE(TRUE) · v${S.ver+1}.0</h4>`+(hs?`<div class="o ${has(singCost())?'done':''}"><span>Rilascia la v${S.ver+2}.0</span><b>${has(singCost())?'pronto!':'…'}</b></div>`:'<div class="o"><span>Costruisci il Nucleo di Singolarità</span></div>')+`<div class="o"><span>Isole esplorate</span><b>${S.owned.length}</b></div>`}
 else h=`<h4>CAP. ${S.ch} · ${c.n.toUpperCase()}</h4>`+c.o.map(o=>{const v=Math.min(o[1]()||0,o[2]);return`<div class="o ${v>=o[2]?'done':''}"><span>${o[0]}</span><b>${v>=o[2]?'✓':v+'/'+o[2]}</b></div>`}).join('');
 const side=[];for(const id in S.npc){const st=S.npc[id];if(st.st===1&&NPCS[id].q.type!=='quiz')side.push(NPCS[id].n.split(' ')[0]+':'+questProg(id).replace(/[()]/g,''))}
 if(side.length)h+=`<div class="side">${side.slice(0,2).map(s=>'◇ '+s).join('<br>')}</div>`;
 if(h!==HC.q){HC.q=h;$('#quest').innerHTML=h}}
function npcTick(dt){const st=S.npc.po;if(st&&st.st===1&&!st.failed&&st.t!=null){st.t-=dt;if(st.t<=0){st.failed=1;toastMsg('Tempo scaduto per Davide!')}}
 for(const n of npcs){n.bob+=dt;if(Math.hypot(n.x-P.x,n.y-P.y)<4)n.dir=Math.abs(P.x-n.x)>Math.abs(P.y-n.y)?(P.x<n.x?2:3):(P.y<n.y?1:0)}if(G.merchant)G.merchant.bob+=dt}

/* ================= DIALOG ================= */
const DLG={q:null,i:0,c:0,cb:null};
const WHO={ada:'ADA',seg:'SEGFAULT',sys:'Sistema'};
function say(lines,cb){if(UI.panel&&UI.panel.k!=='death'){UI.panel=null;$('#panel').classList.add('hide');$('#veil').classList.add('hide')}DLG.q=lines.map(l=>typeof l==='string'?['ada',l]:l);DLG.i=0;DLG.c=0;DLG.cb=cb||null;mouse.down=false;btnA=false;$('#dialog').classList.remove('hide');dlgHead()}
function dlgHead(){const w=DLG.q[DLG.i][0];$('#dName').textContent=WHO[w]||NPCS[w].n;$('#dText').textContent='';drawPortrait(w)}
function dlgTick(dt){if(!DLG.q)return;const t=DLG.q[DLG.i][1];if(DLG.c<t.length){const pr=DLG.c|0;DLG.c=Math.min(t.length,DLG.c+dt*60);if((DLG.c|0)!==pr&&(DLG.c|0)%3===0)sfx.blip();$('#dText').textContent=t.slice(0,DLG.c|0)}}
function dlgNext(){if(!DLG.q)return;const t=DLG.q[DLG.i][1];if(DLG.c<t.length){DLG.c=t.length;$('#dText').textContent=t;return}DLG.i++;if(DLG.i>=DLG.q.length){const cb=DLG.cb;DLG.q=null;$('#dialog').classList.add('hide');if(cb)cb();return}DLG.c=0;dlgHead()}
function drawPortrait(w){const g=$('#dPort').getContext('2d');g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle=w==='seg'?'#3a1630':w==='duck'?'#23c4b4':'#3a2a4a';g.fillRect(0,0,32,32);
 if(w==='ada'){g.setTransform(2,0,0,2,0,0);drawAdaAt(g,8,25,0,false)}else if(w==='seg')g.drawImage(ESPR.boss,-5,1,42,42);else if(w==='sys')g.drawImage(ICON.t2,4,4,24,24);
 else if(w==='duck'){g.setTransform(2,0,0,2,0,0);drawDuck(g,6,19,0)}else{const N=NPCS[w];g.setTransform(2,0,0,2,0,0);drawChar(g,8,25,N.pal,0,0,false,N.o)}g.setTransform(1,0,0,1,0,0)}

/* ================= INPUT ================= */
addEventListener('keydown',e=>{const once=['KeyE','KeyI','KeyB','KeyM','Escape','Tab','Enter'];if(e.repeat&&once.includes(e.code))return;keys[e.code]=true;auInit();if(G.state!=='play')return;
 if(['Space','Tab','ArrowUp','ArrowDown'].includes(e.code)&&!UI.panel)e.preventDefault();
 if(DLG.q){if(['Space','Enter','KeyE'].includes(e.code)){e.preventDefault();dlgNext()}return}
 if(e.code==='Escape'){if(UI.panel)closePanel();else if(build.on)cancelBuild();else openPanel('pause');return}
 if(UI.panel){if((e.code==='KeyI'||e.code==='Tab')&&UI.panel.k==='zaino'||e.code==='KeyB'&&UI.panel.k==='build'||e.code==='KeyM'&&UI.panel.k==='map'){e.preventDefault();closePanel()}return}
 if(build.on&&(e.code==='Enter'||e.code==='KeyE')){placeBuild();return}
 if(e.code==='KeyE'||e.code==='Enter'){const i=nearestInter(1.8);if(i)interact(i)}
 if(e.code==='KeyI'||e.code==='Tab'){e.preventDefault();openPanel('zaino')}
 if(e.code==='KeyB'){if(build.on)cancelBuild();else openPanel('build')}
 if(e.code==='KeyM')openPanel('map')});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;btnA=false;mouse.down=false;joy.id=null});
function tapInteractive(wx,wy){for(const i of interactables()){if(i.k==='s'){const s=i.o;if(wx>=s.x&&wx<=s.x+2&&wy>=s.y-.7&&wy<=s.y+2)return true}else if(Math.hypot(i.x-wx,i.y-.5-wy)<.9)return true}
 if(!isGround(Math.floor(wx),Math.floor(wy))){const L=getLand(Math.floor(wx/LAND),Math.floor(wy/LAND));if(G.markers.includes(L))return true}return false}
const touches=new Map();
cv.addEventListener('pointerdown',e=>{auInit();if(G.state!=='play')return;e.preventDefault();
 if(e.pointerType==='mouse'){mouse.x=e.clientX;mouse.y=e.clientY;mouse.on=true;if(DLG.q){dlgNext();return}const w=s2w(e.clientX,e.clientY);if(e.button!==0||build.on||tapInteractive(w.x,w.y)){worldTap(w.x,w.y);return}mouse.down=true;return}
 if(DLG.q){dlgNext();return}
 if(joy.id===null&&e.clientX<innerWidth*.5&&!build.on){joy.id=e.pointerId;joy.sx=joy.x=e.clientX;joy.sy=joy.y=e.clientY;joy.t=time;joy.moved=0}else touches.set(e.pointerId,{x:e.clientX,y:e.clientY,t:time});
 try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mouse.x=e.clientX;mouse.y=e.clientY;mouse.on=true;return}if(e.pointerId===joy.id){joy.x=e.clientX;joy.y=e.clientY;joy.moved=Math.max(joy.moved,Math.hypot(joy.x-joy.sx,joy.y-joy.sy))}});
cv.addEventListener('pointerup',e=>{if(e.pointerType==='mouse'){mouse.down=false;return}if(e.pointerId===joy.id){if(joy.moved<12&&time-joy.t<.35){const w=s2w(e.clientX,e.clientY);worldTap(w.x,w.y)}joy.id=null;return}
 const t=touches.get(e.pointerId);if(t){touches.delete(e.pointerId);if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<18&&time-t.t<.5){const w=s2w(e.clientX,e.clientY);worldTap(w.x,w.y)}}});
cv.addEventListener('pointercancel',e=>{if(e.pointerId===joy.id)joy.id=null;touches.delete(e.pointerId);if(e.pointerType==='mouse')mouse.down=false});
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){mouse.on=false;mouse.down=false}});
cv.addEventListener('contextmenu',e=>e.preventDefault());
const bA=$('#bA');
bA.addEventListener('pointerdown',e=>{e.preventDefault();auInit();if(DLG.q){dlgNext();return}btnA=true;bA.classList.add('on');if(!canAct()){const i=nearestInter(1.8);if(i){btnA=false;bA.classList.remove('on');interact(i)}}});
for(const ev2 of['pointerup','pointercancel','pointerleave'])bA.addEventListener(ev2,()=>{btnA=false;bA.classList.remove('on')});
$('#bB').addEventListener('click',()=>{auInit();if(DLG.q){dlgNext();return}const i=nearestInter(1.8);if(i)interact(i)});
$('#bZaino').onclick=()=>{auInit();if(!DLG.q)openPanel('zaino')};
$('#bBuild').onclick=()=>{auInit();if(build.on)cancelBuild();else if(!DLG.q)openPanel('build')};
$('#bMap').onclick=()=>{auInit();if(!DLG.q)openPanel('map')};
$('#bPause').onclick=()=>{auInit();if(!DLG.q)openPanel('pause')};
$('#bbOk').onclick=()=>placeBuild();$('#bbNo').onclick=()=>cancelBuild();
$('#quest').onclick=()=>$('#quest').classList.toggle('min');
$('#veil').onclick=()=>{if(UI.panel&&UI.panel.k!=='death'&&UI.panel.k!=='quiz')closePanel()};
$('#dialog').onclick=()=>{auInit();dlgNext()};
$('#panel').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;act(b.dataset.a,b.dataset.v)});

/* ================= LOOP ================= */
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=Math.floor(innerWidth*DPR);H=Math.floor(innerHeight*DPR);cv.width=W;cv.height=H;const land=innerWidth>innerHeight;const nar=innerWidth<700;const tw=isTouch?(land?16:10):(nar?10:24),th=isTouch?(land?10:18):(nar?18:15);G.rot=isTouch&&!land;$('#rotate').classList.toggle('on',G.rot);if(G.rot){save();mouse.down=false;btnA=false;joy.id=null}
 Z=Math.max(1,Math.round(Math.min(W/(T*tw),H/(T*th))));lc.width=Math.ceil(W/4);lc.height=Math.ceil(H/4)}
addEventListener('resize',resize);addEventListener('orientationchange',()=>setTimeout(resize,200));
function goLand(){if(!isTouch)return;try{const d=document.documentElement;const p=d.requestFullscreen?d.requestFullscreen():null;if(p&&p.then)p.then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{})}catch(e){}}
let last=performance.now();
function frame(now){let dt=clamp((now-last)/1000,0,.05);last=now;if(G.slow>0){G.slow-=dt;dt*=.35}time+=dt;try{update(dt);render()}catch(err){console.error(err)}requestAnimationFrame(frame)}
function partsTick(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;if(p.l<=0){parts.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=Math.exp(-1.5*dt)}
 for(let i=ftexts.length-1;i>=0;i--){const f=ftexts[i];f.l-=dt*.9;f.y-=26*dt;if(f.l<=0)ftexts.splice(i,1)}}
function update(dt){G.shake*=Math.exp(-10*dt);if(G.shake<.1)G.shake=0;G.sx=(rnd()-.5)*G.shake;G.sy=(rnd()-.5)*G.shake;G.hurt=Math.max(0,G.hurt-dt);
 for(const L of OL)if(L.rise<1)L.rise=Math.min(1,L.rise+dt*1.1);
 for(const n of nodes){if(n.pop<1)n.pop=Math.min(1,n.pop+dt*3);if(n.hitT>0)n.hitT-=dt}
 partsTick(dt);if(AU.ctx&&G.state!=='boot')musicTick(!!G.boss,G.state==='play'?nightAmt():0);
 if(G.state==='title'){const a=time*.1;cam.x=6*T+Math.cos(a)*110;cam.y=6*T+Math.sin(a)*70;for(const e of enemies)e.ph+=dt*8;for(const n of npcs)n.bob+=dt;for(const s of structs){s.anim+=dt;if(STRUCT[s.t].rec&&rnd()<dt*5)emitFx(s);if(s.t==='fornace')s.q=['wafer']}return}
 if(G.state!=='play'||G.rot)return;
 dlgTick(dt);const frozen=!!DLG.q||G.dead,menu=!!UI.panel;
 if(!frozen&&!menu)S.time=(S.time+dt/240)%1;
 if(!frozen){structTick(dt);dropsTick(dt);nodeSpawnTick(dt);fxTick(dt);if(!menu){updatePlayer(dt);enemyTick(dt);enemySpawnTick(dt);evTick(dt);projTick(dt);npcTick(dt)}}
 if(S.story&&G.wall>0)G.wall=Math.max(0,G.wall-dt/3);
 const tx=P.x-Math.cos(P.face)*1.1,ty=P.y-Math.sin(P.face)*.6-.2,k=1-Math.exp(-3*dt);ADA.x+=(tx-ADA.x)*k;ADA.y+=(ty-ADA.y)*k;if(rnd()<dt*3)part(ADA.x*T,ADA.y*T-10,(rnd()-.5)*8,6,.5,'#9ff8ff',1,0);
 const ck=1-Math.exp(-7*dt);cam.x+=(P.x*T-cam.x)*ck;cam.y+=(P.y*T-6-cam.y)*ck;
 autoGhost();bannerTick(dt);
 G.saveT-=dt;if(G.saveT<=0){G.saveT=20;save()}
 G.storyT-=dt;if(G.storyT<=0){G.storyT=.3;storyTick();questTick()}
 hudTick();panelLive()}
function showHud(){$('#hud').classList.remove('hide');$('#ctl').classList.toggle('hide',!isTouch);for(const k in HC)delete HC[k]}
function startNew(){newGame();G.demo=false;$('#title').classList.add('hide');$('#hud').classList.add('hide');G.state='boot';const b=$('#boot');b.classList.remove('hide');
 const lines=['BITFORGE BIOS v0.9.1 · Arcipelago Von Neumann','Verifica memoria ......... 640K OK (dovrebbero bastare)','Rilevamento isole ........ 1 di 25','Caricamento kernel ....... ██████░░░░ 61%','!! SEGMENTATION FAULT (core dumped)','!! Il Kernel del mondo si è frammentato.','Avvio processo di emergenza: ada.exe','> _'];
 let li=0,ci=0,html='';b.innerHTML='<span class="skip">tocca per saltare</span><div id="bt"></div>';const bt=$('#bt');let done=false;
 const fin=()=>{if(done)return;done=true;clearInterval(iv);b.onclick=null;setTimeout(()=>{b.classList.add('hide');G.state='play';showHud();flash(.9);sfx.boom();G.storyT=1;save()},300)};
 const iv=setInterval(()=>{if(li>=lines.length){clearInterval(iv);setTimeout(fin,900);return}const L=lines[li];ci+=2;const cls=L.startsWith('!!')?'err':'';bt.innerHTML=html+`<span class="${cls}">${L.slice(0,ci)}</span>`;if(ci%4===0)sfx.blip();if(ci>=L.length){html+=`<span class="${cls}">${L}</span>\n`;li++;ci=0;if(L.startsWith('!!'))sfx.hurt()}},22);
 b.onclick=fin}
function toTitle(){G.state='title';$('#hud').classList.add('hide');$('#dialog').classList.add('hide');DLG.q=null;demoWorld();$('#title').classList.remove('hide');$('#tCont').classList.toggle('hide',!hasSave());$('#tNew').textContent='Nuova partita';UI.newConfirm=0}
buildIcons();buildNodeSprites();buildEnemySprites();
$('#bitIco').src=ICONURL.bit;$('#bZaino img').src=ICONURL.zaino;$('#bBuild img').src=ICONURL.build;$('#bMap img').src=ICONURL.map;$('#bPause img').src=ICONURL.menu;
$('#tHelp').textContent=isTouch?'Joystick nella metà sinistra · AZIONE per scavare e combattere · tocca edifici e persone per interagire':'WASD per muoverti · tieni premuto il mouse per scavare · E per interagire';
$('#tNew').onclick=()=>{auInit();goLand();if(hasSave()&&!UI.newConfirm){UI.newConfirm=1;$('#tNew').textContent='Sovrascrivo il salvataggio?';return}try{localStorage.removeItem(SAVEK)}catch(e){}startNew()};
$('#tCont').onclick=()=>{auInit();goLand();if(load()){for(const id in S.npc)S.npc[id].cd=0;G.demo=false;$('#title').classList.add('hide');G.state='play';showHud();G.storyT=1}};
resize();makeStructIcons();toTitle();requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
}
</script>
</body>
</html>
