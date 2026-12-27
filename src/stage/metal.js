// Everything solid shares one shader. Surface.x is the material family and
// surface.y controls how much of the hammered alloy shows through the oxide.
// Palette values here are deliberately in display space like the paintings.
import * as T from 'three'

const color = hex => [(hex>>16)/255, ((hex>>8)&255)/255, (hex&255)/255]
export const alloy = (hex, wear=.34) => [...color(hex), 1, wear]
export const cloth = hex => [...color(hex), 0, 0]
export const light = hex => [...color(hex), 2, 0]
export const gold = alloy(0xe5a750,.25)
export const brass = alloy(0xb57438,.48)
export const edge = alloy(0xffd994,.13)
export const dark = alloy(0x302b28,.16)
export const black = cloth(0x100f14)
export const iron = alloy(0x4d5053,.56)
export const teal = alloy(0x42766b,.87)
export const green = alloy(0x224942,.78)
export const ox = alloy(0x603220,.9)
export const red = cloth(0xb9230d)
export const ember = light(0xff4818)
export const fire = light(0xff9d39)
export const coal = light(0xaa2710)
export const sun = light(0xffed9e)
export const cold = light(0x65ffe9)
export const ivory = alloy(0xc9c8a1,.4)

export function seed(n=315) {
  return () => { n = (Math.imul(1664525,n)+1013904223)>>>0; return n/4294967296 }
}

// Seamless coarse oxidation, scored lines, and tiny bright pinpricks.
function hammered() {
  const size=256, rnd=seed(1256)
  const pixels=new Uint8Array(size*size*4)
  const layer=n=>{
    const grid=Float32Array.from({length:n*n},rnd)
    return (u,v)=>{
      const x=u*n/size,y=v*n/size, i=Math.floor(x),j=Math.floor(y)
      const a=x-i,b=y-j,s=(i+1)%n,t=(j+1)%n
      return (grid[i+j*n]*(1-a)+grid[s+j*n]*a)*(1-b)+(grid[i+t*n]*(1-a)+grid[s+t*n]*a)*b
    }
  }
  const l=[4,8,16,32,64,128].map(layer)
  for(let y=0;y<size;y++) for(let x=0;x<size;x++) {
    const k=(y*size+x)*4
    pixels[k]=Math.min(255,Math.max(0,255*(.39*l[0](x,y)+.24*l[1](x,y)+.16*l[2](x,y)+.1*l[3](x,y)+.08*l[4](x,y)+.03*rnd())))
    pixels[k+1]=255*(.35*l[3](x,y)+.31*l[4](x,y)+.25*l[5](x,y)+.09*rnd())
    pixels[k+2]=rnd()*180+38
    pixels[k+3]=255
  }
  for(let j=0;j<360;j++) {
    let x=rnd()*size,y=rnd()*size, r=rnd()**3*34+1
    const a=rnd()*Math.PI,dx=Math.cos(a),dy=Math.sin(a)
    for(let p=0;p<r;p++,x+=dx,y+=dy){
      const idx=(((y|0)&255)*size+((x|0)&255))*4
      pixels[idx+2]=j%3?0:255
    }
  }
  const t=new T.DataTexture(pixels,size,size)
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipMapLinearFilter
  t.generateMipmaps=true;t.needsUpdate=true
  return t
}

const vertexShader=`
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
}`

const fragmentShader=`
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
`

export function metal() {
  const texture=hammered()
  const common={patina:texture,time:0, spark:new T.Vector3(), flare:0, flash:0, redline:0, bruise:0,
    scene:0, lane:new T.Vector4(),contact:new T.Vector4(),beat:0,cueColor:new T.Vector3(1,.65,.19)}
  const vars=Object.fromEntries(Object.entries(common).map(([k,value])=>[k,{value}]))
  const create=(scene)=>new T.ShaderMaterial({
    vertexShader,fragmentShader,uniforms:{...vars,scene:{value:scene},bruise:{value:0}},side:T.DoubleSide
  })
  const floor=create(0), foe=create(1), hero=create(2)
  return {vars,floor,foe,hero,dispose(){texture.dispose();floor.dispose();foe.dispose();hero.dispose()}}
}
