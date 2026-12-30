/* How a week of the movement works. Pure numbers, no screens, so it can be tested and so Jane can look ahead.
   People: M are in studies. A share their faith on their own (after three times out with somebody).
   L disciple others: they lead studies and train people. Nobody becomes an L until a semester after they began sharing.
   The yearly targets come from the vision plan: 10, 20, 35, 55, 75, then 95% of campus. */
const MOD={
  N:16240, WIN:.95, PLAN:[.10,.20,.35,.55,.75,.95], SEMESTER:14,   // decided: a semester before anybody trains others
  HOURS:{staff:90,student:72,jane:50,jane4:15,ian:40,andrew:40,intern:35}, INTERNS:6, PER_INTERN:26, // decided: team hours; Jane steps back in year 4. The rest are guesses
  STAFF:.215, STUDENT:.3,            // students reached per staff hour of sharing, and per trained student each week
  ALONG:1,                           // an outing with somebody reaches as many people as going alone
  INTEREST:.11, JOIN:[.27,.02],      // wants to keep talking; joins a study if you go back in 48 hours, or if you don't
  TRAIN:.065, TRAIN_CAP:.3, PEER:.029, // students trained per staff hour, most who can be ready in a week, trained by each leader each week
  READY:[.004,.029], LAPSE:[.006,.034], DRIFT:[.003,.03], // from no coaching to full coaching: ready sharers who begin to disciple others, sharers who stop, leaders who burn out
  FUND:[30,80,.1],                   // raising campus funds: dollars an hour at first, and the hours after which each one brings half as much, more with a bigger movement
  READYUP:[3,5,.1],                  // getting ready for a big event: weeks it takes, team hours a week, and how much better each week makes it
  VISIT:5,                           // team hours a week for the athletic team you give your time to, and for the chapter
  MEETS:3, MEET:8,                   // leaders you can meet with in a week, and the team hours each one after the first takes
  COACH:1, COACH_L:2.6,            // students cared for by a coaching hour, and by each leader
  STUDY:7, LEADS:.8, CHURN:.006, UNLED:.09,
  ACCESS:[1.1,.72,.85], OPEN:[1.35,1.35,1.3,1.25,1.2,1.15,1.1,1.1,1.05,1.05,1.05,1,.95,.75,1.15,1.15,1.1,1.05,1.05,1,1,.95,1.1,1.1,1.05,1.05,.9,.85],
  PUSH:[[.72,.85],[1,1],[1.32,1.25]], FOLLOW:[.1,.45,1], DOORS:[0,.3,1], STRESS:[13,20,26,27], SEASON:2.2,
  EVENT:700, NIGHT:{1:700,2:300,3:200}, EVENT_GAP:3, EVENT_PULL:.6, EVENT_MAX:220, WEEKLY:60, RAISE:10, GIVE:2, PER:.4, // dollars
  PART:.1, KEEP:.91, SENIORS:.11
};
const GROUP_N=[0,1,2].map(g=>AREAS.reduce((n,a)=>n+(a[1]===g?a[2]:0),0));
const Move={
  meets:y=>Array.isArray(y.cof)?y.cof:y.cof?[y.cof]:[], // saves from before kept one name
  people:y=>y.M+Move.A(y)+y.L, A:y=>y.co.reduce((n,c)=>n+c[1],0), ready:(y,at=y.wk)=>y.co.reduce((n,c)=>n+(at-c[0]>=MOD.SEMESTER?c[1]:0),0), total:y=>y.a.reduce((n,v)=>n+v,0),
  /* Take v people out of the sharers, oldest first if they have to be ready to disciple others. */
  take(y,v,ready){let left=v;for(const c of y.co){if(ready&&y.wk-c[0]<MOD.SEMESTER)continue;const q=Math.min(c[1],left);c[1]-=q;left-=q;if(left<=0)break}y.co=y.co.filter(c=>c[1]>.001);return v-left},
  add(y,v){if(v<=0)return;const c=y.co.find(c=>c[0]===y.wk);c?c[1]+=v:y.co.push([y.wk,v])},
  scale(y,f){for(const c of y.co)c[1]*=f;y.co=y.co.filter(c=>c[1]>.001)},
  hours(y,role){return MOD.HOURS[role]+(y.n>=4?MOD.HOURS.jane4:MOD.HOURS.jane)+MOD.HOURS.ian+MOD.HOURS.andrew+MOD.HOURS.intern*(y.interns||0)},
  spread(y,g,n){let got=0;for(let pass=0;pass<4&&n-got>.01;pass++){let t=0;AREAS.forEach((a,i)=>{if(a[1]===g)t+=a[2]-y.a[i]});if(t<=.01)break;const q=n-got;AREAS.forEach((a,i)=>{if(a[1]!==g)return;const v=Math.min(a[2]-y.a[i],q*(a[2]-y.a[i])/t);y.a[i]+=v;got+=v})}return got},
  clone:y=>({...y,a:y.a.slice(),co:y.co.map(c=>c.slice()),plan:{...y.plan},from:{...y.from},use:{...y.use},h:y.h.slice()}),
  /* One week. env: {role, cash, hands} where hands means the player is out walking campus and the team works without them.
     With lucky=false everything takes its average value, which is how Jane looks ahead. */
  week(y,env,lucky=true){
    const c=(v,a,b)=>Math.max(a,Math.min(b,v)),rn=(a,b)=>lucky?a+Math.random()*(b-a):(a+b)/2,t=y.t,out={msg:[]},[pushS,pushH]=MOD.PUSH[y.push],P=MOD;
    const A0=Move.A(y),n0=y.M+A0+y.L,tired=P.STRESS.includes(t),sum=Object.values(y.plan).reduce((a,b)=>a+b,0)||1,w=k=>(y.plan[k]||0)/sum;
    const all=Move.hours(y,env.role)-(env.hands?P.HOURS[env.role]:0),mine=env.hands?0:P.HOURS[env.role]/all;
    let hrs=all*pushH*(.12+.88*y.Es);const crash=y.crash>0;if(crash)hrs*=.5;hrs-=Math.min(hrs*.3,P.MEET*Math.max(0,Move.meets(y).length-1)+P.READYUP[1]*(y.prp||[]).length+(y.tv!=null?P.VISIT:0)+(y.gv!=null?P.VISIT:0));
    env.cash=Math.max(0,env.cash+hrs*.04*P.RAISE*4+P.GIVE*(y.alum||0)-P.WEEKLY-P.PER*n0);
    const nk=+y.ev||0,go0=nk&&env.cash>=P.NIGHT[nk],go=go0&&nk===1,fit=go0&&wbsNeed(y)[0]===NIGHTS[nk].k;y.ev=0;if(go0){env.cash-=P.NIGHT[nk];(y.nights=y.nights||[]).push(NIGHTS[nk].k);y.nights=y.nights.slice(-6);hrs-=Math.min(40,hrs*.2)*(nk>1?.5:1);y.lastEv=t;out.night=nk;out.fit=fit}
    // somebody has to lead the studies
    const need=n0/P.STUDY,led=y.L*P.LEADS,st=Math.min(Math.max(need-led,0),hrs*.25/2.5);hrs-=st*2.5;const cov=Math.min(1,(led+st)/Math.max(need,1e-6));
    // follow-up comes out of the week before anything else, for last week's conversations
    const F=P.FOLLOW[y.follow],want=(y.want||0),cap=y.L*1.5*y.Et+hrs*.3,fast=want<.01?F:F*Math.min(1,cap/want);hrs-=Math.min(hrs*.3,Math.max(0,want*F-y.L*1.5*y.Et));
    // hours for each job. Hours nobody can use flow on: coaching to training, training to sharing.
    const h={};for(const k of['share','train','coach','map','part','pray','fund'])h[k]=hrs*w(k);out.raised=P.FUND[0]*h.fund/(1+h.fund/(P.FUND[1]+n0*P.FUND[2]));env.cash+=out.raised;const good=k=>SEASON[t]?.[0]===k?P.SEASON:1;
    const care=Math.max(0,(A0+y.L)/P.COACH*1.1-y.L*P.COACH_L/P.COACH*y.Et);if(h.coach>care){h.train+=h.coach-care;h.coach=care}
    const canTrain=y.M*P.TRAIN_CAP*(good('train')>1?1.7:1);let useT=canTrain/(P.TRAIN*good('train'));if(h.train>useT){h.share+=h.train-useT;h.train=useT}
    // who hears this week
    const got=[0,0,0];AREAS.forEach((a,i)=>got[a[1]]+=y.a[i]);const left=GROUP_N.map((u,g)=>c(1-got[g]/u,0,1)),ex=1-.86*y.own,door=env.permit?P.DOORS[y.doors]:0;
    const op=P.OPEN[t]*(lucky?Math.exp(rn(-.1,.1)+rn(-.1,.1)):1)*(.3+.7*y.rep)*(y.open>0?1.35:1),W=GROUP_N.map((u,g)=>u*left[g]+1),tw=W[0]+W[1]+W[2];
    const rate=P.STAFF*(mine*(env.role==='student'?1.35:1)+(1-mine)*1),sh=A0+y.L*1.2;
    const src={staff:(h.share*good('share')+h.train*P.ALONG)*rate,students:sh*P.STUDENT*pushS*(.1+.9*y.Et)*(tired?.8:1)*(.85+.3*y.own)*rn(.88,1.12),events:go?Math.min(P.EVENT_MAX,n0*P.EVENT_PULL)*(fit?1.15:1):0,others:0};
    let tot=0;out.add={};for(const k in src){let v=0;W.forEach((q,g)=>v+=Move.spread(y,g,src[k]*q/tw*P.ACCESS[g]*left[g]**ex*(g?1:y.hall*(1+.3*door))*op));out.add[k]=v;tot+=v;y.from[k]=(y.from[k]||0)+v}
    // other ministries, at most a tenth of campus in a year. A few of you can't carry a partnership that size.
    y.trust=c(y.trust+h.part*good('part')*.0036*(1-y.trust)-.006,0,1);{const v=Math.min(Math.max(0,P.N*P.PART-y.part),P.N*P.PART/26*y.trust*1.15*Math.min(1,.15+n0/500));let q=0;W.forEach((x,g)=>q+=Move.spread(y,g,v*x/tw*left[g]**ex));y.part+=q;out.add.others=q;y.from.others=(y.from.others||0)+q;tot+=q}
    // the ones who wanted to keep talking last week
    const join=want*(.15+.85*cov)*(fast*P.JOIN[0]+(1-fast)*P.JOIN[1])+(y.wilks?.004*n0+.4:0);y.M+=join;const cold=want*(1-fast);
    y.want=tot*P.INTEREST*(y.open>0?1.6:1);y.rep=c(y.rep-.05*Math.min(1,cold/6)*(1-fast)+.02*(1-y.rep),.2,1);
    // training, then coaching
    const tr=Math.min(y.M*.45,h.train*P.TRAIN*good('train')+y.L*P.PEER*y.Et);y.M-=tr;Move.add(y,tr);
    const cc=Math.min(1,(h.coach*P.COACH*good('coach')+y.L*P.COACH_L*y.Et)/Math.max(A0+y.L,1e-6)),mix=(r)=>r[0]+(r[1]-r[0])*cc,ready=Move.ready(y),pr=Move.take(y,ready*mix(P.READY)*(y.Et>.5?1:.5)*Math.max(0,1-y.L/(.5*(A0+y.L)+1)),1);y.L+=pr;
    // people wear out and wander off
    const low=1-y.Et,ch=P.CHURN*(1+4*low)+P.UNLED*(1-cov),la=(P.LAPSE[1]-(P.LAPSE[1]-P.LAPSE[0])*cc)*(1+3*low),dr=(P.DRIFT[1]-(P.DRIFT[1]-P.DRIFT[0])*cc)*(1+4*low)*(crash?2:1);
    const lost=y.M*ch+Move.A(y)*la*.5+y.L*dr*.5;y.M=y.M*(1-ch)+Move.A(y)*la*.5;Move.scale(y,1-la);const dl=y.L*dr;y.L-=dl;Move.add(y,dl*.5);
    // a night away rests and keeps people; going in twos teaches them to share
    const f2=fit?1.5:1;if(nk===2&&go0){y.Et=Math.min(1,y.Et+.1*f2);y.Es=Math.min(1,y.Es+.04);y.M+=lost*.35*f2}else if(nk===3&&go0){const q=Math.min(y.M*.07*f2,30);y.M-=q;Move.add(y,q)}
    // energy. Going all out works for a week or two, and then it takes more than it gave.
    y.Es=c(y.Es+[.05*(1-y.Es)+.02,.05*(1-y.Es)-.004,-.075][y.push]-(go?.02:0),.05,1);y.Et=c(y.Et+[.05*(1-y.Et)+.012,.035*(1-y.Et)-.004,-.05][y.push]-(tired?.05:0)-.012*(1-cc),.05,1);
    if(y.crash>0)y.crash--;else if(y.Es<.34){y.crash=3;y.Et=c(y.Et-.12,.05,1);out.crash=1}
    if(!y.push&&y.L)y.L*=.997;
    // the map keeps people from having the same conversation with the same student twice
    y.own=c(y.own+h.map*good('map')*.0021*(1-y.own)*Math.min(1,.35+(A0+y.L)/150)-.012*y.own,0,1);
    y.open=Math.max(0,(y.open||0)-1);y.hall+=.05*(1-y.hall);
    // Prayer: something may happen. The player is never told which, when or why.
    const pp=.02+.42*(1-Math.exp(-h.pray*good('pray')/12)),hit=(k,z)=>{if(k===0){const q=y.open>0;y.open+=2+2*z;if(!q)out.msg.push("Something is different on campus. People keep starting the conversation before you do.")}
      else if(k===1){y.Et=Math.min(1,y.Et+.3*z);y.Es=Math.min(1,y.Es+.35*z);out.msg.push("Everybody came in worn out on Sunday and left lighter. Nobody can say why.")}
      else if(k===2){const q=(1.5+.1*n0)*z;y.M+=q;out.walk=q;if(q>=1)out.msg.push(`${Math.round(q)} ${Math.round(q)===1?'person':'people'} nobody had invited walked into studies this week.`)}
      else if(k===3){const q=Move.take(y,Move.ready(y)*Math.min(.4,.18*z),1);y.L+=q;if(q>.4)out.msg.push("Somebody you were not watching stood up and started discipling a freshman.")}};
    if(lucky){if(Math.random()<pp)hit(Math.random()*5|0,Math.min(3,.3-Math.log(1-Math.random())))}else{const e=pp/5;y.M+=(1.5+.1*n0)*e*1.25;y.Et=Math.min(1,y.Et+.3*e*1.2);y.Es=Math.min(1,y.Es+.35*e*1.2);const q=Move.take(y,Move.ready(y)*.2*e,1);y.L+=q;y.open=y.open>0?y.open:0;y.rep=Math.min(1,y.rep);y.M+=y.want*.02*pp*5}
    if(lucky){if(door&&Math.random()<.12*door*door){y.hall*=.6;out.msg.push("An RA asked your people to stop knocking on every door. The halls will be cooler for a while.")}
      if(Math.random()<.008*(1+(y.push===2?3:0)+2*(1-y.Es))){y.rep=Math.max(.3,y.rep-.12);out.msg.push("You broke a posting rule without knowing it, and the office was not amused.")}}
    for(const k in y.plan)y.use[k]=(y.use[k]||0)+w(k);y.use.fol=(y.use.fol||0)+F;y.use.push=(y.use.push||0)+y.push;y.h.push(Math.round(tot));y.t++;y.wk++;
    return Object.assign(out,{tot,join,tr,pr,lost,cold,cov,cc,fast,inter:y.want,led:y.L})},
  /* May to August: seniors leave, some of them join staff, most of the rest come back, and the count starts over. */
  summer(y){const L=y.L,k=MOD.KEEP*Math.min(1.06,y.keep||1),f=(1-MOD.SENIORS)*k,back={...y};back.alum=(y.alum||0)+(L+Move.A(y))*MOD.SENIORS;back.interns=Math.min(MOD.INTERNS,Math.floor(L/MOD.PER_INTERN));
    Object.assign(back,{n:y.n+1,t:0,wk:y.wk,M:y.M*f*.8,L:y.L*f,co:y.co.map(c=>[c[0],c[1]*f]),Es:Math.max(.85,Math.min(1,y.Es+.5)),Et:Math.max(.85,Math.min(1,y.Et+.5)),rep:y.rep+(1-y.rep)*.6,own:y.own*.7,trust:y.trust*.8,part:0,open:0,crash:0,want:0,hall:1,ev:0,lastEv:0,a:AREAS.map(()=>0),h:[],use:{},from:{staff:0,students:0,events:0,others:0},keep:1,start:0,jc:0});return Move.leaders(back)},
  /* The count starts over every August. The only ones already counted are the students who came back and disciple others: they know the gospel and share it. */
  leaders(y){y.lead0=Math.round(y.L);[.35,.18,.47].forEach((q,g)=>Move.spread(y,g,y.lead0*q));return y}
};
