// The recorded music is the time base. All ornaments, warnings and shield
// bells are scheduled on the audio clock, using the same integer beat as Blood.
import { Signal } from './sim.js'

export const effects=['hammer','clash','ting','toll','slam','chain','fire','crash','bowl','key','bell','drum','tick']
export const laneRates=[1,1.189207,1.498307]
export const bellTones=[['bowl',1],['bell',.59494],['key',1],['bell',1]]
const voiceKeys=['voice/iona1','voice/collector1','voice/bram1']
export function track(judge,festival=0){return festival?'jubilee':judge<2?'shift':judge<4?'ledger':'strike'}
export const durations={rest:32,shift:40,ledger:48,strike:48,vigil:20,jubilee:48}
export const channels=['music','fx','voices']
// An answer, a chord and a riposte can all land on the very same sample.
// A zero-lookahead soft knee protects that peak without shifting the beat.
function output(ctx,master){
  const trim=ctx.createGain(),limit=ctx.createWaveShaper()
  trim.gain.value=.25
  const curve=new Float32Array(8193)
  for(let i=0;i<curve.length;i++){
    const x=(i-4096)/1024
    curve[i]=Math.abs(x)<=.68?x:Math.sign(x)*(.68+.22*Math.tanh((Math.abs(x)-.68)/.22))
  }
  limit.curve=curve
  master.connect(trim)
  trim.connect(limit)
  limit.connect(ctx.destination)
}
export class Sound {
  constructor(settings,base='../audio/'){
    this.base=base
    this.opts=settings
    this.buffers=new Map()
    this.loading=new Map()
    this.pending=new Set()
    this.utterance=0
    this.next=0
    this.playing=''
    this.missing=false
    this.background=false
  }
  enable(){
    try{
      if(!this.ctx){
        const ctx=this.ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'})
        const master=this.master=ctx.createGain()
        master.gain.value=this.background||this.opts.mute?0:this.opts.volume*.009
        output(ctx,master)
        for(const channel of channels){
          this[channel]=ctx.createGain()
          this[channel].connect(master)
        }
        this.update()
      }
      if(this.ctx.state==='suspended') this.ctx.resume().catch(()=>{})
      return true
    } catch { this.missing=true;return false }
  }
  gain(bus,amount,fade=.022){
    if(!this.ctx||!bus)return
    bus.gain.cancelScheduledValues(this.ctx.currentTime)
    bus.gain.setTargetAtTime(amount,this.ctx.currentTime,fade)
  }
  update(){
    const opt=this.opts
    this.gain(this.master,this.background||opt.mute?0:opt.volume*.009)
    this.gain(this.music,opt.music*(this.line?.0021:.0054))
    this.gain(this.fx,opt.fx*.0086)
    this.gain(this.voices,opt.voices*.01)
  }
  silence(off){
    this.background=off
    this.update()
  }
  async load(name){
    if(!this.ctx)return
    if(this.buffers.has(name))return this.buffers.get(name)
    if(this.loading.has(name))return this.loading.get(name)
    const pending=fetch(this.base+name+'.mp3')
      .then(r=>r.ok?r.arrayBuffer():Promise.reject(new Error(name)))
      .then(bytes=>this.ctx.decodeAudioData(bytes))
      .then(buffer=>{this.buffers.set(name,buffer);return buffer})
      .catch(()=>{this.missing=true})
      .finally(()=>this.loading.delete(name))
    this.loading.set(name,pending)
    return pending
  }
  prepare(names){
    if(!this.ctx)return Promise.resolve()
    return Promise.all(names.map(n=>this.load(n)))
  }
  warm(){
    if(this.enable())this.prepare(['rest','tick','bell','bowl','key',...voiceKeys])
  }
  play(name,level=1,rate=1,delay=0,channel='fx',offset=0,loop=false){
    if(!this.ctx||!this.buffers.has(name))return
    const ctx=this.ctx,src=ctx.createBufferSource(),vol=ctx.createGain()
    src.buffer=this.buffers.get(name)
    src.playbackRate.value=rate
    vol.gain.value=level
    src.connect(vol);vol.connect(this[channel])
    src.loop=loop
    if(loop)src.loopEnd=Math.min(durations[name]||src.buffer.duration,src.buffer.duration)
    const at=ctx.currentTime+Math.max(delay,0)
    src.start(at,offset)
    const playing={src,vol,at,stop:(fade=.018)=>{
      const now=ctx.currentTime
      if(at>now){src.stop();return}
      this.gain(vol,0,fade)
      src.stop(now+fade*5)
    }}
    src.onended=()=>{this.pending.delete(playing);vol.disconnect();src.disconnect()}
    this.pending.add(playing)
    return playing
  }
  ambient(name='rest'){
    if(!this.ctx||name===this.playing)return
    this.stopMusic()
    this.playing=name
    this.load(name).then(()=>{
      if(this.playing===name&&!this.song)this.song=this.play(name,.82,1,0,'music',0,true)
    })
  }
  stopMusic(){
    this.playing=''
    this.song?.stop(.055);this.song=null
    this.scoring=false
    if(this.ctx)for(const sound of this.pending) if(sound.at>this.ctx.currentTime)sound.stop()
  }
  quiet(){
    this.stopMusic();this.stopVoice()
    for(const sound of this.pending)sound.stop(.014)
  }
  stopVoice(){
    this.utterance++
    this.line?.stop(.012)
    this.line=null
    this.update()
  }
  async speak(key){
    this.stopVoice()
    const req=this.utterance
    if(!key||!this.ctx)return
    const name='voice/'+key
    const buffer=await this.load(name)
    if(!buffer||req!==this.utterance)return
    // A line is always captioned by the story panel that requested it.
    this.line=this.play(name,.91,1,0,'voices')
    this.update()
    this.line.src.addEventListener('ended',()=>{
      if(req===this.utterance){this.line=null;this.update()}
    })
    return buffer.duration
  }
  bell(id,volume=.45,delay=0,rate=1){
    const [name,k]=bellTones[id]
    return this.play(name,volume,k*rate,delay)
  }
  count(s,delay=.08){
    if(!this.ctx)return
    this.stopVoice()
    this.stopMusic()
    const pace=this.opts.speed/100, lag=this.opts.latency/1000
    this.speed=pace
    const lead=Math.max(delay,lag+.025)
    this.origin=this.ctx.currentTime+lead-s.at/(pace*1000)-lag
    this.next=Math.ceil(s.at/s.period)
    this.scoring=true
    if(s.phase!==3){
      const name=track(s.judge,s.festival)
      // The source tracks are 96 or 120 BPM. Playback rate preserves their
      // pulse under tempo changes, including the practice speed control.
      const rate=(name==='shift'?625:500)/s.period*pace
      // The rooftop recording has a 45 ms anacrusis before the pulse.
      const offset=(s.at/(pace*1000)+Math.max(0,lag-lead))*rate+(name==='strike'?.045:s.festival?8*(s.festival-1):0)
      this.playing='duel'
      this.song=this.play(name,.84,rate,lead-lag,'music',offset%durations[name],true)
    }else{
      this.playing='vigil'
      this.song=this.play('vigil',.42+s.passage*.086,pace,lead-lag,'music',(s.at/1000)%20,true)
    }
    return lead*1000
  }
  beat(g){
    const s=g.state
    if(!this.scoring||!this.ctx)return
    const now=this.ctx.currentTime
    let target=this.origin+this.next*s.period/(this.speed*1000)
    while(target<now+.144){
      const n=this.next++, lead=target-now
      if(lead>-.125){
        const slot=(n-4)%8+1, intro=n<4
        if(intro||this.opts.pulse){
          this.play(n%4===0?'drum':'tick',intro?.59:.32,n%4===0?.94:.84,lead)
          if(intro)this.play('hammer',.17,n===3?1.07:.781,lead)
        }
        if(!intro){
          const extra=g.answer_at(n),mask=g.mask(slot)|extra
          const rate=s.phase===3?1:(!s.festival&&s.judge<2?625:500)/s.period
          for(let i=0;i<4;i++)if(mask&(1<<i))this.bell(i,extra&(1<<i)?.45:.29,lead,rate)
        }
        const due=s.next===n*s.period?s.cue:s.last_due===n*s.period?s.last_cue:0
        if(due&&s.phase===1){
          if(Math.floor(due/10)===2){
            this.play('fire',.29,1.49,lead-.055)
          }else{
            this.play('slam',.62,.86+.08*(due%10),lead-.021)
            this.play('hammer',.43,.65+.098*(due%10),lead)
          }
        }
        if((n+1)*s.period===s.next){
          const type=Math.floor(s.cue/10),rate=laneRates[s.cue%10]
          if(type===2) this.play('chain',.41,1.37,lead)
          else this.play(type===4?'key':'bowl',.33,rate,lead)
        }
      }
      target=this.origin+this.next*s.period/(this.speed*1000)
    }
  }
  react(s){
    if(s.peal_at===s.signal_at){
      for(let i=0;i<4;i++)if(s.levels[i])this.bell(i,.34,i*.045)
      this.play('ting',.34,1.24,.095)
    }
    switch(s.signal) {
      case Signal.CATCH:case Signal.PERFECT:case Signal.PAIR:
        this.play('clash',.44,s.signal===11?1.56:1.07)
        this.play('bell',.49,laneRates[s.lane])
        if(s.signal===1)this.play('ting',.27,.721)
        break
      case Signal.WARD:this.play('ting',.61,.68);break
      case Signal.STEP:this.play('tick',.42,1.3);this.play('key',.36,1.33);break
      case Signal.RIPOSTE:case Signal.TAP:
        this.play('fire',s.signal===4?.59:.27,1.48)
        this.play('drum',.59,.91,.09)
        this.play('toll',s.signal===4?.46:.24,s.signal===4?1.12:.85,.055)
        break
      case Signal.HURT:this.play('chain',.64,.83);this.play('drum',.6,.69);break
      case Signal.NOTE:
        if(this.playing==='vigil')this.gain(this.song?.vol,.42+s.passage*.086,.25)
        this.play('bell',.59,laneRates[s.lane])
        this.play('bowl',.49,laneRates[s.lane])
        this.bell(Math.floor((s.passage-1)/2),.48,.304)
        break
      case Signal.AGAIN:this.play('tick',.26,.56);break
      case 15:this.play('chain',.45,1.46);break
    }
  }
}
