'use strict';
/* The residence halls drawn from their floor plans, the quads they stand in,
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
  if(f===1){const[x,,y]=p.x;R(g,"#8e1a2b",x*T,(y-1)*T+2,32,12);R(g,"#e4b84a",x*T,(y-1)*T+2,32,1);const q=quadOf(HA[h]),b=WD.door(HA[h]);m.doors.push({x,y:y-1,w:2,h:1,to:q,tx:b.x,ty:b.y+1})}
  m.lights.push([ex*T+16,(ey+3)*T,100]);for(const[x,y]of p.o)m.lights.push([(x+2)*T,(y+1)*T,80]);
  let k=0;for(let y=2;y<H;y++)for(let x=2;x<W;x++)if(fl(x,y)&&(x*7+y*11)%53===0&&k++<26)m.lights.push([x*T,y*T,50]);
  return m}
const hallSpawn=(h,f)=>{const p=PLANS_H[HN[h]];return[p.e[0],p.e[1]+1]},hallFront=h=>{const p=PLANS_H[HN[h]];return[p.x[0],p.x[2]-2]};

/* ---------- quads and streets ---------- */
const Z=(...n)=>n.map(x=>areaOf(x)),HOUSE_ROW=g=>AREAS.map((a,i)=>i).filter(i=>AREAS[i][1]===g&&!/commuters/.test(AREAS[i][0])&&!suiteHall(i));
const NEAR=(...n)=>n.map(x=>areaOf(x));
const QUADS={
  qA:{n:'Academic Quad',a:Z('Ogden Hall','Elliott Hall','Stoddard Hall','Bishop Hall'),sub:'The oldest part of campus. Elliott and Stoddard were here before anything else.'},
  qN:{n:'North Quad',a:Z('Flower Hall','Hahne Hall','Brandon Hall','Hepburn Hall','McFarland Hall','Withrow Hall','Marcum Hall')},
  qC:{n:'Central Quad',a:Z('Richard Hall','Scott Hall','Hamilton Hall','Minnich Hall','MacCracken Hall','Maplestreet Station'),v:'goggin'},
  qS:{n:'South Quad',a:Z('Porter Hall','Dodds Hall','Tappan Hall','Anderson Hall','Morris Hall','Stanton Hall','Emerson Hall','Etheridge Hall')},
  qH:{n:'Heritage Commons',a:Z('Tallawanda Hall','Fisher Hall','Reid Hall','Blanchard House','Logan Lodge','Pines Lodge'),v:'rec'},
  qE:{n:'East Quad',a:Z('Symmes Hall','Collins Hall','Dennison Hall','McBride Hall','Dorsey Hall')},
  qW:{n:'Western Campus',a:Z('Young Hall','Havighurst Hall','McKee Hall','Hodge Hall','Clawson Hall','Hillcrest Hall','Peabody Hall')},
  qG:{n:'Fraternity houses',a:HOUSE_ROW(1),off:1,sub:'Most of the fraternities stand here, west of Tallawanda Road and north of High Street. A few more are on South Campus Avenue.'},
  qM:{n:'Uptown',off:1,food:['taco','kof','slice'],sub:'Shops and restaurants on High Street, and the first blocks of South Main and South College.',
    row:[NEAR('Uptown apartments, west of Main','Uptown apartments, west of Main','Uptown apartments, east of Main','Uptown apartments, east of Main'),NEAR('South College Avenue near Walnut','South College Avenue near Collins','South Main Street near Walnut','South Main Street near Collins')]},
  qT:{n:'South Main and South College',off:1,sub:'More juniors and seniors live on these streets than anywhere else off campus. South Campus Avenue runs along the edge of campus.',
    row:['Spring','Rose'].map(c=>NEAR(...['College Avenue','Main Street','Campus Avenue'].flatMap(q=>[`South ${q} near ${c}`,`South ${q} near ${c}`]))).concat([NEAR('South College Avenue near Chestnut','South College Avenue near Chestnut','South College Avenue near Chestnut','South Main Street near Chestnut','South Main Street near Chestnut','South Main Street near Chestnut')])},
  qP:{n:'West side apartments',off:1,sub:'Apartment complexes west and north of uptown, and the streets around them.',
    row:[NEAR('North of Sycamore','Hawks Landing','College Corner Pike apartments','Talawanda Grove'),NEAR('Miami Preserve','Sycamore Street, west','Sycamore Street, east','Withrow Street'),NEAR('The Commons','Oxford West','Church Street')]},
  qL:{n:'South apartments',off:1,sub:'The Verge stands on Chestnut Street. Level 27 and The Annex are farther out on the highway, so their front doors are here.',row:[NEAR('The Annex, west buildings','The Annex, east buildings','The Verge'),NEAR('Level 27, north buildings','Level 27, south buildings')]}};
for(const k in QUADS)if(QUADS[k].row)QUADS[k].a=[...new Set(QUADS[k].row.flat())];
const QK=Object.keys(QUADS),quadOf=a=>QK.find(k=>QUADS[k].a.includes(a))||'out',mapName=k=>k==='out'?'Armstrong':k==='field'?'Cook Field':k==='asc'?'Armstrong':k==='ath'?'Athletic fields':QUADS[k].n;
/* Signs and the bus stop, on every part of campus. */
function signpost(m,x,y,t){const g=m.g,X=x*T,Y=y*T;R(g,'#5a3422',X+6,Y-8,3,24);R(g,'rgba(30,30,10,.25)',X+3,Y+14,10,3);g.font='bold 8px monospace';const w=t.length*5+8;label(g,t.toUpperCase(),Math.max(w/2+3,Math.min(m.w*T-w/2-3,X+8)),Y-14,'#fff','#3c5a48');m.block(x,y)}
function busStop(m,x,y){const g=m.g,X=x*T,Y=y*T;R(g,'rgba(30,30,10,.25)',X,Y+14,34,4);R(g,'#2b1a24',X,Y-14,34,30);R(g,'#9fc3d8',X+2,Y-10,30,18);R(g,'#d4e6ef',X+3,Y-9,6,14);R(g,'#8e1a2b',X-1,Y-17,36,5);R(g,'#7a5235',X+4,Y+7,26,4);label(g,'BUS',X+17,Y-24,'#fff','#8e1a2b');m.block(x,y,2,1);m.use('bus','Take the campus bus',x,y,2,1)}
