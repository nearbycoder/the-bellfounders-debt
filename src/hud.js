import { icon,iconButton,key,portrait } from './ui.js'
import { names,lanes,romans,bells } from './content.js'
import { colors } from './stage/motion.js'
import { Signal,Phase } from './sim.js'
const gestures=['','Hammer','Sweep','Pair','Seal','Song']
const feedback=['','Perfect','Caught','Clear','Riposte','Return','Hit','Dodged','Too early','Wrong ring','Step only','Catch again','Guarded','In time','Try again','Fork jammed']
const words=['','Parry','Dodge','Tap','Hold','Play']
const marks=['','strike','ward','pair','seal','bell']
export function createHUD(el,game,settings){
  const s=game.state
  el.innerHTML=`
    <header class="brass-top">
      <div class="vitals">
        ${portrait('iona')}
        <div class="health">
          <div class="combat-name">Iona <span class="streak" id="combo"></span></div>
          <div class="hearts" id="hearts" role="meter" aria-label="Life" aria-valuemin="0"></div>
        </div>
      </div>
      <div class="opponent">
        <div id="opponent-title"></div>
        <div class="armor" role="meter" aria-label="Armor" aria-valuemin="0"><i id="armor-fill"></i></div>
      </div>
      <div class="tools">
        ${iconButton('mute','Toggle sound','sound','speaker')}
        ${iconButton('pause','Pause','pause')}
      </div>
    </header>
    <div id="escarpment"><span id="chain-score"></span><span id="bonus"></span></div>
    <div id="measure" class="measure"></div>
    <div id="harmony" hidden></div>
    <div id="result-burst"></div>
    <div id="performance" hidden></div>
    <div id="control-panel">
      <div class="lanes">${lanes.map((lane,index)=>`<button type="button" class="lane" aria-description="Step to ${lane} ring" aria-keyshortcuts="${index+1}" data-lane="${index}"><span class="lane-key">${index+1}</span><span>${lane}</span><i></i></button>`).join('')}</div>
      <div class="timing">
        <div class="cue-caption"><span class="chime-icon" hidden>${icon('bell',16)}</span><div id="maneuver" class="maneuver"></div></div>
        <div id="ring-call"></div>
        <div class="staff" aria-hidden="true">
          <div class="beat-track"><span class="sweet"></span><span class="moving m-left"></span><span class="moving m-right"></span><i class="meet"></i></div>
        </div>
        <div id="instruction"></div>
      </div>
      <button class="fork-button" data-fork aria-describedby="instruction" aria-keyshortcuts="Space J">
        <span class="fork-symbol">${icon('fork',32)}</span>
        <span><b id="parry-word">Parry</b><span id="parry-key"></span></span>
      </button>
    </div>
    <div class="countdown" hidden></div>
  `
  const by=selector=>el.querySelector(selector)
  const $=id=>by('#'+id)
  const hearts=$('hearts'),score=$('chain-score'),status=$('bonus'),title=$('opponent-title')
  const armor=$('armor-fill'),dial=by('.beat-track'),beat=$('measure'),song=$('performance')
  const message=$('result-burst'),action=$('ring-call'),move=$('maneuver'),help=$('instruction')
  const fork=by('.fork-button'),call=$('parry-word')
  const forkHint=$('parry-key'),symbol=by('.fork-symbol')
  const steps=[...el.querySelectorAll('.lane')]
  const tick=by('.countdown')
  const harmony=$('harmony'),accent=by('.chime-icon')
  const set=(el,v)=>{ if(el.textContent!==String(v))el.textContent=v }
  let serial=0,notice='',keyMode='',oldKind=0,hitAt=-1e4,lastHint=''
  function labels(){
    keyMode=document.body.dataset.input
    steps.forEach((btn,i)=>{
      btn.querySelector('.lane-key').textContent=keyMode==='keys'?i+1:romans[i]
    })
    by('.speaker').innerHTML=icon(settings.mute?'mute':'sound')
    by('.speaker').setAttribute('aria-pressed',String(settings.mute))
  }
  function begin(){
    serial=s.serial;notice='';message.className=''
    message.textContent=''
    oldKind=-1
    title.innerHTML=`<span class="duel-id">${s.festival?'✶ '+s.festival+'/6':(s.night?'✦ ':'')+romans[s.judge]}</span> ${s.phase===3?'Closing song':names[s.judge]}`
    hearts.innerHTML='<i></i>'.repeat(s.life)
    hearts.setAttribute('aria-valuemax',s.life)
    armor.parentElement.setAttribute('aria-valuemax',s.phase===3?8:s.max_armor)
    beat.innerHTML=Array.from({length:8},(_,i)=>`<i class="note-${game.mask(i+1)?'on':'off'}"></i>`).join('')
    beat.hidden=game.count()===0
    harmony.hidden=beat.hidden||s.phase===Phase.SONG
    if(!harmony.hidden)harmony.innerHTML='<span>Unison</span>'+'<i></i>'.repeat(game.needed())
    song.hidden=s.phase!==3
    if(!song.hidden)song.innerHTML=Array.from({length:8},(_,i)=>`<i>${game.refrain(i)%10+1}</i>`).join('')
    el.hidden=false
    tick.hidden=true
    labels()
    render()
  }
  function render(){
    const at=s.at,playing=s.phase===Phase.SONG
    const type=Math.floor(s.cue/10),target=s.cue%10
    const live=s.phase===Phase.DUEL||playing
    const charging=!!s.charging, goal=charging?s.goal:s.next
    const delta=goal-at, window=game.window()
    const ring=s.lane===target, ready=Math.abs(delta)<=window
    const jam=s.strain>=2&&type!==2
    const kind=charging?s.charging:type
    const color=jam?'#fb6e47':charging&&kind!==4?'#79fff0':colors[kind]
    const length=charging?s.period*(kind===4?2:1):2*s.period
    const ratio=Math.max(0,Math.min(1,delta/length))
    const next=game.forecast(1)%100
    const kick=Math.max(0,1-(at%s.period)/225)
    const beatNo=(s.beat-4)%8
    el.classList.toggle('end',!live)
    set(score,String(s.score+(s.festival&&s.phase!==4?s.run_score:0)).padStart(6,'0'))
    const full=s.unison===game.needed()&&s.phase===1
    const answer=s.lead&&s.answer_beat>0&&s.answer_beat>=s.beat&&s.phase===1
    set(status,full?'Peal ready':answer?bells[s.lead-1].name+' answers':s.ward_end>=at?'Guard ready':s.lift_end>=at?'Lift active':s.edge_end>=at?'Fang active':s.step_end>=at?'Heel active':s.focus?'Next catch +'+s.focus:'')
    if(!harmony.hidden){
      for(let i=1;i<harmony.children.length;i++)harmony.children[i].classList.toggle('lit',s.unison>=i)
      harmony.classList.toggle('full',full)
    }
    accent.hidden=!game.accent(goal)
    set($('combo'),s.streak>1?s.streak+'×':'')
    for(let i=0;i<s.life;i++)hearts.children[i].classList.toggle('dead',i>=s.health)
    hearts.setAttribute('aria-valuenow',s.health)
    armor.style.transform='scaleX('+(playing?s.passage/8:s.armor/s.max_armor)+')'
    armor.parentElement.setAttribute('aria-valuenow',playing?s.passage:s.armor)
    if(!beat.hidden)for(let i=0;i<8;i++){
      beat.children[i].classList.toggle('sounding',i===beatNo)
      beat.children[i].classList.toggle('answering',!!answer&&i===(s.answer_beat-4)%8)
    }
    if(playing)for(let i=0;i<8;i++){
      song.children[i].className=i<s.passage?'done':i===s.passage?'playing':''
    }
    for(let i=0;i<3;i++){
      const btn=steps[i]
      btn.classList.toggle('here',s.lane===i)
      btn.classList.toggle('aim',i===target&&!charging&&!jam)
      btn.classList.toggle('scorch',!charging&&(type===2?target!==i:jam&&target===i))
      btn.setAttribute('aria-pressed',String(s.lane===i))
    }
    if(serial!==s.serial){
      hitAt=at
      serial=s.serial
      const result=s.signal_at===s.peal_at?'Unison!':feedback[s.signal]
      message.className=''
      message.textContent=result
      message.style.color=[6,8,9,10,15].includes(s.signal)?'#ff8b5f':[3,4,12,13].includes(s.signal)?'#92ffeb':'#ffe299'
      void message.offsetWidth
      message.className='flash'
    }else if(at-hitAt>730&&message.className)message.className=''
    el.style.setProperty('--tint',color)
    el.style.setProperty('--k',kick)
    const span=ratio*47
    dial.style.setProperty('--gap',span+'%')
    dial.style.setProperty('--grace',Math.min(84,window/length*94)+'%')
    dial.classList.toggle('right-now',ready)
    fork.classList.toggle('on',charging)
    fork.classList.toggle('strike',!jam&&ready&&(charging||ring&&type!==2))
    // A sweep only asks for footwork. Keep the same control footprint but
    // replace the binding with a shield, even for keyboard and pad players.
    const stepOnly=!charging&&(type===2||jam)
    const hint=stepOnly?'No parry':keyMode==='keys'?'Space':keyMode==='pad'?'A':
      charging?(ready?'Let go':'Keep held'):type===3?'Once':type===4?'Two beats':type===5?'On beat':'Tap or hold'
    if(hint!==lastHint){
      lastHint=hint
      forkHint.innerHTML=hint==='Space'||hint==='A'?key(hint):hint
      symbol.innerHTML=icon(stepOnly?'ward':'fork',32)
      fork.classList.toggle('step-only',stepOnly)
    }
    if(oldKind!==kind){
      move.innerHTML=icon(marks[kind],17)+' '+gestures[kind]
      oldKind=kind
    }
    let word=charging?(ready?'Release!':'Hold'):jam?'Jammed':type===2?(ring?'Safe':'Move'):words[type]
    if(!charging&&type===4) word=ready?'Catch!':'Seal'
    const name=lanes[target]
    const to=keyMode==='keys'?'  '+(target+1):''
    let text,instruction
    if(jam){
      text='Fork jammed'
      instruction=ring?'Leave this ring to dodge the blow.':'Stay here. Let the hammer pass.'
    }else if(charging){
      text=ready?'Release!':'Hold…'
      instruction=ready?'Let go for a riposte':kind===4?'Hold two beats for the seal':'Release when the points meet'
    }else if(!ring){
      text=name+to
      instruction=type===2?'Dodge to the shield • No parry':keyMode==='pad'?'D-pad or bumpers to step':keyMode==='keys'?'Step with 1  2  3 or arrows':'Select the marked ring'
    }else if(type===2){
      text='Safe'
      instruction='Stay here. Let the blade pass.'
    }else{
      const cue=type===3?'Tap':type===5?'Play':type===4?'Catch':'Parry'
      text=ready?cue+'!':name+to
      instruction=type===3?'Tap once • Then '+lanes[next%10].toLowerCase():
        type===4?'Catch and hold for two beats':type===5?'Play when the points meet':
        s.judge===0&&s.dodges>=2&&s.manual===0?'Catch a hammer to deal damage':
        keyMode==='keys'?'Hold Space when the points meet':
        keyMode==='pad'?'Hold A when the points meet':'Hold Parry when the points meet'
    }
    set(action,text)
    set(help,instruction)
    set(call,word)
    const upcoming=[s.next,s.charging,ready,s.lane,jam].join('/')
    if(upcoming!==notice){
      notice=upcoming
      document.getElementById('announce').textContent=text+' · '+instruction
    }
  }
  function count(n){
    tick.hidden=!n
    if(n)tick.innerHTML=`<span class="label">${s.charging?'Hold parry':'Resume'}</span><b>${n}</b>`
  }
  return {labels,begin,render,count}
}
