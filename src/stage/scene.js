import * as T from 'three'
import { arena,position } from './arena.js'
import { metal } from './metal.js'
import { founder } from './founder.js'
import { creditor } from './creditor.js'
import { dispose, vec } from './smith.js'

export function buildScene(){
  const materials=metal()
  const {vars:v}=materials
  const stage=new T.Scene()
  const floor=arena(materials.floor),player=founder(materials.hero)
  stage.add(floor.root,player.root)
  let opponent, id=-1
  function select(judge){
    if(id===judge) return
    if(opponent) dispose(opponent.root)
    id=judge
    opponent=creditor(judge,materials.foe)
    stage.add(opponent.root)
  }
  function pose(f){
    select(f.judge)
    opponent.pose(f)
    player.pose(f)
    floor.animate(f.time)
    const p=position(f.heroLane)
    v.time.value=f.time
    v.contact.value.set(p.x,p.z,-4.33,.14)
    v.lane.value.set(f.heroLane,f.target,f.show,f.type===2?f.show:0)
    v.beat.value=f.beat*(f.reduced?.2:1)
    v.flare.value=Math.max(f.slam,f.fire*.5,f.flash*.64,f.tension*.5)*(f.reduced?.25:1)
    v.flash.value=f.flash>0||f.tension>0?1:0
    v.redline.value=f.redline
    v.spark.value.copy(player.tip)
    v.cueColor.value.set(...new T.Color(f.cueColor).convertLinearToSRGB().toArray())
  }
  function release(){
    dispose(stage)
    materials.dispose()
  }
  return {stage,pose,floor,player,select,release, get opponent(){return opponent}}
}

export function webGL(canvas,camera,context){
  const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',context,canvas})
  const model=buildScene()
  const cam=camera.cam
  function draw(f){
    model.pose(f)
    renderer.render(model.stage,cam)
    return {
      eyes:model.opponent.eye,
      hammer:model.opponent.impact,
      fork:model.player.tip,
      bells:model.player.bells.map(b=>b.getWorldPosition(vec()))
    }
  }
  function resize(w,h,scale){
    renderer.setSize(Math.round(w*scale),Math.round(h*scale),false)
  }
  function destroy(){
    model.release()
    renderer.dispose()
  }
  return {draw,resize,destroy,ready:async judge=>{model.select(judge);renderer.compile(model.stage,cam)}}
}
