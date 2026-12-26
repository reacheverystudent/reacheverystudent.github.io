'use strict';
/* Varsity teams, chapter suites, and who belongs to them. Everybody in here is invented and already one of the 16,240.
   Team sizes come from Miami's published participation counts, rounded, with runners counted once. */
const TEAMS=[ // name, players, who plays (m or w), where they practice
  ['football',132,'m','yager'],["men's basketball",15,'m','millett'],["women's basketball",15,'w','millett'],['volleyball',23,'w','millett'],['golf',11,'m','millett'],['baseball',44,'m','mckie'],['softball',21,'w','softball'],
  ["women's soccer",39,'w','soccer'],['field hockey',26,'w','hockeyf'],["men's track and cross country",55,'m','track'],["women's track and cross country",55,'w','track'],['tennis',9,'w','tennis'],
  ['ice hockey',30,'m','goggin'],['synchronized skating',39,'w','goggin'],["men's swimming and diving",35,'m','rec'],["women's swimming and diving",44,'w','rec']];
const VENUES={yager:['Yager Stadium','The gates are open, and somebody is running the stairs.'],millett:['Millett Hall','Shoes squeak somewhere past the lobby. Golf meets here too, before the vans leave for the course.'],mckie:['McKie Field','The infield is raked and nobody is allowed to step on it.'],softball:['The softball field','A pitching machine thumps away behind the dugout.'],soccer:['The soccer field','Cones everywhere, and a coach with a very loud voice.'],hockeyf:['The field hockey field','Wet turf, short sticks, and a drill that does not seem to end.'],track:['Rider Track','Somebody is on lap eleven and looks happy about it.'],tennis:['The tennis courts','Two people are rallying and have not missed in a while.'],goggin:['Goggin Ice Center','It is summer outside and winter in here.'],rec:['The Rec Center pool','It smells like chlorine, and everybody has wet hair.']};
const teamAt=v=>TEAMS.map((t,i)=>i).filter(i=>TEAMS[i][3]===v),onTeam=s=>s.tm==null?'':` On the ${TEAMS[s.tm][0]} team.`,inAth=t=>t!=null&&!/goggin|rec/.test(TEAMS[t][3]);

/* Chapters without a house. Sororities have suites inside the halls; small chapters share an office in Armstrong. */
const SUITES={'Richard Hall':['Alpha Delta Pi','Alpha Phi','Alpha Xi Delta','Gamma Phi Beta','Kappa Kappa Gamma','Alpha Kappa Alpha','Delta Sigma Theta','Sigma Lambda Gamma'],'Hamilton Hall':['Alpha Omicron Pi','Delta Gamma','Delta Zeta','Zeta Tau Alpha'],'MacCracken Hall':['Alpha Chi Omega','Chi Omega','Kappa Alpha Theta','Kappa Delta','Zeta Phi Beta'],'Minnich Hall':['Phi Mu','Phi Sigma Sigma'],'Scott Hall':['Delta Delta Delta','Pi Beta Phi'],
  Armstrong:['Alpha Phi Alpha','Alpha Psi Lambda','Omega Psi Phi','Phi Beta Sigma','Sigma Gamma Rho','Theta Nu Xi','Sigma Nu']};
const GREEK={Alpha:'Α',Beta:'Β',Gamma:'Γ',Delta:'Δ',Zeta:'Ζ',Theta:'Θ',Kappa:'Κ',Lambda:'Λ',Mu:'Μ',Nu:'Ν',Xi:'Ξ',Omicron:'Ο',Pi:'Π',Rho:'Ρ',Sigma:'Σ',Tau:'Τ',Phi:'Φ',Chi:'Χ',Psi:'Ψ',Omega:'Ω'},letters=n=>n.split(' ').map(w=>GREEK[w]||'').join('');
const suiteHall=a=>Object.keys(SUITES).find(h=>SUITES[h].includes(AREAS[a][0]))||'',suiteAreas=h=>(SUITES[h]||[]).map(n=>AREAS.findIndex(a=>a[0]===n)),suiteLine=a=>{const h=suiteHall(a);return h?h==='Armstrong'?', which shares an office in Armstrong':', with a suite in '+h:''};
/* Ten small chapters used to be one area, number 86. Its 27 students are the same people, each now in a chapter with a name. */
const OLD_AREAS=122,SMALL=86,smallOnes=()=>[SMALL,...AREAS.map((_,i)=>i).slice(OLD_AREAS)];
function growAreas(y){if(y?.a?.length===OLD_AREAS){const L=smallOnes(),n=L.reduce((s,i)=>s+AREAS[i][2],0),p=y.a[SMALL]/n;for(const i of L)y.a[i]=AREAS[i][2]*p}return y}

