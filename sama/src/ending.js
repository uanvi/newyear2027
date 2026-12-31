function impact(u,clock,power,reduced){
 const big=power===2
 let shake=reduced?0:(big?50:23)*exp(-6*u)
 push(shake*cos(u*91),shake*sin(u*75))
 if(power===0){
  // The light tap leaves the shelf and both witnesses in place.
  let recoil=sin(min(1,u/.52)*Math.PI)
  let z=smooth(.43,1.55,u)
  push(6*(1-z),445*(1-z),0,.552+.448*z)
  shelf(1252,1760)
  for(let i=0;i<3;i++)digit(i,139+i*221,1252-16*recoil)
  if(u<.8)digit(3,787-720*u,1252-1680*u+4160*u*u,-5.6*u)
  pop()
  push(0,0,0,1)
  let x=lerp(185,274,z),y=lerp(795,658,z)
  oval(x,y+102,151,110)
  catHead(x,y,.54+.14*z,-.12,.86,.43,recoil,0,clock,.8)
  for(let i of [-1,1])paw(x+110*i,lerp(924,894,z),i*.11,.59)
  c.save();c.beginPath();c.rect(0,0,1000,lerp(1127,921,z));c.clip()
  portrait(735+100*recoil,lerp(878,586,z),-.18,.864,clock,-1,.4,0,.4,blink(u-.2));c.restore()
  pop()
 }else{
  push(6,445,0,.552)
  const speed=big?1.34:1
  let v=u*speed*1.14
  for(let i=0;i<4;i++){
   let delay=max(0,v-.026*(3-i))
   let x=139+221*i+[-1408,-978,1126,-908][i]*delay
   let y=1252-[1820,3378,2860,4085][i]*delay+2410*delay*delay
   digit(i,x,y,delay*[-7,5,8,-10][i])
  }
  push(705,1252+3030*v*v,.87*v);shelf(0,829);pop()
  push(249-1320*v,570-1980*v+1900*v*v,-6*v,.88)
  oval(0,209,207,221)
  for(let i of [-1,1]){paw(240*i,251,-.6*i,.86);paw(i*130,418,i*.75,.72)}
  catHead(0,0,1,0,.93,.15,0,.85,clock,1);pop()
  push(1346+1520*v,626-1210*v+3780*v*v,4.3*v,1.04)
  runner(8.55,clock,.9,1,clock*12);pop()
  pop()
 }
 if(u<.82){
  for(let [a,b,d,e,f] of bits){
   let v=u*(1+b)*1.4
   push(562+cos(a*tau)*v*787,991+sin(a*tau)*v*864+480*u*u,d+v*7,(1-smooth(.42,.83,u))*(power===0?.45:1)*(.5+e))
   shape('M-3 -12L11 -14L5 19L-13 18Z',f>.51?ink:red);pop()
  }
 }
 let scale=(smooth(0,.111,u)-smooth(.27,.54,u))*(power===0?.48:big?1.14:.96)
 if(scale>0){
  push(510,894,-.11,scale)
  for(let i=0;i<21;i++){
   push(0,0,i*tau/21,1,.61+.51*sin(i*13)**2)
   shape('M-41 -80L-39 -238L-20 -508L87 -218L39 -80Z',red);pop()
  }
  oval(0,0,390,216,red);caption(power===0?'Буць!':big?'БАААЦ!':'БААЦ!',0,92,184,milk,0,685);pop()
 }
 pop()
}
function confetti(t,x,y,amount=1){
 if(t<0||t>4.5)return
 bits.forEach(([a,b,d,e,f],i)=>{
  let dt=t-.45*a,life=dt/(1.7+2.7*d)
  if(dt<0||life>1)return
  let X=x+(b-.5)*1670*(1-exp(-2*dt))+35*sin(dt*6+d*20)
  let Y=y-(821+f*809)*dt+432*dt*dt
  if(Y>1286||X<0||X>1000)return
  push(X,Y,e+dt*5,amount*min(1,4-4*life)*(.65+e*.54))
  let col=i%4===0?ink:i%6===1?sun:red
  if(i%8===0)star(0,0,18,0,col);else if(i%3===1)oval(0,0,8,8,col)
  else{c.fillStyle=col;c.fillRect(-5,-14,11,26*cos(dt*9+e))}
  pop()
 })
}
function fall(age,height,amp){
 if(age<0)return -height*(1-clamp(1+age/.58)**2)
 let v=age
 for(let j=0;j<3;j++){
  let dur=.29*.59**j
  if(v<dur)return -amp*(.31**j)*4*(v/dur)*(1-v/dur)
  v-=dur
 }
 return 0
}
function finale(t,clock,opt){
 let S=(a,b)=>smooth(a,b,t),light=opt.level===0,big=opt.level===2
 let floor=1252,stare=S(13.49,13.67),age=opt.age??90
 let pet=age<1.4?sin(age/1.4*Math.PI):0
 let bleat=(S(12.88,13)-S(13.45,13.65))*(.89+.1*cos(clock*45))
 let glow=opt.side===1?pet:0
 sparkles(clock,S(10.66,11.85))
 let bounce=fall(t-11.87,1460,107)
 let catY=658+(light?0:bounce)+sin(clock*2.6)*5
 let land=light?0:blink(t-11.94,.113)
 let catX=274+sin(clock*2)*4
 let fluff=light?0:big?1.29:.82
 if(t>11.1||light){
  push(catX,catY+land*54)
  oval(0,144,190,141)
  let pat=opt.side===-1?pet:0
  let shut=max(land,pat*1.6,blink(t-12.39),blink((t-14.31)%4.6)*(t>14?1:0))
  let look=S(12.21,12.61)-stare
  catHead(0,0,.692+.058*land,-.13+.17*stare+land*.15,.95*look,-.2*look,shut,fluff,clock,.63+.24*stare)
  if(big){
   push(-107,-161,-.32,.33);digit(3,-49,0,.22);pop()
  }
  for(let i of [-1,1])paw(i*124,238-land*50,.13*i,.66)
  if(t<13.08&&!light){
   let k=S(11.85,12.05)-S(12.68,13.08)
   for(let j=0;j<3;j++){
    let a=j*tau/3+clock*6
    star(cos(a)*176,-303+35*sin(a),k*(28+sin(a)*7),a)
   }
  }
  pop()
 }
 if(light||t>=12){
  let up=light?1:S(12,12.53)
  c.save();c.beginPath();c.rect(-50,-400,1140,1322);c.clip()
  portrait(735+22*(1-up),586+(1-up)*780-26*blink(t-12.49,.21)+5*sin(clock*3)+6*bleat,
    -.108+.11*bleat+.11*glow,.864,clock,-1+S(12.67,12.87),0,max(bleat,glow),.94,
    max(blink(t-12.63),blink((t-15.2)%4)*(t>15?1:0)),t>12.7)
  c.restore()

 }
 let board=light?1:S(9.94,10.35)
 if(board>0)shelf(floor+(light?0:(1-board)*760),1130,13*blink(t-11.34,.14))
 for(let i=0;i<4;i++){
  let dt=t-(10.61+.233*i)
  let y=light&&i<3?0:fall(dt,1730,i===3?103:53)
  let squash=light&&i<3?1:1-.124*blink(dt-.04,.072)
  let x=139+221*i
  shadow(x,floor,102*clamp(1+y/400))
  digit(i===3?4:i,x,floor+y,-.006+(i%2?1:-1)*y*.00017,squash)
 }
 if(t>=12.35||light)for(let i of [-1,1])hoof(730+i*108,923,i*.09+Math.PI,.92*(light?1:S(12.35,12.52)))
 confetti(t-11.33,730,1127)
 bubble(644,152,.67*(S(12.85,13)-S(13.61,13.84)),'Ме!')
 for(let j=0;j<3;j++){
  let k=S(13.55+j*.24,13.94+j*.24)
  if(k<=0)continue
  push(500,[1400,1495,1572][j]+25*(1-k),[-.024,.005,-.006][j])
  c.globalAlpha=k
  caption(['З Новим роком!','Нехай вистачить сміливості','змінити все, що давно пора.'][j],0,0,j?47:88,j?ink:red,0,j?883:914);pop()
 }
 if(pet>0)for(let i=0;i<9;i++){
  let x=opt.x+(i-4)*61*age,y=opt.y-age*283+60*sin(i*37)
  if(i%3)star(x,y,18*pet,age*4);else heart(x,y,27*pet,.36*sin(i))
 }
}
return function frame(t,clock,opt={}){
 phase=Math.floor(clock*7)%5
 c.save();c.scale(c.canvas.width/W,c.canvas.height/H)
 c.fillStyle=paper;c.fillRect(0,0,W,H)
 if(t<hit)setup(t,clock,opt)
 else if(t<(opt.level===0?10.1:9.77))impact(t-hit,clock,opt.level??1,opt.reduced)
 else finale(t,clock,opt)
 c.fillStyle=pat;c.fillRect(0,0,W,H);c.restore()
}
}
