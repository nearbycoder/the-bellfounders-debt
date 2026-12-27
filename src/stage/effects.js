import { clamp, vec, ease, smooth, mix, TAU, PI } from './smith.js'
import { position } from './arena.js'
import { forgeColors } from './motion.js'
import { Signal } from '../sim.js'

const enamel=['#f85820','#ff9022','#ffc878','#f9360d']
const dots=new Map()
function brush(color){
  if(!dots.has(color)){
    const pad=document.createElement('canvas')
    pad.width=pad.height=144
    const c=pad.getContext('2d'), grad=c.createRadialGradient(72,72,0,72,72,72)
    for(const [k,a] of [[0,'ff'],[.19,'98'],[.54,'32'],[1,'00']]) grad.addColorStop(k,color+a)
    c.fillStyle=grad;c.fillRect(0,0,144,144);dots.set(color,pad)
  }
  return dots.get(color)
}
export function glow(c,x,y,r,color,opacity=1,ratio=1){
  if(opacity<=.001||r<.55)return
  c.globalAlpha=clamp(opacity)
  c.drawImage(brush(color),x-r,y-r*ratio,2*r,2*r*ratio)
  c.globalAlpha=1
}
function path(c,points){
  c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
}
function ellipse(c,x,y,r,h,stroke,width=1,alpha=1){
  c.beginPath()
  c.ellipse(x,y,Math.max(0,r),Math.max(0,h),0,0,TAU)
  c.globalAlpha=clamp(alpha)
  c.strokeStyle=stroke
  c.lineWidth=Math.max(.5,width)
  c.stroke()
  c.globalAlpha=1
}
function needle(c,x,y,angle,size,width,color,alpha=1){
  const a=Math.cos(angle),b=Math.sin(angle)
  path(c,[[x+a*size,y+b*size],[x-b*width,y+a*width],[x-a*size*.42,y-b*size*.42],[x+b*width,y-a*width]])
  c.globalAlpha=clamp(alpha);c.fillStyle=color;c.fill();c.globalAlpha=1
}

