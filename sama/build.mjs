import {readFileSync,writeFileSync} from 'node:fs'
import {Script} from 'node:vm'
const read=(name,encoding='utf8')=>readFileSync(new URL('src/'+name,import.meta.url),encoding)
const media=['main','light'].map(file=>read(file+'.mp3','base64'))
const js=["'use strict';",...['figures','actors','story','ending'].map(key=>read(key+'.js')),
 'const media='+JSON.stringify(media)+';',read('play.js')].join('\n')
new Script(js)
writeFileSync(new URL('index.html',import.meta.url),read('card.html').replace('/*BUNDLE*/',()=>js))
