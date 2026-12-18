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

let opt={},react={},phase=0;
function impatient(clock){let u=clock%12;return (smooth(3.8,4.06,u)-smooth(4.12,4.28,u))+(smooth(4.36,4.54,u)-smooth(4.57,4.72,u))}
function actions(t,clock){
 let e=opt.touch||'',v=opt.age??99,l=opt.egg??99,w=opt.roll??99;
 const hit=(a,b,c,d)=>smooth(a,b,v)-smooth(c,d,v);
 let pat=e==='pet'?hit(0,.14,.7,1.36):0;
 let egg=l<4.8?l:0,roll=w<4.4?w:0;
 let y=t-9.5;
 return {ear:e==='ear'?opt.side:0,twitch:hit(0,.1,.24,.59)*cos(v*19),
 lean:pat*opt.side||0,pat,sneeze:e==='nose'?hit(.12,.32,.38,.65):0,
 left:e==='paw'&&opt.side<0?hit(0,.23,.76,1.1):0,right:e==='paw'&&opt.side>0?hit(0,.23,.7,1.1):0,
 egg,roll,hug:smooth(1.59,2.32,l)-smooth(4,4.73,l),
 yawn:y>2.5&&!opt.focus&&v>2&&!egg?(smooth(2.74,3.23,y)-smooth(3.4,3.98,y)):0,
 label:v<1.5&&e&&e!=='seven'}
}
function tail(clock,k){
 c.save();c.translate(0,(1-k)*121);
 let xx=886+36*sin(clock*2.25),yy=654+47*cos(clock*2);
 c.beginPath();c.moveTo(603,841);c.bezierCurveTo(885,912,974,818,xx,yy);
 c.bezierCurveTo(xx-68,yy-74,xx+29,yy-157,xx+54,yy-82);
 c.strokeStyle=ink;c.lineCap='round';c.lineWidth=69;c.stroke();
 c.restore()
}
function belly(u,clock){
 let a=smooth(0,.63,u)-smooth(3.78,4.38,u);
 let b=sin(clock*9);
 push(480,519,Math.PI*a,.97-.405*a);
 oval(0,-214*a,308,240+273*a);
 if(a>.24){
 oval(0,-364*a,147*a,188*a,paper);heart(0,-385*a,60*a,-.19);
 for(let i of [-1,1]){
 push(i*203,-601*a,i*.4+b*.13,a);
 oval(0,0,94,120);oval(0,5,46,33,red);for(let j=-1;j<=1;j++)oval(j*39,-57+j*j*10,15,19,red);pop()
 }}
 for(let i of [-1,1])paw(i*(184+36*b*a),308-577*a,-i*a*2.7)
 shape('M-334 -97L-321 -334L-145 -226Q0 -282 145 -226L321 -334L334 -97Q425 252 0 259Q-425 252 -334 -97Z')
 for(let i of [-1,1]){
 push(i*160,0,0,i,1);arc(-74,12,0,-58,74,12,14,paper);
 for(let j=0;j<3;j++){push(-15,124+j*22,.19*(j-1));line(0,0,164,0,5,paper);line(165,0,303,3,6);pop()}pop()
 }
 shape('M-39 92L41 92L0 136Z',red);arc(0,137,-22,191,-60,145,7,paper);arc(0,137,22,191,60,145,7,paper);pop()
}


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
 function face(t,clock,idle,ptr,calm){
 let S=(a,b)=>smooth(a,b,t),K=ar=>key(t,ar),sleep=S(6.26,7.52),purr=sleep*(1.8*sin(clock*26)+5*sin(clock*3.6)),
 shy=S(2.72,3.06)-S(4.24,4.68),alarm=S(2.43,2.52)-S(2.53,2.97),zoom=1+shy*.12+alarm*.04;
 let x=K([0,346,.48,329,1.52,354,1.86,401,2.44,468,2.62,449,3.1,458,4.11,458,4.67,332,5.25,273,5.63,239,6.19,294,7.22,480,7.53,470])+3*sin(clock*2.3);
 let y=K([0,302,1.44,280,1.95,337,2.45,442,2.6,347,3.14,403,4.18,405,4.66,327,5.33,357,5.57,429,6.08,375,6.5,397,7.21,637,7.49,614,7.75,627])+5*sin(clock*2.6)+purr;
 let a=K([0,.34,.95,.42,1.5,.3,2.38,.51,2.6,.11,3.09,-.044,3.78,-.044,4.12,.046,4.66,-.24,5.5,.13,5.94,.29,6.4,.2,7.35,-.047])+.009*sin(clock*3);
 const tilt=K([0,0,2.42,0,2.55,.37,2.88,0,3.83,0,4,.23,4.16,0,5.38,0,5.52,.28,5.85,0,6.6,0,7.3,.08]);
 let glance=idle?(smooth(1.84,2.1,clock%12)-smooth(3.31,3.7,clock%12)):0;
 if(idle){a-=glance*.22;x+=glance*28;y+=glance*22}
 y+=shy*60;
 if(t>=9){x+=react.lean*15+react.hug*72;y+=react.yawn*13+react.pat*18-52*react.sneeze+react.hug*53;
 a+=.12*react.lean+.13*react.sneeze+.17*react.hug;}
 let rough=sin(Math.floor(clock*9)*13);
 push(x,y,a,zoom*(1+rough*.002),zoom*(1-rough*.002));
 if(shy>.05){
 let n=smooth(3.18,3.52,t)-smooth(4.28,4.48,t);
 if(n>.01){push(3,-307+5*sin(10*clock),-.08,n);
 c.beginPath();c.ellipse(0,0,144,26,0,0,tau);c.strokeStyle=red;c.lineWidth=12;c.stroke();
 star(136,-11,23,t);star(-157,18,14,-t);pop()}}

 for(let side of [-1,1]){
 push(side*249,-112,side*(tilt+(react.ear===side?react.twitch*.58:0)+max(0,sin(clock*3.65+side*.5))**20*.09),side,1);
 shape('M-172 -54Q-76 -165 51 -247Q64 -257 68 -236Q98 -59 86 118L-42 75Z');pop()
 }
 shape('M-339 -108C-288 -252 -79 -261 36 -246C197 -232 340 -179 343 -26C354 158 245 258 24 261C-232 269 -401 121 -339 -108Z');
 let blink=(v,d=.111)=>1-smooth(0,d,abs(v)), shut=max(blink(clock%4.93-1.05),blink(clock%4.93-1.35)*.8);
 if(!idle)shut=max(blink(t-.57),blink(t-2.51,.147),blink(t-3.64),blink(t-5.55,.18),S(6.45,6.98),blink(t-6.15));
 let look=K([0,.86,1.76,.85,2.39,1.35,2.75,1.35,3,0,4.22,0,4.46,-.79,5,-.68,5.51,1,6.35,.9,7,0]), mag=K([0,1,2.8,1,3,0,4.19,0,4.47,1]);

 if(idle){if(ptr){mag=ptr.m;look=ptr.a}
 if(!opt.focus){mag*=1-glance;look=lerp(look,1.42,smooth(5.83,6.2,clock%12)-smooth(7.25,7.56,clock%12))}
 if(opt.cover){mag=0}
 }
 let eye=0;
 if(t>8.8){
 let period=t-9;
 eye=(smooth(.3,.77,period)-smooth(2.08,2.48,period))*.64;
 if(opt.focus&&ptr){eye=.86;look=ptr.a;mag=ptr.m}
 if(react.egg>0){eye=1;look=react.egg<1.1?1:0;mag=react.egg<1.1?.94:0}
 eye*=1-max(react.sneeze,react.pat,react.hug);
 shut=1-eye*(1-blink(period%5.2-1.56,.154))
 }
 if(opt.cover)shut=0;
 if(shy>.56&&t>3.63){look=-1.05;mag=.75}

 let dx=cos(look-a)*mag,dy=sin(look-a)*mag;
 for(let side of [-1,1]){
 let realShut=shut;if(react.egg>0&&react.egg<.84&&side<0)shut=1;push(168*side,-2,side*-.105,side===-1?1.04:.97);
 let o=1-shut,w=118+shy*6,h=(104+18*shy+10*alarm)*o;
 if(o>.03){
 oval(0,0,w,h,paper);
 let pr=25+20*shy+alarm*7;
 oval((w-pr-3)*dx-side*shy*12,(104+18*shy-pr-3)*dy*o,pr,pr*o,ink);
 if(shy>.5)oval((w-pr-3)*dx-side*shy*12-13,(104+18*shy-pr-3)*dy*o-13*o,7,7*o,paper);
 }
 if(shut>.72){c.globalAlpha=clamp((shut-.46)*2);arc(-84,25,0,25-96*sleep,84,19,14,paper);c.globalAlpha=1}
 pop();shut=realShut
 }
 shape('M-35 108Q-43 99 -27 97Q0 93 31 98Q42 100 34 111L6 140Q1 146 -5 139Z',red);
 if(react.yawn>.05||react.sneeze>.15){let k=max(react.yawn,react.sneeze);
 oval(0,189,36*k,45*k,paper);oval(0,191,30*k,39*k,ink);oval(0,215,20*k,11*k,red)
 }else if(sleep>.03){
 push(0,141,0,sleep);line(0,1,0,19,6,paper);arc(0,19,-29,54,-53,14,6,paper);arc(0,19,30,54,53,12,6,paper);pop()
 }
 if(shy>.01)oval(3,174,(12+3*sin(26*t))*shy,15*shy,paper);
 if(t>3.69&&t<4.34){push(345,-30,.23,sin((t-3.69)*Math.PI/.65));oval(0,0,19,14,red);line(15,1,15,-69,8,red);line(15,-69,49,-56,11,red);pop()}
 for(let side of [-1,1]){
 push(side*100,136,side*(.035*sin(clock*5)+alarm*.2),side,1);
 for(let i=0;i<3;i++){
 push(0,i*17,(i-1)*.18+.012*sin(clock*8+i)+rough*.006+react.sneeze*.2);
 shape('M0 0Q94 -33 218 -20L218 -17Q99 -28 0 6Z',paper);
 shape('M186 -22Q315 -20 422 40Q308 -10 186 -14Z');pop()
 }pop()
 }
 pop()
 }


 const rng=rand(96),bits=Array.from({length:112},(_,i)=>[rng(),rng(),rng(),rng(),rng(),rng()]);
 return function frame(t,clock,idle=false,ptr=null,video=false,options={}){
 opt=options;phase=Math.floor(clock*7)%5;react=actions(t,clock);
 let drag=opt.drag||0,dodge=opt.alt?key(t,[0,0,.25,0,.46,1,.71,.63,.86,0,1.05,0,1.24,1,1.45,.61,1.72,0]):0;
 let tap=idle?impatient(clock):0;
 let withdraw=smooth(2.54,3.18,t)-smooth(4.28,4.72,t);
 let width=options.width||W,height=options.height||H,margin=(width-W)/2;

 let S=(a,b)=>smooth(a,b,t),K=ar=>key(t,ar),settle=S(6.23,7.32);
 c.save();c.scale(c.canvas.width/width,c.canvas.height/height);c.translate(margin,0);
 c.fillStyle=paper;c.fillRect(-margin,0,width,height);
 let shock=K([0,0,2.44,0,2.48,1,2.82,0,5.51,0,5.54,1,5.87,0]);
 push(0,shock*13*sin(t*68));
 for(const [x,y,r,s] of [[104,819,.4,28],[916,621,.2,22],[851,350,-.37,31],[83,579,0,18],[643,102,.14,26],[310,744,.2,15],[927,798,.25,17],[464,61,0,17]]){
 if((x===643||x===464)&&(opt.name||react.label||react.egg||react.roll))continue;let k=S(5.6,6.86);
 if(x===310||x===83||x===643||x===464){if(!k)continue}
 let b=(.93+.08*sin(clock*2+x))*(x===310||x===83||x===643||x===464?k:1);
 star(x,y+sin(clock*2+y)*7,s*b,r+.1*cos(clock*2+r)+k*1.5)
 }
 // A line of type balanced on the edge of a shelf

 let bend=t<5.52?0:sin((t-5.52)*31)*exp(-9*(t-5.52))*26;
 const floor=1292+bend;
 c.beginPath();c.moveTo(-500,1291);c.quadraticCurveTo(357,1285,797,floor-6);
 c.lineTo(795,floor+15);c.quadraticCurveTo(280,1306,-500,1311);c.fillStyle=ink;c.fill();
 for(let j=0;j<4;j++) if(j<3||t<1.95||t>5.27){
 let strength=j<3?1:t<1.95?1-S(1.76,1.97):S(5.32,5.52);
 oval(j===3?751:128+j*216,floor+13,104*strength,10,'#54290924');oval(j===3?750:131+j*216,floor+20,71*strength,9,'#5b260d0f')}
 if(settle>.03){push(583,825,0,settle);push(-583,-825);tail(clock,settle);pop();pop()}
 if(margin>0){
 for(let side of [-1,1])for(let n=0;n<4;n++)star(500+side*(500+margin*(n%2?.34:.7)),223+n*410+side*46+sin(clock+n)*8,18+6*n,cos(n+clock*.4));
 }

 let pawX=K([0,687,.35,625,.72,687,1.03,696,1.5,599,1.84,818,2,817,2.51,809,2.89,401,3.23,335,4.16,335,4.56,298,5.39,302,5.66,207,6.26,202,7.21,231]),
 pawY=K([0,909,.33,824,.73,909,.99,908,1.44,786,1.8,910,2,977,2.5,1015,2.95,701,3.18,694,4.17,699,4.5,663,5.28,753,5.62,807,6.36,761,7.22,910])+sin(clock*3.1)*4;
 let pawA=K([0,.25,.31,-.21,.7,.25,1.4,-.12,1.92,.59,2.45,.83,2.88,.05,3.14,-.3,4.28,-.3,5.5,.39,6.7,.21,7.28,0]);

 pawX+=drag*126+tap*14-dodge*26-307*withdraw;
 pawY+=drag*27-tap*48-103*withdraw;
 if(opt.alt&&t<1.6){pawY+=70*dodge;pawX+=53*dodge}
 if(opt.cover)pawY-=58;
 if(t>1.63&&t<1.97){push(585,823,.19);c.globalAlpha=sin((t-1.63)/.34*Math.PI);shape('M-54 -26Q93 -46 191 -9Q63 -36 -54 -26M-40 -58Q69 -77 148 -45Q68 -67 -40 -58',red);pop()}
 let tucked=S(2.47,3.08)-S(4.36,4.75),fold=S(6.17,7.1);

 if(margin>0&&fold<.94){push(-620*fold,0);
 c.beginPath();c.moveTo(-margin-12,-40);c.quadraticCurveTo(-55,40,137,276);c.lineTo(145,438);c.quadraticCurveTo(-93,664,-margin-14,628);c.fillStyle=ink;c.fill();pop()
 }
 if(!react.roll&&react.hug<.33){push(306*fold,tucked*25+fold*226,0,1,1-.16*fold);
 shape('M-26 202Q127 353 250 350L267 536Q109 447 -26 555Z');pop()}
 if(fold<1&&withdraw<.97){push(pawX,pawY,.86*fold,1-fold,1-fold);push(-pawX,-pawY);limb(pawX,pawY,-45*settle);pop();pop()}
 if(fold>0&&!react.roll&&react.hug<.33){push(243,744,0,fold);oval(0,0,93,146);pop()}

 if(opt.alt&&t>1.15&&t<2.7){let a=S(1.15,1.7)-S(2.05,2.7);push(152,523,.03,a);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(195,234,471,299);c.strokeStyle=ink;c.lineCap="round";c.lineWidth=107;c.stroke();pop()}
 if(!react.roll)face(t,clock,idle,ptr);
 else belly(react.roll,clock);
 if(settle>.01){oval(442,952,323*settle,10,'#54290917')}

 for(let i=0;i<3;i++){
 let dt=t-5.515-(2-i)*.07,jump=clamp(dt/.39),h=sin(jump*Math.PI)*[25,43,57][i];
 push(134+215*i,floor-h,-.006+sin(jump*tau)*.066);push(-101,-331);if(i===1)zero();else twos();pop();pop()
 }
 if(t<2.51){
 let u=max(0,t-1.84);
 let rot=K([0,.15,.34,.088,.77,.199,1.19,.136,1.6,.105,1.84,.414])+u*3.95+(idle?.012*sin(clock*4):0);
 let x=756+S(1.66,1.86)*46+u*264+S(1.92,2.16)*88,y=floor-1+u*u*2170;

 x+=32*drag+22*dodge;y-=36*dodge;
 rot+=.255*drag+.248*dodge;
 push(x,y,rot);push(-102,-331);six();
 if(dodge>.01){oval(53,38,23,18,paper);oval(69,36,8,10,ink)}
 pop();pop()
 }
 if(t>=4.81){
 let z=clamp((t-4.81)/.71),bt=t-5.52;
 let bounce=(s,l,amt)=>{let u=clamp((bt-s)/l);return 4*u*(1-u)*amt};
 let squash=K([0,1,5.51,1,5.565,.86,5.72,1.04,5.85,1,5.925,.96,6.05,1]);
 let angle=K([0,.27,4.81,.27,5.45,-.054,5.52,0,5.73,.093,5.91,0,6.01,-.024,6.14,0]);
 push(785+40*(1-z)+12*react.hug,-100+1391*z*z+bend-85*react.hug-bounce(0,.38,101)-bounce(.38,.21,27)-bounce(.59,.12,6),angle-.09*react.hug,1/squash,squash);
 push(-104,-331);seven();pop();pop()
 }

 if(!react.roll){
 if(react.hug>.01){arc(362,879,438,984,588,962,92*react.hug);arc(722,835,879,865,862,1002,78*react.hug)}
 if(withdraw<.98)paw(pawX+react.hug*380,pawY-125*react.left+react.hug*94,pawA+react.hug*.31,1-withdraw);
 if(settle>.05)paw(461+132*settle+react.hug*258,475+434*settle-135*react.right+react.hug*131,.23*(1-settle)-react.hug*.32,settle)
 }
 if(opt.alt&&t>1.15&&t<2.7){
 let a=S(1.15,1.7)-S(2.05,2.7);paw(137+490*a,535+316*a,.4,a);
 }

 if(t<1.75){
 push(912,922,-.04,.91+.085*sin(clock*6));shape('M-5 8Q37 19 39 59Q57 56 47 41Q34 7 -3 -1ZM17 -28Q65 -13 73 27Q86 26 79 11Q62 -24 20 -39Z',red);pop()
 }
 let question=S(2.81,3.13)-S(4.21,4.41);
 if(question>.01){
 if(t<3.55){push(919,318,.19,question);caption('?',0,0,107,red);pop()}
 }
 if(t>4.38&&t<5.2){
 push(711,192,-.3,sin((t-4.38)*Math.PI/.82));shape('M-4 5L-40 -65L-17 -73L6 0ZM20 -3L25 -77L47 -71L29 3ZM41 11L86 -50L100 -32L49 18Z',red);pop()
 }
 if(t>5.52){
 bits.forEach(([a,b,d,e,f,g],i)=>{
 let dt=t-5.52-.86*a,age=dt/(1.4+2.5*d);
 if(age<0||age>=1)return;
 let x=775+(b-.635)*1780*(1-exp(-dt*1.74))+sin(e*12+dt*6)*dt*38,y=1226-(650+859*g)*dt+dt*dt*410;
 if(x<0||x>1000||y>1590)return;
 push(x,y,dt*(e*10-4),min(1,(1-age)*4)*(.56+.56*f));
 let col=i%6===0?ink:red;
 if(i%8===0)star(0,0,22,0,col);else if(i%4===0)oval(0,0,8,8,col);else{c.fillStyle=col;c.fillRect(-5,-14,11,26*cos(dt*8+d))}
 pop()
 })
 }
 if(t>6.41&&!react.roll&&!react.egg&&!opt.name&&!react.label){
 for(let i=0;i<3;i++){
 let u=((min(t,9.4)-6.41)*.5+.28*i+.14+max(0,clock-13)*.14)%1;
 heart(309+175*i+18*sin(u*7+i),336-290*u,33*(S(6.41,7.4))*sin(u*Math.PI),.21*sin(u*5+i*5))
 }
 }
 pop();

 if(t<.4&&!opt.sticker){
 push(500,1515+5*sin(clock*3));c.globalAlpha=1-S(0,.3);
 let late=idle&&!video&&clock%12>8;
 let title=opt.cover?'Я нічого не чіпав.':video?'Тільки не чіпай…':late?'Ну хоча б пальчиком…':'Торкнись лапки';
 caption(title,0,0,(late?66:81)*(1+.035*sin(clock*4)),ink,-.025,839);
 push(-3,41,-.035,1.3+.067*sin(clock*4),1);shape('M-195 6Q-63 -17 193 -5Q202 3 174 5Q-31 -1 -190 14Z',red);pop();
 if(!video&&!opt.cover)caption(late?'Торкнись лапки':'або зсунь шістку',0,135,37,ink,.012,618);
 pop()
 }

 if(!opt.sticker&&t>=2.45&&t<3.26){
 let p=S(2.45,2.58)-S(3,3.26);
 push(689,1551,-.17,.72+.24*p);c.globalAlpha=p;
 caption('ДЗЕНЬ!',0,0,104,red);
 for(let i=0;i<9;i++){if(i===2||i===7)continue;push(0,-38,i*.63+.43);push(0,185+(1-p)*45);shape('M-10 0L8 -6L3 49Z',red);pop();pop()}pop()
 }
 function reveal(txt,y,sz,color,start,angle=0){
 let a=S(start,start+.49);if(!a)return;
 push(500,y+(1-a)*31,angle);c.globalAlpha=a;caption(txt,0,0,sz,color,0,938);pop()
 }
 if(!opt.sticker){
 if(react.egg>0){
 let u=react.egg;push(500,1445);caption('Може, хоча б цей рік',0,0,62,ink,-.014,856);
 caption('залишимо?',0,132,97,red,.022);pop()
 if(u>1.4)heart(682,201,55+.7*sin(clock*6),.1)
 }else{
 if(opt.name&&!react.label&&!react.roll)reveal(opt.name+'!',185,68,red,6.32,-.044);
 reveal('Усе зайве я вже скинув.',1419,53,ink,6.6,.008);
 reveal('Муркотливого року!',1552,87,red,7.6,-.024);
 if(opt.sign)reveal(opt.sign,1647,46,ink,8.33,.01);
 else if(t>8.12){
 push(498,1590,-.033,S(8.12,8.76),1);shape('M-214 12Q-50 -12 213 3L205 12Q-11 3 -209 22Z',red);pop()
 }
 }
 }
 if(react.label&&!react.egg&&!react.roll){
 let msg=opt.touch==='pet'?['М…','Мур…','Муррр…','Мурррр!'][min(3,opt.level||0)]:opt.touch==='nose'?'Апчхи!':opt.touch==='ear'?'Мрр?':'Цап!';
 push(489,160,-.074,.93+sin(opt.age*8)*.07);c.globalAlpha=1-smooth(1.05,1.49,opt.age);caption(msg,0,0,80,red);pop()
 }
 if(opt.touch&&opt.age<1.25&&t>=9){
 for(let i=0;i<11;i++){
 let p=clamp((opt.age-.026*i)/.96);
 if(p===0||p===1)continue;
 let x=opt.x+(i-5)*41*p,y=opt.y-35-p*320+cos(i*15)*p*103;
 let k=sin(p*Math.PI);
 if(i%3===0)heart(x,y,28*k,sin(p*6+i)*.6);else star(x,y,14*k,p*3,i%2?red:paper)
 }}
 c.fillStyle=pat;c.fillRect(-margin,0,width,height);

 c.restore()
 }
}
