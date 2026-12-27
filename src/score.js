// The site is a small, playable instrument. Its parts use the same four
// shield-bell samples and pitches as the choir you carry into court.
import { Sound } from './sound.js'
import { cast,lines,bells } from './content.js'
import { icon,filings,key } from './ui.js'

const $=id=>document.getElementById(id)
const all=q=>[...document.querySelectorAll(q)]
const prefs={volume:85,voices:96,fx:84,music:80,mute:false}
const sound=new Sound(prefs,'audio/')
const tones=all('[data-tone]')
const lamps=['#91e6d4','#e88f60','#f3cc7d','#e4baf6']
const interval=500
const secret=[2,2,1,3,3,2,1,2]
let phrase=[1,2,3,2,1,3,2,4]
let writing=0,rolling=false,solved=false,history=[],cursor=0
let transport,pending,showTimer,pageLine='iona',performing=false,session=0
const lit=new WeakMap()
const tickets=new Set()
const score=$('score'),drawer=$('secret'),clue=$('clue'),concert=$('unlisted')
const video=$('film'),trailer=$('trailer'),lightbox=$('lightbox')

document.querySelector('.hero-sky').insertAdjacentHTML('beforeend',filings(53))
for(const el of all('[data-i]'))el.outerHTML=icon(el.dataset.i,+el.dataset.size||22)
function later(fn,delay){
  const id=setTimeout(()=>{tickets.delete(id);fn()},delay)
  tickets.add(id)
}
function voice(){
  if(!sound.ctx)sound.enable()
  else if(sound.ctx.state==='suspended')sound.enable()
}
function warm(){
  voice()
  pending=sound.prepare(['bell','bowl','key','tick','drum','ting','toll'])
}
function describe(text){
  $('ear').textContent=text
}
function mute(){
  prefs.mute=!prefs.mute
  const button=$('toggle-sound')
  button.setAttribute('aria-pressed',String(prefs.mute))
  button.innerHTML=icon(prefs.mute?'mute':'sound')
  button.title=prefs.mute?'Unmute the instruments':'Mute the instruments'
  button.setAttribute('aria-label',button.title)
  sound.update()
  if(prefs.mute)sound.stopVoice()
}
$('toggle-sound').addEventListener('click',mute)

