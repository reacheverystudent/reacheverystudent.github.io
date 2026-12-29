'use strict';
/* Armstrong Student Center, three floors, simplified from two sources: the architects' plans of April 2010 on Miami's site (the west side
   and the overall shape) and the visitor maps of February 2024 (the east wing and the theater as built). About four feet to a tile,
   north is up, no room numbers. Food counters are made up. */
const isAsc=id=>id.slice(0,3)==='asc',ascFloor=id=>+(id[3]||1),ASC_NAME=['','Armstrong Student Center','Armstrong, second floor','Armstrong, third floor'];
const ASC_AT={hale:[80.5,30.8],jane:[56.5,55.8],ian:[29.5,31.4],andrew:[11.5,39.6],in:[52,57],lift:[57,38],lift2:[57,29],lift3:[57,36]};
function ascMap(f){return f===2?ascTwo():f===3?ascThree():ascOne()}
/* Floor is carved out of solid building, then every edge gets its wall. */
function carved(id,name,w,h){const m=new GameMap(id,name,w,h),g=m.g,K=new Map,key=(x,y)=>x+','+y;R(g,'#2b1620',0,0,w*T,h*T);m.block(0,0,w,h);
  m.cut=(x,y,W,H,k='tile')=>{for(let j=y;j<y+H;j++)for(let i=x;i<x+W;i++){K.set(key(i,j),k);m.block(i,j,1,1,0)}};
  m.fill=(x,y,W,H)=>{for(let j=y;j<y+H;j++)for(let i=x;i<x+W;i++){K.delete(key(i,j));m.block(i,j)}};
  m.surf=(x,y)=>{const k=K.get(key(x,y));return k==='wood'||k==='carpet'||k==='red'?k==='red'?'carpet':k:'tile'};
  m.disc=(x,y,r,k)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=(r+.3)*(r+.3)){K.set(key(x+i,y+j),k);m.block(x+i,y+j,1,1,k==='void'?1:0)}};
  m.open=(x,y,W,H)=>{for(let j=y;j<y+H;j++)for(let i=x;i<x+W;i++)K.set(key(i,j),'void')}; // a balcony looking down
  m.done=()=>{const fl=(x,y)=>K.has(key(x,y)),vo=(x,y)=>K.get(key(x,y))==='void',P={tile:["#e3d6c6","#d3c3b1",'tile'],wood:["#b98753","#a07042",'wood'],check:["#f4eee7","#2f3440",'check'],carpet:["#8b98a8","#7a8798",'carpet'],brown:["#6b584c","#5b4a40",'carpet'],red:["#8a4a50","#7a3f46",'carpet'],sand:["#d8c4a6","#c8b08e",'tile']};
    for(const[k,v]of K){const[x,y]=k.split(',').map(Number);if(v==='void'){m.block(x,y);floorTiles(g,x,y,1,1,'#8d8074','#7f7267','tile');R(g,'rgba(30,14,30,.45)',x*T,y*T,T,T)}else floorTiles(g,x,y,1,1,...P[v])}
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x*T,Y=y*T;if(!fl(x,y)){const nr=[-2,-1,0,1,2].some(a=>[-2,-1,0,1,2].some(b=>fl(x+a,y+b)));if(!nr)continue;R(g,'#5a2a30',X,Y,T,T);R(g,'#66333a',X,Y,T,2);if(fl(x+1,y))R(g,'#7d3d42',X+12,Y,4,T);if(fl(x-1,y))R(g,'#7d3d42',X,Y,4,T);if(fl(x,y-1))R(g,'#7d3d42',X,Y,T,4)}
      else if(vo(x,y)){for(const[a,b,rx,ry,rw,rh]of[[1,0,12,0,4,16],[-1,0,0,0,4,16],[0,-1,0,0,16,4],[0,1,0,10,16,5]])if(fl(x+a,y+b)&&!vo(x+a,y+b)){R(g,'#f3ece4',X+rx,Y+ry,rw,rh);R(g,'#b9a996',X+rx,Y+ry+rh-1,rw,1)}}}
    for(let y=1;y<h;y++)for(let x=0;x<w;x++)if(fl(x,y)&&!vo(x,y)&&!fl(x,y-1)){const X=x*T,Y=(y-1)*T;R(g,"#efe2d3",X,Y-6,T,22);R(g,"rgba(255,255,255,.5)",X,Y-6,T,2);R(g,"#8e1a2b",X,Y+9,T,3);R(g,"#6e4a38",X,Y+13,T,3);R(g,"rgba(40,10,20,.2)",X,Y+16,T,3)}};
  m.pillar=(x,y)=>{const X=x*T,Y=y*T;R(g,'rgba(40,10,20,.22)',X+2,Y+13,14,4);R(g,'#f6f0e8',X+3,Y-14,10,28);R(g,'#d2c6ba',X+11,Y-14,2,28);R(g,'#fff',X+1,Y-16,14,4);R(g,'#d9cec2',X+1,Y+11,14,4);m.block(x,y)};
  m.lift=([x,y])=>{R(g,"#2b1a24",x*T-2,y*T-10,36,26);R(g,"#aab3bf",x*T,y*T-8,15,24);R(g,"#c5ccd6",x*T+17,y*T-8,15,24);R(g,"#7d8896",x*T+15,y*T-8,2,24);R(g,"#e4b84a",x*T+35,y*T+2,2,3);m.use('lift','Take the elevator',x,y,2,1);label(g,'FLOOR '+ascFloor(id),x*T+16,y*T-20,'#fff','#46607e')};
  m.doorway=(x,y,w=1)=>{for(let i=0;i<w;i++){R(g,'#c7a27a',(x+i)*T,y*T,T,T);R(g,'#a8845d',(x+i)*T,y*T+13,T,2)}};return m}
