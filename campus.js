'use strict';
/* The whole campus outside the green: residence halls drawn from their floor plans, the quads they stand in,
   and the streets off campus. Every one of the 122 home areas in year.js has a building here. */
const HN=Object.keys(PLANS_H),HI=n=>HN.indexOf(n),ETH=HI('Etheridge Hall');
const areaOf=n=>AREAS.findIndex(a=>a[0]===n),HA=HN.map(areaOf),hallAt=a=>HA.indexOf(a); // hall number to area number and back
const DOORSIDE=[[.5,1.3],[.5,-.2],[1.5,.7],[-.5,.7]]; // where somebody stands outside a door
const hallId=(h,f)=>h===ETH?'e'+f:'h'+h+'_'+f,hallNo=id=>id[0]==='e'?ETH:id[0]==='h'?+id.slice(1).split('_')[0]:-1,floorNo=id=>id[0]==='e'?+id[1]:id[0]==='h'?+id.split('_')[1]:0;
const planRows=p=>p.R||(p.R=p.s.replace(/(\d+)([ #.a-i])/g,(_,n,c)=>c.repeat(+n)).split('/').map(r=>r.padEnd(p.w,' ')));
/* Doors on one floor: k is the door's own number, so the same student always lives behind the same door. */
function hallDoors(h,f){const p=PLANS_H[HN[h]],c=(p.D||(p.D={}));if(c[f===1?1:2])return c[f===1?1:2];const a=[];for(let i=0;i<p.d.length;i+=3){const x=p.d[i],y=p.d[i+1];if(f===1&&x>=p.x[0]-1&&x<=p.x[0]+2&&y>=p.x[1]-1&&y<p.x[2])continue;a.push({k:i/3,x,y,s:p.d[i+2]})}if(f===1&&SUITES[HN[h]]){const o=d=>Math.abs(d.x-p.e[0])+Math.abs(d.y-p.e[1])*2,S=[];for(const d of a.filter(d=>d.s<2).sort((u,v)=>o(u)-o(v))){if(S.length<SUITES[HN[h]].length&&!S.some(q=>Math.abs(q.x-d.x)<4&&Math.abs(q.y-d.y)<6))S.push(d)}S.sort((u,v)=>u.s-v.s||u.x-v.x).forEach((d,i)=>d.su=suiteAreas(HN[h])[i])}return c[f===1?1:2]=a}
const houseSide=d=>d.x>PLANS_H['Etheridge Hall'].w/2?1:0;
/* A student's door. In Etheridge, home gives the floor and the side. */
function homeOf(s){const h=hallAt(s.area);if(h<0)return null;const f=s.home>=0?(s.home>>1)+1:s.fl,D=s.home>=0?hallDoors(h,f).filter(d=>houseSide(d)===s.home%2):hallDoors(h,f).filter(d=>d.su==null);return{h,f,d:D[s.seat%D.length]}}

function hallMap(h,f){
  const name=HN[h],p=PLANS_H[name],W=p.w,H=p.h,Q=planRows(p).map(r=>r.split('')),m=new GameMap(hallId(h,f),name+', floor '+f,W,H),g=m.g,r=rng(h*13+5);
  if(f===1)for(let y=p.x[1];y<p.x[2];y++)for(const x of[p.x[0],p.x[0]+1])Q[y][x]='.';
  const at=(x,y)=>x<0||y<0||x>=W||y>=H?' ':Q[y][x],fl=(x,y)=>at(x,y)==='.',in_=c=>c>='a'&&c<='i';
  const hue=[["#7c8fa6","#6c7f97"],["#a3837c","#91716b"],["#7f9a86","#6f8a76"],["#a08d6c","#8f7c5c"]][h%4],inside=['#6d5a66','#5f6674','#705f52','#5c6a5f','#6b5560','#66606f','#5a636b','#6e6458','#61586a'];
  const open=new Set;for(const[ox,oy]of p.o)for(let j=-1;j<5;j++)for(let i=-1;i<6;i++)open.add((ox+i)+','+(oy+j));
  R(g,"#2b1620",0,0,W*T,H*T);m.surf=(x,y)=>open.has(x+','+y)?'wood':'carpet';
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=at(x,y),X=x*T,Y=y*T;if(c!=='.')m.block(x,y);
    if(c==='.')open.has(x+','+y)?floorTiles(g,x,y,1,1,"#c99c66","#b0824e",'wood'):floorTiles(g,x,y,1,1,hue[0],hue[1],'carpet');
    else if(c==='#'){R(g,'#5a2a30',X,Y,T,T);R(g,'#66333a',X,Y,T,2)}
    else if(in_(c)){R(g,inside[c.charCodeAt(0)-97],X,Y,T,T);for(let k=0;k<4;k++)R(g,'rgba(20,10,20,.14)',X+(k*7+x*3)%16,Y+(k*5+y*3)%16,1,1)}}
  // a bed, a desk and a window's worth of life behind each door, seen from above
  const seen=new Set;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=at(x,y);if(!in_(c)||seen.has(x+','+y))continue;const L=[[x,y]];seen.add(x+','+y);for(let i=0;i<L.length;i++)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=L[i][0]+a,v=L[i][1]+b,k=u+','+v;if(at(u,v)===c&&!seen.has(k)){seen.add(k);L.push([u,v])}}
    const has=(a,b)=>L.some(q=>q[0]===a&&q[1]===b),bed=L.find(([a,b])=>has(a,b+1)&&!fl(a,b-1)&&!fl(a,b+1)&&!fl(a,b+2)&&!fl(a-1,b)&&!fl(a+1,b));
    if(bed){const X=bed[0]*T,Y=bed[1]*T,col=['#a33b4a','#3f6590','#c08a3a','#4a7a5c','#7a5a94'][r()*5|0];R(g,'#3a2530',X+2,Y+2,12,27);R(g,'#e9e0d6',X+3,Y+3,10,6);R(g,col,X+3,Y+10,10,18);R(g,shade(col,1.2),X+3,Y+10,10,2);
      const dk=L.find(([a,b])=>Math.abs(a-bed[0])>1&&!fl(a,b+1)&&!fl(a,b)&&!fl(a,b-1));if(dk){const A=dk[0]*T,B=dk[1]*T;R(g,'#3a2530',A+1,B+3,14,10);R(g,'#a07548',A+2,B+4,12,8);R(g,'#dfe6ee',A+4,B+5,5,4)}}}
  // lines between rooms, then the walls people see
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=at(x,y),X=x*T,Y=y*T;if(in_(c)){const a=at(x+1,y),b=at(x,y+1);if(a!==c&&a!=='.')R(g,'#4a222a',X+13,Y,3,T);if(b!==c&&b!=='.')R(g,'#4a222a',X,Y+13,T,3);if(at(x-1,y)!==c&&at(x-1,y)!=='.')R(g,'#4a222a',X,Y,2,T);if(at(x,y-1)!==c&&at(x,y-1)!=='.')R(g,'#4a222a',X,Y,T,2)}
    if(c!=='.'&&c!==' '){R(g,'rgba(30,8,20,.2)',X,Y,T,T);if(fl(x+1,y))R(g,'#7d3d42',X+12,Y,4,T);if(fl(x-1,y))R(g,'#7d3d42',X,Y,4,T);if(fl(x,y-1)){R(g,'#7d3d42',X,Y,T,4);R(g,'#5a2a30',X,Y+4,T,2)}if(at(x,y+1)===' '){R(g,'#8f3a34',X,Y+8,T,8);R(g,'#7a2f2b',X,Y+12,T,1)}}}
  for(let y=1;y<H;y++)for(let x=0;x<W;x++)if(fl(x,y)&&!fl(x,y-1)){const X=x*T,Y=(y-1)*T;R(g,"#efe2d3",X,Y-6,T,22);R(g,"rgba(255,255,255,.5)",X,Y-6,T,2);R(g,"#8e1a2b",X,Y+9,T,3);R(g,"#6e4a38",X,Y+13,T,3);R(g,"rgba(40,10,20,.2)",X,Y+16,T,3)}
  // doors
  for(const d of hallDoors(h,f)){const X=d.x*T,Y=d.y*T,mat=['#c8102e','#2f5d8a','#e2a32e','#3c7a57'][d.k%4];
    if(d.s===0)F.roomDoor(m,d.x,d.y,d.k);
    else if(d.s===1){R(g,'#5a3422',X+1,Y-1,14,8);R(g,'#a8703f',X+3,Y,10,6);R(g,'#c28a55',X+3,Y,10,2);R(g,'#e4b84a',X+10,Y+3,2,2);R(g,mat,X+3,Y-6,10,4)}
    else{const q=d.s===2?X+9:X-1;R(g,'#5a3422',q,Y,8,16);R(g,'#a8703f',q+1,Y+2,6,12);R(g,'#c28a55',q+1,Y+2,2,12);R(g,'#e4b84a',q+3,Y+10,2,2);R(g,mat,d.s===2?X+18:X-6,Y+3,4,10)}
    if(d.su!=null){label(g,letters(AREAS[d.su][0]),X+8,d.s?Y+18:Y-19,'#fff','#46607e');m.use('dorm',AREAS[d.su][0]+' suite',d.x,d.y,1,1,{off:d.su,s:d.s,su:1});continue}
    m.use('dorm','Knock on this door',d.x,d.y,1,1,{hall:h,f,k:d.k,s:d.s})}
  // elevator
  const[ex,ey]=p.e;R(g,"#2b1a24",ex*T-2,ey*T-10,36,26);R(g,"#aab3bf",ex*T,ey*T-8,15,24);R(g,"#c5ccd6",ex*T+17,ey*T-8,15,24);R(g,"#7d8896",ex*T+15,ey*T-8,2,24);R(g,"#e4b84a",ex*T+35,ey*T+2,2,3);m.use('elevator','Take the elevator',ex,ey,2,1);
  // lounges
  p.o.forEach(([x,y],i)=>{const c=(f+i)%2;F.rug(m,x,y,4,3,c?"#8e1a2b":"#2f5d8a");if(i%3<2)F.couch(m,x+(i%2),y,3,c?"#2f5d8a":"#8e1a2b");F.table(m,x+1,y+2)});
  const mid=W/2|0;m.zone('L',f===1?name.replace(/ (Hall|House|Lodge|Station)$/,'')+' lobby':'Floor '+f+' lounge',ex-5,ey,12,8);
  m.zone('A',name+', floor '+f,1,1,mid-1,H-2);m.zone('B',name+', floor '+f,mid,1,W-mid-1,H-2);
  label(g,(h===ETH?'ETHERIDGE ':'')+'FLOOR '+f,ex*T+16,ey*T-20,'#fff','#46607e');
  if(f===1){const[x,,y]=p.x;R(g,"#8e1a2b",x*T,(y-1)*T+2,32,12);R(g,"#e4b84a",x*T,(y-1)*T+2,32,1);const q=quadOf(HA[h]),b=q==='out'?null:quadPlan(q).B.find(b=>b.a===HA[h]);m.doors.push({x,y:y-1,w:2,h:1,to:q,tx:b?b.dx:12,ty:b?b.dy+2:25})}
  m.lights.push([ex*T+16,(ey+3)*T,100]);for(const[x,y]of p.o)m.lights.push([(x+2)*T,(y+1)*T,80]);
  let k=0;for(let y=2;y<H;y++)for(let x=2;x<W;x++)if(fl(x,y)&&(x*7+y*11)%53===0&&k++<26)m.lights.push([x*T,y*T,50]);
  return m}
