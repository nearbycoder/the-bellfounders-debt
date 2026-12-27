import { icon,button,iconButton,primary,key,link,portrait,wordmark,sigil,rule,filings } from './ui.js'
import { tunings,charters,cast,scenes,names,lanes,places,teachings,lore,bells,romans,lines,coffee } from './content.js'
const back=()=>button('back',icon('left',18)+'Back','text-btn back')
const gear=()=>iconButton('options','Settings','gear')
const tag=(t)=>`<div class="kicker">${t}</div>`
const support=()=>`<div class="menu-links">${link('../','Foundry site')}${link(coffee,'Buy me a coffee',true)}</div>`
const book=()=>iconButton('book','Testimony','book')
const star=(n,k=3)=>`<span class="rank" role="img" aria-label="${n} of ${k} seals">${Array.from({length:k},(_,i)=>`<i class="${i<n?'earned':''}"></i>`).join('')}</span>`
const metal=s=>`<span class="purse" title="Metal from your working forge">${icon('metal',23)}<strong data-metal>${s.metal}</strong><span>metal</span></span>`
const row=(a,b)=>`<div class="row"><span>${a}</span><strong>${b}</strong></div>`
const btn=(act,label,ico='',cls='secondary')=>button(act,(ico?icon(ico,19):'')+label,cls)
const go=(act,label)=>primary(act,label,'arrow','go')
const next=(s)=>Math.min(s.cleared,5)
const head=(title,right='')=>`<header class="page-head">${back()}<h2>${title}</h2><div class="side">${right}</div></header>`
const modal=(title,body,eyebrow='',name='')=>`<div class="shade"><section class="modal ${name}">
  <div class="modal-heading"><div>${eyebrow?tag(eyebrow):''}<h2>${title}</h2></div>${iconButton('back','Back','close')}</div>
  ${body}
</section></div>`
const badge=(level)=>level?romans[level-1]:''
function leadControl(g,i){
  const cost=g.inlay_price(i), chosen=g.state.lead===i+1
  const actions=['Perfect hammer catch','Safe sweep','Perfect first tap of a pair','Full seal riposte']
  const label=cost?'Inlay '+icon('metal',19)+cost:chosen?'Leading '+icon('check',18):'Set as lead'
  const attrs=cost?g.state.metal<cost?'disabled data-price="'+cost+'"':'':'aria-pressed="'+chosen+'"'
  return `<div class="upgrade inlay">${button('inlay',label,'secondary',attrs)}<small>${actions[i]} → ring next beat with +${g.inlayBonus(i)} damage.</small></div>`
}
export function voiceblock(keyValue){
  const id=keyValue.replace(/\d+/,'')
  return `<div class="quote">${portrait(id)}<div class="spoken"><div class="label">${cast[id][0]} <span>${cast[id][1]}</span></div><blockquote>“${lines[keyValue]}”</blockquote></div>${iconButton('replay','Replay line','sound','replay')}</div>`
}

export function title(g,saved,storage,prefs){
  const s=g.state
  const any=s.cleared||s.phase
  const label=s.festival?'Resume the festival':s.phase===1||s.phase===3?'Resume duel':s.phase?'Continue':s.cleared?'Return to court':'Enter the court'
  return `<section class="title-screen">
    ${filings()}
    <div class="title-controls">${iconButton('mute',prefs.mute?'Enable sound':'Mute',prefs.mute?'mute':'sound')}${gear()}</div>
    <div class="title-inner">
      ${sigil(48)}
      <h1 aria-label="The Bellfounder’s Debt">${wordmark}</h1>
      <p class="tagline">${any?s.run_wins?'One morning, all our own.':s.cleared===6?'Night Court is in session.':s.cleared>=5?'The people keep the time.':'Your bells remember.':'One shift owed. Forty years worked.'}</p>
      <div class="title-actions">${go('enter',label)}${btn('how','How to play','book','text-btn')}${btn('prologue',any?'Testimony':'Hear the charge','sound','text-btn')}</div>
    </div>
    <footer class="title-footer">${support()}${!storage?'<small>Storage blocked · progress lasts this visit</small>':saved?'<small>Progress saved on this device</small>':''}</footer>
  </section>`
}

