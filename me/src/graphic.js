const W=1000,H=1778, ink='#1d1918',red='#e9361b',paper='#ffeacc',tau=Math.PI*2;
const {sin,cos,abs,min,max,pow,exp,sqrt}=Math;
const clamp=x=>min(1,max(0,x)), lerp=(a,b,v)=>a+(b-a)*v;
function smooth(a,b,t){let u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
function rand(seed){return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)}
function key(t,ar){
 for(let i=2;i<ar.length;i+=2)if(t<=ar[i])return lerp(ar[i-1],ar[i+1],smooth(ar[i-2],ar[i],t));
 return ar[ar.length-1]
}
function grain(make){
 let n=768,tile=make(n,n),g=tile.getContext('2d'),map=g.createImageData(n,n),r=rand(227);
 for(let p=0;p<n*n*4;p+=4){
 let v=r()+r()+r()-1.5,light=v>0;
 map.data[p]=light?255:81;map.data[p+1]=light?234:43;map.data[p+2]=light?197:2;map.data[p+3]=abs(v)*27;
 }
 g.putImageData(map,0,0);
 for(let i=0;i<13700;i++){
  let x=r()*n,y=r()*n,w=0.3+pow(r(),5)*2.8;
  g.fillStyle=r()<.7?'rgba(255,229,190,'+(.06+r()*.32)+')':'rgba(98,47,12,'+(.025+r()*.12)+')';
  g.beginPath();g.ellipse(x,y,w,w*(.26+r()*.64),r()*tau,0,tau);g.fill()
 }
 for(let i=0;i<320;i++){
  let x=r()*n,y=r()*n;g.strokeStyle=i%3?'#ffefca31':'#6f361819';g.lineWidth=.4+r();
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+r()*6-3,y+r()*8-4,x+r()*13-6,y+r()*14-7);g.stroke()
 }
 return tile
}
function renderer(c,tile){
 const pat=c.createPattern(tile,'repeat'),paths=new Map();
 function shape(d,color=ink){
 let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
 c.fillStyle=color;c.fill(p,'evenodd')
 }
 function push(x=0,y=0,r=0,s=1,h=s){c.save();c.translate(x,y);c.rotate(r);c.scale(s,h)}
 function pop(){c.restore()}
 function oval(x,y,a,b,col=ink,r=0){c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,r,0,tau);c.fill()}
 function line(x,y,a,b,w,col=ink){c.lineWidth=w;c.lineCap='round';c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.stroke()}
 function arc(x,y,a,b,u,v,w,col=ink){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,u,v);c.stroke()}
 function star(x,y,size,r,col=red){
 push(x,y,r,size/30);shape('M-4 -30L3 -29L4 -8L22 -22L27 -15L9 -2L30 6L26 14L6 7L4 30L-4 28L-4 8L-23 22L-28 16L-10 2L-29 -7L-26 -15L-5 -8Z',col);pop()}
 function heart(x,y,size,r){
 push(x,y,r,size/50);shape('M0 49 Q-60 7 -50 -24 C-45 -52 -12 -56 0 -22 C12 -54 48 -47 50 -21 Q54 1 0 49',red);pop()}
