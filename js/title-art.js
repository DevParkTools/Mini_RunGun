const TFONT='400 FSpx "Black Han Sans",Impact,"Arial Black","Helvetica Neue",Arial,"Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR","Noto Sans CJK KR",sans-serif';
const RED_STOPS=[[0,'#ffe2c8'],[.18,'#ff9a52'],[.4,'#ee3a1c'],[.6,'#c01808'],[.82,'#8a0c04'],[1,'#4a0602']];
const SIL_STOPS=[[0,'#ffffff'],[.28,'#dfe6f2'],[.46,'#8d9ab0'],[.5,'#2c3548'],[.56,'#9fb0cc'],[.78,'#e6edf8'],[1,'#6a7690']];
const OUT_STOPS=[[0,'#ffffff'],[.5,'#d4dbe8'],[1,'#7e8aa2']];
function lut(stops){
  const o=new Uint8Array(256*3);
  for(let i=0;i<256;i++){
    const t=i/255;let k=0;
    while(k<stops.length-2&&t>stops[k+1][0])k++;
    const a=stops[k],b=stops[k+1],f=clamp((t-a[0])/(b[0]-a[0]),0,1);
    for(let j=0;j<3;j++){
      const ca=parseInt(a[1].substr(1+j*2,2),16),cb=parseInt(b[1].substr(1+j*2,2),16);
      o[i*3+j]=ca+(cb-ca)*f;
    }
  }
  return o;
}
function dilate(a,w,h,r){
  const t=new Uint8Array(w*h),o=new Uint8Array(w*h);
  for(let y=0;y<h;y++){
    const row=y*w;
    for(let x=0;x<w;x++){
      let v=0;
      const x0=Math.max(0,x-r),x1=Math.min(w-1,x+r);
      for(let k=x0;k<=x1;k++)if(a[row+k]){v=1;break;}
      t[row+x]=v;
    }
  }
  for(let x=0;x<w;x++){
    for(let y=0;y<h;y++){
      let v=0;
      const y0=Math.max(0,y-r),y1=Math.min(h-1,y+r);
      for(let k=y0;k<=y1;k++)if(t[k*w+x]){v=1;break;}
      o[y*w+x]=v;
    }
  }
  return o;
}
function chromeText(txt,fs,w,h,tx,ty,stops,r1,r2,ost){
  const c=document.createElement('canvas'),W2=w*SC,H2=h*SC;
  c.width=W2;c.height=H2;
  const g=c.getContext('2d');
  g.setTransform(SC,0,-.2*SC,SC,.2*SC*ty,0);
  g.font=TFONT.replace('FS',fs);g.fillStyle='#000';g.fillText(txt,tx,ty);
  const id=g.getImageData(0,0,W2,H2),d=id.data;
  const a=new Uint8Array(W2*H2);
  let top=H2,bot=0;
  for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){
    if(d[(y*W2+x)*4+3]>127){a[y*W2+x]=1;if(y<top)top=y;if(y>bot)bot=y;}
  }
  const dl1=dilate(a,W2,H2,r1*SC),dl2=dilate(a,W2,H2,(r1+r2)*SC);
  const L=lut(stops),LO=lut(ost||OUT_STOPS),bv=(fs>100?3:1)*SC,span=Math.max(1,bot-top);
  for(let y=0;y<H2;y++){
    const ti=clamp(Math.round((y-top)/span*255),0,255);
    for(let x=0;x<W2;x++){
      const p=y*W2+x,q=p*4;
      if(a[p]){
        let r=L[ti*3],gg=L[ti*3+1],b=L[ti*3+2];
        const hi=(x>=bv&&y>=bv&&!a[p-bv*W2-bv]),lo=(x+bv<W2&&y+bv<H2&&!a[p+bv*W2+bv]);
        if(hi){r=Math.min(255,r+70);gg=Math.min(255,gg+70);b=Math.min(255,b+70);}
        else if(lo){r*=.55;gg*=.55;b*=.55;}
        d[q]=r;d[q+1]=gg;d[q+2]=b;d[q+3]=255;
      }else if(dl1[p]){
        d[q]=LO[ti*3];d[q+1]=LO[ti*3+1];d[q+2]=LO[ti*3+2];d[q+3]=255;
      }else if(dl2[p]){
        d[q]=14;d[q+1]=16;d[q+2]=28;d[q+3]=255;
      }else d[q+3]=0;
    }
  }
  g.setTransform(1,0,0,1,0,0);
  g.putImageData(id,0,0);
  return c;
}
function buildRing(){
  return layer(480,480,g=>{
    const m=240;
    const n=22;
    for(let i=0;i<n;i++){
      const a=i/n*Math.PI*2,a2=a+Math.PI/n*.9;
      g.fillStyle=i%2?'#2a2f3c':'#343a4a';
      g.beginPath();
      g.moveTo(m+Math.cos(a)*205,m+Math.sin(a)*205);
      g.lineTo(m+Math.cos(a+.03)*236,m+Math.sin(a+.03)*236);
      g.lineTo(m+Math.cos(a2-.03)*236,m+Math.sin(a2-.03)*236);
      g.lineTo(m+Math.cos(a2)*205,m+Math.sin(a2)*205);
      g.fill();
    }
    for(let i=0;i<5;i++){
      const a=i/5*Math.PI*2+.4;
      g.fillStyle='#1b1e28';
      g.beginPath();
      g.moveTo(m+Math.cos(a-.12)*200,m+Math.sin(a-.12)*200);
      g.lineTo(m+Math.cos(a+.05)*238,m+Math.sin(a+.05)*238);
      g.lineTo(m+Math.cos(a+.12)*200,m+Math.sin(a+.12)*200);
      g.fill();
    }
    g.fillStyle='#232733';disc(m,m,208,g);
    g.fillStyle='#454d60';disc(m,m,200,g);
    g.fillStyle='#2b303d';disc(m,m,194,g);
    g.fillStyle='#181a22';disc(m,m,168,g);
    g.fillStyle='#0b0c12';disc(m,m,158,g);
    g.strokeStyle='#5c667c';g.lineWidth=2;g.beginPath();g.arc(m,m,203,Math.PI*1.05,Math.PI*1.75);g.stroke();
    g.strokeStyle='#3a4254';g.beginPath();g.arc(m,m,170,Math.PI*1.1,Math.PI*1.7);g.stroke();
    for(let i=0;i<16;i++){
      const a=i/16*Math.PI*2;
      g.fillStyle='#667088';g.fillRect(m+Math.cos(a)*186-1.5,m+Math.sin(a)*186-1.5,3,3);
      g.fillStyle='#14161d';g.fillRect(m+Math.cos(a)*186+.5,m+Math.sin(a)*186+.5,1.5,1.5);
    }
  });
}
function buildTitleBG(){
  return layer(W,H,g=>{
    R(g,0,0,W,H,'#03040a');
    const bay=[[0,0,0,0],[1,0,0,1],[0,1,1,0],[1,1,0,0]];
    for(let y=0;y<H;y+=1){
      for(let x=0;x<W;x+=2){
        const dx=(x-W*.55)/640,dy=(y-(H+60))/330;
        let v=1-Math.sqrt(dx*dx+dy*dy);
        if(v<=0)continue;
        v=v*v*1.15;
        const th=((x>>1)*7+y*13)%8/8;
        const lv=Math.floor(v*7+th*.9);
        if(lv<=0)continue;
        const c=['#050a24','#071447','#0a1f78','#0d2ca8','#1546d6','#2a6bff','#6aa0ff','#bcd4ff'][Math.min(7,lv)];
        R(g,x,y,2,1,c);
      }
    }
    const r=rng(41);
    for(let i=0;i<50;i++){R(g,r()*W,r()*H*.7,1,1,'#3a4468');}
  });
}
let TRING=null,TBG=null,TLOGO=null;
const ORG_STOPS=[[0,'#fff7b0'],[.3,'#ffcc30'],[.62,'#f27a10'],[1,'#9a3205']];
const WHT_STOPS=[[0,'#ffffff'],[.45,'#e4ecfa'],[1,'#8fa2c8']];
const DOUT=[[0,'#2a0e04'],[1,'#2a0e04']];
const NOUT=[[0,'#2b1d1a'],[1,'#2b1d1a']];
const HG={},BN={};
const LBL=['#ffffff','#eef4ff','#d2e0f8','#ffffff','#9bb2dc','#869fcc','#748dbb'];
const GLD=['#fff2a8','#ffe070','#ffcc38','#ffe14a','#d88a0c','#b86a08','#8a4a04'];
function TX(s,x,y,sz,al,gold){T(s,x,y,0,gold?GLD:LBL,al,gold?'#2a1204':'#2b1d1a',sz==='L'?3:sz==='M'?2:1.5);}
function BIG(key,txt,fs,stops,y){
  const im=bimg(key,txt,fs,stops,DOUT);
  cx.drawImage(im,W/2-im.width/SC/2,y,im.width/SC,im.height/SC);
}
function hglyph(ch,sty){
  const k=sty+ch;
  if(HG[k])return HG[k];
  const o=sty==='o';
  if(ch==='\u221e'){
    const c=document.createElement('canvas');
    c.width=32*SC;c.height=48*SC;
    const g=c.getContext('2d');
    g.setTransform(SC,0,0,SC,0,0);
    g.lineJoin='round';g.lineCap='round';
    const path=()=>{g.beginPath();for(let i=0;i<=48;i++){const t=i/48*Math.PI*2,d=1+Math.sin(t)*Math.sin(t),x=16+Math.cos(t)/d*14,y=26+Math.sin(t)*Math.cos(t)/d*18;if(i)g.lineTo(x,y);else g.moveTo(x,y);}g.closePath();};
    g.strokeStyle=o?'#2a0e04':'#2b1d1a';g.lineWidth=9;path();g.stroke();
    g.strokeStyle=o?'#f27a10':'#c8d4ec';g.lineWidth=5.4;path();g.stroke();
    g.strokeStyle=o?'#ffcc30':'#ffffff';g.lineWidth=2.4;g.save();g.translate(0,-.8);path();g.stroke();g.restore();
    return HG[k]=c;
  }
  return HG[k]=chromeText(ch,38,32,48,3,37,o?ORG_STOPS:WHT_STOPS,1,1,o?DOUT:NOUT);
}
function hnum(s,x,y,sc,sty,al){
  s=String(s);
  const adv=21*sc,tw=s.length*adv;
  let x0=al==='right'?x-tw:al==='center'?x-tw/2:x;
  for(let i=0;i<s.length;i++){
    const g=hglyph(s[i],sty);
    cx.drawImage(g,x0+i*adv,y,g.width/SC*sc,g.height/SC*sc);
  }
}
