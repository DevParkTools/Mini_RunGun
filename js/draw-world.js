const RIBC={1:['#ff9a3a',7],5:['#ff9a3a',9],7:['#a8c890',4],10:['#5adcff',8],12:['#c8d0dc',8],14:['#ffe27a',5],15:['#ff7a1f',6],16:['#46e0ff',6],17:['#c8f0ff',6]};
function drawWorld(){
  drawForkZone();
  drawFork();
  drawDecor();
  for(let i=0;i<plats.length;i++){const q=plats[i];if(q.x+q.w<cam-20||q.x>cam+W+20)continue;dPlat(q);}
  for(let i=0;i<pows.length;i++){
    const w=pows[i];
    if(w.x<cam-60||w.x>cam+W+60)continue;
    if(w.st===0){
      cx.fillStyle='#3e2c16';cx.fillRect(w.x+10,w.y-64,7,64);cx.fillStyle='#6a4e28';cx.fillRect(w.x+10,w.y-64,2,64);
      cx.fillStyle='#2a1d0e';cx.fillRect(w.x+6,w.y-64,15,4);
      dPow(w.x,w.y,0,0,w.anim);
      if(((frame+(w.x|0))>>4)&1){T('살려줘!',w.x,w.y-72+Math.sin(frame*.15+w.x)*3,20,'#ffffff','center','#b01818',2);}
    }else if(w.st===1)dPow(w.x,w.y,2,0,w.anim*1.5,w.dir);
    else if(w.t<=36){
      dPow(w.x,w.y,1,w.t,w.anim,w.f);
      if(w.t>=6)T('아빠 최고!',w.x,w.y-82-Math.min(6,w.t-6),20,'#ffffff','center','#b01818',2);
    }else dPow(w.x,w.y,2,w.t,w.anim*2.2,-1);
  }
  for(let i=0;i<tanks.length;i++){
    const t=tanks[i];
    dVeh(t.k,t.x,t.y,-1,PAL_TK,0,false,false);
    const bo=Math.sin(frame*.1)*4;
    cx.fillStyle='#ffd33d';
    for(let k=0;k<4;k++)cx.fillRect(t.x-14+k*4,t.y-90+bo+k*4,28-k*8,4);
  }
  for(let i=0;i<items.length;i++){
    const it=items[i];
    if(it.k==='M')blit(COINS[wrapI((frame*.12+it.x)/.3927,8)],it.x,it.y);
    else if(it.k==='G')blit(GEMS[(frame>>3)&3],it.x,it.y);
    else{
      blit(ITEMN[it.k]||ITEMN.U,it.x,it.y);
    }
  }
  if(chuteX>0){cx.fillStyle='#15151c';ell(chuteX,GY-3,42,6);cx.fillStyle=CHR.pal.vest;ell(chuteX,GY-3,40,5);cx.fillStyle='#ffffff';cx.fillRect(chuteX-10,GY-7,20,3);}
  drawHaz();
  if(rush){
    const r=rush;
    dVeh(r.k,r.x,r.y,r.face,PAL_PT,frame*.6,(frame>>2)&1,false);
  }
  for(let i=0;i<en.length;i++)drawEn(en[i]);
  drawPlayer();
  if(P2){withP2(drawPlayer);T('2P',P2.p.x,P2.p.y-66,14,'#7af0ff','center','#2b1d1a',1.5);}
  const rib=DPGfx.on;
  for(let i=0;i<bul.length;i++){
    const b=bul[i];
    const rc=rib&&RIBC[b.k];
    if(rc){
      if(!b.rb)b.rb=new DPGfx.Ribbon(10);
      b.rb.push(b.x,b.y);
      b.rb.draw(cx,rc[1],rc[0],.6,'#ffffff');
    }
    if(b.k===0){cx.fillStyle=b.own?'#ffe066':'#ff7a5a';cx.fillRect(b.x-3,b.y-2,6,4);}
    else if(b.k===14){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));for(let j=3;j>=1;j--){cx.fillStyle='rgba(255,230,120,'+(.18*j)+')';cx.fillRect(-j*7-2,-2,4,4);}cx.fillStyle='#fffbe0';cx.fillRect(-7,-2,14,4);cx.fillStyle='#ffb22e';cx.fillRect(3,-1,3,3);cx.restore();}
    else if(b.k===15){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.fillStyle='rgba(255,120,30,.45)';cx.fillRect(-20,-3,20,6);cx.fillStyle=OL;cx.fillRect(-8,-3.5,16,7);cx.fillStyle='#ff7a1a';cx.fillRect(-7,-2.5,14,5);cx.fillStyle='#fff0a0';cx.fillRect(-5,-1,10,2);cx.restore();}
    else if(b.k===16){cx.fillStyle='rgba(80,230,255,.35)';disc(b.x-b.vx*.8,b.y-b.vy*.8,5);cx.fillStyle=OL;disc(b.x,b.y,5);cx.fillStyle='#46e0ff';disc(b.x,b.y,4);cx.fillStyle='#e8ffff';disc(b.x-1,b.y-1,1.8);}
    else if(b.k===17){cx.fillStyle='rgba(220,245,255,.6)';disc(b.x-b.vx*1.4,b.y-b.vy*1.4+Math.sin(frame*.5)*2,2.5);disc(b.x-b.vx*2.8,b.y-b.vy*2.8-Math.sin(frame*.5)*2,1.8);cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.fillStyle=OL;ell(0,0,8,4);cx.fillStyle='#e8b82a';ell(0,0,7,3);cx.fillStyle='#fff';cx.fillRect(2,-1,2,2);cx.restore();}
    else if(b.k===5){
      cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));
      if(b.sk==='w'){cx.fillStyle='rgba(190,90,255,.4)';disc(-4,0,12);cx.fillStyle=OL;disc(0,0,8);cx.fillStyle='#b05aff';disc(0,0,7);cx.fillStyle='#f0d0ff';disc(-2,-2,3);}
      else if(b.sk==='s'){cx.fillStyle=OL;cx.fillRect(-13,-5,26,10);cx.fillStyle='#8a94a8';cx.fillRect(-12,-4,24,8);cx.fillStyle='#c8d0dc';cx.fillRect(-12,-4,24,2);cx.fillStyle='#e23b3b';cx.fillRect(7,-4,5,8);cx.fillStyle='rgba(220,245,255,.7)';disc(-17,0,3);}
      else{cx.fillStyle='rgba(255,150,40,.6)';cx.fillRect(-20,-3,12,6);cx.fillStyle='#ffe066';cx.fillRect(-14,-1.5,6,3);cx.fillStyle=OL;cx.fillRect(-8,-6,18,12);cx.fillStyle='#d8a838';cx.fillRect(-7,-5,16,10);cx.fillStyle='#fff0b0';cx.fillRect(-7,-5,16,3);cx.fillStyle='#8a5a18';cx.fillRect(9,-4,5,8);}
      cx.restore();
    }
    else if(b.k===1){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.fillStyle='rgba(255,140,40,.7)';cx.fillRect(-18,-3,10,6);cx.fillStyle='#fff0a0';cx.fillRect(-14,-1.5,6,3);cx.fillStyle=OL;cx.fillRect(-9,-5,20,10);cx.fillStyle='#d9dde6';cx.fillRect(-8,-4,17,8);cx.fillStyle='#fff';cx.fillRect(-8,-4,17,2);cx.fillStyle='#e23b3b';cx.fillRect(7,-4,6,8);cx.fillStyle='#5a6478';cx.fillRect(-9,-7,4,14);cx.restore();}
    else if(b.k===2){cx.fillStyle='#ffd27a';cx.fillRect(b.x-2,b.y-2,4,4);}
    else if(b.k===3){cx.fillStyle='rgba(255,90,50,.35)';disc(b.x-b.vx*2.2,b.y-b.vy*2.2,4.5);cx.fillStyle='rgba(255,90,50,.2)';disc(b.x-b.vx*4.4,b.y-b.vy*4.4,3.5);cx.fillStyle='rgba(255,70,50,.3)';disc(b.x,b.y,11);cx.fillStyle=OL;disc(b.x,b.y,7);cx.fillStyle=(frame>>2)&1?'#ff3030':'#ff7a30';disc(b.x,b.y,5.8);cx.fillStyle='#fff4c0';disc(b.x,b.y,2.6);}
    else if(b.k===4){cx.fillStyle='rgba(255,80,40,.28)';disc(b.x,b.y,13);cx.fillStyle=OL;disc(b.x,b.y,9);cx.fillStyle='#3a3a48';disc(b.x,b.y,8);cx.fillStyle='#ff3030';cx.fillRect(b.x-8,b.y-1.5,16,3);cx.fillStyle=(frame>>2)&1?'#ffffff':'#ff3030';cx.fillRect(b.x-2,b.y-12,4,4);cx.fillStyle=OL;cx.fillRect(b.x-3,b.y-9,6,3);}
    else if(b.k===6){cx.fillStyle=OL;ell(b.x,b.y,8,12);cx.fillStyle='#3a4252';ell(b.x,b.y,7,11);cx.fillStyle='#6a7488';ell(b.x-2,b.y-3,3,6);cx.fillStyle=OL;cx.fillRect(b.x-6,b.y-16,12,5);cx.fillStyle='#e23b3b';cx.fillRect(b.x-1,b.y+9,2,3);}
    else if(b.k===18){cx.fillStyle='rgba(160,10,20,.45)';disc(b.x-b.vx,b.y-b.vy,7);cx.fillStyle=OL;disc(b.x,b.y,7);cx.fillStyle='#c8141c';disc(b.x,b.y,6);cx.fillStyle='#ff6a5a';disc(b.x-2,b.y-2,2);}
    else if(b.k===19){cx.fillStyle=OL;disc(b.x,b.y,9);cx.fillStyle='#8aa04a';disc(b.x,b.y,8);cx.fillStyle='#4a5a2a';cx.fillRect(b.x-10,b.y+5,20,4);cx.fillStyle='#ff5a3a';disc(b.x+(b.vx>0?4:-4),b.y-2,2.5);}
    else if(b.k===20){cx.fillStyle=OL;disc(b.x,b.y,8);cx.fillStyle='#e8c83a';disc(b.x,b.y,7);cx.fillStyle='#fff3a0';disc(b.x-2,b.y-2,2.5);}
    else if(b.k===21){cx.fillStyle=OL;disc(b.x,b.y,7);cx.fillStyle='#c84a1a';disc(b.x,b.y,6);cx.fillStyle='#ffd23a';disc(b.x+Math.sin(frame*.6)*2,b.y-8,3.5);}
    else if(b.k===22){const f=Math.sin(frame*.4+b.x)*3;cx.fillStyle='rgba(255,90,20,.8)';ell(b.x,b.y-6,11,14+f);cx.fillStyle='#ffc22a';ell(b.x,b.y-3,7,9+f*.6);cx.fillStyle='#fff3a0';ell(b.x,b.y,3,4);}
    else if(b.k===13){cx.fillStyle=OL;disc(b.x,b.y,6);cx.fillStyle='#7ac04a';disc(b.x,b.y,5);cx.fillStyle='#bff08a';disc(b.x-1,b.y-1,2);}
    else if(b.k===9){const f=1-b.l/17;cx.fillStyle='rgba(255,90,30,'+(.85-f*.5)+')';disc(b.x,b.y,3+f*9);cx.fillStyle='rgba(255,200,60,'+(.9-f*.6)+')';disc(b.x,b.y,2+f*5);cx.fillStyle='#fff3a0';disc(b.x,b.y,1+f*2);}
    else if(b.k===10){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.fillStyle='rgba(60,220,255,.35)';cx.fillRect(-44,-5,88,10);cx.fillStyle='#7af0ff';cx.fillRect(-40,-2.5,80,5);cx.fillStyle='#ffffff';cx.fillRect(-36,-1,72,2);cx.restore();}
    else if(b.k===12){cx.save();cx.translate(b.x,b.y);cx.rotate(Math.atan2(b.vy,b.vx));cx.fillStyle=OL;cx.fillRect(-13,-5,26,10);cx.fillStyle='#8a94a8';cx.fillRect(-12,-4,24,8);cx.fillStyle='#c8d0dc';cx.fillRect(-12,-4,24,2);cx.fillStyle='#e23b3b';cx.fillRect(8,-4,5,8);cx.fillStyle='#5a6478';cx.fillRect(-16,-6,5,12);cx.restore();}
    else if(b.k===11){cx.fillStyle='rgba(80,255,120,.4)';disc(b.x-b.vx,b.y-b.vy,5);cx.fillStyle='#48e868';disc(b.x,b.y,4.5);cx.fillStyle='#d8ffd8';disc(b.x-1,b.y-1,2);}
    else if(b.k===8){cx.fillStyle='#ff5a28';cx.fillRect(b.x-14,b.y+8,28,6);cx.fillRect(b.x-10,b.y,20,8);cx.fillRect(b.x-6,b.y-8,12,8);cx.fillRect(b.x-2,b.y-14,4,6);}
    else if(b.k===7){cx.fillStyle=OL;disc(b.x,b.y,6.5);cx.fillStyle='#4a6a3a';disc(b.x,b.y,5.5);cx.fillStyle='#7a9a5a';disc(b.x-1.5,b.y-1.5,2);cx.fillStyle='#c8c8d0';cx.fillRect(b.x-1,b.y-9,3,3);}
    else{
      if(!b.own){cx.fillStyle=OL;cx.fillRect(b.x-10,b.y-5,20,10);}
      cx.fillStyle=b.own?'#ddd':'#ff4a3a';
      if(Math.abs(b.vx)>=Math.abs(b.vy)){cx.fillRect(b.x-8,b.y-3,16,6);cx.fillStyle='#ffb22e';cx.fillRect(b.x-(b.vx>0?12:-8),b.y-2,4,4);}
      else{cx.fillRect(b.x-3,b.y-8,6,16);cx.fillStyle='#ffb22e';cx.fillRect(b.x-2,b.y-(b.vy>0?12:-8),4,4);}
    }
  }
  drawFx();
}
function drawFx(){
  for(let i=0;i<ex.length;i++){
    const e=ex[i],k=e.t/30,r=e.r;
    if(e.t<4){const fr=r*(.9+e.t*.2),gr=cx.createRadialGradient(e.x,e.y,0,e.x,e.y,fr);gr.addColorStop(0,'rgba(255,255,255,'+(1-e.t*.2)+')');gr.addColorStop(.5,'rgba(255,230,150,'+(.7-e.t*.15)+')');gr.addColorStop(1,'rgba(255,160,40,0)');cx.fillStyle=gr;cx.beginPath();cx.arc(e.x,e.y,fr,0,6.283);cx.fill();}
    if(r>=40&&e.t<12){cx.strokeStyle='rgba(255,240,200,'+(1-e.t/12)+')';cx.lineWidth=3;cx.beginPath();cx.arc(e.x,e.y,r*(.35+e.t*.1),0,6.283);cx.stroke();}
    const nl=r>=50?7:r>=30?5:3,grow=Math.min(1,k*3.2),fade=k<.55?1:Math.max(0,1-(k-.55)/.45);
    cx.globalAlpha=fade;
    for(let j=0;j<nl;j++){
      const an=e.sd*6.283+j*2.399,dd=r*.5*grow*(.55+(j%3)*.28),lx=e.x+Math.cos(an)*dd,ly=e.y+Math.sin(an)*dd*.8-k*r*.55;
      const lr=r*(.34+(j%3)*.07)*(k<.45?.6+k*1.1:1.1-(k-.45)*.9);
      if(lr<2)continue;
      cx.fillStyle=k<.6?'#9a1e0a':'#3a2c2a';cx.beginPath();cx.arc(lx,ly,lr,0,6.283);cx.fill();
      cx.fillStyle=k<.25?'#ff8a1f':k<.6?'#e8501a':'#5a4440';cx.beginPath();cx.arc(lx-lr*.06,ly-lr*.08,lr*.82,0,6.283);cx.fill();
      if(k<.55){cx.fillStyle=k<.25?'#ffe27a':'#ffa02a';cx.beginPath();cx.arc(lx-lr*.12,ly-lr*.16,lr*.5,0,6.283);cx.fill();}
      if(k<.2){cx.fillStyle='#fffbe0';cx.beginPath();cx.arc(lx-lr*.15,ly-lr*.2,lr*.25,0,6.283);cx.fill();}
    }
    cx.globalAlpha=1;
  }
  cx.globalAlpha=1;
  for(let i=0;i<part.length;i++){
    const p=part[i];
    const q=p.l/p.m;
    if(p.sh===1){cx.globalAlpha=q>.3?1:q/.3;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=OL;cx.fillRect(-p.s/2-.5,-p.s/2-.5,p.s+1,p.s*.7+1);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/2,p.s,p.s*.7);cx.fillStyle='rgba(255,255,255,.35)';cx.fillRect(-p.s/2,-p.s/2,p.s,1);cx.restore();}
    else if(p.sh===2){cx.globalAlpha=Math.max(0,q*.55);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.s*(1+(1-q)*2.2),0,6.283);cx.fill();}
    else if(p.sh===3){cx.globalAlpha=q;cx.fillStyle='#fff6c0';cx.fillRect(p.x,p.y,2,2);cx.globalAlpha=q*.5;cx.fillStyle=p.c;cx.fillRect(p.x-p.vx*1.6,p.y-p.vy*1.6,2,2);}
    else if(p.sh===4){cx.globalAlpha=Math.min(1,q*1.6);cx.fillStyle=q>.6?'#fff3a0':q>.3?'#ff9a2a':'#b02a10';const z=p.s*(.4+q*.7);cx.fillRect(p.x-z/2,p.y-z/2,z,z);}
    else{cx.globalAlpha=Math.max(0,q);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,p.s,p.s);}
  }
  cx.globalAlpha=1;
}
const FLC=['#ffe066','#fff6a0','#ffd27a','#ff7a3a','#ff5a1f','#7af0ff','#8aff6a','#d8ff7a','#ffe27a'],FLR=[7,10,12,12,11,9,8,10,10];
function drawPlayer(){
  const p=P;
  if(p.inv>0&&p.dead<=0&&((frame>>2)&1))return;
  flC=p.tank?(p.tank.k==='w'?'#7af0ff':p.tank.k==='s'?'#dff6ff':'#ff9a3a'):FLC[p.wp]||'#ffe066';flR=p.tank?(p.tank.k==='t'?12:9):FLR[p.wp]||8;
  AIMA=p.aA||0;
  if(p.tank){
    dVeh(p.tank.k,p.x,p.y,p.face,PAL_PT,p.anim,p.flash>0,true);
    AIMA=0;
    return;
  }
  let pose=0;
  if(p.zom>0&&p.dead<=0){AIMA=0;dSold(p.x,p.y,p.face,PAL_Z,p.anim*.7,p.g?7:3,false,p.flash>0,0);return;}
  if(p.dead>0){pose=2;if(p.y>=GY-3)cx.globalAlpha=((frame>>3)&1)?.15:1;}else if(p.melee>0)pose=5;else if(p.slide>0)pose=2;else if(p.crouch)pose=1;else if(!p.g)pose=3;
  const mel=18-p.melee;
  CWK=p.crouch&&p.vx!==0;FATD=p.fat>0;
  MV=p.vx!==0&&p.g&&p.dead<=0;BR=!MV&&p.g&&p.dead<=0?Math.sin(frame*.1)*.8:0;
  if(p.dead>0&&p.y<GY-3){
    cx.save();cx.translate(p.x,p.y-26);cx.rotate(-p.face*(110-p.dead)*.2);
    AIMA=0;dSold(0,26,p.face,PAL_P,p.anim,3,false,false,0);cx.restore();
  }else{WPG=p.zom>0||p.mum>0?0:p.wp;AIMA=(!p.aimUp&&pose!==2&&pose!==5&&pose!==6&&pose!==1&&!p.zom)?(p.ay?p.aA:0):0;if(pose===1)AIMA=0;dSold(p.x,p.y,p.face,p.mum>0?PAL_M:PAL_P,p.anim,pose,p.aimUp&&pose!==2&&pose!==5&&pose!==6,p.flash>0,mel);AIMA=0;WPG=0;CWK=false;FATD=false;if(p.melee>0&&p.dead<=0)dSlash(p);}
  BR=0;MV=false;cx.globalAlpha=1;
}
