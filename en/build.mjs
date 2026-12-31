import {readFileSync, writeFileSync, mkdirSync} from 'node:fs'
import {Script} from 'node:vm'
const path = file => new URL(file,import.meta.url)
const read = file => readFileSync(path(file),'utf8').replaceAll('\r\n','\n')
const phrases=read('strings.txt').split('\n').filter(line=>line && !line.startsWith('#'))
  .map(line=>line.split('|')).sort(([a],[b])=>b.length-a.length)
const latin=read('latin.js')
const used=new Set()
for(const card of ['murr','me','sama']){
 const site='https://uanvi.github.io/newyear2027/'
 const base=site+'en/'+card+'/'
 let html=read('../'+card+'/index.html').replace('lang="uk"','lang="en"')
  .replaceAll(site+card+'/',base)
  .replace('function caption(',()=>latin+'\nfunction caption(')
 // Translate complete phrases first so shorter labels cannot break longer lines.
 for(const [key,text] of phrases){
  if(!key||!text)throw Error('Invalid translation: '+key)
  if(html.includes(key)){
   html=html.replaceAll(key,()=>text)
   used.add(key)
  }
 }
 if(card==='me'){
  const desc=html.match(/name="description" content="([^"]+)"/)[1]
  html=html.replace('<style>',`<meta property="og:type" content="website">
<meta property="og:title" content="Say Cheese! • New Year’s Photo Booth">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${base}">
<meta property="og:image" content="${base}media/Cover.jpg">
<meta property="og:image:alt" content="Two goats in a New Year’s photo booth">
<meta name="twitter:card" content="summary_large_image">
<style>`)
    .replaceAll('ME-2027','Maa-2027')
    .replace("caption('Maa?',0,39,86,dark)","caption('Maa?',0,34,72,dark,0,249)")
 }
 if(card==='sama'){
  html=html.replace("caption(txt,0,34,69,milk,0,387)","caption(txt,0,30,txt.length>6?52:69,milk,0,419)")
 }
 if(card==='murr')html=html.replace('Murr-2027-personal.html','Happy-Mew-Year-2027.html')
 const lines=html.split('\n').filter(line=>/[а-яіїєґ]/i.test(line)&&
  !/^[А-ЯІЇЄҐ]:|^block\.Й=|^const advance=|^for \(const \[latin,cyrillic\]/.test(line))
 if(lines.length)throw Error(card+' needs translations: '+lines.map(line=>line.slice(0,130)).join('\n'))
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1]
 new Script(script,{filename:card+'/index.html'})
 mkdirSync(path(card+'/media/'),{recursive:true})
 writeFileSync(path(card+'/index.html'),html)
 console.log(card,html.match(/<title>(.*?)<\/title>/)[1])
}
for(const [key] of phrases)if(!used.has(key))throw Error('Unused phrase: '+key)
