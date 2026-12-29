const WV=[
[[['T',[0]],['G',[0]],['B',[0,1]]],[['R',[4]],['A',[10]],['R',[11]]],[['B',[0]],['T',[0,1]],['G',[11,0]]]],
[[['R',[5]],['L',[5,12]],['B',[5,0]]],[['T',[0]],['R',[12]],['A',[10]]],[['B',[5]],['R',[11,5]],['B',[12,1]]]],
[[['R',[6]],['A',[10]],['B',[0,6]]],[['R',[12]],['L',[0]],['R',[6,1]]],[['A',[10,6]],['B',[12]],['R',[6]]]],
[[['R',[7]],['B',[0]],['R',[11]]],[['A',[10]],['R',[7,12]],['B',[7]]],[['T',[0]],['G',[11,12]],['B',[7,1]]]],
[[['T',[0]],['B',[5,7]],['R',[11,12]]],[['A',[10]],['B',[1,0]],['R',[7]]],[['B',[12,11]],['A',[10,7]],['G',[0,1,11]]]]
];
function spawnOne(v){
  const M=MS[mis];
  const wd=WV[mis][Math.min(evs.indexOf(v),2)][clamp(v.rd-1,0,2)],stl=wd[0];
  let k=wd[1][v.q%wd[1].length];
  if(v.q===1&&v.rd===3){
    if(evs.indexOf(v)===1){const m=mkEnemy(8,cam+W+90,0);m.ev=1;return;}
    k=M.hv[0];
  }
  const flyer=k===7||k===2||k===3||k===10;
  const left=!flyer&&(stl==='L'||(stl==='B'&&(v.q&1)===0));
  const e=mkEnemy(k,left?cam-30:cam+W+40,stl==='G'?1:(rnd()<.2?1:0));
  e.ev=1;
  if(stl==='T'&&k===0){e.para=true;e.x=cam+70+rnd()*(W-140);e.y=-50;e.vy=0;}
}
function updEv(){
  if(bossOn){if(lockX>=0){lockX=-1;curEv=null;}return;}
  if(lockX<0){
    for(let i=0;i<evs.length;i++){
      const v=evs[i];
      if(!v.done&&cam>=v.x-2){cam=Math.min(cam,v.x);lockX=v.x;curEv=v;v.rd=0;v.q=0;v.t=70;v.lt=0;bannerT=0;goT=0;break;}
    }
    return;
  }
  const v=curEv;
  v.t--;
  v.lt=(v.lt||0)+1;
  if(v.lt>1500&&v.q<=0){for(let i=0;i<en.length;i++)if(en[i].ev&&en[i].k!==8)en[i].ev=false;}
  let al=0;
  for(let i=0;i<en.length;i++){const e=en[i];if(e.ev&&e.dead<=0&&!e.rm&&!e.dying)al++;}
  if(v.q>0){
    if(v.t<=0){spawnOne(v);v.q--;v.t=22;}
  }else if(al===0&&v.t<=0){
    if(v.rd>=3){
      v.done=true;lockX=-1;curEv=null;goT=200;
      dropItem(cam+W*.5,GY-200,rnd()<.4?['H','S','R'][(rnd()*3)|0]:'B');sfx('pick');
    }else{v.q=2+v.rd+(mis>>2);v.rd++;v.t=50;v.lt=0;}
  }
}
function updHaz(){
  const th=MS[mis].th,air=th==='beach'||th==='ruins'||th==='sea';
  let on=false;
  if(mis===0){bmb=null;hz.length=0;}
  else if(bossOn)on=!!(boss&&boss.st>0&&boss.hp<boss.mx/2);
  else if(lockX<0){for(let i=0;i<zones.length;i++)if(cam>=zones[i].a&&cam<=zones[i].b)on=true;}
  if(on){
    hzT++;
    if(air){
      if(!bmb&&hzT%240===30){const d=rnd()<.5?1:-1;bmb={x:d>0?cam-90:cam+W+90,dir:d,y:th==='sea'?44:84,cd:20};}
    }else if(hzT%(bossOn?190:130)===0)hz.push({x:clamp(P.x+(rnd()-.5)*(bossOn?260:520),cam+40,cam+W-40),t:0});
  }
  if(bmb){
    bmb.x+=bmb.dir*3.4;bmb.cd--;
    if(bmb.cd<=0&&bmb.x>cam+40&&bmb.x<cam+W-40&&Math.abs(bmb.x-P.x)<300){hz.push({x:bmb.x,sy:bmb.y,t:0});bmb.cd=bossOn?60:46;}
    if(bmb.x<cam-140||bmb.x>cam+W+140)bmb=null;
  }
  for(let i=hz.length-1;i>=0;i--){
    const h=hz[i];h.t++;
    if(h.t===66){boom(h.x,GY-18,66,1,0);}
    if(h.t>72){hz[i]=hz[hz.length-1];hz.pop();}
  }
}
function drawHaz(){
  const th=MS[mis].th;
  if(bmb){
    cx.save();cx.translate(bmb.x,bmb.y);cx.scale(bmb.dir,1);
    if(th==='sea'){
      ob(-60,-6,120,18,'#4a5a6a');cx.fillStyle='#6a7a8a';cx.fillRect(-58,-5,116,3);
      ob(-14,-28,42,22,'#8a94a4');ob(22,-40,6,14,'#4a5a6a');ob(-72,4,14,8,'#3a4a5a');
      cx.fillStyle='#9fe8ff';cx.fillRect(-8,-22,8,8);cx.fillRect(6,-22,8,8);
    }else dPlane(0,0);
    cx.restore();
  }
  for(let i=0;i<hz.length;i++){
    const h=hz[i],t=h.t;
    const pu=(t>>2)&1;
    if(t<66){
      cx.fillStyle=pu?'rgba(255,60,40,.55)':'rgba(255,200,60,.5)';
      ell(h.x,GY-2,16+t*.3,4+t*.04);
      cx.fillStyle='rgba(255,255,255,.7)';cx.fillRect(h.x-1,GY-5,2,3);
    }
    const st0=h.sy===undefined?16:0;
    if(t>=st0&&t<66){
      const f=(t-st0)/(66-st0),y0=h.sy===undefined?-60:h.sy+10,y=y0+(GY-20-y0)*f*f;
      if(th==='space'){
        cx.fillStyle='rgba(120,240,255,.35)';cx.fillRect(h.x-8,0,16,GY);
        cx.fillStyle='rgba(220,255,255,.8)';cx.fillRect(h.x-3,0,6,GY);
      }else if(th==='night'){
        cx.fillStyle='rgba(255,120,40,.3)';ell(h.x+10,y-16,14,22);
        cx.fillStyle=OL;disc(h.x,y,13);cx.fillStyle='#ff7a2a';disc(h.x,y,12);cx.fillStyle='#ffd27a';disc(h.x-2,y-2,7);cx.fillStyle='#fff6c0';disc(h.x-3,y-3,3);
      }else if(th==='ruins'){
        cx.fillStyle=OL;disc(h.x,y,15);cx.fillStyle='#8a6a3a';disc(h.x,y,14);cx.fillStyle='#b8905a';disc(h.x-4,y-4,8);cx.fillStyle='#5a4020';cx.fillRect(h.x+2,y+2,6,3);
      }else if(th==='sea'){
        cx.fillStyle=OL;cx.fillRect(h.x-9,y-14,18,26);cx.fillStyle='#4a5a40';cx.fillRect(h.x-8,y-13,16,24);cx.fillStyle='#8aa078';cx.fillRect(h.x-8,y-13,4,24);cx.fillStyle='#e8b82a';cx.fillRect(h.x-8,y-4,16,3);
      }else{
        cx.fillStyle=OL;cx.fillRect(h.x-6,y-26,12,34);cx.fillStyle='#8a8f98';cx.fillRect(h.x-5,y-25,10,32);cx.fillStyle='#c8ccd4';cx.fillRect(h.x-5,y-25,3,32);
        cx.fillStyle='#e23b3b';cx.fillRect(h.x-5,y-24,10,5);cx.fillStyle=OL;cx.fillRect(h.x-10,y,4,10);cx.fillRect(h.x+6,y,4,10);
      }
    }
  }
}
function spawnTick(){
  if(bossOn||lockX>=0)return;
  while(sp<spawns.length&&spawns[sp].x<=cam+W+40){
    const s=spawns[sp];
    if(s.rt!==undefined){
      const rv=s.rt>1?route2:route;
      if(rv<0)break;
      if(s.rt%2!==rv){sp++;continue;}
    }
    sp++;
    mkEnemy(s.k,Math.max(s.x,cam+W+30),s.r);
  }
}
function deadFall(e){
  e.dead--;
  e.x+=e.vx;e.vx*=.92;e.vy+=.5;e.y=Math.min(GY,e.y+e.vy);
  if(e.y>=GY)e.vy=0;
  if(e.dead<=0)e.rm=true;
}
