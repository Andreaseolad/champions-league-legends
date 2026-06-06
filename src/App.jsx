import{useState,useRef,useEffect}from"react";

// ═══════════════ CSS ═══════════════
const CSS=`@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Rajdhani:wght@400;500;600;700&display=swap');
*{box-sizing:border-box;margin:0;padding:0}body{background:#050a1a;font-family:'Rajdhani',sans-serif;color:#d8e4f0}
.os{font-family:'Oswald',Impact,sans-serif}.raj{font-family:'Rajdhani',sans-serif}
@keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
@keyframes slideUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes glow{0%,100%{filter:drop-shadow(0 0 4px #c0a23caa)}50%{filter:drop-shadow(0 0 14px #c0a23c)}}
@keyframes pop{0%{transform:scale(.6) rotate(-10deg)}60%{transform:scale(1.1) rotate(3deg)}100%{transform:scale(1) rotate(0)}}
@keyframes roll{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes twinkle{0%,100%{opacity:.15}50%{opacity:.4}}
@keyframes kickIn{from{opacity:0;transform:translateX(-20px)}to{opacity:1;transform:translateX(0)}}
.fade-up{animation:fadeUp .4s ease-out both}.fade-in{animation:fadeIn .35s ease-out both}
.slide-in{animation:slideIn .3s ease-out both}.slide-up{animation:slideUp .35s ease-out both}
.d1{animation-delay:.04s}.d2{animation-delay:.1s}.d3{animation-delay:.16s}.d4{animation-delay:.22s}
.pcard{transition:all .2s}.pcard:hover{background:rgba(192,162,60,.12)!important;border-color:rgba(192,162,60,.5)!important;transform:translateX(5px)}
.fmtn-btn{transition:all .2s}.fmtn-btn:hover,.fmtn-btn.active{background:rgba(192,162,60,.15)!important;border-color:#c0a23c!important}
.btn-o{background:linear-gradient(135deg,#c0a23c,#9a7d2e);color:#050a1a;border:none;border-radius:6px;cursor:pointer;box-shadow:0 4px 18px rgba(192,162,60,.3);transition:all .2s;font-family:'Oswald',sans-serif;font-weight:700;letter-spacing:2px}
.btn-o:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(192,162,60,.4)}.btn-o:disabled{opacity:.4;cursor:not-allowed;transform:none}
.btn-g{background:transparent;color:rgba(200,220,240,.45);border:1px solid rgba(192,162,60,.2);border-radius:6px;cursor:pointer;transition:all .2s;font-family:'Oswald',sans-serif;font-weight:600;letter-spacing:1px}
.btn-g:hover{border-color:rgba(192,162,60,.5);color:#c0a23c}
.pes{background:linear-gradient(135deg,#0a1230,#0e1840,#081028);border:1px solid rgba(192,162,60,.12);border-radius:6px;position:relative;overflow:hidden}
.pes::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(255,255,255,.005) 2px,rgba(255,255,255,.005) 4px);pointer-events:none}
.starfield{background-image:radial-gradient(1px 1px at 10% 15%,rgba(192,162,60,.2),transparent),radial-gradient(1px 1px at 25% 45%,rgba(192,162,60,.15),transparent),radial-gradient(1.5px 1.5px at 50% 25%,rgba(192,162,60,.2),transparent),radial-gradient(1px 1px at 70% 65%,rgba(192,162,60,.12),transparent),radial-gradient(1px 1px at 85% 35%,rgba(192,162,60,.18),transparent),radial-gradient(1.5px 1.5px at 40% 80%,rgba(192,162,60,.15),transparent),radial-gradient(1px 1px at 60% 90%,rgba(192,162,60,.1),transparent),radial-gradient(1px 1px at 15% 70%,rgba(192,162,60,.12),transparent);background-size:200px 200px}
.kick-in{animation:kickIn .4s ease-out both}
`;

// ═══════════════ i18n ═══════════════
const T={
it:{title:'CHAMPIONS LEAGUE LEGENDS',sub:'COSTRUISCI \u00b7 GIOCA \u00b7 CONQUISTA',start:'INIZIA A GIOCARE',howTitle:'COME GIOCARE',how1:'\u{1F3B2} Tira il dado per ottenere un club europeo (3 rilanci per ruolo)',how2:'\u26BD Scegli un giocatore per ogni ruolo della formazione',how3:'\u{1F3C6} Affronta il torneo: gironi, quarti, semifinali e finale!',how4:'\u{1F3AF} In caso di pareggio, rigori calciati uno per uno!',chooseFmt:'SCEGLI IL MODULO',startDraft:'INIZIA IL DRAFT',role:'Ruolo',rerolls:'Rilanci',roll:'TIRA IL DADO',rolling:'LANCIO...',reroll:'RILANCIA',pick:'SCEGLI PER',noEligible:'NESSUN IDONEO',squadDone:'SQUADRA COMPLETATA',avgOvr:'Media OVR',yourSquad:'LA TUA ROSA',enterTourn:'INIZIA IL TORNEO',restart:'RICOMINCIA',groupStage:'FASE A GIRONI',group:'GIRONE',pts:'PTS',w:'V',d:'P',l:'S',gf:'GF',ga:'GS',qualified:'QUALIFICATO!',eliminated:'ELIMINATO',notQualified:'Non qualificato dal girone',groupMatch:'PARTITA DEL GIRONE',kickoff:'CALCIO D\'INIZIO',matchLive:'PARTITA IN CORSO...',halfTime:'Fine primo tempo',fullTime:'Fischio finale!',yourTeam:'IL TUO XI',vs:'VS',nextMatch:'PROSSIMA PARTITA',viewSummary:'VEDI RIEPILOGO',tryAgain:'RIPROVA',champion:'CAMPIONE D\'EUROPA!',liftTrophy:'ALZA LA COPPA!',yourJourney:'IL TUO CAMMINO',playAgain:'GIOCA ANCORA',qf:'Quarti di finale',sf:'Semifinale',final:'FINALE',penalties:'RIGORI',penWin:'Vittoria ai rigori!',penLoss:'Sconfitta ai rigori...',goal:'GOL!',saved:'PARATO!',penShootout:'CALCI DI RIGORE',cover1:'Costruisci la tua squadra dei sogni pescando da 20 grandi club europei.',cover2:'Affronta la Champions League: gironi, eliminazione diretta e rigori!',lang:'EN',r16:'Ottavi di finale'},
en:{title:'CHAMPIONS LEAGUE LEGENDS',sub:'BUILD \u00b7 PLAY \u00b7 CONQUER',start:'START PLAYING',howTitle:'HOW TO PLAY',how1:'\u{1F3B2} Roll the dice for a European club (3 re-rolls per position)',how2:'\u26BD Pick a player for each position in your formation',how3:'\u{1F3C6} Face the tournament: groups, quarters, semis and final!',how4:'\u{1F3AF} Draws go to penalties, shown kick by kick!',chooseFmt:'CHOOSE FORMATION',startDraft:'START DRAFT',role:'Position',rerolls:'Re-rolls',roll:'ROLL THE DICE',rolling:'ROLLING...',reroll:'RE-ROLL',pick:'PICK FOR',noEligible:'NO ELIGIBLE PLAYER',squadDone:'SQUAD COMPLETE',avgOvr:'Avg OVR',yourSquad:'YOUR SQUAD',enterTourn:'ENTER TOURNAMENT',restart:'RESTART',groupStage:'GROUP STAGE',group:'GROUP',pts:'PTS',w:'W',d:'D',l:'L',gf:'GF',ga:'GA',qualified:'QUALIFIED!',eliminated:'ELIMINATED',notQualified:'Did not qualify from group',groupMatch:'GROUP MATCH',kickoff:'KICK OFF',matchLive:'MATCH IN PROGRESS...',halfTime:'Half time',fullTime:'Full time!',yourTeam:'YOUR XI',vs:'VS',nextMatch:'NEXT MATCH',viewSummary:'VIEW SUMMARY',tryAgain:'TRY AGAIN',champion:'EUROPEAN CHAMPION!',liftTrophy:'LIFT THE TROPHY!',yourJourney:'YOUR JOURNEY',playAgain:'PLAY AGAIN',qf:'Quarter-finals',sf:'Semi-finals',final:'FINAL',penalties:'PENALTIES',penWin:'Won on penalties!',penLoss:'Lost on penalties...',goal:'GOAL!',saved:'SAVED!',penShootout:'PENALTY SHOOTOUT',cover1:'Build your dream XI from 20 legendary European clubs.',cover2:'Face the Champions League: groups, knockout rounds and penalties!',lang:'IT',r16:'Round of 16'}
};