/* Which names go on which team or in which chapter. Names in EITHER fit both. */
const GUYS=new Set("Ethan Noah Liam Owen Mateo Caleb Andre Tyler Ben Diego Marcus Ravi Lucas Jack Cole Henry Darius Adam Will Logan Omar Theo Max Isaac Aiden Miles Eli Reid Kofi Gabe Seth Nate Joel Dean Adrian Ahmed Alec Alvin Amir Anders Anthony Arjun Arlo Asher August Austin Beau Beckett Bennett Bo Boaz Bryce Calvin Carlos Cesar Chance Chidi Christian Clay Colin Connor Cooper Cruz Cyrus Damon Dante Dawson Demetrius Desmond Devin Devon Dominic Donovan Dylan Edgar Emeka Emilio Emmett Enzo Evan Everett Ezra Felix Fernando Gavin George Gideon Graham Griffin Gus Hamza Harrison Hassan Holden Hudson Hugo Ike Isaiah Ismail Ivan Jace Jalen Jamal James Jasper Javier Jeremiah Jonah Juan Jude Julian Kareem Keegan Kenji Khalil Kieran Knox Kunal Kwame Landon Leon Leo Levi Lionel Lorenzo Louis Luis Luke Malachi Malik Marlon Mason Matteo Maximus Miguel Moses Muhammad Naveen Neil Nico Nikhil Nolan Obi Oliver Orion Oscar Pascal Pedro Peter Pranav Preston Rafael Raj Rhett Rhys Rohan Roman Ronan Roy Ryder Santiago Sawyer Shane Silas Simon Solomon Soren Sterling Suresh Tariq Tobias Tomas Tony Trevor Trey Tristan Tuan Victor Vikram Vince Wade Walker Wells Wesley Winston Wyatt Xavier Yusuf Zach Zain Zander Zeke Zion".split(' ')),
  EITHER=new Set("Jordan Kai Mei Sam Wei Drew Quinn Yuki Ari Ayo Akira Blake Cameron Carter Charlie Dakota Dana Eden Ellis Emerson Finley Frankie Harper Haven Hayden Hyun Jaime Jess Jin Kendall Linh Micah Minh Noor Parker Perry Phoenix Reese Remy Rene Riley River Rory Rowan Sage Sasha Sky Sunny Tatum Tenzin Wren Jade Mika".split(' ')),
  suits=(s,k)=>{const n=s.name.split(' ')[0];return EITHER.has(n)||GUYS.has(n)===(k==='m')};
/* Runs once the class is dealt out. With swap set, chapters get members whose names fit: an off-campus student trades places with another. */
function joinUp(a,seed,swap){const r=rng(seed+77);
  if(swap){const co=AREAS.findIndex(q=>q[0]==='Alpha Psi Lambda'),kind=AREAS.map((q,i)=>q[1]!==1||i===co?'':i>=69&&i<OLD_AREAS||/Sigma Theta|Gamma Rho|Lambda Gamma|Nu Xi|Phi Beta$/.test(q[0])?'w':'m'),pool={m:[],w:[]};
    for(const s of a)if(AREAS[s.area][1]===2&&!EITHER.has(s.name.split(' ')[0]))pool[suits(s,'m')?'m':'w'].push(s);
    for(const s of a){const k=kind[s.area];if(!k||suits(s,k))continue;const L=pool[k];if(!L.length)continue;const i=r()*L.length|0,q=L[i];L[i]=L[L.length-1];L.pop();[s.area,q.area]=[q.area,s.area]}}
  const n=TEAMS.map(()=>0);for(const s of a)if(s.tm!=null)n[s.tm]++;
  TEAMS.forEach((t,i)=>{while(n[i]<t[1]){const s=a[r()*a.length|0];if(s.tm==null&&suits(s,t[2])){s.tm=i;n[i]++}}})}

