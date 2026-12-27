var ks={version:0,cleared:1,metal:2,heat:3,levels:[4,4],slots:[8,4],records:[12,6],medals:[18,6],victories:[24,6],lifetime:30,total_bells:31,engraving:[32,4],oath:36,night:37,seals:[38,6],tuning:44,last_notice:45,precision:46,follow:47,mercy:48,phase:49,judge:50,at:51,period:52,lane:53,health:54,life:55,armor:56,max_armor:57,next:58,note:59,cue:60,beat:61,charging:62,goal:63,caught_at:64,block_until:65,ward_end:66,lift_end:67,prior_chime:68,forge_damage:69,edge_end:70,step_end:71,mend_at:72,strain:73,focus:74,streak:75,longest:76,score:77,grade:78,manual:79,perfect:80,slips:81,dodges:82,wounds:83,ripostes:84,award:85,passage:86,assisted:87,fresh:88,signal:89,serial:90,signal_at:91,signal_value:92,signal_lane:93,last_due:94,last_cue:95,chime:96,chime_at:97,chime_power:98,chime_serial:99,unison:100,peals:101,peal_at:102,peal_power:103,new_tuning:104,festival:105,vote:106,run_score:107,run_earned:108,run_peals:109,run_perfect:110,run_caught:111,run_record:112,run_best:113,run_wins:114,inlaid:[115,4],lead:119,answer_beat:120,answers:121,pages:[122,12],page_charter:[134,3],page_tuning:[137,3],page_lead:[140,3]};var vt=Object.freeze({BENCH:0,DUEL:1,CALL:2,SONG:3,WON:4,LOST:5}),Lx=Object.freeze({HAMMER:1,SWEEP:2,PAIR:3,SEAL:4,SONG:5}),je=Object.freeze({PERFECT:1,CATCH:2,STEP:3,RIPOSTE:4,TAP:5,HURT:6,DODGE:7,EARLY:8,WRONG:9,MOVE:10,PAIR:11,WARD:12,NOTE:13,AGAIN:14,JAM:15});async function Qc(i){let{instance:e}=await WebAssembly.instantiate(i),t=e.exports;t.__wasm_call_ctors?.();let n=572,s=t.blood_alloc(n,16);if(!s)throw new Error("The clock could not allocate a score.");let r=new Int32Array(t.memory.buffer,s,143),a={};for(let[l,c]of Object.entries(ks))Array.isArray(c)?a[l]=r.subarray(c[0],c[0]+c[1]):Object.defineProperty(a,l,{get:()=>r[c],enumerable:!0});t.debt_init(s);let o={state:a,serialize:()=>Array.from(r),restore(l){return!Array.isArray(l)||!l.every(c=>Number.isInteger(c)&&c>=-2147483648&&c<=2147483647)||([ks.festival,ks.inlaid[0],ks.pages[0]].includes(l.length)&&(l=l.concat(Array(143-l.length).fill(0))),l.length!==143)?!1:(r.set(l),!!t.debt_restore(s))},close:()=>t.blood_free(s,n),procession:t.debt_procession,inlayBonus:t.debt_inlay_bonus,script:t.debt_script,tempo:t.debt_tempo,refrain:t.debt_refrain};for(let l of["init","festival","vote","inlay","inlay_price","answer_at","write_score","read_score","options","window","districts","tune","needed","bonus","accent","opener","count","rate","work","cast","price","engrave","charter","night","forecast","mask","power","arrange","bench","start","tick","input","song"]){let c=t["debt_"+l];if(!c)throw new Error("Unknown Blood entry "+l);o[l]=(...h)=>c(s,...h)}return o}var Nn=["The Usher","The Bailiff","The Assayer","The Notary","High Collector","Double Time"],eh=["The lower court","Hall of liens","The weighing room","Archive of hours","The rooftops","An encore in ash"],th=["court","liens","balance","archive","roofs","roofs"],Fn=["I","II","III","IV","V","VI","VII","VIII"],Zr=["Inner","Middle","Outer"],Jr=["Stand on the marked ring. Press as the gold points meet. Hold and release on the next beat for a stronger answer.","A sweep burns two rings red. Step onto the safe ring marked by a shield. Leave the fork down until the next hammer.","Two diamonds mark a pair. Tap once on the first beat, then catch the second blow one beat later. Watch for a change of ring.","A violet seal takes two beats to break. Catch it, keep holding, then release when the points meet again.","The Collector wields every weapon of the court. Shatter his armor and lead the city in the closing song.","A final dance at the end of the shift. Less life, faster blows, no time to waste. Your charter changes the fight."],nh=["He struck the first beat from the shift bell. All that bronze to silence a single note.","She seized the sound of boots on the steps. Her cleaver still keeps marching time.","He weighed our breath in a pair of pans. One for the living. One for the interest.","The last reply was stamped in wax, tucked between the deeds to our houses.","He promised to collect one shift. Nobody thought to ask who could call it over.","Kit found a discarded contract. The names have faded, but the hammers remember."],rn=[{name:"Anvil",verse:"The downbeat",tone:"D",attack:"Hammer",voice:["Drive","Fang"],about:["Deal 2 extra damage when this bell rings.","For two beats, perfect catches deal 4 extra damage plus this bell’s level."]},{name:"Tread",verse:"The footfall",tone:"F",attack:"Sweep",voice:["Ward","Heel"],about:["Guard against one hit. Each level adds half a beat to the guard.","For four beats, dodging a sweep powers up your next catch by 6 plus this bell’s level."]},{name:"Braid",verse:"The breath",tone:"A",attack:"Twin hammers",voice:["Echo","Chord"],about:["Follow a bell on the previous beat for 3 extra damage plus this bell’s level.","Share a beat for 2 extra damage per bell in the chord plus this bell’s level."]},{name:"Vesper",verse:"The reply",tone:"D",attack:"Wax seal",voice:["Lift","Mend"],about:["Boost a release by 3 plus this bell’s level. The effect lasts one beat plus one per level.","With a streak of 5, heal one life when this bell rings. Catch 5 more blows to use it again."]}],zs=[["Soloists","A bell playing alone deals 2 extra damage."],["Defiance","Give up one life. Each charged riposte deals 5 extra damage."],["Patience","Add 40 ms to each side of the catch window."],["Refrain","Every shield-bell rings again four beats later."]],Vs={iona:["Iona","Bellfounder"],bram:["Bram","Riveter"],kit:["Kit","Court clerk"],collector:["The Collector","Keeper of hours"]},ih={iona1:"You can take my wages. You can’t have my time.",iona2:"Hear that? His own hammer, ringing on our side.",iona3:"No closing bell. No end to the shift.",iona4:"Then we’ll play it ourselves. All the way up on the roof.",iona5:"I think I’ll take the long way home. I’ve got the time.",bram1:"We borrowed one shift to build the flood wall. That was forty years ago.",bram2:"Here. Cast that blow into a bell. Wear it like a shield.",bram3:"My wife used to whistle that bit on the way home.",bram4:"Get up, lass. That great lump of brass can bleed.",bram5:"Would you look at that. Every hammer in the city, laid down.",kit1:"Look. Forty years of wages and we still owe one shift.",kit2:"The court cut our song in four. Each of those giants swallowed a piece.",kit3:"Here’s the trick. Until that song is played, every hour counts as the first.",kit4:"The book’s gone blank. I can draw in it!",iona6:"How much do we owe for a morning like this?",kit5:"Three cups of tea and a loaf of bread.",bram6:"Every year we build six giants out of scrap. Just so we can knock them down again.",bram7:"Make that two loaves.",collector1:"One shift in arrears. Shall we begin again?",collector2:"The contract is quite clear. Work until the closing bell.",collector3:"Go on, bellfounder. Tell them when to stop.",collector4:"Order. Order! Who gave you back that song?"},es=[["The charge",["bram1","collector1","iona1"]],["A captured hammer",["kit1","bram2","iona2"]],["On the way home",["kit2","bram3"]],["The fine print",["collector2","kit3","iona3"]],["Up to the roof",["iona4"]],["The general strike",["collector4","bram5","kit4","iona5"]],["A day of our own",["iona6","kit5","bram7"]]],sh="https://buymeacoffee.com/nearbycoder";var li=[{name:"Peal",need:0,description:"Three marks. Strike with your next full riposte."},{name:"Fugue",need:1,description:"Two marks. Strike with a perfect catch, including the first hit of a pair."},{name:"Respite",need:3,description:"Four marks. Strike with a full riposte and restore one life."},{name:"Thunder",need:6,description:"Five marks. Strike with a full riposte for triple power. Taking damage clears all marks."}];var mf={music:'<path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="5.7" cy="17.5" rx="3.3" ry="2.7"/><ellipse cx="16.7" cy="15.5" rx="3.3" ry="2.7"/>',sound:'<path d="M4 9h4l5-5v16l-5-5H4zm12-1q4 4 0 8m3-11q6 7 0 14"/>',mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',pause:'<path stroke-width="3" d="M8 5v14M16 5v14"/>',play:'<path d="M7 4v16l13-8z" fill="currentColor" stroke-width=".4"/>',menu:'<path d="M2 7h20M2 12h13M2 17h20"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',arrow:'<path d="M2 12h19m-7-7 7 7-7 7M6 8l4 4-4 4"/>',left:'<path d="M21 12H3m7-7-7 7 7 7"/>',retry:'<path d="M5 5v6h6M5 11a8 8 0 1 1 1 6"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',check:'<path d="m4 12 5 5L21 5"/>',lock:'<path d="M5 10h14v10H5zm3 0V7a4 4 0 0 1 8 0v3m-4 4v2"/>',link:'<path d="M10 5H4v15h15v-6M13 4h7v7m-10 3 10-10"/>',book:'<path d="M12 7Q8 4 2 5v14q6-1 10 1 4-2 10-1V5Q16 4 12 7v13M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',metal:'<path d="m3 10 10-6 8 4v6l-10 6-8-4zm0 0 8 4 10-6M11 14v6M8 7l8 4"/>',bell:'<path d="M5 15c3-2 1-10 7-10s4 8 7 10l2 2H3zm5 5q2 2 4 0M12 3V2M8 13h8"/>',fork:'<path d="M7 3v8a5 5 0 0 0 10 0V3M12 16v6M10 21h4" stroke-width="2.5"/>',strike:'<path d="m6 3 15 6-2 6L4 9zm5 9-4 9-2-1 4-9"/>',ward:'<path d="M4 6 12 2l8 4v6q-1 6-8 10-7-4-8-10zM12 7v10m-4-6h8"/>',pair:'<path d="m2 12 5-7 5 7-5 7zm10 0 5-7 5 7-5 7z"/>',seal:'<circle cx="12" cy="10" r="7"/><path d="M7 15 5 22l7-3 7 3-2-7M12 6v8M9 10h6"/>',gear:'<circle cx="12" cy="12" r="6.6"/><circle cx="12" cy="12" r="2.4"/><path stroke-width="3" d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',pad:'<path d="M9 6q3 1 6 0 5-1 6 6l1 5q-1 4-6-1H8q-5 5-6 1l1-5q1-7 6-6zm-1 3v5m-2.5-2.5h5M16 12h.1M18 10h.1"/>',right:'<path d="m9 5 7 7-7 7"/>',sparkle:'<path d="M12 1q1 10 10 11-9 1-10 11Q11 13 2 12 11 11 12 1Z"/>',home:'<path d="m2 12 10-9 10 9m-17-2v11h14V10M10 21v-7h4v7"/>'},mt=(i,e=22)=>`<svg width="${e}" height="${e}" class="i i-${i}" viewBox="0 0 24 24" aria-hidden="true" stroke-width="1.6" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="none">${mf[i]}</svg>`,ts=i=>`<kbd>${i}</kbd>`;function Ht(i,e,t="",n=""){return`<button type="button" class="${t}" data-action="${i}" ${n}>${e}</button>`}var Xn=(i,e,t,n="")=>Ht(i,mt(t),"round "+n,`title="${e}" aria-label="${e}"`),Kr=(i,e,t="arrow",n="")=>Ht(i,`<span>${e}</span>${mt(t,21)}`,"primary "+n),rl=(i,e,t=!1)=>`<a href="${i}" ${t?'target="_blank" rel="noopener noreferrer"':""}>${e}${t?mt("link",14):""}</a>`,Hs=i=>`<span class="portrait ${i}" role="img" aria-label="${Vs[i][0]}"></span>`,al=(i=56)=>`<svg class="sigil" viewBox="-38 -38 76 76" width="${i}" height="${i}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4">
  <circle r="28"/><circle r="33" opacity=".66"/><g stroke-width="1">${Array.from({length:24},(e,t)=>`<path transform="rotate(${t*15})" d="M0 -29v${t%3?-2:-7}"/>`).join("")}</g>
  <path d="M-19 12C-8 3-15-13 0-15 15-13 8 3 19 12ZM-14 8H14M0-14v-8m-5 24v-9m10 9v-9M0 6v-9" stroke-width="2"/>
  <path fill="currentColor" d="M-4 15h8l-4 6zM0-23l3 3-3 3-3-3Z"/></svg>`,rh='<span class="rule" aria-hidden="true"><i></i></span>',ah='<span class="wordmark"><span class="the">The</span><span class="founder">Bellfounder’s</span><span class="debt">Debt</span></span>';function ol(i=37){return'<div class="filings" aria-hidden="true">'+Array.from({length:i},(e,t)=>{let n=1+t*19%39/24;return`<i style="left:${16+t*33.7%84}%;top:${65+t*9.1%40}%;width:${n.toFixed(2)}px;--dx:${t*79%198-129}px;animation-duration:${6+t*2.7%12}s;animation-delay:-${t*27.3%19}s"></i>`}).join("")+"</div>"}var gf=()=>Ht("back",mt("left",18)+"Back","text-btn back"),ll=()=>Xn("options","Settings","gear"),Ri=i=>`<div class="kicker">${i}</div>`,oh=()=>`<div class="menu-links">${rl("../","Foundry site")}${rl(sh,"Buy me a coffee",!0)}</div>`,_f=()=>Xn("book","Testimony","book"),lh=(i,e=3)=>`<span class="rank" role="img" aria-label="${i} of ${e} seals">${Array.from({length:e},(t,n)=>`<i class="${n<i?"earned":""}"></i>`).join("")}</span>`,ch=i=>`<span class="purse" title="Metal from your working forge">${mt("metal",23)}<strong data-metal>${i.metal}</strong><span>metal</span></span>`,Pt=(i,e)=>`<div class="row"><span>${i}</span><strong>${e}</strong></div>`,at=(i,e,t="",n="secondary")=>Ht(i,(t?mt(t,19):"")+e,n),Et=(i,e)=>Kr(i,e,"arrow","go"),xf=i=>Math.min(i.cleared,5),hh=(i,e="")=>`<header class="page-head">${gf()}<h2>${i}</h2><div class="side">${e}</div></header>`,$t=(i,e,t="",n="")=>`<div class="shade"><section class="modal ${n}">
  <div class="modal-heading"><div>${t?Ri(t):""}<h2>${i}</h2></div>${Xn("back","Back","close")}</div>
  ${e}
</section></div>`,vf=i=>i?Fn[i-1]:"";function yf(i,e){let t=i.inlay_price(e),n=i.state.lead===e+1,s=["Perfect hammer catch","Safe sweep","Perfect first tap of a pair","Full seal riposte"],r=t?"Inlay "+mt("metal",19)+t:n?"Leading "+mt("check",18):"Set as lead",a=t?i.state.metal<t?'disabled data-price="'+t+'"':"":'aria-pressed="'+n+'"';return`<div class="upgrade inlay">${Ht("inlay",r,"secondary",a)}<small>${s[e]} → ring next beat with +${i.inlayBonus(e)} damage.</small></div>`}function Gs(i){let e=i.replace(/\d+/,"");return`<div class="quote">${Hs(e)}<div class="spoken"><div class="label">${Vs[e][0]} <span>${Vs[e][1]}</span></div><blockquote>“${ih[i]}”</blockquote></div>${Xn("replay","Replay line","sound","replay")}</div>`}function uh(i,e,t,n){let s=i.state,r=s.cleared||s.phase,a=s.festival?"Resume the festival":s.phase===1||s.phase===3?"Resume duel":s.phase?"Continue":s.cleared?"Return to court":"Enter the court";return`<section class="title-screen">
    ${ol()}
    <div class="title-controls">${Xn("mute",n.mute?"Enable sound":"Mute",n.mute?"mute":"sound")}${ll()}</div>
    <div class="title-inner">
      ${al(48)}
      <h1 aria-label="The Bellfounder’s Debt">${ah}</h1>
      <p class="tagline">${r?s.run_wins?"One morning, all our own.":s.cleared===6?"Night Court is in session.":s.cleared>=5?"The people keep the time.":"Your bells remember.":"One shift owed. Forty years worked."}</p>
      <div class="title-actions">${Et("enter",a)}${at("how","How to play","book","text-btn")}${at("prologue",r?"Testimony":"Hear the charge","sound","text-btn")}</div>
    </div>
    <footer class="title-footer">${oh()}${t?e?"<small>Progress saved on this device</small>":"":"<small>Storage blocked · progress lasts this visit</small>"}</footer>
  </section>`}function dh(i,e){let t=i.state,n=xf(t),s=i.count()<Math.min(4,t.cleared),r=e<=n&&(!s||e<n),a=Nn.map((o,l)=>{let c=l<=n;return Ht("pick-"+l,`<span class="court-id">${c?Fn[l]:mt("lock",17)}</span>
      <b>${c?o:"Sealed"}</b>${c&&t.cleared>l?lh(t.night?t.seals[l]:t.medals[l]):l===n?'<span class="new-dot">New</span>':""}`,"case "+(l===e?"active":""),c?`aria-pressed="${l===e}"`:"disabled")}).join("");return`<section class="bench-page">
    ${hh(t.night?"Night Court":"Court of Hours",ch(t)+_f()+ll())}
    <div class="court-layout">
      <nav class="docket" aria-label="Choose a duel">${a}</nav>
      <article class="challenge">
        <div class="judge-art" aria-hidden="true"><div class="instrument-rim"></div><img src="../art/creditor${e}.webp" alt=""></div>
        <div class="challenge-text">
          ${Ri(eh[e]+" · "+Math.round(6e4/Math.floor(i.tempo(e)*(t.night?.9:1)))+" BPM")}
          <h3>${Nn[e]}</h3>
          <p>${Jr[e]}</p>
          ${t.cleared>e?`<div class="best">Best ${t.records[e].toLocaleString("en-US")} · ${t.victories[e]} won</div>`:""}
        </div>
      </article>
      <div class="court-actions">
        ${t.cleared>=6?at("night",t.night?"Day court":"Night Court","sparkle","text-btn"):""}
        ${t.cleared>=5?at("charter","Charter","seal","text-btn"):""}
        ${t.cleared?at("forge",s?"New casting":"Shield choir","bell"):at("how","Controls","pad")}
        ${r?Et("duel",e===5?"Play encore":"Begin duel"):Et("forge","Cast a bell")}
      </div>
    </div>
    ${t.night?i.districts()===6?`<div class="invitation">${at("appeal","The Last Appeal","sparkle","text-btn")}<span>Festival · ${t.run_best?"Best "+t.run_best+" / 6":"Six duels, one life bar"}</span></div>`:`<p class="night-note">${i.districts()} / 6 districts free · Clear new districts to unlock fork tunings.</p>`:""}
  </section>`}function fh(i,e,t,n){let s=i.state,r=i.count(),a=s.levels[e],o=rn[e],l=i.price(e),c=s.slots[e],h=s.engraving[e],u=e<s.cleared,d=r<Math.min(s.cleared,4),f=["Rest","Hammer","Sweep","Pair","Seal","","Release"],g=Array.from({length:8},(S,y)=>{let b=i.opener(n,y+1),R=f[b];return`<span role="img" class="opening-mark hint-${b}" title="${R}" aria-label="Beat ${y+1} · ${R}">${b?mt(["","strike","ward","pair","seal","","fork"][b],19):"·"}</span>`}).join(""),_=rn.map((S,y)=>Ht("bell-"+y,`
    <span class="hanging">
      <img alt="" src="../art/bell${y}.webp">
    </span>
    <span class="bell-name">${s.cleared>y?S.name:"Sealed"} <small>${vf(s.levels[y])}</small>${s.lead===y+1?'<span class="lead-star" title="Lead bell">✦<span class="sr"> Lead</span></span>':""}</span>
  `,"instrument "+(y===e?"chosen ":"")+(s.levels[y]?"cast":"waiting"),y>=s.cleared?"disabled":`aria-pressed="${y===e}"`)).join(""),m=Array.from({length:8},(S,y)=>{let b=i.mask(y+1),R=rn.map((A,P)=>b&1<<P?A.name:"").filter(Boolean);return Ht("slot-"+(y+1),`<b>${y+1}</b><span class="pegs">${rn.map((A,P)=>b&1<<P?`<i class="peg peg-${P}"></i>`:"").join("")}</span>`,"slot "+(c===y+1&&a?"tuned":""),a?`aria-label="Beat ${y+1}${R.length?", "+R.join(" and "):""}" aria-pressed="${c===y+1}"`:"disabled")}).join(""),p=0;for(let S=1;S<=8;S++)p+=i.power(S);return`<section class="bench-page workshop">
    ${hh("Shield choir",ch(s)+ll())}
    <div class="choir-body">
      <div class="casting">
        <div class="beam"></div><div class="instruments">${_}</div>
        <div class="score-board">
          <div class="measure-head">
            ${Ri(a?"Set "+o.name+"’s beat":"The counterbeat")}
            ${Ht("listen",mt(t?"pause":"play",16)+(t?"Stop":"Listen"),"text-btn",r?"":"disabled")}
          </div>
          <div class="eight">${m}</div>
          <div class="measure-desc">${a?`<span>Beat ${c} · ${i.power(c)} damage</span><span>${p} every 8 beats</span>`:"Cast the captured attack to add its voice."}</div>
          ${a?`<div class="opening">
            <div class="opening-title"><span>${n===6?"The Last Appeal":Nn[n]} · First 8 beats</span>${at("tunings",li[s.tuning].name+" +"+i.bonus(s.tuning),"fork","text-btn")}</div>
            <div class="opening-marks">${g}</div>
            <div class="opening-hint">Match a bell to a move for Unison. ${mt("fork",15)} marks a release.</div>
          </div>`:""}
        </div>
      </div>
      <article class="tune">
        ${Ri(a?o.verse+" · Level "+a+" of 5":o.attack+" captured")}
        <h3>${o.name}</h3>
        ${a?`<div class="engraving">${o.voice.map((S,y)=>Ht("voice-"+y,(a===1&&y===1?mt("lock",14):"")+S,"choice "+(h===y?"on":""),a<2&&y===1?"disabled":`aria-pressed="${h===y}"`)).join("")}</div>`:""}
        <p>${a?"":"A shield-bell that follows you into every duel. "}${o.about[h]}</p>
        <div class="forge-stats">${a?Pt("Base damage",a)+Pt("Forge yield",i.rate()*2+" metal / min"):Pt("First casting","Free")}</div>
        ${!a&&u?Kr("cast","Cast "+o.name,"bell"):l<0?yf(i,e):`<div class="upgrade">${Ht("cast","Temper "+mt("metal",19)+l,"secondary",s.metal<l?'disabled data-price="'+l+'"':"")}<small>+1 damage · ${a===1?"Unlock "+o.voice[1]:a===4?"Unlock inlay":"+2 metal / min"}</small></div>`}
      </article>
    </div>
    <div class="bench-bot">
      ${at("choir-help","Choir guide","book","text-btn")}
      ${r>=2?at("scores","Scorebook","music","text-btn"):""}
      ${s.cleared>=5?at("charter","Charter","seal","text-btn"):""}
      ${d?a?Et("forge","Cast next bell"):"":Et("court",n===6?"The Last Appeal":s.cleared===5?"To the encore":"Choose duel")}
    </div>
  </section>`}function ph(){return $t("The choir",`<div class="rules">
    <p>Pick a bell and choose one of eight beats. It rings on its own every time that beat comes around, even if you dodge.</p>
    <p><b>Chords</b> add two damage when bells share a beat. Place Braid one beat after another bell for its echo. Try moving Anvil onto a crowded beat or freeing it to strike alone.</p>
    <p><b>Unison</b> rewards a perfect catch, a full riposte or a safe sweep on a bell’s beat. Fill the marks and release a riposte to sound the whole choir. Each peal earns two more metal on victory.</p>
    <p><b>Tempering</b> raises damage and metal yield. Level two unlocks a second engraving. Switch between the two for free.</p>
    <p><b>The scorebook</b> opens after your second casting. Keep up to three arrangements and audition them between fights.</p>
    <p><b>Inlays</b> let a level-five bell lead the choir. Its signature move makes it ring on the next beat, even on a rest. An existing note gains bonus damage. Switch freely between inlaid bells. Only one leads at a time.</p>
    <p>The forge earns two metal per minute for each bell level, including up to 48 metal while you’re away. The captured blow covers every new casting.</p>
    <p>Automatic strikes can bring a creditor down to one point of armor. Land the last blow with your fork.</p>
    </div>${Et("back","Back to the choir")}`,"Eight beats to a measure")}function mh(i,e){let t=i.state,n=Array.from({length:3},(s,r)=>{let a=Array.from(t.pages.slice(r*4,r*4+4)),o=a.some(Boolean),l=Array.from({length:8},(d,f)=>{let g=a.map((_,m)=>_%10===f+1?`<i class="peg peg-${m}"></i>`:"").join("");return`<span>${f+1}<span class="pegs">${g}</span></span>`}).join(""),c=a.map((d,f)=>d?rn[f].voice[Math.floor(d/10)]+" "+d%10:"").filter(Boolean),h=[t.page_charter[r]?zs[t.page_charter[r]-1][0]:"",li[t.page_tuning[r]].name,t.page_lead[r]?rn[t.page_lead[r]-1].name+" leads":""].filter(Boolean),u=r===e?at("cancel-"+r,"Cancel","","text-btn")+at("write-"+r,"Replace page","check"):o?at("replace-"+r,"Replace","","text-btn")+at("read-"+r,"Recall","play"):at("write-"+r,"Save here","plus");return`<article class="sheet">
      <h3>Page ${Fn[r]}</h3>
      <div class="sheet-buttons">${u}</div>
      ${o?`<div class="mini-score" aria-hidden="true">${l}</div>
        <small>${c.join(" · ")}<br>${h.join(" · ")}</small>`:""}
      </article>`}).join("");return $t("Scorebook",`<p>Save each bell’s beat and engraving, your charter, fork tuning and lead. Recalling a page keeps your levels and any bells you cast later.</p>${n}${Et("back","Back to choir")}`,"Three arrangements","scorebook")}function gh(i){let e=i.state,t=li.map(({name:n,need:s,description:r},a)=>{let o=s>i.districts();return Ht("fork-"+a,`<span><b>${n}${o?"":" · +"+i.bonus(a)+" damage"}</b><small>${o?"Win in "+s+" Night Court district"+(s===1?"":"s")+" to unlock.":r}</small></span>${mt(o?"lock":e.tuning===a?"check":"right",20)}`,"oath "+(e.tuning===a?"on":""),o?"disabled":`aria-pressed="${e.tuning===a}"`)}).join("");return $t("Fork tuning",`
    <p>Earn a mark with a perfect catch, full riposte or safe sweep on a bell’s beat. Fill the marks to ring every bell together. Earn two metal per peal on victory.</p>
    <div class="oaths">${t}</div>${Et("back","Keep "+li[e.tuning].name)}`,"Unison · "+i.districts()+" / 6 districts")}function _h(i){let e=i.state,t=zs.map(([n,s],r)=>Ht("oath-"+r,`<span><b>${n}</b><small>${r===3&&e.cleared<6?"Win the encore to unlock.":s}</small></span>${mt(r===e.oath?"check":r===3&&e.cleared<6?"lock":"right",20)}`,"oath "+(r===e.oath?"on":""),r===3&&e.cleared<6?"disabled":`aria-pressed="${r===e.oath}"`)).join("");return $t("Workers’ charter",`<p>Choose one rule for your choir. You can change it between duels.</p><div class="oaths">${t}</div>${e.cleared===6?at("tunings","Fork tuning · "+li[e.tuning].name,"fork","text-btn"):""}${Et("back","Keep "+zs[e.oath][0])}`,"The people set the terms")}function xh(i,e,t){let[n,s]=es[i],r=e===s.length-1,a=Gs(s[e]),o=i===5,l=i===6;return`<section class="story story-${i}">
    <div class="story-card">
      ${Ri((l?"Free Day":i?"Testimony "+Fn[i-1]:"Prologue")+" · "+(e+1)+" / "+s.length)}
      <h2>${n}</h2>${a}
      <div class="story-actions">
        ${r?"":at("skip","Skip","right","text-btn")}
        ${Et("next-line",r?t==="archive"?"Testimony":l?"To the court":o?"Walk home":i===0?"Enter the court":"To the forge":"Continue")}
      </div>
    </div>
  </section>`}function vh(i){return $t("Testimony",`<div class="oaths">${es.slice(0,i.run_wins?7:6).map(([e,t],n)=>Ht("story-"+n,`<span>${n?Fn[n-1]+" · ":""}${n<=i.cleared?e:"Sealed"}</span>${mt(n>i.cleared?"lock":"sound",18)}`,"oath",n>i.cleared?"disabled":"")).join("")}</div>`,"The court record")}function yh(){return`<section class="end-story"><div class="coda">
    ${Ri("The general strike")}
    <h2>Time returned</h2>
    <p>For forty years the court had counted every hour as the first. When the closing song rang out, the shift ended at last.</p>
    <p>Tomorrow, the workers will set their own hours. Tonight, nobody winds the clock.</p>
    ${rh}
    ${Et("encore","Unlock the encore")}
    <small>Choose a charter for your next fight.</small>
  </div></section>`}function bh(i){return i.festival?$t("One last song",`
    <p>Six heaps of scrap. A city full of singers. Play the eight notes with them, then come down for breakfast.</p>
    ${Et("perform","Play the refrain")}`,"Free Day · The last appeal","ending-dialog"):$t("The closing song",`
    ${Gs("collector3")}
    <p>Play all eight notes with your choir. Step onto each marked ring and tap when the points meet. Missed notes repeat.</p>
    ${Et("perform","Lead the strike")}`,"The court falls silent","ending-dialog")}function Mh(i){if(i.state.festival)return bf(i);let e=i.state,t=e.phase===4,n=e.judge===5&&!!e.fresh,s=t?n?"Overtime ended":e.judge===4?"The shift is over":"Armor shattered":"The debt stands",r=t?e.new_tuning?"Tune the fork":e.fresh&&e.judge<5?e.judge===4?"Read the ledger":"Capture the blow":n?"Night Court":"Choose duel":"Retry duel";return $t(s,`
    ${t?lh(e.grade):Gs("bram4")}
    ${e.new_tuning?`<p class="earned-tuning">${e.new_tuning===3?"The Last Appeal is open. ":""}New fork tuning · ${li[e.new_tuning].name}</p>`:""}
    ${n?"<p>You’ve earned the Refrain charter. The Night Court now offers six remixed fights with faster hammers and less life.</p>":t&&e.judge<4&&e.fresh?`<p>${nh[e.judge]}</p>`:""}
    <div class="recap">
      ${Pt("Catches",e.manual)}${Pt("Perfect",e.perfect)}${Pt("Best streak",e.longest)}${Pt("Ripostes",e.ripostes)}
      ${Pt("Choir damage",e.forge_damage)}${Pt("Metal earned","+"+e.award)}
      ${i.count()?Pt("Peals",e.peals)+Pt("Sweeps & dodges",e.dodges):""}
      ${e.lead?Pt("Lead bell",rn[e.lead-1].name)+Pt("Answers",e.answers):""}
    </div>
    <p class="small">${t?"Score "+e.score.toLocaleString("en-US")+" · Best "+e.records[e.judge].toLocaleString("en-US"):e.slips>5?"Try the relaxed timing window or automatic steps in Settings.":Jr[e.judge]}</p>
    <div class="bar">${t&&!e.fresh?at("retry","Again","retry","text-btn"):t?"":at("options","Settings","gear","text-btn")}${Et(t?"reward":"retry",r)}</div>
    ${t?"":at("court","Leave duel","left","text-btn")}`,Nn[e.judge]+(e.night?" · Night":" "),"report")}function Sh(i){return $t("Paused",`
    <p class="small">${i.phase===3?"Continue the closing song. Missed notes repeat.":i.festival?"Free Day · Round "+i.festival+" of 6. Your remaining life and Unison marks carry over.":Jr[i.judge]}</p>
    <div class="pause-list">
      ${Et("resume","Resume")}
      ${at("options","Settings","gear")}
      ${at("how","How to play","book")}
      ${i.phase===3||i.festival?"":at("retry","Restart duel","retry","text-btn")}
      ${i.festival?at("retire","Leave the run","left","text-btn"):at("court","Leave duel","left","text-btn")}
    </div>${oh()}`,i.phase===3?"On the roof":Nn[i.judge],"pause")}function wh(){let i=(e,t,n)=>`<li>${mt(e,24)}<span><b>${t}</b> ${n}</span></li>`;return $t("How to play",`
    <ul class="guide">
      ${i("strike","Parry.","Step onto the marked ring. Press when both gold points reach the diamond. The bright strip is your timing window.")}
      ${i("fork","Riposte.","Hold the parry, then release as the points meet again. An early tap deals less damage. Two early attempts jam the fork until the blow passes.")}
      ${i("ward","Sweep.","Dodge onto the shield ring. Stay there until the blade passes. You can dodge ordinary hammers on either unmarked ring, too.")}
      ${i("pair","Pair.","Tap the first point. Look for a ring change and catch again one beat later.")}
      ${i("seal","Seal.","Catch and hold a violet mark for two beats. Releasing too soon costs one life.")}
    </ul>
    <div class="rules input-guide">
      <p><b>Keys</b> ${ts("1")}${ts("2")}${ts("3")} pick rings, arrows or WASD step, Space or J parries. Enter confirms and Escape pauses or goes back. M mutes.</p>
      <p><b>Mouse or touch</b> Pick a ring, then press the field or the fork to parry. You can also right-click to parry.</p>
      <p><b>Controller</b> D-pad, left stick or bumpers step. A or RT parries. A selects and B or Menu pauses. Bumpers cycle menu items.</p>
      <p><b>Vibration</b> One, two or three pulses tell you the ring a beat ahead. Longer pulses warn of a sweep. While holding, feel for one short pulse before release.</p>
      <p>For slower play, relaxed timing, automatic steps or infinite life, use Settings.</p>
      <p><b>Three seals</b> are yours if you take no wounds, miss no blows and make at least half your catches perfect.</p>
    </div>
    ${Et("back","Got it")}`,"Keep the beat","guide-dialog")}var Th={volume:["Master volume",0,100,5,"%"],music:["Music",0,100,5,"%"],fx:["Effects",0,100,5,"%"],voices:["Voices",0,100,5,"%"],speed:["Game speed",60,110,5,"%"],latency:["Audio lead",-300,300,5," ms"]},jr=Th,Qr=["follow","mercy","mute","reduced","haptics","pulse"];function Eh(i,e,t,n){let s=(o,l,c="")=>Ht("flip-"+o,`<span>${l}${c?"<small>"+c+"</small>":""}</span><b>${i[o]?"On":"Off"}</b>`,"toggle "+(i[o]?"on":""),`aria-pressed="${!!i[o]}"`),r=o=>{let[l,c,h,u,d]=Th[o];return`<label class="slider"><span>${l}</span><input type="range" min="${c}" max="${h}" step="${u}" aria-label="${l}" data-adjust="${o}" value="${i[o]}"><output>${i[o]+d}</output></label>`},a=(o,l,c)=>`<div class="selector"><span>${l}</span><div class="options">${c.map(([h,u])=>Ht("set-"+o+"-"+h,u,"choice "+(i[o]===h?"on":""),`aria-pressed="${i[o]===h}"`)).join("")}</div></div>`;return $t("Settings",`
    <div class="setting-groups"><fieldset>
      <legend>Timing &amp; assistance</legend>
      ${a("grace","Timing grace",[[0,"Strict"],[1,"Standard"],[2,"Relaxed"]])}
      <small>Base window ±${[95,165,252][i.grace]} ms. The first duel adds 65 ms.</small>
      ${r("speed")}${s("follow","Automatic steps","Move to the target ring before each strike.")}${s("mercy","Infinite life","Always keep one life.")}
      ${r("latency")}<small>Raise this if you hear the hammer after you see the impact. Lower it if sound comes early.</small>
      ${at("calibrate","Tap to calibrate","fork","text-btn")}
    </fieldset>
    <fieldset>
      <legend>Sound &amp; touch</legend>
      ${s("mute","Mute all")}${r("volume")}${r("music")}${r("fx")}${r("voices")}
      ${s("pulse","Keep the pulse","Mark every beat with a soft click.")}
      ${s("haptics","Vibration","Count pulses for the ring on supported phones and controllers.")}
      <small>All speech is captioned. Play by sight with the sound off.</small>
    </fieldset>
    <fieldset>
      <legend>Display</legend>
      ${s("reduced","Reduce motion","Stop shake and cut down sparks.")}
      ${a("quality","Rendering",[["auto","Auto"],["fine","3D"],["canvas","Light"]])}
      <small>${e?"Last used "+(e==="metal"?"3D":"Light")+". ":""}Auto adapts to your device. Light uses pre-rendered poses. Changes apply when play starts or resumes.</small>
      ${t?at("full",n?"Exit full screen":"Full screen","","text-btn"):""}
    </fieldset></div>
    ${Et("back","Done")}`,"Changes save immediately","settings")}function Ah(){return $t("Tap in time",`
    <p>Listen for two taps. Then tap the fork on each sound until the ring fills. Use your usual headphones or speakers.</p>
    <div id="tap-dial" aria-live="polite"><b>Listen</b><span>0 / 8</span></div>
    ${Kr("tap","Tap","fork")}<small>Use Space, A, or the button. This changes the audio lead only.</small>
    ${at("back","Cancel","left","text-btn")}`,"Audio calibration","calibration")}function Ch(){return`<div class="loader">${al(72)}<span>Raising the hammer…</span></div>`}function Rh(){return $t("The court went dark",`<p>Some game files could not load. Check your connection, then try again. Your saved progress stays on this device.</p>${Et("reload","Reload")}`,"A broken chain","error")}function Ih(){return`<div class="shade"><section class="modal error">
    ${Ri("Game paused")}<h2>Progress changed in another tab</h2>
    <p>This tab stopped saving to protect your progress. Keep playing in the other tab, or reload the latest save here.</p>
    ${Et("reload","Load latest save")}
  </section></div>`}function Ph(i,e){let t=Array.from({length:6},(n,s)=>{let r=i.procession(s+1);return`<span class="${s<e?"past":""}"><img alt="" src="../art/creditor${r}.webp"><b>${Fn[s]}</b></span>`}).join("");return`<div class="procession" role="img" aria-label="${e} of 6 effigies defeated">${t}</div>`}function Lh(i){let e=i.state;return`<section class="festival-page">
    ${ol(47)}
    ${$t("The Last Appeal",`
      ${Gs("bram6")}
      ${Ph(i,e.run_best)}
      <p>Take your choir through six new duels with one bar of life. Between fights, choose how the crew will help. Keep the metal from every win.</p>
      <div class="recap">
        ${Pt("Charter",zs[e.oath][0])}${Pt("Tuning",li[e.tuning].name)}
        ${Pt("Best score",e.run_record.toLocaleString("en-US"))}${Pt("Clears",e.run_wins)}
      </div>
      <div class="bar">${at("forge","Shield choir","bell","text-btn")}${Et("procession","Begin run")}</div>
    `,"Free Day · One year later","festival-intro")}
  </section>`}function Dh(){return $t("Leave the festival?",`
    <p>Your metal and best score are safe. The next run starts at the first effigy.</p>
    <div class="bar">${at("quit","End run","left","text-btn")}${Et("back","Stay")}</div>`,"The Last Appeal")}function bf(i){let e=i.state,t=e.phase===4,n=t&&e.festival===6,s=t?e.festival:e.festival-1,r="Free Day · "+s+" / 6 effigies",a=c=>c.toLocaleString("en-US"),o=`<div class="recap">
    ${Pt("Run score",a(e.run_score))}${Pt("Metal earned","+"+(e.run_earned+(t?0:e.award)))}
    ${Pt("Life",e.health+" / "+e.life)}${Pt("Peals",e.run_peals+(t?0:e.peals))}
  </div>`;if(!t||n)return $t(t?"Down to scrap":"The crowd cheers",`
      ${t?"<p>The last effigy falls as the sun slips over the rooftops. Someone puts the kettle on.</p>":Gs("bram4")}
      ${Ph(i,s)}${o}
      <p class="small">Best ${a(e.run_record)} · ${e.run_wins} full ${e.run_wins===1?"run":"runs"} · ${e.run_perfect} perfect catches in completed rounds</p>
      <div class="bar">${t?Et("reward","Join the crew"):at("quit","Leave","left","text-btn")+Et("retry","Retry run")}</div>
    `,r,"report festival-result");let l=(c,h,u,d,f=!1)=>Ht("vote-"+c,`${Hs(h)}<span><b>${u}</b><small>${d}</small></span>${mt("arrow",17)}`,"oath ballot",f?"disabled":c===2?"data-main":"");return $t("Call on the crew",`
    <p>${Nn[e.judge]} falls. Choose a hand before facing ${Nn[i.procession(e.festival+1)]}.</p>
    ${o}
    <div class="oaths">
      ${l(1,"bram","Bram · Patch up",e.health===e.life?"Your life bar is full.":"Recover up to two life.",e.health===e.life)}
      ${l(2,"iona","Iona · Rally","Start with full Unison. Double the first peal.")}
      ${l(3,"kit","Kit · Wager",e.health<2?"Needs at least two life.":"Spend one life. Next win earns 50% more score and 12 extra metal.",e.health<2)}
    </div>
    ${at("retire","Leave the run","left","text-btn")}
  `,r,"report festival-vote")}var cl="the-bellfounders-debt.v1";function Sf(i={},e=!1){let t={grace:1,follow:!1,mercy:!1,mute:!1,speed:100,latency:0,pulse:!0,haptics:!0,reduced:e,quality:"auto",volume:85,music:70,fx:85,voices:100};if(!i||typeof i!="object")return t;for(let n of Qr)typeof i[n]=="boolean"&&(t[n]=i[n]);for(let[n,[,s,r,a]]of Object.entries(jr))Number.isFinite(i[n])&&(t[n]=Math.min(r,Math.max(s,Math.round(i[n]/a)*a)));return["auto","fine","canvas"].includes(i.quality)&&(t.quality=i.quality),[0,1,2].includes(i.grace)&&(t.grace=i.grace),t}function Uh(i,e,t=()=>window.localStorage,n=Date.now){let s=null,r=!1,a,o=null,l=!1,c=n();try{a=t(),o=a.getItem(cl)}catch{a=null}try{let _=JSON.parse(o);_&&_.v===1&&(r=i.restore(_.values),s=_.prefs,r&&Number.isSafeInteger(_.stamp)&&(c=_.stamp))}catch{}let h=Sf(s,e);function u(){let _=n(),m=i.work(Math.max(0,Math.min(144e4,_-c)));return c=_,m}function d(){if(a&&!l)try{l=a.getItem(cl)!==o}catch{a=null}return!l}function f(){if(!d()||!a)return!1;let _=JSON.stringify({v:1,values:i.serialize(),prefs:h,stamp:c});try{return o!==_&&a.setItem(cl,_),o=_,!0}catch{return a=null,!1}}let g=u();return o===null&&f(),{prefs:h,save:f,earn:u,away:g,valid:r,current:d,get stale(){return l},get available(){return!!a}}}var Fh=["hammer","clash","ting","toll","slam","chain","fire","crash","bowl","key","bell","drum","tick"],ea=[1,1.189207,1.498307],wf=[["bowl",1],["bell",.59494],["key",1],["bell",1]],Tf=["voice/iona1","voice/collector1","voice/bram1"];function hl(i,e=0){return e?"jubilee":i<2?"shift":i<4?"ledger":"strike"}var Nh={rest:32,shift:40,ledger:48,strike:48,vigil:20,jubilee:48},Ef=["music","fx","voices"];function Af(i,e){let t=i.createGain(),n=i.createWaveShaper();t.gain.value=.25;let s=new Float32Array(8193);for(let r=0;r<s.length;r++){let a=(r-4096)/1024;s[r]=Math.abs(a)<=.68?a:Math.sign(a)*(.68+.22*Math.tanh((Math.abs(a)-.68)/.22))}n.curve=s,e.connect(t),t.connect(n),n.connect(i.destination)}var ta=class{constructor(e,t="../audio/"){this.base=t,this.opts=e,this.buffers=new Map,this.loading=new Map,this.pending=new Set,this.utterance=0,this.next=0,this.playing="",this.missing=!1,this.background=!1}enable(){try{if(!this.ctx){let e=this.ctx=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),t=this.master=e.createGain();t.gain.value=this.background||this.opts.mute?0:this.opts.volume*.009,Af(e,t);for(let n of Ef)this[n]=e.createGain(),this[n].connect(t);this.update()}return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0}catch{return this.missing=!0,!1}}gain(e,t,n=.022){!this.ctx||!e||(e.gain.cancelScheduledValues(this.ctx.currentTime),e.gain.setTargetAtTime(t,this.ctx.currentTime,n))}update(){let e=this.opts;this.gain(this.master,this.background||e.mute?0:e.volume*.009),this.gain(this.music,e.music*(this.line?.0021:.0054)),this.gain(this.fx,e.fx*.0086),this.gain(this.voices,e.voices*.01)}silence(e){this.background=e,this.update()}async load(e){if(!this.ctx)return;if(this.buffers.has(e))return this.buffers.get(e);if(this.loading.has(e))return this.loading.get(e);let t=fetch(this.base+e+".mp3").then(n=>n.ok?n.arrayBuffer():Promise.reject(new Error(e))).then(n=>this.ctx.decodeAudioData(n)).then(n=>(this.buffers.set(e,n),n)).catch(()=>{this.missing=!0}).finally(()=>this.loading.delete(e));return this.loading.set(e,t),t}prepare(e){return this.ctx?Promise.all(e.map(t=>this.load(t))):Promise.resolve()}warm(){this.enable()&&this.prepare(["rest","tick","bell","bowl","key",...Tf])}play(e,t=1,n=1,s=0,r="fx",a=0,o=!1){if(!this.ctx||!this.buffers.has(e))return;let l=this.ctx,c=l.createBufferSource(),h=l.createGain();c.buffer=this.buffers.get(e),c.playbackRate.value=n,h.gain.value=t,c.connect(h),h.connect(this[r]),c.loop=o,o&&(c.loopEnd=Math.min(Nh[e]||c.buffer.duration,c.buffer.duration));let u=l.currentTime+Math.max(s,0);c.start(u,a);let d={src:c,vol:h,at:u,stop:(f=.018)=>{let g=l.currentTime;if(u>g){c.stop();return}this.gain(h,0,f),c.stop(g+f*5)}};return c.onended=()=>{this.pending.delete(d),h.disconnect(),c.disconnect()},this.pending.add(d),d}ambient(e="rest"){!this.ctx||e===this.playing||(this.stopMusic(),this.playing=e,this.load(e).then(()=>{this.playing===e&&!this.song&&(this.song=this.play(e,.82,1,0,"music",0,!0))}))}stopMusic(){if(this.playing="",this.song?.stop(.055),this.song=null,this.scoring=!1,this.ctx)for(let e of this.pending)e.at>this.ctx.currentTime&&e.stop()}quiet(){this.stopMusic(),this.stopVoice();for(let e of this.pending)e.stop(.014)}stopVoice(){this.utterance++,this.line?.stop(.012),this.line=null,this.update()}async speak(e){this.stopVoice();let t=this.utterance;if(!e||!this.ctx)return;let n="voice/"+e,s=await this.load(n);if(!(!s||t!==this.utterance))return this.line=this.play(n,.91,1,0,"voices"),this.update(),this.line.src.addEventListener("ended",()=>{t===this.utterance&&(this.line=null,this.update())}),s.duration}bell(e,t=.45,n=0,s=1){let[r,a]=wf[e];return this.play(r,t,a*s,n)}count(e,t=.08){if(!this.ctx)return;this.stopVoice(),this.stopMusic();let n=this.opts.speed/100,s=this.opts.latency/1e3;this.speed=n;let r=Math.max(t,s+.025);if(this.origin=this.ctx.currentTime+r-e.at/(n*1e3)-s,this.next=Math.ceil(e.at/e.period),this.scoring=!0,e.phase!==3){let a=hl(e.judge,e.festival),o=(a==="shift"?625:500)/e.period*n,l=(e.at/(n*1e3)+Math.max(0,s-r))*o+(a==="strike"?.045:e.festival?8*(e.festival-1):0);this.playing="duel",this.song=this.play(a,.84,o,r-s,"music",l%Nh[a],!0)}else this.playing="vigil",this.song=this.play("vigil",.42+e.passage*.086,n,r-s,"music",e.at/1e3%20,!0);return r*1e3}beat(e){let t=e.state;if(!this.scoring||!this.ctx)return;let n=this.ctx.currentTime,s=this.origin+this.next*t.period/(this.speed*1e3);for(;s<n+.144;){let r=this.next++,a=s-n;if(a>-.125){let o=(r-4)%8+1,l=r<4;if((l||this.opts.pulse)&&(this.play(r%4===0?"drum":"tick",l?.59:.32,r%4===0?.94:.84,a),l&&this.play("hammer",.17,r===3?1.07:.781,a)),!l){let h=e.answer_at(r),u=e.mask(o)|h,d=t.phase===3?1:(!t.festival&&t.judge<2?625:500)/t.period;for(let f=0;f<4;f++)u&1<<f&&this.bell(f,h&1<<f?.45:.29,a,d)}let c=t.next===r*t.period?t.cue:t.last_due===r*t.period?t.last_cue:0;if(c&&t.phase===1&&(Math.floor(c/10)===2?this.play("fire",.29,1.49,a-.055):(this.play("slam",.62,.86+.08*(c%10),a-.021),this.play("hammer",.43,.65+.098*(c%10),a))),(r+1)*t.period===t.next){let h=Math.floor(t.cue/10),u=ea[t.cue%10];h===2?this.play("chain",.41,1.37,a):this.play(h===4?"key":"bowl",.33,u,a)}}s=this.origin+this.next*t.period/(this.speed*1e3)}}react(e){if(e.peal_at===e.signal_at){for(let t=0;t<4;t++)e.levels[t]&&this.bell(t,.34,t*.045);this.play("ting",.34,1.24,.095)}switch(e.signal){case je.CATCH:case je.PERFECT:case je.PAIR:this.play("clash",.44,e.signal===11?1.56:1.07),this.play("bell",.49,ea[e.lane]),e.signal===1&&this.play("ting",.27,.721);break;case je.WARD:this.play("ting",.61,.68);break;case je.STEP:this.play("tick",.42,1.3),this.play("key",.36,1.33);break;case je.RIPOSTE:case je.TAP:this.play("fire",e.signal===4?.59:.27,1.48),this.play("drum",.59,.91,.09),this.play("toll",e.signal===4?.46:.24,e.signal===4?1.12:.85,.055);break;case je.HURT:this.play("chain",.64,.83),this.play("drum",.6,.69);break;case je.NOTE:this.playing==="vigil"&&this.gain(this.song?.vol,.42+e.passage*.086,.25),this.play("bell",.59,ea[e.lane]),this.play("bowl",.49,ea[e.lane]),this.bell(Math.floor((e.passage-1)/2),.48,.304);break;case je.AGAIN:this.play("tick",.26,.56);break;case 15:this.play("chain",.45,1.46);break}}};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var su=0,$l=1,ru=2;var ql=1,au=2,Vn=3,Qn=0,en=1,Tn=2,ni=0,Fi=1,Yl=2,Zl=3,Jl=4,ou=5,_i=100,lu=101,cu=102,hu=103,uu=104,du=200,fu=201,pu=202,mu=203,wa=204,Ta=205,gu=206,_u=207,xu=208,vu=209,yu=210,bu=211,Mu=212,Su=213,wu=214,eo=0,to=1,no=2,Oi=3,io=4,so=5,ro=6,ao=7,Kl=0,Tu=1,Eu=2,ii=0,Au=1,Cu=2,Ru=3,Iu=4,Pu=5,Lu=6,Du=7;var jl=300,Hi=301,Gi=302,oo=303,lo=304,Lr=306,ms=1e3,gi=1001,Ea=1002,on=1003,Uu=1004;var Dr=1005;var _n=1006,co=1007;var bi=1008,Ql=1008,Hn=1009,ec=1010,tc=1011,Ts=1012,ho=1013,Mi=1014,Gn=1015,Es=1016,uo=1017,fo=1018,As=1020,nc=35902,ic=35899,sc=1021,rc=1022,En=1023,gs=1026,Cs=1027,ac=1028,po=1029,oc=1030,mo=1031;var go=1033,Ur=33776,Nr=33777,Fr=33778,Or=33779,_o=35840,xo=35841,vo=35842,yo=35843,bo=36196,Mo=37492,So=37496,wo=37808,To=37809,Eo=37810,Ao=37811,Co=37812,Ro=37813,Io=37814,Po=37815,Lo=37816,Do=37817,Uo=37818,No=37819,Fo=37820,Oo=37821,Bo=36492,ko=36494,zo=36495,Vo=36283,Ho=36284,Go=36285,Wo=36286;var js=2300,Aa=2301,Sa=2302,Ol=2400,Bl=2401,kl=2402;var Nu=3200,Fu=3201;var Ou=0,Bu=1,si="",gn="srgb",Bi="srgb-linear",Qs="linear",ft="srgb";var Ui=7680;var zl=519,ku=512,zu=513,Vu=514,lc=515,Hu=516,Gu=517,Wu=518,Xu=519,Vl=35044;var cc="300 es",Dn=2e3,er=2001;var ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Ca=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function tt(i,e,t){return Math.max(e,Math.min(t,i))}function Cf(i,e){return(i%e+e)%e}function dl(i,e,t){return(1-t)*i+t*e}function Ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*_,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let R=Math.sqrt(y),A=Math.atan2(R,p*S);m=Math.sin(m*A)/R,o=Math.sin(o*A)/R}let b=o*S;if(l=l*m+d*b,c=c*m+f*b,h=h*m+g*b,u=u*m+_*b,m===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Oh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Oh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new F,Oh=new ti,Ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],y=s[4],b=s[7],R=s[2],A=s[5],P=s[8];return r[0]=a*_+o*S+l*R,r[3]=a*m+o*y+l*A,r[6]=a*p+o*b+l*P,r[1]=c*_+h*S+u*R,r[4]=c*m+h*y+u*A,r[7]=c*p+h*b+u*P,r[2]=d*_+f*S+g*R,r[5]=d*m+f*y+g*A,r[8]=d*p+f*b+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(pl.makeScale(e,t)),this}rotate(e){return this.premultiply(pl.makeRotation(-e)),this}translate(e,t){return this.premultiply(pl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Ke;function hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $u(){let i=tr("canvas");return i.style.display="block",i}var Bh={};function _s(i){i in Bh||(Bh[i]=!0,console.warn(i))}function qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var kh=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:Bi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ft&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bi]:{primaries:e,whitePoint:n,transfer:Qs,toXYZ:kh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:kh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var ot=Rf();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,Ra=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=tr("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},If=0,xs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ra.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pf=0,gl=new F,ln=class i extends ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gi,s=gi,r=_n,a=bi,o=En,l=Hn,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=Rs(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=jl;ln.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,b=(f+1)/2,R=(p+1)/2,A=(h+d)/4,P=(u+_)/4,T=(g+m)/4;return y>b&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=P/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=T/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(d-h)/S,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new ln(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),ia.subVectors(this.max,Xs),is.subVectors(e.a,Xs),ss.subVectors(e.b,Xs),rs.subVectors(e.c,Xs),ci.subVectors(ss,is),hi.subVectors(rs,ss),Ii.subVectors(is,rs);let t=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ii.z,Ii.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ii.z,0,-Ii.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ii.y,Ii.x,0];return!_l(t,is,ss,rs,ia)||(t=[1,0,0,0,1,0,0,0,1],!_l(t,is,ss,rs,ia))?!1:(sa.crossVectors(ci,hi),t=[sa.x,sa.y,sa.z],_l(t,is,ss,rs,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$n=[new F,new F,new F,new F,new F,new F,new F,new F],In=new F,na=new xi,is=new F,ss=new F,rs=new F,ci=new F,hi=new F,Ii=new F,Xs=new F,ia=new F,sa=new F,Pi=new F;function _l(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=e.dot(Pi),c=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Lf=new xi,$s=new F,xl=new F,vs=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Lf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$s.subVectors(e,this.center);let t=$s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($s.copy(e.center).add(xl)),this.expandByPoint($s.copy(e.center).sub(xl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qn=new F,vl=new F,ra=new F,ui=new F,yl=new F,aa=new F,bl=new F,La=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vl.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(vl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ra),o=ui.dot(this.direction),l=-ui.dot(ra),c=ui.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vl).addScaledVector(ra,d),f}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){yl.subVectors(t,e),aa.subVectors(n,e),bl.crossVectors(yl,aa);let a=this.direction.dot(bl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,e);let l=o*this.direction.dot(aa.crossVectors(ui,aa));if(l<0)return null;let c=o*this.direction.dot(yl.cross(ui));if(c<0||l+c>a)return null;let h=-o*ui.dot(bl);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Df,e,Uf)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),di.crossVectors(n,pn),di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),di.crossVectors(n,pn)),di.normalize(),oa.crossVectors(pn,di),s[0]=di.x,s[4]=oa.x,s[8]=pn.x,s[1]=di.y,s[5]=oa.y,s[9]=pn.y,s[2]=di.z,s[6]=oa.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],y=n[7],b=n[11],R=n[15],A=s[0],P=s[4],T=s[8],x=s[12],v=s[1],w=s[5],L=s[9],D=s[13],N=s[2],B=s[6],k=s[10],q=s[14],V=s[3],ae=s[7],re=s[11],ie=s[15];return r[0]=a*A+o*v+l*N+c*V,r[4]=a*P+o*w+l*B+c*ae,r[8]=a*T+o*L+l*k+c*re,r[12]=a*x+o*D+l*q+c*ie,r[1]=h*A+u*v+d*N+f*V,r[5]=h*P+u*w+d*B+f*ae,r[9]=h*T+u*L+d*k+f*re,r[13]=h*x+u*D+d*q+f*ie,r[2]=g*A+_*v+m*N+p*V,r[6]=g*P+_*w+m*B+p*ae,r[10]=g*T+_*L+m*k+p*re,r[14]=g*x+_*D+m*q+p*ie,r[3]=S*A+y*v+b*N+R*V,r[7]=S*P+y*w+b*B+R*ae,r[11]=S*T+y*L+b*k+R*re,r[15]=S*x+y*D+b*q+R*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,b=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,R=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,A=t*S+n*y+s*b+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=S*P,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*P,e[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*P,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*P,e[4]=y*P,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*P,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*P,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*P,e[8]=b*P,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*P,e[10]=(a*_*r-g*o*r+g*n*c-t*_*c-a*n*p+t*o*p)*P,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*f-t*o*f)*P,e[12]=R*P,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*P,e[14]=(g*o*s-a*_*s-g*n*l+t*_*l+a*n*m-t*o*m)*P,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,S=l*c,y=l*h,b=l*u,R=n.x,A=n.y,P=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+b)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-b)*A,s[5]=(1-(d+p))*A,s[6]=(m+S)*A,s[7]=0,s[8]=(g+y)*P,s[9]=(m-S)*P,s[10]=(1-(d+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/a,u=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Dn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===er)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Dn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===er)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new F,Pn=new It,Df=new F(0,0,0),Uf=new F(1,1,1),di=new F,oa=new F,pn=new F,Vh=new It,Hh=new ti,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nf=0,Gh=new F,os=new ti,Yn=new It,la=new F,qs=new F,Ff=new F,Of=new ti,Wh=new F(1,0,0),Xh=new F(0,1,0),$h=new F(0,0,1),qh={type:"added"},Bf={type:"removed"},ls={type:"childadded",child:null},Ml={type:"childremoved",child:null},cn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new kn,n=new ti,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new Ke}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Wh,e)}rotateY(e){return this.rotateOnAxis(Xh,e)}rotateZ(e){return this.rotateOnAxis($h,e)}translateOnAxis(e,t){return Gh.copy(e).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wh,e)}translateY(e){return this.translateOnAxis(Xh,e)}translateZ(e){return this.translateOnAxis($h,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(qs,la,this.up):Yn.lookAt(la,qs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Yn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qh),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bf),Ml.child=e,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qh),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new F(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ln=new F,Zn=new F,Sl=new F,Jn=new F,cs=new F,hs=new F,Yh=new F,wl=new F,Tl=new F,El=new F,Al=new bt,Cl=new bt,Rl=new bt,mi=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),Zn.subVectors(n,t),Sl.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(Zn),l=Ln.dot(Sl),c=Zn.dot(Zn),h=Zn.dot(Sl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Al.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(e,t),Cl.fromBufferAttribute(e,n),Rl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),Zn.subVectors(e,t),Ln.cross(Zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Ln.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),wl.subVectors(e,n);let l=cs.dot(wl),c=hs.dot(wl);if(l<=0&&c<=0)return t.copy(n);Tl.subVectors(e,s);let h=cs.dot(Tl),u=hs.dot(Tl);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(cs,a);El.subVectors(e,r);let f=cs.dot(El),g=hs.dot(El);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(hs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Yh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Yh,o);let p=1/(m+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Il(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Cf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Il(a,r,e+1/3),this.g=Il(a,r,e),this.b=Il(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return ot.workingToColorSpace(Zt.copy(this),e),Math.round(tt(Zt.r*255,0,255))*65536+Math.round(tt(Zt.g*255,0,255))*256+Math.round(tt(Zt.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=gn){ot.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(ca);let n=dl(fi.h,ca.h,t),s=dl(fi.s,ca.s,t),r=dl(fi.l,ca.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new lt;lt.NAMES=Yu;var kf=0,ki=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=Fi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wa,this.blendDst=Ta,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==wa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sr=class extends ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new F,ha=new be,zf=0,Ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vl,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ha.fromBufferAttribute(this,t),ha.applyMatrix3(e),this.setXY(t,ha.x,ha.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=an(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vl&&(e.usage=this.usage),e}};var rr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ar=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var rt=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vf=0,wn=new It,Pl=new cn,us=new F,mn=new xi,Ys=new xi,Gt=new F,Nt=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hc(e)?ar:rr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return Pl.lookAt(e),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(mn.min,Ys.min),mn.expandByPoint(Gt),Gt.addVectors(mn.max,Ys.max),mn.expandByPoint(Gt)):(mn.expandByPoint(Ys.min),mn.expandByPoint(Ys.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(e,c),Gt.add(us)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new F,l[T]=new F;let c=new F,h=new F,u=new F,d=new be,f=new be,g=new be,_=new F,m=new F;function p(T,x,v){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(w),o[T].add(_),o[x].add(_),o[v].add(_),l[T].add(m),l[x].add(m),l[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,x=S.length;T<x;++T){let v=S[T],w=v.start,L=v.count;for(let D=w,N=w+L;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new F,b=new F,R=new F,A=new F;function P(T){R.fromBufferAttribute(s,T),A.copy(R);let x=o[T];y.copy(x),y.sub(R.multiplyScalar(R.dot(x))).normalize(),b.crossVectors(A,x);let w=b.dot(l[T])<0?-1:1;a.setXYZW(T,y.x,y.y,y.z,w)}for(let T=0,x=S.length;T<x;++T){let v=S[T],w=v.start,L=v.count;for(let D=w,N=w+L;D<N;D+=3)P(e.getX(D+0)),P(e.getX(D+1)),P(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ot(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zh=new It,Li=new La,ua=new vs,Jh=new F,da=new F,fa=new F,pa=new F,Ll=new F,ma=new F,Kh=new F,ga=new F,Kt=class extends cn{constructor(e=new Nt,t=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ma.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ll.fromBufferAttribute(u,e),a?ma.addScaledVector(Ll,h):ma.addScaledVector(Ll.sub(t),h))}t.add(ma)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(ua.containsPoint(Li.origin)===!1&&(Li.intersectSphere(ua,Jh)===null||Li.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(Zh.copy(r).invert(),Li.copy(e.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,R=y;b<R;b+=3){let A=o.getX(b),P=o.getX(b+1),T=o.getX(b+2);s=_a(this,p,e,n,c,h,u,A,P,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=o.getX(m),y=o.getX(m+1),b=o.getX(m+2);s=_a(this,a,e,n,c,h,u,S,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],S=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=S,R=y;b<R;b+=3){let A=b,P=b+1,T=b+2;s=_a(this,p,e,n,c,h,u,A,P,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let S=m,y=m+1,b=m+2;s=_a(this,a,e,n,c,h,u,S,y,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hf(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Qn,o),l===null)return null;ga.copy(o),ga.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ga);return c<t.near||c>t.far?null:{distance:c,point:ga.clone(),object:i}}function _a(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,da),i.getVertexPosition(l,fa),i.getVertexPosition(c,pa);let h=Hf(i,e,t,n,da,fa,pa,Kh);if(h){let u=new F;mi.getBarycoord(Kh,da,fa,pa,u),s&&(h.uv=mi.getInterpolatedAttribute(s,o,l,c,u,new be)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,u,new be)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};mi.getNormal(da,fa,pa,d.normal),h.face=d,h.barycoord=u}return h}var zn=class i extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function g(_,m,p,S,y,b,R,A,P,T,x){let v=b/P,w=R/T,L=b/2,D=R/2,N=A/2,B=P+1,k=T+1,q=0,V=0,ae=new F;for(let re=0;re<k;re++){let ie=re*w-D;for(let pe=0;pe<B;pe++){let Te=pe*v-L;ae[_]=Te*S,ae[m]=ie*y,ae[p]=N,c.push(ae.x,ae.y,ae.z),ae[_]=0,ae[m]=0,ae[p]=A>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(pe/P),u.push(1-re/T),q+=1}}for(let re=0;re<T;re++)for(let ie=0;ie<P;ie++){let pe=d+ie+B*re,Te=d+ie+B*(re+1),Be=d+(ie+1)+B*(re+1),De=d+(ie+1)+B*re;l.push(pe,Te,De),l.push(Te,Be,De),V+=6}o.addGroup(f,V,x),f+=V,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function Gf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Zu={clone:Wi,merge:jt},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=Gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},or=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new F,jh=new be,Qh=new be,Jt=class extends or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(pi.x,pi.y).multiplyScalar(-e/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-e/pi.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Qh),t.subVectors(Qh,jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ul*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ds=-90,fs=1,Da=class extends cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(ds,fs,e,t);s.layers=this.layers,this.add(s);let r=new Jt(ds,fs,e,t);r.layers=this.layers,this.add(r);let a=new Jt(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new Jt(ds,fs,e,t);o.layers=this.layers,this.add(o);let l=new Jt(ds,fs,e,t);l.layers=this.layers,this.add(l);let c=new Jt(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lr=class extends ln{constructor(e=[],t=Hi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ua=class extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zn(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:ni});r.uniforms.tEquirect.value=t;let a=new Kt(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=_n),new Da(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Kn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$f={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($f)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var cr=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var hr=class extends ln{constructor(e=null,t=1,n=1,s,r,a,o,l,c=on,h=on,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dl=new F,qf=new F,Yf=new Ke,On=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dl.subVectors(n,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(Dl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Di=new vs,Zf=new be(.5,.5),xa=new F,ur=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],y=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,p-g,R-S).normalize(),s[1].setComponents(c+a,f+h,p+g,R+S).normalize(),s[2].setComponents(c+o,f+u,p+_,R+y).normalize(),s[3].setComponents(c-o,f-u,p-_,R-y).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,f-d,p-m,R-b).normalize();else if(s[4].setComponents(c-l,f-d,p-m,R-b).normalize(),t===Dn)s[5].setComponents(c+l,f+d,p+m,R+b).normalize();else if(t===er)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(e){Di.center.set(0,0,0);let t=Zf.distanceTo(e.center);return Di.radius=.7071067811865476+t,Di.applyMatrix4(e.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xa.x=s.normal.x>0?e.max.x:e.min.x,xa.y=s.normal.y>0?e.max.y:e.min.y,xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var dr=class extends ln{constructor(e,t,n=Mi,s,r,a,o=on,l=on,c,h=gs,u=1){if(h!==gs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fr=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var pr=class i extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function S(){let b=new F,R=new F,A=0,P=(t-e)/n;for(let T=0;T<=r;T++){let x=[],v=T/r,w=v*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,N=D*l+o,B=Math.sin(N),k=Math.cos(N);R.x=w*B,R.y=-v*n+m,R.z=w*k,u.push(R.x,R.y,R.z),b.set(B,P,k).normalize(),d.push(b.x,b.y,b.z),f.push(D,1-v),x.push(g++)}_.push(x)}for(let T=0;T<s;T++)for(let x=0;x<r;x++){let v=_[x][T],w=_[x+1][T],L=_[x+1][T+1],D=_[x][T+1];(e>0||x!==0)&&(h.push(v,w,D),A+=3),(t>0||x!==r-1)&&(h.push(w,L,D),A+=3)}c.addGroup(p,A,0),p+=A}function y(b){let R=g,A=new be,P=new F,T=0,x=b===!0?e:t,v=b===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let w=g;for(let L=0;L<=s;L++){let N=L/s*l+o,B=Math.cos(N),k=Math.sin(N);P.x=x*k,P.y=m*v,P.z=x*B,u.push(P.x,P.y,P.z),d.push(0,v,0),A.x=B*.5+.5,A.y=k*.5*v+.5,f.push(A.x,A.y),g++}for(let L=0;L<s;L++){let D=R+L,N=w+L;b===!0?h.push(N,N+1,D):h.push(N+1,N,D),T+=3}c.addGroup(p,T,b===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Na=class i extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let y=new F,b=new F,R=new F;for(let A=0;A<t.length;A+=3)f(t[A+0],y),f(t[A+1],b),f(t[A+2],R),l(y,b,R,S)}function l(S,y,b,R){let A=R+1,P=[];for(let T=0;T<=A;T++){P[T]=[];let x=S.clone().lerp(b,T/A),v=y.clone().lerp(b,T/A),w=A-T;for(let L=0;L<=w;L++)L===0&&T===A?P[T][L]=x:P[T][L]=x.clone().lerp(v,L/w)}for(let T=0;T<A;T++)for(let x=0;x<2*(A-T)-1;x++){let v=Math.floor(x/2);x%2===0?(d(P[T][v+1]),d(P[T+1][v]),d(P[T][v])):(d(P[T][v+1]),d(P[T+1][v+1]),d(P[T+1][v]))}}function c(S){let y=new F;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(S),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function h(){let S=new F;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let b=m(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;a.push(b,1-R)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){let y=a[S+0],b=a[S+2],R=a[S+4],A=Math.max(y,b,R),P=Math.min(y,b,R);A>.9&&P<.1&&(y<.2&&(a[S+0]+=1),b<.2&&(a[S+2]+=1),R<.2&&(a[S+4]+=1))}}function d(S){r.push(S.x,S.y,S.z)}function f(S,y){let b=S*3;y.x=e[b+0],y.y=e[b+1],y.z=e[b+2]}function g(){let S=new F,y=new F,b=new F,R=new F,A=new be,P=new be,T=new be;for(let x=0,v=0;x<r.length;x+=9,v+=6){S.set(r[x+0],r[x+1],r[x+2]),y.set(r[x+3],r[x+4],r[x+5]),b.set(r[x+6],r[x+7],r[x+8]),A.set(a[v+0],a[v+1]),P.set(a[v+2],a[v+3]),T.set(a[v+4],a[v+5]),R.copy(S).add(y).add(b).divideScalar(3);let w=m(R);_(A,v+0,S,w),_(P,v+2,y,w),_(T,v+4,b,w)}}function _(S,y,b,R){R<0&&S.x===1&&(a[y]=S.x-1),b.x===0&&b.z===0&&(a[y]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new be:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],o=new F,l=new It;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(tt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(tt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bs=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fa=class extends bs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function dc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var va=new F,Ul=new dc,Nl=new dc,Fl=new dc,Ms=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),c=va);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ul.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Nl.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Fl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ul.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nl.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ul.calc(l),Nl.calc(l),Fl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function eu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Jf(i,e){let t=1-i;return t*t*e}function Kf(i,e){return 2*(1-i)*i*e}function jf(i,e){return i*i*e}function Js(i,e,t,n){return Jf(i,e)+Kf(i,t)+jf(i,n)}function Qf(i,e){let t=1-i;return t*t*t*e}function ep(i,e){let t=1-i;return 3*t*t*i*e}function tp(i,e){return 3*(1-i)*i*i*e}function np(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return Qf(i,e)+ep(i,t)+tp(i,n)+np(i,s)}var mr=class extends vn{constructor(e=new be,t=new be,n=new be,s=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Oa=class extends vn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y),Ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gr=class extends vn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends vn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_r=class extends vn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xr=class extends vn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Js(e,s.x,r.x,a.x),Js(e,s.y,r.y,a.y),Js(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(eu(o,l.x,c.x,h.x,u.x),eu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new be().fromArray(s))}return this}},ka=Object.freeze({__proto__:null,ArcCurve:Fa,CatmullRomCurve3:Ms,CubicBezierCurve:mr,CubicBezierCurve3:Oa,EllipseCurve:bs,LineCurve:gr,LineCurve3:Ba,QuadraticBezierCurve:_r,QuadraticBezierCurve3:xr,SplineCurve:vr}),za=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ka[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ka[s.type]().fromJSON(s))}return this}},yr=class extends za{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new gr(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new _r(this.currentPoint.clone(),new be(e,t),new be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new mr(this.currentPoint.clone(),new be(e,t),new be(n,s),new be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new bs(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends yr{constructor(e){super(e),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new yr().fromJSON(s))}return this}};function ip(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ju(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=lp(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return br(r,a,t,o,l,c,0),a}function Ju(i,e,t,n,s){let r;if(s===vp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=tu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=tu(a/n|0,i[a],i[a+1],r);return r&&ws(r,r.next)&&(Sr(r),r=r.next),r}function zi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ws(t,t.next)||At(t.prev,t,t.next)===0)){if(Sr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function br(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?rp(i,n,s,r):sp(i)){e.push(l.i,i.i,c.i),Sr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=ap(zi(i),e),br(i,e,t,n,s,r,2)):a===2&&op(i,e,t,n,s,r):br(zi(i),e,t,n,s,r,1);break}}}function sp(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Zs(s,o,r,l,a,c,g.x,g.y)&&At(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function rp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),p=Hl(f,g,e,t,n),S=Hl(_,m,e,t,n),y=i.prevZ,b=i.nextZ;for(;y&&y.z>=p&&b&&b.z<=S;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Zs(o,h,l,u,c,d,b.x,b.y)&&At(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&Zs(o,h,l,u,c,d,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=S;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Zs(o,h,l,u,c,d,b.x,b.y)&&At(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ap(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ws(n,s)&&ju(n,t,t.next,s)&&Mr(n,s)&&Mr(s,n)&&(e.push(n.i,t.i,s.i),Sr(t),Sr(t.next),t=i=s),t=t.next}while(t!==i);return zi(t)}function op(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gp(a,o)){let l=Qu(a,o);a=zi(a,a.next),l=zi(l,l.next),br(a,e,t,n,s,r,0),br(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function lp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ju(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(mp(c))}s.sort(cp);for(let r=0;r<s.length;r++)t=hp(s[r],t);return t}function cp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function hp(i,e){let t=up(i,e);if(!t)return e;let n=Qu(t,i);return zi(n,n.next),zi(t,t.next)}function up(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(ws(i,t))return t;do{if(ws(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Ku(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Mr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&dp(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function dp(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function fp(i,e,t,n){let s=i;do s.z===0&&(s.z=Hl(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,pp(s)}function pp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Hl(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ku(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Zs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ku(i,e,t,n,s,r,a,o)}function gp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&(Mr(i,e)&&Mr(e,i)&&xp(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||ws(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ws(i,e){return i.x===e.x&&i.y===e.y}function ju(i,e,t,n){let s=ba(At(i,e,t)),r=ba(At(i,e,n)),a=ba(At(t,n,i)),o=ba(At(t,n,e));return!!(s!==r&&a!==o||s===0&&ya(i,t,e)||r===0&&ya(i,n,e)||a===0&&ya(t,i,n)||o===0&&ya(t,e,n))}function ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ba(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ju(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Mr(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function xp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Qu(i,e){let t=Gl(i.i,i.x,i.y),n=Gl(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tu(i,e,t,n){let s=Gl(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Wl=class{static triangulate(e,t,n=2){return ip(e,t,n)}},Ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];nu(e),iu(n,e);let a=e.length;t.forEach(nu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,iu(n,t[l]);let o=Wl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function nu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function iu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var wr=class i extends Nt{constructor(e=new Ss([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new rt(s,3)),this.setAttribute("uv",new rt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:yp,y,b=!1,R,A,P,T;p&&(y=p.getSpacedPoints(h),b=!0,d=!1,R=p.computeFrenetFrames(h,!1),A=new F,P=new F,T=new F),d||(m=0,f=0,g=0,_=0);let x=o.extractPoints(c),v=x.shape,w=x.holes;if(!Ni.isClockWise(v)){v=v.reverse();for(let Y=0,Q=w.length;Y<Q;Y++){let ee=w[Y];Ni.isClockWise(ee)&&(w[Y]=ee.reverse())}}function D(Y){let ee=10000000000000001e-36,te=Y[0];for(let de=1;de<=Y.length;de++){let le=de%Y.length,me=Y[le],Ce=me.x-te.x,ke=me.y-te.y,C=Ce*Ce+ke*ke,M=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(te.x),Math.abs(te.y)),G=ee*M*M;if(C<=G){Y.splice(le,1),de--;continue}te=me}}D(v),w.forEach(D);let N=w.length,B=v;for(let Y=0;Y<N;Y++){let Q=w[Y];v=v.concat(Q)}function k(Y,Q,ee){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(Q,ee)}let q=v.length;function V(Y,Q,ee){let te,de,le,me=Y.x-Q.x,Ce=Y.y-Q.y,ke=ee.x-Y.x,C=ee.y-Y.y,M=me*me+Ce*Ce,G=me*C-Ce*ke;if(Math.abs(G)>Number.EPSILON){let K=Math.sqrt(M),oe=Math.sqrt(ke*ke+C*C),j=Q.x-Ce/K,Le=Q.y+me/K,xe=ee.x-C/oe,ue=ee.y+ke/oe,Ie=((xe-j)*C-(ue-Le)*ke)/(me*C-Ce*ke);te=j+me*Ie-Y.x,de=Le+Ce*Ie-Y.y;let fe=te*te+de*de;if(fe<=2)return new be(te,de);le=Math.sqrt(fe/2)}else{let K=!1;me>Number.EPSILON?ke>Number.EPSILON&&(K=!0):me<-Number.EPSILON?ke<-Number.EPSILON&&(K=!0):Math.sign(Ce)===Math.sign(C)&&(K=!0),K?(te=-Ce,de=me,le=Math.sqrt(M)):(te=me,de=Ce,le=Math.sqrt(M/2))}return new be(te/le,de/le)}let ae=[];for(let Y=0,Q=B.length,ee=Q-1,te=Y+1;Y<Q;Y++,ee++,te++)ee===Q&&(ee=0),te===Q&&(te=0),ae[Y]=V(B[Y],B[ee],B[te]);let re=[],ie,pe=ae.concat();for(let Y=0,Q=N;Y<Q;Y++){let ee=w[Y];ie=[];for(let te=0,de=ee.length,le=de-1,me=te+1;te<de;te++,le++,me++)le===de&&(le=0),me===de&&(me=0),ie[te]=V(ee[te],ee[le],ee[me]);re.push(ie),pe=pe.concat(ie)}let Te;if(m===0)Te=Ni.triangulateShape(B,w);else{let Y=[],Q=[];for(let ee=0;ee<m;ee++){let te=ee/m,de=f*Math.cos(te*Math.PI/2),le=g*Math.sin(te*Math.PI/2)+_;for(let me=0,Ce=B.length;me<Ce;me++){let ke=k(B[me],ae[me],le);X(ke.x,ke.y,-de),te===0&&Y.push(ke)}for(let me=0,Ce=N;me<Ce;me++){let ke=w[me];ie=re[me];let C=[];for(let M=0,G=ke.length;M<G;M++){let K=k(ke[M],ie[M],le);X(K.x,K.y,-de),te===0&&C.push(K)}te===0&&Q.push(C)}}Te=Ni.triangulateShape(Y,Q)}let Be=Te.length,De=g+_;for(let Y=0;Y<q;Y++){let Q=d?k(v[Y],pe[Y],De):v[Y];b?(P.copy(R.normals[0]).multiplyScalar(Q.x),A.copy(R.binormals[0]).multiplyScalar(Q.y),T.copy(y[0]).add(P).add(A),X(T.x,T.y,T.z)):X(Q.x,Q.y,0)}for(let Y=1;Y<=h;Y++)for(let Q=0;Q<q;Q++){let ee=d?k(v[Q],pe[Q],De):v[Q];b?(P.copy(R.normals[Y]).multiplyScalar(ee.x),A.copy(R.binormals[Y]).multiplyScalar(ee.y),T.copy(y[Y]).add(P).add(A),X(T.x,T.y,T.z)):X(ee.x,ee.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let Q=Y/m,ee=f*Math.cos(Q*Math.PI/2),te=g*Math.sin(Q*Math.PI/2)+_;for(let de=0,le=B.length;de<le;de++){let me=k(B[de],ae[de],te);X(me.x,me.y,u+ee)}for(let de=0,le=w.length;de<le;de++){let me=w[de];ie=re[de];for(let Ce=0,ke=me.length;Ce<ke;Ce++){let C=k(me[Ce],ie[Ce],te);b?X(C.x,C.y+y[h-1].y,y[h-1].x+ee):X(C.x,C.y,u+ee)}}}$(),se();function $(){let Y=s.length/3;if(d){let Q=0,ee=q*Q;for(let te=0;te<Be;te++){let de=Te[te];ne(de[2]+ee,de[1]+ee,de[0]+ee)}Q=h+m*2,ee=q*Q;for(let te=0;te<Be;te++){let de=Te[te];ne(de[0]+ee,de[1]+ee,de[2]+ee)}}else{for(let Q=0;Q<Be;Q++){let ee=Te[Q];ne(ee[2],ee[1],ee[0])}for(let Q=0;Q<Be;Q++){let ee=Te[Q];ne(ee[0]+q*h,ee[1]+q*h,ee[2]+q*h)}}n.addGroup(Y,s.length/3-Y,0)}function se(){let Y=s.length/3,Q=0;ve(B,Q),Q+=B.length;for(let ee=0,te=w.length;ee<te;ee++){let de=w[ee];ve(de,Q),Q+=de.length}n.addGroup(Y,s.length/3-Y,1)}function ve(Y,Q){let ee=Y.length;for(;--ee>=0;){let te=ee,de=ee-1;de<0&&(de=Y.length-1);for(let le=0,me=h+m*2;le<me;le++){let Ce=q*le,ke=q*(le+1),C=Q+te+Ce,M=Q+de+Ce,G=Q+de+ke,K=Q+te+ke;he(C,M,G,K)}}}function X(Y,Q,ee){l.push(Y),l.push(Q),l.push(ee)}function ne(Y,Q,ee){Pe(Y),Pe(Q),Pe(ee);let te=s.length/3,de=S.generateTopUV(n,s,te-3,te-2,te-1);I(de[0]),I(de[1]),I(de[2])}function he(Y,Q,ee,te){Pe(Y),Pe(Q),Pe(te),Pe(Q),Pe(ee),Pe(te);let de=s.length/3,le=S.generateSideWallUV(n,s,de-6,de-3,de-2,de-1);I(le[0]),I(le[1]),I(le[3]),I(le[1]),I(le[2]),I(le[3])}function Pe(Y){s.push(l[Y*3+0]),s.push(l[Y*3+1]),s.push(l[Y*3+2])}function I(Y){r.push(Y.x),r.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return bp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ka[s.type]().fromJSON(s)),new i(n,e.options)}},yp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new be(r,a),new be(o,l),new be(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-u),new be(d,1-g),new be(_,1-p)]:[new be(o,1-l),new be(h,1-u),new be(f,1-g),new be(m,1-p)]}};function bp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Tr=class i extends Nt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=tt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new be,f=new F,g=new F,_=new F,m=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:m=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=t;S++){let y=n+S*h*s,b=Math.sin(y),R=Math.cos(y);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*b,u.y=e[A].y,u.z=e[A].x*R,a.push(u.x,u.y,u.z),d.x=S/t,d.y=A/(e.length-1),o.push(d.x,d.y);let P=l[3*A+0]*b,T=l[3*A+1],x=l[3*A+0]*R;c.push(P,T,x)}}for(let S=0;S<t;S++)for(let y=0;y<e.length-1;y++){let b=y+S*e.length,R=b,A=b+e.length,P=b+e.length+1,T=b+1;r.push(R,A,T),r.push(P,T,A)}this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("uv",new rt(o,2)),this.setAttribute("normal",new rt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Er=class i extends Na{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ar=class i extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*d-a;for(let y=0;y<c;y++){let b=y*u-r;g.push(b,-S,0),_.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let y=S+c*p,b=S+c*(p+1),R=S+1+c*(p+1),A=S+1+c*p;f.push(y,b,A),f.push(b,R,A)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Cr=class i extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,b=0;p===0&&a===0?b=.5/t:p===n&&l===Math.PI&&(b=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+y*o),u.y=e*Math.cos(a+y*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(A+b,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let y=h[p][S+1],b=h[p][S],R=h[p+1][S],A=h[p+1][S+1];(p!==0||a>0)&&f.push(y,b,A),(p!==n-1||l<Math.PI)&&f.push(b,R,A)}this.setIndex(f),this.setAttribute("position",new rt(g,3)),this.setAttribute("normal",new rt(_,3)),this.setAttribute("uv",new rt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class i extends Nt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new F,u=new F,d=new F;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,S=(s+1)*f+g;a.push(_,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ir=class i extends Nt{constructor(e=new xr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,l=new F,c=new be,h=new F,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function _(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),S(),p()}function m(y){h=e.getPointAt(y/t,h);let b=a.normals[y],R=a.binormals[y];for(let A=0;A<=s;A++){let P=A/s*Math.PI*2,T=Math.sin(P),x=-Math.cos(P);l.x=x*b.x+T*R.x,l.y=x*b.y+T*R.y,l.z=x*b.z+T*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=t;y++)for(let b=1;b<=s;b++){let R=(s+1)*(y-1)+(b-1),A=(s+1)*y+(b-1),P=(s+1)*y+b,T=(s+1)*(y-1)+b;g.push(R,A,T),g.push(A,P,T)}}function S(){for(let y=0;y<=t;y++)for(let b=0;b<=s;b++)c.x=y/t,c.y=b/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Va=class extends ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ha=class extends ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ma(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:r=e,o=2*t-n;break;case kl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bl:a=e,l=2*n-t;break;case kl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,S=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*_+.5*g,b=f*m-f*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+S*a[c+R]+y*a[l+R]+b*a[u+R];return r}},Wa=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Xa=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ma(t,this.TimeBufferType),this.values=Ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ma(e.times,Array),values:Ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Aa;var vi=class extends yn{constructor(e,t,n){super(e,t,n)}};vi.prototype.ValueTypeName="bool";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=js;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};$a.prototype.ValueTypeName="color";var qa=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ti.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ya(this.times,this.values,this.getValueSize(),e)}};Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends yn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=js;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ed=new Ja,Ka=class{constructor(e){this.manager=e!==void 0?e:ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=class extends or{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qa=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var fc="\\[\\]\\.:\\/",Sp=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",wp="[^"+fc.replace("\\.","")+"]",Tp=/((?:WC+[\/:])*)/.source.replace("WC",pc),Ep=/(WCOD+)?/.source.replace("WCOD",wp),Ap=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Cp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Rp=new RegExp("^"+Tp+Ep+Ap+Cp+"$"),Ip=["material","materials","bones","map"],Xl=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Rp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Xl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wx=new Float32Array(1);function mc(i,e,t,n){let s=Pp(n);switch(t){case sc:return i*e;case ac:return i*e/s.components*s.byteLength;case po:return i*e/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case mo:return i*e*2/s.components*s.byteLength;case rc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case go:return i*e*4/s.components*s.byteLength;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fr:case Or:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case yo:return Math.max(i,16)*Math.max(e,8)/4;case _o:case vo:return Math.max(i,8)*Math.max(e,8)/2;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bo:case ko:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vo:case Ho:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pp(i){switch(i){case Hn:case ec:return{byteLength:1,components:1};case Ts:case tc:case Es:return{byteLength:2,components:1};case uo:case fo:return{byteLength:2,components:4};case Mi:case ho:case Gn:return{byteLength:4,components:1};case nc:case ic:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wd(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dp(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$p=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,qp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Yp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,im=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Am=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Im=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Dm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Gm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,zg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,e0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,t0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,s0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,a0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,o0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,u0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,d0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Up,alphahash_pars_fragment:Np,alphamap_fragment:Fp,alphamap_pars_fragment:Op,alphatest_fragment:Bp,alphatest_pars_fragment:kp,aomap_fragment:zp,aomap_pars_fragment:Vp,batching_pars_vertex:Hp,batching_vertex:Gp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:$p,iridescence_fragment:qp,bumpmap_pars_fragment:Yp,clipping_planes_fragment:Zp,clipping_planes_pars_fragment:Jp,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:jp,color_fragment:Qp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,cube_uv_reflection_fragment:sm,defaultnormal_vertex:rm,displacementmap_pars_vertex:am,displacementmap_vertex:om,emissivemap_fragment:lm,emissivemap_pars_fragment:cm,colorspace_fragment:hm,colorspace_pars_fragment:um,envmap_fragment:dm,envmap_common_pars_fragment:fm,envmap_pars_fragment:pm,envmap_pars_vertex:mm,envmap_physical_pars_fragment:Em,envmap_vertex:gm,fog_vertex:_m,fog_pars_vertex:xm,fog_fragment:vm,fog_pars_fragment:ym,gradientmap_pars_fragment:bm,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:wm,lights_pars_begin:Tm,lights_toon_fragment:Am,lights_toon_pars_fragment:Cm,lights_phong_fragment:Rm,lights_phong_pars_fragment:Im,lights_physical_fragment:Pm,lights_physical_pars_fragment:Lm,lights_fragment_begin:Dm,lights_fragment_maps:Um,lights_fragment_end:Nm,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Om,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:km,map_fragment:zm,map_pars_fragment:Vm,map_particle_fragment:Hm,map_particle_pars_fragment:Gm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:$m,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:Km,normal_fragment_maps:jm,normal_pars_fragment:Qm,normal_pars_vertex:eg,normal_vertex:tg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:rg,iridescence_pars_fragment:ag,opaque_fragment:og,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:hg,dithering_fragment:ug,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:_g,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:yg,skinning_vertex:bg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:wg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Eg,transmission_fragment:Ag,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Ig,uv_vertex:Pg,worldpos_vertex:Lg,background_vert:Dg,background_frag:Ug,backgroundCube_vert:Ng,backgroundCube_frag:Fg,cube_vert:Og,cube_frag:Bg,depth_vert:kg,depth_frag:zg,distanceRGBA_vert:Vg,distanceRGBA_frag:Hg,equirect_vert:Gg,equirect_frag:Wg,linedashed_vert:Xg,linedashed_frag:$g,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:Kg,meshmatcap_frag:jg,meshnormal_vert:Qg,meshnormal_frag:e0,meshphong_vert:t0,meshphong_frag:n0,meshphysical_vert:i0,meshphysical_frag:s0,meshtoon_vert:r0,meshtoon_frag:a0,points_vert:o0,points_frag:l0,shadow_vert:c0,shadow_frag:h0,sprite_vert:u0,sprite_frag:d0},Ae={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Wn={basic:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:jt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:jt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:jt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new lt(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:jt([Ae.points,Ae.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:jt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:jt([Ae.common,Ae.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:jt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:jt([Ae.sprite,Ae.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:jt([Ae.common,Ae.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:jt([Ae.lights,Ae.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Wn.physical={uniforms:jt([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var Xo={r:0,b:0,g:0},Xi=new kn,f0=new It;function p0(i,e,t,n,s,r,a){let o=new lt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?t:e).get(b)),b}function _(y){let b=!1,R=g(y);R===null?p(o,l):R&&R.isColor&&(p(R,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){let R=g(b);R&&(R.isCubeTexture||R.mapping===Lr)?(h===void 0&&(h=new Kt(new zn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Wi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(b.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(f0.makeRotationFromEuler(Xi)),h.material.toneMapped=ot.getTransfer(R.colorSpace)!==ft,(u!==R||d!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Kt(new Ar(2,2),new xn({name:"BackgroundMaterial",uniforms:Wi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ot.getTransfer(R.colorSpace)!==ft,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,b){y.getRGB(Xo,uc(i)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,b,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:_,addToRenderList:m,dispose:S}}function m0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(v,w,L,D,N){let B=!1,k=u(D,L,w);r!==k&&(r=k,c(r.object)),B=f(v,D,L,N),B&&g(v,D,L,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,b(v,w,L,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,w,L){let D=L.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let B=N[w.id];B===void 0&&(B={},N[w.id]=B);let k=B[D];return k===void 0&&(k=d(l()),B[D]=k),k}function d(v){let w=[],L=[],D=[];for(let N=0;N<t;N++)w[N]=0,L[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:L,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,w,L,D){let N=r.attributes,B=w.attributes,k=0,q=L.getAttributes();for(let V in q)if(q[V].location>=0){let re=N[V],ie=B[V];if(ie===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),re===void 0||re.attribute!==ie||ie&&re.data!==ie.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(v,w,L,D){let N={},B=w.attributes,k=0,q=L.getAttributes();for(let V in q)if(q[V].location>=0){let re=B[V];re===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(re=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(re=v.instanceColor));let ie={};ie.attribute=re,re&&re.data&&(ie.data=re.data),N[V]=ie,k++}r.attributes=N,r.attributesNum=k,r.index=D}function _(){let v=r.newAttributes;for(let w=0,L=v.length;w<L;w++)v[w]=0}function m(v){p(v,0)}function p(v,w){let L=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;L[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),N[v]!==w&&(i.vertexAttribDivisor(v,w),N[v]=w)}function S(){let v=r.newAttributes,w=r.enabledAttributes;for(let L=0,D=w.length;L<D;L++)w[L]!==v[L]&&(i.disableVertexAttribArray(L),w[L]=0)}function y(v,w,L,D,N,B,k){k===!0?i.vertexAttribIPointer(v,w,L,N,B):i.vertexAttribPointer(v,w,L,D,N,B)}function b(v,w,L,D){_();let N=D.attributes,B=L.getAttributes(),k=w.defaultAttributeValues;for(let q in B){let V=B[q];if(V.location>=0){let ae=N[q];if(ae===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ae!==void 0){let re=ae.normalized,ie=ae.itemSize,pe=e.get(ae);if(pe===void 0)continue;let Te=pe.buffer,Be=pe.type,De=pe.bytesPerElement,$=Be===i.INT||Be===i.UNSIGNED_INT||ae.gpuType===ho;if(ae.isInterleavedBufferAttribute){let se=ae.data,ve=se.stride,X=ae.offset;if(se.isInstancedInterleavedBuffer){for(let ne=0;ne<V.locationSize;ne++)p(V.location+ne,se.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ne=0;ne<V.locationSize;ne++)m(V.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let ne=0;ne<V.locationSize;ne++)y(V.location+ne,ie/V.locationSize,Be,re,ve*De,(X+ie/V.locationSize*ne)*De,$)}else{if(ae.isInstancedBufferAttribute){for(let se=0;se<V.locationSize;se++)p(V.location+se,ae.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let se=0;se<V.locationSize;se++)m(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let se=0;se<V.locationSize;se++)y(V.location+se,ie/V.locationSize,Be,re,ie*De,ie/V.locationSize*se*De,$)}}else if(k!==void 0){let re=k[q];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(V.location,re);break;case 3:i.vertexAttrib3fv(V.location,re);break;case 4:i.vertexAttrib4fv(V.location,re);break;default:i.vertexAttrib1fv(V.location,re)}}}}S()}function R(){T();for(let v in n){let w=n[v];for(let L in w){let D=w[L];for(let N in D)h(D[N].object),delete D[N];delete w[L]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let w=n[v.id];for(let L in w){let D=w[L];for(let N in D)h(D[N].object),delete D[N];delete w[L]}delete n[v.id]}function P(v){for(let w in n){let L=n[w];if(L[v.id]===void 0)continue;let D=L[v.id];for(let N in D)h(D[N].object),delete D[N];delete L[v.id]}}function T(){x(),a=!0,r!==s&&(r=s,c(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:x,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function g0(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(P){return!(P!==En&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){let T=P===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Hn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Gn&&!T)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:R,maxSamples:A}}function x0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,o=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,y=S*4,b=p.clippingState||null;l.value=b,b=h(g,d,y,f);for(let R=0;R!==y;++R)b[R]=t[R];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==_;++y,b+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function v0(i){let e=new WeakMap;function t(a,o){return o===oo?a.mapping=Hi:o===lo&&(a.mapping=Gi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oo||o===lo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ua(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ps=4,td=[.125,.215,.35,.446,.526,.582],Yi=20,gc=new ja,nd=new lt,_c=null,xc=0,vc=0,yc=!1,qi=(1+Math.sqrt(5))/2,Is=1/qi,id=[new F(-qi,Is,0),new F(qi,Is,0),new F(-Is,0,qi),new F(Is,0,qi),new F(0,qi,-Is),new F(0,qi,Is),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],y0=new F,Yo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=y0}=r;_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_c,xc,vc),this._renderer.xr.enabled=yc,e.scissorTest=!1,$o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Gi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_c=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),vc=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Es,format:En,colorSpace:Bi,depthBuffer:!1},s=sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b0(r)),this._blurMaterial=M0(r,e,t)}return s}_compileMaterial(e){let t=new Kt(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,s,r){let l=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(nd),u.toneMapping=ii,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new sr({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),m=new Kt(new zn,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(nd),p=!0);for(let y=0;y<6;y++){let b=y%3;b===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):b===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let R=this._cubeSize;$o(s,b*R,y>2?R:0,R,R),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Hi||e.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;$o(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=id[(s-r-1)%id.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Kt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Yi;m>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Yi}`);let p=[],S=0;for(let P=0;P<Yi;++P){let T=P/_,x=Math.exp(-T*T/2);p.push(x),P===0?S+=x:P<m&&(S+=2*x)}for(let P=0;P<p.length;P++)p[P]=p[P]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let b=this._sizeLods[s],R=3*b*(s>y-Ps?s-y+Ps:0),A=4*(this._cubeSize-b);$o(t,R,A,3*b,2*b),l.setRenderTarget(t),l.render(u,gc)}};function b0(i){let e=[],t=[],n=[],s=i,r=i-Ps+1+td.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ps?l=td[a-i+Ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),y=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let A=0;A<f;A++){let P=A%3*2/3-1,T=A>2?0:-1,x=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];S.set(x,_*g*A),y.set(d,m*g*A);let v=[A,A,A,A,A,A];b.set(v,p*g*A)}let R=new Nt;R.setAttribute("position",new Ot(S,_)),R.setAttribute("uv",new Ot(y,m)),R.setAttribute("faceIndex",new Ot(b,p)),e.push(R),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sd(i,e,t){let n=new Bn(i,e,t);return n.texture.mapping=Lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $o(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function M0(i,e,t){let n=new Float32Array(Yi),s=new F(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function rd(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function ad(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ic(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function S0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===oo||l===lo,h=l===Hi||l===Gi;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Yo(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new Yo(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function w0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T0(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let S=f.array;_=f.version;for(let y=0,b=S.length;y<b;y+=3){let R=S[y+0],A=S[y+1],P=S[y+2];d.push(R,A,A,P,P,R)}}else if(g!==void 0){let S=g.array;_=g.version;for(let y=0,b=S.length/3-1;y<b;y+=3){let R=y+0,A=y+1,P=y+2;d.push(R,A,A,P,P,R)}}else return;let m=new(hc(d)?ar:rr)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function E0(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function A0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let x=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let b=o.attributes.position.count*y,R=1;b>e.maxTextureSize&&(R=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let A=new Float32Array(b*R*4*u),P=new nr(A,b,R,u);P.type=Gn,P.needsUpdate=!0;let T=y*4;for(let v=0;v<u;v++){let w=m[v],L=p[v],D=S[v],N=b*R*4*v;for(let B=0;B<w.count;B++){let k=B*T;f===!0&&(s.fromBufferAttribute(w,B),A[N+k+0]=s.x,A[N+k+1]=s.y,A[N+k+2]=s.z,A[N+k+3]=0),g===!0&&(s.fromBufferAttribute(L,B),A[N+k+4]=s.x,A[N+k+5]=s.y,A[N+k+6]=s.z,A[N+k+7]=0),_===!0&&(s.fromBufferAttribute(D,B),A[N+k+8]=s.x,A[N+k+9]=s.y,A[N+k+10]=s.z,A[N+k+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new be(b,R)},n.set(o,d),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function R0(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Td=new ln,od=new dr(1,1),Ed=new nr,Ad=new Pa,Cd=new lr,ld=[],cd=[],hd=new Float32Array(16),ud=new Float32Array(9),dd=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ld[s];if(r===void 0&&(r=new Float32Array(s),ld[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jo(i,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function U0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;dd.set(n),i.uniformMatrix2fv(this.addr,!1,dd),kt(t,n)}}function N0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ud.set(n),i.uniformMatrix3fv(this.addr,!1,ud),kt(t,n)}}function F0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;hd.set(n),i.uniformMatrix4fv(this.addr,!1,hd),kt(t,n)}}function O0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function V0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(od.compareFunction=lc,r=od):r=Td,t.setTexture2D(e||r,s)}function $0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ad,s)}function q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Cd,s)}function Y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ed,s)}function Z0(i){switch(i){case 5126:return I0;case 35664:return P0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return k0;case 35669:case 35673:return z0;case 5125:return V0;case 36294:return H0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return $0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function J0(i,e){i.uniform1fv(this.addr,e)}function K0(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function j0(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Q0(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function e_(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t_(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n_(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function r_(i,e){i.uniform3iv(this.addr,e)}function a_(i,e){i.uniform4iv(this.addr,e)}function o_(i,e){i.uniform1uiv(this.addr,e)}function l_(i,e){i.uniform2uiv(this.addr,e)}function c_(i,e){i.uniform3uiv(this.addr,e)}function h_(i,e){i.uniform4uiv(this.addr,e)}function u_(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Td,r[a])}function d_(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ad,r[a])}function f_(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Cd,r[a])}function p_(i,e,t){let n=this.cache,s=e.length,r=Jo(t,s);Bt(n,r)||(i.uniform1iv(this.addr,r),kt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ed,r[a])}function m_(i){switch(i){case 5126:return J0;case 35664:return K0;case 35665:return j0;case 35666:return Q0;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}var Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}},Sc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}},wc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function fd(i,e){i.seq.push(e),i.map[e.id]=e}function g_(i,e,t){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),a=bc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fd(t,c===void 0?new Mc(o,i,e):new Sc(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new wc(o),fd(t,u)),t=u}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);g_(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var __=37297,x_=0;function v_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var md=new Ke;function y_(i){ot._getMatrix(md,ot.workingColorSpace,i);let e=`mat3( ${md.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Qs:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(e),o)}else return r}function b_(i,e){let t=y_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function M_(i,e){let t;switch(e){case Au:t="Linear";break;case Cu:t="Reinhard";break;case Ru:t="Cineon";break;case Iu:t="ACESFilmic";break;case Lu:t="AgX";break;case Du:t="Neutral";break;case Pu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qo=new F;function S_(){ot.getLuminanceCoefficients(qo);let i=qo.x.toFixed(4),e=qo.y.toFixed(4),t=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function T_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Br(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tc(i){return i.replace(A_,R_)}var C_=new Map;function R_(i,e){let t=Qe[e];if(t===void 0){let n=C_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tc(t)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vd(i){return i.replace(I_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function L_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ql?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===au?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(e="SHADOWMAP_TYPE_VSM"),e}function D_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Gi:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gi&&(e="ENVMAP_MODE_REFRACTION"),e}function N_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kl:e="ENVMAP_BLENDING_MULTIPLY";break;case Tu:e="ENVMAP_BLENDING_MIX";break;case Eu:e="ENVMAP_BLENDING_ADD";break}return e}function F_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=L_(t),c=D_(t),h=U_(t),u=N_(t),d=F_(t),f=w_(t),g=T_(r),_=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(m=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?Qe.tonemapping_pars_fragment:"",t.toneMapping!==ii?M_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,b_("linearToOutputTexel",t.outputColorSpace),S_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),a=Tc(a),a=_d(a,t),a=xd(a,t),o=Tc(o),o=_d(o,t),o=xd(o,t),a=vd(a),o=vd(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+a,b=S+p+o,R=pd(s,s.VERTEX_SHADER,y),A=pd(s,s.FRAGMENT_SHADER,b);s.attachShader(_,R),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(w){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(_)||"",D=s.getShaderInfoLog(R)||"",N=s.getShaderInfoLog(A)||"",B=L.trim(),k=D.trim(),q=N.trim(),V=!0,ae=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,A);else{let re=gd(s,R,"vertex"),ie=gd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+re+`
`+ie)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||q==="")&&(ae=!1);ae&&(w.diagnostics={runnable:V,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:q,prefix:p}})}s.deleteShader(R),s.deleteShader(A),T=new Ls(s,_),x=E_(s,_)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,__)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=A,this}var B_=0,Ec=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ac(e),t.set(e,n)),n}},Ac=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function k_(i,e,t,n,s,r,a){let o=new ir,l=new Ec,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,v,w,L,D){let N=L.fog,B=D.geometry,k=x.isMeshStandardMaterial?L.environment:null,q=(x.isMeshStandardMaterial?t:e).get(x.envMap||k),V=q&&q.mapping===Lr?q.image.height:null,ae=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ie=re!==void 0?re.length:0,pe=0;B.morphAttributes.position!==void 0&&(pe=1),B.morphAttributes.normal!==void 0&&(pe=2),B.morphAttributes.color!==void 0&&(pe=3);let Te,Be,De,$;if(ae){let ye=Wn[ae];Te=ye.vertexShader,Be=ye.fragmentShader}else Te=x.vertexShader,Be=x.fragmentShader,l.update(x),De=l.getVertexShaderID(x),$=l.getFragmentShaderID(x);let se=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),X=D.isInstancedMesh===!0,ne=D.isBatchedMesh===!0,he=!!x.map,Pe=!!x.matcap,I=!!q,Y=!!x.aoMap,Q=!!x.lightMap,ee=!!x.bumpMap,te=!!x.normalMap,de=!!x.displacementMap,le=!!x.emissiveMap,me=!!x.metalnessMap,Ce=!!x.roughnessMap,ke=x.anisotropy>0,C=x.clearcoat>0,M=x.dispersion>0,G=x.iridescence>0,K=x.sheen>0,oe=x.transmission>0,j=ke&&!!x.anisotropyMap,Le=C&&!!x.clearcoatMap,xe=C&&!!x.clearcoatNormalMap,ue=C&&!!x.clearcoatRoughnessMap,Ie=G&&!!x.iridescenceMap,fe=G&&!!x.iridescenceThicknessMap,Ee=K&&!!x.sheenColorMap,Ve=K&&!!x.sheenRoughnessMap,Fe=!!x.specularMap,Se=!!x.specularColorMap,Je=!!x.specularIntensityMap,O=oe&&!!x.transmissionMap,ge=oe&&!!x.thicknessMap,Me=!!x.gradientMap,Ue=!!x.alphaMap,U=x.alphaTest>0,z=!!x.alphaHash,ce=!!x.extensions,we=ii;x.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(we=i.toneMapping);let $e={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:Be,defines:x.defines,customVertexShaderID:De,customFragmentShaderID:$,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ne,batchingColor:ne&&D._colorsTexture!==null,instancing:X,instancingColor:X&&D.instanceColor!==null,instancingMorph:X&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Bi,alphaToCoverage:!!x.alphaToCoverage,map:he,matcap:Pe,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:V,aoMap:Y,lightMap:Q,bumpMap:ee,normalMap:te,displacementMap:d&&de,emissiveMap:le,normalMapObjectSpace:te&&x.normalMapType===Bu,normalMapTangentSpace:te&&x.normalMapType===Ou,metalnessMap:me,roughnessMap:Ce,anisotropy:ke,anisotropyMap:j,clearcoat:C,clearcoatMap:Le,clearcoatNormalMap:xe,clearcoatRoughnessMap:ue,dispersion:M,iridescence:G,iridescenceMap:Ie,iridescenceThicknessMap:fe,sheen:K,sheenColorMap:Ee,sheenRoughnessMap:Ve,specularMap:Fe,specularColorMap:Se,specularIntensityMap:Je,transmission:oe,transmissionMap:O,thicknessMap:ge,gradientMap:Me,opaque:x.transparent===!1&&x.blending===Fi&&x.alphaToCoverage===!1,alphaMap:Ue,alphaTest:U,alphaHash:z,combine:x.combine,mapUv:he&&_(x.map.channel),aoMapUv:Y&&_(x.aoMap.channel),lightMapUv:Q&&_(x.lightMap.channel),bumpMapUv:ee&&_(x.bumpMap.channel),normalMapUv:te&&_(x.normalMap.channel),displacementMapUv:de&&_(x.displacementMap.channel),emissiveMapUv:le&&_(x.emissiveMap.channel),metalnessMapUv:me&&_(x.metalnessMap.channel),roughnessMapUv:Ce&&_(x.roughnessMap.channel),anisotropyMapUv:j&&_(x.anisotropyMap.channel),clearcoatMapUv:Le&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:xe&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&_(x.sheenRoughnessMap.channel),specularMapUv:Fe&&_(x.specularMap.channel),specularColorMapUv:Se&&_(x.specularColorMap.channel),specularIntensityMapUv:Je&&_(x.specularIntensityMap.channel),transmissionMapUv:O&&_(x.transmissionMap.channel),thicknessMapUv:ge&&_(x.thicknessMap.channel),alphaMapUv:Ue&&_(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(te||ke),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(he||Ue),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:he&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===ft,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Tn,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ce&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&x.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)v.push(w),v.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(S(v,x),y(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function S(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function y(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)}function b(x){let v=g[x.type],w;if(v){let L=Wn[v];w=Zu.clone(L.uniforms)}else w=x.uniforms;return w}function R(x,v){let w;for(let L=0,D=h.length;L<D;L++){let N=h[L];if(N.cacheKey===v){w=N,++w.usedTimes;break}}return w===void 0&&(w=new O_(i,v,x,r),h.push(w)),w}function A(x){if(--x.usedTimes===0){let v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function P(x){l.remove(x)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:b,acquireProgram:R,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:T}}function z_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function bd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||V_),n.length>1&&n.sort(d||bd),s.length>1&&s.sort(d||bd)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function H_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new lt};break;case"SpotLight":t={position:new F,direction:new F,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X_=0;function $_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function q_(i){let e=new G_,t=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let s=new F,r=new It,a=new It;function o(c){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,y=0,b=0,R=0,A=0,P=0;c.sort($_);for(let x=0,v=c.length;x<v;x++){let w=c[x],L=w.color,D=w.intensity,N=w.distance,B=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],D);P++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,V=t.get(w);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=w.shadow.matrix,S++}n.directional[f]=k,f++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(L).multiplyScalar(D),k.distance=N,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[_]=k;let q=w.shadow;if(w.map&&(n.spotLightMap[R]=w.map,R++,q.updateMatrices(w),w.castShadow&&A++),n.spotLightMatrix[_]=q.matrix,w.castShadow){let V=t.get(w);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=B,b++}_++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(L).multiplyScalar(D),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=k,m++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let q=w.shadow,V=t.get(w);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=k,g++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(D),k.groundColor.copy(w.groundColor).multiplyScalar(D),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==S||T.numPointShadows!==y||T.numSpotShadows!==b||T.numSpotMaps!==R||T.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,T.directionalLength=f,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=S,T.numPointShadows=y,T.numSpotShadows=b,T.numSpotMaps=R,T.numLightProbes=P,n.version=X_++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){let b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Sd(i){let e=new q_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Y_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sd(i),e.set(s,[o])):r>=a.length?(o=new Sd(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K_(i,e,t){let n=new ur,s=new be,r=new be,a=new bt,o=new Va({depthPacking:Fu}),l=new Ha,c={},h=t.maxTextureSize,u={[Qn]:en,[en]:Qn,[Tn]:Tn},d=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Z_,fragmentShader:J_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Nt;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Kt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ql;let p=this.type;this.render=function(A,P,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let x=i.getRenderTarget(),v=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ni),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=p!==Vn&&this.type===Vn,N=p===Vn&&this.type!==Vn;for(let B=0,k=A.length;B<k;B++){let q=A[B],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ae=V.getFrameExtents();if(s.multiply(ae),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,V.mapSize.y=r.y)),V.map===null||D===!0||N===!0){let ie=this.type!==Vn?{minFilter:on,magFilter:on}:{};V.map!==null&&V.map.dispose(),V.map=new Bn(s.x,s.y,ie),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let re=V.getViewportCount();for(let ie=0;ie<re;ie++){let pe=V.getViewport(ie);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),L.viewport(a),V.updateMatrices(q,ie),n=V.getFrustum(),b(P,T,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===Vn&&S(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,w)};function S(A,P){let T=e.update(_);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,T,d,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,T,f,_,null)}function y(A,P,T,x){let v=null,w=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(w!==void 0)v=w;else if(v=T.isPointLight===!0?l:o,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let L=v.uuid,D=P.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let B=N[D];B===void 0&&(B=v.clone(),N[D]=B,P.addEventListener("dispose",R)),v=B}if(v.visible=P.visible,v.wireframe=P.wireframe,x===Vn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:u[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=T}return v}function b(A,P,T,x,v){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Vn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);let D=e.update(A),N=A.material;if(Array.isArray(N)){let B=D.groups;for(let k=0,q=B.length;k<q;k++){let V=B[k],ae=N[V.materialIndex];if(ae&&ae.visible){let re=y(A,ae,x,v);A.onBeforeShadow(i,A,P,T,D,re,V),i.renderBufferDirect(T,null,D,re,A,V),A.onAfterShadow(i,A,P,T,D,re,V)}}}else if(N.visible){let B=y(A,N,x,v);A.onBeforeShadow(i,A,P,T,D,B,null),i.renderBufferDirect(T,null,D,B,A,null),A.onAfterShadow(i,A,P,T,D,B,null)}}let L=A.children;for(let D=0,N=L.length;D<N;D++)b(L[D],P,T,x,v)}function R(A){A.target.removeEventListener("dispose",R);for(let T in c){let x=c[T],v=A.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var j_={[eo]:to,[no]:ro,[io]:ao,[Oi]:so,[to]:eo,[ro]:no,[ao]:io,[so]:Oi};function Q_(i,e){function t(){let O=!1,ge=new bt,Me=null,Ue=new bt(0,0,0,0);return{setMask:function(U){Me!==U&&!O&&(i.colorMask(U,U,U,U),Me=U)},setLocked:function(U){O=U},setClear:function(U,z,ce,we,$e){$e===!0&&(U*=we,z*=we,ce*=we),ge.set(U,z,ce,we),Ue.equals(ge)===!1&&(i.clearColor(U,z,ce,we),Ue.copy(ge))},reset:function(){O=!1,Me=null,Ue.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,Me=null,Ue=null,U=null;return{setReversed:function(z){if(ge!==z){let ce=e.get("EXT_clip_control");z?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),ge=z;let we=U;U=null,this.setClear(we)}},getReversed:function(){return ge},setTest:function(z){z?se(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(z){Me!==z&&!O&&(i.depthMask(z),Me=z)},setFunc:function(z){if(ge&&(z=j_[z]),Ue!==z){switch(z){case eo:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=z}},setLocked:function(z){O=z},setClear:function(z){U!==z&&(ge&&(z=1-z),i.clearDepth(z),U=z)},reset:function(){O=!1,Me=null,Ue=null,U=null,ge=!1}}}function s(){let O=!1,ge=null,Me=null,Ue=null,U=null,z=null,ce=null,we=null,$e=null;return{setTest:function(ye){O||(ye?se(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(ye){ge!==ye&&!O&&(i.stencilMask(ye),ge=ye)},setFunc:function(ye,dt,Ft){(Me!==ye||Ue!==dt||U!==Ft)&&(i.stencilFunc(ye,dt,Ft),Me=ye,Ue=dt,U=Ft)},setOp:function(ye,dt,Ft){(z!==ye||ce!==dt||we!==Ft)&&(i.stencilOp(ye,dt,Ft),z=ye,ce=dt,we=Ft)},setLocked:function(ye){O=ye},setClear:function(ye){$e!==ye&&(i.clearStencil(ye),$e=ye)},reset:function(){O=!1,ge=null,Me=null,Ue=null,U=null,z=null,ce=null,we=null,$e=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,b=null,R=null,A=null,P=new lt(0,0,0),T=0,x=!1,v=null,w=null,L=null,D=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=q>=2);let ae=null,re={},ie=i.getParameter(i.SCISSOR_BOX),pe=i.getParameter(i.VIEWPORT),Te=new bt().fromArray(ie),Be=new bt().fromArray(pe);function De(O,ge,Me,Ue){let U=new Uint8Array(4),z=i.createTexture();i.bindTexture(O,z),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<Me;ce++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(ge+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return z}let $={};$[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Oi),ee(!1),te($l),se(i.CULL_FACE),Y(ni);function se(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ve(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function X(O,ge){return u[O]!==ge?(i.bindFramebuffer(O,ge),u[O]=ge,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ge),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function ne(O,ge){let Me=f,Ue=!1;if(O){Me=d.get(ge),Me===void 0&&(Me=[],d.set(ge,Me));let U=O.textures;if(Me.length!==U.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let z=0,ce=U.length;z<ce;z++)Me[z]=i.COLOR_ATTACHMENT0+z;Me.length=U.length,Ue=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Me)}function he(O){return g!==O?(i.useProgram(O),g=O,!0):!1}let Pe={[_i]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};Pe[hu]=i.MIN,Pe[uu]=i.MAX;let I={[du]:i.ZERO,[fu]:i.ONE,[pu]:i.SRC_COLOR,[wa]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[gu]:i.DST_ALPHA,[mu]:i.ONE_MINUS_SRC_COLOR,[Ta]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(O,ge,Me,Ue,U,z,ce,we,$e,ye){if(O===ni){_===!0&&(ve(i.BLEND),_=!1);return}if(_===!1&&(se(i.BLEND),_=!0),O!==ou){if(O!==m||ye!==x){if((p!==_i||b!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,b=_i),ye)switch(O){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}S=null,y=null,R=null,A=null,P.set(0,0,0),T=0,m=O,x=ye}return}U=U||ge,z=z||Me,ce=ce||Ue,(ge!==p||U!==b)&&(i.blendEquationSeparate(Pe[ge],Pe[U]),p=ge,b=U),(Me!==S||Ue!==y||z!==R||ce!==A)&&(i.blendFuncSeparate(I[Me],I[Ue],I[z],I[ce]),S=Me,y=Ue,R=z,A=ce),(we.equals(P)===!1||$e!==T)&&(i.blendColor(we.r,we.g,we.b,$e),P.copy(we),T=$e),m=O,x=!1}function Q(O,ge){O.side===Tn?ve(i.CULL_FACE):se(i.CULL_FACE);let Me=O.side===en;ge&&(Me=!Me),ee(Me),O.blending===Fi&&O.transparent===!1?Y(ni):Y(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Ue=O.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),le(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function ee(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function te(O){O!==su?(se(i.CULL_FACE),O!==w&&(O===$l?i.cullFace(i.BACK):O===ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),w=O}function de(O){O!==L&&(k&&i.lineWidth(O),L=O)}function le(O,ge,Me){O?(se(i.POLYGON_OFFSET_FILL),(D!==ge||N!==Me)&&(i.polygonOffset(ge,Me),D=ge,N=Me)):ve(i.POLYGON_OFFSET_FILL)}function me(O){O?se(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Ce(O){O===void 0&&(O=i.TEXTURE0+B-1),ae!==O&&(i.activeTexture(O),ae=O)}function ke(O,ge,Me){Me===void 0&&(ae===null?Me=i.TEXTURE0+B-1:Me=ae);let Ue=re[Me];Ue===void 0&&(Ue={type:void 0,texture:void 0},re[Me]=Ue),(Ue.type!==O||Ue.texture!==ge)&&(ae!==Me&&(i.activeTexture(Me),ae=Me),i.bindTexture(O,ge||$[O]),Ue.type=O,Ue.texture=ge)}function C(){let O=re[ae];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function oe(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function xe(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ie(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(O){Te.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Te.copy(O))}function Ve(O){Be.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Be.copy(O))}function Fe(O,ge){let Me=c.get(ge);Me===void 0&&(Me=new WeakMap,c.set(ge,Me));let Ue=Me.get(O);Ue===void 0&&(Ue=i.getUniformBlockIndex(ge,O.name),Me.set(O,Ue))}function Se(O,ge){let Ue=c.get(ge).get(O);l.get(ge)!==Ue&&(i.uniformBlockBinding(ge,Ue,O.__bindingPointIndex),l.set(ge,Ue))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,re={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,y=null,b=null,R=null,A=null,P=new lt(0,0,0),T=0,x=!1,v=null,w=null,L=null,D=null,N=null,Te.set(0,0,i.canvas.width,i.canvas.height),Be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:ve,bindFramebuffer:X,drawBuffers:ne,useProgram:he,setBlending:Y,setMaterial:Q,setFlipSided:ee,setCullFace:te,setLineWidth:de,setPolygonOffset:le,setScissorTest:me,activeTexture:Ce,bindTexture:ke,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:G,texImage2D:Ie,texImage3D:fe,updateUBOMapping:Fe,uniformBlockBinding:Se,texStorage2D:xe,texStorage3D:ue,texSubImage2D:K,texSubImage3D:oe,compressedTexSubImage2D:j,compressedTexSubImage3D:Le,scissor:Ee,viewport:Ve,reset:Je}}function ex(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return f?new OffscreenCanvas(C,M):tr("canvas")}function _(C,M,G){let K=1,oe=ke(C);if((oe.width>G||oe.height>G)&&(K=G/Math.max(oe.width,oe.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(K*oe.width),Le=Math.floor(K*oe.height);u===void 0&&(u=g(j,Le));let xe=M?g(j,Le):u;return xe.width=j,xe.height=Le,xe.getContext("2d").drawImage(C,0,0,j,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+j+"x"+Le+")."),xe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,M,G,K,oe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=M;if(M===i.RED&&(G===i.FLOAT&&(j=i.R32F),G===i.HALF_FLOAT&&(j=i.R16F),G===i.UNSIGNED_BYTE&&(j=i.R8)),M===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.R8UI),G===i.UNSIGNED_SHORT&&(j=i.R16UI),G===i.UNSIGNED_INT&&(j=i.R32UI),G===i.BYTE&&(j=i.R8I),G===i.SHORT&&(j=i.R16I),G===i.INT&&(j=i.R32I)),M===i.RG&&(G===i.FLOAT&&(j=i.RG32F),G===i.HALF_FLOAT&&(j=i.RG16F),G===i.UNSIGNED_BYTE&&(j=i.RG8)),M===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RG8UI),G===i.UNSIGNED_SHORT&&(j=i.RG16UI),G===i.UNSIGNED_INT&&(j=i.RG32UI),G===i.BYTE&&(j=i.RG8I),G===i.SHORT&&(j=i.RG16I),G===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGB8UI),G===i.UNSIGNED_SHORT&&(j=i.RGB16UI),G===i.UNSIGNED_INT&&(j=i.RGB32UI),G===i.BYTE&&(j=i.RGB8I),G===i.SHORT&&(j=i.RGB16I),G===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),G===i.UNSIGNED_INT&&(j=i.RGBA32UI),G===i.BYTE&&(j=i.RGBA8I),G===i.SHORT&&(j=i.RGBA16I),G===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){let Le=oe?Qs:ot.getTransfer(K);G===i.FLOAT&&(j=i.RGBA32F),G===i.HALF_FLOAT&&(j=i.RGBA16F),G===i.UNSIGNED_BYTE&&(j=Le===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function b(C,M){let G;return C?M===null||M===Mi||M===As?G=i.DEPTH24_STENCIL8:M===Gn?G=i.DEPTH32F_STENCIL8:M===Ts&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Mi||M===As?G=i.DEPTH_COMPONENT24:M===Gn?G=i.DEPTH_COMPONENT32F:M===Ts&&(G=i.DEPTH_COMPONENT16),G}function R(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==_n?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),T(M),M.isVideoTexture&&h.delete(M)}function P(C){let M=C.target;M.removeEventListener("dispose",P),v(M)}function T(C){let M=n.get(C);if(M.__webglInit===void 0)return;let G=C.source,K=d.get(G);if(K){let oe=K[M.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&x(C),Object.keys(K).length===0&&d.delete(G)}n.remove(C)}function x(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let G=C.source,K=d.get(G);delete K[M.__cacheKey],a.memory.textures--}function v(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let oe=0;oe<M.__webglFramebuffer[K].length;oe++)i.deleteFramebuffer(M.__webglFramebuffer[K][oe]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let G=C.textures;for(let K=0,oe=G.length;K<oe;K++){let j=n.get(G[K]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(G[K])}n.remove(C)}let w=0;function L(){w=0}function D(){let C=w;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),w+=1,C}function N(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function B(C,M){let G=n.get(C);if(C.isVideoTexture&&me(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,C,M);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+M)}function k(C,M){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){$(G,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+M)}function q(C,M){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){$(G,C,M);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+M)}function V(C,M){let G=n.get(C);if(C.version>0&&G.__version!==C.version){se(G,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+M)}let ae={[ms]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},re={[on]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Dr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},ie={[ku]:i.NEVER,[Xu]:i.ALWAYS,[zu]:i.LESS,[lc]:i.LEQUAL,[Vu]:i.EQUAL,[Wu]:i.GEQUAL,[Hu]:i.GREATER,[Gu]:i.NOTEQUAL};function pe(C,M){if(M.type===Gn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===_n||M.magFilter===co||M.magFilter===Dr||M.magFilter===bi||M.minFilter===_n||M.minFilter===co||M.minFilter===Dr||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ae[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ae[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ae[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,re[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,re[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ie[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===on||M.minFilter!==Dr&&M.minFilter!==bi||M.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Te(C,M){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let K=M.source,oe=d.get(K);oe===void 0&&(oe={},d.set(K,oe));let j=N(M);if(j!==C.__cacheKey){oe[j]===void 0&&(oe[j]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),oe[j].usedTimes++;let Le=oe[C.__cacheKey];Le!==void 0&&(oe[C.__cacheKey].usedTimes--,Le.usedTimes===0&&x(M)),C.__cacheKey=j,C.__webglTexture=oe[j].texture}return G}function Be(C,M,G){return Math.floor(Math.floor(C/G)/M)}function De(C,M,G,K){let j=C.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,G,K,M.data);else{j.sort((fe,Ee)=>fe.start-Ee.start);let Le=0;for(let fe=1;fe<j.length;fe++){let Ee=j[Le],Ve=j[fe],Fe=Ee.start+Ee.count,Se=Be(Ve.start,M.width,4),Je=Be(Ee.start,M.width,4);Ve.start<=Fe+1&&Se===Je&&Be(Ve.start+Ve.count-1,M.width,4)===Se?Ee.count=Math.max(Ee.count,Ve.start+Ve.count-Ee.start):(++Le,j[Le]=Ve)}j.length=Le+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),ue=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let fe=0,Ee=j.length;fe<Ee;fe++){let Ve=j[fe],Fe=Math.floor(Ve.start/4),Se=Math.ceil(Ve.count/4),Je=Fe%M.width,O=Math.floor(Fe/M.width),ge=Se,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Je,O,ge,Me,G,K,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function $(C,M,G){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let oe=Te(C,M),j=M.source;t.bindTexture(K,C.__webglTexture,i.TEXTURE0+G);let Le=n.get(j);if(j.version!==Le.__version||oe===!0){t.activeTexture(i.TEXTURE0+G);let xe=ot.getPrimaries(ot.workingColorSpace),ue=M.colorSpace===si?null:ot.getPrimaries(M.colorSpace),Ie=M.colorSpace===si||xe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let fe=_(M.image,!1,s.maxTextureSize);fe=Ce(M,fe);let Ee=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),Fe=y(M.internalFormat,Ee,Ve,M.colorSpace,M.isVideoTexture);pe(K,M);let Se,Je=M.mipmaps,O=M.isVideoTexture!==!0,ge=Le.__version===void 0||oe===!0,Me=j.dataReady,Ue=R(M,fe);if(M.isDepthTexture)Fe=b(M.format===Cs,M.type),ge&&(O?t.texStorage2D(i.TEXTURE_2D,1,Fe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,Ee,Ve,null));else if(M.isDataTexture)if(Je.length>0){O&&ge&&t.texStorage2D(i.TEXTURE_2D,Ue,Fe,Je[0].width,Je[0].height);for(let U=0,z=Je.length;U<z;U++)Se=Je[U],O?Me&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,U,Fe,Se.width,Se.height,0,Ee,Ve,Se.data);M.generateMipmaps=!1}else O?(ge&&t.texStorage2D(i.TEXTURE_2D,Ue,Fe,fe.width,fe.height),Me&&De(M,fe,Ee,Ve)):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,Ee,Ve,fe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){O&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Fe,Je[0].width,Je[0].height,fe.depth);for(let U=0,z=Je.length;U<z;U++)if(Se=Je[U],M.format!==En)if(Ee!==null)if(O){if(Me)if(M.layerUpdates.size>0){let ce=mc(Se.width,Se.height,M.format,M.type);for(let we of M.layerUpdates){let $e=Se.data.subarray(we*ce/Se.data.BYTES_PER_ELEMENT,(we+1)*ce/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,we,Se.width,Se.height,1,Ee,$e)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Se.width,Se.height,fe.depth,Ee,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,Fe,Se.width,Se.height,fe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Se.width,Se.height,fe.depth,Ee,Ve,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,U,Fe,Se.width,Se.height,fe.depth,0,Ee,Ve,Se.data)}else{O&&ge&&t.texStorage2D(i.TEXTURE_2D,Ue,Fe,Je[0].width,Je[0].height);for(let U=0,z=Je.length;U<z;U++)Se=Je[U],M.format!==En?Ee!==null?O?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,Se.width,Se.height,Ee,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,U,Fe,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Me&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Se.width,Se.height,Ee,Ve,Se.data):t.texImage2D(i.TEXTURE_2D,U,Fe,Se.width,Se.height,0,Ee,Ve,Se.data)}else if(M.isDataArrayTexture)if(O){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Fe,fe.width,fe.height,fe.depth),Me)if(M.layerUpdates.size>0){let U=mc(fe.width,fe.height,M.format,M.type);for(let z of M.layerUpdates){let ce=fe.data.subarray(z*U/fe.data.BYTES_PER_ELEMENT,(z+1)*U/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,z,fe.width,fe.height,1,Ee,Ve,ce)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ee,Ve,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,fe.width,fe.height,fe.depth,0,Ee,Ve,fe.data);else if(M.isData3DTexture)O?(ge&&t.texStorage3D(i.TEXTURE_3D,Ue,Fe,fe.width,fe.height,fe.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ee,Ve,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,fe.width,fe.height,fe.depth,0,Ee,Ve,fe.data);else if(M.isFramebufferTexture){if(ge)if(O)t.texStorage2D(i.TEXTURE_2D,Ue,Fe,fe.width,fe.height);else{let U=fe.width,z=fe.height;for(let ce=0;ce<Ue;ce++)t.texImage2D(i.TEXTURE_2D,ce,Fe,U,z,0,Ee,Ve,null),U>>=1,z>>=1}}else if(Je.length>0){if(O&&ge){let U=ke(Je[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Fe,U.width,U.height)}for(let U=0,z=Je.length;U<z;U++)Se=Je[U],O?Me&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Ee,Ve,Se):t.texImage2D(i.TEXTURE_2D,U,Fe,Ee,Ve,Se);M.generateMipmaps=!1}else if(O){if(ge){let U=ke(fe);t.texStorage2D(i.TEXTURE_2D,Ue,Fe,U.width,U.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,Ve,fe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Ee,Ve,fe);m(M)&&p(K),Le.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function se(C,M,G){if(M.image.length!==6)return;let K=Te(C,M),oe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let j=n.get(oe);if(oe.version!==j.__version||K===!0){t.activeTexture(i.TEXTURE0+G);let Le=ot.getPrimaries(ot.workingColorSpace),xe=M.colorSpace===si?null:ot.getPrimaries(M.colorSpace),ue=M.colorSpace===si||Le===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,fe=M.image[0]&&M.image[0].isDataTexture,Ee=[];for(let z=0;z<6;z++)!Ie&&!fe?Ee[z]=_(M.image[z],!0,s.maxCubemapSize):Ee[z]=fe?M.image[z].image:M.image[z],Ee[z]=Ce(M,Ee[z]);let Ve=Ee[0],Fe=r.convert(M.format,M.colorSpace),Se=r.convert(M.type),Je=y(M.internalFormat,Fe,Se,M.colorSpace),O=M.isVideoTexture!==!0,ge=j.__version===void 0||K===!0,Me=oe.dataReady,Ue=R(M,Ve);pe(i.TEXTURE_CUBE_MAP,M);let U;if(Ie){O&&ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Je,Ve.width,Ve.height);for(let z=0;z<6;z++){U=Ee[z].mipmaps;for(let ce=0;ce<U.length;ce++){let we=U[ce];M.format!==En?Fe!==null?O?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce,0,0,we.width,we.height,Fe,we.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce,Je,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce,0,0,we.width,we.height,Fe,Se,we.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce,Je,we.width,we.height,0,Fe,Se,we.data)}}}else{if(U=M.mipmaps,O&&ge){U.length>0&&Ue++;let z=ke(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Je,z.width,z.height)}for(let z=0;z<6;z++)if(fe){O?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Ee[z].width,Ee[z].height,Fe,Se,Ee[z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Je,Ee[z].width,Ee[z].height,0,Fe,Se,Ee[z].data);for(let ce=0;ce<U.length;ce++){let $e=U[ce].image[z].image;O?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce+1,0,0,$e.width,$e.height,Fe,Se,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce+1,Je,$e.width,$e.height,0,Fe,Se,$e.data)}}else{O?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Fe,Se,Ee[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,Je,Fe,Se,Ee[z]);for(let ce=0;ce<U.length;ce++){let we=U[ce];O?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce+1,0,0,Fe,Se,we.image[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,ce+1,Je,Fe,Se,we.image[z])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),j.__version=oe.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ve(C,M,G,K,oe,j){let Le=r.convert(G.format,G.colorSpace),xe=r.convert(G.type),ue=y(G.internalFormat,Le,xe,G.colorSpace),Ie=n.get(M),fe=n.get(G);if(fe.__renderTarget=M,!Ie.__hasExternalTextures){let Ee=Math.max(1,M.width>>j),Ve=Math.max(1,M.height>>j);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,j,ue,Ee,Ve,M.depth,0,Le,xe,null):t.texImage2D(oe,j,ue,Ee,Ve,0,Le,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),le(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,oe,fe.__webglTexture,0,de(M)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,oe,fe.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(C,M,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let K=M.depthTexture,oe=K&&K.isDepthTexture?K.type:null,j=b(M.stencilBuffer,oe),Le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=de(M);le(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,j,M.width,M.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let K=M.textures;for(let oe=0;oe<K.length;oe++){let j=K[oe],Le=r.convert(j.format,j.colorSpace),xe=r.convert(j.type),ue=y(j.internalFormat,Le,xe,j.colorSpace),Ie=de(M);G&&le(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,ue,M.width,M.height):le(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,ue,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ue,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),B(M.depthTexture,0);let oe=K.__webglTexture,j=de(M);if(M.depthTexture.format===gs)le(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(M.depthTexture.format===Cs)le(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function he(C){let M=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let oe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",oe)};K.addEventListener("dispose",oe),M.__depthDisposeCallback=oe}M.__boundDepthTexture=K}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let K=C.texture.mipmaps;K&&K.length>0?ne(M.__webglFramebuffer[0],C):ne(M.__webglFramebuffer,C)}else if(G){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),X(M.__webglDepthbuffer[K],C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,j)}}else{let K=C.texture.mipmaps;if(K&&K.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),X(M.__webglDepthbuffer,C,!1);else{let oe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(C,M,G){let K=n.get(C);M!==void 0&&ve(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&he(C)}function I(C){let M=C.texture,G=n.get(C),K=n.get(M);C.addEventListener("dispose",P);let oe=C.textures,j=C.isWebGLCubeRenderTarget===!0,Le=oe.length>1;if(Le||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,a.memory.textures++),j){G.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[xe]=[];for(let ue=0;ue<M.mipmaps.length;ue++)G.__webglFramebuffer[xe][ue]=i.createFramebuffer()}else G.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let xe=0;xe<M.mipmaps.length;xe++)G.__webglFramebuffer[xe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Le)for(let xe=0,ue=oe.length;xe<ue;xe++){let Ie=n.get(oe[xe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&le(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){let ue=oe[xe];G.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xe]);let Ie=r.convert(ue.format,ue.colorSpace),fe=r.convert(ue.type),Ee=y(ue.internalFormat,Ie,fe,ue.colorSpace,C.isXRRenderTarget===!0),Ve=de(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Ee,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,G.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),X(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),pe(i.TEXTURE_CUBE_MAP,M);for(let xe=0;xe<6;xe++)if(M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)ve(G.__webglFramebuffer[xe][ue],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ue);else ve(G.__webglFramebuffer[xe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let xe=0,ue=oe.length;xe<ue;xe++){let Ie=oe[xe],fe=n.get(Ie),Ee=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,fe.__webglTexture),pe(Ee,Ie),ve(G.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+xe,Ee,0),m(Ie)&&p(Ee)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,K.__webglTexture),pe(xe,M),M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)ve(G.__webglFramebuffer[ue],C,M,i.COLOR_ATTACHMENT0,xe,ue);else ve(G.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,xe,0);m(M)&&p(xe),t.unbindTexture()}C.depthBuffer&&he(C)}function Y(C){let M=C.textures;for(let G=0,K=M.length;G<K;G++){let oe=M[G];if(m(oe)){let j=S(C),Le=n.get(oe).__webglTexture;t.bindTexture(j,Le),p(j),t.unbindTexture()}}}let Q=[],ee=[];function te(C){if(C.samples>0){if(le(C)===!1){let M=C.textures,G=C.width,K=C.height,oe=i.COLOR_BUFFER_BIT,j=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),xe=M.length>1;if(xe)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let ue=C.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let fe=n.get(M[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,G,K,0,0,G,K,oe,i.NEAREST),l===!0&&(Q.length=0,ee.length=0,Q.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Q.push(j),ee.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let fe=n.get(M[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function de(C){return Math.min(s.maxSamples,C.samples)}function le(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function me(C){let M=a.render.frame;h.get(C)!==M&&(h.set(C,M),C.update())}function Ce(C,M){let G=C.colorSpace,K=C.format,oe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Bi&&G!==si&&(ot.getTransfer(G)===ft?(K!==En||oe!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function ke(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=B,this.setTexture2DArray=k,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Pe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=le}function tx(i,e){function t(n,s=si){let r,a=ot.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ec)return i.BYTE;if(n===tc)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===ho)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===sc)return i.ALPHA;if(n===rc)return i.RGB;if(n===En)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===ac)return i.RED;if(n===po)return i.RED_INTEGER;if(n===oc)return i.RG;if(n===mo)return i.RG_INTEGER;if(n===go)return i.RGBA_INTEGER;if(n===Ur||n===Nr||n===Fr||n===Or)if(a===ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_o||n===xo||n===vo||n===yo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bo||n===Mo)return a===ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wo||n===To||n===Eo||n===Ao||n===Co||n===Ro||n===Io||n===Po||n===Lo||n===Do||n===Uo||n===No||n===Fo||n===Oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ao)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===ko||n===zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Ho||n===Go||n===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Cc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xn({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Kt(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends ei{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Cc,p={},S=t.getContextAttributes(),y=null,b=null,R=[],A=[],P=new be,T=null,x=new Jt;x.viewport=new bt;let v=new Jt;v.viewport=new bt;let w=[x,v],L=new Qa,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let se=R[$];return se===void 0&&(se=new ys,R[$]=se),se.getTargetRaySpace()},this.getControllerGrip=function($){let se=R[$];return se===void 0&&(se=new ys,R[$]=se),se.getGripSpace()},this.getHand=function($){let se=R[$];return se===void 0&&(se=new ys,R[$]=se),se.getHandSpace()};function B($){let se=A.indexOf($.inputSource);if(se===-1)return;let ve=R[se];ve!==void 0&&(ve.update($.inputSource,$.frame,c||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function k(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let $=0;$<R.length;$++){let se=A[$];se!==null&&(A[$]=null,R[$].disconnect(se))}D=null,N=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),f=null,d=null,u=null,s=null,b=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,X=null,ne=null;S.depth&&(ne=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=S.stencil?Cs:gs,X=S.stencil?As:Mi);let he={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(he),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Bn(d.textureWidth,d.textureHeight,{format:En,type:Hn,depthTexture:new dr(d.textureWidth,d.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Bn(f.framebufferWidth,f.framebufferHeight,{format:En,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q($){for(let se=0;se<$.removed.length;se++){let ve=$.removed[se],X=A.indexOf(ve);X>=0&&(A[X]=null,R[X].disconnect(ve))}for(let se=0;se<$.added.length;se++){let ve=$.added[se],X=A.indexOf(ve);if(X===-1){for(let he=0;he<R.length;he++)if(he>=A.length){A.push(ve),X=he;break}else if(A[he]===null){A[he]=ve,X=he;break}if(X===-1)break}let ne=R[X];ne&&ne.connect(ve)}}let V=new F,ae=new F;function re($,se,ve){V.setFromMatrixPosition(se.matrixWorld),ae.setFromMatrixPosition(ve.matrixWorld);let X=V.distanceTo(ae),ne=se.projectionMatrix.elements,he=ve.projectionMatrix.elements,Pe=ne[14]/(ne[10]-1),I=ne[14]/(ne[10]+1),Y=(ne[9]+1)/ne[5],Q=(ne[9]-1)/ne[5],ee=(ne[8]-1)/ne[0],te=(he[8]+1)/he[0],de=Pe*ee,le=Pe*te,me=X/(-ee+te),Ce=me*-ee;if(se.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ce),$.translateZ(me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ne[10]===-1)$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let ke=Pe+me,C=I+me,M=de-Ce,G=le+(X-Ce),K=Y*I/C*ke,oe=Q*I/C*ke;$.projectionMatrix.makePerspective(M,G,K,oe,ke,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ie($,se){se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let se=$.near,ve=$.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),L.near=v.near=x.near=se,L.far=v.far=x.far=ve,(D!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),D=L.near,N=L.far),L.layers.mask=$.layers.mask|6,x.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let X=$.parent,ne=L.cameras;ie(L,X);for(let he=0;he<ne.length;he++)ie(ne[he],X);ne.length===2?re(L,x,v):L.projectionMatrix.copy(x.projectionMatrix),pe($,L,X)};function pe($,se,ve){ve===null?$.matrix.copy(se.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(se.projectionMatrix),$.projectionMatrixInverse.copy(se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ca*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return p[$]};let Te=null;function Be($,se){if(h=se.getViewerPose(c||a),g=se,h!==null){let ve=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let X=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,X=!0);for(let I=0;I<ve.length;I++){let Y=ve[I],Q=null;if(f!==null)Q=f.getViewport(Y);else{let te=u.getViewSubImage(d,Y);Q=te.viewport,I===0&&(e.setRenderTargetTextures(b,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(b))}let ee=w[I];ee===void 0&&(ee=new Jt,ee.layers.enable(I),ee.viewport=new bt,w[I]=ee),ee.matrix.fromArray(Y.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Y.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Q.x,Q.y,Q.width,Q.height),I===0&&(L.matrix.copy(ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),X===!0&&L.cameras.push(ee)}let ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let I=u.getDepthInformation(ve[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(ne&&ne.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let I=0;I<ve.length;I++){let Y=ve[I].camera;if(Y){let Q=p[Y];Q||(Q=new fr,p[Y]=Q);let ee=u.getCameraImage(Y);Q.sourceTexture=ee}}}}for(let ve=0;ve<R.length;ve++){let X=A[ve],ne=R[ve];X!==null&&ne!==void 0&&ne.update(X,se,c||a)}Te&&Te($,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),g=null}let De=new wd;De.setAnimationLoop(Be),this.setAnimationLoop=function($){Te=$},this.dispose=function(){}}},$i=new kn,sx=new It;function rx(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,b=S.envMapRotation;y&&(m.envMap.value=y,$i.copy(b),$i.x*=-1,$i.y*=-1,$i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),m.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler($i)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let b=y.program;n.uniformBlockBinding(S,b)}function c(S,y){let b=s[S.id];b===void 0&&(g(S),b=h(S),s[S.id]=b,S.addEventListener("dispose",m));let R=y.program;n.updateUBOMapping(S,R);let A=e.render.frame;r[S.id]!==A&&(d(S),r[S.id]=A)}function h(S){let y=u();S.__bindingPointIndex=y;let b=i.createBuffer(),R=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let y=s[S.id],b=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,P=b.length;A<P;A++){let T=Array.isArray(b[A])?b[A]:[b[A]];for(let x=0,v=T.length;x<v;x++){let w=T[x];if(f(w,A,x,R)===!0){let L=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],N=0;for(let B=0;B<D.length;B++){let k=D[B],q=_(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+N,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,y,b,R){let A=S.value,P=y+"_"+b;if(R[P]===void 0)return typeof A=="number"||typeof A=="boolean"?R[P]=A:R[P]=A.clone(),!0;{let T=R[P];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return R[P]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function g(S){let y=S.uniforms,b=0,R=16;for(let P=0,T=y.length;P<T;P++){let x=Array.isArray(y[P])?y[P]:[y[P]];for(let v=0,w=x.length;v<w;v++){let L=x[v],D=Array.isArray(L.value)?L.value:[L.value];for(let N=0,B=D.length;N<B;N++){let k=D[N],q=_(k),V=b%R,ae=V%q.boundary,re=V+ae;b+=ae,re!==0&&R-re<q.storage&&(b+=R-re),L.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=b,b+=q.storage}}}let A=b%R;return A>0&&(b+=R-A),S.__size=b,S.__cache={},this}function _(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let b=a.indexOf(y.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zo=class{constructor(e={}){let{canvas:t=$u(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,R=!1;this._outputColorSpace=gn;let A=0,P=0,T=null,x=-1,v=null,w=new bt,L=new bt,D=null,N=new lt(0),B=0,k=t.width,q=t.height,V=1,ae=null,re=null,ie=new bt(0,0,k,q),pe=new bt(0,0,k,q),Te=!1,Be=new ur,De=!1,$=!1,se=new It,ve=new F,X=new bt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function Pe(){return T===null?V:1}let I=n;function Y(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",U,!1),I===null){let H="webgl2";if(I=Y(H,E),I===null)throw Y(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Q,ee,te,de,le,me,Ce,ke,C,M,G,K,oe,j,Le,xe,ue,Ie,fe,Ee,Ve,Fe,Se,Je;function O(){Q=new w0(I),Q.init(),Fe=new tx(I,Q),ee=new _0(I,Q,e,Fe),te=new Q_(I,Q),ee.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),de=new A0(I),le=new z_,me=new ex(I,Q,te,le,ee,Fe,de),Ce=new v0(b),ke=new S0(b),C=new Dp(I),Se=new m0(I,C),M=new T0(I,C,de,Se),G=new R0(I,M,C,de),fe=new C0(I,ee,me),xe=new x0(le),K=new k_(b,Ce,ke,Q,ee,Se,xe),oe=new rx(b,le),j=new H_,Le=new Y_(Q),Ie=new p0(b,Ce,ke,te,G,f,l),ue=new K_(b,G,ee),Je=new ax(I,de,ee,te),Ee=new g0(I,Q,de),Ve=new E0(I,Q,de),de.programs=K.programs,b.capabilities=ee,b.extensions=Q,b.properties=le,b.renderLists=j,b.shadowMap=ue,b.state=te,b.info=de}O();let ge=new Rc(b,I);this.xr=ge,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(k,q,!1))},this.getSize=function(E){return E.set(k,q)},this.setSize=function(E,H,Z=!0){if(ge.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=E,q=H,t.width=Math.floor(E*V),t.height=Math.floor(H*V),Z===!0&&(t.style.width=E+"px",t.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(k*V,q*V).floor()},this.setDrawingBufferSize=function(E,H,Z){k=E,q=H,V=Z,t.width=Math.floor(E*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(w)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,H,Z,J){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,H,Z,J),te.viewport(w.copy(ie).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(pe)},this.setScissor=function(E,H,Z,J){E.isVector4?pe.set(E.x,E.y,E.z,E.w):pe.set(E,H,Z,J),te.scissor(L.copy(pe).multiplyScalar(V).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){te.setScissorTest(Te=E)},this.setOpaqueSort=function(E){ae=E},this.setTransparentSort=function(E){re=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,Z=!0){let J=0;if(E){let W=!1;if(T!==null){let _e=T.texture.format;W=_e===go||_e===mo||_e===po}if(W){let _e=T.texture.type,Re=_e===Hn||_e===Mi||_e===Ts||_e===As||_e===uo||_e===fo,Oe=Ie.getClearColor(),Ne=Ie.getClearAlpha(),Xe=Oe.r,qe=Oe.g,He=Oe.b;Re?(g[0]=Xe,g[1]=qe,g[2]=He,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Xe,_[1]=qe,_[2]=He,_[3]=Ne,I.clearBufferiv(I.COLOR,0,_))}else J|=I.COLOR_BUFFER_BIT}H&&(J|=I.DEPTH_BUFFER_BIT),Z&&(J|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",U,!1),Ie.dispose(),j.dispose(),Le.dispose(),le.dispose(),Ce.dispose(),ke.dispose(),G.dispose(),Se.dispose(),Je.dispose(),K.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Ft),ge.removeEventListener("sessionend",qc),Ai.stop()};function Me(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=de.autoReset,H=ue.enabled,Z=ue.autoUpdate,J=ue.needsUpdate,W=ue.type;O(),de.autoReset=E,ue.enabled=H,ue.autoUpdate=Z,ue.needsUpdate=J,ue.type=W}function U(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function z(E){let H=E.target;H.removeEventListener("dispose",z),ce(H)}function ce(E){we(E),le.remove(E)}function we(E){let H=le.get(E).programs;H!==void 0&&(H.forEach(function(Z){K.releaseProgram(Z)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Z,J,W,_e){H===null&&(H=ne);let Re=W.isMesh&&W.matrixWorld.determinant()<0,Oe=cf(E,H,Z,J,W);te.setMaterial(J,Re);let Ne=Z.index,Xe=1;if(J.wireframe===!0){if(Ne=M.getWireframeAttribute(Z),Ne===void 0)return;Xe=2}let qe=Z.drawRange,He=Z.attributes.position,it=qe.start*Xe,pt=(qe.start+qe.count)*Xe;_e!==null&&(it=Math.max(it,_e.start*Xe),pt=Math.min(pt,(_e.start+_e.count)*Xe)),Ne!==null?(it=Math.max(it,0),pt=Math.min(pt,Ne.count)):He!=null&&(it=Math.max(it,0),pt=Math.min(pt,He.count));let Rt=pt-it;if(Rt<0||Rt===1/0)return;Se.setup(W,J,Oe,Z,Ne);let xt,_t=Ee;if(Ne!==null&&(xt=C.get(Ne),_t=Ve,_t.setIndex(xt)),W.isMesh)J.wireframe===!0?(te.setLineWidth(J.wireframeLinewidth*Pe()),_t.setMode(I.LINES)):_t.setMode(I.TRIANGLES);else if(W.isLine){let We=J.linewidth;We===void 0&&(We=1),te.setLineWidth(We*Pe()),W.isLineSegments?_t.setMode(I.LINES):W.isLineLoop?_t.setMode(I.LINE_LOOP):_t.setMode(I.LINE_STRIP)}else W.isPoints?_t.setMode(I.POINTS):W.isSprite&&_t.setMode(I.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))_t.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let We=W._multiDrawStarts,wt=W._multiDrawCounts,ht=W._multiDrawCount,dn=Ne?C.get(Ne).bytesPerElement:1,Qi=le.get(J).currentProgram.getUniforms();for(let fn=0;fn<ht;fn++)Qi.setValue(I,"_gl_DrawID",fn),_t.render(We[fn]/dn,wt[fn])}else if(W.isInstancedMesh)_t.renderInstances(it,Rt,W.count);else if(Z.isInstancedBufferGeometry){let We=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,wt=Math.min(Z.instanceCount,We);_t.renderInstances(it,Rt,wt)}else _t.render(it,Rt)};function $e(E,H,Z){E.transparent===!0&&E.side===Tn&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,qr(E,H,Z),E.side=Qn,E.needsUpdate=!0,qr(E,H,Z),E.side=Tn):qr(E,H,Z)}this.compile=function(E,H,Z=null){Z===null&&(Z=E),p=Le.get(Z),p.init(H),y.push(p),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();let J=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){let Oe=_e[Re];$e(Oe,Z,W),J.add(Oe)}else $e(_e,Z,W),J.add(_e)}),p=y.pop(),J},this.compileAsync=function(E,H,Z=null){let J=this.compile(E,H,Z);return new Promise(W=>{function _e(){if(J.forEach(function(Re){le.get(Re).currentProgram.isReady()&&J.delete(Re)}),J.size===0){W(E);return}setTimeout(_e,10)}Q.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let ye=null;function dt(E){ye&&ye(E)}function Ft(){Ai.stop()}function qc(){Ai.start()}let Ai=new wd;Ai.setAnimationLoop(dt),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(E){ye=E,ge.setAnimationLoop(E),E===null?Ai.stop():Ai.start()},ge.addEventListener("sessionstart",Ft),ge.addEventListener("sessionend",qc),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(H),H=ge.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,H,T),p=Le.get(E,y.length),p.init(H),y.push(p),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Be.setFromProjectionMatrix(se,Dn,H.reversedDepth),$=this.localClippingEnabled,De=xe.init(this.clippingPlanes,$),m=j.get(E,S.length),m.init(),S.push(m),ge.enabled===!0&&ge.isPresenting===!0){let _e=b.xr.getDepthSensingMesh();_e!==null&&il(_e,H,-1/0,b.sortObjects)}il(E,H,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ae,re),he=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,he&&Ie.addToRenderList(m,E),this.info.render.frame++,De===!0&&xe.beginShadows();let Z=p.state.shadowsArray;ue.render(Z,E,H),De===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,W=m.transmissive;if(p.setupLights(),H.isArrayCamera){let _e=H.cameras;if(W.length>0)for(let Re=0,Oe=_e.length;Re<Oe;Re++){let Ne=_e[Re];Zc(J,W,E,Ne)}he&&Ie.render(E);for(let Re=0,Oe=_e.length;Re<Oe;Re++){let Ne=_e[Re];Yc(m,E,Ne,Ne.viewport)}}else W.length>0&&Zc(J,W,E,H),he&&Ie.render(E),Yc(m,E,H);T!==null&&P===0&&(me.updateMultisampleRenderTarget(T),me.updateRenderTargetMipmap(T)),E.isScene===!0&&E.onAfterRender(b,E,H),Se.resetDefaultState(),x=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],De===!0&&xe.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function il(E,H,Z,J){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Be.intersectsSprite(E)){J&&X.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);let Re=G.update(E),Oe=E.material;Oe.visible&&m.push(E,Re,Oe,Z,X.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Be.intersectsObject(E))){let Re=G.update(E),Oe=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),X.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),X.copy(Re.boundingSphere.center)),X.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(Oe)){let Ne=Re.groups;for(let Xe=0,qe=Ne.length;Xe<qe;Xe++){let He=Ne[Xe],it=Oe[He.materialIndex];it&&it.visible&&m.push(E,Re,it,Z,X.z,He)}}else Oe.visible&&m.push(E,Re,Oe,Z,X.z,null)}}let _e=E.children;for(let Re=0,Oe=_e.length;Re<Oe;Re++)il(_e[Re],H,Z,J)}function Yc(E,H,Z,J){let W=E.opaque,_e=E.transmissive,Re=E.transparent;p.setupLightsView(Z),De===!0&&xe.setGlobalState(b.clippingPlanes,Z),J&&te.viewport(w.copy(J)),W.length>0&&$r(W,H,Z),_e.length>0&&$r(_e,H,Z),Re.length>0&&$r(Re,H,Z),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Zc(E,H,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Bn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Es:Hn,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let _e=p.state.transmissionRenderTarget[J.id],Re=J.viewport||w;_e.setSize(Re.z*b.transmissionResolutionScale,Re.w*b.transmissionResolutionScale);let Oe=b.getRenderTarget(),Ne=b.getActiveCubeFace(),Xe=b.getActiveMipmapLevel();b.setRenderTarget(_e),b.getClearColor(N),B=b.getClearAlpha(),B<1&&b.setClearColor(16777215,.5),b.clear(),he&&Ie.render(Z);let qe=b.toneMapping;b.toneMapping=ii;let He=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),De===!0&&xe.setGlobalState(b.clippingPlanes,J),$r(E,Z,J),me.updateMultisampleRenderTarget(_e),me.updateRenderTargetMipmap(_e),Q.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let pt=0,Rt=H.length;pt<Rt;pt++){let xt=H[pt],_t=xt.object,We=xt.geometry,wt=xt.material,ht=xt.group;if(wt.side===Tn&&_t.layers.test(J.layers)){let dn=wt.side;wt.side=en,wt.needsUpdate=!0,Jc(_t,Z,J,We,wt,ht),wt.side=dn,wt.needsUpdate=!0,it=!0}}it===!0&&(me.updateMultisampleRenderTarget(_e),me.updateRenderTargetMipmap(_e))}b.setRenderTarget(Oe,Ne,Xe),b.setClearColor(N,B),He!==void 0&&(J.viewport=He),b.toneMapping=qe}function $r(E,H,Z){let J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,_e=E.length;W<_e;W++){let Re=E[W],Oe=Re.object,Ne=Re.geometry,Xe=Re.group,qe=Re.material;qe.allowOverride===!0&&J!==null&&(qe=J),Oe.layers.test(Z.layers)&&Jc(Oe,H,Z,Ne,qe,Xe)}}function Jc(E,H,Z,J,W,_e){E.onBeforeRender(b,H,Z,J,W,_e),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(b,H,Z,J,E,_e),W.transparent===!0&&W.side===Tn&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,b.renderBufferDirect(Z,H,J,W,E,_e),W.side=Qn,W.needsUpdate=!0,b.renderBufferDirect(Z,H,J,W,E,_e),W.side=Tn):b.renderBufferDirect(Z,H,J,W,E,_e),E.onAfterRender(b,H,Z,J,W,_e)}function qr(E,H,Z){H.isScene!==!0&&(H=ne);let J=le.get(E),W=p.state.lights,_e=p.state.shadowsArray,Re=W.state.version,Oe=K.getParameters(E,W.state,_e,H,Z),Ne=K.getProgramCacheKey(Oe),Xe=J.programs;J.environment=E.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(E.isMeshStandardMaterial?ke:Ce).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",z),Xe=new Map,J.programs=Xe);let qe=Xe.get(Ne);if(qe!==void 0){if(J.currentProgram===qe&&J.lightsStateVersion===Re)return jc(E,Oe),qe}else Oe.uniforms=K.getUniforms(E),E.onBeforeCompile(Oe,b),qe=K.acquireProgram(Oe,Ne),Xe.set(Ne,qe),J.uniforms=Oe.uniforms;let He=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=xe.uniform),jc(E,Oe),J.needsLights=uf(E),J.lightsStateVersion=Re,J.needsLights&&(He.ambientLightColor.value=W.state.ambient,He.lightProbe.value=W.state.probe,He.directionalLights.value=W.state.directional,He.directionalLightShadows.value=W.state.directionalShadow,He.spotLights.value=W.state.spot,He.spotLightShadows.value=W.state.spotShadow,He.rectAreaLights.value=W.state.rectArea,He.ltc_1.value=W.state.rectAreaLTC1,He.ltc_2.value=W.state.rectAreaLTC2,He.pointLights.value=W.state.point,He.pointLightShadows.value=W.state.pointShadow,He.hemisphereLights.value=W.state.hemi,He.directionalShadowMap.value=W.state.directionalShadowMap,He.directionalShadowMatrix.value=W.state.directionalShadowMatrix,He.spotShadowMap.value=W.state.spotShadowMap,He.spotLightMatrix.value=W.state.spotLightMatrix,He.spotLightMap.value=W.state.spotLightMap,He.pointShadowMap.value=W.state.pointShadowMap,He.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=qe,J.uniformsList=null,qe}function Kc(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Ls.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function jc(E,H){let Z=le.get(E);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function cf(E,H,Z,J,W){H.isScene!==!0&&(H=ne),me.resetTextureUnits();let _e=H.fog,Re=J.isMeshStandardMaterial?H.environment:null,Oe=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Bi,Ne=(J.isMeshStandardMaterial?ke:Ce).get(J.envMap||Re),Xe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,qe=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),He=!!Z.morphAttributes.position,it=!!Z.morphAttributes.normal,pt=!!Z.morphAttributes.color,Rt=ii;J.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Rt=b.toneMapping);let xt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,_t=xt!==void 0?xt.length:0,We=le.get(J),wt=p.state.lights;if(De===!0&&($===!0||E!==v)){let Qt=E===v&&J.id===x;xe.setState(J,E,Qt)}let ht=!1;J.version===We.__version?(We.needsLights&&We.lightsStateVersion!==wt.state.version||We.outputColorSpace!==Oe||W.isBatchedMesh&&We.batching===!1||!W.isBatchedMesh&&We.batching===!0||W.isBatchedMesh&&We.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&We.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&We.instancing===!1||!W.isInstancedMesh&&We.instancing===!0||W.isSkinnedMesh&&We.skinning===!1||!W.isSkinnedMesh&&We.skinning===!0||W.isInstancedMesh&&We.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&We.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&We.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&We.instancingMorph===!1&&W.morphTexture!==null||We.envMap!==Ne||J.fog===!0&&We.fog!==_e||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==xe.numPlanes||We.numIntersection!==xe.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==qe||We.morphTargets!==He||We.morphNormals!==it||We.morphColors!==pt||We.toneMapping!==Rt||We.morphTargetsCount!==_t)&&(ht=!0):(ht=!0,We.__version=J.version);let dn=We.currentProgram;ht===!0&&(dn=qr(J,H,W));let Qi=!1,fn=!1,Bs=!1,Tt=dn.getUniforms(),Mn=We.uniforms;if(te.useProgram(dn.program)&&(Qi=!0,fn=!0,Bs=!0),J.id!==x&&(x=J.id,fn=!0),Qi||v!==E){te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",E.projectionMatrix),Tt.setValue(I,"viewMatrix",E.matrixWorldInverse);let sn=Tt.map.cameraPosition;sn!==void 0&&sn.setValue(I,ve.setFromMatrixPosition(E.matrixWorld)),ee.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,fn=!0,Bs=!0)}if(W.isSkinnedMesh){Tt.setOptional(I,W,"bindMatrix"),Tt.setOptional(I,W,"bindMatrixInverse");let Qt=W.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Tt.setValue(I,"boneTexture",Qt.boneTexture,me))}W.isBatchedMesh&&(Tt.setOptional(I,W,"batchingTexture"),Tt.setValue(I,"batchingTexture",W._matricesTexture,me),Tt.setOptional(I,W,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",W._indirectTexture,me),Tt.setOptional(I,W,"batchingColorTexture"),W._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",W._colorsTexture,me));let Sn=Z.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&fe.update(W,Z,dn),(fn||We.receiveShadow!==W.receiveShadow)&&(We.receiveShadow=W.receiveShadow,Tt.setValue(I,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Mn.envMap.value=Ne,Mn.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(Mn.envMapIntensity.value=H.environmentIntensity),fn&&(Tt.setValue(I,"toneMappingExposure",b.toneMappingExposure),We.needsLights&&hf(Mn,Bs),_e&&J.fog===!0&&oe.refreshFogUniforms(Mn,_e),oe.refreshMaterialUniforms(Mn,J,V,q,p.state.transmissionRenderTarget[E.id]),Ls.upload(I,Kc(We),Mn,me)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ls.upload(I,Kc(We),Mn,me),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Tt.setValue(I,"center",W.center),Tt.setValue(I,"modelViewMatrix",W.modelViewMatrix),Tt.setValue(I,"normalMatrix",W.normalMatrix),Tt.setValue(I,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Qt=J.uniformsGroups;for(let sn=0,sl=Qt.length;sn<sl;sn++){let Ci=Qt[sn];Je.update(Ci,dn),Je.bind(Ci,dn)}}return dn}function hf(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function uf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(E,H,Z){let J=le.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),le.get(E.texture).__webglTexture=H,le.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let Z=le.get(E);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};let df=I.createFramebuffer();this.setRenderTarget=function(E,H=0,Z=0){T=E,A=H,P=Z;let J=!0,W=null,_e=!1,Re=!1;if(E){let Ne=le.get(E);if(Ne.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(I.FRAMEBUFFER,null),J=!1;else if(Ne.__webglFramebuffer===void 0)me.setupRenderTarget(E);else if(Ne.__hasExternalTextures)me.rebindTextures(E,le.get(E.texture).__webglTexture,le.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let He=E.depthTexture;if(Ne.__boundDepthTexture!==He){if(He!==null&&le.has(He)&&(E.width!==He.image.width||E.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(E)}}let Xe=E.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let qe=le.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?W=qe[H][Z]:W=qe[H],_e=!0):E.samples>0&&me.useMultisampledRTT(E)===!1?W=le.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?W=qe[Z]:W=qe,w.copy(E.viewport),L.copy(E.scissor),D=E.scissorTest}else w.copy(ie).multiplyScalar(V).floor(),L.copy(pe).multiplyScalar(V).floor(),D=Te;if(Z!==0&&(W=df),te.bindFramebuffer(I.FRAMEBUFFER,W)&&J&&te.drawBuffers(E,W),te.viewport(w),te.scissor(L),te.setScissorTest(D),_e){let Ne=le.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ne.__webglTexture,Z)}else if(Re){let Ne=H;for(let Xe=0;Xe<E.textures.length;Xe++){let qe=le.get(E.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,Z,Ne)}}else if(E!==null&&Z!==0){let Ne=le.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,Z)}x=-1},this.readRenderTargetPixels=function(E,H,Z,J,W,_e,Re,Oe=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){te.bindFramebuffer(I.FRAMEBUFFER,Ne);try{let Xe=E.textures[Oe],qe=Xe.format,He=Xe.type;if(!ee.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-J&&Z>=0&&Z<=E.height-W&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe),I.readPixels(H,Z,J,W,Fe.convert(qe),Fe.convert(He),_e))}finally{let Xe=T!==null?le.get(T).__webglFramebuffer:null;te.bindFramebuffer(I.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,H,Z,J,W,_e,Re,Oe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=le.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne)if(H>=0&&H<=E.width-J&&Z>=0&&Z<=E.height-W){te.bindFramebuffer(I.FRAMEBUFFER,Ne);let Xe=E.textures[Oe],qe=Xe.format,He=Xe.type;if(!ee.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.bufferData(I.PIXEL_PACK_BUFFER,_e.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Oe),I.readPixels(H,Z,J,W,Fe.convert(qe),Fe.convert(He),0);let pt=T!==null?le.get(T).__webglFramebuffer:null;te.bindFramebuffer(I.FRAMEBUFFER,pt);let Rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qu(I,Rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,it),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_e),I.deleteBuffer(it),I.deleteSync(Rt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,Z=0){let J=Math.pow(2,-Z),W=Math.floor(E.image.width*J),_e=Math.floor(E.image.height*J),Re=H!==null?H.x:0,Oe=H!==null?H.y:0;me.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,Re,Oe,W,_e),te.unbindTexture()};let ff=I.createFramebuffer(),pf=I.createFramebuffer();this.copyTextureToTexture=function(E,H,Z=null,J=null,W=0,_e=null){_e===null&&(W!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=W,W=0):_e=0);let Re,Oe,Ne,Xe,qe,He,it,pt,Rt,xt=E.isCompressedTexture?E.mipmaps[_e]:E.image;if(Z!==null)Re=Z.max.x-Z.min.x,Oe=Z.max.y-Z.min.y,Ne=Z.isBox3?Z.max.z-Z.min.z:1,Xe=Z.min.x,qe=Z.min.y,He=Z.isBox3?Z.min.z:0;else{let Sn=Math.pow(2,-W);Re=Math.floor(xt.width*Sn),Oe=Math.floor(xt.height*Sn),E.isDataArrayTexture?Ne=xt.depth:E.isData3DTexture?Ne=Math.floor(xt.depth*Sn):Ne=1,Xe=0,qe=0,He=0}J!==null?(it=J.x,pt=J.y,Rt=J.z):(it=0,pt=0,Rt=0);let _t=Fe.convert(H.format),We=Fe.convert(H.type),wt;H.isData3DTexture?(me.setTexture3D(H,0),wt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(me.setTexture2DArray(H,0),wt=I.TEXTURE_2D_ARRAY):(me.setTexture2D(H,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);let ht=I.getParameter(I.UNPACK_ROW_LENGTH),dn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qi=I.getParameter(I.UNPACK_SKIP_PIXELS),fn=I.getParameter(I.UNPACK_SKIP_ROWS),Bs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,xt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Xe),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,He);let Tt=E.isDataArrayTexture||E.isData3DTexture,Mn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Sn=le.get(E),Qt=le.get(H),sn=le.get(Sn.__renderTarget),sl=le.get(Qt.__renderTarget);te.bindFramebuffer(I.READ_FRAMEBUFFER,sn.__webglFramebuffer),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,sl.__webglFramebuffer);for(let Ci=0;Ci<Ne;Ci++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(E).__webglTexture,W,He+Ci),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,le.get(H).__webglTexture,_e,Rt+Ci)),I.blitFramebuffer(Xe,qe,Re,Oe,it,pt,Re,Oe,I.DEPTH_BUFFER_BIT,I.NEAREST);te.bindFramebuffer(I.READ_FRAMEBUFFER,null),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||le.has(E)){let Sn=le.get(E),Qt=le.get(H);te.bindFramebuffer(I.READ_FRAMEBUFFER,ff),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,pf);for(let sn=0;sn<Ne;sn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Sn.__webglTexture,W,He+sn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Sn.__webglTexture,W),Mn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qt.__webglTexture,_e,Rt+sn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Qt.__webglTexture,_e),W!==0?I.blitFramebuffer(Xe,qe,Re,Oe,it,pt,Re,Oe,I.COLOR_BUFFER_BIT,I.NEAREST):Mn?I.copyTexSubImage3D(wt,_e,it,pt,Rt+sn,Xe,qe,Re,Oe):I.copyTexSubImage2D(wt,_e,it,pt,Xe,qe,Re,Oe);te.bindFramebuffer(I.READ_FRAMEBUFFER,null),te.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Mn?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(wt,_e,it,pt,Rt,Re,Oe,Ne,_t,We,xt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,_e,it,pt,Rt,Re,Oe,Ne,_t,xt.data):I.texSubImage3D(wt,_e,it,pt,Rt,Re,Oe,Ne,_t,We,xt):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_e,it,pt,Re,Oe,_t,We,xt.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_e,it,pt,xt.width,xt.height,_t,xt.data):I.texSubImage2D(I.TEXTURE_2D,_e,it,pt,Re,Oe,_t,We,xt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ht),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qi),I.pixelStorei(I.UNPACK_SKIP_ROWS,fn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Bs),_e===0&&H.generateMipmaps&&I.generateMipmap(wt),te.unbindTexture()},this.initRenderTarget=function(E){le.get(E).__webglFramebuffer===void 0&&me.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?me.setTextureCube(E,0):E.isData3DTexture?me.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?me.setTexture2DArray(E,0):me.setTexture2D(E,0),te.unbindTexture()},this.resetState=function(){A=0,P=0,T=null,te.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var zr=new F;function An(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;zr.copy(e),zr[n]=0,zr.normalize();let c=.5*a/(a+o),h=1-zr.angleTo(i)/l;return Math.sign(zr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ko=class i extends zn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,_=new F,m=.5/a;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),f[S+0]=An(_,c,"z","y",r,n),f[S+1]=1-An(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),f[S+0]=1-An(_,c,"z","y",r,n),f[S+1]=1-An(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),f[S+0]=1-An(_,c,"x","z",r,e),f[S+1]=An(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[S+0]=1-An(_,c,"x","z",r,e),f[S+1]=1-An(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[S+0]=1-An(_,c,"x","y",r,e),f[S+1]=1-An(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),f[S+0]=An(_,c,"x","y",r,e),f[S+1]=1-An(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Pc=i=>[(i>>16)/255,(i>>8&255)/255,(i&255)/255],Ct=(i,e=.34)=>[...Pc(i),1,e],Cn=i=>[...Pc(i),0,0],ri=i=>[...Pc(i),2,0],Mt=Ct(15050576,.25),ze=Ct(11891768,.48),Rn=Ct(16767380,.13),tn=Ct(3156776,.16),Us=Cn(1052436),ib=Ct(5066835,.56),jo=Ct(4355691,.87),Vr=Ct(2246978,.78),ai=Ct(6304288,.9),Lc=Cn(12133133),Ns=ri(16730136),Qo=ri(16751929),Dc=ri(11151120),sb=ri(16772510),el=ri(6684649),Hr=Ct(13224097,.4);function ox(i=315){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function lx(){let e=ox(1256),t=new Uint8Array(256*256*4),n=a=>{let o=Float32Array.from({length:a*a},e);return(l,c)=>{let h=l*a/256,u=c*a/256,d=Math.floor(h),f=Math.floor(u),g=h-d,_=u-f,m=(d+1)%a,p=(f+1)%a;return(o[d+f*a]*(1-g)+o[m+f*a]*g)*(1-_)+(o[d+p*a]*(1-g)+o[m+p*a]*g)*_}},s=[4,8,16,32,64,128].map(n);for(let a=0;a<256;a++)for(let o=0;o<256;o++){let l=(a*256+o)*4;t[l]=Math.min(255,Math.max(0,255*(.39*s[0](o,a)+.24*s[1](o,a)+.16*s[2](o,a)+.1*s[3](o,a)+.08*s[4](o,a)+.03*e()))),t[l+1]=255*(.35*s[3](o,a)+.31*s[4](o,a)+.25*s[5](o,a)+.09*e()),t[l+2]=e()*180+38,t[l+3]=255}for(let a=0;a<360;a++){let o=e()*256,l=e()*256,c=e()**3*34+1,h=e()*Math.PI,u=Math.cos(h),d=Math.sin(h);for(let f=0;f<c;f++,o+=u,l+=d){let g=(((l|0)&255)*256+((o|0)&255))*4;t[g+2]=a%3?0:255}}let r=new hr(t,256,256);return r.wrapS=r.wrapT=ms,r.magFilter=_n,r.minFilter=Ql,r.generateMipmaps=!0,r.needsUpdate=!0,r}var cx=`
attribute vec2 surface;
attribute vec3 tint;
attribute vec3 grain;
varying vec3 vColor, world, nrm, rest;
varying vec2 kind;
void main(){
  vec4 pos=modelMatrix*vec4(position,1.);
  world=pos.xyz;
  nrm=normalize(mat3(modelMatrix)*normal);
  vColor=tint;kind=surface;rest=grain;
  gl_Position=projectionMatrix*viewMatrix*pos;
}`,hx=`
varying vec3 vColor, world, nrm, rest;
varying vec2 kind;
uniform sampler2D patina;
uniform vec3 spark;
uniform float time, flare, redline, bruise, scene, flash;
uniform vec4 lane;
uniform vec4 contact;
uniform float beat;
uniform vec3 cueColor;
const vec3 hearth=vec3(1.,.176,.028);
const vec3 sea=vec3(.136,.76,.77);
const vec3 amber=vec3(1.,.62,.235);
const float tau=6.2831853;
float soft(float x,float a, float b){return 1.-smoothstep(a,b,abs(x));}
float sat(float x){ return clamp(x,0.,1.); }
float sheen(vec3 r,vec3 l,float power){return pow(max(0.,dot(r,normalize(l))),power);}
float repeatLine(float angle,float n,float width) {
  float dist=abs(fract(angle*n+.5)-.5);
  return 1.-smoothstep(width,width+min(.32,max(.004,fwidth(angle)*n*.7)),dist);
}

void main(){
  vec3 N=normalize(nrm);
  if(!gl_FrontFacing) N=-N;
  vec3 V=normalize(cameraPosition-world);
  vec2 tex=vec2(rest.x-rest.z*.694,rest.y+.612*rest.z+.15*rest.x);
  vec3 p=texture2D(patina,tex*.54).rgb;
  float grain=p.g-.5;
  float pat=smoothstep(.505,.63,p.r+grain*.32);
  float grit=p.b-.5;
  float d=length(world.xz);
  float y=world.y;
  float heat=1./(1.+.14*y*y+.19*pow(abs(d-1.86),2.));
  vec3 col=vColor;
  vec3 key=normalize(vec3(-.48,.82,.62));
  float ndl=dot(N,key);
  float diff=sat(ndl*.92+.09+grain*.18);
  float rim=pow(1.-abs(dot(N,V)),3.);
  float flame=sat(dot(N,normalize(vec3(-world.x*.105,-1.,.22))));
  float nearSpark=1./(1.+dot(world-spark,world-spark)*.65);
  // A hot key, cool high window and the radial red strip of the furnace
  // are reflected as different shapes in metal. Cloth only receives diffuse.
  if(kind.x<.5){
    vec3 sun=vec3(1.,.859,.695)*(.79*diff+.27);
    col*=sun+vec3(.035,.116,.143)*sat(N.y+.6)+.14*grain+.12*grit;
    col+=hearth*(.16+flame*.68)*heat;
    col+=rim*(amber*.58+sea*.36)*sat(.6+N.y);
  }else if(kind.x<1.5){
    N=normalize(N+vec3(grain,grit,grain-grit)*(.025+.13*kind.y));
    vec3 R=reflect(-V,N);
    float fn=pow(1.-abs(dot(N,V)),2.);
    float rough=kind.y;
    float sky=sat(.5+R.y*.56);
    vec3 base=vColor*(.086+sky*.245+diff*.326);
    base=mix(base,vec3(.055,.25,.213)*(.42+diff*.96),pat*rough*.93);
    float hot=sheen(R,vec3(-.6,.78,.08),7.);
    float glint=sheen(R,vec3(-.57,.76,.27),43.);
    float bounce=sheen(R,vec3(.35,-.74,.36),8.);
    float cool=sheen(R,vec3(.8,.59,-.35),9.)+.65*sheen(R,vec3(-.9,.21,-.36),22.);
    float strip=soft(R.y-.29,.042,.115)*sat(-R.x+.1);
    float etch=(smoothstep(.84,.96,p.b)-.78*soft(p.b,.04,.12))*rough;
    vec3 reflected=(
      mix(vec3(.94,.66,.36),vColor,.54)*(hot*.48+strip*.40)+
      vec3(1.,.896,.673)*glint*1.03+
      vec3(.32,.685,.76)*cool*.58+
      amber*bounce*(.1+heat*.86)+
      hearth*soft(R.y+.31,.035,.16)*(.15+heat*.69)
    )*(1.-pat*rough*.7+grain*.55);
    col=base+reflected;
    col+=hearth*(heat*.37+.074)*flame+fn*mix(hearth,sea*.9,sat(N.y*1.4+.5))*.46;
    col*=.96+grain*.25+grit*.104+etch*.43;
    if(scene>.5 && scene<1.5) {
        col+=vec3(.014,.049,.055)*(diff*.55+.13);
        float shade=1.-.44*soft(world.x-.425,1.15,1.93)*soft(world.z-.51,.912,1.31)*soft(y-3.31,.5,1.);
        col*=shade;
        col=pow(max(col,vec3(.0)),vec3(1.12));
    }
  }else if(kind.x<2.5){
    col=vColor*(1.+.109*sin(time*3.+world.y*2.)+redline*.16+beat*.23+flare*.32);
  }else if(kind.x<3.5){
    // The three concentric copper lanes. Every facet, tick, inset and
    // engraved lozenge follows world-space polar coordinates.
    float angle=atan(world.x,world.z)/tau;
    float i=clamp(floor((d-2.18)/1.29),0.,2.);
    float f=d-(2.825+i*1.29);
    float q=abs(f);
    float a=angle+.5;
    float scale=48.+i*16.;
    float u=fract(a*scale+.5)-.5;
    float outer=soft(d-6.26,.22,.38);
    float edge=soft(q-.615,.01,.037)+.6*soft(q-.39,.006,.017);
    float joint=repeatLine(a,scale/4.,.006);
    float fine=repeatLine(a,scale*4.,.056)*soft(q-.513,.043,.056);
    float ruler=repeatLine(a,scale,.03)*soft(q-.51,.087,.108);
    float diamond=soft(abs(u)*.45+q-.16,.005,.022)*soft(u,.3,.36);
    float mark=diamond*repeatLine(a,scale/4.,.124);
    float cut=soft(q-.32,.005,.019);
    vec3 floorCol=mix(vec3(.069,.053,.049),vec3(.03,.078,.083),.48+.38*pat);
    floorCol*=.89+.45*grain+.16*grit+.18*sin(a*tau*scale);
    floorCol+=vec3(.33,.119,.037)*heat*(.32+smoothstep(.38,.62,p.r)*.6);
    floorCol+=vec3(.028,.052,.049)*soft(q-.47,.09,.15);
    floorCol*=1.-.41*cut-.64*joint;
    float reflection=pow(max(0.,cos(angle*tau*3.+grain*.24)),9.);
    float inlay=clamp(edge+.53*fine+.81*ruler+.66*mark,0.,1.);
    col=floorCol+amber*(.235+reflection*.36+heat*.3)*inlay;
    col+=hearth*reflection*(.034+.146*heat)+vec3(.24,.62,.62)*.1*reflection;
    float hero=soft(i-lane.x,.01,.84);
    float marked=soft(i-lane.y,.1,.25)*lane.z;
    float danger=(1.-soft(i-lane.y,.1,.25))*lane.w;
    float aimZone=soft(angle+.1,.066,.19);
    float band=.25+.56*soft(q-.58,.01,.045)+.25*mark+.22*inlay;
    float arrows=soft(fract(a*scale*.5-sign(angle+.1)*time*1.4+.35-q)-.5,.02,.07)*soft(q,.1,.31);
    col+=cueColor*marked*band*(.48+.91*aimZone+beat*.21);
    col+=cueColor*marked*arrows*aimZone*.72;
    col+=vec3(.92,.044,.008)*danger*(band+.18*arrows);
    col+=sea*hero*(.066+.21*aimZone+.43*edge);
    float shadow=length((world.xz-contact.xy)*vec2(.86,1.42));
    col*=1.-.74*soft(shadow,.24,.68);
    col+=sea*soft(shadow-.69,.008,.045)*.65;
    float contactD=length((world.xz-contact.zw)*vec2(.78,1.14));
    col*=1.-.6*soft(contactD,.6,1.56);
    col+=outer*amber*(.13+reflection*.21);
    col*=.62+.38*smoothstep(-2.,2.,world.z);
    col+=hearth*soft(d-2.17,.086,.48)*.36;
  }else {
    vec3 streak=texture2D(patina,vec2(tex.x*.33,tex.y*.13+time*.39)).rgb;
    float lava=streak.r*.57+p.g*.14+streak.g*.23+grit*.13;
    col=mix(vec3(.56,.014,.002),vec3(1.,.215,.004),smoothstep(.24,.53,lava));
    col+=vec3(.19,.57,.23)*smoothstep(.52,.68,lava);
    float molten=sin(rest.x*47.+rest.y*2.+sin(time*4.+rest.y*6.+rest.x*3.)*.6);
    col+=scene>.5 ? vec3(.041,.077,.01)*molten + vec3(.06,.18,.017)*grain : vec3(.049,.088,.012)*sin(d*19.-time*3.6+grain*4.+p.r*27.);
  }
  col+=mix(vec3(1.,.58,.141),vec3(.36,1.,.9),flash)*nearSpark*flare;
  col+=vec3(.95,.22,.03)*redline*.09;
  col+=bruise*vec3(.81,.53,.29);
  gl_FragColor=vec4(col,1.);
}
`;function Rd(){let i=lx(),e={patina:i,time:0,spark:new F,flare:0,flash:0,redline:0,bruise:0,scene:0,lane:new bt,contact:new bt,beat:0,cueColor:new F(1,.65,.19)},t=Object.fromEntries(Object.entries(e).map(([o,l])=>[o,{value:l}])),n=o=>new xn({vertexShader:cx,fragmentShader:hx,uniforms:{...t,scene:{value:o},bruise:{value:0}},side:Tn}),s=n(0),r=n(1),a=n(2);return{vars:t,floor:s,foe:r,hero:a,dispose(){i.dispose(),s.dispose(),r.dispose(),a.dispose()}}}var nt=Math.PI,Wt=nt*2,et=(i=0,e=0,t=0)=>new F(i,e,t),Uc=et(0,1,0),qt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Si=(i,e,t)=>i+(e-i)*t;function ux(i){return i=qt(i),i*i*(3-2*i)}var St=(i,e,t)=>ux((i-e)/(t-e)),Nc=(i,e,t,n)=>St(i,e,t)*(1-St(i,t,n)),bn=(i,e)=>i>=0&&i<=e?Math.exp(-4*i/e):0;function Id(i,e,t){return e&&i.position.set(...e),t&&i.rotation.set(...t),i}function ct(i,e,t){let n=Id(new Kn,e,t);return i?.add(n),n}function gt(i,e,t){let n=ct(i,e,t);return n.userData.joint=!0,n}function oi(i,e,t,n,s){let r=Id(new cn,n,s);return r.userData.shape={geometry:e,color:t},i.add(r),r}function Ge(i,e,t,n,s,r,a,o=0){return oi(i,o?new Ko(n,s,r,1,o):new zn(n,s,r),e,t,a)}function zt(i,e,t,n,s,r=12){let a=oi(i,new Cr(1,r,Math.max(5,r>>1)),e,t,s);return a.scale.set(...n),a}function Ye(i,e,t,n,s,r,a=16,o){return oi(i,new pr(n,s,r,a),e,t,o)}function Ze(i,e,t,n,s,r=[nt/2,0,0],a=36,o=Wt){return oi(i,new Rr(n,s,5,a,o),e,t,r)}function Zi(i,e,t,n,s=32,r,a=0,o=Wt){return oi(i,new Tr(n.map(([l,c])=>new be(l,c)),s,a,o),e,t,r)}function ut(i,e,t,n,s,r=s,a=8){let o=et(...t),l=et(...n),c=o.distanceTo(l),h=Ye(i,e,o.clone().lerp(l,.5).toArray(),r,s,c,a);return h.quaternion.setFromUnitVectors(Uc,l.sub(o).normalize()),h}function wi(i,e,t,n,s=12,r=6){return oi(i,new Ir(new Ms(t.map(a=>et(...a))),s,n,r,!1),e)}function Xt(i,e,t,n=.05,s=.015,r,a){let o=new Ss(t.map(c=>new be(...c))),l=new wr(o,{depth:n,bevelEnabled:s>0,bevelSize:s,bevelThickness:s,bevelSegments:1});return oi(i,l,e,r,a)}function Vt(i,e,t,n,s=12,r,a=0){let o=[],l=n.length-1,c=(u,d)=>{let[f,g,_,m=0,p=0]=n[u],S=a+d*Wt/s;return[Math.sin(S)*g+p,f,Math.cos(S)*_+m]};for(let u=0;u<s;u++){for(let d=0;d<l;d++){let f=c(d,u),g=c(d,u+1),_=c(d+1,u+1),m=c(d+1,u);o.push(...f,...g,...m,...m,...g,..._)}for(let d of[0,l]){let f=n[d],g=[f[4]||0,f[0],f[3]||0];o.push(...g,...c(d,d?u:u+1),...c(d,d?u+1:u))}}let h=new Nt;return h.setAttribute("position",new rt(o,3)),h.computeVertexNormals(),oi(i,h,e,t,r)}function st(i,e,t,n,s=1){let r=oi(i,new Er(n),e,t);return r.scale.y=s,r}function Un(i,e,t,n,s,r=0){for(let a=0;a<e;a++){let o=Wt*a/e+r,l=ct(i,[t*Math.sin(o),n,t*Math.cos(o)],[0,o,0]);s(l,a,o)}}function hn(i,e,t,n=[0,0,0],s=Mt,r=!1){let a=ct(i,e,n);a.scale.setScalar(t),Ye(a,tn,[0,0,0],1,1,.105,32,[nt/2,0,0]),Ze(a,s,[0,0,.06],.96,.045,[0,0,0],36),Ze(a,ze,[0,0,.061],.65,.016,[0,0,0],28),r&&(Ze(a,Rn,[0,0,.057],.5,.013,[0,0,0],26),Ze(a,s,[0,0,.067],.18,.025,[0,0,0],18));let o=r?48:12;for(let l=0;l<o;l++){let c=Wt*l/o,h=l%(o/12)===0;Ge(a,h?s:ze,[.79*Math.sin(c),.79*Math.cos(c),.068],h?.045:.018,h?.29:.135,.035,[0,0,-c])}return st(a,s,[0,0,.1],.145,r?1:1.28),a}function Fc(i,e,t,n,s,r,a=ze){let o=et(...e);for(let l=0;l<s;l++){let c=(l+1)/s,h=et(...e).lerp(et(...t),c);h.y-=Math.sin(c*nt)*n;let u=h.clone().lerp(o,.5),d=ct(i,u.toArray());d.quaternion.setFromUnitVectors(Uc,h.clone().sub(o).normalize());let f=Ze(d,a,[0,0,0],r,r*.3,[0,l%2?.83:-.33,0],8);f.scale.y=Math.max(.95,h.distanceTo(o)/r*.73),o=h}}function Pd(i,e,t,n){let s=ct(i,e);return Zi(s,n,[0,0,0],[[.02,.34],[.19,.29],[.24,.21],[.27,-.07],[.33,-.21],[.4,-.27],[.395,-.31],[.33,-.31],[.19,.09],[0,.16]],24),Ze(s,Mt,[0,-.27,0],.39,.023,void 0,28),Ze(s,Mt,[0,.17,0],.243,.017,void 0,24),Ze(s,Rn,[0,-.19,0],.32,.01,void 0,22),Ze(s,ze,[0,.37,0],.071,.023,[0,0,0],12),Ye(s,Us,[0,-.15,0],.035,.035,.38,7),zt(s,Mt,[0,-.338,0],[.075,.087,.075],void 0,8),Un(s,6+t*2,.292,-.09,(r,a)=>{st(r,a%2?ze:Rn,[0,0,0],.033,.9+t*.52)}),s}function Ld(i,e){let t=[],n=[],s=0,r=0,a=(o,l)=>{for(let c of o.children){if(c.userData.joint){n.push([c,l]);continue}c.updateMatrix();let h=l.clone().multiply(c.matrix);if(c.userData.shape){let{geometry:u,color:d}=c.userData.shape;t.push({geo:u,transform:h,color:d}),s+=u.attributes.position.count,r+=u.index?.count??u.attributes.position.count}c.children.length&&a(c,h)}};if(a(i,new It),i.clear(),s){let o=new Float32Array(s*3),l=new Float32Array(s*3),c=new Float32Array(s*3),h=new Float32Array(s*2),u=s>65535?new Uint32Array(r):new Uint16Array(r),d=0,f=0;for(let{geo:m,transform:p,color:S}of t){m.applyMatrix4(p);let y=m.attributes.position.count;o.set(m.attributes.position.array,d*3),l.set(m.attributes.normal.array,d*3);for(let R=0;R<y;R++){let A=d+R;c[A*3]=S[0],c[A*3+1]=S[1],c[A*3+2]=S[2],h[A*2]=S[3],h[A*2+1]=S[4]}let b=p.determinant()<0;for(let R=0;R<(m.index?.count??y);R+=3){let A=m.index?.array[R]??R,P=m.index?.array[R+1]??R+1,T=m.index?.array[R+2]??R+2;u[f++]=A+d,u[f++]=(b?T:P)+d,u[f++]=(b?P:T)+d}d+=y,m.dispose()}let g=new Nt;g.setIndex(new Ot(u,1)),g.setAttribute("position",new Ot(o,3)),g.setAttribute("normal",new Ot(l,3)),g.setAttribute("tint",new Ot(c,3)),g.setAttribute("surface",new Ot(h,2)),g.setAttribute("grain",g.attributes.position);let _=new Kt(g,e);i.add(_)}for(let[o,l]of n)o.applyMatrix4(l),i.add(o),Ld(o,e)}function Fs(i,e){return Ld(i,e),i}function Oc(i){i?.traverse(e=>e.geometry?.dispose()),i?.removeFromParent()}function Ti(i,e,t,n,s=0){let r=t.clone().sub(e);i.position.copy(e),i.scale.y=r.length()/n,i.quaternion.setFromUnitVectors(Uc,r.normalize()),s&&i.rotateY(s)}function Gr(i,e,t,n,s){let r=e.clone().sub(i),a=Math.max(.001,r.length());r.divideScalar(a);let o=t.clone().sub(i);o.addScaledVector(r,-o.dot(r)).normalize();let l=qt((n*n-s*s+a*a)/(2*a),0,a),c=Math.sqrt(Math.max(0,n*n-l*l));return i.clone().addScaledVector(r,l).addScaledVector(o,c)}var Bc=-.624,Wr=i=>2.825+i*1.29,un=(i,e=0,t=Bc)=>et(Math.sin(t)*Wr(i),e,Math.cos(t)*Wr(i));function Dd(i){let e=gt(),t=[0,0,0,3,0],n=[0,0,0,4,0];Ye(e,tn,[0,-.58,0],6.23,6.05,.97,96),Ye(e,n,[0,-.103,0],2.17,2.17,.07,72);for(let r=0;r<3;r++){let a=Wr(r);Zi(e,t,[0,0,0],[[a-.64,-.05],[a-.63,0],[a+.63,0],[a+.64,-.05]],112)}for(let r=0;r<4;r++){let a=2.18+1.29*r;Ze(e,r===0?Mt:ze,[0,-.019,0],a,.035,void 0,92),Ze(e,r===0?Qo:Dc,[0,-.008,0],a-.038,.018,void 0,92)}Ze(e,ze,[0,-.26,0],6.19,.056,void 0,96),Ze(e,Ns,[0,-.52,0],6.17,.035,void 0,96),Ze(e,ze,[0,-.7,0],6.11,.052,void 0,96),Un(e,64,6.16,-.38,(r,a)=>{Ge(r,a%4===0?Vr:tn,[0,0,0],.43,.65,.24),Ge(r,ze,[0,.3,0],.46,.052,.26),st(r,a%4===0?Mt:ai,[0,.015,.125],.082,1.86),a%4===0&&Ge(r,Dc,[0,.004,.144],.028,.56,.01)}),Un(e,40,2.08,.028,(r,a)=>{Ge(r,a%4?ai:ze,[0,0,0],.297,.16,.172),a%2===0&&Ge(r,Mt,[0,.099,0],.12,.04,.18)});let s=gt(e,[0,-.88,0]);Ze(s,ze,[0,0,0],6.39,.15,void 0,88),Un(s,72,6.55,0,(r,a)=>{Ge(r,a%6?tn:ze,[0,0,0],.28,.32,.45),a%6===0&&Ge(r,Mt,[0,.17,0],.1,.02,.35)});for(let r=-10;r<=10;r++){let a=nt+r*.151,o=ct(e,[Math.sin(a)*6.35,0,Math.cos(a)*6.35],[0,a,0]),l=r%3===0;Ye(o,Vr,[0,.18,0],.072,.14,.76,8),Ye(o,ze,[0,.56,0],.094,.094,.1,8),l&&(Ye(o,tn,[0,.71,0],.12,.051,.31,8),Ye(o,Ns,[0,.89,0],.085,.091,.044,8),st(o,Mt,[0,1,0],.082,1.6)),r<10&&wi(o,ze,[[0,.45,0],[.45,.418,-.02],[.957,.45,-.072]],.022,4,5)}return Fs(e,i),{root:e,animate(r){s.rotation.y=-r*.036}}}var Ji=Cn(5646108),Od=Cn(14201739),Bd=Cn(9789506),zc=Cn(3481888),Vc=Cn(4801083),Xr=Cn(2168601),Os=Cn(11890248),Ud=Cn(15610385);function dx(i){let e=gt(i,[0,.46,.024]);Ye(e,Os,[0,.09,.018],.092,.091,.181,9),Vt(e,Os,[0,.09,.02],[[.021,.082,.083,.037],[.103,.143,.136,.043],[.226,.151,.152,.026],[.326,.132,.109,.023],[.391,.088,.059]],10),zt(e,Xr,[0,.337,-.026],[.185,.202,.189],[.21,.09,-.041]),zt(e,Xr,[.063,.454,-.158],[.141,.125,.129],void 0,10),Ze(e,ze,[.048,.4,-.14],.121,.014,[.732,.206,.12],14);for(let n=-2;n<=2;n++){let s=n*.061;wi(e,n%2?Xr:Cn(2694168),[[s*.37,.463,-.16],[s,.354,-.188+.013*Math.abs(n)],[s*.801,.233,-.139],[s*.2,.198,-.097]],.028,6,5)}for(let n of[-1,1])zt(e,Os,[n*.148,.244,.031],[.039,.054,.041]),st(e,Mt,[n*.175,.202,.024],.021,1.41),zt(e,Xr,[n*.14,.379,.072],[.051,.093,.097],[.625,0,0]),wi(e,Xr,[[n*.15,.45,.078],[n*.165,.318,.116],[n*.165,.265,.141]],.019,6,4);st(e,Os,[0,.243,.204],.033,1.28);let t=ct(i,[0,.431,0]);Vt(t,Lc,[0,0,0],[[-.123,.356,.19],[-.045,.37,.214],[.106,.24,.206],[.139,.147,.143]],12,[-.13,0,-.138]);for(let n=0;n<3;n++)Ze(t,n===1?Lc:Ud,[0,.068*n-.024,0],.212-n*.017,.05,[nt/2-.129,0,n*.133],16).scale.set(1.417-n*.14,1.07,1);return zt(t,Ud,[.137,.039,-.217],[.112,.091,.08]),st(t,Mt,[-.211,.015,-.183],.047,1.31),e}function kc(i,e,t,n,s,r){let l=[],c=[],h=[],u=[];for(let _=0;_<=18;_++)for(let m=0;m<6;m++){l.push(0,0,0);let p=m===5||m===0;if(h.push(...p?r===0?[.99,.273,.048]:[.587,.04,.023]:m===2?[.75,.055,.023]:[.929,.108,.036]),u.push(0,0),_>0&&m>0){let S=_*6+m;c.push(S-6-1,S-1,S,S,S-6,S-6-1)}}let d=new Nt,f=(_,m,p=3)=>d.setAttribute(_,new rt(m,p));f("position",l),f("grain",l),f("tint",h),f("surface",u,2),d.setIndex(c);let g=new Kt(d,e);return g.frustumCulled=!1,i.add(g),g.position.set(.125,.493,-.202+s),({time:_,reduced:m,step:p,guard:S,fire:y,hurt:b})=>{let R=0,A=0,P=0,T=d.attributes.position;for(let x=0;x<=18;x++){let v=x/18,w=Math.sin(v*9.3-_*4.7+r),L=Math.cos(v*7.967-_*3.2+r),D=m?.13:1,N=-.237-.185*Math.sin(nt*v)+.071*r+D*(w*.325+p*.56+S*.21+y*.49-b*.26),B=-.28+r*.047+D*(.23*L-.17*p);x>0&&(R+=Math.cos(B)*Math.cos(N)*t/18,A+=Math.sin(N)*t/18,P+=Math.sin(B)*Math.cos(N)*t/18);for(let k=0;k<6;k++){let q=k/5-.5,V=q*n*(.37+.63*Math.sin(nt*v*.78)),ae=St(v,.82,1)*(.032*(k%2)+.051*Math.sin(k*17+r));T.setXYZ(x*6+k,R-.4*V+ae,A+V*.879+.03*D*w*q,P+V*.49+.029*Math.cos(k*3.12+v*4))}}T.needsUpdate=!0,d.computeVertexNormals()}}function fx(i){let e=gt(i);Ye(e,ze,[0,.125,0],.038,.03,.839,9),Ye(e,Ji,[0,0,0],.041,.041,.346,9);for(let t of[-.28,-.154,.145,.39])Ze(e,Rn,[0,t,0],.047,.013,void 0,12);st(e,Mt,[0,-.317,0],.057,1.61),wi(e,Mt,[[-.169,.668,0],[-.15,.53,0],[0,.454,0],[.15,.53,0],[.169,.668,0]],.049,12,7);for(let t of[-1,1])Ge(e,Mt,[t*.17,.91,0],.084,.571,.075,void 0,.012),Ge(e,Rn,[t*.172,1.138,-.039],.057,.116,.011),Ge(e,Rn,[t*.16,.899,-.042],.019,.481,.006),st(e,el,[t*.17,1.036,-.042],.032,1.5);return e}function Nd(i,e){let t=gt(i),n=gt(i),s=gt(i);return Vt(t,Vc,[0,0,0],[[0,.105,.126],[.17,.138,.127],[.365,.101,.098]],8),zt(n,Ji,[0,.015,0],[.096,.101,.108],void 0,8),Ye(n,zc,[0,.174,0],.067,.099,.353,8),Ye(n,Bd,[0,.053,0],.113,.103,.072,8),Ye(n,Ji,[0,.289,0],.081,.084,.066,8),Ge(s,zc,[0,.062,.043],.17,.163,.341,[.131,0,0],.051),Ge(s,Us,[0,.018,.044],.185,.042,.363,void 0,.022),Ge(s,ze,[0,.074,.179],.168,.079,.093,void 0,.032),s.rotation.y=e*.28,{upper:t,lower:n,foot:s}}function Fd(i){let e=gt(i),t=gt(i);return zt(e,Vc,[0,.061,0],[.124,.134,.124]),Ye(e,Od,[0,.174,0],.113,.104,.247,8),Ye(e,Bd,[0,.199,0],.116,.117,.042,8),zt(t,Os,[0,0,0],[.079,.081,.081]),Ye(t,Os,[0,.142,0],.058,.081,.289,9),Ye(t,Ji,[0,.189,0],.068,.086,.135,9),Ye(t,ze,[0,.133,0],.09,.09,.031,9),Ye(t,ze,[0,.251,0],.076,.076,.027,9),zt(t,Ji,[0,.313,0],[.074,.092,.079]),{upper:e,lower:t}}function kd(i){let e=gt(),t=gt(e),n=dx(t);Vt(t,Od,[0,0,0],[[-.183,.268,.2],[.083,.188,.13],[.271,.202,.17],[.402,.258,.144],[.526,.115,.108]],12),Vt(t,Ji,[0,0,-.006],[[-.36,.337,.236],[-.186,.302,.221],[.082,.211,.157],[.18,.217,.168]],12),Vt(t,Vc,[0,-.169,-.128],[[-.234,.373,.237,-.102],[.184,.226,.136],[.251,.209,.123]],9);for(let d of[-1,1])Ge(t,Ji,[d*.121,.322,-.144],.068,.371,.037,[0,0,-d*.206]),Ge(t,ze,[d*.124,.301,-.175],.074,.068,.018,[0,0,-d*.17]),Ge(t,ai,[d*.221,.028,-.048],.101,.21,.177,[.121,.081,d*.166],.032);let s=Ye(t,zc,[0,.091,0],.229,.245,.121,12);s.scale.z=.783,Ge(t,Mt,[0,.081,-.194],.105,.08,.026);let r=fx(e),a=[Nd(e,-1),Nd(e,1)],o=[Fd(e),Fd(e)],l=[jo,Ct(11687480),Mt,Hr].map((d,f)=>{let g=gt(e);return Pd(g,[0,0,0],f,d).scale.setScalar(.499),g});Fs(e,i);let c=[kc(t,i,1.716,.564,-.053,0),kc(t,i,1.294,.36,-.025,1),kc(t,i,1.469,.335,-.047,2.781)],h=et();function u(d){let{time:f,heroLane:g,step:_,guard:m,fire:p,hurt:S,down:y,levels:b,peal:R,tension:A,reduced:P}=d,T=un(g);e.position.copy(T),e.rotation.y=Bc+nt+.084+.125*p-.104*_,e.scale.setScalar(1.08);let x=Math.sin(f*3.07)*(P?.079:1),v=.747+.017*x-.085*m+.108*p+.061*_-.117*S-.363*y;t.position.set(.07*m-.053*p,v,-.097*m+.08*p-.244*S),t.rotation.set(.118+.072*m+.21*p-.31*S+.032*x+.716*y,-.153+.379*m-.441*p+.149*_,-.038-.112*m+.211*_),n.rotation.set(-.315-.071*m+.036*x-.151*p+.48*y,.268+.052*x,.032*x);let w=et(-.426-.11*_+.194*m-.077*S,1.003+.047*x+.349*m+.208*p-.18*S-.37*y,.015+.186*m+.589*p-.132*S);r.position.copy(w),r.rotation.set(.19+.13*x+.224*m+.857*p-.621*S+.729*y,.544+.158*m,.42+.064*x-.54*m-.16*p-.729*S),e.updateMatrixWorld(!0),h.set(0,1.153,0).applyMatrix4(r.matrixWorld);for(let L=0;L<2;L++){let D=L?1:-1,N=et(D*(.232+.069*m),.104+(L?.176:.054)*_,-.036-D*.166-.097*D*m+D*_*.173),B=et(.138*D,v,.014-.121*S),k=Gr(B,N,et(D*.448,.477,.39),.357,.36),q=a[L];Ti(q.upper,B,k,.365),Ti(q.lower,k,N,.367),q.foot.position.copy(N),q.foot.position.y-=.104;let V=et(D*.235,.418,0).applyEuler(t.rotation).add(t.position),ae=L?et(.529+.138*p-.449*m,.92+.173*m+.06*x-.247*y,.219-.381*p+.163*m):w,re=Gr(V,ae,et(D*.59,.701,-.297),.311,.321);Ti(o[L].upper,V,re,.31),Ti(o[L].lower,re,ae,.313)}for(let L=0;L<4;L++){let D=l[L],N=R[L]||0;D.visible=b[L]>0;let B=2.007+.79*L+.073*x;D.position.set(Math.sin(B)*(.846+.18*N),.575+.117*Math.sin(f*2.74+L)+.229*N+.36*m,Math.cos(B)*.77-.347),D.rotation.set(.172+.46*N,.13*Math.sin(f*1.45),.223*Math.sin(f*2.4+L)+N*.67),D.scale.setScalar(.91+(b[L]||0)*.047+N*.211)}for(let L of c)L(d);i.uniforms.bruise.value=S*.824+A*.101}return{root:e,pose:u,tip:h,bells:l}}function zd(i,e,t,{armor:n,shell:s,trim:r,glow:a}){let o=gt(i),l=gt(i),c=2.26;zt(o,tn,[0,.02,0],[.613,.615,.631]),Ye(o,n,[0,c*.51,0],.36,.478,c*.99,11);for(let g=0;g<4;g++)Ye(o,g===3?r:s,[0,.55+.302*g,0],.501-.03*g,.548-.03*g,.261,12),Ze(o,ze,[0,.44+.302*g,0],.535-.03*g,.034,void 0,14);zt(l,tn,[0,0,0],[.476,.478,.482]);for(let g=0;g<3;g++)Ze(l,g===1?r:ze,[0,.105*g,0],.461,.035,void 0,14);Vt(l,s,[0,0,0],[[.193,.486,.496],[.321,.625,.611],[.642,.626,.626],[1.678,.478,.451],[2.125,.414,.401]],14),Un(l,10,.58,.66,(g,_)=>{ut(g,_%2?ze:r,[0,-.198,.037],[0,1.079,-.136],.025,.016,6),st(g,r,[0,-.156,.053],.063,1.17)});for(let[g,_]of[[.297,.614],[.656,.623],[1.587,.483],[1.91,.471]])Ze(l,r,[0,g,0],_,.042,void 0,22);Ye(l,n,[0,1.891,0],.514,.566,.421,14),Ze(l,a,[0,1.813,0],.56,.022,void 0,18),Ze(l,ze,[0,1.678,0],.564,.042,void 0,18),Ze(l,r,[0,2.067,0],.529,.048,void 0,18);let h=gt(i),u=ct(h);u.scale.x=e,Ge(u,n,[.04,0,-.089],.922,1.055,.685,[.05,0,-.054],.181);for(let g=0;g<4;g++){let _=(g-1.5)*.071,m=(g-1.5)*.248,p=ct(u,[.044,m,.304],[_,.03,_]);Ge(p,s,[.123,0,0],.664,.239,.367,[0,.102,0],.059),Ge(p,ze,[-.128,0,.094],.104,.219,.23,[0,-.03,0],.021),Ge(p,s,[-.283,0,-.033],.313,.205,.311,[0,-.734,0],.049),st(p,r,[.326,0,.168],.062)}Ge(u,s,[-.34,.33,.221],.282,.536,.439,[.089,-.33,-.669],.088),Ge(u,r,[-.174,.36,.476],.302,.213,.236,[.089,0,-.424],.065);let d=gt(i),f=ct(d);f.scale.x=e,Ge(f,n,[0,.138,-.131],1.058,.515,.962,[.2,0,0],.143),Ge(f,s,[0,.354,-.128],.937,.202,.81,[.19,0,.021],.087);for(let g=0;g<4;g++){let _=(g-1.5)*.278,m=1-Math.abs(g-1.4)*.103,p=ct(f,[_,.178,.241],[0,_*.32,0]);p.scale.z=m,Ge(p,s,[0,.051,.21],.26,.32,.532,[.25,0,0],.062),Ge(p,ze,[0,.029,.383],.257,.295,.106,[.32,0,0],.022),Ge(p,s,[0,-.044,.628],.236,.256,.427,[.344,0,0],.047),Ge(p,r,[0,-.121,.835],.211,.176,.151,[.226,0,0],.038),st(p,Mt,[0,.233,.12],.054)}return Ge(f,s,[-.633,.068,.097],.344,.301,.834,[.16,-.516,0],.099),{upper:o,lower:l,clutch:h,open:d,len:c}}function Vd(i,e,t){let{shell:n,trim:s,glow:r,armor:a}=t,o=gt(i),l=ct(o);Ye(l,ai,[0,-1.963,0],.144,.124,3.52,12),Ye(l,a,[0,-2.286,0],.165,.157,1.55,10);for(let c=0;c<6;c++)Ze(l,ze,[0,-1.585-c*.291,0],.169,.025,void 0,12);if(Ye(l,ze,[0,-1.104,0],.234,.157,.679,10),Ye(l,s,[0,-.649,0],.365,.208,.419,10),Ye(l,s,[0,-3.636,0],.223,.16,.289,8),st(l,ze,[0,-3.841,0],.224,1.31),e===1)Xt(l,n,[[-.899,.956],[-.487,.88],[-.22,.55],[.48,.434],[.728,.869],[.901,.661],[.604,-.108],[.131,-.276],[-.44,-.317],[-.905,-.784],[-1.2,.096]],.659,.053,[0,0,-.347]),Xt(l,s,[[-.936,.981],[-.842,.813],[-1.035,.066],[-.81,-.611],[-.933,-.894],[-1.28,.096]],.698,.035,[0,0,-.355]),hn(l,[-.118,.102,.397],.343),st(l,r,[-.118,.102,.506],.132),ut(l,r,[-.798,.685,.371],[-.916,.108,.371],.025),ut(l,r,[-.916,.108,.371],[-.731,-.389,.371],.025);else if(e===3){Ye(l,n,[0,0,0],.751,.744,1.473,12,[0,0,nt/2]);for(let c of[-1,1])Ye(l,s,[c*.694,0,0],.805,.805,.117,14,[0,0,nt/2]),Ye(l,a,[c*.832,0,0],.65,.743,.25,14,[0,0,nt/2]),hn(l,[c*.961,0,0],.621,[0,c*nt/2,0],s,!0),Ze(l,r,[c*.544,0,0],.755,.035,[0,nt/2,0],18);Xt(l,s,[[0,-.535],[.348,.018],[0,.537],[-.348,.018]],.061,.018,[0,0,.735]),st(l,r,[0,0,.829],.227,1.71)}else if(e===5){Ye(l,n,[0,.041,0],.899,.899,.74,18,[nt/2,0,0]);for(let c of[-1,1]){let h=ct(l,[0,.041,c*.388],[0,c>0?0:nt,0]);Ze(h,s,[0,0,0],.837,.066,[0,0,0],32),hn(h,[0,0,.07],.743,[0,0,0],s,!0),ut(h,r,[-.411,.354,.195],[.021,-.029,.195],.028,.063),ut(h,r,[.331,.556,.195],[.021,-.029,.195],.032,.061),st(h,r,[.02,-.02,.211],.12,1.24)}for(let c=-5;c<=5;c++){let h=ct(l,[0,.041,0],[0,0,c*nt/7]);Ge(h,s,[0,.912,0],.17,.218,.52),Ge(h,r,[0,.937,.268],.093,.107,.037)}}else{let c=e===2?.764:1.007;Ge(l,n,[0,.054,0],c*1.92,1.048,1.005,void 0,.096),Ge(l,a,[0,.06,.492],c*1.6,.775,.048,void 0,.044),Ge(l,ze,[0,.613,0],.58,.119,.557,void 0,.042),Ye(l,s,[0,.692,0],.124,.215,.116,8);for(let h of[-1,1]){let u=h*c;Ge(l,s,[u*.79,.045,0],.14,1.135,1.06,void 0,.037),Ge(l,tn,[u*.997,.045,0],.286,1.164,1.113,void 0,.064),Ge(l,s,[u*1.1,.046,0],.094,1.16,1.105,void 0,.035),Ge(l,r,[u*.906,.046,.001],.053,1.178,1.137),Ge(l,s,[u*.413,.044,.533],.717,.033,.053,[0,0,-h*.69]),Ge(l,s,[u*.413,.044,.533],.717,.033,.053,[0,0,h*.69]);for(let d of[-1,1])st(l,s,[u*.639,d*.328+.057,.552],.058);e>=4&&hn(l,[u*1.185,.042,0],.433,[0,h*nt/2,0],s,!0)}hn(l,[0,.06,.58],e>=4?.522:.39,[0,0,0],s,e>=4),st(l,r,[0,.063,.667],.135,1.58)}return e===2&&l.scale.set(.84,.91,.86),o}var Hd=[{shell:jo,trim:Mt,armor:Vr,glow:Ns},{shell:Ct(9716531,.46),trim:Ct(14582864,.32),armor:Ct(4465958,.65),glow:Qo},{shell:Ct(10775330,.49),trim:Rn,armor:Ct(2181195,.72),glow:el},{shell:Ct(3817806,.29),trim:Hr,armor:Ct(2435382,.47),glow:ri(15900415)},{shell:Ct(3502438,.87),trim:Rn,armor:Ct(2370860,.48),glow:Ns},{shell:Ct(14800316,.24),trim:Mt,armor:Ct(3688274,.31),glow:ri(9173503)}];function px(i,e,{shell:t,trim:n,armor:s,glow:r}){Vt(i,Us,[0,0,.01],[[-.74,.29,.45,.29],[-.41,.64,.68,.23],[.15,.76,.8,.19],[.49,.66,.62,.11]],10),Vt(i,s,[0,0,.095],[[-.82,.28,.19,.44],[-.58,.385,.25,.42],[-.4,.5,.28,.39],[-.31,.55,.28,.4]],10);for(let a of[-1,1]){let o=ct(i);o.scale.x=a;let l=ct(o,[0,0,1.035],[0,.35,0]);Xt(l,tn,[[.036,.14],[.66,.29],[.54,-.23],[.37,-.404],[.19,-.34]],.06,.016),Xt(l,r,[[.082,-.178],[.542,-.067],[.446,-.19],[.22,-.246]],.028,.012,[0,0,.079]),Xt(l,ri(16771500),[[.16,-.174],[.478,-.108],[.349,-.173],[.21,-.189]],.013,0,[0,0,.123]),Xt(l,t,[[.012,-.08],[.43,.214],[.76,.205],[.66,.033],[.071,-.137]],.066,.018,[0,0,.125]),ut(l,n,[.055,-.122,.202],[.66,.05,.2],.015,.028),Xt(l,s,[[.245,-.31],[.61,-.19],[.54,-.491],[.209,-.69]],.051,.012,[0,0,.022]),ut(l,ze,[.56,-.24,.106],[.231,-.656,.092],.025,.011),Ye(o,ze,[.735,-.183,.38],.233,.233,.135,16,[0,0,nt/2]),st(o,n,[.86,-.174,.388],.13,1.24),Xt(o,t,[[.66,.095],[.9,-.062],[.862,-.61],[.592,-.846],[.497,-.44]],.17,.02,[0,-.02,.293]),Ge(o,n,[.756,-.667,.503],.181,.043,.146,[0,0,.51])}if(Vt(i,ze,[0,0,1.136],[[-.615,.064,.095,.092],[-.52,.15,.13,.1],[-.09,.079,.115,.023],[.22,.156,.14]],5),ut(i,n,[0,-.53,1.31],[0,.125,1.267],.025,.013),e===1){Vt(i,ai,[0,0,.95],[[-.911,.39,.202],[-.68,.6,.297],[-.43,.556,.257]],8);for(let a=-3;a<=3;a++)Ge(i,n,[a*.143,-.684,1.244-Math.abs(a)*.032],.054,.352,.102,[.057,a*.089,a*.076]);for(let a of[-1,1])ut(i,Hr,[a*.572,-.75,1.049],[a*.72,-.203,1.144],.139,.009,7)}else if(e===3)Vt(i,ze,[0,-.13,.985],[[-1.06,.014,.081,.74],[-.46,.273,.284,.383],[-.166,.26,.26,.221],[.05,.108,.131,.23]],7),ut(i,Rn,[0,-.423,1.645],[0,-1.18,1.765],.025,.006);else{for(let a=-2;a<=2;a++)Ge(i,a%2?r:ze,[a*.064,-.7,1.026-Math.abs(a)*.021],.041,.176,.045);Ge(i,n,[0,-.82,.978],.367,.04,.12)}}function mx(i,e,t){let{trim:n,shell:s,armor:r,glow:a}=t,o=e===2?.76:1,l=ct(i,[0,.094,.08],[.074,0,0]);l.scale.y=o,Zi(l,s,[0,0,0],[[.924,-.097],[1.077,-.095],[1.134,-.02],[1.13,.058],[1.044,.128],[.91,.312],[.786,.617],[.72,.847],[.66,.954],[.44,1.098],[.023,1.14]],32);for(let[c,h,u]of[[1.12,-.038,.046],[1.05,.122,.023],[.731,.858,.04],[.671,.94,.016],[.515,1.046,.024]])Ze(l,n,[0,h,0],c,u,void 0,36);if(Un(l,32,.91,.331,(c,h)=>{ut(c,h%4?ze:n,[0,-.181,.103],[0,.448,-.17],h%4?.009:.022,.006,5),h%2===0&&st(c,n,[0,-.109,.084],.04,1.48)}),e===5){let c=ct(l,[0,.646,.542],[-.15,0,0]);for(let h of[-1,1]){let u=ct(c,[0,.58,0]);u.scale.y=h,Ye(u,n,[0,.611,0],.593,.589,.099,12),Ye(u,r,[0,.548,0],.536,.476,.089,12),Ye(u,a,[0,.271,0],.348,.035,.53,10);for(let d of[-1,1])ut(u,n,[d*.521,.59,.17],[d*.071,.001,.188],.06,.049),ut(u,ze,[d*.576,.584,0],[d*.474,0,0],.042),st(u,n,[d*.526,.662,.039],.099,1.36)}}else if(e===0||e===4){let c=hn(l,[0,1.09,.019],e===0?.594:.781,[-nt*.39,0,0],n,!0);if(ut(c,n,[0,0,.11],[.045,.027,e===0?.76:1.21],.17,.003,6),e===0){zt(l,ze,[0,1.16,.314],[.153,.099,.153]);for(let h of[-1,1])ut(l,n,[.76*h,.707,0],[1.028*h,.99,0],.088,.002)}else for(let h=-3;h<=3;h++){let u=h*.184;ut(l,n,[u,.768,-.42],[u*1.445,1.857-Math.abs(u)*.99,-.744],.083,.009,6)}}if(e===1){for(let c of[-1,1]){let h=ct(l);h.scale.x=c;let u=[[.598,.466,0],[.906,.594,.022],[1.228,.723,.241],[1.462,.88,.404],[1.598,1.17,.513],[1.637,1.609,.657]];for(let d=0;d<5;d++){let f=.333-d*.062;ut(h,d===1?n:s,u[d],u[d+1],f,f-.058,9),d<4&&zt(h,d===1?n:r,u[d+1],[f*.87,f*.87,f*.87],void 0,9)}}Xt(l,ze,[[-.35,.149],[0,-.332],[.35,.149],[.062,.91],[-.062,.91]],.057,.025,[0,.095,1.07],[-.38,0,0]),st(l,a,[0,.278,1.105],.073,2)}if(e===2){Ye(l,n,[0,1.361,0],.116,.2,.69,10),ut(l,n,[-1.83,1.6,0],[1.83,1.6,0],.059,.059),Xt(l,s,[[-1.75,1.544],[0,1.385],[1.75,1.544],[.328,1.728],[0,1.936],[-.328,1.728]],.08,.013),hn(l,[0,1.609,.14],.273);for(let c of[-1,1]){st(l,n,[1.71*c,1.585,0],.151,1.69);for(let h of[-1,1])ut(l,ze,[1.71*c,1.55,0],[1.71*c+h*.365,.61,.047],.017);Ye(l,n,[1.71*c,.54,.021],.401,.194,.155,16),Ze(l,a,[1.71*c,.61,.021],.386,.031,void 0,22)}}if(e===3){let c=ct(l,[0,.355,.716],[-.13,0,0]);Xt(c,r,[[-.72,.052],[-.65,.812],[0,1.775],[.65,.812],[.72,.052],[0,-.244]],.14,.028);for(let h of[-1,1]){ut(c,n,[.71*h,.09,.165],[.626*h,.824,.165],.03),ut(c,n,[.626*h,.824,.165],[0,1.776,.165],.03);for(let u=0;u<4;u++){let d=h*(.77+.14*u);ut(l,u%2?n:s,[.66*h,.363,-.22],[d*1.45,1.6-u*.248,-.667],.103,.006,6)}}ut(c,n,[0,.014,.161],[0,1.633,.161],.03,.012),hn(c,[0,.512,.194],.359),st(c,a,[0,.512,.23],.11,1.8)}}function Gd(i,e,t){let n=gt(i,[0,.609,.73]);return n.scale.setScalar(e>=4?1.08:1),px(n,e,t),mx(n,e,t),n}function Wd(i,e,{trim:t,glow:n,shell:s}){let r=gt(i,[0,.59,-.78]),a=e>=4?2.207:1.837,o=ct(r);o.scale.setScalar(a);let l=[0,0,0];if(e===5){let c=[];for(let h of[-1,1]){let u=gt(r,[h*1.426,.782,-.074],[0,h*.089,0]);c.push(u),Ze(u,t,[0,0,0],1.362,.103,l,44),Ze(u,n,[0,0,.056],1.218,.028,l,44),Ze(u,ze,[0,0,0],1.045,.048,l,44),hn(u,[0,0,.068],.33,l,s,!0);for(let d=0;d<20;d++){let f=ct(u,void 0,[0,0,d*Wt/20]);Ge(f,d%2?t:s,[0,1.417,0],.231,.252,.21),d%4===0&&(ut(f,t,[0,0,0],[0,1.33,0],.089,.041),st(f,n,[0,1.378,.117],.102,1.44))}}r.userData.wheels=c}else if(e===4){Ze(o,t,[0,0,0],.985,.026,l,64),Ze(o,n,[0,0,.023],.945,.008,l,64),Ze(o,ze,[0,0,.023],.837,.016,l,64),Ze(o,t,[0,0,.023],.743,.008,l,54);for(let c=0;c<60;c++){let h=c*Wt/60,u=c%5===0,d=ct(o,[Math.sin(h)*.883,Math.cos(h)*.883,0],[0,0,-h]);Ge(d,u?t:ze,[0,0,.014],u?.032:.012,u?.25:.091,.034),u&&(st(d,t,[0,.154,.034],.054,2.69),st(d,n,[0,.155,.089],.021,1.68))}}else if(e===3){Ze(o,ze,[0,0,0],.864,.025,l,42);for(let c=-7;c<=7;c++){let h=c*.195,u=ct(o,[Math.sin(h)*.858,Math.cos(h)*.858,0],[0,0,-h]);Xt(u,c%2?s:t,[[-.042,-.13],[-.054,.105],[0,.31],[.043,.08],[.041,-.08]],.024,.005)}}return r}function gx(i,e,{armor:t,shell:n,trim:s,glow:r}){let a=gt(i);Vt(a,t,[0,0,0],[[-5,1.096,1.08,-.28],[-2.752,1.276,1.101,-.104],[-1.473,1.758,1.01],[-.589,2.029,1.188],[.12,1.786,.994],[.591,.813,.785]],16),Vt(a,[0,0,0,4,0],[0,0,1.103],[[-4.601,.429,.204,.148],[-2.531,.544,.204,.144],[-1.47,.408,.155,.16],[-.651,.593,.163,.157],[-.33,.242,.095,.103]],12);for(let l=0;l<4;l++){let c=-2.12-l*.502;Vt(a,l%2?tn:ze,[0,c,0],[[-.077,1.61-l*.109,1.15],[.05,1.697-l*.105,1.235],[.18,1.609-l*.1,1.128]],16);for(let h of[-1,1])ut(a,s,[h*.572,c+.03,1.178],[h*.79,c+.056,1.051],.039)}let o=[];for(let l of[-1,1]){let c=ct(a);c.scale.x=l;let h=ct(c,[.606,.09,.959],[.07,.308,-.069]);Xt(h,n,[[0,-.619],[.369,-.194],[1.176,-.001],[1.387,-.59],[1.16,-1.608],[.341,-1.998],[-.053,-1.395]],.247,.049),Xt(h,t,[[.109,-.762],[.411,-.299],[1.097,-.155],[1.239,-.586],[.917,-1.54],[.361,-1.845],[.095,-1.31]],.125,.045,[0,0,.247]),ut(h,s,[.074,-.576,.396],[.11,-1.396,.396],.055),ut(h,s,[.11,-1.396,.396],[.342,-1.898,.396],.055);for(let g=0;g<3;g++){let _=-.691-g*.217;ut(h,ze,[.416,_-.202,.432],[.898,_,.432],.024)}Fc(c,[.974,-.222,1.474],[1.62,-.204,-.288],.642,11,.089,ze),Fc(c,[1.435,-.164,1.036],[.65,-2.353,1.434],.25,12,.104,s);let u=hn(c,[1.39,-.553,1.242],.345,[.105,.265,0],s,!0);st(u,r,[0,0,.204],.151);let d=gt(a,[l*2.015,-.062,.096]),f=ct(d,[0,0,0],[0,0,-l*.218]);zt(f,t,[0,0,0],[.892,.897,.941]),Zi(f,n,[0,0,0],[[1.043,-.147],[1.009,.03],[.972,.363],[.823,.675],[.591,.835],[.215,.96],[0,.982]],20),Ze(f,s,[0,-.119,0],1.034,.063,void 0,22),Ze(f,ze,[0,.225,0],.994,.036,void 0,22),Ze(f,ze,[0,.724,0],.75,.027,void 0,22),Ye(f,n,[0,-.285,0],.993,1.041,.212,20),Ze(f,s,[0,-.391,0],1.032,.041,void 0,22),Un(f,16,1.02,.02,(g,_)=>{st(g,s,[0,.038,0],.045,1.2),_%2===0&&wi(g,_%4?ze:s,[[0,.154,-.011],[0,.5,-.109],[0,.74,-.302],[0,.986,-.829]],.022,6,5),(e===1||e===3||e===5)&&_%4===0&&ut(g,s,[0,.595,-.193],[0,1.201,.163],.133,.007,6)}),o.push(d)}return(e===2||e>=4)&&(hn(a,[0,-1.694,1.474],e===2?.5:.568,[.052,0,0],s,!0),st(a,r,[0,-1.694,1.616],.163,1.5)),{body:a,shoulders:o}}var _x=et(0,1,0);function Xd(i,e){let t=gt(),n=Hd[i],{body:s,shoulders:r}=gx(t,i,n),a=Gd(s,i,n),o=Wd(s,i,n),l=[-1,1].map(g=>zd(t,g,i,n)),c=i===2||i===5,h=l.map((g,_)=>_===1||c?Vd(t,i,n):null);Fs(t,e);let u=et(),d=et();function f(g){let{time:_,phase:m,gesture:p,lane:S,side:y,hit:b,defeat:R,intro:A,redline:P,reduced:T}=g,x=1-St(m,.09,.93),v=Nc(m,-2.23,-.65,-.04),w=St(m,p===4?-.605:-.51,0),L=w*x,D=T?.2:1,N=Math.sin(_*1.95+i*.931)*D,B=c&&y<0,k=B?-1:1,q=b*(T?.47:1),V=R*2.85+A*2.059,ae=i===3||i===1||i>=4?.322:0;s.position.set(.415+.061*N+.298*k*v-.448*L,3.757+.092*N+.286*v-.505*L-.217*q-V-ae,-.615+.044*N-.28*v+.741*L-.323*q),s.rotation.set(.044+.154*L-.098*v-.166*q+.36*R,-.226+.193*k*v-.39*L+.051*N,.072+.112*v*k-.1*L-.17*q),a.rotation.set(.08+N*.039+.077*L-.242*q-.087*v+R*.63,-.14-.045*N-.17*k*v+.26*L,.021-.076*v*k+.14*q),i===5?(o.rotation.z=.076*Math.sin(2*_)*D,o.userData.wheels.forEach((re,ie)=>{re.rotation.z=(ie?1:-1)*(_*(.215+P*.11)*D+L*.35)})):o.rotation.z=_*(.081+P*.04)*D,o.rotation.y=.052*Math.cos(_)*D,s.updateMatrixWorld(!0),d.set(0,-.161,1.22).applyMatrix4(a.matrixWorld);for(let re=0;re<2;re++){let ie=re===1?1:-1,pe=l[re],Te=h[re],Be=re===(B?0:1),De=r[re].getWorldPosition(et()),$=un(S,.649),se,ve;if(Te){let ne=Be?v:0,he=Be?w:0,I=et(ie*(3.694+.102*N)+.43,4.104+.25*N+.088*ie,1.882+.13*N).clone();if(I.x+=ie*.103*ne,I.y+=ne*(i===3?1.686:1.497),I.z-=ne*.976,p===2&&Be){let te=St(m,-.47,.44),de=S===0?4.819:S===2?3.04:4.24,le=Si(.978,-2.2,te),me=et(Math.sin(le)*de,.6+Math.cos(te*Wt)*.319,Math.cos(le)*de);I.lerp(me,St(m,-.738,-.306)*x)}else Be&&($.x+=.119,$.y+=i===3?.275:0,I.lerp($,he*x),I.y+=Math.sin(nt*he)*1.479*x+Math.sin((1-x)*nt)*.853*he,I.z+=Math.sin(nt*he)*.694*x);I.y-=V*.91,I.z+=q*.273;let Y=I.clone().sub(De).normalize(),ee=et(ie*.268,.912,-.316).normalize().lerp(Y,Be?p===2?Nc(m,-.893,-.29,.913):St(m,-.654,-.03)*x:0).normalize();Be&&p===2&&m>-.3&&m<.7&&ee.lerp(Y,1-St(m,.28,.7)).normalize(),Te.position.copy(I),Te.quaternion.setFromUnitVectors(_x,ee),Te.rotateY(-ie*.31-.298*ne+L*.204),se=I.clone().addScaledVector(ee,i===2?-1.95:-2.184),pe.clutch.visible=!0,pe.open.visible=!1,pe.clutch.position.copy(se),pe.clutch.quaternion.copy(Te.quaternion),pe.clutch.rotateY(ie*.215),Be&&u.copy(I)}else{let ne=1-.262*v-.258*L;se=et(-4.336-.339*(1-ne),.137+.085*N+1.61*(1-ne),.139-1.69*(1-ne)),se.x-=.342*q,se.y-=V,pe.clutch.visible=!1,pe.open.visible=!0,pe.open.position.copy(se),pe.open.rotation.set(-.073+.13*v,-.234+.15*N,.034+.084*N)}let X=et(ie*4.969+.447,2.025+v*.104-V,.352+1.349*L);ve=Gr(De,se,X,pe.len,pe.len),Ti(pe.upper,De,ve,pe.len),Ti(pe.lower,ve,se,pe.len),r[re].rotation.z=ie*(.034*N+.17*L+(Be?.132*v:0)),r[re].rotation.x=.093*N+.18*L}e.uniforms.bruise.value=b*.46}return{root:t,pose:f,impact:u,eye:d}}function xx(){let i=Rd(),{vars:e}=i,t=new cr,n=Dd(i.floor),s=kd(i.hero);t.add(n.root,s.root);let r,a=-1;function o(h){a!==h&&(r&&Oc(r.root),a=h,r=Xd(h,i.foe),t.add(r.root))}function l(h){o(h.judge),r.pose(h),s.pose(h),n.animate(h.time);let u=un(h.heroLane);e.time.value=h.time,e.contact.value.set(u.x,u.z,-4.33,.14),e.lane.value.set(h.heroLane,h.target,h.show,h.type===2?h.show:0),e.beat.value=h.beat*(h.reduced?.2:1),e.flare.value=Math.max(h.slam,h.fire*.5,h.flash*.64,h.tension*.5)*(h.reduced?.25:1),e.flash.value=h.flash>0||h.tension>0?1:0,e.redline.value=h.redline,e.spark.value.copy(s.tip),e.cueColor.value.set(...new lt(h.cueColor).convertLinearToSRGB().toArray())}function c(){Oc(t),i.dispose()}return{stage:t,pose:l,floor:n,player:s,select:o,release:c,get opponent(){return r}}}function $d(i,e,t){let n=new Zo({antialias:!0,alpha:!0,powerPreference:"high-performance",context:t,canvas:i}),s=xx(),r=e.cam;function a(c){return s.pose(c),n.render(s.stage,r),{eyes:s.opponent.eye,hammer:s.opponent.impact,fork:s.player.tip,bells:s.player.bells.map(h=>h.getWorldPosition(et()))}}function o(c,h,u){n.setSize(Math.round(c*u),Math.round(h*u),!1)}function l(){s.release(),n.dispose()}return{draw:a,resize:o,destroy:l,ready:async c=>{s.select(c),n.compile(s.stage,r)}}}var vx=[-1.88,-1.46,-1.13,-.82,-.53,-.435,-.372,-.311,-.254,-.188,-.125,-.045,.132,.235,.34,.45,.57,.71,.84],yx=[-1.29,-.77,-.55,-.428,-.343,-.26,-.175,-.09,0,.074,.151,.234,.318,.399,.48,.568,.666,.773];function qd(i,e){let t=0;for(let n=1;n<i.length;n++)Math.abs(i[n]-e)<Math.abs(i[t]-e)&&(t=n);return t}function Yd(i){if(i.defeat>.07)return"end"+Math.round(i.defeat*6);if(i.hit>.285&&i.phase<-.93)return"hit"+Math.min(2,Math.floor(i.hit*3));if(i.phase<-2||i.phase>.83)return"idle"+Math.round((Math.sin(i.time*1.92)+1)*1.5);if(i.gesture===2&&i.phase>-1.4){let n=qd(yx,i.phase);return"sweep"+(n===0?1:i.lane)+"-"+n}let e=qd(vx,i.phase);return((i.judge===2||i.judge===5)&&i.gesture===3?"twin":"hammer")+(e<5?1:i.lane)+"-"+e}function Zd(i){return i.down>.1?"down"+Math.max(1,Math.round(i.down*4)):i.hurt>.16?"hurt"+Math.min(3,Math.floor(i.hurt*4)):i.fire>.08?"fire"+Math.min(4,Math.floor(i.fire*5)):i.guard>.13?"guard"+Math.min(3,Math.floor(i.guard*4)):i.step>.08?"step"+Math.min(3,Math.floor(i.step*4)):"wait"+Math.floor(i.time%2.04/2.04*12)}async function Hc(i){let e=new Image;return e.src=i,await e.decode(),e}async function Jd(i){let e="../art/frames/"+i,[t,n]=await Promise.all([Hc(e+".webp"),fetch(e+".json").then(a=>a.json())]),s=Math.max(...Object.values(n).map(a=>a[9]||0)),r=await Promise.all(Array.from({length:s},(a,o)=>Hc(e+"-"+(o+1)+".webp")));return{img:t,map:n,pages:[t,...r]}}function Kd(i,e){let t=i.getContext("2d",{alpha:!0}),n,s,r,a=1,o,l,c,h=[0,1,2,3].map(p=>Hc("../art/bell"+p+".webp")),u=Promise.all([Jd("stage"),...h]),d;async function f(p){let S=Symbol();d=S;let[y,b]=await Promise.all([u,Jd(p)]);d===S&&(o=y[0],c=y.slice(1),l=b)}function g(p,S,y){n=p,s=S,a=y,i.width=Math.round(n*y),i.height=Math.round(s*y),t.setTransform(a,0,0,a,0,0),r=[];for(let b=0;b<3;b++){let R=new Path2D;for(let A of[1,-1]){let P=Wr(b)+A*.59;for(let T=0;T<=128;T++){let x=A*T*Wt/128,[v,w]=e.project(et(P*Math.sin(x),0,P*Math.cos(x)));T===0&&A===1?R.moveTo(v,w):R.lineTo(v,w)}}R.closePath(),r.push(R)}}let _=(p,S)=>{let[y,b,R,A,P,T,x]=S,v=e.frame,w=v.w/x;t.drawImage(p,y,b,R,A,v.x+P*w,v.y+T*w,R*w,A*w)};function m(p){let S=un(p.heroLane),[y,b]=e.project(S),[R,A]=e.project(un(1)),P=e.frame.h/800,T=1+.056*(p.heroLane-1),x=o.map[Zd(p)],v=l.map[Yd(p)]||l.map.idle1;t.clearRect(0,0,n,s),_(o.img,o.map.floor);let w=e.frame.y+e.frame.h;if(w<s){t.save();let D=w-e.frame.h*.116,N=t.createLinearGradient(0,D,0,w);N.addColorStop(0,"#0000"),N.addColorStop(.96,"#000"),t.globalCompositeOperation="destination-out",t.fillStyle=N,t.fillRect(0,D,n,s-D),t.restore()}t.save(),t.globalCompositeOperation="lighter";for(let D=0;D<3;D++){let N=r[D],B=p.target===D,k=p.type===2&&!B;D===Math.round(p.heroLane)&&(t.fillStyle="#135e673f",t.fill(N),t.strokeStyle="#26a99e73",t.lineWidth=1.8*P,t.stroke(N)),(B||k)&&p.show>.001&&(t.fillStyle=t.strokeStyle=k?"#ff2211":p.cueColor,t.globalAlpha=(.207+p.beat*.086)*p.show,t.fill(N),t.lineWidth=4*P,t.globalAlpha=p.show*.653,t.stroke(N),t.globalAlpha=1)}t.restore(),t.beginPath(),t.ellipse(y,b,53*P*T,23*P*T,0,0,Wt),t.fillStyle="rgba(0,0,0,.56)",t.fill(),t.strokeStyle="#67fff3",t.lineWidth=P*2,t.stroke(),t.save(),t.globalAlpha=1-p.intro*.9,_(l.pages[v[9]||0],v),t.restore(),t.save(),t.translate(y,b),t.scale(T,T),t.translate(-R,-A),_(o.img,x),t.restore();let L=[];for(let D=0;D<4;D++){let N=2.007+.79*D+.049*Math.sin(p.time*2),B=p.peal[D],k=et(Math.sin(N)*.882,.59+.12*Math.sin(p.time*2.74+D)+.24*B+.35*p.guard,Math.cos(N)*.782-.355);if(k.applyAxisAngle(et(0,1,0),Math.PI-.54).add(S),L.push(k),!p.levels[D])continue;let[q,V]=e.project(k),ae=P*T*(44+B*16);t.save(),t.translate(q,V),t.rotate(.193*Math.sin(2.59*p.time+D)+B*.43),t.drawImage(c[D],-ae/2,-ae/2,ae,ae),t.restore()}return{fork:et(...x[7]).add(S).sub(un(1)),eyes:et(...v[7]),hammer:et(...v[8]),bells:L}}return{draw:m,resize:g,ready:f,destroy(){o=null,l=null,c=null,d=null}}}var Gc=["#ffc269","#ffbe4e","#58f4df","#8beaff","#efafff","#fff1a4"],Ei=["#ffc364","#68f3e2","#ff9872","#dfacff"],bx=[0,0,0,0];function jd(){let i=-1,e=1,t=1,n=-800,s=-1,r=-1e4,a=-1e4,o=-1e4,l=-1e4,c=0,h=0,u=bx.map(()=>-1e4),d=0;function f(_){i=_.at,e=t=_.lane,n=r=a=o=l=-1e4,s=_.serial,d=_.chime_serial,u.fill(-1e4)}function g(_,m,p,S=0){(_.at<i||i<0)&&f(_),i=_.at;let y=_.at+S,b=_.period;if(t!==_.lane&&(e=Si(e,t,St(y-n,0,161)),t=_.lane,n=y),h+=Math.min(.055,m/1e3),s!==_.serial){let De=_.signal;(De===je.RIPOSTE||De===je.TAP||De===je.NOTE)&&(r=_.signal_at,c=De===je.RIPOSTE?1:.57),De===je.HURT&&(a=_.signal_at),[je.PERFECT,je.CATCH,je.PAIR,je.WARD].includes(De)&&(o=_.signal_at),[je.DODGE,je.PERFECT,je.CATCH,je.PAIR,je.HURT,je.WARD].includes(De)&&(l=_.signal_at),_.signal_at===_.peal_at&&u.fill(_.signal_at),s=_.serial}if(d!==_.chime_serial){for(let De=0;De<4;De++)_.chime&1<<De&&(u[De]=_.chime_at);d=_.chime_serial}let R=_.phase===vt.SONG||_.judge===4&&_.phase===vt.WON,A=_.charging>0,P=_.cue%10,T=Math.floor(_.cue/10),x=Math.floor(_.last_cue/10),v=(y-_.last_due)/b,w=(y-_.next)/b,L=x===3?.46:.84,D=v<L&&w<-.48,N=R?-3.8:D?v*(.87/L):w,B=D?x:T,k=bn(y-r-92,506)*c+bn(y-o-54,328)*.23,q=R?0:qt(k+bn(y-_.chime_at-141,221)*.178),V=A?St(y-_.caught_at,0,72):bn(y-o,392),ae=bn(y-l,261)*.82+bn(y-a,349)*.71+bn(y-r-91,373)*c,re=A?qt((y-_.caught_at)/Math.max(1,_.goal-_.caught_at)):0,ie=Si(e,t,St(y-n,0,p?65:165)),pe=Math.sin(Mx*qt((y-n)/166)),Te=_.phase===vt.CALL||_.phase===vt.WON,Be=St(S,49,1120);return{time:h+1.3,at:y,reduced:p,judge:_.judge,song:R,night:!!_.night,intro:p||R?0:1-St(y,0,627),defeat:R?.67:Te?Be:0,down:_.phase===vt.LOST?Be:0,shiver:p?0:ae,phase:N,gesture:B,side:B===3?-1:1,lane:D?_.last_cue%10:P,heroLane:ie,step:p?0:pe,guard:V,hit:q,hurt:bn(y-a,530),fire:bn(y-r,526)*c,tension:re,peal:u.map(De=>bn(y-De,690)),levels:_.levels,beat:Math.pow(1-y/b%1,4),flash:bn(y-o,397),slam:bn(y-l,327),target:P,type:T,charge:A,ahead:_.next-y,cueColor:Gc[T],show:A||Te||_.phase===vt.LOST?0:St(w,-3.05,-1.97),redline:qt(1-2*_.armor/_.max_armor),silent:_.phase>3}}return{frame:g,reset:f}}var Mx=Math.PI;var Qd=["#f85820","#ff9022","#ffc878","#f9360d"],Wc=new Map;function Sx(i){if(!Wc.has(i)){let e=document.createElement("canvas");e.width=e.height=144;let t=e.getContext("2d"),n=t.createRadialGradient(72,72,0,72,72,72);for(let[s,r]of[[0,"ff"],[.19,"98"],[.54,"32"],[1,"00"]])n.addColorStop(s,i+r);t.fillStyle=n,t.fillRect(0,0,144,144),Wc.set(i,e)}return Wc.get(i)}function Lt(i,e,t,n,s,r=1,a=1){r<=.001||n<.55||(i.globalAlpha=qt(r),i.drawImage(Sx(s),e-n,t-n*a,2*n,2*n*a),i.globalAlpha=1)}function Xc(i,e){i.beginPath();for(let[t,n]of e)i.lineTo(t,n)}function Ki(i,e,t,n,s,r,a=1,o=1){i.beginPath(),i.ellipse(e,t,Math.max(0,n),Math.max(0,s),0,0,Wt),i.globalAlpha=qt(o),i.strokeStyle=r,i.lineWidth=Math.max(.5,a),i.stroke(),i.globalAlpha=1}function ji(i,e,t,n,s,r,a,o=1){let l=Math.cos(n),c=Math.sin(n);Xc(i,[[e+l*s,t+c*s],[e-c*r,t+l*r],[e-l*s*.42,t-c*s*.42],[e+c*r,t-l*r]]),i.globalAlpha=qt(o),i.fillStyle=a,i.fill(),i.globalAlpha=1}function ef(i,e){let t=i.getContext("2d",{alpha:!0}),n=e.project,s,r,a,o,l=[],c=[],h=[],u=[],d=[],f=[],g=!1,_=0,m=0,p=-1,S=!1,y=0;function b(x,v,w,L){g=L,s=x,r=v,a=e.frame.h/800,i.width=Math.round(x*w),i.height=Math.round(v*w),t.setTransform(w,0,0,w,0,0),o=t.createRadialGradient(s*.49,r*.477,Math.min(s,r)*.195,s*.499,r*.503,Math.hypot(s,r)*.586),o.addColorStop(0,"#00121400"),o.addColorStop(.45,"#06131c25"),o.addColorStop(.735,"#00111459"),o.addColorStop(1,"#03080cf3"),l=Array.from({length:g?45:143},()=>({x:Math.random(),y:Math.random(),vx:7+Math.random()*32,vy:19+Math.random()*52,a:Math.random()*Wt,k:Math.random(),size:.56+Math.random()**2*1.56})),R()}function R(){d=[],h=[],u=[],c=[],f=[],S=!1,p=-1,y=0}function A(x,v,w,L,D=-1.33,N=1){for(let B=0;B<L*(g?.45:1);B++){let k=D+(Math.random()-.5)*4.57,q=N*a*(94+Math.random()**1.4*608);c.push({x,y:v,speed:q,vx:Math.cos(k)*q,vy:Math.sin(k)*q,life:.241+Math.random()*.657,age:0,size:a*(.593+Math.random()*1.81),color:B%4?w:"#fff3b7"})}c.length>200&&c.splice(0,c.length-200)}function P(x,v,w){if(x<0||x>1370)return;let L=s*(v?.83:.17),D=r*(.24+.045*(w%3)),N=Math.min(s*.117,r*.16),B=(x-220)/1100,k=Ei[w%4];if(B<0){let V=-B*N*7;ji(t,L,D+V,-nt/2,N*.096,1.2*a,k,.86),Lt(t,L,D+V,N*.091,"#ffd089",.65,2);return}let q=g?19:33;Lt(t,L,D,N*.91,k,Math.max(0,.56-2.3*B));for(let V=0;V<q;V++){let ae=Wt*V/q+w*1.25,re=N*(.71+.19*Math.sin(V*3.64)),ie=Math.cos(ae)*re,pe=Math.sin(ae)*re,Te=1-Math.exp(-4*B),Be=L+Te*ie,De=D+Te*pe+N*B*B*.68,$=1-St(B,.22,.79+.21*Math.cos(V)),se=Math.atan2(pe*(1-Te)+N*.34*B,ie*(1-Te));ji(t,Be,De,se,N*(.02+.12*(1-Te)),a*(g?1.4:1.05),V%3?k:"#fff3b0",$),g||Lt(t,Be,De,N*.072,k,$*.65)}}function T(x,v,w,L){let D=Math.min(.055,L*.001),N=x.time,[B,k]=n(un(x.heroLane)),[q,V]=n(v.hammer),[ae,re]=n(v.eyes),[ie,pe]=n(v.fork),[Te,Be]=n(et(.422,.112,.996)),De=x.cueColor;(!S||x.at<p)&&(R(),_=w.serial,m=w.chime_serial,S=!0),p=x.at,t.clearRect(0,0,s,r),t.fillStyle=o,t.fillRect(0,0,s,r),t.globalCompositeOperation="lighter";let $=x.reduced?.43:1;w.festival&&!x.reduced&&(w.peals&&P(x.at-w.peal_at,w.peals%2,w.peals+w.festival),w.phase===4&&(P(x.at-w.at,0,w.festival),P(x.at-w.at-185,1,w.festival+1)));let se=(X,ne,he,Pe,I,Y,Q=0,ee=0)=>{h.push({x:X,y:ne,tx:he,ty:Pe,color:I,amp:Y,arc:Q,age:-ee,duration:Y>1?.27:.34})};Lt(t,Te,Be-18*a,216*a,"#ff3710",.21+x.beat*.042,.53),Lt(t,Te,Be-43*a,88*a,"#fa2f0a",.24,1.82);let ve=["#ff3708","#ff770b","#5bffed","#e18cff","#ff370d","#97ecff"][x.judge];if(Lt(t,ae,re,68*a,ve,.44+x.beat*.19,.48),Lt(t,ae,re,89*a,ve,.29,.067),!x.song){let X=St(x.phase,-1.9,-.5)*(1-St(x.phase,-.1,.36));if(Lt(t,q,V,124*a,De,X*.318*$),Lt(t,q,V,188*a,De,X*.21*$,.057),x.phase>-.56&&x.phase<.18&&!x.reduced?((y>x.phase||!u.length)&&(u=[]),u.push([q,V]),u.length>7&&u.shift()):u=[],u.length>1){for(let ne=0;ne<3;ne++)Xc(t,u),t.lineWidth=(56-ne*24)*a,t.lineJoin="round",t.strokeStyle=x.gesture===2?"#ff3012":De,t.globalAlpha=.066+ne*.048,t.stroke();t.globalAlpha=1}}y=x.phase;for(let X of[0,1,2,3])if(w.levels[X]){let[ne,he]=n(v.bells[X]),Pe=x.peal[X];Lt(t,ne,he,(19+Pe*44)*a,Ei[X],.16+.57*Pe),Pe>.13&&Ki(t,ne,he,(42-29*Pe)*a,(42-29*Pe)*a,Ei[X],1.5*a,Pe)}if(m!==w.chime_serial){m=w.chime_serial;for(let X of[0,1,2,3])if(w.chime&1<<X){let[ne,he]=n(v.bells[X]);se(ne,he,ae+50*a,re+81*a,Ei[X],.8,(X-2)*82*a),x.reduced||A(ne,he,Ei[X],12,-1.65,.46)}w.chime_power>0&&f.push({x:ae+96*a,y:re+88*a,label:"−"+w.chime_power,color:"#a2fff0",life:0})}if(_!==w.serial){_=w.serial;let X=w.signal;if(w.signal_at===w.peal_at){for(let he=0;he<4;he++)if(w.levels[he]){let[Pe,I]=n(v.bells[he]);se(Pe,I,ae,re,Ei[he],1.28,(he-1.5)*142*a,he*.04),x.reduced||A(Pe,I,Ei[he],23,-1.76,.74)}}let ne=X===je.TAP||X===je.RIPOSTE;(ne||X===je.NOTE)&&(se(ie,pe,ae,re,X===je.TAP?"#ffbc4c":"#77ffec",ne?1.64:1.1,-81*a),x.reduced||A(ie,pe,"#b6fff4",32,-.926)),(ne||[je.CATCH,je.PERFECT,je.PAIR].includes(X))&&f.push({x:ae+(ne?104:-96)*a,y:re+57*a,label:"−"+w.signal_value,color:ne?"#92ffea":"#ffe89b",life:0}),!x.reduced&&[1,2,6,11,12].includes(X)&&A(B+28*a,k-86*a,X===je.HURT?"#ff4523":"#ffb136",X===je.PERFECT?79:45),!x.reduced&&X===je.STEP&&A(B,k,"#53e4cb",25,-1.7,.63),!x.reduced&&w.phase===4&&A(ae,re+57*a,"#ffca53",146,-nt/2,1.36)}if(x.tension>.01||x.flash>.01||x.fire>.01){let X=Math.max(x.tension,x.flash,x.fire),ne=w.charging===4?"#f2aaff":"#63ffed";if(Lt(t,ie,pe,127*a,ne,X*.74*$),Lt(t,ie,pe,57*a,"#fff8ba",X*.89*$),Ki(t,ie,pe,(22+x.tension*24)*a,(22+x.tension*24)*a,ne,2.4*a,.79*X),!x.reduced)for(let he=0;he<6;he++){let Pe=he*Wt/6+N*3,I=(24+x.tension*22)*a;ji(t,ie+Math.cos(Pe)*I,pe+Math.sin(Pe)*I,Pe,a*15*X,a*1.5,"#fff9b1",X)}}if(x.slam>.03){let[X,ne]=n(un(x.lane,.695)),he=x.slam,Pe=1-he,I=x.hurt>.01?"#ff4526":"#ffc953";Lt(t,X,ne,166*a,I,.69*he*$,.8),Lt(t,X,ne,236*a,I,.62*he*$,.107);for(let Y=0;Y<2;Y++)Ki(t,X,ne,(41+Pe*(146-Y*45))*a,(24+Pe*(55-Y*13))*a,I,he*4*a+.4,he*.82*$)}if(w.ward_end>=w.at&&w.phase===1&&(Lt(t,B,k-72*a,a*95,"#49dcd6",.16),Ki(t,B,k-72*a,65*a,92*a,"#8fffe8",2.1*a,.61),Ki(t,B,k-72*a,71*a,95*a,"#aaffed",.67*a,.41)),x.show>.01&&!x.silent){let[X,ne]=n(un(x.target,.027)),he=qt((w.next-w.at)/(w.period*1.75)),Pe=qt((w.next-w.at)/w.period),I=(66+68*he)*a,Y=x.show;Ki(t,X,ne,I,I*.43,De,2.5*a,Y*.921),Ki(t,X,ne,66*a,27*a,"#fff4b8",1.31*a,Y*.93);for(let Q=0;Q<2;Q++){let ee=Q?1:-1,te=X+ee*(I+9*a);ji(t,te,ne,ee===1?nt:0,13*a,5*a,De,Y),Lt(t,te,ne,24*a,De,.61*Y)}Lt(t,X,ne,141*a,De,Y*(.12+.22*(1-Pe)),.39)}for(let X of h){let{x:ne,y:he,tx:Pe,ty:I,amp:Y,arc:Q,color:ee,duration:te}=X;X.age+=D;let de=X.age/te;if(de<0||de>1.41)continue;let le=C=>[Si(ne,Pe,C)+Math.sin(C*nt)*Q*.64,Si(he,I,C)+Math.sin(C*nt)*Q];if(!x.reduced)for(let C=0;C<9;C++){let M=qt(de-C*.047),G=qt(de-(C+1)*.047);Xc(t,[le(M),le(G)]),t.lineWidth=a*Y*(9-C)*.91,t.strokeStyle=ee,t.globalAlpha=(.84-C*.084)*Y*.55,t.stroke()}t.globalAlpha=1;let[me,Ce]=le(qt(de)),ke=1-St(de,.93,1.41);Lt(t,me,Ce,67*a*Y,ee,ke*.69*$),Lt(t,me,Ce,21*a*Y,"#fffcce",ke*.92*$),de>=.94&&!X.struck&&!x.reduced&&(X.struck=!0,A(Pe,I,ee,21*Y,-1.04,.64*Y))}if(h=h.filter(X=>X.age<X.duration*1.42),!x.reduced){for(let X of l){let ne=1-(X.y+N*X.vy/r)%1,he=X.x*s+Math.sin(N*.71+X.a)*X.vx*a,Pe=ne*r,I=qt((Math.sin(N*2.31+X.a)*.45+.5)*Math.sin(ne*nt)*1.5),Y=Math.floor(X.k*4);ji(t,he,Pe,-1.27+Math.cos(N*1.041+X.a)*.376,a*X.size*2.68,a*X.size*.81,Qd[Y],I),X.size>1.46&&Lt(t,he,Pe,8*a,Qd[Y],I*.74)}if(!g)for(let X=0;X<28;X++){let ne=(N*(.46+X%3*.1)+X*.0761)%1,he=X*9.977,Pe=(17+ne*141)*a,I=Te+Pe*Math.cos(he),Y=Be+a*(29*Math.sin(he)-91*ne+38*ne*ne);ji(t,I,Y,-nt/2+.52*Math.cos(he),3.8*a,1.1*a,"#ffab32",Math.sin(ne*nt))}for(let X of c){X.age+=D,X.x+=D*X.vx,X.y+=D*X.vy,X.vy+=D*a*686;let ne=1-X.age/X.life;if(ne<0)continue;let he=Math.atan2(X.vy,X.vx);ji(t,X.x,X.y,he,Math.max(a*2,X.speed*.033*ne),X.size,X.color,ne),g||Lt(t,X.x,X.y,8*a,X.color,ne*.66)}}c=c.filter(X=>X.age<X.life),x.hurt>.03&&(t.globalAlpha=x.hurt*.56*$,t.strokeStyle="#ff3813",t.lineWidth=a*47,t.strokeRect(0,0,s,r),t.globalAlpha=1),t.globalCompositeOperation="source-over";for(let X of f){X.life+=D;let ne=1-St(X.life,.21,.76);t.globalAlpha=ne,t.font="700 "+Math.max(14,a*24)+'px "Barlow Condensed",sans-serif';let he=X.y-(x.reduced?12:X.life*84)*a;t.lineWidth=4*a,t.strokeStyle="#0e1716",t.strokeText(X.label,X.x,he),t.fillStyle=X.color,t.fillText(X.label,X.x,he)}f=f.filter(X=>X.life<.77),t.globalAlpha=1}return{resize:b,art:T,reset:R}}var tf=1.6;function nf(){let i=new Jt(42,tf,.1,55);i.position.set(0,8.066,14.57),i.lookAt(0,2.412,.913),i.updateMatrixWorld();let e=1,t=1,n;function s(a,o){e=a,t=o;let l=e/t<.94,c=!l&&o<480,h=l?Math.min(e*1.053,t*.723):Math.min(t*(c?.9:1),e*1.012),u=h*tf,d=l?t*.442:t*(c?.463:.489);return n={x:(e-u)*.5,y:d-h*.5,w:u,h},i.setViewOffset(u,h,-n.x,-n.y,e,t),i.updateProjectionMatrix(),n}function r(a){let o=a.clone().project(i);return[(o.x+1)*e/2,(1-o.y)*t/2]}return{cam:i,resize:s,project:r,get frame(){return n}}}function sf(i,e,t){let n=nf(),s=jd(),r=document.createElement("canvas");r.className="lens",i.append(r);let a=ef(r,n),o,l,c="",h="",u=0,d=0,f=1,g=!1,_=0,m=!1,p=0,S=0,y=0;function b(){if(u=i.clientWidth,d=i.clientHeight,!u||!d)return;f=Math.max(.6,Math.min(devicePixelRatio||1,2,Math.sqrt((c==="canvas"?124e4:h==="fine"?292e4:174e4)/(u*d)))),n.resize(u,d),l?.resize(u,d,f),a.resize(u,d,f,c==="canvas"||f<.9)}async function R(T){let x=++_;g=!1;let v=m?"canvas":e.quality;if(!l||h!==v){h=v,l?.destroy(),o?.remove(),o=document.createElement("canvas"),i.prepend(o);let w=v==="canvas"?null:o.getContext("webgl2",{antialias:!0,alpha:!0,powerPreference:"high-performance",failIfMajorPerformanceCaveat:v==="auto"});if(v==="auto"&&w){let L=w.getExtension("WEBGL_debug_renderer_info"),D=L?w.getParameter(L.UNMASKED_RENDERER_WEBGL):"";if(/swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render/i.test(D)){w.getExtension("WEBGL_lose_context")?.loseContext(),w=null;let N=document.createElement("canvas");o.replaceWith(N),o=N}}w?(c="metal",l=$d(o,n,w),o.addEventListener("webglcontextlost",L=>{L.preventDefault(),L.target===o&&(m=!0,t())})):(c="canvas",l=Kd(o,n)),i.dataset.renderer=c}return i.classList.toggle("after",!T.festival&&(!!T.night||T.judge===5)),await l.ready(T.judge),x!==_?!1:(b(),s.reset(T),a.reset(),g=!0,p=0,S=0,y=0,A(T,0),!0)}function A(T,x=0){if(!g||!u||!d)return;let v=performance.now(),w=p?Math.min(80,v-p):16;p=v;let L=e.reduced,D=s.frame(T,w,L,x),N=l.draw(D);a.art(D,N,T,w),h==="auto"&&c==="metal"&&f>.73&&S++<130&&(w>35&&y++,y>22&&(f*=.77,l.resize(u,d,f),y=0));let B=D.shiver*.007*n.frame.h;return i.style.transform=B<.15?"":"translate("+Math.sin(D.time*139)*B+"px,"+Math.cos(D.time*97)*B*.78+"px)",D}return new ResizeObserver(b).observe(i),{render:A,prepare:R,resize:b,reset(T){s.reset(T),a.reset()},get style(){return c}}}var wx=["","Hammer","Sweep","Pair","Seal","Song"],Tx=["","Perfect","Caught","Clear","Riposte","Return","Hit","Dodged","Too early","Wrong ring","Step only","Catch again","Guarded","In time","Try again","Fork jammed"],Ex=["","Parry","Dodge","Tap","Hold","Play"],Ax=["","strike","ward","pair","seal","bell"];function rf(i,e,t){let n=e.state;i.innerHTML=`
    <header class="brass-top">
      <div class="vitals">
        ${Hs("iona")}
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
        ${Xn("mute","Toggle sound","sound","speaker")}
        ${Xn("pause","Pause","pause")}
      </div>
    </header>
    <div id="escarpment"><span id="chain-score"></span><span id="bonus"></span></div>
    <div id="measure" class="measure"></div>
    <div id="harmony" hidden></div>
    <div id="result-burst"></div>
    <div id="performance" hidden></div>
    <div id="control-panel">
      <div class="lanes">${Zr.map((ie,pe)=>`<button type="button" class="lane" aria-description="Step to ${ie} ring" aria-keyshortcuts="${pe+1}" data-lane="${pe}"><span class="lane-key">${pe+1}</span><span>${ie}</span><i></i></button>`).join("")}</div>
      <div class="timing">
        <div class="cue-caption"><span class="chime-icon" hidden>${mt("bell",16)}</span><div id="maneuver" class="maneuver"></div></div>
        <div id="ring-call"></div>
        <div class="staff" aria-hidden="true">
          <div class="beat-track"><span class="sweet"></span><span class="moving m-left"></span><span class="moving m-right"></span><i class="meet"></i></div>
        </div>
        <div id="instruction"></div>
      </div>
      <button class="fork-button" data-fork aria-describedby="instruction" aria-keyshortcuts="Space J">
        <span class="fork-symbol">${mt("fork",32)}</span>
        <span><b id="parry-word">Parry</b><span id="parry-key"></span></span>
      </button>
    </div>
    <div class="countdown" hidden></div>
  `;let s=ie=>i.querySelector(ie),r=ie=>s("#"+ie),a=r("hearts"),o=r("chain-score"),l=r("bonus"),c=r("opponent-title"),h=r("armor-fill"),u=s(".beat-track"),d=r("measure"),f=r("performance"),g=r("result-burst"),_=r("ring-call"),m=r("maneuver"),p=r("instruction"),S=s(".fork-button"),y=r("parry-word"),b=r("parry-key"),R=s(".fork-symbol"),A=[...i.querySelectorAll(".lane")],P=s(".countdown"),T=r("harmony"),x=s(".chime-icon"),v=(ie,pe)=>{ie.textContent!==String(pe)&&(ie.textContent=pe)},w=0,L="",D="",N=0,B=-1e4,k="";function q(){D=document.body.dataset.input,A.forEach((ie,pe)=>{ie.querySelector(".lane-key").textContent=D==="keys"?pe+1:Fn[pe]}),s(".speaker").innerHTML=mt(t.mute?"mute":"sound"),s(".speaker").setAttribute("aria-pressed",String(t.mute))}function V(){w=n.serial,L="",g.className="",g.textContent="",N=-1,c.innerHTML=`<span class="duel-id">${n.festival?"✶ "+n.festival+"/6":(n.night?"✦ ":"")+Fn[n.judge]}</span> ${n.phase===3?"Closing song":Nn[n.judge]}`,a.innerHTML="<i></i>".repeat(n.life),a.setAttribute("aria-valuemax",n.life),h.parentElement.setAttribute("aria-valuemax",n.phase===3?8:n.max_armor),d.innerHTML=Array.from({length:8},(ie,pe)=>`<i class="note-${e.mask(pe+1)?"on":"off"}"></i>`).join(""),d.hidden=e.count()===0,T.hidden=d.hidden||n.phase===vt.SONG,T.hidden||(T.innerHTML="<span>Unison</span>"+"<i></i>".repeat(e.needed())),f.hidden=n.phase!==3,f.hidden||(f.innerHTML=Array.from({length:8},(ie,pe)=>`<i>${e.refrain(pe)%10+1}</i>`).join("")),i.hidden=!1,P.hidden=!0,q(),ae()}function ae(){let ie=n.at,pe=n.phase===vt.SONG,Te=Math.floor(n.cue/10),Be=n.cue%10,De=n.phase===vt.DUEL||pe,$=!!n.charging,se=$?n.goal:n.next,ve=se-ie,X=e.window(),ne=n.lane===Be,he=Math.abs(ve)<=X,Pe=n.strain>=2&&Te!==2,I=$?n.charging:Te,Y=Pe?"#fb6e47":$&&I!==4?"#79fff0":Gc[I],Q=$?n.period*(I===4?2:1):2*n.period,ee=Math.max(0,Math.min(1,ve/Q)),te=e.forecast(1)%100,de=Math.max(0,1-ie%n.period/225),le=(n.beat-4)%8;i.classList.toggle("end",!De),v(o,String(n.score+(n.festival&&n.phase!==4?n.run_score:0)).padStart(6,"0"));let me=n.unison===e.needed()&&n.phase===1,Ce=n.lead&&n.answer_beat>0&&n.answer_beat>=n.beat&&n.phase===1;if(v(l,me?"Peal ready":Ce?rn[n.lead-1].name+" answers":n.ward_end>=ie?"Guard ready":n.lift_end>=ie?"Lift active":n.edge_end>=ie?"Fang active":n.step_end>=ie?"Heel active":n.focus?"Next catch +"+n.focus:""),!T.hidden){for(let ue=1;ue<T.children.length;ue++)T.children[ue].classList.toggle("lit",n.unison>=ue);T.classList.toggle("full",me)}x.hidden=!e.accent(se),v(r("combo"),n.streak>1?n.streak+"×":"");for(let ue=0;ue<n.life;ue++)a.children[ue].classList.toggle("dead",ue>=n.health);if(a.setAttribute("aria-valuenow",n.health),h.style.transform="scaleX("+(pe?n.passage/8:n.armor/n.max_armor)+")",h.parentElement.setAttribute("aria-valuenow",pe?n.passage:n.armor),!d.hidden)for(let ue=0;ue<8;ue++)d.children[ue].classList.toggle("sounding",ue===le),d.children[ue].classList.toggle("answering",!!Ce&&ue===(n.answer_beat-4)%8);if(pe)for(let ue=0;ue<8;ue++)f.children[ue].className=ue<n.passage?"done":ue===n.passage?"playing":"";for(let ue=0;ue<3;ue++){let Ie=A[ue];Ie.classList.toggle("here",n.lane===ue),Ie.classList.toggle("aim",ue===Be&&!$&&!Pe),Ie.classList.toggle("scorch",!$&&(Te===2?Be!==ue:Pe&&Be===ue)),Ie.setAttribute("aria-pressed",String(n.lane===ue))}if(w!==n.serial){B=ie,w=n.serial;let ue=n.signal_at===n.peal_at?"Unison!":Tx[n.signal];g.className="",g.textContent=ue,g.style.color=[6,8,9,10,15].includes(n.signal)?"#ff8b5f":[3,4,12,13].includes(n.signal)?"#92ffeb":"#ffe299",g.offsetWidth,g.className="flash"}else ie-B>730&&g.className&&(g.className="");i.style.setProperty("--tint",Y),i.style.setProperty("--k",de);let ke=ee*47;u.style.setProperty("--gap",ke+"%"),u.style.setProperty("--grace",Math.min(84,X/Q*94)+"%"),u.classList.toggle("right-now",he),S.classList.toggle("on",$),S.classList.toggle("strike",!Pe&&he&&($||ne&&Te!==2));let C=!$&&(Te===2||Pe),M=C?"No parry":D==="keys"?"Space":D==="pad"?"A":$?he?"Let go":"Keep held":Te===3?"Once":Te===4?"Two beats":Te===5?"On beat":"Tap or hold";M!==k&&(k=M,b.innerHTML=M==="Space"||M==="A"?ts(M):M,R.innerHTML=mt(C?"ward":"fork",32),S.classList.toggle("step-only",C)),N!==I&&(m.innerHTML=mt(Ax[I],17)+" "+wx[I],N=I);let G=$?he?"Release!":"Hold":Pe?"Jammed":Te===2?ne?"Safe":"Move":Ex[Te];!$&&Te===4&&(G=he?"Catch!":"Seal");let K=Zr[Be],oe=D==="keys"?"  "+(Be+1):"",j,Le;Pe?(j="Fork jammed",Le=ne?"Leave this ring to dodge the blow.":"Stay here. Let the hammer pass."):$?(j=he?"Release!":"Hold…",Le=he?"Let go for a riposte":I===4?"Hold two beats for the seal":"Release when the points meet"):ne?Te===2?(j="Safe",Le="Stay here. Let the blade pass."):(j=he?(Te===3?"Tap":Te===5?"Play":Te===4?"Catch":"Parry")+"!":K+oe,Le=Te===3?"Tap once • Then "+Zr[te%10].toLowerCase():Te===4?"Catch and hold for two beats":Te===5?"Play when the points meet":n.judge===0&&n.dodges>=2&&n.manual===0?"Catch a hammer to deal damage":D==="keys"?"Hold Space when the points meet":D==="pad"?"Hold A when the points meet":"Hold Parry when the points meet"):(j=K+oe,Le=Te===2?"Dodge to the shield • No parry":D==="pad"?"D-pad or bumpers to step":D==="keys"?"Step with 1  2  3 or arrows":"Select the marked ring"),v(_,j),v(p,Le),v(y,G);let xe=[n.next,n.charging,he,n.lane,Pe].join("/");xe!==L&&(L=xe,document.getElementById("announce").textContent=j+" · "+Le)}function re(ie){P.hidden=!ie,ie&&(P.innerHTML=`<span class="label">${n.charging?"Hold parry":"Resume"}</span><b>${ie}</b>`)}return{labels:q,begin:V,render:ae,count:re}}function af(i){return[...i.querySelectorAll("button:not(:disabled),a[href],input:not(:disabled)")].filter(e=>e.getClientRects().length)}function Cx(i,e,t,n){let s=l=>{let c=l.getBoundingClientRect();return{x:c.x+c.width/2,y:c.y+c.height/2}},r=s(e),a,o=1/0;for(let l of i){if(l===e)continue;let c=s(l),h=c.x-r.x,u=c.y-r.y,d=t*h+n*u,f=Math.abs(h*n-u*t);if(d<3)continue;let g=d+f*2.33+f**2/(d+18);g<o&&(a=l,o=g)}return a}function of(i){let e=matchMedia("(pointer:coarse)").matches?"touch":"keys",t=null,n=null,s=[],r=0,a="",o=-100,l=[];document.body.dataset.input=e;let c=T=>{e!==T&&(e=T,document.body.dataset.input=T,i.labels())},h=T=>{t||(t=T,i.input(3))},u=T=>{t===T&&(t=null,i.live()&&i.input(4))};function d(T,x,v=0){let w=af(i.root());if(!w.length)return;let L=document.activeElement,D=w.indexOf(L);if(D<0&&(D=0),!v&&T&&L?.dataset.adjust){i.adjust(L.dataset.adjust,T);return}let B=(v?w[(D+w.length+v)%w.length]:Cx(w,w[D],T,x))||w[(D+w.length+(T||x))%w.length];B?.focus({preventScroll:!0}),B?.scrollIntoView({block:"nearest",inline:"nearest"}),i.hover()}function f(){let T=i.root(),x=document.activeElement;T.contains(x)&&x.matches("button,a,input")?x.click():(T.querySelector("[data-main],.primary:not(:disabled)")||af(T)[0])?.click()}let g=(T,x)=>i.input(Math.min(2,Math.max(0,i.lane()+(T||x)))),m={...{ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]},KeyA:[-1,0],KeyW:[0,-1],KeyD:[1,0],KeyS:[0,1]},p=["Space","Enter","KeyJ","KeyF"];window.addEventListener("keydown",T=>{if(T.metaKey||T.altKey||T.ctrlKey)return;document.body.dataset.navigation="on";let x=T.code;if(x==="Tab"){c("keys");return}let v=/^(Digit|Numpad)[123]$/.test(x),w=m[x],L=x==="Escape"||x==="KeyP",D=p.includes(x);if(!(!w&&!D&&!L&&!v&&!["KeyM","KeyR"].includes(x))&&(T.preventDefault(),c("keys"),!(T.repeat&&!w))){if(i.audio(),x==="KeyM"){i.mute();return}if(L){T.repeat||i.back();return}if(i.live()){if(T.repeat)return;x==="Enter"&&T.target.matches?.("#hud button:not([data-fork])")?T.target.click():v?i.input(+x.at(-1)-1):w?g(...w):D&&h(x);return}if(i.counting()){D&&!T.repeat&&(t=x);return}if(x==="KeyR"){i.retry();return}w?d(...w):D&&f()}}),window.addEventListener("keyup",T=>u(T.code));let S=T=>{let x=T.target.closest("button,a,[data-playfield]");if(!x||(c(T.pointerType==="touch"?"touch":"mouse"),i.audio(),!i.live()&&!i.counting()))return;let v="pt-"+T.pointerId,w=x.dataset.lane;T.button===2||x.hasAttribute("data-fork")||x.hasAttribute("data-playfield")?(T.preventDefault(),x.setPointerCapture?.(T.pointerId),i.live()?h(v):t=v):w!=null&&i.live()&&(T.preventDefault(),i.input(+w))};document.addEventListener("contextmenu",T=>{(i.live()||i.counting())&&T.preventDefault()}),document.addEventListener("pointerdown",S);for(let T of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(T,x=>u("pt-"+x.pointerId));document.addEventListener("click",T=>{if(i.live()&&T.detail===0){let v=T.target.closest("button[data-lane],button[data-fork]");if(v){i.audio(),i.input(v.hasAttribute("data-fork")?i.charging()?4:3:Number(v.dataset.lane));return}}let x=T.target.closest("button[data-action]");!x||x.disabled||(T.preventDefault(),!(i.live()&&!["pause","mute"].includes(x.dataset.action))&&(i.audio(),i.act(x.dataset.action,x)))}),window.addEventListener("blur",()=>{t=null,i.interrupt()}),document.addEventListener("visibilitychange",()=>document.hidden?i.interrupt():i.focused()),window.addEventListener("focus",()=>i.focused());function y(T){let x;try{x=navigator.getGamepads?.()}catch{return}let v=x&&Array.from(x).find(re=>re&&re.connected!==!1&&re.mapping!=="xr-standard");if(!v){n&&(t=null,i.interrupt(),s=[],n=null,a="");return}n=v;let w=Array.from(n.buttons,re=>!!re?.pressed||re?.value>.48),L=re=>!!w[re]&&!s[re],D=n.axes[0]||0,N=n.axes[1]||0,B=w[14]||D<-.55?-1:w[15]||D>.55?1:0,k=w[12]||N<-.55?-1:w[13]||N>.55?1:0,q=B||k?B+","+k:"",V=q&&(q!==a||T>r),ae=q!==a;V&&(r=T+(ae?355:145)),a=q,(V||w.some((re,ie)=>re&&!s[ie]))&&(c("pad"),i.audio()),L(9)||L(1)?i.back():L(8)?i.mute():i.live()?(ae&&q&&g(B,k),L(4)&&g(-1,0),L(5)&&g(1,0),(L(0)||L(7))&&h("pad")):i.counting()?(L(0)||L(7))&&(t="pad"):(V&&d(B,k),(L(4)||L(5))&&d(0,0,L(4)?-1:1),L(0)?f():L(2)&&i.retry()),!w[0]&&!w[7]&&t==="pad"&&u("pad"),s=w}function b(){for(let T of l)clearTimeout(T);l=[]}function R(T,x){try{e==="pad"&&n?.vibrationActuator?n.vibrationActuator.playEffect("dual-rumble",{duration:x,weakMagnitude:T,strongMagnitude:T*.63,startDelay:0})?.catch(()=>{}):e==="touch"&&navigator.vibrate?.(Math.round(x*.73))}catch{}}function A(T,x){!i.haptics()||performance.now()-o<24||(b(),o=performance.now(),R(T,x))}function P(T,x,v){if(!i.haptics()||!["touch","pad"].includes(e))return;b();let w=Math.max(0,72-(performance.now()-o)),L=v?1:T+1;for(let D=0;D<L;D++)l.push(setTimeout(()=>{i.live()&&i.haptics()&&R(v?.28:x?.6:.4,v?24:x?57:32)},w+D*(x?92:69)))}return{poll:y,buzz:A,cue:P,method:c,get mode(){return e},get holding(){return t!==null},clear(){t=null,b()}}}var lf=document.getElementById("world"),Dt=document.getElementById("screen"),nl=document.getElementById("hud"),tl=document.getElementById("toast"),nn=document.createElement("div");nn.id="popup";Dt.after(nn);nn.hidden=!0;function $c(i){console.error(i),nl.hidden=nn.hidden=!0,Dt.hidden=!1,Dt.inert=!1,Dt.innerHTML=Rh();for(let e of Dt.querySelectorAll("button"))e.onclick=()=>location.reload()}fetch("./game.wasm").then(i=>{if(!i.ok)throw Error("Missing game.wasm");return i.arrayBuffer()}).then(Qc).then(Rx).catch($c);function Rx(i){let e=i.state,t=Uh(i,matchMedia("(prefers-reduced-motion:reduce)").matches),n=t.prefs,s=new ta(n),r=rf(nl,i,n),a=sf(lf,n,()=>{(q()||V())&&Fe(),ie("Graphics interrupted. Light mode will take over on resume.")}),o="",l="",c=Math.min(e.cleared,5),h=0,u=0,d=0,f="",g="",_="",m=!1,p,S=!1,y,b=!1,R=0,A=0,P=0,T=0,x=0,v=0,w=0,L=-1,D=0,N=0,B,k=!1,q=()=>o==="live",V=()=>o==="count",ae=()=>l?nn:Dt,re=()=>e.phase===vt.DUEL||e.phase===vt.SONG;function ie(U,z=3100){clearTimeout(p),tl.textContent=U,tl.className="show",p=setTimeout(()=>tl.className="",z)}function pe(){document.body.dataset.reduced=n.reduced,i.options(n.grace,+n.follow,+n.mercy),s.update(),r.labels()}function Te(){if(b=!1,s.background&&s.silence(!1),m){s.enable();return}m=!0,s.warm(),!q()&&!V()&&s.ambient()}function Be(){n.mute=!n.mute,pe(),t.save();let U=Dt.querySelector("[data-action=mute]");U&&(U.innerHTML=mt(n.mute?"mute":"sound"),U.title=n.mute?"Enable sound":"Mute",U.setAttribute("aria-label",U.title)),l==="options"&&Ce("options","flip-mute"),ie(n.mute?"Muted":"Sound on",1300)}function De(){b=!0,(q()||V())&&Fe(),s.silence(!0),D&&M(!1),B&&ke(),o!=="title"&&(t.earn(),t.save())}let $=of({root:ae,live:q,counting:V,audio:Te,input:O,act:Ie,back:ue,mute:Be,retry:()=>{!l&&["pause","report"].includes(o)&&!e.fresh&&e.phase!==vt.SONG&&(!e.festival||e.phase===vt.LOST)&&Ie("retry")},adjust:C,hover:()=>s.play("tick",.24,1.41),labels:r.labels,lane:()=>e.lane,charging:()=>!!e.charging,haptics:()=>n.haptics,interrupt:De,focused:()=>{document.hidden||(b=!1,s.silence(!1))}});window.addEventListener("pagehide",De),window.addEventListener("storage",t.current),window.addEventListener("pageshow",()=>{t.current(),document.hidden||(b=!1)}),window.addEventListener("resize",()=>{S&&!q()&&!V()&&requestAnimationFrame(()=>a.render(e,T?1300:0))}),nn.addEventListener("input",U=>{U.target.dataset.adjust&&C(U.target.dataset.adjust,0,+U.target.value)});function se(U,z,ce=!0){let $e=z&&U.querySelector('[data-action="'+z+'"]:not(:disabled)')||U.querySelector(".primary:not(:disabled),[data-main]")||U.querySelector("button:not(:disabled)");ce&&(U.scrollTop=0),($.mode==="keys"||$.mode==="pad")&&($e?.focus({preventScroll:!0}),!ce&&$e&&$e.scrollIntoView({block:"nearest",inline:"nearest"}))}function ve(U,z,ce="",we=!1){l&&ke(!0),U!=="forge"&&(D=0),U!==o&&($.clear(),tl.className=""),_&&(s.stopVoice(),_="");let $e=we?Dt.scrollTop:0;if(o=U,document.body.dataset.page=U,Dt.hidden=!1,nl.hidden=!0,Dt.innerHTML=z,Dt.scrollTop=$e,se(Dt,ce,!we),m&&["title","court","forge","story","end","appeal"].includes(U)&&!D&&s.ambient(),U==="end")for(let ye=0;ye<4;ye++)s.bell(ye,.32,ye*.36)}function X(U){_=U,s.speak(U)}function ne(){ve("title",uh(i,t.valid||e.cleared||e.phase,t.available,n))}function he(){S=!1,i.bench(),t.save()}let Pe=()=>e.levels.findIndex((U,z)=>!U&&z<e.cleared);function I(U=!0){i.districts()===6&&(e.phase&&he(),ve("appeal",Lh(i)),U?X("bram6"):_="bram6")}function Y(U=Math.min(e.cleared,5),z){e.phase&&he(),c=U,ve("court",dh(i,U),z,o==="court")}function Q(U=Pe()>=0?Pe():h,z){o!=="forge"&&(k=o==="appeal"),e.phase===vt.WON&&e.fresh&&(c=Math.min(e.cleared,5)),e.phase&&he(),h=Math.min(Math.max(U,0),e.cleared-1,3),ve("forge",fh(i,h,!!D,k?6:c),z,o==="forge")}function ee(){k?I(!1):Y(c)}function te(U,z="campaign",ce=0){ce===0&&(g=o),u=U,d=ce,f=z,ve("story",xh(U,ce,z)),X(es[u][1][d])}function de(){f==="archive"?(g==="court"?Y(c):ne(),Ce("book","story-"+u)):u===0?fe(0):u===5?ve("end",yh()):u===6?Y(4,"appeal"):Q(u-1)}function le(){e.phase===vt.CALL?(ve("call",bh(e)),e.festival||X("collector3")):(ve("report",Mh(i)),e.phase===vt.LOST&&X("bram4"))}function me(){if(e.festival){e.festival===6&&e.phase===vt.WON?te(6):Ce("retire");return}if(e.fresh&&e.judge<=4)te(e.judge+1);else if(e.new_tuning){let U=e.seals.findIndex(z=>!z);Y(U>=0?U:e.judge,e.new_tuning===3?"appeal":void 0),Ce("tunings","fork-"+e.new_tuning)}else e.fresh&&e.judge===5?(he(),i.night(1),t.save(),Y(0),Ce("charter","oath-3")):Y(e.judge)}function Ce(U,z,ce=-1){D&&M(!1),l||(y=document.activeElement?.dataset.action);let we=l===U,$e=we&&nn.querySelector(".shade")?.scrollTop||0;l=U;let ye;U==="options"?ye=Eh(n,a.style,document.fullscreenEnabled,!!document.fullscreenElement):U==="book"?ye=vh(e):U==="retire"?ye=Dh():U==="charter"?ye=_h(i):U==="tunings"?ye=gh(i):U==="scores"?ye=mh(i,ce):U==="choir-help"?ye=ph():U==="calibrate"?ye=Ah():ye=wh(),Dt.inert=!0,nn.innerHTML=ye,nn.hidden=!1,nn.querySelector(".shade").scrollTop=$e,se(nn,z,!we)}function ke(U=!1){if(!l)return;let z=o==="forge"&&["charter","tunings","scores"].includes(l);if(l==="calibrate"&&(oe(),!U)){Ce("options","calibrate");return}nn.hidden=!0,nn.replaceChildren(),l="",Dt.inert=!1,U||(z?Q(h,y):se(Dt,y,!1))}function C(U,z,ce){let[,we,$e,ye,dt]=jr[U];n[U]=Math.max(we,Math.min($e,ce??n[U]+z*ye));let Ft=nn.querySelector("[data-adjust="+U+"]");Ft&&(Ft.value=n[U],Ft.parentElement.querySelector("output").textContent=n[U]+dt),s.update(),t.save()}function M(U){D=U?performance.now()+85:0,N=0,U?s.stopMusic():s.ambient(),o==="forge"&&Q(h,"listen")}function G(U){let z=D+N*500;if(U<z-70)return;let ce=N++%8,we=Math.max(0,(z-U)*.001),$e=i.mask(ce+1);s.play("tick",.36,ce===0?1.14:.83,we);let ye=Dt.querySelector(".instruments");for(let dt=0;dt<4;dt++)$e&1<<dt&&s.bell(dt,.47,we);for(let[dt,Ft]of Array.from(ye.children).entries())Ft.classList.toggle("ringing",!!($e&1<<dt));Dt.querySelectorAll(".slot").forEach((dt,Ft)=>dt.classList.toggle("heard",Ft===ce))}async function K(){if(!s.ctx||n.mute||!n.fx||!n.volume){ie("Turn on sound and effects first.");return}Ce("calibrate"),s.quiet();let U=await s.load("bowl");if(l==="calibrate"){if(!U){ke(),ie("Calibration needs the bell sound.");return}B={start:performance.now()+360,n:0,taps:[],last:-1}}}function oe(){B=null,s.quiet(),["forge","court","title"].includes(o)&&s.ambient()}function j(U){let z=document.getElementById("tap-dial"),ce=B.taps.length;z.style.setProperty("--progress",ce*45+"deg"),z.querySelector("b").textContent=U,z.querySelector("span").textContent=ce+" / 8"}function Le(U){let z=B,ce=z.start+z.n*625;U>=ce-100&&(s.play("bowl",.66,1,(ce-U)/1e3),z.n++,z.n===3&&j("Tap"))}function xe(){if(!B)return;let U=performance.now()-B.start,z=Math.round(U/625);if(z<2||z===B.last)return;B.last=z;let ce=B.taps;if(ce.push(U-z*625),j("Tap"),ce.length===8){ce.sort(($e,ye)=>$e-ye);let we=Math.max(-300,Math.min(300,Math.round((ce[3]+ce[4])/10)*5));n.latency=we,t.save(),ke(),ie("Audio lead set to "+we+" ms")}}function ue(){if(l){ke();return}if(q()||V()){Fe();return}o==="pause"?Ee():o==="court"?ne():o==="appeal"?Y(c,"appeal"):o==="forge"?ee():o==="story"?de():o==="end"?Ie("encore"):o==="call"?Ie("perform"):o==="report"?e.phase===vt.WON?me():e.festival?Ie("quit"):Y(e.judge):o==="title"&&Ce("options")}function Ie(U,z){if(U==="reload"){location.reload();return}if(t.stale)return;U!=="tap"&&U!=="mute"&&s.play("tick",.34,U==="back"?.72:1.26);let[ce,we,$e]=U.split("-"),ye=Number(we);switch(U){case"back":ue();return;case"mute":Be();return;case"enter":e.phase?Ee():e.cleared?Pe()>=0?Q():Y():fe(0);return;case"court":o==="forge"?ee():Y(o==="pause"||o==="report"?e.judge:void 0);return;case"duel":fe(c);return;case"appeal":I();return;case"procession":i.festival()&&Ve(!1);return;case"retire":Ce("retire");return;case"quit":Y(e.judge,"appeal");return;case"retry":e.festival?e.phase===vt.LOST&&i.festival()&&Ve(!1):fe(e.judge);return;case"pause":Fe();return;case"resume":Ee();return;case"replay":s.speak(_);return;case"prologue":e.cleared||e.phase?Ce("book","story-0"):te(0);return;case"book":Ce("book","story-"+Math.min(e.cleared,5));return;case"next-line":d<es[u][1].length-1?te(u,f,d+1):de();return;case"skip":de();return;case"reward":me();return;case"perform":i.song()&&Ve(!1);return;case"encore":Y(5),Ce("charter","oath-"+e.oath);return;case"night":i.night(+!e.night),t.save(),Y(c,"night"),s.play("bowl",.42,e.night?.68:1.28);return;case"forge":Q();return;case"inlay":{if(t.earn(),!i.inlay(h))return;t.save(),s.bell(h,.62),e.lead&&s.bell(h,.51,.28,1.5),Q(h,"inlay"),ie(e.lead?rn[h].name+" leads the choir.":"No lead bell selected.");return}case"cast":{t.earn();let dt=i.cast(h);if(!dt)return;t.save(),s.play("hammer",.68,.94),s.bell(h,.74,.145),$.buzz(.72,91),Q(h,dt===1?"court":dt===2?"voice-1":dt===5?"inlay":"cast"),Dt.querySelector(".chosen").classList.add("forged"),ie(dt===1?rn[h].name+" now strikes on beat "+e.slots[h]+".":dt===2?"New engraving · "+rn[h].voice[1]:"Tempered to level "+dt);return}case"listen":M(!D);return;case"how":case"options":case"choir-help":Ce(U);return;case"charter":Ce(U,"oath-"+e.oath);return;case"tunings":Ce(U,"fork-"+e.tuning);return;case"scores":Ce("scores");return;case"calibrate":K();return;case"tap":xe();return;case"full":Promise.resolve(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(()=>{l==="options"&&Ce("options","full")}).catch(()=>ie("Full screen is unavailable on this display."));return}switch(ce){case"replace":Ce("scores","cancel-"+ye,ye);return;case"cancel":Ce("scores","replace-"+ye);return;case"write":if(i.write_score(ye)){s.play("key",.44),Ce("scores","read-"+ye);let dt="Saved on page "+(ye+1);nn.querySelector(".kicker").textContent=dt,document.getElementById("announce").textContent=dt}break;case"read":i.read_score(ye)&&(ke(),ie("Playing the arrangement on page "+(ye+1)+"."),M(!0));break;case"story":te(ye,"archive");break;case"vote":i.vote(ye)&&Ve(!1);return;case"pick":Y(ye,U);break;case"bell":e.levels[ye]&&s.bell(ye),Q(ye,U);break;case"slot":i.arrange(h,ye)&&(s.bell(h,.64),Q(h,U));break;case"voice":i.engrave(h,ye)&&(s.bell(h,.54,0,ye?1.122:1),Q(h,U));break;case"oath":i.charter(ye)&&(s.bell(ye),Ce("charter",U));break;case"fork":i.tune(ye)&&(s.bell(ye),Ce("tunings",U));break;case"flip":Qr.includes(we)&&(n[we]=!n[we]),pe(),we==="haptics"&&n.haptics&&$.buzz(.65,82),Ce("options",U);break;case"set":we==="quality"&&(n.quality=$e),we==="grace"&&(n.grace=Number($e)),pe(),Ce("options",U);break}t.save()}function fe(U){if(!i.start(U)){Q();return}Ve(!1)}function Ee(){Ve(!0)}async function Ve(U){s.quiet(),S=!1,ve("loading",Ch()),t.save();let z=new Image;z.src="../art/"+(e.festival?"jubilee":th[e.judge])+".webp",lf.style.setProperty("--room",'url("'+z.src+'")');let ce=e.phase===vt.SONG?"vigil":hl(e.judge,e.festival);try{await Promise.all([a.prepare(e),z.decode().catch(()=>{}),Promise.race([s.prepare([...Fh,ce]),new Promise(ye=>setTimeout(ye,6200))])])}catch(ye){if(n.quality!=="canvas"){n.quality="canvas";try{await a.prepare(e)}catch{$c(ye);return}}else{$c(ye);return}}if(!t.current())return;if(S=!0,!re()){a.render(e,1400),le();return}Dt.hidden=!0,r.begin(),$.mode==="keys"&&nl.focus({preventScroll:!0}),$.clear(),T=0,L=-1,R=0,P=e.at;let we=performance.now();x=we;let $e=U?Math.max(1.48,e.period*.003):.16;if(A=we+(s.count(e,$e)??$e*1e3),U){o="count";for(let ye=0;ye<3;ye++)s.play("tick",.62,ye===2?1.34:.94,$e*ye/3)}else o="live";document.body.dataset.page=o,(b||document.hidden)&&Fe()}function Fe(){!q()&&!V()||(s.quiet(),ve("pause",Sh(e)),t.save())}function Se(U){if(U===e.serial)return;s.react(e);let z=e.signal,ce=z===je.HURT||z===je.RIPOSTE;$.buzz(ce?.84:.41,ce?112:39)}function Je(U){let z=e.serial,ce=P+Math.max(0,U-A)*n.speed/100;if(i.tick(Math.round(ce)),Se(z),e.at<ce-100&&re()&&(P=e.at,A=U+(s.count(e)??80)),q()&&!re()&&ge(U),q()){let we=e.charging?e.goal:e.next;we!==L&&we-e.at<=e.period&&we-e.at>0&&(L=we,$.cue(e.cue%10,Math.floor(e.cue/10)===2,e.charging)),s.beat(i)}}function O(U){if(!q())return;let z=performance.now();if(Je(z),!q())return;let ce=e.serial,we=e.lane;i.input(U),e.lane!==we&&s.play("tick",.45,.93+.09*e.lane),Se(ce),re()||ge(z)}function ge(U){if(o="outro",document.body.dataset.page=o,T=U,$.clear(),s.stopMusic(),e.phase===vt.LOST)s.play("toll",.62,.55,.12);else{s.play("crash",e.judge===4&&e.phase===vt.WON?.36:.78,.89,.065);for(let z=0;z<4;z++)(z===0||e.levels[z])&&s.bell(z,.55,.25+z*.105)}t.save(),r.render()}function Me(){if(!t.earn())return;Dt.querySelectorAll("[data-metal]").forEach(z=>z.textContent=String(e.metal));let U=Dt.querySelector("[data-price]");U&&e.metal>=+U.dataset.price&&(U.disabled=!1)}function Ue(U){if(t.stale){o!=="elsewhere"&&(S=!1,ve("elsewhere",Ih()),s.quiet()),$.poll(U),requestAnimationFrame(Ue);return}if(x&&U-x>2e3&&q()&&Fe(),x=U,$.poll(U),V())if(U>=A)o="live",document.body.dataset.page=o,r.count(0),e.charging&&!$.holding&&O(4);else{let z=Math.min(3,Math.ceil((A-U)/Math.max(493,e.period)));z!==R&&(R=z,r.count(z)),a.render(e)}q()?(Je(U),r.render(),a.render(e)):o==="outro"?(a.render(e,U-T),U-T>(n.reduced?550:1430)&&le()):D&&G(U),B&&Le(U),U>w&&(Me(),w=U+1e3),U>v&&o!=="title"&&!document.hidden&&(t.save(),v=U+4750),requestAnimationFrame(Ue)}pe(),ne(),t.away&&ie("Your forge earned "+t.away+" metal while you were away.",4700),requestAnimationFrame(Ue)}
