import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createRequire } from 'node:module'
import { serve } from '../scripts/serve.mjs'
import { monitor,play } from './player.mjs'

const axe=createRequire(import.meta.url).resolve('axe-core/axe.min.js')
const {server,url}=await serve()
const base=process.env.GAME_BASE||url
const browser=await chromium.launch({headless:true})
const failures=[]
async function scan(page,name){
  const result=await page.evaluate(async()=>{
    const {violations}=await window.axe.run(document,{resultTypes:['violations']})
    return violations.map(v=>[v.id,v.impact,v.nodes.map(n=>[n.target.join(' '),n.failureSummary])])
  })
  console.log(name,result.length===0?'clean':JSON.stringify(result))
  if(result.length)failures.push([name,result])
}
async function check(mode){
  const touch=mode==='touch'
  const c=await monitor(browser,base,{touch,width:touch?390:1280,height:touch?844:720,extra:{isMobile:touch}})
  const {page,wait,on}=c
  const examine=async name=>{await wait(320);await scan(page,mode+' '+name)}
  const nav=action=>c.nav(action,mode)
  await page.goto(base)
  await page.waitForSelector('.score-tape button')
  await page.addScriptTag({path:axe})
  await examine('site')
  await c.ready()
  await page.addScriptTag({path:axe})
  await wait(740)
  await examine('title')
  await nav('how');await examine('guide');await nav('back')
  await nav('options');await examine('settings')
  await nav('set-quality-canvas');await nav('back')
  await nav('enter');await on('live')
  await examine('windup')
  const answer=await play(c,{mode,stopAfter:1})
  assert.equal(answer.presses,1)
  await page.locator('.fork-button.on').waitFor()
  await scan(page,mode+' parry')
  if(touch)await c.cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
  else await page.keyboard.up('Space')
  await nav('pause');await on('pause')
  await examine('pause')
  await nav('retry');await on('live')
  await play(c,{mode})
  await on('report');await examine('report')
  await nav('reward');await on('story');await examine('dialogue')
  await nav('skip');await on('forge');await examine('casting')
  await nav('cast');await nav('cast');await examine('choir')
  await nav('court');await on('court');await examine('docket')
  c.check()
  await page.context().close()
}
try{
  for(const mode of ['keys','touch'])await check(mode)
  assert.equal(failures.length,0)
}finally{await browser.close();server.close()}
