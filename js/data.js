const GUNS=seq('gun',9),CAMELS=seq('camel',4),ELEPHS=seq('eleph',4),OSTRS=seq('ostr',4),FLYERS=seq('flyer',4),TANKS={pt:seq('tank_pt',4),et:seq('tank_et',4),wr:seq('tank_wr',4)},WALKS=seq('walker',8),SUBS=seq('sub',4),HELIS=seq('heli',4),ZOMS=seq('zombie',4),DRONES=seq('drone',4),GEMS=seq('gem',4),COINS=seq('coin',8),WEEDS=seq('d_weed',8),POWR=seq('pow_r',8),POWH=seq('pow_h',4),POWT=seq('pow_t',2);
for(const k of ['p0','p1','p2','p3']){const o=SN[k];o.lr=seq('r',12).map(v=>v+'_'+k);o.cw=seq('cw',6).map(v=>v+'_'+k);o.idl=seq('id',4).map(v=>v+'_'+k);o.fat='fat_'+k;}
SN.mum={lr:seq('lr',8).map(v=>v+'_mum'),lidle:'lidle_mum',ljump:'ljump_mum',lcrouch:'lcrouch_mum',to:'to_mum',arm:'arm_mum',marm:'marm_zom',zarm:'zarm_mum',lie:'lie_zom'};
const PAL_M={k:'mum'};
let CWK=false,FATD=false;
const CRABS=seq('crab',4).map(v=>[v+'_0',v+'_1']),MINES=seq('mine',4).map(v=>[v+'_0',v+'_1']),BOSSN=seq('boss',5).map(v=>[v+'_0',v+'_1']),SHLD=seq('shield',3).map(v=>[v+'_0',v+'_1']),SCAR=['scarab0','scarab1'];
const MIDS={}; for(const k of ['beach','night','sea','ruins','space'])MIDS[k]=seq('mid_'+k,4);
const HZ=300;
function R(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h);}
const farImg=BGI.beach_far,midImg=BGI.beach_mid,nearImg=BGI.beach_near,gndImg=BGI.beach_gnd;
const cloudImg=layer(1620,200,g=>{
  const cr=rng(23);
  for(let i=0;i<9;i++){
    const cxp=i*180+cr()*80,cy=34+cr()*110,s=.6+cr()*.9;
    const pu=[[0,0,52,17],[-34,3,34,13],[34,2,38,14],[18,-10,36,15],[-14,-8,30,13]];
    for(const q of pu)ell(cxp+q[0]*s,cy+q[1]*s+3,q[2]*s,q[3]*s,(g.fillStyle='#b6cbe8',g));
    for(const q of pu)ell(cxp+q[0]*s,cy+q[1]*s,q[2]*s,q[3]*s*.92,(g.fillStyle='#ffffff',g));
    for(const q of pu)ell(cxp+q[0]*s-3*s,cy+q[1]*s-3*s,q[2]*s*.8,q[3]*s*.55,(g.fillStyle='#fffaf0',g));
    for(let k=0;k<30;k++)R(g,cxp-50*s+cr()*100*s,cy+8*s+cr()*5*s,2+cr()*3,.5,'#cfdcf0');
  }
});
function tile(img,par,y,w,h){
  const off=Math.round(-((cam*par)%w));
  for(let x=off;x<W;x+=w)cx.drawImage(img,x,y,w,h);
}

