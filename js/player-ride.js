function updFoot(p){
  const L=inp.left,R=inp.right;
  if(p.melee>13)p.x+=p.face*1.6;
  if(p.slide>0){p.slide--;p.vx=p.face*(3+p.slide*.18);p.crouch=false;}
  else{
    p.crouch=p.g&&!!inp.down;
    const spd=(p.crouch?1.2:2.7)*CHR.spd*(WATER?.82:1)*(p.zom>0?.62:1)*(p.mum>0?.55:1)*(p.fat>0?.75:1);
    if(L&&!R){p.face=-1;p.vx=-spd;}
    else if(R&&!L){p.face=1;p.vx=spd;}
    else p.vx=0;
    if(press('slide')&&p.g&&!p.crouch){p.slide=26;sfx('slide');}
  }
  if(p.g)p.dj=1;
  else if(CHR.dj&&p.dj&&!WATER&&p.slide<=0&&!inp.down&&press('jump')){p.vy=-11.5;p.dj=0;sfx('jump');puff(p.x,p.y-4,6,'#bff4ff',2,14);}
  if(press('jump')&&p.g&&p.slide<=0){
    if(inp.down&&p.y<GY-1){p.drop=12;p.y+=2;p.g=false;}
    else{p.vy=WATER?-8:p.mum>0?-10:p.fat>0?-11.5:-13.2;p.g=false;sfx('jump');}
  }
  if(!inp.jump&&p.vy<-4&&!p.g)p.vy=-4;
  if(p.nb>0)p.nb--;
  for(let i=0;i<tanks.length;i++){
    const t=tanks[i];
    if(p.nb<=0&&ov(p.x-11,p.y-52,22,52,t.x-42,t.y-58,84,58)&&(press('up')||p.vy>1)){
      p.tank={hp:t.hp||4,mx:4,k:t.k};p.hint=240;p.vom=0;p.x=t.x;p.y=t.y;p.vy=0;p.vx=0;p.crouch=false;p.slide=0;p.inv=40;p.g=true;p.zom=0;
      tanks.splice(i,1);sfx('pick');break;
    }
  }
  if(p.zom>0){
    if(press('bomb')&&p.cd2<=0){p.vom=40;p.cd2=180;sfx('flame');}
    if(p.vom>0){
      p.vom--;p.flash=2;
      if((p.vom&3)===0){const b=mk(p.x+p.face*20,p.y-40,p.face*(9+rnd()*2),(rnd()-.5)*2.4,18,1,3,34);b.h=[];}
    }else if(inp.fire&&p.cd<=0){
      mk(p.x+p.face*22,p.y-48,p.face*5.2,-3.2,13,1,2,50,.26,0);
      p.cd=20;p.flash=3;sfx('throw');
    }
  }else if(p.slide<=0){if(p.melee<=0&&tryMelee(p,inp.fire?52:42)){}else if(p.cd<=0&&inp.fire&&p.melee<=0){if(p.mum>0){const w=p.wp;p.wp=0;shootP(p);p.wp=w;p.cd=22;}else shootP(p);}}
  if(press('bomb')&&p.bombs>0&&p.slide<=0&&!p.zom&&!p.mum){
    const fb=p.fire>0;if(fb)p.fire--;
    mk(p.x+p.face*10,p.y-40,p.face*5+p.vx*.5,p.aimUp?-9:-7,fb?21:7,1,fb?5:8,200,.35,Math.round((fb?54:86)*(CHR.bm||1)*(p.fat>0?1.5:1)));
    p.bombs--;sfx('throw');
  }
  if(p.slide>0){
    for(let i=0;i<en.length;i++){
      const e=en[i];
      if(e.dead>0||(e.k>1&&e.k!==5&&e.k!==11))continue;
      if(ov(p.x-22,p.y-24,44,24,e.x-e.w/2,e.y-e.h,e.w,e.h))hurtEnemy(e,2);
    }
  }
  p.anim+=Math.abs(p.vx)*.09;
}
function updTank(p){
  if(press('out')&&inp.down&&(p.g||p.tank.k==='s')&&p.slide<=0){
    rush={x:p.x,y:p.y,vy:0,k:p.tank.k,face:p.face,t:70,drop:0};
    p.tank=null;p.nb=60;p.x=clamp(p.x-p.face*30,cam+16,cam+W-16);p.vy=-11;p.vx=0;p.g=false;p.inv=90;sfx('slide');
    return;
  }
  if(press('out')&&p.g&&p.slide<=0){
    tanks.push({x:p.x,y:p.y,k:p.tank.k,hp:p.tank.hp});
    p.tank=null;p.nb=45;p.x-=p.face*40;p.vy=-9;p.vx=0;p.g=false;p.inv=Math.max(p.inv,30);sfx('slide');
    return;
  }
  const L=inp.left,R=inp.right;
  if(p.slide>0){
    p.slide--;p.vx=p.face*5.5;
    for(let i=0;i<en.length;i++){
      const e=en[i];
      if(e.dead>0||(e.k>1&&e.k!==5&&e.k!==11))continue;
      if(ov(p.x-44,p.y-50,88,50,e.x-e.w/2,e.y-e.h,e.w,e.h))hurtEnemy(e,3);
    }
  }else{
    const tv={w:2.9,s:3.2,c:3.6,e:2,o:4.4,t:2.4}[p.tank.k];
    if(L&&!R){p.face=-1;p.vx=-tv;}
    else if(R&&!L){p.face=1;p.vx=tv;}
    else p.vx=0;
    if(press('slide')&&p.g){p.slide=22;sfx('slide');}
  }
  if(press('jump')&&p.g&&p.tank.k!=='s'){p.vy=WATER?-6.2:{w:-15,o:-14,c:-12,e:-9,t:-12}[p.tank.k];p.g=false;}
  if(p.tank.k==='w'&&p.vy>2){
    for(let i=0;i<en.length;i++){
      const e=en[i];
      if(e.dead>0||e.dying||e.k===9)continue;
      if(ov(p.x-30,p.y-12,60,22,e.x-e.w/2,e.y-e.h,e.w,e.h)){hurtEnemy(e,6);p.vy=-8;sfx('boom');}
    }
  }
  if(p.tank.k==='e'&&p.vx!==0&&(frame&7)===0){
    for(let i=0;i<en.length;i++){const e=en[i];if(e.dead<=0&&!e.dying&&(e.k<2||e.k===5||e.k===11)&&ov(p.x+p.face*20-24,p.y-50,48,50,e.x-e.w/2,e.y-e.h,e.w,e.h))hurtEnemy(e,3);}
  }
  shootT(p);
  p.anim+=Math.abs(p.vx)*.1;
}
function updRush(){
  const r=rush;
  if(!r)return;
  r.t--;r.x+=r.face*8;
  if(r.k!=='s'){r.vy=Math.min(r.vy+.6,14);const py=r.y;r.y+=r.vy;if(land(r,py))r.vy=0;}
  if((frame&1)===0)puff(r.x-r.face*42,r.y-24,2,'#ff9a2a',2.4,16,0);
  let hit=r.t<=0||r.x<cam-20||r.x>cam+W+20;
  for(let i=0;i<en.length&&!hit;i++){
    const e=en[i];
    if(e.dead>0||e.dying||e.rm)continue;
    if(ov(r.x-40,r.y-54,80,54,e.x-e.w/2,e.y-e.h,e.w,e.h))hit=true;
  }
  if(hit){
    rush=null;
    boom(r.x,r.y-30,150,30,1);debris(r.x,r.y-30,16,['#4a5a3a','#2a2a30','#6a6a78'],1.4);
  }
}
function withP2(fn){
  const a=P,b=lives,c=powN,d=CHR,e=PAL_P,i={...inp},q={...prv};
  P=P2.p;lives=P2.l;powN=P2.n;CHR=P2.chr;PAL_P=CHR.pal;Object.assign(inp,inp2);Object.assign(prv,prv2);
  fn();
  if(P2){P2.p=P;P2.l=lives;P2.n=powN;}
  P=a;lives=b;powN=c;CHR=d;PAL_P=e;Object.assign(inp,i);Object.assign(prv,q);
}
