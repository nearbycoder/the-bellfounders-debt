import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile,readdir,stat} from 'node:fs/promises'
import {join,relative,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import sharp from 'sharp'
import {rooms,lines} from '../src/content.js'
import {effects,durations} from '../src/sound.js'
import {creditorPose,founderPose,swing,sweep} from '../src/stage/poses.js'

const root=fileURLToPath(new URL('../site/',import.meta.url))
const bytes=p=>readFile(join(root,p))
const text=p=>readFile(join(root,p),'utf8')
async function present(p){
  assert.ok((await stat(join(root,p))).size>0,p)
}

test('the site ships only public assets and local rendering dependencies',async()=>{
  const files=(await readdir(root,{recursive:true,withFileTypes:true})).filter(e=>e.isFile())
  for(const file of files){
    const name=relative(root,join(file.parentPath,file.name))
    assert.match(name,/^(\.nojekyll|[A-Za-z0-9/-]+\.(?:html|css|js|json|webp|mp3|mp4|vtt|svg|wasm|txt|woff2|png|webmanifest))$/)
    if(!/\.(html|css)$/.test(name))continue
    const data=await text(name)
    for(const m of data.matchAll(/(?:\bsrc="|\bposter="|url\(["']?)([^)"'\s]+)/g)){
      assert.doesNotMatch(m[1],/^(?:[a-z]+:|\/)/i)
      const path=join(dirname(name),m[1])
      assert.ok(!path.startsWith('..'))
      await present(path)
    }
  }
  assert.equal((await readdir(join(root,'play'))).length,4)
  await present('play/game.wasm')
  assert.match(await text('index.html'),/href="play\/"/)
  assert.match(await text('index.html'),/href="https:\/\/buymeacoffee.com\/nearbycoder"/)
})

test('each recording has a local file and Iona’s isolated clip matches her caption',async()=>{
  for(const k of [...effects,...Object.keys(durations)])await present('audio/'+k+'.mp3')
  for(const file of Object.keys(lines))await present('audio/voice/'+file+'.mp3')
  assert.equal(lines.iona1,'You can take my wages. You can’t have my time.')
  assert.deepEqual(await bytes('media/iona.mp3'),await bytes('audio/voice/iona1.mp3'))
  assert.equal((await readdir(join(root,'audio/voice'))).length,Object.keys(lines).length+1)
  await present('audio/voice/offbook.mp3')
  assert.match(await text('score.js'),/I kept one bell off the books/)
})

test('landscape cover, actual screenshots, fast-start film and ordered English captions',async()=>{
  for(const name of ['cover','choir','duel','sweep','roof']){
    const meta=await sharp(join(root,'media/'+name+'.webp')).metadata()
    assert.ok(meta.width>=1280&&Math.abs(meta.width/meta.height-16/9)<.005)
  }
  const film=await bytes('media/trailer-720.mp4')
  const boxes=[]
  for(let i=0;i+8<=film.length;){
    const length=film.readUInt32BE(i)
    assert.ok(length>=8&&length<=film.length-i)
    boxes.push(film.toString('ascii',i+4,i+8))
    i+=length
  }
  assert.ok(boxes.includes('moov')&&boxes.indexOf('moov')<boxes.indexOf('mdat'))
  assert.ok(film.includes('avc1')&&film.includes('mp4a'))
  const vtt=await text('media/trailer.vtt')
  assert.ok(vtt.startsWith('WEBVTT'))
  const cues=vtt.trim().split(/\n\n+/).slice(1)
  let until=0
  for(const cue of cues){
    const [times,line]=cue.split('\n')
    const [start,end]=times.split(' --> ').map(t=>t.split(':').reduce((a,b)=>a*60+Number(b),0))
    assert.ok(line&&start>=until&&end>start&&end<=48,times)
    until=end
  }
  assert.equal(cues.length,18)
  assert.ok(until>47.5)
})

test('all six software rigs cover every ring, swing, sweep and end pose',async()=>{
  for(const room of new Set([...rooms,'jubilee']))await present('art/'+room+'.webp')
  let frames=0
  for(const id of ['stage',0,1,2,3,4,5]){
    const base='art/frames/'+id
    const map=JSON.parse(await text(base+'.json'))
    const pages=new Map()
    for(const [part,entry] of Object.entries(map)){
      const n=entry[9]||0
      if(!pages.has(n)){
        const meta=await sharp(join(root,base+(n?'-'+n:'')+'.webp')).metadata()
        assert.ok(meta.width<=4096&&meta.height<=4096)
        pages.set(n,meta)
      }
      const {width,height}=pages.get(n)
      const [x,y,w,h]=entry
      assert.ok(x>=0&&x+w<=width&&y>=0&&y+h<=height,base+' '+part)
      frames++
    }
    if(id==='stage'){
      assert.ok(map.floor)
      for(let time=0;time<3;time+=.05)for(const name of ['down','step','guard','fire','hurt','idle']){
        assert.ok(map[founderPose({time,[name]:Math.min(time,1)})])
      }
      continue
    }
    await present('art/creditor'+id+'.webp')
    for(const lane of [0,1,2])for(const gesture of id===0?[1,3]:[1,2,3,4]){
      for(const phase of [...swing,...sweep,1.4,-3]){
        const pose=creditorPose({time:3.5,judge:id,lane,gesture,phase})
        assert.ok(map[pose],base+' '+pose)
      }
    }
    for(let i=0;i<=6;i++)assert.ok(map['end'+i])
  }
  console.log(frames,'packed frames including the stage')
})
