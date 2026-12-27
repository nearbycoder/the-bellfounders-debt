// One navigation layer serves pointer, keyboard, and the standard gamepad
// mapping. A captured press can only be released by the same physical input.
function visible(root){
  return [...root.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled)')].filter(el=>el.getClientRects().length)
}
function findNext(choices,from,x,y){
  const box=el=>{
    const r=el.getBoundingClientRect()
    return {x:r.x+r.width/2,y:r.y+r.height/2}
  }
  const origin=box(from)
  let best,score=Infinity
  for(const el of choices){
    if(el===from)continue
    const p=box(el),dx=p.x-origin.x,dy=p.y-origin.y
    const along=x*dx+y*dy,across=Math.abs(dx*y-dy*x)
    if(along<3)continue
    const value=along+across*2.33+across**2/(along+18)
    if(value<score){best=el;score=value}
  }
  return best
}
export function controls(api) {
  let mode=matchMedia('(pointer:coarse)').matches?'touch':'keys'
  let held=null,pad=null,buttons=[],repeatAt=0,standing='',timeBuzz=-100
  let pulses=[]
  document.body.dataset.input=mode
  const method=kind=>{
    if(mode===kind)return
    mode=kind;document.body.dataset.input=kind
    api.labels()
  }
  const press=id=>{
    if(!held){ held=id; api.input(3) }
  }
  const release=id=>{
    if(held!==id)return
    held=null
    if(api.live())api.input(4)
  }
  function move(x,y,walk=0){
    const items=visible(api.root())
    if(!items.length)return
    const from=document.activeElement
    let index=items.indexOf(from)
    if(index<0)index=0
    if(!walk&&x&&from?.dataset.adjust){
      api.adjust(from.dataset.adjust,x);return
    }
    const target=walk?items[(index+items.length+walk)%items.length]:findNext(items,items[index],x,y)
    const next=target||items[(index+items.length+(x||y))%items.length]
    next?.focus({preventScroll:true})
    next?.scrollIntoView({block:'nearest',inline:'nearest'})
    api.hover()
  }
  function select(){
    const root=api.root(), focused=document.activeElement
    if(root.contains(focused)&&focused.matches('button,a,input'))focused.click()
    else (root.querySelector('[data-main],.primary:not(:disabled)')||visible(root)[0])?.click()
  }
  const drift=(dx,dy)=>api.input(Math.min(2,Math.max(0,api.lane()+(dx||dy))))
  const arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}
  const mapping={...arrows,KeyA:[-1,0],KeyW:[0,-1],KeyD:[1,0],KeyS:[0,1]}
  const trigger=['Space','Enter','KeyJ','KeyF']
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey)return
    document.body.dataset.navigation='on'
    const code=e.code
    if(code==='Tab'){method('keys');return}
    const digit=/^(Digit|Numpad)[123]$/.test(code)
    const arrow=mapping[code]
    const back=code==='Escape'||code==='KeyP'
    const confirm=trigger.includes(code)
    if(!arrow&&!confirm&&!back&&!digit&&!['KeyM','KeyR'].includes(code))return
    e.preventDefault()
    method('keys')
    if(e.repeat&&!arrow)return
    api.audio()
    if(code==='KeyM'){api.mute();return}
    if(back){if(!e.repeat)api.back();return}
    if(api.live()){
      if(e.repeat)return
      // Enter still activates a control reached by Tab. Space and J always
      // operate the fork, including while a lane button has focus.
      if(code==='Enter'&&e.target.matches?.('#hud button:not([data-fork])'))e.target.click()
      else if(digit)api.input(+code.at(-1)-1)
      else if(arrow)drift(...arrow)
      else if(confirm)press(code)
      return
    }
    if(api.counting()){
      if(confirm&&!e.repeat)held=code
      return
    }
    if(code==='KeyR'){api.retry();return}
    if(arrow)move(...arrow)
    else if(confirm)select()
  })
  window.addEventListener('keyup',e=>release(e.code))
  const startPoint=e=>{
    const target=e.target.closest('button,a,[data-playfield]')
    if(!target)return
    method(e.pointerType==='touch'?'touch':'mouse')
    api.audio()
    if(!api.live()&&!api.counting())return
    const k='pt-'+e.pointerId
    const lane=target.dataset.lane
    if(e.button===2||target.hasAttribute('data-fork')||target.hasAttribute('data-playfield')){
      e.preventDefault()
      target.setPointerCapture?.(e.pointerId)
      if(api.live())press(k)
      else held=k
    }else if(lane!=null&&api.live()){
      e.preventDefault();api.input(+lane)
    }
  }
  document.addEventListener('contextmenu',e=>{if(api.live()||api.counting())e.preventDefault()})
  document.addEventListener('pointerdown',startPoint)
  for(const event of ['pointerup','pointercancel','lostpointercapture']){
    document.addEventListener(event,e=>release('pt-'+e.pointerId))
  }
  document.addEventListener('click',e=>{
    // Voice and switch access can activate an element without pointer events.
    // A second activation releases the same catch, including the violet seal.
    if(api.live()&&e.detail===0){
      const control=e.target.closest('button[data-lane],button[data-fork]')
      if(control){
        api.audio()
        api.input(control.hasAttribute('data-fork')?(api.charging()?4:3):Number(control.dataset.lane))
        return
      }
    }
    const b=e.target.closest('button[data-action]')
    if(!b||b.disabled)return
    e.preventDefault()
    if(api.live()&&!['pause','mute'].includes(b.dataset.action))return
    api.audio();api.act(b.dataset.action,b)
  })
  window.addEventListener('blur',()=>{held=null;api.interrupt()})
  document.addEventListener('visibilitychange',()=>document.hidden?api.interrupt():api.focused())
  window.addEventListener('focus',()=>api.focused())

  function poll(now){
    let pads
    try {pads=navigator.getGamepads?.()}catch{return}
    const next=pads&&Array.from(pads).find(p=>p&&p.connected!==false&&p.mapping!=='xr-standard')
    if(!next){
      if(pad){held=null;api.interrupt();buttons=[];pad=null;standing=''}
      return
    }
    pad=next
    const down=Array.from(pad.buttons,b=>!!b?.pressed||b?.value>.48)
    const button=i=>!!down[i]&&!buttons[i]
    const ax=pad.axes[0]||0,ay=pad.axes[1]||0
    const x=down[14]||ax<-.55?-1:down[15]||ax>.55?1:0
    const y=down[12]||ay<-.55?-1:down[13]||ay>.55?1:0
    const dir=x||y?x+','+y:''
    const edge=dir&&(dir!==standing||now>repeatAt)
    const entered=dir!==standing
    if(edge)repeatAt=now+(entered?355:145)
    standing=dir
    if(edge||down.some((on,i)=>on&&!buttons[i])){method('pad');api.audio()}
    if(button(9)||button(1))api.back()
    else if(button(8))api.mute()
    else if(api.live()) {
      if(entered&&dir)drift(x,y)
      if(button(4))drift(-1,0)
      if(button(5))drift(1,0)
      if(button(0)||button(7))press('pad')
    }else if(api.counting()) {
      if(button(0)||button(7))held='pad'
    }else{
      if(edge)move(x,y)
      if(button(4)||button(5))move(0,0,button(4)?-1:1)
      if(button(0))select()
      else if(button(2))api.retry()
    }
    if(!down[0]&&!down[7]&&held==='pad')release('pad')
    buttons=down
  }
  function cancelPulses(){
    for(const pulse of pulses)clearTimeout(pulse)
    pulses=[]
  }
  function rumble(strength,duration){
    try{
      if(mode==='pad'&&pad?.vibrationActuator){
        pad.vibrationActuator.playEffect('dual-rumble',{duration,weakMagnitude:strength,strongMagnitude:strength*.63,startDelay:0})?.catch(()=>{})
      }else if(mode==='touch')navigator.vibrate?.(Math.round(duration*.73))
    }catch{}
  }
  function buzz(strength,duration){
    if(!api.haptics()||performance.now()-timeBuzz<24)return
    cancelPulses()
    timeBuzz=performance.now()
    rumble(strength,duration)
  }
  // One, two or three pulses name the target ring a beat ahead. A sweep has
  // longer strokes. A held fork gives a single light cue for the release.
  function cue(lane,sweep,charging){
    if(!api.haptics()||!['touch','pad'].includes(mode))return
    cancelPulses()
    const delay=Math.max(0,72-(performance.now()-timeBuzz))
    const count=charging?1:lane+1
    for(let i=0;i<count;i++){
      pulses.push(setTimeout(()=>{
        if(api.live()&&api.haptics())rumble(charging?.28:sweep?.6:.4,charging?24:sweep?57:32)
      },delay+i*(sweep?92:69)))
    }
  }
  return {poll,buzz,cue,method,get mode(){return mode},get holding(){return held!==null},clear(){held=null;cancelPulses()}}
}
