'use strict';
/* The whole campus as one place, drawn from the real map in world.js. 16 pixels are one tile, and one tile is 5 meters.
   Outside, S.x and S.y count tiles from the northwest corner. mt() turns meters east and south of the middle of campus into tiles. */
const mt=(x,y)=>[(x+1440)/5,(y+1770)/5];
/* What stands on the map besides its buildings: Jane's house, the Sundial, the Mega Fair, Cook Field, and the places teams practice.
   k is the part of campus it belongs to, x and y its corner, and under means it is painted on the ground. */
const SIGNS=[['ath','yager',178,-1306,142,-1480,14,22],['ath','track',30,-1634,25,-1722,30,14],['ath','soccer',306,-1384,316,-1524,22,25],['ath','hockeyf',20,-1402,-40,-1512,12,19],['ath','softball',54,-1290,-14,-1325,11,10],['qN','mckie',214,-664,185,-790,19,18],['qE','tennis',800,-346,745,-327,12,9]];
function STANDS(wk,fair,fest){const L=[],[dx,dy]=WD.anchor('dial'),P=(k,x,y,w,h,f,o={})=>L.push({k,x:Math.floor(x),y:Math.floor(y),w,h,f,...o});
  P('out',dx,dy,2,2,dialPart,{sy:dy+1});
  const c=mt(384,-387);P('field',363,c[1]+1,58,44,m=>fieldPart(m,fest),{under:1});
  // each team's sign, and the ground where it gathers
  for(const[k,v,x,y,zx,zy,zw,zh]of SIGNS){const[a,b]=mt(x,y),[p,q]=mt(zx,zy);
    P(k,a,b,2,1,m=>{const g=m.g;R(g,'#5a3422',6,-8,3,24);R(g,'#5a3422',24,-8,3,24);label(g,VENUES[v][0].replace(/^The /,'').toUpperCase(),16,-14,'#fff','#3c5a48');m.block(0,0,2,1);m.use('team',VENUES[v][0].replace(/^The/,'the'),0,0,2,1,{v});m.zone(v,VENUES[v][0],Math.floor(p)-Math.floor(a),Math.floor(q)-Math.floor(b),zw,zh)},{sy:b+1})}
  if(fair){const F=WD.fairSpots();F.forEach(([x,y,f],i)=>P('out',x,y,2,2,m=>booth(m,0,0,i,f),{sy:y+1+(f===1?1:0)}));const x0=Math.min(...F.map(f=>f[0]))-2,x1=Math.max(...F.map(f=>f[0]))+4,y0=Math.min(...F.map(f=>f[1]))-1,y1=Math.max(...F.map(f=>f[1]))+4;P('out',x0,y0,x1-x0,y1-y0,m=>m.zone('fair','Mega Fair',0,0,x1-x0,y1-y0),{under:1})}
  return L}