/* Draws with the coordinates of the 2024 maps, moved to where that part sits in the whole building. */
const moved=(m,a,b)=>({g:m.g,cut:(x,y,...r)=>m.cut(x+a,y+b,...r),open:(x,y,...r)=>m.open(x+a,y+b,...r),block:(x,y,...r)=>m.block(x+a,y+b,...r),use:(t,l,x,y,...r)=>m.use(t,l,x+a,y+b,...r),zone:(k,n,x,y,...r)=>m.zone(k,n,x+a,y+b,...r),pillar:(x,y)=>m.pillar(x,y),
  on(){m.g.save();m.g.translate(a*T,b*T);const p=m.block;m.block=(x,y,...r)=>p.call(m,x+a,y+b,...r);return()=>{m.block=p;m.g.restore()}}});
const ascSign=(g,t,x,y,c='#46607e')=>label(g,t,x*T,y*T,'#fff',c);
function ascStairs(m,x,y,w,h,flat){const g=m.g;for(let i=0;i<(flat?w:h)*16/12;i++)flat?R(g,i%2?'#cdbfae':'#e9ded0',x*T+i*12,y*T,12,h*T):R(g,i%2?'#cdbfae':'#e9ded0',x*T,y*T+i*12,w*T,Math.min(12,h*T-i*12));R(g,'#7d1626',x*T-3,y*T,4,h*T);R(g,'#7d1626',(x+w)*T-1,y*T,4,h*T);m.block(x,y,w,h)}
/* Makes a staircase work: walk onto its open end (the bottom row, or the top row when top is set) or use it from beside it. */
function flight(m,x,y,w,h,top,to,tx,ty,way){const g=m.g,r=top?y:y+h-1;m.block(x,r,w,1,0);m.doors.push({x,y:r,w,h:1,to,tx,ty,stair:1});m.use('stairs','Take the stairs '+way,x,y,w,h,{go:[to,tx,ty]});
  const X=(x+w/2)*T|0,Y=(top?y+1.9:y+h-1.9)*T|0,d=way==='up'?-1:1;for(let i=0;i<6;i++)R(g,'#8e1a2b',X-i,Y+d*(6-i)-1,i*2+1,1);R(g,'#8e1a2b',X-1,way==='up'?Y-2:Y-7,3,8);label(g,'STAIRS '+way.toUpperCase(),X,top?Y+10:Y-21,'#fff','#46607e')}
const ascDisc=(g,x,y,r,c)=>{g.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j)|0;g.fillRect(x-w,y+j,w*2,1)}};
function ascCounter(m,x,y,w,c,t,k){F.counter(m,x,y,w,c);ascSign(m.g,t,x+w/2,y-1.4,c);if(k)m.use('food','Order at '+t.toLowerCase().replace(/(^|\s)\S/g,q=>q.toUpperCase()),x,y,w,1,{k})}
/* Harry T. Wilks Theater, from Andrew's photos: a curved wooden stage with a white front, two stepped aisles, red seats,
   and a raised ring of seats behind a white wall with a wooden rail. The stage is to the west. */
