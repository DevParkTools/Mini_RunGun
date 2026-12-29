let VS=null,vsMis=0;
function toTitle(){
  VS=null;P2=null;FLY=null;st='title';titleT=0;cam=0;mis=0;LEN=MS[0].len;CAMMAX=LEN-W;WATER=false;clearT=0;
}
function vsTick(){
  if(!VS.live)return false;
  if(st==='card'||st==='clear'||st==='drop'){
    if(st==='clear'){vsMis=(vsMis+1)%5;startMission(vsMis);lives=9;}
    st='play';bannerT=90;P.inv=90;
  }
  if(clearT>0&&mis===4){clearT=0;vsMis=0;startMission(0);st='play';}
  lives=9;
  return true;
}
function vsSwarm(n){
  const c=Math.min(6,2+n);
  for(let i=0;i<c;i++)mkEnemy(WATER?6:(i%2?1:0),cam+W+20+i*46,0);
  shake=14;sfx('boom');
}


const mp=DPMulti.setup({
  game:'Mini_RunGun',version:1,title:'해충 박멸 대결',desc:'100초 동안 더 많이 잡으면 승리. 3,000점마다 상대 집으로 바퀴벌레를 몰아냅니다.',
  rule:'score',time:100,aiScore:[4000,7500,13000],aiStep:100,attackEvery:3000,attackText:'옆집 바퀴벌레가 넘어왔다!',hudTop:innerWidth>innerHeight?Math.round(Math.min(innerWidth/W,innerHeight/H)*92):64,
  theme:{accent:'#e8303a',accentInk:'#ffffff',bg:'#fff0c8',ink:'#2b1d1a',line:'#2b1d1a',font:'Jua,sans-serif'},
  launcher:{text:'해충 박멸 대결',css:'right:96px;top:12px',when:()=>(st==='title'||st==='select')&&!DPSettings.isOpen},
  onPrepare(m){
    VS=m;vsMis=Math.floor(m.rand()*5);
    P2=null;FLY=null;P=null;score=0;credits=3;lives=9;
    CHR=CH[sel];PAL_P=CHR.pal;
    startMission(vsMis);
    for(const k of KEYS)inp[k]=0;
  },
  getScore:()=>score,
  onAttack:vsSwarm,
  onExit:toTitle
});
DPRotate.button({css:'left:12px;top:10px',when:()=>st==='title'&&!DPSettings.isOpen&&!mp.busy});
{
  const s=document.createElement('style');
  s.textContent='@media(orientation:portrait){.launch{right:80px!important}.hud{top:calc(min(90vw,100vh - 60px) + 72px)!important}}';
  document.getElementById('dp-multi').shadowRoot.appendChild(s);
}
