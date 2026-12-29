const SKYI=layer(W,HZ+4,g=>{
  const c=['#3f8ff0','#4a98f2','#56a1f4','#62aaf5','#70b3f6','#7fbcf7','#8fc6f8','#a0d0f9','#b2daf9','#c6e4f8','#dbecf2','#efeedc','#ffe9bd','#ffdc9a'];
  const n=c.length,bh=(HZ+4)/n;
  for(let i=0;i<n;i++){
    R(g,0,i*bh,W,bh+1,c[i]);
    if(i<n-1)for(let x=0;x<W;x+=1){const o=((x*7+i*13)%4);if(o<2)R(g,x,(i+1)*bh-1.5+(o?0:-.5),1,1,c[i+1]);}
  }
  const r=rng(77);
  for(let i=0;i<14;i++)R(g,r()*W,30+r()*150,1.5,1.5,'#d8f0ff');
  const sx=760,sy=96;
  for(let k=5;k>=1;k--){g.fillStyle=['#fff6d8','#fff0c0','#ffe8a8','#ffe092','#ffd980'][k-1];disc(sx,sy,30+k*14,g);}
  g.fillStyle='#fffbe8';disc(sx,sy,34,g);
  g.fillStyle='#fff3b8';disc(sx+2,sy+2,30,g);
  g.fillStyle='#fffdf2';disc(sx-5,sy-5,20,g);
});
const seaTop='#2c86c9';
function drawSea(){
  const y0=HZ,y1=GY;
  const n=14,bh=(y1-y0)/n;
  for(let i=0;i<n;i++){
    const t=i/n;
    const r=Math.round(40+t*14),gg=Math.round(120+t*34),b=Math.round(190+t*8);
    cx.fillStyle='rgb('+r+','+gg+','+b+')';cx.fillRect(0,y0+i*bh,W,bh+1);
  }
  cx.fillStyle='#bfe6ff';cx.fillRect(0,y0,W,1);
  const t=frame*.05;
  for(let i=0;i<64;i++){
    const k=i/64,yy=y0+3+k*(y1-y0-8);
    const sp=.4+k*1.4,w=6+k*26;
    const xx=((i*137.5+Math.sin(t*.4+i)*10-cam*(.2+k*.3))%(W+80)+W+80)%(W+80)-40;
    const lit=(Math.sin(t+i*1.7)>.1);
    cx.fillStyle=lit?'#d8f2ff':'#6ab3e6';
    cx.fillRect(xx,yy,w,sp<.8?.5:1);
    if(lit&&k>.4){cx.fillStyle='#ffffff';cx.fillRect(xx+w*.3,yy,w*.3,.5);}
  }
  for(let i=0;i<10;i++){
    const xx=((i*113-cam*.3+Math.sin(t+i)*6)%(W+60)+W+60)%(W+60)-30;
    cx.fillStyle='#e8f8ff';cx.fillRect(xx,y1-12+((i*5)%9),10+(i%3)*4,.5);
  }
  cx.fillStyle='#f6e1a8';cx.fillRect(0,y1-9,W,9);
  cx.fillStyle='#fff6d6';
  for(let x=0;x<W;x+=3){const o=Math.sin(x*.07+t*1.3)*2.5;cx.fillRect(x,y1-9+o+2,3,1);}
  cx.fillStyle='#ffffff';
  for(let x=0;x<W;x+=7){const o=Math.sin(x*.05+t*1.1+1)*2;cx.fillRect(x,y1-11+o,4,.5);}
}
function canv(w,h,fn){const c=document.createElement('canvas');c.width=w*SC;c.height=h*SC;const g=pix(c.getContext('2d'));g.scale(SC,SC);fn(g);return c;}
function bands(g,w,h,cols){
  const n=cols.length,bh=h/n;
  for(let i=0;i<n;i++){
    R(g,0,i*bh,w,bh+1,cols[i]);
    if(i<n-1)for(let x=0;x<w;x++){const o=(x*7+i*13)%4;if(o<2)R(g,x,(i+1)*bh-1.5+(o?0:-.5),1,1,cols[i+1]);}
  }
}
const BGC={};
function glowDisc(g,x,y,r,cols){for(let i=cols.length-1;i>=0;i--){g.fillStyle=cols[i];disc(x,y,r+i*12,g);}}
function buildNight(){
  const r=rng(301);
  const sky=canv(W,GY,g=>{
    bands(g,W,GY,['#04051a','#060824','#090c30','#0d1238','#141a46','#1e2456','#2c2c64','#3e3470','#58427a','#7a5282','#9a6288']);
    for(let i=0;i<150;i++){const b=r();R(g,r()*W,r()*260,b<.2?2:1,b<.2?2:1,b<.5?'#ffffff':'#9fb4e8');}
    glowDisc(g,190,96,40,['#fdf6d8','#d8d8f0','#a8a8d8','#7a7ac0','#5a5aa0']);
    g.fillStyle='#fdf8e4';disc(190,96,38,g);
    g.fillStyle='#e8e0c0';disc(178,86,10,g);disc(204,110,8,g);disc(200,80,5,g);
    g.fillStyle='#f4eed0';disc(176,82,26,g);
  });
  return{sky,far:BGI.night_far,mid:BGI.night_mid,gnd:BGI.night_gnd};
}
function drawBGNight(){
  drawRoom('night',260);
}
function buildSea(){
  const r=rng(401);
  const sky=canv(W,GY,g=>{
    bands(g,W,GY,['#08306a','#0a3a78','#0b4486','#0c4e92','#0e5a9e','#1068aa','#1276b4','#1584bc','#1a92c2','#22a0c6','#2aaec8']);
  });
  const rays=canv(W,GY,g=>{
    for(let i=0;i<7;i++){
      const x=60+i*150+r()*40,w=26+r()*34;
      g.fillStyle='rgba(190,240,255,'+(.05+r()*.05)+')';
      g.beginPath();g.moveTo(x,0);g.lineTo(x+w,0);g.lineTo(x+w-120,GY);g.lineTo(x-120-w*.4,GY);g.fill();
    }
  });
  return{sky,rays,far:BGI.sea_far,mid:BGI.sea_mid,gnd:BGI.sea_gnd};
}
function drawBGSea(){
  drawRoom('sea',260);
  for(let i=0;i<22;i++){
    const bx=((i*53.7+Math.sin(frame*.02+i)*8)%W+W)%W,by=GY-((frame*(.5+(i%5)*.22)+i*61)%GY),br=2+(i%4);
    cx.fillStyle='rgba(215,245,255,.55)';disc(bx,by,br);
    cx.fillStyle='rgba(20,90,140,.45)';disc(bx+.5,by+.5,br-1);
    cx.fillStyle='rgba(255,255,255,.9)';cx.fillRect(bx-br*.4,by-br*.5,1.5,1.5);
  }
}
function buildRuins(){
  const r=rng(501);
  const sky=canv(W,GY,g=>{
    bands(g,W,GY,['#1c1442','#2c1a58','#4a2268','#7a2a6a','#a83a66','#d04c58','#ec6e50','#f8924a','#ffb258','#ffd078','#ffe6a0']);
    for(let i=0;i<40;i++)R(g,r()*W,r()*150,1,1,'#ffe8d0');
    glowDisc(g,690,300,84,['#fff4c0','#ffe49a','#ffd078','#ffb860','#f89a50','#e87a48']);
    g.fillStyle='#fff8d8';disc(690,300,82,g);
    for(let i=0;i<7;i++){const y=60+i*34;g.fillStyle='rgba(255,190,150,'+(.12+r()*.1)+')';R(g,r()*W,y,120+r()*200,3+r()*4,g.fillStyle);}
  });
  return{sky,far:BGI.ruins_far,mid:BGI.ruins_mid,gnd:BGI.ruins_gnd};
}
function drawBGRuins(){
  drawRoom('ruins',260);
}
function buildSpace(){
  const r=rng(601);
  const sky=canv(W,GY,g=>{
    bands(g,W,GY,['#02030c','#04061a','#060a26','#080e30','#0a1238','#0c1640']);
    for(let i=0;i<190;i++){const b=r();R(g,r()*W,r()*GY,b<.15?2:1,b<.15?2:1,b<.5?'#ffffff':'#8aa0e0');}
    glowDisc(g,640,200,110,['#7ab8ff','#4a88e0','#3068c0','#2050a0','#183c80']);
    g.fillStyle='#1c5aa8';disc(640,200,110,g);
    g.fillStyle='#2e78c8';disc(630,192,100,g);
    g.fillStyle='#3a9a58';
    for(let i=0;i<14;i++){const a=r()*6.28,d=r()*80;disc(640+Math.cos(a)*d*.7,200+Math.sin(a)*d*.7,6+r()*16,g);}
    g.fillStyle='rgba(255,255,255,.6)';
    for(let i=0;i<10;i++)ell(590+r()*110,150+r()*100,18+r()*22,3+r()*3,g);
    g.fillStyle='rgba(2,4,20,.55)';disc(690,236,106,g);
    g.fillStyle='#1c5aa8';disc(630,192,70,g);
    for(let i=0;i<3;i++){g.fillStyle='rgba(120,60,200,'+(.04+i*.02)+')';ell(220,120,200-i*40,80-i*16,g);}
  });
  return{sky,mid:BGI.space_mid,gnd:BGI.space_gnd};
}
function drawBGSpace(){
  drawRoom('space',300);
}
