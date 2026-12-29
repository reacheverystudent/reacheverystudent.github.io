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
/* Cook Field: east of campus, down the path. fest is Cook Field Day. */
function fieldMap(wk,fest){
  const m=new GameMap('field','Cook Field',58,32),g=m.g,r=rng(21),late=wk>=5;R(g,late?'#7fa04a':'#69a34c',0,0,m.w*T,m.h*T);
  for(let i=0;i<2400;i++)R(g,r()<.5?(late?'#728f40':'#5b9240'):(late?'#97b45c':'#83ba5e'),r()*m.w*T,r()*m.h*T,2,1);
  // mown pitch, lines and goals
  const X=9*T,Y=7*T,W=42*T,H=19*T,L='#f4f7ee';for(let i=0;i<14;i++)R(g,i%2?'rgba(255,255,220,.10)':'rgba(20,60,10,.10)',X+i*48,Y,48,H);
  const box=(x,y,w,h)=>{R(g,L,x,y,w,2);R(g,L,x,y+h-2,w,2);R(g,L,x,y,2,h);R(g,L,x+w-2,y,2,h)};box(X,Y,W,H);R(g,L,X+W/2-1,Y,2,H);box(X,Y+H/2-60,84,120);box(X+W-84,Y+H/2-60,84,120);
  g.fillStyle=L;for(let a=0;a<220;a++){const q=a/220*Math.PI*2;g.fillRect(X+W/2+Math.cos(q)*46|0,Y+H/2+Math.sin(q)*46|0,2,2)}
  const net=(x,f)=>{const y=14*T;R(g,'rgba(20,40,10,.25)',x+2,y+76,30,5);for(let j=0;j<74;j+=5)R(g,'rgba(255,255,255,.55)',x,y+j,28,1);for(let i=0;i<28;i+=5)R(g,'rgba(255,255,255,.55)',x+i,y,1,74);const p=f?x:x+26;R(g,'#fff',p,y-3,3,82);R(g,'#c9ccd2',p+2,y-3,1,82);R(g,'#fff',x,y-3,28,3);R(g,'#fff',x,y+76,28,3);m.block(x/T|0,14,2,5)};net(7*T,0);net(51*T,1);
  // the path in
  m.surf=(x,y)=>x<5&&y>14&&y<18||x>52&&y>20&&y<24?'brick':'grass';
  for(const[x,y]of[...Array(15)].map((_,i)=>[i%5,15+(i/5|0)]).concat([...Array(15)].map((_,i)=>[53+i%5,21+(i/5|0)]))){const a=x*T,b=y*T;R(g,'#b86a52',a,b,T,T);for(let j=0;j<4;j++){R(g,'#a05642',a,b+j*4+3,T,1);R(g,'#a05642',a+(j%2?4:12),b+j*4,1,3)}}
  R(g,'#5a3422',4*T,12*T+4,3,24);R(g,'#5a3422',7*T-3,12*T+4,3,24);label(g,'COOK FIELD',5.5*T,12*T);m.block(4,13,3,1);
  m.doors.push({x:0,y:15,w:1,h:3,to:'out',tx:66,ty:28});addGate(m,'field','E','qE',[57,21,1,3],[55,19]);
  // bleachers
  for(let k=0;k<4;k++){R(g,'#8d949f',18*T,3*T+k*9,22*T,8);R(g,'#c9ced6',18*T,3*T+k*9,22*T,3);R(g,'#5d636e',18*T,3*T+k*9+7,22*T,1)}m.block(18,3,22,3);
  const tent=(x,y,c,s)=>{const a=x*T,b=y*T;R(g,'rgba(30,40,10,.28)',a+2,b+44,62,6);for(const o of[2,59])R(g,'#e9e4da',a+o,b+14,3,32);for(let i=0;i<14;i++)R(g,i%4<2?c:shade(c,1.18),a+32-(i+1)*2.4,b-10+i*2,(i+1)*4.8,2);for(let i=0;i<8;i++)R(g,i%2?'#fff':c,a+i*8,b+18,8,6);R(g,'#2b1a24',a+12,b+34,40,12);R(g,'#f5efe8',a+13,b+35,38,5);R(g,c,a+13,b+40,38,5);if(s)label(g,s,a+32,b-24);m.block(x,y+1,4,2)};
  if(fest){tent(9,2,'#c8102e','LEMONADE');tent(43,2,'#2f5d8a','SIGN IN');tent(12,27,'#e2a32e','WATERMELON');tent(42,27,'#3c7a57','FACE PAINT');
    const spike=(x,y)=>{const a=x*T+8,b=y*T+8;R(g,'rgba(20,40,10,.3)',a-9,b+6,20,4);R(g,'#2b1a24',a-10,b-4,20,10);R(g,'#f2d06b',a-9,b-3,18,8);R(g,'#8a681f',a-6,b-1,12,4);m.block(x,y)};spike(18,11);spike(23,21);spike(38,12);
    const vb=(x,y)=>{const a=x*T;R(g,'#fff',a,y*T-14,2,30);R(g,'#fff',a+6*T,y*T-14,2,30);for(let j=0;j<12;j+=3)R(g,'rgba(255,255,255,.8)',a,y*T-12+j,6*T,1);for(let i=0;i<96;i+=4)R(g,'rgba(255,255,255,.5)',a+i,y*T-12,1,11);m.block(x,y,6,1)};vb(40,20);
    for(let k=0;k<2;k++){const y=[7,26][k]*T,x0=[14,17][k]*T,n=[156,140][k];for(let i=0;i<n;i++){R(g,['#c8102e','#ffd35c','#fff','#2f8fd0'][i%4],x0+i*3,y-8+Math.sin(i/6)*3,3,i%2?4:3)}}
    R(g,'#7a5235',29*T,23*T,44,10);R(g,'#ffd35c',29*T+4,23*T-4,8,7);R(g,'#c8102e',29*T+16,23*T-4,8,7);R(g,'#2f8fd0',29*T+28,23*T-4,8,7);m.block(29,23,3,1)}
  for(const[a,b]of[[24,16],[35,10],[30,20]]){R(g,'#2b1a24',a*T+2,b*T+2,7,7);R(g,'#fff',a*T+3,b*T+3,5,5);R(g,'#2b1a24',a*T+5,b*T+5,2,2)}
  const sp=[[2,3],[5,6],[14,1.6],[41,1.6],[48,5],[54,4],[56,9],[55,14],[56,17.5],[54,26],[56,30],[48,31],[37,30.6],[28,30.8],[20,31],[9,30],[3,28],[1,22],[4,21],[1,10]];sp.forEach(([x,y],i)=>{const a=x|0,b=y|0;if(m.isSolid(a,b)||m.isSolid(a,b+1)||fest&&(b<6&&(a>8&&a<14||a>42&&a<48)||b>26&&(a>11&&a<17||a>41&&a<47)))return;m.trees.push({x:a*T+8,y:b*T+14,k:i});m.block(a,b)});
  for(const[a,b]of[[8,6],[51,6],[8,27],[51,27]]){R(g,'#4b4f59',a*T+6,b*T-46,4,58);R(g,'#2b1a24',a*T-4,b*T-54,24,10);for(let i=0;i<3;i++)R(g,'#fff6d0',a*T-2+i*7,b*T-52,6,6);m.block(a,b);m.lights.push([a*T+8+(a<20?60:-60),b*T+(b<20?60:-40),130])}
  m.use('field',fest?'Cook Field Day sign-in':'Cook Field',fest?43:4,fest?3:13,fest?4:3,fest?2:1);m.zone('green','Cook Field',fest?15:9,7,fest?32:41,19);return m}
