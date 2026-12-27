import { block, joint, drum, box, pipe, rod, ball, bell, hoop, gem, around, forge, slab, dial, chain, PI, TAU } from './smith.js'
import { gold, brass, dark, edge, black, iron, ox, ember, fire, green, teal, ivory, cold, alloy, light } from './metal.js'

export const costumes=[
  {shell:teal,trim:gold,armor:green,glow:ember},
  {shell:alloy(0x944333,.46),trim:alloy(0xde8450,.32),armor:alloy(0x442526,.65),glow:fire},
  {shell:alloy(0xa46b22,.49),trim:edge,armor:alloy(0x21484b,.72),glow:cold},
  {shell:alloy(0x3a414e,.29),trim:ivory,armor:alloy(0x252936,.47),glow:light(0xf29eff)},
  {shell:alloy(0x357166,.87),trim:edge,armor:alloy(0x242d2c,.48),glow:ember},
  {shell:alloy(0xe1d5bc,.24),trim:gold,armor:alloy(0x384752,.31),glow:light(0x8bf9ff)}
]
function visor(g,judge,{shell,trim,armor,glow}) {
  // Negative space under the helmet. The brow and cheek planes form two
  // deep triangular sockets so the eyes stay legible against the backlight.
  forge(g,black,[0,0,.01],[
    [-.74,.29,.45,.29],[-.41,.64,.68,.23],[.15,.76,.8,.19],[.49,.66,.62,.11]
  ],10)
  forge(g,armor,[0,0,.095],[
    [-.82,.28,.19,.44],[-.58,.385,.25,.42],[-.4,.5,.28,.39],[-.31,.55,.28,.4]
  ],10)
  for(const k of [-1,1]){
    const o=block(g)
    o.scale.x=k
    const brow=block(o,[0,0,1.035],[0,.35,0])
    slab(brow,dark,[[.036,.14],[.66,.29],[.54,-.23],[.37,-.404],[.19,-.34]],.06,.016)
    slab(brow,glow,[[.082,-.178],[.542,-.067],[.446,-.19],[.22,-.246]],.028,.012,[0,0,.079])
    slab(brow,light(0xffe9ac),[[.16,-.174],[.478,-.108],[.349,-.173],[.21,-.189]],.013,0,[0,0,.123])
    slab(brow,shell,[[.012,-.08],[.43,.214],[.76,.205],[.66,.033],[.071,-.137]],.066,.018,[0,0,.125])
    rod(brow,trim,[.055,-.122,.202],[.66,.05,.2],.015,.028)
    slab(brow,armor,[[.245,-.31],[.61,-.19],[.54,-.491],[.209,-.69]],.051,.012,[0,0,.022])
    rod(brow,brass,[.56,-.24,.106],[.231,-.656,.092],.025,.011)
    // Temple hinge, cheek and ear lappets.
    drum(o,brass,[.735,-.183,.38],.233,.233,.135,16,[0,0,PI/2])
    gem(o,trim,[.86,-.174,.388],.13,1.24)
    slab(o,shell,[[.66,.095],[.9,-.062],[.862,-.61],[.592,-.846],[.497,-.44]],.17,.02,[0,-.02,.293])
    box(o,trim,[.756,-.667,.503],.181,.043,.146,[0,0,.51])
  }
  forge(g,brass,[0,0,1.136],[
    [-.615,.064,.095,.092],[-.52,.15,.13,.1],[-.09,.079,.115,.023],[.22,.156,.14]
  ],5)
  rod(g,trim,[0,-.53,1.31],[0,.125,1.267],.025,.013)
  if(judge===1){
    // The Bailiff has the square iron grin of a portcullis.
    forge(g,ox,[0,0,.95],[[-.911,.39,.202],[-.68,.6,.297],[-.43,.556,.257]],8)
    for(let i=-3;i<=3;i++) {
      box(g,trim,[i*.143,-.684,1.244-Math.abs(i)*.032],.054,.352,.102,[.057,i*.089,i*.076])
    }
    for(const k of [-1,1]){
      rod(g,ivory,[k*.572,-.75,1.049],[k*.72,-.203,1.144],.139,.009,7)
    }
  }else if(judge===3){
    // A quill-like pointed mask.
    forge(g,brass,[0,-.13,.985],[[-1.06,.014,.081,.74],[-.46,.273,.284,.383],[-.166,.26,.26,.221],[.05,.108,.131,.23]],7)
    rod(g,edge,[0,-.423,1.645],[0,-1.18,1.765],.025,.006)
  }else{
    for(let i=-2;i<=2;i++){
      box(g,i%2?glow:brass,[i*.064,-.7,1.026-Math.abs(i)*.021],.041,.176,.045)
    }
    box(g,trim,[0,-.82,.978],.367,.04,.12)
  }
}

