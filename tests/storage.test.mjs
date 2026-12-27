import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {simulation} from '../src/sim.js'
import {journal,preferences,key} from '../src/storage.js'
import {fields} from '../src/layout.js'

const bytes=await readFile(new URL('../site/play/game.wasm',import.meta.url))
function memory(initial=null){
  let raw=initial
  return {getItem:k=>{assert.equal(k,key);return raw},setItem:(k,v)=>{assert.equal(k,key);raw=v}}
}
test('only recognized preferences survive an old or damaged save',()=>{
  const p=preferences({quality:'unknown',grace:5,follow:0,volume:130,speed:44,latency:-27,voices:1,mute:true,admin:true},true)
  assert.equal(p.quality,'auto')
  assert.equal(p.grace,1)
  assert.equal(p.follow,false)
  assert.equal(p.volume,100)
  assert.equal(p.speed,60)
  assert.equal(p.latency,-25)
  assert.equal(p.voices,0)
  assert.equal(p.reduced,true)
  assert.equal(p.mute,true)
  assert.equal(p.admin,undefined)
})
test('late saves on blur or pagehide cannot roll back another tab', async()=>{
  const storage=memory()
  let at=1700000000000
  const g1=await simulation(bytes),g2=await simulation(bytes)
  const open=g=>journal(g,false,()=>storage,()=>at)
  const a=open(g1)
  assert.ok(g1.start(0))
  g1.tick(2250)
  a.save()
  at+=2500
  const b=open(g2)
  assert.ok(a.current(),'opening a title screen should not interrupt a fight')
  assert.equal(g2.state.at,2250)
  g2.tick(2500)
  g2.input(3)
  assert.equal(g2.state.charging,1)
  assert.ok(b.save())
  const fresh=storage.getItem(key)
  assert.equal(a.save(),false)
  assert.ok(a.stale)
  assert.equal(storage.getItem(key),fresh)
  assert.ok(open(g1).valid)
  assert.equal(g1.state.charging,1)
})
test('away income is capped and resumes at a fractional beat in an older v1 file',async()=>{
  const g=await simulation(bytes)
  const values=g.serialize().slice(0,fields.festival)
  values[fields.cleared]=1
  values[fields.levels[0]]=1
  values[fields.heat]=29500
  const storage=memory(JSON.stringify({v:1,stamp:10000000,values}))
  let at=10000000+3600000
  const a=journal(g,false,()=>storage,()=>at)
  assert.equal(a.away,48)
  assert.equal(g.state.metal,48)
  at+=499
  assert.equal(a.earn(),0)
  at++
  assert.equal(a.earn(),1)
  assert.ok(a.save())
  assert.equal(journal(g,false,()=>storage,()=>at).away,0)
  assert.equal(g.state.metal,49)
  assert.equal(g.state.festival,0)
})
test('quota failure, denial and malformed records all leave a playable game',async()=>{
  for(const storage of [memory('{!'),memory(JSON.stringify({v:1,values:[1]})),
    {getItem(){throw Error('denied')}},{getItem:()=>null,setItem(){throw Error('full')}}]){
    const g=await simulation(bytes)
    const a=journal(g,false,()=>storage)
    assert.equal(a.valid,false)
    assert.equal(a.stale,false)
    assert.ok(g.start(0))
    g.tick(2500)
    g.input(3)
    assert.equal(g.state.manual,1)
    if(!a.available)assert.equal(a.save(),false)
    else assert.ok(a.save())
  }
})