/* ---------- the athletic fields, north of everything ---------- */
function athMap(wk){
  const m=new GameMap('ath','The athletic fields',80,60),g=m.g,r=rng(61),late=wk>=5,W=m.w,H=m.h,L='#f4f7ee';
  R(g,late?"#8aa04c":"#6fa24c",0,0,W*T,H*T);for(let i=0;i<W*H;i++)R(g,r()<.5?(late?"#788f41":"#5f9142"):(late?"#a5b25c":"#86b95e"),r()*W*T,r()*H*T,r()<.4?2:1,1);
  const path=new Set,box=(x,y,w,h,c=L)=>{R(g,c,x,y,w,2);R(g,c,x,y+h-2,w,2);R(g,c,x,y,2,h);R(g,c,x+w-2,y,2,h)},lay=(x,y,w,h)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)path.add((x+i)+','+(y+j))};
  lay(38,14,3,46);lay(4,14,72,2);lay(4,31,40,2);lay(4,46,72,2);for(const x of[4,74])lay(x,16,2,30);m.surf=(x,y)=>path.has(x+','+y)?'brick':'grass';brickPath(g,path);
  const mown=(x,y,w,h,a,b)=>{for(let i=0;i<w;i+=2)R(g,(i/2)%2?a:b,(x+i)*T,y*T,Math.min(2,w-i)*T,h*T)};
  const oval=(x,y,w,h,c)=>{g.fillStyle=c;for(let j=0;j<h;j++){const q=h/2,d=q-Math.sqrt(Math.max(0,q*q-(j+.5-q)**2));g.fillRect(x+d|0,y+j,w-2*d|0,1)}};
  // Rider Track
  oval(5*T,3*T,30*T,10*T+8,'#a8452f');for(let k=1;k<4;k++){oval(5*T+k*7,3*T+k*7,30*T-k*14,10*T+8-k*14,'#e8d9cc');oval(5*T+k*7+1,3*T+k*7+1,30*T-k*14-2,10*T+6-k*14,'#a8452f')}oval(5*T+28,3*T+28,30*T-56,10*T+8-56,late?'#7fa04a':'#69a34c');R(g,'#e6cf9a',17*T,7*T,60,12);
  // soccer
  mown(45,3,28,10,'#65a04a','#73ae55');box(45*T,3*T,28*T,10*T);R(g,L,59*T-1,3*T,2,10*T);for(let a=0;a<120;a++){const q=a/120*6.283;R(g,L,59*T+Math.cos(q)*26,8*T+Math.sin(q)*26,2,2)}for(const x of[45,70.5])box(x*T,5.5*T,2.5*T,5*T);for(const[x,q]of[[44,0],[73,1]]){for(let j=0;j<40;j+=5)R(g,'rgba(255,255,255,.6)',x*T,7*T-4+j,T,1);R(g,'#fff',x*T,7*T-6,T,3);R(g,'#fff',x*T,7*T+36,T,3);m.block(x,7,1,2)}
  // field hockey, on blue turf
  R(g,'#2c6b52',7*T-6,18*T-6,28*T+12,11*T+12);R(g,'#2f6f9f',7*T,18*T,28*T,11*T);box(7*T,18*T,28*T,11*T);for(const q of[.25,.5,.75])R(g,L,(7+28*q)*T,18*T,2,11*T);g.fillStyle=L;for(const[x,s]of[[7,1],[35,-1]])for(let a=0;a<70;a++){const q=-1.57+a/70*3.14;g.fillRect(x*T+s*Math.cos(q)*56|0,23.5*T+Math.sin(q)*56|0,2,2)}
  // tennis, two courts
  R(g,'#2c6b52',65*T,18*T,8*T,12*T);for(const y of[18.7,24.7]){R(g,'#3f6fa0',66*T,y*T,6*T,4.6*T);box(66*T,y*T,6*T,4.6*T);R(g,L,69*T-1,y*T,2,4.6*T);R(g,L,66*T,(y+2.3)*T,6*T,1);R(g,'#22303c',69*T-2,y*T-4,3,4.6*T+8)}m.block(69,18,1,12);
  // the two diamonds
  const diamond=(x,y,w,h)=>{mown(x,y,w,h,'#65a04a','#73ae55');const cx=(x+w/2)*T,by=(y+h)*T-12;for(let j=0;j<74;j++)R(g,'#c08a5a',cx-Math.min(j,74-j)*1.5,by-74+j,Math.min(j,74-j)*3,1);for(let j=0;j<42;j++)R(g,'#6aa54e',cx-Math.min(j,42-j)*1.3,by-58+j,Math.min(j,42-j)*2.6,1);for(const[a,b]of[[0,-6],[50,-38],[-54,-38],[0,-70]])R(g,'#fff',cx+a,by+b,5,5);R(g,'#c08a5a',cx-5,by-40,12,8);box(x*T,y*T,w*T,h*T,'#3a5a48');for(const s of[-1,1]){const X=cx+s*(w*T/2-44)-24;R(g,'#2b1a24',X,(y+h)*T-26,48,18);R(g,'#8e1a2b',X-2,(y+h)*T-32,52,8);m.block(X/T|0,y+h-2,4,1)}};
  diamond(6,48,28,10);diamond(46,48,28,10);
  // Yager Stadium, seen from above
  {const X=45*T,Y=18*T,w=18*T,h=26*T;R(g,'rgba(30,30,10,.25)',X-4,Y+h-2,w+8,10);R(g,'#2b1a24',X-2,Y-2,w+4,h+4);R(g,'#8f949e',X,Y,w,h);for(let i=0;i<9;i++){R(g,i%2?'#b9bec8':'#9aa0ab',X+4,Y+4+i*20,52,18);}for(let j=4;j<h-4;j+=6){R(g,j%12?'#a9404a':'#8e1a2b',X+4,Y+j,56,4);R(g,j%12?'#c5cad3':'#aab0bb',X+w-60,Y+j,56,4)}const a=X+68,fw=w-136;R(g,late?'#7fa04a':'#5f9a45',a-4,Y+10,fw+8,h-20);R(g,'#8e1a2b',a,Y+16,fw,34);R(g,'#8e1a2b',a,Y+h-50,fw,34);for(let k=0;k<11;k++)R(g,L,a,Y+50+k*(h-102)/10,fw,2);box(a,Y+14,fw,h-28);label(g,'M',a+fw/2,Y+h/2-6);for(const q of[Y+8,Y+h-16]){R(g,'#f2d06b',a+fw/2-16,q,32,3);R(g,'#f2d06b',a+fw/2-16,q-8,3,10);R(g,'#f2d06b',a+fw/2+13,q-8,3,10)}label(g,'YAGER STADIUM',X+w/2,Y-18);m.block(45,18,18,26);R(g,'#7d1626',X-3,31*T,8,32)}
  // Millett Hall
  {const X=8*T,w=26*T,B=45*T,Y=35*T;R(g,"rgba(30,30,10,.25)",X-3,B-6,w+6,8);R(g,'#c9ced6',X+20,Y-22,w-40,24);R(g,'#e6e9ee',X+20,Y-22,w-40,5);roof(g,X,Y,w,22);brick(g,X,Y+22,w,B-Y-28,'#a33b35');R(g,"#d8cbbb",X-1,B-10,w+2,8);for(let i=0;i<13;i++)if(Math.abs(i-6)>1){R(g,'#f6f0e8',X+13+i*30,Y+40,18,64);R(g,'#2f4a68',X+15+i*30,Y+42,14,60);R(g,'#7ba3c4',X+16+i*30,Y+43,4,58)}const D=21*T+8;R(g,'#f6f0e8',D-50,Y+34,100,8);columns(g,D-46,Y+42,4,29,B-Y-52);for(const o of[-17,1]){R(g,'#7d1626',D+o,B-40,16,34);R(g,'#2f4a68',D+o+2,B-36,12,16)}label(g,'MILLETT HALL',D,Y+4);m.block(8,34,26,11);m.lights.push([D,B-14,70])}
  // where each team gathers
  for(const[v,x,y,w,h,s,zx,zy,zw,zh]of[['yager',44,30,1,3,0,36,24,8,18],['millett',21,44,1,1,0,10,45,22,4],['track',20,13,1,1,1,6,4,28,9],['soccer',58,13,1,1,1,46,4,26,9],['hockeyf',20,17,1,1,1,8,18,26,11],['tennis',68,17,1,1,1,65,18,8,12],['softball',20,48,1,1,1,7,49,26,8],['mckie',60,48,1,1,1,47,49,26,8]]){
    if(s){const X=x*T,Y=y*T;R(g,'#5a3422',X+6,Y-8,3,24);label(g,VENUES[v][0].replace(/^The /,'').toUpperCase(),X+8,Y-14,'#fff','#3c5a48');m.block(x,y)}m.use('team',VENUES[v][0].replace(/^The/,'the'),x,y,w,h,{v});m.zone(v,VENUES[v][0],zx,zy,zw,zh)}
  m.block(44,30,1,3);addGate(m,'ath','S','qN',[38,59,3,1],[36,57]);busStop(m,42,49);
  const ok=(x,y)=>x>0&&y>1&&x<W-1&&y<H-1&&![[-1,0],[0,0],[1,0],[0,1],[0,-1]].some(([a,c])=>path.has((x+a)+','+(y+c))||m.isSolid(x+a,y+c))&&!m.zones.some(z=>x>=z.x-2&&x<=z.x+z.w+1&&y>=z.y-2&&y<=z.y+z.h+1)&&!(x>5&&x<35&&y>30);
  for(let i=0,n=0;i<900&&n<44;i++){const x=1+r()*(W-2)|0,y=2+r()*(H-3)|0;if(!ok(x,y)||m.trees.some(t=>Math.hypot(t.x/T-x,t.y/T-y)<3))continue;m.trees.push({x:x*T+8,y:y*T+14,k:n++%40});m.block(x,y)}
  for(const y of[14,31,46])for(let x=9;x<76;x+=13){if(y===46&&x===22||m.isSolid(x,y-1)||path.has(x+','+(y-1))||m.isSolid(x,y))continue;const X=x*T+6,Y=(y-1)*T;R(g,"#2b1a24",X,Y-20,3,34);R(g,"#2b1a24",X-3,Y-28,9,10);R(g,"#ffe9a8",X-1,Y-26,5,6);m.block(x,y-1);m.lights.push([X+1,Y-22,58,1])}
  m.zone('ath','The athletic fields',0,0,W,H);return m}