const hallSpawn=(h,f)=>{const p=PLANS_H[HN[h]];return[p.e[0],p.e[1]+1]},hallFront=h=>{const p=PLANS_H[HN[h]];return[p.x[0],p.x[2]-2]};

/* ---------- quads and streets ---------- */
const Z=(...n)=>n.map(x=>areaOf(x)),HOUSE_ROW=g=>AREAS.map((a,i)=>i).filter(i=>AREAS[i][1]===g&&!/commuters/.test(AREAS[i][0])&&!suiteHall(i));
const NEAR=(...n)=>n.map(x=>areaOf(x));
const QUADS={
  qA:{n:'Academic Quad',a:Z('Ogden Hall','Elliott Hall','Stoddard Hall','Bishop Hall'),w:58,sub:'The oldest part of campus. Elliott and Stoddard were here before anything else.'},
  qN:{n:'North Quad',a:Z('Flower Hall','Hahne Hall','Brandon Hall','Hepburn Hall','McFarland Hall','Withrow Hall','Marcum Hall'),w:66},
  qC:{n:'Central Quad',a:Z('Richard Hall','Scott Hall','Hamilton Hall','Minnich Hall','MacCracken Hall','Maplestreet Station'),w:66,v:'goggin'},
  qS:{n:'South Quad',a:Z('Porter Hall','Dodds Hall','Tappan Hall','Anderson Hall','Morris Hall','Stanton Hall','Emerson Hall','Etheridge Hall'),w:66},
  qH:{n:'Heritage Commons',a:Z('Tallawanda Hall','Fisher Hall','Reid Hall','Blanchard House','Logan Lodge','Pines Lodge'),w:58,v:'rec'},
  qE:{n:'East Quad',a:Z('Symmes Hall','Collins Hall','Dennison Hall','McBride Hall','Dorsey Hall'),w:66},
  qW:{n:'Western Campus',a:Z('Young Hall','Havighurst Hall','McKee Hall','Hodge Hall','Clawson Hall','Hillcrest Hall','Peabody Hall'),w:66},
  qG:{n:'Fraternity houses',a:HOUSE_ROW(1),w:66,off:1,sub:'Most of the fraternities stand here, west of Tallawanda Road and north of High Street.'},
  qM:{n:'Uptown',w:66,off:1,food:['taco','kof','slice'],sub:'Shops and restaurants on High Street, and the first blocks of South Main and South College.',
    row:[NEAR('Uptown apartments, west of Main','Uptown apartments, west of Main','Uptown apartments, east of Main','Uptown apartments, east of Main'),NEAR('South College Avenue near Walnut','South College Avenue near Collins','South Main Street near Walnut','South Main Street near Collins')]},
  qT:{n:'South Main and South College',w:66,off:1,rh:16,sub:'More juniors and seniors live on these streets than anywhere else off campus. South Campus Avenue runs along the edge of campus.',
    row:['Spring','Rose'].map(c=>NEAR(...['College Avenue','Main Street','Campus Avenue'].flatMap(q=>[`South ${q} near ${c}`,`South ${q} near ${c}`]))).concat([NEAR('South College Avenue near Chestnut','South College Avenue near Chestnut','South College Avenue near Chestnut','South Main Street near Chestnut','South Main Street near Chestnut','South Main Street near Chestnut')])},
  qP:{n:'Northwest apartments',w:54,off:1,sub:'Apartment complexes, and the streets north of uptown.',
    row:[NEAR('North of Sycamore','Hawks Landing','College Corner Pike apartments','Talawanda Grove'),NEAR('The Verge','Sycamore Street, west','Sycamore Street, east','Withrow Street'),NEAR('The Commons','Oxford West','Church Street')]},
  qL:{n:'South apartments',w:66,off:1,sub:'Level 27, The Annex and Miami Preserve.',row:[NEAR('The Annex, west buildings','The Annex, east buildings','Miami Preserve'),NEAR('Level 27, north buildings','Level 27, south buildings')]}};
