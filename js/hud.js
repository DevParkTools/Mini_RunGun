const mc=document.createElement('canvas').getContext('2d');
function bimg(key,txt,fs,stops,ost){
  if(BN[key])return BN[key];
  mc.font=TFONT.replace('FS',fs);
  const tw=mc.measureText(txt).width,w=Math.ceil(tw+60),h=Math.ceil(fs*1.5);
  return BN[key]=chromeText(txt,fs,w,h,30,fs*1.15,stops,2,2,ost);
}
function panel(x,y,w,h){
  cx.fillStyle='#2b1d1a';cx.fillRect(x-1,y-1,w+2,h+2);
  cx.fillStyle='#ffe07a';cx.fillRect(x,y,w,h);
  cx.fillStyle='#e8583a';cx.fillRect(x+1,y+1,w-2,h-2);
  cx.fillStyle='#f2704e';cx.fillRect(x+1,y+1,w-2,(h-2)/2);
  cx.fillStyle='#b8402a';cx.fillRect(x+1,y+h-4,w-2,3);
  cx.fillStyle='#ffd0b0';cx.fillRect(x+1,y+1,w-2,.5);
}
function bicon(x,y,c){
  const d='#2b1d1a',Q=(a,b,w,h,col)=>{cx.fillStyle=col;cx.fillRect(x+a,y+b,w,h);};
  Q(2,5,16,14,d);Q(3,6,14,12,c);Q(5,7,4,3,'#ffffff');Q(7,1,6,5,d);Q(8,2,4,3,c);Q(13,0,9,3,d);Q(14,1,7,1.5,c);Q(3,11,14,2,d);
}
function wicon(w,x,y,c){blit(GUNS[w],x-14,y+35);}
function hud(){
  const p=P;
  hnum(score,190,6,.95,'w','right');
  cx.fillStyle='#2b1d1a';cx.fillRect(17,50,174,14);
  cx.fillStyle='#ffe07a';cx.fillRect(18,51,172,12);
  cx.fillStyle='#7a3a28';cx.fillRect(19,52,170,10);
  if(p.zom>0){
    const f=clamp(p.zom/1000,0,1);
    cx.fillStyle='#8ac04a';cx.fillRect(19,52,170*f,10);cx.fillStyle='#c8f08a';cx.fillRect(19,52,170*f,2);
  }else if(p.tank){
    for(let i=0;i<4;i++){
      if(i>=p.tank.hp)continue;
      cx.fillStyle='#3fd26a';cx.fillRect(19+i*43,52,41,10);
      cx.fillStyle='#a8f5be';cx.fillRect(19+i*43,52,41,2);
    }
    cx.fillStyle='#7a3a28';cx.fillRect(60,52,2,10);cx.fillRect(103,52,2,10);cx.fillRect(146,52,2,10);
  }else{
    cx.fillStyle='#f2704e';cx.fillRect(19,52,170,4);
  }
  T('1P='+Math.max(lives,0),20,80,14,GLD,'left','#2a1204',1.5);
  const px=HW/2-108,py=6;
  panel(px,py,216,62);
  const wc=WCL[p.wp];
  cx.globalAlpha=.16+((wpT>60&&((frame>>2)&1))?.3:0);cx.fillStyle=wc;cx.fillRect(px+4,py+4,102,54);cx.globalAlpha=1;
  cx.fillStyle=wc;cx.fillRect(px+4,py+4,102,2);cx.fillRect(px+4,py+56,102,2);
  wicon(p.wp,px+72,py+9,wc);
  const bc=WCL[0];
  cx.globalAlpha=.16;cx.fillStyle=bc;cx.fillRect(px+110,py+4,102,54);cx.globalAlpha=1;
  cx.fillStyle=bc;cx.fillRect(px+110,py+4,102,2);cx.fillRect(px+110,py+56,102,2);
  bicon(px+172,py+9,bc);
  T('무기',px+38,py+16,14,LBL,'center','#2b1d1a',1.5);
  T('폭탄',px+150,py+16,14,LBL,'center','#2b1d1a',1.5);
  hnum(p.wp?p.ammo:'∞',px+54,py+13,.85,'o','center');
  hnum(p.bombs,px+146,py+13,.85,'o','center');
  cx.fillStyle='#ffe07a';cx.fillRect(px+108,py+6,1,50);
  T(WPN[p.wp].n,HW/2,py+82,14,p.wp?wc:LBL,'center','#2b1d1a',1.5);
  if(p.tank&&p.hint>0)T('↓ + 하차(E) : 청소기째 돌진',HW/2,py+104,16,GLD,'center','#2a1204',1.5);
  else if(p.zom>0&&p.cd2<=0)T('폭탄 버튼 : 살충제 재채기',HW/2,py+104,16,GLD,'center','#2a1204',1.5);
  if(boss&&boss.st>0){
    cx.fillStyle='#2b1d1a';cx.fillRect(HW/2-203,HH-58,406,22);
    cx.fillStyle='#ffe07a';cx.fillRect(HW/2-202,HH-57,404,20);
    cx.fillStyle='#3a0c0c';cx.fillRect(HW/2-200,HH-55,400,16);
    const br=clamp(boss.hp/boss.mx,0,1);
    cx.fillStyle='#f4e0d0';cx.fillRect(HW/2-200,HH-55,400*bhv,16);
    cx.fillStyle=boss.fl>0?'#ffc0b0':'#e23b3b';cx.fillRect(HW/2-200,HH-55,400*br,16);
    cx.fillStyle='#ff9a8a';cx.fillRect(HW/2-200,HH-55,400*br,3);
    T(MS[mis].bn,HW/2,HH-66,14,LBL,'center','#2b1d1a',1.5);
  }
  T('이번 달 살충제 무제한',20,HH-12,22,LBL,'left','#2b1d1a');
  for(let i=0;i<Math.min(powN,14);i++){
    const sx=26+i*18,sy=HH-52;
    cx.fillStyle=OL;cx.fillRect(sx-7,sy-2,14,5);cx.fillRect(sx-2,sy-7,5,14);cx.fillRect(sx-5,sy-5,10,10);
    cx.fillStyle='#ffd33d';cx.fillRect(sx-6,sy-1,12,3);cx.fillRect(sx-1,sy-6,3,12);cx.fillRect(sx-4,sy-4,8,8);
    cx.fillStyle='#fff3a0';cx.fillRect(sx-1,sy-3,2,2);
  }
  if(!PZ||P2){
  panel(HW-226,6,208,62);
  cx.fillStyle='rgba(0,0,0,.45)';cx.fillRect(HW-226,6,208,62);
  T('2P',HW-122,py+16,14,LBL,'center','#2b1d1a',1.5);
  if(P2){T(P2.chr.n+'  목숨 '+Math.max(P2.l,0),HW-122,py+34,14,GLD,'center','#2a1204',1.5);T(WPN[P2.p.wp].n+' '+(P2.p.wp?P2.p.ammo:'∞')+'  폭탄 '+P2.p.bombs,HW-122,py+52,13,LBL,'center','#2b1d1a',1.5);}
  else if((frame>>5)&1)T('ontouchstart' in window?'용기 충전':', 키로 참가',HW-122,py+46,16,GLD,'center','#2a1204',1.5);
  }
  if(bannerT>0&&!bossOn){
    const im=bimg('m'+mis,'미션 '+(mis+1)+' 출동!',84,ORG_STOPS,DOUT);
    cx.globalAlpha=bannerT<24?bannerT/24:1;
    cx.drawImage(im,HW/2-im.width/SC/2,150,im.width/SC,im.height/SC);
    cx.globalAlpha=1;
  }
  if(st==='play'&&!bossOn&&bannerT<=0&&lockX<0&&cam<CAMMAX&&idleT>150&&((frame>>4)&1)){
    let c=0;
    for(let i=0;i<en.length;i++){const e=en[i];if(e.dead<=0&&e.x>cam&&e.x<cam+W)c++;}
    if(c===0){
      const gi=bimg('g','전진!',60,ORG_STOPS,DOUT);
      cx.drawImage(gi,HW-gi.width/SC-30,HH/2-50,gi.width/SC,gi.height/SC);
    }
  }
  if(goT>0&&((frame>>3)&1)){
    const im=bimg('cl','박멸 완료!',44,ORG_STOPS,DOUT);
    cx.drawImage(im,HW/2-im.width/SC/2,170,im.width/SC,im.height/SC);
    const gi=bimg('g','전진!',60,ORG_STOPS,DOUT);
    cx.drawImage(gi,HW-gi.width/SC-30,HH/2-50,gi.width/SC,gi.height/SC);
  }
  if(route2T>0&&route2>=0){
    const im=bimg('s'+route2,route2?'루트 C : 윗길 살충제 창고':'루트 D : 먼지 구덩이 돌파',40,ORG_STOPS,DOUT);
    cx.globalAlpha=Math.min(1,route2T/20);
    cx.drawImage(im,HW/2-im.width/SC/2,HH-150,im.width/SC,im.height/SC);
    cx.globalAlpha=1;
  }
  if(routeT>0&&route>=0){
    const im=bimg('r'+mis+route,route?'루트 A : '+FK[mis].a:'루트 B : '+FK[mis].b,40,ORG_STOPS,DOUT);
    cx.globalAlpha=Math.min(1,routeT/20);
    cx.drawImage(im,HW/2-im.width/SC/2,HH-150,im.width/SC,im.height/SC);
    cx.globalAlpha=1;
  }
  if(wpT>0){
    const im=bimg('wp'+wpN,WPN[wpN].n+'!',38,wpN===1?RED_STOPS:ORG_STOPS,DOUT);
    cx.globalAlpha=Math.min(1,wpT/15);
    cx.drawImage(im,HW/2-im.width/SC/2,96-(90-wpT>10?0:(10-(90-wpT))*2),im.width/SC,im.height/SC);
    cx.globalAlpha=1;
  }
  if(bannerT>0&&bossOn){
    const im=bimg('w','큰 거 나왔다!',72,RED_STOPS,DOUT);
    cx.drawImage(im,HW/2-im.width/SC/2,150,im.width/SC,im.height/SC);
  }
}