function crown(g,judge,palette) {
  const {trim,shell,armor,glow}=palette
  const h=judge===2?.76:1
  const cap=block(g,[0,.094,.08],[.074,0,0])
  cap.scale.y=h
  bell(cap,shell,[0,0,0],[[.924,-.097],[1.077,-.095],[1.134,-.02],[1.13,.058],[1.044,.128],[.91,.312],[.786,.617],[.72,.847],[.66,.954],[.44,1.098],[.023,1.14]],32)
  for(const [r,y,w] of [[1.12,-.038,.046],[1.05,.122,.023],[.731,.858,.04],[.671,.94,.016],[.515,1.046,.024]]){
    hoop(cap,trim,[0,y,0],r,w,undefined,36)
  }
  // Stamped reeds in the skirt and alternating rivets.
  around(cap,32,.91,.331,(o,i)=>{
    rod(o,i%4?brass:trim,[0,-.181,.103],[0,.448,-.17],i%4?.009:.022,.006,5)
    if(i%2===0) gem(o,trim,[0,-.109,.084],.04,1.48)
  })
  if(judge===5){
    // The two breaks in the working day are set in the crown as an hourglass.
    const glass=block(cap,[0,.646,.542],[-.15,0,0])
    for(const dir of [-1,1]){
      const end=block(glass,[0,.58,0])
      end.scale.y=dir
      drum(end,trim,[0,.611,0],.593,.589,.099,12)
      drum(end,armor,[0,.548,0],.536,.476,.089,12)
      drum(end,glow,[0,.271,0],.348,.035,.53,10)
      for(const k of [-1,1]){
        rod(end,trim,[k*.521,.59,.17],[k*.071,.001,.188],.06,.049)
        rod(end,brass,[k*.576,.584,0],[k*.474,0,0],.042)
        gem(end,trim,[k*.526,.662,.039],.099,1.36)
      }
    }
  }else if(judge===0 || judge===4){
    const face=dial(cap,[0,1.09,.019],judge===0?.594:.781,[-PI*.39,0,0],trim,true)
    rod(face,trim,[0,0,.11],[.045,.027,judge===0?.76:1.21],.17,.003,6)
    if(judge===0){
      ball(cap,brass,[0,1.16,.314],[.153,.099,.153])
      for(const k of [-1,1]){
        rod(cap,trim,[.76*k,.707,0],[1.028*k,.99,0],.088,.002)
      }
    }else{
      // Broken sundial teeth climb behind the crown.
      for(let k=-3;k<=3;k++){
        const x=k*.184
        rod(cap,trim,[x,.768,-.42],[x*1.445,1.857-Math.abs(x)*.99,-.744],.083,.009,6)
      }
    }
  }
  if(judge===1){
    for(const k of [-1,1]){
      const o=block(cap)
      o.scale.x=k
      const path=[[.598,.466,0],[.906,.594,.022],[1.228,.723,.241],[1.462,.88,.404],[1.598,1.17,.513],[1.637,1.609,.657]]
      for(let j=0;j<5;j++){
        const a=.333-j*.062
        rod(o,j===1?trim:shell,path[j],path[j+1],a,a-.058,9)
        if(j<4) ball(o,j===1?trim:armor,path[j+1],[a*.87,a*.87,a*.87],undefined,9)
      }
    }
    slab(cap,brass,[[-.35,.149],[0,-.332],[.35,.149],[.062,.91],[-.062,.91]],.057,.025,[0,.095,1.07],[-.38,0,0])
    gem(cap,glow,[0,.278,1.105],.073,2)
  }
  if(judge===2){
    // The two scales swing independently of the head.
    drum(cap,trim,[0,1.361,0],.116,.2,.69,10)
    rod(cap,trim,[-1.83,1.6,0],[1.83,1.6,0],.059,.059)
    slab(cap,shell,[[-1.75,1.544],[0,1.385],[1.75,1.544],[.328,1.728],[0,1.936],[-.328,1.728]],.08,.013)
    dial(cap,[0,1.609,.14],.273)
    for(const k of [-1,1]){
      gem(cap,trim,[1.71*k,1.585,0],.151,1.69)
      for(const dir of [-1,1]){
        rod(cap,brass,[1.71*k,1.55,0],[1.71*k+dir*.365,.61,.047],.017)
      }
      drum(cap,trim,[1.71*k,.54,.021],.401,.194,.155,16)
      hoop(cap,glow,[1.71*k,.61,.021],.386,.031,undefined,22)
    }
  }
  if(judge===3){
    // Double peaked notarial mitre, bone tiles and a single wax seal.
    const a=block(cap,[0,.355,.716],[-.13,0,0])
    slab(a,armor,[[-.72,.052],[-.65,.812],[0,1.775],[.65,.812],[.72,.052],[0,-.244]],.14,.028)
    for(const k of [-1,1]){
      rod(a,trim,[.71*k,.09,.165],[.626*k,.824,.165],.03)
      rod(a,trim,[.626*k,.824,.165],[0,1.776,.165],.03)
      for(let j=0;j<4;j++){
        const x=k*(.77+.14*j)
        rod(cap,j%2?trim:shell,[.66*k,.363,-.22],[x*1.45,1.6-j*.248,-.667],.103,.006,6)
      }
    }
    rod(a,trim,[0,.014,.161],[0,1.633,.161],.03,.012)
    dial(a,[0,.512,.194],.359)
    gem(a,glow,[0,.512,.23],.11,1.8)
  }
}