const WCL=['#ffe07a','#ff5a4a','#ffb22e','#5a9aff','#ff7a2a','#48e8f8','#58f078','#a8c84a','#e8c83a'],GX=[38,52,50,50,44,46,48,48,48];
const WPN=[{n:'분무기'},{n:'연발 분무기'},{n:'파리채 샷'},{n:'슬리퍼 로켓'},{n:'고춧가루 분사기'},{n:'손전등 레이저'},{n:'추적 슬리퍼'},{n:'바닥 끈끈이'},{n:'탱탱볼'}];
const WAM={H:[1,250],S:[2,40],R:[3,30],F:[4,120],L:[5,90],C:[6,45],I:[7,30],D:[8,40]};
const WCOL={M:'#ffd33d',G:'#48d8ff',H:'#d33',S:'#e8a020',R:'#3a7bd5',F:'#e8582a',L:'#2ac8d8',C:'#48c848',B:'#5a5',U:'#c3c',I:'#7a9a2a',D:'#b89a20',V:'#e84a1a',Y:'#c86a3a'};
const PAL_E={skin:'#d9a878',vest:'#5a6b3a',pants:'#3b4a2c',boot:'#1b1b1b',hat:'#7a2f9e',visor:'#ffd33d'};
const PAL_E2={skin:'#d9a878',vest:'#8a3a3a',pants:'#3b2c2c',boot:'#1b1b1b',hat:'#9e2f4a',visor:'#ffd33d'};
const PAL_POW={skin:'#f0c090',vest:'#ececec',pants:'#8b7a55',boot:'#444444',hat:'#7a5a2e',visor:'#7a5a2e'};
const PAL_Z={k:'zom',skin:'#9ec08a',vest:'#6a7a58',pants:'#3a4a3a',boot:'#1b1b1b',hat:'#4a5a3a',visor:'#ffee6a'};
const PAL_FL={k:'beach0',w:1,skin:'#ffffff',vest:'#ffffff',pants:'#ffffff',boot:'#ffffff',hat:'#ffffff',visor:'#ffffff'};
const DRV=['drv0','drv1','drv2','drv3'],CHUTES=['chute0','chute1','chute2','chute3'],FACES=[0,1,2,3].map(i=>['face'+i+'_0','face'+i+'_1']),ITEMN={};
for(const k of 'HSRFLCBU')ITEMN[k]='item_'+k;
const PAL_TW={k:'et',w:1},PAL_TR={k:'wr'};
const PAL_PT={k:'pt',h:'#3f7d4a',t:'#2f5e38',d:'#1f3d25'};
const PAL_ET={k:'et',h:'#6a3a7a',t:'#4c2a5a',d:'#2a1632'};
const PAL_TK={k:'pt',h:'#3f7d4a',t:'#2f5e38',d:'#1f3d25'};
const CH=[
{id:0,n:'아빠',desc:'소리 지르며 맨 앞에 선다   살충제 +30%',ab:1.3,spd:1,bombs:10,cd:12,th:0,st:[3,3,3,3],bg:'#8fc8ff',bg2:'#a8d6ff',hair:'#5a3a1e',eye:'#3a6bd1',pal:{skin:'#f0c090',vest:'#e8872a',pants:'#4a5160',boot:'#222222',hat:'#2d3a8c',visor:'#5ef2ff'}},
{id:1,n:'엄마',desc:'나타나면 이미 잡고 있다   더블 점프',dj:1,spd:1.18,bombs:8,cd:12,th:0,st:[5,2,2,3],bg:'#8fe0c0',bg2:'#a8ead0',hair:'#d63a8c',eye:'#1fa79a',pal:{skin:'#f6cfae',vest:'#1fa79a',pants:'#3a3f55',boot:'#222222',hat:'#d63a8c',visor:'#5ef2ff'}},
{id:2,n:'할머니',desc:'맨손으로도 잡는다   큰 폭탄   탈것 방어',bm:1.3,md:7,tv:80,spd:.92,bombs:15,cd:13,th:3,st:[2,5,5,2],bg:'#ffb8a0',bg2:'#ffc8b4',hair:'#2a2a2a',eye:'#5a3a1e',pal:{skin:'#c98a5a',vest:'#6b7a4a',pants:'#4a4030',boot:'#222222',hat:'#b8232a',visor:'#ffd33d'}},
{id:3,n:'딸',desc:'눈 감고 마구 뿌린다   연사 속도 증가',rf:.75,spd:1,bombs:10,cd:8,th:0,st:[3,3,2,5],bg:'#d0b0f0',bg2:'#dcc2f8',hair:'#8a4a1e',eye:'#2f8a3a',pal:{skin:'#f3d3b4',vest:'#7a49b8',pants:'#2f3548',boot:'#222222',hat:'#e6c02a',visor:'#ff8a3d'}}
];
let CHR=CH[0],PAL_P=CH[0].pal;
for(let i=0;i<4;i++)CH[i].pal.k='p'+i;
