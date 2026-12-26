/* All the sound in the game. Nothing is recorded: every sound is made here with Web Audio.
   makeSound(ctx) builds one engine. update(st,t) is called about ten times a second with what is going on (see scene() in game.js)
   and schedules what should be heard from time t on, so the same code can also be rendered offline for testing. */
const midi=n=>440*2**((n-69)/12);
/* ---------- music ----------
   Eight steps to a bar. Digits are scale notes counted up from the key (8 is the octave), . rests, - holds. Chords are scale notes too.
   All of these tunes were written for this game. */
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10];
const TUNES={
  day:{key:62,sc:MAJ,bpm:88,lead:'pluck',comp:'pick',ch:['135','462','513','462','135','624','462','572'],
    mel:['5...3.5.','6-..5...','3...2.1.','2-------','5...3.5.','8-..6...','5.3.2.3.','1-------','6...8.6.','5-..3...','6.5.3.2.','5-------','8...6.5.','3-..5...','2.3.2.1.','1-------']},
  inside:{key:65,sc:MAJ,bpm:96,lead:'keys',comp:'bounce',ch:['1357','6135','2461','5724','3572','6135','2461','5724'],
    mel:['..3.5..3','6-..5...','..4.6..4','5---....','..5.7..5','8-..6...','.6.5.4.2','3---....','..3.5..8','7-..6...','..6.4..2','5---....','........','..8.6.5.','4.5.4.2.','1-------']},
  dorm:{key:60,sc:MAJ,bpm:76,lead:'keys',comp:'pad',ch:['135','357','462','513'],
    mel:['3---5---','7---5---','6---4---','5-------','3---2---','3---5---','4---6-5-','2-------']},
  evening:{key:57,sc:MAJ,bpm:66,lead:'keys',comp:'slow',ch:['1352','6135','4613','5146','1352','3572','4613','5724'],
    mel:['5-----3-','2-----1-','6-----5-','5-------','8-----7-','5-----3-','4---3-2-','2-------','5-----3-','8-----6-','6---5-3-','5-------','3---5---','7---5---','6-5-3-2-','1-------']},
  night:{key:55,sc:MAJ,bpm:54,lead:'bell',comp:'pad',ch:['135','462','613','462'],mel:['5-------','....3---','2-------','........','6-------','....5---','3-------','........']},
  fair:{key:67,sc:MAJ,bpm:112,lead:'pluck',comp:'bounce',beat:1,ch:['135','135','462','572','135','624','462','572'],
    mel:['5.5.6.5.','3...5...','6.6.8.6.','5-------','5.5.6.8.','8...6...','6.5.4.2.','1-..5...','8.8.7.6.','5...3...','4.4.6.4.','2-------','3.5.8.5.','6...8...','6.5.4.2.','1-------']},
  plan:{key:60,sc:MAJ,bpm:80,lead:'pluck',comp:'pick',ch:['613','462','135','572','613','462','513','572'],
    mel:['3---5---','6---4---','5-------','2---....','3---5---','8---6---','5---3---','2-------','6---8---','6---5---','3---5---','2---....','6-5-3---','4-3-2---','3---2---','1-------']},
  winter:{key:57,sc:MIN,bpm:68,lead:'bell',comp:'slow',ch:['135','613','357','724','135','462','613','572'],
    mel:['5---3---','8-------','7---5---','4-------','5---3---','6---4---','3---1---','2-------','8---7---','6---5---','7---5---','4---2---','3---5---','6---8---','5---3---','1-------']},
  title:{key:62,sc:MAJ,bpm:72,lead:'keys',comp:'slow',ch:['135','462','624','572'],mel:['5---3-5-','6---5---','8---6-5-','5-------','3---5-3-','6---4---','2---3-2-','1-------']}
};
function makeSound(ac,vol={m:.6,s:.8}){
  const sr=ac.sampleRate,R=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0],P=p=>Math.random()<p;
  const gain=(v,to)=>{const g=ac.createGain();g.gain.value=v;if(to)g.connect(to);return g},filt=(type,f,q,to)=>{const n=ac.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.connect(to);return n};
  const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(ac.destination);
  const out=gain(1,comp),mus=gain(vol.m,out),fx=gain(vol.s,out),ambV=gain(vol.s,out),far=filt('lowpass',9000,.3,ambV),amb=gain(1,far);
  // a small room and a big one
  const room=(len,dec)=>{const b=ac.createBuffer(2,sr*len|0,sr);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){l+=(Math.random()*2-1-l)*.45;d[i]=l*(1-i/d.length)**dec}}const v=ac.createConvolver();v.buffer=b;return v};
  const small=room(.5,3),big=room(2.6,2.4),wetS=gain(.0,out),wetB=gain(.25,out);small.connect(wetS);big.connect(wetB);const sendS=gain(.5,small),sendF=gain(.12,big),sendM=gain(.35,big);fx.connect(sendS);fx.connect(sendF);mus.connect(sendM);
  // noise, and a room full of people who never quite say a word
  const nb=ac.createBuffer(1,sr*3,sr);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const babble=(()=>{const r=11025,len=11*r,b=ac.createBuffer(2,len,r),V=[[700,1150],[400,1900],[320,2300],[500,900],[600,1700],[350,800]];
    for(let v=0;v<13;v++){const d=b.getChannelData(v%2),e=b.getChannelData(1-v%2),p0=v%2?R(170,250):R(95,140),lv=R(.4,1),pan=R(.1,.7);let i=R(0,r)|0,ph=0,a1=0,a2=0,b1=0,b2=0;
      while(i<len){if(P(.13)){i+=R(.5,2.2)*r|0;continue}const n=R(.09,.22)*r|0,[f1,f2]=any(V),pi=p0*R(.88,1.2),k1=2*Math.cos(2*Math.PI*f1/r)*.965,k2=2*Math.cos(2*Math.PI*f2/r)*.95;
        for(let j=0;j<n&&i<len;j++,i++){ph+=pi*(1-.12*j/n)/r;if(ph>1)ph--;const x=(ph*2-1)*Math.sin(Math.PI*j/n)*.06+(Math.random()-.5)*.004;const y=x+k1*a1-.931*a2;a2=a1;a1=y;const z=x+k2*b1-.9*b2;b2=b1;b1=z;const s=(y+z*.6)*lv*Math.min(1,i/900,(len-i)/900);d[i]+=s*.16;e[i]+=s*.16*pan}}}
    return b})();
  const loop=(buf,to,rate=1)=>{const s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.playbackRate.value=rate;s.connect(to);s.start(0,Math.random()*2);return s};
  const lfo=(p,f,a)=>{const o=ac.createOscillator();o.frequency.value=f;const g=gain(a,p);o.connect(g);o.start()};
  // ---------- beds: always running, faded up and down
  // TRIM makes every bed equally loud at 1 (about -20 LUFS), so the mix numbers in update() can be compared
  const TRIM={wind:.6,leaves:.32,people:.57,peopleFar:.46,air:.81,fire:1.5,crickets:5.8,bass:.43};const beds={},bed=(k,mk)=>{const g=gain(0,amb);mk(gain(TRIM[k],g));beds[k]={g,v:0}};
  bed('wind',g=>{const w=gain(.6,g),f=filt('lowpass',380,.6,w);loop(nb,f,.6);lfo(w.gain,.07,.35);lfo(w.gain,.17,.2);lfo(f.frequency,.05,160)});
  bed('leaves',g=>{const w=gain(.35,g);loop(nb,filt('bandpass',4200,.5,w),.9);lfo(w.gain,.09,.25);lfo(w.gain,.23,.12)});
  bed('people',g=>loop(babble,filt('lowpass',2600,.3,g)));
  bed('peopleFar',g=>loop(babble,filt('lowpass',620,.4,g),.93));
  bed('air',g=>{loop(nb,filt('lowpass',170,.5,gain(1,g)),.5);const o=ac.createOscillator();o.frequency.value=119;o.connect(gain(.012,g));o.start()});
  bed('fire',g=>{const w=gain(.5,g);loop(nb,filt('lowpass',240,.5,w),.7);lfo(w.gain,3.1,.14);lfo(w.gain,.6,.12)});
  bed('crickets',g=>{for(const[f,r,p]of[[4150,17,-.6],[4520,13.4,.5],[3890,15.2,.1]]){const o=ac.createOscillator();o.frequency.value=f;const a=gain(0),pn=ac.createStereoPanner();pn.pan.value=p;const m=ac.createOscillator();m.type='square';m.frequency.value=r;m.connect(gain(.5,a.gain));m.start();const sl=gain(0);const s2=ac.createOscillator();s2.frequency.value=r/21;s2.connect(gain(.6,sl.gain));s2.start();o.connect(a).connect(sl).connect(pn).connect(gain(.05,g));o.start()}});
  bed('bass',g=>{const n=sr*60/104*4|0,b=ac.createBuffer(1,n,sr),d=b.getChannelData(0),q=n/8;[[0,46],[1.5,46],[3,55],[4,46],[5.5,41],[7,41]].forEach(([s,f])=>{for(let i=0;i<q*1.2;i++){const j=(s*q|0)+i;if(j<n)d[j]+=Math.sin(i/sr*2*Math.PI*f)*Math.exp(-i/sr*6)*.8}});for(let k=0;k<4;k++)for(let i=0;i<sr*.12;i++)d[(k*2*q|0)+i]+=Math.sin(2*Math.PI*(60*i/sr+6*(1-Math.exp(-i/sr*40))/6))*Math.exp(-i/sr*26)*.9;loop(b,filt('lowpass',190,.8,g))});
  // ---------- one-time sounds
  const env=(g,t,v,a,d)=>{g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
  const to=(bus,pan=0)=>{if(!pan)return bus;const p=ac.createStereoPanner();p.pan.value=pan;p.connect(bus);return p};
  const tone=(bus,t,f,v,d,{type='sine',a=.004,f2,pan,lp}={})=>{const o=ac.createOscillator(),g=gain(0,to(bus,pan));o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.9);env(g,t,v,a,d);o.connect(lp?filt('lowpass',lp,.5,g):g);o.start(t);o.stop(t+a+d+.02)};
  const hiss=(bus,t,f,q,v,d,{type='bandpass',a=.002,f2,pan}={})=>{v*=2*Math.min(6,Math.sqrt(12000*q/f));const s=ac.createBufferSource();s.buffer=nb;const g=gain(0,to(bus,pan)),b=filt(type,f,q,g);b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,v,a,d);s.connect(b);s.start(t,Math.random()*2);s.stop(t+a+d+.02)};
  const INST={
    pluck:(b,t,f,v,d)=>{tone(b,t,f,v*.55,Math.min(1.5,.5+d),{type:'triangle',lp:2400});tone(b,t,f*2,v*.14,.25);hiss(b,t,f*3,2,v*.03,.02)},
    keys:(b,t,f,v,d)=>{tone(b,t,f,v*.5,.7+d,{a:.008});tone(b,t,f*2,v*.1,.5+d*.4,{a:.006});tone(b,t,f*4.01,v*.035,.16)},
    bell:(b,t,f,v)=>{tone(b,t,f*2,v*.3,2.2);tone(b,t,f*5.4,v*.07,.7);tone(b,t,f*2.005,v*.14,1.8)},
    pad:(b,t,f,v,d)=>{for(const k of[.997,1.003])tone(b,t,f*k,v*.16,d*1.15,{type:'triangle',a:Math.min(.9,d*.35),lp:900})},
    bass:(b,t,f,v,d)=>{tone(b,t,f,v*.55,.25+d*.8,{a:.012});tone(b,t,f*2,v*.1,.2)}};
  const seq=(ns,gap,v,ins='keys',t0=ac.currentTime,bus=fx)=>ns.forEach((n,i)=>INST[ins](bus,t0+i*gap,midi(n),v,.3));
  const clap=(t,n,v)=>{for(let i=0;i<n;i++){const s=t+Math.abs(R(-1,1)+R(-1,1))*n/38;hiss(fx,s,R(900,2000),1.4,v*R(.3,1),R(.03,.07),{pan:R(-.8,.8)})}};
  const FX={
    click:t=>{tone(fx,t,520,.11,.05,{type:'triangle'});hiss(fx,t,3000,1,.02,.012)},
    page:t=>{hiss(fx,t,1800,.7,.045,.14,{a:.04,f2:3800});hiss(fx,t+.09,2600,.8,.03,.09,{a:.02,f2:1500})},
    door:t=>{hiss(fx,t,900,3,.01,.16,{a:.05,f2:520});tone(fx,t+.2,95,.22,.14,{f2:58});hiss(fx,t+.2,500,1,.02,.06);hiss(fx,t+.215,2400,3,.012,.03)},
    bigdoor:t=>{hiss(fx,t,300,2,.018,.35,{a:.12,f2:210});tone(fx,t+.42,70,.3,.25,{f2:46});hiss(fx,t+.42,340,1,.025,.12)},
    knock:t=>{for(const o of[0,.17,.34]){tone(fx,t+o,185*R(.97,1.03),.28,.07,{f2:120});hiss(fx,t+o,900,2,.03,.03)}},
    elevator:t=>{INST.bell(fx,t,midi(79),.4);INST.bell(fx,t+.32,midi(75),.35);hiss(fx,t+.7,420,1,.008,.7,{a:.2,f2:700});tone(fx,t+.6,62,.09,1.2,{a:.3})},
    coins:t=>{for(let i=0;i<4;i++)tone(fx,t+i*.055+R(0,.02),R(2600,4200),.045,.12)},
    pencil:t=>{for(let i=0;i<5;i++)hiss(fx,t+i*.085,R(3200,4800),1.4,.045,.05,{a:.02})},
    coffee:t=>{hiss(fx,t,900,3,.012,1.1,{a:.2,f2:2100});for(const o of[1.35,1.5])tone(fx,t+o,R(2100,2900),.06,.22)},
    step:(t,surf,n)=>{const p=n%2?.09:-.09,k=R(.85,1.15);if(surf==='brick'){hiss(fx,t,1500*k,1.3,.13,.035,{pan:p});tone(fx,t,130*k,.1,.05,{pan:p})}else if(surf==='grass'){hiss(fx,t,2600*k,.7,.028,.07,{a:.02,pan:p});hiss(fx,t+.02,650*k,.8,.045,.06,{a:.012,pan:p})}else if(surf==='wood'){tone(fx,t,165*k,.12,.06,{f2:95,pan:p});hiss(fx,t,800*k,1.5,.05,.03,{pan:p})}else if(surf==='carpet'){hiss(fx,t,330*k,.8,.07,.05,{a:.008,pan:p});tone(fx,t,110*k,.07,.05,{pan:p})}else{hiss(fx,t,2300*k,1.8,.1,.022,{pan:p});tone(fx,t,240*k,.09,.035,{pan:p})}},
    good:t=>{seq([76,81],.09,.16,'bell',t)},bad:t=>{seq([57,53],.14,.22,'keys',t)},
    warm:t=>seq([69,73],.08,.2,'keys',t),cold:t=>seq([58,57],.1,.18,'keys',t),
    part:(t,n)=>seq([[62,69,74],[62,65,69],[62,69,78],[62,69,74,81]][n]||[62,69],.13,.26,'pluck',t),
    yes:t=>{seq([62,66,69,74,78,81,86],.13,.26,'pluck',t);seq([86,90,93],.2,.16,'bell',t+.9);for(const n of[50,57,62,66])INST.pad(fx,t+.2,midi(n),.4,3.4)},
    heard:t=>{seq([62,69,74,78],.14,.22,'pluck',t);for(const n of[50,57,66])INST.pad(fx,t,midi(n),.26,2)},
    sleep:t=>{seq([81,78,74,69,66,62],.34,.2,'bell',t);for(const n of[50,57,62])INST.pad(fx,t,midi(n),.3,3.4)},
    week:t=>seq([67,71,74,79],.13,.24,'pluck',t),
    pray:t=>{for(const[n,o]of[[50,0],[57,.1],[62,.3],[66,.6],[69,.9]])INST.pad(fx,t+o,midi(n),.42,4.2);seq([78,81],.9,.1,'bell',t+1.4)},
    clap:t=>clap(t,46,.09),
    laugh:t=>{const f=R(210,330);for(let i=0;i<5;i++)tone(fx,t+i*.13,f*(1.1-i*.05),.11,.08,{type:'triangle',a:.02,lp:1200,pan:.3})},
    ball:t=>{tone(fx,t,150,.25,.12,{f2:70});hiss(fx,t,700,1,.03,.05)},
    whistle:t=>{for(const o of[0,.24])for(const f of[2350,2440])tone(fx,t+o,f,.05,o?.4:.14,{a:.01})},
    strum:(t,ns,v=.2)=>ns.forEach((n,i)=>INST.pluck(fx,t+i*.022,midi(n),v,.8)),
    song:t=>{[[50,57,62,66],[55,59,62,67],[52,59,64,67],[57,61,64,69]].forEach((c,i)=>{for(const o of[0,.72,1.08])FX.strum(t+i*1.44+o,c,o?.12:.18)});for(const k of[0,1,2,3,4,5,6,7])clap(t+k*.72+.36,5,.05)},
    sprinkle:t=>{for(let i=0;i<9;i++)INST.bell(fx,t+i*.11,midi(74+[0,4,7,12,7,4,9,12,16][i]),.13)},
    logs:t=>{for(let i=0;i<14;i++)hiss(fx,t+R(0,1.8),R(1200,4200),3,R(.03,.13),R(.008,.03),{pan:R(-.4,.4)})}
  };
  // What an evening sounds like when you join it.
  const EVENT={connect:['song','clap'],pr:['pray'],dial:['laugh','clap'],field:['whistle','ball','laugh','clap'],fair:['laugh','sprinkle'],cafe:['coffee','laugh'],dinner:['door','laugh'],fire:['logs','laugh']};
  // Voices: soft made-up syllables. The words stay on screen.
  let talkEnd=0;
  function voice(id,text,cue,t=ac.currentTime){if(t<talkEnd)t=Math.min(talkEnd,t+.15);const J=id==='jane',M=id==='ian',A=id==='andrew',r=((id*2654435761>>>0)%1000)/1000,base=J?205:M?98:A?122:(id%2?165+r*85:98+r*52);
    const k=cue==='rush'?.72:cue==='share'?1.25:J?1.35:1,n=Math.max(2,Math.min(J?9:11,text.length/9|0)),V=[[720,1200],[430,1950],[320,2250],[520,950],[380,850],[620,1700]],v=cue==='share'?.75:cue==='wary'?.7:.85;
    for(let i=0;i<n;i++){const d=(.085+Math.random()*.05)*k,e=i/(n-1),q=cue==='ask'||cue==='story'?1+.28*Math.max(0,e-.6)/.4:1.06-.16*e,f=base*q*R(.93,1.08),[a,b]=any(V),o=ac.createOscillator(),g=gain(0,to(fx,.12)),o2=gain(1);o.type='sawtooth';o.frequency.setValueAtTime(f*(J?1.09:1.02),t);o.frequency.linearRampToValueAtTime(f*(J?.92:.98),t+d);env(g,t,v,.018,d);o.connect(o2);o2.connect(filt('bandpass',a,5,g));const h=gain(.5,g);o2.connect(filt('bandpass',b,8,h));o.start(t);o.stop(t+d+.05);t+=d*1.05+(P(.16)?.1*k:0)}
    talkEnd=t}
  // The bell tower. A short tune on the hour, and one deep note under it.
  function bells(h,t){const v=.5,b=(f,s,q)=>{for(const[m,a,d]of[[.5,.5,5],[1,1,4],[1.19,.45,3],[1.5,.3,2.4],[2,.5,2],[2.74,.18,1.1]])tone(amb,s,f*m,.05*a*q,d,{a:.006,pan:-.25})};[[74,71,67,69],[67,71,69,62],[71,67,69,74]][h%3].forEach((n,i)=>b(midi(n),t+i*.85,v));b(midi(55),t+4,v*1.5)}
  // ---------- small things that happen now and then
  const BIRD=[t=>{const f=R(3000,3900),p=R(-.8,.8);for(let i=0;i<(R(2,5)|0);i++)tone(amb,t+i*.17,f,.035,.1,{f2:f*.72,a:.012,pan:p})},t=>{const f=R(2300,2800),p=R(-.8,.8);[1,1.26,1.12,1.5].forEach((m,i)=>tone(amb,t+i*.14,f*m,.028,.11,{f2:f*m*1.07,a:.015,pan:p}))},t=>{const p=R(-.8,.8),f=R(3700,4500);for(let i=0;i<9;i++)tone(amb,t+i*.062,f*(1+(i%2)*.09),.02,.05,{a:.008,pan:p})},t=>{const p=R(-.7,.7);tone(amb,t,1950,.035,.34,{f2:1880,a:.04,pan:p});tone(amb,t+.42,1560,.035,.5,{f2:1500,a:.04,pan:p})}];
  const OWL=t=>{for(const[o,d]of[[0,.2],[.42,.12],[.62,.55]])tone(amb,t+o,385,.04,d,{f2:350,a:.05,pan:.6})},GEESE=t=>{for(let i=0;i<9;i++){const o=i*.31+R(0,.15);hiss(amb,t+o,R(780,980),9,.016*Math.sin(Math.PI*(i+1)/10),.13,{a:.03,f2:700,pan:-.8+i*.18})}},CAR=t=>{const p=ac.createStereoPanner(),s=P(.5)?1:-1;p.pan.setValueAtTime(-s*.9,t);p.pan.linearRampToValueAtTime(s*.9,t+5);p.connect(amb);const b=ac.createBufferSource();b.buffer=nb;b.loop=true;const g=gain(0,p);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+2.4);g.gain.linearRampToValueAtTime(.0001,t+5);b.connect(filt('lowpass',520,.6,g));b.start(t);b.stop(t+5.1)};
  const BIKE=t=>{for(let i=0;i<14;i++)hiss(amb,t+i*.07,3900,7,.03*Math.sin(Math.PI*i/14),.012,{pan:-.9+i*.13})},DISH=t=>{for(let i=0;i<(R(1,4)|0);i++)tone(amb,t+i*R(.06,.15),R(2300,4300),.022,.14,{pan:R(-.5,.1)})},STEAM=t=>hiss(amb,t,3600,.7,.007,1.4,{a:.3,f2:5200}),CRACK=t=>{for(let i=0;i<(R(1,5)|0);i++)hiss(amb,t+R(0,.3),R(1100,4200),3,R(.02,.09),R(.006,.03))},LAUGH=t=>{const f=R(190,340),p=R(-.8,.8);for(let i=0;i<(R(3,6)|0);i++)tone(amb,t+i*.13,f*(1.12-i*.05),.06,.08,{type:'triangle',a:.02,lp:1100,pan:p})},SLAM=t=>{tone(amb,t,82,.13,.2,{f2:52,pan:R(-.7,.7)});hiss(amb,t,260,1,.012,.12)},KEYS=t=>{for(let i=0;i<6;i++)tone(amb,t+i*.05+R(0,.03),R(3400,5600),.012,.06,{pan:.5})},CHEER=t=>{const s=ac.createBufferSource();s.buffer=babble;s.playbackRate.value=1.35;const g=gain(0,amb);env(g,t,.7,.4,1.4);s.connect(filt('bandpass',1300,.6,g));s.start(t,Math.random()*8);s.stop(t+2)},KICK=t=>{tone(amb,t,140,.13,.1,{f2:72,pan:R(-.6,.6)});hiss(amb,t,620,1,.02,.05)},WHIS=t=>{for(const f of[2350,2440])tone(amb,t,f,.016,.3,{a:.01,pan:-.5})},COUGH=t=>{for(const o of[0,.24])hiss(amb,t+o,520,1.4,.012,.1,{a:.01,pan:.5})},PAPER=t=>hiss(amb,t,2900,.7,.006,.3,{a:.1,f2:4200,pan:-.4}),VEND=t=>{tone(amb,t,58,.05,1.6,{a:.4,pan:-.6})};
  const next={};const now_=(k,t,mean,f)=>{if(next[k]==null||next[k]<t-5)next[k]=t+R(0,mean);if(t>=next[k]){f(t+.02);next[k]=t+mean*R(.35,1.7)}};
  // ---------- the music player: play a tune twice, then leave room for the place itself
  let cur=null,bus=null,at=0,step=0,loops=0,hush=0;
  function music(want,st,t){
    if(want!==cur){if(bus){bus.gain.cancelScheduledValues(t);bus.gain.setTargetAtTime(0,t,.5);const b=bus;st.off||setTimeout(()=>b.disconnect(),6000)}cur=want;bus=null;step=0;loops=0;hush=t+(want==='talk'?.3:1.4)}
    if(!cur||t<hush)return;if(!bus){bus=gain(1,mus);at=t+.05;step=0}if(at<t-.4)at=t+.05;
    if(cur==='talk')return talkMusic(st,t);
    const T=TUNES[cur],e=30/T.bpm,note=(d,o=0)=>T.key+o+T.sc[(d-1)%7]+12*((d-1)/7|0);
    while(at<t+.35){const bar=step/8|0,s=step%8,c=[...T.ch[bar%T.ch.length]].map(Number),lay=loops*T.mel.length+bar,j=R(0,.012),swing=cur==='inside'&&s%2?e*.22:0;let m=T.mel[bar][s];
      if(m>'0'&&m<='9'){let h=1;while(s+h<8&&T.mel[bar][s+h]==='-')h++;INST[T.lead](bus,at+swing+j,midi(note(+m,T.lead==='bell'?0:T.lead==='pluck'?12:12)),.2*R(.8,1.05),h*e)}
      const cn=i=>{let n=note(c[i%c.length]);while(n>T.key+9)n-=12;return n};
      if(T.comp==='pick'){INST.pluck(bus,at+j,midi(cn([0,1,2,1,0,2,1,2][s])),lay?.095:.06,e);if(s===0||s===5)INST.bass(bus,at,midi(cn(0)-12),.16,e*2)}
      else if(T.comp==='bounce'){if(s%4===0)INST.bass(bus,at,midi(cn(s?2:0)-12),.17,e);if(s===2||s===6||s===7&&bar%2)c.forEach((_,i)=>INST.keys(bus,at+swing+j,midi(cn(i)),.055,e*.6))}
      else if(T.comp==='slow'){if(s===0){INST.bass(bus,at,midi(cn(0)-12),.15,e*6);c.forEach((_,i)=>INST.keys(bus,at+i*.05,midi(cn(i)),.075,e*5))}if(s===4&&c.length>2)INST.keys(bus,at+j,midi(cn(2)+12),.05,e*3)}
      else if(s===0){c.forEach((_,i)=>INST.pad(bus,at,midi(cn(i)),.2,e*8));INST.bass(bus,at,midi(cn(0)-12),.1,e*6)}
      if(T.beat){hiss(bus,at,6500,1,s%2?.006:.011,.03);if(s===2||s===6)for(let i=0;i<4;i++)hiss(bus,at+R(0,.02),R(1100,1700),1.5,.012,.05,{pan:R(-.6,.6)});if(s===0||s===4)tone(bus,at,95,.13,.12,{f2:50})}
      at+=e;if(++step>=T.mel.length*8){step=0;if(++loops>1){loops=0;hush=at+R(16,34);bus=null;cur=want;return}}}}
  // Step aside when something else is making music.
  function duck(sec){const t=ac.currentTime;if(bus)bus.gain.setTargetAtTime(0,t,.25);bus=null;step=0;loops=0;hush=t+sec}
  // In a conversation the music is almost nothing. It fills in as they trust you and as they hear more.
  function talkMusic(st,t){const k=st.talk||{tr:0,part:0};while(at<t+.35){const i=step++%4,c=[[50,57,62,66],[55,59,62,69],[47,54,62,66],[57,61,64,69]][i];INST.pad(bus,at,midi(c[0]),.26,3.4);INST.pad(bus,at,midi(c[1]),.2,3.4);if(k.tr>1)INST.pad(bus,at,midi(c[2]),.2,3.4);if(k.tr>3)INST.pad(bus,at,midi(c[3]),.18,3.4);
      for(let n=0;n<1+k.part;n++)if(P(.75))INST.keys(bus,at+.4+n*.62+R(0,.05),midi(c[(n*2+i)%4]+12),.075,1);at+=3.1}}
  // ---------- what is heard where
  const set=(k,v,t)=>{const b=beds[k];if(Math.abs(b.v-v)>.004){b.v=v;b.g.gain.setTargetAtTime(v,t,.7)}};
  let lastH=null,stepAt=0,stepN=0,lastPlace='';
  function update(st,t){
    const B={wind:0,leaves:0,people:0,peopleFar:0,air:0,fire:0,crickets:0,bass:0},h=st.h,open=st.place==='out'||st.place==='field',night=h>=20||h<6,day=h>=7&&h<18.6,crowd=st.crowd||0,q=st.mode==='talk'?.5:st.mode==='panel'?.7:1;
    if(open||st.place==='title'){B.wind=.17+(st.wk>5?.06:0);B.leaves=.07+Math.max(0,st.wk-2)*.022;if(h>=19&&st.wk<6)B.crickets=.22*Math.min(1,(h-19)/1.2)*(1-st.wk*.13);B.peopleFar=day?.085:.04;
      if(day)now_('bird',t,st.wk<3?3.4:st.wk<6?5.5:9,any(BIRD));else if(night)now_('owl',t,26,OWL);if(st.wk>3&&day)now_('geese',t,55,GEESE);if(st.place==='out')now_('car',t,night?32:17,CAR);if(day&&st.place==='out')now_('bike',t,23,BIKE);if(h>16)now_('laughO',t,18,LAUGH)}
    if(st.fair){B.people=.36;B.peopleFar=.2;now_('laugh',t,3.5,LAUGH);now_('cheerF',t,15,CHEER);now_('paper',t,6,PAPER)}
    if(st.place==='field'){if(crowd>3)now_('kick',t,st.fest?1.6:4,KICK);if(st.fest){B.people=.24;B.peopleFar=.22;now_('cheer',t,8,CHEER);now_('whis',t,17,WHIS);now_('laugh',t,4,LAUGH)}}
    if(st.place==='asc'){const n=Math.min(1,crowd/18);B.air=.08;B.people=.05+.2*n;B.peopleFar=.06+.13*n;const D=Math.max(.12,1-(st.diner??30)/16);if(crowd>5||h>9){now_('dish',t,2.2/D,DISH);now_('steam',t,13/D,STEAM)}B.fire=Math.max(0,1-(st.fire??30)/11)*.36;if(B.fire>.03)now_('crack',t,.17/B.fire,CRACK);now_('laugh',t,h>17?6:11,LAUGH);if(P(.01))now_('bdoor',t,24,SLAM)}
    if(st.place==='dorm'){const e=h>=18&&h<23.5;B.air=.1;B.peopleFar=(e?.15:.07)+Math.min(.07,crowd*.007);B.people=.01+Math.min(.07,crowd*.007);B.bass=e?.15:0;now_('slam',t,e?8:15,SLAM);now_('laugh',t,e?7:18,LAUGH);now_('keys',t,20,KEYS);now_('vend',t,25,VEND);now_('cough',t,34,COUGH)}
    if(st.place==='year'){if(st.season==='winter'){B.wind=.27}else{B.wind=.16;B.leaves=.07;now_('bird',t,st.season==='spring'?4:8,any(BIRD));now_('car',t,30,CAR)}}
    for(const k in B)set(k,st.solo?(st.solo===k?1:0):B[k]*q,t);if(st.solo)return;
    if(st.place!==lastPlace){lastPlace=st.place;wetS.gain.setTargetAtTime(open?0:.55,t,.2);wetB.gain.setTargetAtTime(st.place==='asc'?.42:open?.3:.22,t,.2)}
    // the hour
    const H=h|0;if(lastH!=null&&H!==lastH&&['out','field','asc','dorm'].includes(st.place)&&H>=8&&H<=22&&t>(next.bell||0)){const inn=!open;far.frequency.setTargetAtTime(9000,t,.1);bells(H,t+.2,inn);next.bell=t+9}lastH=H;
    if(st.moving&&t>=stepAt){FX.step(t+.01,st.surf,stepN++);stepAt=t+.215*R(.96,1.04)}
    // which tune
    let w=null;if(st.mode==='talk')w='talk';else if(st.place==='title')w='title';else if(st.place==='year')w=st.season==='winter'?'winter':st.season==='spring'?'day':'plan';else if(st.fair||st.fest)w='fair';else if(open)w=h>=21?'night':h>=17.5?'evening':'day';else if(st.place==='asc')w=h>=19?'evening':'inside';else w=h>=22?'night':h>=17?'evening':'dorm';
    music(w,st,t)}
  return{update,voice,play(k,...a){if(k==='sleep'||k==='pray')duck(6);FX[k]?.(ac.currentTime+.01,...a)},seq,event(k){if(k==='connect'||k==='pr')duck(10);let t=ac.currentTime+.05;for(const f of EVENT[k]||[]){FX[f](t);t+=f==='song'?5.6:f==='pray'?2:.7}},
    volume(v){vol=v;const t=ac.currentTime;mus.gain.setTargetAtTime(v.m,t,.05);fx.gain.setTargetAtTime(v.s,t,.05);ambV.gain.setTargetAtTime(v.s,t,.05)}}}