function ascWilks(m){const g=m.g,px=(c,x,y,w,h)=>R(g,c,x*T|0,y*T|0,w,h);
  // the raised ring is concrete
  const CON=(x,y,w,h)=>floorTiles(g,x,y,w,h,'#a79d90','#978d81','tile');CON(34,3,14,3);CON(34,19,14,3);CON(44,6,3,13);
  for(let x=34;x<47;x+=1)for(const y of[1,23])px('rgba(255,255,255,.05)',x,y,8,2);
  // wings, back wall and screen
  px('#17131d',28,1,6*T,4.5*T);px('#17131d',28,19,6*T,5*T);for(let i=0;i<16;i++){px('#262030',28+i*.375,1,2,4.5*T);px('#262030',28+i*.375,19,2,5*T)}m.block(28,1,6,5);m.block(28,19,6,5);
  // stage: wood, bowed toward the seats, with the white front
  for(let y=5.5*T;y<19*T;y++){const t=(y/T-12.25)/6.75,b=(33.2+1.5*(1-t*t))*T|0;R(g,'#3a2a24',28*T,y,b-28*T+7,1);R(g,'#f1ece4',28*T,y,b-28*T+5,1);R(g,(y>>2)%2?'#a8582c':'#b5653a',28*T+12,y,b-28*T-12,1);if(y%23===0)R(g,'#8c4522',28*T+12,y,b-28*T-12,1)}
  R(g,'#efeae2',28*T,5.5*T,12,13.5*T);R(g,'#8fc3ea',28*T+3,8*T,6,8.5*T);R(g,'#c9e5f8',28*T+3,8*T,2,8.5*T);R(g,'rgba(160,210,245,.25)',28*T+12,8*T,30,8.5*T);
  m.block(28,6,6,13);m.block(34,9,1,7);
  const box=(c,x,y,w,h)=>{px('#1a1420',x,y,w+2,h+2);R(g,c,x*T+1|0,y*T+1|0,w,h)};
  box('#2b2630',29.2,6,9,12);box('#2b2630',29.2,17.4,9,12);                                                    // speakers
  for(const y of[7,18.4]){box('#f7f3ee',32,y-.6,7,13);['#2f5d8a','#e2a32e','#d1495b'].forEach((c,k)=>R(g,c,32*T+3,(y-.6)*T+6+k*2|0,4,1))} // banners
  box('#c8102e',30.6,9,6,20);R(g,'#f7f3ee',30.6*T+4|0,9*T+3,3,16);                                                // keyboard
  ascDisc(g,30.6*T|0,12.6*T|0,6,'#2b1a24');ascDisc(g,30.6*T|0,12.6*T|0,5,'#c9ced6');ascDisc(g,31.3*T|0,11.8*T|0,4,'#8e1a2b');ascDisc(g,31.3*T|0,13.4*T|0,4,'#8e1a2b');ascDisc(g,30*T,11.6*T|0,3,'#e4b84a');ascDisc(g,30*T,13.6*T|0,3,'#e4b84a'); // drums
  for(const[x,y]of[[32.8,10],[33,12.2],[32.8,14.6]]){px('#1a1420',x,y,7,2);px('#1a1420',x+.18,y,1,10);px('#1a1420',x+.05,y+.6,5,1)}
  // seats: d is where the red back is. 0 right, 1 up, 2 down
  const seat=(X,Y,d)=>{X|=0;Y|=0;R(g,'#241c22',X,Y,13,14);if(d===0){R(g,'#4a4650',X+1,Y+1,5,12);R(g,'#d4483f',X+5,Y+1,7,12);R(g,'#e5675c',X+10,Y+1,2,12);R(g,'#a4683a',X+2,Y,6,2)}else if(d===1){R(g,'#d4483f',X+1,Y+1,11,7);R(g,'#e5675c',X+1,Y+1,11,2);R(g,'#4a4650',X+1,Y+8,11,5)}else{R(g,'#4a4650',X+1,Y+1,11,4);R(g,'#d4483f',X+1,Y+4,11,9);R(g,'#8e1a2b',X+1,Y+10,11,3)}};
  // the floor seats, curved round the stage, with a carpeted aisle on each side of the middle block
  for(const y of[9,15])for(let x=36;x<43;x++){px('#54443a',x,y,T,T);px('#7c685a',x,y,2,T);px('#f0dcae',x+.2,y+.35,3,5)}
  for(let i=0;i<7;i++)for(const y of[7,8,10,11,12,13,14,16,17]){const k=y-12;seat((36+i)*T+4-k*k*.28,y*T+1,0);m.block(36+i,y)}
  // the ring: three rows on the sides, three at the back
  for(let r=0;r<3;r++){for(let x=34;x<44;x++){seat(x*T+1,(3+r)*T-1,1);m.block(x,3+r);if(x<35||x>36){seat(x*T+1,(19+r)*T+2,2);m.block(x,19+r)}}for(const y of[7,8,10,11,12,13,14,16,17]){seat((44+r)*T+1,y*T+1,0);m.block(44+r,y)}}
  for(const y of[9,15])for(let x=43;x<47;x++){px('#54443a',x,y,T,T);px('#7c685a',x,y,2,T);px('#f0dcae',x+.2,y+.35,3,5)}
  for(let y=19;y<22;y++){px('#54443a',35,y,2*T,T);px('#7c685a',35,y,2*T,2);px('#f0dcae',35.8,y+.4,6,2)}m.block(44,3,3,4);m.block(44,18,3,4);seat(44.3*T,4*T,1);seat(45*T,5*T,0);seat(44.3*T,20*T,2);seat(45*T,19*T,0);
  // the white wall under the ring, and the wooden rail
  R(g,'#f1ece4',34*T,6*T+4,9.4*T,11);for(let x=34;x<43;x+=1.5)px('#dcd4c8',x+.15,6.4,18,7);R(g,'rgba(30,15,25,.3)',34*T,6*T+15,9*T,3);m.block(34,6,10,1);
  const rail=(x,y,w,h)=>{R(g,'#5a4a40',x*T-1|0,y*T-1|0,w+2,h+3);R(g,'#c4682c',x*T|0,y*T|0,w,h);R(g,'#e08c4c',x*T|0,y*T|0,w>h?w:1,w>h?1:h)};
  const bars=(x,y,w)=>{for(let i=0;i<w;i+=4)px('#4a4048',x+i/16,y,1,6)};
  bars(34,6,9.4*T);rail(34,5.95,9.2*T,3);for(let i=0;i<4;i++)rail(43.1+i*.17,6.1+i*.2,5,4);rail(43.7,6.9,3,2.1*T);rail(43.7,10,3,5*T);rail(43.7,16,3,2.1*T);for(let i=0;i<4;i++)rail(43.6-i*.17,18.1+i*.17,5,4);
  bars(37,18.75,6.3*T);rail(37,18.7,6.2*T,3);bars(34,18.75,T);rail(34,18.7,T,3);m.block(43,7,1,2);m.block(43,10,1,5);m.block(43,16,1,2);m.block(37,18,7,1);m.block(34,18,1,1);
  for(const x of[37,38.5,40,41.5,43,44.5])for(const y of[.4]){px('#f6f1ea',x,y,12,20);px('#d9d0c5',x+.6,y,2,20)}for(const y of[2.5,5.5,10.6,13,16.8,20])px('#f6f1ea',47.5,y,8,22),px('#d9d0c5',47.5,y,2,22);
}
/* What you see from the back row. n is how many came. Everybody in it is made up. */
function wilksScene(c,n){const g=c.getContext('2d'),W=600,H=330;g.imageSmoothingEnabled=false;let q=41;const rnd=()=>(q=q*16807%2147483647)/2147483647,F=(k,x,y,w,h)=>{g.fillStyle=k;g.fillRect(x|0,y|0,Math.ceil(w),Math.ceil(h))},poly=(k,...p)=>{g.fillStyle=k;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.fill()},oval=(k,x,y,a,b)=>{for(let j=-b;j<=b;j+=3){const w=a*Math.sqrt(Math.max(0,1-j*j/b/b));F(k,x-w-w%3,y+j,w*2,3)}};
  F('#8f8578',0,0,W,H);F('#cfc6bd',0,0,W,120);for(let i=0;i<26;i++){const a=Math.PI*(i/25),x=300-Math.cos(a)*285,y=96-Math.sin(a)*84;F('#fff',x,y,8,3);F('#fffbe6',x+1,y,6,2)}
  oval('#e9e2da',300,72,246,48);oval('#120f1a',300,72,238,44);for(let i=0;i<7;i++)F('#1e1a29',130+i*50,50+i%3*14,40,6);for(const[x,y]of[[150,62],[232,44],[340,38],[430,58],[380,82],[210,86]]){F('#fff',x,y,24,3);F('#8f8a9c',x,y+3,24,1)}for(let i=0;i<9;i++)F('#2c2736',222+i*18,102,9,8);
  F('#e4ddd3',0,118,W,60);for(let x=8;x<W;x+=58)if(x<170||x>410){F('#f5f0e9',x,112,34,60);F('#d2c8bc',x+30,112,4,60)}
  F('#17131d',172,108,46,64);F('#17131d',382,108,46,64);for(let i=0;i<8;i++){F('#262030',174+i*6,108,2,64);F('#262030',384+i*6,108,2,64)}F('#efe9e0',218,106,164,62);F('#8fc3ea',244,116,112,40);F('#bfe0f6',244,116,112,12);for(let i=0;i<9;i++)F('#e3f2fb',250+rnd()*90,122+rnd()*22,18,3);
  // stage
  for(let y=0;y<17;y++){const w=88+y*1.3;F(y%4<2?'#b5653a':'#a8582c',300-w,166+y,w*2,1)}for(let i=-112;i<112;i+=2){const d=(1-i*i/12544)*7;F('#f1ece4',300+i,182+d-3,2,15);F('#c8beb0',300+i,194+d-3,2,2)}g.fillStyle='#4a4048';g.font='bold 9px monospace';g.textAlign='center';g.fillText('HARRY T. WILKS THEATER',300,196);
  F('#1a1420',206,140,9,28);F('#1a1420',385,140,9,28);for(const x of[190,398]){F('#f7f3ee',x,138,13,34);['#2f5d8a','#e2a32e','#d1495b','#3c7a57'].forEach((k,i)=>F(k,x+2,154+i*3,9,2))}F('#c8102e',240,160,24,4);F('#1a1420',250,164,2,12);F('#c9ced6',284,158,14,10);F('#8e1a2b',279,160,7,8);F('#8e1a2b',297,160,7,8);F('#e4b84a',276,154,9,2);F('#e4b84a',298,153,9,2);for(const x of[268,322,350]){F('#1a1420',x,160,9,3);F('#1a1420',x+4,163,1,12)}
  const who=()=>[rnd()*6|0,rnd()*7|0,rnd()*3|0,rnd()*10|0,rnd()*5|0];g.drawImage(sprite(who(),0,0),328,152);
  // every place to sit, front to back
  const S=[],HAIR=['#2b1a14','#4a2c1c','#6b4423','#a8773f','#d9b264','#8a3b1f','#1c1418'],TOP=['#c8102e','#f3f1ee','#2f5d8a','#6b7a8c','#3c7a57','#e2a32e','#d98aa0','#7a5fa0','#46505e'],row=(x0,x1,y,s)=>{const k=Math.floor((x1-x0)/s);for(let i=0;i<k;i++)S.push([x0+i*(x1-x0)/k,y,s])};
  F('#5b4a40',120,205,360,125);for(let r=0;r<9;r++){const t=r/8,y=207+t*70+t*t*16,s=9+t*8,w=122+t*96,a=w*.42;F('#6b584c',300-w,y+s*.7,w*2,s*.55);for(const x of[300-a-s*.9,300+a-s*.1]){F('#7c685a',x,y+s*.6,s,s*.6);F('#f0dcae',x+s*.3,y+s*.9,s*.4,2)}row(300-w,300-a-s,y,s);row(300-a+2,300+a-2,y,s);row(300+a+s,300+w,y,s)}
  // the ring on both sides: wall, rail, seats
  for(const z of[-1,1]){const X=x=>300+z*x;poly('#f1ece4',[X(112),168],[X(232),262],[X(232),300],[X(118),204]);poly('#8f8578',[X(112),164],[X(300),164],[X(300),330],[X(236),300],[X(232),258]);for(let i=0;i<30;i++){const t=i/29;F('#4a4048',X(112+t*120),158+t*92,2,14)}poly('#c4682c',[X(110),156],[X(116),156],[X(238),250],[X(230),252])}
  const side=[];for(let r=0;r<3;r++)for(let i=0;i<13;i++){const t=(i/13)**1.15,s=8+t*9;for(const z of[-1,1])side.push([300+z*(126+r*26+t*(112+r*6))-s/2,152-r*7+t*(86-r*4),s])}side.sort((a,b)=>a[1]-b[1]);
  const seatOf=([x,y,s])=>{F('#2b1a24',x,y,s-1,s);F('#d4483f',x+1,y,s-3,s*.75);F('#e5675c',x+1,y,s-3,2)},person=([x,y,s])=>{const w=s-2;F(TOP[rnd()*9|0],x+.5,y-s*.12,w,s*.75);const h=HAIR[rnd()*7|0];F(h,x+w*.2,y-s*.62,w*.65,s*.55);if(rnd()<.45)F(h,x+w*.18,y-s*.3,w*.7,s*.5);else F(['#f0c8a0','#c68a5c','#8a5a3c'][rnd()*3|0],x+w*.36,y-s*.12,w*.32,s*.12)};
  const back=[];for(let i=0;i<22;i++)back.push([18+i*26,308+Math.abs(i-10.5)*-1.4,25]);
  const all=S.concat(side),p=Math.min(1,n/500),want=new Set(all.map((s,i)=>[i/all.length*.55+rnd()*.6,i]).sort((a,b)=>a[0]-b[0]).slice(0,Math.min(all.length,Math.max(n>0?1:0,n<all.length*.6?n:Math.round(p*all.length)))).map(a=>a[1]));
  all.forEach((s,i)=>{seatOf(s);if(want.has(i))person(s)});
  for(let x=60;x<540;x+=9)F('#4a4048',x,290+(1-((x-300)/250)**2)*8,2,22);for(let x=62;x<540;x+=2)F('#c4682c',x,286+(1-((x-300)/250)**2)*8,2,5);
  back.forEach((s,i)=>{seatOf(s);if(rnd()<p*1.1||n>0&&i===11)person(s)})}
