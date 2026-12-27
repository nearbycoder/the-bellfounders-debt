// One snapshot, including the score clock. A blocked store never stops a duel.
import { ranges,toggles } from './views.js'
export const key='the-bellfounders-debt.v1'
export function preferences(saved={},reduce=false){
  const p={grace:1,follow:false,mercy:false,mute:false,speed:100,latency:0,
    pulse:true,haptics:true,reduced:reduce,quality:'auto',volume:85,music:70,fx:85,voices:100}
  if(!saved||typeof saved!=='object')return p
  for(const k of toggles)if(typeof saved[k]==='boolean')p[k]=saved[k]
  for(const [k,[,min,max,step]] of Object.entries(ranges))if(Number.isFinite(saved[k])){
    p[k]=Math.min(max,Math.max(min,Math.round(saved[k]/step)*step))
  }
  if(['auto','fine','canvas'].includes(saved.quality))p.quality=saved.quality
  if([0,1,2].includes(saved.grace))p.grace=saved.grace
  return p
}

export function journal(g,reduce,access=()=>window.localStorage,now=Date.now){
  let p=null,valid=false,storage,raw=null,stale=false
  let last=now()
  try{
    storage=access()
    raw=storage.getItem(key)
  }catch{storage=null}
  try{
    const data=JSON.parse(raw)
    if(data&&data.v===1){
      valid=g.restore(data.values)
      p=data.prefs
      if(valid&&Number.isSafeInteger(data.stamp))last=data.stamp
    }
  }catch{}
  const prefs=preferences(p,reduce)
  function earn(){
    const date=now()
    const amount=g.work(Math.max(0,Math.min(1440000,date-last)))
    last=date
    return amount
  }
  // A background tab can wake after a later tab has cast a bell or won a
  // duel. Compare the complete last record before writing, even on pagehide
  // when a queued storage event may not have reached this document yet.
  function current(){
    if(storage&&!stale){
      try{stale=storage.getItem(key)!==raw}
      catch{storage=null}
    }
    return !stale
  }
  function save(){
    if(!current()||!storage)return false
    const data=JSON.stringify({v:1,values:g.serialize(),prefs,stamp:last})
    try{
      if(raw!==data)storage.setItem(key,data)
      raw=data
      return true
    }catch{storage=null;return false}
  }
  const away=earn()
  // Merely visiting an existing game's title screen does not claim the save.
  if(raw===null)save()
  return {prefs,save,earn,away,valid,current,get stale(){return stale},get available(){return !!storage}}
}