const tape=score.querySelector('.score-tape')
const slots=Array.from({length:8},(_,i)=>{
  const slot=document.createElement('button')
  slot.type='button'
  slot.innerHTML='<i></i>'
  slot.addEventListener('click',()=>{
    warm()
    writing=i
    draw()
    if(phrase[i])strike(phrase[i])
    describe('Beat '+(i+1)+' selected. Strike a bell to replace it.')
  })
  tape.append(slot)
  return slot
})
function draw(){
  for(let i=0;i<slots.length;i++){
    const slot=slots[i], note=phrase[i]
    slot.classList.toggle('selected',writing===i)
    slot.setAttribute('aria-pressed',String(writing===i))
    slot.setAttribute('aria-label','Beat '+(i+1)+(note?' · '+bells[note-1].name:' · Rest')+'. Select this beat')
    slot.title='Beat '+(i+1)+(note?' · '+bells[note-1].name:' · Rest')
    slot.dataset.note=note
    slot.style.setProperty('--pitch',note)
    slot.style.setProperty('--lamp',lamps[note-1]||'#98764e')
  }
}
function flash(k){
  const el=tones[k-1]
  el.classList.remove('ring')
  void el.offsetWidth
  el.classList.add('ring')
  clearTimeout(lit.get(el))
  lit.set(el,setTimeout(()=>el.classList.remove('ring'),870))
  el.style.setProperty('--lamp',lamps[k-1])
}
async function strike(k){
  flash(k)
  if(prefs.mute)return
  const started=performance.now(),take=session
  await pending
  if(take===session&&performance.now()-started<1500)sound.bell(k-1,.76)
}
function hit(k){
  if(performing)return
  warm()
  strike(k)
  phrase[writing]=k
  const beat=writing
  writing=(writing+1)%8
  draw()
  describe(bells[k-1].name+' on beat '+(beat+1))
  history.push(k)
  if(history.length>8)history.shift()
  if(!solved&&history.length===8&&history.every((note,i)=>note===secret[i]))unlock()
}
for(const b of tones){
  b.addEventListener('pointerdown',e=>{
    if(e.button!==0)return
    if(b.hasPointerCapture?.(e.pointerId))b.releasePointerCapture(e.pointerId)
    hit(+b.dataset.tone)
  })
  b.addEventListener('pointerenter',e=>{
    if(e.buttons===1&&e.pointerType==='mouse')hit(+b.dataset.tone)
  })
  // Keyboard and switch-control activations synthesize a click without a pointer.
  b.addEventListener('click',e=>{if(e.detail===0)hit(+b.dataset.tone)})
}
const listen=$('listen')
function listening(on){
  rolling=on
  listen.setAttribute('aria-pressed',String(on))
  listen.innerHTML=on?icon('pause',16)+' Pause':icon('play',17)+' Play loop'
}
function stop(){
  session++
  clearTimeout(transport)
  clearTimeout(showTimer)
  for(const id of tickets)clearTimeout(id)
  tickets.clear()
  sound.quiet()
  performing=false
  score.classList.remove('performing')
  for(const slot of slots)slot.classList.remove('here')
  listening(false)
  concert.innerHTML=icon('bell',29)+' Ring the hidden chime'
}
async function loop(){
  if(rolling||performing){stop();return}
  if(!phrase.some(Boolean)){describe('Choose a bell first.');tones[0].focus();return}
  stop()
  warm()
  listening(true)
  const take=session
  await pending
  if(!rolling||take!==session)return
  cursor=0
  let next=performance.now()+55
  function tick(){
    if(!rolling)return
    const wait=next-performance.now()
    const i=cursor%8,k=phrase[i]
    if(k)sound.bell(k-1,.63,Math.max(0,wait*.001))
    sound.play('tick',i===0?.32:.19,i===0?.84:1.23,wait*.001)
    if(i===0||i===4)sound.play('drum',.34,1,wait*.001)
    later(()=>{
      slots.forEach((b,j)=>b.classList.toggle('here',i===j))
      if(k)flash(k)
    },Math.max(0,wait))
    next+=interval;cursor++
    transport=setTimeout(tick,Math.max(0,next-performance.now()-90))
  }
  tick()
}
listen.addEventListener('click',loop)
$('clear').addEventListener('click',()=>{
  stop()
  phrase.fill(0);writing=0;history=[]
  draw();describe('Phrase cleared')
})
function hint(){
  drawer.hidden=false
  clue.setAttribute('aria-expanded','true')
  concert.hidden=!solved
  $('hint-text').textContent=solved?'“I kept one bell off the books. Go on. Ring it.”':'“Try these eight strikes on the bells above. 2 2 1 3 · 3 2 1 2.”'
  drawer.scrollIntoView({block:'nearest'})
}
function fold(){
  drawer.hidden=true
  clue.setAttribute('aria-expanded','false')
  if(performing)stop()
}
clue.setAttribute('aria-controls','secret')
clue.setAttribute('aria-expanded','false')
clue.addEventListener('click',()=>drawer.hidden?hint():fold())
$('fold').addEventListener('click',()=>{fold();clue.focus({preventScroll:true})})
async function unlock(){
  solved=true;stop()
  score.classList.add('solved')
  hint()
  describe('You found Kit’s hidden chime.')
  const take=session
  await pending
  if(take!==session||drawer.hidden||prefs.mute)return
  sound.play('ting',.48,.79)
  sound.speak('offbook')
}
async function perform(){
  if(performing){stop();return}
  stop();warm()
  const take=session
  performing=true
  score.classList.add('performing')
  concert.innerHTML=icon('pause',24)+' End the song'
  await sound.prepare(['vigil','toll','bowl','key','bell'])
  if(!performing||session!==take)return
  sound.play('toll',.52,.746)
  sound.play('vigil',.83,1,.12,'music')
  const answer=[...secret,4,3,2,1,3,4,3,2,...secret,1,4,1,2,3,2,1,1]
  answer.forEach((note,i)=>{
    const at=.12+i*.625
    sound.bell(note-1,.59,at)
    if(i%4===0)sound.bell(i%8===0?0:2,.41,at+.3125,.5)
    later(()=>{
      flash(note)
      slots.forEach((b,n)=>b.classList.toggle('here',i%8===n))
    },at*1000)
  })
  showTimer=setTimeout(stop,21100)
}
concert.addEventListener('click',perform)
draw()

