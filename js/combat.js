function tr(x,y){cx.translate(Math.round(x*RS)/RS,Math.round(y*RS)/RS);}
function pbox(){
  const p=P;
  if(p.tank){PB[0]=p.x-40;PB[1]=p.y-54;PB[2]=80;PB[3]=54;}
  else{const h=p.slide?24:p.crouch?34:52;PB[0]=p.x-11;PB[1]=p.y-h;PB[2]=22;PB[3]=h;}
  return PB;
}
function puff(x,y,n,c,s,l,g){
  for(let i=0;i<n;i++){
    const a=rnd()*6.283,v=rnd()*s;
    part.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:l*(.5+rnd()*.5),m:l,c,s:2+rnd()*3,g:g===undefined?.15:g});
  }
}
function mk(x,y,vx,vy,k,own,dmg,life,g,exr){
  const b={x,y,vx,vy,k,own,dmg,l:life,g:g||0,ex:exr||0,h:null,tl:own&&k>=15&&k<=17?18:3};
  bul.push(b);
  return b;
}
function giveWeapon(q,w,a){
  if(q===P&&CHR.ab)a=Math.round(a*CHR.ab);
  if(q.wp===w){q.ammo=Math.min(q.ammo+a,w===1?400:300);return;}
  if(q.wp>0&&q.ammo>0){q.stk=q.stk||[];q.stk.push({w:q.wp,a:q.ammo});if(q.stk.length>3)q.stk.shift();}
  q.wp=w;q.ammo=a;
  if(q===P){wpT=90;wpN=w;sfx('wpick');}
}
function dropWpn(){
  if(!P.stk||!P.stk.length){P.wp=0;P.ammo=0;return;}
  const o=P.stk.pop();P.wp=o.w;P.ammo=o.a;
}
function smoke(x,y,n,s,c){
  if(part.length>900)return;
  for(let i=0;i<n;i++)part.push({x:x+(rnd()-.5)*s,y:y+(rnd()-.5)*s*.5,vx:(rnd()-.5)*.8,vy:-.6-rnd()*.9,l:46+rnd()*30,m:76,c:c||'#4a4650',s:3+rnd()*s*.35,g:-.012,sh:2});
}
function debris(x,y,n,cols,sp){
  if(part.length>900)return;
  cols=cols||['#3a3a44','#6a6a78','#2a2a30'];sp=sp||1;
  for(let i=0;i<n;i++){
    const a=-Math.PI*(.12+rnd()*.76),v=(3+rnd()*6)*sp;
    part.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:50+rnd()*30,m:80,c:cols[(rnd()*cols.length)|0],s:3+rnd()*4,g:.34,sh:1,r:rnd()*6,vr:(rnd()-.5)*.6});
  }
}
function sparks(x,y,n){
  if(part.length>900)return;
  for(let i=0;i<n;i++){const a=rnd()*6.283,v=2+rnd()*4;part.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1,l:10+rnd()*8,m:18,c:'#ffe27a',s:2,g:.25,sh:3});}
}
function embers(x,y,n,sp){
  if(part.length>900)return;
  for(let i=0;i<n;i++){const a=rnd()*6.283,v=rnd()*sp;part.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.5,l:20+rnd()*22,m:42,c:'#ff9a2a',s:2+rnd()*3,g:.05,sh:4});}
}
function dropItem(x,y,k){items.push({x,y,k,vy:-5,py:y,t:0});}

