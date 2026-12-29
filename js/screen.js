const W=960,H=540,SC=2,GY=440;let RS=2,VH=H,OY=0,HS=1,HW=W,HH=H,PZ=0,VZ=1,VX=0; let LEN=7000,CAMMAX=LEN-W;
function pix(g){
  const o=g.fillRect.bind(g);
  g.fillRect=(x,y,w,h)=>{
    const s=g===cx?RS:SC;
    const x1=Math.round(x*s),y1=Math.round(y*s),x2=Math.round((x+w)*s),y2=Math.round((y+h)*s);
    o(x1/s,y1/s,Math.max(1,x2-x1)/s,Math.max(1,y2-y1)/s);
  };
  return g;
}
const cv=document.getElementById('c'),cx=cv.getContext('2d',{alpha:false});pix(cx);
const wrap=document.getElementById('wrap'),pad=document.getElementById('pad'),stage=document.getElementById('stage');
let paused=false;
const rnd=Math.random;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function loadSet(){
  const d={vol:100,bgm:-1,sfx:-1,mute:0,shake:1,bsz:1,bop:.88,left:0,vib:1};
  try{const o=JSON.parse(localStorage.getItem('sr_set'));if(o)for(const k in d)if(typeof o[k]==='number')d[k]=o[k];}catch(e){}
  if(d.bgm<0)d.bgm=d.vol/100;
  if(d.sfx<0)d.sfx=d.vol/100;
  return d;
}
const SET=loadSet();
function saveSet(){try{localStorage.setItem('sr_set',JSON.stringify(SET));}catch(e){}}
const ov=(ax,ay,aw,ah,bx,by,bw,bh)=>ax<bx+bw&&ax+aw>bx&&ay<by+bh&&ay+ah>by;
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647;}
