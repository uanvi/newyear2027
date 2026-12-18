const get = id => document.getElementById(id)
const stage = get('stage')
const nav = document.querySelector('nav')
const stillMode = matchMedia('(prefers-reduced-motion: reduce)')
const live = get('caption')
const now = () => performance.now()/1000
function surface(width, height){
 const cv=document.createElement('canvas')
 cv.width=width
 cv.height=height
 return cv
}
const stock=grain(surface)
const picture=surface(1200,1500)
const photoArtist=renderer(picture.getContext('2d'),stock)
let activeStage
let mode='idle'
let origin=now()
let lastPaint=-1
let pose=1
let names=['','']
let gaze=null
let nextPose=1
const shots=[]
let muted=false
let player,volume,recording,loaded,source,silentStart
let audioStart=0
let gesture
const description='Нехай у 2027-му поруч будуть ті, хто розуміє тебе з першого «МЕ».'
function paintPhoto(){
 photoArtist.print(pose,names)
 lastPaint=-1
}
function drawFrame(){
 if(!activeStage||document.hidden||document.querySelector('dialog[open]'))return
 let time=now()-origin
 if(mode==='playing'&&source&&player.state==='running'&&player.currentTime>audioStart){
  const synced=player.currentTime-audioStart
  if(Math.abs(time-synced)<.85){
   time=synced
   origin=now()-time
  }
 }
 if(mode==='playing'&&time>=8.11){
  finish()
  recordCardMetric('me_photo')
 }
 const idle=mode==='idle'
 const artTime=idle?-1:mode==='photo'?Math.min(12,time):time
 let displayed=artTime
 if(stillMode.matches&&mode==='playing'){
  displayed=time<1?0:time<2?1.45:time<2.5?2.25:time<3.6?2.8:time<5.1?4.43:time<6.07?5.63:time<7.4?6.32:12
 }
 if(stillMode.matches&&mode==='photo')displayed=12
 activeStage.draw(displayed,stillMode.matches?.28:now(),{
  pose,names,pointer:idle?gaze:null,instant:picture
 })
}
function resize(){
 stage.width=Math.min(1320,Math.round(stage.clientWidth*Math.max(1.5,devicePixelRatio)))
 stage.height=Math.round(stage.width*H/W)
 activeStage=renderer(stage.getContext('2d',{alpha:false}),stock)
 drawFrame()
}
function animate(){
 const stamp=now()
 const rate=mode==='playing'?60:mode==='idle'?30:12
 if(lastPaint<0||(!stillMode.matches||mode==='playing')&&stamp-lastPaint>=1/rate-.002){
  drawFrame()
  lastPaint=stamp
 }
 requestAnimationFrame(animate)
}
function setupAudio(){
 try{
  if(!player){
   player=new (window.AudioContext||window.webkitAudioContext)()
   volume=player.createGain()
   volume.connect(player.destination)
   volume.gain.value=muted?0:1
   const data=Uint8Array.from(atob(audioData),s=>s.charCodeAt(0))
   loaded=player.decodeAudioData(data.buffer).then(track=>recording=track).catch(()=>get('mute').hidden=true)
  }
  player.resume().catch(()=>{})
 }catch{get('mute').hidden=true}
}
get('mute').onclick=()=>{
 muted=!muted
 get('mute').setAttribute('aria-pressed',String(!muted))
 get('mute').title=muted?'Увімкнути звук':'Вимкнути звук'
 if(!muted)setupAudio()
 if(volume)volume.gain.setTargetAtTime(muted?0:1,player.currentTime,.014)
}
function start(){
 if(mode==='playing')return
 setupAudio()
 if(source){source.stop();source=null}
 pose=nextPose
 nextPose=nextPose%5+1
 paintPhoto()
 nav.hidden=true
 get('gallery').hidden=true
 stage.style.cursor='default'
 mode='playing'
 origin=now()
 lastPaint=-1
 live.textContent='Три, два, один…'
 loaded?.then(()=>{
  if(!recording||mode!=='playing')return
  source=player.createBufferSource()
  source.buffer=recording
  source.connect(volume)
  const elapsed=now()-origin
  audioStart=player.currentTime-elapsed
  source.start(0,elapsed)
 })
}
function finish(){
 const entry=shots.find(row=>row.pose===pose)
 if(entry)entry.names=names.slice()
 else shots.push({pose,names:names.slice()})
 mode='photo'
 nav.hidden=false
 get('history').hidden=true
 get('gallery').hidden=false
 get('count').textContent=pose+' / 5'
 get('save').hidden=false
 get('snap').querySelector('span').textContent='Ще кадр'
 stage.style.cursor='pointer'
 live.textContent=description
 lastPaint=-1
}
function show(entry){
 pose=entry.pose
 names=entry.names.slice()
 paintPhoto()
 finish()
}
function switchPhoto(delta){
 if(shots.length<2)return
 const at=shots.findIndex(row=>row.pose===pose)
 show(shots[(at+delta+shots.length)%shots.length])
}
function gallery(){
 const grid=get('shots')
 grid.replaceChildren()
 const thumb=surface(300,375)
 for(const entry of shots){
  photoArtist.print(entry.pose,entry.names)
  thumb.getContext('2d').drawImage(picture,0,0,thumb.width,thumb.height)
  const control=document.createElement('button')
  const img=new Image()
  img.src=thumb.toDataURL('image/jpeg',.91)
  img.alt='Кадр '+entry.pose
  if(entry.pose===pose)control.className='chosen'
  control.append(img)
  control.onclick=()=>{show(entry);get('album').close()}
  grid.append(control)
 }
 paintPhoto()
 get('empty').hidden=shots.length>0
 get('another').textContent=shots.length?'Ще кадр':'Зробити фото'
 get('album').showModal()
}
get('another').onclick=()=>{get('album').close();start()}
get('snap').onclick=start
get('gallery').onclick=gallery
get('history').onclick=gallery
get('names').onclick=()=>{
 get('first').value=names[0]
 get('second').value=names[1]
 get('edit').showModal()
}
function applyNames(updated){
 names=updated
 get('edit').close()
 if(mode==='photo'){
  shots.find(row=>row.pose===pose).names=names.slice()
  paintPhoto()
 }else start()
}
get('clear').onclick=()=>applyNames(['',''])
get('editor').onsubmit=e=>{
 e.preventDefault()
 applyNames(['first','second'].map(id=>get(id).value.trim().replace(/\s+/g,' ')))
}
let url,file
function savePhoto(){
 if(mode!=='photo')return
 get('note').textContent=''
 if(url)URL.revokeObjectURL(url)
 const chosen=pose
 picture.toBlob(blob=>{
  if(!blob){live.textContent='Спробуйте зберегти ще раз.';return}
  url=URL.createObjectURL(blob)
  get('proof').src=url
  get('download').href=url
  const filename='ME-2027-0'+chosen+'.png'
  get('download').download=filename
  if(window.File&&navigator.canShare){
   file=new File([blob],filename,{type:'image/png'})
   get('share').hidden=!navigator.canShare({files:[file]})
  }
  get('export').showModal()
 },'image/png')
}
get('save').onclick=savePhoto
get('share').onclick=async()=>{
 try{await navigator.share({files:[file],title:'Фото на пам’ять'})}
 catch(err){if(err.name!=='AbortError')get('note').textContent='Скористайтеся кнопкою «Завантажити PNG».'}
}
for(const el of document.querySelectorAll('dialog')){
 el.querySelector('.close').onclick=()=>el.close()
 el.onclose=()=>{lastPaint=-1}
}
stage.onpointermove=e=>{
 if(mode!=='idle')return
 const box=stage.getBoundingClientRect()
 gaze={x:W*(e.clientX-box.left)/box.width,y:H*(e.clientY-box.top)/box.height-330}
}
stage.onpointerleave=()=>gaze=null
stage.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||mode==='playing')return
 gesture={x:e.clientX,y:e.clientY,id:e.pointerId}
 stage.setPointerCapture(e.pointerId)
}
stage.onpointercancel=()=>gesture=null
stage.onpointerup=e=>{
 if(!gesture||gesture.id!==e.pointerId)return
 const dx=e.clientX-gesture.x
 gesture=null
 if(mode==='idle')start()
 else if(mode==='photo'){
  if(Math.abs(dx)>36)switchPhoto(dx<0?1:-1)
  else savePhoto()
 }
}
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]')||mode==='playing')return
 if(e.key==='ArrowLeft')switchPhoto(-1)
 if(e.key==='ArrowRight')switchPhoto(1)
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();start()}
})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  silentStart=now()
  player?.suspend().catch(()=>{})
 }else{
  if(silentStart)origin+=now()-silentStart
  silentStart=0
  player?.resume().catch(()=>{})
  lastPaint=-1
 }
})
window.addEventListener('resize',resize)
resize()
animate()
