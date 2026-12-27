// This player only reads visible instructions and sends normal browser inputs.
// No backdoor, save injection, virtual clock or direct call to the simulation.
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { performance } from 'node:perf_hooks'

export async function monitor(browser,base,options={}){
  const {width=1280,height=720,touch=false,pad=false,blocked=false,shots,extra={}}=options
  const context=await browser.newContext({viewport:{width,height},hasTouch:touch,...extra})
  const page=await context.newPage()
  const issues=[]
  page.setDefaultTimeout(12000)
  page.on('console',m=>{if(m.type()==='error')issues.push(m.text())})
  page.on('pageerror',e=>issues.push(String(e)))
  page.on('response',r=>{if(r.status()>=400)issues.push('HTTP '+r.status()+' '+r.url())})
  if(pad)await page.addInitScript(()=>{
    const pad={index:0,connected:true,mapping:'standard',axes:[0,0,0,0],
      buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
    window.pressPad=(i,v)=>{pad.buttons[i]={pressed:v,value:+v}}
    window.rumbles=[]
    pad.vibrationActuator={playEffect:(type,options)=>{
      window.rumbles.push([type,options])
      return Promise.resolve('complete')
    }}
    window.disconnectPad=()=>{pad.connected=false}
    Object.defineProperty(navigator,'getGamepads',{value:()=>[pad]})
  })
  if(blocked)await page.addInitScript(()=>{
    Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}})
  })
  if(shots)await mkdir(shots,{recursive:true})
  const shot=async name=>{
    if(shots)await page.screenshot({path:shots+'/'+name+'.png'})
  }
  const wait=n=>page.waitForTimeout(n)
  const view=()=>page.locator('body').getAttribute('data-page')
  const on=name=>page.locator('body[data-page="'+name+'"]').waitFor({timeout:20000})
  const element=action=>page.locator('button[data-action="'+action+'"]:visible:not(:disabled)').last()
  const key=code=>page.keyboard.press(code)
  const gameButton=async (i,v=true)=>{
    await page.evaluate(([i,v])=>{window.pressPad(i,v);return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))},[i,v])
  }
  const gamePress=async i=>{await gameButton(i);await gameButton(i,false)}
  async function nav(action,mode='keys'){
    const el=element(action)
    await el.waitFor()
    if(mode==='mouse'){await el.click();return}
    if(mode==='touch'){await el.tap();return}
    for(let count=0;count<44;count++){
      if(await el.evaluate(node=>node===document.activeElement)){
        if(mode==='pad')await gamePress(0)
        else await key('Enter')
        return
      }
      if(mode==='pad')await gamePress(5)
      else await key('Tab')
    }
    throw Error('Unable to navigate to '+action+' from '+(await view())+' with '+mode)
  }
  async function ready(){
    await page.goto(base+'play/')
    await on('title')
    await page.evaluate(()=>document.fonts.ready)
  }
  const check=()=>assert.deepEqual(issues,[])
  return {page,issues,shot,wait,view,on,nav,element,ready,gamePress,gameButton,key,check}
}