export function court(g,id){
  const s=g.state, open=next(s), needed=g.count()<Math.min(4,s.cleared)
  const canStart=id<=open&&(!needed||id<open)
  const list=names.map((name,j)=>{
    const unlocked=j<=open
    return button('pick-'+j,`<span class="court-id">${unlocked?romans[j]:icon('lock',17)}</span>
      <b>${unlocked?name:'Sealed'}</b>${unlocked&&s.cleared>j?star(s.night?s.seals[j]:s.medals[j]):j===open?'<span class="new-dot">New</span>':''}`,
    'case '+(j===id?'active':''),unlocked?`aria-pressed="${j===id}"`:'disabled')
  }).join('')
  return `<section class="bench-page">
    ${head(s.night?'Night Court':'Court of Hours',metal(s)+book()+gear())}
    <div class="court-layout">
      <nav class="docket" aria-label="Choose a duel">${list}</nav>
      <article class="challenge">
        <div class="judge-art" aria-hidden="true"><div class="instrument-rim"></div><img src="../art/creditor${id}.webp" alt=""></div>
        <div class="challenge-text">
          ${tag(places[id]+' · '+Math.round(60000/Math.floor(g.tempo(id)*(s.night?.9:1)))+' BPM')}
          <h3>${names[id]}</h3>
          <p>${teachings[id]}</p>
          ${s.cleared>id?`<div class="best">Best ${s.records[id].toLocaleString('en-US')} · ${s.victories[id]} won</div>`:''}
        </div>
      </article>
      <div class="court-actions">
        ${s.cleared>=6?btn('night',s.night?'Day court':'Night Court','sparkle','text-btn'):''}
        ${s.cleared>=5?btn('charter','Charter','seal','text-btn'):''}
        ${s.cleared?btn('forge',needed?'New casting':'Shield choir','bell'):btn('how','Controls','pad')}
        ${canStart?go('duel',id===5?'Play encore':'Begin duel'):go('forge','Cast a bell')}
      </div>
    </div>
    ${s.night?g.districts()===6?`<div class="invitation">${btn('appeal','The Last Appeal','sparkle','text-btn')}<span>Festival · ${s.run_best?('Best '+s.run_best+' / 6'):'Six duels, one life bar'}</span></div>`:
      `<p class="night-note">${g.districts()} / 6 districts free · Clear new districts to unlock fork tunings.</p>`:''}
  </section>`
}

