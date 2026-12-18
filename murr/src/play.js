const $=id=>document.getElementById(id),canvas=$('card'),play=$('play'),again=$('again'),dock=$('dock'),sound=$('sound'),panel=$('panel'),hint=$('hint'),art=canvas.getContext('2d',{alpha:false}),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const pristine='<!doctype html>\n'+document.documentElement.outerHTML;
const clockNow=()=>performance.now()/1000;
const tile=grain((w,h)=>{let el=document.createElement('canvas');el.width=w;el.height=h;return el});
document.body.style.setProperty('--texture','url('+tile.toDataURL()+')');
let render,ctx,gain,loaded,buffers=[],voices=new Set(),soundOn=true,stage='ready',round=0,base=clockNow(),last=-1,freeze=0,look={a:.86,m:1},finger=null,point=null,slide=0,evt={},sequence=0,accent=false,impact=false,petEnd=-10;
const cleaned=(str,n)=>Array.from(String(str||'').normalize('NFC').replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim()).slice(0,n).join('');
function fields(fragment){
 const q=new URLSearchParams(fragment);
 return {name:cleaned(q.get('to'),25).replace(/[!！]+$/,''),sign:cleaned(q.get('from'),42)}
}
let custom=fields(location.hash.substring(1)||baked);
function inputs(){
 return new URLSearchParams({to:cleaned($('who').value,25),from:cleaned($('from').value,42)}).toString()
}
function edit(){
 if(stage==='running')return;
 $('who').value=custom.name;$('from').value=custom.sign;$('status').textContent='';$('url').hidden=true;panel.showModal()
}
$('edit').onclick=$('newcard').onclick=edit;
$('close').onclick=()=>panel.close();
$('settings').onsubmit=e=>{
 e.preventDefault();custom=fields(inputs());panel.close();
 try{history.replaceState(null,'','#'+inputs())}catch{}
 round=0;go()
};
$('copy').onclick=async()=>{
 let full=location.protocol.startsWith('http')?location.origin+location.pathname:HOST;
 let link=full+'#'+inputs();
 try{await navigator.clipboard.writeText(link);$('status').textContent='Посилання скопійовано.'}
 catch{$('url').hidden=false;$('url').value=link;$('url').select();$('status').textContent='Скопіюйте виділену адресу.'}
};
$('download').onclick=()=>{
 let html=pristine.replace(/const baked='[^']*';/,"const baked='"+inputs()+"';");
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='Murr-2027-personal.html';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000);$('status').textContent='Файл готовий. Відкрийте його у браузері.'
};
window.addEventListener('hashchange',()=>{custom=fields(location.hash.slice(1));last=-1});
function enable(){
 try{
 if(!ctx){
 ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination);gain.gain.value=soundOn?1:0;
 loaded=Promise.all(media.map(b64=>ctx.decodeAudioData(Uint8Array.from(atob(b64),s=>s.charCodeAt(0)).buffer))).then(b=>buffers=b).catch(()=>{sound.hidden=true})
 }
 if(ctx.state!=='running')ctx.resume().catch(()=>{})
 }catch{sound.hidden=true}
}
function voice(idx,offset=0,duration=12,level=1,pitch=1){
 if(!buffers[idx]||offset>=buffers[idx].duration)return;
 const src=ctx.createBufferSource(),vol=ctx.createGain(),n=ctx.currentTime,span=Math.min(duration,buffers[idx].duration-offset)/pitch;
 src.buffer=buffers[idx];src.playbackRate.value=pitch;
 vol.gain.setValueAtTime(0,n);vol.gain.linearRampToValueAtTime(level,n+.009);vol.gain.setValueAtTime(level,n+Math.max(.01,span-.06));vol.gain.linearRampToValueAtTime(0,n+span);
 src.connect(vol);vol.connect(gain);voices.add(src);src.onended=()=>{voices.delete(src);vol.disconnect()};src.start(n,offset,duration)
}
function sfx(...args){if(!soundOn)return;enable();if(buffers.length)voice(1,...args)}
sound.onclick=()=>{
 soundOn=!soundOn;sound.setAttribute('aria-pressed',String(soundOn));sound.title=soundOn?'Вимкнути звук':'Увімкнути звук';
 if(soundOn)enable();if(gain)gain.gain.setTargetAtTime(soundOn?1:0,ctx.currentTime,.014)
};
function vibrate(pattern){if(!reduce.matches&&soundOn&&navigator.vibrate)try{navigator.vibrate(pattern)}catch{}}
function go(offset=0){
 if(stage==='running')return;
 try{enable();for(let v of voices)v.stop()}catch{}
 stage='running';let ticket=++round;evt={};sequence=0;petEnd=-1;slide=0;point=null;finger=null;last=-1;
 dock.hidden=true;$('edit').hidden=true;hint.textContent='';play.className='busy';play.setAttribute('aria-label','Кіт зіштовхує шістку з полиці.');play.focus({preventScroll:true});
 accent=impact=false;vibrate(10);base=clockNow()-offset;
 if(loaded)loaded.then(()=>{if(ticket===round&&stage==='running')voice(0,Math.max(0,clockNow()-base))})
}
function replay(){go()}
again.onclick=replay;
function coords(e){
 let b=canvas.getBoundingClientRect();return {x:W*(e.clientX-b.left)/b.width,y:H*(e.clientY-b.top)/b.height}
}
function interact(p,moving=false){
 let now=clockNow(),{x,y}=p;
 if(now-(evt.egg||-99)<4.85||now-(evt.roll||-99)<4.42)return;
 let kind=x>=665&&x<944&&y>=950&&y<1300?'seven':
 y>815&&y<969&&x>98&&x<706?'paw':
 Math.hypot(x-475,y-736)<71?'nose':
 y<447&&y>161&&(x<327||x>597)?'ear':y>254&&y<927?'pet':'';
 if(!kind||moving&&kind!=='pet')return;
 const age=now-(evt.last??-99);
 if(moving&&age<.21)return;
 let level=kind==='pet'&&evt.touch==='pet'&&age<1.3?(evt.level||0)+1:0;
 evt={touch:kind,x,y,side:x<434?-1:1,last:now,level};last=-1;
 if(kind==='seven'){
 sequence++;sfx(5.55,.43,.87,1+.07*sequence);
 if(sequence>=5){sequence=0;evt.egg=now;sfx(4.5,.96);hint.textContent='Може, хоча б цей рік залишимо?'}
 return
 }
 sequence=0;
 if(kind==='pet'){
 if(now>petEnd){sfx(.21,3.94,.84);petEnd=now+3.74}
 if(level>=6){evt.roll=now;sfx(6.1,.72);hint.textContent='Кіт перевертається на спину.'}
 }else if(kind==='ear')sfx(4.51,.94,.88,1.08);
 else if(kind==='nose')sfx(7,.94);
 else sfx(8,.78,.72)
}
play.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button!==0||stage==='running')return;
 const p=coords(e);
 finger={...p,id:e.pointerId,drag:p.x>490&&p.y>715&&p.y<1340,travel:0};
 play.setPointerCapture(e.pointerId);
 enable();
 if(stage==='end')interact(p)
});
play.addEventListener('pointermove',e=>{
 if(!e.isPrimary||stage==='running')return;
 let p=coords(e);
 if(e.pointerType!=='touch'||finger)point={...p,at:clockNow()};
 if(!finger||finger.id!==e.pointerId)return;
 if(stage==='end'){interact(p,true);return}
 let dx=p.x-finger.x,dy=p.y-finger.y;
 finger.travel=Math.max(finger.travel,Math.hypot(dx,dy));
 if(finger.drag&&finger.travel>13){
 slide=clamp((dx+Math.max(0,dy)*.29)/137);play.className='dragging';last=-1;
 if(slide>=.93){go(1.82)}
 }
});
play.addEventListener('pointerup',e=>{
 if(!finger||e.pointerId!==finger.id)return;
 let old=finger;finger=null;play.className='';
 if(stage==='ready'&&(!old.drag||old.travel<18))go()
});
play.onpointercancel=()=>{finger=null;point=null;play.className=''};
play.onpointerleave=()=>{if(!finger)point=null};
play.onclick=e=>{if(e.detail===0){if(stage==='ready')go();else if(stage==='end')interact({x:430,y:505})}};
function draw(now){
 if(!render||document.hidden||panel.open)return;
 if(last>0&&now-last<((stage==='running'||finger||slide>0.002) ? .014 : .032))return;
 if(reduce.matches&&stage!=='running'&&last>0&&!finger&&now-(evt.last||-99)>5)return;
 last=now;
 let idle=stage==='ready',t=idle?-1:now-base,clock=idle?now-base:t+1.6;
 if(!idle&&stage==='running'){
 if(t>=2.45&&!accent){accent=true;vibrate([35,20,45])}
 if(t>=5.52&&!impact){impact=true;vibrate(55)}
 if(t>9.45){
 stage='end';dock.hidden=false;$('edit').hidden=false;play.className='';
 play.setAttribute('aria-label','Погладити кота');hint.textContent=[custom.name,'Усе зайве я вже скинув. Муркотливого 2027 року!',custom.sign].join(' ')
 }}
 if(!finger)slide=slide<.002?0:slide*.78;
 let focus=!!point&&now-point.at<1.93;
 let dx=focus?point.x-(idle?346:470):365,dy=focus?point.y-(idle?302:628):490;
 let a=Math.atan2(dy,dx);
 look.a+=.22*Math.atan2(sin(a-look.a),cos(a-look.a));look.m+=.22*(min(1,Math.hypot(dx,dy)/241)-look.m);
 if(reduce.matches){clock=idle?.44:Math.floor(clock*2)/2;if(t>=0)t=t<1.81?0:t<2.45?2.14:t<3?2.8:t<4.53?3.4:t<5.51?4.7:t<6.56?6.2:t<7.51?7.12:t<8.45?8:12}
 let nudge=stage==='end'&&!evt.touch&&t>13.5&&t<17.25;
 render(t,clock,idle,look,false,{...custom,name:nudge?'Погладь мене':custom.name,...evt,drag:slide,alt:round%2===0&&!idle,focus,age:now-(evt.last??-99),roll:now-(evt.roll??-99),egg:now-(evt.egg??-99)})
}
function resize(){
 const w=min(1380,Math.ceil(canvas.clientWidth*max(1.6,devicePixelRatio)));
 if(!w)return;canvas.width=w;canvas.height=Math.round(w*H/W);render=renderer(art,tile);last=-1;draw(clockNow())
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){freeze=clockNow();if(ctx)ctx.suspend().catch(()=>{})}
 else{if(freeze)base+=clockNow()-freeze;freeze=0;if(ctx)ctx.resume().catch(()=>{});last=-1}
});
window.addEventListener('resize',resize);resize();
recordCardMetric('murr_view');
function tick(){draw(clockNow());requestAnimationFrame(tick)}requestAnimationFrame(tick)
