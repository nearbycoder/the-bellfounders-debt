// Only bundled for "npm run bake", never imported by the published game.
import * as T from 'three'
import { buildScene } from '../src/stage/scene.js'
import { shieldBell, joint, finish, box, gem, dial, rod, PI } from '../src/stage/smith.js'
import { metal, alloy, green, gold, brass, ivory, teal, edge, cold } from '../src/stage/metal.js'
import { rigCamera } from '../src/stage/camera.js'
import { sweep,swing } from '../src/stage/poses.js'
import { position } from '../src/stage/arena.js'

const canvas=document.createElement('canvas')
const gl=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
const model=buildScene()
const {cam}=rigCamera()
const bellCam=new T.PerspectiveCamera(32,1,.05,10)
bellCam.position.set(.29,.24,1.891)
bellCam.lookAt(0,.04,0)
const bells=new T.Scene()
const paints=metal()
const choir=[teal,alloy(0xb25638),gold,ivory].map((color,i)=>{
  const root=joint()
  const bell=shieldBell(root,[0,0,0],i,color)
  bell.rotation.z=(i%2?1:-1)*.123
  dial(bell,[0,.01,.285],.106,[.131,0,0],gold)
  gem(bell,cold,[0,.014,.302],.038,1.31)
  for(const k of [-1,1]) {
    if(i===1)rod(bell,brass,[.15*k,.263,.054],[.39*k,.46,0],.055,.004)
    if(i===2)box(bell,edge,[.23*k,.05,.146],.039,.29,.057,[.016,0,k*.179])
    if(i===3)for(let j=0;j<3;j++)rod(bell,ivory,[.188*k,.097,0],[(.464-.045*j)*k,.361-.09*j,.091],.063,.003)
  }
  finish(root,paints.hero)
  bells.add(root);return root
})
const base={time:6,judge:0,phase:-3,lane:1,heroLane:1,step:0,guard:0,fire:0,hurt:0,
  hit:0,defeat:0,intro:0,down:0,tension:0,side:1,gesture:1,levels:[0,0,0,0],peal:[],
  redline:0,slam:0,flash:0,target:0,show:0,cueColor:'#ffb650',beat:0}
window.sheets=(id)=>{
  const result={}
  if(id==='stage') {
    result.floor={heroLane:99}
    for(let i=0;i<4;i++)result['bell'+i]={bell:i}
    for(const [kind,n] of Object.entries({wait:12,hurt:4,step:4,guard:4,fire:5,down:4})){
      for(let i=0;i<n;i++){
        const index=i+(kind==='down'?1:0)
        result[kind+index]=kind==='wait'?{time:i*.17}:{[kind]:(i+.75)/n,time:i*.07+2}
      }
    }
    return result
  }
  for(let i=0;i<4;i++) result['idle'+i]={time:5.65+i*.46}
  for(let i=0;i<3;i++) result['hit'+i]={hit:.27+i*.33}
  for(let i=0;i<7;i++) result['end'+i]={defeat:i/6}
  for(const type of id===2||id===5?['hammer','twin']:['hammer']){
    swing.forEach((phase,i)=>{
      for(const lane of i<5?[1]:[0,1,2])result[type+lane+'-'+i]={phase,lane,side:type==='twin'?-1:1}
    })
  }
  if(id!==0)sweep.forEach((phase,i)=>{
    for(const lane of i===0?[1]:[0,1,2]) result['sweep'+lane+'-'+i]={phase,lane,gesture:2}
  })
  return result
}
const point=v=>v.toArray().map(x=>+x.toFixed(3))
window.bake=(id,key,data)=>{
  const f={...base,judge:id==='stage'?0:id,...data}
  let coords=[]
  if(data.bell!=null){
    gl.setSize(320,320,false)
    choir.forEach((b,i)=>b.visible=data.bell===i)
    gl.render(bells,bellCam)
  }else{
    const floor=key==='floor',hero=id==='stage'&&!floor
    // Preserve detail on slow, readable poses. Fast motion needs less
    // texture memory. Widths are divisible by eight for the 16:10 camera.
    const moving=data.phase>-.54&&data.phase<.62
    const fast=data.gesture===2||moving
    const w=floor||hero?1440:fast?[1008,816,752,816,816,752][id]:[1104,976,912,976,976,888][id]
    gl.setSize(w,w/1.6,false)
    model.pose(f)
    const {stage,player,opponent}=model
    player.root.visible=hero
    opponent.root.visible=!hero&&!floor
    model.floor.root.visible=!hero
    model.floor.root.traverse(m=>{if(m.material){m.material.colorWrite=floor;m.renderOrder=-2}})
    gl.render(stage,cam)
    coords=hero?[point(player.tip)]:[point(opponent.eye),point(opponent.impact)]
  }
  return {png:canvas.toDataURL().split(',')[1],coords,w:canvas.width}
}
