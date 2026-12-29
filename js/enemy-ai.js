const viewL=()=>PZ?cam+VX:cam,viewR=()=>PZ?cam+VX+W/VZ:cam+W;
function aiGrunt(e){
  if(e.dead>0){deadFall(e);return;}
  if(e.para){
    e.vy=Math.min(e.vy+.05,1.5);e.y+=e.vy;e.x+=Math.sin(frame*.05+e.anim)*.5;e.anim+=.05;
    e.face=P.x<e.x?-1:1;
    if(e.y>=GY){e.y=GY;e.vy=0;e.para=false;}
    return;
  }
  const dx=P.x-e.x;
  if(e.st!==2)e.face=dx<0?-1:1;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  e.anim+=.22;
  const near=P.dead<=0&&Math.abs(dx)<46&&Math.abs(P.y-e.y)<50;
  if(e.st===0){
    e.vx=e.hold?0:e.face*(e.r?2.7:1.4);
    if(near&&vis){e.st=2;e.t=0;e.vx=0;}
    else if(!e.r&&vis&&!e.hold&&Math.abs(dx)<e.ds&&e.x>cam+30){e.st=1;e.n=1;e.t=34;e.vx=0;}
    else if(e.hold&&vis&&Math.abs(dx)<560){e.st=1;e.n=1;e.t=30;}
  }else if(e.st===1){
    e.vx=0;e.t--;
    if(near){e.st=2;e.t=0;}
    else if(e.t<=0){
      const mx=e.x+e.face*16,my=e.y-34,a=Math.atan2(P.y-30-my,P.x-mx);
      mk(mx,my,Math.cos(a)*3.5,Math.sin(a)*3.5,3,0,1,170);
      sfx('eshot');e.fz=4;e.n--;e.t=24;
      if(e.n<=0){e.st=3;e.t=50+rnd()*50;}
    }
  }else if(e.st===3){
    e.t--;e.vx=e.hold?0:-e.face*.9;
    if(near){e.st=2;e.t=0;}
    else if(e.t<=0)e.st=0;
  }else{
    e.vx=0;e.t++;
    if(e.t===14&&near){hitPlayer(1);sfx('knife');}
    if(e.t>=30){e.st=3;e.t=30;}
  }
  e.py=e.y;e.vy+=.6;if(e.vy>14)e.vy=14;
  e.x+=e.vx;e.y+=e.vy;
  land(e,e.py);
}
function aiDrone(e){
  e.t++;e.anim+=.5;
  e.x-=1.5;e.face=-1;
  if(e.x<cam-90)e.rm=true;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  if(vis&&e.t%150===100){mk(e.x,e.y,e.face*.6,2,4,0,1,200,.2,42);sfx('eshot');e.fz=8;}
}
function aiShield(e){
  if(e.dead>0){deadFall(e);return;}
  const dx=P.x-e.x;
  e.face=dx<0?-1:1;e.anim+=.14;e.t++;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  if(e.bl>0)e.bl--;
  const near=P.dead<=0&&Math.abs(dx)<50&&Math.abs(P.y-e.y)<50;
  if(!vis)e.vx=e.x<viewL()+8?1.6:-1.6;
  else e.vx=near||Math.abs(dx)<110?0:e.face*.95;
  if(near&&e.t%44===22){hitPlayer(1);sfx('knife');e.fz=6;}
  else if(vis&&!near&&e.t>=e.cd){
    e.t=0;e.cd=110+rnd()*70;
    const mx=e.x+e.face*22,my=e.y-34,a=Math.atan2(P.y-30-my,P.x-mx);
    mk(mx,my,Math.cos(a)*4.4,Math.sin(a)*4.4,3,0,1,160);sfx('eshot');e.fz=5;
  }
  e.py=e.y;e.vy+=.6;if(e.vy>14)e.vy=14;
  e.x+=e.vx;e.y+=e.vy;
  land(e,e.py);
}
function aiHopper(e){
  e.t++;if(e.ch>0)e.ch--;
  e.face=P.x<e.x?-1:1;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  if(e.y>=GY&&e.vy>=0){
    e.y=GY;e.vy=0;e.vx=0;
    if(e.jp){e.jp=0;puff(e.x,GY-2,4,'#e6c47e',2,16,-.02);}
    if(!vis)e.x+=e.x<cam+8?1.8:-1.8;
    else if(e.t>=e.cd){e.vy=-11.5;e.vx=e.face*(2.8+rnd()*1.6);e.t=0;e.cd=60+rnd()*50;e.jp=1;}
  }else{e.vy+=.6;}
  e.x+=e.vx;e.y+=e.vy;
  if(e.y>GY){e.y=GY;}
  if(P.dead<=0&&e.ch<=0&&Math.abs(P.x-e.x)<30&&P.y>e.y-64&&P.y-50<e.y){hitPlayer(1);e.ch=40;}
}
function aiBaz(e){
  if(e.dead>0){deadFall(e);return;}
  e.face=P.x<e.x?-1:1;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  if(!vis&&e.dead<=0)e.x+=e.x<viewL()+8?1.6:-1.6;
  if(vis){
    e.t++;
    if(e.t>=e.cd){
      e.t=0;e.cd=150+rnd()*70;
      const vx=clamp((P.x-e.x)/52,-7,7);
      mk(e.x+e.face*20,e.y-34,vx,-8,4,0,1,200,.3,52);
      sfx('rocket');e.fz=8;
      smoke(e.x-e.face*22,e.y-34,3,8,'#cfcfcf');embers(e.x-e.face*20,e.y-34,3,2);
    }
  }
  e.py=e.y;e.vy+=.6;if(e.vy>14)e.vy=14;
  e.y+=e.vy;
  land(e,e.py);
}
function aiCrab(e){
  if(e.dead>0){deadFall(e);return;}
  const dx=P.x-e.x;
  e.face=dx<0?-1:1;e.anim+=.2;e.t++;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  const near=P.dead<=0&&Math.abs(dx)<62&&Math.abs(P.y-e.y)<46;
  e.vx=near?0:e.face*1.05;
  if(near&&e.t%38===20){hitPlayer(1);sfx('knife');e.fz=8;}
  if(vis&&!near&&e.t>=e.cd){
    e.t=0;e.cd=170+rnd()*80;
    const vx=clamp((P.x-e.x)/50,-6.5,6.5);
    mk(e.x+e.face*24,e.y-34,vx,-7.5,4,0,1,200,.3,42);sfx('rocket');e.fz=8;
  }
  e.py=e.y;e.vy+=.6;if(e.vy>14)e.vy=14;
  e.x+=e.vx;e.y+=e.vy;
  land(e,e.py);
}
function aiZombie(e){
  if(e.dead>0){deadFall(e);return;}
  const dx=P.x-e.x;
  e.face=dx<0?-1:1;e.anim+=.14;e.t++;
  const near=P.dead<=0&&Math.abs(dx)<40&&Math.abs(P.y-e.y)<50;
  e.vx=near?0:e.face*.75;
  if(near&&e.t%44===22){
    sfx('knife');
    if(!P.tank&&!P.zom&&P.inv<=0&&P.dead<=0){P.zom=1000;P.zhp=3;P.inv=60;P.crouch=false;puff(P.x,P.y-30,12,'#6a8a4a',4,30);sfx('die2');}
    else hitPlayer(1);
  }
  e.py=e.y;e.vy+=.6;if(e.vy>14)e.vy=14;
  e.x+=e.vx;e.y+=e.vy;
  land(e,e.py);
}
function aiMine(e){
  e.t++;e.anim+=.08;
  const vis=e.x<cam+W+60;
  if(vis){
    e.x+=clamp(P.x-e.x,-1,1)*(.8+(e.t<40?0:.2));
    e.y+=(clamp(P.y-36,90,GY-4)-e.y)*.012+Math.sin(e.anim*3)*.3;
  }
  if(P.dead<=0&&ov(P.x-12,P.y-50,24,50,e.x-17,e.y-34,34,34)){boom(e.x,e.y-16,50,1,0);e.rm=true;}
}
function aiScarab(e){
  e.t++;e.anim+=.5;
  e.x-=2.3;
  const dx=P.x-e.x;
  if(Math.abs(dx)<300&&e.x>cam+20)e.y+=(clamp(P.y-34,80,GY-8)-e.y)*.035;
  else e.y+=Math.sin(e.t*.12)*1.2;
  if(P.dead<=0&&ov(P.x-12,P.y-50,24,50,e.x-15,e.y-22,30,22)){
    if(mis===3&&!P.tank&&!P.zom&&!P.mum&&P.inv<=0){P.mum=800;P.inv=60;P.fat=0;puff(P.x,P.y-30,12,'#d8cca0',4,30);sfx('die2');}else hitPlayer(1);
    killEnemy(e);}
}
function aiMid(e){
  e.t++;e.anim+=.09;
  e.face=P.x<e.x?-1:1;
  const tx=cam+W-190;
  if(e.x>tx)e.x-=1.3;else e.x+=Math.sin(e.t*.02)*.6;
  e.y=GY;
  if(e.x<cam+W-50){
    if(e.t%80===0){
      const mx=e.x+e.face*64,my=e.y-96,a=Math.atan2(P.y-34-my,P.x-mx);
      for(let d=-1;d<=1;d++)mk(mx,my,Math.cos(a+d*.2)*3.9,Math.sin(a+d*.2)*3.9,3,0,1,170);
      sfx('eshot');e.fz=8;
    }
    if(e.t%200===130){
      for(let i=0;i<3;i++)mk(e.x+e.face*50,e.y-110,e.face*(2.2+i*1.6),-9.5,4,0,1,240,.3,50);
      sfx('rocket');e.fz=8;
    }
  }
}
function aiHeli(e){
  e.t++;e.anim+=.6;
  const tx=cam+W*.58+Math.sin(e.t*.017)*170,ty=170+Math.sin(e.t*.04)*18;
  e.x+=(tx-e.x)*.02;e.y+=(ty-e.y)*.05;
  if(e.t%110===60){e.n=3;e.ba=Math.atan2(P.y-34-(e.y-8),P.x-(e.x-30));}
  if(e.n>0&&e.t%8===0){
    e.n--;
    mk(e.x-30,e.y-8,Math.cos(e.ba)*4.6,Math.sin(e.ba)*4.6,3,0,1,160);sfx('eshot');
  }
  if(e.t%150===100&&Math.abs(P.x-e.x)<140)mk(e.x,e.y+6,0,3.6,6,0,1,200,0,55);
}
function aiTank(e){
  e.t++;e.anim+=.15;
  e.face=P.x<e.x?-1:1;
  const stop=cam+W-170;
  e.x-=e.x>stop?.9:.3;
  const vis=e.x<viewR()-24&&e.x>viewL()+8;
  if(vis&&e.t%120===60){
    const vx=clamp((P.x-e.x)/60,-7,7);
    mk(e.x+e.face*60,e.y-50,vx,-8.5,4,0,1,220,.28,58);sfx('rocket');e.fz=6;
  }
  if(vis&&e.t%24===0&&Math.abs(P.x-e.x)<520){
    const mx=e.x+e.face*62,my=e.y-36,a=Math.atan2(P.y-30-my,P.x-mx);
    mk(mx,my,Math.cos(a)*5,Math.sin(a)*5,3,0,1,160);sfx('eshot');
  }
}
