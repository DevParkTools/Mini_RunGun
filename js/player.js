function updPlayer(){
  const p=P;
  if(p.dead>0){
    p.vy+=.5;p.y+=p.vy;p.x+=p.vx;
    if(p.y>GY){p.y=GY;p.vy=0;p.vx*=.8;}
    p.dead--;
    if(p.dead===0){if(lives<0){st='cont';contT=600;}else respawn();}
    return;
  }
  if(p.inv>0)p.inv--;
  if(p.cd>0)p.cd--;
  if(p.cd2>0)p.cd2--;
  if(p.melee>0)p.melee--;
  if(p.flash>0)p.flash--;
  if(p.drop>0)p.drop--;
  if(p.hint>0)p.hint--;
  if(p.fat>0)p.fat--;
  if(p.mum>0){p.mum--;if(p.mum===0){p.inv=60;puff(p.x,p.y-30,10,'#d8cca0',3,24);}}
  if(p.zom>0){p.zom--;if(p.zom===0){p.inv=70;puff(p.x,p.y-30,10,'#9ec08a',3,24);}}
  aimV(p,!!p.tank);p.ax=AV[0];p.ay=AV[1];p.aimUp=!p.tank&&AV[0]===0&&AV[1]<0;p.aA=AV[0]===0?AV[1]*1.5708:Math.atan2(AV[1],Math.abs(AV[0]));
  const tk=p.tank;
  if(tk)updTank(p);else updFoot(p);
  if(WATER&&(!tk||tk.k==='s')){
    const sb=tk?1.3:1,tvy=(inp.up||inp.jump)?-2.6*sb:inp.down?3*sb:.45;
    p.vy+=(tvy-p.vy)*.14;
    if(p.y<80&&p.vy<0)p.vy=0;
    if(((frame+(p.x|0))&15)===0&&!p.g)puff(p.x+p.face*-6,p.y-46,1,'#dff6ff',.4,26,-.03);
  }else{p.vy+=WATER?.3:.6;if(p.vy>(WATER?6:14))p.vy=WATER?6:14;}
  p.py=p.y;
  p.x+=p.vx;
  const m=P.tank?44:16;
  const g0=p.g,vy0=p.vy;
  p.x=clamp(p.x,cam+m,cam+W-m);
  p.y+=p.vy;
  p.g=land(p,p.py);
  if(!WATER){
    if(p.g&&!g0&&vy0>6)puff(p.x,p.y-2,Math.min(8,vy0|0),'#e6c47e',2.2,18,-.02);
    else if(p.g&&!tk&&Math.abs(p.vx)>2&&(frame&7)===0)puff(p.x-p.face*8,p.y-2,2,'#e6c47e',1.2,16,-.02);
    else if(p.g&&tk&&Math.abs(p.vx)>1&&(frame&5)===0)puff(p.x-p.face*40,p.y-2,2,'#e6c47e',1.6,18,-.02);
  }
}
function updCam(){
  if(P.dead<=0){
    const tx=P.x-W*.42;
    if(tx>cam){const d=tx-cam;cam=Math.min(cam+Math.min(d,Math.min(10,2+d*.06)),lockX>=0?lockX:CAMMAX);}
  }
  if(!bossOn&&cam>=CAMMAX-.5){
    bossOn=true;bhv=1;
    const M=MS[mis];
    boss={k:9,x:cam+W+170,y:GY,w:190,h:250,hp:M.bh,mx:M.bh,bt:mis,st:0,t:60,si:0,q:[],anim:0,fl:0,dead:0,sc:5000+mis*2000,rm:false,dying:0,dt:0};
    en.push(boss);
    bannerT=120;
  }
}
