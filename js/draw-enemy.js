const OL='#15151c';
const shc={};
function sh(c,a){
  const k=c+a;
  if(shc[k])return shc[k];
  const n=parseInt(c.slice(1),16);
  const r=clamp((n>>16)+a,0,255),g=clamp(((n>>8)&255)+a,0,255),b=clamp((n&255)+a,0,255);
  return shc[k]='#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1);
}
function ob(x,y,w,h,c){cx.fillStyle=OL;cx.fillRect(x-1,y-1,w+2,h+2);cx.fillStyle=c;cx.fillRect(x,y,w,h);}

function dSlash(p){
  const t=18-p.melee;if(t<1||t>12)return;
  const a=1-(t-1)/11,x=p.x+p.face*16,y=p.y-(p.crouch?20:34);
  cx.save();cx.translate(x,y);cx.scale(p.face,1);
  cx.strokeStyle='rgba(255,255,255,'+a+')';cx.lineWidth=7;cx.beginPath();cx.arc(0,0,32,-1.25+t*.06,1.05+t*.06);cx.stroke();
  cx.strokeStyle='rgba(110,230,255,'+(a*.85)+')';cx.lineWidth=3;cx.beginPath();cx.arc(0,0,40,-1.1+t*.05,.95+t*.05);cx.stroke();
  cx.restore();
}
function dSold(x,y,f,pal,a,pose,up,fl,mel){
  cx.save();tr(x,y);cx.scale(f,1);
  if(pose===6){pose=2;cx.globalAlpha=.85;}
  if(FATD)cx.scale(1.28,1);
  const S=SN[pal.k],wh=pal.w;
  if(pose===2){
    blit(S.lie,0,0,wh);
  }else{
    const cr=pose===1?16:0;
    const run=S.lr.length;
    blit(pose===3?S.ljump:pose===1?(CWK&&S.cw?S.cw[wrapI(a*1.6,6)]:S.lcrouch):MV?S.lr[wrapI(a/(6.2832/run),run)]:S.lidle,0,0,wh);
    if(MV&&pose===0)cx.translate(1.5,0);
    const ty=-38+cr+(pose===0?(MV?-Math.abs(Math.sin(a))*1.8:BR):0),dy=ty+38;
    blit(FATD&&S.fat?S.fat:!MV&&pose===0&&S.idl&&BR?S.idl[(frame>>4)&3]:S.to,0,dy,wh);
    if(MV&&pose===0)ob(-15,ty-13+Math.round(Math.sin(a*2)*1.5),7,3,pal.hat);
    if(up){
      cx.save();cx.translate(13,ty+10);cx.rotate(-1.5708);cx.translate(-8,28);
      blit(GUNS[WPG],0,0);blit(S.arm,0,0,wh);
      cx.restore();
      if(fl){cx.fillStyle=flC;disc(12,ty-30,flR);}
    }else if(pose===7){
      blit(S.zarm,0,dy,wh);
      if(fl){cx.fillStyle='#8aff6a';disc(36,ty-2,7);}
    }else if(pose===5){
      const t=mel,ext=t<5?t/5:t<10?1:Math.max(0,1-(t-10)/8),ang=t<5?-1.1+(t/5)*1.5:t<10?.4:.4-(t-10)*.04;
      blit(S.marm,ext*12-4,dy,wh);
      cx.save();cx.translate(12+ext*12,ty+8);cx.rotate(ang);blit('knife',0,0);cx.restore();
    }else{
      cx.save();
      if(AIMA){cx.translate(8,ty+10);cx.rotate(AIMA);cx.translate(-8,-(ty+10));}
      blit(GUNS[WPG],0,dy);blit(S.arm,0,dy,wh);
      if(fl){cx.fillStyle=flC;disc(GX[WPG],ty+9,flR);cx.fillStyle='#ffffff';disc(GX[WPG],ty+9,flR*.5);}
      cx.restore();
    }
  }
  cx.restore();
}
function dTank(x,y,f,pal,a,fl,s,drv){
  cx.save();tr(x,y);cx.scale(f*s,s);
  const wh=pal.w;
  blit(TANKS[pal.k][wrapI(a/.3927,4)],0,0,wh);
  cx.save();cx.translate(19,-44);cx.rotate(AIMA);cx.translate(-19,44);
  blit('tbarrel',0,0,wh);
  if(fl){cx.fillStyle=flC;disc(60,-44,flR+3);cx.fillStyle='#fff6c0';disc(60,-44,flR*.5);}
  cx.restore();
  if(drv)blit(DRV[CHR.id],-8,-59);
  if(!fl&&(frame&7)<3){cx.fillStyle='rgba(180,180,190,.55)';disc(-48-(frame&7)*2,-36-(frame&7)*2,2+(frame&7)*.6);}
  cx.restore();
}
const MNT={c:{f:CAMELS,g:[8,-46],d:[-10,-30]},e:{f:ELEPHS,g:[14,-58],d:[-14,-42]},o:{f:OSTRS,g:[8,-46],d:[-8,-28]}};
function dMount(k,x,y,f,a,fl,drv){
  const m=MNT[k],g=m.g;
  cx.save();tr(x,y);cx.scale(f,1);
  blit(m.f[wrapI(a/1.2,4)],0,0,fl);
  if(drv)blit(SN[PAL_P.k].to,m.d[0],m.d[1]);
  cx.save();cx.translate(g[0],g[1]);cx.rotate(AIMA);cx.translate(-19,44);
  blit('tbarrel',0,0,fl);
  if(fl){cx.fillStyle=flC;disc(60,-44,flR+3);cx.fillStyle='#fff6c0';disc(60,-44,flR*.5);}
  cx.restore();cx.restore();
}
function dVeh(k,x,y,f,pal,a,fl,drv){
  if(k==='w')dWalker(x,y,f,pal,a,fl,drv);
  else if(k==='s')dSub(x,y,f,a,fl,drv);
  else if(MNT[k])dMount(k,x,y,f,a,fl,drv);
  else dTank(x,y,f,pal,a,fl,1,drv);
}
function dWalker(x,y,f,pal,a,fl,drv){
  cx.save();tr(x,y);cx.scale(f,1);
  blit(WALKS[wrapI(a/.7854,8)],0,0,fl);
  if(drv){cx.save();cx.translate(-2,-99);cx.scale(.8,.8);blit(DRV[CHR.id],0,0);cx.restore();}
  cx.save();cx.translate(34,-72);cx.rotate(AIMA);cx.translate(-34,72);
  blit('wbarrel',0,0,fl);
  if(fl){cx.fillStyle=flC;disc(90,-72,flR+2);cx.fillStyle='#fff';disc(90,-72,flR*.5);}
  cx.restore();
  cx.restore();
}
function dSub(x,y,f,a,fl,drv){
  cx.save();tr(x,y);cx.scale(f,1);
  blit(SUBS[wrapI(a*1.91,4)],0,0,fl);
  if(drv){cx.save();cx.translate(26,-31);cx.scale(.65,.65);blit(DRV[CHR.id],0,0);cx.restore();}
  cx.save();cx.translate(50,-31);cx.rotate(AIMA);cx.translate(-50,31);
  blit('sbarrel',0,0,fl);
  if(fl){cx.fillStyle=flC;disc(80,-31,flR);cx.fillStyle='#fff';disc(80,-31,flR*.5);}
  cx.restore();
  if(!fl&&(frame&3)===0){cx.fillStyle='rgba(220,245,255,.7)';disc(-70-((frame>>2)&3)*3,-28+Math.sin(a*3)*3,2);}
  cx.restore();
}
function dHeli(e){
  cx.save();tr(e.x,e.y);
  blit(HELIS[wrapI(e.anim*3.06,4)],0,0,e.fl>0);
  cx.restore();
}

