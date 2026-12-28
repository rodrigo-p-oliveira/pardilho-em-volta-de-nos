import {Window} from 'happy-dom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const w=new Window({url:'https://example.test'})
const d=w.document
w.SVGSVGElement.prototype.createSVGRect=()=>({})
Object.defineProperties(w.HTMLElement.prototype,{clientWidth:{get(){return 920}},clientHeight:{get(){return 520}}})
const data=JSON.parse(fs.readFileSync('dist/pardilho.json'))
w.fetch=async()=>({json:async()=>data})
w.eval(fs.readFileSync('dist/lib/leaflet.js','utf8'))
w.L.Browser.canvas=false
w.L.Browser.svg=true
w.eval(fs.readFileSync('dist/atlas.js','utf8'))
await w.openAtlas(d.body)
const q=s=>d.querySelector(s)
console.log(q('.summary').textContent,d.querySelectorAll('.pile,.pin').length)
assert.equal(d.querySelectorAll('.results button').length,56)
for(const s of ['Empresas','Restaurantes','Cafés','Ruas','Património']){
 q('select').value=s;q('select').onchange();console.log(s,q('.summary').textContent);q('.results button').click()
 assert(q('.leaflet-popup-content'))
}
q('.reset').click()
q('input').value='sacada';q('input').oninput();q('.results button').click();assert(q('.address').textContent.includes('Rua destacada'))
w.closeAtlas()
console.log('OK');process.exit()