function ascOne(){
  const m=carved('asc',ASC_NAME[1],128,64),g=m.g,e=moved(m,28,12);
  m.cut(16,9,26,27,'sand');m.cut(15,36,27,10);m.cut(4,33,11,10,'wood');m.cut(41,28,1,8);          // the dining hall, South Hall, the chicken counter's corner
  m.cut(42,39,46,8);m.cut(42,29,11,10);                                                           // welcome desk and theater lobby
  m.cut(36,49,31,10,'wood');for(const x of[38,44,50,56,61])m.cut(x,47,3,2,'wood');m.cut(50,59,4,3); // Shade Family Room, between its pillars
  e.cut(28,1,20,23,'brown');e.cut(35,24,6,3,'brown');e.cut(50,12,10,15);e.cut(53,9,4,3);e.cut(53,35,4,3);
  e.cut(60,4,7,35,'sand');e.cut(67,9,20,5,'carpet');e.cut(72,3,13,4,'carpet');e.cut(77,7,2,2,'carpet');e.cut(89,3,9,10,'carpet');e.cut(87,11,2,2,'carpet');
  e.cut(67,36,14,3,'carpet');e.cut(60,42,6,6,'wood');e.cut(62,39,2,3,'wood');e.cut(68,42,10,6,'carpet');e.cut(74,39,2,3,'carpet');e.cut(82,36,7,10,'carpet');e.cut(81,37,1,2,'carpet');
  m.fill(35,9,7,6);m.fill(38,15,4,12);m.fill(16,9,2,24);                                            // kitchens
  m.done();
  let off=e.on(); // ---- the theater and the east wing
  ascWilks(m);m.doorway(35,26,6);label(g,'WILKS THEATER',38*T,25.1*T,'#ffe9a8','#2b1a24');
  for(const y of[13,16,19,23,26])m.pillar(60,y);F.table(m,46,30,"#c8102e");label(g,'SURVEY',47*T,29*T-6);
  F.table(m,51,14,'#d8b27a');F.couch(m,51,22,3,'#2f5d8a');F.couch(m,56,22,3,'#e2a32e');F.plant(m,50,12);F.plant(m,59,12);F.plant(m,59,34);
  for(const[x,y]of[[62,6],[64,9],[62,12],[64,16],[62,29],[64,32],[70,11],[75,11],[80,11]]){F.table(m,x,y,"#d8b27a");F.chair(m,x,y+1,"#2b8f96")}
  F.table(m,61,24,'#c08a3a');label(g,'CAFE BOARD',62*T,23*T-6,'#fff','#1f6d73');
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){const X=(90+i)*T+4,Y=(8+r)*T+Math.abs(i-3)*-3+4;R(g,'#2b1a24',X,Y,9,9);R(g,'#2f5d8a',X+1,Y+1,7,7)}m.block(90,7,7,3);F.table(m,92,4,'#8a5a34');label(g,'SENATE CHAMBER',93.5*T,2*T-6,'#fff','#46607e');
  F.table(m,75,4);F.table(m,80,4);F.table(m,70,44);F.table(m,74,44);F.table(m,84,40);F.table(m,84,43);F.couch(m,61,44,3,'#8e1a2b');F.plant(m,87,36);R(g,"#8e1a2b",53*T,36*T+2,64,12);off();
  e.use('wilks','Look into Wilks Theater',36,26,4,1);e.use('survey','Survey table',46,30,2,1);e.use('cafe','Cross Cultural Cafe',61,24,2,1);
  // ---- lobby
  m.lift(ASC_AT.lift);ascStairs(m,45,29,8,7);flight(m,45,29,8,7,0,'asc2',49,32,'up');const cx=61*T,cy=43.2*T;for(const[r,c]of[[22,'#2b1a24'],[21,'#f5efe8'],[14,'#c8102e'],[11,'#e3d6c6']]){g.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j)|0;g.fillRect(cx-w,cy+j*.7,w*2,1)}}m.block(60,42,2,3);label(g,'INFORMATION',cx,cy-26,'#fff','#8e1a2b');
  for(let i=0;i<4;i++)R(g,i%2?'#cdbfae':'#f0e6da',42*T+i*9,39*T,9,8*T); // the wide steps down from South Hall
  for(const x of[42,48,54,60])m.pillar(x,47);
  // ---- dining hall, South Hall and the corner counter
  ascCounter(m,22,12,7,'#4f7a4a','HEARTH & CRUMB','crumb');ascDisc(g,20*T,24*T,40,'#2b1a24');ascDisc(g,20*T,24*T,38,'#f5efe8');ascDisc(g,20*T,24*T,31,'#2f7a6b');ascDisc(g,20*T,24*T,22,'#d8dde3');m.block(18,22,5,5);ascSign(g,'NOODLES',20.4,21,'#2f7a6b');m.use('food','Eat at the noodle bar',18,22,5,5,{k:'noodle'});
  ascDisc(g,37*T,28.5*T,36,'#2b1a24');ascDisc(g,37*T,28.5*T,34,'#f5efe8');ascDisc(g,37*T,28.5*T,27,'#b8562f');ascDisc(g,37*T,28.5*T,14,'#3a1a14');ascDisc(g,37*T,28.5*T,9,'#ff9a3c');m.block(35,26,5,5);ascSign(g,'PIZZA',37,25.6,'#b8562f');m.use('food','Eat at the pizza oven',35,26,5,5,{k:'pizza'});
  for(const y of[15,18,21])for(const x of[25,29,33]){F.table(m,x,y,'#d8b27a');F.chair(m,x+2,y,'#8e1a2b')}for(const[x,y]of[[25,25],[29,25],[25,28],[32,31],[21,31],[26,33]]){F.table(m,x,y,'#d8b27a');F.chair(m,x+2,y,'#2b8f96')}
  for(const x of[18,23,28,33,37])for(const y of[39,43]){F.table(m,x,y,'#c89a62');F.chair(m,x+2,y,'#2f5d8a')}ascSign(g,'SOUTH HALL',28,37.4,'#6b4a2c');for(const x of[17,24,31,38])m.pillar(x,35);
  ascCounter(m,5,35,6,'#d1495b','THE HEN HOUSE','hen');F.table(m,5,39,'#d8b27a');F.table(m,8,41,'#d8b27a');F.shelf(m,4,42,2);F.plant(m,14,42);F.plant(m,15,45);
  // ---- Shade Family Room: the raised end to the west, the fireplace to the east
  for(let i=0;i<4;i++)R(g,i%2?'#8e5f3a':'#c69663',41*T+i*7,49*T,7,10*T);F.fire(m,64,53);m.inter.push({type:'shade',label:'Sit by the fire',x:63,y:53,w:4,h:2});F.rug(m,47,51,11,6);F.couch(m,48,51,3,"#e2a32e");F.couch(m,54,51,3,"#2f5d8a");F.table(m,51,54);F.couch(m,48,57,3,"#e2a32e");F.couch(m,54,57,3,'#8e1a2b');F.shelf(m,36,50,3);F.table(m,37,53);F.table(m,37,56);F.plant(m,36,58);F.plant(m,66,58);F.couch(m,60,50,3,'#8e1a2b');label(g,'SHADE FAMILY ROOM',55*T,48*T+2,'#fff','#6b4a2c');
  R(g,"#8e1a2b",50*T,60*T+2,64,12);m.doors.push({x:50,y:61,w:4,h:1,to:'out',tx:WD.place('ascS').x,ty:WD.place('ascS').y+1},{x:81,y:49,w:4,h:1,to:'out',tx:WD.place('ascS').x,ty:WD.place('ascS').y+1});
  m.zone('bakery','The Hen House',4,33,11,10);m.zone('commons','The dining hall',18,12,24,24);m.zone('south','South Hall',15,36,27,10);m.zone('shade','Shade Family Room',36,49,31,10);e.zone('theater','Wilks Theater',28,1,20,23);m.zone('atrium','Welcome desk',42,29,37,18);e.zone('atrium','Atrium',50,12,10,24);e.zone('east','East wing',60,3,38,45);
  for(const[x,y,r]of[[9,37,90],[26,17,130],[29,30,130],[24,41,120],[37,41,100],[52,54,130],[64,53,110],[48,37,100],[61,42,100],[78,42,100],[83,31,110],[91,20,100],[91,40,100],[104,23,100],[121,20,80],[101,56,80],[113,53,80],[66,27,120]])m.lights.push([x*T,y*T,r]);return m}