// The timing dial shrinks from a 47% gap. Aim a little before center to allow
// for the normal Playwright round trip. A human can use the whole bright band.
function prompt(held){
  const state=document.body.dataset.page
  if(state!=='live')return {state}
  const step=document.querySelector('.lane.aim:not(.here)')
  const fork=document.querySelector('.fork-button')
  const hold=fork.classList.contains('on')
  const type=document.getElementById('maneuver').textContent.trim()
  const dial=document.querySelector('.beat-track')
  const gap=parseFloat(dial.style.getPropertyValue('--gap'))
  if(held&&!hold)return {release:true}
  if(step&&!held)return {lane:1+Number(step.dataset.lane),type}
  if(type==='Sweep')return false
  if(dial.classList.contains('right-now')&&gap<=(hold?4.4:2.2)){
    if(held&&hold)return {release:true}
    if(!held&&!hold)return {press:true,type}
  }
  return false
}
export async function play(c,{mode='keys',snapshots='',maxMs=150000,stopAfter=Infinity,practice=false}={}){
  const {page,on,view,shot,gameButton,gamePress}=c
  await on('live')
  const start=performance.now(),seen=new Set()
  const capture=async label=>{
    if(snapshots&&!seen.has(label)){
      seen.add(label);await shot(snapshots+'-'+label)
    }
  }
  let held=false,presses=0,steps=0
  await capture('opening')
  const pointer=async v=>{
    const box=await page.locator('[data-fork]').boundingBox()
    const x=box.x+box.width/2,y=box.y+box.height/2
    if(mode==='touch'){
      if(!c.cdp)c.cdp=await page.context().newCDPSession(page)
      await c.cdp.send('Input.dispatchTouchEvent',{type:v?'touchStart':'touchEnd',touchPoints:v?[{x,y}]:[]})
    }else{
      if(v){await page.mouse.move(x,y);await page.mouse.down()}
      else await page.mouse.up()
    }
  }
  async function fork(pressed){
    if(mode==='pad')await gameButton(0,pressed)
    else if(mode==='keys')await page.keyboard[pressed?'down':'up']('Space')
    else await pointer(pressed)
    held=pressed
  }
  while(performance.now()-start<maxMs){
    const event=await page.waitForFunction(prompt,held,{timeout:9000}).then(h=>h.jsonValue())
    if(event.state)break
    if(event.lane){
      if(practice)await c.wait(118)
      if(mode==='pad'){
        const here=Number(await page.locator('.lane.here').getAttribute('data-lane'))+1
        await gamePress(here>event.lane?4:5)
      }else if(mode==='keys')await page.keyboard.press('Digit'+event.lane)
      else await page.locator('.lane').nth(event.lane-1)[mode==='touch'?'tap':'click']()
      steps++
      if(event.type==='Sweep')await capture('sweep')
    }else if(event.press){
      // Optional comparison route. React unevenly to the visible mark and
      // make frequent short returns. These are simulated inputs, not user data.
      if(practice)await c.wait([33,88,136,112,212,53,159,90,43][presses%9])
      await fork(true)
      presses++
      if(presses===stopAfter)break
      if(event.type==='Pair'||event.type==='Song')await fork(false)
      else if(practice&&event.type==='Hammer'&&presses%3!==0){await c.wait(70);await fork(false)}
      if(event.type!=='Pair')await capture('caught-'+event.type)
    }else if(event.release){
      await fork(false)
      await capture('riposte')
    }
    // Give the dial a frame to reflect the last input before checking again.
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>r(true))))
  }
  if(held&&presses!==stopAfter)await fork(false)
  return {elapsed:Math.round(performance.now()-start),presses,steps,end:await view()}
}

export async function fits(c){
  const measures=await c.page.evaluate(()=>{
    const horizontal=[...document.querySelectorAll('#screen:not([hidden]),.shade,#hud:not([hidden])')].map(el=>el.scrollWidth-el.clientWidth)
    const bounds=[...document.querySelectorAll('button:not(:disabled),.timing,.wordmark,.opponent,.tagline')].filter(el=>el.getClientRects().length)
    const outside=bounds.filter(el=>{
      const r=el.getBoundingClientRect()
      return r.left<-1||r.right>window.innerWidth+1
    }).map(el=>[el.className,el.innerText])
    const controls=['.lanes','.timing','.fork-button','.vitals','.opponent','.tools'].map(s=>document.querySelector(s).getBoundingClientRect())
    const overlap=[]
    for(let i=0;i<controls.length;i++){
      const a=controls[i]
      if(a.height===0)continue
      for(let j=i+1;j<controls.length;j++){
        const b=controls[j]
        if(a.left+2<b.right&&b.left+2<a.right&&a.top+2<b.bottom&&b.top+2<a.bottom)overlap.push([i,j])
      }
    }
    return {overflow:Math.max(0,...horizontal),outside,overlap}
  })
  assert.deepEqual(measures,{overflow:0,outside:[],overlap:[]},JSON.stringify(measures))
}
