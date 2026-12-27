import { webGL } from './scene.js'
import { canvasStage } from './canvas.js'
import { motion } from './motion.js'
import { effects } from './effects.js'
import { rigCamera } from './camera.js'

export function createStage(host,settings,interrupted) {
  const camera=rigCamera()
  const anim=motion()
  const lens=document.createElement('canvas')
  lens.className='lens'
  host.append(lens)
  const fx=effects(lens,camera)
  let canvas,model,style='',quality='',width=0,height=0,ratio=1,loaded=false,prep=0,glLost=false
  let last=0,round=0,low=0
  function resize(){
    width=host.clientWidth;height=host.clientHeight
    if(!width||!height)return
    const pixelBudget=style==='canvas'?1240000:quality==='fine'?2920000:1740000
    ratio=Math.max(.6,Math.min(devicePixelRatio||1,2,Math.sqrt(pixelBudget/(width*height))))
    camera.resize(width,height)
    model?.resize(width,height,ratio)
    fx.resize(width,height,ratio,style==='canvas'||ratio<.9)
  }
  async function prepare(s) {
    const token=++prep
    loaded=false
    const pref=glLost?'canvas':settings.quality
    if(!model || quality!==pref){
      quality=pref
      model?.destroy()
      canvas?.remove()
      canvas=document.createElement('canvas')
      host.prepend(canvas)
      let context=pref==='canvas'?null:canvas.getContext('webgl2',{
        antialias:true,alpha:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:pref==='auto'
      })
      if(pref==='auto'&&context){
        // Some software GL drivers pass the major-caveat check despite taking
        // longer than an entire timing window to draw a frame.
        const info=context.getExtension('WEBGL_debug_renderer_info')
        const device=info?context.getParameter(info.UNMASKED_RENDERER_WEBGL):''
        if(/swiftshader|llvmpipe|softpipe|software rasterizer|microsoft basic render/i.test(device)){
          context.getExtension('WEBGL_lose_context')?.loseContext()
          context=null
          const next=document.createElement('canvas')
          canvas.replaceWith(next);canvas=next
        }
      }
      if(context) {
        style='metal'
        model=webGL(canvas,camera,context)
        canvas.addEventListener('webglcontextlost',e=>{
          e.preventDefault()
          if(e.target!==canvas)return
          glLost=true;interrupted()
        })
      }else{
        style='canvas'
        model=canvasStage(canvas,camera)
      }
      host.dataset.renderer=style
    }
    host.classList.toggle('after',!s.festival&&(!!s.night||s.judge===5))
    await model.ready(s.judge)
    if(token!==prep)return false
    resize()
    anim.reset(s)
    fx.reset()
    loaded=true;last=0;round=0;low=0
    render(s,0)
    return true
  }
  function render(s,extra=0){
    if(!loaded||!width||!height)return
    const now=performance.now()
    const dt=last?Math.min(80,now-last):16
    last=now
    const reduced=settings.reduced
    const f=anim.frame(s,dt,reduced,extra)
    const points=model.draw(f)
    fx.art(f,points,s,dt)
    // Automatic quality can reduce internal resolution without moving a cue.
    if(quality==='auto'&&style==='metal'&&ratio>.73&&round++<130){
      if(dt>35)low++
      if(low>22){
        ratio*=.77
        model.resize(width,height,ratio)
        low=0
      }
    }
    const shake=f.shiver*.007*camera.frame.h
    host.style.transform=shake<.15?'':'translate('+Math.sin(f.time*139)*shake+'px,'+Math.cos(f.time*97)*shake*.78+'px)'
    return f
  }
  const observer=new ResizeObserver(resize)
  observer.observe(host)
  return {render,prepare,resize,reset(s){anim.reset(s);fx.reset()},get style(){return style}}
}
