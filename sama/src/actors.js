// The cat's head and pupils have independent timing for the double take.
function border(d,w=9,col=ink){
 c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';c.stroke(new Path2D(d))
}
function outline(d,col,w=9){shape(d,col);border(d,w)}
function blink(v,d=.105){return 1-smooth(.01,d,abs(v))}
function catHead(x,y,size,a,gx,gy,shut,fuzz,t,shock=0){
 push(x,y,a,size,size*(1+.01*sin(t*3)));
 for(const side of [-1,1]){
  push(side*249,-112,side*(.05+.32*shock+.1*fuzz+.09*max(0,cos(5*t+side))**13),side,1);
  shape('M-172 -54Q-76 -165 51 -247Q64 -257 68 -236Q98 -59 86 118L-42 75Z');pop()
 }
 shape('M-339 -108C-288 -252 -79 -261 36 -246C197 -232 340 -179 343 -26C354 158 245 258 24 261C-232 269 -401 121 -339 -108Z')
 if(fuzz){
  for(let j=0;j<32;j++){
   let v=tau*(j+.5)/32
   push(329*cos(v),240*sin(v),v+sin(j*37)*.25,fuzz*(.93+.17*sin(j*13)));
   shape('M-54 -48L56 -29L23 -10L87 21L9 31L15 51L-64 29Z');pop()
  }
 }
 for(const i of [-1,1]){
  push(164*i,-5,-i*.08,1,1)
  let o=1-clamp(shut),pr=28+shock*14
  if(o>.08){
   oval(0,0,120,109*o,paper)
   let dx=(100-pr)*(gx*cos(a)+gy*sin(a)),dy=(96-pr)*(gy*cos(a)-gx*sin(a))
   oval(dx,dy*o,pr,pr*o)
   if(shock>.55)oval(dx-13,dy*o-12*o,7,7*o,paper)
  }else arc(-81,13,0,17,83,12,13,paper)
  pop()
  push(i*100,136,i*(.04*sin(t*4)+shock*.16),i,1)
  for(let j=0;j<3;j++){
   push(0,17*j,(j-1)*(.18+.11*fuzz)+.018*sin(t*7+j))
   shape('M0 0Q94 -33 218 -20L218 -17Q99 -28 0 6Z',paper)
   shape('M186 -22Q315 -20 422 40Q308 -10 186 -14Z');pop()
  }pop()
 }
 shape('M-35 108Q-43 99 -27 97Q0 93 31 98Q42 100 34 111L6 140Q1 146 -5 139Z',red)
 if(shock>.12)oval(0,182,13*shock,18*shock,paper)
 pop()
}
function bell(x,y,r){
 push(x,y,r)
 oval(0,36,15,18);outline('M-49 27Q-34 5 -32 -10Q-27 -53 0 -49Q31 -50 34 -9L48 27Z',sun,7)
 line(-34,11,35,12,5);pop()
}
// Long knitted scarf, with an independently swinging free end.
function scarf(x,y,r,t,wind){
 push(x,y,r)
 push(93,0,-.49-.09*sin(t*5)-wind)
 shape('M-42 0Q-61 121 13 236L94 190Q20 96 44 -10Z',red)
 line(1,184,63,153,12,paper);line(12,210,78,175,8,paper)
 for(let j=0;j<6;j++)line(14+j*14,224-j*7,35+j*14,260-j*7+8*cos(j),9,red)
 pop()
 shape('M-154 -76Q-11 -22 145 -80Q170 -70 163 -3Q182 33 151 44Q16 104 -145 36Q-173 20 -157 -6Q-175 -57 -154 -76Z',red)
 arc(-150,-14,12,52,154,-19,9,'#a41e19')
 for(let j=-4;j<=4;j++){
  push(35*j,30-1.43*j*j,-j*.093)
  shape('M-11 -2L0 -14L11 -2L0 11Z',paper);pop()
 }
 bell(-53,81,.24*sin(t*5)+wind*.72);pop()
}
function caprine(x,y,r,t,dx,dy,voice,energy,smile,shut,wide=false){
 goat(x,y,r,1,{round:false,pose:0,ear:.056*sin(t*5)+energy*.26+.26*voice,
  comb:energy*.6+.17*sin(t*3),shut,dx,dy,bleat:voice,brow:-energy*1.5+smile*.65,grin:smile,wide})
}
function limbWhite(x,y,kx,ky,ex,ey,w){
 arc(x,y,kx,ky,ex,ey,w+16,ink);arc(x,y,kx,ky,ex,ey,w,milk)
}
function foreleg(x,y,r){
 limbWhite(1119,630,951,584,x+82,y-12,78)
 push(x+18,y-8,r);hoof(0,0,-1.84,1.14);pop()
}
function portrait(x,y,r,scale,t,dx,dy,voice,smile,shut,wide=false){
 push(x,y,0,scale)
 outline('M-85 107Q-75 322 -124 395Q-190 467 -184 716H241Q258 480 158 358L92 116Z',milk)
 scarf(20,321,.04,t,.09)
 caprine(0,0,r,t,dx,dy,voice,0,smile,shut,wide)
 pop()
}
function runner(t,clock,energy,run,pace){
 // Feet on the shelf. Move the front hoof backwards before the leap.
 let rake=max(0,sin(pace)),lift=95*sin(run*Math.PI)
 let stride=sin(pace*2),squat=energy*60,wind=.79*energy+run*.44
 push(0,-lift)
 const step=(x,i,front)=>{
  let j=i*(front?-1:1), h=(1-run)*rake*(front&&i===1?1:0)
  let footX=x+j*run*123+h*99,footY=578-45*h-46*max(0,j*stride)*run
  limbWhite(x,344,x-36*j+h*40,445+squat*.5,footX,footY,57)
  hoof(footX,footY+.6,Math.PI+.22*j*run-.32*h,.77)
 }
 step(143,-1,true);step(363,-1,false)
 push(0,squat*.7)
 push(418,258,.45+.18*sin(clock*7));outline('M-31 47Q-95 0 -45 -103Q6 -54 25 18Z',milk);pop()
 outline('M50 184Q124 180 241 209C491 186 515 437 331 444Q102 466 51 376Q-7 308 -35 127Z',milk)
 pop()
 step(74,1,true);step(298,1,false)
 let lean=lerp(energy,1.29,run)
 outline('M-84 99Q-8 370 90 365L243 313L90 56Z',milk)
 scarf(53,235+squat,-.38,clock,wind)
 caprine(-41*lean,15+squat+125*lean+46*run,-.13-1.018*lean,clock,-1,.2,0,energy,0,0,run>.2)
 pop()
}
