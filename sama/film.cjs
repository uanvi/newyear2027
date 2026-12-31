const fs=require('fs'),{createCanvas,Path2D}=require('@napi-rs/canvas')
const base=__dirname+'/'
let art=['figures','actors','story','ending'].map(name=>fs.readFileSync(base+'src/'+name+'.js','utf8')).join('\n')
let {grain,renderer}=new Function('Path2D',art+';return {renderer,grain}')(Path2D)
function setup(w,h){
 const cv=createCanvas(w,h)
 return {draw:renderer(cv.getContext('2d'),grain(createCanvas)),cv}
}
const {spawn}=require('child_process')
const {cv,draw}=setup(1080,1920)
const out=base+'media/'
draw(4.755,6.555,{video:true})
fs.writeFileSync(out+'Cover.jpg',cv.toBuffer('image/jpeg',96))
draw(15.66,17.46,{video:true})
fs.writeFileSync(out+'2027.jpg',cv.toBuffer('image/jpeg',97))
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size','1080x1920','-framerate','30','-i','pipe:0','-i',base+'src/main.mp3','-i',out+'Cover.jpg','-map','0:v','-map','1:a','-map','2:v','-c:v:0','libx264','-crf','16','-preset','fast','-threads:v:0','6','-filter:v:0','scale=out_color_matrix=bt709','-pix_fmt:v:0','yuv420p','-colorspace:v:0','bt709','-color_trc:v:0','bt709','-color_primaries:v:0','bt709','-af','adelay=800:all=1','-c:a','aac','-b:a','160k','-c:v:1','copy','-disposition:v:1','attached_pic','-metadata','title=Я сама! • З Новим 2027 роком!','-movflags','+faststart',out+'Ya-sama.mp4'],{stdio:['pipe','inherit','inherit']})
let i=0
function feed(){
 while(i<582){
  let t=i++/30
  draw(Math.max(-1.8,t-2.6),t,{video:true})
  if(!ff.stdin.write(Buffer.from(cv.data())))return ff.stdin.once('drain',feed)
 }
 ff.stdin.end()
}
ff.on('close',code=>{console.log('frames',i,'code',code);process.exitCode=code})
feed()
