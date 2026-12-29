function bossFire(e,t){
  if(t===0){
    const bx=e.x-150,by=e.y-190,a=Math.atan2(P.y-30-by,P.x-bx);
    for(let d=-1;d<=1;d++)mk(bx,by,Math.cos(a+d*.22)*5,Math.sin(a+d*.22)*5,3,0,1,170);
    sfx('rocket');e.fz=6;
  }else if(t===1){
    for(let i=0;i<5;i++)mk(e.x-40,e.y-245,-1.5-i*1.9,-11,4,0,1,260,.3,56);
    sfx('rocket');
  }else if(t===2){
    if(e.bt===1){hz.push({x:clamp(P.x-70,cam+40,cam+W-40),t:0},{x:clamp(P.x+70,cam+40,cam+W-40),t:0});sfx('rocket');}
    else if(e.bt===2){mk(e.x-120,e.y-130,-4,0,12,0,1,260);sfx('rocket');}
    else{mk(e.x-110,GY-14,-5,0,8,0,1,220);shake=Math.max(shake,12);sfx('boom');}
  }else if(t===4){
    if(e.bt===0||e.bt===3){mk(cam+60+rnd()*(W-120),-30,0,3,4,0,1,300,.15,e.bt===3?58:48);sfx('rocket');}
    else if(e.bt===1){hz.push({x:clamp(P.x,cam+40,cam+W-40),t:0});sfx('rocket');}
    else if(e.bt===2){mk(e.x-120,e.y-110,-4,0,12,0,1,260);sfx('rocket');}
    else{hz.push({x:cam+80+((e.si*137+hz.length*211)%(W-160)),t:-((rnd()*14)|0)});sfx('rocket');}
  }else if(t===5){
    const bx=e.x-150,by=e.y-190,a=Math.atan2(P.y-30-by,P.x-bx);
    for(let d=-2;d<=2;d++)mk(bx,by,Math.cos(a+d*.2)*3.9,Math.sin(a+d*.2)*3.9,3,0,1,170);
    sfx('rocket');e.fz=6;
  }else{
    for(let i=0;i<2;i++){const g=mkEnemy(MS[mis].sum,cam-30-i*40,1);g.face=1;}
  }
}
function bossPlan(e){
  const p2=e.hp<e.mx/2,a=e.si++%(p2?6:4);
  if(a===0){e.q.push([0,0],[18,0],[36,0]);e.t=p2?100:130;}
  else if(a===1){e.q.push([0,1]);e.t=p2?90:130;}
  else if(a===2){e.q.push([20,2]);if(p2)e.q.push([55,2]);e.t=p2?110:130;}
  else if(a===3){e.q.push([0,4],[16,4],[32,4]);e.t=100;}
  else if(a===4){e.q.push([0,5],[40,5]);e.t=100;}
  else{e.q.push([0,3]);e.t=80;}
}
function aiBoss(e){
  if(e.dying){
    e.dt++;
    if(e.dt%5===0)boom(e.x-90+rnd()*180,e.y-20-rnd()*220,40,0,2);
    if(e.dt%3===0)smoke(e.x-80+rnd()*160,e.y-60-rnd()*180,1,16);
    if(e.dt%9===0)debris(e.x-60+rnd()*120,e.y-80-rnd()*120,3,['#4a5a3a','#2a2a30','#6a6a78'],1);
    e.fl=(e.dt&2)?2:0;
    if(e.dt>140){boom(e.x,e.y-120,130,0,2);boom(e.x-60,e.y-60,80,0,2);boom(e.x+60,e.y-180,80,0,2);debris(e.x,e.y-120,22,['#4a5a3a','#2a2a30','#6a6a78','#9a9aa6'],1.6);fw=16;shake=22;e.rm=true;clearT=1;score+=0;}
    return;
  }
  e.anim+=.08;
  if(e.st===0){
    const tx=cam+W-175;
    e.x+=(tx-e.x)*.03;
    if(Math.abs(e.x-tx)<3){e.st=1;e.t=70;}
    return;
  }
  e.x=cam+W-175+Math.sin(e.anim*.7)*8;
  for(let i=e.q.length-1;i>=0;i--){
    const q=e.q[i];q[0]--;
    if(q[0]<=0){bossFire(e,q[1]);e.q.splice(i,1);}
  }
  e.t--;
  if(e.t<=0)bossPlan(e);
}
function wreckStep(e){
  e.wr++;
  if(e.k===2||e.k===10){
    e.vy+=.32;e.x+=e.vx;e.y+=e.vy;e.rot+=.07*(e.vx>=0?1:-1);
    if((e.wr&1)===0){smoke(e.x,e.y-20,1,10);embers(e.x,e.y-20,1,1.5);}
    if(e.wr%10===0)boom(e.x+(rnd()-.5)*40,e.y-24+(rnd()-.5)*20,24,0,2);
    if(e.y>=GY-4){boom(e.x,GY-26,78,0,2);debris(e.x,GY-30,12,['#5b3a7a','#9fe8ff','#3a3a44'],1.1);e.rm=true;}
  }else{
    const L=e.k===8?70:42;
    if(e.wr%6===0)boom(e.x+(rnd()-.5)*e.w*.8,e.y-rnd()*e.h*.85,20+rnd()*10,0,2);
    if(e.wr%3===0){smoke(e.x+(rnd()-.5)*e.w*.6,e.y-e.h*.7,1,12);embers(e.x+(rnd()-.5)*e.w*.5,e.y-e.h*.6,2,2);}
    if(e.wr>L){boom(e.x,e.y-e.h*.5,e.k===8?96:70,0,2);debris(e.x,e.y-e.h*.6,e.k===8?16:10,['#4a5a3a','#2a2a30','#6a6a78','#9a9aa6'],1.3);e.rm=true;}
  }
  e.fl=(e.wr&2)?2:0;
}