export function workshop(g,index,playing,judge) {
  const s=g.state, count=g.count(), level=s.levels[index], bell=bells[index]
  const cost=g.price(index),slot=s.slots[index], engr=s.engraving[index]
  const accessible=index<s.cleared, nextBell=count<Math.min(s.cleared,4)
  const actions=['Rest','Hammer','Sweep','Pair','Seal','','Release']
  const preview=Array.from({length:8},(_,i)=>{
    const n=g.opener(judge,i+1)
    const label=actions[n]
    return `<span role="img" class="opening-mark hint-${n}" title="${label}" aria-label="Beat ${i+1} · ${label}">${n?icon(['','strike','ward','pair','seal','','fork'][n],19):'·'}</span>`
  }).join('')
  const stage=bells.map((b,i)=>button('bell-'+i,`
    <span class="hanging">
      <img alt="" src="../art/bell${i}.webp">
    </span>
    <span class="bell-name">${s.cleared>i?b.name:'Sealed'} <small>${badge(s.levels[i])}</small>${s.lead===i+1?'<span class="lead-star" title="Lead bell">✦<span class="sr"> Lead</span></span>':''}</span>
  `,'instrument '+(i===index?'chosen ':'')+(s.levels[i]?'cast':'waiting'),i>=s.cleared?'disabled':`aria-pressed="${i===index}"`)).join('')
  const points=Array.from({length:8},(_,i)=>{
    const mask=g.mask(i+1)
    const voices=bells.map((b,j)=>mask&(1<<j)?b.name:'').filter(Boolean)
    return button('slot-'+(i+1),`<b>${i+1}</b><span class="pegs">${bells.map((b,j)=>mask&(1<<j)?`<i class="peg peg-${j}"></i>`:'').join('')}</span>`,
      'slot '+(slot===i+1&&level?'tuned':''),level?`aria-label="Beat ${i+1}${voices.length?', '+voices.join(' and '):''}" aria-pressed="${slot===i+1}"`:'disabled')
  }).join('')
  let power=0
  for(let i=1;i<=8;i++)power+=g.power(i)
  return `<section class="bench-page workshop">
    ${head('Shield choir',metal(s)+gear())}
    <div class="choir-body">
      <div class="casting">
        <div class="beam"></div><div class="instruments">${stage}</div>
        <div class="score-board">
          <div class="measure-head">
            ${tag(level?'Set '+bell.name+'’s beat':'The counterbeat')}
            ${button('listen',icon(playing?'pause':'play',16)+(playing?'Stop':'Listen'),'text-btn',count?'':'disabled')}
          </div>
          <div class="eight">${points}</div>
          <div class="measure-desc">${level?`<span>Beat ${slot} · ${g.power(slot)} damage</span><span>${power} every 8 beats</span>`:'Cast the captured attack to add its voice.'}</div>
          ${level?`<div class="opening">
            <div class="opening-title"><span>${judge===6?'The Last Appeal':names[judge]} · First 8 beats</span>${btn('tunings',tunings[s.tuning].name+' +'+g.bonus(s.tuning),'fork','text-btn')}</div>
            <div class="opening-marks">${preview}</div>
            <div class="opening-hint">Match a bell to a move for Unison. ${icon('fork',15)} marks a release.</div>
          </div>`:''}
        </div>
      </div>
      <article class="tune">
        ${tag(level?bell.verse+' · Level '+level+' of 5':bell.attack+' captured')}
        <h3>${bell.name}</h3>
        ${level?`<div class="engraving">${bell.voice.map((v,i)=>button('voice-'+i,(level===1&&i===1?icon('lock',14):'')+v,'choice '+(engr===i?'on':''),level<2&&i===1?'disabled':`aria-pressed="${engr===i}"`)).join('')}</div>`:''}
        <p>${level?'': 'A shield-bell that follows you into every duel. '}${bell.about[engr]}</p>
        <div class="forge-stats">${level?row('Base damage',level)+row('Forge yield',g.rate()*2+' metal / min'):row('First casting','Free')}</div>
        ${!level&&accessible?primary('cast','Cast '+bell.name,'bell'):
          cost<0?leadControl(g,index):
          `<div class="upgrade">${button('cast','Temper '+icon('metal',19)+cost,'secondary',s.metal<cost?'disabled data-price="'+cost+'"':'')}<small>+1 damage · ${level===1?'Unlock '+bell.voice[1]:level===4?'Unlock inlay':'+2 metal / min'}</small></div>`}
      </article>
    </div>
    <div class="bench-bot">
      ${btn('choir-help','Choir guide','book','text-btn')}
      ${count>=2?btn('scores','Scorebook','music','text-btn'):''}
      ${s.cleared>=5?btn('charter','Charter','seal','text-btn'):''}
      ${nextBell?level?go('forge','Cast next bell'):'':go('court',judge===6?'The Last Appeal':s.cleared===5?'To the encore':'Choose duel')}
    </div>
  </section>`
}

