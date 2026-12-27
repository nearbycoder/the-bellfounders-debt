import { cast } from './content.js'
const paths={
  music:'<path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="5.7" cy="17.5" rx="3.3" ry="2.7"/><ellipse cx="16.7" cy="15.5" rx="3.3" ry="2.7"/>',
  sound:'<path d="M4 9h4l5-5v16l-5-5H4zm12-1q4 4 0 8m3-11q6 7 0 14"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',
  pause:'<path stroke-width="3" d="M8 5v14M16 5v14"/>',
  play:'<path d="M7 4v16l13-8z" fill="currentColor" stroke-width=".4"/>',
  menu:'<path d="M2 7h20M2 12h13M2 17h20"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  arrow:'<path d="M2 12h19m-7-7 7 7-7 7M6 8l4 4-4 4"/>',
  left:'<path d="M21 12H3m7-7-7 7 7 7"/>',
  retry:'<path d="M5 5v6h6M5 11a8 8 0 1 1 1 6"/>',
  plus:'<path d="M4 12h16M12 4v16"/>',
  minus:'<path d="M4 12h16"/>',
  check:'<path d="m4 12 5 5L21 5"/>',
  lock:'<path d="M5 10h14v10H5zm3 0V7a4 4 0 0 1 8 0v3m-4 4v2"/>',
  link:'<path d="M10 5H4v15h15v-6M13 4h7v7m-10 3 10-10"/>',
  book:'<path d="M12 7Q8 4 2 5v14q6-1 10 1 4-2 10-1V5Q16 4 12 7v13M5 9l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',
  metal:'<path d="m3 10 10-6 8 4v6l-10 6-8-4zm0 0 8 4 10-6M11 14v6M8 7l8 4"/>',
  bell:'<path d="M5 15c3-2 1-10 7-10s4 8 7 10l2 2H3zm5 5q2 2 4 0M12 3V2M8 13h8"/>',
  fork:'<path d="M7 3v8a5 5 0 0 0 10 0V3M12 16v6M10 21h4" stroke-width="2.5"/>',
  strike:'<path d="m6 3 15 6-2 6L4 9zm5 9-4 9-2-1 4-9"/>',
  ward:'<path d="M4 6 12 2l8 4v6q-1 6-8 10-7-4-8-10zM12 7v10m-4-6h8"/>',
  pair:'<path d="m2 12 5-7 5 7-5 7zm10 0 5-7 5 7-5 7z"/>',
  seal:'<circle cx="12" cy="10" r="7"/><path d="M7 15 5 22l7-3 7 3-2-7M12 6v8M9 10h6"/>',
  gear:'<circle cx="12" cy="12" r="6.6"/><circle cx="12" cy="12" r="2.4"/><path stroke-width="3" d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  pad:'<path d="M9 6q3 1 6 0 5-1 6 6l1 5q-1 4-6-1H8q-5 5-6 1l1-5q1-7 6-6zm-1 3v5m-2.5-2.5h5M16 12h.1M18 10h.1"/>',
  right:'<path d="m9 5 7 7-7 7"/>',
  sparkle:'<path d="M12 1q1 10 10 11-9 1-10 11Q11 13 2 12 11 11 12 1Z"/>',
  home:'<path d="m2 12 10-9 10 9m-17-2v11h14V10M10 21v-7h4v7"/>'
}
export const icon=(id,size=22)=>`<svg width="${size}" height="${size}" class="i i-${id}" viewBox="0 0 24 24" aria-hidden="true" stroke-width="1.6" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="none">${paths[id]}</svg>`
export const key=txt=>`<kbd>${txt}</kbd>`
export function button(action,label,type='',attributes=''){
  return `<button type="button" class="${type}" data-action="${action}" ${attributes}>${label}</button>`
}
export const iconButton=(action,label,glyph,extra='')=>button(action,icon(glyph),'round '+extra,`title="${label}" aria-label="${label}"`)
export const primary=(action,label,glyph='arrow',extra='')=>button(action,`<span>${label}</span>${icon(glyph,21)}`,'primary '+extra)
export const link=(href,label,external=false)=>`<a href="${href}" ${external?'target="_blank" rel="noopener noreferrer"':''}>${label}${external?icon('link',14):''}</a>`
export const portrait=id=>`<span class="portrait ${id}" role="img" aria-label="${cast[id][0]}"></span>`
export const sigil=(size=56)=>`<svg class="sigil" viewBox="-38 -38 76 76" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4">
  <circle r="28"/><circle r="33" opacity=".66"/><g stroke-width="1">${Array.from({length:24},(_,i)=>`<path transform="rotate(${i*15})" d="M0 -29v${i%3?-2:-7}"/>`).join('')}</g>
  <path d="M-19 12C-8 3-15-13 0-15 15-13 8 3 19 12ZM-14 8H14M0-14v-8m-5 24v-9m10 9v-9M0 6v-9" stroke-width="2"/>
  <path fill="currentColor" d="M-4 15h8l-4 6zM0-23l3 3-3 3-3-3Z"/></svg>`
export const rule='<span class="rule" aria-hidden="true"><i></i></span>'
export const wordmark=`<span class="wordmark"><span class="the">The</span><span class="founder">Bellfounder’s</span><span class="debt">Debt</span></span>`

// Tiny hot filings crossing the still paintings. Seeded for a quiet left edge.
export function filings(count=37){
  return '<div class="filings" aria-hidden="true">'+Array.from({length:count},(_,i)=>{
    const size=1+(i*19%39)/24
    return `<i style="left:${16+(i*33.7)%84}%;top:${65+(i*9.1)%40}%;width:${size.toFixed(2)}px;--dx:${i*79%198-129}px;animation-duration:${6+i*2.7%12}s;animation-delay:-${i*27.3%19}s"></i>`
  }).join('')+'</div>'
}