for(const k in QUADS)if(QUADS[k].row)QUADS[k].a=[...new Set(QUADS[k].row.flat())];
const QK=Object.keys(QUADS),quadOf=a=>QK.find(k=>QUADS[k].a.includes(a))||'out',mapName=k=>k==='out'?'Campus green':k==='field'?'Cook Field':k==='asc'?'Armstrong':k==='ath'?'Athletic fields':QUADS[k].n;
/* Where the halls really stand, in metres east and south, for putting them in order. */
const SPOT={'Ogden Hall':[-64,-344],'Elliott Hall':[-20,-257],'Stoddard Hall':[-22,-201],'Bishop Hall':[-174,-147],'Flower Hall':[203,-1030],'Hahne Hall':[244,-957],'Brandon Hall':[95,-888],'Marcum Hall':[256,-866],'Hepburn Hall':[163,-849],'McFarland Hall':[92,-818],'Withrow Hall':[85,-654],'Minnich Hall':[112,119],'Hamilton Hall':[-44,114],'Scott Hall':[111,252],'Richard Hall':[-44,240],'MacCracken Hall':[37,291],'Maplestreet Station':[218,271],'Etheridge Hall':[265,373],'Porter Hall':[-46,393],'Dodds Hall':[107,394],'Tappan Hall':[306,454],'Morris Hall':[218,458],'Anderson Hall':[-51,510],'Stanton Hall':[106,514],'Emerson Hall':[262,544],'Tallawanda Hall':[-210,640],'Fisher Hall':[-275,577],'Reid Hall':[-147,643],'Blanchard House':[-348,638],'Logan Lodge':[-233,577],'Pines Lodge':[-302,640],'Symmes Hall':[491,-598],'Collins Hall':[680,-551],'Dennison Hall':[774,-493],'McBride Hall':[677,-443],'Dorsey Hall':[569,-445],'Young Hall':[586,8],'Hillcrest Hall':[681,34],'Hodge Hall':[567,107],'Havighurst Hall':[666,162],'Clawson Hall':[730,266],'McKee Hall':[740,405],'Peabody Hall':[801,601]},spotOf=a=>SPOT[AREAS[a][0]]||[AREAS[a][3],AREAS[a][4]];
/* The paths that leave each part of campus, and where they go. Fraternities and North Quad are north of High Street, with Tallawanda Road between them;
   Armstrong sits between High and Spring; Central, South and Heritage are south of Spring; Cook Field, East Quad and Western are across Patterson. */
const LINK={out:{N:'qN',W:'qA',S:'qC',E:'field'},field:{W:'out',E:'qE'},qA:{N:'qG',S:'qH',W:'qM',E:'out'},qN:{S:'out',W:'qG',N:'ath',E:'qE'},ath:{S:'qN'},qG:{E:'qN',S:'qA',W:'qP'},qP:{E:'qG',S:'qM'},qM:{N:'qP',E:'qA',S:'qT'},qT:{N:'qM',E:'qC',S:'qL'},qL:{N:'qT',E:'qH'},qH:{N:'qA',W:'qL',E:'qS'},qC:{N:'out',S:'qS',W:'qT',E:'qW'},qS:{N:'qC',W:'qH'},qE:{W:'qN',S:'field'},qW:{N:'field',W:'qC'}};
const OPP={N:'S',S:'N',E:'W',W:'E'},GATE={out:{N:[54,2],W:[2,29],S:[37,30],E:[66,28]},field:{W:[2,16],E:[54,22]},ath:{S:[39,57]}};
function quadPlan(k){const q=QUADS[k];if(q.P)return q.P;const B=[],rows=[];
  if(q.row)rows.push(...q.row.map(r=>r.slice()));else if(q.off)for(let i=0;i<q.a.length;i+=6)rows.push(q.a.slice(i,i+6));
  else{const L=q.a.slice().sort((a,b)=>spotOf(a)[1]-spotOf(b)[1]),per=L.length>6?3:L.length===6?3:L.length===5?3:2;while(L.length)rows.push(L.splice(0,Math.min(per,L.length-per===1?2:per)))}
  const RH=q.rh||(q.off?11:16),top=3;let y=top;
  if(q.food){q.food.forEach((k,i)=>{const x=8+i*19;B.push({a:-1,fd:k,x,y:y+1,w:12,h:6,dx:x+6,dy:y+6})});y+=RH}
  for(const r of rows){if(!q.off)r.sort((a,b)=>spotOf(a)[0]-spotOf(b)[0]);const ws=r.map(a=>q.off?8:clampW(PLANS_H[AREAS[a][0]].w/6)),free=q.w-10-ws.reduce((a,b)=>a+b,0),gap=free/(r.length);let x=3+gap/2;
    r.forEach((a,i)=>{const w=ws[i],h=q.off?6:10,bx=Math.round(x),spine=q.w/2|0;B.push({a,x:bx,y:y+(q.off?1:1),w,h,dx:bx+(w>>1),dy:y+1+h-1});x+=w+gap});y+=RH}
  if(q.v){const x=(q.w-18)>>1;B.push({a:-1,v:q.v,x,y:y+1,w:18,h:10,dx:x+9,dy:y+10});rows.push([]);y+=RH}
  if(q.food)rows.push([]);
  const h=y+4,sx=1;q.P={B,w:q.w,h,rows:rows.length,RH,top,walks:rows.map((_,i)=>top+RH*i+(q.off?8:12)),gate:{N:[q.w-4,2],S:[q.w-4,h-3],W:[2,0],E:[q.w-3,0]}};
  const mid=q.P.walks[Math.floor((rows.length-1)/2)];q.P.gate.W[1]=mid+1;q.P.gate.E[1]=mid+1;return q.P}
function clampW(v){return Math.max(9,Math.min(18,Math.round(v)))}
const gateOf=(k,side)=>GATE[k]?GATE[k][side]:quadPlan(k).gate[side];
/* Signs, bus stop and the ways out, shared by every outdoor map. */
function signpost(m,x,y,t){const g=m.g,X=x*T,Y=y*T;R(g,'#5a3422',X+6,Y-8,3,24);R(g,'rgba(30,30,10,.25)',X+3,Y+14,10,3);g.font='bold 8px monospace';const w=t.length*5+8;label(g,t.toUpperCase(),Math.max(w/2+3,Math.min(m.w*T-w/2-3,X+8)),Y-14,'#fff','#3c5a48');m.block(x,y)}
function busStop(m,x,y){const g=m.g,X=x*T,Y=y*T;R(g,'rgba(30,30,10,.25)',X,Y+14,34,4);R(g,'#2b1a24',X,Y-14,34,30);R(g,'#9fc3d8',X+2,Y-10,30,18);R(g,'#d4e6ef',X+3,Y-9,6,14);R(g,'#8e1a2b',X-1,Y-17,36,5);R(g,'#7a5235',X+4,Y+7,26,4);label(g,'BUS',X+17,Y-24,'#fff','#8e1a2b');m.block(x,y,2,1);m.use('bus','Take the campus bus',x,y,2,1)}
/* Where a path leaves for the next part of campus: open ground and a sign. People who walk off go this way. */
function addGate(m,k,side,to,rect,sign){const[x,y,w,h]=rect;m.block(x,y,w,h,0);(m.ways=m.ways||[]).push([x+(w>>1),y+(h>>1)]);if(sign)signpost(m,sign[0],sign[1],mapName(to)+({E:' >',W:'',N:'',S:''}[side]))}
function brickPath(g,path){for(const k of path){const[x,y]=k.split(',').map(Number),X=x*T,Y=y*T;R(g,"#b86a52",X,Y,T,T);for(let j=0;j<4;j++){R(g,"#a05642",X,Y+j*4+3,T,1);R(g,"#a05642",X+(j%2?4:12),Y+j*4,1,3)}
  if(!path.has(x+','+(y-1)))R(g,"#e2d2bd",X,Y,T,2);if(!path.has(x+','+(y+1)))R(g,"#8d4a3a",X,Y+14,T,2);if(!path.has((x-1)+','+y))R(g,"#e2d2bd",X,Y,2,T);if(!path.has((x+1)+','+y))R(g,"#cdb9a2",X+14,Y,2,T)}}
