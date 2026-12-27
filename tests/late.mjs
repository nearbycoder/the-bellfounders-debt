// Use the unmodified records produced by tests/campaign.mjs. The only change
// is the local test server's origin, which varies per invocation.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createRequire} from 'node:module'
import {monitor,fits} from './player.mjs'
import {serve} from '../scripts/serve.mjs'

const {server,url}=await serve()
const base=process.env.GAME_BASE||url
const folder=process.env.CHECKPOINTS||'.cache/test-saves'
const shots=process.env.SHOTS
const browser=await chromium.launch()
const axe=createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const failures=[]
const sizes=[[320,568],[390,844],[768,1024],[568,320],[844,390],[1280,720],[1920,1080]]
const mode=process.env.CONTROL||'touch'
let count=0,scans=0
async function at(name,body){
  const storageState=JSON.parse(await readFile(folder+'/'+name+'.json','utf8'))
  storageState.origins[0].origin=new URL(base).origin
  const touch=mode==='touch'
  const c=await monitor(browser,base,{width:390,height:844,touch,shots,pad:mode==='pad',extra:{storageState,isMobile:touch}})
  const {page,wait,shot}=c
  const nav=action=>c.nav(action,mode)
  async function inspect(label){
    await wait(280)
    const notes=[]
    for(const [width,height] of sizes){
      await page.setViewportSize({width,height})
      await wait(90)
      count++
      try{await fits(c)}catch(e){notes.push([width,e.message.slice(0,240)])}
      if([390,1280].includes(width)){
        scans++
        const audit=await page.evaluate(async()=>(await axe.run(document,{resultTypes:['violations']}))
          .violations.map(v=>[v.id,v.nodes.map(n=>n.target)]))
        if(audit.length)notes.push([width,audit])
      }
      if([320,390,568,1280].includes(width))await shot(label+'-'+width)
    }
    console.log(label,notes.length?JSON.stringify(notes):'clean')
    if(notes.length)failures.push([label,notes])
    await page.setViewportSize({width:390,height:844})
  }
  try{
    await c.ready()
    await page.addScriptTag({path:axe})
    await nav('enter')
    await body(c,nav,inspect)
    c.check()
  }catch(e){
    console.error(name,await c.view(),(await page.locator('body').innerText()).slice(-820),c.issues)
    await shot('failed-'+name)
    throw e
  }finally{await page.context().close()}
}
try{
  await at('night',async (c,nav,inspect)=>{
    await c.on('court')
    await inspect('night')
    await nav('pick-1');await nav('forge')
    await c.on('forge')
    await inspect('forge')
    await nav('scores')
    for(let i=0;i<3;i++)await nav('write-'+i)
    await inspect('book')
    await nav('replace-2')
    await inspect('replace')
    await nav('cancel-2');await nav('read-2')
    await nav('listen')
    await nav('charter');await inspect('charter')
    await nav('oath-0');await nav('back')
    await nav('tunings');await inspect('tuning');await nav('back')
    await nav('court')
    assert.equal(await c.page.locator('.case.active b').innerText(),'The Bailiff')
    await nav('book');await inspect('testimony');await nav('story-5')
    await inspect('strike')
    await nav('skip');await nav('back')
    await c.on('court')
  })
  if(!process.env.BRIEF){
    await at('lead',async(c,nav,inspect)=>{
      await c.on('court')
      await inspect('free-day')
      await nav('appeal')
      await inspect('invitation')
      await nav('forge')
      await inspect('inlay')
      await nav('inlay')
      assert.equal(await c.element('inlay').getAttribute('aria-pressed'),'false')
      await nav('inlay')
      assert.equal(await c.element('inlay').getAttribute('aria-pressed'),'true')
      await nav('court');await c.on('appeal')
    })
    await at('vote-3',async(c,nav,inspect)=>{
      await c.on('report')
      await inspect('crew')
      await nav('retire')
      await inspect('retire')
      await nav('back')
      await c.on('report')
      await nav('vote-2')
      await c.on('live')
      await c.key('Escape')
      await inspect('procession-pause')
    })
    await at('vote-6',async(c,nav,inspect)=>{
      await c.on('report')
      await inspect('scrap')
      await nav('reward')
      await inspect('breakfast')
    })
  }
  console.log(count,'viewports and',scans,'axe audits')
  assert.deepEqual(failures,[])
}finally{await browser.close();server.close()}
