import { Phase,simulation,Signal } from './sim.js'
import { journal } from './storage.js'
import { Sound,effects,track } from './sound.js'
import { createStage } from './stage/index.js'
import { createHUD } from './hud.js'
import { controls } from './controls.js'
import { icon } from './ui.js'
import { rooms,scenes,bells } from './content.js'
import * as views from './views.js'

const host=document.getElementById('world')
const screen=document.getElementById('screen')
const hudEl=document.getElementById('hud')
const toast=document.getElementById('toast')
const popup=document.createElement('div')
popup.id='popup'
screen.after(popup)
popup.hidden=true
function problem(error){
  console.error(error)
  hudEl.hidden=popup.hidden=true
  screen.hidden=false;screen.inert=false
  screen.innerHTML=views.problem()
  for(const button of screen.querySelectorAll('button'))button.onclick=()=>location.reload()
}
fetch('./game.wasm').then(r=>{
  if(!r.ok)throw Error('Missing game.wasm')
  return r.arrayBuffer()
}).then(simulation).then(start).catch(problem)

function start(g) {
  const s=g.state
  const store=journal(g,matchMedia('(prefers-reduced-motion:reduce)').matches)
  const p=store.prefs
  const sound=new Sound(p)
  const hud=createHUD(hudEl,g,p)
  const stage=createStage(host,p,()=>{
    if(live()||counting())pause()
    tell('Graphics interrupted. Light mode will take over on resume.')
  })
  let page='',panel='',selected=Math.min(s.cleared,5),bellId=0,scene=0,line=0,storyMode='',storyFrom=''
  let spoken='',warmed=false,noticeTimeout,prepared=false,returnTo,interrupted=false
  let currentCount=0,anchor=0,base=0,outro=0,last=0,saveAt=0,workAt=0,leadBuzz=-1
  let listenStart=0,listenIndex=0,tapTest,forAppeal=false
  const live=()=>page==='live',counting=()=>page==='count'
  const root=()=>panel?popup:screen
  const actives=()=>s.phase===Phase.DUEL||s.phase===Phase.SONG
  function tell(text,duration=3100) {
    clearTimeout(noticeTimeout)
    toast.textContent=text;toast.className='show'
    noticeTimeout=setTimeout(()=>toast.className='',duration)
  }
  function apply(){
    document.body.dataset.reduced=p.reduced
    g.options(p.grace,+p.follow,+p.mercy)
    sound.update()
    hud.labels()
  }
  function audio(){
    interrupted=false
    if(sound.background)sound.silence(false)
    if(warmed){sound.enable();return}
    warmed=true;sound.warm()
    if(!live()&&!counting())sound.ambient()
  }
  function mute(){
    p.mute=!p.mute;apply();store.save()
    const b=screen.querySelector('[data-action=mute]')
    if(b){
      b.innerHTML=icon(p.mute?'mute':'sound')
      b.title=p.mute?'Enable sound':'Mute'
      b.setAttribute('aria-label',b.title)
    }
    if(panel==='options')open('options','flip-mute')
    tell(p.mute?'Muted':'Sound on',1300)
  }
  function interrupt(){
    interrupted=true
    if(live()||counting())pause()
    sound.silence(true)
    if(listenStart)listen(false)
    if(tapTest)close()
    if(page!=='title'){
      store.earn()
      store.save()
    }
  }
  const input=controls({
    root,live,counting,audio,input:play,act,back,mute,
    retry:()=>{if(!panel&&['pause','report'].includes(page)&&!s.fresh&&s.phase!==Phase.SONG){
      if(!s.festival||s.phase===Phase.LOST)act('retry')
    }},
    adjust,hover:()=>sound.play('tick',.24,1.41),
    labels:hud.labels,lane:()=>s.lane,charging:()=>!!s.charging,haptics:()=>p.haptics,interrupt,
    focused:()=>{if(!document.hidden){interrupted=false;sound.silence(false)}}
  })
  window.addEventListener('pagehide',interrupt)
  window.addEventListener('storage',store.current)
  window.addEventListener('pageshow',()=>{
    store.current()
    if(!document.hidden)interrupted=false
  })
  window.addEventListener('resize',()=>{
    if(prepared&&!live()&&!counting())requestAnimationFrame(()=>stage.render(s,outro?1300:0))
  })
  popup.addEventListener('input',e=>{
    if(e.target.dataset.adjust)adjust(e.target.dataset.adjust,0,+e.target.value)
  })
  function focus(el,target,reset=true){
    const targetEl=target&&el.querySelector('[data-action="'+target+'"]:not(:disabled)')
    const main=targetEl||el.querySelector('.primary:not(:disabled),[data-main]')||el.querySelector('button:not(:disabled)')
    if(reset)el.scrollTop=0
    if(input.mode==='keys'||input.mode==='pad'){
      main?.focus({preventScroll:true})
      if(!reset&&main)main.scrollIntoView({block:'nearest',inline:'nearest'})
    }
  }
  function show(name,body,target='',preserve=false){
    if(panel)close(true)
    if(name!=='forge')listenStart=0
    if(name!==page){
      input.clear()
      toast.className=''
    }
    if(spoken){sound.stopVoice();spoken=''}
    const prev=preserve?screen.scrollTop:0
    page=name;document.body.dataset.page=name
    screen.hidden=false
    hudEl.hidden=true
    screen.innerHTML=body
    screen.scrollTop=prev
    focus(screen,target,!preserve)
    if(warmed&&['title','court','forge','story','end','appeal'].includes(name)&&!listenStart)sound.ambient()
    if(name==='end')for(let i=0;i<4;i++)sound.bell(i,.32,i*.36)
  }
  function voice(key){spoken=key;sound.speak(key)}
  function showTitle(){
    show('title',views.title(g,store.valid||s.cleared||s.phase,store.available,p))
  }
  function leave(){
    prepared=false
    g.bench();store.save()
  }
  const neededBell=()=>s.levels.findIndex((level,i)=>!level&&i<s.cleared)
  function appeal(introduction=true){
    if(g.districts()!==6)return
    if(s.phase)leave()
    show('appeal',views.invitation(g))
    if(introduction)voice('bram6')
    else spoken='bram6'
  }
  function court(id=Math.min(s.cleared,5),target){
    if(s.phase)leave()
    selected=id
    show('court',views.court(g,id),target,page==='court')
  }
  function forge(id=neededBell()>=0?neededBell():bellId,target) {
    if(page!=='forge')forAppeal=page==='appeal'
    if(s.phase===Phase.WON&&s.fresh)selected=Math.min(s.cleared,5)
    if(s.phase)leave()
    bellId=Math.min(Math.max(id,0),s.cleared-1,3)
    show('forge',views.workshop(g,bellId,!!listenStart,forAppeal?6:selected),target,page==='forge')
  }
  function fromForge(){
    if(forAppeal)appeal(false)
    else court(selected)
  }
  function story(index,mode='campaign',at=0){
    if(at===0)storyFrom=page
    scene=index;line=at;storyMode=mode
    show('story',views.testimony(index,at,mode))
    voice(scenes[scene][1][line])
  }
  function finishStory(){
    if(storyMode==='archive'){
      if(storyFrom==='court')court(selected)
      else showTitle()
      open('book','story-'+scene)
    }else if(scene===0)launch(0)
    else if(scene===5)show('end',views.endStory())
    else if(scene===6)court(4,'appeal')
    else forge(scene-1)
  }
  function report(){
    if(s.phase===Phase.CALL){
      show('call',views.rooftop(s))
      if(!s.festival)voice('collector3')
    }else{
      show('report',views.result(g))
      if(s.phase===Phase.LOST)voice('bram4')
    }
  }
  function reward(){
    if(s.festival){
      if(s.festival===6&&s.phase===Phase.WON)story(6)
      else open('retire')
      return
    }
    if(s.fresh&&s.judge<=4)story(s.judge+1)
    else if(s.new_tuning){
      const next=s.seals.findIndex(x=>!x)
      court(next>=0?next:s.judge,s.new_tuning===3?'appeal':undefined)
      open('tunings','fork-'+s.new_tuning)
    }
    else if(s.fresh&&s.judge===5){
      leave();g.night(1);store.save()
      court(0);open('charter','oath-3')
    }else court(s.judge)
  }
  function open(name,target,replacing=-1){
    if(listenStart)listen(false)
    if(!panel)returnTo=document.activeElement?.dataset.action
    const prior=panel===name
    const scroll=prior?popup.querySelector('.shade')?.scrollTop||0:0
    panel=name
    let html
    if(name==='options'){
      html=views.options(p,stage.style,document.fullscreenEnabled,!!document.fullscreenElement)
    }else if(name==='book')html=views.bookcase(s)
    else if(name==='retire')html=views.retire()
    else if(name==='charter')html=views.charter(g)
    else if(name==='tunings')html=views.tuningMenu(g)
    else if(name==='scores')html=views.scorebook(g,replacing)
    else if(name==='choir-help')html=views.choirHelp()
    else if(name==='calibrate')html=views.calibrate()
    else html=views.guide()
    screen.inert=true
    popup.innerHTML=html
    popup.hidden=false
    popup.querySelector('.shade').scrollTop=scroll
    focus(popup,target,!prior)
  }
  function close(silent=false){
    if(!panel)return
    const retuned=page==='forge'&&['charter','tunings','scores'].includes(panel)
    if(panel==='calibrate'){
      stopTest()
      if(!silent){open('options','calibrate');return}
    }
    popup.hidden=true;popup.replaceChildren()
    panel='';screen.inert=false
    if(!silent){
      if(retuned)forge(bellId,returnTo)
      else focus(screen,returnTo,false)
    }
  }
  function adjust(key,direction,value){
    const [,min,max,step,unit]=views.ranges[key]
    p[key]=Math.max(min,Math.min(max,value??(p[key]+direction*step)))
    const range=popup.querySelector('[data-adjust='+key+']')
    if(range){
      range.value=p[key]
      range.parentElement.querySelector('output').textContent=p[key]+unit
    }
    sound.update()
    store.save()
  }
  function listen(on){
    listenStart=on?performance.now()+85:0
    listenIndex=0
    if(on)sound.stopMusic()
    else sound.ambient()
    if(page==='forge')forge(bellId,'listen')
  }
  function updateListen(now){
    const at=listenStart+listenIndex*500
    if(now<at-70)return
    const index=listenIndex++%8,delay=Math.max(0,(at-now)*.001)
    const bits=g.mask(index+1)
    sound.play('tick',.36,index===0?1.14:.83,delay)
    const section=screen.querySelector('.instruments')
    for(let i=0;i<4;i++)if(bits&(1<<i))sound.bell(i,.47,delay)
    for(const [i,b] of Array.from(section.children).entries()){
      b.classList.toggle('ringing',!!(bits&(1<<i)))
    }
    screen.querySelectorAll('.slot').forEach((el,i)=>el.classList.toggle('heard',i===index))
  }
  async function beginTest(){
    if(!sound.ctx||p.mute||!p.fx||!p.volume){tell('Turn on sound and effects first.');return}
    open('calibrate')
    sound.quiet()
    const click=await sound.load('bowl')
    if(panel!=='calibrate')return
    if(!click){close();tell('Calibration needs the bell sound.');return}
    tapTest={start:performance.now()+360,n:0,taps:[],last:-1}
  }
  function stopTest(){
    tapTest=null;sound.quiet()
    if(['forge','court','title'].includes(page))sound.ambient()
  }
  function dial(message){
    const el=document.getElementById('tap-dial')
    const count=tapTest.taps.length
    el.style.setProperty('--progress',count*45+'deg')
    el.querySelector('b').textContent=message
    el.querySelector('span').textContent=count+' / 8'
  }
  function calibration(now){
    const test=tapTest
    const at=test.start+test.n*625
    if(now>=at-100){
      sound.play('bowl',.66,1,(at-now)/1000)
      test.n++
      if(test.n===3)dial('Tap')
    }
  }
  function tap(){
    if(!tapTest)return
    const elapsed=performance.now()-tapTest.start
    const n=Math.round(elapsed/625)
    if(n<2||n===tapTest.last)return
    tapTest.last=n
    const taps=tapTest.taps
    taps.push(elapsed-n*625)
    dial('Tap')
    if(taps.length===8){
      taps.sort((a,b)=>a-b)
      const lead=Math.max(-300,Math.min(300,Math.round((taps[3]+taps[4])/10)*5))
      p.latency=lead;store.save();close()
      tell('Audio lead set to '+lead+' ms')
    }
  }
  function back(){
    if(panel){close();return}
    if(live()||counting()){pause();return}
    if(page==='pause')resume()
    else if(page==='court')showTitle()
    else if(page==='appeal')court(selected,'appeal')
    else if(page==='forge')fromForge()
    else if(page==='story')finishStory()
    else if(page==='end')act('encore')
    else if(page==='call')act('perform')
    else if(page==='report')s.phase===Phase.WON?reward():s.festival?act('quit'):court(s.judge)
    else if(page==='title')open('options')
  }
  function act(action,button){
    if(action==='reload'){location.reload();return}
    if(store.stale)return
    if(action!=='tap'&&action!=='mute')sound.play('tick',.34,action==='back'?.72:1.26)
    const [verb,key,choice]=action.split('-'),id=Number(key)
    switch(action){
      case 'back':back();return
      case 'mute':mute();return
      case 'enter':
        if(s.phase)resume()
        else if(!s.cleared)launch(0)
        else if(neededBell()>=0)forge()
        else court()
        return
      case 'court':
        if(page==='forge')fromForge()
        else court(page==='pause'||page==='report'?s.judge:undefined)
        return
      case 'duel':launch(selected);return
      case 'appeal':appeal();return
      case 'procession':if(g.festival())begin(false);return
      case 'retire':open('retire');return
      case 'quit':court(s.judge,'appeal');return
      case 'retry':
        if(s.festival){if(s.phase===Phase.LOST&&g.festival())begin(false)}
        else launch(s.judge)
        return
      case 'pause':pause();return
      case 'resume':resume();return
      case 'replay':sound.speak(spoken);return
      case 'prologue':
        if(s.cleared||s.phase)open('book','story-0')
        else story(0)
        return
      case 'book':open('book','story-'+Math.min(s.cleared,5));return
      case 'next-line':
        if(line<scenes[scene][1].length-1)story(scene,storyMode,line+1)
        else finishStory()
        return
      case 'skip':finishStory();return
      case 'reward':reward();return
      case 'perform':if(g.song())begin(false);return
      case 'encore':court(5);open('charter','oath-'+s.oath);return
      case 'night':
        g.night(+!s.night);store.save();court(selected,'night')
        sound.play('bowl',.42,s.night?.68:1.28);return
      case 'forge':forge();return
      case 'inlay':{
        store.earn()
        if(!g.inlay(bellId))return
        store.save()
        sound.bell(bellId,.62)
        if(s.lead)sound.bell(bellId,.51,.28,1.5)
        forge(bellId,'inlay')
        tell(s.lead?bells[bellId].name+' leads the choir.':'No lead bell selected.')
        return
      }
      case 'cast':{
        store.earn()
        const level=g.cast(bellId)
        if(!level)return
        store.save()
        sound.play('hammer',.68,.94)
        sound.bell(bellId,.74,.145)
        input.buzz(.72,91)
        forge(bellId,level===1?'court':level===2?'voice-1':level===5?'inlay':'cast')
        const bell=screen.querySelector('.chosen')
        bell.classList.add('forged')
        tell(level===1?bells[bellId].name+' now strikes on beat '+s.slots[bellId]+'.':level===2?'New engraving · '+bells[bellId].voice[1]:'Tempered to level '+level)
        return
      }
      case 'listen':listen(!listenStart);return
      case 'how':case 'options':case 'choir-help':open(action);return
      case 'charter':open(action,'oath-'+s.oath);return
      case 'tunings':open(action,'fork-'+s.tuning);return
      case 'scores':open('scores');return
      case 'calibrate':beginTest();return
      case 'tap':tap();return
      case 'full':
        Promise.resolve(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())
          .then(()=>{if(panel==='options')open('options','full')})
          .catch(()=>tell('Full screen is unavailable on this display.'))
        return
    }
    switch(verb){
      case 'replace':open('scores','cancel-'+id,id);return
      case 'cancel':open('scores','replace-'+id);return
      case 'write':
        if(g.write_score(id)){
          sound.play('key',.44)
          open('scores','read-'+id)
          const result='Saved on page '+(id+1)
          popup.querySelector('.kicker').textContent=result
          document.getElementById('announce').textContent=result
        }
        break
      case 'read':
        if(g.read_score(id)){
          close()
          tell('Playing the arrangement on page '+(id+1)+'.')
          listen(true)
        }
        break
      case 'story':story(id,'archive');break
      case 'vote':if(g.vote(id))begin(false);return
      case 'pick':court(id,action);break
      case 'bell':
        if(s.levels[id])sound.bell(id)
        forge(id,action);break
      case 'slot':
        if(g.arrange(bellId,id)){
          sound.bell(bellId,.64)
          forge(bellId,action)
        }
        break
      case 'voice':
        if(g.engrave(bellId,id)){sound.bell(bellId,.54,0,id?1.122:1);forge(bellId,action)}
        break
      case 'oath':
        if(g.charter(id)){sound.bell(id);open('charter',action)}
        break
      case 'fork':
        if(g.tune(id)){sound.bell(id);open('tunings',action)}
        break
      case 'flip':
        if(views.toggles.includes(key))p[key]=!p[key]
        apply()
        if(key==='haptics'&&p.haptics)input.buzz(.65,82)
        open('options',action)
        break
      case 'set':
        if(key==='quality')p.quality=choice
        if(key==='grace')p.grace=Number(choice)
        apply()
        open('options',action)
        break
    }
    store.save()
  }
  function launch(id){
    if(!g.start(id)){forge();return}
    begin(false)
  }
  function resume(){
    begin(true)
  }
  async function begin(resuming){
    sound.quiet()
    prepared=false
    show('loading',views.busy())
    store.save()
    const background=new Image()
    background.src='../art/'+(s.festival?'jubilee':rooms[s.judge])+'.webp'
    host.style.setProperty('--room','url("'+background.src+'")')
    const music=s.phase===Phase.SONG?'vigil':track(s.judge,s.festival)
    try {
      await Promise.all([stage.prepare(s),background.decode().catch(()=>{}),
        Promise.race([sound.prepare([...effects,music]),new Promise(r=>setTimeout(r,6200))])])
    }catch(err){
      if(p.quality!=='canvas'){
        p.quality='canvas'
        try{await stage.prepare(s)}
        catch{problem(err);return}
      }else{problem(err);return}
    }
    if(!store.current())return
    prepared=true
    if(!actives()){
      stage.render(s,1400)
      report()
      return
    }
    screen.hidden=true
    hud.begin()
    // Combat precedes the menus in reading order. Move the keyboard's focus
    // here so the next Tab reaches the HUD instead of leaving the page.
    if(input.mode==='keys')hudEl.focus({preventScroll:true})
    input.clear()
    outro=0;leadBuzz=-1
    currentCount=0
    base=s.at
    const now=performance.now()
    last=now
    const lead=resuming?Math.max(1.48,s.period*.003):.16
    anchor=now+(sound.count(s,lead)??lead*1000)
    if(resuming){
      page='count'
      for(let i=0;i<3;i++)sound.play('tick',.62,i===2?1.34:.94,lead*i/3)
    }else page='live'
    document.body.dataset.page=page
    if(interrupted||document.hidden)pause()
  }
  function pause(){
    if(!live()&&!counting())return
    sound.quiet()
    show('pause',views.pause(s))
    store.save()
  }
  function signal(previous){
    if(previous===s.serial)return
    sound.react(s)
    const key=s.signal
    const impact=key===Signal.HURT||key===Signal.RIPOSTE
    input.buzz(impact?.84:.41,impact?112:39)
  }
  function advance(now){
    const prev=s.serial
    const time=base+Math.max(0,now-anchor)*p.speed/100
    g.tick(Math.round(time))
    signal(prev)
    // The simulation folds long practice sessions by complete measures.
    if(s.at<time-100&&actives()){
      base=s.at;anchor=now+(sound.count(s)??80)
    }
    if(live()&&!actives())finish(now)
    if(live()){
      const due=s.charging?s.goal:s.next
      if(due!==leadBuzz&&due-s.at<=s.period&&due-s.at>0){
        leadBuzz=due;input.cue(s.cue%10,Math.floor(s.cue/10)===2,s.charging)
      }
      sound.beat(g)
    }
  }
  function play(key){
    if(!live())return
    const now=performance.now()
    advance(now)
    if(!live())return
    const prev=s.serial,lane=s.lane
    g.input(key)
    if(s.lane!==lane)sound.play('tick',.45,.93+.09*s.lane)
    signal(prev)
    if(!actives())finish(now)
  }
  function finish(now){
    page='outro';document.body.dataset.page=page
    outro=now
    input.clear()
    sound.stopMusic()
    if(s.phase===Phase.LOST)sound.play('toll',.62,.55,.12)
    else {
      sound.play('crash',s.judge===4&&s.phase===Phase.WON?.36:.78,.89,.065)
      for(let i=0;i<4;i++)if(i===0||s.levels[i])sound.bell(i,.55,.25+i*.105)
    }
    store.save()
    hud.render()
  }
  function income(){
    if(!store.earn())return
    screen.querySelectorAll('[data-metal]').forEach(el=>el.textContent=String(s.metal))
    const upgrade=screen.querySelector('[data-price]')
    if(upgrade&&s.metal>=+upgrade.dataset.price)upgrade.disabled=false
  }
  function frame(now){
    if(store.stale){
      if(page!=='elsewhere'){
        prepared=false
        show('elsewhere',views.elsewhere())
        sound.quiet()
      }
      input.poll(now)
      requestAnimationFrame(frame)
      return
    }
    if(last&&now-last>2000&&live())pause()
    last=now
    input.poll(now)
    if(counting()){
      if(now>=anchor){
        page='live';document.body.dataset.page=page
        hud.count(0)
        if(s.charging&&!input.holding)play(4)
      }else{
        const n=Math.min(3,Math.ceil((anchor-now)/Math.max(493,s.period)))
        if(n!==currentCount){currentCount=n;hud.count(n)}
        stage.render(s)
      }
    }
    if(live()){
      advance(now)
      hud.render()
      stage.render(s)
    }else if(page==='outro'){
      stage.render(s,now-outro)
      if(now-outro>(p.reduced?550:1430))report()
    }else if(listenStart)updateListen(now)
    if(tapTest)calibration(now)
    if(now>workAt){income();workAt=now+1000}
    if(now>saveAt&&page!=='title'&&!document.hidden){store.save();saveAt=now+4750}
    requestAnimationFrame(frame)
  }
  apply()
  showTitle()
  if(store.away)tell('Your forge earned '+store.away+' metal while you were away.',4700)
  requestAnimationFrame(frame)
}