const gallery=[
  ['duel','Catch the hammer','Stand on the marked ring. Parry when the points meet. Hold, then release on the next beat for a riposte.','Iona parries the Usher on three circular bronze rings above a furnace.'],
  ['sweep','Dodge the sweep','Two rings burn red. Step onto the shield ring and let the Bailiff’s blade pass. Your next catch hits harder.','The Bailiff swings a massive cleaver as two red bands and a turquoise escape route light up.'],
  ['choir','Cast a counterbeat','Cast each captured blow into a shield-bell. Place it on one of eight beats to strike for you. Match its pulse to ring the whole choir.','Four shield-bells hang in the workshop above their eight-beat score.'],
  ['roof','Call the strike','Bring all four bells to the roof. Break the Collector’s armor, play the closing song and earn an encore in ash.','Iona’s four shield-bells fire together at the High Collector over the city at sunset.']
]
let index=0
function photograph(i){
  index=(i+gallery.length)%gallery.length
  const [image,title,info,alt]=gallery[index]
  $('shot').src='media/'+image+'.webp'
  $('shot').alt=alt
  $('shot-title').textContent=title
  $('shot-info').textContent=info
  $('counter').textContent='0'+(index+1)+' / 04'
  if(lightbox.open){
    $('big').src=$('shot').src
    $('big').alt=alt
    $('big-title').textContent=title
  }
}
for(const prefix of ['','big-']){
  $(prefix+'next').addEventListener('click',()=>photograph(index+1))
  $(prefix+'prev').addEventListener('click',()=>photograph(index-1))
}
document.querySelector('.image-view').addEventListener('click',()=>{
  if(!lightbox.showModal)return
  lightbox.showModal();photograph(index)
})
for(const dialog of [lightbox,trailer]){
  dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close())
  dialog.addEventListener('click',e=>{
    if(e.target===dialog){
      const r=dialog.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom||e.clientY<r.top)dialog.close()
    }
  })
}
let firstScreening=true
document.querySelector('.watch').addEventListener('click',e=>{
  if(!trailer.showModal)return
  e.preventDefault();stop()
  trailer.showModal()
  video.muted=prefs.mute
  // WebKit can leave even the default track disabled. Open with captions
  // once, then respect changes made in the native video controls.
  if(firstScreening&&video.textTracks[0]){
    video.textTracks[0].mode='showing'
    firstScreening=false
  }
  video.play().catch(()=>{})
})
trailer.addEventListener('close',()=>video.pause())

const witnesses={iona:'iona1',bram:'bram1',kit:'kit1',collector:'collector1'}
function speak(explicit=false){
  stop()
  if(prefs.mute&&!explicit)return
  if(prefs.mute)mute()
  voice()
  sound.speak(witnesses[pageLine])
}
for(const control of all('[data-actor]')){
  control.addEventListener('click',()=>{
    for(const other of all('[data-actor]'))other.setAttribute('aria-pressed',String(control===other))
    pageLine=control.dataset.actor
    $('spoken').textContent='“'+lines[witnesses[pageLine]]+'”'
    $('speaker').textContent=cast[pageLine][0]
    $('job').textContent=cast[pageLine][1]
    $('voices').dataset.scene=pageLine
    speak()
  })
}
$('speak').addEventListener('click',()=>speak(true))

const keyboard=$('keymap').innerHTML
function controls(method){
  const pointer=method==='pointer'
  const names=['Step','Parry','Riposte','Menus','Pause or back']
  const values=pointer?[
    'Tap Inner, Middle or Outer',
    'Press the fork or the fighting floor',
    'Hold the parry and let go on the next beat',
    'Tap a button. Scroll to see more options.',
    'Use Pause or the back arrow'
  ]:[
    'D-pad, left stick or shoulder buttons',
    key('A')+' or '+key('RT'),
    'Hold the parry and release on the next beat',
    'D-pad to move, bumpers to cycle, '+key('A')+' to select',
    key('B')+' or '+key('Menu')
  ]
  $('keymap').innerHTML=method==='keys'?keyboard:names.map((name,i)=>'<div><dt>'+name+'</dt><dd>'+values[i]+'</dd></div>').join('')
  for(const b of all('[data-method]'))b.setAttribute('aria-pressed',String(b.dataset.method===method))
}
for(const b of all('[data-method]'))b.addEventListener('click',()=>controls(b.dataset.method))
if(matchMedia('(pointer:coarse)').matches)controls('pointer')
window.addEventListener('keydown',e=>{
  if(trailer.open||e.metaKey||e.altKey||e.ctrlKey)return
  if(lightbox.open){
    if(e.key==='ArrowRight')photograph(index+1)
    if(e.key==='ArrowLeft')photograph(index-1)
    return
  }
  if(e.repeat)return
  if(/^[1234]$/.test(e.key)){e.preventDefault();hit(+e.key)}
  if(e.key==='Escape'){stop();fold()}
})
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stop();video.pause()}
})
window.addEventListener('pagehide',stop)