let blurX=0,blurY=0;
function boom(x,y,r,dmg,own){
  if(ex.length<16)ex.push({x,y,r,t:0,sd:rnd()});
  embers(x,y,Math.min(14,4+(r>>3)),2+r*.06);
  if(r>=36)sparks(x,y,Math.min(10,r>>3));
  smoke(x,y-r*.3,r>=50?4:2,r*.5);
  if(y>GY-r*1.1)for(let i=0;i<Math.min(10,r>>2);i++)part.push({x:x+(rnd()-.5)*r*1.2,y:GY-2,vx:(rnd()-.5)*4,vy:-1-rnd()*2.5,l:24+rnd()*14,m:38,c:'#e6c47e',s:2+rnd()*3,g:.12});
  sfx('boom');
  shake=Math.max(shake,r>=100?18:r>60?10:5);
  if(r>=90){fw=Math.max(fw,8);blurX=x;blurY=y;}
  if(own===1){
    for(let i=0;i<en.length;i++){
      const e=en[i];
      if(e.dead>0||e.dying||e.rm)continue;
      const dx=Math.abs(e.x-x)-e.w/2,dy=Math.abs(e.y-e.h/2-y)-e.h/2;
      const mx=Math.max(dx,0),my=Math.max(dy,0);
      if(mx*mx+my*my<r*r)hurtEnemy(e,dmg);
    }
    for(let i=0;i<pows.length;i++){
      const w=pows[i];
      if(w.st===0&&Math.abs(w.x-x)<r*.6&&Math.abs(w.y-y)<r)freePow(w);
    }
  }else if(own===0){
    boomP(x,y,r);
    if(P2)withP2(()=>boomP(x,y,r));
  }
}
function boomP(x,y,r){
  if(P.dead>0)return;
  const q=pbox();
  const dx=Math.max(q[0]-x,0,x-(q[0]+q[2])),dy=Math.max(q[1]-y,0,y-(q[1]+q[3]));
  if(dx*dx+dy*dy<r*r)hitPlayer(1);
}
function hitPlayer(d){
  const p=P;
  if(p.dead>0||p.inv>0)return;
  if(p.zom>0){
    p.zhp--;p.inv=45;sfx('hurt');shake=Math.max(shake,4);puff(p.x,p.y-30,8,'#6a8a4a',3,22);
    if(p.zhp<=0){p.zom=0;p.inv=90;}
    return;
  }
  if(p.tank){
    p.tank.hp--;p.inv=CHR.tv||30;sfx('hurt');shake=Math.max(shake,6);
    if(p.tank.hp<=0){
      boom(p.x,p.y-30,90,0,2);debris(p.x,p.y-30,12,['#4a5a3a','#2a2a30','#6a6a78'],1.2);
      p.tank=null;p.inv=100;p.vy=-9;p.g=false;p.slide=0;
    }
    return;
  }
  p.dead=110;p.vy=-9;p.vx=-p.face*2;lives--;p.slide=0;powN=0;
  sfx('die');
  puff(p.x,p.y-26,12,'#b11',4,30);
  sparks(p.x,p.y-30,5);
}
function hurtEnemy(e,d){
  if(e.dead>0||e.dying||e.rm)return;
  e.hp-=d;
  if(e.k<8||e.k>9||frame-(e.ff||-99)>12){e.fl=4;e.ff=frame;}
  sfx('hit');
  if(e.k===2||e.k===3||e.k===8||e.k===9||e.k===4||e.k===10||e.k===11)sparks(e.x+(rnd()-.5)*e.w*.5,e.y-e.h*(.25+rnd()*.5),e.k===9?4:3);
  else if(e.k===5)puff(e.x,e.y-28,2,'#6a8a4a',2,14);
  else if(e.k<2)puff(e.x,e.y-30,2,'#b11',2.5,14);
  if(e.hp<=0)killEnemy(e);
}
function killEnemy(e){
  score+=e.sc;
  if(e.k===9){
    e.dying=1;e.dt=0;bul.length=0;boss=null;bmb=null;hz.length=0;
    for(let i=0;i<en.length;i++){const o=en[i];if(o!==e&&o.k!==9&&o.dead<=0)hurtEnemy(o,99);}
  }else if(e.k===0||e.k===1||e.k===5||e.k===11){
    e.dead=46;e.dv=rnd()<.35?1:0;e.vx=-(e.face||1)*(e.dv?1.6:3.4);e.vy=e.dv?-3:-7;
    puff(e.x,e.y-26,e.k===5?12:8,e.k===5?'#5a8a3a':'#b11',3.5,26);
    if(e.k===5)debris(e.x,e.y-30,5,['#6a7a58','#3a4a3a','#8a9a70'],.7);
    const dr=rnd();
    if(dr<.05)dropItem(e.x,e.y-30,dr<.035?'B':'H');
    else if(dr<.2)dropItem(e.x,e.y-30,'M');
    sfx('die2');
  }else if(e.k===6||e.k===7){
    boom(e.x,e.y-16,e.k===6?55:30,1,e.k===6?0:2);e.rm=true;
    if(rnd()<.2)dropItem(e.x,e.y-20,rnd()<.6?'G':'B');
  }else if(e.k===8){
    dropItem(e.x,e.y-60,['L','C','F','S','R','I','D','V'][(rnd()*8)|0]);dropItem(e.x+30,e.y-60,'B');
    e.wr=1;e.dying=1;boom(e.x,e.y-70,60,0,2);debris(e.x,e.y-90,12,['#4a5a3a','#2a2a30','#6a6a78'],1.2);
  }else{
    if(rnd()<.22)dropItem(e.x,e.y-40,['S','R','F','L','C','H','I','D','V','Y'][(rnd()*10)|0]);
    if(e.k===4||e.k===12){
      boom(e.x,e.y-22,e.k===4?50:36,0,2);debris(e.x,e.y-24,9,e.k===4?['#c8503a','#8a2a1a','#e8805a']:['#4a9a3a','#2a6a22','#b8e08a'],1);e.rm=true;
    }else if(e.k===2||e.k===10){
      e.wr=1;e.dying=1;e.vy=-1.5;e.vx=(rnd()-.5)*3;e.rot=0;boom(e.x,e.y-26,44,0,2);debris(e.x,e.y-26,6,['#5b3a7a','#9fe8ff','#3a3a44'],.9);
    }else{
      e.wr=1;e.dying=1;boom(e.x,e.y-e.h*.6,50,0,2);debris(e.x,e.y-e.h*.7,8,['#4a5a3a','#2a2a30','#6a6a78'],1.1);
    }
  }
}
function freePow(w){
  if(w.st!==0)return;
  w.st=1;w.t=0;w.dir=-1;w.ox=w.x;w.f=-1;sfx('pick');score+=500;powN++;
  debris(w.x,w.y-24,6,['#8a6a3a','#b58c4c','#5e4626'],.7);sparks(w.x,w.y-30,6);
}

function aimV(p,tk){
  let ax=(inp.right?1:0)-(inp.left?1:0),ay=inp.up?-1:(inp.down&&(tk||!p.g)?1:0);
  if(!ax&&(!ay||(tk&&ay>0&&p.g)))ax=p.face;
  if(ax&&ay){ax*=.7071;ay*=.7071;}
  AV[0]=ax;AV[1]=ay;
}
