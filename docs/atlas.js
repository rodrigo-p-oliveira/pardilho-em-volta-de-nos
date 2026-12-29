;(()=>{
const colors={'Comércio':'#83512f','Alojamento':'#895870','Infraestruturas':'#536273','Ria e natureza':'#326781','Cafés':'#9a491d','Restaurantes':'#bb361c','Empresas':'#4a465f','Serviços e ensino':'#38564a','Património':'#806023','Cultura e desporto':'#616631','Saúde e apoio':'#8c4059'}
const styles={
 field:['#e4e6d1'],green:['#cbd8b8'],industry:['#e4dcd1'],water:['#a4cadc'],
 stream:['#8db8ce',1.25],canal:['#74a6c0',3],path:['#c6bea9',1.2,'4 4'],road:['#c8b99f',3],main:['#bc9971',5],border:['#756a58',1.3,'5 7']
}
const clean=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[-’']/g,' ')
const text=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const rank=(a,b)=>a.name.localeCompare(b.name,'pt')
let cache
window.openAtlas=async (root,readMemories)=>{
 let dead=false,map
 window.closeAtlas=()=>{dead=true;map?.remove()}
 root.innerHTML=`<aside><h1>Explorar Pardilhó</h1>
 <input type="search" placeholder="Procurar ruas e locais" aria-label="Procurar ruas e locais">
 <details class="atlasCats"><summary>Todas as categorias</summary><div role="group" aria-label="Categorias"><button type="button">Todas as categorias</button></div></details>
 <div class="summary" aria-live="polite">A carregar…</div><div class="results"></div></aside>
 <section class="canvas"><div id="geo" aria-label="Mapa interativo de Pardilhó"></div>
 <button class="reset">Ver freguesia</button></section>
 <div class="note">A cartografia e o limite da freguesia seguem o OpenStreetMap. Alguns locais podem ter mudado. As fichas sem coordenadas indicam apenas a morada. <a href="./pardilho.json" download>Dados do mapa</a> · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap, ODbL</a> · <a href="https://cm-estarreja.pt/onde_comer">Município</a> · <a href="https://www.carnavalestarreja.pt/onde_comer">Carnaval de Estarreja</a></div>`
 const get=s=>root.querySelector(s),input=get('input'),filter=get('.atlasCats'),result=get('.results')
 try{
 const {features,places:basePlaces,labels}=cache??=await fetch('./pardilho.json',{cache:'no-cache'}).then(r=>r.json())
 if(dead)return
 const places=basePlaces.map(p=>({...p}))
 const chosen=new Set(),caption=filter.querySelector('summary'),menu=filter.querySelector('div')
 for(const p of places)if(p.cat==='Cafés e pastelarias')p.cat='Cafés'
 const categories=[...new Set(places.map(p=>p.cat))].sort((a,b)=>a.localeCompare(b,'pt')).concat('Ruas')
 for(const c of categories){
  const label=document.createElement('label'),box=document.createElement('input')
  box.type='checkbox'
  label.append(box,c)
  menu.append(label)
  box.onchange=()=>{if(box.checked)chosen.add(c);else chosen.delete(c);applyCats()}
 }
 function applyCats(){
  caption.textContent=chosen.size>2?chosen.size+' categorias':[...chosen].join(' · ')||'Todas as categorias'
  map.closePopup()
  get('.address')?.remove()
  update()
 }
 function clearCats(){
  chosen.clear()
  menu.querySelectorAll('input').forEach(b=>b.checked=false)
  filter.open=false
  applyCats()
 }
 menu.querySelector('button').onclick=clearCats
 filter.onkeydown=e=>{if(e.key==='Escape'){filter.open=false;caption.focus()}}
 const outside=e=>{if(!filter.contains(e.target))filter.open=false}
 document.addEventListener('pointerdown',outside)
 const close=window.closeAtlas
 window.closeAtlas=()=>{document.removeEventListener('pointerdown',outside);close()}
 const L=window.L
 map=L.map(get('#geo'),{preferCanvas:true,zoomControl:false,zoomSnap:.25,minZoom:12,maxZoom:19,maxBounds:[[40.766,-8.68],[40.826,-8.577]],maxBoundsViscosity:1,attributionControl:false})
 L.control.zoom({position:'topright',zoomInTitle:'Aproximar',zoomOutTitle:'Afastar'}).addTo(map)
 const credits=L.control.attribution({prefix:false}).addTo(map).addAttribution('<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a>')
 const layers={},roads=new Map()
 for(const [k,[color,weight,dashArray]] of Object.entries(styles)){
 const fs=features.filter(f=>f.properties.k===k)
 layers[k]=L.geoJSON(fs,{interactive:false,smoothFactor:0,style:weight?{color,weight,dashArray,opacity:1,fill:false}:{fillColor:color,fillOpacity:1,stroke:false},onEachFeature:(f,line)=>{
 if(!['road','path','main'].includes(k)||!f.properties.n)return
 const n=f.properties.n
 if(!roads.has(n))roads.set(n,{name:n,cat:'Ruas',lines:[]})
 roads.get(n).lines.push(line)
 }}).addTo(map)
 }
 const streetName=s=>clean(s).replace('prof. ','professor ').replace('dr. ','doutor ').replace('rua moinhos','rua dos moinhos')
 for(const p of places.filter(p=>!p.lat)){
 const addr=streetName(p.addr)
 p.street=[...roads.values()].filter(r=>addr===streetName(r.name)||addr.startsWith(streetName(r.name)+' ')||addr.startsWith(streetName(r.name)+',')).sort((a,b)=>b.name.length-a.name.length)[0]
 }
 const reset=()=>map.fitBounds(layers.border.getBounds(),{padding:[16,16],animate:false})
 reset()
 const pins=L.layerGroup().addTo(map),names=L.layerGroup().addTo(map),highlight=L.layerGroup().addTo(map)
 const address=p=>p.lat?[p.lat,p.lon].join(','):p.name+', '+p.addr+', Pardilhó, Portugal'
 const group=p=>L.featureGroup(p.lines)
 let active=[]
 let selectedPlace
 function details(p){
 map.closePopup();highlight.clearLayers();selectedPlace=p
 let xy
 if(p.lines){
 const bounds=group(p).getBounds()
 p.lines.forEach(line=>L.polyline(line.getLatLngs(),{weight:5,color:'#ed4316',interactive:false}).addTo(highlight))
 map.fitBounds(bounds,{maxZoom:17,padding:[45,45],animate:false})
 xy=p.lines[0].getCenter()
 }else if(p.lat){
 xy=[p.lat,p.lon];map.setView(xy,Math.max(16,map.getZoom()),{animate:false})
 }
 const html=`<strong>${text(p.name)}</strong><span>${text(p.cat)}</span>${p.addr?'<div>'+text(p.addr)+'</div>':''}${p.approx?'<div>Ponto representativo da área ou do percurso.</div>':''}${p.googlePoint?'<div>Localização aproximada · Google Maps</div>':p.lat?'<div>'+p.lat.toFixed(6)+', '+p.lon.toFixed(6)+'</div>':''}
 <a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.lines?p.name+', Pardilhó, Portugal':address(p))}">${p.lat?'Abrir':'Pesquisar'} no Google Maps ↗</a>
 ${p.src?'<a target="_blank" rel="noopener" href="'+p.src+'">Fonte ↗</a>':''}`
 if(xy){
 const popup=L.popup({maxWidth:260,maxHeight:Math.max(145,map.getSize().y-105),autoPanPadding:[15,15],offset:[0,-8]}).setLatLng(xy).setContent(html).openOn(map)
 if(readMemories)readMemories().then(rows=>{
  if(dead||!popup.isOpen())return
  const items=rows.filter(r=>r[9]&&clean(r[9].trim())===clean(p.name.trim()))
  if(!items.length)return
  const box=document.createElement('div')
  box.innerHTML=html
  const section=document.createElement('div')
  section.style.cssText='border-top:1px solid #bdb29d;margin-top:8px;padding-top:6px'
  box.append(section)
  const link=(href,title)=>{const a=document.createElement('a');a.href=href;a.textContent=title;a.style.cssText='display:block;color:#25493f;margin-top:4px';section.append(a)}
  link('#memoria/local/'+encodeURIComponent(items[0][9]),'Memórias deste lugar →')
  for(const r of items.slice(0,2))link('#memoria/'+r[2],r[1])
  popup.setContent(box)
 }).catch(()=>{})
 if(innerWidth<761)get('.canvas').scrollIntoView({block:'nearest'})
 }else{
 map.closePopup()
 get('.address')?.remove()
 if(p.street){
 p.street.lines.forEach(line=>L.polyline(line.getLatLngs(),{weight:5,color:'#ed4316',interactive:false}).addTo(highlight))
 map.fitBounds(group(p.street).getBounds(),{maxZoom:17,padding:[36,36],animate:false})
 if(innerWidth<761)get('.canvas').scrollIntoView({block:'center'})
 }
 const box=document.createElement('div');box.className='address';box.innerHTML='<button aria-label="Fechar">×</button>'+html+'<div>'+(p.street?'Rua destacada. A entrada está por confirmar.':'Localização por confirmar.')+'</div>'
 box.querySelector('button').onclick=()=>{box.remove();highlight.clearLayers()};get('aside').append(box)
 }
 }
 function paint(){
 pins.clearLayers();names.clearLayers()
 const z=map.getZoom(),used=[],clusters=[]
 const pos=ll=>map.latLngToContainerPoint(ll)
 for(const p of active.filter(p=>p.lat)){
 const pt=pos([p.lat,p.lon]),c=clusters.find(c=>c.pt.distanceTo(pt)<(z<16?31:21))
 if(c)c.ps.push(p);else clusters.push({pt,ps:[p]})
 }
 for(const {pt,ps} of clusters){
 const p=ps[0],many=ps.length>1,xy=[p.lat,p.lon],title=many?ps.length+' locais':p.name
 const icon=L.divIcon({className:many?'pile':'pin',iconSize:many?[30,30]:[20,20],html:many?String(ps.length):'<i style="background:'+colors[p.cat]+'"></i>'})
 const m=L.marker(xy,{icon,title,alt:title}).addTo(pins)
 m.getElement().setAttribute('aria-label',title)
 if(!many)m.bindTooltip(text(title),{direction:'top',offset:[0,-9]})
 m.on('click',()=>{
 get('.address')?.remove();if(!many)return details(p)
 if(z>=18.9){
 const el=document.createElement('div')
 for(const v of ps){const b=document.createElement('button');b.textContent=v.name;b.onclick=()=>details(v);el.append(b)}
 L.popup().setLatLng(xy).setContent(el).openOn(map)
 }else map.setView(xy,Math.min(19,z+2))
 })
 used.push([pt.x,pt.y,19])
 }
 function label(n,ll,cls){
 const pt=pos(ll),x=pt.x,y=pt.y,w=n.length*3.7+6
 if(!map.getBounds().contains(ll)||used.some(([a,b,r])=>Math.abs(x-a)<w+r&&Math.abs(y-b)<26))return
 used.push([x,y,w])
 L.marker(ll,{interactive:false,keyboard:false,icon:L.divIcon({className:cls,html:text(n),iconSize:[220,20]})}).addTo(names)
 }
 for(const [n,y,x] of labels)if(z>=14||['Pardilhó','Fonte','Monte de Baixo','Teixugueiras','Curval','Canedo de Além','Saltadouro'].includes(n))label(n,[y,x],'village')
 if(z>=15)for(const street of roads.values())for(const line of street.lines){
 if(!map.getBounds().intersects(line.getBounds()))continue
 const mid=line.getCenter()
 if(map.getBounds().contains(mid)){label(street.name,mid,'street');break}
 }
 }
 function update(){
 map.closePopup();highlight.clearLayers();get('.address')?.remove()
 const val=clean(input.value.trim())
 const matches=p=>(!chosen.size||chosen.has(p.cat))&&clean([p.name,p.cat,p.addr,p.street?.name].join(' ')).includes(val)
 active=places.filter(matches).sort((a,b)=>Number(!!b.lat)-Number(!!a.lat)||rank(a,b))
 const visibleNames=new Set(active.map(p=>clean(p.name)))
 const lines=val||chosen.has('Ruas')?[...roads.values()].filter(r=>matches(r)&&!visibleNames.has(clean(r.name))).sort(rank):[]
 const count=active.filter(p=>p.lat).length
 const entries=active.concat(lines)
 get('.summary').textContent=entries.length?[count&&count+' no mapa',active.length-count&&(active.length-count)+' só com morada',lines.length&&lines.length+' ruas'].filter(Boolean).join(' · '):'Sem resultados. Experimenta outro nome.'
 result.replaceChildren()
 for(const p of entries){
 const b=document.createElement('button')
 b.innerHTML='<i style="background:'+(colors[p.cat]||'#888')+'"></i><div>'+text(p.name)+'<span>'+text(p.cat)+(!p.lat&&!p.lines?' · Só morada':'')+'</span></div>'
 b.onclick=()=>{get('.address')?.remove();details(p)};result.append(b)
 }
 result.scrollTop=0;paint()
 }
 input.oninput=update
 input.openExact=()=>{const p=active.find(p=>clean(p.name)===clean(input.value.trim()));if(p)details(p)}
 input.onkeydown=e=>{if(e.key==='Enter')result.querySelector('button')?.click()}
 get('.reset').onclick=()=>{input.value='';reset();clearCats()}
 map.on('moveend',paint)
 map.on('popupclose',()=>{selectedPlace=null;highlight.clearLayers()})
 async function overlay(){
  const cfg=await fetch('./places-url.txt?v=1',{cache:'no-store'})
  if(!cfg.ok)return
  const url=(await cfg.text()).trim()
  if(!/^https:\/\/pardilho-places\.[a-z0-9-]+\.workers\.dev\/points$/.test(url))return
  const response=await fetch(url,{cache:'no-store'})
  if(!response.ok)return
  const points=await response.json()
  if(dead)return
  let added=false
  for(const p of places){
   const q=points[JSON.stringify([p.name,p.addr])]
   if(p.lat||p.lines||!Number.isFinite(q?.lat)||!Number.isFinite(q.lon)||!(q.until>Date.now()))continue
   Object.assign(p,{lat:q.lat,lon:q.lon,googlePoint:true})
   added=true
  }
  if(added){
   credits.addAttribution('Localizações aproximadas · Google Maps · <a href="https://maps.google.com/help/terms_maps/">Termos</a> · <a href="https://policies.google.com/privacy">Privacidade</a>')
   const keep=selectedPlace;update();if(keep)details(keep)
  }
 }
 overlay().catch(()=>console.warn('Localizações temporárias indisponíveis'))
 update()
 }catch(e){if(!dead){get('.summary').innerHTML='Não foi possível carregar o mapa. <a href="https://www.openstreetmap.org/relation/6021239">Ver no OpenStreetMap ↗</a>';console.error(e)}}
}
})()
