import { joint, block, drum, box, ball, forge, hoop, rod, slab, gem, around, dial, pipe, PI } from './smith.js'
import { gold, brass, dark, iron, ox, edge, ember, black } from './metal.js'

export function makeArm(root,side,judge,{armor,shell,trim,glow}){
  const upper=joint(root)
  const lower=joint(root)
  // Modelled upright. The solver aligns these with moving joints each frame.
  const len=2.26
  ball(upper,dark,[0,.02,0],[.613,.615,.631])
  drum(upper,armor,[0,len*.51,0],.36,.478,len*.99,11)
  for(let j=0;j<4;j++){
    drum(upper,j===3?trim:shell,[0,.55+.302*j,0],.501-.03*j,.548-.03*j,.261,12)
    hoop(upper,brass,[0,.44+.302*j,0],.535-.03*j,.034,undefined,14)
  }
  ball(lower,dark,[0,0,0],[.476,.478,.482])
  for(let i=0;i<3;i++) hoop(lower,i===1?trim:brass,[0,.105*i,0],.461,.035,undefined,14)
  forge(lower,shell,[0,0,0],[[.193,.486,.496],[.321,.625,.611],[.642,.626,.626],[1.678,.478,.451],[2.125,.414,.401]],14)
  around(lower,10,.58,.66,(o,i)=>{
    rod(o,i%2?brass:trim,[0,-.198,.037],[0,1.079,-.136],.025,.016,6)
    gem(o,trim,[0,-.156,.053],.063,1.17)
  })
  for(const [y,r] of [[.297,.614],[.656,.623],[1.587,.483],[1.91,.471]]){
    hoop(lower,trim,[0,y,0],r,.042,undefined,22)
  }
  drum(lower,armor,[0,1.891,0],.514,.566,.421,14)
  hoop(lower,glow,[0,1.813,0],.56,.022,undefined,18)
  hoop(lower,brass,[0,1.678,0],.564,.042,undefined,18)
  hoop(lower,trim,[0,2.067,0],.529,.048,undefined,18)
  const hand=joint(root), clutch=block(hand)
  clutch.scale.x=side
  box(clutch,armor,[.04,0,-.089],.922,1.055,.685,[.05,0,-.054],.181)
  for(let j=0;j<4;j++){
    const angle=(j-1.5)*.071,y=(j-1.5)*.248
    const digit=block(clutch,[.044,y,.304],[angle,.03,angle])
    box(digit,shell,[.123,0,0],.664,.239,.367,[0,.102,0],.059)
    box(digit,brass,[-.128,0,.094],.104,.219,.23,[0,-.03,0],.021)
    box(digit,shell,[-.283,0,-.033],.313,.205,.311,[0,-.734,0],.049)
    gem(digit,trim,[.326,0,.168],.062)
  }
  box(clutch,shell,[-.34,.33,.221],.282,.536,.439,[.089,-.33,-.669],.088)
  box(clutch,trim,[-.174,.36,.476],.302,.213,.236,[.089,0,-.424],.065)
  // Resting left gauntlet is open against the court rim.
  const open=joint(root)
  const palm=block(open)
  palm.scale.x=side
  box(palm,armor,[0,.138,-.131],1.058,.515,.962,[.2,0,0],.143)
  box(palm,shell,[0,.354,-.128],.937,.202,.81,[.19,0,.021],.087)
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.278,h=1-Math.abs(i-1.4)*.103
    const finger=block(palm,[x,.178,.241],[0,x*.32,0])
    finger.scale.z=h
    box(finger,shell,[0,.051,.21],.26,.32,.532,[.25,0,0],.062)
    box(finger,brass,[0,.029,.383],.257,.295,.106,[.32,0,0],.022)
    box(finger,shell,[0,-.044,.628],.236,.256,.427,[.344,0,0],.047)
    box(finger,trim,[0,-.121,.835],.211,.176,.151,[.226,0,0],.038)
    gem(finger,gold,[0,.233,.12],.054)
  }
  box(palm,shell,[-.633,.068,.097],.344,.301,.834,[.16,-.516,0],.099)
  return {upper,lower,clutch:hand,open,len}
}

