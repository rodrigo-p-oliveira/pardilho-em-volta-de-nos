import {readFileSync, writeFileSync, mkdirSync, cpSync, existsSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
if (!existsSync('dist/index.html')) throw Error('Executa npm run build primeiro.')
mkdirSync('../docs',{recursive:true})
cpSync('dist','../docs',{recursive:true})
cpSync('node_modules/leaflet/dist/images','../docs/lib/images',{recursive:true})
function edit(file,transform){
 const path='../docs/'+file
 writeFileSync(path,transform(readFileSync(path,'utf8')))
}
const html=readFileSync('dist/index.html','utf8')
for (const [,file] of html.matchAll(/href="\/(\_astro\/[^"]+\.css)"/g))
 edit(file,s=>s.replaceAll('url(/','url(../'))
edit('index.html',s=>s.replaceAll('href="/','href="./').replaceAll('src="/','src="./'))
edit('atlas.js',s=>s.replaceAll('/pardilho.json','./pardilho.json'))
edit('app.js',s=>s.replaceAll('url(/','url(./').replaceAll('src="/','src="./'))
writeFileSync('../docs/.nojekyll','')
