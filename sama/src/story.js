const rng=rand(496),bits=Array.from({length:142},()=>[rng(),rng(),rng(),rng(),rng()])
const hit=8.55
function bubble(x,y,s,txt,angle=-.08){
 if(s<=.001)return
 push(x,y,angle,s)
 shape('M-232 -67Q-37 -133 197 -79Q281 -46 213 53Q194 76 112 79L147 137L44 86Q-175 99 -225 60Q-263 28 -232 -67Z',red)
 caption(txt,0,34,69,milk,0,387);pop()
}
function accents(x,y,k,r=0){
 if(k<=.01)return
 push(x,y,r,k);shape('M-4 5L-40 -65L-17 -73L6 0ZM20 -3L25 -77L47 -71L29 3ZM41 11L86 -50L100 -32L49 18Z',red);pop()
}
function sparkles(clock,k){
 if(k<=0)return
 for(let [x,y,size] of [[89,820,30],[892,243,32],[648,105,19],[113,250,25],[932,672,23],[515,303,18],[346,146,13]]){
  star(x,y+10*sin(x+clock*2),size*k*(.94+.12*sin(clock*3+y)),clock*.44+x)
 }
}
function shelf(y,w=1000,bend=0){
 push(0,y)
 c.beginPath();c.moveTo(-95,1);c.quadraticCurveTo(428,-8+bend,w+25,0);c.lineTo(w+22,19);c.quadraticCurveTo(349,18+bend,-95,22);c.fillStyle=ink;c.fill()
 pop()
}
function digit(i,x,y,r=0,squash=1){
 push(x,y,r,1/squash,squash);push(-103,-331);[twos,zero,twos,six,seven][i]();pop();pop()
}
function shadow(x,y,width=102){oval(x,y+24,width,10,'#5429091c');oval(x,y+31,width*.65,9,'#6923090d')}
function readyCat(t,clock,px,py,focus,back){
 const S=(a,b)=>smooth(a,b,t),K=ar=>key(t,ar)
 const swing=S(-1.39,-1.23)-S(-1.21,-.87)
 const lean=S(.96,1.86)-S(2.21,2.66)
 const alert=S(2.23,2.45)-S(2.65,3.24)
 const surprise=S(.15,.31)-S(.79,.94)
 const x=K([-1.8,309,-1.46,278,-1.18,345,-.71,304,.06,320,.33,285,.95,301,1.91,311,2.44,268,3.13,300,3.6,273,4.89,279,5.85,304,7.5,291,8.49,239])
 const y=K([-1.8,510,-1.46,488,-1.18,570,-.78,535,.03,548,.35,484,.93,519,1.89,465,2.46,501,3,555,3.65,521,5,504,6,657,7.76,647,8.43,557])+6*sin(clock*3)
 const a=K([-1.8,.18,-1.44,.08,-1.21,.32,-.69,.02,-.32,-.12,.02,.15,.35,-.08,.98,.12,1.73,.22,2.41,.045,3.38,.15,4.12,-.13,5.43,.08,7.57,-.04,8.47,-.26])
 const scale=.83-.094*S(2.43,3.7)+.08*back
 const look=K([-1.8,.85,-1.17,.95,-.91,.68,-.65,.93,-.12,.63,.26,.93,2.12,.83,2.31,.31,3.27,.89,3.49,-.05,4.55,-.05,4.72,.76,5.03,0,6,.21,8.5,.3])
 const gy=focus?focus.y:sin(look),gx=focus?focus.x:cos(look)
 const shut=max(blink(t+1.29),blink(t-.82),blink(t-3.17),blink(t-4.86),blink(t-6.42),blink(clock%4.9-1.3)*(t<=-1.8||t===6.7?1:0),.19*lean)
 // Tail wraps around the haunch, clear of the swinging arm.
 arc(208,870,26,926,57,737+37*sin(clock*3),55)
 oval(282,741,202,188);oval(184,812,108,106)
 arc(346,706,400+63*swing,883-158*lean,px,py-24,124)
 catHead(x,y,scale,a,gx,gy,shut,0,clock,max(surprise,alert,S(7.82,8.38)))
 paw(174,891,-.03,.74)
 paw(px,py,.16*lean-.16*S(1.95,2.4)+swing*.44,.94-.21*S(2.44,3.49))
}
function spinningSix(t,clock,zoom){
 const K=ar=>key(t,ar)
 const spin=K([-1.31,0,-1.24,-.021,-.81,.53,-.69,.5,-.36,.5,.145,1.024,.28,.986,.46,1])
 const lift=K([-1.31,0,-1.04,117,-.79,6,-.74,0,-.36,0,-.12,101,.14,0,.23,17,.32,0])
 const off=K([-1.32,0,-1.04,26,-.74,7,-.36,7,-.14,23,.15,-4,.36,0])
 const r=.071*(1-zoom)+.012*sin(clock*4)+spin*tau
 push(793+off,1086-lift,r)
 push(-103,-166);six();pop();pop()
 if(t>-1.34&&t<.36){
  const k=blink(t+1.06,.255)+blink(t+.13,.245)
  if(k>.02){
   push(794+off,1086-lift,r,k)
   for(let side of [-1,1]){
    push(0,0,side>0?0:Math.PI)
    shape('M-199 -2Q-191 -148 -29 -209Q-175 -144 -199 -2ZM-228 -42Q-208 -150 -98 -197Q-196 -138 -228 -42Z',red)
    pop()
   }pop()
  }
 }
}