export function effects(canvas,camera){
  const c=canvas.getContext('2d',{alpha:true})
  const project=camera.project
  let W,H,z,grad,embers=[],burst=[],traces=[],stream=[],slash=[],tags=[],low=false
  let signal=0,chime=0,last=-1,loaded=false,prior=0
  function resize(w,h,dpr,budget){
    low=budget;W=w;H=h;z=camera.frame.h/800
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    c.setTransform(dpr,0,0,dpr,0,0)
    grad=c.createRadialGradient(W*.49,H*.477,Math.min(W,H)*.195,W*.499,H*.503,Math.hypot(W,H)*.586)
    grad.addColorStop(0,'#00121400');grad.addColorStop(.45,'#06131c25');grad.addColorStop(.735,'#00111459');grad.addColorStop(1,'#03080cf3')
    embers=Array.from({length:low?45:143},()=>({
      x:Math.random(),y:Math.random(),vx:7+Math.random()*32,vy:19+Math.random()*52,
      a:Math.random()*TAU,k:Math.random(),size:.56+Math.random()**2*1.56
    }))
    reset()
  }
  function reset(){
    slash=[];traces=[];stream=[];burst=[];tags=[];loaded=false
    last=-1;prior=0
  }
  function flying(x,y,color,n,dir=-1.33,force=1) {
    for(let i=0;i<n*(low?.45:1);i++){
      const angle=dir+(Math.random()-.5)*4.57,speed=force*z*(94+Math.random()**1.4*608)
      burst.push({x,y,speed,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
        life:.241+Math.random()*.657,age:0,size:z*(.593+Math.random()*1.81),color:i%4?color:'#fff3b7'})
    }
    if(burst.length>200)burst.splice(0,burst.length-200)
  }
  // On Free Day the crowd answers each peal from a different rooftop.
  // Evaluate each trail at the score time so a pause freezes the whole shell.
  function salute(age,side,seed){
    if(age<0||age>1370)return
    const x=W*(side?.83:.17),y=H*(.24+.045*(seed%3))
    const span=Math.min(W*.117,H*.16),t=(age-220)/1100
    const color=forgeColors[seed%4]
    if(t<0){
      const h=-t*span*7
      needle(c,x,y+h,-PI/2,span*.096,1.2*z,color,.86)
      glow(c,x,y+h,span*.091,'#ffd089',.65,2)
      return
    }
    const n=low?19:33
    glow(c,x,y,span*.91,color,Math.max(0,.56-2.3*t))
    for(let i=0;i<n;i++){
      const a=TAU*i/n+seed*1.25,r=span*(.71+.19*Math.sin(i*3.64))
      const dx=Math.cos(a)*r,dy=Math.sin(a)*r
      const distance=1-Math.exp(-4*t)
      const px=x+distance*dx,py=y+distance*dy+span*t*t*.68
      const fade=1-smooth(t,.22,.79+.21*Math.cos(i))
      const direction=Math.atan2(dy*(1-distance)+span*.34*t,dx*(1-distance))
      needle(c,px,py,direction,span*(.02+.12*(1-distance)),z*(low?1.4:1.05),i%3?color:'#fff3b0',fade)
      if(!low)glow(c,px,py,span*.072,color,fade*.65)
    }
  }
  function art(f,point,s,delta) {
    const dt=Math.min(.055,delta*.001),t=f.time
    const [x,y]=project(position(f.heroLane)),[hx,hy]=project(point.hammer),[ex,ey]=project(point.eyes)
    const [tx,ty]=project(point.fork)
    const [cx,cy]=project(vec(.422,.112,.996))
    const focus=f.cueColor
    if(!loaded||f.at<last){
      reset();signal=s.serial;chime=s.chime_serial;loaded=true
    }
    last=f.at
    c.clearRect(0,0,W,H)
    c.fillStyle=grad;c.fillRect(0,0,W,H)
    c.globalCompositeOperation='lighter'
    const mild=f.reduced?.43:1
    if(s.festival&&!f.reduced){
      if(s.peals)salute(f.at-s.peal_at,s.peals%2,s.peals+s.festival)
      if(s.phase===4){
        salute(f.at-s.at,0,s.festival)
        salute(f.at-s.at-185,1,s.festival+1)
      }
    }
    const jet=(a,b,toX,toY,color,amp,arc=0,delay=0)=>{
      traces.push({x:a,y:b,tx:toX,ty:toY,color,amp,arc,age:-delay,duration:amp>1?.27:.34})
    }
    // The hot pool and the reflected bloom under the mask.
    glow(c,cx,cy-18*z,216*z,'#ff3710',.21+f.beat*.042, .53)
    glow(c,cx,cy-43*z,88*z,'#fa2f0a',.24,1.82)
    const eyeColor=['#ff3708','#ff770b','#5bffed','#e18cff','#ff370d','#97ecff'][f.judge]
    glow(c,ex,ey,68*z,eyeColor,.44+f.beat*.19,.48)
    glow(c,ex,ey,89*z,eyeColor,.29,.067)
    if(!f.song){
      const lift=smooth(f.phase,-1.9,-.5)*(1-smooth(f.phase,-.1,.36))
      glow(c,hx,hy,124*z,focus,lift*.318*mild)
      glow(c,hx,hy,188*z,focus,lift*.21*mild,.057)
      if(f.phase>-.56&&f.phase<.18&&!f.reduced){
        if(prior>f.phase || !stream.length) stream=[]
        stream.push([hx,hy])
        if(stream.length>7)stream.shift()
      }else stream=[]
      if(stream.length>1){
        for(let j=0;j<3;j++){
          path(c,stream)
          c.lineWidth=(56-j*24)*z;c.lineJoin='round';c.strokeStyle=f.gesture===2?'#ff3012':focus
          c.globalAlpha=.066+j*.048;c.stroke()
        }
        c.globalAlpha=1
      }
    }
    prior=f.phase
    for(const i of [0,1,2,3])if(s.levels[i]){
      const [xx,yy]=project(point.bells[i]),p=f.peal[i]
      glow(c,xx,yy,(19+p*44)*z,forgeColors[i],.16+.57*p)
      if(p>.13)ellipse(c,xx,yy,(42-29*p)*z,(42-29*p)*z,forgeColors[i],1.5*z,p)
    }
    if(chime!==s.chime_serial) {
      chime=s.chime_serial
      for(const i of [0,1,2,3]) if(s.chime&(1<<i)){
        const [a,b]=project(point.bells[i])
        jet(a,b,ex+50*z,ey+81*z,forgeColors[i],.8,(i-2)*82*z)
        if(!f.reduced)flying(a,b,forgeColors[i],12,-1.65,.46)
      }
      if(s.chime_power>0)tags.push({x:ex+96*z,y:ey+88*z,label:'−'+s.chime_power,color:'#a2fff0',life:0})
    }
    if(signal!==s.serial) {
      signal=s.serial
      const k=s.signal
      if(s.signal_at===s.peal_at){
        for(let i=0;i<4;i++)if(s.levels[i]){
          const [bx,by]=project(point.bells[i])
          jet(bx,by,ex,ey,forgeColors[i],1.28,(i-1.5)*142*z,i*.04)
          if(!f.reduced)flying(bx,by,forgeColors[i],23,-1.76,.74)
        }
      }
      const hit=k===Signal.TAP||k===Signal.RIPOSTE
      if(hit||k===Signal.NOTE){
        jet(tx,ty,ex,ey,k===Signal.TAP?'#ffbc4c':'#77ffec',hit?1.64:1.1,-81*z)
        if(!f.reduced)flying(tx,ty,'#b6fff4',32,-.926)
      }
      if(hit||[Signal.CATCH,Signal.PERFECT,Signal.PAIR].includes(k)){
        tags.push({x:ex+(hit?104:-96)*z,y:ey+57*z,label:'−'+s.signal_value,color:hit?'#92ffea':'#ffe89b',life:0})
      }
      if(!f.reduced&&[1,2,6,11,12].includes(k)) flying(x+28*z,y-86*z,k===Signal.HURT?'#ff4523':'#ffb136',k===Signal.PERFECT?79:45)
      if(!f.reduced&&k===Signal.STEP)flying(x,y,'#53e4cb',25,-1.7,.63)
      if(!f.reduced&&s.phase===4)flying(ex,ey+57*z,'#ffca53',146,-PI/2,1.36)
    }
    if(f.tension>.01||f.flash>.01||f.fire>.01){
      const active=Math.max(f.tension,f.flash,f.fire)
      const tint=s.charging===4?'#f2aaff':'#63ffed'
      glow(c,tx,ty,127*z,tint,active*.74*mild)
      glow(c,tx,ty,57*z,'#fff8ba',active*.89*mild)
      ellipse(c,tx,ty,(22+f.tension*24)*z,(22+f.tension*24)*z,tint,2.4*z,.79*active)
      if(!f.reduced)for(let i=0;i<6;i++) {
        const a=i*TAU/6+t*3
        const r=(24+f.tension*22)*z
        needle(c,tx+Math.cos(a)*r,ty+Math.sin(a)*r,a,z*15*active,z*1.5,'#fff9b1',active)
      }
    }
    if(f.slam>.03){
      const [px,py]=project(position(f.lane,.695))
      const impact=f.slam
      const k=1-impact
      const color=f.hurt>.01?'#ff4526':'#ffc953'
      glow(c,px,py,166*z,color,.69*impact*mild,.8)
      glow(c,px,py,236*z,color,.62*impact*mild,.107)
      for(let n=0;n<2;n++) {
        ellipse(c,px,py,(41+k*(146-n*45))*z,(24+k*(55-n*13))*z,color,impact*4*z+.4,impact*.82*mild)
      }
    }
    if(s.ward_end>=s.at&&s.phase===1){
      glow(c,x,y-72*z,z*95,'#49dcd6',.16)
      ellipse(c,x,y-72*z,65*z,92*z,'#8fffe8',2.1*z,.61)
      ellipse(c,x,y-72*z,71*z,95*z,'#aaffed',.67*z,.41)
    }
    // A mark on the physical lane accompanies the fixed timing dial.
    if(f.show>.01&&!f.silent){
      const [gx,gy]=project(position(f.target,.027))
      const u=clamp((s.next-s.at)/(s.period*1.75))
      const q=clamp((s.next-s.at)/s.period)
      const rr=(66+68*u)*z
      const opacity=f.show
      ellipse(c,gx,gy,rr,rr*.43,focus,2.5*z,opacity*.921)
      ellipse(c,gx,gy,66*z,27*z,'#fff4b8',1.31*z,opacity*.93)
      for(let j=0;j<2;j++){
        const sign=j?1:-1
        const xx=gx+sign*(rr+9*z)
        needle(c,xx,gy,sign===1?PI:0,13*z,5*z,focus,opacity)
        glow(c,xx,gy,24*z,focus,.61*opacity)
      }
      glow(c,gx,gy,141*z,focus,opacity*(.12+.22*(1-q)),.39)
    }
    // Bright tapered counterstrikes travel along quadratic arcs.
    for(const shot of traces){
      const {x,y,tx,ty,amp,arc,color,duration}=shot
      shot.age+=dt
      const p=shot.age/duration
      if(p<0||p>1.41)continue
      const loc=u=>[mix(x,tx,u)+Math.sin(u*PI)*arc*.64,mix(y,ty,u)+Math.sin(u*PI)*arc]
      if(!f.reduced)for(let j=0;j<9;j++){
        const a=clamp(p-j*.047),b=clamp(p-(j+1)*.047)
        path(c,[loc(a),loc(b)]);c.lineWidth=z*amp*(9-j)*.91
        c.strokeStyle=color;c.globalAlpha=(.84-j*.084)*amp*.55;c.stroke()
      }
      c.globalAlpha=1
      const [sx,sy]=loc(clamp(p))
      const brightness=1-smooth(p,.93,1.41)
      glow(c,sx,sy,67*z*amp,color,brightness*.69*mild)
      glow(c,sx,sy,21*z*amp,'#fffcce',brightness*.92*mild)
      if(p>=.94&&!shot.struck&&!f.reduced){ shot.struck=true;flying(tx,ty,color,21*amp,-1.04,.64*amp) }
    }
    traces=traces.filter(e=>e.age<e.duration*1.42)
    if(!f.reduced){
      for(const e of embers){
        const cycle=1-((e.y+t*e.vy/H)%1)
        const sx=e.x*W+Math.sin(t*.71+e.a)*e.vx*z,sy=cycle*H
        const v=clamp((Math.sin(t*2.31+e.a)*.45+.5)*Math.sin(cycle*PI)*1.5)
        const i=Math.floor(e.k*4)
        needle(c,sx,sy,-1.27+Math.cos(t*1.041+e.a)*.376,z*e.size*2.68,z*e.size*.81,enamel[i],v)
        if(e.size>1.46)glow(c,sx,sy,8*z,enamel[i],v*.74)
      }
      if(!low) for(let j=0;j<28;j++){
        const u=(t*(.46+(j%3)*.1)+j*.0761)%1
        const a=j*9.977
        const r=(17+u*141)*z
        const px=cx+r*Math.cos(a),py=cy+z*(29*Math.sin(a)-91*u+38*u*u)
        needle(c,px,py,-PI/2+.52*Math.cos(a),3.8*z,1.1*z,'#ffab32',Math.sin(u*PI))
      }
      for(const b of burst){
        b.age+=dt
        b.x+=dt*b.vx;b.y+=dt*b.vy
        b.vy+=dt*z*686
        const alpha=1-b.age/b.life
        if(alpha<0)continue
        const angle=Math.atan2(b.vy,b.vx)
        needle(c,b.x,b.y,angle,Math.max(z*2,b.speed*.033*alpha),b.size,b.color,alpha)
        if(!low)glow(c,b.x,b.y,8*z,b.color,alpha*.66)
      }
    }
    burst=burst.filter(b=>b.age<b.life)
    if(f.hurt>.03){
      c.globalAlpha=f.hurt*.56*mild
      c.strokeStyle='#ff3813';c.lineWidth=z*47;c.strokeRect(0,0,W,H)
      c.globalAlpha=1
    }
    c.globalCompositeOperation='source-over'
    for(const tag of tags){
      tag.life+=dt
      const alpha=1-smooth(tag.life,.21,.76)
      c.globalAlpha=alpha
      c.font='700 '+Math.max(14,z*24)+'px "Barlow Condensed",sans-serif'
      const y=tag.y-(f.reduced?12:tag.life*84)*z
      c.lineWidth=4*z
      c.strokeStyle='#0e1716';c.strokeText(tag.label,tag.x,y)
      c.fillStyle=tag.color;c.fillText(tag.label,tag.x,y)
    }
    tags=tags.filter(b=>b.life<.77)
    c.globalAlpha=1
  }
  return {resize,art,reset}
}
