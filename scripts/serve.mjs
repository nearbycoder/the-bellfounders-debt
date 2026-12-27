import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { resolve,extname,sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../site', import.meta.url))
const mime={'.wasm':'application/wasm','.js':'text/javascript','.css':'text/css','.html':'text/html;charset=utf-8',
 '.woff2':'font/woff2','.mp4':'video/mp4','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml',
 '.vtt':'text/vtt','.mp3':'audio/mpeg','.json':'application/json','.txt':'text/plain',
 '.webmanifest':'application/manifest+json'}
export const base='/the-bellfounders-debt/'
export async function serve(port=0) {
  const server=createServer(async(req,res)=>{
    try{
      let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
      if(path===base.slice(0,-1)) {res.writeHead(301,{location:base});res.end();return}
      if(path.startsWith(base)) path=path.slice(base.length-1)
      let target=resolve(root,'.'+path)
      if(!target.startsWith(root+sep)&&target!==root) throw Error('Path')
      let meta=await stat(target)
      if(meta.isDirectory()) {
        if(!path.endsWith('/')){res.writeHead(301,{location:req.url.split('?')[0]+'/'});res.end();return}
        target=resolve(target,'index.html');meta=await stat(target)
      }
      const headers={'Content-Type':mime[extname(target)]||'application/octet-stream','Accept-Ranges':'bytes','Cache-Control':'no-cache'}
      const match=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range)
      const start=match?+match[1]:0, end=match?.[2]?Math.min(+match[2],meta.size-1):meta.size-1
      if(match && start>end) {res.writeHead(416,{'Content-Range':'bytes */'+meta.size});res.end();return}
      if(match) headers['Content-Range']='bytes '+start+'-'+end+'/'+meta.size
      res.writeHead(match?206:200,{...headers,'Content-Length':end-start+1})
      if(req.method==='HEAD') {res.end();return}
      createReadStream(target,{start,end}).pipe(res)
    }catch{res.writeHead(404);res.end('Not found')}
  })
  await new Promise((ok,reject)=>server.on('error',reject).listen(port,'127.0.0.1',ok))
  return {server,url:'http://127.0.0.1:'+server.address().port+base}
}

if(resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const {url}=await serve(+process.env.PORT||4177)
  console.log(url)
}