export function choirHelp(){
  return modal('The choir',`<div class="rules">
    <p>Pick a bell and choose one of eight beats. It rings on its own every time that beat comes around, even if you dodge.</p>
    <p><b>Chords</b> add two damage when bells share a beat. Place Braid one beat after another bell for its echo. Try moving Anvil onto a crowded beat or freeing it to strike alone.</p>
    <p><b>Unison</b> rewards a perfect catch, a full riposte or a safe sweep on a bell’s beat. Fill the marks and release a riposte to sound the whole choir. Each peal earns two more metal on victory.</p>
    <p><b>Tempering</b> raises damage and metal yield. Level two unlocks a second engraving. Switch between the two for free.</p>
    <p><b>The scorebook</b> opens after your second casting. Keep up to three arrangements and audition them between fights.</p>
    <p><b>Inlays</b> let a level-five bell lead the choir. Its signature move makes it ring on the next beat, even on a rest. An existing note gains bonus damage. Switch freely between inlaid bells. Only one leads at a time.</p>
    <p>The forge earns two metal per minute for each bell level, including up to 48 metal while you’re away. The captured blow covers every new casting.</p>
    <p>Automatic strikes can bring a creditor down to one point of armor. Land the last blow with your fork.</p>
    </div>${go('back','Back to the choir')}`,'Eight beats to a measure')
}
export function scorebook(g,replacing){
  const s=g.state
  const rows=Array.from({length:3},(_,i)=>{
    const notes=Array.from(s.pages.slice(i*4,i*4+4))
    const used=notes.some(Boolean)
    const beat=Array.from({length:8},(_,k)=>{
      const pins=notes.map((n,j)=>n%10===k+1?`<i class="peg peg-${j}"></i>`:'').join('')
      return `<span>${k+1}<span class="pegs">${pins}</span></span>`
    }).join('')
    const voices=notes.map((n,j)=>n?bells[j].voice[Math.floor(n/10)]+' '+n%10:'').filter(Boolean)
    const clauses=[s.page_charter[i]?charters[s.page_charter[i]-1][0]:'',tunings[s.page_tuning[i]].name,
      s.page_lead[i]?bells[s.page_lead[i]-1].name+' leads':''].filter(Boolean)
    const controls=i===replacing?
      btn('cancel-'+i,'Cancel','','text-btn')+btn('write-'+i,'Replace page','check'):
      used?btn('replace-'+i,'Replace','','text-btn')+btn('read-'+i,'Recall','play'):
        btn('write-'+i,'Save here','plus')
    return `<article class="sheet">
      <h3>Page ${romans[i]}</h3>
      <div class="sheet-buttons">${controls}</div>
      ${used?`<div class="mini-score" aria-hidden="true">${beat}</div>
        <small>${voices.join(' · ')}<br>${clauses.join(' · ')}</small>`:''}
      </article>`
  }).join('')
  return modal('Scorebook',`<p>Save each bell’s beat and engraving, your charter, fork tuning and lead. Recalling a page keeps your levels and any bells you cast later.</p>${rows}${go('back','Back to choir')}`,'Three arrangements','scorebook')
}
export function tuningMenu(g){
  const s=g.state
  const rows=tunings.map(({name,need,description},i)=>{
    const sealed=need>g.districts()
    return button('fork-'+i,`<span><b>${name}${sealed?'':' · +'+g.bonus(i)+' damage'}</b><small>${sealed?'Win in '+need+' Night Court district'+(need===1?'':'s')+' to unlock.':description}</small></span>${icon(sealed?'lock':s.tuning===i?'check':'right',20)}`,
      'oath '+(s.tuning===i?'on':''),sealed?'disabled':`aria-pressed="${s.tuning===i}"`)
  }).join('')
  return modal('Fork tuning',`
    <p>Earn a mark with a perfect catch, full riposte or safe sweep on a bell’s beat. Fill the marks to ring every bell together. Earn two metal per peal on victory.</p>
    <div class="oaths">${rows}</div>${go('back','Keep '+tunings[s.tuning].name)}`,'Unison · '+g.districts()+' / 6 districts')
}
export function charter(g){
  const s=g.state
  const rows=charters.map(([name,how],i)=>button('oath-'+i,`<span><b>${name}</b><small>${i===3&&s.cleared<6?'Win the encore to unlock.':how}</small></span>${icon(i===s.oath?'check':i===3&&s.cleared<6?'lock':'right',20)}`,'oath '+(i===s.oath?'on':''),i===3&&s.cleared<6?'disabled':`aria-pressed="${i===s.oath}"`)).join('')
  return modal('Workers’ charter',`<p>Choose one rule for your choir. You can change it between duels.</p><div class="oaths">${rows}</div>${s.cleared===6?btn('tunings','Fork tuning · '+tunings[s.tuning].name,'fork','text-btn'):''}${go('back','Keep '+charters[s.oath][0])}`,'The people set the terms')
}
export function testimony(index,line,mode){
  const [name,ids]=scenes[index]
  const last=line===ids.length-1
  const caption=voiceblock(ids[line])
  const ending=index===5, festival=index===6
  return `<section class="story story-${index}">
    <div class="story-card">
      ${tag((festival?'Free Day':index?'Testimony '+romans[index-1]:'Prologue')+' · '+(line+1)+' / '+ids.length)}
      <h2>${name}</h2>${caption}
      <div class="story-actions">
        ${last?'':btn('skip','Skip','right','text-btn')}
        ${go('next-line',!last?'Continue':mode==='archive'?'Testimony':festival?'To the court':ending?'Walk home':index===0?'Enter the court':'To the forge')}
      </div>
    </div>
  </section>`
}
export function bookcase(s){
  return modal('Testimony',`<div class="oaths">${scenes.slice(0,s.run_wins?7:6).map(([n,ids],i)=>button('story-'+i,`<span>${i?romans[i-1]+' · ':''}${i<=s.cleared?n:'Sealed'}</span>${icon(i>s.cleared?'lock':'sound',18)}`,'oath',i>s.cleared?'disabled':'')).join('')}</div>`,'The court record')
}
export function endStory(){
  return `<section class="end-story"><div class="coda">
    ${tag('The general strike')}
    <h2>Time returned</h2>
    <p>For forty years the court had counted every hour as the first. When the closing song rang out, the shift ended at last.</p>
    <p>Tomorrow, the workers will set their own hours. Tonight, nobody winds the clock.</p>
    ${rule}
    ${go('encore','Unlock the encore')}
    <small>Choose a charter for your next fight.</small>
  </div></section>`
}
export function rooftop(s){
  if(s.festival)return modal('One last song',`
    <p>Six heaps of scrap. A city full of singers. Play the eight notes with them, then come down for breakfast.</p>
    ${go('perform','Play the refrain')}`,'Free Day · The last appeal','ending-dialog')
  return modal('The closing song',`
    ${voiceblock('collector3')}
    <p>Play all eight notes with your choir. Step onto each marked ring and tap when the points meet. Missed notes repeat.</p>
    ${go('perform','Lead the strike')}`,'The court falls silent','ending-dialog')
}

