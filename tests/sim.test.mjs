import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { simulation, Phase } from '../src/sim.js'
const bytes = await readFile(new URL('../site/play/game.wasm',import.meta.url))

function perform(g, tap = false, jitter = 0) {
  const s = g.state
  for (let n=0; n<200; n++) {
    if (s.phase === Phase.CALL) { assert.equal(g.song(),1); continue }
    if (![Phase.DUEL,Phase.SONG].includes(s.phase)) return
    const lane = s.cue % 10, type = Math.floor(s.cue / 10), due = s.next
    g.tick(Math.max(s.at, due-400))
    g.input(lane)
    if (type===2) {
      g.tick(due+55)
      continue
    }
    g.tick(due + (n%2 ? -jitter : jitter))
    g.input(3)
    if (s.charging && (!tap || type===4)) g.tick(s.goal + jitter)
    g.input(4)
  }
  assert.fail('never reached a result')
}

for (const [label,tap,jitter] of [['on tempo',false,0],['with early and late taps',true,130]]) {
  test('a new save through the general strike and encore '+label, async () => {
    const g = await simulation(bytes), s = g.state
    const results = []
    for (let i=0; i<6; i++) {
      assert.equal(g.start(i),1)
      perform(g,tap,jitter)
      assert.equal(s.phase,Phase.WON)
      assert.equal(s.cleared,i+1)
      assert.equal(s.wounds,0)
      if (!tap) assert.equal(s.grade,3)
      assert.ok(s.manual>=1)
      if (i>0) assert.ok(s.forge_damage>0)
      if (i===4) assert.equal(s.passage,8)
      results.push([i,s.manual,s.at,s.forge_damage,s.award,s.grade])
      g.bench()
      if (i<4) assert.equal(g.cast(i),1)
      const campaign = g.serialize()
      g.init()
      assert.equal(s.cleared,0)
      assert.ok(g.restore(campaign))
      assert.equal(s.cleared,i+1)
    }
    console.log('judge, catches (incl. song), final scene ms, choir damage, metal, rank',results)
    g.close()
  })
}

test('no input, loss, recovery, retry and optional safety', async () => {
  const g=await simulation(bytes), s=g.state
  assert.equal(g.start(0),1)
  g.tick(180000)
  assert.equal(s.phase,Phase.LOST)
  assert.ok(g.restore(g.serialize()))
  assert.equal(s.phase,Phase.LOST)
  assert.equal(g.start(0),1)
  g.options(2,1,1)
  g.tick(180000)
  assert.equal(s.phase,Phase.DUEL)
  assert.equal(s.health,1)
  assert.equal(s.armor,s.max_armor)
  perform(g)
  assert.equal(s.phase,Phase.WON)
})

test('corrupt saves do not create a live invalid fight', async () => {
  const g=await simulation(bytes)
  assert.ok(!g.restore(null))
  assert.ok(!g.restore([9]))
  let snapshot=g.serialize()
  snapshot.fill(-10,1)
  g.restore(snapshot)
  assert.equal(g.state.phase,0)
  assert.equal(g.count(),0)
  assert.equal(g.state.cleared,0)
})

test('armor and voice layout match the released binary', async () => {
  const g=await simulation(bytes)
  assert.deepEqual([...g.state.slots],[1,5,2,7])
  const keys=WebAssembly.Module.imports(new WebAssembly.Module(bytes))
  assert.deepEqual(keys,[])
  assert.equal(g.script(0,0),811)
  assert.equal(g.refrain(2),50)
  assert.equal(g.window(),230)
  for(let i=0;i<6;i++){
    for(let j=0;j<100;j++){
      const code=g.script(i,j)
      assert.ok(code%10<=2 && code%100>=10 && code%100<=42)
      if(Math.floor(code%100/10)===4) assert.ok(code>=600)
    }
  }
})

