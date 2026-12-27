import { chromium,firefox } from 'playwright'
import assert from 'node:assert/strict'
import { performance } from 'node:perf_hooks'
import { mkdir } from 'node:fs/promises'
import { serve } from '../scripts/serve.mjs'
import { monitor,play } from './player.mjs'

const {server,url}=await serve()
const engine=process.env.BROWSER==='firefox'?firefox:chromium
const browser=await engine.launch({headless:true,...(engine===firefox?{firefoxUserPrefs:{'webgl.disabled':true}}:{})})
const shots=process.env.SHOTS
const festival=!!process.env.FESTIVAL
const mode=process.env.CONTROL||'keys'
const c=await monitor(browser,process.env.GAME_BASE||url,{shots,pad:mode==='pad',touch:mode==='touch',
  ...(mode==='touch'?{width:390,height:844,extra:{isMobile:true}}:{})})
const {page,shot,wait,on,view,check}=c
const nav=action=>c.nav(action,mode)
async function checkpoint(name){
  const folder=process.env.CHECKPOINTS
  if(!folder)return
  await mkdir(folder,{recursive:true})
  await page.context().storageState({path:folder+'/'+name+'.json'})
}
const paced=!!process.env.PACED
const practice=!!process.env.PRACTICE
const pace=n=>wait(paced?n:260)
const counts=[3,3,2,3,1,4,3]
const lengths=[[5110,4570,4270],[4500,5170,5170],[6060,4790],[5010,6510,4910],[5210],[5450,5170,5620,6130],[4080,4130,1980]]
const now=()=>Math.round((performance.now()-start)/100)/10
let start
async function read(scene){
  for(let i=0;i<counts[scene];i++){
    await on('story')
    await pace(lengths[scene][i]+310)
    if(i===0)await shot('testimony'+scene)
    await nav('next-line')
  }
}
async function capture(id,opts={}){
  const results=await play(c,{mode,practice,snapshots:shots&&(!process.env.PANELS||id.toString().startsWith('run'))?'duel'+id:'',...opts})
  assert.equal(results.end,'outro')
  console.log(now(),'fight',id,results)
}
async function report(i){
  await on('report')
  for(let retry=1;retry<=2&&await c.element('retry').count()&&!await c.element('reward').count();retry++){
    console.log(now(),'lost to',i,'retry',retry)
    await shot('loss'+i+'-'+retry)
    await nav('retry')
    await capture(i+'-retry'+retry)
    if(i===4||i==='night4'){
      await page.locator('body:is([data-page=report],[data-page=call])').waitFor()
      if(await view()==='call'){await nav('perform');await capture('retry-song')}
    }
    await on('report')
  }
  await pace(1900)
  await shot('result'+i)
  console.log(now(),'report',await page.locator('.report').innerText().then(x=>x.replaceAll('\n',' ')))
  assert.equal(await c.element('reward').count(),1)
  await nav('reward')
}
try {
  await c.ready()
  start=performance.now()
  console.log('Campaign',mode,engine.name(),paced?'with full lines':'fast menus',new Date().toISOString())
  if(practice){
    await nav('how');await pace(20500);await nav('back')
  }
  if(paced){await pace(720);await nav('prologue');await read(0)}
  else await nav('enter')
  if(practice){
    await on('live')
    if(engine===firefox)assert.equal(await page.locator('#world').getAttribute('data-renderer'),'canvas')
    if(mode==='mouse'){
      const fork=page.locator('.fork-button')
      await wait(690);await fork.click();await wait(338);await fork.click()
      await page.getByText('Jammed',{exact:true}).waitFor()
      await wait(4950);await nav('pause');await on('pause')
      await pace(3900);await nav('retry')
      console.log(now(),'after two early swings, a missed hammer and restart')
    }
  }
  for(let judge=0;judge<=5;judge++){
    if(judge!==0){
      await on('court')
      await pace(4400)
      await shot('case'+judge)
      await nav('duel')
    }
    await capture(judge)
    if(judge===4){
      await page.locator('body:is([data-page=report],[data-page=call])').waitFor()
      if(await view()==='call'){
        await pace(6000);await shot('rooftop')
        await nav('perform');await capture('song')
      }
    }
    await report(judge)
    if(judge===5)break
    await read(judge+1)
    if(judge===4){
      await on('end');await pace(4900)
      console.log(now(),'ending',await page.locator('.coda h2').textContent())
      await shot('ending')
      await nav('encore')
      await pace(3500);await shot('charter')
      await nav('oath-1')
      await pace(680);await nav('back')
      continue
    }
    await on('forge')
    await checkpoint('cast-'+judge)
    await pace(1800);await shot('casting'+judge)
    await nav('cast')
    await pace(2400)
    if(await c.element('cast').count())await nav('cast')
    if(judge===0||judge===2)await nav('voice-1')
    if(judge===1)await nav('slot-4')
    if(judge===2)await nav('slot-1')
    if(judge===3)await nav('slot-2')
    if(judge===1&&process.env.BOOK){
      await nav('scores');await nav('write-0')
      await wait(430);await shot('scorebook')
      await nav('back')
      await nav('slot-6');await nav('voice-1')
      await nav('scores');await nav('replace-0');await nav('cancel-0')
      await nav('read-0')
      assert.equal(await c.element('slot-4').getAttribute('aria-pressed'),'true')
      assert.equal(await c.element('voice-0').getAttribute('aria-pressed'),'true')
      await nav('listen')
      console.log(now(),'scorebook restored beat and engraving')
    }
    await pace(1300)
    if(paced){await nav('listen');await pace(4210);await nav('listen')}
    await shot('choir'+judge)
    console.log(now(),'tuned',await page.locator('.measure-desc').innerText().then(x=>x.replaceAll('\n',' ')))
    await nav('court')
    if(judge===1){
      await page.reload();await on('title')
      await nav('enter');await on('court')
      assert.equal(await page.locator('.case.active b').innerText(),'The Assayer')
      console.log(now(),'campaign recovered')
    }
  }
  await pace(1450)
  assert.ok(await page.locator('.oath').last().isEnabled())
  await nav('oath-3');await nav('back')
  await on('court')
  assert.equal(await page.locator('.page-head h2').innerText(),'Night Court')
  await shot('night')
  await checkpoint('night')
  console.log(now(),'encore, Refrain and Night Court unlocked')
  if(process.env.NIGHT||festival){
    for(let id=0;id<6;id++){
      await nav('pick-'+id);await nav('duel')
      await capture('night'+id)
      if(id===4){
        await page.locator('body:is([data-page=report],[data-page=call])').waitFor()
        if(await view()==='call'){await nav('perform');await capture('night-song')}
      }
      await report('night'+id)
      const unlock=[0,2,5].indexOf(id)+1
      if(unlock){
        await c.element('fork-'+unlock).waitFor()
        await shot('tuning'+unlock)
        await nav('fork-'+unlock)
        assert.equal(await c.element('fork-'+unlock).getAttribute('aria-pressed'),'true')
        await nav('back')
      }
    }
    console.log(now(),'night docket complete')
    if(festival){
      await on('court')
      await checkpoint('festival')
      await pace(1940);await shot('celebration')
      // Spend the metal earned from rematches. A player can also take the
      // whole route without tempering, as exercised by the WebAssembly tests.
      await nav('forge');await on('forge')
      for(let id=0;id<4;id++){
        await nav('bell-'+id)
        if(await c.element('cast').count())await nav('cast')
      }
      await nav('bell-0')
      for(let i=0;i<2;i++)await nav('cast')
      await nav('inlay')
      assert.equal(await c.element('inlay').getAttribute('aria-pressed'),'true')
      await nav('tunings')
      await nav('fork-2');await nav('back')
      assert.match(await c.element('tunings').textContent(),/Respite/)
      await nav('tunings');await nav('fork-3');await nav('back')
      assert.match(await c.element('tunings').textContent(),/Thunder/)
      await checkpoint('lead')
      await pace(2100);await shot('late-forge')
      await nav('court');await nav('appeal');await on('appeal')
      await nav('forge')
      await on('forge')
      assert.match(await page.locator('.opening-title').textContent(),/The Last Appeal/)
      await nav('court');await on('appeal');await nav('replay')
      await pace(6950);await shot('invitation')
      console.log(now(),'Last Appeal begins')
      await nav('procession')
      for(let round=1;round<=6;round++){
        await capture('run'+round)
        if(round===6){
          await page.locator('body:is([data-page=report],[data-page=call])').waitFor()
          if(await view()==='call'){await nav('perform');await capture('festival-song')}
        }
        await on('report')
        await checkpoint('vote-'+round)
        if(round===3){
          await page.reload();await on('title')
          await nav('enter');await on('report')
          console.log(now(),'festival intermission recovered')
        }
        await pace(2700);await shot('offer'+round)
        console.log(now(),'after effigy',round,await page.locator('.recap').innerText().then(x=>x.replaceAll('\n',' ')))
        if(round<6){
          const vote=[3,1,2,3,2][round-1]
          assert.equal(await c.element('vote-2').count(),1)
          await nav(await c.element('vote-'+vote).count()?'vote-'+vote:'vote-2')
        }
      }
      await nav('reward');await read(6)
      await on('court');await shot('completed')
      await checkpoint('afterwards')
      await nav('appeal');await on('appeal')
      assert.match(await page.locator('.festival-intro .recap').innerText(),/Clears\s+1/)
      await nav('back')
      console.log(now(),'festival complete and epilogue played')
    }
  }
  check()
  console.log('Campaign passed.')
}catch(e){
  console.error('screen',await view(),await page.locator('body').innerText().catch(()=>''),c.issues)
  await shot('err')
  throw e
}finally{await browser.close();server.close()}
