import * as T from 'three'
import { vec } from './smith.js'
export const aspect=1.6
export function rigCamera() {
  const cam=new T.PerspectiveCamera(42,aspect,.1,55)
  cam.position.set(0,8.066,14.57)
  cam.lookAt(0,2.412,.913)
  cam.updateMatrixWorld()
  let w=1,h=1,frame
  function resize(width,height) {
    w=width;h=height
    const portrait=w/h<.94
    const short=!portrait&&height<480
    const stageH=portrait?Math.min(w*1.053,h*.723):Math.min(h*(short?.90:1),w*1.012)
    const stageW=stageH*aspect
    const centerY=portrait?h*.442:h*(short?.463:.489)
    frame={x:(w-stageW)*.5,y:centerY-stageH*.5,w:stageW,h:stageH}
    cam.setViewOffset(stageW,stageH,-frame.x,-frame.y,w,h)
    cam.updateProjectionMatrix()
    return frame
  }
  function project(v) {
    const p=v.clone().project(cam)
    return [(p.x+1)*w/2,(1-p.y)*h/2]
  }
  return {cam,resize,project, get frame(){return frame}}
}