export function result(g){
  if(g.state.festival)return appealReport(g)
  const s=g.state, success=s.phase===4, special=s.judge===5&&!!s.fresh
  let title=success?special?'Overtime ended':s.judge===4?'The shift is over':'Armor shattered':'The debt stands'
  const buttonText=success?s.new_tuning?'Tune the fork':s.fresh&&s.judge<5?s.judge===4?'Read the ledger':'Capture the blow':special?'Night Court':'Choose duel':'Retry duel'
  return modal(title,`
    ${success?star(s.grade):voiceblock('bram4')}
    ${s.new_tuning?`<p class="earned-tuning">${s.new_tuning===3?'The Last Appeal is open. ':''}New fork tuning · ${tunings[s.new_tuning].name}</p>`:''}
    ${special?'<p>You’ve earned the Refrain charter. The Night Court now offers six remixed fights with faster hammers and less life.</p>':success&&s.judge<4&&s.fresh?`<p>${lore[s.judge]}</p>`:''}
    <div class="recap">
      ${row('Catches',s.manual)}${row('Perfect',s.perfect)}${row('Best streak',s.longest)}${row('Ripostes',s.ripostes)}
      ${row('Choir damage',s.forge_damage)}${row('Metal earned','+'+s.award)}
      ${g.count()?row('Peals',s.peals)+row('Sweeps & dodges',s.dodges):''}
      ${s.lead?row('Lead bell',bells[s.lead-1].name)+row('Answers',s.answers):''}
    </div>
    <p class="small">${success?'Score '+s.score.toLocaleString('en-US')+' · Best '+s.records[s.judge].toLocaleString('en-US'):s.slips>5?'Try the relaxed timing window or automatic steps in Settings.':teachings[s.judge]}</p>
    <div class="bar">${success&&!s.fresh?btn('retry','Again','retry','text-btn'):success?'':btn('options','Settings','gear','text-btn')}${go(success?'reward':'retry',buttonText)}</div>
    ${success?'':btn('court','Leave duel','left','text-btn')}`,names[s.judge]+(s.night?' · Night':' '),'report')
}

