const gear=document.getElementById('gear');
gear.addEventListener('pointerdown',ev=>ev.stopPropagation());
gear.addEventListener('click',()=>{ac();DPSettings.open();});
addEventListener('keydown',ev=>{if(ev.code==='Escape'||ev.code==='KeyP')DPSettings.open();});
