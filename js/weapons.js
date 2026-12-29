function shootP(p){
  let dx=p.ax,dy=p.ay,mx,my;
  if(p.aimUp){mx=p.x+p.face*5;my=p.y-66;}
  else if(!dx&&dy>0){mx=p.x;my=p.y-4;}
  else{const L=dy?28:20;mx=p.x+dx*L;my=p.y-(p.crouch?18:36)+dy*L;}
  const w=p.wp;
  if(w===0){
    mk(mx,my,dx*11,dy*11,0,1,1,70);p.cd=CHR.cd;sfx('shot');
    part.push({x:p.x-p.face*2,y:my,vx:-p.face*(.8+rnd()*.6),vy:-2.2-rnd(),l:24,m:24,c:'#e8b830',s:2,g:.3,sh:1,r:0,vr:.4});
    puff(mx,my,1,'#cfcfcf',.8,10,-.03);
  }
  else if(w===1){
    mk(mx,my+(dx?(rnd()-.5)*3:0),dx*16+(dx?0:(rnd()-.5)*2),dy*16+(dy?0:(rnd()-.5)*2),14,1,1,60);p.cd=4;p.ammo--;sfx('hmg');
    if((p.ammo&1)===0)part.push({x:p.x-p.face*4,y:my-2,vx:-p.face*(.6+rnd()*.8),vy:-2.4-rnd(),l:22,m:22,c:'#e8b830',s:2,g:.3});
  }
  else if(w===2){
    for(let i=-2;i<=2;i++){
      const a=i*.09,c=Math.cos(a),s=Math.sin(a);
      mk(mx,my,(dx*c-dy*s)*10,(dx*s+dy*c)*10,2,1,1,26);
    }
    p.cd=26;p.ammo--;sfx('shotgun');
    part.push({x:p.x-p.face*2,y:my,vx:-p.face*(.7+rnd()*.5),vy:-2.6-rnd(),l:30,m:30,c:'#d8342a',s:3.5,g:.3,sh:1,r:0,vr:.3});
  }else if(w===7){
    const b=mk(mx,my,(dx||p.face)*7,dy*7,19,1,4,110,.6,44);p.cd=20;p.ammo--;sfx('throw');
  }else if(w===8){
    const b=mk(mx,my,(dx||p.face*.4)*6,dy*9+1,20,1,3,140,.5,40);b.n=0;p.cd=14;p.ammo--;sfx('throw');
  }else if(w===3){mk(mx,my,dx*8,dy*8,1,1,3,90,0,64);p.cd=24;p.ammo--;sfx('rlaunch');smoke(p.x-p.face*10,my+4,3,8,'#cfcfcf');}
  else if(w===4){
    for(let i=0;i<2;i++)mk(mx,my+(rnd()-.5)*4,dx*(6.5+rnd()*1.5)+(dy?(rnd()-.5):0),dy*(6.5+rnd()*1.5)+(dx?(rnd()-.5)*1.2:0),9,1,1,17);
    p.cd=3;p.ammo--;sfx('flame');
  }else if(w===5){
    const b=mk(mx,my,dx*22,dy*22,10,1,2,34);b.h=[];
    p.cd=7;p.ammo--;sfx('laser');
  }else{
    for(let i=-1;i<=1;i+=2)mk(mx,my,dx*3+i*1.5,dy*3-2.5*(dy?0:1),11,1,2,150);
    p.cd=14;p.ammo--;sfx('chaser');
  }
  if(CHR.rf&&p.wp>0)p.cd=Math.max(2,Math.round(p.cd*CHR.rf));
  if(p.ammo<=0&&p.wp>0)dropWpn();
  p.flash=3;
}
function tryMelee(p,r){
  for(let i=0;i<en.length;i++){
    const e=en[i];
    if(e.dead>0||e.dying||e.rm||(e.k>1&&e.k!==4&&e.k!==5&&e.k!==11&&e.k!==12))continue;
    const dx=e.x-p.x;
    if((dx*p.face>-14)&&Math.abs(dx)<r+e.w*.25&&Math.abs(e.y-p.y)<48){
      if(dx*p.face<0)p.face=-p.face;
      hurtEnemy(e,(CHR.md||4)*(p.fat>0?2:1));p.melee=18;p.cd=18;p.flash=0;sfx('knife');
      sparks(e.x-p.face*e.w*.3,e.y-e.h*.55,7);puff(e.x,e.y-e.h*.5,3,'#e8e8f0',2.4,12);shake=Math.max(shake,3);
      return true;
    }
  }
  for(let i=0;i<pows.length;i++){
    const w=pows[i];
    if(w.st===0&&Math.abs(w.x-p.x)<r+4&&Math.abs(w.y-p.y)<45){freePow(w);p.melee=18;p.cd=18;sfx('knife');sparks(w.x,w.y-30,6);return true;}
  }
  return false;
}
function shootT(p){
  const ax=p.ax,ay=p.ay,tk=p.tank.k,pv={t:[19,-44,46],w:[34,-72,52],s:[50,-31,30],c:[8,-46,46],e:[14,-58,46],o:[8,-46,46]}[tk];
  const px=p.x+p.face*pv[0],py=p.y+pv[1];
  let tx=px+ax*pv[2],ty=py+ay*pv[2];
  if(inp.fire&&p.cd<=0){
    const vk=tk==='t'||tk==='e'?15:tk==='w'||tk==='c'||tk==='o'?16:17;
    let avy=ay*12,nd=1e9,ty0=ty;
    if(Math.abs(ay)<.2){
      let tg=null;
      for(let i=0;i<en.length;i++){
        const e=en[i];
        if(e.dead>0||e.dying||e.rm||e.k===9)continue;
        const dx=(e.x-px)*(ax>0?1:-1);
        if(dx<-24||dx>480||dx>=nd)continue;
        if(e.y-e.h/2<ty-28)continue;
        nd=dx;tg=e;
      }
      if(tg){
        const cy=tg.y-tg.h*.45;
        avy=clamp((cy-ty)/Math.max(70,nd)*12,-2,9);
        if(nd<pv[2]+34){tx=px+ax*8;ty=py;}
      }
    }
    if(tk==='e')mk(tx,ty,ax*12,avy,15,1,4,60);else if(vk===16){mk(tx-ay*4,ty+ax*4+(ay?0:0),ax*12,avy,vk,1,1,60);mk(tx+ay*4,ty-ax*4,ax*12,avy,vk,1,1,60);}
    else mk(tx,ty,ax*12+(rnd()-.5)*.5,avy+(rnd()-.5)*.5,vk,1,1,60);
    p.cd=tk==='e'?16:tk==='o'?9:vk===16?7:5;p.flash=2;sfx('shot');
  }
  if(press('bomb')&&p.cd2<=0){
    const sb=mk(tx,ty,ax*8,ay*8-(ay>=0?2:0),5,1,8,120,ay>0?.3:.18,70);
    sb.sk=tk;p.cd2=34;sfx('rocket');
  }
}