export function pause(s){
  return modal('Paused',`
    <p class="small">${s.phase===3?'Continue the closing song. Missed notes repeat.':s.festival?'Free Day · Round '+s.festival+' of 6. Your remaining life and Unison marks carry over.':teachings[s.judge]}</p>
    <div class="pause-list">
      ${go('resume','Resume')}
      ${btn('options','Settings','gear')}
      ${btn('how','How to play','book')}
      ${s.phase===3||s.festival?'':btn('retry','Restart duel','retry','text-btn')}
      ${s.festival?btn('retire','Leave the run','left','text-btn'):btn('court','Leave duel','left','text-btn')}
    </div>${support()}`,s.phase===3?'On the roof':names[s.judge],'pause')
}

export function guide(){
  const rule=(ico,name,desc)=>`<li>${icon(ico,24)}<span><b>${name}</b> ${desc}</span></li>`
  return modal('How to play',`
    <ul class="guide">
      ${rule('strike','Parry.', 'Step onto the marked ring. Press when both gold points reach the diamond. The bright strip is your timing window.')}
      ${rule('fork','Riposte.', 'Hold the parry, then release as the points meet again. An early tap deals less damage. Two early attempts jam the fork until the blow passes.')}
      ${rule('ward','Sweep.', 'Dodge onto the shield ring. Stay there until the blade passes. You can dodge ordinary hammers on either unmarked ring, too.')}
      ${rule('pair','Pair.', 'Tap the first point. Look for a ring change and catch again one beat later.')}
      ${rule('seal','Seal.', 'Catch and hold a violet mark for two beats. Releasing too soon costs one life.')}
    </ul>
    <div class="rules input-guide">
      <p><b>Keys</b> ${key('1')}${key('2')}${key('3')} pick rings, arrows or WASD step, Space or J parries. Enter confirms and Escape pauses or goes back. M mutes.</p>
      <p><b>Mouse or touch</b> Pick a ring, then press the field or the fork to parry. You can also right-click to parry.</p>
      <p><b>Controller</b> D-pad, left stick or bumpers step. A or RT parries. A selects and B or Menu pauses. Bumpers cycle menu items.</p>
      <p><b>Vibration</b> One, two or three pulses tell you the ring a beat ahead. Longer pulses warn of a sweep. While holding, feel for one short pulse before release.</p>
      <p>For slower play, relaxed timing, automatic steps or infinite life, use Settings.</p>
      <p><b>Three seals</b> are yours if you take no wounds, miss no blows and make at least half your catches perfect.</p>
    </div>
    ${go('back','Got it')}`,'Keep the beat','guide-dialog')
}