export function makeWeapon(root,judge,palette){
  const {shell,trim,glow,armor}=palette
  const pivot=joint(root), g=block(pivot)
  // Pivot is the very centre of the striking face. The haft runs down -Y.
  drum(g,ox,[0,-1.963,0],.144,.124,3.52,12)
  drum(g,armor,[0,-2.286,0],.165,.157,1.55,10)
  for(let i=0;i<6;i++){
    hoop(g,brass,[0,-1.585-i*.291,0],.169,.025,undefined,12)
  }
  drum(g,brass,[0,-1.104,0],.234,.157,.679,10)
  drum(g,trim,[0,-.649,0],.365,.208,.419,10)
  drum(g,trim,[0,-3.636,0],.223,.16,.289,8)
  gem(g,brass,[0,-3.841,0],.224,1.31)
  if(judge===1){
    // Curved single bevel, with a hook on the counterweight.
    const shape=[[-.899,.956],[-.487,.88],[-.22,.55],[.48,.434],[.728,.869],[.901,.661],[.604,-.108],[.131,-.276],[-.44,-.317],[-.905,-.784],[-1.2,.096]]
    slab(g,shell,shape,.659,.053,[0,0,-.347])
    slab(g,trim,[[-.936,.981],[-.842,.813],[-1.035,.066],[-.81,-.611],[-.933,-.894],[-1.28,.096]],.698,.035,[0,0,-.355])
    dial(g,[-.118,.102,.397],.343)
    gem(g,glow,[-.118,.102,.506],.132)
    rod(g,glow,[-.798,.685,.371],[-.916,.108,.371],.025)
    rod(g,glow,[-.916,.108,.371],[-.731,-.389,.371],.025)
  }else if(judge===3){
    // Seal-press: cylindrical die, bangle and ruled wax face.
    drum(g,shell,[0,0,0],.751,.744,1.473,12,[0,0,PI/2])
    for(const k of [-1,1]){
      drum(g,trim,[k*.694,0,0],.805,.805,.117,14,[0,0,PI/2])
      drum(g,armor,[k*.832,0,0],.65,.743,.25,14,[0,0,PI/2])
      dial(g,[k*.961,0,0],.621,[0,k*PI/2,0],trim,true)
      hoop(g,glow,[k*.544,0,0],.755,.035,[0,PI/2,0],18)
    }
    slab(g,trim,[[0,-.535],[.348,.018],[0,.537],[-.348,.018]],.061,.018,[0,0,.735])
    gem(g,glow,[0,0,.829],.227,1.71)
  }else if(judge===5){
    // Escapement mallets. Their bright circular faces read even edge-on.
    drum(g,shell,[0,.041,0],.899,.899,.74,18,[PI/2,0,0])
    for(const k of [-1,1]){
      const face=block(g,[0,.041,k*.388],[0,k>0?0:PI,0])
      hoop(face,trim,[0,0,0],.837,.066,[0,0,0],32)
      dial(face,[0,0,.07],.743,[0,0,0],trim,true)
      rod(face,glow,[-.411,.354,.195],[.021,-.029,.195],.028,.063)
      rod(face,glow,[.331,.556,.195],[.021,-.029,.195],.032,.061)
      gem(face,glow,[.02,-.02,.211],.12,1.24)
    }
    for(let i=-5;i<=5;i++){
      const tooth=block(g,[0,.041,0],[0,0,i*PI/7])
      box(tooth,trim,[0,.912,0],.17,.218,.52)
      box(tooth,glow,[0,.937,.268],.093,.107,.037)
    }
  }else{
    const half=judge===2?.764:1.007
    box(g,shell,[0,.054,0],half*1.92,1.048,1.005,undefined,.096)
    box(g,armor,[0,.06,.492],half*1.6,.775,.048,undefined,.044)
    box(g,brass,[0,.613,0],.58,.119,.557,undefined,.042)
    drum(g,trim,[0,.692,0],.124,.215,.116,8)
    for(const k of [-1,1]){
      const x=k*half
      box(g,trim,[x*.79,.045,0],.14,1.135,1.06,undefined,.037)
      box(g,dark,[x*.997,.045,0],.286,1.164,1.113,undefined,.064)
      box(g,trim,[x*1.10,.046,0],.094,1.16,1.105,undefined,.035)
      box(g,glow,[x*.906,.046,.001],.053,1.178,1.137)
      box(g,trim,[x*.413,.044,.533],.717,.033,.053,[0,0,-k*.69])
      box(g,trim,[x*.413,.044,.533],.717,.033,.053,[0,0,k*.69])
      for(const n of [-1,1]) gem(g,trim,[x*.639,n*.328+.057,.552],.058)
      if(judge>=4) dial(g,[x*1.185,.042,0],.433,[0,k*PI/2,0],trim,true)
    }
    dial(g,[0,.06,.58],judge>=4?.522:.39,[0,0,0],trim,judge>=4)
    gem(g,glow,[0,.063,.667],.135,1.58)
  }
  if(judge===2) g.scale.set(.84,.91,.86)
  return pivot
}
