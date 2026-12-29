// Pixel art: characters, furniture, buildings and the maps. Everything is drawn in code.
const T = 16;
function rng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function R(g,c,x,y,w,h){g.fillStyle=c;g.fillRect(x|0,y|0,w|0,h|0)}

/* ---------- characters ---------- */
const FRONT=[".....oooooo.....","....ohhhhhho....","...ohhhhhhhho...","...ohhhhhhhho...","...ohsssssSho...","...ohsesseSho...","...ohssssssho...","....ossssSo.....","....oottttoo....","...osttttttso...","...osttttTtso...","...osttttTtso...","....ottttTto....","....opppPppo....","....oppoPppo....","....oppooPpo....","....oppooPpo....","....owwoowwo....",".....oo..oo....."];
const BACK=FRONT.slice();BACK[4]=BACK[5]=BACK[6]="...ohhhhhhhho...";BACK[7]="....ohhhhho.....";BACK[9]="...osbbbbbbso...";BACK[10]=BACK[11]="...osbbbbBbso...";BACK[12]="....obbbbBbo....";
const SIDE=[".....ooooo......","....ohhhhho.....","...ohhhhhhho....","...ohhhhhhho....","...ohhhsssso....","...ohhssseso....","...ohhsssSso....","....ohssSso.....",".....ottto......","....bottTto.....","...bbotsTto.....","...bbotsTto.....","....bottTto.....",".....opppo......",".....oppPo......",".....oppPo......",".....oppPo......",".....owwwo......","......ooo......."];
const LEGS={f1:["....oppooPpo....","....owwooPpo....",".....oo.owwo....",".........oo....."],f2:["....oppooPpo....","....oppooowwo...".slice(0,16),"....owwo.oo.....",".....oo........."]};
const SIDEW=["....oppoPpo.....","...oppo.oPpo....","...owwo.owwo....","....oo...oo.....","................"];
const SKIN=[["#ffdcc0","#e8b592"],["#f1c39a","#d39a70"],["#d79b6c","#b37a4f"],["#a86f47","#875333"],["#7a4a30","#5e3622"],["#56331f","#402414"]];
const HAIR=["#2a1a16","#4a2c1c","#7b4a26","#b9813c","#e0b866","#8c3a1e","#191722","#b9b5b8"];
const TOPS=["#c8102e","#f3f1ee","#2f5d8a","#3c7a57","#e2a32e","#6b4a8c","#444a57","#d86a8d","#2b8f96","#8b2436"];
const PANTS=["#33415f","#23232d","#7d6b55","#51698f","#4b4b4b"];
function shade(hex,k){const n=parseInt(hex.slice(1),16);const f=v=>Math.max(0,Math.min(255,v*k|0));return`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}
const spriteCache=new Map();
function sprite(look,dir,fr){
  const key=look.join()+dir+fr;let c=spriteCache.get(key);if(c)return c;
  const [sk,ha,st,to,pa,fl=0]=look;c=mk(16,fl===2?22:20);const g=c.getContext('2d');
  let rows=(dir===1?BACK:dir>1?SIDE:FRONT).slice();
  if(fr){if(dir>1){if(fr===1)rows.splice(14,5,...SIDEW)}else rows.splice(15,4,...LEGS[fr===1?'f1':'f2'])}
  if(fl===2){rows.splice(14,0,rows[14]);rows.splice(11,0,rows[11])} // fl 2: tall. fl 1: flannel shirt
  const pal={o:"#2b1a24",h:HAIR[ha],s:SKIN[sk][0],S:SKIN[sk][1],e:"#2b1a24",t:TOPS[to],T:shade(TOPS[to],.78),p:PANTS[pa],P:shade(PANTS[pa],.75),w:"#efe9e4",b:"#8a5a34",B:"#6c4426"};
  const px=(ch,x,y)=>{if(!pal[ch])return;g.fillStyle=pal[ch];g.fillRect(dir===3?15-x:x,y,1,1)};
  rows.forEach((r,y)=>{for(let x=0;x<16;x++)px(r[x],x,y)});
  if(fl===1)rows.forEach((r,y)=>{if(y<8||y>12)return;for(let x=0;x<16;x++)if('tTbB'.includes(r[x])&&r[x]!=='.'){const X=dir===3?15-x:x,v=x%3===1,h=y%2===0;g.fillStyle=v&&h?'#fff3d0':v?'#2f5d8a':h?'#e2a32e':TOPS[to];g.fillRect(X,y,1,1)}});
  if(st===1){ // long hair
    if(dir===0){for(let y=6;y<11;y++){px('h',4,y);px('h',11,y);px('o',3,y);px('o',12,y)}}
    else if(dir===1){for(let y=7;y<11;y++)for(let x=4;x<12;x++)px('h',x,y)}
    else for(let y=6;y<11;y++){px('h',4,y);px('h',5,y);px('o',3,y)}
  }
  if(st===6){ // curly bob
    const C=[[4,0],[6,0],[8,0],[10,0],[3,1],[12,1],[2,3],[13,3],[3,2],[12,2]];if(dir<2)for(let y=4;y<8;y++){px('h',3,y);px('h',12,y);if(y<7||dir===1){px('h',4,y);px('h',11,y)}C.push([2,y+(y%2)],[13,y+(y%2)])}else for(let y=4;y<8;y++){px('h',3,y);px('h',4,y);px('h',5,y);C.push([2,y+(y%2)])}
    C.forEach(([x,y])=>{if(dir<2||x<12)px('h',x,y)});if(dir===1)for(let x=4;x<12;x++)px('h',x,7);g.fillStyle='#d9d5d8';[[5,1],[8,2],[10,1],[4,3],[7,3],[11,3],[3,5],[12,6]].forEach(([x,y])=>{if(dir<2||x<9)g.fillRect(dir===3?15-x:x,y,1,1)})}
  if(fl===2&&st===3){pal.t='#23304d';pal.T='#18223a'}
  if(st===2){[[4,0],[6,0],[8,0],[10,0],[3,1],[12,1],[2,3],[13,3]].forEach(([x,y])=>{if(dir<2||x<12)px('h',x,y)})} // curls
  if(st===3){for(let y=1;y<4;y++)for(let x=4;x<(dir>1?10:12);x++)px(y===3?'T':'t',x,y);if(dir>1){px('T',11,3);px('T',12,3)}} // cap
  if(st===5&&dir!==1){const X=dir===3?-1:0;g.fillStyle='#b3bfcd';if(dir===0){g.fillRect(5,5,2,1);g.fillRect(9,5,2,1);g.fillRect(7,5,2,1);g.fillStyle='#fff';g.fillRect(6,5,1,1);g.fillRect(9,5,1,1);g.fillStyle='#2b1a24';g.fillRect(6,5,1,1);g.fillRect(9,5,1,1)}else g.fillRect(dir===3?5:9,5,2,1)}
  if(st>3){for(let x=6;x<10;x++)px('h',x-(dir>1?2:0),0)} // bun
  g.fillStyle='rgba(255,255,255,.22)';if(st!==3&&st!==6)g.fillRect(dir===3?9:5,2,2,1);
  spriteCache.set(key,c);return c;
}

/* ---------- pieces ---------- */
function brick(g,x,y,w,h,base){R(g,base||"#a33b35",x,y,w,h);for(let j=0;j<h;j+=4){R(g,"rgba(50,8,14,.22)",x,y+j+3,w,1);for(let i=(j/4%2)*4;i<w;i+=8)R(g,"rgba(50,8,14,.2)",x+i,y+j,1,3)}for(let i=0;i<w*h/90;i++)R(g,i%2?"rgba(255,190,150,.16)":"rgba(60,0,10,.16)",x+(i*37)%w,y+((i*53)%(h>>2))*4,Math.min(4,w-(i*37)%w),3)}
function win(g,x,y,w=10,h=14){R(g,"#f7f1ea",x-1,y-1,w+2,h+2);R(g,"#2f4a68",x,y,w,h);R(g,"#5f86ab",x,y,w,h/2-1);R(g,"#a9c8dd",x+1,y+1,3,3);R(g,"#f7f1ea",x+(w>>1),y,1,h);R(g,"#f7f1ea",x,y+(h>>1),w,1);R(g,"#d8cdc2",x-2,y+h+1,w+4,2)}
function roof(g,x,y,w,h){R(g,"#59606e",x,y,w,h);for(let j=0;j<h;j+=4){R(g,"#474d5a",x,y+j+3,w,1);for(let i=(j/4%2)*5;i<w;i+=10)R(g,"#4f5563",x+i,y+j,1,3)}R(g,"#777f8f",x,y,w,2);R(g,"#f3ece4",x-2,y+h-4,w+4,4);R(g,"#c9bdb0",x-2,y+h-1,w+4,1)}
function pediment(g,cx,y,w){for(let i=0;i<w/4;i++){R(g,"#f6f0e8",cx-2-i*2,y+i,4+i*4,1)}for(let i=4;i<w/4-2;i++)R(g,"#a33b35",cx-1-(i-4)*2,y+i,2+(i-4)*4,1);R(g,"#d9cec2",cx-w/2,y+w/4,w,2)}
function columns(g,x,y,n,gap,h){for(let i=0;i<n;i++){R(g,"#f8f3ec",x+i*gap,y,5,h);R(g,"#d2c6ba",x+i*gap+4,y,1,h);R(g,"#fff",x+i*gap-1,y,7,2);R(g,"#d9cec2",x+i*gap-1,y+h-3,7,3)}}
function cupola(g,cx,y){R(g,"#f6f0e8",cx-10,y+14,20,16);R(g,"#d2c6ba",cx+7,y+14,3,16);for(const o of[-6,2])R(g,"#2f4a68",cx+o,y+18,4,9);for(let i=0;i<9;i++)R(g,i%3?"#4b7a74":"#5f938b",cx-9+i,y+13-i,18-i*2,1);R(g,"#e4b84a",cx-1,y-2,2,7)}
const LEAF=[["#3f7d3b","#57994a","#2f6331"],["#5f8a35","#86a83e","#466c2b"],["#b08a2a","#d9b23e","#8a681f"],["#c9622a","#e88a3c","#9a4420"],["#a8322d","#cf5138","#7c2126"]];
function tree(kind,wk){ // colour turns through the eight weeks
  const c=mk(40,52),g=c.getContext('2d');const L=LEAF[wk<3?0:wk<4?(kind%2):wk<6?1+kind%2:2+kind%3];
  R(g,"#5b3a26",18,34,6,16);R(g,"#7a5235",18,34,2,16);
  const blob=(x,y,r,col)=>{g.fillStyle=col;for(let j=-r;j<=r;j++){const w=Math.sqrt(r*r-j*j)|0;g.fillRect(x-w,y+j,w*2,1)}};
  blob(20,23,17,L[2]);blob(11,27,9,L[2]);blob(30,27,9,L[2]);blob(19,20,15,L[0]);blob(12,25,7,L[0]);blob(28,24,7,L[0]);blob(15,15,8,L[1]);blob(25,20,4,L[1]);
  const r=rng(kind*77+5);for(let i=0;i<46;i++)R(g,r()<.5?L[1]:L[2],6+r()*28,7+r()*28,2,1);
  return c}
function label(g,s,cx,y,col="#fff",bg="#8e1a2b"){ // tiny sign
  g.font="bold 8px monospace";g.textAlign="center";g.textBaseline="middle";const w=Math.ceil(g.measureText(s).width)+8;R(g,"#2b1a24",cx-w/2-1,y-1,w+2,13);R(g,bg,cx-w/2,y,w,11);g.fillStyle=col;g.fillText(s,cx,y+6)}

/* ---------- maps ---------- */
class GameMap{
  constructor(id,name,w,h){Object.assign(this,{id,name,w,h,zones:[],inter:[],doors:[],trees:[],lights:[]});this.solid=new Uint8Array(w*h);this.c=mk(w*T,h*T);this.g=this.c.getContext('2d')}
  block(x,y,w=1,h=1,v=1){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<this.w&&j<this.h)this.solid[j*this.w+i]=v}
  isSolid(x,y){return x<0||y<0||x>=this.w||y>=this.h||this.solid[y*this.w+x]===1}
  zone(k,name,x,y,w,h){this.zones.push({k,name,x,y,w,h})}
  zoneAt(x,y){return this.zones.find(z=>x>=z.x&&y>=z.y&&x<z.x+z.w&&y<z.y+z.h)}
  use(type,label,x,y,w=1,h=1,extra={}){this.inter.push({type,label,x,y,w,h,...extra})}
}
function floorTiles(g,x,y,w,h,a,b,kind){
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const X=(x+i)*T,Y=(y+j)*T;
    if(kind==='wood'){R(g,a,X,Y,T,T);for(let k=0;k<4;k++){R(g,b,X,Y+k*4+3,T,1);R(g,b,X+((i*7+j*5+k*9)%16),Y+k*4,1,3)}}
    else if(kind==='check'){R(g,(i+j)%2?a:b,X,Y,T,T);R(g,"rgba(255,255,255,.12)",X,Y,T,1)}
    else if(kind==='carpet'){R(g,a,X,Y,T,T);for(let k=0;k<5;k++)R(g,b,X+(k*7+i*3)%16,Y+(k*5+j*3)%16,1,1)}
    else{R(g,a,X,Y,T,T);R(g,b,X,Y+15,T,1);R(g,b,X+15,Y,1,T);R(g,"rgba(255,255,255,.18)",X,Y,T-1,1)}}}
function wall(m,x,y,w,col="#efe2d3",trim="#8e1a2b"){const g=m.g;R(g,col,x*T,y*T-8,w*T,24);R(g,"rgba(255,255,255,.5)",x*T,y*T-8,w*T,2);R(g,trim,x*T,y*T+9,w*T,3);R(g,"#6e4a38",x*T,y*T+13,w*T,3);R(g,"rgba(40,10,20,.2)",x*T,y*T+16,w*T,3);m.block(x,y,w,1)}
function vwall(m,x,y,h){const g=m.g;R(g,"#5a2a30",x*T+4,y*T-8,8,h*T+8);R(g,"#7d3d42",x*T+4,y*T-8,3,h*T+8);m.block(x,y,1,h)}
const F={
  table(m,x,y,c="#b9854f"){const g=m.g,X=x*T,Y=y*T;R(g,"rgba(40,10,20,.22)",X+2,Y+13,28,4);R(g,shade("#b9854f",.6),X+4,Y+9,3,7);R(g,shade("#b9854f",.6),X+25,Y+9,3,7);R(g,"#2b1a24",X,Y-1,32,12);R(g,c,X+1,Y,30,8);R(g,"rgba(255,255,255,.25)",X+1,Y,30,1);R(g,shade(c,.7),X+1,Y+8,30,2);m.block(x,y,2,1)},
  chair(m,x,y,c="#8e1a2b"){const g=m.g,X=x*T+3,Y=y*T+1;R(g,"#2b1a24",X,Y,10,13);R(g,c,X+1,Y+1,8,6);R(g,shade(c,.75),X+1,Y+7,8,5)},
  couch(m,x,y,w,c="#8e1a2b"){const g=m.g,X=x*T,Y=y*T,W=w*T;R(g,"rgba(40,10,20,.22)",X,Y+14,W,4);R(g,"#2b1a24",X,Y-5,W,20);R(g,c,X+1,Y-4,W-2,9);R(g,shade(c,1.25),X+1,Y-4,W-2,2);for(let i=0;i<w;i++){R(g,shade(c,.86),X+3+i*T,Y+5,T-4,7)}R(g,shade(c,.7),X+1,Y-1,3,14);R(g,shade(c,.7),X+W-4,Y-1,3,14);m.block(x,y,w,1)},
  booth(m,x,y,c="#c8102e"){const g=m.g,X=x*T,Y=y*T;R(g,"#2b1a24",X,Y-6,48,24);R(g,c,X+1,Y-5,10,21);R(g,shade(c,1.3),X+1,Y-5,10,2);R(g,c,X+37,Y-5,10,21);R(g,shade(c,1.3),X+37,Y-5,10,2);R(g,"#f5efe8",X+13,Y+1,22,11);R(g,"#c9bdb0",X+13,Y+12,22,3);R(g,"#c8102e",X+17,Y+4,3,4);R(g,"#e2a32e",X+21,Y+4,3,4);m.block(x,y,3,1)},
  counter(m,x,y,w,c="#c8102e"){const g=m.g,X=x*T,Y=y*T,W=w*T;R(g,"#2b1a24",X,Y-4,W,20);R(g,"#f5efe8",X+1,Y-3,W-2,7);R(g,"#d6dbe2",X+1,Y+4,W-2,2);R(g,c,X+1,Y+6,W-2,9);for(let i=4;i<W-4;i+=8)R(g,shade(c,.75),X+i,Y+6,1,9);m.block(x,y,w,1)},
  plant(m,x,y){const g=m.g,X=x*T,Y=y*T;R(g,"#b2663f",X+4,Y+8,8,7);R(g,"#8a4a2c",X+4,Y+13,8,2);R(g,"#2f6331",X+2,Y-3,12,11);R(g,"#57994a",X+4,Y-5,4,9);R(g,"#3f7d3b",X+9,Y-2,4,7);m.block(x,y)},
  shelf(m,x,y,w){const g=m.g,X=x*T,Y=y*T,W=w*T;R(g,"#2b1a24",X,Y-12,W,27);R(g,"#7a5235",X+1,Y-11,W-2,25);const cs=["#c8102e","#2f5d8a","#e2a32e","#3c7a57","#f3f1ee","#6b4a8c"];for(let r=0;r<3;r++){R(g,"#4a2c1c",X+2,Y-10+r*8,W-4,7);for(let i=0;i<(W-6)/3;i++)if((i*7+r*5)%6)R(g,cs[(i*5+r*3)%6],X+3+i*3,Y-9+r*8+(i%2),2,6-(i%2))}m.block(x,y,w,1)},
  rug(m,x,y,w,h,c="#8e1a2b"){const g=m.g;R(g,shade(c,.7),x*T,y*T,w*T,h*T);R(g,c,x*T+2,y*T+2,w*T-4,h*T-4);R(g,"#f0dcc0",x*T+5,y*T+5,w*T-10,1);R(g,"#f0dcc0",x*T+5,(y+h)*T-6,w*T-10,1);R(g,"#f0dcc0",x*T+5,y*T+5,1,h*T-10);R(g,"#f0dcc0",(x+w)*T-6,y*T+5,1,h*T-10)},
  fire(m,x,y){const g=m.g,X=x*T,Y=y*T;brick(g,X,Y-16,48,30,"#8f3a34");R(g,"#f3ece4",X-3,Y-18,54,5);R(g,"#d2c6ba",X-3,Y-14,54,1);R(g,"#1c1014",X+12,Y-6,24,20);m.block(x,y,3,1);m.fires=(m.fires||[]);m.fires.push([X+14,Y+2]);m.lights.push([X+24,Y+8,54])},
  frame(m,x,y,c){const g=m.g;R(g,"#4a2c1c",x*T+2,y*T-5,14,11);R(g,c,x*T+4,y*T-3,10,7);R(g,"rgba(255,255,255,.4)",x*T+5,y*T-2,3,2)},
  roomDoor(m,x,y,n,open){const g=m.g,X=x*T,Y=y*T;R(g,"#5a3422",X+1,Y-9,14,25);R(g,"#a8703f",X+3,Y-7,10,23);R(g,"#c28a55",X+3,Y-7,2,23);R(g,"#e4b84a",X+10,Y+5,2,2);R(g,"#fff",X+5,Y-4,6,5);R(g,["#c8102e","#2f5d8a","#e2a32e","#3c7a57"][n%4],X+6,Y-3,4,3)}
};
const ORGS=[["CHESS","Two people are playing speed chess and will not look up."],["ROWING","There is a whole rowing machine out here. Somebody is on it."],["DEBATE","They would like to argue about whether they like to argue."],["CERAMICS","Everybody goes home with a slightly crooked mug."],["ROBOTICS","A robot hands you a flyer, and then it hands you nine more."],["BALLROOM","A sophomore teaches you four steps. You get two of them."],["ESPORTS","The extension cord runs all the way back to Armstrong."],["OUTDOORS","They set up a tent, and now nobody can fold it."],["CHOIR","They sing your name back to you in four parts."],["SPACE","You look through a telescope at the sun. It has a filter. You ask twice."],["BAKING","Free cookies. This is the longest line at the fair."],["CLIMBING","You hang from a board for eleven seconds."],["FILM","They want to know your top five. They have opinions about number three."],["FENCING","They let you hold the foil. They do not let you swing it."],["GARDEN","You leave with a bean in a paper cup."],["JUGGLING","They hand you three balls. You drop three balls."],["RADIO","They are live. You say hello to nobody in particular."],["SAILING","There is no lake here, and they have heard that joke."],["KNITTING","Somebody has already started you a scarf."],["IMPROV","Whatever you say, they agree with it."],["HISTORY","They can tell you what stood here in 1890."],["TRIVIA","You win a sticker for knowing the capital of Mongolia."]];
function booth(m,x,y,i,face){ // a club's table at the Mega Fair. face: 0 looks down at the walk, 1 looks up, 2 right, 3 left
  const g=m.g,X=x*T,Y=y*T,c=TOPS[(i*3+(i>9?1:0))%10],o=ORGS[i],r=rng(i*31+7),lk=()=>[r()*6|0,r()*7|0,r()*3|0,r()*10|0,r()*5|0],who=(a,b)=>{R(g,'rgba(30,10,20,.25)',a+3,b+18,10,3);g.drawImage(sprite(lk(),face,0),a,b)};
  const cloth=()=>{R(g,'rgba(40,10,20,.22)',X+1,Y+14,31,3);R(g,'#2b1a24',X,Y,32,15);R(g,c,X+1,Y+1,30,13);R(g,'rgba(255,255,255,.35)',X+1,Y+1,30,5);R(g,'rgba(0,0,0,.18)',X+1,Y+11,30,3);for(let k=0;k<4;k++)R(g,['#fff','#ffd35c','#9fd0e8','#f3b6c6'][(k+i)%4],X+4+k*7,Y+2+(k%2),4,3)};
  const sign=(a,b)=>label(g,o[0],a,b,'#fff',shade(c==='#f3f1ee'||c==='#e2a32e'?'#6b4a2c':c,.8));
  if(face===0){who(X+1,Y-15);who(X+15,Y-14);cloth();sign(X+16,Y-27);m.block(x,y,2,1)}
  else if(face===1){cloth();who(X+1,Y+5);who(X+15,Y+6);sign(X+16,Y+28);m.block(x,y,2,2)}
  else{who(X+(face===2?-12:28),Y-7);cloth();sign(X+16,Y-13);m.block(x,y,2,1);m.block(face===2?x-1:x+2,y)}
  m.use('fair','Stop at the '+o[0].toLowerCase()+' table',x,y,2,1,{org:i})}
/* Cook Field: the big lawn across Patterson Avenue. fest is Cook Field Day. */
function fieldPart(m,fest){const g=m.g;
  // mown pitch, lines and goals
  const X=9*T,Y=7*T,W=36*T,H=19*T,L='#f4f7ee';for(let i=0;i<12;i++)R(g,i%2?'rgba(255,255,220,.10)':'rgba(20,60,10,.10)',X+i*48,Y,48,H);
  const box=(x,y,w,h)=>{R(g,L,x,y,w,2);R(g,L,x,y+h-2,w,2);R(g,L,x,y,2,h);R(g,L,x+w-2,y,2,h)};box(X,Y,W,H);R(g,L,X+W/2-1,Y,2,H);box(X,Y+H/2-60,84,120);box(X+W-84,Y+H/2-60,84,120);
  g.fillStyle=L;for(let a=0;a<220;a++){const q=a/220*Math.PI*2;g.fillRect(X+W/2+Math.cos(q)*46|0,Y+H/2+Math.sin(q)*46|0,2,2)}
  const net=(x,f)=>{const y=14*T;R(g,'rgba(20,40,10,.25)',x+2,y+76,30,5);for(let j=0;j<74;j+=5)R(g,'rgba(255,255,255,.55)',x,y+j,28,1);for(let i=0;i<28;i+=5)R(g,'rgba(255,255,255,.55)',x+i,y,1,74);const p=f?x:x+26;R(g,'#fff',p,y-3,3,82);R(g,'#c9ccd2',p+2,y-3,1,82);R(g,'#fff',x,y-3,28,3);R(g,'#fff',x,y+76,28,3);m.block(x/T|0,14,2,5)};net(7*T,0);net(45*T,1);
  // a second field on the south half
  {const Y2=28*T,H2=14*T;for(let i=0;i<12;i++)R(g,i%2?'rgba(255,255,220,.10)':'rgba(20,60,10,.10)',X+i*48,Y2,48,H2);box(X,Y2,W,H2);R(g,L,X+W/2-1,Y2,2,H2);box(X,Y2+H2/2-46,70,92);box(X+W-70,Y2+H2/2-46,70,92);for(let a=0;a<180;a++){const q=a/180*Math.PI*2;g.fillRect(X+W/2+Math.cos(q)*38|0,Y2+H2/2+Math.sin(q)*38|0,2,2)}}
  // bleachers
  for(let k=0;k<4;k++){R(g,'#8d949f',15*T,3*T+k*9,22*T,8);R(g,'#c9ced6',15*T,3*T+k*9,22*T,3);R(g,'#5d636e',15*T,3*T+k*9+7,22*T,1)}m.block(15,3,22,3);
  const tent=(x,y,c,s)=>{const a=x*T,b=y*T;R(g,'rgba(30,40,10,.28)',a+2,b+44,62,6);for(const o of[2,59])R(g,'#e9e4da',a+o,b+14,3,32);for(let i=0;i<14;i++)R(g,i%4<2?c:shade(c,1.18),a+32-(i+1)*2.4,b-10+i*2,(i+1)*4.8,2);for(let i=0;i<8;i++)R(g,i%2?'#fff':c,a+i*8,b+18,8,6);R(g,'#2b1a24',a+12,b+34,40,12);R(g,'#f5efe8',a+13,b+35,38,5);R(g,c,a+13,b+40,38,5);if(s)label(g,s,a+32,b-24);m.block(x,y+1,4,2)};
  if(fest){tent(9,2,'#c8102e','LEMONADE');tent(37,2,'#2f5d8a','SIGN IN');tent(12,27,'#e2a32e','WATERMELON');tent(36,27,'#3c7a57','FACE PAINT');
    const spike=(x,y)=>{const a=x*T+8,b=y*T+8;R(g,'rgba(20,40,10,.3)',a-9,b+6,20,4);R(g,'#2b1a24',a-10,b-4,20,10);R(g,'#f2d06b',a-9,b-3,18,8);R(g,'#8a681f',a-6,b-1,12,4);m.block(x,y)};spike(18,11);spike(23,21);spike(38,12);
    const vb=(x,y)=>{const a=x*T;R(g,'#fff',a,y*T-14,2,30);R(g,'#fff',a+6*T,y*T-14,2,30);for(let j=0;j<12;j+=3)R(g,'rgba(255,255,255,.8)',a,y*T-12+j,6*T,1);for(let i=0;i<96;i+=4)R(g,'rgba(255,255,255,.5)',a+i,y*T-12,1,11);m.block(x,y,6,1)};vb(35,20);
    for(let k=0;k<2;k++){const y=[7,26][k]*T,x0=[14,17][k]*T,n=[156,140][k];for(let i=0;i<n;i++){R(g,['#c8102e','#ffd35c','#fff','#2f8fd0'][i%4],x0+i*3,y-8+Math.sin(i/6)*3,3,i%2?4:3)}}
    R(g,'#7a5235',29*T,23*T,44,10);R(g,'#ffd35c',29*T+4,23*T-4,8,7);R(g,'#c8102e',29*T+16,23*T-4,8,7);R(g,'#2f8fd0',29*T+28,23*T-4,8,7);m.block(29,23,3,1)}
  for(const[a,b]of[[24,16],[35,10],[30,20]]){R(g,'#2b1a24',a*T+2,b*T+2,7,7);R(g,'#fff',a*T+3,b*T+3,5,5);R(g,'#2b1a24',a*T+5,b*T+5,2,2)}
  for(const[a,b]of[[8,6],[45,6],[8,27],[45,27]]){R(g,'#4b4f59',a*T+6,b*T-46,4,58);R(g,'#2b1a24',a*T-4,b*T-54,24,10);for(let i=0;i<3;i++)R(g,'#fff6d0',a*T-2+i*7,b*T-52,6,6);m.block(a,b);m.lights.push([a*T+8+(a<20?60:-60),b*T+(b<20?60:-40),130])}
  m.use('field',fest?'Cook Field Day sign-in':'Cook Field',fest?37:15,fest?3:3,fest?4:22,fest?2:3);m.zone('field','Cook Field',9,7,36,19);if(!fest)m.zone('field','Cook Field',9,28,36,14)}
function dialPart(m){const g=m.g,x=16,y=18;g.fillStyle="#cdbfae";for(let j=-14;j<=14;j++){const w=Math.sqrt(196-j*j)*1.7|0;g.fillRect(x-w,y+j,w*2,1)}g.fillStyle="#b9a996";for(let j=-9;j<=9;j++){const w=Math.sqrt(81-j*j)*1.7|0;g.fillRect(x-w,y+j,w*2,1)}R(g,"#8d7f70",x-7,y-2,14,6);R(g,"#e9e0d4",x-5,y-20,10,20);R(g,"#c9bdb0",x+2,y-20,3,20);R(g,"#2b1a24",x-9,y-24,18,5);R(g,"#d9a441",x-8,y-23,16,3);R(g,"#d9a441",x-1,y-32,2,9);R(g,"#f2d06b",x+1,y-29,3,6);m.block(0,0,2,2);m.use('dial','The Sundial',0,0,2,2)}

