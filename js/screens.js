function drawTitle(){
  const s=1+Math.max(0,14-titleT)*.02;
  cx.drawImage(TTL,W/2-W*s/2,H/2-H*s/2,W*s,H*s);
  if(titleT>20&&((frame>>5)&1))BIG('ps','눌러서 잡으러 가기',44,ORG_STOPS,466);
}
function line(x1,y1,x2,y2){
  const n=Math.max(1,Math.abs(x2-x1),Math.abs(y2-y1))*SC;
  for(let i=0;i<=n;i++)cx.fillRect(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,1/SC,1/SC);
}
function dChute(x,y){
  blit(CHUTES[CHR.id],x,y);
}
function dPlane(x,y){
  cx.save();tr(x,y);
  blit('plane',0,0);
  cx.fillStyle='rgba(60,60,60,.45)';cx.fillRect(28,18+Math.sin(dropT)*2,4,24);
  cx.restore();
}
function dPow(x,y,m,t,a,f){
  cx.save();tr(x,y);cx.scale(f||-1,1);
  if(m===0)blit(POWT[Math.sin(a*.35)>.6?1:0],0,0);
  else if(m===2)blit(POWR[wrapI(a/.7854,8)],0,0);
  else if(t<12)blit(POWR[0],0,-Math.abs(Math.sin(t*.26))*16);
  else blit(POWH[wrapI(t*.25,4)],0,0);
  cx.restore();
}
function drawDrop(){
  const t=dropT-DT0;
  dPlane(-220+dropT*5,70+Math.sin(dropT*.1)*3);
  if((t>=22||dropFast)&&t>=0&&!P.g)dChute(P.x,P.y);
}
function drawPortrait(x,y,c,t){
  cx.fillStyle=c.bg;cx.fillRect(x,y,190,250);
  cx.fillStyle=c.bg2;
  for(let i=1;i<10;i+=2)cx.fillRect(x,y+i*25,190,25);
  blit(FACES[c.id][t%170<7?1:0],x,y);
}
function drawSelect(){
  cx.fillStyle='#ffd34a';cx.fillRect(0,0,W,H);
  cx.fillStyle='#ffc93a';
  for(let yy=0;yy<H;yy+=36)cx.fillRect(0,yy,W,2);
  for(let xx=0;xx<W;xx+=48)cx.fillRect(xx,0,2,H);
  cx.fillStyle='#ffc21e';
  for(let yy=18;yy<H;yy+=36)for(let xx=24;xx<W;xx+=48)cx.fillRect(xx-2,yy-2,4,4);
  BIG('sel','누가 잡을래?',64,ORG_STOPS,2);
  const LB=['속도','폭탄','방어','화력'];
  for(let i=0;i<4;i++){
    const c=CH[i],x=64+i*214,y=96,on=i===sel;
    drawPortrait(x,y,c,selT+i*37);
    if(!on){cx.fillStyle='rgba(60,30,20,.35)';cx.fillRect(x,y,190,250);}
    else if(confT>0&&((confT>>2)&1)){cx.fillStyle='#ffffff';cx.fillRect(x,y,190,250);}
    cx.fillStyle=on?(((frame>>3)&1)?'#e8303a':'#ffffff'):'#2b1d1a';
    cx.fillRect(x-4,y-4,198,4);cx.fillRect(x-4,y+250,198,4);cx.fillRect(x-4,y,4,250);cx.fillRect(x+190,y,4,250);
    ob(x,y+262,190,34,on?'#e8303a':'#a8582c');
    cx.globalAlpha=on?1:.55;TX(c.n,x+95,y+290,'L','center',on);cx.globalAlpha=1;
    for(let r=0;r<4;r++){
      const yy=400+r*16;
      cx.globalAlpha=on?1:.55;TX(LB[r],x+4,yy+14,'S','left');cx.globalAlpha=1;
      for(let k=0;k<5;k++){cx.fillStyle=k<c.st[r]?(on?'#e8303a':'#b8642c'):'#fff0c8';cx.fillRect(x+60+k*26,yy+2,22,10);}
    }
  }
  TX(CH[sel].desc,W/2,500,'L','center',true);
  TX('좌우로 고르고 점프로 결정',W/2,528,'S','center');
}
