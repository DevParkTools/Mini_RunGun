function ell(x,y,rx,ry,g){
  g=g||cx;const q=1/SC;
  for(let dy=-ry;dy<ry;dy+=q){const t=(dy+q/2)/ry,h=rx*Math.sqrt(Math.max(0,1-t*t));g.fillRect(x-h,y+dy,h*2,q);}
}
