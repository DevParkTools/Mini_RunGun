let VI=0;
function followView(){
  const px=P.x-cam;
  let lo=px-(P.face<0?330:230),hi=px+(P.face<0?230:330);
  if(boss&&boss.st>0&&!boss.dying){lo=Math.min(px-90,boss.x-cam-150);hi=Math.max(px+90,boss.x-cam+150);}
  if(P2){lo=Math.min(lo,P2.p.x-cam-90);hi=Math.max(hi,P2.p.x-cam+90);}
  const z=clamp(W/(hi-lo),1,PZ),w=W/z,x=clamp((lo+hi-w)/2,0,W-w),k=VI++&&px>VX-60&&px<VX+W/VZ+60?.08:1;
  VZ+=(z-VZ)*k;VX+=(x-VX)*k;
  VX=clamp(VX,0,W-W/VZ);
}
function topFill(h){
  cx.drawImage(cv,0,Math.ceil(h*RS)+1,cv.width,1,0,0,W,h+1);
}
function edgeFill(){
  const a=Math.ceil(OY*RS)+1,b=Math.floor((OY+H)*RS)-2;
  cx.drawImage(cv,0,a,cv.width,1,0,-OY,W,OY+1);
  cx.drawImage(cv,0,b,cv.width,1,0,H-1,W,OY+1);
}
function draw(){
  cx.setTransform(RS,0,0,RS,0,0);
  if(st==='title'||st==='select'||(FLY&&st!=='clear')){
    cx.translate(0,OY);
    if(st==='title')drawTitle();else if(st==='select')drawSelect();else drawFly();
    if(PZ&&st==='select')edgeFill();
    return;
  }
  if(PZ)followView();
  cx.save();
  if(PZ){cx.translate(-VX*VZ,VH-H*VZ);cx.scale(VZ,VZ);}
  drawBG();
  const sh=SET.shake&&shake>.5?shake:0,sx=(rnd()-.5)*sh,sy=(rnd()-.5)*sh;
  cx.translate(Math.round((-cam+sx)*RS)/RS,Math.round(sy*RS)/RS);
  drawWorld();
  if(st==='drop')drawDrop();
  cx.restore();
  if(PZ&&VH-H*VZ>1)topFill(VH-H*VZ);
  if(fw>0&&DPGfx.on)DPGfx.radial(cx,(blurX-cam-VX)*VZ*RS,(VH-H*VZ+blurY*VZ)*RS,Math.min(.6,fw/13));
  cx.save();cx.scale(HS,HS);hud();cx.restore();
  cx.translate(0,OY);
  if(st==='card'){
    const a=mcT<100?1:Math.max(0,(130-mcT)/30);
    cx.fillStyle='rgba(0,0,0,'+(.5*a)+')';cx.fillRect(0,-OY,W,VH);
    cx.globalAlpha=a;
    const im=bimg('c'+mis,'미션 '+(mis+1),96,ORG_STOPS,DOUT);
    cx.drawImage(im,W/2-im.width/SC/2,150,im.width/SC,im.height/SC);
    TX(MS[mis].n,W/2,320,'L','center');
    cx.globalAlpha=1;
  }
  if(fw>0){cx.fillStyle='rgba(255,250,230,'+Math.min(.7,fw/16)+')';cx.fillRect(0,-OY,W,VH);}
  if(clearT>60){cx.fillStyle='rgba(255,255,255,'+Math.min(.8,(clearT-60)/70)+')';cx.fillRect(0,-OY,W,VH);}
  if(st==='cont'){
    cx.fillStyle='rgba(0,0,0,.62)';cx.fillRect(0,-OY,W,VH);
    const im=bimg('ct','다시 들어갈까?',92,ORG_STOPS,DOUT);
    cx.drawImage(im,W/2-im.width/SC/2,70,im.width/SC,im.height/SC);
    hnum(Math.max(0,Math.ceil(contT/60)),W/2,200,2.3,'o','center');
    if((frame>>4)&1)BIG('ic','용기 충전',56,ORG_STOPS,330);
    TX('점프(K / Space) · 엔터 / 화면 터치로 이어하기',W/2,430,'M','center');
    TX('이번 달 살충제 무제한',W/2,470,'M','center');
  }else if(st==='over'){
    cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,-OY,W,VH);
    BIG('go','집 비워 주기',100,RED_STOPS,130);
    TX('점수 '+score,W/2,320,'L','center');
    if((frame>>5)&1)TX('화면 터치 / 엔터로 계속',W/2,380,'M','center',true);
  }else if(st==='clear'){
    cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,-OY,W,VH);
    BIG('cl'+(mis<MS.length-1?mis:9),mis<MS.length-1?'미션 '+(mis+1)+' 클리어':'우리 집 되찾음',72,ORG_STOPS,110);
    TX('구출한 막내 '+powN+'   보너스 '+cBonus,W/2,270,'M','center',true);
    TX('점수 '+score,W/2,320,'L','center');
    if((frame>>5)&1)TX('화면 터치 / 엔터로 계속',W/2,390,'M','center');
  }
}
const FTXT='가간갈감거것격결계고관광구굴기길까꺼끄끈나난날내냉너누눈눌는니다닥달대더덩도돌동되들등딸락래러레려력로료루륙르리린마막맨머먼며면멸목무물미밑바박반받발밥방배버번벌보볼분불블비빠뿌사살상샷서선설세션소속손솥수숨스슬시식신실싱쌓쓰아앞어엄에엔여연옷완왔왕욕용우워위윗으을음이인일있자잠잡장재저적전점정제조종좌주줘증지진짐집째쩍차참창찾채청체최추출춧충치칙카켓켜퀴크큰클키타탄탈탱터트튼파퍼폭프하한할형화회0123456789!';
const WARM=[['g','전진!',60,ORG_STOPS],['w','큰 거 나왔다!',72,RED_STOPS],['cl','박멸 완료!',44,ORG_STOPS],...WPN.slice(1).map((w,i)=>['wp'+(i+1),w.n+'!',38,i?ORG_STOPS:RED_STOPS])];
let warmI=0;
function warm(){if(warmI<WARM.length){const a=WARM[warmI++];bimg(a[0],a[1],a[2],a[3],DOUT);}}
let last=0,acc=0;
let padHid=false;
function loop(t){
  requestAnimationFrame(loop);
  let d=Math.min(100,t-last);last=t;
  if(Math.abs(d-16.667)<1.5)d=16.667;acc=paused?0:acc+d;
  let n=0;
  while(acc>=16.667&&n<4){
    acc-=16.667;update();bgmPlay(bgmWant());
    for(let i=0;i<KEYS.length;i++)prv[KEYS[i]]=inp[KEYS[i]];
    Object.assign(prv2,inp2);
    tapped=false;n++;
  }
  bgmTick();
  if(st==='title'||st==='select'||st==='card')warm();
  if(padHid!==(st==='title')){padHid=st==='title';pad.style.visibility=padHid?'hidden':'visible';}
  if(n>0)draw();
}
Promise.all([...[AIMG,TTL,BGI.beach_far,BGI.beach_mid,BGI.beach_gnd].map(i=>i.decode().catch(()=>{})),Promise.race([Promise.all([document.fonts.load('40px "Black Han Sans"',FTXT),document.fonts.load('20px Jua',FTXT)]).catch(()=>{}),new Promise(r=>setTimeout(r,2500))])]).then(()=>toBitmap(AIMG)).then(b=>{ASRC=b;requestAnimationFrame(loop);});