// ═══════════════ POSITIONS & FORMATIONS ═══════════════
const PI={GK:'POR',CB:'DC',LB:'TS',RB:'TD',LWB:'CS',RWB:'CD',CDM:'MCC',CM:'CC',CAM:'TQ',LM:'CS',RM:'CD',LW:'AES',RW:'AED',ST:'AC'};
const CPT={GK:['GK'],CB:['CB'],LB:['LB','LWB','CB'],RB:['RB','RWB','CB'],LWB:['LWB','LB'],RWB:['RWB','RB'],CDM:['CDM','CM'],CM:['CM','CDM','CAM'],CAM:['CAM','CM','LW','RW'],LM:['LM','LW','CM'],RM:['RM','RW','CM'],LW:['LW','LM','CAM','ST'],RW:['RW','RM','CAM','ST'],ST:['ST','CF','CAM']};
const S=(id,pos,x,y)=>({id,pos,x,y});
const FM={'4-3-3':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('cm1','CM',68,52),S('cm2','CM',50,48),S('cm3','CM',32,52),S('rw','RW',80,24),S('st','ST',50,18),S('lw','LW',20,24)],'4-4-2':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('rm','RM',80,50),S('cm1','CM',62,50),S('cm2','CM',38,50),S('lm','LM',20,50),S('st1','ST',62,22),S('st2','ST',38,22)],'4-2-3-1':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('cdm1','CDM',62,58),S('cdm2','CDM',38,58),S('rw','RW',78,38),S('cam','CAM',50,35),S('lw','LW',22,38),S('st','ST',50,18)],'4-1-2-1-2':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('cdm','CDM',50,60),S('cm1','CM',68,48),S('cm2','CM',32,48),S('cam','CAM',50,35),S('st1','ST',62,20),S('st2','ST',38,20)],'4-3-2-1':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('cm1','CM',68,55),S('cm2','CM',50,53),S('cm3','CM',32,55),S('cam1','CAM',65,35),S('cam2','CAM',35,35),S('st','ST',50,18)],'3-5-2':[S('gk','GK',50,90),S('cb1','CB',70,74),S('cb2','CB',50,76),S('cb3','CB',30,74),S('rwb','RWB',85,52),S('cm1','CM',67,52),S('cm2','CM',50,48),S('cm3','CM',33,52),S('lwb','LWB',15,52),S('st1','ST',62,20),S('st2','ST',38,20)],'3-4-3':[S('gk','GK',50,90),S('cb1','CB',70,74),S('cb2','CB',50,76),S('cb3','CB',30,74),S('rm','RM',80,50),S('cm1','CM',62,52),S('cm2','CM',38,52),S('lm','LM',20,50),S('rw','RW',78,24),S('st','ST',50,18),S('lw','LW',22,24)],'5-3-2':[S('gk','GK',50,90),S('rwb','RWB',85,68),S('cb1','CB',67,74),S('cb2','CB',50,76),S('cb3','CB',33,74),S('lwb','LWB',15,68),S('cm1','CM',68,50),S('cm2','CM',50,48),S('cm3','CM',32,50),S('st1','ST',62,22),S('st2','ST',38,22)],'4-4-1-1':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('rm','RM',80,52),S('cm1','CM',62,52),S('cm2','CM',38,52),S('lm','LM',20,52),S('cam','CAM',50,34),S('st','ST',50,18)],'4-5-1':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('rm','RM',82,48),S('cm1','CM',65,50),S('cm2','CM',50,48),S('cm3','CM',35,50),S('lm','LM',18,48),S('st','ST',50,18)],'4-3-1-2':[S('gk','GK',50,90),S('rb','RB',80,72),S('cb1','CB',62,74),S('cb2','CB',38,74),S('lb','LB',20,72),S('cm1','CM',68,55),S('cm2','CM',50,53),S('cm3','CM',32,55),S('cam','CAM',50,35),S('st1','ST',62,20),S('st2','ST',38,20)],'3-4-1-2':[S('gk','GK',50,90),S('cb1','CB',70,74),S('cb2','CB',50,76),S('cb3','CB',30,74),S('rm','RM',80,52),S('cm1','CM',62,52),S('cm2','CM',38,52),S('lm','LM',20,52),S('cam','CAM',50,34),S('st1','ST',62,18),S('st2','ST',38,18)]};