/* Goggin and the Rec Center stand in the quads they are really next to. */
function venueFace(m,b){const g=m.g,X=b.x*T,W=b.w*T,B=(b.y+b.h)*T,Y=B-96,D=b.dx*T+8,ice=b.v==='goggin';R(g,"rgba(30,30,10,.25)",X-3,B-6,W+6,8);R(g,'#59606e',X-3,Y-14,W+6,18);R(g,'#7d8593',X-3,Y-14,W+6,4);brick(g,X,Y+4,W,88,'#a33b35');R(g,"#d8cbbb",X-1,B-10,W+2,8);
  for(let i=0;i<W/28-1;i++){const x=X+10+i*28;if(Math.abs(x+9-D)<32)continue;R(g,'#f6f0e8',x-1,Y+17,20,56);R(g,ice?'#4d7ea6':'#3f8f96',x+1,Y+19,16,52);R(g,ice?'#cfe6f3':'#a8dfe0',x+2,Y+20,5,50)}
  R(g,'#f6f0e8',D-30,Y+20,60,72);R(g,'#2f4a68',D-26,Y+24,52,26);R(g,ice?'#cfe6f3':'#a8dfe0',D-24,Y+26,20,22);for(const o of[-17,1]){R(g,'#7d1626',D+o,B-40,16,34);R(g,'#2f4a68',D+o+2,B-36,12,14)}label(g,ice?'GOGGIN ICE CENTER':'REC CENTER',D,Y-2);
  m.block(b.x,b.y,b.w,b.h);m.use('team',ice?'Goggin Ice Center':'the Rec Center pool',b.dx,b.dy,1,1,{v:b.v});m.lights.push([D,B-20,60,1])}