// Original cut-paper display alphabet. x-height 100, variable advances.
const block={
А:'M0 100L20 0H54L73 100H47L44 82H28L25 100ZM30 62H42L36 23Z',
Б:'M2 100V0H60V20H27V36Q66 32 66 67Q66 100 34 100ZM27 80Q42 82 42 68Q42 54 27 56Z',
В:'M1 100L3 0H32Q63 0 63 25Q63 42 51 47Q67 50 67 72Q67 100 34 100ZM27 19V39Q40 40 40 28Q40 18 27 19ZM27 58V81Q42 82 42 70Q42 57 27 58Z',
Г:'M1 0H56V24H27L26 100H0Z',
Ґ:'M1 0H36V-12H56V24H27L26 100H0Z',
Д:'M-1 79H6Q13 55 13 0H74V79H81V116H60V100H20V116H-1ZM32 79H49V22H37Q37 56 32 79Z',
Е:'M2 100L1 0H58V22H27V39H54V59H27V78H59V100Z',
Є:'M64 4L61 25Q30 12 26 40H56V59H26Q30 86 61 75L64 96Q3 116 1 52Q-1 -15 64 4Z',
Ж:'M0 0H25L39 39H42V0H65V39H68L82 0H107L87 47L109 100H83L68 58H65V100H42V58H39L25 100H-2L20 47Z',
З:'M4 5Q62 -14 63 26Q63 41 50 47Q66 52 66 70Q66 110 2 97L4 74Q41 86 40 69Q40 56 14 60V39Q38 41 38 29Q38 16 6 26Z',
И:'M2 0H26L24 55L46 0H70L69 100H45L47 46L25 100H1Z',
І:'M2 0H28L27 100H1Z',Ї:'M2 0H28L27 100H1ZM-7 -25H11V-7H-7ZM18 -25H36V-7H18Z',
К:'M1 0H27V39H30L45 0H71L49 47L72 100H45L30 58H27V100H1Z',
Л:'M0 79Q16 82 13 0H73V100H48V22H37Q39 108 0 100Z',
М:'M1 100L3 0H30L46 49L60 0H88L90 100H66L65 45L51 91H39L24 46V100Z',
Н:'M1 100L2 0H27V38H45V0H70L69 100H44V61H26V100Z',
О:'M36 -1Q71 -1 71 42V60Q71 101 35 101Q0 101 0 59V42Q0 -1 36 -1ZM36 20Q25 20 26 40V61Q25 81 36 81Q46 81 45 61V40Q46 20 36 20Z',
П:'M2 100V0H70V100H45V22H27V100Z',
Р:'M1 100L2 0H32Q66 0 66 34Q66 69 27 66V100ZM27 46Q41 47 41 33Q41 19 27 20Z',
С:'M60 3L56 26Q25 12 26 50Q26 88 57 75L61 97Q0 116 0 50Q0 -12 60 3Z',
Т:'M0 0H68V23H47L46 100H20L21 23H0Z',
У:'M-1 0H26L37 43L48 0H74L52 70Q42 107 6 100L7 78Q22 81 25 70Z',
Ф:'M31 0H56V10Q86 12 86 50Q86 88 56 90V100H31V90Q1 87 1 50Q1 12 31 10ZM32 29Q15 34 24 65L32 72ZM55 29V71Q72 65 63 34Z',
Х:'M0 0H28L38 29L48 0H74L52 47L75 100H48L37 68L26 100H-1L22 48Z',
Ц:'M1 0H26V79H43V0H68V79H77V116H55V100H1Z',
Ч:'M2 0H27V33Q27 50 44 45V0H69V100H44V66Q0 74 2 32Z',
Ш:'M1 0H25V79H39V0H63V79H77V0H101V100H1Z',Щ:'M1 0H25V79H39V0H63V79H77V0H101V79H110V116H88V100H1Z',
Ь:'M2 100V0H27V36Q66 32 66 67Q66 100 34 100ZM27 80Q42 82 42 68Q42 54 27 56Z',
Ю:'M0 0H24V39H34Q37 -1 68 -1Q102 -1 102 43V58Q102 102 68 102Q37 102 34 60H24V100H0ZM68 20Q58 20 58 50Q58 81 68 81Q78 81 78 50Q78 20 68 20Z',
Я:'M68 0V100H43V65H40L26 100H0L17 59Q2 53 2 32Q2 0 36 0ZM43 20Q26 18 27 34Q27 47 43 46Z',
'!':'M0 0H30L25 67H5ZM2 76H28V100H2Z','?':'M0 5Q61 -14 61 26Q61 42 46 51Q33 60 34 67H12Q10 53 24 40Q49 16 3 27ZM10 76H36V100H10Z',
'.':'M1 77H26V100H1Z',',':'M1 77H26L16 114H0Z','—':'M0 42H81V59H0Z','…':'M0 78H20V100H0ZM29 78H49V100H29ZM58 78H78V100H58Z',
'’':'M0 -8H22L11 26H-1Z','-':'M1 41H43V59H1Z'
};
block.Й=block.И+'M13 -23H28Q35 -10 43 -23H58Q55 -4 35 -5Q14 -5 13 -23Z';
const advance={А:74,Г:56,Ґ:56,Д:83,Е:60,Ж:110,І:31,Ї:37,Л:74,М:91,С:61,Ф:88,Ш:102,Щ:110,Ю:103,' ':31,'!':31,'?':61,'.':27,',':27,'…':79,'—':83,'’':24,'-':45}
function caption(str,x,y,sz,col=ink,angle=0,width=920){
 if(!str)return;
 const letters=Array.from(str.toUpperCase().replace(/['ʼ]/g,'’')),gap=9;
 if(letters.some(ch=>ch!==' '&&!block[ch])){
 push(x,y,angle);c.textAlign='center';c.fillStyle=col;c.font='900 '+sz+'px Trebuchet MS, sans-serif';c.fillText(str,0,0,width);pop();return
 }
 const len=letters.reduce((v,ch)=>v+(advance[ch]||70)+gap,0)-gap;
 push(x,y,angle,min(sz/100,width/len),sz/100);
 let pos=-len*.5;
 for(let i=0;i<letters.length;i++){
 let ch=letters[i],w=advance[ch]||70;
 if(block[ch]){
 push(pos+w/2,-50+1.85*sin(9*i+str.length),.027*sin(7*i+3),1,1+.025*cos(i*3));
 c.translate(-w/2,-50);shape(block[ch],col);pop()
 }
 pos+=w+gap
 }
 pop()
}
const milk='#fff6d9', wool='#f8e5b9', blush='#ff9a85', wine='#861b25', teal='#006366', sun='#ffbd44', dark='#1c1a25', verm='#ec3e2e';

function panel(x,y,w,h,color,r=0){
 c.fillStyle=color;
 c.beginPath();
 if(r)c.roundRect(x,y,w,h,r);
 else c.rect(x,y,w,h);
 c.fill()
}
function spark(x,y,r,fill,rot=0){
 push(x,y,rot,r/50);
 shape('M0 -50Q6 -6 38 0Q5 4 0 50Q-5 6 -38 0Q-6 -5 0 -50Z',fill);
 pop()
}
function strokePath(d,color,size){
 c.strokeStyle=color;c.lineWidth=size;c.lineJoin='round';c.lineCap='round';
 c.stroke(new Path2D(d))
}
function spotlight(t){
 panel(-200,-550,1400,2300,'#bc202d');
 for(let i=-1;i<12;i++){
  let x=i*106+20*sin(i*7);
  push(x,-600,.016*sin(i),1+sin(i*4)*.28,1);
  shape('M-28 -37Q-54 1100 -18 2170L42 2190Q8 800 32 -37Z',i%2?'#d22b30':'#d93130');
  shape('M-55 0Q-22 1262 -49 2220L-28 2220Q-37 982 -42 0Z','#9e182840');
  pop()
 }
 for(const [x,y,r] of [[74,230,35],[497,117,19],[590,227,42],[903,81,38],[920,404,19],[481,673,20],[651,51,12],[45,46,14],[110,543,13],[937,835,38],[280,102,15]]){
  spark(x,y,r*(1+.14*sin(x+t*3)),sun,.13*sin(t*2+x));
  oval(x-25,y+14,4,4,milk)
 }
}
function horn(round){
 push(0,0,0,round?.89:1,round?.73:1);
 const d='M-46 8 Q-45 -142 73 -244 Q103 -270 94 -239 Q40 -86 58 15Z';
 shape(d,'#774136');
 c.save();c.clip(new Path2D(d));
 shape('M-49 0Q-44 -150 97 -258 Q8 -89 18 41Z','#bd7139');
 shape('M-49 -5Q-50 -133 95 -259Q-3 -113 -20 11Z','#e39845');
 for(let n=0;n<6;n++){
  let y=-35-33*n;
  arc(-64,y-19,38,y+6,136,y+26,10-n*.6,'#5423299c')
 }
 c.restore();pop()
}
function ear(round,angle){
 push(0,0,angle,round?.91:1,1);
 shape('M-13 -14C17 -53 114 -76 173 -45C165 7 64 102 -13 30Z',milk);
 shape('M17 0Q62 -29 147 -38Q82 56 18 27Z',blush);
 shape('M17 0Q54 -20 97 -23Q69 -21 11 22Z','#db685e');
 pop()
}
function fork(x,y,rot,scale=1){
 push(x,y,rot,scale);
 shape('M-42 2Q-54 -73 -88 -148L-40 -166L-4 -77Q3 -70 7 -82L39 -174L88 -150L48 -1Q17 35 -42 2',dark);
 shape('M-80 -131L-62 -94L-57 -102L-72 -134ZM51 -145L29 -87L40 -94L61 -144Z','#494050');pop()
}
function hoof(x,y,angle,scale=1){
 push(x,y,angle,scale);
 shape('M-49 12L-48 -44L-10 -52L-3 -19L8 -53L49 -48L49 13Q-1 39 -49 12Z',dark);
 pop()
}
function coat(round,breath){
 const color=round?'#fa9859':teal;
 push(0,0,0,1-.13*breath,1);
 const d=round?'M-301 544Q-315 129 -42 124Q258 83 327 514L357 1270H-312Z':'M-317 744Q-300 299 -44 237Q194 197 252 625L314 1201H-351Z';
 shape(d,color);
 c.save();c.clip(new Path2D(d));
 if(round){
  for(let row=0;row<13;row++){
   let y=237+row*66;
   arc(-374,y-15,0,y+63,338,y-75,33,'#a32335')
  }
 }else{
  for(let y of [415,650,885]){
   for(let i=-5;i<6;i++){
    let x=i*79;
    let j=y-.00075*x*x;
    push(x,j,-.0014*x);
    shape('M-34 0L0 -39L34 0L0 41ZM-17 0L0 21L17 0L0 -23Z',milk);
    oval(0,0,7,7,sun);pop()
   }
   for(let delta of [-71,75]){
    arc(-400,y+delta-120,0,y+delta+120,400,y+delta-120,12,'#bed6ad')
   }
  }
 }
 c.restore();pop();
 if(!round){
  shape('M-81 117L-125 307Q-48 384 77 327L88 162Z',wool);
  strokePath('M-147 287Q-69 395 97 314','#004347',66);
  strokePath('M-144 271Q-57 368 99 297','#2c9185',50);
  for(let i=-5;i<=5;i++){line(i*21-24,295-i*i*1.1,i*21-27,334-i*i*1.29,6,'#046767')}
  push(20,350,-.13);
  oval(0,29,18,19,'#8f3926');
  shape('M-42 22Q-29 8 -28 -14Q-26 -50 -1 -49Q31 -49 32 -11Q34 7 45 21Z',sun);
  line(-36,11,37,11,6,'#f68b30');pop()
 }
}
function curls(round){
 if(round){
  for(const [x,y,r] of [[-158,-75,52],[-105,-117,49],[-44,-133,55],[25,-146,60],[88,-133,55],[141,-98,54],[171,-44,52]]){
   oval(x,y+7,r,r,'#f4d7ac');oval(x,y,r,r,milk)
  }
  for(let i=-1;i<2;i++){
   let x=71*i,y=-140+20*i*i;
   arc(x-18,y-9,x+2,y+24,x+23,y-5,7,'#e8cda2')
  }
 }else{
  shape('M-119 -132Q-124 -188 -36 -219L-49 -185Q-27 -210 66 -211L34 -184Q80 -185 113 -134L-22 -106Z',milk);
  shape('M-50 -151Q21 -128 83 -180Q54 -120 -11 -132Z','#efd6ae');
 }
}
function eye(side,o){
 let {pose,round,dx,dy,shut}=o;
 push(side*(round?97:89),round?-27:-25,side*(round?.054:.039),round?.95:1);
 let funny=pose===1||pose===5;
 let wink=pose===5&&side===1||pose===2&&side<0;
 let open=wink?0:1-shut;
 if(open<.15){
  arc(-49,2,0,round?-34:28,46,5,10,dark)
 }else{
  let radius=round?62:65;
  push(0,0,0,1,open);
  oval(0,3,radius+4,radius+3,'#f1d4a9');
  oval(0,0,radius,radius,'#fffcf4');
  let x=funny?-side*29:dx*26;
  let y=funny?side*(round?-19:18):dy*18;
  oval(x,y,34,36,'#ee9e2b');
  oval(x,y,30,12,dark,funny?side*.24:0);
  oval(x-11,y-9,5,5,'#fffdf5');
  if(!pose&&!round){
   shape('M-72 -84H74V-28Q-14 -17 -72 -28Z',milk);
   arc(-60,-28,-20,-21,61,-28,6,dark)
  }
  pop()
 }
 push(0,round?-78:-77,side*(pose?.26:.12)+o.brow*side*.28);
 arc(-25,0,-4,-8,27,-1,9,dark);
 pop();pop()
}
function mouth(o){
 const {round,pose,bleat}=o;
 let tongue=pose===1||pose===5;
 let scale=round?1.03:1;
 push(0,round?105:183,round?.018:-.016,scale);
 oval(0,1,round?99:90,65,blush);
 for(let i of [-1,1]){
  oval(38*i,-18,11,18,dark,.62*i);
  for(let j=0;j<3;j++)oval((57+j%2*10)*i,j*10,2.6,2.6,'#b74139')
 }
 if(tongue){
  shape('M-61 12Q4 37 62 11Q34 113 -40 63Z',dark);
  push(0,40,round?-.32:.29);
  shape('M-36 0Q-33 119 16 114Q63 117 36 1Q2 -12 -36 0Z','#f64b65');
  line(1,4,6,61,5,'#ad253b');pop()
 }else if(bleat>.05){
  oval(0,34,18+12*bleat,32*bleat,dark);oval(0,34+18*bleat,13,6*bleat,'#f17070')
 }else if(pose===2){
  arc(-42,14,2,60,46,12,9,dark)
 }else{
  arc(-30,24,3,round?17:23,31,26,7,dark)
 }
 pop()
}
function glasses(round){
 if(round){
  shape('M-183 -76L-15 -73L-21 -16Q-94 91 -161 -8ZM183 -76L15 -73L21 -16Q94 91 161 -8Z',dark);
  for(let s of [-1,1])line(s*73,-52,s*116,1,10,'#b5d8da')
 }else{
  for(let x of [-92,92]){
   c.beginPath();c.arc(x,-27,76,0,tau);c.lineWidth=14;c.strokeStyle=dark;c.stroke()
  }
 }
 line(-18,-40,18,-40,12,dark)
}
function wig(round){
 if(round){
  for(let i=-3;i<=3;i++){
   let x=i*60,y=-179+13*i*i;
   oval(x,y,54,61,i%2?'#153775':'#22579c');
   arc(x-24,y,x-18,y-26,x+4,y-25,6,'#5688c5')
  }
 }else{
  shape('M-198 -73Q-220 -211 -129 -248Q-173 -346 -49 -331Q78 -289 151 -304Q255 -221 143 -122Q15 -69 -118 -145L-165 -52Z','#ff657d');
  arc(-123,-233,24,-135,146,-235,20,'#ffacb0')
 }
}
function goat(x,y,rotation,s,o){
 push(x,y,rotation,s);
 const {round,pose}=o;
 for(let i of [-1,1]){
  push(i*(round?102:86),-126,i*.06,i,1);horn(round);pop()
  push(i*146,-100,i*(round?.36:.13)+i*o.ear,i,1);ear(round,0);pop()
 }
 if(!round){
  shape('M-60 195Q-81 302 -22 325L-11 296L9 348Q72 298 56 193Z','#fbebcd')
 }
 if(round){
  oval(0,10,211,183,milk);
  for(let i=0;i<10;i++){
   let a=i*.32;oval(177*cos(a),141*sin(a)+16,50,48,milk)
  }
 }else{
  shape('M-174 -51Q-178 -162 0 -174Q161 -178 175 -50Q176 53 88 183Q57 238 0 219Q-72 225 -132 86Q-168 35 -174 -51Z',milk)
 }
 if(round)curls(true);
 else {
  push(0,-147,o.comb*.26,1,1-.26*o.comb);push(0,147);curls(false);pop();pop()
 }
 for(let side of [-1,1]){
  oval(side*(round?147:106),round?50:61,round?34:24,14,round?'#ffb7a4':'#f5c3ad',side*-.15);
  eye(side,o)
 }
 mouth(o);
 if(pose===2)wig(round);
 if(pose===4)glasses(round);
 if(pose===2&&!round){arc(-4,193,-38,222,-67,188,18,dark);arc(4,193,38,222,67,188,18,dark)}
 pop()
}
function cat(t){
 push(475,810,-.17,.89);
 shape('M-191 -219L-70 -135Q-6 -153 68 -132L196 -225L201 230H-199Z',dark);
 for(let side of [-1,1]){
  oval(side*88,-12,63,60,milk);
  oval(side*86,-36,21,23,dark);
  for(let j=0;j<3;j++)line(side*57,57+j*14,side*226,38+j*37,4,milk)
 }
 shape('M-21 44L21 44L0 72Z',verm);
 pop()
}
function group(time,pose=0,pointer=null,clock=0){
 const progress=(a,b)=>smooth(a,b,time);
 const active=(a,b,d,e)=>progress(a,b)-progress(d,e);
 let comb=active(.06,.4,.69,.99),breath=active(.95,1.36,3.76,4.32);
 let signal=active(1.86,2.37,3.46,3.97),reply=active(2.52,2.73,3.51,3.97);
 let bleat=active(2.44,2.61,3,3.18)*(.86+.14*sin(time*53));
 let bob=reply*11*sin((time-2.52)*16);
 let idle=time<0,loop=clock%6;
 let tallX=pose?286:275,roundX=pose?721:737;
 let tallY=pose?416:459,roundY=pose?566:643;
 let breeze=pose?0:sin(clock*2.8);
 tallX+=signal*34;tallY+=breeze*6;
 roundY+=bob-breath*42-breeze*5;
 let train=progress(6.25,7);
 if(!pose){tallY+=train*48;roundY+=train*47}
 push(tallX,tallY);coat(false,0);pop();
 push(roundX,roundY);coat(true,breath);pop();
 if(pose===1){
  strokePath('M202 789Q-7 519 85 220',teal,76);
  strokePath('M259 689Q950 286 903 274',teal,78);
  fork(96,222,-.095,.86);fork(907,281,.03,.805)
 }
 function details(round){
  const beat=round?reply:signal;
  let eyes=idle&&pointer?pointer:null;
  let timed=round?loop-3.94:loop-1.21;
  let shut=pose?0:1-smooth(.015,.12,abs(timed));
  if(time>0)shut=max(shut,active(3.58,3.63,3.74,3.91));
  return {round,pose,bleat:round?0:bleat,comb,brow:beat,
   dx:eyes?clamp((eyes.x-(round?roundX:tallX))/420+.5)*2-1:(round?-1:1)*beat,
   dy:eyes?clamp((eyes.y-(round?roundY:tallY))/700+.5)*2-1:(round?-.58:.5)*beat+.67*train,
   ear:pose?.02:sin(clock*3+(round?2:0))*.055+max(0,cos(10*clock))**12*.084,
   shut}
 }
 goat(tallX,tallY,pose?.138:-.062+signal*.2+.013*breeze,1,details(false));
 goat(roundX,roundY,pose?-.135:.046-.2*reply-.012*breeze,1,details(true));
 if(comb>.005){
  let x=-86+385*comb+comb*46*sin(time*21),y=892-604*comb;
  arc(-35,924,-26,311,x,y,72,teal);
  line(x-32,y+57,x,y,70,milk);hoof(x,y,.98,.9)
 }

 if(pose===3){
  push(627,790,-.15,2.7);oval(0,0,176,128,milk);oval(0,0,161,115,blush);
  for(let j of [-1,1])oval(69*j,-9,31,52,dark,j*.39);pop()
 }
 if(pose===5)cat(time)
}

Object.assign(block,{
 '2':'M0 32Q0 0 33 0Q66 0 66 28Q66 50 33 77L66 76V100H1V81Q42 38 39 29Q39 19 33 19Q25 19 26 35Z',
 '0':'M35 0Q68 0 68 38V63Q68 101 34 101Q1 101 1 62V37Q1 0 35 0ZM34 20Q26 20 26 36V66Q26 80 35 80Q43 80 43 66V35Q43 20 34 20Z',
 '7':'M1 0H69V20Q45 62 42 100H11Q18 61 39 22H0Z',
 '3':'M1 6Q60 -15 63 24Q64 42 53 47Q69 55 65 78Q59 111 2 97L4 75Q39 85 39 69Q39 56 13 59L14 39Q38 42 38 29Q38 18 4 26Z',
 '1':'M2 21L29 1H52V79H69V100H5V79H25V32L10 44Z',
 '«':'M-2 49L18 15H36L21 49L37 84H18ZM30 49L49 15H67L52 49L68 84H49Z',
 '»':'M0 15H19L38 50L18 84H0L15 50ZM32 15H51L70 50L50 84H32L47 50Z'
})
function year(y,scale=1){
 push(500,y,0,scale);
 for(let side of [-1,1]){
  line(side*98,0,side*203,0,3,sun);
  spark(side*227,0,16,sun);
 }
 caption('2027',0,22,44,sun);pop()
}
function boothText(t,clock,video){
 if(t<0){
  year(108);
  caption('Фото на пам’ять',500,273,102,milk,-.026,857);
  arc(313,315,496,291,680,305,6,sun)
 }else if(t<3.57){
  let n=t<1?'3':t<2?'2':'1';
  if(t<2.47){
   let progress=t%1,scale=.91+.28*exp(-6*progress)*sin(11*progress);
   push(502,171,0,scale);oval(0,0,102,102,milk);
   caption(n,0,66,133,verm);
   for(let j=0;j<12;j++){push(0,0,j*tau/12);line(0,119,0,134+10*sin(12*t),6,sun);pop()}
   pop()
  }else{
   let k=key(t,[2.47,.3,2.62,1.075,2.77,1,3.45,1,3.57,0]);
   if(k>0){push(543,166,-.095,k);
   shape('M-156 5Q-157 -88 4 -85Q152 -87 152 3Q147 82 0 85L-103 137L-80 77Q-155 61 -156 5Z',milk);
   caption('МЕ?',0,39,86,dark);pop()}
  }
 }else if(t<6.85){
  for(let i=-1;i<=1;i++){
   let k=smooth(4.51+i*.16,4.69+i*.16,t);
   oval(500+i*44,194-12*sin(8*clock+i),12*k,12*k,milk)
  }
 }else{year(102,1.08)}
}
function photo(pose,names){
 panel(0,0,1200,1500,'#fff6dd');
 c.save();
 c.beginPath();c.rect(48,47,1104,1038);c.clip();
 push(48,47,0,1.104);spotlight(1);group(0,pose,null,0);pop();c.restore();
 let label=names.filter(Boolean).join(' та ');
 if(label){
  const size=min(56,1450/max(1,Array.from(label).length));
  push(600,1035,-.014);
  panel(-459,-46,918,89,'#fff6dd',8);
  caption(label,0,size*.46,size,ink,0,840);pop()
 }
 caption('Нехай у 2027-му поруч будуть ті,',600,1184,54,dark,-.009,1056);
 caption('хто розуміє тебе',600,1280,66,dark,.004,940);
 caption('з першого «МЕ»',600,1417,104,'#c41d30',-.02,852);
 heart(99,1375,29,-.27);heart(1101,1359,29,.28)
}
function texture(w,h){c.fillStyle=pat;c.fillRect(0,0,w,h)}
function print(pose,names){
 c.save();c.scale(c.canvas.width/1200,c.canvas.height/1500);
 photo(pose,names);texture(1200,1500);c.restore()
}
function draw(time,clock,options={}){
 let {pose=1,names=[],pointer=null,video=false,instant=null}=options;
 const S=(a,b)=>smooth(a,b,time);
 const feed=key(time,[0,0,5.1,0,5.54,.155,5.66,.154,6.18,.46,6.29,.46,6.99,.81,7.13,.81,7.65,1]);
 c.save();c.scale(c.canvas.width/1000,c.canvas.height/1778);
 spotlight(clock);
 if(feed<1){
  let retreat=S(6.48,7.56);
  push(0,330+retreat*1030);
  group(time,0,pointer,clock);pop()
 }
 boothText(time,clock,video);
 const edge=video?1544:1440;
 panel(0,edge,1000,1778-edge,'#211d27');
 panel(0,edge,1000,11,'#ffc35a');
 panel(0,edge+11,1000,7,'#944532');
 panel(24,edge-18,952,37,'#18121a',18);
 panel(31,edge-17,936,5,'#811620',2);
 panel(38,edge+14,919,4,'#504153',2);
 if(video){
  caption(time<0?'Зробимо фото?':time<3.6?'Увага, знімаю!':time<7.7?'Друкую…':'З Новим роком!',500,1701,74,milk,-.018,820)
 }else if(time>=0&&time<7.85){
  caption(time<3.6?'Дивимось сюди!':time<4.79?'Знято!':'Друкую…',500,1628,60,milk,.002,795)
 }
 if(feed>0){
  c.save();c.beginPath();c.rect(0,0,1000,edge+2);c.clip();
  const lifted=S(7.39,8.06),tilt=lifted*(-.035+.082*exp(-5*max(0,time-7.64))*sin(max(0,time-7.65)*9));
  let scale=.716+(video?.039:.026)*lifted;
  let center=video?832:777;
  let scroll=lerp(edge+537,center,feed)-lifted*9;
  push(500,scroll,tilt,scale);push(-600,-750);
  c.shadowColor='#351111ac';c.shadowBlur=c.canvas.width*.026;c.shadowOffsetY=c.canvas.height*.009;
  panel(0,0,1200,1500,milk);c.shadowColor='transparent';
  if(instant)c.drawImage(instant,0,0,1200,1500);else photo(pose,names);
  pop();pop();c.restore()
 }
 if(time>7.3&&time<11.8){
  const random=rand(518);
  for(let n=0;n<72;n++){
   const side=n%2?1:-1,age=(time-7.32-random()*.75)/(2.5+random()*.9);
   const x=500+side*(430+95*random()+37*sin(age*7+n));
   const y=-42+1430*age;
   if(age<=0||age>=1)continue;
   const tint=[milk,sun,'#fc99a0','#65daca'][n%4];
   push(x,y,age*12+n,sin(age*Math.PI));
   if(n%4===1)spark(0,0,25,tint);else panel(-9,-16,18,32,tint,4);
   pop()
  }
 }
 if(time>=3.57&&time<4.14){
  c.globalAlpha=key(time,[3.57,0,3.62,1,3.73,1,4.14,0]);panel(0,0,1000,H,'#fffbea');c.globalAlpha=1
 }
 texture(1000,1778);c.restore()
}
return {draw,print}
}