const WD=(()=>{
  const W=480,H=534,CH=32,SP=CH*T,Q=2,CN=SP/Q;
  const dec=a=>{const o=new Array(a.length);let x=0,y=0;for(let i=0;i<a.length;i+=2){o[i]=x+=a[i];o[i+1]=y+=a[i+1]}return o};
  const box=(L,p=0)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const r of L)for(let i=0;i<r.length;i+=2){a=Math.min(a,r[i]);c=Math.max(c,r[i]);b=Math.min(b,r[i+1]);d=Math.max(d,r[i+1])}return[a-p,b-p,c+p,d+p]};
  const hits=(q,x,y,w,h)=>q[0]<x+w&&q[2]>x&&q[1]<y+h&&q[3]>y;
  /* ---- what the ground is made of ---- */
  const GRASS=0,WALK=1,ROAD=2,LOT=3,CROSS=4,WOOD=5,BED=6,WATER=7,CURB=8,EDGE=9,BRICK=10,DIRT=11,STEP=12,TURF=13,BLUE=14,CLAY=15,TRACK=16,SAND=17,COURT=18,GRAVEL=19,SOIL=20;
  let ready=0;const poly=[],line=[],ROADS=[],B=[],byName={},PITCH=[],CR=[];
  function open(){if(ready)return;ready=1;
    const P=(v,rs)=>poly.push({v,rs,q:box(rs)});
    for(const r of GEO.wood)P(WOOD,r.map(dec));for(const r of GEO.water)P(WATER,r.map(dec));
    for(const r of GEO.garden)P(BED,r.map(dec));
    for(const[k,n,l,r]of GEO.pitch.slice().sort((a,b)=>(b[2]==='stadium')-(a[2]==='stadium'))){const rs=r.map(dec),v=l==='bleachers'?-1:l==='stadium'?(/McKie|baseball/.test(n+k)?DIRT:WALK):l==='track'?TRACK:l==='swimming_pool'?WATER:/tennis/.test(k)?COURT:/field_hockey/.test(k)?BLUE:/beach|volley|equest/.test(k)?SAND:/basket/.test(k)?ROAD:TURF;if(v>=0)P(v,rs);PITCH.push({k,n,l,rs,q:box(rs,6)})}
    for(const r of GEO.park)P(LOT,r.map(dec));for(const[b,r]of GEO.plaza)P(b?BRICK:WALK,r.map(dec));
    const L=(v,p,w,o={})=>{const e={v,p,w,q:box([p],w),...o};line.push(e);return e};
    for(const r of GEO.stream)L(WATER,dec(r),11);
    for(const[w,n,k,r]of GEO.road){const e=L(k===2?GRAVEL:ROAD,dec(r),w,{n:GEO.names[n],k});if(!k)ROADS.push(e)}
    for(const[s,...r]of GEO.walk)L(s===1?BRICK:s===2?GRAVEL:WALK,dec(r),s===2?9:12,{walk:1});for(const r of GEO.step)L(STEP,dec(r),14,{walk:1});
    for(const r of GEO.cross){const p=dec(r);L(WALK,p,12,{walk:1,x:1});CR.push({p,q:box([p],10)})}
    GEO.bld.forEach(([n,k,lv,r],i)=>{const rs=r.map(dec),q=box(rs),w=q[2]-q[0],h=q[3]-q[1],a=Math.max(...rs.map(r=>Math.abs(area(r)))),b={i,n,k,lv,rs,q,a};if(n&&!byName[n])byName[n]=b;B.push(b);style(b)});
  }
  const area=r=>{let s=0;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2)s+=r[j]*r[i+1]-r[i]*r[j+1];return s/2};
  const hole=(rs,r)=>{let n=false;for(const o of rs)if(o!==r)for(let i=0,k=o.length-2;i<o.length;k=i,i+=2)if(o[k+1]>r[1]!==o[i+1]>r[1]&&r[0]<o[k]+(r[1]-o[k+1])/(o[i+1]-o[k+1])*(o[i]-o[k]))n=!n;return n};
  const HOUSE=['#f3dfa2','#cfe0d0','#d9c3b0','#c7d3de','#e9dcc8','#d8b0a0','#a33b35','#efe6da'],FLAT=/Garage|Recreational|Goggin|Farmer|Plant|Demske|Athletic|Gross|Cole Service|Multimodal|Kramer|Kroger|Center for the Perf|Hiestand|Psychology|Clinical|Data Science|Art Museum|Yager/;
  function style(b){const u=b.k==='u'||b.k==='d'||/Hall$|Recreational|Goggin|Millett|Shriver|Armstrong|Garage|Marcum Hotel|Chapel|Museum|Center for the Perf|Hepburn|Lodge$|Commons Center/.test(b.n),sm=b.a<2400;b.u=u;
    const tall={'Beta Bell Tower':92,'Verlin L. Pulley Tower':112}[b.n];b.tower=!!tall;
    b.h=tall||(b.k==='g'?26:b.a<420?14:sm?(b.k==='s'?30:26):u?46:b.k==='a'?42:b.k==='c'?40:34);b.dn=tall?4:Math.round(b.h*.36);
    b.flat=FLAT.test(b.n)||!u&&!sm&&b.k!=='c'&&(b.k==='s'||b.a>9000)||b.k==='s';
    const r=(b.i*37+11)%97;b.wall=b.tower?'#a33b35':u?['#a33b35','#ad463c','#9a3a3a','#a5403a'][b.i%4]:/Garage/.test(b.n)?'#b9a996':b.k==='c'?['#b8ab98','#a5524a'][b.i%2]:sm?HOUSE[r%8]:['#a9574a','#c4a98a','#9a4a3a','#b59a80'][r%4];if(/Garage/.test(b.n))b.wall='#b9a996';
    b.top=b.flat?'#a9adb3':u?'#5d6472':['#59606e','#6d4a57','#5b4a3c','#4b5f5a','#66615d'][r%5];b.br=/^#(a33b35|ad463c|9a3a3a|a5403a|a9574a|9a4a3a|a5524a)$/.test(b.wall);
    b.box=[b.q[0]-4,b.q[1]+b.dn-b.h-8,b.q[2]+4,b.q[3]+b.dn+4]}
  /* ---- filling shapes on a grid: s pixels to a cell, ox and oy the corner ---- */
  function fill(G,gw,gh,s,ox,oy,rs,v,dy=0){let y0=1e9,y1=-1e9;for(const r of rs)for(let i=1;i<r.length;i+=2){y0=Math.min(y0,r[i]);y1=Math.max(y1,r[i])}
    const a=Math.max(0,Math.ceil((y0+dy-oy)/s-.5)),b=Math.min(gh-1,Math.floor((y1+dy-oy)/s-.5)),X=[];
    for(let j=a;j<=b;j++){const y=(j+.5)*s+oy-dy;X.length=0;for(const r of rs)for(let i=0,k=r.length-2;i<r.length;k=i,i+=2){const p=r[k+1],q=r[i+1];if(p>y!==q>y)X.push(r[k]+(y-p)/(q-p)*(r[i]-r[k]))}
      X.sort((p,q)=>p-q);for(let k=0;k+1<X.length;k+=2){const l=Math.max(0,Math.ceil((X[k]-ox)/s-.5)),e=Math.min(gw-1,Math.floor((X[k+1]-ox)/s-.5));for(let i=l;i<=e;i++)typeof v==='number'?G[j*gw+i]=v:v(j*gw+i,i,j)}}}
  function stroke(G,gw,gh,s,ox,oy,p,w,v){const r=w/2,R2=r*r;for(let k=0;k<p.length-2;k+=2){const ax=p[k],ay=p[k+1],bx=p[k+2],by=p[k+3],dx=bx-ax,dy=by-ay,d=dx*dx+dy*dy||1,
      i0=Math.max(0,Math.floor((Math.min(ax,bx)-r-ox)/s)),i1=Math.min(gw-1,Math.ceil((Math.max(ax,bx)+r-ox)/s)),j0=Math.max(0,Math.floor((Math.min(ay,by)-r-oy)/s)),j1=Math.min(gh-1,Math.ceil((Math.max(ay,by)+r-oy)/s));
      for(let j=j0;j<=j1;j++){const y=(j+.5)*s+oy;for(let i=i0;i<=i1;i++){const x=(i+.5)*s+ox,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/d)),e=x-ax-t*dx,f=y-ay-t*dy;if(e*e+f*f<=R2)typeof v==='number'?G[j*gw+i]=v:v(j*gw+i,i,j)}}}}
  /* ---- the parts of campus: which one is nearest ---- */
  const HB=n=>{const b=byName[n];return b?[(b.q[0]+b.q[2])/32,(b.q[1]+b.q[3])/32]:null};
  const SEED={
    out:[[189,-116],[120,-116],[255,-116],[41,-129],[92,-11],[280,5],[138,-228],[50,-290],[165,-333],[272,-331],[323,-111],[324,116],[35,-60],[230,-40],[340,-30],[222,126],[60,30],[43,-228],[430,12],[405,-25]],
    field:[[502,-340],[430,-340],[575,-340],[502,-270],[430,-250],[575,-250],[502,-190],[430,-160],[575,-160]],
    ath:[[171,-1409],[34,-1171],[160,-1557],[-15,-1471],[370,-1460],[320,-1340],[15,-1300],[100,-1680],[-25,-1600],[147,-1151],[167,-1212],[-128,-1171],[38,-1227],[280,-1200],[620,-1450]],
    qA:[[-247,-226],[-280,-130],[-302,-300],[-119,-261],[-119,-135],[-53,-136],[-200,-60],[-81,-31],[-74,30],[-20,-330]],
    qN:[[202,-729],[241,-449],[115,-447],[73,-533],[207,-538],[301,-582],[313,-469],[150,-949],[79,-747],[150,-800],[340,-687],[320,-780],[340,-930]],
    qC:[[-331,39],[-314,201],[-174,165],[-183,306],[30,135],[30,190],[-321,307],[-48,180]],
    qS:[[32,436],[302,639],[124,598],[160,560],[30,640],[190,640],[340,700],[160,800],[170,330]],
    qH:[[-240,440],[-259,346],[-254,591],[-177,542],[-264,758],[-150,540],[-60,640],[-330,540]],
    qE:[[453,-496],[492,-703],[632,-720],[775,-307],[787,-388],[429,-586],[680,-330],[660,-260],[678,-178],[560,-860],[760,-600],[870,-420],[720,-200]],
    qW:[[463,-44],[478,149],[595,225],[497,642],[461,325],[430,464],[742,492],[624,600],[871,646],[600,480],[430,240],[800,120],[900,250],[700,-60],[560,760],[520,560],[620,-80],[820,-60],[430,560]],
    qG:[[-345,-450],[-300,-560],[-200,-600],[-100,-560],[-60,-450],[-190,-450],[-50,-800],[-140,-880],[-240,-900],[-300,-700],[-180,-760],[-400,-640],[-400,-820],[-60,-960]],
    qM:[[-900,-400],[-800,-400],[-700,-400],[-600,-400],[-500,-400],[-430,-400],[-920,-300],[-650,-300],[-780,-300],[-520,-300],[-1050,-400],[-560,-480],[-700,-480],[-840,-480]],
    qT:[[-917,-190],[-645,-190],[-520,-190],[-420,-190],[-780,-190],[-917,-70],[-645,-70],[-500,-60],[-420,-60],[-917,100],[-645,100],[-500,100],[-420,100],[-780,100],[-917,300],[-645,300],[-500,300],[-430,300],[-780,300],[-917,480],[-645,480],[-500,480],[-420,480],[-780,480],[-900,620],[-645,620],[-500,620],[-420,620],[-1050,300],[-1050,500],[-1050,-100]],
    qP:[[-900,-600],[-700,-620],[-560,-620],[-900,-740],[-700,-740],[-560,-740],[-900,-900],[-700,-900],[-540,-900],[-860,-1260],[-700,-1230],[-1000,-1250],[-1150,-1400],[-1100,-700],[-1100,-900],[-1300,-650],[-1300,-900],[-1370,300],[-1130,40],[-1300,0],[-1250,-300],[-1200,450],[-600,-1100],[-520,-1300],[-700,-1500]],
    qL:[[-409,790],[-375,739],[-600,740],[-719,786],[-823,864],[-900,720],[-520,860],[-1000,850],[300,800],[420,800],[560,860],[700,860]]};
  const HALLQ=['qA','qN','qC','qS','qH','qE','qW'],IDS=Object.keys(SEED);let AT=null;
  /* ---- the ground plan ---- */
  const TRAIL=[];let FOOT=null;let KG=null,FS=null,BASE=null,RN=null,TR=[],LT=[],CARS=[],PATHS=[],NAMES=[],DOOR={},TB={},LB={},CB={},BB={},GB={};
  const get=(x,y)=>x<0||y<0||x>=W||y>=H?WOOD:KG[y*W+x],solid0=(x,y)=>x<0||y<0||x>=W||y>=H||BASE[y*W+x]===1;
  const feet=v=>v===WALK||v===BRICK||v===STEP||v===GRAVEL||v===CROSS;
  const add=(M,x,y,o)=>{const k=(x/CH|0)+','+(y/CH|0);(M[k]||(M[k]=[])).push(o)},around=(M,x0,y0,x1,y1)=>{const o=[];for(let b=Math.max(0,Math.floor(y0/CH));b<=y1/CH;b++)for(let a=Math.max(0,Math.floor(x0/CH));a<=x1/CH;a++){const l=M[a+','+b];if(l)o.push(...l)}return o};
  function plan(){if(KG)return;open();KG=new Uint8Array(W*H);BASE=new Uint8Array(W*H);RN=new Uint8Array(W*H);const f=(rs,v)=>fill(KG,W,H,T,0,0,rs,v),s=(p,w,v)=>stroke(KG,W,H,T,0,0,p,w,v);
    for(const p of poly)f(p.rs,p.v);for(const l of line){if(l.v===WATER)s(l.p,15,WATER)}
    for(const l of line)if(l.k===1||l.k===2)s(l.p,Math.max(l.w,18),l.v);for(const l of line)if(l.walk&&!l.x)s(l.p,19,l.v);
    ROADS.forEach((l,i)=>{const n=GEO.names.indexOf(l.n)+1;stroke(RN,W,H,T,0,0,l.p,l.w+8,k=>{RN[k]=RN[k]&&RN[k]!==n?255:n});s(l.p,Math.max(l.w,20),ROAD)});
    for(const l of line)if(l.x)s(l.p,19,k=>{if(KG[k]!==ROAD)KG[k]=WALK;else KG[k]=CROSS});
    for(let i=0;i<W*H;i++)if(KG[i]===WOOD||KG[i]===WATER)BASE[i]=1;
    for(const b of B)for(let d=b.dn;;d-=12){fill(BASE,W,H,T,0,0,b.rs,1,Math.max(d,b.dn-b.h+6));if(d<=b.dn-b.h+6)break}
    FOOT=new Uint8Array(W*H);for(const b of B)for(const d of[b.dn,b.dn-b.h/2,b.dn-b.h+6])fill(FOOT,W,H,T,0,0,b.rs,1,d);for(const b of B)add(BB,(b.q[0]+b.q[2])/32|0,(b.q[1]+b.q[3])/32|0,b);
    for(const p of PITCH)if(p.l==='bleachers')fill(BASE,W,H,T,0,0,p.rs,1);
    for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(x<1||y<1||x>=W-1||y>=H-1)BASE[y*W+x]=1;
    // the seeds: hand-placed ones, and every hall in its own quad
    const sd=[];for(const k of IDS)for(const[x,y]of SEED[k])sd.push([...mt(x,y),IDS.indexOf(k)]);for(const k of HALLQ)for(const a of QUADS[k].a){const c=HB(AREAS[a][0]);if(c)sd.push([c[0],c[1],IDS.indexOf(k)]);else console.warn('no hall',AREAS[a][0])}
    AT=new Uint8Array(120*134);for(let y=0;y<134;y++)for(let x=0;x<120;x++){let d=1e9,k=0;for(const q of sd){const e=(q[0]-x*4-2)**2+(q[1]-y*4-2)**2;if(e<d){d=e;k=q[2]}}AT[y*120+x]=k}
    for(const k of IDS)RC[k]=[1e9,1e9,0,0];for(const[x,y,k]of sd){const r=RC[IDS[k]];r[0]=Math.min(r[0],x-14);r[1]=Math.min(r[1],y-14);r[2]=Math.max(r[2],x+14);r[3]=Math.max(r[3],y+14)}
    for(const k of IDS){const r=RC[k];r[0]=Math.max(1,r[0]|0);r[1]=Math.max(1,r[1]|0);r[2]=Math.min(W-1,r[2])-r[0]|0;r[3]=Math.min(H-1,r[3])-r[1]|0}
    doors();PATHS.forEach(pave);
    labels();fixed();link();cars();green();link(1);FS=BASE.slice()}
  const pave=([p])=>stroke(KG,W,H,T,0,0,p,17,k=>{if(!BASE[k]&&KG[k]!==ROAD&&KG[k]!==CROSS)KG[k]=WALK});
  /* Every walk can be reached. Where the woods close one off, a trail goes through; tiny pockets nobody can get to are closed. */
  function link(shut){const s=STOP.out,flood=(q,see,ok)=>{for(let i=0;i<q.length;i++){const x=q[i]%W;for(const d of[1,-1,W,-W]){const k=q[i]+d;if(k<0||k>=W*H||d===1&&x===W-1||d===-1&&!x||see[k]||!ok(k))continue;see[k]=1;q.push(k)}}return q},see=new Uint8Array(W*H),k0=(s[1]+1)*W+s[0];see[k0]=1;flood([k0],see,k=>!BASE[k]);
    const see2=new Uint8Array(W*H);for(let i=0;i<W*H;i++){if(BASE[i]||see[i]||see2[i])continue;see2[i]=1;const c=flood([i],see2,k=>!BASE[k]&&!see[k]),n=c.filter(k=>feet(KG[k])).length;let done=0;
      if(!shut&&(n>5||c.some(k=>KG[k]===COURT))){const from=new Map(c.map(k=>[k,-1])),q=c.slice(),mine=new Set(c);out:for(let j=0;j<q.length&&j<9000;j++)for(const d of[1,-1,W,-W]){const k=q[j]+d;if(from.has(k)||k<0||k>=W*H)continue;if(see[k]){let t=q[j];while(t>=0&&!mine.has(t)){if(BASE[t]){BASE[t]=0;KG[t]=GRAVEL;TRAIL.push(t)}see[t]=1;t=from.get(t)}for(const t of c)see[t]=1;done=1;break out}if(!BASE[k]||KG[k]===WOOD&&!FOOT[k]){from.set(k,q[j]);q.push(k)}}}
      if(shut&&!done)for(const k of c)BASE[k]=1}}
  /* ---- doors: the front of a building, near the walk that leads to it ---- */
  /* South-facing edges of a building, where a door and windows show. */
  function fronts(b){if(b.fr)return b.fr;const o=[];for(const r of b.rs){const cw=(area(r)>0)!==hole(b.rs,r);for(let i=0,k=r.length-2;i<r.length;k=i,i+=2){let ax=r[k],ay=r[k+1],bx=r[i],by=r[i+1];const nx=(by-ay)*(cw?1:-1),ny=(ax-bx)*(cw?1:-1);if(ny<=0)continue;if(ax>bx)[ax,ay,bx,by]=[bx,by,ax,ay];o.push([ax,ay+b.dn,bx,by+b.dn,ny/Math.hypot(nx,ny)])}}return b.fr=o.sort((p,q)=>Math.max(p[1],p[3])-Math.max(q[1],q[3]))}
  const wayTo=(x,y,max=26,ok=v=>feet(v)||v===ROAD||v===LOT||v===WALK)=>{if(solid0(x,y))return null;const q=[[x,y,-1]],see=new Set([y*W+x]);for(let i=0;i<q.length&&i<2600;i++){const[a,b]=q[i];if(i&&ok(get(a,b))){const p=[];for(let k=i;k>=0;k=q[k][2])p.unshift([q[k][0],q[k][1]]);return p}for(const[c,d]of[[0,1],[1,0],[-1,0],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const u=a+c,v=b+d,k=v*W+u;if(see.has(k)||solid0(u,v)||c&&d&&(solid0(a+c,b)||solid0(a,b+d))||Math.abs(u-x)>max||Math.abs(v-y)>max)continue;see.add(k);q.push([u,v,i])}}return null};
  const ENT=(()=>{const o=[];for(let i=0;i<GEO.ent.length;i++)o.push(GEO.ent[i]);return o})();
  function doorOf(b,at){if(b.door)return b.door;let best=null,bs=1e9;const cx=(b.q[0]+b.q[2])/2;
    for(const e of fronts(b)){if(e[2]-e[0]<14||e[4]<.75)continue;const C=[(e[0]+e[2])/2];if(e[2]-e[0]>90)C.push(e[0]+24,e[2]-24);const M=ENT.filter(q=>q[0]>e[0]+7&&q[0]<e[2]-7&&Math.abs(q[1]+b.dn-(e[1]+(e[3]-e[1])*(q[0]-e[0])/(e[2]-e[0]||1)))<9);for(const q of M)C.push(q[0]);
      C.forEach(x=>{const y=e[1]+(e[3]-e[1])*(x-e[0])/(e[2]-e[0]||1),X=Math.floor(x/T),Y=Math.floor((y-1)/T);if(solid0(X,Y+1)||!solid0(X-1,Y-1)&&!solid0(X+1,Y-1))return;const p=wayTo(X,Y+1);if(!p)return;const m=M.find(q=>q[0]===x),s=p.length-(m?m[2]?14:7:0)-Math.min(10,(e[2]-e[0])/20)+Math.abs(x-cx)/60+(at?Math.hypot(x/T-at[0],y/T-at[1])*2:0);if(s<bs){bs=s;best={x:X,y:Y,px:X*T+8,py:Math.round(y),p}}})}
    if(!best)return null;b.door=best;BASE[best.y*W+best.x]=0;PATHS.push([best.p.flatMap(([x,y])=>[x*T+8,y*T+8]),13]);return best}
  /* Off campus, every home area gets a real house or apartment building close to where it says it is. */
  const OFFAT={'Alpha Delta Phi':[-402,-345],'Alpha Epsilon Pi':[-190,-912],'Alpha Sigma Phi':[-285,-512],'Beta Theta Pi':[-338,-450],'Chi Psi':[-78,-690],'Delta Chi':[-400,-625],'Delta Kappa Epsilon':[-140,-912],'Delta Sigma Phi':[-7,-720],'Delta Upsilon':[-75,-790],'Kappa Alpha Order':[-165,-560],'Kappa Sigma':[-42,-669],'Lambda Chi Alpha':[-14,-790],'Phi Delta Theta':[0,-440],'Phi Gamma Delta':[-392,-446],'Phi Kappa Psi':[-400,-215],'Phi Kappa Tau':[-10,-880],'Pi Kappa Alpha':[-65,-560],'Pi Kappa Phi':[-400,-285],'Sigma Alpha Epsilon':[-10,-835],'Sigma Alpha Mu':[-400,-168],'Sigma Chi':[-75,-912],'Sigma Phi Epsilon':[-265,-560],'Tau Kappa Epsilon':[-400,-255],'Theta Chi':[-515,-745],
    'Level 27, north buildings':[-409,840],'Level 27, south buildings':[-470,850],'The Annex, east buildings':[-250,700],'The Annex, west buildings':[-560,740],'Hawks Landing':[-870,-1200],'The Commons':[-740,-1190],'The Verge':[-409,790],'Miami Preserve':[-1130,40],'Oxford West':[-1346,303],'Talawanda Grove':[-660,-1265],'College Corner Pike apartments':[-1310,-640],'Uptown apartments, west of Main':[-700,-370],'Uptown apartments, east of Main':[-540,-460],
    'South Campus Avenue near Spring':[-400,-40],'Church Street':[-560,-565],'South College Avenue near Rose':[-890,370],'Withrow Street':[-560,-680],'South Main Street near Rose':[-670,370],'South Campus Avenue near Rose':[-400,380],'Sycamore Street, west':[-1050,-915],'Sycamore Street, east':[-480,-915],'South College Avenue near Walnut':[-890,-290],'South Main Street near Walnut':[-670,-290],'South College Avenue near Collins':[-890,-170],'South Main Street near Collins':[-670,-170],'South College Avenue near Spring':[-890,-50],'South Main Street near Spring':[-670,-50],'South College Avenue near Chestnut':[-890,620],'South Main Street near Chestnut':[-670,620],'North of Sycamore':[-560,-1040]};
  const offs=[],PLACE={},JANE=[];
  function doors(){for(const k of HALLQ)for(const a of QUADS[k].a){const b=byName[AREAS[a][0]];if(!b)continue;b.area=a;const d=doorOf(b);if(d)DOOR[a]=d;else console.warn('no door',b.n)}
    const used=new Set;for(const k of IDS)if(QUADS[k]?.off)for(const a of QUADS[k].a){const t=OFFAT[AREAS[a][0]];if(!t){console.warn('no place',AREAS[a][0]);continue}const[tx,ty]=mt(...t),apt=/Annex|Verge|Level|Grove|partments|West|Hawks|Preserve|buildings|^The Commons/.test(AREAS[a][0]);
      const L=around(BB,tx-40,ty-40,tx+40,ty+40).filter(b=>!used.has(b)&&!b.u&&b.a>650&&b.k!=='c'&&b.k!=='g'&&!b.fd&&!(b.n&&!/partment|Chi|Phi|Sigma|Kappa|^$/.test(b.n)&&b.n!==AREAS[a][0])).map(b=>[Math.hypot((b.q[0]+b.q[2])/32-tx,(b.q[1]+b.q[3])/32-ty)-(b.n===AREAS[a][0]?99:0)-(apt?Math.min(8,b.a/900):0),b]).sort((p,q)=>p[0]-q[0]);
      for(const[,b]of L.slice(0,24)){const d=doorOf(b);if(!d)continue;used.add(b);b.area=a;b.off=1;if(AREAS[a][1]===1){b.wall=['#a33b35','#e9dcc8','#8d9aa6','#ad463c'][a%4];b.br=a%4===0||a%4===3}DOOR[a]=d;offs.push([b,k]);break}
      if(DOOR[a]==null)console.warn('no house',AREAS[a][0])}
    // Jane's house is a cottage across Patterson Avenue from Armstrong. The spot is made up for the game.
    {const b=byName['Langstroth Cottage'];b.n='';b.u=false;b.jane=1;b.wall='#f3dfa2';b.br=false;b.top='#6d4a57';b.h=34;b.dn=12;b.fr=null;b.box=[b.q[0]-4,b.q[1]-34,b.q[2]+4,b.q[3]+16];const d=doorOf(b);PLACE.jane=d;JANE.push(d.x,d.y)}
    for(const[k,n,t]of[['king','King Library'],['goggin','Goggin Ice Arena'],['rec','Recreational Sports Center'],['millett','Millett Assembly Hall'],['obf','Oxford Bible Fellowship'],['farmer','Farmer School of Business'],['shriver','Shriver Center'],['ascS','Armstrong Student Center']]){const b=byName[n];if(!b){console.warn('no',n);continue}const d=doorOf(b);if(d)PLACE[k]=d;else console.warn('no door',n)}
    // three places to eat, in real shop fronts on High Street
    const SH=around(BB,...mt(-640,-500),...mt(-380,-380)).filter(b=>b.q[3]/3.2-1770>-436&&b.q[3]/3.2-1770<-425&&b.q[2]-b.q[0]>30&&!b.off).sort((p,q)=>p.q[0]-q.q[0]);QUADS.qM.food.forEach((f,i)=>{const b=SH.filter(b=>!b.fd&&!b.door).sort((p,q)=>Math.abs((p.q[0]+p.q[2])/6.4-1440+[555,475,425][i])-Math.abs((q.q[0]+q.q[2])/6.4-1440+[555,475,425][i]))[0];if(!b)return console.warn('no shop',f);const d=doorOf(b);b.fd=f;b.flat=true;b.h=Math.max(b.h,36);PLACE[f]=d})}
  /* ---- names on the streets ---- */
  const LAB=[];
  function labels(){for(const l of ROADS){if(!l.n)continue;let run=0;for(let k=0;k<l.p.length-2;k+=2){const dx=l.p[k+2]-l.p[k],dy=l.p[k+3]-l.p[k+1],d=Math.hypot(dx,dy);for(let u=0;u<d;u+=24){const x=l.p[k]+dx*u/d,y=l.p[k+1]+dy*u/d;if(LAB.some(q=>Math.hypot(q[0]-x,q[1]-y)<(q[2]===l.n?620:90))||[[0,0],[3,0],[-3,0],[0,3],[0,-3]].some(([a,b])=>{const n=RN[((y/T|0)+b)*W+(x/T|0)+a];return n&&n!==GEO.names.indexOf(l.n)+1})||get(x/T|0,y/T|0)===CROSS)continue;LAB.push([Math.round(x),Math.round(y),l.n])}}}}
  const short=n=>n.replace(/Street/,'St').replace(/Avenue/,'Ave').replace(/Road/,'Rd').replace(/Drive/,'Dr').replace(/^(North|South|East|West) (?!C|D)/,(m,a)=>a[0]+' ').replace(/^(North|South|East|West) C/,(m,a)=>a[0]+' C').toUpperCase();
  /* ---- bus stops, arrival points and where things happen ---- */
  const STOPAT={out:[262,-62],qA:[-150,-60],qN:[45,-835],qC:[15,120],qS:[-90,440],qH:[-135,560],qE:[620,-470],qW:[620,215],qG:[-150,-660],qM:[-520,-410],qT:[-655,60],qP:[-890,-1180],qL:[-400,700],field:[395,-250],ath:[60,-1110]},STOP={};
  /* The open spot nearest to a place, with room for w by h tiles that aren't on a walk, and a walk right below. */
  function spot(x,y,w,h,lo=22,wantWalk=1){let b=null,bd=1e9;for(let v=-lo;v<=lo;v++)for(let u=-lo;u<=lo;u++){const X=(x|0)+u,Y=(y|0)+v,d=u*u+v*v;if(d>=bd)continue;let ok=true;for(let j=0;j<h&&ok;j++)for(let i=-1;i<=w&&ok;i++){const g=get(X+i,Y+j);if(solid0(X+i,Y+j)||g===ROAD||g===CROSS||g===WATER||(i>=0&&i<w&&feet(g)))ok=false}if(!ok)continue;if(wantWalk){let n=0;for(let j=0;j<2;j++)for(let i=0;i<w;i++)if(!solid0(X+i,Y+h+j)&&feet(get(X+i,Y+h+j)))n++;if(!n)continue}bd=d;b=[X,Y]}return b}
  const ANCH={};
  function fixed(){for(const k of IDS){const p=spot(...mt(...STOPAT[k]),2,1,40);if(!p){console.warn('no stop',k);continue}STOP[k]=p;BASE[p[1]*W+p[0]]=BASE[p[1]*W+p[0]+1]=1}
    const[sx,sy]=mt(38,29);ANCH.dial=[sx|0,sy|0];for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])BASE[(ANCH.dial[1]+b)*W+ANCH.dial[0]+a]=1}
  /* The Mega Fair: tables along the walks right outside Armstrong. f: 0 stands above its walk and looks down, 1 below and looks up. */
  let FSP=null;function fairSpots(){if(FSP)return FSP;const d=PLACE.ascS,o=[],[x0,y0]=mt(20,-125),[x1,y1]=mt(290,-62),C=[],g=(x,y)=>(get(x,y)===GRASS||get(x,y)===BED)&&!BASE[y*W+x],w=(x,y)=>feet(get(x,y))&&!BASE[y*W+x];
    for(let y=y0|0;y<y1;y++)for(let x=x0|0;x<x1;x++){if(solid0(x,y-1)||solid0(x+1,y-1)||solid0(x,y-2)||solid0(x+1,y-2))continue;if(g(x,y)&&g(x+1,y)&&w(x,y+1)&&w(x+1,y+1))C.push([x,y,0]);if(g(x,y)&&g(x+1,y)&&g(x,y+1)&&g(x+1,y+1)&&w(x,y-1)&&w(x+1,y-1))C.push([x,y,1])}
    C.sort((a,b)=>Math.hypot(a[0]-d.x,a[1]-d.y)-Math.hypot(b[0]-d.x,b[1]-d.y));for(const c of C)if(o.length<22&&!(Math.abs(c[0]+.5-d.x)<3&&c[1]<=d.y+3&&c[1]>=d.y-1)&&!o.some(q=>Math.abs(q[0]-c[0])<4&&Math.abs(q[1]-c[1])<4))o.push(c);return FSP=o}
  /* ---- parked cars and trees ---- */
  function cars(){const r=rng(77),COL=['#a8322d','#2f5d8a','#e9e4da','#59606e','#3c7a57','#c9a24a','#2b2f3a','#b9bec8'];
    for(const p of poly)if(p.v===LOT){const G=new Map,x0=p.q[0]/T|0,y0=p.q[1]/T|0,x1=p.q[2]/T|0,y1=p.q[3]/T|0;const inn=new Set;fill(null,W,H,T,0,0,p.rs,k=>inn.add(k));
      const free=(x,y)=>inn.has(y*W+x)&&KG[y*W+x]===LOT&&!BASE[y*W+x];
      for(let y=y0;y<=y1;y++)if((y-y0)%4===0||(y-y0)%4===2&&0)for(let x=x0;x<=x1;x++)if(free(x,y)&&free(x,y+1)&&![...Object.values(DOOR),...Object.values(PLACE)].some(d=>Math.abs(d.x-x)<2&&y>=d.y-1&&y<d.y+4)){add(LB,x,y,{line:1,x,y});if(x%9===4||r()<.38)continue;const o={x,y,c:COL[r()*8|0]};CARS.push(o);add(CB,x,y,o);BASE[y*W+x]=1;BASE[(y+1)*W+x]=1}}}
  const near2=[];
  function green(){const r=rng(5),dn=new Set;for(const L of[DOOR,PLACE])for(const k in L)for(let v=-1;v<5;v++)for(let u=-3;u<4;u++)dn.add((L[k].y+v)*W+L[k].x+u);for(const k in STOP)for(let v=-2;v<4;v++)for(let u=-2;u<5;u++)dn.add((STOP[k][1]+v)*W+STOP[k][0]+u);if(JANE[0])for(let v=-1;v<6;v++)for(let u=-4;u<5;u++)dn.add((JANE[1]+v)*W+JANE[0]+u);for(const q of SIGNS){const[x,y]=mt(q[2],q[3]).map(Math.floor);for(let v=-1;v<4;v++)for(let u=-3;u<5;u++)dn.add((y+v)*W+x+u)}for(const[x,y]of fairSpots())for(let v=-1;v<3;v++)for(let u=-1;u<3;u++)dn.add((y+v)*W+x+u);for(let v=-4;v<6;v++)for(let u=-5;u<7;u++)dn.add((ANCH.dial[1]+v)*W+ANCH.dial[0]+u);
    const ok=(x,y,m=1)=>{if(x<2||y<3||x>=W-2||y>=H-2||dn.has(y*W+x))return false;for(let j=-m;j<=m;j++)for(let i=-m;i<=m;i++){const v=get(x+i,y+j);if(v!==GRASS&&v!==BED||BASE[(y+j)*W+x+i])return false}return true};
    const cook=[...mt(384,-387),...mt(612,-123)],put=(x,y)=>{const o={x:x*T+8,y:y*T+14,k:(x*7+y*3)%40};TR.push(o);add(TB,x,y,o);BASE[y*W+x]=1};
    const formal=[...mt(400,-800),...mt(580,-650)];
    for(let i=0;i<GEO.tree.length;i+=2){const x=GEO.tree[i]/T|0,y=GEO.tree[i+1]/T|0;if(ok(x,y,0)&&[[0,1],[0,-1],[1,0],[-1,0]].every(([a,b])=>!feet(get(x+a,y+b))))put(x,y)}
    for(let n=0;n<2;n++)for(let y=3;y<H-2;y+=3)for(let x=2;x<W-2;x+=3){const X=x+(r()*3|0),Y=y+(r()*3|0);if(X>cook[0]&&X<cook[2]&&Y>cook[1]&&Y<cook[3])continue;const far=!(X>150&&X<460&&Y>60&&Y<520);if(r()<(far?.72:.3)||!ok(X,Y)||around(TB,X-3,Y-3,X+3,Y+3).some(t=>Math.abs(t.x/T-X)<3&&Math.abs(t.y/T-Y)<2.6))continue;put(X,Y)}
    for(let i=0;i<GEO.lamp.length;i+=2){let x=GEO.lamp[i]/T|0,y=GEO.lamp[i+1]/T|0;if(around(GB,x-6,y-6,x+6,y+6).some(q=>Math.hypot(q[0]-x,q[1]-y)<5.5))continue;const c=[[0,0],[1,0],[-1,0],[0,-1],[0,1]].map(([a,b])=>[x+a,y+b]).find(([a,b])=>get(a,b)===GRASS&&!BASE[b*W+a]&&!dn.has(b*W+a));if(!c)continue;LT.push(c);add(GB,c[0],c[1],c);BASE[c[1]*W+c[0]]=1}
    // a few more along the walks near the halls
    for(let y=60;y<520;y+=5)for(let x=150;x<460;x+=6){if(!feet(get(x,y))||around(GB,x-9,y-9,x+9,y+9).some(q=>Math.hypot(q[0]-x,q[1]-y)<9))continue;const c=[[0,-1],[0,1],[1,0],[-1,0]].map(([a,b])=>[x+a,y+b]).find(([a,b])=>get(a,b)===GRASS&&!BASE[b*W+a]&&!dn.has(b*W+a));if(!c)continue;LT.push(c);add(GB,c[0],c[1],c);BASE[c[1]*W+c[0]]=1}}
  /* ---- things that change with the week: people's places, tables, games ---- */
  const RC={};let wk=0,fair=0,fest=0,R_={},CK={},tick=0,trees_={},parts=null;
  const stub={fillStyle:'',font:'',textAlign:'',textBaseline:'',fillRect(){},measureText:()=>({width:0}),fillText(){},drawImage(){},save(){},restore(){},translate(){}};
  /* A drawing from the older maps set down at ox, oy. It is run once to learn what it blocks and offers, and again to paint. */
  function partsNow(){if(parts)return parts;plan();parts=[];FS.set(BASE);const L=STANDS(wk,fair,fest);for(const p of L){const o={k:p.k,ox:p.x,oy:p.y,q:[p.x*T-40,p.y*T-60,(p.x+p.w)*T+40,(p.y+p.h)*T+40],f:p.f,inter:[],zones:[],doors:[],trees:[],lights:[],fires:[]};
      const at=(x,y)=>(y+p.y)*W+x+p.x,m={g:stub,w:p.w,h:p.h,inter:o.inter,zones:o.zones,doors:o.doors,trees:o.trees,lights:o.lights,fires:o.fires,block(x,y,w=1,h=1,v=1){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)FS[at(i,j)]=v},isSolid:(x,y)=>FS[at(x,y)]===1,zone(k,name,x,y,w,h){o.zones.push({k,name,x:x+p.x,y:y+p.y,w,h})},use(type,label,x,y,w=1,h=1,e={}){o.inter.push({type,label,x:x+p.x,y:y+p.y,w,h,...e})}};
      p.f(m);for(const l of o.lights){l[0]+=p.x*T;l[1]+=p.y*T}parts.push(o)}return parts}
  const paint=(o,g)=>{g.save();g.translate(o.ox*T,o.oy*T);const no=()=>{};o.f({g,w:0,h:0,inter:[],zones:[],doors:[],trees:[],lights:[],fires:[],block:no,isSolid:()=>false,zone:no,use:no});g.restore()};
  /* Everything that belongs to one part of campus. */
  function reg(k){const q=R_[k];if(q)return q;partsNow();const m={k,inter:[],doors:[],zones:[],trees:[],lights:[],fires:[],ways:[]};
    for(const p of parts)if(p.k===k){m.inter.push(...p.inter);m.zones.push(...p.zones);m.doors.push(...p.doors);m.lights.push(...p.lights)}
    const nm=mapName(k),D=[];if(QUADS[k]&&!QUADS[k].off)for(const a of QUADS[k].a){const d=DOOR[a],h=hallAt(a);if(!d||h<0)continue;const[tx,ty]=hallFront(h);m.doors.push({x:d.x,y:d.y,w:1,h:1,to:hallId(h,1),tx,ty});m.lights.push([d.px,d.py-20,46,1]);D.push([d.x,d.y])}
    for(const[b,kk]of offs)if(kk===k){const d=b.door;m.inter.push({type:'dorm',label:'Knock on this door',x:d.x,y:d.y,w:1,h:1,off:b.area,s:0});m.lights.push([d.px,d.py-14,38,1]);D.push([d.x,d.y])}
    if(k==='out'){const d=PLACE.ascS;m.doors.push({x:d.x,y:d.y,w:1,h:1,to:'asc',tx:51,ty:59});m.lights.push([d.px,d.py-20,60,1])}
    const U=(p,type,label,e={})=>{const d=PLACE[p];if(d&&IDS[AT[(d.y>>2)*120+(d.x>>2)]]===k){m.inter.push({type,label,x:d.x,y:d.y,w:1,h:1,...e});m.lights.push([d.px,d.py-20,60,1]);D.push([d.x,d.y])}};
    U('jane','jhouse',"Knock at Jane's house");U('king','library','King Library');U('goggin','team','Goggin Ice Center',{v:'goggin'});U('rec','team','the Rec Center pool',{v:'rec'});U('millett','team','Millett Hall',{v:'millett'});for(const f of QUADS.qM.food)U(f,'food','Eat at '+FOODS[f][0],{k:f});
    if(STOP[k])m.inter.push({type:'bus',label:'Take the campus bus',x:STOP[k][0],y:STOP[k][1],w:2,h:1});
    const Z=(x,y,w,h)=>{x=Math.max(1,x|0);y=Math.max(1,y|0);m.zones.push({k,name:nm,x,y,w,h})};
    if(k!=='ath'&&k!=='field'){for(const[x,y]of D)Z(x-8,y+1,17,8);for(const s of SEED[k])if(!QUADS[k]?.off){const[x,y]=mt(...s);Z(x-9,y-7,19,14)}}
    if(!m.zones.length){for(const s of SEED[k]){const[x,y]=mt(...s);Z(x-9,y-7,19,14)}}
    // where people walk off to: walks that lead into the next part of campus
    const r=RC[k],W_=[];for(let y=r[1];y<r[1]+r[3];y+=2)for(let x=r[0];x<r[0]+r[2];x+=2)if(feet(get(x,y))&&!FS[y*W+x]&&at(x,y)===k&&[[8,0],[-8,0],[0,8],[0,-8]].some(([a,b])=>at(x+a,y+b)!==k))W_.push([x,y]);const g=rng(k.charCodeAt(1)*7+3);for(let i=W_.length-1;i>0;i--){const j=g()*(i+1)|0;[W_[i],W_[j]]=[W_[j],W_[i]]}for(const w of W_)if(!m.ways.some(q=>Math.hypot(q[0]-w[0],q[1]-w[1])<12)&&m.ways.length<26)m.ways.push(w);
    m.zones=m.zones.filter(z=>{let n=0;for(let y=z.y;y<z.y+z.h;y++)for(let x=z.x;x<z.x+z.w;x++)if(!FS[y*W+x]&&WD.stand(x,y))n++;return n>11});m.sz=Math.max(1,Math.min(3.4,m.zones.length/5));m.surf=surf;for(const L of[m.zones,m.inter,m.doors])for(const o of L)o.rg=k;return R_[k]=m}
  const at=(x,y)=>{plan();return IDS[AT[Math.max(0,Math.min(133,y>>2))*120+Math.max(0,Math.min(119,x>>2))]]};
  const surf=(x,y)=>{const v=get(x|0,y|0);return v===GRASS||v===TURF||v===BED||v===WOOD||v===SAND||v===DIRT?'grass':'brick'};
  /* ---- painting ---- */
  function thin(){const C=Object.keys(CK);if(C.length<=22)return;C.sort((a,b)=>CK[b].used-CK[a].used);for(const k of C.slice(22)){CK[k].c.width=0;delete CK[k]}}
  const hash=(x,y)=>{let h=x*374761393+y*668265263|0;h=(h^h>>>13)*1274126177|0;return(h^h>>>16)>>>0};
  const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const PAL={};function pal(late){const k=late?1:0;if(PAL[k])return PAL[k];const p=[];p[GRASS]=late?['#8aa04c','#839a48','#93a853']:['#6fa24c','#69994a','#78ab53'];p[WALK]=['#d9ccb8','#d3c5b0','#ddd1bf'];p[ROAD]=['#5b5f69','#585c66','#5f636d'];p[LOT]=['#686c75','#656972','#6c7079'];p[CROSS]=p[ROAD];p[WOOD]=late?['#5d6b32','#566430','#667338']:['#41703a','#3c6936','#487a40'];p[BED]=late?['#6e7f3c','#7c5a3c','#8a9a48']:['#4f8440','#7c5a3c','#5f9a4a'];p[WATER]=['#5d95bd','#588fb7','#68a0c7'];p[CURB]=['#bdb3a5','#b5ab9d','#c4baac'];p[EDGE]=late?['#76853f','#76853f','#76853f']:['#5a8a41','#5a8a41','#5a8a41'];p[BRICK]=['#b86a52','#b0634c','#c0745b'];p[DIRT]=['#c39a6b','#bb9263','#caa274'];p[STEP]=['#cfc1ac','#c9baa4','#d6c9b6'];p[TURF]=late?['#7fa04a','#7a9b46','#86a850']:['#69a34c','#64a048','#6fab52'];p[BLUE]=['#2f6f9f','#2d6b9a','#3375a6'];p[CLAY]=['#c08a5a','#b88252','#c69262'];p[TRACK]=['#a8452f','#a3422d','#ad4a34'];p[SAND]=['#e6d3a3','#dfcb99','#ecdaae'];p[COURT]=['#3f6fa0','#3c6b9b','#4374a6'];p[GRAVEL]=['#b9a586','#b19d7e','#c2af91'];return PAL[k]=p.map(c=>c.map(rgb))}
  function ground(g,X0,Y0){const G=new Uint8Array(CN*CN),V=[X0,Y0,SP,SP],F=(rs,v)=>fill(G,CN,CN,Q,X0,Y0,rs,v),S_=(p,w,v)=>stroke(G,CN,CN,Q,X0,Y0,p,w,v),late=wk>=5,L=line.filter(l=>hits(l.q,X0-6,Y0-6,SP+12,SP+12)),RL=L.filter(l=>l.n!==undefined&&!l.k),ex=PATHS.filter(([p])=>hits(box([p],12),...V));
    for(const p of poly)if(hits(p.q,...V))F(p.rs,p.v);for(const l of L)if(l.v===WATER)S_(l.p,l.w,WATER);
    const soft=i=>{if(G[i]===GRASS||G[i]===WOOD||G[i]===BED)G[i]=EDGE};
    for(const l of L)if(l.k===1||l.k===2)S_(l.p,l.w+4,i=>{if(G[i]!==LOT)G[i]=l.k===2?EDGE:CURB});for(const l of L)if(l.walk)S_(l.p,l.w+3,soft);for(const[p,w]of ex)S_(p,w+3,soft);
    for(const l of RL)S_(l.p,l.w+6,CURB);
    for(const l of L)if(l.k===1||l.k===2)S_(l.p,l.w,l.v);for(const[p,w]of ex)S_(p,w,WALK);for(const l of L)if(l.walk)S_(l.p,l.w,l.v);
    for(const l of RL)S_(l.p,l.w,ROAD);for(const t of TRAIL){const x=t%W*T+8,y=(t/W|0)*T+8;if(x>X0-16&&x<X0+SP+16&&y>Y0-16&&y<Y0+SP+16)S_([x-1,y,x+1,y],17,GRAVEL)}
    const D=g.createImageData(SP,SP),d=new Uint32Array(D.data.buffer),C=pal(late),pk=c=>(255<<24|c[2]<<16|c[1]<<8|c[0])>>>0,K=C.map(q=>q&&q.map(pk)),mort=pk(rgb('#a05642')),seam=pk(rgb('#c6b8a2')),st=pk(rgb('#b3a48d')),fl=['#d86a8d','#ffffff','#ffd35c','#8f6ac0'].map(c=>pk(rgb(c))),wv=pk(rgb('#8bbbd9')),m1=C[TURF],mow=[pk(m1[0]),pk(m1[2])],leaf=['#d9b23e','#c9622a','#a8322d'].map(c=>pk(rgb(c)));
    for(let j=0;j<CN;j++)for(let i=0;i<CN;i++){const v=G[j*CN+i],x=X0/Q+i,y=Y0/Q+j,h=hash(x,y);let c=K[v]?.[h%11<6?0:h%11<9?1:2]??K[0][0];
      if(v===BRICK){if(y%3===2||(x+(y/3|0)%2*3)%6===0)c=mort}else if(v===WALK){if((x%8===0||y%8===0)&&h%5)c=seam}else if(v===STEP){if(y%3===0)c=st}else if(v===BED){const q=hash(x>>1,y>>1)%23;if(q<4&&!late)c=fl[(hash(x>>5,y>>5)+q%2)%4]}else if(v===WATER){if(h%61===0||hash(x>>2,y)%29===0)c=wv}else if(v===TURF)c=h%7===0?c:mow[(x>>4)%2];else if(v===GRASS&&wk>2&&h%Math.max(40,520-wk*60)===0)c=leaf[h%3];
      const o=(j*SP+i)*Q;d[o]=d[o+1]=d[o+SP]=d[o+SP+1]=c}
    g.putImageData(D,0,0);return G}
  const along=(p,step,f,from=0)=>{let left=from;for(let k=0;k<p.length-2;k+=2){const dx=p[k+2]-p[k],dy=p[k+3]-p[k+1],d=Math.hypot(dx,dy);while(left<d){f(p[k]+dx*left/d,p[k+1]+dy*left/d,dx/d,dy/d);left+=step}left-=d}};
  function marks(g,X0,Y0){ // paint on the streets, lots and fields
    for(const l of ROADS){if(l.w<26||!hits(l.q,X0,Y0,SP,SP))continue;along(l.p,4,(x,y,a,b)=>{if(x<X0-4||y<Y0-4||x>X0+SP+4||y>Y0+SP+4)return;const u=Math.round(x+y*1)>>4;if(u%2||RN[(y/T|0)*W+(x/T|0)]===255||get(x/T|0,y/T|0)===CROSS)return;R(g,'#e9c65a',Math.round(x)-1,Math.round(y)-1,Math.abs(a)>.7?4:2,Math.abs(b)>.7?4:2)})}
    for(const c of CR)if(hits(c.q,X0,Y0,SP,SP))along(c.p,7,(x,y,a,b)=>{let k=0;for(const l of ROADS)if(hits(l.q,x,y,1,1)&&dist(l.p,x,y)<l.w/2-1){k=1;break}if(!k)return;Math.abs(a)>Math.abs(b)?R(g,'#f2efe8',Math.round(x)-1,Math.round(y)-7,4,14):R(g,'#f2efe8',Math.round(x)-7,Math.round(y)-1,14,4)},3);
    for(const o of around(LB,X0/T-1,Y0/T-3,X0/T+CH+1,Y0/T+CH+1)){R(g,'#c9ccd2',o.x*T,o.y*T+1,1,30);R(g,'#c9ccd2',o.x*T+16,o.y*T+1,1,30)}
    for(const p of PITCH)if(hits(p.q,X0,Y0,SP,SP))field(g,p)}
  const dist=(p,x,y)=>{let m=1e9;for(let k=0;k<p.length-2;k+=2){const dx=p[k+2]-p[k],dy=p[k+3]-p[k+1],d=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-p[k])*dx+(y-p[k+1])*dy)/d));m=Math.min(m,Math.hypot(x-p[k]-t*dx,y-p[k+1]-t*dy))}return m};
  const seg=(g,c,ax,ay,bx,by,w=2)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay))));g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(ax+(bx-ax)*i/n),Math.round(ay+(by-ay)*i/n),w,w)};
  /* Lines on a playing field. A field is close to a rectangle, so its corners say which way it lies. */
  function field(g,p){let r=p.rs[0],LN='#f4f7ee',ring=c=>{for(let i=0,k=r.length-2;i<r.length;k=i,i+=2)seg(g,c,r[k],r[k+1],r[i],r[i+1])};
    if(p.l==='bleachers'){for(let y=Math.ceil(p.q[1]);y<p.q[3];y++){const X=cut([r],y);if(X[1])R(g,y%5<2?'#c9ced6':'#8d949f',X[0],y,X[1]-X[0],1)}return}
    if(p.l==='track'){ring('#f0ded0');const c=[(p.q[0]+p.q[2])/2,(p.q[1]+p.q[3])/2];for(const s of[.94,.88,.82])for(let i=0,k=r.length-2;i<r.length;k=i,i+=2)seg(g,'#dcae9c',c[0]+(r[k]-c[0])*s,c[1]+(r[k+1]-c[1])*s,c[0]+(r[i]-c[0])*s,c[1]+(r[i+1]-c[1])*s,1);const inn=r.map((v,i)=>c[i%2]+(v-c[i%2])*.76),q=[];for(let y=Math.ceil(p.q[1]);y<p.q[3];y+=2){q.length=0;for(let i=0,k=inn.length-2;i<inn.length;k=i,i+=2){const a=inn[k+1],b=inn[i+1];if(a>y!==b>y)q.push(inn[k]+(y-a)/(b-a)*(inn[i]-inn[k]))}q.sort((a,b)=>a-b);if(q[1])R(g,y%16<8?'#69a34c':'#73ad55',q[0],y,q[1]-q[0],2)}return}
    if(p.l==='stadium'||p.l==='swimming_pool'||/athletics/.test(p.k)){if(p.l!=='stadium')ring(p.l==='swimming_pool'?'#f3ece4':LN);return}
    if(/baseball|softball/.test(p.k)){ // home plate is the squarest corner between the two longest sides
      let b=-1,bs=-1;{const c=[];for(let i=0,n=r.length/2;i<n;i++){const o=[r[i*2],r[i*2+1]],a=c.length?c[c.length-1]:[r[(n-1)*2],r[(n-1)*2+1]],d=[r[(i+1)%n*2],r[(i+1)%n*2+1]];let t=Math.atan2(d[1]-o[1],d[0]-o[0])-Math.atan2(o[1]-a[1],o[0]-a[0]);t=Math.abs(Math.atan2(Math.sin(t),Math.cos(t)));if(t>.17)c.push(o)}r=c.flat()}const n=r.length/2,P=i=>[r[(i+n)%n*2],r[(i+n)%n*2+1]];for(let i=0;i<n;i++){const o=P(i),a=P(i-1),c=P(i+1),u=[a[0]-o[0],a[1]-o[1]],v=[c[0]-o[0],c[1]-o[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),s=Math.min(lu,lv)*(1-Math.abs((u[0]*v[0]+u[1]*v[1])/(lu*lv||1)));if(s>bs){bs=s;b=i}}
      const o=P(b),a=P(b-1),c=P(b+1),U=(q,k)=>{const l=Math.hypot(q[0]-o[0],q[1]-o[1]);return[(q[0]-o[0])/l*k,(q[1]-o[1])/l*k]},K=88,u=U(a,K),v=U(c,K);
      const quad=(col,s0,s1)=>{for(let i=s0;i<=s1;i+=1/K)seg(g,col,o[0]+u[0]*i+v[0]*s0,o[1]+u[1]*i+v[1]*s0,o[0]+u[0]*i+v[0]*s1,o[1]+u[1]*i+v[1]*s1)};quad('#c08a5a',0,1.12);quad('#69a34c',.16,.86);
      ring(LN);for(const[i,j]of[[0,0],[1,0],[0,1],[1,1]])R(g,'#fff',o[0]+u[0]*i+v[0]*j-2,o[1]+u[1]*i+v[1]*j-2,5,5);const m=[o[0]+(u[0]+v[0])/2,o[1]+(u[1]+v[1])/2];R(g,'#c08a5a',m[0]-6,m[1]-5,12,10);R(g,'#fff',m[0]-2,m[1],4,1);return}
    ring(LN);if(r.length<8)return;let c=[];for(let i=0;i<r.length;i+=2)c.push([r[i],r[i+1]]);if(c.length>4){const q=box([r]);c=[[q[0],q[1]],[q[2],q[1]],[q[2],q[3]],[q[0],q[3]]]}
    const l=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);if(l(c[0],c[1])<l(c[1],c[2]))c=[c[1],c[2],c[3],c[0]]; // c0 to c1 is a long side
    const A=(s,t)=>[c[0][0]+(c[1][0]-c[0][0])*s+(c[3][0]-c[0][0])*t,c[0][1]+(c[1][1]-c[0][1])*s+(c[3][1]-c[0][1])*t],ln=(s,t,u,v,w=2,col=LN)=>seg(g,col,...A(s,t),...A(u,v),w),circ=(s,t,R_)=>{const o=A(s,t);for(let i=0;i<160;i++)R(g,LN,o[0]+Math.cos(i/25.4)*R_,o[1]+Math.sin(i/25.4)*R_,2,2)};
    if(/football|marching/.test(p.k)){for(let i=1;i<20;i++)ln(i/20,0,i/20,1,i%2?1:2);if(/american/.test(p.k)&&p.q[1]<1600)for(const e of[0,1])for(let i=0;i<=30;i++)ln(e?1-i/400:i/400,.02,e?1-i/400:i/400,.98,2,'#8e1a2b')}
    else if(/soccer|hockey/.test(p.k)){ln(.5,0,.5,1);circ(.5,.5,/soccer/.test(p.k)?28:16);for(const e of[0,1]){const d=e?.86:.14;ln(e,.22,d,.22);ln(e,.78,d,.78);ln(d,.22,d,.78);ln(e,.42,e,.58,4,'#fff')}}
    else if(/tennis/.test(p.k)){const L=l(c[0],c[1]),n=Math.max(1,Math.round(L/52));for(let i=0;i<n;i++){const a=(i+.14)/n,b=(i+.86)/n;for(const[s,t,u,v]of[[a,.12,b,.12],[a,.88,b,.88],[a,.12,a,.88],[b,.12,b,.88],[a,.32,b,.32],[a,.68,b,.68],[(a+b)/2,.32,(a+b)/2,.68]])ln(s,t,u,v,1);ln((i+.06)/n,.5,(i+.94)/n,.5,2,'#22303c')}}
    else if(/basket/.test(p.k)){ln(.5,0,.5,1);circ(.5,.5,9)}else if(/volley/.test(p.k))ln(.5,0,.5,1,2,'#2b1a24')}
  /* A building from its real outline: brick or siding on the sides that face you, and a roof with its slopes. */
  function build(g,b,X0,Y0){const dn=b.dn,hh=b.h,wk_=b.wall,sh='rgba(30,30,10,.24)';
    // shadow
    {const q=b.q;const y0=Math.max(q[1]+dn,Y0-8),y1=Math.min(q[3]+dn,Y0+SP+8);for(let y=Math.floor(y0);y<=y1;y+=2){const X=cut(b.rs,y-dn);for(let k=0;k+1<X.length;k+=2)R(g,sh,X[k]-3,y+3,X[k+1]-X[k]+7,2)}}
    for(const e of fronts(b)){const[ax,ay,bx,by,ny]=e,w=bx-ax;if(w<1||ax>X0+SP+2||bx<X0-2)continue;const base=ny<.8?shade(wk_,.86):wk_;
      for(let x=ax;x<bx;){let y=Math.round(ay+(by-ay)*(x-ax)/w),n=x+1;while(n<bx&&Math.round(ay+(by-ay)*(n-ax)/w)===y)n++;const L=n-x,Y=y-hh;
        if(b.k==='g'){R(g,'#8f949e',x,Y,L,hh);x=n;continue}
        if(b.br)(L>7?brick(g,x,Y,L,hh,/^#/.test(base)?base:hex(base)):(R(g,base,x,Y,L,hh),mortar(g,x,Y,L,hh)));else{R(g,base,x,Y,L,hh);for(let j=4;j<hh;j+=5)R(g,'rgba(40,20,20,.10)',x,Y+j,L,1)}
        R(g,'#d8cbbb',x,y-3,L,3);x=n}
      // windows, in rows
      const gar=/Garage/.test(b.n);if(gar){for(let j=8;j<hh-6;j+=13)for(let x=ax+4;x<bx-6;x+=1){const y=Math.round(ay+(by-ay)*(x-ax)/w);if((x-ax|0)%26<22)R(g,'#3a3f49',x,y-hh+j,1,7)}continue}
      if(b.k==='g'||b.tower)continue;const big=hh>36,sz=big?[8,11,15,21]:[7,9,14,17],rows=Math.max(1,Math.floor((hh-7)/sz[2]));if(w<16)continue;const n=Math.max(1,Math.floor((w-6)/sz[3])),st=w/n;
      for(let i=0;i<n;i++){const x=Math.round(ax+st*(i+.5)-sz[0]/2),y=Math.round(ay+(by-ay)*(x+4-ax)/w);if(ny<.55&&i%2)continue;for(let r=0;r<rows;r++){const Y=y-hh+6+r*sz[2];if(b.door&&r===rows-1&&Math.abs(x+4-b.door.px)<16&&Math.abs(y-b.door.py)<6)continue;if(b.fd&&r===rows-1)continue;win(g,x,Y,sz[0],sz[1])}}}
    // the roof
    const D=dn-hh,rs=b.rs,E=[];for(const r of rs)for(let i=0,k=r.length-2;i<r.length;k=i,i+=2){const ax=r[k],ay=r[k+1]+D,bx=r[i],by=r[i+1]+D,l=(bx-ax)**2+(by-ay)**2||1;const cw=(area(r)>0)!==hole(rs,r),nx=(by-ay)*(cw?1:-1)/Math.sqrt(l),ny=(ax-bx)*(cw?1:-1)/Math.sqrt(l);E.push([ax,ay,bx-ax,by-ay,l,nx,ny])}
    const y0=Math.max(Math.floor((b.q[1]+D)/2)*2,Y0),y1=Math.min(b.q[3]+D,Y0+SP),T0=b.top,ton=k=>shade(T0,k),N_=[ton(1.22),ton(.84),ton(1.02),ton(.94)],dark=N_.map((c,i)=>shade(T0,[1.1,.74,.92,.84][i])),mid=b.flat?'#a9adb3':ton(1.08),mid2=b.flat?'#9fa3aa':ton(1.02),lim=b.flat?5:b.u?24:1e3;
    for(let y=y0;y<y1;y+=2){const X=cut(rs,y+1-D);for(let k=0;k+1<X.length;k+=2){const l=Math.max(X0,Math.round(X[k]/2)*2),e=Math.min(X0+SP,Math.round(X[k+1]/2)*2);let run=l,col='';const near_=E.filter(q=>Math.min(q[1],q[1]+q[3])-lim<=y&&Math.max(q[1],q[1]+q[3])+lim>=y);
        for(let x=l;x<=e;x+=2){let c='';if(x<e){let m=1e9,w=0;for(const q of near_){let t=((x+1-q[0])*q[2]+(y+1-q[1])*q[3])/q[4];t=t<0?0:t>1?1:t;const u=x+1-q[0]-t*q[2],v=y+1-q[1]-t*q[3],s=u*u+v*v;if(s<m){m=s;w=q}}m=Math.sqrt(m);
              if(b.k==='g')c=m<2?'#3a3f49':(m/4|0)%2?'#8e1a2b':'#c5cad3';
              else if(m<1.6)c=b.flat?'#e6e2da':b.u?'#f3ece4':ton(1.35);else if(m>lim||!w)c=b.flat?((x>>5)+(y>>5))%7===0&&(x&31)<14&&(y&31)<10?'#7d8593':hash(x>>1,y>>1)%19?mid:mid2:hash(x>>1,y>>1)%9?mid:mid2;
              else{const i=w[6]<-.6?0:w[6]>.6?1:w[5]<0?2:3;c=(m/2|0)%4===3?dark[i]:N_[i]}}
          if(c!==col){if(col)R(g,col,run,y,x-run,2);run=x;col=c}}}}
    const cx=Math.round((b.q[0]+b.q[2])/2),cy=Math.round((b.q[1]+b.q[3])/2)+D;
    if(b.tower){for(const y of[14,40])for(const e of fronts(b))if(e[2]-e[0]>10){const x=Math.round((e[0]+e[2])/2),Y=e[1]-hh+y;R(g,'#f6f0e8',x-5,Y,10,20);R(g,'#2f4a68',x-3,Y+2,6,16);if(y<20)R(g,'#e4b84a',x-2,Y+8,4,5)}cupola(g,cx,cy-24)}
    else if(/^(Armstrong Student Center|King Library|Harrison Hall|MacCracken Hall|Roudebush Hall|Farmer School of Business|Ogden Hall|Upham Hall|Laws Hall)$/.test(b.n))cupola(g,b.door&&Math.abs(b.door.px-cx)<80?b.door.px:cx,(b.door&&Math.abs(b.door.px-cx)<80?b.door.py-hh-10:cy)-30);
    else if(b.k==='c'){const x=b.door?b.door.px:cx;R(g,'#f6f0e8',x-7,cy-16,14,18);for(let i=0;i<20;i++)R(g,'#59606e',x-7+i*.35,cy-36+(20-i),14-i*.7,1);R(g,'#e4b84a',x-1,cy-24,2,8)}
    if(b.door)door(g,b);const nm=b.u||b.tower||/Chapel|Oxford Bible|Beta Bell|Farmer|Goggin|McKie|Gross|Cottage|House$|Manse|Station$/.test(b.n)&&b.k!=='s'?b.n:'';
    if(b.jane)label(g,'COME AS YOU ARE',b.door.px,b.door.py-b.h-6,'#fff','#6d1020');else if(b.area!=null||nm&&!b.fd){const t=b.off?AREAS[b.area][0].replace(/, (west|east|north|south)( buildings)?$/,(_,s)=>' '+s[0]).replace(/,.*| \(.*| near .*/,''):b.n.replace(/ Student Center| Ice Arena|Assembly |Recreational Sports|Richard M. McVey |School of Business| Building|Verlin L\. /g,m=>({' Student Center':' STUDENT CENTER',' Ice Arena':' ICE CENTER','Assembly ':'','Recreational Sports':'REC','School of Business':'SCHOOL OF BUSINESS'}[m]||''));const D_=b.door;label(g,t.toUpperCase(),D_?D_.px:cx,D_?D_.py-hh-(b.off?quadOf(b.area)==='qM'?34:16:4):b.tower?b.q[3]+dn-20:cy+6,'#fff',b.off?(AREAS[b.area][1]===1?'#46607e':'#6b4a2c'):b.n==='Armstrong Student Center'?'#8e1a2b':b.area!=null?'#8e1a2b':'#46607e')}}
  const hex=c=>/^#/.test(c)?c:'#'+c.match(/\d+/g).slice(0,3).map(v=>(+v).toString(16).padStart(2,'0')).join('');
  const mortar=(g,x,y,w,h)=>{for(let j=3;j<h;j+=4)R(g,'rgba(50,8,14,.22)',x,y+j,w,1)};
  const cut=(rs,y)=>{const X=[];for(const r of rs)for(let i=0,k=r.length-2;i<r.length;k=i,i+=2){const p=r[k+1],q=r[i+1];if(p>y!==q>y)X.push(r[k]+(y-p)/(q-p)*(r[i]-r[k]))}return X.sort((a,b)=>a-b)};
  /* The way in: columns and a gable on campus, a painted door in town, an awning on a shop. */
  function door(g,b){const D=b.door.px,Y=b.door.py;
    if(b.fd){const c=FOODS[b.fd][4],l=Math.max(b.q[0]+2,D-34),r=Math.min(b.q[2]-2,D+34),w=r-l;R(g,'#2b1a24',l,Y-26,w,24);R(g,'#ffe3a3',l+2,Y-24,w-4,20);R(g,'#2b1a24',D-9,Y-27,18,26);R(g,c,D-7,Y-25,14,24);R(g,'#cfe6f3',D-4,Y-22,8,10);for(let x=0;x<w;x+=8){R(g,x/8%2?'#f7f3ee':c,l+x,Y-36,Math.min(8,w-x),10);R(g,x/8%2?'#d8d0c6':shade(c,.8),l+x,Y-28,Math.min(8,w-x),3)}label(g,FOODS[b.fd][0].toUpperCase(),D,Y-52,'#fff',c);R(g,'#d8cbbb',D-12,Y-3,24,6);return}
    if(b.off||!b.u){const h=Math.min(22,b.h-4);R(g,'#f3ece4',D-8,Y-h-2,16,h+1);R(g,['#7d1626','#2f5d8a','#3c7a57','#5a3422'][(b.area||b.i)%4],D-6,Y-h,12,h-2);R(g,'#e4b84a',D+3,Y-9,2,3);R(g,'#d8cbbb',D-10,Y-3,20,6);return}
    const big=b.n==='Armstrong Student Center';if(big){pediment(g,D,Y-62,84);R(g,'#f6f0e8',D-40,Y-42,80,4);columns(g,D-38,Y-38,2,14,36);columns(g,D+19,Y-38,2,14,36);R(g,'#f6f0e8',D-18,Y-34,36,33);for(const o of[-16,1]){R(g,'#7d1626',D+o,Y-32,15,31);R(g,'#2f4a68',D+o+2,Y-29,11,14);R(g,'#7ba3c4',D+o+3,Y-28,3,10)}R(g,'#d8cbbb',D-30,Y-4,60,4);R(g,'#bfae9b',D-32,Y,64,4);return}
    R(g,'#f6f0e8',D-18,Y-41,36,5);pediment(g,D,Y-50,40);columns(g,D-16,Y-36,2,27,34);R(g,'#7d1626',D-8,Y-31,16,30);R(g,'#2f4a68',D-6,Y-28,12,11);R(g,'#d8cbbb',D-14,Y-4,28,7)}
  function chunk(a,b){const key=a+','+b;if(CK[key])return CK[key];partsNow();const X0=a*SP,Y0=b*SP,c=mk(SP,SP),g=c.getContext('2d');ground(g,X0,Y0);g.translate(-X0,-Y0);marks(g,X0,Y0);
    for(const o of around(CB,X0/T-2,Y0/T-3,X0/T+CH+2,Y0/T+CH+2)){const X=o.x*T,Y=o.y*T;if(X>X0+SP||Y>Y0+SP)continue;R(g,'rgba(20,20,30,.3)',X+3,Y+3,13,28);R(g,'#2b1a24',X+2,Y+1,13,29);R(g,o.c,X+3,Y+2,11,27);R(g,'#2f4a68',X+4,Y+8,9,4);R(g,'#2f4a68',X+4,Y+21,9,3);R(g,'rgba(255,255,255,.3)',X+4,Y+13,9,7)}
    for(const p of parts)if(p.under&&hits(p.q,X0,Y0,SP,SP))paint(p,g);
    const L=around(BB,X0/T-60,Y0/T-60,X0/T+CH+60,Y0/T+CH+60).filter(q=>hits([q.box[0]-60,q.box[1]-50,q.box[2]+60,q.box[3]+8],X0,Y0,SP,SP)).map(q=>[q.q[3]+q.dn,()=>build(g,q,X0,Y0)]);
    L.sort((p,q)=>p[0]-q[0]).forEach(q=>q[1]());L.length=0;for(const[x,y,n]of LAB)if(x>X0-90&&x<X0+SP+90&&y>Y0-20&&y<Y0+SP+20)label(g,short(n),x,y-5,'#fff','#2f5a45'); // whatever stands on open ground is in front of the buildings
    for(const[x,y]of around(GB,X0/T-2,Y0/T-1,X0/T+CH+2,Y0/T+CH+3)){L.push([y*T+14,()=>{const X=x*T+6,Y=y*T;R(g,"#2b1a24",X,Y-20,3,34);R(g,"#2b1a24",X-3,Y-28,9,10);R(g,"#ffe9a8",X-1,Y-26,5,6);R(g,"#2b1a24",X-2,Y+12,7,3)}])}
    for(const p of parts)if(!p.under&&hits(p.q,X0,Y0,SP,SP))L.push([(p.sy??p.oy+1)*T,()=>paint(p,g)]);
    for(const k in STOP){const[x,y]=STOP[k];if(hits([x*T-20,y*T-40,x*T+60,y*T+30],X0,Y0,SP,SP))L.push([y*T+16,()=>busStop({g,block(){},use(){}},x,y)])}
    for(let y=Y0/T-1;y<Y0/T+CH+4;y++)for(let x=X0/T-2;x<X0/T+CH+2;x++)if(hash(x>>1,y>>1)%4===(x&1)+(y&1)*2&&get(x,y)===WOOD&&(y+1>=H||get(x,y+1)===WOOD||get(x,y+1)===GRASS)&&FS[y*W+x]&&!near4(x,y)){const n=(x*7+y*11)%40,t=trees_[n]||(trees_[n]=tree(n,wk));const dx=hash(x,y)%9-4,dy=hash(y,x)%7-3;L.push([y*T+14+dy,()=>g.drawImage(t,x*T-12+dx,y*T-35+dy)])}
    L.sort((p,q)=>p[0]-q[0]).forEach(q=>q[1]());CK[key]={c,used:++tick};thin();return CK[key]}
  const near4=(x,y)=>feet(get(x,y+1))||feet(get(x,y-1))||get(x,y-1)===ROAD||feet(get(x+1,y))||feet(get(x-1,y));
  let fx=-99,fy=0,key='';
  /* A few houses belong to a part of campus but stand on another part's ground. These are the spots to watch for, so their doors and people are ready there too. */
  const far=k=>{const r=reg(k);return r.far||(r.far=r.zones.concat(r.inter,r.doors).filter(z=>at(z.x+(z.w||1)/2|0,z.y+(z.h||1)/2|0)!==k).map(z=>[z.x,z.y,z.x+(z.w||1),z.y+(z.h||1)]))};
  const m={id:'world',name:'Campus',w:W,h:H,IDS,RC,inter:[],doors:[],zones:[],trees:[],lights:[],fires:[],live:[],at,reg,
    has:k=>k in SEED,get B(){open();return B},get poly(){open();return poly},get line(){open();return line},get ROADS(){open();return ROADS},byName:n=>(open(),byName[n]),
    door:a=>{plan();return DOOR[a]},place:k=>{plan();return PLACE[k]},stop:k=>{plan();const[x,y]=STOP[k];for(let d=1;d<5;d++)for(const u of[0,1,-1,2])if(!BASE[(y+d)*W+x+u])return[x+u,y+d];return[x,y+1]},fairSpots:()=>(plan(),fairSpots()),jane:()=>{plan();return JANE},anchor:k=>{plan();return ANCH[k]},
    reset(w,a,b){wk=w;fair=a;fest=b;R_={};CK={};trees_={};parts=null;fx=-99;key=''},
    /* Get everything near this point ready: the parts of campus, their people and doors, the trees and the lights. */
    focus(x,y,rx,ry){plan();rx+=16;ry+=18;if(fx>-99&&key.endsWith('|'+rx+','+ry)&&Math.abs(x-fx)<4&&Math.abs(y-fy)<4)return;const on=new Set;for(let v=y-ry;v<=y+ry;v+=4)for(let u=x-rx;u<=x+rx;u+=4)on.add(at(u,v));const L=IDS.filter(k=>on.has(k)||far(k).some(z=>z[0]<x+rx&&z[2]>x-rx&&z[1]<y+ry&&z[3]>y-ry)),k0=at(x,y);if(!L.includes(k0))L.push(k0);const k=L.join()+'|'+rx+','+ry;fx=x;fy=y;const ms=L.map(reg);
      if(k!==key||!m.live.length){key=k;m.live=L;for(const n of['inter','doors','zones'])m[n]=ms.flatMap(q=>q[n]);m.fires=ms.flatMap(q=>q.fires||[])}
      const a=x-rx-8,b=y-ry-8,c=x+rx+8,d=y+ry+8;m.trees=around(TB,a,b,c,d);m.lights=ms.flatMap(q=>q.lights.filter(l=>l[0]/T>a&&l[0]/T<c&&l[1]/T>b&&l[1]/T<d)).concat(around(GB,a,b,c,d).map(([u,v])=>[u*T+7,v*T-22,58,1]))},
    isSolid(x,y){if(x<0||y<0||x>=W||y>=H)return true;partsNow();return FS[y*W+x]===1},
    zoneAt(x,y){return m.zones.find(z=>x>=z.x&&y>=z.y&&x<z.x+z.w&&y<z.y+z.h)},surf,
    /* Good ground to stand and talk on: not in the street, and close to a walk if near is set. */
    stand(x,y,near){const v=get(x,y);if(v===ROAD||v===CROSS||v===LOT||v===BED)return false;return !near||feet(v)||[[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2]].some(([a,b])=>feet(get(x+a,y+b)))},
    placeAt(x,y){plan();const px=x*T+8,py=y*T+8;let b=null,d=70;for(const q of around(BB,x-24,y-24,x+24,y+24)){if(!q.u&&!q.tower&&!q.jane)continue;const e=Math.hypot(Math.max(q.q[0]-px,px-q.q[2],0),Math.max(q.q[1]-py,py-q.q[3]-q.dn,0));if(e<d){d=e;b=q}}const r=RN[y*W+x];if(r&&r<255&&get(x,y)===ROAD&&GEO.names[r-1])return GEO.names[r-1];const k=at(x,y);if(k==='field')return'Cook Field';if(b)return b.jane?"Jane's house":b.n.replace('Goggin Ice Arena','Goggin Ice Center').replace('Recreational Sports Center','Rec Center').replace('Millett Assembly','Millett');return mapName(k)},
    draw(cx,cam,w,h){const x0=Math.floor(cam[0]/SP),y0=Math.floor(cam[1]/SP);for(let b=Math.max(0,y0);b*SP<cam[1]+h&&b*CH<H;b++)for(let a=Math.max(0,x0);a*SP<cam[0]+w&&a*CH<W;a++){const q=chunk(a,b);q.used=++tick;cx.drawImage(q.c,a*SP-cam[0],b*SP-cam[1])}
      // get one thing ready ahead of the walker each frame, so nothing has to be drawn all at once
      const l=cam[0]/T,t=cam[1]/T,r=l+w/T,b_=t+h/T;ahead:for(let b=Math.max(0,Math.floor((t-14)/CH));b*CH<b_+14&&b*CH<H;b++)for(let a=Math.max(0,Math.floor((l-14)/CH));a*CH<r+14&&a*CH<W;a++)if(!CK[a+','+b]){chunk(a,b).used=++tick;break ahead}
      thin()},
    kind:(x,y)=>(plan(),get(x,y)),feet:(x,y)=>(plan(),feet(get(x,y)))};
  return m})();

/* ---------- the maps you can open ---------- */
const mapWords=q=>q==='out'?['Armstrong']:q==='qT'?['South Main','and College']:mapName(q).split(/ (?=\S+$)/);
const NAMEAT={out:[185,-190],field:[500,-250],ath:[110,-1250],qA:[-190,-190],qN:[150,-870],qC:[20,190],qS:[90,455],qH:[-250,520],qE:[640,-500],qW:[640,300],qG:[-190,-640],qM:[-640,-410],qT:[-770,250],qP:[-800,-1000],qL:[-560,770]};
/* The real map as a picture. x0, y0, w and h say which piece, in tiles; k is how many pixels a tile gets. */
function drawLand(g,x0,y0,k,snow){const z=k/T,trace=rs=>{g.beginPath();for(const r of rs){for(let i=0;i<r.length;i+=2)i?g.lineTo((r[i]/T-x0)*k,(r[i+1]/T-y0)*k):g.moveTo((r[i]/T-x0)*k,(r[i+1]/T-y0)*k);g.closePath()}},go=(p,c,w)=>{g.beginPath();for(let i=0;i<p.length;i+=2)i?g.lineTo((p[i]/T-x0)*k,(p[i+1]/T-y0)*k):g.moveTo((p[i]/T-x0)*k,(p[i+1]/T-y0)*k);g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  g.lineJoin='round';g.lineCap='round';g.fillStyle=snow?'#e4eaee':'#8fb868';g.fillRect(0,0,g.canvas.width,g.canvas.height);const C=snow?{3:'#aeb4bd',5:'#b9c6c0',6:'#dfe6ea',7:'#a9c8dd',13:'#f0f4f6'}:{1:'#e6dccb',3:'#8b909a',5:'#55834a',6:'#7fae5c',7:'#6fa5cb',10:'#cf9a83',11:'#cfa878',13:'#6fb053',14:'#3f7fb0',16:'#b5523d',17:'#e6d3a3',18:'#4a7bab',2:'#8b909a'};
  for(const p of WD.poly){trace(p.rs);g.fillStyle=C[p.v]||C[13];g.fill('evenodd')}
  for(const l of WD.line)if(l.v===7)go(l.p,C[7],11*z);for(const l of WD.line)if(l.walk&&k>1.6)go(l.p,snow?'#f7f9fa':'#efe6d6',Math.max(.7,10*z));for(const l of WD.line)if(l.k===1)go(l.p,'#8b909a',Math.max(.8,l.w*z));for(const l of WD.ROADS)go(l.p,'#666b76',Math.max(1.4,(l.w+6)*z));
  for(const b of WD.B){trace(b.rs);g.fillStyle=b.fd||b.jane?'#e2a32e':b.n==='Armstrong Student Center'?'#7d1626':b.u?'#a3423a':b.k==='g'?'#8f949e':b.off&&AREAS[b.area][1]===1?'#46607e':snow?'#a89f98':'#c3ab8c';g.fill('evenodd')}
}
let miniBase=null;const MK=3;
function miniMap(c,x,y){if(!miniBase){miniBase=mk(WD.w*MK,WD.h*MK);WD.jane();drawLand(miniBase.getContext('2d'),0,0,MK)}const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),g=c.getContext('2d'),N=100,k=c.width/N,X=clamp(x-N/2,0,WD.w-N),Y=clamp(y-N/2,0,WD.h-N);g.imageSmoothingEnabled=true;g.drawImage(miniBase,X*MK,Y*MK,N*MK,N*MK,0,0,c.width,c.width);
  const z=c.width/17;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font=`700 ${z}px Figtree,sans-serif`;g.lineWidth=z/3.2;g.strokeStyle='#fff8ec';g.fillStyle='#4a1220';
  for(const q of WD.IDS){const[a,b]=mt(...NAMEAT[q]),n=mapWords(q),mx=(a-X)*k,my=(b-Y)*k;if(mx<0||my<0||mx>c.width||my>c.width)continue;const hw=Math.max(...n.map(t=>g.measureText(t).width))/2+z/2,tx=clamp(mx,hw,c.width-hw),ty=clamp(my,z*1.4,c.width-z*1.4);n.forEach((t,i)=>{const v=ty+(i-(n.length-1)/2)*z*1.1;g.strokeText(t,tx,v);g.fillText(t,tx,v)})}
  for(const[q,r]of[['#fff',c.width/28],['#c8102e',c.width/42]]){g.fillStyle=q;g.beginPath();g.arc((x-X)*k,(y-Y)*k,r,0,7);g.fill()}}
function campusMap(c,x,y){const g=c.getContext('2d'),k=c.width/WD.w;WD.jane();drawLand(g,0,0,k);g.textAlign='center';g.textBaseline='middle';const text=(t,a,b,z,col)=>{g.font=`700 ${z}px Figtree,sans-serif`;g.lineWidth=z/3.2;g.strokeStyle='#fff8ec';g.lineJoin='round';g.strokeText(t,a*k,b*k);g.fillStyle=col;g.fillText(t,a*k,b*k)};
  for(const q of WD.IDS){const[a,b]=mt(...NAMEAT[q]),n=mapWords(q),z=c.width/44;n.forEach((t,i)=>text(t,a,b+(i-(n.length-1)/2)*z*1.1/k,z,'#4a1220'))}
  if(x!=null){g.fillStyle='#fff';g.beginPath();g.arc(x*k,y*k,c.width/60,0,7);g.fill();g.fillStyle='#c8102e';g.beginPath();g.arc(x*k,y*k,c.width/85,0,7);g.fill()}}
