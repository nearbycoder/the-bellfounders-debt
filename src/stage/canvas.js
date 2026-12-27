import { founderPose, creditorPose } from './poses.js'
import { vec, TAU, clamp } from './smith.js'
import { position, radius } from './arena.js'

async function load(path) {
  const image=new Image()
  image.src=path
  await image.decode()
  return image
}
async function sheet(id){
  const path='../art/frames/'+id
  const [img,map]=await Promise.all([load(path+'.webp'),fetch(path+'.json').then(r=>r.json())])
  const extra=Math.max(...Object.values(map).map(frame=>frame[9]||0))
  const rest=await Promise.all(Array.from({length:extra},(_,i)=>load(path+'-'+(i+1)+'.webp')))
  return {img,map,pages:[img,...rest]}
}

export function canvasStage(canvas,camera){
  const ctx=canvas.getContext('2d',{alpha:true})
  let w,h,paths,scale=1
  let shared,foe,bells
  const bellSet=[0,1,2,3].map(i=>load('../art/bell'+i+'.webp'))
  const assets=Promise.all([sheet('stage'),...bellSet])
  let pending
  async function ready(judge){
    const code=Symbol()
    pending=code
    const [main,other]=await Promise.all([assets,sheet(judge)])
    if(pending!==code)return
    shared=main[0]
    bells=main.slice(1)
    foe=other
  }
  function resize(width,height,dpr){
    w=width; h=height; scale=dpr
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    ctx.setTransform(scale,0,0,scale,0,0)
    paths=[]
    for(let i=0;i<3;i++){
      const path=new Path2D()
      for(const dir of [1,-1]) {
        const rad=radius(i)+dir*.59
        for(let j=0;j<=128;j++){
          const a=dir*j*TAU/128
          const [x,y]=camera.project(vec(rad*Math.sin(a),0,rad*Math.cos(a)))
          if(j===0&&dir===1)path.moveTo(x,y)
          else path.lineTo(x,y)
        }
      }
      path.closePath()
      paths.push(path)
    }
  }
  const sprite=(image,entry)=>{
    const [sx,sy,sw,sh,x,y,base]=entry,r=camera.frame,k=r.w/base
    ctx.drawImage(image,sx,sy,sw,sh,r.x+x*k,r.y+y*k,sw*k,sh*k)
  }
  function draw(f){
    const hpos=position(f.heroLane)
    const [x,y]=camera.project(hpos)
    const [x0,y0]=camera.project(position(1))
    const k=camera.frame.h/800
    const scale=1+.056*(f.heroLane-1)
    const hero=shared.map[founderPose(f)],enemy=foe.map[creditorPose(f)]||foe.map.idle1
    ctx.clearRect(0,0,w,h)
    sprite(shared.img,shared.map.floor)
    const bottom=camera.frame.y+camera.frame.h
    // The atlas ends at the stage lip. Taper it into the smoky background
    // when extra space is visible below it on a tall phone.
    if(bottom<h){
      ctx.save()
      const y=bottom-camera.frame.h*.116
      const mist=ctx.createLinearGradient(0,y,0,bottom)
      mist.addColorStop(0,'#0000');mist.addColorStop(.96,'#000')
      ctx.globalCompositeOperation='destination-out'
      ctx.fillStyle=mist;ctx.fillRect(0,y,w,h-y)
      ctx.restore()
    }
    ctx.save()
    ctx.globalCompositeOperation='lighter'
    for(let i=0;i<3;i++){
      const path=paths[i], target=f.target===i, hazard=f.type===2&&!target
      if(i===Math.round(f.heroLane)){
        ctx.fillStyle='#135e673f';ctx.fill(path)
        ctx.strokeStyle='#26a99e73';ctx.lineWidth=1.8*k;ctx.stroke(path)
      }
      if((target||hazard)&&f.show>.001){
        ctx.fillStyle=ctx.strokeStyle=hazard?'#ff2211':f.cueColor
        ctx.globalAlpha=(.207+f.beat*.086)*f.show
        ctx.fill(path);ctx.lineWidth=4*k
        ctx.globalAlpha=f.show*.653;ctx.stroke(path)
        ctx.globalAlpha=1
      }
    }
    ctx.restore()
    ctx.beginPath();ctx.ellipse(x,y,53*k*scale,23*k*scale,0,0,TAU)
    ctx.fillStyle='rgba(0,0,0,.56)';ctx.fill();ctx.strokeStyle='#67fff3';ctx.lineWidth=k*2;ctx.stroke()
    ctx.save()
    ctx.globalAlpha=1-f.intro*.9
    sprite(foe.pages[enemy[9]||0],enemy)
    ctx.restore()
    ctx.save()
    ctx.translate(x,y)
    ctx.scale(scale,scale);ctx.translate(-x0,-y0)
    sprite(shared.img,hero)
    ctx.restore()
    const notes=[]
    for(let i=0;i<4;i++){
      const a=2.007+.79*i+.049*Math.sin(f.time*2),o=f.peal[i]
      const v=vec(Math.sin(a)*.882,.59+.12*Math.sin(f.time*2.74+i)+.24*o+.35*f.guard,Math.cos(a)*.782-.355)
      v.applyAxisAngle(vec(0,1,0),Math.PI-.54).add(hpos);notes.push(v)
      if(!f.levels[i])continue
      const [bx,by]=camera.project(v),size=k*scale*(44+o*16)
      ctx.save();ctx.translate(bx,by);ctx.rotate(.193*Math.sin(2.59*f.time+i)+o*.43)
      ctx.drawImage(bells[i],-size/2,-size/2,size,size)
      ctx.restore()
    }
    return {fork:vec(...hero[7]).add(hpos).sub(position(1)),eyes:vec(...enemy[7]),hammer:vec(...enemy[8]),bells:notes}
  }
  return {draw,resize,ready,destroy(){shared=null;foe=null;bells=null;pending=null}}
}