// ═══════════════ CLUBS (DRAFT POOL) ═══════════════
const P=(n,ps,o,nt,i)=>({name:n,pos:ps,ovr:o,nat:nt,info:i});
const CLUBS=[
{id:'real',name:'Real Madrid',era:'1955-2022',city:'Madrid',c1:'#febe10',c2:'#1a1a1a',players:[P('I. Casillas',['GK'],90,'ES','5 CL titles'),P('S. Ramos',['CB'],90,'ES','CL final goals'),P('F. Hierro',['CB'],88,'ES','Historic captain'),P('Roberto Carlos',['LB'],91,'BR','Impossible free kick'),P('D. Carvajal',['RB'],85,'ES','Modern full-back'),P('L. Modric',['CM','CAM'],93,'HR','Ballon d\'Or 2018'),P('T. Kroos',['CM','CDM'],90,'DE','German metronome'),P('Z. Zidane',['CAM','CM'],95,'FR','Glasgow volley'),P('L. Figo',['RW','RM'],90,'PT','Golden betrayal'),P('Raul',['ST','CAM'],89,'ES','Eternal no.7'),P('A. Di Stefano',['ST','CAM'],96,'AR','Greatest Blanco'),P('CR7',['LW','ST'],96,'PT','451 goals, king'),P('K. Benzema',['ST'],91,'FR','Ballon d\'Or 2022'),P('F. Puskas',['ST'],94,'HU','Goal major')]},
{id:'barca',name:'Barcelona',era:'1992-2023',city:'Barcelona',c1:'#a50044',c2:'#004d98',players:[P('V. Valdes',['GK'],84,'ES','Tiki-taka keeper'),P('C. Puyol',['CB'],89,'ES','Brave captain'),P('G. Pique',['CB'],87,'ES','Born winner'),P('R. Koeman',['CB'],88,'NL','1992 final goal'),P('D. Alves',['RB'],88,'BR','Most decorated'),P('J. Alba',['LB'],86,'ES','Pure speed'),P('Xavi',['CM','CAM'],93,'ES','The brain'),P('A. Iniesta',['CM','CAM'],93,'ES','WC 2010 goal'),P('S. Busquets',['CDM'],88,'ES','Invisible pivot'),P('Ronaldinho',['CAM','LW'],93,'BR','Pure magic'),P('Neymar',['LW','ST'],90,'BR','Remontada hero'),P('L. Messi',['RW','ST','CAM'],99,'AR','The GOAT'),P('L. Suarez',['ST'],91,'UY','MSN trident'),P('S. Eto\'o',['ST'],88,'CM','Lethal speed'),P('Romario',['ST'],92,'BR','Ballon d\'Or 94')]},
{id:'bayern',name:'Bayern Munich',era:'1974-2020',city:'Munich',c1:'#dc052d',c2:'#ffffff',players:[P('O. Kahn',['GK'],91,'DE','Furious keeper'),P('M. Neuer',['GK'],92,'DE','Sweeper keeper'),P('F. Beckenbauer',['CB','CDM'],96,'DE','Der Kaiser'),P('P. Lahm',['RB','LB'],90,'DE','Silent captain'),P('D. Alaba',['LB','CB'],86,'AT','Austrian all-rounder'),P('L. Matthaus',['CM','CDM'],92,'DE','Ballon d\'Or 90'),P('B. Schweinsteiger',['CM','CDM'],88,'DE','WC warrior'),P('T. Muller',['CAM','RW','ST'],87,'DE','Raumdeuter'),P('A. Robben',['RW','LW'],89,'NL','Cut inside'),P('F. Ribery',['LW'],89,'FR','Robbery duo'),P('R. Lewandowski',['ST'],92,'PL','5 goals in 9 min'),P('G. Muller',['ST'],93,'DE','Bomber der Nation')]},
{id:'liverpool',name:'Liverpool',era:'1977-2022',city:'Liverpool',c1:'#c8102e',c2:'#ffffff',players:[P('R. Clemence',['GK'],86,'GB','70s-80s legend'),P('V. van Dijk',['CB'],91,'NL','Best defender 2019'),P('A. Hansen',['CB'],87,'GB','6 league titles'),P('T. Alexander-Arnold',['RB'],87,'GB','Assist machine'),P('A. Robertson',['LB'],85,'GB','Tireless runs'),P('S. Gerrard',['CM','CAM'],91,'GB','Istanbul night'),P('X. Alonso',['CM','CDM'],88,'ES','Gifted playmaker'),P('K. Dalglish',['ST','CAM'],90,'GB','King Kenny'),P('M. Salah',['RW','ST'],90,'EG','Egyptian King'),P('S. Mane',['LW','ST'],88,'SN','African speed'),P('F. Torres',['ST'],87,'ES','El Nino'),P('I. Rush',['ST'],87,'GB','Goal record')]},
{id:'manutd',name:'Man United',era:'1968-2013',city:'Manchester',c1:'#da291c',c2:'#ffffff',players:[P('P. Schmeichel',['GK'],90,'DK','Treble keeper'),P('R. Ferdinand',['CB'],89,'GB','Elegant defender'),P('N. Vidic',['CB'],87,'RS','Serbian wall'),P('D. Irwin',['LB'],85,'IE','Precise full-back'),P('R. Keane',['CDM','CM'],88,'IE','Gladiator captain'),P('P. Scholes',['CM','CAM'],89,'GB','Perfect pass'),P('D. Beckham',['RM','CM'],88,'GB','Divine right foot'),P('R. Giggs',['LW','LM'],88,'GB','21 year career'),P('E. Cantona',['ST','CAM'],89,'FR','Le King'),P('W. Rooney',['ST','CAM'],89,'GB','All-time scorer'),P('CR7',['LW','RW','ST'],96,'PT','Birth of a legend'),P('G. Best',['RW','ST'],92,'GB','Fifth Beatle')]},
{id:'ajax',name:'Ajax',era:'1971-1995',city:'Amsterdam',c1:'#d2122e',c2:'#ffffff',players:[P('E. Van der Sar',['GK'],87,'NL','Legendary keeper'),P('F. Rijkaard',['CDM','CB'],90,'NL','Total midfielder'),P('E. Davids',['CM','CDM'],86,'NL','The Pitbull'),P('F. de Jong',['CM','CDM'],87,'NL','New Dutch wave'),P('D. Bergkamp',['CAM','ST'],91,'NL','Iceman'),P('J. Cruyff',['ST','CAM','LW'],97,'NL','Total Football'),P('M. Van Basten',['ST'],97,'NL','Before Milan'),P('P. Kluivert',['ST'],86,'NL','Final goal at 18'),P('Z. Ibrahimovic',['ST'],90,'SE','Amsterdam first')]},
{id:'milan',name:'AC Milan',era:'1988-2007',city:'Milano',c1:'#9b0000',c2:'#1a1a1a',players:[P('Dida',['GK'],86,'BR','CL nights'),P('F. Baresi',['CB'],94,'IT','The Captain'),P('A. Nesta',['CB'],90,'IT','Elegant'),P('P. Maldini',['LB','CB'],95,'IT','The Greatest'),P('Cafu',['RB'],88,'BR','Best RB ever'),P('A. Pirlo',['CDM','CM'],91,'IT','Il Maestro'),P('C. Seedorf',['CM','CAM'],88,'NL','4 CL trophies'),P('R. Gattuso',['CDM','CM'],83,'IT','Ringhio'),P('Kaka',['CAM','CM'],93,'BR','Ballon d\'Or 07'),P('R. Gullit',['CAM','ST','LW'],93,'NL','Ballon d\'Or 87'),P('M. Van Basten',['ST'],97,'NL','3 Ballon d\'Or'),P('A. Shevchenko',['ST'],91,'UA','Ballon d\'Or 04'),P('F. Inzaghi',['ST'],85,'IT','Box king')]},
{id:'inter',name:'Inter',era:'1964-2010',city:'Milano',c1:'#003399',c2:'#000000',players:[P('W. Zenga',['GK'],87,'IT','WC 1990 MVP'),P('G. Facchetti',['LB'],91,'IT','Scoring fullback'),P('G. Bergomi',['CB'],88,'IT','Lo Zio'),P('Maicon',['RB'],88,'BR','Best RB 2010'),P('J. Zanetti',['RB','CM'],90,'AR','858 apps'),P('E. Cambiasso',['CDM','CM'],87,'AR','Treble heart'),P('W. Sneijder',['CM','CAM'],89,'NL','Treble MVP'),P('A. Recoba',['CAM','LW'],85,'UY','El Chino'),P('Ronaldo',['ST'],98,'BR','Il Fenomeno'),P('C. Vieri',['ST'],89,'IT','Record signing'),P('D. Milito',['ST'],86,'AR','CL final brace')]},
{id:'juventus',name:'Juventus',era:'1973-2017',city:'Torino',c1:'#1c1c1c',c2:'#ffffff',players:[P('G. Buffon',['GK'],93,'IT','701 appearances'),P('G. Scirea',['CB'],89,'IT','Elegant libero'),P('G. Chiellini',['CB'],88,'IT','The warrior'),P('A. Cabrini',['LB'],85,'IT','80s full-back'),P('A. Pirlo',['CDM','CM'],91,'IT','Il Maestro'),P('Z. Zidane',['CM','CAM'],95,'FR','5 magic seasons'),P('P. Nedved',['CM','LW'],89,'CZ','Ballon d\'Or 03'),P('M. Platini',['CAM','CM'],96,'FR','3 Ballon d\'Or'),P('A. Del Piero',['CAM','ST'],93,'IT','290 goals'),P('R. Baggio',['CAM','ST'],93,'IT','Ballon d\'Or 93'),P('D. Trezeguet',['ST'],87,'FR','171 goals')]},
{id:'napoli',name:'Napoli',era:'1987-2023',city:'Napoli',c1:'#0055a4',c2:'#ffffff',players:[P('K. Koulibaly',['CB'],90,'SN','Best CB'),P('F. Ghoulam',['LB'],83,'DZ','Left elegance'),P('Allan',['CDM','CM'],86,'BR','Engine'),P('M. Hamsik',['CM','CAM'],88,'SK','Blue soul'),P('L. Insigne',['LW','CAM'],87,'IT','O Capitano'),P('D. Maradona',['CAM','LW'],99,'AR','Diego, God of football'),P('G. Higuain',['ST'],89,'AR','36 goal record'),P('E. Cavani',['ST'],88,'UY','El Matador'),P('V. Osimhen',['ST'],89,'NG','Scudetto 2023')]},
{id:'chelsea',name:'Chelsea',era:'2004-2021',city:'London',c1:'#034694',c2:'#ffffff',players:[P('P. Cech',['GK'],90,'CZ','The helmet'),P('J. Terry',['CB'],89,'GB','Captain Courage'),P('A. Cole',['LB'],87,'GB','Best LB in PL'),P('F. Lampard',['CM','CAM'],90,'GB','Midfield goals'),P('C. Makelele',['CDM'],87,'FR','Role named after him'),P('E. Hazard',['LW','CAM'],90,'BE','Belgian diamond'),P('G. Zola',['CAM','ST'],88,'IT','Magic Sardinian'),P('D. Drogba',['ST'],89,'CI','King of finals')]},
{id:'psg',name:'PSG',era:'2012-2023',city:'Paris',c1:'#004170',c2:'#da291c',players:[P('K. Navas',['GK'],86,'CR','Miracle keeper'),P('T. Silva',['CB'],89,'BR','O Monstro'),P('Marquinhos',['CB'],87,'BR','Brazilian captain'),P('M. Verratti',['CM','CDM'],88,'IT','Italian genius'),P('Neymar',['LW','CAM'],92,'BR','O Ney in Paris'),P('K. Mbappe',['ST','LW'],93,'FR','Speed of light'),P('L. Messi',['RW','CAM'],96,'AR','Last dance'),P('E. Cavani',['ST'],88,'UY','Parisian Matador')]},
{id:'dortmund',name:'Dortmund',era:'1997-2023',city:'Dortmund',c1:'#ffd700',c2:'#1a1a1a',players:[P('M. Hummels',['CB'],87,'DE','Elegant CB'),P('M. Reus',['CAM','LW'],87,'DE','Wounded prince'),P('M. Gotze',['CAM','RW'],85,'DE','WC 2014 goal'),P('R. Lewandowski',['ST'],92,'PL','Before Bayern'),P('E. Haaland',['ST'],91,'NO','Norwegian cyborg'),P('A. Moller',['CAM','CM'],86,'DE','1997 fantasista')]},
{id:'atletico',name:'Atletico Madrid',era:'1996-2021',city:'Madrid',c1:'#cb3524',c2:'#ffffff',players:[P('J. Oblak',['GK'],91,'SI','Best GK in world'),P('D. Godin',['CB'],88,'UY','Defensive pharaoh'),P('Koke',['CM','CAM'],85,'ES','Colchonero heart'),P('A. Griezmann',['ST','CAM'],89,'FR','Le Petit Diable'),P('F. Torres',['ST'],87,'ES','El Nino of Madrid'),P('S. Aguero',['ST'],90,'AR','Kun before City')]},
{id:'arsenal',name:'Arsenal',era:'1998-2006',city:'London',c1:'#ef0107',c2:'#ffffff',players:[P('D. Seaman',['GK'],85,'GB','Moustache & gloves'),P('T. Adams',['CB'],87,'GB','Mr. Arsenal'),P('A. Cole',['LB'],86,'GB','Before Chelsea'),P('P. Vieira',['CDM','CM'],89,'FR','Giant captain'),P('D. Bergkamp',['CAM','ST'],91,'NL','Flying Dutchman'),P('T. Henry',['ST','LW'],93,'FR','King of Highbury'),P('R. Pires',['LW','LM'],87,'FR','French class')]},
{id:'porto',name:'Porto',era:'1987-2004',city:'Porto',c1:'#003399',c2:'#ffffff',players:[P('V. Baia',['GK'],85,'PT','Mourinho\'s keeper'),P('Pepe',['CB'],86,'PT','Portuguese warrior'),P('Deco',['CAM','CM'],89,'BR','Dragao fantasista'),P('R. Falcao',['ST'],88,'CO','The Tiger'),P('Hulk',['RW','ST'],84,'BR','Brazilian power')]},
{id:'benfica',name:'Benfica',era:'1961-2023',city:'Lisbon',c1:'#ff0000',c2:'#ffffff',players:[P('Eusebio',['ST','RW'],95,'PT','Black Panther'),P('Rui Costa',['CAM','CM'],90,'PT','Before Milan'),P('J. Felix',['ST','CAM'],84,'PT','Golden Boy'),P('A. Coluna',['CM','CAM'],85,'MZ','Sacred Monster')]},
{id:'marseille',name:'Marseille',era:'1993',city:'Marseille',c1:'#2ba3e0',c2:'#ffffff',players:[P('F. Barthez',['GK'],86,'FR','Bald genius'),P('M. Desailly',['CB','CDM'],88,'FR','The Rock'),P('D. Deschamps',['CDM','CM'],84,'FR','Winning captain'),P('J.P. Papin',['ST'],89,'FR','Ballon d\'Or 91')]},
{id:'mancity',name:'Man City',era:'2018-2023',city:'Manchester',c1:'#6CABDD',c2:'#ffffff',players:[P('Ederson',['GK'],87,'BR','Sweeper keeper'),P('R. Dias',['CB'],87,'PT','Portuguese wall'),P('K. Walker',['RB'],85,'GB','Pace machine'),P('Rodri',['CDM','CM'],90,'ES','Ballon d\'Or 24'),P('K. De Bruyne',['CM','CAM'],93,'BE','Assist king'),P('B. Silva',['CM','RW'],88,'PT','Silky Silva'),P('E. Haaland',['ST'],92,'NO','Goal machine'),P('S. Aguero',['ST'],90,'AR','93:20 legend')]},
{id:'roma',name:'Roma',era:'1980-2022',city:'Roma',c1:'#8b1a1a',c2:'#f5c518',players:[P('Cafu',['RB'],88,'BR','Always the best'),P('P. Aldair',['CB'],87,'BR','12 years'),P('D. De Rossi',['CDM','CM'],88,'IT','Gladiator'),P('R. Falcao',['CM','CAM'],94,'CO','8th King of Rome'),P('F. Totti',['CAM','ST'],95,'IT','One club, one life'),P('G. Batistuta',['ST'],92,'AR','Batigol')]},
];

