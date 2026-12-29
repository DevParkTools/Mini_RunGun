const STARS=Array.from({length:90},(_,i)=>[(i*263)%W,(i*137)%H,1+(i%3)]);
function ship(i){return{i,x:120,y:H/2-40+i*90,inv:150,hp:4,cd:0,bombs:10};}
function startFly(){
  st='fly';bannerT=0;FLY={t:0,s:[ship(0)],en:[],b:[],eb:[],boss:null,die:0};
  if(P2)FLY.s.push(ship(1));
  en=[];bul=[];part=[];ex=[];items=[];rush=null;boss=null;bossOn=false;clearT=0;cam=0;P.dead=0;P.tank=null;sfx('pick');
}
function flyHit(sh){
  if(sh.inv>0)return;
  sh.hp--;sh.inv=60;sfx('hurt');shake=Math.max(shake,6);
  if(sh.hp>0)return;
  boom(sh.x,sh.y,80,0,2);sfx('die');
  if(sh.i===0){lives--;powN=0;if(lives<0){st='cont';contT=600;return;}}
  else if(P2){P2.l--;if(P2.l<0){P2=null;FLY.s.length=1;return;}}
  sh.hp=4;sh.inv=180;sh.x=120;
}
function updFly(){
  const F=FLY;F.t++;
  if(!P2&&inp2.fire&&!prv2.fire){joinP2();F.s.push(ship(1));}
  for(const sh of F.s){
    const k=sh.i?inp2:inp,o=sh.i?prv2:prv;
    sh.x=clamp(sh.x+(k.right-k.left)*6,50,W-60);sh.y=clamp(sh.y+(k.down-(k.up||k.jump))*5.5,50,H-50);
    if(sh.inv>0)sh.inv--;
    if(sh.cd>0)sh.cd--;
    if(k.fire&&sh.cd<=0){F.b.push({x:sh.x+50,y:sh.y-6,vy:0},{x:sh.x+50,y:sh.y+10,vy:0});if(F.t%24<6)F.b.push({x:sh.x+40,y:sh.y,vy:-3},{x:sh.x+40,y:sh.y,vy:3});sh.cd=6;sfx('shot');}
    if(k.bomb&&!o.bomb&&sh.bombs>0){
      sh.bombs--;F.eb=[];fw=10;
      for(const e of F.en){e.hp=0;boom(e.x,e.y,50,0,2);}
      if(F.boss)F.boss.hp-=14;
      boom(sh.x+200,sh.y,130,0,2);
    }
  }
  if(F.t<1500){
    if(F.t%28===0)F.en.push({x:W+40,y:70+rnd()*(H-160),y0:0,hp:2,k:0,t:0});
    if(F.t%110===55)F.en.push({x:W+40,y:70+rnd()*(H-160),hp:5,k:1,t:0});
  }else if(F.t===1600){F.boss={x:W+200,y:H/2,hp:260,mx:260,t:0,fl:0};sfx('die2');}
  for(let i=F.en.length-1;i>=0;i--){
    const e=F.en[i];e.t++;
    const tg=F.s[e.t%F.s.length];
    if(e.k===0){e.x-=4.2;e.y+=Math.sin(e.t*.08)*2.4;}
    else{e.x-=2.2;e.y+=clamp(tg.y-e.y,-1.4,1.4);}
    if(e.t%80===40&&e.x<W){const a=Math.atan2(tg.y-e.y,tg.x-e.x);F.eb.push({x:e.x,y:e.y,vx:Math.cos(a)*4.6,vy:Math.sin(a)*4.6});}
    for(const sh of F.s)if(Math.abs(sh.x-e.x)<44&&Math.abs(sh.y-e.y)<24){flyHit(sh);e.hp=0;}
    if(e.hp<=0){boom(e.x,e.y,36,0,2);score+=200;F.en.splice(i,1);}
    else if(e.x<-60)F.en.splice(i,1);
  }
  const B=F.boss;
  if(B){
    B.t++;if(B.fl>0)B.fl--;
    if(B.hp>0){
      if(B.x>W-190)B.x-=3;else B.y=H/2+Math.sin(B.t*.018)*150;
      const ph=B.hp>B.mx*.66?0:B.hp>B.mx*.33?1:2,mx=B.x-90,my=B.y;
      if(B.x<=W-180){
        const tg=F.s[(B.t>>6)%F.s.length],a=Math.atan2(tg.y-my,tg.x-mx);
        if(ph===0&&B.t%55===0)for(let d=-2;d<=2;d++)F.eb.push({x:mx,y:my,vx:Math.cos(a+d*.22)*4.4,vy:Math.sin(a+d*.22)*4.4});
        if(ph===1&&B.t%100<36&&B.t%9===0)F.eb.push({x:mx,y:my-30,vx:Math.cos(a)*7,vy:Math.sin(a)*7},{x:mx,y:my+30,vx:Math.cos(a)*7,vy:Math.sin(a)*7});
        if(ph===2&&B.t%7===0){const sp=B.t*.21;for(let d=0;d<3;d++)F.eb.push({x:B.x,y:B.y,vx:Math.cos(sp+d*2.09)*3.8,vy:Math.sin(sp+d*2.09)*3.8});}
      }
      for(const sh of F.s)if(Math.abs(sh.x-B.x)<100&&Math.abs(sh.y-B.y)<80)flyHit(sh);
    }else{
      F.die++;
      if(F.die%10===1)boom(B.x+(rnd()-.5)*170,B.y+(rnd()-.5)*150,70,0,2);
      F.eb=[];
      if(F.die>130){score+=20000;cBonus=powN*1000;score+=cBonus;st='clear';overT=0;FLY=null;cam=0;return;}
    }
  }
  for(let i=F.b.length-1;i>=0;i--){
    const b=F.b[i];b.x+=14;b.y+=b.vy;
    let rm=b.x>W+20;
    for(const e of F.en)if(!rm&&e.hp>0&&Math.abs(b.x-e.x)<30&&Math.abs(b.y-e.y)<20){e.hp--;rm=true;sfx('hit');}
    if(!rm&&B&&B.hp>0&&Math.abs(b.x-B.x)<80&&Math.abs(b.y-B.y)<90){B.hp--;B.fl=3;rm=true;}
    if(rm)F.b.splice(i,1);
  }
  for(let i=F.eb.length-1;i>=0;i--){
    const b=F.eb[i];b.x+=b.vx;b.y+=b.vy;
    let rm=b.x<-20||b.x>W+20||b.y<-20||b.y>H+20;
    for(const sh of F.s)if(!rm&&Math.abs(b.x-sh.x)<26&&Math.abs(b.y-sh.y)<12){flyHit(sh);rm=true;}
    if(rm)F.eb.splice(i,1);
  }
  updParts();
  if(shake>0)shake*=.86;
  if(fw>0)fw--;
}
let flyAir=null;
function drawFlyAir(t){
  if(!flyAir)flyAir=[DPGfx.sky({top:'#3f97e6',low:'#e2f4ff',sun:'#fff4cc',x:.72,y:.2,mie:.6}),DPGfx.cloud(4,'#ffffff','#9ab8de'),DPGfx.cloud(9,'#ffffff','#86a8d6'),DPGfx.cloud(21,'#ffffff','#a8c4e6')];
  cx.drawImage(flyAir[0],0,-OY,W,VH);
  for(let i=0;i<7;i++){
    const z=i/6,w=220+z*330,v=.5+z*2.2;
    const x=W-((t*v+i*271)%(W+w));
    cx.globalAlpha=.6+z*.35;
    cx.drawImage(flyAir[1+i%3],x,40-OY+((i*97)%300)*VH/H+z*(90+OY),w,w*.5);
  }
  cx.globalAlpha=1;
  DPGfx.flare(cx,W*.72,VH*.2-OY,W*.45,H*.55,95,.6,'#fff0c0');
}
const FLYBG=['#5ab0ea','#72bff0','#8accf4','#a2d8f8','#bae4fb','#d2effd'];
function drawFly(){
  const F=FLY;
  if(DPGfx.on)drawFlyAir(F.t);
  else{
    for(let i=0;i<6;i++){cx.fillStyle=FLYBG[i];cx.fillRect(0,-OY+i*VH/6,W,VH/6+1);}
    cx.fillStyle='#7ec8f0';disc(W*.7-F.t*.05,H+OY+180,300);
  }
  for(const q of STARS){cx.fillStyle='#ffffff';cx.fillRect((q[0]-F.t*q[2]*2%W+W)%W,q[1],q[2]*3,2);}
  cx.save();if(shake>.5)cx.translate((rnd()-.5)*shake,(rnd()-.5)*shake);
  for(const e of F.en)blit(e.k?MINES[(frame>>3)&3][0]:DRONES[(frame>>2)&3],e.x,e.y+(e.k?0:12));
  const B=F.boss;
  if(B)blit(BOSSN[1][B.hp<B.mx*.5?1:0],B.x,B.y+125,B.fl>0&&B.hp>0);
  for(const sh of F.s){
    if(sh.inv>0&&((frame>>2)&1))continue;
    const c=sh.i&&P2?P2.chr:CHR;
    blit(SN[c.pal.k||PAL_P.k].to,sh.x+2,sh.y+16);
    blit(FLYERS[(frame>>2)&3],sh.x,sh.y+28);
    if(F.s.length>1)T(sh.i?'2P':'1P',sh.x,sh.y-44,13,'#7af0ff','center','#2b1d1a',1.5);
    for(let i=0;i<sh.hp;i++){cx.fillStyle='#48e868';cx.fillRect(sh.x-24+i*12,sh.y+24,10,5);}
  }
  cx.fillStyle='#ffe066';for(const b of F.b)cx.fillRect(b.x-10,b.y-2,20,4);
  for(const b of F.eb){cx.fillStyle='#ff3a5a';disc(b.x,b.y,7);cx.fillStyle='#ffe0e8';disc(b.x,b.y,3);}
  drawFx();
  cx.restore();
  if(fw>0&&DPGfx.on)DPGfx.radial(cx,F.s[0].x*RS,(F.s[0].y+OY)*RS,Math.min(.6,fw/13));
  cx.save();cx.translate(0,-OY);cx.scale(HS,HS);
  T('1P '+score,20,36,24,GLD,'left','#2a1204',2);
  T('목숨 '+Math.max(lives,0)+'   폭탄 '+F.s[0].bombs,20,66,16,LBL,'left','#2b1d1a',1.5);
  if(P2&&F.s[1])T('2P 목숨 '+Math.max(P2.l,0)+'   폭탄 '+F.s[1].bombs,HW-20,36,16,LBL,'right','#2b1d1a',1.5);
  if(F.t<180)T('살충제 타고 추격전! 이동 + 사격 + 폭탄',HW/2,120,28,GLD,'center','#2a1204',2);
  if(B&&B.hp>0){
    cx.fillStyle='#3a0c0c';cx.fillRect(HW/2-200,HH-36,400,14);
    cx.fillStyle='#e23b3b';cx.fillRect(HW/2-200,HH-36,400*clamp(B.hp/B.mx,0,1),14);
    T('날아다니는 여왕',HW/2,HH-48,14,LBL,'center','#2b1d1a',1.5);
  }
  cx.restore();
  if(st==='cont'){
    cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,0,W,H);
    T('이어하기  '+Math.ceil(contT/60),W/2,H/2,48,GLD,'center','#2a1204',3);
    T('점프(K / Space) · 엔터 / 화면 터치',W/2,H/2+60,22,LBL,'center','#2b1d1a',2);
  }else if(st==='over'){
    cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,0,W,H);
    T('집 비워 주기',W/2,H/2,64,GLD,'center','#2a1204',3);
  }
}
