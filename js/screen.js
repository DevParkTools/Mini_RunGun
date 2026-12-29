const W=960,H=540,SC=2,GY=440; let LEN=7000,CAMMAX=LEN-W;
function pix(g){
  const o=g.fillRect.bind(g);
  g.fillRect=(x,y,w,h)=>{
    const x1=Math.round(x*SC),y1=Math.round(y*SC),x2=Math.round((x+w)*SC),y2=Math.round((y+h)*SC);
    o(x1/SC,y1/SC,Math.max(1,x2-x1)/SC,Math.max(1,y2-y1)/SC);
  };
  return g;
}
const cv=document.getElementById('c'),cx=pix(cv.getContext('2d'));
const wrap=document.getElementById('wrap'),pad=document.getElementById('pad'),stage=document.getElementById('stage');
let ROT=false,paused=false;
cv.width=W*SC; cv.height=H*SC;
const rnd=Math.random;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function loadSet(){
  const d={vol:100,rot:('ontouchstart' in window||navigator.maxTouchPoints>0)?1:0};
  try{const o=JSON.parse(localStorage.getItem('sr_set'));if(o){if(typeof o.vol==='number')d.vol=clamp(o.vol,0,100);if(o.rot===0||o.rot===1)d.rot=o.rot;}}catch(e){}
  return d;
}
const SET=loadSet();
function saveSet(){try{localStorage.setItem('sr_set',JSON.stringify(SET));}catch(e){}}
const ov=(ax,ay,aw,ah,bx,by,bw,bh)=>ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by;
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647;}