const FL={IT:'\u{1F1EE}\u{1F1F9}',FR:'\u{1F1EB}\u{1F1F7}',AR:'\u{1F1E6}\u{1F1F7}',NL:'\u{1F1F3}\u{1F1F1}',BR:'\u{1F1E7}\u{1F1F7}',CZ:'\u{1F1E8}\u{1F1FF}',HR:'\u{1F1ED}\u{1F1F7}',UA:'\u{1F1FA}\u{1F1E6}',SE:'\u{1F1F8}\u{1F1EA}',LR:'\u{1F1F1}\u{1F1F7}',GB:'\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}',SI:'\u{1F1F8}\u{1F1EE}',DE:'\u{1F1E9}\u{1F1EA}',RS:'\u{1F1F7}\u{1F1F8}',ES:'\u{1F1EA}\u{1F1F8}',SK:'\u{1F1F8}\u{1F1F0}',UY:'\u{1F1FA}\u{1F1FE}',SN:'\u{1F1F8}\u{1F1F3}',DZ:'\u{1F1E9}\u{1F1FF}',BE:'\u{1F1E7}\u{1F1EA}',EG:'\u{1F1EA}\u{1F1EC}',CO:'\u{1F1E8}\u{1F1F4}',BA:'\u{1F1E7}\u{1F1E6}',PT:'\u{1F1F5}\u{1F1F9}',RO:'\u{1F1F7}\u{1F1F4}',AL:'\u{1F1E6}\u{1F1F1}',CH:'\u{1F1E8}\u{1F1ED}',NG:'\u{1F1F3}\u{1F1EC}',CL:'\u{1F1E8}\u{1F1F1}',DK:'\u{1F1E9}\u{1F1F0}',HU:'\u{1F1ED}\u{1F1FA}',PL:'\u{1F1F5}\u{1F1F1}',NO:'\u{1F1F3}\u{1F1F4}',IE:'\u{1F1EE}\u{1F1EA}',AT:'\u{1F1E6}\u{1F1F9}',GH:'\u{1F1EC}\u{1F1ED}',CI:'\u{1F1E8}\u{1F1EE}',MZ:'\u{1F1F2}\u{1F1FF}',CM:'\u{1F1E8}\u{1F1F2}',CR:'\u{1F1E8}\u{1F1F7}'};

// ═══════════════ TOURNAMENT TEAMS ═══════════════
const TT=[
  {n:'Real Madrid 2017',o:94,c:'#febe10'},{n:'Barcelona 2011',o:96,c:'#a50044'},{n:'Bayern 2013',o:91,c:'#dc052d'},{n:'Milan 1989',o:93,c:'#9b0000'},
  {n:'Liverpool 2019',o:90,c:'#c8102e'},{n:'Man United 1999',o:91,c:'#da291c'},{n:'Juventus 1996',o:89,c:'#1c1c1c'},{n:'Inter 2010',o:92,c:'#003399'},
  {n:'Ajax 1995',o:87,c:'#d2122e'},{n:'Chelsea 2012',o:87,c:'#034694'},{n:'Dortmund 1997',o:86,c:'#ffd700'},{n:'Atletico 2016',o:88,c:'#cb3524'},
  {n:'PSG 2020',o:89,c:'#004170'},{n:'Arsenal 2006',o:86,c:'#ef0107'},{n:'Man City 2023',o:93,c:'#6CABDD'},{n:'Napoli 2023',o:88,c:'#0055a4'},
  {n:'Porto 2004',o:84,c:'#003399'},{n:'Benfica 2023',o:83,c:'#ff0000'},{n:'Marseille 1993',o:85,c:'#2ba3e0'},{n:'Tottenham 2019',o:85,c:'#132257'},
  {n:'Roma 2018',o:84,c:'#8b1a1a'},{n:'Monaco 2004',o:83,c:'#ff0000'},{n:'Lyon 2010',o:84,c:'#003399'},{n:'Valencia 2001',o:84,c:'#ff6600'},
  {n:'Galatasaray 2000',o:81,c:'#ff6600'},{n:'Red Star 1991',o:82,c:'#ff0000'},{n:'Celtic 2003',o:81,c:'#009e49'},{n:'PSV 2005',o:82,c:'#ee0000'},
  {n:'Dep. La Coruna 2004',o:82,c:'#0033cc'},{n:'Leeds 2001',o:81,c:'#ffd700'},{n:'Sampdoria 1992',o:83,c:'#003399'},
];

// ═══════════════ HELPERS ═══════════════
function getEl(pos,pl){const c=CPT[pos]||[pos];return pl.filter(x=>x.pos.some(pp=>c.includes(pp)));}
function pickClub(u){const p=CLUBS.filter(c=>!u.includes(c.id));return(p.length?p:CLUBS)[~~(Math.random()*(p.length||CLUBS.length))];}
function tOVR(s){return s.length?Math.round(s.reduce((a,e)=>a+e.player.ovr,0)/s.length):0;}
function oC(v){return v>=95?'#c0a23c':v>=90?'#d4b84a':v>=85?'#81d4fa':v>=80?'#90caf9':'#b0bec5';}
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=~~(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

function simResult(m,o){const l=(Math.random()-.5)*22,d=m-o+l;let mg,og;if(d>12){mg=3+~~(Math.random()*3);og=~~(Math.random()*2)}else if(d>4){mg=2+~~(Math.random()*2);og=~~(Math.random()*2)}else if(d>-4){mg=1+~~(Math.random()*2);og=1+~~(Math.random()*2)}else if(d>-12){mg=~~(Math.random()*2);og=2+~~(Math.random()*2)}else{mg=~~(Math.random()*2);og=3+~~(Math.random()*3)}return{mg,og};}

function genEvents(myOvr,oppOvr,myPlayers,oppName,knockout){
  let{mg,og}=simResult(myOvr,oppOvr);
  let pens=null;
  if(knockout&&mg===og){
    // Penalty shootout
    const shooters=myPlayers.filter(p=>p.player.pos.some(pp=>['ST','CAM','CM','LW','RW'].includes(pp)));
    const pool=shooters.length>=5?shooters:myPlayers;
    const kicks=[];let ms=0,os=0;
    for(let i=0;i<5;i++){
      const pl=pool[i%pool.length];const g1=Math.random()<.75;if(g1)ms++;
      kicks.push({side:'home',player:pl.player.name,goal:g1,ms,os});
      if(ms>os+(4-i))break;
      const g2=Math.random()<.72;if(g2)os++;
      kicks.push({side:'away',player:oppName,goal:g2,ms,os});
      if(os>ms+(4-i))break;
    }
    let sd=0;while(ms===os&&sd<5){sd++;
      const g1=Math.random()<.7;if(g1)ms++;kicks.push({side:'home',player:pool[(5+sd)%pool.length]?.player.name||'Player',goal:g1,ms,os});
      const g2=Math.random()<.7;if(g2)os++;kicks.push({side:'away',player:oppName,goal:g2,ms,os});
    }
    pens={kicks,ms,os,win:ms>os};
  }
  const events=[];
  const att=myPlayers.filter(p=>p.player.pos.some(pp=>['ST','CAM','LW','RW','CF'].includes(pp)));
  const scorers=att.length>0?att:myPlayers;
  for(let i=0;i<mg;i++){const m=3+~~(Math.random()*87);const s=scorers[~~(Math.random()*scorers.length)];events.push({min:m,type:'gh',text:`GOL! ${s.player.name}!`,icon:'\u26BD'});}
  for(let i=0;i<og;i++){const m=3+~~(Math.random()*87);events.push({min:m,type:'ga',text:`${oppName} scores`,icon:'\u26BD'});}
  const ex=[{t:'sv',tx:'Incredible save!',i:'\u{1F9E4}'},{t:'ch',tx:'Chance wasted!',i:'\u{1F4A8}'},{t:'fl',tx:'Tactical foul, yellow card',i:'\u{1F7E8}'},{t:'po',tx:'Hits the post!',i:'\u{1F62E}'}];
  for(let i=0;i<3;i++){const m=5+~~(Math.random()*82);const e=ex[~~(Math.random()*ex.length)];events.push({min:m,type:e.t,text:e.tx,icon:e.i});}
  events.push({min:45,type:'ht',text:'HT',icon:'\u{23F0}'});
  events.push({min:90,type:'ft',text:'FT',icon:'\u{1F3C1}'});
  events.sort((a,b)=>a.min-b.min);
  const win=mg>og||(pens?.win??false);
  return{events,mg,og,pens,win};
}

function buildGroups(userOvr){
  const teams=shuffle([...TT]).slice(0,15);
  const user={n:'Your XI',o:userOvr,c:'#c0a23c',isUser:true};
  const all=shuffle([user,...teams]);
  const groups=[];
  for(let i=0;i<4;i++)groups.push(all.slice(i*4,i*4+4));
  // Ensure user is in a group
  let ug=groups.findIndex(g=>g.some(t=>t.isUser));
  if(ug===-1){groups[0][0]={...user};ug=0;}
  // Simulate all group matches
  for(const g of groups){
    g.forEach(t=>{t.pts=0;t.w=0;t.d=0;t.l=0;t.gf=0;t.ga=0;t.matches=[];});
    for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){
      const r=simResult(g[i].o,g[j].o);
      g[i].gf+=r.mg;g[i].ga+=r.og;g[j].gf+=r.og;g[j].ga+=r.mg;
      if(r.mg>r.og){g[i].pts+=3;g[i].w++;g[j].l++;}
      else if(r.mg===r.og){g[i].pts++;g[j].pts++;g[i].d++;g[j].d++;}
      else{g[j].pts+=3;g[j].w++;g[i].l++;}
      g[i].matches.push({vs:g[j].n,mg:r.mg,og:r.og});
      g[j].matches.push({vs:g[i].n,mg:r.og,og:r.mg});
    }
    g.sort((a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga));
  }
  return{groups,userGroup:ug};
}

