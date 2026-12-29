const FONT={};
for(const k in FD)FONT[k]=FD[k].split('/');
const KRX=/./,KFONT='"Jua","Malgun Gothic","Apple SD Gothic Neo","Noto Sans KR","Noto Sans CJK KR",sans-serif';
function T(s,x,y,sz,col,al,ol,pso){
  s=String(s).toUpperCase();
  const ps=pso||2*Math.max(1,Math.round(sz/20)),cw=6*ps,tw=s.length*cw-ps;
  if(KRX.test(s)){
    cx.font='400 '+Math.round(ps*8+3)+'px '+KFONT;
    cx.textAlign=al==='center'?'center':al==='right'?'right':'left';
    cx.textBaseline='alphabetic';cx.lineJoin='round';cx.lineWidth=ps*1.7+1;
    cx.strokeStyle=ol||'#000000';cx.strokeText(s,x,y);
    cx.fillStyle=Array.isArray(col)?col[3]:col;cx.fillText(s,x,y);
    return;
  }
  let x0=al==='center'?x-tw/2:al==='right'?x-tw:x;
  x0=Math.round(x0);
  const y0=Math.round(y-7*ps),oc=ol||'#000000',arr=Array.isArray(col);
  for(let pass=0;pass<2;pass++){
    for(let i=0;i<s.length;i++){
      const g=FONT[s[i]];
      if(!g)continue;
      const gx=x0+i*cw;
      for(let r=0;r<7;r++){
        const row=g[r];
        for(let c=0;c<5;c++){
          if(row[c]!=='#')continue;
          if(pass===0){cx.fillStyle=oc;cx.fillRect(gx+c*ps-ps,y0+r*ps,ps*3,ps);cx.fillRect(gx+c*ps,y0+r*ps-ps,ps,ps*3);}
          else{cx.fillStyle=arr?col[r]:col;cx.fillRect(gx+c*ps,y0+r*ps,ps,ps);}
        }
      }
    }
  }
}