function outMap(wk,fair){
  const m=new GameMap('out','Campus',70,38),g=m.g,r=rng(9);
  const base=wk<5?"#6fa24c":"#8aa04c",lo=wk<5?"#5f9142":"#788f41",hi=wk<5?"#86b95e":"#a5b25c";R(g,base,0,0,m.w*T,m.h*T);
  for(let i=0;i<2600;i++)R(g,r()<.5?lo:hi,r()*m.w*T,r()*m.h*T,r()<.4?2:1,r()<.6?2:1);
  // brick walks: the long diagonal is a nod to Slant Walk
  const path=new Set();m.surf=(x,y)=>path.has(x+','+y)?'brick':'grass';const P=(x,y)=>{if(x>=0&&y>=0&&x<m.w&&y<m.h)path.add(x+','+y)};
  for(let i=0;i<=60;i++){const x=12+(37-12)*i/60,y=27+(15-27)*i/60;for(let a=0;a<3;a++)for(let b=0;b<2;b++)P(Math.round(x)+a-1,Math.round(y)+b)}
  for(let x=0;x<70;x++){P(x,28);P(x,29)}for(let y=0;y<28;y++)for(let x=53;x<56;x++)P(x,y);for(let y=13;y<30;y++){P(37,y);P(38,y);P(36,y)}for(let y=24;y<29;y++){P(12,y);P(13,y);P(11,y)}for(let x=24;x<52;x++){P(x,14);P(x,15)}for(let y=30;y<33;y++)for(let x=36;x<39;x++)P(x,y);for(let y=24;y<30;y++)P(47,y),P(48,y),P(60,y),P(61,y);
  for(const k of path){const[x,y]=k.split(',').map(Number),X=x*T,Y=y*T;R(g,"#b86a52",X,Y,T,T);for(let j=0;j<4;j++){R(g,"#a05642",X,Y+j*4+3,T,1);R(g,"#a05642",X+(j%2?4:12),Y+j*4,1,3);R(g,"#c97f66",X+(x*5+y*3+j*7)%13,Y+j*4,3,2)}
    if(!path.has(x+','+(y-1)))R(g,"#e2d2bd",X,Y,T,2);if(!path.has(x+','+(y+1)))R(g,"#8d4a3a",X,Y+14,T,2);if(!path.has((x-1)+','+y))R(g,"#e2d2bd",X,Y,2,T);if(!path.has((x+1)+','+y))R(g,"#cdb9a2",X+14,Y,2,T)}
  // street
  R(g,"#d8cbbb",0,33*T-6,m.w*T,6);R(g,"#5b5f69",0,33*T,m.w*T,5*T);for(let x=0;x<m.w*T;x+=28)R(g,"#f2d06b",x,35*T+4,16,2);m.block(0,33,m.w,5);m.block(36,33,3,5,0);R(g,'#e8e4dc',36*T-4,33*T,2,5*T);R(g,'#e8e4dc',39*T+2,33*T,2,5*T);for(let y=0;y<5*T;y+=10)R(g,'#f2efe8',36*T+2,33*T+y+2,44,5);
  // Armstrong
  let X=24*T,Y=1*T;R(g,"rgba(30,30,10,.25)",X-4,12*T+10,26*T+8,8);roof(g,X,Y+18,26*T,46);brick(g,X,Y+64,26*T,8*T+2-6);R(g,"#d8cbbb",X-1,12*T+4,26*T+2,8);
  for(let i=0;i<13;i++)if(i!==5&&i!==6&&i!==7){win(g,X+11+i*32,Y+76);win(g,X+11+i*32,Y+112)}for(let i=0;i<13;i+=2)if(i!==6){R(g,"#f3ece4",X+8+i*32,Y+30,16,16);for(let k=0;k<6;k++)R(g,"#59606e",X+8+i*32,Y+30-6+k,16,1);R(g,"#2f4a68",X+12+i*32,Y+34,8,10)}
  const dx=37.5*T;R(g,"#f6f0e8",dx-44,Y+66,88,8);pediment(g,dx,Y+42,96);columns(g,dx-42,Y+74,2,16,9*T-46);columns(g,dx+21,Y+74,2,16,9*T-46);R(g,"#f6f0e8",dx-20,Y+124,40,50);R(g,"#7d1626",dx-16,Y+128,32,46);R(g,"#2f4a68",dx-13,Y+132,11,20);R(g,"#2f4a68",dx+2,Y+132,11,20);R(g,"#e4b84a",dx-3,Y+156,2,4);R(g,"#e4b84a",dx+1,Y+156,2,4);cupola(g,dx,Y+2);
  R(g,"#d8cbbb",dx-26,12*T+2,52,5);R(g,"#bfae9b",dx-28,12*T+7,56,5);label(g,"ARMSTRONG STUDENT CENTER",dx,Y+101);m.block(24,1,26,12);m.block(36,12,3,1,0);m.doors.push({x:36,y:12,w:3,h:1,to:'asc',tx:51,ty:59});
  // King Library. Etheridge is in South Quad.
  X=3*T;Y=9*T;R(g,"rgba(30,30,10,.25)",X-4,24*T-6,19*T+8,8);roof(g,X,Y+6,19*T,40);brick(g,X,Y+46,19*T,15*T-46-6,"#ad463c");R(g,"#d8cbbb",X-1,24*T-12,19*T+2,8);
  for(let f=0;f<4;f++){R(g,"rgba(255,240,220,.35)",X,Y+46+f*44+40,19*T,1);for(let i=0;i<10;i++)if(!(f===3&&(i===4||i===5)))win(g,X+10+i*30,Y+56+f*44)}
  for(const i of[1,4.5,8]){R(g,"#f3ece4",X+10+i*30-4,Y+14,18,20);R(g,"#2f4a68",X+10+i*30,Y+18,10,12);for(let k=0;k<7;k++)R(g,"#747c8b",X+10+i*30-4+k,Y+14-k,18-k*2,1)}
  const ex=12.5*T;R(g,"#f6f0e8",ex-20,24*T-58,40,8);pediment(g,ex,24*T-68,48);columns(g,ex-19,24*T-50,2,33,44);R(g,"#7d1626",ex-10,24*T-42,20,38);R(g,"#2f4a68",ex-7,24*T-38,14,16);label(g,"KING LIBRARY",ex,24*T-82);m.block(3,9,19,15);m.block(12,23,1,1,0);R(g,"#d8cbbb",ex-14,24*T-6,28,8);m.use('library','King Library',12,23,1,1);
  // staff house
  X=44*T;Y=18*T;R(g,"rgba(30,30,10,.25)",X-3,24*T-6,7*T+6,7);roof(g,X-4,Y,7*T+8,34);R(g,"#e9dcc8",X,Y+34,7*T,58);for(let j=0;j<58;j+=5)R(g,"#d3c3ab",X,Y+34+j,7*T,1);win(g,X+10,Y+48,14,16);win(g,X+7*T-26,Y+48,14,16);R(g,"#2f5d8a",X+48,Y+46,16,46);R(g,"#e4b84a",X+60,Y+68,2,3);R(g,"#a33b35",X+80,Y-10,12,20);R(g,"#6b2a28",X+79,Y-12,14,3);R(g,"#d8cbbb",X+44,Y+90,24,8);m.block(44,18,7,6);m.block(47,23,1,1,0);
  // Jane's house, "Come As You Are"
  X=57*T;Y=18*T;R(g,"rgba(30,30,10,.25)",X-3,24*T-6,8*T+6,7);R(g,"#6d4a57",X-4,Y,8*T+8,34);for(let j=0;j<34;j+=4)R(g,"#5a3b47",X-4,Y+j+3,8*T+8,1);R(g,"#f3ece4",X-4,Y+31,8*T+8,4);R(g,"#f3dfa2",X,Y+34,8*T,58);for(let j=0;j<58;j+=5)R(g,"#dfc884",X,Y+34+j,8*T,1);win(g,X+12,Y+46,16,18);win(g,X+8*T-30,Y+46,16,18);R(g,"#b3152c",X+49,Y+46,16,46);R(g,"#e4b84a",X+61,Y+68,2,3);R(g,"#d8cbbb",X+36,Y+88,44,8);for(const o of[34,78])R(g,"#f8f3ec",X+o,Y+36,4,54);for(const o of[10,8*T-32])for(let i=0;i<20;i+=4){R(g,"#3f7d3b",X+o+i,Y+80,4,9);R(g,i%8?"#d86a8d":"#fff",X+o+i,Y+78,3,3)}label(g,"COME AS YOU ARE",X+4*T,Y+30,"#fff","#6d1020");m.block(57,18,8,6);m.block(60,23,1,1,0);m.use('jhouse',"Knock at Jane's house",60,23,1,1);
  // the Sundial
  {const x=27*T+16,y=23*T+2;g.fillStyle="#cdbfae";for(let j=-14;j<=14;j++){const w=Math.sqrt(196-j*j)*1.7|0;g.fillRect(x-w,y+j,w*2,1)}g.fillStyle="#b9a996";for(let j=-9;j<=9;j++){const w=Math.sqrt(81-j*j)*1.7|0;g.fillRect(x-w,y+j,w*2,1)}R(g,"#8d7f70",x-7,y-2,14,6);R(g,"#e9e0d4",x-5,y-20,10,20);R(g,"#c9bdb0",x+2,y-20,3,20);R(g,"#2b1a24",x-9,y-24,18,5);R(g,"#d9a441",x-8,y-23,16,3);R(g,"#d9a441",x-1,y-32,2,9);R(g,"#f2d06b",x+1,y-29,3,6);m.block(27,22,2,2);m.use('dial','The Sundial',27,22,2,2)}
  // trees, benches, lamps, flower beds
  const busy=new Set();if(fair){let k=0;const B=(x,y,f)=>{for(let a=-1;a<3;a++)for(let b=-1;b<3;b++)busy.add((x+a)+','+(y+b));booth(m,x,y,k++,f)};
    for(const x of[24,27,30,33,40,43,46,49])B(x,13,0);for(const x of[24,27,30,40,43,46,49])B(x,16,1);for(const y of[20,23,26]){B(33,y,2);B(40,y,3)}
    for(const[a,b,n]of[[24,33,0],[41,51,1]])for(let i=0;i<(b-a)*T;i+=3)R(g,['#c8102e','#ffd35c','#fff','#2f8fd0'][(i/3|0)%4],a*T+i,10*T-6+Math.sin(i/14)*4,3,i%2?5:4)}
  const spots=[[2,27],[8,27.4],[20,28],[24,20],[29,25.5],[33,27.4],[41,19],[53,17],[53,27],[23,9],[22,13.5],[1.5,31.5],[9,32],[17,32],[26,32],[34,32],[43,32],[51,32],[42,25],[32,22.5],[18,31.3],[1,14],[1,20],[52,6],[52,11],[22,4],[2,5],[8,6],[15,5],[55,20],[66.5,20],[64,31.3],[57,31.5],[62,32],[67,31.5],[58,14],[63,12],[67,8],[60,5],[55.5,14]];
  spots.forEach(([x,y],i)=>{const X=x|0,Yy=y|0;if([...Array(3)].some((_,k)=>path.has((X+k-1)+','+Yy))||busy.has(X+','+Yy))return;m.trees.push({x:X*T+8,y:Yy*T+14,k:i});m.block(X,Yy)});
  if(wk>2)for(let i=0;i<wk*90;i++){const t=m.trees[r()*m.trees.length|0],L=LEAF[2+(r()*3|0)];R(g,L[r()*2|0],t.x-30+r()*60,t.y-6+r()*24,2,1)}
  for(const[x,y]of[[27,17],[41,17],[18,27],[30,27]])if(!path.has(x+','+y)&&!busy.has(x+','+y)){const X=x*T,Y=y*T;R(g,"#2b1a24",X,Y+2,28,10);R(g,"#8a5a34",X+1,Y+3,26,3);R(g,"#a8703f",X+1,Y+7,26,3);R(g,"#2b1a24",X+3,Y+12,2,3);R(g,"#2b1a24",X+23,Y+12,2,3);m.block(x,y,2,1)}
  for(const[x,y]of[[34,16],[40,16],[15,26],[9,26],[28,30],[42,30],[20,30],[50,26],[63,26]]){if(path.has(x+','+y)||busy.has(x+','+y))continue;const X=x*T+6,Y=y*T;R(g,"#2b1a24",X,Y-20,3,34);R(g,"#2b1a24",X-3,Y-28,9,10);R(g,"#ffe9a8",X-1,Y-26,5,6);R(g,"#2b1a24",X-2,Y+12,7,3);m.block(x,y);m.lights.push([X+1,Y-22,58,1])}
  if(!fair)for(const[x,w]of[[25,9],[41,8]])for(let i=0;i<w*T;i+=3){R(g,"#3f7d3b",x*T+i,13*T-5+(i%2),3,6);R(g,["#c8102e","#fff","#e2a32e"][i%3],x*T+i,13*T-6+(i%4),2,2)}
  {const X=66*T,Y=26*T;R(g,'#5a3422',X+4,Y+6,3,26);R(g,'#5a3422',X+44,Y+6,3,26);label(g,'COOK FIELD >',X+24,Y)}m.doors.push({x:69,y:28,w:1,h:2,to:'field',tx:2,ty:16});
  addGate(m,'out','N','qA',[53,0,3,1],[51,3]);addGate(m,'out','W','qS',[0,28,1,2],[3,30]);addGate(m,'out','S','qC',[36,37,3,1],[33,31]);busStop(m,44,31);
  if(fair){m.zone('fair','Mega Fair',24,14,28,2);m.zone('fair','Mega Fair',35,16,5,12)}m.zone('green','Campus green',0,12,69,20);m.lights.push([dx,11*T,70,1],[ex,23*T,50,1],[47.5*T,22*T,46,1],[60.8*T,22*T,60,1]);return m}
