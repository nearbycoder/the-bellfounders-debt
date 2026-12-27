// Rigid modelling tools. A part can be assembled out of many pieces without
// paying a draw call for every rivet. Only marked joints keep their transforms.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { gold, brass, dark, edge, black } from './metal.js'

export const PI=Math.PI, TAU=PI*2
export const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const Y=vec(0,1,0)
export const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x))
export const mix=(x,y,f)=>x+(y-x)*f
export function ease(x){x=clamp(x);return x*x*(3-2*x)}
export const smooth=(x,a,b)=>ease((x-a)/(b-a))
export const pulse=(x,start,peak,end)=>smooth(x,start,peak)*(1-smooth(x,peak,end))
export const fall=(v,life)=>v>=0&&v<=life?Math.exp(-4*v/life):0
export function set(g,p,r) {
  if(p) g.position.set(...p)
  if(r) g.rotation.set(...r)
  return g
}
export function block(parent,p,r){
  const g=set(new T.Group(),p,r)
  parent?.add(g)
  return g
}
export function joint(parent,p,r){
  const g=block(parent,p,r)
  g.userData.joint=true
  return g
}
function build(g,geometry,color,p,r){
  const o=set(new T.Object3D(),p,r)
  o.userData.shape={geometry,color}
  g.add(o)
  return o
}
export function box(g,color,p,w,h,d,r,radius=0) {
  return build(g,radius ? new RoundedBoxGeometry(w,h,d,1,radius) : new T.BoxGeometry(w,h,d),color,p,r)
}
export function ball(g,color,p,scale,r,seg=12){
  const obj=build(g,new T.SphereGeometry(1,seg,Math.max(5,seg>>1)),color,p,r)
  obj.scale.set(...scale)
  return obj
}
export function drum(g,color,p,top,base,h,seg=16,r) {
  return build(g,new T.CylinderGeometry(top,base,h,seg),color,p,r)
}
export function hoop(g,color,p,radius,tube,r=[PI/2,0,0],seg=36,arc=TAU) {
  return build(g,new T.TorusGeometry(radius,tube,5,seg,arc),color,p,r)
}
export function bell(g,color,p,shape,seg=32,r,phi=0,span=TAU) {
  return build(g,new T.LatheGeometry(shape.map(([x,y])=>new T.Vector2(x,y)),seg,phi,span),color,p,r)
}
export function rod(g,color,a,b,r,top=r,n=8) {
  const u=vec(...a),v=vec(...b)
  const h=u.distanceTo(v)
  const o=drum(g,color,u.clone().lerp(v,.5).toArray(),top,r,h,n)
  o.quaternion.setFromUnitVectors(Y,v.sub(u).normalize())
  return o
}
export function pipe(g,color,points,r,segments=12,n=6) {
  return build(g,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>vec(...p))),segments,r,n,false),color)
}
export function slab(g,color,points,thickness=.05,bevel=.015,p,r) {
  const shape=new T.Shape(points.map(a=>new T.Vector2(...a)))
  const geometry=new T.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1})
  return build(g,geometry,color,p,r)
}
// Closed faceted profile through asymmetric rings [height, radius X, radius Z,
// offset Z, offset X]. Useful for masks, articulated limbs and clothing folds.
export function forge(g,color,p,levels,seg=12,r,phase=0){
  const verts=[], last=levels.length-1
  const point=(k,i)=>{
    const [y,x,z,o=0,d=0]=levels[k],a=phase+i*TAU/seg
    return [Math.sin(a)*x+d,y,Math.cos(a)*z+o]
  }
  for(let i=0;i<seg;i++){
    for(let k=0;k<last;k++){
      const a=point(k,i),b=point(k,i+1),c=point(k+1,i+1),d=point(k+1,i)
      verts.push(...a,...b,...d,...d,...b,...c)
    }
    for(let k of [0,last]){
      const v=levels[k],center=[v[4]||0,v[0],v[3]||0]
      verts.push(...center,...point(k,k?i:i+1),...point(k,k?i+1:i))
    }
  }
  const o=new T.BufferGeometry()
  o.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  o.computeVertexNormals()
  return build(g,o,color,p,r)
}
export function gem(g,color,p,size,skew=1){
  const o=build(g,new T.OctahedronGeometry(size),color,p)
  o.scale.y=skew
  return o
}
export function around(g,n,rad,y,fn,offset=0){
  for(let i=0;i<n;i++){
    const a=TAU*i/n+offset
    const o=block(g,[rad*Math.sin(a),y,rad*Math.cos(a)],[0,a,0])
    fn(o,i,a)
  }
}
export function dial(g,p,rad,r=[0,0,0],tint=gold,full=false){
  const o=block(g,p,r)
  o.scale.setScalar(rad)
  drum(o,dark,[0,0,0],1,1,.105,32,[PI/2,0,0])
  hoop(o,tint,[0,0,.06],.96,.045,[0,0,0],36)
  hoop(o,brass,[0,0,.061],.65,.016,[0,0,0],28)
  if(full) {
    hoop(o,edge,[0,0,.057],.5,.013,[0,0,0],26)
    hoop(o,tint,[0,0,.067],.18,.025,[0,0,0],18)
  }
  const N=full?48:12
  for(let i=0;i<N;i++){
    const a=TAU*i/N, tall=i%(N/12)===0
    box(o,tall?tint:brass,[.79*Math.sin(a),.79*Math.cos(a),.068],tall?.045:.018,tall?.29:.135,.035,[0,0,-a])
  }
  gem(o,tint,[0,0,.1],.145,full?1:1.28)
  return o
}
export function chain(g,a,b,sag,n,scale,color=brass){
  let prev=vec(...a)
  for(let i=0;i<n;i++){
    const t=(i+1)/n
    const cur=vec(...a).lerp(vec(...b),t)
    cur.y-=Math.sin(t*PI)*sag
    const mid=cur.clone().lerp(prev,.5)
    const src=block(g,mid.toArray())
    src.quaternion.setFromUnitVectors(Y,cur.clone().sub(prev).normalize())
    const ring=hoop(src,color,[0,0,0],scale,scale*.3,[0,i%2?.83:-.33,0],8)
    ring.scale.y=Math.max(.95,(cur.distanceTo(prev)/scale)*.73)
    prev=cur
  }
}
export function shieldBell(g,p,id,patina){
  const shell=block(g,p)
  bell(shell,patina,[0,0,0],[[.02,.34],[.19,.29],[.24,.21],[.27,-.07],[.33,-.21],[.4,-.27],[.395,-.31],[.33,-.31],[.19,.09],[0,.16]],24)
  hoop(shell,gold,[0,-.27,0],.39,.023,undefined,28)
  hoop(shell,gold,[0,.17,0],.243,.017,undefined,24)
  hoop(shell,edge,[0,-.19,0],.32,.01,undefined,22)
  hoop(shell,brass,[0,.37,0],.071,.023,[0,0,0],12)
  drum(shell,black,[0,-.15,0],.035,.035,.38,7)
  ball(shell,gold,[0,-.338,0],[.075,.087,.075],undefined,8)
  around(shell,6+id*2,.292,-.09,(o,i)=>{
    gem(o,i%2?brass:edge,[0,0,0],.033,.9+id*.52)
  })
  return shell
}

