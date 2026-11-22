/* ================= DATA ================= */
const ITEMS={
 silicio:{n:'Silicio',p:1,d:'Cristalli raffinati. La base di ogni circuito.',c:'#cbb8ff'},
 rame:{n:'Rame',p:1,d:'Conduce elettricità e speranze.',c:'#e8803a'},
 fibra:{n:'Fibra Ottica',p:1,d:'Fibra grezza: la luce viaggia qui dentro.',c:'#5ef0ff'},
 caffe:{n:'Chicchi di Caffè',p:2,d:'Bevili per recuperare un cuore.',c:'#8a4b2a',use:'Bevi'},
 oro:{n:'Oro',p:6,d:'Per contatti che non si ossidano mai.',c:'#ffd23f'},
 litio:{n:'Litio',p:4,d:'Leggero e reattivo. Diventa batterie.',c:'#ff9ec7'},
 dati:{n:'Dati',p:3,d:'Pacchetti di informazione pura.',c:'#5dff8a'},
 patch:{n:'Patch',p:3,d:'Ciò che resta di un bug sconfitto.',c:'#5aa9ff'},
 wafer:{n:'Wafer',p:5,d:'Disco di silicio pronto per la litografia.',c:'#dde1ee'},
 filo:{n:'Filo di Rame',p:4,d:'Filo conduttore. Non basta mai.',c:'#e8803a'},
 espresso:{n:'Espresso',p:8,d:'Cura completa e +35% di velocità per 30 secondi.',c:'#8a4b2a',use:'Bevi'},
 transistor:{n:'Transistor',p:15,d:'Un interruttore microscopico. Miliardi fanno un pensiero.',c:'#8c8ca0'},
 chip:{n:'Chip',p:50,d:'Circuito integrato: ormai si ragiona.',c:'#5ef0ff'},
 cpu:{n:'CPU',p:160,d:'Il cuore pulsante del Kernel.',c:'#5dff8a'},
 batteria:{n:'Batteria',p:40,d:'Energia portatile al litio.',c:'#5dff8a'},
 cavo:{n:'Cavo di Rete',p:22,d:'RJ45 crimpato a mano, con amore.',c:'#2f6fe0'},
 ia:{n:'Modulo IA',p:420,d:'Un chip che impara. ADA lo guarda con affetto.',c:'#ff6ad5'},
 frammento:{n:'Frammento del Kernel',p:0,d:'Un pezzo del Kernel originale del mondo.',c:'#5ef0ff',key:1}
};
const INV_ORDER=Object.keys(ITEMS);
const NODES={
 quarzo:{hp:3,dr:[['silicio',1,2]],xp:2,r:.38,c:'#cbb8ff'},
 rame:{hp:4,dr:[['rame',1,2]],xp:2,r:.42,c:'#e8803a'},
 oro:{hp:8,dr:[['oro',1,2],['rame',0,1]],xp:6,r:.44,c:'#ffd23f'},
 albero:{hp:4,dr:[['fibra',2,3]],xp:2,r:.3,c:'#56d6e6',sway:1},
 litio:{hp:6,dr:[['litio',1,2]],xp:4,r:.36,c:'#ff9ec7'},
 caffe:{hp:2,dr:[['caffe',1,2]],xp:1,r:.36,c:'#4fae3c',sway:1},
 fiore:{hp:3,dr:[['dati',1,2]],xp:3,r:.3,c:'#5dff8a',sway:1},
 rovina:{hp:12,dr:[['dati',3,4],['bit',5,10]],xp:10,r:.5,c:'#5ef0ff'},
 cache:{hp:16,dr:[['oro',2,4],['litio',2,4],['bit',20,30]],xp:20,r:.56,c:'#ffd23f'}
};
const EN={
 bug:{n:'Bug',hp:3,sp:1.7,dmg:1,xp:3,r:.34},
 glitch:{n:'Glitch',hp:5,sp:1.3,dmg:1,xp:5,r:.34},
 virus:{n:'Virus',hp:8,sp:2.2,dmg:2,xp:8,r:.38},
 critico:{n:'Bug Critico',hp:45,sp:1.4,dmg:2,xp:70,r:.75},
 segfault:{n:'SEGFAULT',hp:340,sp:1.1,dmg:2,xp:600,r:1.15}
};
const BIOMES={
 V:{n:'Valle del Silicio',g:['#82d44f','#7ecf4b'],d:'#4e9a2c',tr:'#5fae36',cl:['#a0703a','#74502a'],nodes:{quarzo:3,rame:1.5,albero:3,caffe:1.3},m:'#7bd14b'},
 M:{n:'Miniere di Rame',g:['#dcaa72','#d8a56d'],d:'#a8693b',tr:'#c98a4a',cl:['#7c4a2a','#5a3420'],nodes:{rame:4,oro:1.2,quarzo:1},m:'#d9a066'},
 S:{n:'Saline di Litio',g:['#eef4f6','#e9f1f4'],d:'#a9c4d0',tr:'#c8dbe4',cl:['#9aaab8','#728394'],nodes:{litio:3,quarzo:2.2},m:'#e9f1f4'},
 F:{n:'Foresta di Fibra',g:['#46a07f','#439c7b'],d:'#256b52',tr:'#338a6a',cl:['#5b4a3a','#3f3226'],nodes:{albero:4,caffe:1.2,fiore:1.6},m:'#3f9a7a'},
 C:{n:'Rovine del Cloud',g:['#cdbbf3','#c9b6f1'],d:'#8f78c9',tr:'#b29ee6',cl:['#8a7bb0','#62568a'],nodes:{fiore:3,rovina:1,quarzo:1},m:'#c9b6f2'},
 X:{n:'Nucleo Corrotto',g:['#3a2232','#352030'],d:'#ff3864',tr:'#5a1d3e',cl:['#2a1622','#1a0d15'],nodes:{},m:'#3a2232'}
};
const MAP=['XCCSS','FVMVS','FMVVM','FVMSS','CCFMM'];
const NPC_AT={'1,0':'stagista','-1,0':'sysadmin','0,-1':'po','0,1':'hacker','-1,-2':'dba','1,-1':'duck'};
const TERM_AT=['0,-2','2,1','-2,0','2,2'];
const STRUCT={
 fornace:{n:'Fornace',d:'Fonde il silicio in wafer e il rame in filo.',cost:{silicio:8,rame:6},ch:1,rec:['wafer','filo'],light:'#ff9a3d'},
 mercato:{n:'Mercato',d:'Vendi le risorse in cambio di Bit.',cost:{fibra:6,silicio:6},ch:1,sp:'sell',light:'#ffd23f'},
 macchina:{n:'Macchina del Caffè',d:'Trasforma i chicchi in espresso: il vero carburante degli ingegneri.',cost:{rame:10,filo:2},ch:2,rec:['espresso'],light:'#ff9a3d'},
 fab:{n:'Fab di Silicio',d:'Litografia di transistor e chip.',cost:{wafer:4,filo:4,fibra:10},ch:2,rec:['transistor','chip'],light:'#5ef0ff'},
 officina:{n:'Officina',d:'Assembla CPU, batterie, cavi e moduli IA.',cost:{transistor:4,rame:15,fibra:10},ch:3,rec:['cpu','batteria','cavo','ia'],light:'#ffb627'},
 bacheca:{n:'Bacheca Ticket',d:'Ticket infiniti dai colleghi: consegna, chiudi, ripeti.',cost:{fibra:12,silicio:6},ch:3,sp:'tickets'},
 server:{n:'Server Rack',d:'Genera Bit e Dati anche mentre fai altro.',cost:{cpu:1,batteria:2,cavo:2},ch:4,sp:'server',light:'#5dff8a'},
 firewall:{n:'Torretta Firewall',d:'Spara pacchetti ai bug nel raggio di 5 caselle.',cost:{chip:1,patch:5,rame:10},ch:4,sp:'turret',light:'#ff5d73'},
 singolarita:{n:'Nucleo di Singolarità',d:'Rilascia nuove versioni del mondo. Per sempre.',cost:{cpu:2,ia:1,oro:10},ch:7,sp:'sing',light:'#c77dff'}
};
const REC={
 wafer:{i:{silicio:3},t:3,xp:2},filo:{i:{rame:2},t:2.5,xp:2},espresso:{i:{caffe:3},t:4,xp:1},
 transistor:{i:{wafer:1,filo:1},t:4,xp:4},chip:{i:{transistor:3,oro:1},t:8,xp:8},
 cpu:{i:{chip:2,filo:3},t:12,xp:15},batteria:{i:{litio:3,filo:1},t:6,xp:6},cavo:{i:{fibra:4,filo:1},t:5,xp:5},ia:{i:{cpu:1,chip:1,dati:6},t:20,xp:30}
};
const TOOLS=[
 {n:'Cacciavite',dmg:1,c:'#c9cfe0'},
 {n:'Saldatore',dmg:2,c:'#ff8a3d',i:{filo:5,rame:10},ch:1},
 {n:'Debugger',dmg:4,c:'#5ef0ff',i:{chip:2,filo:6},ch:3},
 {n:'Compilatore Laser',dmg:7,c:'#ff5d73',i:{cpu:1,litio:6,oro:4},ch:5},
 {n:'Martello Quantico',dmg:12,c:'#c77dff',i:{ia:2,oro:15,cpu:2},ch:7}
];
const SKILLS=[
 ['overclock','Overclock','Velocità di azione +20%'],['bigO','Big O','Danno +1'],
 ['gc','Garbage Collector','Raggio di raccolta +1'],['cache','Cache L1','+12% di drop doppio'],
 ['multi','Multithreading','Produzione +20%'],['fw','Firewall Personale','+1 cuore massimo'],
 ['agile','Sprint Agile','Velocità di movimento +10%'],['comp','Compilatore Ottimizzante','Costo isole -8%']
];
const NPCS={
 stagista:{n:'Marco lo Stagista',pal:{skin:'#f2c094',hair:'#e0a040',body:'#4fae3c',bodyD:'#2f7a2a',pants:'#3a3f66'},o:{cap:'#23c4b4'},
  q:{type:'give',it:'fibra',n:10,rw:{bits:60,xp:40}},
  intro:['Ciao! Sono Marco, lo stagista. Primo giorno e ho già perso tutti i cavi del laboratorio…','Mi porteresti 10 Fibre Ottiche? Prometto che stavolta le etichetto.'],
  wait:'Ancora niente fibra? Il mio tutor mi guarda male…',
  done:['Grazie!! Mi hai salvato lo stage. Tieni, sono i miei buoni pasto convertiti in Bit.'],
  after:['Ho scoperto che "sudo" non è un saluto giapponese.','Oggi ho fatto il mio primo commit! Era un README vuoto, ma conta.','Il mio tutor dice che i bug sono "feature non documentate".']},
 sysadmin:{n:'Giulia la Sysadmin',pal:{skin:'#d9a070',hair:'#2b1d36',body:'#3a3f66',bodyD:'#262a48',pants:'#2b2b3a'},o:{glasses:'#5ef0ff'},
  q:{type:'kill',n:8,rw:{bits:120,xp:60,items:{patch:4},unlock:'firewall'}},
  intro:['I bug escono dai log come formiche. Non dormo da tre deploy.','Eliminane 8 e ti insegno a costruire una Torretta Firewall. Affare fatto?'],
  wait:'Ancora bug nei log. Li sento strisciare.',
  done:['Uptime 99,999%. Ti devo un caffè. Anzi, il progetto della Torretta Firewall: ora è nel tuo menu Costruisci.'],
  after:['Ricorda: il backup che non hai testato non è un backup.','Se funziona, non toccarlo. Se non funziona, è il DNS.','Ho riavviato il server. Sì, ha risolto tutto. Come sempre.']},
 po:{n:'Davide il Product Owner',pal:{skin:'#f2c094',hair:'#7a4a2a',body:'#2f6fe0',bodyD:'#1e4aa8',pants:'#2b2b3a'},o:{},
  q:{type:'timed',it:'transistor',n:5,time:240,rw:{bits:240,xp:90}},
  intro:['Ho appena promesso al cliente 5 Transistor.','Entro… diciamo 4 minuti? È una stima agile. Il timer parte ora!'],
  wait:'Il cliente sta già chiedendo aggiornamenti. Tutto ok con i Transistor?',
  fail:'Il cliente ha cambiato idea due volte nel frattempo. Riproviamo? Il timer riparte!',
  done:['CONSEGNATO! Il cliente è felice. Per ora. Ecco il bonus, non dirlo all\'amministrazione.'],
  after:['Ho una piccola feature in mente. Piccolissima. Tipo riscrivere tutto.','Facciamo un rapido allineamento? Due ore, massimo tre.','La roadmap è chiara: tutto, entro ieri.']},
 hacker:{n:'Il Vecchio Hacker',pal:{skin:'#e0b48a',hair:'#d8d8e0',body:'#2b2b3a',bodyD:'#1a1a24',pants:'#3a2a4a'},o:{hood:1,glasses:'#5dff8a'},
  q:{type:'quiz',rw:{bits:150,xp:100,sp:1}},
  intro:['Psst. Ho scritto il mio primo programma su schede perforate.','Rispondi correttamente a 3 domande e ti regalo un punto abilità. Pronto?'],
  again:'Torna a sfidarmi? Bene. Tre domande, niente Google.',
  done:['Impressionante. Tieni un punto abilità: spendilo dallo Zaino.'],
  after:['Ai miei tempi la RAM si misurava in kilobyte. E ne avanzava.','Il codice migliore è quello che non scrivi.','Commenta il codice. Il te stesso del futuro ti odierà meno.']},
 dba:{n:'Sara la DBA',pal:{skin:'#c88a60',hair:'#5a1d3e',body:'#9b5de5',bodyD:'#6a3cb0',pants:'#2b2b3a'},o:{glasses:'#ffd23f'},
  q:{type:'give',it:'dati',n:12,rw:{bits:300,xp:120,items:{chip:2}}},
  intro:['Qualcuno ha fatto DROP TABLE sul cloud. Senza WHERE. Di venerdì.','Portami 12 pacchetti di Dati e ricostruisco gli indici.'],
  wait:'Il database è ancora a pezzi. Mi servono quei Dati.',
  done:['SELECT * FROM grazie; Ecco, ti ho anche recuperato due Chip dai backup.'],
  after:['Una query senza indice è come cercare un calzino in una lavatrice infinita.','Le transazioni sono come le promesse: o tutto o niente.','Normalizza i dati, normalizza la vita.']},
 duck:{n:'Paperella di Gomma',pal:{},o:{},q:{type:'duck',rw:{flag:'duck'}},
  intro:['Qua.','…Qua?'],
  done:['Qua! (Hai spiegato il tuo bug alla paperella e la soluzione è arrivata da sola. Colpi critici +10% per sempre.)'],
  after:['Qua. (Hai controllato che fosse acceso?)','Qua. (Funziona sulla mia macchina.)','Qua. (Hai provato a spegnere e riaccendere?)','Qua. (È sempre il DNS.)','Qua. (Non si fa deploy di venerdì.)','Qua. (Off-by-one. Fidati.)']}
};
const QUIZ=[
 ['Quanti bit ci sono in un byte?',['8','4','16','10']],
 ['Complessità della ricerca binaria su un array ordinato?',['O(log n)','O(n)','O(n log n)','O(1)']],
 ['Quale struttura dati è LIFO?',['Stack','Coda','Heap','Grafo']],
 ['Porta di default di HTTPS?',['443','80','22','8080']],
 ['0xFF in decimale vale…',['255','256','127','512']],
 ['In Kubernetes, la più piccola unità schedulabile è il…',['Pod','Nodo','Deployment','Namespace']],
 ['In Go, come si avvia una goroutine?',['go f()','async f()','spawn f()','thread f()']],
 ['Nel modello ACID, la "I" sta per…',['Isolamento','Integrità','Indicizzazione','Iterazione']],
 ['Cosa risolve il DNS?',['Nomi di dominio in indirizzi IP','Indirizzi IP in MAC','Pacchetti persi','Certificati TLS']],
 ['Il codice HTTP 404 significa…',['Risorsa non trovata','Errore del server','Non autorizzato','Redirect permanente']],
 ['Quale porta logica dà 1 solo se gli ingressi sono diversi?',['XOR','AND','NOR','NAND']],
 ['Cosa fa git rebase?',['Riapplica i commit su una nuova base','Cancella il repository','Crea un commit di merge','Scarica dal remoto']],
 ['2 elevato alla 10 vale…',['1024','1000','2048','512']],
 ['Chi è considerata la prima programmatrice della storia?',['Ada Lovelace','Grace Hopper','Margaret Hamilton','Hedy Lamarr']],
 ['Quale ordinamento è O(n log n) anche nel caso peggiore?',['Merge sort','Bubble sort','Quick sort','Insertion sort']],
 ['Cosa descrive un Dockerfile?',['Come costruire un\'immagine','La rete del cluster','La zona DNS','I driver della GPU']],
 ['Quale protocollo garantisce l\'ordine dei pacchetti?',['TCP','UDP','ICMP','ARP']],
 ['Quanti valori può rappresentare un intero senza segno a 8 bit?',['256','255','128','512']],
 ['Il codice HTTP 418 significa…',['I\'m a teapot','Too many requests','Gone','Payment required']],
 ['Quale comando Linux mostra i processi in tempo reale?',['top','ls','grep','chmod']],
 ['Cosa indica la notazione CIDR /24?',['Una maschera di 24 bit','24 host','24 sottoreti','La porta 24']],
 ['In una hash map, la ricerca media costa…',['O(1)','O(log n)','O(n)','O(n²)']]
];
const TK_TITLES=['Il cliente lo vuole per ieri','Richiesta urgente dal CTO','Fix in produzione','Feature "piccola piccola"','Migrazione del sistema legacy','Demo per gli investitori','Hotfix del venerdì sera','Refactoring improrogabile','Audit di sicurezza','Sprint review imminente'];
const EVS={
 pioggia:{n:'Pioggia di Pacchetti',d:'Raccogli i pacchetti che piovono dal cielo!',dur:22,w:3,c:'teal'},
 ddos:{n:'Attacco DDoS!',d:'Un\'ondata di bug ti circonda. Difenditi!',dur:45,w:2.4,minCh:3,c:''},
 blackout:{n:'Blackout',d:'Macchine ferme e luci spente. Resisti!',dur:24,w:1.4,c:'lil'},
 hackathon:{n:'Hackathon',d:'XP e produzione raddoppiate!',dur:50,w:2,c:'gold'},
 meteora:{n:'Meteora di Cache',d:'Qualcosa di prezioso è precipitato vicino a te!',dur:6,w:2,c:'gold'},
 mercante:{n:'Mercante di Licenze',d:'Un venditore ambulante è apparso qui vicino.',dur:80,w:2,c:'teal'},
 bitflip:{n:'Bit Flip Cosmico',d:'Un raggio cosmico ha invertito i colori: drop doppi!',dur:25,w:1.5,c:'lil'},
 critico:{n:'Deploy di Venerdì',d:'È comparso un Bug Critico! Eliminalo.',dur:90,w:1.6,minCh:3,c:''}
};
const PATCH_NOTES=['Corretti 3 bug, introdotti 5.','Migliorate le prestazioni del 0,3%.','Ora il mare è più bagnato.','Aggiunte isole. Tante isole.','Rimosso un punto e virgola di troppo.','I bug ora hanno più paura di te.','Aggiornate le dipendenze. Tutte. Pregate.','Il caffè ora è più forte.'];
const CHAP=[
 {n:'Boot',o:[['Raccogli Silicio',()=>S.got.silicio,5],['Raccogli Rame',()=>S.got.rame,5]]},
 {n:'Hello, World',o:[['Costruisci una Fornace',()=>S.built.fornace,1],['Produci Wafer',()=>S.made.wafer,3]]},
 {n:'Porte Logiche',o:[['Possiedi isole',()=>S.owned.length,2],['Costruisci un Fab',()=>S.built.fab,1],['Produci Transistor',()=>S.made.transistor,4]]},
 {n:'Compilare il Kernel',o:[['Produci Chip',()=>S.made.chip,2],['Costruisci un\'Officina',()=>S.built.officina,1],['Produci una CPU',()=>S.made.cpu,1]]},
 {n:'Il Protocollo',o:[['Elimina Bug',()=>S.kills,10],['Produci Cavi di Rete',()=>S.made.cavo,3],['Accendi un Server Rack',()=>S.built.server,1]]},
 {n:'Memoria Distribuita',o:[['Possiedi isole',()=>S.owned.length,9],['Frammenti del Kernel',()=>S.frags.length,4],['Produci un Modulo IA',()=>S.made.ia,1]]},
 {n:'Il Grande Segfault',o:[['Conquista il Nucleo Corrotto',()=>S.owned.includes('-2,-2')?1:0,1],['Sconfiggi SEGFAULT',()=>S.bossDead,1]]},
 {n:'while(true)',inf:1}
];
const HOLD=isTouch?'tieni premuto il tasto AZIONE':'tieni premuto il mouse (o Spazio)';
const CH_INTRO=[
 ['Bip! Ehi… mi senti? Ottimo, i driver audio funzionano.','Sono ADA, Assistente di Debug Avanzato. Tu sei l\'ultimo ingegnere rimasto sull\'Arcipelago Von Neumann.','Il Grande Segfault ha mandato in crash il mondo: il Kernel è in pezzi e le isole sono finite offline.','Lo ricompileremo da zero, un bit alla volta. Comincia dal Silicio e dal Rame: avvicinati a cristalli e rocce e '+HOLD+'.'],
 ['Il silicio grezzo non basta: va fuso in Wafer.','Apri Costruisci (il martello in alto) e piazza una Fornace, poi producine 3. Un Mercato ti farà guadagnare Bit vendendo le risorse.'],
 ['Con i Bit puoi riportare online le isole vicine: tocca i cartelli che galleggiano sull\'acqua.','Poi costruisci un Fab di Silicio e stampa 4 Transistor: le prime porte logiche del nuovo mondo.','Attenzione: ora che il sistema si risveglia, si risvegliano anche i Bug.'],
 ['Per un Chip servono Transistor e un pizzico d\'Oro: lo trovi nelle Miniere di Rame.','Poi un\'Officina per assemblare la prima CPU.','Dallo Zaino puoi creare strumenti migliori: con un Saldatore scavi il doppio e sudi la metà.'],
 ['Una CPU da sola è triste. Serve una rete.','Fabbrica 3 Cavi di Rete e accendi un Server Rack. E già che ci sei, elimina un po\' di quei Bug: 10 dovrebbero bastare per far tacere i log.'],
 ['Ora la parte difficile. I Frammenti del Kernel sono custoditi in 4 Terminali Antichi sulle isole lontane.','Ogni terminale è protetto da un circuito logico: accendi gli interruttori giusti per illuminare l\'uscita.','E per ragionare quanto me servirà un Modulo IA. Sì, sto chiedendo un fratellino.'],
 ['I frammenti si stanno ricomponendo… ma sento una presenza nell\'angolo a nord-ovest.','Il Nucleo Corrotto. Lì si nasconde lui: SEGFAULT, l\'errore che ha spezzato il mondo.','Compra quell\'isola quando sei pronto. Porta caffè. Tanto caffè.'],
 ['Il muro corrotto ai confini è crollato. Oltre ci sono isole infinite, mai compilate da nessuno.','Costruisci il Nucleo di Singolarità: ogni Versione che rilasci rende il mondo più ricco e veloce. Senza fine.']
];
const CH_END=[
 'Materie prime acquisite! Il tuo primo commit nel mondo reale.',
 'printf("Hello, World"); Il primo wafer della nuova era!',
 'Transistor operativi. AND, OR, NOT… il mondo ricomincia a ragionare.',
 'CPU online! Il Kernel ha di nuovo un cuore che batte a 3 GHz.',
 'Ping: 1 ms. La rete è viva, e i Server producono Bit mentre esplori.',
 'Quattro frammenti e un Modulo IA. Sento il Kernel che si ricompone…'
];
