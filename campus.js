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
const QUADS={
  qA:{n:'Academic Quad',a:Z('Ogden Hall','Elliott Hall','Stoddard Hall','Bishop Hall','Wells Hall'),w:58,sub:'The oldest part of campus. Elliott and Stoddard were here before anything else.'},
  qN:{n:'North Quad',a:Z('Flower Hall','Hahne Hall','Brandon Hall','Hepburn Hall','McFarland Hall','Withrow Hall','Marcum Hall'),w:66},
  qC:{n:'Central Quad',a:Z('Richard Hall','Scott Hall','Hamilton Hall','Minnich Hall','MacCracken Hall','Maplestreet Station'),w:66,v:'goggin'},
  qS:{n:'South Quad',a:Z('Porter Hall','Dodds Hall','Tappan Hall','Anderson Hall','Morris Hall','Stanton Hall','Emerson Hall','Etheridge Hall'),w:66},
  qH:{n:'Heritage Commons',a:Z('Tallawanda Hall','Fisher Hall','Reid Hall','Blanchard House','Logan Lodge','Pines Lodge'),w:58,v:'rec'},
  qE:{n:'East Quad',a:Z('Symmes Hall','Collins Hall','Dennison Hall','McBride Hall','Dorsey Hall'),w:66},
  qW:{n:'Western Campus',a:Z('Young Hall','Havighurst Hall','McKee Hall','Hodge Hall','Clawson Hall','Hillcrest Hall','Peabody Hall'),w:66},
  qG:{n:'Fraternity houses',a:HOUSE_ROW(1),w:66,off:1},
  qM:{n:'Uptown and apartments',a:HOUSE_ROW(2),w:66,off:1,food:['taco','kof','slice'],sub:'Shops and restaurants on the first block, then the streets where most juniors and seniors live.'}};
const QK=Object.keys(QUADS),quadOf=a=>QK.find(k=>QUADS[k].a.includes(a))||'out',mapName=k=>k==='out'?'Campus green':k==='field'?'Cook Field':k==='asc'?'Armstrong':k==='ath'?'Athletic fields':QUADS[k].n;
/* Which way each path leads, laid out like the real campus: Central Quad across Spring Street, South Quad and Heritage beyond it,
   the Academic Quad and North Quad to the north, Cook Field, East Quad and Western to the east, uptown to the west. */
const LINK={out:{N:'qA',W:'qS',S:'qC',E:'field'},field:{W:'out',E:'qE'},qA:{S:'out',N:'qN',W:'qM'},qN:{S:'qA',W:'qG',N:'ath'},ath:{S:'qN'},qG:{E:'qN',S:'qM'},qM:{E:'qA',N:'qG'},qS:{E:'out',S:'qH'},qH:{N:'qS',E:'qC'},qC:{N:'out',W:'qH',E:'qW'},qE:{W:'field',S:'qW'},qW:{N:'qE',W:'qC'}};
const OPP={N:'S',S:'N',E:'W',W:'E'},GATE={out:{N:[54,2],W:[2,29],S:[37,30],E:[66,28]},field:{W:[2,16],E:[54,22]},ath:{S:[39,57]}};
function quadPlan(k){const q=QUADS[k];if(q.P)return q.P;const B=[],rows=[];
  if(q.off)for(let i=0;i<q.a.length;i+=6)rows.push(q.a.slice(i,i+6));
  else{const L=q.a.slice().sort((a,b)=>AREAS[a][4]-AREAS[b][4]),per=L.length>6?3:L.length===6?3:L.length===5?3:2;while(L.length)rows.push(L.splice(0,Math.min(per,L.length-per===1?2:per)))}
  const RH=q.off?11:16,top=3;let y=top;
  if(q.food){q.food.forEach((k,i)=>{const x=8+i*19;B.push({a:-1,fd:k,x,y:y+1,w:12,h:6,dx:x+6,dy:y+6})});y+=RH}
  for(const r of rows){if(!q.off)r.sort((a,b)=>AREAS[a][3]-AREAS[b][3]);const ws=r.map(a=>q.off?8:clampW(PLANS_H[AREAS[a][0]].w/6)),free=q.w-10-ws.reduce((a,b)=>a+b,0),gap=free/(r.length);let x=3+gap/2;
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
function addGate(m,k,side,to,rect,sign){const[x,y,w,h]=rect,[tx,ty]=gateOf(to,OPP[side]);m.block(x,y,w,h,0);m.doors.push({x,y,w,h,to,tx,ty});if(sign)signpost(m,sign[0],sign[1],mapName(to)+({E:' >',W:'',N:'',S:''}[side]))}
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
  const nm=A[0].replace(/, (west|east)$/,(_,s)=>' '+s[0]).replace(/,.*| \(.*/,'').toUpperCase();label(g,nm.length>20?nm.slice(0,20).trim():nm,D,Y-(apt?20:36),'#fff',gk?'#46607e':'#6b4a2c');
  m.block(b.x,b.y,b.w,b.h);m.use('dorm','Knock on this door',b.dx,b.dy,1,1,{off:b.a,s:0});m.lights.push([D,B-14,38,1])}
