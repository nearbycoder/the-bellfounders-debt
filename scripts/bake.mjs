// Offline rendering for the Canvas backend. No server or third-party assets.
import { chromium } from 'playwright'
import { build } from 'esbuild'
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const code=(await build({entryPoints:['scripts/baker.js'],bundle:true,format:'iife',write:false})).outputFiles[0].text
const dir=process.env.BAKE_DEST||'site/art/frames'
await mkdir(dir,{recursive:true})
const driver=await chromium.launch({args:['--enable-unsafe-swiftshader']})
try{
  const page=await driver.newPage()
  page.on('pageerror',console.error)
  page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
  await page.addScriptTag({content:code})
  const targets=process.argv.length>2?process.argv.slice(2).map(x=>x==='stage'?x:Number(x)):['stage',0,1,2,3,4,5]
  for(const id of targets){
    const poses=await page.evaluate(id=>window.sheets(id),id)
    const images=[]
    for(const [key,params] of Object.entries(poses)){
      const {png,w,coords}=await page.evaluate(([j,k,p])=>window.bake(j,k,p),[id,key,params])
      const pixels=Buffer.from(png,'base64')
      if(key.startsWith('bell')){
        await sharp(pixels).webp({quality:90}).toFile('site/art/'+key+'.webp')
        continue
      }
      const {data,info}=await sharp(pixels).trim({threshold:1}).png().toBuffer({resolveWithObject:true})
      if(info.width<=1)throw Error('Empty frame '+key)
      images.push({key,data,info,coords,w})
    }
    // Fit the cutouts into rows; small gutter prevents bilinear bleed.
    images.sort((a,b)=>b.info.height-a.info.height)
    const width=id==='stage'?2624:3960
    const map={},tiles=[]
    const target=dir+'/'+id
    let y=0,row=0,x=0,edge=0,book=0
    async function flush(){
      const filename=target+(book?'-'+book:'')+'.webp'
      const result=await sharp({create:{width:edge,height:y+row,channels:4,background:'#00000000'}})
        .composite(tiles).webp({quality:id==='stage'?86:80,effort:5}).toFile(filename)
      console.log(filename,tiles.length,'frames,',edge,'×',y+row,Math.round(result.size/1024),'KiB')
      tiles.length=0
      x=y=row=edge=0
      book++
    }
    for(const {key,data,info,coords,w} of images){
      if(x+info.width+2>width){
        if(y+row+info.height+2>3960)await flush()
        else{x=0;y+=row;row=0}
      }
      tiles.push({input:data,left:x+1,top:y+1})
      map[key]=[x+1,y+1,info.width,info.height,-info.trimOffsetLeft,-info.trimOffsetTop,w,...coords]
      if(book)map[key].push(book)
      x+=info.width+2
      edge=Math.max(edge,x)
      row=Math.max(row,info.height+2)
    }
    await flush()
    await writeFile(target+'.json',JSON.stringify(map)+'\n')
  }
}finally{await driver.close()}
