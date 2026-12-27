// Shared between the live Canvas compositor and the 3D animation baker.
// Times are fractions of a beat relative to the downstroke.
export const swing=[-1.88,-1.46,-1.13,-.82,-.53,-.435,-.372,-.311,-.254,-.188,-.125,-.045,.132,.235,.34,.45,.57,.71,.84]
export const sweep=[-1.29,-.77,-.55,-.428,-.343,-.26,-.175,-.09,0,.074,.151,.234,.318,.399,.48,.568,.666,.773]
export function nearest(times,n){
  let id=0
  for(let i=1;i<times.length;i++) if(Math.abs(times[i]-n)<Math.abs(times[id]-n))id=i
  return id
}
export function creditorPose(f){
  if(f.defeat>.07) return 'end'+Math.round(f.defeat*6)
  if(f.hit>.285 && f.phase<-.93) return 'hit'+Math.min(2,Math.floor(f.hit*3))
  if(f.phase< -2 || f.phase>.83) return 'idle'+Math.round((Math.sin(f.time*1.92)+1)*1.5)
  if(f.gesture===2&&f.phase>-1.4){
    const i=nearest(sweep,f.phase)
    return 'sweep'+(i===0?1:f.lane)+'-'+i
  }
  const i=nearest(swing,f.phase)
  const type=(f.judge===2||f.judge===5)&&f.gesture===3?'twin':'hammer'
  return type+(i<5?1:f.lane)+'-'+i
}
export function founderPose(f) {
  if(f.down>.1) return 'down'+Math.max(1,Math.round(f.down*4))
  if(f.hurt>.16) return 'hurt'+Math.min(3,Math.floor(f.hurt*4))
  if(f.fire>.08) return 'fire'+Math.min(4,Math.floor(f.fire*5))
  if(f.guard>.13) return 'guard'+Math.min(3,Math.floor(f.guard*4))
  if(f.step>.08) return 'step'+Math.min(3,Math.floor(f.step*4))
  return 'wait'+Math.floor((f.time%2.04)/2.04*12)
}
