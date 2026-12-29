DPQuality.onChange(fit);
const optRow=(tab,type,label,k,o)=>Object.assign({tab,type,label,get:()=>type==='toggle'?!!SET[k]:SET[k],set:v=>{SET[k]=+v;}},o);
const optTouch={when:()=>pad.style.display==='block'};
DPSettings.setup({
  theme:{bg:'#fff3dc',text:'#2b1d1a',accent:'#ffd21e',accentText:'#2b1d1a',line:'#2b1d1a',off:'#d8c3a5'},
  onChange(){setVol();saveSet();fit();},
  onOpen(){
    if(!VS)paused=true;
    for(const k of KEYS)inp[k]=0;
    stkOff();
    for(const k in btns)btns[k].classList.remove('on');
  },
  onClose(){paused=false;},
  rows:[
    optRow('sound','range','배경음','bgm'),
    optRow('sound','range','효과음','sfx',{done:()=>sfx('hit')}),
    optRow('sound','toggle','소리 끄기','mute'),
    optRow('screen','toggle','화면 흔들림','shake'),
    DPGfx.row,
    optRow('control','range','버튼 크기','bsz',{min:.8,max:1.25,when:optTouch.when}),
    optRow('control','range','버튼 진하기','bop',{min:.2,max:1,when:optTouch.when}),
    optRow('control','toggle','왼손 모드','left',optTouch),
    optRow('control','toggle','진동','vib',optTouch),
    {tab:'control',type:'note',label:'키보드: 방향키 이동, J 칙칙, K 점프, L 폭탄, Shift 슬쩍',when:()=>!optTouch.when()},
    {tab:'game',type:'button',label:'대전 그만두기',text:'나가기',danger:true,close:true,when:()=>!!VS,run:()=>mp.leave()},
    {tab:'game',type:'button',label:'타이틀로 돌아가기',text:'나가기',danger:true,close:true,when:()=>!VS&&st!=='title',run:toTitle}
  ]
});
