import { readFileSync, writeFileSync } from 'node:fs'
import { Script } from 'node:vm'

const source = file => new URL(`./src/${file}`, import.meta.url)
const read = file => readFileSync(source(file), 'utf8').replaceAll('\r\n', '\n')

const html = read('booth.html')
  .replace('/*graphic*/', () => read('graphic.js'))
  .replace('/*analytics*/', () => readFileSync(new URL('../analytics/client.js', import.meta.url), 'utf8'))
  .replace('/*app*/', () => read('app.js'))
  .replace('SOUND_DATA', () => readFileSync(source('audio.mp3')).toString('base64'))

const script = html.match(/<script>([\s\S]*?)<\/script>/)
if (!script) throw new Error('Missing photobooth script')
new Script(script[1], { filename: 'me/index.html' })
writeFileSync(new URL('./index.html', import.meta.url), html)