function assemble(group,mat) {
  const raw=[], sub=[]
  let count=0,indices=0
  const walk=(node,matrix)=>{
    for(const c of node.children){
      if(c.userData.joint) {
        sub.push([c,matrix])
        continue
      }
      c.updateMatrix()
      const transform=matrix.clone().multiply(c.matrix)
      if(c.userData.shape){
        const {geometry:geo,color}=c.userData.shape
        raw.push({geo,transform,color})
        count+=geo.attributes.position.count
        indices+=geo.index?.count??geo.attributes.position.count
      }
      if(c.children.length) walk(c,transform)
    }
  }
  walk(group,new T.Matrix4())
  group.clear()
  if(count){
    const coords=new Float32Array(count*3),norm=new Float32Array(count*3),tint=new Float32Array(count*3),surface=new Float32Array(count*2)
    const array=count>65535?new Uint32Array(indices):new Uint16Array(indices)
    let v=0,t=0
    for(const {geo,transform,color} of raw){
      geo.applyMatrix4(transform)
      const size=geo.attributes.position.count
      coords.set(geo.attributes.position.array,v*3)
      norm.set(geo.attributes.normal.array,v*3)
      for(let j=0;j<size;j++){
        const k=v+j
        tint[k*3]=color[0];tint[k*3+1]=color[1];tint[k*3+2]=color[2]
        surface[k*2]=color[3];surface[k*2+1]=color[4]
      }
      const flipped=transform.determinant()<0
      for(let j=0;j<(geo.index?.count??size);j+=3){
        const a=geo.index?.array[j]??j, b=geo.index?.array[j+1]??(j+1), c=geo.index?.array[j+2]??(j+2)
        array[t++]=a+v;array[t++]=(flipped?c:b)+v;array[t++]=(flipped?b:c)+v
      }
      v+=size
      geo.dispose()
    }
    const geom=new T.BufferGeometry()
    geom.setIndex(new T.BufferAttribute(array,1))
    geom.setAttribute('position',new T.BufferAttribute(coords,3))
    geom.setAttribute('normal',new T.BufferAttribute(norm,3))
    geom.setAttribute('tint',new T.BufferAttribute(tint,3))
    geom.setAttribute('surface',new T.BufferAttribute(surface,2))
    geom.setAttribute('grain',geom.attributes.position)
    const mesh=new T.Mesh(geom,mat)
    group.add(mesh)
  }
  for(const [child,matrix] of sub) {
    child.applyMatrix4(matrix)
    group.add(child)
    assemble(child,mat)
  }
}
export function finish(root,mat){ assemble(root,mat); return root }
export function dispose(root) {
  root?.traverse(o=>o.geometry?.dispose())
  root?.removeFromParent()
}

// Analytic two-bone solver, with a pole position to pick the elbow/knee side.
// Parts are modelled with the local +Y axis along the bone.
export function aim(part,a,b,length,roll=0) {
  const axis=b.clone().sub(a)
  part.position.copy(a)
  part.scale.y=axis.length()/length
  part.quaternion.setFromUnitVectors(Y,axis.normalize())
  if(roll) part.rotateY(roll)
}
export function bend(a,b,pole,upper,lower) {
  const axis=b.clone().sub(a),dist=Math.max(.001,axis.length())
  axis.divideScalar(dist)
  const out=pole.clone().sub(a)
  out.addScaledVector(axis,-out.dot(axis)).normalize()
  const proj=clamp((upper*upper-lower*lower+dist*dist)/(2*dist),0,dist)
  const offset=Math.sqrt(Math.max(0,upper*upper-proj*proj))
  return a.clone().addScaledVector(axis,proj).addScaledVector(out,offset)
}