function ascTwo(){
  const m=carved('asc2',ASC_NAME[2],120,62),g=m.g,e=moved(m,28,12);
  m.cut(2,12,2,6);m.cut(4,12,24,7);m.cut(24,14,14,7);m.disc(41,20,7,'tile');                      // Slant Walk, from the west door to the rotunda
  m.cut(4,19,6,14,'check');m.cut(4,31,11,11,'check');m.cut(16,20,8,7,'wood');m.cut(18,19,3,1);      // diner, emporium
  m.cut(15,34,30,6);m.cut(38,24,5,10);m.cut(42,30,46,4);                                            // the upper commons and the bridge
  m.cut(41,11,25,3);m.cut(65,11,2,20);m.cut(40,2,27,8,'carpet');m.cut(44,10,3,1);m.cut(56,10,3,1);  // student activities
  m.cut(48,16,8,13,'wood');m.cut(51,29,2,1);m.cut(69,17,7,11,'carpet');m.cut(67,21,2,2,'carpet');    // cultural center, commuter center
  m.cut(4,3,20,7,'carpet');m.cut(12,10,2,2);                                                          // student organizations
  m.open(25,22,12,11);e.open(50,10,10,8);e.open(24,24,36,8);
  e.cut(60,4,7,35,'sand');e.cut(67,10,23,8,'red');e.cut(66,36,16,3,'carpet');e.cut(60,42,6,6,'wood');e.cut(62,39,2,3,'wood');e.cut(68,42,10,6,'carpet');e.cut(72,39,2,3,'carpet');e.cut(83,36,7,11,'carpet');e.cut(82,37,1,2,'carpet');e.cut(68,29,5,4,'wood');e.cut(67,30,1,2,'wood');
  m.done();
  let off=e.on();for(const y of[6,9,12,24,27])m.pillar(60,y);F.counter(m,70,11,8,'#c8102e');label(g,'RED ZONE',78*T,9*T-6);e.use('food','Eat at Red Zone',70,11,8,1,{k:'red'});for(const[x,y]of[[70,15],[74,15],[78,15],[82,15],[86,15],[82,12],[86,12]]){F.table(m,x,y,'#d8b27a');F.chair(m,x+2,y,'#2b1a24')}
  F.couch(m,62,7,3,'#2f5d8a');F.couch(m,62,13,3,'#e2a32e');F.table(m,63,27);F.shelf(m,68,29,4);label(g,'BOOKS',70.5*T,28*T-6,'#fff','#6b4a2c');F.table(m,70,44);F.table(m,74,44);F.table(m,85,39);F.table(m,85,43);F.couch(m,61,44,3,'#8e1a2b');F.plant(m,66,4);label(g,'BRIDGE',55*T,17*T+2,'#fff','#46607e');off();
  // the seal, under the dome
  {const cx=41.5*T,cy=20.5*T;for(const[r,c]of[[92,'#cdbfae'],[88,'#efe4d6'],[50,'#8a4a34'],[46,'#f3ece4'],[41,'#1d2a4a'],[36,'#24355c'],[17,'#e4b84a'],[15,'#3f7fae']])ascDisc(g,cx,cy,r,c);for(let i=0;i<32;i++){const a=i*2.4,r=19+i*7%16;R(g,'#ffe9a8',cx+Math.cos(a)*r|0,cy+Math.sin(a)*r|0,1,1)}for(let i=0;i<30;i++){const a=i/30*6.283;R(g,'#a8553c',cx+Math.cos(a)*48-2|0,cy+Math.sin(a)*48-2|0,4,4)}R(g,'#b8a04a',cx-9,cy-7,8,6);R(g,'#b8a04a',cx+1,cy+1,7,6);R(g,'#f3ece4',cx-6,cy+4,6,4)}
  label(g,'ROTUNDA',41.5*T,14.2*T,'#fff','#8e1a2b');ascSign(g,'SLANT WALK',14,13);ascStairs(m,46,34,7,6);flight(m,46,34,7,6,1,'asc',49,37,'down');ascStairs(m,38,26,2,4);flight(m,38,26,2,4,0,'asc3',38,35,'up');for(const[x,y]of[[34,14],[34,26],[27,20]])m.pillar(x,y);
  R(g,'#8e1a2b',2*T+2,13*T,12,64);m.doors.push({x:2,y:13,w:1,h:4,to:'out',tx:WD.place('ascS').x,ty:WD.place('ascS').y+1});
  F.counter(m,11,33,4);m.use('coffee','Eat at the Pulley Diner',11,33,4,1);for(let i=0;i<4;i++){R(g,"#2b1a24",(11+i)*T+4,34*T+3,8,8);R(g,"#c8102e",(11+i)*T+5,34*T+4,6,5)}for(const y of[22,25,28,31,34,37,40])F.booth(m,4,y);F.booth(m,8,37);F.booth(m,8,40);F.booth(m,11,40);label(g,"PULLEY DINER",7*T,20.4*T);
  F.shelf(m,16,20,2);F.shelf(m,22,20,2);F.counter(m,17,25,4,'#2f7a6b');m.use('food','Eat at the Emporium',17,25,4,1,{k:'emp'});F.table(m,21,23,'#d8b27a');label(g,'EMPORIUM',20*T,18.2*T,'#fff','#2f7a6b');
  for(const x of[18,23,28,33]){F.table(m,x,36,'#c89a62');F.chair(m,x+2,36,'#2f5d8a')}F.couch(m,38,38,3,'#8e1a2b');F.couch(m,42,36,3,'#e2a32e');for(const x of[17,24,31])m.pillar(x,39);ascSign(g,'UPPER COMMONS',30,35.2,'#6b4a2c');
  F.counter(m,51,5,6,"#2f5d8a");m.use('office','Student activities desk',51,5,6,1);ascSign(g,'STUDENT ACTIVITIES',54,1.2,'#2f5d8a');F.shelf(m,40,3,3);F.shelf(m,62,3,4);for(const[x,y]of[[42,6],[46,6],[60,7],[63,6]]){F.table(m,x,y);F.chair(m,x+2,y,'#c8102e')}
  for(const[x,y]of[[6,5],[11,5],[16,5]]){F.table(m,x,y);F.chair(m,x+2,y,'#2f5d8a')}F.shelf(m,4,3,2);ascSign(g,'STUDENT ORGANIZATIONS',14,2.2);F.counter(m,19,7,4,'#46607e');m.use('chapters','Fraternity and sorority office',19,7,4,1);label(g,'CHAPTERS',21*T,5.4*T,'#fff','#46607e');
  m.lift(ASC_AT.lift2);F.couch(m,49,18,3,'#1f6d73');F.table(m,50,21);F.couch(m,52,25,3,'#c08a3a');F.shelf(m,48,16,3);ascSign(g,'CULTURAL CENTER',52,15.2,'#1f6d73');ascDisc(g,60.6*T,21*T,50,'#5a2a30');ascDisc(g,60.6*T,21*T,46,'#f3ece4');ascDisc(g,60.6*T,21*T,40,'#8b98a8');F.table(m,60,20,'#8a5a34');
  F.couch(m,70,18,3,'#8e1a2b');F.table(m,71,21);F.table(m,73,25);ascSign(g,'COMMUTER CENTER',72.5,16.2);F.plant(m,42,33);F.plant(m,87,33);
  m.zone('diner','Pulley Diner',4,19,6,14);m.zone('diner','Pulley Diner',4,33,11,9);m.zone('emp','Emporium',16,20,8,7);m.zone('rotunda','The rotunda',34,13,15,15);m.zone('hall','Slant Walk',2,12,36,9);m.zone('office','Student Activities',40,2,27,9);m.zone('orgs','Student organizations',4,3,20,7);m.zone('hall','The upper commons',15,34,31,6);m.zone('cult','Cultural center',48,16,8,13);e.zone('bridge','The bridge',50,18,10,4);e.zone('red','Red Zone',67,10,23,8);m.zone('hall','Second floor',38,11,40,23);e.zone('hall','Second floor',60,4,7,35);e.zone('east','Meeting rooms',60,36,30,12);
  for(const[x,y,r]of[[7,26,100],[9,37,110],[14,15,110],[28,17,100],[41,20,150],[20,23,80],[24,37,100],[38,36,100],[53,6,120],[14,6,110],[52,22,90],[60,21,60],[72,22,80],[60,32,90],[76,32,90],[91,20,90],[91,40,90],[106,26,120],[101,56,80],[114,53,80]])m.lights.push([x*T,y*T,r]);return m}