function quadMap(k,wk){
  const q=QUADS[k],P=quadPlan(k),m=new GameMap(k,q.n,P.w,P.h),g=m.g,r=rng(QK.indexOf(k)*17+3),late=wk>=5;
  R(g,late?"#8aa04c":"#6fa24c",0,0,m.w*T,m.h*T);for(let i=0;i<m.w*m.h;i++)R(g,r()<.5?(late?"#788f41":"#5f9142"):(late?"#a5b25c":"#86b95e"),r()*m.w*T,r()*m.h*T,r()<.4?2:1,r()<.6?2:1);
  const path=new Set,add=(x,y)=>{if(x>=0&&y>=0&&x<m.w&&y<m.h)path.add(x+','+y)},link=LINK[k],sx=P.w-5;
  for(const y of P.walks)for(let x=2;x<P.w-2;x++){add(x,y);add(x,y+1)}
  for(let y=P.walks[0];y<=P.walks[P.walks.length-1]+1;y++)for(let a=0;a<3;a++)add(sx+a,y),a<2&&add(2+a,y);
  for(const b of P.B)for(let y=b.dy+1;y<=b.dy+3;y++){add(b.dx,y);add(b.dx-1,y);add(b.dx+1,y)}
  if(link.N)for(let y=0;y<P.walks[0];y++)for(let a=0;a<3;a++)add(sx+a,y);
  if(link.S)for(let y=P.walks[P.walks.length-1];y<P.h;y++)for(let a=0;a<3;a++)add(sx+a,y);
  if(link.W)for(let x=0;x<4;x++){add(x,P.gate.W[1]);add(x,P.gate.W[1]-1)}if(link.E)for(let x=P.w-3;x<P.w;x++){add(x,P.gate.E[1]);add(x,P.gate.E[1]-1)}
  m.surf=(x,y)=>path.has(x+','+y)?'brick':'grass';brickPath(g,path);
  for(const b of P.B)b.fd?foodFace(m,b):b.v?venueFace(m,b):q.off?offHouse(m,b,q):hallFace(m,b);
  const busy=new Set;for(const s in link){const G=P.gate[s],to=link[s];
    if(s==='N')addGate(m,k,s,to,[sx,0,3,1],[sx-2,2]);if(s==='S')addGate(m,k,s,to,[sx,P.h-1,3,1],[sx-2,P.h-3]);
    if(s==='W')addGate(m,k,s,to,[0,G[1]-1,1,2],[3,G[1]+2]);if(s==='E')addGate(m,k,s,to,[P.w-1,G[1]-1,1,2],[P.w-3,G[1]+2])}
  busStop(m,9,P.walks[0]+3);
  const ok=(x,y)=>x>0&&y>1&&x<m.w-1&&y<m.h-1&&![[-1,0],[0,0],[1,0],[0,1],[0,-1]].some(([a,c])=>path.has((x+a)+','+(y+c))||m.isSolid(x+a,y+c));
  let n=0;for(let i=0;i<500&&n<P.rows*9;i++){const x=1+r()*(m.w-2)|0,y=2+r()*(m.h-3)|0;if(!ok(x,y)||m.trees.some(t=>Math.hypot(t.x/T-x,t.y/T-y)<3)||P.B.some(b=>x>b.dx-3&&x<b.dx+3&&y>=b.dy&&y<b.dy+4))continue;m.trees.push({x:x*T+8,y:y*T+14,k:n%40});m.block(x,y);n++}
  if(wk>2)for(let i=0;i<wk*70&&m.trees.length;i++){const t=m.trees[r()*m.trees.length|0],L=LEAF[2+(r()*3|0)];R(g,L[r()*2|0],t.x-30+r()*60,t.y-6+r()*24,2,1)}
  for(const y of P.walks)for(let x=10;x<P.w-8;x+=13){if(m.isSolid(x,y-1)||path.has(x+','+(y-1)))continue;const X=x*T+6,Y=(y-1)*T;R(g,"#2b1a24",X,Y-20,3,34);R(g,"#2b1a24",X-3,Y-28,9,10);R(g,"#ffe9a8",X-1,Y-26,5,6);R(g,"#2b1a24",X-2,Y+12,7,3);m.block(x,y-1);m.lights.push([X+1,Y-22,58,1])}
  m.zone(k,q.n,0,0,m.w,m.h);return m}
function hallFace(m,b){ // red brick, white trim, slate roof, and as many rows of windows as there are floors
  const g=m.g,A=AREAS[b.a],p=PLANS_H[A[0]],X=b.x*T,W=b.w*T,B=(b.y+b.h)*T,fl=Math.min(4,p.n),bh=fl*26+14,rh=30,Y=B-bh;
  R(g,"rgba(30,30,10,.25)",X-3,B-6,W+6,8);roof(g,X,Y-rh+4,W,rh);brick(g,X,Y,W,bh-6,['#a33b35','#ad463c','#9a3a3a'][b.a%3]);R(g,"#d8cbbb",X-1,B-10,W+2,8);
  const n=W/26|0,o=(W-n*26)/2+8,D=b.dx*T+8;for(let f=0;f<fl;f++)for(let i=0;i<n;i++){const x=X+o+i*26;if(f===fl-1&&Math.abs(x+5-D)<22)continue;win(g,x,Y+8+f*26)}
  if(b.a%3===0&&W>200)cupola(g,D,Y-rh-14);else for(const s of[-1,1])R(g,'#8a2f2f',D+s*W*.32-4,Y-rh-6,9,14);
  R(g,"#f6f0e8",D-20,B-52,40,6);pediment(g,D,B-62,44);columns(g,D-17,B-46,2,30,38);R(g,"#7d1626",D-8,B-36,16,32);R(g,"#2f4a68",D-6,B-32,12,12);R(g,"#d8cbbb",D-14,B-5,28,7);label(g,A[0].toUpperCase(),D,B-76);
  m.block(b.x,b.y,b.w,b.h);m.block(b.dx,b.dy,1,1,0);const h=hallAt(b.a),[tx,ty]=hallFront(h);m.doors.push({x:b.dx,y:b.dy,w:1,h:1,to:hallId(h,1),tx,ty});m.lights.push([D,B-20,46,1])}
