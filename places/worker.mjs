const origin='https://rodrigo-p-oliveira.github.io'
const day=86400000
const key=p=>JSON.stringify([p.name,p.addr])
async function refresh(env){
 const now=Date.now()
 const old=await env.LOCATIONS.get('overlay','json')||{}
 const response=await fetch(origin+'/pardilho-em-volta-de-nos/pardilho.json')
 if(!response.ok)throw Error('Atlas unavailable')
 const {places}=await response.json()
 const rows={}
 let calls=0, errors=0
 for(const p of places){
  if(p.lat||!p.addr||!p.name||p.lines||!p.src?.includes('cm-estarreja.pt/'))continue
  const id=key(p), previous=old[id]
  if(previous?.until>now)rows[id]=previous
  if(previous?.retry>now||calls>=20)continue
  calls++
  try{
   const r=await fetch('https://places.googleapis.com/v1/places:searchText',{
    method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':env.PLACES_KEY,'X-Goog-FieldMask':'places.id,places.location'},
    body:JSON.stringify({textQuery:p.name+', '+p.addr+', Pardilhó, Estarreja, Portugal',regionCode:'PT',languageCode:'pt-PT',pageSize:2,locationRestriction:{rectangle:{low:{latitude:40.766,longitude:-8.68},high:{latitude:40.826,longitude:-8.577}}}})
   })
   if(!r.ok){errors++;if([401,403,429].includes(r.status))break;continue}
   const hits=(await r.json()).places||[]
   const loc=hits.length===1&&hits[0].location
   rows[id]={until:now+29*day,retry:now+28*day}
   if(Number.isFinite(loc?.latitude)&&Number.isFinite(loc?.longitude)){
    Object.assign(rows[id],{lat:loc.latitude,lon:loc.longitude})
   }
  }catch{errors++}
 }
 if(calls||Object.keys(old).length!==Object.keys(rows).length){
  // Separate expirations prevent extending stale coordinates on partial failures.
  for(const [id,row] of Object.entries(rows))if(row!==old[id])await env.LOCATIONS.put('point:'+id,JSON.stringify(row),{expiration:Math.floor(row.until/1000)})
  await env.LOCATIONS.put('overlay',JSON.stringify(Object.fromEntries(Object.entries(rows).map(([id,{retry,until}])=>[id,{retry,until}]))))
 }
 console.log({calls,errors})
 if(errors)throw Error('Places refresh incomplete')
}
export default {
 async scheduled(event,env){await refresh(env)},
 async fetch(req,env){
  if(req.method!=='GET'||new URL(req.url).pathname!=='/points')return new Response(null,{status:404})
  const index=await env.LOCATIONS.get('overlay','json')||{}
  const points={}
  for(const id of Object.keys(index).slice(0,40)){
   const row=await env.LOCATIONS.get('point:'+id,'json')
   if(row?.until>Date.now()&&Number.isFinite(row.lat))points[id]=row
  }
  return Response.json(points,{headers:{'Access-Control-Allow-Origin':origin,'Cache-Control':'no-store'}})
 }
}