// ═══════════════ PITCH ═══════════════
function Pitch({f,sq,ci}){const sl=FM[f]||[];return(<svg viewBox="0 0 200 260" style={{width:'100%',borderRadius:4,display:'block',maxWidth:300,margin:'0 auto',border:'1px solid rgba(192,162,60,.15)'}}>
<defs><pattern id="ps" width="20" height="260" patternUnits="userSpaceOnUse"><rect width="10" height="260" fill="rgba(255,255,255,.015)"/></pattern></defs>
<rect width="200" height="260" rx="4" fill="#0e4a1e"/><rect width="200" height="260" fill="url(#ps)"/>
<rect x="6" y="6" width="188" height="248" fill="none" stroke="rgba(255,255,255,.5)" strokeWidth="1.4"/>
<line x1="6" y1="130" x2="194" y2="130" stroke="rgba(255,255,255,.4)"/><circle cx="100" cy="130" r="24" fill="none" stroke="rgba(255,255,255,.4)"/><circle cx="100" cy="130" r="2" fill="rgba(255,255,255,.6)"/>
<rect x="52" y="6" width="96" height="36" fill="none" stroke="rgba(255,255,255,.35)"/><rect x="52" y="218" width="96" height="36" fill="none" stroke="rgba(255,255,255,.35)"/>
{sl.map((s,i)=>{const px=2+(s.x/100)*196,py=2+(s.y/100)*256,e=sq.find(q=>q.slotId===s.id),cur=i===ci,dn=!!e;return(<g key={s.id}>
{cur&&<circle cx={px} cy={py} r={16} fill="rgba(192,162,60,.15)" style={{animation:'pulse 1.4s infinite'}}/>}
<circle cx={px} cy={py} r={10.5} fill={dn?e.club.c1:'rgba(0,0,0,.55)'} stroke={cur?'#c0a23c':dn?e.club.c2:'rgba(255,255,255,.3)'} strokeWidth={cur?1.8:.9} style={cur&&!dn?{animation:'glow 1.6s infinite'}:{}}/>
{!dn?<text x={px} y={py} textAnchor="middle" dominantBaseline="central" fill={cur?'#c0a23c':'rgba(255,255,255,.5)'} fontSize="5" fontFamily="Oswald,sans-serif" fontWeight="600">{PI[s.pos]}</text>
:<><text x={px} y={py-2.8} textAnchor="middle" dominantBaseline="central" fill="white" fontSize="4" fontFamily="Oswald,sans-serif" fontWeight="700">{e.player.name.split(' ').slice(-1)[0].slice(0,8)}</text><text x={px} y={py+3} textAnchor="middle" dominantBaseline="central" fill="rgba(255,255,255,.65)" fontSize="3.5" fontFamily="Oswald,sans-serif">{e.player.ovr}</text></>}
</g>);})}
</svg>);}

