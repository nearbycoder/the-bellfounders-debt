import * as T from 'three'
import { joint, block, drum, ball, box, hoop, forge, rod, pipe, gem, shieldBell, finish, vec, PI, TAU, clamp, smooth, ease, bend, aim } from './smith.js'
import { alloy, cloth, gold, brass, edge, dark, black, ox, teal, ivory, red, cold, green } from './metal.js'
import {position, playerAngle} from './arena.js'

const leather=cloth(0x56271c), wool=cloth(0xd8b38b), umber=cloth(0x956042), boots=cloth(0x352120)
const skirt=cloth(0x49423b), hair=cloth(0x211719), skin=cloth(0xb56e48), scarlet=cloth(0xee3211)

function headAndShawl(torso){
  const neck=joint(torso,[0,.46,.024])
  drum(neck,skin,[0,.09,.018],.092,.091,.181,9)
  forge(neck,skin,[0,.09,.02],[
    [.021,.082,.083,.037],[.103,.143,.136,.043],[.226,.151,.152,.026],[.326,.132,.109,.023],[.391,.088,.059]
  ],10)
  ball(neck,hair,[0,.337,-.026],[.185,.202,.189],[.21,.09,-.041])
  ball(neck,hair,[.063,.454,-.158],[.141,.125,.129],undefined,10)
  hoop(neck,brass,[.048,.4,-.14],.121,.014,[.732,.206,.12],14)
  for(let i=-2;i<=2;i++) {
    const x=i*.061
    pipe(neck,i%2?hair:cloth(0x291c18),[[x*.37,.463,-.16],[x,.354,-.188+.013*Math.abs(i)],[x*.801,.233,-.139],[x*.2,.198,-.097]],.028,6,5)
  }
  for(const k of [-1,1]){
    ball(neck,skin,[k*.148,.244,.031],[.039,.054,.041])
    gem(neck,gold,[k*.175,.202,.024],.021,1.41)
    ball(neck,hair,[k*.14,.379,.072],[.051,.093,.097],[.625,0,0])
    pipe(neck,hair,[[k*.15,.45,.078],[k*.165,.318,.116],[k*.165,.265,.141]],.019,6,4)
  }
  gem(neck,skin,[0,.243,.204],.033,1.28)
  const collar=block(torso,[0,.431,0])
  forge(collar,red,[0,0,0],[[-.123,.356,.19],[-.045,.37,.214],[.106,.24,.206],[.139,.147,.143]],12,[-.13,0,-.138])
  for(let i=0;i<3;i++) {
    const band=hoop(collar,i===1?red:scarlet,[0,.068*i-.024,0],.212-i*.017,.05,[PI/2-.129,0,i*.133],16)
    band.scale.set(1.417-i*.14,1.07,1)
  }
  ball(collar,scarlet,[.137,.039,-.217],[.112,.091,.08])
  gem(collar,gold,[-.211,.015,-.183],.047,1.31)
  return neck
}

// Three strips share a fixed shoulder pin. A travelling bend follows the
// step down their length. Integrating tangents keeps each hem inextensible.
function shawl(parent,mat,length,width,z,seed) {
  const n=18,m=6,points=[],indices=[],colors=[],surface=[]
  for(let i=0;i<=n;i++){
    for(let j=0;j<m;j++){
      points.push(0,0,0)
      const thread=j===m-1||j===0
      colors.push(...(thread?(seed===0?[.99,.273,.048]:[.587,.04,.023]):j===2?[.75,.055,.023]:[.929,.108,.036]))
      surface.push(0,0)
      if(i>0&&j>0){const a=i*m+j;indices.push(a-m-1,a-1,a,a,a-m,a-m-1)}
    }
  }
  const geom=new T.BufferGeometry()
  const attr=(name,arr,d=3)=>geom.setAttribute(name,new T.Float32BufferAttribute(arr,d))
  attr('position',points);attr('grain',points);attr('tint',colors);attr('surface',surface,2)
  geom.setIndex(indices)
  const flap=new T.Mesh(geom,mat)
  flap.frustumCulled=false
  parent.add(flap)
  flap.position.set(.125,.493,-.202+z)
  return ({time:t,reduced,step,guard,fire,hurt})=>{
    let x=0,y=0,z=0
    const pos=geom.attributes.position
    for(let i=0;i<=n;i++){
      const u=i/n, a=Math.sin(u*9.3-t*4.7+seed), b=Math.cos(u*7.967-t*3.2+seed)
      const wave=reduced?.13:1
      const pitch=-.237-.185*Math.sin(PI*u)+.071*seed+wave*(a*.325+step*.56+guard*.21+fire*.49-hurt*.26)
      const yaw=-.28+seed*.047+wave*(.23*b-.17*step)
      if(i>0){
        x+=Math.cos(yaw)*Math.cos(pitch)*length/n
        y+=Math.sin(pitch)*length/n
        z+=Math.sin(yaw)*Math.cos(pitch)*length/n
      }
      for(let j=0;j<m;j++){
        const f=j/(m-1)-.5, v=f*width*(.37+.63*Math.sin(PI*u*.78))
        const fray=smooth(u,.82,1)*(.032*(j%2)+.051*Math.sin(j*17+seed))
        pos.setXYZ(i*m+j,x-.4*v+fray,y+v*.879+.03*wave*a*f,z+v*.49+.029*Math.cos(j*3.12+u*4))
      }
    }
    pos.needsUpdate=true
    geom.computeVertexNormals()
  }
}

