import assert from 'node:assert/strict'
import { chromium,firefox,webkit } from 'playwright'
import { monitor,play,fits } from './player.mjs'
import { serve } from '../scripts/serve.mjs'

const {server,url}=await serve()
const base=process.env.GAME_BASE||url
const shots=process.env.SHOTS
const jobs=process.argv.slice(2)
const include=k=>!jobs.length||jobs.includes(k)
const test=async (label,t,opts={},engine=chromium)=>{
  if(!include(label))return
  console.log('Checking',label)
  const browser=await engine.launch({
    headless:true,
    args:label==='webgl'?['--enable-unsafe-swiftshader']:[],
    executablePath:engine===webkit?process.env.WEBKIT_PATH:undefined,
    ...(engine===firefox?{firefoxUserPrefs:{'webgl.disabled':true}}:{})
  })
  let c
  try{
    c=await monitor(browser,base,{shots,...opts})
    await c.ready()
    await t(c)
    c.check()
    console.log('Passed',label)
  }catch(e){
    if(c){
      console.error(await c.view(),await c.page.locator('body').innerText(),c.issues)
      await c.shot('error-'+label)
    }
    throw e
  }finally{await browser.close()}
}

function first(mode){
  return async c=>{
    const {page,on,wait,shot}=c
    const nav=action=>c.nav(action,mode)
    await fits(c)
    await nav('how')
    await nav('back')
    await nav('options')
    await nav('set-grace-2')
    await nav('flip-haptics')
    await nav('flip-reduced')
    await nav('back')
    await nav('enter')
    await on('live')
    await wait(370)
    await fits(c)
    if(mode==='pad')await c.gamePress(9)
    else await nav('pause')
    await on('pause')
    await nav('retry')
    await on('live')
    const r=await play(c,{mode})
    console.log(mode,r)
    await on('report')
    assert.ok(r.presses>=5)
    assert.equal(await c.element('reward').count(),1)
    await nav('reward');await on('story')
    await nav('skip');await on('forge')
    await wait(380)
    await fits(c)
    await shot(mode+'-cast')
    await nav('cast');await nav('cast')
    await nav('voice-1')
    await nav('slot-3')
    await nav('listen')
    await wait(1400)
    assert.equal(await page.locator('.instrument.cast').count(),1)
    assert.equal(await page.locator('.slot.heard').count(),1)
    assert.ok((await page.locator('.measure-desc').innerText()).toLowerCase().includes('beat 3'))
    await shot(mode+'-forge')
    await nav('listen')
    await nav('court')
    await on('court')
    await wait(330);await fits(c)
    await shot(mode+'-court')
    await nav('duel')
    await on('live')
    if(mode==='pad')await c.gamePress(1)
    else await nav('pause')
    await on('pause')
    await nav('resume');await on('live')
    assert.equal(await page.locator('#measure .note-on').count(),1)
    await page.evaluate(()=>window.dispatchEvent(new Event('blur')))
    await on('pause')
    await nav('court')
    await nav('back')
    await on('title')
  }
}