const sliders={
  volume:['Master volume',0,100,5,'%'],music:['Music',0,100,5,'%'],fx:['Effects',0,100,5,'%'],
  voices:['Voices',0,100,5,'%'],speed:['Game speed',60,110,5,'%'],latency:['Audio lead',-300,300,5,' ms']
}
export const ranges=sliders
export const toggles=['follow','mercy','mute','reduced','haptics','pulse']
export function options(p,renderer,available,full){
  const toggle=(k,note,info='')=>button('flip-'+k,`<span>${note}${info?'<small>'+info+'</small>':''}</span><b>${p[k]?'On':'Off'}</b>`,'toggle '+(p[k]?'on':''),`aria-pressed="${!!p[k]}"`)
  const slider=k=>{
    const [label,min,max,step,unit]=sliders[k]
    return `<label class="slider"><span>${label}</span><input type="range" min="${min}" max="${max}" step="${step}" aria-label="${label}" data-adjust="${k}" value="${p[k]}"><output>${p[k]+unit}</output></label>`
  }
  const select=(k,note,list)=>`<div class="selector"><span>${note}</span><div class="options">${list.map(([a,b])=>button('set-'+k+'-'+a,b,'choice '+(p[k]===a?'on':''),`aria-pressed="${p[k]===a}"`)).join('')}</div></div>`
  return modal('Settings',`
    <div class="setting-groups"><fieldset>
      <legend>Timing &amp; assistance</legend>
      ${select('grace','Timing grace',[[0,'Strict'],[1,'Standard'],[2,'Relaxed']])}
      <small>Base window ±${[95,165,252][p.grace]} ms. The first duel adds 65 ms.</small>
      ${slider('speed')}${toggle('follow','Automatic steps','Move to the target ring before each strike.')}${toggle('mercy','Infinite life','Always keep one life.')}
      ${slider('latency')}<small>Raise this if you hear the hammer after you see the impact. Lower it if sound comes early.</small>
      ${btn('calibrate','Tap to calibrate','fork','text-btn')}
    </fieldset>
    <fieldset>
      <legend>Sound &amp; touch</legend>
      ${toggle('mute','Mute all')}${slider('volume')}${slider('music')}${slider('fx')}${slider('voices')}
      ${toggle('pulse','Keep the pulse','Mark every beat with a soft click.')}
      ${toggle('haptics','Vibration','Count pulses for the ring on supported phones and controllers.')}
      <small>All speech is captioned. Play by sight with the sound off.</small>
    </fieldset>
    <fieldset>
      <legend>Display</legend>
      ${toggle('reduced','Reduce motion','Stop shake and cut down sparks.')}
      ${select('quality','Rendering',[['auto','Auto'],['fine','3D'],['canvas','Light']])}
      <small>${renderer?'Last used '+(renderer==='metal'?'3D':'Light')+'. ':''}Auto adapts to your device. Light uses pre-rendered poses. Changes apply when play starts or resumes.</small>
      ${available?btn('full',full?'Exit full screen':'Full screen','','text-btn'):''}
    </fieldset></div>
    ${go('back','Done')}`,'Changes save immediately','settings')
}

export function calibrate(){
  return modal('Tap in time',`
    <p>Listen for two taps. Then tap the fork on each sound until the ring fills. Use your usual headphones or speakers.</p>
    <div id="tap-dial" aria-live="polite"><b>Listen</b><span>0 / 8</span></div>
    ${primary('tap','Tap','fork')}<small>Use Space, A, or the button. This changes the audio lead only.</small>
    ${btn('back','Cancel','left','text-btn')}`,'Audio calibration','calibration')
}
export function busy(){
  return `<div class="loader">${sigil(72)}<span>Raising the hammer…</span></div>`
}
export function problem(){
  return modal('The court went dark',`<p>Some game files could not load. Check your connection, then try again. Your saved progress stays on this device.</p>${go('reload','Reload')}`,'A broken chain','error')
}
export function elsewhere(){
  return `<div class="shade"><section class="modal error">
    ${tag('Game paused')}<h2>Progress changed in another tab</h2>
    <p>This tab stopped saving to protect your progress. Keep playing in the other tab, or reload the latest save here.</p>
    ${go('reload','Load latest save')}
  </section></div>`
}