/* The west side is closed off, as it is today (Andrew, 2026-12-26). What is open is the balcony, the lounge and the Pavilion, on the east end. */
function ascThree(){
  const m=carved('asc3',ASC_NAME[3],92,46),g=m.g;
  m.cut(32,11,18,26,'wood');for(let i=0;i<8;i++)m.cut(34+i,34,8,3+Math.min(i,3),'wood');m.cut(42,37,8,3,'wood');m.cut(50,34,36,6,'wood'); // Pavilion Lounge, round the rotunda and along the south windows
  m.cut(47,11,39,3,'tile');m.cut(52,16,35,17,'red');for(const x of[56,67,78])m.cut(x,14,3,2,'red'),m.cut(x,33,3,1,'red');m.cut(50,19,2,3,'red');m.cut(50,27,2,3,'red');        // the Fritz Pavilion, three halls that open into one
  m.disc(41,20,6,'void');m.done();
  // the balcony rail round the dome, and the stairs down to the rotunda
  {const cx=41.5*T,cy=20.5*T;for(let a=0;a<400;a++){const t=a/400*6.283;R(g,'#f3ece4',cx+Math.cos(t)*104-1|0,cy+Math.sin(t)*104-1|0,4,4)}ascDisc(g,cx,cy,44,'#6b5a50');ascDisc(g,cx,cy,36,'#4a4a5c');ascDisc(g,cx,cy,12,'#8a7a40');}
  label(g,'OVER THE ROTUNDA',41.5*T,28.4*T,'#fff','#8e1a2b');label(g,'PAVILION LOUNGE',43*T,36*T,'#fff','#6b4a2c');m.lift(ASC_AT.lift3);ascStairs(m,38,30,2,4);flight(m,38,30,2,4,0,'asc2',38,31,'down');
  R(g,'#6b3f22',82*T,19*T,5*T,11*T);R(g,'#8a5a34',82*T+3,19*T,5*T-3,11*T);m.block(82,19,5,11);m.use('pav','Look into the Pavilion',82,23,1,3);
  for(const x of[63,74]){R(g,'#6b3238',x*T+7,16*T,2,17*T);for(const y of[16,31]){for(let k=0;k<4;k++)R(g,k%2?'#d8cbbb':'#efe4d6',x*T+k*4,y*T-6,4,2*T+4);R(g,'#8e1a2b',x*T,(y+2)*T-5,16,3);m.block(x,y,1,2)}} // the folding walls, pushed back
  label(g,'PAVILION A',57.5*T,15*T-6,'#ffe9a8','#2b1a24');label(g,'PAVILION B',68.5*T,15*T-6,'#ffe9a8','#2b1a24');label(g,'PAVILION C',79.5*T,15*T-6,'#ffe9a8','#2b1a24');
  for(const x of[54,59,65,70,76])for(const y of[19,24,28]){ascDisc(g,(x+1.5)*T,(y+.8)*T,17,'#2b1a24');ascDisc(g,(x+1.5)*T,(y+.8)*T,16,'#f7efe4');R(g,'#8e1a2b',(x+1.5)*T-3,(y+.8)*T-3,6,6);m.block(x,y,3,2)}
  for(const[x,y]of[[33,29],[33,32],[46,30]])F.couch(m,x,y,3,'#8e1a2b');F.table(m,34,12);F.table(m,46,33);F.plant(m,32,11);for(const x of[60,68,76])F.couch(m,x,37,3,'#2f5d8a');for(let x=42;x<84;x+=4){R(g,'#a9c8dd',x*T,40*T+1,40,6);R(g,'#f3ece4',x*T-2,40*T+7,44,2)}
  m.use('view','Look out over campus',50,40,8,1);
  m.zone('pav','Pavilion A',52,14,11,20);m.zone('pav','Pavilion B',63,14,11,20);m.zone('pav','Pavilion C',74,14,13,20);m.zone('lounge','Pavilion Lounge',32,11,18,26);m.zone('win','Pavilion Lounge',34,34,52,6);
  for(const[x,y,r]of[[41,20,150],[41,33,110],[57,24,130],[68,24,130],[79,24,130],[62,37,100],[78,37,90],[66,12,90]])m.lights.push([x*T,y*T,r]);return m}
