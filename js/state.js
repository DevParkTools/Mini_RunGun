let sel=0,selT=0,confT=0,titleT=0,dropT=0,landT=0,chuteX=0,tapX=-1,tapY=-1,idleT=0,progX=0;
let FLY=null,P2=null,route2=-1,route2T=0,st='title',frame=0,cam=0,shake=0,score=0,lives=3,bossOn=false,boss=null,bannerT=0,clearT=0,overT=0,sp=0;
let P=null,bul=[],en=[],part=[],ex=[],items=[],pows=[],tanks=[],plats=[],spawns=[];
const PB=[0,0,0,0];
const FK=[
{a:'싱크대 위',b:'냉장고 밑',hm:[[1,3],[10,2],[0,2],[11,1]],lm:[[0,4],[4,4],[11,2],[6,1]],hd:['crate','sandbag','barrel'],ld:['sandbag','barrel','rock','sandbag']},
{a:'소파 등받이',b:'소파 밑',hm:[[0,3],[12,3],[1,2],[10,2]],lm:[[5,9],[0,1]],hd:['lamp','crate','lamp'],ld:['tomb','tomb','tree','tomb']},
{a:'욕조 난간',b:'욕조 바닥',hm:[[0,3],[1,3],[10,3],[11,1]],lm:[[6,5],[12,2],[0,2]],hd:['barrel','crate','barrel'],ld:['coral','weed','coral','rock']},
{a:'옷장 선반',b:'신발 상자 굴',hm:[[1,3],[10,3],[0,2],[11,2]],lm:[[7,6],[0,2],[12,2]],hd:['column','crate','column'],ld:['column','rock','column']},
{a:'배관 위',b:'보일러 밑',hm:[[1,3],[10,3],[11,3],[0,2]],lm:[[7,3],[12,3],[0,3],[5,2]],hd:['console','pipe','console'],ld:['pipe','barrel','console']}
];
const MS=[
{n:'주방 상륙',th:'beach',len:7000,fx:2600,fl:1800,bn:'왕바퀴 대장',bh:135,mix:[[0,6],[1,3],[4,4],[10,2],[11,2]],hv:[2,3],sum:4,dn:190},
{n:'불 끈 거실',th:'night',len:7200,fx:2800,fl:1800,bn:'형광등 왕나방',bh:160,mix:[[5,8],[0,2],[1,2],[12,3],[11,1]],hv:[2,3],sum:5,dn:170},
{n:'욕조 잠수',th:'sea',len:7200,fx:2700,fl:1800,bn:'배수구 머리카락',bh:180,mix:[[6,6],[0,3],[1,2],[12,2]],hv:[6,6],sum:6,dn:190,wat:true},
{n:'먼지 쌓인 옷장',th:'ruins',len:7600,fx:3000,fl:1900,bn:'음식물 쓰레기 거인',bh:205,mix:[[7,5],[0,4],[1,3],[10,3],[11,2],[12,2]],hv:[2,3],sum:7,dn:165},
{n:'보일러실 최종전',th:'space',len:8000,fx:3200,fl:2000,bn:'밥솥 탄 바퀴 여왕',bh:250,mix:[[0,4],[1,4],[7,3],[5,2],[10,3],[11,3],[12,3]],hv:[2,3],sum:0,dn:145}
];
const TP={
beach:[{skin:'#d9a878',vest:'#5a6b3a',pants:'#3b4a2c',boot:'#1b1b1b',hat:'#7a2f9e',visor:'#ffd33d'},{skin:'#d9a878',vest:'#8a3a3a',pants:'#3b2c2c',boot:'#1b1b1b',hat:'#9e2f4a',visor:'#ffd33d'}],
night:[{skin:'#9fc09a',vest:'#3a4a58',pants:'#2a3440',boot:'#15151c',hat:'#4a5a70',visor:'#ff6a6a'},{skin:'#b7d0a0',vest:'#58405a',pants:'#352a3a',boot:'#15151c',hat:'#7a4a8a',visor:'#ff6a6a'}],
sea:[{skin:'#d9a878',vest:'#2a5a7a',pants:'#1f3f58',boot:'#15151c',hat:'#1f7a8a',visor:'#9fe8ff'},{skin:'#d9a878',vest:'#7a3a5a',pants:'#3a2a40',boot:'#15151c',hat:'#9a2f6a',visor:'#9fe8ff'}],
ruins:[{skin:'#c99868',vest:'#a8884a',pants:'#7a6238',boot:'#2a1e10',hat:'#c8a85a',visor:'#4a2a10'},{skin:'#c99868',vest:'#8a4a2a',pants:'#5a3a22',boot:'#2a1e10',hat:'#a8482a',visor:'#4a2a10'}],
space:[{skin:'#e0c0a0',vest:'#c8d0e0',pants:'#6a7488',boot:'#222a38',hat:'#2a8aa8',visor:'#9fffff'},{skin:'#e0c0a0',vest:'#b84a6a',pants:'#5a3a4a',boot:'#222a38',hat:'#d8487a',visor:'#ffd0e0'}]
};
for(const th in TP)for(let i=0;i<2;i++)TP[th][i].k=th+i;
let bhv=1,WPG=0,dropFast=false,AIMA=0,decor=[],MV=false,BR=0,fw=0,flC='#ffe066',flR=8,wpT=0,wpN=0,bmb=null,rush=null,powN=0,cBonus=0,mis=0,route=-1,routeT=0,mcT=0,WATER=false,credits=3,contT=0,lockX=-1,evs=[],curEv=null,hz=[],hzT=0,zones=[],goT=0;