// ═══════════════ MAIN APP ═══════════════
export default function App(){
  const[lang,setLang]=useState('it');
  const[phase,setPhase]=useState('cover');
  const[formation,setFormation]=useState('4-3-3');
  const[squad,setSquad]=useState([]);
  const[step,setStep]=useState(0);
  const[rolling,setRolling]=useState(false);
  const[rolledClub,setRolledClub]=useState(null);
  const[usedIds,setUsedIds]=useState([]);
  const[rerolls,setRerolls]=useState(3);
  const[fmtPage,setFmtPage]=useState(0);
  const[myOVR,setMyOVR]=useState(0);
  const[groups,setGroups]=useState([]);
  const[userGroup,setUserGroup]=useState(0);
  const[tournPhase,setTournPhase]=useState('groups');// groups|qf|sf|final
  const[opponent,setOpponent]=useState(null);
  const[matchData,setMatchData]=useState(null);
  const[visEv,setVisEv]=useState(0);
  const[matchDone,setMatchDone]=useState(false);
  const[penVis,setPenVis]=useState(0);
  const[showPen,setShowPen]=useState(false);
  const[history,setHistory]=useState([]);
  const rollRef=useRef(null);
  const t=T[lang];
  const slots=FM[formation]||[];const curSlot=slots[step];
  const fk=Object.keys(FM);const pp=8;const fp=Math.ceil(fk.length/pp);const fv=fk.slice(fmtPage*pp,(fmtPage+1)*pp);

  useEffect(()=>{const e=document.createElement('style');e.textContent=CSS;document.head.appendChild(e);return()=>document.head.removeChild(e);},[]);

  // Auto-reveal match events
  useEffect(()=>{
    if(phase==='match'&&matchData&&!showPen&&visEv<matchData.events.length){
      const tm=setTimeout(()=>setVisEv(v=>v+1),800);return()=>clearTimeout(tm);
    }
    if(phase==='match'&&matchData&&visEv>=matchData.events.length&&!matchDone&&!showPen){
      if(matchData.pens){setShowPen(true);setPenVis(0);}else setMatchDone(true);
    }
  },[phase,matchData,visEv,matchDone,showPen]);

  // Auto-reveal penalty kicks
  useEffect(()=>{
    if(showPen&&matchData?.pens&&penVis<matchData.pens.kicks.length){
      const tm=setTimeout(()=>setPenVis(v=>v+1),1200);return()=>clearTimeout(tm);
    }
    if(showPen&&matchData?.pens&&penVis>=matchData.pens.kicks.length&&!matchDone){setMatchDone(true);}
  },[showPen,matchData,penVis,matchDone]);

  function startDraft(f){setFormation(f);setSquad([]);setStep(0);setRolledClub(null);setUsedIds([]);setRerolls(3);setPhase('draft');}
  function doRoll(){if(rolling||rolledClub)return;setRolling(true);let c=0;rollRef.current=setInterval(()=>{setRolledClub(CLUBS[~~(Math.random()*CLUBS.length)]);c++;if(c>=18){clearInterval(rollRef.current);setRolledClub(pickClub(usedIds));setRolling(false);}},55);}
  function doReroll(){if(rerolls<=0||rolling)return;setRerolls(r=>r-1);setRolledClub(null);setRolling(true);let c=0;rollRef.current=setInterval(()=>{setRolledClub(CLUBS[~~(Math.random()*CLUBS.length)]);c++;if(c>=18){clearInterval(rollRef.current);setRolledClub(pickClub(usedIds));setRolling(false);}},55);}
  function handlePick(player){const entry={slotId:curSlot.id,player,club:rolledClub};const ns=[...squad,entry];setSquad(ns);setUsedIds([...usedIds,rolledClub.id]);setRolledClub(null);setRerolls(3);if(step+1>=slots.length){setMyOVR(tOVR(ns));setPhase('complete');}else setStep(step+1);}

  function enterTournament(){const{groups:g,userGroup:ug}=buildGroups(myOVR);setGroups(g);setUserGroup(ug);setTournPhase('groups');setHistory([]);setPhase('groups');}

  function startGroupMatch(idx){
    const g=groups[userGroup];const userTeam=g.find(t=>t.isUser);const opp=g.filter(t=>!t.isUser)[idx];
    if(!opp)return;setOpponent(opp);
    const md=genEvents(myOVR,opp.o,squad,opp.n,false);
    setMatchData(md);setVisEv(0);setMatchDone(false);setShowPen(false);setPenVis(0);setPhase('match');
  }

  function startKnockout(tp,opp){
    setTournPhase(tp);setOpponent(opp);
    const md=genEvents(myOVR,opp.o,squad,opp.n,true);
    setMatchData(md);setVisEv(0);setMatchDone(false);setShowPen(false);setPenVis(0);setPhase('match');
  }

  function afterMatch(){
    const res={round:tournPhase,oppName:opponent.n,mg:matchData.mg,og:matchData.og,win:matchData.win,pens:!!matchData.pens};
    const nh=[...history,res];setHistory(nh);
    if(!matchData.win){setPhase('eliminated');return;}
    if(tournPhase==='groups'){
      // Check if more group matches or advance
      const played=nh.filter(h=>h.round==='groups').length;
      if(played<3){setPhase('groups');return;}
      // Check qualification
      const g=groups[userGroup];const userTeam=g.find(t=>t.isUser);const pos=g.indexOf(userTeam);
      if(pos<2){
        // Advance to QF - pick opponent from another group's qualifier
        const otherQualifiers=groups.filter((_,i)=>i!==userGroup).flatMap(g=>[g[0],g[1]]);
        const qfOpp=otherQualifiers[~~(Math.random()*otherQualifiers.length)];
        setPhase('knockout_preview');setTournPhase('qf');setOpponent(qfOpp);
      }else{setPhase('eliminated');}
      return;
    }
    // Knockout progression
    const nextRounds={qf:'sf',sf:'final'};
    if(tournPhase==='final'){setPhase('champion');return;}
    const next=nextRounds[tournPhase];
    const pool=TT.filter(t=>t.o>=(tournPhase==='qf'?87:91));
    const opp=pool[~~(Math.random()*pool.length)];
    setPhase('knockout_preview');setTournPhase(next);setOpponent(opp);
  }

  function restart(){setPhase('cover');setSquad([]);setStep(0);setRolledClub(null);setUsedIds([]);setRerolls(3);setFmtPage(0);setHistory([]);setMatchData(null);setGroups([]);}

  const eligible=rolledClub?getEl(curSlot?.pos,rolledClub.players):[];
  const showPl=eligible.length>0?eligible.slice(0,4):(rolledClub?rolledClub.players.slice(0,3):[]);
  const roundLabel={groups:t.groupStage,qf:t.qf,sf:t.sf,final:t.final};

  const BG={minHeight:'100vh',background:'linear-gradient(180deg,#050a1a,#0a1228,#0c1530)',color:'#d8e4f0'};
  const gold='#c0a23c';

  return(
  <div style={BG} className="starfield">
    {/* HEADER */}
    <div style={{textAlign:'center',padding:'12px 16px 8px',borderBottom:`1px solid ${gold}22`,background:`linear-gradient(180deg,${gold}08,transparent)`,display:'flex',alignItems:'center',justifyContent:'center',gap:12}}>
      <div style={{flex:1}}>
        <div className="os" style={{fontSize:'clamp(1rem,4vw,1.8rem)',fontWeight:700,letterSpacing:4,background:`linear-gradient(90deg,${gold},#e8d48b,${gold})`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{t.title}</div>
        <div className="raj" style={{fontSize:'.65rem',letterSpacing:4,color:`${gold}77`,marginTop:1,fontWeight:500}}>{t.sub}</div>
      </div>
      <button onClick={()=>setLang(lang==='it'?'en':'it')} className="btn-g" style={{padding:'4px 12px',fontSize:'.7rem',minWidth:40}}>{t.lang}</button>
    </div>

    {/* ═══ COVER ═══ */}
    {phase==='cover'&&(<div className="fade-up" style={{maxWidth:500,margin:'0 auto',padding:'60px 20px',textAlign:'center'}}>
      <div style={{fontSize:'4rem',marginBottom:16}}>{'\u{1F3C6}'}</div>
      <div className="os" style={{fontSize:'2rem',fontWeight:700,letterSpacing:4,background:`linear-gradient(90deg,${gold},#e8d48b,${gold})`,WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',marginBottom:12}}>{t.title}</div>
      <div className="raj" style={{fontSize:'.95rem',color:'rgba(200,220,240,.5)',lineHeight:1.8,fontWeight:500,maxWidth:380,margin:'0 auto',marginBottom:28}}>
        {t.cover1}<br/>{t.cover2}
      </div>
      <div className="pes" style={{padding:'18px 22px',textAlign:'left',marginBottom:28,fontSize:'.85rem',color:'rgba(200,220,240,.45)',lineHeight:2.2}}>
        <div className="os" style={{color:`${gold}99`,letterSpacing:3,marginBottom:6,fontSize:'.65rem'}}>{t.howTitle}</div>
        <div>{t.how1}</div><div>{t.how2}</div><div>{t.how3}</div><div>{t.how4}</div>
      </div>
      <button onClick={()=>setPhase('formation')} className="btn-o" style={{padding:'18px 56px',fontSize:'1.2rem'}}>{t.start}</button>
    </div>)}

    {/* ═══ FORMATION ═══ */}
    {phase==='formation'&&(<div className="fade-up" style={{maxWidth:580,margin:'0 auto',padding:'24px 16px',display:'flex',flexDirection:'column',gap:18}}>
      <div style={{textAlign:'center'}}><div className="os" style={{fontSize:'1.1rem',letterSpacing:3,color:gold}}>{t.chooseFmt}</div></div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8}}>{fv.map(f=>(<button key={f} className={`fmtn-btn pes${formation===f?' active':''}`} onClick={()=>setFormation(f)} style={{padding:'14px 6px',cursor:'pointer',color:'#d8e4f0',textAlign:'center'}}><div className="os" style={{fontSize:'1rem',fontWeight:700,color:formation===f?gold:'#81d4fa'}}>{f}</div></button>))}</div>
      {fp>1&&<div style={{display:'flex',justifyContent:'center',gap:8}}>{Array.from({length:fp},(_,i)=>(<button key={i} onClick={()=>setFmtPage(i)} style={{width:8,height:8,borderRadius:'50%',border:'none',cursor:'pointer',background:i===fmtPage?gold:`${gold}33`}}/>))}</div>}
      <div style={{maxWidth:180,margin:'0 auto'}}><Pitch f={formation} sq={[]} ci={-1}/></div>
      <div style={{textAlign:'center'}}><button onClick={()=>startDraft(formation)} className="btn-o" style={{padding:'14px 40px',fontSize:'1rem'}}>{t.startDraft}</button></div>
    </div>)}

    {/* ═══ DRAFT ═══ */}
    {phase==='draft'&&(<div className="fade-in" style={{display:'grid',gridTemplateColumns:'minmax(220px,290px) 1fr',gap:12,maxWidth:780,margin:'0 auto',padding:12}}>
      <div>
        <div className="os" style={{fontSize:'.6rem',letterSpacing:3,color:`${gold}66`,marginBottom:6,textAlign:'center'}}>{formation} &middot; {squad.length}/11</div>
        <Pitch f={formation} sq={squad} ci={step}/>
        {curSlot&&<div style={{textAlign:'center',marginTop:8}}><span className="raj" style={{fontSize:'.7rem',color:'rgba(200,220,240,.4)',fontWeight:500}}>{t.role}: </span><span className="os" style={{fontSize:'.95rem',fontWeight:700,color:gold}}>{PI[curSlot.pos]} ({curSlot.pos})</span></div>}
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {!rolledClub?(
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flex:1,gap:16}}>
            {rolling?<div className="os" style={{fontSize:'1.6rem',fontWeight:700,color:'#e8d48b',animation:'pulse .12s infinite alternate'}}>{rolledClub?.name||'\u00b7\u00b7\u00b7'}</div>:null}
            <button onClick={doRoll} disabled={rolling} className="btn-o" style={{padding:'12px 34px',display:'flex',alignItems:'center',gap:8,fontSize:'.95rem'}}>
              <span style={{fontSize:'1.3rem',display:'inline-block',animation:rolling?'roll .4s linear infinite':'none'}}>{'\u{1F3B2}'}</span>{rolling?t.rolling:t.roll}
            </button>
            <div style={{display:'flex',alignItems:'center',gap:4}}><span className="raj" style={{fontSize:'.68rem',color:'rgba(200,220,240,.3)',fontWeight:500}}>{t.rerolls}:</span>{[0,1,2].map(i=>(<div key={i} style={{width:9,height:9,borderRadius:'50%',background:i<rerolls?gold:`${gold}22`,margin:'0 2px'}}/>))}</div>
          </div>
        ):(
          <>
            <div className="fade-up pes" style={{padding:'12px 16px',borderLeft:`3px solid ${rolledClub.c1}`}}><div className="os" style={{fontSize:'1.3rem',fontWeight:700,color:'#e8d48b'}}>{rolledClub.name}</div><div className="raj" style={{fontSize:'.65rem',color:'rgba(200,220,240,.4)',marginTop:3,fontWeight:500}}>{rolledClub.city} &middot; {rolledClub.era}</div></div>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              <div className="os" style={{fontSize:'.55rem',letterSpacing:2,color:`${gold}88`,flex:1}}>{showPl.length>0?`${t.pick} ${curSlot?.pos}`:t.noEligible}</div>
              <button onClick={doReroll} disabled={rerolls<=0} className="btn-g" style={{padding:'5px 12px',display:'flex',alignItems:'center',gap:5,fontSize:'.7rem'}}>
                {'\u{1F504}'}<span className="os">{t.reroll}</span><span style={{display:'flex',gap:2}}>{[0,1,2].map(i=>(<div key={i} style={{width:6,height:6,borderRadius:'50%',background:i<rerolls?gold:`${gold}22`}}/>))}</span>
              </button>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:7}}>
              {showPl.map((pl,i)=>(<div key={pl.name} onClick={()=>handlePick(pl)} className={`pcard slide-in d${i+1}`} style={{background:'rgba(10,18,48,.85)',border:`1px solid ${gold}18`,borderRadius:6,padding:'10px 12px',cursor:'pointer',display:'flex',alignItems:'center',gap:10,borderLeft:`3px solid ${rolledClub.c1}`}}>
                <div style={{width:38,height:38,borderRadius:4,border:`2px solid ${oC(pl.ovr)}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,background:'rgba(0,0,0,.3)'}}><span className="os" style={{fontSize:'1rem',fontWeight:700,color:oC(pl.ovr)}}>{pl.ovr}</span></div>
                <div style={{flex:1,minWidth:0}}><div className="os" style={{fontSize:'.85rem',fontWeight:600,display:'flex',alignItems:'center',gap:4}}><span style={{fontSize:'.75rem'}}>{FL[pl.nat]||''}</span><span style={{flex:1,color:'#e8f0ff'}}>{pl.name}</span><span className="raj" style={{background:`${gold}22`,borderRadius:3,padding:'1px 5px',fontSize:'.55rem',color:gold,fontWeight:600}}>{pl.pos[0]}</span></div><div className="raj" style={{fontSize:'.63rem',color:'rgba(200,220,240,.33)',marginTop:1,fontWeight:500}}>{pl.info}</div></div>
              </div>))}
            </div>
          </>
        )}
      </div>
    </div>)}

    {/* ═══ COMPLETE ═══ */}
    {phase==='complete'&&(<div className="fade-up" style={{maxWidth:780,margin:'0 auto',padding:12}}>
      <div style={{textAlign:'center',marginBottom:14}}><div className="os" style={{fontSize:'1.3rem',fontWeight:700,letterSpacing:3,color:gold}}>{t.squadDone}</div><div className="raj" style={{color:'rgba(200,220,240,.45)',marginTop:4,fontWeight:500}}>{t.avgOvr}: <span className="os" style={{color:'#e8d48b',fontSize:'1.2rem',fontWeight:700}}>{myOVR}</span></div></div>
      <div style={{display:'grid',gridTemplateColumns:'minmax(220px,280px) 1fr',gap:14}}>
        <Pitch f={formation} sq={squad} ci={-1}/>
        <div><div className="os" style={{fontSize:'.55rem',letterSpacing:3,color:`${gold}77`,marginBottom:6}}>{t.yourSquad}</div><div style={{display:'flex',flexDirection:'column',gap:5}}>{squad.map((e,i)=>{const sl=slots.find(s=>s.id===e.slotId);return(<div key={i} style={{display:'flex',alignItems:'center',gap:6,background:'rgba(10,18,48,.7)',border:`1px solid ${gold}0d`,borderRadius:4,padding:'6px 8px',borderLeft:`3px solid ${e.club.c1}`}}><div className="os" style={{background:`${gold}1a`,borderRadius:3,padding:'1px 4px',fontSize:'.52rem',color:gold,minWidth:26,textAlign:'center'}}>{PI[sl?.pos||'']}</div><div style={{flex:1,overflow:'hidden'}}><div className="os" style={{fontSize:'.78rem',fontWeight:600,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{FL[e.player.nat]||''} {e.player.name}</div></div><div className="os" style={{fontSize:'.78rem',fontWeight:700,color:oC(e.player.ovr)}}>{e.player.ovr}</div></div>);})}</div></div>
      </div>
      <div style={{textAlign:'center',marginTop:20,display:'flex',gap:10,justifyContent:'center'}}>
        <button onClick={enterTournament} className="btn-o" style={{padding:'14px 32px',fontSize:'.95rem'}}>{'\u{1F3C6}'} {t.enterTourn}</button>
        <button onClick={restart} className="btn-g" style={{padding:'14px 18px',fontSize:'.75rem'}}>{t.restart}</button>
      </div>
    </div>)}

    {/* ═══ GROUP STAGE ═══ */}
    {phase==='groups'&&groups.length>0&&(<div className="fade-up" style={{maxWidth:650,margin:'0 auto',padding:'20px 16px'}}>
      <div className="os" style={{textAlign:'center',fontSize:'1.2rem',letterSpacing:3,color:gold,marginBottom:16}}>{t.groupStage}</div>
      {/* All groups overview */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
        {groups.map((g,gi)=>{const isUG=gi===userGroup;return(<div key={gi} className="pes" style={{padding:'10px 12px',borderLeft:isUG?`3px solid ${gold}`:'3px solid transparent'}}>
          <div className="os" style={{fontSize:'.65rem',letterSpacing:2,color:isUG?gold:'rgba(200,220,240,.4)',marginBottom:6}}>{t.group} {String.fromCharCode(65+gi)}{isUG?' \u2B50':''}</div>
          {g.map((tm,ti)=>(<div key={ti} style={{display:'flex',alignItems:'center',gap:6,padding:'3px 0',borderBottom:'1px solid rgba(255,255,255,.04)'}}>
            <div className="os" style={{fontSize:'.6rem',color:ti<2?'#66bb6a':'rgba(200,220,240,.3)',width:14}}>{ti+1}</div>
            <div className="os" style={{flex:1,fontSize:'.68rem',fontWeight:tm.isUser?700:500,color:tm.isUser?'#e8d48b':'#d8e4f0',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{tm.n}</div>
            <div className="os" style={{fontSize:'.68rem',fontWeight:700,color:tm.isUser?gold:'#d8e4f0',minWidth:20,textAlign:'right'}}>{tm.pts}</div>
          </div>))}
        </div>);})}
      </div>
      {/* User's matches */}
      <div className="os" style={{fontSize:'.6rem',letterSpacing:3,color:`${gold}77`,marginBottom:8}}>{t.groupMatch}</div>
      {groups[userGroup]&&(<div style={{display:'flex',flexDirection:'column',gap:8}}>
        {groups[userGroup].filter(t=>!t.isUser).map((opp,i)=>{
          const played=history.filter(h=>h.round==='groups');
          const already=played.find(h=>h.oppName===opp.n);
          return(<div key={i} className="pes" style={{display:'flex',alignItems:'center',gap:10,padding:'12px 14px'}}>
            <div style={{width:32,height:32,borderRadius:'50%',background:`${opp.c}33`,border:`2px solid ${opp.c}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><span className="os" style={{fontSize:'.7rem',fontWeight:700,color:opp.c}}>{opp.o}</span></div>
            <div style={{flex:1}}><div className="os" style={{fontSize:'.85rem',fontWeight:600}}>{opp.n}</div></div>
            {already?(<div className="os" style={{fontSize:'1rem',fontWeight:700,color:already.win?'#66bb6a':'#ef5350'}}>{already.mg}-{already.og}</div>)
            :played.length===i?(<button onClick={()=>startGroupMatch(i)} className="btn-o" style={{padding:'8px 20px',fontSize:'.8rem'}}>{t.kickoff}</button>)
            :(<div className="raj" style={{fontSize:'.7rem',color:'rgba(200,220,240,.3)',fontWeight:500}}>---</div>)}
          </div>);
        })}
      </div>)}
      {/* After 3 group matches, check qualification */}
      {history.filter(h=>h.round==='groups').length>=3&&(<div style={{textAlign:'center',marginTop:16}}>
        {(()=>{const g=groups[userGroup];const ut=g.find(t=>t.isUser);const pos=g.indexOf(ut);
          if(pos<2){
            const otherQ=groups.filter((_,i)=>i!==userGroup).flatMap(g=>[g[0],g[1]]);
            const qfOpp=otherQ[~~(Math.random()*otherQ.length)];
            return(<><div className="os" style={{fontSize:'1.1rem',color:'#66bb6a',marginBottom:10}}>{t.qualified}</div><button onClick={()=>{setTournPhase('qf');setOpponent(qfOpp);setPhase('knockout_preview');}} className="btn-o" style={{padding:'14px 32px',fontSize:'1rem'}}>{t.qf} &rarr;</button></>);
          }
          return(<><div className="os" style={{fontSize:'1.1rem',color:'#ef5350',marginBottom:10}}>{t.notQualified}</div><button onClick={restart} className="btn-o" style={{padding:'14px 32px',fontSize:'.9rem'}}>{t.playAgain}</button></>);
        })()}
      </div>)}
    </div>)}

    {/* ═══ KNOCKOUT PREVIEW ═══ */}
    {phase==='knockout_preview'&&opponent&&(<div className="fade-up" style={{maxWidth:480,margin:'0 auto',padding:'28px 16px',textAlign:'center'}}>
      <div className="pes" style={{display:'inline-block',padding:'8px 24px',marginBottom:20}}><div className="os" style={{fontSize:'.7rem',letterSpacing:4,color:`${gold}99`}}>{roundLabel[tournPhase]}</div></div>
      <div className="pes" style={{padding:'28px 20px',marginBottom:20}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:24}}>
          <div><div style={{width:52,height:52,borderRadius:'50%',background:`${gold}22`,border:`2px solid ${gold}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 6px'}}><span className="os" style={{fontSize:'1.1rem',fontWeight:700,color:gold}}>{myOVR}</span></div><div className="os" style={{fontSize:'.75rem',color:'#e8d48b'}}>{t.yourTeam}</div></div>
          <div className="os" style={{fontSize:'1.6rem',fontWeight:700,color:`${gold}44`}}>{t.vs}</div>
          <div><div style={{width:52,height:52,borderRadius:'50%',background:`${opponent.c}33`,border:`2px solid ${opponent.c}`,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 6px'}}><span className="os" style={{fontSize:'1.1rem',fontWeight:700,color:opponent.c}}>{opponent.o}</span></div><div className="os" style={{fontSize:'.75rem',color:'#d8e4f0'}}>{opponent.n}</div></div>
        </div>
      </div>
      <button onClick={()=>startKnockout(tournPhase,opponent)} className="btn-o" style={{padding:'16px 48px',fontSize:'1.05rem'}}>{'\u26BD'} {t.kickoff}</button>
    </div>)}

    {/* ═══ MATCH LIVE ═══ */}
    {phase==='match'&&matchData&&(<div className="fade-in" style={{maxWidth:480,margin:'0 auto',padding:'16px'}}>
      <div className="pes" style={{padding:'14px 18px',textAlign:'center',marginBottom:12}}>
        <div className="os" style={{fontSize:'.55rem',letterSpacing:4,color:`${gold}77`,marginBottom:6}}>{roundLabel[tournPhase]||t.groupStage}</div>
        <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:16}}>
          <div className="os" style={{fontSize:'.8rem',fontWeight:600,color:'#e8d48b',flex:1,textAlign:'right'}}>{t.yourTeam}</div>
          <div className="os" style={{fontSize:'2.2rem',fontWeight:700,letterSpacing:6,minWidth:70}}>
            {matchData.events.slice(0,visEv).filter(e=>e.type==='gh').length}<span style={{color:`${gold}44`}}> - </span>{matchData.events.slice(0,visEv).filter(e=>e.type==='ga').length}
          </div>
          <div className="os" style={{fontSize:'.8rem',fontWeight:600,flex:1,textAlign:'left'}}>{opponent?.n}</div>
        </div>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:5,marginBottom:12,maxHeight:260,overflowY:'auto'}}>
        {matchData.events.slice(0,visEv).map((ev,i)=>{const gh=ev.type==='gh',ga=ev.type==='ga',isG=gh||ga;return(<div key={i} className="slide-up" style={{display:'flex',alignItems:'center',gap:8,padding:'6px 10px',borderRadius:4,background:gh?`${gold}15`:ga?'rgba(239,83,80,.08)':'rgba(255,255,255,.02)',borderLeft:gh?`3px solid ${gold}`:ga?'3px solid #ef5350':'3px solid transparent'}}>
          <div className="os" style={{fontSize:'.65rem',color:'rgba(200,220,240,.4)',minWidth:22}}>{ev.min}'</div><div>{ev.icon}</div>
          <div className="raj" style={{fontSize:'.78rem',fontWeight:isG?700:500,color:gh?'#e8d48b':ga?'#ef5350':'rgba(200,220,240,.5)'}}>{ev.text}</div>
        </div>);})}
        {!matchDone&&!showPen&&<div style={{textAlign:'center',padding:6}}><span className="os" style={{fontSize:'.65rem',letterSpacing:3,color:`${gold}44`,animation:'pulse 1s infinite'}}>{t.matchLive}</span></div>}
      </div>
      {/* PENALTY SHOOTOUT */}
      {showPen&&matchData.pens&&(<div className="fade-up" style={{marginBottom:12}}>
        <div className="os" style={{textAlign:'center',fontSize:'.9rem',letterSpacing:3,color:gold,marginBottom:10}}>{t.penShootout}</div>
        <div style={{display:'flex',flexDirection:'column',gap:6}}>
          {matchData.pens.kicks.slice(0,penVis).map((k,i)=>(<div key={i} className="kick-in" style={{display:'flex',alignItems:'center',gap:8,padding:'8px 12px',borderRadius:4,background:k.goal?'rgba(102,187,106,.08)':'rgba(239,83,80,.08)',borderLeft:k.goal?'3px solid #66bb6a':'3px solid #ef5350'}}>
            <div className="os" style={{fontSize:'.7rem',color:k.side==='home'?'#e8d48b':'#d8e4f0',flex:1}}>{k.side==='home'?'\u{1F3AF}':'\u{1F94A}'} {k.player}</div>
            <div className="os" style={{fontSize:'.85rem',fontWeight:700,color:k.goal?'#66bb6a':'#ef5350'}}>{k.goal?t.goal:t.saved}</div>
            <div className="os" style={{fontSize:'.75rem',color:'rgba(200,220,240,.45)',minWidth:40,textAlign:'right'}}>{k.ms} - {k.os}</div>
          </div>))}
        </div>
      </div>)}
      {/* Match result */}
      {matchDone&&(<div className="fade-up" style={{textAlign:'center'}}>
        <div className="pes" style={{padding:'16px',marginBottom:14}}>
          <div style={{fontSize:'2rem',animation:'pop .5s ease-out'}}>{matchData.win?'\u{1F389}':'\u{1F614}'}</div>
          <div className="os" style={{fontSize:'1.2rem',fontWeight:700,color:matchData.win?'#66bb6a':'#ef5350',letterSpacing:2,marginTop:4}}>{matchData.win?t.qualified:t.eliminated}</div>
          <div className="os" style={{fontSize:'1.6rem',fontWeight:700,marginTop:4,letterSpacing:4}}>{matchData.mg} - {matchData.og}</div>
          {matchData.pens&&<div className="raj" style={{fontSize:'.78rem',color:'rgba(200,220,240,.45)',marginTop:4,fontWeight:500}}>{t.penalties}: {matchData.pens.ms}-{matchData.pens.os} {matchData.pens.win?t.penWin:t.penLoss}</div>}
        </div>
        {matchData.win?<button onClick={afterMatch} className="btn-o" style={{padding:'14px 34px',fontSize:'.95rem'}}>{tournPhase==='final'?`${'\u{1F3C6}'} ${t.liftTrophy}`:t.nextMatch+' \u2192'}</button>
        :<div style={{display:'flex',gap:10,justifyContent:'center'}}><button onClick={()=>{afterMatch();}} className="btn-g" style={{padding:'12px 18px',fontSize:'.8rem'}}>{t.viewSummary}</button><button onClick={restart} className="btn-o" style={{padding:'12px 22px',fontSize:'.8rem'}}>{t.tryAgain}</button></div>}
      </div>)}
    </div>)}

    {/* ═══ CHAMPION / ELIMINATED ═══ */}
    {(phase==='champion'||phase==='eliminated')&&(<div className="fade-up" style={{maxWidth:480,margin:'0 auto',padding:'30px 16px',textAlign:'center'}}>
      <div style={{fontSize:'5rem',display:'inline-block',animation:'pop .7s ease-out'}}>{phase==='champion'?'\u{1F3C6}':'\u{1F614}'}</div>
      <div className="os" style={{fontSize:'1.6rem',fontWeight:700,letterSpacing:3,marginTop:10,color:phase==='champion'?gold:'#ef5350'}}>{phase==='champion'?t.champion:t.eliminated}</div>
      <div className="os" style={{fontSize:'.55rem',letterSpacing:3,color:`${gold}77`,marginTop:20,marginBottom:8}}>{t.yourJourney}</div>
      <div style={{display:'flex',flexDirection:'column',gap:7,marginBottom:20}}>
        {history.map((h,i)=>{const col=h.win?'#66bb6a':'#ef5350';return(<div key={i} className="pes" style={{display:'flex',alignItems:'center',gap:10,padding:'10px 14px',borderLeft:`3px solid ${col}`}}>
          <div style={{width:22,height:22,borderRadius:4,background:col,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><span className="os" style={{fontSize:'.6rem',fontWeight:700,color:'#050a1a'}}>{h.win?'W':'L'}</span></div>
          <div style={{flex:1,textAlign:'left'}}><div className="os" style={{fontSize:'.6rem',color:`${gold}77`}}>{roundLabel[h.round]||h.round}</div><div className="os" style={{fontSize:'.78rem',fontWeight:600}}>{h.oppName}</div></div>
          <div className="os" style={{fontSize:'1.1rem',fontWeight:700,letterSpacing:3}}>{h.mg}-{h.og}</div>
          {h.pens&&<div className="raj" style={{fontSize:'.6rem',color:'rgba(200,220,240,.35)',fontWeight:500}}>(pen)</div>}
        </div>);})}
      </div>
      <button onClick={restart} className="btn-o" style={{padding:'14px 40px',fontSize:'1rem'}}>{'\u{1F504}'} {t.playAgain}</button>
    </div>)}

    <div className="os" style={{textAlign:'center',padding:'16px',color:`${gold}15`,fontSize:'.55rem',letterSpacing:4}}>{fk.length} FORMATIONS &middot; {CLUBS.length} CLUBS &middot; CHAMPIONS LEAGUE LEGENDS</div>
  </div>);
}
