import { joint, block, drum, box, pipe, rod, ball, bell, hoop, gem, around, forge, slab, dial, chain, finish, vec, PI, TAU, clamp, mix, smooth, pulse, bend, aim } from './smith.js'
import { gold, brass, dark, ox, black, ember, alloy } from './metal.js'
import { makeArm, makeWeapon } from './gauntlets.js'
import { costumes, makeHead, halo } from './masks.js'
import { position } from './arena.js'

function makeTorso(root,judge,{armor,shell,trim,glow}){
  const g=joint(root)
  // Chest local origin is the mid point between shoulder pivots.
  forge(g,armor,[0,0,0],[
    [-5,1.096,1.08,-.28],[-2.752,1.276,1.101,-.104],[-1.473,1.758,1.01],
    [-.589,2.029,1.188],[.12,1.786,.994],[.591,.813,.785]
  ],16)
  // Red hot brace embedded in the breastplate.
  forge(g,[0,0,0,4,0],[0,0,1.103],[
    [-4.601,.429,.204,.148],[-2.531,.544,.204,.144],[-1.47,.408,.155,.16],[-.651,.593,.163,.157],[-.33,.242,.095,.103]
  ],12)
  for(let j=0;j<4;j++){
    const h=-2.12-j*.502
    forge(g,j%2?dark:brass,[0,h,0],[[-.077,1.61-j*.109,1.15],[.05,1.697-j*.105,1.235],[.18,1.609-j*.1,1.128]],16)
    for(const dir of [-1,1]) rod(g,trim,[dir*.572,h+.03,1.178],[dir*.79,h+.056,1.051],.039)
  }
  const shoulders=[]
  for(const side of [-1,1]){
    const panel=block(g)
    panel.scale.x=side
    const pec=block(panel,[.606,.09,.959],[.07,.308,-.069])
    slab(pec,shell,[[0,-.619],[.369,-.194],[1.176,-.001],[1.387,-.59],[1.16,-1.608],[.341,-1.998],[-.053,-1.395]],.247,.049)
    slab(pec,armor,[[.109,-.762],[.411,-.299],[1.097,-.155],[1.239,-.586],[.917,-1.54],[.361,-1.845],[.095,-1.31]],.125,.045,[0,0,.247])
    rod(pec,trim,[.074,-.576,.396],[.11,-1.396,.396],.055)
    rod(pec,trim,[.11,-1.396,.396],[.342,-1.898,.396],.055)
    for(let j=0;j<3;j++){
      const h=-.691-j*.217
      rod(pec,brass,[.416,h-.202,.432],[.898,h,.432],.024)
    }
    chain(panel,[.974,-.222,1.474],[1.62,-.204,-.288],.642,11,.089,brass)
    chain(panel,[1.435,-.164,1.036],[.65,-2.353,1.434],.25,12,.104,trim)
    const clasp=dial(panel,[1.39,-.553,1.242],.345,[.105,.265,0],trim,true)
    gem(clasp,glow,[0,0,.204],.151)
    const shoulder=joint(g,[side*2.015,-.062,.096])
    const shellBase=block(shoulder,[0,0,0],[0,0,-side*.218])
    ball(shellBase,armor,[0,0,0],[.892,.897,.941])
    bell(shellBase,shell,[0,0,0],[[1.043,-.147],[1.009,.03],[.972,.363],[.823,.675],[.591,.835],[.215,.96],[0,.982]],20)
    hoop(shellBase,trim,[0,-.119,0],1.034,.063,undefined,22)
    hoop(shellBase,brass,[0,.225,0],.994,.036,undefined,22)
    hoop(shellBase,brass,[0,.724,0],.75,.027,undefined,22)
    drum(shellBase,shell,[0,-.285,0],.993,1.041,.212,20)
    hoop(shellBase,trim,[0,-.391,0],1.032,.041,undefined,22)
    around(shellBase,16,1.02,.02,(o,i)=>{
      gem(o,trim,[0,.038,0],.045,1.2)
      if(i%2===0) pipe(o,i%4?brass:trim,[[0,.154,-.011],[0,.5,-.109],[0,.74,-.302],[0,.986,-.829]],.022,6,5)
      if((judge===1||judge===3||judge===5)&&i%4===0) {
        rod(o,trim,[0,.595,-.193],[0,1.201,.163],.133,.007,6)
      }
    })
    shoulders.push(shoulder)
  }
  if(judge===2||judge>=4){
    dial(g,[0,-1.694,1.474],judge===2?.5:.568,[.052,0,0],trim,true)
    gem(g,glow,[0,-1.694,1.616],.163,1.5)
  }
  return {body:g,shoulders}
}

