import { build } from 'esbuild'
import { readFile, writeFile, copyFile, chmod } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('..', import.meta.url)))
await chmod('site/play/game.wasm',0o644)

const layout = (await readFile('court/lib.blood', 'utf8')).split('pub struct State {')[1].split('}')[0]
const members = {}
let size = 0
for (let line of layout.split('\n')) {
  line = line.trim()
  if (!line || line.startsWith('//')) continue
  const match = /^(\w+): (?:i32|\[i32; (\d+)\]) = /.exec(line)
  if (!match) throw new Error('Unsupported State field ' + line)
  const [, key, array] = match
  members[key] = array ? [size, +array] : size
  size += array ? +array : 1
}
await writeFile('src/layout.js', '// Generated from court/lib.blood by scripts/build.mjs.\n' +
  'export const words = ' + size + '\nexport const fields = ' + JSON.stringify(members, null, 2) + '\n')

for (const [name, weights] of Object.entries({
  'cinzel': [600, 800],
  'barlow': [500, 700],
  'barlow-condensed': [600, 700],
  'alegreya': [500]
})) {
  const path = 'node_modules/@fontsource/' + name
  for (const weight of weights) {
    await copyFile(path + '/files/' + name + '-latin-' + weight + '-normal.woff2',
      'site/fonts/' + name + '-' + weight + '.woff2')
  }
  await copyFile(path + '/LICENSE', 'site/fonts/' + name + '-OFL.txt')
}
await copyFile('node_modules/three/LICENSE', 'site/three-LICENSE.txt')

for (const [input, file] of [['src/game.js','site/play/game.js'], ['src/score.js','site/score.js']]) {
  await build({entryPoints: [input], outfile:file, minify: true, bundle:true, format:'esm',
    target:['es2020','safari15'], legalComments:'inline', logLevel:'info', charset:'utf8'})
}