/* The game talks to this. The browser only allows sound after a click or a key, so the engine starts then. */
const Snd=(()=>{let ac=null,e=null;const err=[];let V={m:.6,s:.8,on:1};try{V=Object.assign(V,JSON.parse(localStorage.getItem('reach-sound')))}catch(x){}
  const eff=()=>({m:V.on?V.m**1.6*2.7:0,s:V.on?V.s**1.6*1.4:0});
  const wake=()=>{if(!V.on&&!ac)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();e=makeSound(ac,eff())}if(ac.state!=='running'&&!document.hidden)ac.resume()}catch(x){}};
  for(const k of['pointerdown','touchend','click','keydown'])addEventListener(k,wake,true);
  document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():V.on&&ac.resume()});
  const safe=f=>(...a)=>{if(!e||!V.on||ac.state!=='running')return;try{f(...a)}catch(x){err.push(String(x.stack||x).slice(0,200))}};
  return{err,get v(){return V},wake,get state(){return ac?ac.state:'none'},set(p){Object.assign(V,p);try{localStorage.setItem('reach-sound',JSON.stringify(V))}catch(x){}if(V.on)wake();e?.volume(eff())},update:safe(st=>e.update(st,ac.currentTime)),play:safe((...a)=>e.play(...a)),voice:safe((...a)=>e.voice(...a)),event:safe(k=>e.event(k)),seq:safe((...a)=>e.seq(...a))}})();
