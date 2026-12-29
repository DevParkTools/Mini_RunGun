const KEYS=['left','right','down','up','fire','jump','bomb','slide','start','mute','out'];
const AV=[1,0];
const inp={left:0,right:0,down:0,up:0,fire:0,jump:0,bomb:0,slide:0,start:0,mute:0,out:0};
const prv={left:0,right:0,down:0,up:0,fire:0,jump:0,bomb:0,slide:0,start:0};
const press=k=>inp[k]&&!prv[k];
const kmap={ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowDown:'down',KeyS:'down',ArrowUp:'up',KeyW:'up',KeyJ:'fire',KeyZ:'fire',KeyK:'jump',KeyX:'jump',Space:'jump',KeyL:'bomb',KeyC:'bomb',ShiftLeft:'slide',ShiftRight:'slide',KeyV:'slide',Enter:'start',KeyM:'mute',KeyE:'out',KeyQ:'out'};
let tapped=false;
addEventListener('keydown',e=>{const k=P2&&kmap2[e.code]?null:kmap[e.code];if(k){inp[k]=1;e.preventDefault();ac();}});
for(const v of ['touchend','pointerup','click'])addEventListener(v,()=>ac(),true);
const kmap2={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',Comma:'fire',Period:'jump',Slash:'bomb',ShiftRight:'slide',Quote:'out',Numpad1:'fire',Numpad2:'jump',Numpad3:'bomb',Numpad0:'slide',NumpadDecimal:'out'};
const inp2={left:0,right:0,down:0,up:0,fire:0,jump:0,bomb:0,slide:0,start:0,mute:0,out:0},prv2={...inp2};
addEventListener('keydown',e=>{const k=kmap2[e.code];if(k){inp2[k]=1;e.preventDefault();}});
addEventListener('keyup',e=>{const k=kmap2[e.code];if(k)inp2[k]=0;});
addEventListener('blur',()=>{for(const k in inp2)inp2[k]=0;});
addEventListener('keyup',e=>{const k=kmap[e.code];if(k){inp[k]=0;e.preventDefault();}});
addEventListener('blur',()=>{for(const k of KEYS)inp[k]=0;});
cv.addEventListener('pointerdown',e=>{ac();tapped=true;const r=cv.getBoundingClientRect();tapX=e.offsetX/cv.clientWidth*W;tapY=e.offsetY/cv.clientHeight*VH-OY;});

function vib(ms){if(SET.vib&&navigator.vibrate)navigator.vibrate(ms);}
const btnDefs=[['jump','점프'],['fire','칙칙'],['bomb','폭탄'],['slide','슬쩍'],['out','하차']];
const btns={};
for(const d of btnDefs){
  const k=d[0],e=document.createElement('div');
  e.className='b';e.textContent=d[1];pad.appendChild(e);btns[k]=e;
  const on=ev=>{ev.preventDefault();inp[k]=1;e.classList.add('on');ac();vib(6);};
  const off=ev=>{ev.preventDefault();inp[k]=0;e.classList.remove('on');};
  e.addEventListener('pointerdown',on);
  e.addEventListener('pointerup',off);
  e.addEventListener('pointercancel',off);
  e.addEventListener('pointerleave',off);
  e.addEventListener('contextmenu',ev=>ev.preventDefault());
}
btns.out.style.display='none'; let outVis=false;
const stk=document.createElement('div'),kn=document.createElement('div');
stk.className='stk'; kn.className='kn'; stk.appendChild(kn); pad.appendChild(stk);
let stkId=-1;
function stkSet(ev){
  const r=stk.getBoundingClientRect(),R=r.width/2;
  let dx=(ev.clientX-(r.left+R))/R,dy=(ev.clientY-(r.top+R))/R;
  const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m;}
  inp.left=dx<-.36?1:0;inp.right=dx>.36?1:0;inp.up=dy<-.4?1:0;inp.down=dy>.4?1:0;
  kn.style.transform='translate('+dx*R*.5+'px,'+dy*R*.5+'px)';
}
function stkOff(){stkId=-1;inp.left=inp.right=inp.up=inp.down=0;kn.style.transform='';}
stk.addEventListener('pointerdown',ev=>{ev.preventDefault();stkId=ev.pointerId;stk.setPointerCapture(ev.pointerId);ac();stkSet(ev);});
stk.addEventListener('pointermove',ev=>{if(ev.pointerId===stkId){ev.preventDefault();stkSet(ev);}});
stk.addEventListener('pointerup',ev=>{if(ev.pointerId===stkId)stkOff();});
stk.addEventListener('pointercancel',stkOff);
stk.addEventListener('contextmenu',ev=>ev.preventDefault());
if('ontouchstart' in window||navigator.maxTouchPoints>0)pad.style.display='block';
function layoutPad(vw,vh,p){
  const s=(p?78:66)*SET.bsz,g=12;
  const ss=Math.round(s*2.1);
  stk.style.width=ss+'px';stk.style.height=ss+'px';stk.style.left=(SET.left?vw-ss-18:18)+'px';stk.style.top=(vh-ss-34)+'px';
  pad.style.setProperty('--bop',SET.bop);
  const pos={
    fire:[vw-s-18,vh-s-28],jump:[vw-2*s-g-22,vh-s-8],bomb:[vw-s-18,vh-2*s-g-34],slide:[vw-2*s-g-22,vh-2*s-g-14],out:p?[vw-s-18,vh-3*s-2*g-40]:[vw-3*s-2*g-30,vh-s-8]
  };
  for(const k in pos){
    const e=btns[k];
    e.style.width=s+'px';e.style.height=s+'px';
    e.style.left=(SET.left?vw-pos[k][0]-s:pos[k][0])+'px';e.style.top=pos[k][1]+'px';
    e.style.fontSize=Math.round(s*(k==='out'?.24:.32))+'px';
  }
}
function fit(){
  const vw=innerWidth,vh=innerHeight,p=vh>vw;
  stage.style.width=vw+'px';stage.style.height=vh+'px';
  let w,h;
  VH=H;PZ=0;
  if(p){VH=Math.round(clamp((vh-60)/vw*W,H,864));PZ=VH/H;VZ=PZ;w=vw;h=vw*VH/W;}else{VZ=1;VX=0;const r=Math.min(vw/W,vh/H);w=W*r;h=H*r;}
  cv.style.width=w+'px';cv.style.height=h+'px';
  RS=Math.max(1,Math.min(3,w*DPQuality.ratio/W));
  const pw=Math.round(W*RS),ph=Math.round(VH*RS);OY=(VH-H)/2;HS=p?1.5:1;HW=W/HS;HH=VH/HS;
  if(cv.width!==pw||cv.height!==ph){cv.width=pw;cv.height=ph;if(typeof st!=='undefined'&&last)draw();}
  wrap.style.alignItems=p?'flex-start':'center';
  layoutPad(vw,vh,p);
}
addEventListener('resize',fit);
addEventListener('orientationchange',fit);
fit();
