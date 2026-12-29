function joinP2(){
  const chr=CH[(CHR.id+1)%4];
  P2={p:null,l:2,n:0,chr};
  const a=CHR;CHR=chr;P2.p=newPlayer(clamp(P.x-50,cam+30,cam+W-30));P2.p.y=-30;P2.p.inv=150;CHR=a;
  for(const k in kmap2)if(kmap[k])inp[kmap[k]]=0;
  sfx('pick');
}
function updP2(){
  if(!P2){if(inp2.fire&&!prv2.fire)joinP2();return;}
  withP2(updPlayer);
  if(P2.l<0&&P2.p.dead<=0){P2=null;if(st==='cont'&&lives>=0)st='play';}
}
function aiOne(e){
    if(e.wr)wreckStep(e);
    else if(e.k===0)aiGrunt(e);
    else if(e.k===1)aiBaz(e);
    else if(e.k===2)aiHeli(e);
    else if(e.k===10)aiDrone(e);
    else if(e.k===11)aiShield(e);
    else if(e.k===12)aiHopper(e);
    else if(e.k===3)aiTank(e);
    else if(e.k===4)aiCrab(e);
    else if(e.k===5)aiZombie(e);
    else if(e.k===6)aiMine(e);
    else if(e.k===7)aiScarab(e);
    else if(e.k===8)aiMid(e);
    else aiBoss(e);
}