function setup(t,clock,opt){
 const S=(a,b)=>smooth(a,b,t),K=ar=>key(t,ar)
 const zoom=S(4.98,6.11),run=clamp((t-7.99)/.56),jump=run*run
 const level=opt.level??1
 const q=opt.video?(level+1)/3:(opt.charge||0)*(opt.automatic?S(7.35,7.99):1)
 const pull=opt.video?0:q*S(5.7,6.7)*(1-jump)
 const pace=clock*(opt.video?10:6)+q*5
 let press=S(2.24,3.13),rest=S(3.13,3.69)
 let px=K([-1.8,651,-1.44,536,-1.22,789,-.86,511,-.57,441,.76,459,1.58,578,2.23,604,3.13,472,3.68,419])+sin(clock*3)*6
 let py=K([-1.8,827,-1.44,731,-1.22,966,-.86,841,-.55,885,.78,892,1.53,682,2.24,696,3.13,890,3.38,872,3.66,890])+sin(clock*2)*4
 sparkles(clock,1-S(7.83,8.55))
 push(6*zoom,445*zoom+1252*.089*pull,0,1-.448*zoom-.089*pull)
 let floor=1252
 let goatX=K([0,1410,3.04,1360,3.72,793,3.89,813,4.64,781,5.17,793,5.86,1020,6.26,1220,6.65,1377])
 let goatY=K([0,530,3.11,510,3.7,477,4.13,488,4.68,507,5.2,491,5.86,621,6.16,591,6.35,621,6.53,584,6.7,621])
 let strain=opt.video?S(6.36,7.42)*(.65+.35*q):S(5.8,6.7)*(.08+.92*q)
 if(!opt.video)strain=lerp(strain,.9,run)
 let strikeX=1346
 let x=goatX+q*80*S(6.42,7.3)+22*strain*sin(pace)+90*S(7.56,8)
 if(opt.video)x=lerp(x+152*S(7.74,8.12),strikeX,jump)
 else x=lerp(goatX+strain*(opt.reduced?0:10)*sin(pace),strikeX,jump)+420*pull
 if(run>.18)for(let j=0;j<(opt.video?8:[0,6,12][level]);j++){
  let y=495+78*j+sin(j*5)*27
  line(x+99+(j%3)*72,y,x+510,y,5+j%4,red)
 }

 shelf(floor,lerp(784,2010+250*pull,S(4.9,5.55)))
 for(let i=0;i<4;i++)shadow(138+222*i,floor)
 if(zoom>.1)oval(x+162,floor-4,232*zoom,13,'#59250929')
 if(t<5.33){
  let yaw=K([0,-.16,3.7,-.16,4.21,.06,4.56,-.16,5.1,-.03,5.7,-.13])
  let down=S(3.95,4.12)-S(4.37,4.49)
  let voice=(S(4.51,4.61)-S(4.87,4.96))*(.82+.16*sin(clock*40))
  c.save();c.beginPath();c.rect(-100,-600,2200,1851);c.clip()
  portrait(x,goatY+sin(clock*3)*6,yaw,1,clock,-1+down*.91,down,voice,0,blink(t-4.34))
  c.restore()
 }else{
  push(x,goatY,0,1.04,(floor-goatY)/606)
  runner(t,clock,strain,run,pace)
  pop()
  if(strain>.1)for(let j=0;j<6;j++){
   let u=(clock*2.9+.15*j)%1
   oval(x+128+u*200,floor-14-54*sin(u*3.14),20*(1-u)*strain,11*(1-u)*strain,ink)
  }
 }
 readyCat(t,clock,px,py,opt.focus,zoom)
 for(let i=0;i<3;i++)digit(i,139+i*221,floor,-.008)
 spinningSix(t,clock,zoom)
 if(t<3.65&&t>1.82){
  let reach=S(1.82,2.24)-S(3.12,3.61)
  foreleg(lerp(1220,px+49,reach),lerp(528,py-112,reach),-.028+.14*press)
 }
 if(t<-1.3||t>.3&&t<1.91)accents(891,893,.78+sin(clock*5)*.12,.47)
 if(t>2.23&&t<2.95)accents(808,507,(S(2.23,2.35)-S(2.63,2.91))*.68,.36)
 if(t>.19&&t<1.18)caption("?",687,339,119*(S(.19,.35)-S(.89,1.18)),red,.19)
 if(t>3.21&&t<4.12)caption('?',338,196,104*(S(3.21,3.42)-S(3.94,4.12)),red,-.19)
 pop()
 bubble(515,174,(S(4.42,4.61)-S(5.28,5.51))*(1+.055*sin(t*18)),'Я сама!')
 if(t>5.9){
  let b=S(5.9,6.22)-S(7.99,8.17)
  if(b>0){
   push(680,463,-.22,b)
   for(let i=0;i<3;i++){
    push(i*63,-16*i,.175*i,1,.8+.1*cos(clock*9-i))
    let on=opt.video?i<=level:q>i/3
    shape('M-12 9L-23 -111L22 -104L9 6Z',on?red:'#d9b592');pop()
   }pop()
   if(!opt.video&&t<7.99&&!opt.automatic){
    push(500,1350,0,b)
    const active=opt.holding||opt.queued
    caption(active?['Легенько…','Сильніше!','Щосили!'][level]:'Притримай Козу',0,0,69,ink,-.024)
    if(!opt.queued)caption(opt.holding?'А тепер відпусти':'Довше тримаєш — сильніше буцне',0,86,42,red,.008,920)
    if(active){
     for(let j=0;j<3;j++){
      push((j-1)*232,169,-.025)
      c.fillStyle='#dbbfa0';c.fillRect(-107,-18,214,36)
      c.fillStyle=red;c.fillRect(-107,-18,214*clamp(q*3-j),36)
      pop()
     }
    }else{
     const left=opt.remaining??5
     push(0,196,-.016)
     caption('Старт за',-66,14,35,ink,0,248)
     push(116,0)
     c.lineWidth=9;c.lineCap='round'
     c.strokeStyle='#dbbfa0';c.beginPath();c.arc(0,0,49,0,tau);c.stroke()
     c.strokeStyle=red;c.beginPath();c.arc(0,0,49,-tau/4,-tau/4+tau*left/(opt.autoDelay||5));c.stroke()
     c.fillStyle=ink;c.textAlign='center';c.font='900 60px Arial,sans-serif';c.fillText(String(Math.ceil(left)),0,21)
     pop();pop()
    }
    pop()
   }
  }
 }
 if(t<-1.45){
  let k=1-S(-1.8,-1.46)
  push(500,1453+6*sin(clock*3),-.023,k*(1+.024*sin(clock*4)))
  caption(opt.video?'Тільки не знову…':'Торкнись лапки',0,0,80,ink,0,870)
  shape('M-271 38Q-77 16 262 21L247 32Q-41 29 -273 49Z',red)
  pop()
 }
}
