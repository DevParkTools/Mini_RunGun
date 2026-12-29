const gear=document.getElementById('gear'),spEl=document.getElementById('sp'),spv=document.getElementById('spv'),spn=document.getElementById('spn'),spr=document.getElementById('spr'),spf=document.getElementById('spf'),spx=document.getElementById('spx');
function spRefresh(){
  spv.value=Math.round(mvol*200);spn.textContent=spv.value+'%';
  spr.textContent='세로 화면에서 가로로 회전: '+(SET.rot?'켜짐':'꺼짐');
  spf.textContent=document.fullscreenElement?'전체화면 끄기':'전체화면 켜기';
}
function spOpen(on){
  paused=on;spEl.classList.toggle('on',on);
  if(on){for(const k of KEYS)inp[k]=0;stkOff();for(const k in btns)btns[k].classList.remove('on');spRefresh();}
}
gear.addEventListener('pointerdown',ev=>ev.stopPropagation());
gear.addEventListener('click',()=>{ac();if(VS)vsQuit();else spOpen(true);});
spx.addEventListener('click',()=>spOpen(false));
spv.addEventListener('input',()=>{mvol=spv.value/200;setVol();SET.vol=+spv.value;spn.textContent=spv.value+'%';saveSet();});
spr.addEventListener('click',()=>{SET.rot=SET.rot?0:1;saveSet();fit();spRefresh();});
if(document.documentElement.requestFullscreen){
  spf.addEventListener('click',async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else{await document.documentElement.requestFullscreen();if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape').catch(()=>{});}
    }catch(e){}
    spRefresh();
  });
}else spf.style.display='none';
addEventListener('keydown',ev=>{if(ev.code==='Escape'||ev.code==='KeyP'){if(VS)vsQuit();else spOpen(!paused);}});