/* A shop front uptown, with an awning and a sign. */
function foodFace(m,b){const g=m.g,[n,,,,c]=FOODS[b.fd],X=b.x*T,W=b.w*T,B=(b.y+b.h)*T,D=b.dx*T+8,Y=B-78;R(g,"rgba(30,30,10,.25)",X-3,B-5,W+6,7);brick(g,X,Y,W,74,'#9a4a3a');R(g,'#f3ece4',X-3,Y-6,W+6,8);R(g,'#cdbfae',X-3,Y+1,W+6,2);for(const x of[10,48,W-62,W-24])win(g,X+x,Y+8,14,14);
  R(g,'#2b1a24',X+8,B-38,W-16,30);R(g,'#ffe3a3',X+10,B-36,W-20,26);R(g,'rgba(255,255,255,.35)',X+10,B-36,W-20,5);for(let x=X+34;x<X+W-20;x+=26)R(g,'#2b1a24',x,B-38,2,30);R(g,'#2b1a24',D-10,B-38,20,34);R(g,c,D-8,B-36,16,32);R(g,'#cfe6f3',D-5,B-33,10,14);
  for(let x=0;x<W;x+=8){R(g,x/8%2?'#f7f3ee':c,X+x,B-50,8,12);R(g,x/8%2?'#d8d0c6':shade(c,.8),X+x,B-40,8,3)}label(g,n.toUpperCase(),D,Y+26,'#fff',c);R(g,"#d8cbbb",D-14,B-4,28,6);m.block(b.x,b.y,b.w,b.h);m.use('food','Eat at '+n,b.dx,b.dy,1,1,{k:b.fd});m.lights.push([D,B-20,70,1])}
