let AC=null,NB=null;
let MG=null,SG=null;
function setVol(){if(MG){const k=SET.mute?0:1;MG.gain.value=SET.bgm*.5*k;SG.gain.value=SET.sfx*k;}}
function ac(){
  if(AC){if(AC.state!=='running')AC.resume();return;}
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
    const d=NB.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    MG=AC.createGain();MG.connect(AC.destination);SG=AC.createGain();SG.connect(AC.destination);setVol();
  }catch(e){AC=null;}
}
function tone(a,b,d,ty,v){
  if(!AC)return;
  const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();
  o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(Math.max(b,20),t+d);
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
  o.connect(g);g.connect(SG);o.start(t);o.stop(t+d);
}
function nz(d,v,f){
  if(!AC)return;
  const t=AC.currentTime,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=NB;fl.type='lowpass';fl.frequency.value=f;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);
  s.connect(fl);fl.connect(g);g.connect(SG);s.start(t);s.stop(t+d);
}
const lastS={};
function sfx(n){
  if(!AC)return;
  const t=performance.now();
  if(lastS[n]&&t-lastS[n]<45)return;
  lastS[n]=t;
  switch(n){
    case 'shot':tone(900,300,.07,'square',.05);break;
    case 'shotgun':nz(.2,.3,1500);tone(140,50,.16,'square',.1);break;
    case 'hmg':tone(1200,650,.045,'square',.05);nz(.04,.06,3000);break;
    case 'rlaunch':nz(.35,.14,500);tone(260,70,.35,'sawtooth',.09);tone(90,40,.3,'sine',.12);break;
    case 'flame':nz(.14,.07,3500);tone(180,120,.1,'triangle',.03);break;
    case 'laser':tone(2200,500,.14,'sawtooth',.05);tone(1500,900,.1,'sine',.05);break;
    case 'chaser':tone(520,980,.14,'triangle',.07);nz(.1,.05,2200);break;
    case 'wpick':tone(500,900,.09,'square',.07);setTimeout(()=>tone(900,1500,.12,'square',.07),90);break;
    case 'rocket':tone(300,90,.25,'sawtooth',.08);nz(.2,.1,900);break;
    case 'eshot':tone(600,250,.08,'square',.03);break;
    case 'boom':nz(.55,.4,700);tone(120,30,.4,'sine',.2);break;
    case 'jump':tone(300,640,.12,'square',.04);break;
    case 'hit':tone(260,120,.06,'square',.04);break;
    case 'die':tone(420,50,.7,'sawtooth',.1);break;
    case 'die2':tone(300,70,.25,'sawtooth',.05);break;
    case 'pick':tone(600,1300,.18,'square',.07);break;
    case 'slide':nz(.22,.12,2400);break;
    case 'knife':tone(1400,400,.07,'triangle',.1);break;
    case 'throw':tone(200,380,.1,'triangle',.06);break;
    case 'hurt':tone(220,70,.2,'sawtooth',.1);break;
  }
}

