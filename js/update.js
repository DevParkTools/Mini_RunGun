function confirmSel(){CHR=CH[sel];PAL_P=CHR.pal;confT=45;sfx('boom');}
function updSelect(){
  selT++;
  if(confT>0){confT--;if(confT===0)newGame();return;}
  if(press('left')){sel=(sel+3)%4;sfx('pick');}
  if(press('right')){sel=(sel+1)%4;sfx('pick');}
  if(tapped){
    const i=Math.floor((tapX-64)/214);
    if(tapY>=90&&tapY<=400&&i>=0&&i<4&&tapX<64+i*214+190){
      if(i===sel&&selT>10)confirmSel();else if(i!==sel){sel=i;sfx('pick');}
    }
  }else if(selT>15&&(press('fire')||press('jump')||press('start')))confirmSel();
}
const DT0=82;
function updDrop(){
  dropT++;
  const p=P;
  if(dropT>DT0&&chuteX===0&&!dropFast&&(tapped||press('fire')||press('jump')||press('bomb')||press('start')))dropFast=true;
  if(bannerT>0)bannerT--;
  if(dropT===DT0){p.x=110;p.y=100;p.vy=0;p.g=false;bannerT=170;sfx('slide');}
  if(dropT>DT0&&!p.g){
    const t=dropT-DT0;
    if(t<22)p.vy=Math.min(p.vy+.45,7);else p.vy+=(2-p.vy)*.12;
    if(dropFast)p.vy=Math.max(p.vy,12);
    p.y+=p.vy;
    p.x=110+Math.sin(t*.06)*14;
    if(t===22)sfx('jump');
    if(p.y>=GY){p.y=GY;p.vy=0;p.g=true;landT=0;chuteX=p.x-34;st='play';p.inv=90;sfx('hit');}
  }
}
function update(){
  frame++;
  if(VS&&!vsTick())return;
  if(press('mute')){SET.mute=SET.mute?0:1;setVol();saveSet();}
  if(st==='title'){
    cam+=1.2;titleT++;
    if(titleT>20&&(press('start')||press('fire')||press('jump')||tapped)){st='select';selT=0;confT=0;sfx('pick');}
    return;
  }
  if(st==='select'){updSelect();return;}
  if(st==='cont'){
    contT--;
    if(contT<570&&(press('start')||press('fire')||press('jump')||tapped)){
      lives=3;sfx('pick');
      if(FLY){FLY.s[0]=ship(0);FLY.eb=[];P.dead=0;st='fly';return;}
      respawn();P.bombs=CHR.bombs;st='play';return;
    }
    if(contT<=0){st='over';overT=0;}
    return;
  }
  if(st==='card'){mcT++;if(mcT>130){st='play';bannerT=130;P.inv=90;sfx('pick');}return;}
  if(st==='drop'){updDrop();return;}
  if(st==='fly'){updFly();return;}
  if(st!=='play'){
    overT++;
    if(overT>25&&(press('start')||press('fire')||press('jump')||tapped)){
      if(st==='clear'&&mis<MS.length-1)startMission(mis+1);
      else{st='title';titleT=0;cam=0;mis=0;LEN=MS[0].len;CAMMAX=LEN-W;WATER=false;}
    }
    return;
  }
  updPlayer();
  if(st!=='play')return;
  updP2();
  updRush();
  const a1=P;
  if(P2&&P2.p.dead<=0&&(P.dead>0||P2.p.x>P.x))P=P2.p;
  updCam();
  P=a1;
  if(P.x>progX+6){progX=P.x;idleT=0;}else idleT++;
  updEv();
  updHaz();
  if(goT>0)goT--;
  if(route<0&&P.x>MS[mis].fx+170&&(P.g||WATER)&&P.dead<=0){route=(P.y<GY-40)?1:0;routeT=130;}
  if(routeT>0)routeT--;
  if(route2<0&&P.x>MS[mis].fx+MS[mis].fl+770&&(P.g||WATER)&&P.dead<=0){route2=(P.y<GY-40)?1:0;route2T=130;}
  if(route2T>0)route2T--;
  spawnTick();
  updEnemies();
  updBullets();
  updItems();
  updPows();
  updParts();
  if(shake>0)shake*=.86;
  if(fw>0)fw--;
  if(wpT>0)wpT--;
  if(boss&&boss.st>0){const r=clamp(boss.hp/boss.mx,0,1);bhv=bhv>r?Math.max(r,bhv-.006):r;}
  const ot=!!(P&&P.tank&&st==='play');if(ot!==outVis){outVis=ot;btns.out.style.display=ot?'flex':'none';}
  if(bannerT>0)bannerT--;
  if(clearT>0&&st==='play'){clearT++;if(clearT>130&&P.dead<=0){if(mis===4)startFly();else{st='clear';overT=0;cBonus=powN*1000;score+=cBonus;}}}
}
