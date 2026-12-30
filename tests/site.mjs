import assert from 'node:assert/strict'
import { chromium, firefox, webkit } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { serve } from '../scripts/serve.mjs'

const {server,url}=await serve()
const root=process.env.GAME_BASE||url
const family=process.env.BROWSER||'chromium'
const browser=await ({chromium,firefox,webkit})[family].launch({headless:true,executablePath:family==='webkit'?process.env.WEBKIT_PATH:undefined})
const shots=process.env.SHOTS
if(shots)await mkdir(shots,{recursive:true})
const errors=[]
const widths=[[1280,800],[390,844],[844,390],[320,568],[360,780],[375,667],[440,956],[520,844],[590,733],[602,375],[640,860],[768,1024],[844,625],[1024,768],[1440,900],[1920,1080],[2560,1080]]
async function exercise(width,height,play){
  const touch=width<=590 || height<500
  const context=await browser.newContext({viewport:{width,height},hasTouch:touch,reducedMotion:width===320?'reduce':'no-preference',deviceScaleFactor:1,...(family!=='firefox'?{isMobile:touch}:{})})
  const p=await context.newPage()
  p.on('pageerror',e=>errors.push([width,e.message]))
  p.on('response',r=>{if(r.status()>=400)errors.push([width,r.status(),r.url()])})
  p.on('request',r=>{
    // WebKit reports local rasterizations of inline SVG as blob image loads.
    const localImage=r.resourceType()==='image'&&r.url().startsWith('blob:'+new URL(root).origin+'/')
    if(!localImage&&!r.url().startsWith(root)&&!r.url().startsWith('https://app.bloodhog.com/'))errors.push([width,'unexpected resource',r.url()])
  })
  p.setDefaultTimeout(7000)
  await p.goto(root)
  await p.waitForSelector('.score-tape button')
  await p.evaluate(()=>document.fonts.ready)
  const output=await p.evaluate(()=>{
    const bounds='.call a,nav a,.mast button,.score-tape button,.cast-tray button,.transport button,.arrows button,.methods button,.maker,.wordmark,.premise,.score-copy p,.coffee,.kicker,.shot-index'
    return [...document.querySelectorAll(bounds)].filter(e=>e.offsetWidth).flatMap((e,i,list)=>{
      const r=e.getBoundingClientRect(),name=e.id||e.className
      const issues=[]
      if(r.left<-1||r.right>innerWidth+1)issues.push(['edge',name,r.left,r.right])
      if(e.matches('button,a')&&r.width<26)issues.push(['width',name,r.width])
      for(const other of list.slice(0,i)){
        const s=other.getBoundingClientRect()
        if(r.left<s.right-1&&r.right>s.left+1&&r.top<s.bottom-1&&r.bottom>s.top+1)issues.push(['overlap',name,other.id||other.className])
      }
      return issues
    })
  })
  if(output.length)errors.push([width,output])
  const overflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
  if(overflow>0)errors.push([width,'horizontal overflow',overflow])
  console.log(family,width,height,await p.evaluate(()=>[document.body.scrollHeight,Math.ceil(document.querySelector('#play').getBoundingClientRect().bottom)]))
  const snap=async (key,fullPage=false)=>{if(shots)await p.screenshot({path:shots+'/site-'+width+'-'+key+'.png',fullPage,animations:'disabled'})}
  if(shots){
    await p.evaluate(async()=>{
      await Promise.all([...document.images].filter(e=>e.id!=='big').map(e=>{e.loading='eager';return e.decode()}))
    })
    await snap('all',true)
  }
  if(!play){await context.close();return}
  const activate=q=>touch?p.tap(q):p.click(q)
  const tape=p.locator('.score-tape button')
  const notes=()=>tape.evaluateAll(nodes=>nodes.map(x=>x.dataset.note).join(''))
  await activate('#clear')
  assert.equal(await notes(),'00000000')
  await activate('[data-tone="3"]')
  assert.equal(await notes(),'30000000')
  await activate('.score-tape button:nth-child(6)')
  await activate('[data-tone="4"]')
  assert.equal(await notes(),'30000400')
  await activate('#listen');await p.waitForSelector('.here')
  await activate('#listen')
  assert.equal(await p.getAttribute('#listen','aria-pressed'),'false')
  await activate('#clear')
  await activate('#clue')
  assert.match(await p.innerText('#hint-text'),/2 2 1 3/)
  for(const n of '22133212'){
    if(touch)await activate('[data-tone="'+n+'"]')
    else await p.keyboard.press('Digit'+n)
  }
  assert.equal(await notes(),'22133212')
  await p.waitForSelector('#unlisted:visible')
  await snap('hidden')
  await activate('#unlisted')
  await p.waitForSelector('.performing .here')
  await activate('#unlisted')
  await activate('#fold')
  assert.equal(await p.locator('#secret').isVisible(),false)
  await activate('#toggle-sound')
  assert.equal(await p.getAttribute('#toggle-sound','aria-pressed'),'true')
  await activate('[data-actor="kit"]')
  assert.equal(await p.getAttribute('#toggle-sound','aria-pressed'),'true')
  await activate('#toggle-sound')
  await activate('.image-view')
  for(const [key,shot] of [['next','sweep'],['next','choir'],['next','roof'],['next','duel'],['prev','roof']]){
    await activate('#big-'+key)
    await p.evaluate(()=>document.querySelector('#big').decode())
    assert.equal(await p.getAttribute('#big','src'),root+'media/'+shot+'.webp')
  }
  await snap('zoom')
  await activate('#lightbox [data-close]')
  await activate('#next')
  for(const a of ['bram','collector','kit','iona']){
    await activate('[data-actor="'+a+'"]')
    assert.equal(await p.getAttribute('#voices','data-scene'),a)
    assert.ok(await p.innerText('#spoken'))
  }
  await activate('#speak')
  for(const key of ['pointer','gamepad','keys']){
    await activate('[data-method="'+key+'"]')
    assert.equal(await p.locator('#keymap div').count(),5)
    assert.equal(await p.getAttribute('[data-method="'+key+'"]','aria-pressed'),'true')
  }
  if(!process.env.NO_FILM){
    await activate('.watch')
    await p.waitForSelector('#trailer[open]')
    const canPlay=await p.evaluate(()=>!!document.querySelector('video').canPlayType('video/mp4;codecs="avc1.64001f,mp4a.40.2"'))
    if(canPlay){
      await p.waitForFunction(()=>{
        const v=document.querySelector('video')
        return v.currentTime>.55&&v.textTracks[0]?.cues?.length
      },null,{timeout:18000})
      const info=await p.evaluate(()=>{
        const v=document.querySelector('video')
        return [v.duration,v.videoWidth,v.videoHeight,v.textTracks[0].cues.length,v.textTracks[0].mode]
      })
      console.log('video',info)
      assert.ok(Math.abs(info[0]-48)<.1&&info[1]===1280&&info[2]===720&&info[3]>=17&&info[4]==='showing')
      await p.evaluate(()=>document.querySelector('video').currentTime=20.6)
      await p.waitForFunction(()=>document.querySelector('video').readyState>=3)
      await snap('film')
      await p.evaluate(()=>document.querySelector('video').textTracks[0].mode='disabled')
      await activate('#trailer [data-close]')
      await p.waitForFunction(()=>document.querySelector('video').paused)
      await activate('.watch')
      await p.waitForFunction(()=>!document.querySelector('video').paused)
      assert.equal(await p.evaluate(()=>document.querySelector('video').textTracks[0].mode),'disabled')
    }else console.log('This browser does not advertise H.264/AAC.')
    await activate('#trailer [data-close]')
    await p.waitForFunction(()=>document.querySelector('video').paused)
  }
  await activate('#play')
  await p.waitForSelector('body[data-page=title]')
  assert.equal(p.url(),root+'play/')
  await context.close()
}
try{
  for(const [i,[w,h]] of widths.entries()){
    if(process.env.BRIEF&&i>2)break
    try{await exercise(w,h,i<3)}catch(e){errors.push([w,e.stack]);console.error('failed',w,e.message)}
  }
  if(errors.length)console.log(JSON.stringify(errors,null,2))
  assert.equal(errors.length,0)
  console.log('Site passed.')
}finally{await browser.close();server.close()}