const up=vec(0,1,0)
export function creditor(judge,mat) {
  const root=joint(), palette=costumes[judge]
  const {body,shoulders}=makeTorso(root,judge,palette)
  const head=makeHead(body,judge,palette)
  const crown=halo(body,judge,palette)
  const arms=[-1,1].map(side=>makeArm(root,side,judge,palette))
  const dual=judge===2||judge===5
  const weapons=arms.map((_,i)=>i===1||dual?makeWeapon(root,judge,palette):null)
  finish(root,mat)
  const impact=vec(),eye=vec()
  function pose(f) {
    const {time:t, phase:p, gesture, lane, side, hit, defeat, intro, redline, reduced}=f
    const attack=1-smooth(p,.09,.93)
    const wind=pulse(p,-2.23,-.65,-.04)
    const swing=smooth(p,gesture===4?-.605:-.51,0)
    const crush=swing*attack
    const still=reduced?.2:1
    const drift=Math.sin(t*1.95+judge*.931)*still
    const left=dual&&side<0
    const orientation=left?-1:1
    const stagger=hit*(reduced?.47:1)
    const sinking=defeat*2.85+intro*2.059
    const headSpace=judge===3||judge===1||judge>=4?.322:0
    body.position.set(.415+.061*drift+.298*orientation*wind-.448*crush,
      3.757+.092*drift+.286*wind-.505*crush-.217*stagger-sinking-headSpace,
      -.615+.044*drift-.28*wind+.741*crush-.323*stagger)
    body.rotation.set(.044+.154*crush-.098*wind-.166*stagger+.36*defeat,
      -.226+.193*orientation*wind-.39*crush+.051*drift, .072+.112*wind*orientation-.1*crush-.17*stagger)
    head.rotation.set(.08+drift*.039+.077*crush-.242*stagger-.087*wind+defeat*.63,
      -.14-.045*drift-.17*orientation*wind+.26*crush,.021-.076*wind*orientation+.14*stagger)
    if(judge===5){
      crown.rotation.z=.076*Math.sin(2*t)*still
      crown.userData.wheels.forEach((gear,i)=>{
        gear.rotation.z=(i?1:-1)*(t*(.215+redline*.11)*still+crush*.35)
      })
    }else crown.rotation.z=t*(.081+redline*.04)*still
    crown.rotation.y=.052*Math.cos(t)*still
    body.updateMatrixWorld(true)
    eye.set(0,-.161,1.22).applyMatrix4(head.matrixWorld)
    for(let i=0;i<2;i++){
      const handSide=i===1?1:-1
      const arm=arms[i], hammer=weapons[i]
      const active=i===(left?0:1)
      const a=shoulders[i].getWorldPosition(vec())
      const target=position(lane,.649)
      let grip,elbow
      if(hammer){
        const draw=active?wind:0, fall=active?swing:0
        const ready=vec(handSide*(3.694+.102*drift)+.43,4.104+.25*drift+.088*handSide,1.882+.13*drift)
        const c=ready.clone()
        c.x+=handSide*.103*draw
        c.y+=draw*(judge===3?1.686:1.497)
        c.z-=draw*.976
        if(gesture===2&&active){
          const arc=smooth(p,-.47,.44)
          const distance=lane===0?4.819:lane===2?3.04:4.24
          const theta=mix(.978,-2.2,arc)
          const sweep=vec(Math.sin(theta)*distance,.6+Math.cos(arc*TAU)*.319,Math.cos(theta)*distance)
          c.lerp(sweep,smooth(p,-.738,-.306)*attack)
        }else if(active){
          target.x+=.119
          target.y+=judge===3?.275:0
          c.lerp(target,fall*attack)
          c.y+=Math.sin(PI*fall)*1.479*attack+Math.sin((1-attack)*PI)*.853*fall
          c.z+=Math.sin(PI*fall)*.694*attack
        }
        c.y-=sinking*.91
        c.z+=stagger*.273
        const strikeDir=c.clone().sub(a).normalize()
        // Counter-rotate the haft as the head comes around. It becomes
        // horizontal just before contact, with the weight ahead of the fist.
        const restAngle=vec(handSide*.268,.912,-.316).normalize()
        const axis=restAngle.lerp(strikeDir,
          active ? (gesture===2 ? pulse(p,-.893,-.29,.913) : smooth(p,-.654,-.03)*attack) : 0).normalize()
        if(active&&gesture===2&&p>-.3&&p<.7) axis.lerp(strikeDir,1-smooth(p,.28,.7)).normalize()
        hammer.position.copy(c)
        hammer.quaternion.setFromUnitVectors(up,axis)
        hammer.rotateY(-handSide*.31-.298*draw+crush*.204)
        grip=c.clone().addScaledVector(axis,judge===2?-1.95:-2.184)
        arm.clutch.visible=true;arm.open.visible=false
        arm.clutch.position.copy(grip)
        arm.clutch.quaternion.copy(hammer.quaternion)
        arm.clutch.rotateY(handSide*.215)
        if(active) impact.copy(c)
      }else{
        const reach=1-.262*wind-.258*crush
        grip=vec(-4.336-.339*(1-reach),.137+.085*drift+1.61*(1-reach),.139-1.69*(1-reach))
        grip.x-=.342*stagger
        grip.y-=sinking
        arm.clutch.visible=false;arm.open.visible=true
        arm.open.position.copy(grip)
        arm.open.rotation.set(-.073+.13*wind,-.234+.15*drift,.034+.084*drift)
      }
      const pole=vec(handSide*4.969+.447,2.025+wind*.104-sinking,.352+1.349*crush)
      elbow=bend(a,grip,pole,arm.len,arm.len)
      aim(arm.upper,a,elbow,arm.len)
      aim(arm.lower,elbow,grip,arm.len)
      shoulders[i].rotation.z=handSide*(.034*drift+.17*crush+(active?.132*wind:0))
      shoulders[i].rotation.x=.093*drift+.18*crush
    }
    mat.uniforms.bruise.value=hit*.46
  }
  return {root,pose,impact,eye}
}
