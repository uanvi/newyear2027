const cv=document.querySelector('canvas'),again=document.querySelector('#again'),sound=document.querySelector('#sound'),statusLine=document.querySelector('#status')
const tile=grain((w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}))
document.body.style.backgroundImage='url('+tile.toDataURL()+')'
const draw=renderer(cv.getContext('2d',{alpha:false}),tile)
let ac,bus,muted=false,buffers=[],active=new Set()
function audioInit(){
 try{
  if(!ac){
   ac=new (window.AudioContext||window.webkitAudioContext)()
   bus=ac.createGain();bus.connect(ac.destination)
   media.forEach((raw,i)=>ac.decodeAudioData(Uint8Array.from(atob(raw),c=>c.charCodeAt(0)).buffer,b=>{buffers[i]=b;if(i===0&&stage==='playing')syncAudio()}))
  }
  ac.resume().catch(()=>{})
 }catch{sound.hidden=true}
}
function stopSounds(){

 for(let src of active)try{src.stop()}catch{}
 active.clear()
}
function clip(index,offset,duration,delay=0,volume=1,rate=1){
 if(!buffers[index]||duration<=0)return
 const src=ac.createBufferSource(),gain=ac.createGain(),time=ac.currentTime+delay
 gain.gain.setValueAtTime(volume,time)
 gain.gain.setTargetAtTime(0,time+max(0,duration/rate-.026),.008)
 src.buffer=buffers[index];src.playbackRate.value=rate
 src.connect(gain);gain.connect(bus);src.onended=()=>active.delete(src)
 src.start(time,offset,duration);active.add(src)
}
function syncAudio(){
 stopSounds()
 if(!buffers[0]||stage!=='playing')return
 let offset=time+1.8
 if(time<waitAt){
  // End the intro at the ready pose. The charge and countdown use their own clock.
  clip(0,offset,waitAt-time)
 }else if(level===0&&offset<11.66){
  clip(0,offset,10.34-offset)
  clip(1,max(0,offset-10.34),11.66-max(offset,10.34),max(0,10.34-offset))
  clip(0,11.66,6.94,11.66-offset)
 }else{
  clip(0,offset,18.6-offset)
  if(level===2&&offset<10.34)clip(0,10.34,.58,10.34-offset,.53,.66)
 }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const waitAt=6.7,autoDelay=5,fullCharge=1.65,runAt=7.99
let stage='idle',time=-1.8,clock=0,held=null,pressAt=0,charge=0,level=1
let remaining=autoDelay,queued=false,automatic=false
let last=performance.now(),lastPaint=-Infinity,pat=null,focus=null,dirty=true
function size(){
 let w=min(1240,Math.round(cv.clientWidth*min(3,window.devicePixelRatio||1)))
 if(w&&cv.width!==w){cv.width=w;cv.height=Math.round(w*H/W)}
 dirty=true
}
window.addEventListener('resize',size);size()
function announce(s){statusLine.textContent=s;cv.setAttribute('aria-label',s)}
function begin(){
 audioInit();stage='playing';level=1;charge=0;time=-1.8;held=null;queued=automatic=false;remaining=autoDelay
 pat=focus=null;again.hidden=true;last=performance.now()
 announce('Кіт замахнувся на шістку. Зараз вийде Коза.')
 syncAudio()
}
sound.onclick=()=>{
 audioInit();muted=!muted
 if(bus)bus.gain.setTargetAtTime(muted?0:1,ac.currentTime,.012)
 sound.setAttribute('aria-pressed',String(!muted))
}
again.onclick=()=>{cv.focus({preventScroll:true});begin()}
function point(e){
 let r=cv.getBoundingClientRect()
 return {x:W*(e.clientX-r.left)/r.width,y:H*(e.clientY-r.top)/r.height}
}
function down(id,x,y){
 if(stage==='idle'){begin();return}
 if(stage==='end'){
  if(pat&&clock-pat.at<.28)return
  pat={x,y,side:x<500?-1:1,at:clock}
  audioInit()
  if(pat.side===1)clip(0,14.68,.87);else clip(0,16.28,1.28)
  return
 }
 if(held!==null||queued)return
 if(stage==='ready'||stage==='playing'&&time>=5.33&&time<runAt){
  if(automatic){stopSounds();automatic=false;stage='ready';time=waitAt}
  held=id;level=0;charge=0;pressAt=performance.now();audioInit()
  announce('Тримай для розгону. А тепер відпусти.')
 }
}
function updateCharge(now){
 charge=clamp((now-pressAt)/(fullCharge*1000))
 const next=min(2,Math.floor(charge*3))
 if(next>level){
  level=next
  clip(0,5.35,.21,0,.88,1+.1*level)
  if(!reduced)navigator.vibrate?.(16)
 }
}
function launch(auto){
 automatic=auto;queued=false;stage='playing'
 if(auto){charge=.56;level=1}
 time=auto?7.35:runAt
 last=performance.now()
 announce(['Легенько!','Сильніше!','Щосили!'][level])
 syncAudio()
}
function release(id){
 if(id===null||held!==id)return
 updateCharge(performance.now());held=null
 if(stage==='ready')launch(false)
 else queued=true
}
function cancel(id){
 if(id===null||held!==id)return
 held=null;charge=0;level=1;remaining=autoDelay
 announce('Притримай Козу й відпусти або зачекай п’ять секунд.')
}
cv.oncontextmenu=e=>e.preventDefault()
cv.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return
 e.preventDefault();cv.setPointerCapture(e.pointerId)
 let p=point(e);down(e.pointerId,p.x,p.y)
}
cv.onpointermove=e=>{
 if(stage!=='idle'||e.pointerType!=='mouse')return
 let p=point(e),a=Math.atan2(p.y-510,p.x-309)
 focus={x:cos(a),y:sin(a)};dirty=true
}
cv.onpointerleave=()=>{focus=null;dirty=true}
cv.onpointerup=e=>release(e.pointerId)
cv.onpointercancel=cv.onlostpointercapture=e=>cancel(e.pointerId)
document.addEventListener('keydown',e=>{
 if(e.target!==document.body&&e.target!==cv)return
 if(!['Space','Enter'].includes(e.code))return
 e.preventDefault();if(!e.repeat)down('key',e.code==='Space'?742:248,664)
})
document.addEventListener('keyup',e=>{if(['Space','Enter'].includes(e.code))release('key')})
window.addEventListener('blur',()=>cancel(held))
cv.onblur=()=>cancel('key')
cv.onclick=e=>{if(e.detail===0&&stage==='idle')begin()}
document.addEventListener('visibilitychange',()=>{
 last=performance.now()
 if(document.hidden){cancel(held);stopSounds()}
 else if(stage==='playing'){ac?.resume().catch(()=>{});syncAudio()}
})
function tick(now){
 requestAnimationFrame(tick)
 if(document.hidden)return
 let delta=max(0,(now-last)/1000);last=now;clock+=delta
 if(held!==null)updateCharge(now)
 if(stage==='ready'){
  if(held===null){
   remaining=max(0,remaining-delta)
   if(remaining===0)launch(true)
  }
 }else if(stage==='playing'){
  let previous=time
  time+=delta
  if(previous<5.88&&time>=5.88&&held===null&&!queued)
   announce('Притримай Козу або натисни й утримуй пробіл. Без дотику Коза рушить сама за п’ять секунд.')
  if(previous<waitAt&&time>=waitAt){
   time=waitAt;stage='ready';remaining=autoDelay
   if(queued)launch(false)
  }
  if(!reduced&&previous<8.55&&time>=8.55)navigator.vibrate?.([14,39,65][level])
  if(!reduced&&previous<11.31&&time>=11.31)navigator.vibrate?.(18)
  if(time>=14.7){
   stage='end';again.hidden=false
   announce('З Новим 2027 роком! Нехай вистачить сміливості змінити все, що давно пора. Торкнись кота або Кози.')
  }
 }else if(stage==='end')time+=delta
 let age=pat?clock-pat.at:99
 if(!dirty&&stage!=='playing'&&stage!=='ready'&&age>1.5&&now-lastPaint<(reduced?1000:40))return
 dirty=false;lastPaint=now
 draw(time,clock,{level,charge,holding:held!==null,queued,automatic,
  remaining,autoDelay,focus,age,...pat,reduced})
}
requestAnimationFrame(tick)