export function makeHead(body,judge,palette){
  const head=joint(body,[0,.609,.73])
  head.scale.setScalar(judge>=4?1.08:1)
  visor(head,judge,palette)
  crown(head,judge,palette)
  return head
}

export function halo(body,judge,{trim,glow,shell}){
  const hoopSet=joint(body,[0,.59,-.78])
  const size=judge>=4?2.207:1.837
  const disc=block(hoopSet)
  disc.scale.setScalar(size)
  const flat=[0,0,0]
  if(judge===5){
    // Two opposed escapements replace the Collector's single dial.
    const wheels=[]
    for(const dir of [-1,1]){
      const gear=joint(hoopSet,[dir*1.426,.782,-.074],[0,dir*.089,0])
      wheels.push(gear)
      hoop(gear,trim,[0,0,0],1.362,.103,flat,44)
      hoop(gear,glow,[0,0,.056],1.218,.028,flat,44)
      hoop(gear,brass,[0,0,0],1.045,.048,flat,44)
      dial(gear,[0,0,.068],.33,flat,shell,true)
      for(let i=0;i<20;i++){
        const arm=block(gear,undefined,[0,0,i*TAU/20])
        box(arm,i%2?trim:shell,[0,1.417,0],.231,.252,.21)
        if(i%4===0){
          rod(arm,trim,[0,0,0],[0,1.33,0],.089,.041)
          gem(arm,glow,[0,1.378,.117],.102,1.44)
        }
      }
    }
    hoopSet.userData.wheels=wheels
  }else if(judge===4){
    hoop(disc,trim,[0,0,0],.985,.026,flat,64)
    hoop(disc,glow,[0,0,.023],.945,.008,flat,64)
    hoop(disc,brass,[0,0,.023],.837,.016,flat,64)
    hoop(disc,trim,[0,0,.023],.743,.008,flat,54)
    for(let i=0;i<60;i++){
      const a=i*TAU/60, large=i%5===0
      const o=block(disc,[Math.sin(a)*.883,Math.cos(a)*.883,0],[0,0,-a])
      box(o,large?trim:brass,[0,0,.014],large?.032:.012,large?.25:.091,.034)
      if(large){
        gem(o,trim,[0,.154,.034],.054,2.69)
        gem(o,glow,[0,.155,.089],.021,1.68)
      }
    }
  }else if(judge===3){
    hoop(disc,brass,[0,0,0],.864,.025,flat,42)
    for(let k=-7;k<=7;k++){
      const a=k*.195
      const o=block(disc,[Math.sin(a)*.858,Math.cos(a)*.858,0],[0,0,-a])
      slab(o,k%2?shell:trim,[[-.042,-.13],[-.054,.105],[0,.31],[.043,.08],[.041,-.08]],.024,.005)
    }
  }
  return hoopSet
}
