import { joint, block, drum, hoop, box, around, bell, gem, pipe, finish, vec, PI, TAU } from './smith.js'
import { gold, dark, brass, green, black, ox, fire, ember, coal } from './metal.js'

export const playerAngle=-.624
export const radius=i=>2.825+i*1.29
export const position=(i,y=0,a=playerAngle)=>vec(Math.sin(a)*radius(i),y,Math.cos(a)*radius(i))

export function arena(mat){
  const ring=joint()
  const floor=[0,0,0,3,0], magma=[0,0,0,4,0]
  drum(ring,dark,[0,-.58,0],6.23,6.05,.97,96)
  drum(ring,magma,[0,-.103,0],2.17,2.17,.07,72)
  for(let i=0;i<3;i++){
    const r=radius(i)
    bell(ring,floor,[0,0,0],[[r-.64,-.05],[r-.63,0],[r+.63,0],[r+.64,-.05]],112)
  }
  for(let i=0;i<4;i++){
    const r=2.18+1.29*i
    hoop(ring,i===0?gold:brass,[0,-.019,0],r,.035,undefined,92)
    hoop(ring,i===0?fire:coal,[0,-.008,0],r-.038,.018,undefined,92)
  }
  hoop(ring,brass,[0,-.26,0],6.19,.056,undefined,96)
  hoop(ring,ember,[0,-.52,0],6.17,.035,undefined,96)
  hoop(ring,brass,[0,-.7,0],6.11,.052,undefined,96)
  around(ring,64,6.16,-.38,(o,i)=>{
    box(o,i%4===0?green:dark,[0,0,0],.43,.65,.24)
    box(o,brass,[0,.3,0],.46,.052,.26)
    gem(o,i%4===0?gold:ox,[0,.015,.125],.082,1.86)
    if(i%4===0) box(o,coal,[0,.004,.144],.028,.56,.01)
  })
  // Inner retaining wall. Broken crenellations reveal the molten pit.
  around(ring,40,2.08,.028,(o,i)=>{
    box(o,i%4?ox:brass,[0,0,0],.297,.16,.172)
    if(i%2===0) box(o,gold,[0,.099,0],.12,.04,.18)
  })
  const gear=joint(ring,[0,-.88,0])
  hoop(gear,brass,[0,0,0],6.39,.15,undefined,88)
  around(gear,72,6.55,0,(o,i)=>{
    box(o,i%6?dark:brass,[0,0,0],.28,.32,.45)
    if(i%6===0) box(o,gold,[0,.17,0],.1,.02,.35)
  })
  // The rail demarcating the audience gallery at the rear.
  for(let j=-10;j<=10;j++){
    const a=PI+j*.151
    const o=block(ring,[Math.sin(a)*6.35,0,Math.cos(a)*6.35],[0,a,0])
    const high=j%3===0
    drum(o,green,[0,.18,0],.072,.14,.76,8)
    drum(o,brass,[0,.56,0],.094,.094,.1,8)
    if(high){
      drum(o,dark,[0,.71,0],.12,.051,.31,8)
      drum(o,ember,[0,.89,0],.085,.091,.044,8)
      gem(o,gold,[0,1,0],.082,1.6)
    }
    if(j<10) pipe(o,brass,[[0,.45,0],[.45,.418,-.02],[.957,.45,-.072]],.022,4,5)
  }
  finish(ring,mat)
  return {root:ring, animate(t){gear.rotation.y=-t*.036}}
}