function offHouse(m,b,q){ // a chapter house, a rented house, or an apartment block
  const g=m.g,A=AREAS[b.a],r=rng(b.a*7+1),X=b.x*T+6,W=b.w*T-12,B=(b.y+b.h)*T,apt=/Annex|Verge|Level|Grove|apartment|Apartment|Village|Commons|buildings/i.test(A[0]),gk=A[1]===1,col=gk?['#a33b35','#e9dcc8','#8d9aa6','#ad463c'][b.a%4]:apt?'#c4a98a':['#f3dfa2','#cfe0d0','#d9c3b0','#c7d3de','#e9dcc8','#d8b0a0'][b.a%6],D=b.dx*T+8,hgt=apt?70:54,Y=B-hgt;
  R(g,"rgba(30,30,10,.25)",X-3,B-5,W+6,7);const rc=['#59606e','#6d4a57','#5b4a3c','#4b5f5a'][b.a%4];
  if(apt){R(g,rc,X-3,Y-10,W+6,12);R(g,shade(rc,1.25),X-3,Y-10,W+6,2)}else for(let i=0;i<30;i++)R(g,i%4<3?rc:shade(rc,.8),X-4+(i<8?(8-i)*2:0),Y-28+i,W+8-(i<8?(8-i)*4:0),1);
  if(col==='#a33b35'||col==='#ad463c')brick(g,X,Y,W,hgt-4,col);else{R(g,col,X,Y,W,hgt-4);for(let j=0;j<hgt-4;j+=5)R(g,shade(col.length===7?col:'#cccccc',.9),X,Y+j,W,1)}
  for(let f=0;f<(apt?3:2);f++)for(let i=0;i<4;i++){const x=X+8+i*(W-24)/3;if(f===(apt?2:1)&&Math.abs(x+4-D)<13)continue;win(g,x,Y+6+f*22,9,12)}
  if(gk)columns(g,D-15,B-34,2,26,30);R(g,['#7d1626','#2f5d8a','#3c7a57','#5a3422'][b.a%4],D-6,B-28,12,24);R(g,'#e4b84a',D+3,B-16,2,3);R(g,"#d8cbbb",D-11,B-5,22,6);
  const nm=A[0].replace(/, (west|east)$/,(_,s)=>' '+s[0]).replace(/,.*| \(.*| near .*/,'').toUpperCase();label(g,nm.length>20?nm.slice(0,20).trim():nm,D,Y-(apt?20:36),'#fff',gk?'#46607e':'#6b4a2c');
  m.block(b.x,b.y,b.w,b.h);m.use('dorm','Knock on this door',b.dx,b.dy,1,1,{off:b.a,s:0});m.lights.push([D,B-14,38,1])}

/* ---------- the whole campus as one place ----------
   Every outdoor part is still drawn by its own function, and this puts them side by side with the streets between them.
   Outside, S.x and S.y count tiles from the northwest corner of the whole campus. Streets and buildings follow OpenStreetMap, pulled closer together. */
const WD=(()=>{
  const W=286,H=302,CH=32,POS={ath:[128,3],qP:[3,79],qG:[60,69],qN:[138,65],qE:[216,81],qM:[3,127],qA:[78,128],out:[138,135],field:[216,129],qT:[3,174],qC:[142,174],qW:[216,174],qL:[3,233],qH:[78,232],qS:[142,232]},IDS=Object.keys(POS);
  const size=k=>k==='out'?[70,38]:k==='field'?[58,32]:k==='ath'?[80,60]:[quadPlan(k).w,quadPlan(k).h],RC={};for(const k of IDS)RC[k]=[...POS[k],...size(k)];
  // streets: x, y, width, height, name
  const ROADS=[[3,63,124,5,'Sycamore St'],[128,64,5,56,'Tallawanda Rd'],[0,121,W,5,'High St'],[71,126,5,162,'S Campus Ave'],[209,64,5,W,'Patterson Ave'],[0,168,W,5,'Spring St'],[137,174,4,114,'Oak St'],[0,288,214,5,'Chestnut St']].map(r=>(r[3]=Math.min(r[3],H-r[1]),r));
  const WOODS=[[0,0,126,62],[210,0,76,60],[272,60,14,60],[276,128,10,42],[216,230,70,72],[0,295,214,7],[0,0,W,3],[0,0,3,H],[283,0,3,H],[0,264,70,22]];
  const LAWN=[[218,61,50,19]]; // the Formal Gardens
  const BRICK=[[277,127,3,46],[274,150,3,3],[57,69,2,51],[115,62,3,3],[115,64,86,2],[199,64,3,3],[136,128,2,40],[78,229,58,2],[142,229,66,2],[104,174,3,56],[78,190,59,2],[240,61,2,20],[218,69,50,2]];
  const FACE=[{n:'FARMER SCHOOL OF BUSINESS',x:246,y:72,w:22,h:8},{n:'PHILLIPS HALL',x:112,y:179,w:18,h:9},{n:'CLINICAL HEALTH SCIENCES',x:80,y:178,w:20,h:10},{n:'CAMPUS AVE GARAGE',x:81,y:196,w:20,h:9,c:'#b9a996'}];
  const inR=(r,x,y)=>x>=r[0]&&y>=r[1]&&x<r[0]+r[2]&&y<r[1]+r[3],within=(x,y)=>IDS.find(k=>inR(RC[k],x,y));
  const at=(x,y)=>{let b='',d=1e9;for(const k of IDS){const r=RC[k],a=Math.max(r[0]-x,x-r[0]-r[2],0),c=Math.max(r[1]-y,y-r[1]-r[3],0),q=a*a+c*c;if(q<d){d=q;b=k}}return b};
  /* ground between the parts: 0 grass, 1 brick, 2 street, 3 sidewalk, 4 crosswalk, 5 woods, 6 garden */
  let KG=null,FS=null,OWN=null,TR=[],LT=[],CARS=[];
  function plan(){if(KG)return;KG=new Uint8Array(W*H);FS=new Uint8Array(W*H);OWN=new Int8Array(W*H).fill(-1);const set=(x,y,v)=>{if(x>=0&&y>=0&&x<W&&y<H)KG[y*W+x]=v},get=(x,y)=>x<0||y<0||x>=W||y>=H?9:KG[y*W+x],fill=(r,v)=>{for(let j=0;j<r[3];j++)for(let i=0;i<r[2];i++)set(r[0]+i,r[1]+j,v)};
    IDS.forEach((k,n)=>{const r=RC[k];for(let j=0;j<r[3];j++)for(let i=0;i<r[2];i++)OWN[(r[1]+j)*W+r[0]+i]=n});const own=(x,y)=>x<0||y<0||x>=W||y>=H?-2:OWN[y*W+x];
    for(const r of WOODS)fill(r,5);for(const r of LAWN)fill(r,6);for(const r of ROADS)fill([r[0]-1,r[1]-1,r[2]+2,r[3]+2],3);for(const r of BRICK)fill(r,1);for(const r of ROADS)fill(r,2);
    const lay=(k,s)=>{const[gx,gy]=gateOf(k,s),[ox,oy,w,h]=RC[k],up=s==='N'||s==='S',d=s==='N'||s==='W'?-1:1;let a=up?(d<0?oy-1:oy+h):(d<0?ox-1:ox+w),done=0;const off=up?[-1,0,1]:[-1,0],c=up?ox+gx:oy+gy;
      let far=[];const end=()=>far.forEach(([x,y])=>{const v=get(x,y);if(v<2||v>4)set(x,y,1)});
      for(let n=0;n<34;n++,a+=d){const P=off.map(o=>up?[c+o,a]:[a,c+o]);if(P.some(([x,y])=>x<1||y<1||x>=W-1||y>=H-1))break;if(P.every(([x,y])=>own(x,y)>=0)){if(GT.some(([x,y])=>Math.abs(x-P[0][0])<4&&Math.abs(y-P[0][1])<4))end();break}const v=P.map(([x,y])=>get(x,y));if(v.every(q=>q===2||q===4)){P.forEach(([x,y])=>set(x,y,4));done=1;continue}if(v.every(q=>q===1)&&n){end();break}
        // across the street the path only goes on if it leads somewhere
        if(done)far.push(...P);else P.forEach(([x,y],i)=>v[i]!==2&&v[i]!==4&&v[i]!==3&&set(x,y,1))}};
    const GT=[];for(const k in LINK)for(const s in LINK[k]){const[x,y]=gateOf(k,s);GT.push([x+POS[k][0],y+POS[k][1]])}
    for(const k in LINK)for(const s in LINK[k])lay(k,s);
    for(const[x,y,w,h]of[[277,121,3,5],[277,168,3,5],[57,121,2,5]])fill([x,y,w,h],4);
    for(let i=0;i<W*H;i++)if(OWN[i]<0&&KG[i]===5)FS[i]=1;for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(x<1||y<1||x>=W-1||y>=H-1)FS[y*W+x]=1;
    for(const f of FACE)for(let j=0;j<f.h;j++)for(let i=0;i<f.w;i++)FS[(f.y+j)*W+f.x+i]=1;
    const r=rng(77),free=(x,y,m=1)=>{for(let j=-m;j<=m;j++)for(let i=-m;i<=m;i++){const o=own(x+i,y+j),v=get(x+i,y+j);if(o!==-1||v>0&&v<5&&v!==3||FS[(y+j)*W+x+i])return false}return true};
    // parked cars, at the edge of the street and never on a crosswalk
    for(const q of ROADS){const v=q[3]>q[2],len=v?q[3]:q[2];if(q[4]==='Patterson Ave')continue;for(let k=6;k<len-6;k+=5+(r()*9|0)){const e=r()<.5,x=v?q[0]+(e?0:q[2]-1):q[0]+k,y=v?q[1]+k:q[1]+(e?0:q[3]-1);let ok=true;for(let a=-2;a<=3;a++){const g=v?get(q[0]+1,y+a):get(x+a,q[1]+1);if(g!==2)ok=false}if(ok)for(let a=-1;a<=2;a++)for(const o of[-1,1]){const u=v?x+(e?-1:1):x+a,w=v?y+a:y+(e?-1:1);if(get(u,w)!==3&&own(u,w)<0)ok=false}
        if(!ok)continue;CARS.push({x,y,v,c:['#a8322d','#2f5d8a','#e9e4da','#59606e','#3c7a57','#c9a24a'][r()*6|0]});FS[y*W+x]=1;FS[v?(y+1)*W+x:y*W+x+1]=1}}
    // lamps by the sidewalks, then trees wherever there is room
    for(const q of ROADS){const v=q[3]>q[2],len=v?q[3]:q[2];for(let k=9;k<len-4;k+=15)for(const e of[0,1]){const x=v?q[0]+(e?q[2]+1:-2):q[0]+k+e*7,y=v?q[1]+k+e*7:q[1]+(e?q[3]+1:-2);if(x<2||y<2||x>=W-2||y>=H-2||own(x,y)!==-1||get(x,y)!==0||FS[y*W+x])continue;LT.push([x,y]);FS[y*W+x]=1}}
    for(let i=0;i<5200&&TR.length<620;i++){const x=2+r()*(W-4)|0,y=3+r()*(H-5)|0;if(!free(x,y)||get(x,y)===6&&r()<.75||FACE.some(f=>x>=f.x-1&&x<=f.x+f.w&&y>=f.y-5&&y<=f.y+f.h+2)||TR.some(t=>Math.abs(t[0]-x)<3&&Math.abs(t[1]-y)<3))continue;TR.push([x,y]);FS[y*W+x]=1}}
  let wk=0,fair=0,fest=0,R_={},CK={},tick=0,trees_={};
  const build=k=>k==='out'?outMap(wk,fair):k==='field'?fieldMap(wk,fest):k==='ath'?athMap(wk):quadMap(k,wk);
  function reg(k){const q=R_[k];if(q)return q;const m=build(k),[ox,oy]=POS[k];for(const L of[m.zones,m.inter,m.doors])for(const o of L){o.x+=ox;o.y+=oy;o.rg=k}for(const t of m.trees){t.x+=ox*T;t.y+=oy*T}for(const l of m.lights){l[0]+=ox*T;l[1]+=oy*T}for(const f of m.fires||[]){f[0]+=ox*T;f[1]+=oy*T}m.ways=(m.ways||[]).map(([x,y])=>[x+ox,y+oy]);m.ox=ox;m.oy=oy;m.used=++tick;return R_[k]=m}
  /* Big pictures: only the last few stay in memory. What stands where is always kept. */
  function thin(){const L=Object.values(R_).filter(m=>m.c).sort((a,b)=>b.used-a.used);for(const m of L.slice(8)){m.c.width=0;m.c=m.g=null}const C=Object.keys(CK).sort((a,b)=>CK[b].used-CK[a].used);for(const k of C.slice(20)){CK[k].c.width=0;delete CK[k]}}
  function chunk(a,b){const key=a+','+b;if(CK[key])return CK[key];plan();const S_=CH*T,c=mk(S_,S_),g=c.getContext('2d'),r=rng(a*131+b*17+9),late=wk>=5,X0=a*CH,Y0=b*CH;g.translate(-X0*T,-Y0*T);
    R(g,late?'#8aa04c':'#6fa24c',X0*T,Y0*T,S_,S_);for(let i=0;i<CH*CH;i++)R(g,r()<.5?(late?'#788f41':'#5f9142'):(late?'#a5b25c':'#86b95e'),X0*T+r()*S_,Y0*T+r()*S_,r()<.4?2:1,r()<.6?2:1);
    const get=(x,y)=>x<0||y<0||x>=W||y>=H?5:KG[y*W+x],path=new Set;
    for(let y=Y0;y<Y0+CH;y++)for(let x=X0;x<X0+CH;x++){const v=get(x,y),X=x*T,Y=y*T;if(v===1)path.add(x+','+y);else if(v===2||v===4){R(g,'#5b5f69',X,Y,T,T);if((x*7+y*13)%5===0)R(g,'#545863',X+(x*5)%11,Y+(y*7)%12,3,2)}else if(v===3){R(g,'#d8cbbb',X,Y,T,T);R(g,'#c4b6a4',X+15,Y,1,T);R(g,'#c4b6a4',X,Y+15,T,1)}else if(v===5){R(g,late?'#5d6b32':'#3f6d35',X,Y,T,T);for(let k=0;k<4;k++)R(g,late?'#6d7a3b':'#4b7c3e',X+r()*T,Y+r()*T,2,2)}
      else if(v===6){R(g,late?'#93a852':'#7bb056',X,Y,T,T);if((x+y*3)%4===0&&y%3){for(let k=0;k<5;k++){R(g,'#3f7d3b',X+1+k*3,Y+5,2,6);R(g,['#d86a8d','#fff','#ffd35c','#8f6ac0'][(x*3+y+k)%4],X+1+k*3,Y+3+k%2,2,3)}}}}
    // brick needs to know its neighbors past the edge of this piece
    const all=path;for(let y=Y0-1;y<=Y0+CH;y++)for(let x=X0-1;x<=X0+CH;x++)if(get(x,y)===1)all.add(x+','+y);brickPath(g,all);
    for(const q of ROADS){const[x,y,w,h]=q,v=h>w;if(x+w<X0-9||y+h<Y0-9||x>X0+CH+9||y>Y0+CH+9)continue;const mid=v?(x+w/2)*T-1:(y+h/2)*T-1;for(let k=0;k<(v?h:w)*T;k+=28){const u=v?x+w/2|0:x+k/T|0,z=v?y+k/T|0:y+h/2|0;if(get(u,z)===2&&!ROADS.some(o=>o!==q&&inR(o,u,z)))v?R(g,'#f2d06b',mid,y*T+k,2,16):R(g,'#f2d06b',x*T+k,mid,16,2)}}
    for(let y=Y0;y<Y0+CH;y++)for(let x=X0;x<X0+CH;x++)if(get(x,y)===4){const ns=ROADS.some(q=>q[2]>q[3]&&inR(q,x,y));for(let k=0;k<T;k+=8)ns?R(g,'#f2efe8',x*T,y*T+k+2,T,4):R(g,'#f2efe8',x*T+k+2,y*T,4,T)}
    for(const f of FACE){if(f.x+f.w<X0-2||f.x>X0+CH+2||f.y+f.h<Y0-1||f.y>Y0+CH+4)continue;const X=f.x*T,w=f.w*T,B=(f.y+f.h)*T,Y=f.y*T+18,D=X+w/2;R(g,'rgba(30,30,10,.25)',X-3,B-6,w+6,8);if(f.c){R(g,f.c,X,Y-10,w,B-Y+4);for(let j=0;j<4;j++){R(g,'#3a3f49',X+6,Y+2+j*28,w-12,13);for(let i=0;i<w-20;i+=30)R(g,f.c,X+6+i,Y+2+j*28,4,13)}}else{roof(g,X,Y-26,w,30);brick(g,X,Y,w,B-Y-6,'#a33b35');for(let y=Y+10;y<B-34;y+=26)for(let x=X+12;x<X+w-14;x+=26)win(g,x,y);R(g,'#f6f0e8',D-22,B-46,44,6);columns(g,D-19,B-40,2,32,34);R(g,'#7d1626',D-9,B-34,18,30)}R(g,'#d8cbbb',X-1,B-10,w+2,8);label(g,f.n,D,Y-16,'#fff',f.c?'#59606e':'#46607e')}
    for(const q of CARS)if(q.x>X0-4&&q.x<X0+CH+2&&q.y>Y0-4&&q.y<Y0+CH+2){const X=q.x*T,Y=q.y*T,w=q.v?13:29,h=q.v?29:13;R(g,'rgba(20,20,30,.3)',X+2,Y+3,w,h);R(g,'#2b1a24',X+1,Y+1,w,h);R(g,q.c,X+2,Y+2,w-2,h-2);q.v?(R(g,'#2f4a68',X+3,Y+8,9,4),R(g,'#2f4a68',X+3,Y+20,9,3),R(g,'rgba(255,255,255,.3)',X+3,Y+13,9,6)):(R(g,'#2f4a68',X+8,Y+3,3,9),R(g,'#2f4a68',X+20,Y+3,4,9),R(g,'rgba(255,255,255,.3)',X+12,Y+3,7,9))}
    for(const[x,y]of LT)if(x>=X0-1&&x<=X0+CH&&y>=Y0-1&&y<=Y0+CH+2){const X=x*T+6,Y=y*T;R(g,"#2b1a24",X,Y-20,3,34);R(g,"#2b1a24",X-3,Y-28,9,10);R(g,"#ffe9a8",X-1,Y-26,5,6);R(g,"#2b1a24",X-2,Y+12,7,3)}
    for(const q of ROADS){const v=q[3]>q[2],len=v?q[3]:q[2];for(let k=14;k<len-6;k+=38){const x=v?q[0]+q[2]/2:q[0]+k,y=v?q[1]+k:q[1]+q[3]/2;if(x>X0-8&&x<X0+CH+8&&y>Y0-3&&y<Y0+CH+3&&get(x|0,y|0)===2)label(g,q[4].toUpperCase(),x*T,y*T-5,'#fff','#2f5a45')}}
    // the woods, thick enough that nobody walks in
    for(let y=Y0-2;y<Y0+CH+4;y++)for(let x=X0-2;x<X0+CH+2;x++)if((x+y)%2===0&&y%2===0&&get(x,y)===5&&(y+1>=H||get(x,y+1)===5)&&(OWN[y*W+x]??-1)<0){const n=(x*7+y*11)%40,t=trees_[n]||(trees_[n]=tree(n,wk));g.drawImage(t,x*T+8-20+(x*5+y)%5-2,y*T+14-49)}
    CK[key]={c,used:++tick};thin();return CK[key]}
  let fx=-99,fy=0,key='';
  const m={id:'world',name:'Campus',w:W,h:H,IDS,RC,ROADS,WOODS,inter:[],doors:[],zones:[],trees:[],lights:[],fires:[],live:[],at,within,reg,
    o:k=>POS[k],has:k=>k in POS,
    reset(w,a,b){wk=w;fair=a;fest=b;R_={};CK={};trees_={};fx=-99;key=''},
    /* Get everything near this point ready: the parts of campus, their people and doors, the trees and the lights. */
    focus(x,y,rx,ry){plan();rx+=10;ry+=12;const L=IDS.filter(k=>{const r=RC[k];return r[0]<x+rx&&r[0]+r[2]>x-rx&&r[1]<y+ry&&r[1]+r[3]>y-ry}),k0=at(x,y);if(!L.includes(k0))L.push(k0);const k=L.join()+rx+ry;if(k===key&&Math.abs(x-fx)<6&&Math.abs(y-fy)<6)return;fx=x;fy=y;const ms=L.map(reg);
      if(k!==key){key=k;m.live=L;for(const n of['inter','doors','zones'])m[n]=ms.flatMap(q=>q[n]);m.fires=ms.flatMap(q=>q.fires||[])}
      const ok=(a,b)=>Math.abs(a-x)<rx+10&&Math.abs(b-y)<ry+12;m.trees=ms.flatMap(q=>q.trees.filter(t=>ok(t.x/T,t.y/T))).concat(TR.filter(t=>ok(...t)).map(([a,b])=>({x:a*T+8,y:b*T+14,k:(a*7+b*3)%40})));m.lights=ms.flatMap(q=>q.lights.filter(l=>ok(l[0]/T,l[1]/T))).concat(LT.filter(t=>ok(...t)).map(([a,b])=>[a*T+7,b*T-22,58,1]))},
    isSolid(x,y){if(x<0||y<0||x>=W||y>=H)return true;plan();const n=OWN[y*W+x];if(n<0)return FS[y*W+x]===1;const q=reg(IDS[n]);return q.solid[(y-q.oy)*q.w+x-q.ox]===1},
    zoneAt(x,y){const k=within(x,y);return k?reg(k).zones.find(z=>x>=z.x&&y>=z.y&&x<z.x+z.w&&y<z.y+z.h):undefined},
    surf(x,y){plan();const k=within(x,y);if(k){const q=reg(k);return q.surf?q.surf(x-q.ox,y-q.oy):'grass'}const v=KG[y*W+x];return v&&v<5?'brick':'grass'},
    placeAt(x,y){const k=within(x,y);if(k)return mapName(k);const r=ROADS.find(r=>x>=r[0]-1&&y>=r[1]-1&&x<r[0]+r[2]+1&&y<r[1]+r[3]+1);return r?r[4].replace(/St$/,'Street').replace(/Ave$/,'Avenue').replace(/Rd$/,'Road').replace(/^S /,'South '):x>=216&&y<81?'Formal Gardens':mapName(at(x,y))},
    draw(cx,cam,w,h){const x0=Math.floor(cam[0]/T/CH),y0=Math.floor(cam[1]/T/CH);for(let b=Math.max(0,y0);b*CH*T<cam[1]+h&&b*CH<H;b++)for(let a=Math.max(0,x0);a*CH*T<cam[0]+w&&a*CH<W;a++){const q=chunk(a,b);q.used=++tick;cx.drawImage(q.c,a*CH*T-cam[0],b*CH*T-cam[1])}
      for(const k of IDS){const r=RC[k],X=r[0]*T-cam[0],Y=r[1]*T-cam[1];if(X>w||Y>h||X+r[2]*T<0||Y+r[3]*T<0)continue;const q=reg(k);if(!q.c){const n=build(k);q.c=n.c;q.g=n.g}q.used=++tick;cx.drawImage(q.c,X,Y)}
      // get one thing ready ahead of the walker each frame, so nothing has to be drawn all at once
      const l=cam[0]/T,t=cam[1]/T,r=l+w/T,b_=t+h/T,k=IDS.find(k=>{const q=RC[k];return!R_[k]&&q[0]<r+24&&q[0]+q[2]>l-24&&q[1]<b_+24&&q[1]+q[3]>t-24});if(k)reg(k);
      else ahead:for(let b=Math.max(0,Math.floor((t-14)/CH));b*CH<b_+14&&b*CH<H;b++)for(let a=Math.max(0,Math.floor((l-14)/CH));a*CH<r+14&&a*CH<W;a++)if(!CK[a+','+b]){chunk(a,b).used=++tick;break ahead}
      thin()},
    kind:(x,y)=>{plan();return KG[y*W+x]}};
  return m})();
/* A small map of campus for finding your way. */
const mapWords=q=>q==='out'?['Armstrong']:q==='qT'?['South Main','and College']:mapName(q).split(/ (?=\S+$)/);
/* The small map: the streets around the player, cut from one picture of the whole campus. */
let miniBase=null;function miniMap(c,x,y){if(!miniBase){miniBase=mk(WD.w*4,WD.h*4);campusMap(miniBase,null,null,1)}const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),g=c.getContext('2d'),N=110,k=c.width/N,X=clamp(x-N/2,0,WD.w-N),Y=clamp(y-N/2,0,WD.h-N);g.imageSmoothingEnabled=true;g.drawImage(miniBase,X*4,Y*4,N*4,N*4,0,0,c.width,c.width);
  const z=c.width/17;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.font=`700 ${z}px Figtree,sans-serif`;g.lineWidth=z/3.2;g.strokeStyle='#fff8ec';g.fillStyle='#4a1220';
  for(const q of WD.IDS){const[a,b,w,h]=WD.RC[q],n=mapWords(q),mx=(a+w/2-X)*k,my=(b+h/2-Y)*k;if(mx<0||my<0||mx>c.width||my>c.width)continue;const hw=Math.max(...n.map(t=>g.measureText(t).width))/2+z/2,tx=clamp(mx,hw,c.width-hw),ty=clamp(my,z*1.4,c.width-z*1.4);n.forEach((t,i)=>{const v=ty+(i-(n.length-1)/2)*z*1.1;g.strokeText(t,tx,v);g.fillText(t,tx,v)})}
  for(const[q,r]of[['#fff',c.width/28],['#c8102e',c.width/42]]){g.fillStyle=q;g.beginPath();g.arc((x-X)*k,(y-Y)*k,r,0,7);g.fill()}}