const MIN=[0,2,3,5,7,8,10],PHR=[0,1,4,5,7,8,10],DOR=[0,2,3,5,7,9,10],HAR=[0,2,3,5,7,8,11];
const MUS={
t:{bpm:104,root:50,sc:MIN,lead:'7.7.8.97.5.5.7.5.4.4.5.74.2.2.4...7.7.8.9a.9.8.7.5.4.5.7.5.2.......',bass:'0.0.0.0.0.0.0.0.',rt:[0,5,3,4],dr:['k...s...k.k.s...','h.h.h.h.h.h.h.hh'],lv:.05},
0:{bpm:140,root:57,sc:MIN,lead:'4.4.5.6.7.6.5.4.2.2.4.5.4.2.0...4.4.5.6.7.9.7.6.5.4.5.7.9.7.5.4.',bass:'0.0.0.00.0.0.0.0',rt:[0,5,3,4],dr:['k.h.s.h.k.hks.h.','h.h.h.h.h.h.h.h.'],lv:.045},
1:{bpm:88,root:52,sc:HAR,lead:'7...6...5...4...3...5...4.......7...6...5...3...2...4...3.......',bass:'0...0...0...0...',rt:[0,5,0,4],dr:['k.......k.s.....','..h...h...h...h.'],lv:.05},
2:{bpm:112,root:55,sc:DOR,lead:'0.2.4.2.0.2.4.7.6.4.2.4.2.0...0.2.4.2.0.2.4.7.9.7.6.4.2.4.2.0...',bass:'0..0..0.0..0..0.',rt:[0,3,4,3],dr:['k..k..s.k..k..s.','h.h.h.h.h.h.h.hh'],lv:.04},
3:{bpm:124,root:50,sc:PHR,lead:'4.5.4.2.1.2.4...4.5.4.2.1.0.1...7.8.7.5.4.5.7.8.7.5.4.2.1.2.4...',bass:'0.0.0.0.1.1.1.1.',rt:[0,0,1,0],dr:['k.s.k.k.s.k.s.k.','h.h.h.h.h.h.h.h.'],lv:.045},
4:{bpm:152,root:55,sc:MIN,lead:'7.7.9.7.8.7.5.4.7.7.9.7.a.9.8.7.9.9.b.9.a.9.7.5.7.5.4.5.7.....7.',bass:'0.00.0.00.0.00.0',rt:[0,3,5,4],dr:['k.ksk.s.k.ksk.s.','hhhhhhhhhhhhhhhh'],lv:.05},
boss:{bpm:156,root:53,sc:HAR,lead:'7.7.8.7.9.7.8.7.5.5.6.5.7.5.4.3.7.7.8.7.9.b.9.8.7.5.4.3.2.3.4.5.',bass:'0.0.0.0.0.0.0.0.',rt:[0,1,0,5],dr:['k.ksk.ksk.ksk.ks','hhhhhhhhhhhhhhhh'],lv:.05},
b0:{bpm:150,root:52,sc:MIN,lead:'7.7.9.7.a.9.7.5.4.5.7.5.4.2.4.5.7.7.9.7.b.a.9.7.9.7.5.4.2.4.5.7.',bass:'0.0.0.00.0.0.0.0',rt:[0,3,5,4],dr:['k.ksk.ksk.ksk.ks','hhhhhhhhhhhhhhhh'],lv:.05},
b1:{bpm:132,root:49,sc:HAR,lead:'7...6.5.4...3.4.5...6.7.....9.8.7...6.5.4...3.4.5...6.5.4.3.2.....',bass:'0...0...0...1...',rt:[0,1,0,5],dr:['k...k.s.k...k.s.','h.h.h.h.h.h.hhhh'],lv:.05},
b2:{bpm:126,root:55,sc:DOR,lead:'0.4.7.4.0.4.7.9.7.4.2.4.7.4.2.0.0.4.7.4.0.4.7.b.9.7.4.2.4.2.0...',bass:'0.00.00.0.00.00.0',rt:[0,3,4,3],dr:['k..ks..kk..ks..s','h.hhh.hhh.hhh.hh'],lv:.045},
b3:{bpm:118,root:50,sc:PHR,lead:'4.4.5.4.7.7.8.7.5.5.4.2.1.2.4...4.4.5.4.9.9.8.7.8.7.5.4.2.1.2.4.',bass:'0...0...1...1...',rt:[0,0,1,0],dr:['k.s.k.s.k.sks.s.','hhhhhhhhhhhhhhhh'],lv:.05},
final:{bpm:168,root:50,sc:HAR,lead:'9.9.b.9.a.9.7.5.9.9.b.9.d.b.a.9.b.b.d.b.c.b.9.7.9.7.5.7.9.....9.',bass:'0.00.0.00.0.00.0',rt:[0,5,3,4],dr:['k.ksk.ksk.ksk.ks','hhhhhhhhhhhhhhhh'],lv:.055},
clr:{bpm:132,root:55,sc:[0,2,4,5,7,9,11],lead:'4.5.7...9...a.......',bass:'0...............',rt:[0],dr:['k...s...........','................'],lv:.06,once:true}
};
let bgmId=null,bgmStep=0,bgmNext=0;
function mfreq(m){return 440*Math.pow(2,(m-69)/12);}
function bnote(f,t,d,ty,v){
  if(!AC||!MG)return;
  const o=AC.createOscillator(),g=AC.createGain();
  o.type=ty;o.frequency.setValueAtTime(f,t);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);
  o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.02);
}
function bdrum(k,t){
  if(!AC||!MG)return;
  if(k==='k'){
    const o=AC.createOscillator(),g=AC.createGain();
    o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(40,t+.12);
    g.gain.setValueAtTime(.22,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);
    o.connect(g);g.connect(MG);o.start(t);o.stop(t+.17);
  }else{
    const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();
    s.buffer=NB;f.type=k==='s'?'bandpass':'highpass';f.frequency.value=k==='s'?1800:7000;
    g.gain.setValueAtTime(k==='s'?.12:.035,t);g.gain.exponentialRampToValueAtTime(.001,t+(k==='s'?.12:.04));
    s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+.14);
  }
}
function sidx(c){return c==='.'?-1:parseInt(c,36)-0;}
function bgmPlay(id){
  if(id===bgmId)return;
  bgmId=id;bgmStep=0;bgmNext=0;
}
function bgmTick(){
  if(!AC||!MG||bgmId===null)return;
  const tr=MUS[bgmId];
  if(!tr)return;
  const now=AC.currentTime,sd=60/tr.bpm/4;
  if(bgmNext<now-.3)bgmNext=now+.06;
  while(bgmNext<now+.14){
    const st=bgmStep,t=bgmNext,s=tr.sc,L=tr.lead.length;
    if(tr.once&&st>=L){bgmId='done';return;}
    const bar=(st>>4)%tr.rt.length,ri=tr.rt[bar];
    const li=sidx(tr.lead[st%L]);
    if(li>=0){const m=tr.root+12+s[li%7]+12*Math.floor(li/7);bnote(mfreq(m),t,sd*1.6,'square',tr.lv);bnote(mfreq(m+12),t,sd*.8,'triangle',tr.lv*.35);}
    const bi=tr.bass[st&15];
    if(bi!=='.'){const n=ri+(bi|0),m=tr.root-12+s[n%7]+12*Math.floor(n/7);bnote(mfreq(m),t,sd*1.7,'sawtooth',.075);}
    const d1=tr.dr[0][st&15],d2=tr.dr[1][st&15];
    if(d1!=='.')bdrum(d1,t);
    if(d2!=='.')bdrum(d2,t);
    bgmNext+=sd;bgmStep++;
  }
}
function bgmWant(){
  if(st==='title'||st==='select')return 't';
  if(st==='over'||st==='cont')return null;
  if(st==='fly')return 'final';
  if(st==='clear')return 'clr';
  if(bossOn&&boss&&!boss.dying)return mis===4?'final':'b'+mis;
  if(bossOn)return null;
  return mis;
}