// The Last Appeal is only offered after the last Night Court district.
// Six lights always belong to the procession, even when bells are retuned.
function procession(g,count){
  const icons=Array.from({length:6},(_,i)=>{
    const id=g.procession(i+1)
    return `<span class="${i<count?'past':''}"><img alt="" src="../art/creditor${id}.webp"><b>${romans[i]}</b></span>`
  }).join('')
  return `<div class="procession" role="img" aria-label="${count} of 6 effigies defeated">${icons}</div>`
}

export function invitation(g){
  const s=g.state
  return `<section class="festival-page">
    ${filings(47)}
    ${modal('The Last Appeal',`
      ${voiceblock('bram6')}
      ${procession(g,s.run_best)}
      <p>Take your choir through six new duels with one bar of life. Between fights, choose how the crew will help. Keep the metal from every win.</p>
      <div class="recap">
        ${row('Charter',charters[s.oath][0])}${row('Tuning',tunings[s.tuning].name)}
        ${row('Best score',s.run_record.toLocaleString('en-US'))}${row('Clears',s.run_wins)}
      </div>
      <div class="bar">${btn('forge','Shield choir','bell','text-btn')}${go('procession','Begin run')}</div>
    `,'Free Day · One year later','festival-intro')}
  </section>`
}

export function retire(){
  return modal('Leave the festival?',`
    <p>Your metal and best score are safe. The next run starts at the first effigy.</p>
    <div class="bar">${btn('quit','End run','left','text-btn')}${go('back','Stay')}</div>`,'The Last Appeal')
}

function appealReport(g){
  const s=g.state
  const alive=s.phase===4, finished=alive&&s.festival===6
  const n=alive?s.festival:s.festival-1
  const heading='Free Day · '+n+' / 6 effigies'
  const format=v=>v.toLocaleString('en-US')
  const subtotal=`<div class="recap">
    ${row('Run score',format(s.run_score))}${row('Metal earned','+'+(s.run_earned+(alive?0:s.award)))}
    ${row('Life',s.health+' / '+s.life)}${row('Peals',s.run_peals+(alive?0:s.peals))}
  </div>`
  if(!alive||finished){
    return modal(alive?'Down to scrap':'The crowd cheers',`
      ${alive?'<p>The last effigy falls as the sun slips over the rooftops. Someone puts the kettle on.</p>':voiceblock('bram4')}
      ${procession(g,n)}${subtotal}
      <p class="small">Best ${format(s.run_record)} · ${s.run_wins} full ${s.run_wins===1?'run':'runs'} · ${s.run_perfect} perfect catches in completed rounds</p>
      <div class="bar">${alive?go('reward','Join the crew'):btn('quit','Leave','left','text-btn')+go('retry','Retry run')}</div>
    `,heading,'report festival-result')
  }
  const vote=(i,who,name,body,disabled=false)=>button('vote-'+i,
    `${portrait(who)}<span><b>${name}</b><small>${body}</small></span>${icon('arrow',17)}`,
    'oath ballot',disabled?'disabled':i===2?'data-main':'')
  return modal('Call on the crew',`
    <p>${names[s.judge]} falls. Choose a hand before facing ${names[g.procession(s.festival+1)]}.</p>
    ${subtotal}
    <div class="oaths">
      ${vote(1,'bram','Bram · Patch up',s.health===s.life?'Your life bar is full.':'Recover up to two life.',s.health===s.life)}
      ${vote(2,'iona','Iona · Rally','Start with full Unison. Double the first peal.')}
      ${vote(3,'kit','Kit · Wager',s.health<2?'Needs at least two life.':'Spend one life. Next win earns 50% more score and 12 extra metal.',s.health<2)}
    </div>
    ${btn('retire','Leave the run','left','text-btn')}
  `,heading,'report festival-vote')
}
