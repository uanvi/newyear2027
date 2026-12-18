import { readFileSync, writeFileSync } from 'node:fs'
import { Script } from 'node:vm'

const site = 'https://uanvi.github.io/newyear2027/murr/'
const title = 'Муркотливого року! • 2.0'
const read = (file) => readFileSync(new URL(`./src/${file}`, import.meta.url), 'utf8')
const audio = (file) => readFileSync(new URL(`./src/${file}`, import.meta.url)).toString('base64')

const metadata = `<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="Торкнись лапки й подивись, що задумав кіт.">
<meta property="og:url" content="${site}">
<meta property="og:image" content="${site}media/Cover.jpg">
<meta property="og:image:alt" content="Чорний кіт заніс лапку над червоною шісткою">
<meta name="twitter:card" content="summary_large_image">
`
const head = read('card.html').replace('Муркотливого 2027-го!', title)
  .replace('<link rel="icon"', () => metadata + '<link rel="icon"')
  .replace('</style>', () => read('design.css') + '\n</style>')
const js = [
  "'use strict';",
  read('art.js'),
  `const media = ${JSON.stringify([audio('score.mp3'), audio('fx.mp3')])};`,
  "const baked='';",
  `const HOST = ${JSON.stringify(site)};`,
  readFileSync(new URL('../analytics/client.js', import.meta.url), 'utf8'),
  read('play.js'),
].join('\n')
new Script(js, { filename: 'index.html' })
writeFileSync(new URL('./index.html', import.meta.url),
  head + read('editor.html') + '\n<script>\n' + js + '\n</script>\n</body>\n</html>\n')
