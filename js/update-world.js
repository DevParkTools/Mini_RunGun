function updEnemies(){
  for(let i=en.length-1;i>=0;i--){
    const e=en[i];
    if(e.fl>0)e.fl--;
    if(e.fz>0)e.fz--;
    if(P2&&P2.p.dead<=0&&(P.dead>0||Math.abs(P2.p.x-e.x)<Math.abs(P.x-e.x)))withP2(()=>aiOne(e));
    else aiOne(e);
    if(e.rm||(e.k!==9&&e.x<cam-260)){en[i]=en[en.length-1];en.pop();}
  }
}
function burn(x){for(let i=-2;i<=2;i++){const f=mk(x+i*20,GY-8,i*.25,0,22,1,1,70-Math.abs(i)*8);f.h=[];}sfx('flame');}
function foeHit(b){
  if(P.dead>0)return false;
  const q=pbox();
  const hit=b.k===8?ov(b.x-16,b.y-14,32,28,q[0],q[1],q[2],q[3]):b.x>q[0]&&b.x<q[0]+q[2]&&b.y>q[1]&&b.y<q[1]+q[3];
  if(!hit)return false;
  if(b.ex)boom(b.x,b.y,b.ex,0,0);else hitPlayer(1);
  return b.k!==8;
}
function updBullets(){
  for(let i=bul.length-1;i>=0;i--){
    const b=bul[i];
    if(!b)continue;
    b.x+=b.vx;b.y+=b.vy;b.l--;
    if(b.g)b.vy+=b.g;
    if(b.k===12){
      const a=Math.atan2(P.y-30-b.y,P.x-b.x),ca=Math.atan2(b.vy,b.vx);
      let da=a-ca;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;
      const na=ca+clamp(da,-.04,.04);
      b.vx=Math.cos(na)*4.2;b.vy=Math.sin(na)*4.2;
      if((frame&3)===0)puff(b.x,b.y,1,'#cfefff',.5,14,0);
    }
    if((b.k===1||b.k===5)&&(frame&1)===0)puff(b.x,b.y,1,'#bbb',.6,16,0);
    let rm=b.l<=0||b.x<cam-60||b.x>cam+W+60||b.y<-160;
    if(!rm){
      if(b.own){
        if(b.k===11){
          let bd=1e9,bt=null;
          for(let j=0;j<en.length;j++){const e=en[j];if(e.dead>0||e.dying||e.rm||e.x<cam-20||e.x>cam+W+20)continue;const d=(e.x-b.x)*(e.x-b.x)+(e.y-e.h/2-b.y)*(e.y-e.h/2-b.y);if(d<bd){bd=d;bt=e;}}
          if(bt){
            const a=Math.atan2(bt.y-bt.h/2-b.y,bt.x-b.x),ca=Math.atan2(b.vy,b.vx);
            let da=a-ca;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;
            const na=ca+clamp(da,-.12,.12),sp2=Math.min(7.5,Math.hypot(b.vx,b.vy)+.25);
            b.vx=Math.cos(na)*sp2;b.vy=Math.sin(na)*sp2;
          }
        }
        for(let j=0;j<en.length;j++){
          const e=en[j];
          if(e.dead>0||e.dying||e.rm)continue;
          const bx0=b.x-b.vx,by0=b.y-b.vy;
          if(Math.max(b.x,bx0)>e.x-e.w/2-3&&Math.min(b.x,bx0)<e.x+e.w/2+3&&Math.max(b.y,by0)>e.y-e.h-b.tl&&Math.min(b.y,by0)<e.y+b.tl){
            if(e.k===11&&!e.nosh&&!b.ex&&b.k!==10&&b.k!==9&&b.k!==18&&b.k!==22&&Math.sign(b.vx)===-e.face&&Math.abs(b.vy)<Math.abs(b.vx)*.7){sparks(b.x,b.y,4);e.bl=8;sfx('hit');e.sd=(e.sd||0)+1;if(e.sd>=9){e.nosh=1;e.fz=0;debris(e.x+e.face*18,e.y-30,10,['#6a7a92','#9aaac2','#3a4252'],1.2);boom(e.x+e.face*18,e.y-30,22,0,2);shake=Math.max(shake,5);}rm=true;break;}
            if(b.k===10||b.k===18||b.k===22){if(b.h.indexOf(e)<0){b.h.push(e);hurtEnemy(e,b.dmg);}continue;}
            if(b.ex){boom(b.x,b.y,b.ex,b.dmg,1);if(b.k===21)burn(b.x);}else hurtEnemy(e,b.dmg);
            rm=true;break;
          }
        }
        if(!rm&&!b.ex&&b.k!==7){
          const bx1=b.x-b.vx,by1=b.y-b.vy;
          for(let j=0;j<pows.length;j++){
            const w=pows[j];
            if(w.st!==0)continue;
            if(Math.max(b.x,bx1)>w.x-16&&Math.min(b.x,bx1)<w.x+16&&Math.max(b.y,by1)>w.y-54&&Math.min(b.y,by1)<w.y+4){
              freePow(w);if(b.k!==10&&b.k!==9&&b.k!==18)rm=true;break;
            }
          }
        }
      }else{
        rm=foeHit(b);
        if(!rm&&P2)withP2(()=>{rm=foeHit(b);});
      }
    }
    if(!rm&&b.k===7&&b.own&&!b.bn&&b.y>=GY&&b.vy>0){b.bn=1;b.y=GY-1;b.vy=-b.vy*.38;b.vx*=.72;puff(b.x,GY-2,4,'#e6c47e',2,14,.1);sfx('hit');}
    if(b.k===19&&b.y>=GY-8){b.y=GY-8;b.vy=0;if((frame&3)===0)puff(b.x,GY-2,1,'#e6c47e',1,12,0);}
    if(b.k===20&&b.y>=GY-6&&b.vy>0&&b.n<3){b.n++;b.y=GY-6;b.vy=-6.2;sfx('hit');}
    if(!rm&&b.k!==8&&b.y>=GY&&b.vy>0){
      if(!b.ex)puff(b.x,GY-2,3,'#e6c47e',2,14,.1);
      if(b.ex)boom(b.x,GY,b.ex,b.dmg,b.own?1:0);
      if(b.k===21)burn(b.x);
      rm=true;
    }
    if(rm&&bul[i]===b){bul[i]=bul[bul.length-1];bul.pop();}
  }
}
function take(it){
  const q=P;
  if(!(it.ld&&q.dead<=0&&Math.abs(it.x-q.x)<30&&Math.abs(it.y-(q.y-26))<40))return false;
      sfx('pick');score+=200;
      if(it.k==='M')score+=500;
      else if(it.k==='G')score+=1000;
      else if(WAM[it.k])giveWeapon(q,WAM[it.k][0],WAM[it.k][1]);
      else if(it.k==='B')q.bombs+=10;
      else if(it.k==='V'){q.fire=10;q.bombs=Math.max(q.bombs,10);}
      else if(it.k==='Y'){q.fat=900;q.mum=0;q.zom=0;sfx('pick');}
      else lives++;
  return true;
}
function updItems(){
  for(let i=items.length-1;i>=0;i--){
    const it=items[i];
    it.t++;
    it.py=it.y;it.vy+=.4;it.y+=it.vy;
    it.drop=0;it.x=it.x;
    if(land(it,it.py))it.ld=1;
    let rm=take(it);
    if(!rm&&P2)withP2(()=>{rm=take(it);});
    if(it.t>1800)rm=true;
    if(rm){items[i]=items[items.length-1];items.pop();}
  }
}
function updPows(){
  for(let i=pows.length-1;i>=0;i--){
    const w=pows[i];
    w.anim+=.2;
    if(w.st!==0){w.py=w.y;w.vy=(w.vy||0)+.4;w.y+=w.vy;land(w,w.py);if(w.y>GY+160){pows.splice(i,1);continue;}}
    if(w.st===1){
      w.x+=w.dir*1.1;
      if(w.x<w.ox-70)w.dir=1;else if(w.x>w.ox+70)w.dir=-1;
      const r=P.dead<=0&&Math.abs(w.x-P.x)<44&&Math.abs(w.y-P.y)<50?P:P2&&P2.p.dead<=0&&Math.abs(w.x-P2.p.x)<44&&Math.abs(w.y-P2.p.y)<50?P2.p:null;
      if(r){w.st=2;w.t=0;w.f=r.x<w.x?-1:1;sfx('pick');}
      else if(w.x<cam-240||w.x>cam+W+240)pows.splice(i,1);
    }else if(w.st===2){
      w.t++;
      if(w.t===20)dropItem(w.x+w.f*14,w.y-34,w.item);
      if(w.t>36)w.x-=3;
      if(w.x<cam-80||w.x>cam+W+240)pows.splice(i,1);
    }
  }
}
function updParts(){
  for(let i=part.length-1;i>=0;i--){
    const p=part[i];
    p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.l--;
    if(p.sh===1){p.r+=p.vr;if(p.y>GY-3){p.y=GY-3;p.vy*=-.35;p.vx*=.7;p.vr*=.6;}}
    if(p.l<=0){part[i]=part[part.length-1];part.pop();}
  }
  for(let i=ex.length-1;i>=0;i--){
    ex[i].t++;
    if(ex[i].t>30){ex[i]=ex[ex.length-1];ex.pop();}
  }
}