try{
  await test('keyboard',async c=>{
    const {on,page,key,nav,wait,shot}=c
    await key('m')
    assert.equal(await c.element('mute').getAttribute('title'),'Enable sound')
    await key('m')
    await nav('options')
    await nav('set-grace-2')
    const slider=page.locator('[data-adjust="latency"]')
    await slider.focus();await key('ArrowLeft')
    assert.equal(await slider.inputValue(),'-5')
    await nav('flip-mercy')
    await nav('set-quality-canvas')
    await key('Escape')
    await nav('enter')
    await on('live')
    await page.locator('.fork-button.strike').waitFor()
    await page.keyboard.down('Space')
    await page.locator('.fork-button.on').waitFor()
    await key('Escape');await on('pause')
    await page.keyboard.up('Space')
    await page.reload()
    await on('title')
    assert.match(await c.element('enter').textContent(),/Resume/)
    await key('Enter');await on('count')
    await page.keyboard.down('Space')
    await on('live')
    await page.locator('.fork-button.strike').waitFor()
    await page.keyboard.up('Space')
    await page.locator('#result-burst').getByText('Riposte').or(page.getByText('Riposte',{exact:true})).first().waitFor()
    await wait(150)
    await shot('resumed-riposte')
    await key('p');await on('pause')
    await nav('options')
    assert.equal(await slider.inputValue(),'-5')
    assert.equal(await c.element('flip-mercy').getAttribute('aria-pressed'),'true')
    await key('Escape');await key('r')
    await on('live')
    assert.equal(await page.locator('#chain-score').textContent(),'000000')
    await wait(500);await key('Space');await wait(230);await key('Space')
    await page.getByText('Jammed',{exact:true}).first().waitFor()
    await page.locator('.lane.here.scorch').waitFor()
    assert.equal(await page.locator('.lane.aim').count(),0)
    assert.equal(await page.locator('#parry-key').innerText(),'No parry')
    await key('1')
    await page.getByText('Stay here. Let the hammer pass.',{exact:true}).waitFor()
    await page.locator('.lane.aim').waitFor()
    assert.equal(await page.locator('.lane.here.scorch').count(),0)
    await key('Escape');await nav('court')
    await nav('back');await on('title')
  })
  await test('mouse',first('mouse'),{width:1440,height:900})
  await test('touch',first('touch'),{touch:true,width:390,height:844,extra:{isMobile:true,deviceScaleFactor:2}})
  await test('pad',first('pad'),{pad:true,width:1024,height:720})
  await test('blocked',async c=>{
    assert.match(await c.page.locator('.title-footer').textContent(),/Storage blocked/)
    await c.key('Enter')
    await c.on('live')
    await c.page.evaluate(()=>window.dispatchEvent(new Event('blur')))
    await c.on('pause')
    await c.nav('court');await c.nav('back')
    await c.page.reload()
    await c.on('title')
    assert.match(await c.element('enter').textContent(),/Enter the court/)
  },{blocked:true})
  await test('tabs',async c=>{
    const other=await c.page.context().newPage()
    await other.goto(base+'play/')
    await other.locator('body[data-page=title]').waitFor()
    assert.equal(await c.view(),'title')
    await c.nav('options')
    await c.nav('flip-mercy')
    await other.locator('body[data-page=elsewhere]').waitFor({timeout:4000})
    await other.getByRole('button',{name:'Load latest save'}).click()
    await other.locator('body[data-page=title]').waitFor()
    await other.getByRole('button',{name:'Settings'}).click()
    assert.equal(await other.locator('[data-action="flip-mercy"]').getAttribute('aria-pressed'),'true')
    await other.close()
  })
  await test('rumble',async c=>{
    await c.nav('enter','pad')
    await c.on('live')
    await c.page.waitForFunction(()=>window.rumbles.length>=2)
    const r=await c.page.evaluate(()=>window.rumbles.slice(0,2))
    assert.ok(r.every(([kind,o])=>kind==='dual-rumble'&&o.duration===32&&o.strongMagnitude>0))
    await c.page.evaluate(()=>window.disconnectPad())
    await c.on('pause')
    await c.key('Escape')
    await c.on('live')
  },{pad:true})
  await test('calibration',async c=>{
    const {page,key,nav}=c
    await nav('options')
    await nav('calibrate')
    await page.waitForFunction(()=>document.querySelector('#tap-dial b')?.textContent==='Tap')
    // The dial appears up to 100 ms before the third sound. Space eight
    // taps by one recorded pulse, deliberately behind the beat.
    const start=Date.now()+190
    for(let i=0;i<8;i++){
      await c.wait(Math.max(0,start+i*625-Date.now()))
      await key('Space')
    }
    const value=page.locator('[data-adjust="latency"]')
    await value.waitFor()
    const delay=Number(await value.inputValue())
    assert.ok(delay>25&&delay<230,'measured '+delay+' ms')
    await key('Escape')
    await page.reload()
    await c.on('title')
    await nav('options')
    assert.equal(await value.inputValue(),String(delay))
    await nav('calibrate')
    await key('Escape')
    assert.equal(await value.inputValue(),String(delay))
  })
  const sizes=[[320,568],[360,800],[390,844],[428,926],[600,870],[768,1024],[820,1180],[568,320],[667,375],[844,390],[915,412],[1040,650],[1280,720],[1920,1080],[2560,1080]]
  await test('layout',async c=>{
    const {page,nav,on,wait,shot}=c
    const loops=async name=>{
      for(const [width,height] of sizes){
        console.log(name,width,height)
        await page.setViewportSize({width,height})
        await wait(130)
        await fits(c)
        await shot(name+'-'+width)
      }
    }
    await wait(750)
    await loops('title')
    await nav('enter');await on('live')
    await loops('combat')
    await c.key('Escape');await on('pause')
    await nav('court')
    await loops('docket')
    await nav('options')
    await loops('settings')
  })
  await test('webgl',async c=>{
    const {nav,on,page,shot}=c
    await nav('options')
    await nav('set-quality-fine')
    await nav('back')
    await nav('enter')
    await on('live')
    const world=page.locator('#world')
    assert.equal(await world.getAttribute('data-renderer'),'metal')
    await shot('before-context-loss')
    // Exercise the browser's real context loss event and the normal resume
    // path with no changes to the running game's memory.
    await world.locator('canvas').first().evaluate(canvas=>{
      canvas.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()
    })
    await on('pause')
    await nav('resume')
    await on('count')
    await on('live')
    assert.equal(await world.getAttribute('data-renderer'),'canvas')
    const result=await play(c)
    assert.equal(result.end,'outro')
    await on('report')
    assert.equal(await c.element('reward').count(),1)
  },{width:800,height:480})
  await test('firefox',async c=>{
    await c.nav('enter')
    const result=await play(c)
    assert.equal(await c.page.locator('#world').getAttribute('data-renderer'),'canvas')
    console.log(result)
    await c.on('report')
    await c.nav('reward')
    await c.on('story');await c.nav('skip');await c.nav('cast')
    await c.nav('court');await c.on('court')
  },{width:1024,height:650},firefox)
  await test('webkit',async c=>{
    await c.nav('options','touch');await c.nav('set-quality-canvas','touch');await c.nav('back','touch')
    await c.nav('enter','touch')
    await c.on('live')
    const box=await c.page.locator('.fork-button').boundingBox()
    await c.page.waitForFunction(()=>document.querySelector('.fork-button.strike')!==null)
    await c.page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2)
    await c.wait(120)
    assert.notEqual(await c.page.locator('#chain-score').textContent(),'000000')
    await c.nav('pause','touch')
    await c.on('pause')
    await c.nav('resume','touch');await c.on('live')
    await fits(c)
  },{touch:true,width:375,height:812,extra:{isMobile:true}},webkit)
}finally{server.close()}
