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
 if(d.startsWith("M-339")||d.startsWith("M-172")||d.startsWith("M-96")){let j=0;d=d.replace(/-?[0-9]+/g,v=>String(+v+Math.round(1.55*sin(++j*8.2+phase))))} let p=paths.get(d);if(!p){p=new Path2D(d);paths.set(d,p)}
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

let phase=0;
function twos(){
 shape('M1 104Q-2 -3 104 0Q205 0 202 91C201 159 134 197 99 255L199 253L199 330L1 330L3 266C33 207 118 138 118 91Q118 66 101 66Q82 66 82 105V120L1 119Z')
 }
 function zero(){
 shape('M106 0Q209 -3 207 109L205 228Q206 333 100 332Q-2 330 0 222L2 102Q2 0 106 0ZM105 65Q87 64 86 91L84 235Q83 266 102 266Q120 267 120 238L122 91Q122 64 105 65Z')
 }
 function six(){
 shape('M202 95H122V87Q122 64 104 64Q85 64 85 96V141Q99 119 140 120Q204 120 204 196V236Q204 333 102 332Q-2 332 0 224L1 108Q0 0 106 0Q206 0 202 95ZM103 176Q84 176 84 204V237Q84 267 102 267Q121 267 121 237V204Q121 176 103 176Z',red)
 }
 function seven(){shape('M0 0L208 1L207 67Q132 194 119 330L23 330Q32 211 115 76L2 77Z',red)}
 function paw(x,y,a,k=1){
 push(x,y,a,k);shape('M-96 -26C-94 -90 -44 -111 13 -94C84 -83 112 -23 98 19Q90 49 54 46Q31 71 -5 53Q-37 65 -62 46Q-103 30 -96 -26Z')
 shape('M-10 56Q-20 23 -12 3Q-26 20 -18 56ZM54 49Q65 17 50 -7Q60 26 45 50Z',paper);pop()
 }
 function limb(x,y,bend){
 let by=y-66;
 c.beginPath();c.moveTo(-260,325);
 c.bezierCurveTo(119,495+bend,x-225,by-142,x+9,by-31);
 c.bezierCurveTo(x+89,by-2,x+30,by+98,x-71,by+54);
 c.bezierCurveTo(x-239,by-8,100,763+bend,-260,544);
 c.fillStyle=ink;c.fill()
 }
 const milk='#fffaf0', wool='#f8e5b9', blush='#ff9a85', wine='#861b25', teal='#006366', sun='#ffbd44', dark=ink, verm='#ec3e2e';

function horn(round){
 push(0,0,0,round?.89:1,round?.73:1);
 const d='M-46 8 Q-45 -142 73 -244 Q103 -270 94 -239 Q40 -86 58 15Z';
 shape(d,ink);border(d,10);
 c.save();c.clip(new Path2D(d));
 shape('M-49 0Q-44 -150 97 -258 Q8 -89 18 41Z','#cb5533');
 shape('M-49 -5Q-50 -133 95 -259Q-3 -113 -20 11Z','#ffad60');
 for(let n=0;n<6;n++){
  let y=-35-33*n;
  arc(-64,y-19,38,y+6,136,y+26,10-n*.6,'#5423299c')
 }
 c.restore();pop()
}
function ear(round,angle){
 push(0,0,angle,round?.91:1,1);
 outline('M-13 -14C17 -53 114 -76 173 -45C165 7 64 102 -13 30Z',milk,8);
 shape('M17 0Q62 -29 147 -38Q82 56 18 27Z',blush);
 shape('M17 0Q54 -20 97 -23Q69 -21 11 22Z','#db685e');
 pop()
}
function hoof(x,y,angle,scale=1){
 push(x,y,angle,scale);
 shape('M-49 12L-48 -44L-10 -52L-3 -19L8 -53L49 -48L49 13Q-1 39 -49 12Z',dark);
 pop()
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
  outline('M-119 -132Q-124 -188 -36 -219L-49 -185Q-27 -210 66 -211L34 -184Q80 -185 113 -134L-22 -106Z',milk,8);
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
  if(!pose&&!round&&!o.wide){
   shape('M-72 -84H74V-28Q-14 -17 -72 -28Z',milk);
   arc(-60,-28,-20,-21,61,-28,6,dark)
  }
  pop()
 }
 push(0,round?-78:-77,side*.12+o.brow*side*.55);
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
  arc(-30,24,3,23+o.grin*29,31,26-o.grin*17,7,dark)
 }
 pop()
}
function goat(x,y,rotation,s,o){
 push(x,y,rotation,s);
 const {round,pose}=o;
 for(let i of [-1,1]){
  push(i*(round?102:86),-126,i*.06,i,1);horn(round);pop()
  push(i*146,-100,i*(round?.36:.13)+i*o.ear,i,1);ear(round,0);pop()
 }
 if(!round){
  outline('M-60 195Q-81 302 -22 325L-11 296L9 348Q72 298 56 193Z','#fffbef')
 }
 if(round){
  oval(0,10,211,183,milk);
  for(let i=0;i<10;i++){
   let a=i*.32;oval(177*cos(a),141*sin(a)+16,50,48,milk)
  }
 }else{
  outline('M-174 -51Q-178 -162 0 -174Q161 -178 175 -50Q176 53 88 183Q57 238 0 219Q-72 225 -132 86Q-168 35 -174 -51Z',milk)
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


 if(pose===2&&!round){arc(-4,193,-38,222,-67,188,18,dark);arc(4,193,38,222,67,188,18,dark)}
 pop()
}
