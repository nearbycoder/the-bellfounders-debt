import { clamp, ease, smooth, fall, mix } from './smith.js'
import { Phase, Signal } from '../sim.js'

export const colors=['#ffc269','#ffbe4e','#58f4df','#8beaff','#efafff','#fff1a4']
export const forgeColors=['#ffc364','#68f3e2','#ff9872','#dfacff']
const zeroBells=[0,0,0,0]

// Animation runs against score time. Input events can arrive between frames.
// Keep the last target in view through contact, even on an early catch.
export function motion() {
  let prev=-1, from=1, to=1, began=-800, seen=-1, fireAt=-1e4, hurtAt=-1e4, catchAt=-1e4
  let smashAt=-1e4, flare=0, time=0
  const bellAt=zeroBells.map(()=>-1e4)
  let rings=0
  function reset(s){
    prev=s.at;from=to=s.lane
    began=fireAt=hurtAt=catchAt=smashAt=-1e4
    seen=s.serial; rings=s.chime_serial
    bellAt.fill(-1e4)
  }
  function frame(s,dt,reduced,extra=0){
    if(s.at<prev || prev<0) reset(s)
    prev=s.at
    const at=s.at+extra, b=s.period
    if(to!==s.lane){
      from=mix(from,to,smooth(at-began,0,161));to=s.lane;began=at
    }
    time+=Math.min(.055,dt/1000)
    if(seen!==s.serial){
      const k=s.signal
      if(k===Signal.RIPOSTE||k===Signal.TAP||k===Signal.NOTE) {
        fireAt=s.signal_at
        flare=k===Signal.RIPOSTE?1:.57
      }
      if(k===Signal.HURT)hurtAt=s.signal_at
      if([Signal.PERFECT,Signal.CATCH,Signal.PAIR,Signal.WARD].includes(k)) catchAt=s.signal_at
      if([Signal.DODGE,Signal.PERFECT,Signal.CATCH,Signal.PAIR,Signal.HURT,Signal.WARD].includes(k))smashAt=s.signal_at
      if(s.signal_at===s.peal_at)bellAt.fill(s.signal_at)
      seen=s.serial
    }
    if(rings!==s.chime_serial){
      for(let i=0;i<4;i++) if(s.chime&(1<<i))bellAt[i]=s.chime_at
      rings=s.chime_serial
    }
    const song=s.phase===Phase.SONG||(s.judge===4&&s.phase===Phase.WON)
    const charging=s.charging>0
    const target=s.cue%10, type=Math.floor(s.cue/10)
    const prevType=Math.floor(s.last_cue/10)
    const previous=(at-s.last_due)/b
    const incoming=(at-s.next)/b
    const retime=prevType===3?.46:.84
    const last=previous<retime&&incoming<-.48
    const phase=song?-3.8:last?previous*(.87/retime):incoming
    const gesture=last?prevType:type
    const stagger=fall(at-fireAt-92,506)*flare+fall(at-catchAt-54,328)*.23
    const hit=song?0:clamp(stagger+fall(at-s.chime_at-141,221)*.178)
    const guard=charging?smooth(at-s.caught_at,0,72):fall(at-catchAt,392)
    const shiver=fall(at-smashAt,261)*.82+fall(at-hurtAt,349)*.71+fall(at-fireAt-91,373)*flare
    const tension=charging?clamp((at-s.caught_at)/Math.max(1,s.goal-s.caught_at)):0
    const heroLane=mix(from,to,smooth(at-began,0,reduced?65:165))
    const step=Math.sin(PI*clamp((at-began)/166))
    const victory=s.phase===Phase.CALL||s.phase===Phase.WON
    const end=smooth(extra,49,1120)
    return {
      time:time+1.3,at,reduced,judge:s.judge,song,night:!!s.night,
      intro:reduced||song?0:1-smooth(at,0,627),
      defeat:song?.67:victory?end:0,down:s.phase===Phase.LOST?end:0,
      shiver:reduced?0:shiver,phase,gesture,side:gesture===3?-1:1,
      lane:last?s.last_cue%10:target,heroLane,step:reduced?0:step,guard,hit,
      hurt:fall(at-hurtAt,530),fire:fall(at-fireAt,526)*flare,tension,
      peal:bellAt.map(x=>fall(at-x,690)),levels:s.levels,
      beat:Math.pow(1-(at/b)%1,4),
      flash:fall(at-catchAt,397),slam:fall(at-smashAt,327),
      target,type,charge:charging,
      ahead:s.next-at,
      cueColor:colors[type],
      show:charging||victory||s.phase===Phase.LOST?0:smooth(incoming,-3.05,-1.97),
      redline:clamp(1-2*s.armor/s.max_armor),
      silent:s.phase>3
    }
  }
  return {frame,reset}
}
const PI=Math.PI
