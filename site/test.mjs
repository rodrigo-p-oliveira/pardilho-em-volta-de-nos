import {Window} from 'happy-dom'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const w=new Window({url:'https://example.test',settings:{disableIframePageLoading:true,disableJavaScriptFileLoading:true,disableCSSFileLoading:true}})
const d=w.document
d.body.innerHTML=fs.readFileSync('dist/index.html','utf8').split('<body>')[1].split('<script')[0]
w.eval(fs.readFileSync('dist/app.js','utf8'))
const q=s=>d.querySelector(s)
assert(q('.hero .active').textContent.includes('seis'))
q('.hero [aria-label=Seguinte]').click()
assert(q('.hero .active').textContent.includes('terra'))
q('.docs [aria-label=Seguinte]').click()
assert(q('.docs .active').textContent.includes('desassoreamento'))
q('#search').click()
q('input').value='expansao'
q('input').oninput()
assert(q('#results a').hash==='#eco')
q('.close').click()
for(const id of ['memoria','mapa','dossies','projeto','ria','ribeiras','campos','eco','']){
 w.location.hash=id;w.dispatchEvent(new w.Event('hashchange'));assert.equal(q('#home').hidden,!!id)
 if(id)assert(q('#inside h1').textContent)
}
assert(q('header .mast > a:first-child img').getAttribute('src')==='/logo.svg?v=2a-b')
assert(q('header .mast > figure:last-child blockquote').textContent.includes('alma'))
assert(q('header nav #menu') && q('header nav #search'))
assert(q('#home .lower > a[href="#mapa"]'))
assert(q('#home .lower > .docs .active'))
console.log('OK');process.exit()
