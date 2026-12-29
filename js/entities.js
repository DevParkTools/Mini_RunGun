function newPlayer(x){
  return{x,y:GY,vx:0,vy:0,py:GY,face:1,g:true,crouch:false,slide:0,inv:120,melee:0,cd:0,cd2:0,dead:0,wp:0,ammo:0,bombs:CHR.bombs,anim:0,tank:null,nb:0,aimUp:false,flash:0,drop:0,zom:0,zhp:0,stk:[]};
}
function mkEnemy(k,x,r){
  let e;
  if(k===0)e={k:0,x,y:GY,w:24,h:50,hp:2,vx:0,vy:0,py:GY,face:-1,st:0,t:0,n:0,r:r?1:0,ds:260+rnd()*140,anim:0,dead:0,fl:0,fz:0,sc:100,hold:false,rm:false};
  else if(k===1)e={k:1,x,y:GY,w:30,h:38,hp:3,vx:0,vy:0,py:GY,face:-1,t:0,cd:90+rnd()*60,dead:0,fl:0,fz:0,sc:200,anim:0,rm:false};
  else if(k===10)e={k:10,x,y:190+rnd()*50,w:34,h:24,hp:2,t:0,anim:rnd()*6,fl:0,fz:0,sc:200,rm:false,dead:0,ph:rnd()*6,rot:0};
  else if(k===11)e={k:11,x,y:GY,w:28,h:52,hp:5,vx:0,vy:0,py:GY,face:-1,t:0,cd:100+rnd()*70,dead:0,fl:0,fz:0,bl:0,sc:300,anim:0,rm:false};
  else if(k===12)e={k:12,x,y:GY,w:40,h:42,hp:3,vx:0,vy:0,face:-1,t:0,cd:50+rnd()*50,dead:0,fl:0,fz:0,sc:150,jp:0,ch:0,rm:false};
  else if(k===2)e={k:2,x,y:180,w:110,h:50,hp:14,t:0,anim:0,n:0,fl:0,fz:0,sc:1500,rm:false,dead:0};
  else if(k===3)e={k:3,x,y:GY,w:96,h:64,hp:18,t:0,anim:0,face:-1,fl:0,fz:0,sc:1200,rm:false,dead:0};
  else if(k===4)e={k:4,x,y:GY,w:56,h:38,hp:5,vx:0,vy:0,py:GY,face:-1,t:0,cd:80+rnd()*70,anim:0,fl:0,fz:0,sc:300,rm:false,dead:0};
  else if(k===5)e={k:5,x,y:GY,w:24,h:50,hp:3,vx:0,vy:0,py:GY,face:-1,t:0,anim:rnd()*6,fl:0,fz:0,sc:150,rm:false,dead:0};
  else if(k===6)e={k:6,x,y:150+rnd()*230,w:34,h:34,hp:2,t:0,anim:rnd()*6,fl:0,fz:0,sc:150,rm:false,dead:0,vx:0,vy:0};
  else if(k===8)e={k:8,x,y:GY,w:110,h:136,hp:45,t:0,anim:0,face:-1,fl:0,fz:0,sc:3000,rm:false,dead:0};
  else e={k:7,x,y:110+rnd()*180,w:30,h:22,hp:1,t:0,anim:rnd()*6,fl:0,fz:0,sc:120,rm:false,dead:0,vx:0,vy:0};
  en.push(e);
  return e;
}
function initLevel(){
  const M=MS[mis];
  WATER=!!M.wat;LEN=M.len;CAMMAX=LEN-W;route=-1;routeT=0;route2=-1;route2T=0;FLY=null;
  plats=[];spawns=[];items=[];pows=[];tanks=[];decor=[];rush=null;
  const R=rng(7+mis*31),fx=M.fx,fe=M.fx+M.fl,F=FK[mis];
  for(let x=900,i=0;x<LEN-1500;x+=850,i++){
    if(x>fx-260&&x<fe)continue;
    plats.push({x,y:i%2?340:350,w:180+((i*37)%70)});
  }
  for(let x=fx+60,i=0;x<fe-120;x+=240,i++)plats.push({x,y:i%4===2?312:345,w:240,hi:true});
  plats.push({x:fx-30,y:398,w:100},{x:fx+10,y:372,w:100});
  const f2=fe+600,f2e=f2+900;
  for(let i=plats.length-1;i>=0;i--)if(!plats[i].hi&&plats[i].x+plats[i].w>f2-40&&plats[i].x<f2e)plats.splice(i,1);
  for(let x=f2+60;x<f2e-120;x+=240)plats.push({x,y:330,w:240,hi:true});
  plats.push({x:f2-30,y:398,w:100},{x:f2+10,y:370,w:100});
  const pickM=mx=>{const t=mx.reduce((a,b)=>a+b[1],0);let r=R()*t;for(let i=0;i<mx.length;i++){r-=mx[i][1];if(r<0)return mx[i][0];}return 0;};
  for(let x=800;x<LEN-1100;x+=M.dn+Math.floor(R()*120)){
    if(x>fx&&x<fe){spawns.push({x,k:pickM(F.lm),r:R()<.3?1:0,rt:0},{x:x+40,k:pickM(F.hm),r:R()<.3?1:0,rt:1});continue;}
    if(x>f2&&x<f2e){spawns.push({x,k:pickM(F.hm),r:1,rt:3},{x:x+40,k:pickM(F.lm),r:0,rt:2},{x:x+90,k:pickM(F.lm),r:1,rt:2});continue;}
    spawns.push({x,k:pickM(M.mix),r:R()<.3?1:0});
  }
  const hf=[.28,.38,.5,.62,.74,.86];
  for(let i=0;i<hf.length;i++){
    const hx=Math.floor(LEN*hf[i]),sd={x:hx,k:M.hv[i%2]};
    if(hx>fx&&hx<fe){sd.rt=0;spawns.push({x:hx,k:M.hv.indexOf(2)>=0?2:10,rt:1});}
    spawns.push(sd);
  }
  {const tl=TH_DEC[M.th],dr=rng(91+mis*13);
    for(let x=420;x<LEN-900;x+=200+Math.floor(dr()*340)){const dx=x+Math.floor(dr()*60),dk=tl[Math.floor(dr()*tl.length)];if(dx>fx-100&&dx<fe+100)continue;decor.push({x:dx,k:dk});}
    for(let x=fx+40;x<fe;x+=110+Math.floor(dr()*90))decor.push({x,k:F.ld[Math.floor(dr()*F.ld.length)]});
    let dk=0;for(const q of plats)if(q.hi&&dk++%2===0)decor.push({x:q.x+q.w/2,k:F.hd[dk%F.hd.length],dy:q.y-GY});}
  spawns.sort((a,b)=>a.x-b.x);
  sp=0;
  const pi=['H','I','R','Y','U','V','S','D'],pf=[.18,.36,.52,.68,.8];
  for(let i=0;i<5;i++)pows.push({x:Math.floor(LEN*pf[i]),y:GY,item:pi[(i+mis*2)%8],st:0,t:0,anim:0});
  let hi=0;
  for(const q of plats)if(q.hi&&(hi++%2===0))pows.push({x:q.x+q.w/2,y:q.y,item:pi[(hi+mis)%8===4?5:(hi+mis)%8],st:0,t:0,anim:0});
  const TK=[['c','w','t'],['t','e','w'],['s','s','s'],['c','e','o'],['w','o','t']][mis];
  tanks=[{x:Math.floor(LEN*.3),y:GY,k:TK[0]},{x:Math.floor(LEN*.66),y:GY,k:TK[1]},{x:LEN-1100,y:GY,k:TK[2]}];
  tanks.push({x:f2+260,y:GY,k:WATER?'s':['o','c','s','e','c'][mis]});
  pows.push({x:f2+420,y:330,item:'Y',st:0,t:0,anim:0},{x:f2+700,y:330,item:'U',st:0,t:0,anim:0});
  lockX=-1;curEv=null;hz=[];hzT=0;goT=0;bmb=null;wpT=0;fw=0;
  const x3=Math.max(fe+1100,LEN-1700);
  evs=[{x:fx-700},{x:fe+400},{x:x3}].map(v=>({x:v.x,done:false,rd:0,q:0,t:0}));
  zones=[{a:900,b:1700},{a:fx+200,b:fx+1000}];
  for(const q of plats){
    if(q.hi)continue;
    const e=mkEnemy(0,q.x+q.w/2,0);
    e.y=q.y;e.py=q.y;e.hold=true;
  }
  let dg=0;
  for(const q of plats){
    if(!q.hi)continue;
    if(dg++%3===1){const e=mkEnemy(0,q.x+q.w/2,0);e.y=q.y;e.py=q.y;e.hold=true;}
  }
}
function startMission(n){
  if(P2){const a=CHR;CHR=P2.chr;P2.p=newPlayer(70);CHR=a;}
  mis=n;bul=[];en=[];part=[];ex=[];powN=0;idleT=0;progX=0;
  bossOn=false;boss=null;clearT=0;shake=0;bannerT=0;cam=0;lockX=-1;
  const o=P;
  P=newPlayer(110);
  if(o){P.wp=o.wp;P.ammo=o.ammo;P.stk=o.stk||[];P.bombs=Math.max(o.bombs,CHR.bombs);}
  initLevel();
  mcT=0;st='card';
}
function newGame(){
  P2=null;FLY=null;
  mis=0;powN=0;score=0;lives=3;credits=3;cam=0;bul=[];en=[];part=[];ex=[];items=[];
  bossOn=false;boss=null;clearT=0;shake=0;bannerT=0;
  P=newPlayer(110);P.y=-200;P.g=false;P.inv=0;progX=0;idleT=0;
  initLevel();
  dropT=0;landT=0;chuteX=0;dropFast=false;
  st='drop';
}
function respawn(){
  P=newPlayer(cam+90);
  P.y=WATER?120:-30;P.vy=0;P.inv=150;
}

function land(o,py){
  if(o.vy<0)return false;
  let gy=GY;
  if(!o.drop){
    for(let i=0;i<plats.length;i++){
      const q=plats[i];
      if(o.x>q.x-6&&o.x<q.x+q.w+6&&py<=q.y+.5&&o.y>=q.y&&q.y<gy)gy=q.y;
    }
  }
  if(o.y>=gy){o.y=gy;o.vy=0;return true;}
  return false;
}
function disc(x,y,r,g){
  if(!g||g===cx){cx.beginPath();cx.arc(x,y,Math.max(0,r),0,6.2832);cx.fill();return;}
  const q=1/SC;
  for(let dy=-r;dy<r;dy+=q){const h=Math.sqrt(Math.max(0,r*r-(dy+q/2)*(dy+q/2)));g.fillRect(x-h,y+dy,h*2,q);}
}
