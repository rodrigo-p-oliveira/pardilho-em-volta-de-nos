const origin='https://rodrigo-p-oliveira.github.io'
const day=86400000
const key=p=>JSON.stringify([p.name,p.addr])
async function refresh(env){
 const now=Date.now()
 const old=await env.LOCATIONS.get('overlay','json')||{}
 const response=await fetch(origin+'/pardilho-em-volta-de-nos/pardilho.json')
 if(!response.ok)throw Error('Atlas unavailable')
 const {places}=await response.json()
 for(const [id,item] of Object.entries(old)){
  if(!item.v){
   item.located=Number.isFinite((await env.LOCATIONS.get('point:'+id,'json'))?.lat)
   if(item.located)item.v=2
  }
 }
 const rows={}
 let calls=0, errors=0
 for(const p of places){
  if(p.lat||!p.addr||!p.name||p.lines||!p.src?.includes('cm-estarreja.pt/'))continue
  const id=key(p), previous=old[id]
  if(previous?.until>now)rows[id]=previous
  if((previous?.v===2&&previous.retry>now)||calls+3>20)continue
  const zip=p.addr.match(/\b\d{4}-\d{3}\b/)?.[0]
  const short=p.name.replace(/^padaria\s*(?:&|e)\s*pastelaria\s+/i,'').replace(/’/g,"'")
  const type=/padaria/i.test(p.name)?'bakery':/café/i.test(p.name)?'cafe':'restaurant'
  async function search(query){
   calls++
   const r=await fetch('https://places.googleapis.com/v1/places:searchText',{
    method:'POST',headers:{'Content-Type':'application/json','X-Goog-Api-Key':env.PLACES_KEY,'X-Goog-FieldMask':'places.id,places.location'},
    body:JSON.stringify({textQuery:query+', Pardilhó, Portugal',includedType:type,strictTypeFiltering:true,regionCode:'PT',languageCode:'pt-PT',pageSize:5,locationRestriction:{rectangle:{low:{latitude:40.766,longitude:-8.68},high:{latitude:40.826,longitude:-8.577}}}})
   })
   if(!r.ok)throw Error(String(r.status))
   return (await r.json()).places||[]
  }
  try{
   const byName=await search(short)
   const full=await search(p.name+', '+p.addr)
   const check=await search(zip?short+', '+zip:p.name+', Estarreja')
   const best=byName[0], candidate=best?.id
   const street=!!candidate&&full[0]?.id===candidate
   const corroborated=!!candidate&&check[0]?.id===candidate
   const consistent=corroborated&&(street||(zip&&byName.length===1&&check.length===1))
   const loc=consistent&&best.location
   const ok=Number.isFinite(loc?.latitude)&&Number.isFinite(loc?.longitude)
   console.log(p.name,byName.length,full.length,check.length,ok?(street?'agreement':'street conflict, name and postal query agree'):'unresolved')
   if(ok){
    rows[id]={v:2,located:true,until:now+29*day,retry:now+28*day,lat:loc.latitude,lon:loc.longitude}
   }else if(!previous||previous.until<=now||previous.located===false){
    rows[id]={v:2,located:false,until:now+29*day,retry:now+7*day}
   }else rows[id]={...previous,v:2,retry:now+7*day}
  }catch(err){errors++;console.log('Lookup failed',p.name);break}
 }
 if(calls||Object.keys(old).length!==Object.keys(rows).length){
  // Separate expirations prevent extending stale coordinates on partial failures.
  for(const [id,row] of Object.entries(rows))if(row!==old[id]&&row.lat!==undefined)await env.LOCATIONS.put('point:'+id,JSON.stringify(row),{expiration:Math.floor(row.until/1000)})
  await env.LOCATIONS.put('overlay',JSON.stringify(Object.fromEntries(Object.entries(rows).map(([id,{retry,until,v,located}])=>[id,{retry,until,v,located}]))))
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