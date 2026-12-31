// Export from the same display code the browser runs. Reuse each original AAC track.
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process')
const {createCanvas,Path2D}=require('@napi-rs/canvas')
const targets={
 murr:['murr','Murr-2-9x16','Happy-Mew-Year',408,1920],
 me:['me','Foto-ME','Say-Cheese',405,1920],
 sama:['sama','Ya-sama','Ive-Got-This',582,1920],
 portrait:['murr','Murr-2-4x5','Happy-Mew-Year-4x5',408,1350],
 square:['murr','Murr-2-1x1','Happy-Mew-Year-1x1',408,1080]
}
const key=process.argv[2]
const [id,original,name,frames,h]=targets[key],w=1080
const dir=path.join(__dirname,id,'media')
const audio=path.join(__dirname,'..',id,'media',original+'.mp4')
const html=fs.readFileSync(path.join(__dirname,id,'index.html'),'utf8')
const code=html.slice(html.indexOf('const W=1000'),html.indexOf(id==='me'?'const audioData=':'const media'))
const {renderer,grain}=new Function('Path2D',code+';return {renderer,grain}')(Path2D)
const tile=grain(createCanvas),cv=createCanvas(w,h),artist=renderer(cv.getContext('2d'),tile)
const params=h===1920?{width:1000,height:1778}:{width:1720*w/h,height:1720}
function frame(s){
 if(id==='me')artist.draw(s-1.5,s,{video:true})
 if(id==='sama')artist(Math.max(-1.8,s-2.6),s,{video:true})
 if(id==='murr')artist(s-1.6,s,s<1.6,null,true,params)
}
function save(file,format='jpeg'){fs.writeFileSync(path.join(dir,file),cv.toBuffer('image/'+format,96))}
const cover=key===id?'Cover.jpg':name+'.jpg'
if(id==='murr')artist(-1,.27,true,null,true,{...params,cover:true})
else frame(id==='me'?.33:7.35)
save(cover)
if(id==='me'){
 const photo=createCanvas(1200,1500),booth=renderer(photo.getContext('2d'),tile)
 fs.mkdirSync(path.join(dir,'Photos'),{recursive:true})
 for(let pose=1;pose<=5;pose++){
  booth.print(pose,[])
  fs.writeFileSync(path.join(dir,'Photos','Maa-0'+pose+'.png'),photo.toBuffer('image/png'))
 }
}
if(key===id){
 frame(key==='murr'?13.58:frames/30-.75)
 save('2027.jpg')
}
if(process.argv.includes('--stills'))process.exit(0)
const ff=spawn('ffmpeg',['-loglevel','error','-y','-f','rawvideo','-pixel_format','rgba','-video_size',w+'x'+h,'-framerate','30','-i','pipe:0','-i',audio,'-i',path.join(dir,cover),
 '-map','0:v','-map','1:a:0','-map','2:v','-map_metadata','-1','-c:v:0','libx264','-crf','16','-preset','fast','-threads:v:0','4','-filter:v:0','scale=out_color_matrix=bt709','-pix_fmt:v:0','yuv420p','-colorspace:v:0','bt709','-color_trc:v:0','bt709','-color_primaries:v:0','bt709','-c:a','copy','-c:v:1','copy','-disposition:v:1','attached_pic','-metadata','title='+html.match(/<title>(.*?)<\/title>/)[1],'-movflags','+faststart',path.join(dir,name+'.mp4')],{stdio:['pipe','inherit','inherit']})
let i=0
function feed(){
 while(i<frames){
  frame(i++/30)
  if(!ff.stdin.write(Buffer.from(cv.data())))return ff.stdin.once('drain',feed)
 }
 ff.stdin.end()
}
ff.on('close',code=>{console.log(key,i,code);process.exitCode=code})
feed()
