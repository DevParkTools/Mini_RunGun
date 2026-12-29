const TH_DEC={beach:['sandbag','crate','barrel','rock','sandbag'],night:['tomb','tree','lamp','tomb'],sea:['coral','rock','coral','weed'],ruins:['column','rock','crate','column'],space:['pipe','console','barrel','pipe']};
const DEC={
  sandbag:x=>blit('d_sandbag',x,GY),
  crate:x=>blit('d_crate',x,GY),
  barrel:x=>blit('d_barrel',x,GY),
  rock:x=>blit('d_rock',x,GY),
  tomb:x=>blit('d_tomb',x,GY),
  tree:x=>blit('d_tree',x,GY),
  lamp:x=>{blit('d_lamp',x,GY);const gl=.75+Math.sin(frame*.09+x)*.25;cx.fillStyle='rgba(255,220,120,'+gl*.18+')';disc(x,GY-92,26);},
  coral:x=>blit('d_coral',x,GY),
  weed:x=>blit(WEEDS[((frame>>3)+(x|0))&7],x,GY),
  column:x=>blit('d_column',x,GY),
  pipe:x=>blit('d_pipe',x,GY),
  console:x=>blit('d_console',x,GY)
};
function drawDecor(){
  for(let i=0;i<decor.length;i++){
    const d=decor[i];if(d.x<cam-80||d.x>cam+W+80)continue;
    if(route>=0&&d.x>MS[mis].fx&&d.x<MS[mis].fx+MS[mis].fl&&((d.dy&&route===0)||(!d.dy&&route===1)))continue;
    if(d.dy){cx.save();cx.translate(0,d.dy);DEC[d.k](d.x);cx.restore();}else DEC[d.k](d.x);
  }
}
const PLI={beach:BGI.beach_pl,night:BGI.night_pl,sea:BGI.sea_pl,ruins:BGI.ruins_pl,space:BGI.space_pl};
const PLC={beach:['','','','#a8683a'],night:['','','','#4a3560'],sea:['','','','#6aaec8'],ruins:['','','','#86582e'],space:['','','','#6a7488']};
function dPlat(q){
  const th=MS[mis].th,c=PLC[th],x=q.x,y=q.y,w=q.w,im=PLI[th];
  cx.fillStyle=c[3];
  if(q.hi){for(let s=x+12;s<x+w-6;s+=110){cx.fillRect(s,y+10,7,GY-y-10);cx.fillRect(s-2,y+10,11,4);}}
  else{cx.fillRect(x+10,y+10,6,GY-y-10);cx.fillRect(x+w-16,y+10,6,GY-y-10);}
  for(let i=0;i<w;i+=126){const d=Math.min(126,w-i);cx.drawImage(im,0,0,d,15,x+i,y-3,d,15);}
  cx.fillStyle='#15151c';cx.fillRect(x-1,y,1,11);cx.fillRect(x+w,y,1,11);
  if(q.hi){cx.fillStyle='rgba(0,0,0,.3)';cx.fillRect(x,y+12,w,6);}
}
function silh(par,base,pitch,hmin,hmax,wmin,wmax,col,win,tri){
  const o=cam*par,i0=Math.floor(o/pitch)-1,n=Math.ceil(W/pitch)+3;
  cx.fillStyle=col;
  for(let i=i0;i<i0+n;i++){
    const r1=((i*2654435761)>>>0)%1000/1000,r2=((i*40503+977)>>>0)%1000/1000;
    const w=wmin+r1*(wmax-wmin),h=hmin+r2*(hmax-hmin),x=Math.round(i*pitch-o);
    if(tri){cx.beginPath();cx.moveTo(x,base);cx.lineTo(x+w/2,base-h);cx.lineTo(x+w,base);cx.fill();continue;}
    cx.fillRect(x,base-h,w,h);
    if(win){cx.fillStyle=win;for(let yy=base-h+8;yy<base-6;yy+=14)for(let xx=x+5;xx<x+w-6;xx+=12)if(((i*7+yy+xx)>>2)%3===0)cx.fillRect(xx,yy,4,6);cx.fillStyle=col;}
  }
}
function vgrad(c0,c1,y0,y1){const g=cx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);cx.fillStyle=g;cx.fillRect(0,y0,W,y1-y0);}
function orb(x,y,r,c){cx.fillStyle=c;cx.beginPath();cx.arc(x,y,r,0,6.283);cx.fill();}
function stars(n,seed,par,col){cx.fillStyle=col;for(let i=0;i<n;i++){const x=(((i*97+seed*31)*13)%W-cam*par%W+W)%W,y=(i*53+seed*17)%300;cx.fillRect(x,y,2,2);}}
function altAlpha(){
  const M=MS[mis];if(route<0)return 0;
  return clamp((cam-(M.fx+80))/240,0,1)*clamp((M.fx+M.fl+60-cam)/240,0,1);
}
function drawAlt(){
  const a=altAlpha();if(a<=0)return;
  const th=MS[mis].th,hi=route===1;
  cx.save();cx.globalAlpha=a;
  if(th==='beach'){
    if(hi){
      vgrad('#4fa8ff','#ffe8b8',0,GY);orb(720,170,64,'rgba(255,248,210,.95)');
      silh(.1,130,300,10,24,120,200,'rgba(255,255,255,.85)');silh(.2,210,380,10,22,150,240,'rgba(255,255,255,.7)');
      vgrad('#2f7ed8','#1a58b0',300,GY);silh(.25,300,700,18,30,90,150,'#5a6a8a');silh(.6,GY,420,110,200,160,260,'#7a5a3a');
    }else{
      vgrad('#06222e','#12485a',0,GY);
      for(let i=0;i<5;i++){const x=((i*210-cam*.2)%(W+240)+W+240)%(W+240)-120;cx.fillStyle='rgba(170,240,255,'+(.08+Math.sin(frame*.03+i)*.04)+')';cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+50,0);cx.lineTo(x+150,GY);cx.lineTo(x+90,GY);cx.fill();}
      silh(.45,GY,110,GY,GY,14,20,'#241a10');cx.fillStyle='#1c140c';cx.fillRect(0,0,W,38);cx.fillStyle='#2e2214';cx.fillRect(0,38,W,4);
    }
  }else if(th==='night'){
    if(hi){
      vgrad('#04050e','#2a2050',0,GY);stars(70,3,.05,'#dfe4ff');orb(210,120,76,'rgba(255,255,235,.18)');orb(210,120,58,'#f0f0ff');
      silh(.25,GY,150,60,200,60,110,'#12102a','#ffd870');silh(.5,GY,230,40,120,90,150,'#0a0818');
    }else{
      vgrad('#05030b','#1c1030',0,GY);silh(.3,GY,200,150,260,10,14,'#14101e');silh(.4,GY,90,30,70,22,34,'#2a2438');
      for(let i=0;i<6;i++){const x=((i*190+Math.sin(frame*.02+i)*40-cam*.35)%(W+100)+W+100)%(W+100)-50,y=250+Math.sin(frame*.03+i*2)*40+i*14;orb(x,y,14,'rgba(120,255,170,.12)');orb(x,y,5,'rgba(170,255,200,.7)');}
    }
  }else if(th==='sea'){
    if(hi){
      vgrad('#7cc8ff','#d4f0ff',0,250);vgrad('#2a8ae0','#0a4a9a',250,GY);
      cx.fillStyle='rgba(255,255,255,.6)';for(let x=0;x<W;x+=26)cx.fillRect(x+Math.sin(frame*.05+x)*4,254+((x/26|0)%3)*10,16,2);
      silh(.15,250,520,50,90,170,270,'#3a4452');silh(.35,250,380,20,40,80,140,'#566274');
    }else{
      vgrad('#01101e','#04243f',0,GY);silh(.3,GY,260,160,330,120,200,'#04182c');silh(.6,GY,300,60,140,100,180,'#031020');
      for(let i=0;i<4;i++){const x=((i*260-cam*.25+Math.sin(frame*.02+i)*30)%(W+120)+W+120)%(W+120)-60,y=160+i*50+Math.sin(frame*.04+i)*18;orb(x,y,16,'rgba(120,255,230,.22)');orb(x,y,8,'rgba(150,255,235,.6)');cx.fillStyle='rgba(120,255,230,.4)';for(let t=-6;t<=6;t+=6)cx.fillRect(x+t,y+8,1.5,16+Math.sin(frame*.1+t)*4);}
    }
  }else if(th==='ruins'){
    if(hi){
      vgrad('#2e2060','#ffb860',0,GY);orb(560,230,90,'rgba(255,230,160,.9)');
      silh(.12,GY-40,600,100,170,200,320,'#b8603a',false,true);silh(.5,GY,90,90,150,16,22,'#8a5a30');
    }else{
      vgrad('#120804','#2a1608',0,GY);silh(.35,GY,160,GY-60,GY-60,120,130,'#3a2210');
      for(let i=0;i<6;i++){const x=((i*210-cam*.35)%(W+240)+W+240)%(W+240)-100;cx.fillStyle='#6a4420';cx.fillRect(x+30,150+(i%3)*30,50,4);cx.fillRect(x+40,170+(i%3)*30,30,4);cx.fillRect(x+46,130+(i%3)*30,18,4);}
      silh(.5,GY,230,GY,GY,36,44,'#4a2e14');
      cx.fillStyle='#0a0502';for(let x=-60;x<W+60;x+=60){const px=x-(cam*.6)%60,h=30+(((x+cam*.6)/60|0)*37&31);cx.beginPath();cx.moveTo(px,0);cx.lineTo(px+60,0);cx.lineTo(px+30,h);cx.fill();}
    }
  }else{
    if(hi){
      vgrad('#02030c','#101840',0,GY);stars(80,5,.04,'#c8d8ff');orb(700,200,150,'#1a3a8a');orb(680,190,130,'#2a56b8');
      cx.strokeStyle='#2a3a5a';cx.lineWidth=6;for(let i=0;i<6;i++){const x=((i*260-cam*.3)%(W+300)+W+300)%(W+300)-150;cx.beginPath();cx.moveTo(x,0);cx.lineTo(x+200,GY);cx.stroke();}
    }else{
      vgrad('#1a0408','#3a0c10',0,GY);const r=120+Math.sin(frame*.06)*10;orb(480,270,r+40,'rgba(255,90,40,.12)');orb(480,270,r,'rgba(255,120,60,.35)');orb(480,270,r*.5,'rgba(255,220,160,.7)');
      silh(.4,GY,200,GY,GY,30,40,'#2a1014');cx.fillStyle='#1a080c';cx.fillRect(0,0,W,30);
    }
  }
  cx.restore();
}
function drawForkZone(){
  const M=MS[mis],fx=M.fx,fe=fx+M.fl;
  if(fe+120<cam||fx-120>cam+W)return;
  const th=M.th,col={beach:'20,70,120',night:'70,56,110',sea:'0,25,60',ruins:'28,14,0',space:'110,12,24'}[th],al={beach:.3,night:.36,sea:.42,ruins:.58,space:.3}[th];
  const g=cx.createLinearGradient(fx-120,0,fe+120,0);
  g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.06,'rgba('+col+','+al+')');g.addColorStop(.94,'rgba('+col+','+al+')');g.addColorStop(1,'rgba('+col+',0)');
  const a=Math.max(fx-120,cam-8),b=Math.min(fe+120,cam+W+8);
  if(route===1&&altAlpha()>.3){
    cx.save();cx.fillStyle='rgba(0,0,0,.4)';cx.fillRect(a,GY-2,b-a,H-GY+2);cx.strokeStyle=PLC[th][3];cx.lineWidth=5;
    for(let x=Math.floor(a/80)*80;x<b;x+=80){cx.beginPath();cx.moveTo(x,GY);cx.lineTo(x+80,H);cx.moveTo(x+80,GY);cx.lineTo(x,H);cx.stroke();}
    cx.restore();return;
  }
  cx.fillStyle=g;cx.fillRect(a,356,b-a,H-356);
  if(th==='beach'){cx.fillStyle='rgba(70,150,220,.3)';cx.fillRect(Math.max(fx,a),GY-3,Math.min(fe,b)-Math.max(fx,a),H-GY+3);}
  else if(th==='space'){cx.fillStyle='rgba(255,80,40,'+(.12+Math.sin(frame*.1)*.05)+')';cx.fillRect(Math.max(fx,a),GY-2,Math.min(fe,b)-Math.max(fx,a),H-GY+2);}
  for(let x=Math.ceil(Math.max(fx,cam-60)/130)*130;x<Math.min(fe,cam+W+60);x+=130){
    if(th==='ruins'){
      const f=Math.sin(frame*.3+x)*2;
      cx.fillStyle='#3a2a14';cx.fillRect(x-2,392,4,26);
      cx.fillStyle='#ff9a2a';cx.fillRect(x-4,382+f,8,10);cx.fillStyle='#ffe07a';cx.fillRect(x-2,385+f,4,6);
      const rg=cx.createRadialGradient(x,388,0,x,388,90);rg.addColorStop(0,'rgba(255,170,70,.25)');rg.addColorStop(1,'rgba(255,170,70,0)');
      cx.fillStyle=rg;cx.fillRect(x-90,298,180,180);
    }else if(th==='beach'){
      cx.fillStyle='rgba(255,255,255,.4)';cx.fillRect(x+Math.sin(frame*.05+x)*12,GY+8+((x/130|0)%3)*12,28,2);
    }else if(th==='night'){
      cx.fillStyle='rgba(190,180,230,.12)';cx.fillRect(x-70+Math.sin(frame*.02+x)*34,GY-30,150,26);cx.fillRect(x-40+Math.sin(frame*.03+x)*26,GY-12,120,14);
    }else if(th==='sea'){
      for(let j=0;j<2;j++){const by=GY-((frame*1.1+x*3+j*150)%320);cx.fillStyle='rgba(200,240,255,.5)';cx.fillRect(x+j*40+Math.sin(by*.05)*6,by,3,3);}
    }else if(((frame+x)%180)<45){
      cx.fillStyle='rgba(255,255,255,.18)';cx.fillRect(x-6,GY-64,12,64);
    }
  }
}
function drawAmbient(){}
function drawFore(th){
  const col=th==='beach'?'#16301e':th==='night'?'#0e0a1c':th==='sea'?'#04203a':th==='ruins'?'#33240f':'#080c1a';
  const n=6,span=W+160;
  for(let i=0;i<n;i++){
    const x=(((i*197-cam*1.45)%span)+span)%span-80;
    const sd=(i*37)%5;
    for(let b=0;b<4+sd%2;b++){
      const h=22+((i*13+b*29)%34),lean=(b-2.5)*3+Math.sin(frame*.03+i+b)*(th==='sea'?5:2);
      cx.fillStyle=col;
      for(let j=0;j<h;j+=5){const t=j/h;cx.fillRect(x+b*8+lean*t*(j/6),H-j,4-t*2.5,5);}
    }
  }
}
function drawFork(){
  const x=MS[mis].fx,F=FK[mis];
  if(x<cam-160||x>cam+W+160)return;
  cx.fillStyle=OL;cx.fillRect(x-4,GY-170,8,170);
  cx.fillStyle='#e0a860';cx.fillRect(x-3,GY-170,6,170);
  ob(x+4,GY-176,190,28,'#e8b82a');
  T('A  '+F.a,x+99,GY-154,14,'#15151c','center','#ffe8a0',1.5);
  ob(x+4,GY-140,190,28,'#4a8ad8');
  T('B  '+F.b,x+99,GY-118,14,'#ffffff','center','#2b1d1a',1.5);
}
function drawRoom(k,mh){
  const f=BGI[k+'_far'],m=BGI[k+'_mid'],g=BGI[k+'_gnd'];
  tile(f,.12,0,1200,GY);
  tile(m,.4,GY-mh,1200,mh);
  cx.fillStyle=k==='night'?'rgba(40,40,90,.35)':k==='space'?'rgba(50,46,70,.4)':'rgba(255,255,255,.3)';cx.fillRect(0,0,W,GY);
  tile(g,1,GY-6,126,106);
}
function drawBG(){
  const th=(st==='title'||st==='select')?'beach':MS[mis].th;
  if(th==='beach')drawBGbeach();
  else if(th==='night')drawBGNight();
  else if(th==='sea')drawBGSea();
  else if(th==='ruins')drawBGRuins();
  else drawBGSpace();
  drawAmbient(th);
  if(st==='play'||st==='clear')drawAlt();
}
