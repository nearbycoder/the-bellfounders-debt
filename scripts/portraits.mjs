// Cut the actual credited rig out of the corresponding baked pose.
import sharp from 'sharp'
import { readFile } from 'node:fs/promises'
for(let i=0;i<6;i++){
  const base=(process.env.BAKE_DEST||'site/art/frames')+'/'+i
  const poses=JSON.parse(await readFile(base+'.json','utf8'))
  const pose=poses['hammer1-2']
  const [left,top,width,height]=pose
  await sharp(base+(pose[9]?'-'+pose[9]:'')+'.webp').extract({left,top,width,height})
    .webp({quality:91}).toFile('site/art/creditor'+i+'.webp')
}