test('free casts alone carry a new file through 18 duels, three songs and five votes', async () => {
  const g=await simulation(bytes), s=g.state
  const reload=()=>{
    const save=g.serialize()
    g.init()
    assert.ok(g.restore(save))
  }
  assert.equal(g.festival(),0)
  assert.equal(g.tune(1),0)
  let total=0
  for (let i=0;i<6;i++){
    assert.equal(g.start(i),1)
    perform(g)
    assert.equal(s.phase,Phase.WON)
    assert.equal(s.grade,3)
    total+=s.award
    g.bench()
    if(i<4)assert.equal(g.cast(i),1)
    assert.equal(s.metal,total)
    if(i===4){
      assert.equal(g.charter(3),0)
      assert.equal(g.charter(2),1)
      assert.equal(g.charter(1),1)
    }
  }
  assert.equal(g.charter(3),1)
  assert.equal(g.night(1),1)
  assert.equal(g.mask(1),g.mask(5))
  assert.equal(g.mask(2),g.mask(6))
  assert.deepEqual([...s.levels],[1,1,1,1])
  for(let i=0;i<6;i++){
    assert.equal(g.festival(),0)
    assert.equal(g.start(i),1)
    const first=g.forecast(0)
    assert.equal(first%100,s.cue)
    assert.equal(g.opener(i,1),Math.floor(first%100/10))
    assert.ok(s.period<g.tempo(i))
    perform(g)
    assert.equal(s.phase,Phase.WON)
    assert.equal(s.seals[i],3)
    assert.equal(g.districts(),i+1)
    assert.equal(s.new_tuning,[1,0,2,0,0,3][i])
    if(i===4)assert.equal(s.passage,8)
    total+=s.award
    g.bench()
    assert.equal(g.tune(3),i===5?1:0)
    assert.equal(g.tune(2),i>=2?1:0)
    assert.equal(g.tune(1),1)
    reload()
    assert.equal(s.metal,total)
    assert.equal(g.needed(),2)
  }
  assert.equal(g.tune(3),1)
  assert.equal(g.bonus(3),24)
  const ranks=[...s.records]
  assert.equal(g.festival(),1)
  let score=0,got=0,peals=0
  for(let n=1;n<=6;n++){
    assert.equal(s.festival,n)
    assert.equal(s.judge,[0,1,2,3,5,4][n-1])
    assert.equal(s.judge,g.procession(n))
    assert.equal(s.health,[7,6,7,7,6,6][n-1])
    assert.equal(g.vote(1),0)
    const armor=s.armor
    g.tick(505)
    reload()
    assert.equal(s.at,505)
    assert.equal(s.phase,Phase.DUEL)
    assert.equal(s.armor,armor)
    assert.equal(s.run_score,score)
    perform(g)
    assert.equal(s.phase,Phase.WON)
    assert.equal(s.wounds,0)
    score+=s.score;got+=s.award;peals+=s.peals
    assert.equal(s.run_score,score)
    assert.equal(s.run_earned,got)
    assert.equal(s.run_peals,peals)
    assert.equal(s.metal,total+got)
    assert.equal(s.run_best,n)
    assert.equal(s.run_record,score)
    assert.equal(s.run_wins,n===6?1:0)
    assert.deepEqual([...s.records],ranks)
    reload()
    assert.equal(s.phase,Phase.WON)
    assert.equal(s.festival,n)
    if(n===6)break
    const vote=[3,1,2,3,2][n-1]
    assert.equal(g.vote(vote),1)
    if(vote===2)assert.equal(s.unison,g.needed())
    assert.equal(g.vote(vote),0)
  }
  assert.equal(s.passage,8)
  assert.equal(g.vote(1),0)
  g.bench()
  assert.equal(g.festival(),1)
  assert.equal(s.run_score,0)
  assert.equal(s.run_best,6)
  assert.equal(s.run_record,score)
  assert.equal(s.run_wins,1)
  console.log('Last Appeal with no tempering, score, peals, net metal',score,peals,got)
  g.close()
})

test('holding the correct lane and mashing every 80 ms jams the fork on every day fight', async()=>{
  const g=await simulation(bytes),s=g.state
  for(let i=0;i<6;i++){
    assert.equal(g.start(i),1)
    for(let t=80;t<180000&&s.phase===Phase.DUEL;t+=80){
      g.tick(t)
      g.input(s.cue%10)
      g.input(3)
      g.input(4)
    }
    // A short pickup can sometimes slip through. The next long windup jams.
    assert.ok(s.armor>s.max_armor/2)
    assert.equal(s.phase,Phase.LOST)
    assert.equal(g.start(i),1)
    perform(g)
    assert.equal(s.phase,Phase.WON)
    g.bench()
    if(i<4)assert.equal(g.cast(i),1)
  }
  g.close()
})