function dCrab(e){
  cx.save();tr(e.x,e.y);cx.scale(e.face,1);
  blit(CRABS[wrapI(e.anim/1.5708,4)][e.fz>0?1:0],0,0,e.fl>0);
  cx.restore();
}
function dZombie(e){
  cx.save();tr(e.x,e.y);cx.scale(e.face,1);
  if(e.dead>0)cx.rotate(-Math.min(1.5,(46-e.dead)*.1));
  blit(ZOMS[wrapI(e.anim/1.5708,4)],0,0,e.fl>0);
  cx.restore();
}
function dMine(e){
  cx.save();tr(e.x,e.y-17);
  blit(MINES[wrapI(e.anim*2.04,4)][Math.sin(e.anim*5)>0?1:0],0,0,e.fl>0);
  cx.restore();
}
function dScarab(e){
  cx.save();tr(e.x,e.y);cx.scale(-1,1);
  blit(SCAR[Math.sin(e.anim)>0?1:0],0,0,e.fl>0);
  cx.restore();
}

function dBoss(e){
  const t=e.bt,wh=e.fl>0;
  const bob=t===0?Math.min(0,Math.sin(e.anim*2)*3):t===1?Math.sin(e.anim*2)*5:t===2?Math.sin(e.anim*2)*4:t===3?Math.min(0,Math.sin(e.anim*2)*2):Math.min(0,Math.sin(e.anim*2)*3);
  cx.save();tr(e.x,e.y);
  if(t===1){cx.fillStyle='rgba(120,255,200,'+(.1+Math.sin(e.anim*4)*.04)+')';for(let i=0;i<4;i++)ell(0,-120+bob,90-i*14,24-i*3);}
  blit(BOSSN[t][e.fz>0?1:0],0,bob,wh);
  cx.restore();
}
function dMid(e){
  cx.save();tr(e.x,e.y);cx.scale(e.face,1);
  blit(MIDS[MS[mis].th][wrapI(e.anim/1.5708,4)],0,0,e.fl>0);
  if(e.fz>0){cx.fillStyle='#ffe066';disc(140,-93,16);cx.fillStyle='#fff6c0';disc(140,-93,7);}
  cx.restore();
}
function dDrone(e){
  cx.save();tr(e.x,e.y);cx.scale(e.face,1);
  blit(DRONES[wrapI(e.anim*2.55,4)],0,0,e.fl>0);
  if(e.fz>0){cx.fillStyle='#ffe066';disc(10,-14,5);}
  cx.restore();
}
function dShield(e){
  const tp=TP[MS[mis].th][0],fl=e.fl>0;
  cx.save();
  const pal=fl?PAL_FL:tp;
  dSold(e.x-(e.fz>0?e.face*2:0),e.y,e.face,pal,e.anim,e.fz>0?0:0,false,e.fz>0,0);
  tr(e.x,e.y);cx.scale(e.face,1);
  const bl=e.bl>0;
  if(!e.nosh)blit(SHLD[e.sd>5?2:e.sd>2?1:0][e.bl>0?1:0],0,0,fl);
  cx.restore();
}
function dHopper(e){
  cx.save();tr(e.x,e.y);cx.scale(e.face,1);
  blit(e.y<GY-2?'hop_a':e.y>=GY&&e.t>e.cd-14?'hop_c':'hop_g',0,0,e.fl>0);
  cx.restore();
}
function drawEn(e){
  if(e.k<2){
    const fl=e.fl>0;
    let pose=0,rot=0;
    if(e.dead>0){
      if(e.dv||e.y>=GY-3)pose=6;else{pose=3;rot=-(e.face||1)*(46-e.dead)*.22;}
    }else if(e.k===1)pose=1;else if(e.st===2)pose=5;else if(!e.g&&e.vy>2)pose=3;
    const tp=TP[MS[mis].th],pal=fl?PAL_FL:(e.r?tp[1]:tp[0]);
    if(e.k===1&&pose!==6){
      cx.save();tr(e.x,e.y);cx.scale(e.face,1);
      blit('bazooka',0,0,fl);
      if(e.fz>0){cx.fillStyle='#ffb22e';disc(34,-46,8);}
      cx.restore();
    }
    if(e.para){
      cx.fillStyle='#dcdcdc';line(e.x-20,e.y-76,e.x-3,e.y-52);line(e.x+20,e.y-76,e.x+3,e.y-52);
      cx.fillStyle=OL;ell(e.x,e.y-80,26,15);
      cx.fillStyle='#e8e8e8';ell(e.x,e.y-80,25,14);
      cx.fillStyle=tp[0].vest;ell(e.x,e.y-80,25,14);
      cx.fillStyle='#ffffff';cx.fillRect(e.x-14,e.y-90,6,8);cx.fillRect(e.x+8,e.y-90,6,8);
    }
    if(e.dead>0&&e.dead<18&&(e.dead&2))return;
    MV=e.vx!==0&&e.dead<=0;BR=!MV&&e.dead<=0?Math.sin(frame*.1+e.anim*3)*.8:0;
    if(rot){cx.save();cx.translate(e.x,e.y-26);cx.rotate(rot);dSold(0,26,e.face,pal,e.anim,pose,false,false,0);cx.restore();}
    else{
      dSold(e.x-(e.fz>0&&e.k===0?e.face*2:0),e.y,e.face,pal,e.anim,pose,false,e.fz>0&&e.k===0,e.st===2?(e.t<14?e.t:30-e.t)*.8:0);
      if(e.k===0&&e.dead<=0){
        if(e.st===2&&e.t>=8&&e.t<=19){cx.strokeStyle='rgba(255,255,255,'+(1-(e.t-8)/12)+')';cx.lineWidth=3;cx.beginPath();if(e.face>0)cx.arc(e.x+16,e.y-34,20,-1.1,1.1);else cx.arc(e.x-16,e.y-34,20,Math.PI-1.1,Math.PI+1.1);cx.stroke();}
      }
    }
    BR=0;MV=false;
  }else if(e.k===10){
    cx.save();if(e.rot){cx.translate(e.x,e.y-12);cx.rotate(e.rot);cx.translate(-e.x,-(e.y-12));}dDrone(e);cx.restore();
  }else if(e.k===11){
    if(e.dead>0&&e.dead<18&&(e.dead&2))return;
    if(e.dead>0){const tp=TP[MS[mis].th][0];dSold(e.x,e.y,e.face,tp,e.anim,6,false,false,0);}
    else dShield(e);
  }else if(e.k===12)dHopper(e);
  else if(e.k===2){
    if(e.rot){cx.save();cx.translate(e.x,e.y-26);cx.rotate(e.rot);cx.translate(-e.x,-(e.y-26));dHeli(e);cx.restore();}
    else dHeli(e);
  }
  else if(e.k===3)dTank(e.x,e.y,e.face,e.fl>0?PAL_TW:e.wr?PAL_TR:PAL_ET,e.anim,e.fz>0,1,false);
  else if(e.k===4)dCrab(e);
  else if(e.k===5){if(e.dead>0&&e.dead<14)cx.globalAlpha=e.dead/14;dZombie(e);cx.globalAlpha=1;}
  else if(e.k===6)dMine(e);
  else if(e.k===7)dScarab(e);
  else if(e.k===8)dMid(e);
  else dBoss(e);
}