function campusMap(c,x,y,plain){const g=c.getContext('2d'),k=c.width/WD.w,r=(q,a,b,w,h)=>{g.fillStyle=q;g.fillRect(a*k,b*k,w*k,h*k)};r('#86b05c',0,0,WD.w,WD.h);for(const q of WD.WOODS)r('#4d7a40',...q);
  for(const q of WD.IDS){const[a,b,w,h]=WD.RC[q],off=QUADS[q]?.off;r(off?'#c9b48a':q==='field'||q==='ath'?'#9ccb6c':'#b9cf8e',a,b,w,h);if(QUADS[q])for(const e of quadPlan(q).B)r(e.fd?'#e2a32e':off?'#8a6a4c':'#a3423a',a+e.x,b+e.y+1,e.w,e.h-1);else if(q==='out'){r('#7d1626',a+24,b+3,26,10);r('#a3423a',a+3,b+12,19,12);r('#8a6a4c',a+44,b+19,7,5);r('#e2a32e',a+57,b+19,8,5)}else if(q==='ath'){r('#8f949e',a+45,b+18,18,26);r('#a3423a',a+8,b+36,26,9)}}
  for(const q of WD.ROADS)r('#6b6f79',...q.slice(0,4));if(plain)return;g.textAlign='center';g.textBaseline='middle';const text=(t,a,b,z,col)=>{g.font=`700 ${z}px Figtree,sans-serif`;g.lineWidth=z/3.2;g.strokeStyle='#fff8ec';g.lineJoin='round';g.strokeText(t,a*k,b*k);g.fillStyle=col;g.fillText(t,a*k,b*k)};
  for(const q of WD.IDS){const[a,b,w,h]=WD.RC[q],n=mapWords(q),z=c.width/36;n.forEach((t,i)=>text(t,a+w/2,b+h/2+(i-(n.length-1)/2)*z*1.1/k,z,'#4a1220'))}
  if(x!=null){g.fillStyle='#fff';g.beginPath();g.arc(x*k,y*k,c.width/60,0,7);g.fill();g.fillStyle='#c8102e';g.beginPath();g.arc(x*k,y*k,c.width/85,0,7);g.fill()}}