function makeFork(parent){
  const grip=joint(parent)
  drum(grip,brass,[0,.125,0],.038,.03,.839,9)
  drum(grip,leather,[0,0,0],.041,.041,.346,9)
  for(const y of [-.28,-.154,.145,.39]) hoop(grip,edge,[0,y,0],.047,.013,undefined,12)
  gem(grip,gold,[0,-.317,0],.057,1.61)
  pipe(grip,gold,[[-.169,.668,0],[-.15,.53,0],[0,.454,0],[.15,.53,0],[.169,.668,0]],.049,12,7)
  for(const k of [-1,1]){
    box(grip,gold,[k*.17,.91,0],.084,.571,.075,undefined,.012)
    box(grip,edge,[k*.172,1.138,-.039],.057,.116,.011)
    box(grip,edge,[k*.16,.899,-.042],.019,.481,.006)
    gem(grip,cold,[k*.17,1.036,-.042],.032,1.5)
  }
  return grip
}

function leg(root,side){
  const upper=joint(root), lower=joint(root), foot=joint(root)
  forge(upper,skirt,[0,0,0],[[0,.105,.126],[.17,.138,.127],[.365,.101,.098]],8)
  ball(lower,leather,[0,.015,0],[.096,.101,.108],undefined,8)
  drum(lower,boots,[0,.174,0],.067,.099,.353,8)
  drum(lower,umber,[0,.053,0],.113,.103,.072,8)
  drum(lower,leather,[0,.289,0],.081,.084,.066,8)
  box(foot,boots,[0,.062,.043],.17,.163,.341,[.131,0,0],.051)
  box(foot,black,[0,.018,.044],.185,.042,.363,undefined,.022)
  box(foot,brass,[0,.074,.179],.168,.079,.093,undefined,.032)
  foot.rotation.y=side*.28
  return {upper,lower,foot}
}
function arm(root){
  const upper=joint(root), lower=joint(root)
  ball(upper,skirt,[0,.061,0],[.124,.134,.124])
  drum(upper,wool,[0,.174,0],.113,.104,.247,8)
  drum(upper,umber,[0,.199,0],.116,.117,.042,8)
  ball(lower,skin,[0,0,0],[.079,.081,.081])
  drum(lower,skin,[0,.142,0],.058,.081,.289,9)
  drum(lower,leather,[0,.189,0],.068,.086,.135,9)
  drum(lower,brass,[0,.133,0],.09,.09,.031,9)
  drum(lower,brass,[0,.251,0],.076,.076,.027,9)
  ball(lower,leather,[0,.313,0],[.074,.092,.079])
  return {upper,lower}
}
export function founder(mat) {
  const root=joint(),torso=joint(root)
  const head=headAndShawl(torso)
  forge(torso,wool,[0,0,0],[[-.183,.268,.2],[.083,.188,.13],[.271,.202,.17],[.402,.258,.144],[.526,.115,.108]],12)
  forge(torso,leather,[0,0,-.006],[[-.36,.337,.236],[-.186,.302,.221],[.082,.211,.157],[.18,.217,.168]],12)
  forge(torso,skirt,[0,-.169,-.128],[[-.234,.373,.237,-.102],[.184,.226,.136],[.251,.209,.123]],9)
  for(const k of [-1,1]){
    box(torso,leather,[k*.121,.322,-.144],.068,.371,.037,[0,0,-k*.206])
    box(torso,brass,[k*.124,.301,-.175],.074,.068,.018,[0,0,-k*.17])
    box(torso,ox,[k*.221,.028,-.048],.101,.21,.177,[.121,.081,k*.166],.032)
  }
  const belt=drum(torso,boots,[0,.091,0],.229,.245,.121,12)
  belt.scale.z=.783
  box(torso,gold,[0,.081,-.194],.105,.08,.026)
  const fork=makeFork(root)
  const legs=[leg(root,-1),leg(root,1)]
  const arms=[arm(root),arm(root)]
  const bells=[teal,alloy(0xb25638),gold,ivory].map((c,i)=>{
    const b=joint(root)
    const item=shieldBell(b,[0,0,0],i,c)
    item.scale.setScalar(.499)
    return b
  })
  finish(root,mat)
  const capes=[shawl(torso,mat,1.716,.564,-.053,0),shawl(torso,mat,1.294,.36,-.025,1),shawl(torso,mat,1.469,.335,-.047,2.781)]
  const tip=vec()
  function pose(f){
    const {time:t,heroLane:l,step,guard,fire,hurt,down,levels,peal,tension,reduced}=f
    const place=position(l)
    root.position.copy(place)
    root.rotation.y=playerAngle+PI+.084+.125*fire-.104*step
    root.scale.setScalar(1.08)
    const idle=Math.sin(t*3.07)*(reduced?.079:1)
    const y=.747+.017*idle-.085*guard+.108*fire+.061*step-.117*hurt-.363*down
    torso.position.set(.07*guard-.053*fire,y,-.097*guard+.08*fire-.244*hurt)
    torso.rotation.set(.118+.072*guard+.21*fire-.31*hurt+.032*idle+.716*down,
      -.153+.379*guard-.441*fire+.149*step,-.038-.112*guard+.211*step)
    head.rotation.set(-.315-.071*guard+.036*idle-.151*fire+.48*down,.268+.052*idle,.032*idle)
    const hand=vec(-.426-.11*step+.194*guard-.077*hurt,
      1.003+.047*idle+.349*guard+.208*fire-.18*hurt-.37*down,
      .015+.186*guard+.589*fire-.132*hurt)
    fork.position.copy(hand)
    fork.rotation.set(.19+.13*idle+.224*guard+.857*fire-.621*hurt+.729*down,
      .544+.158*guard,.42+.064*idle-.54*guard-.16*fire-.729*hurt)
    root.updateMatrixWorld(true)
    tip.set(0,1.153,0).applyMatrix4(fork.matrixWorld)
    for(let i=0;i<2;i++){
      const k=i?1:-1
      const foot=vec(k*(.232+.069*guard),.104+(i?.176:.054)*step,
        -.036-k*.166-.097*k*guard+k*step*.173)
      const hip=vec(.138*k,y,.014-.121*hurt)
      const knee=bend(hip,foot,vec(k*.448,.477,.39),.357,.36)
      const leg=legs[i]
      aim(leg.upper,hip,knee,.365)
      aim(leg.lower,knee,foot,.367)
      leg.foot.position.copy(foot);leg.foot.position.y-=.104
      const shoulder=vec(k*.235,.418,0).applyEuler(torso.rotation).add(torso.position)
      const wrist=i?vec(.529+.138*fire-.449*guard,.92+.173*guard+.06*idle-.247*down,.219-.381*fire+.163*guard):hand
      const elbow=bend(shoulder,wrist,vec(k*.59,.701,-.297),.311,.321)
      aim(arms[i].upper,shoulder,elbow,.31)
      aim(arms[i].lower,elbow,wrist,.313)
    }
    for(let i=0;i<4;i++){
      const b=bells[i], v=peal[i]||0
      b.visible=levels[i]>0
      const a=2.007+.79*i+.073*idle
      b.position.set(Math.sin(a)*(.846+.18*v),.575+.117*Math.sin(t*2.74+i)+.229*v+.36*guard,
        Math.cos(a)*.77-.347)
      b.rotation.set(.172+.46*v,.13*Math.sin(t*1.45),.223*Math.sin(t*2.4+i)+v*.67)
      b.scale.setScalar(.91+(levels[i]||0)*.047+v*.211)
    }
    for(const update of capes) update(f)
    mat.uniforms.bruise.value=hurt*.824+tension*.101
  }
  return {root,pose,tip,bells}
}
