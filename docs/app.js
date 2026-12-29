const $=s=>document.querySelector(s)
const pages={
 rede:['Outros olhares','','','Blogues, fotografias, filmes e exposições sobre Pardilhó'],
 mapa:['Explorar Pardilhó','Mapa','mapa','Ruas, cafés, restaurantes, empresas, património e espaços públicos.'],
 memoria:['Memória','','','Histórias da vila, dos lugares e de quem os conhece.'],
 dossies:['Dossiês','','','Questões em aberto sobre o território. Cada dossiê começa com perguntas a investigar.'],
 projeto:['O projeto','','','Pardilhó em Volta de Nós é uma iniciativa independente para conhecer a vila, reunir memórias dispersas e acompanhar as decisões que mudam o território.','Uma fotografia antiga pode ajudar a localizar um caminho. Uma conversa sobre esse caminho pode revelar o que mudou e levantar perguntas sobre o que aí vem. É essa ligação que queremos fazer entre o mapa, a memória e os dossiês.','Este protótipo usa imagens ilustrativas geradas por IA. Os textos são propostas editoriais para discussão.'],
 ribeiras:['As seis ribeiras','Memória','ria','Que nome se dava à ribeira mais próxima de tua casa? E por onde se chegava à água antes de haver estrada até à margem?','Para contar a história das seis ribeiras, queremos começar pelos percursos de quem as conhece. Uma fotografia, o nome de um barco ou a descrição de um cais podem ajudar a ligar uma memória a um ponto do mapa.'],
 campos:['Entre a terra e a água','Memória','agua','Onde acabava o campo e começava a margem? Na paisagem que se vê de cima há caminhos que só se conhecem a pé.','Queremos reunir recordações dos caminhos de acesso às terras, dos trabalhos de cada estação e dos nomes que as famílias davam a cada parcela.'],
 eco:['A expansão do Eco-Parque','Dossiês','eco','Que terrenos estão em estudo, que decisões já foram tomadas e o que pode mudar para quem vive em Pardilhó?','O primeiro passo é comparar as plantas municipais com os acessos previstos. Depois, identificar os percursos dos pesados e procurar medições de tráfego, ruído e qualidade do ar anteriores à expansão.'],
 ria:['O desassoreamento da Ria','Dossiês','ria','Que canais foram intervencionados e onde foram depositados os sedimentos?','Para perceber o que mudou nas ribeiras de Pardilhó, interessa cruzar os locais e as datas das intervenções com observações de quem navega nesses canais.']
}
const keys=Object.keys(pages),group=label=>keys.filter(k=>pages[k][1]===label)
const list=ids=>'<div class="list">'+ids.map(k=>'<a href="#'+k+'">'+pages[k][0]+'</a>').join('')+'</div>'
function carousel(selector,items,delay){
 const el=$(selector),hero=selector==='.hero'
 let i=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer
 const slides=items.map(k=>{
 const [title,cat,img]=pages[k],a=document.createElement('a')
 a.className='slide'+(hero?'':' tile');a.href='#'+k
 if(hero)a.style.backgroundImage='linear-gradient(30deg,rgba(0,0,0,.8),transparent 62%),url(./'+img+'.webp)'
 a.innerHTML=(hero?'':'<img alt="" src="./'+img+'.webp">')+'<div><small>'+cat+'</small><h2 class="'+(hero?'headline':'')+'">'+title+'</h2>'+(hero?'<span class="read">Ler a história ↗</span>':'')+'</div>'
 el.append(a);return a})
 slides[0].classList.add('active')
 if(items.length<2)return
 const controls=document.createElement('div')
 controls.className='controls'
 controls.innerHTML='<button aria-label="Anterior">‹</button><span></span><button aria-label="Seguinte">›</button><button class="pause"></button>'
 el.append(controls)
 const [prev,next,pause]=controls.querySelectorAll('button')
 function schedule(){clearTimeout(timer);if(!paused&&!document.hidden&&!$('#home').hidden&&!$('dialog').open&&!el.matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&el.matches(':hover')))timer=setTimeout(()=>move(1),delay)}
 function move(delta){
 i=(i+delta+items.length)%items.length
 slides.forEach((s,j)=>{s.classList.toggle('active',i===j);s.inert=i!==j})
 controls.querySelector('span').textContent=(i+1)+' / '+items.length
 pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Retomar rotação':'Pausar rotação');schedule()
 }
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);pause.onclick=()=>{paused=!paused;move(0);if(!paused)pause.blur()}
 for(const ev of ['mouseenter','mouseleave','focusin','focusout'])el.addEventListener(ev,()=>setTimeout(schedule,0))
 document.addEventListener('visibilitychange',schedule);window.addEventListener('hashchange',()=>setTimeout(schedule,0));$('dialog').addEventListener('close',schedule);document.addEventListener('modal',schedule)
 move(0)
}
const modal=$('dialog')
function openPanel(search){
 $('#modalHeading').textContent=search?'Pesquisar':'Menu'
 $('#panel').innerHTML=search?'<input type="search" aria-label="Pesquisar no site" placeholder="Procurar histórias, lugares e dossiês"><div id="results"></div>':list(['mapa','memoria','dossies','rede','projeto','ribeiras','eco'])
 modal.showModal();document.dispatchEvent(new Event('modal'))
 if(search){
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/-/g,' ')
 const input=$('#panel input');input.focus()
 input.oninput=()=>{const found=keys.filter(k=>norm(pages[k].join(' ')).includes(norm(input.value.trim())))
 $('#results').innerHTML=found.length?list(found):'<p>Sem resultados. Experimenta «Ria» ou «Eco-Parque».</p>'}
 input.oninput()
 }
}
$('#menu').onclick=()=>openPanel(false);$('#search').onclick=()=>openPanel(true)
modal.onclick=e=>{if(e.target.closest('a,button')||e.target===modal)modal.close()}
function route(){
 const closeAtlas=window.closeAtlas
 window.closeAtlas=null
 closeAtlas?.()
 const id=location.hash.slice(1),inside=$('#inside'),home=$('#home')
 const active=keys.includes(id)
 home.hidden=active;inside.hidden=!active;inside.innerHTML=''
 document.title=(active?pages[id][0]+' · ':'')+'Pardilhó em Volta de Nós'
 inside.classList.toggle("atlas",id==="mapa")
 inside.classList.toggle('rede',id==='rede')
 if(id==='rede'){rede(inside);inside.focus()}
 else if(id==="mapa"){inside.innerHTML='<h1>Explorar Pardilhó</h1>';window.openAtlas?.(inside);inside.focus()}
 else if(active){
 const [title,category,img,...text]=pages[id]
 inside.innerHTML='<a href="#">← Início</a>'+(category&&id!=='mapa'?'<small>'+category+' · Em preparação</small>':'')+'<h1>'+title+'</h1>'+text.map(t=>'<p>'+t+'</p>').join('')
 if(id==='ria')inside.innerHTML+='<p><a href="https://www.rtp.pt/play/p9869/e624247/a-prova-dos-factos" target="_blank" rel="noopener noreferrer">A Prova dos Factos · RTP, 17 de junho de 2022 ↗</a></p>'
 if(img)inside.innerHTML+='<img src="./'+img+'.webp" alt="">'
 inside.innerHTML+=list(id==='memoria'?group('Memória'):id==='dossies'?group('Dossiês'):['mapa','memoria','dossies'].filter(k=>k!==id))
 inside.focus()
 }
 window.scrollTo(0,0)
}
route();window.addEventListener('hashchange',route)
carousel('.hero',['ribeiras','campos'],9500)
carousel('.docs',group('Dossiês'),12500)

async function rede(root){
 root.innerHTML=`<style>
 .rede .cards,.rede .bar,.rede .catalog{max-width:1160px}
 .rede .bar{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}
 .rede .bar>*{font:1rem DM, sans-serif;color:#25493f;background:#fffcf3;padding:10px 14px;border:1px solid #bcb7a8;border-radius:5px;max-width:100%}
 .rede .bar input{flex:1 1 250px;min-width:0}
 .rede button{cursor:pointer}
 .rede button[aria-pressed=true],.rede .bar button:hover{background:#294f45;color:white}
 .rede .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,275px),1fr));gap:20px;margin-top:18px}
 .rede article{display:flex;flex-direction:column;gap:10px;border-top:2px solid #38564a;padding:20px 4px;margin:12px 0}
 .rede .cards{grid-template-columns:repeat(auto-fit,minmax(min(100%,365px),1fr))}
 .rede .cards article{padding:22px;background:#fffcf3;margin:0;border:1px solid #dbd3bf}
 #inside.rede .cards article h2{order:-1;display:flex;align-items:end;min-height:145px;margin:-22px -22px 10px;padding:22px;background:#304e49;color:#fff9e9;font:italic 2.1rem/1.1 Georgia}
 #inside.rede .cards article:nth-child(2n) h2{background:#83402e}
 #inside.rede .cards article:nth-child(3n) h2{background:#304858}
 #inside.rede .cards article:nth-child(4n) h2{background:#615132}
 #inside.rede article h2{font:normal 1.65rem/1.12 Georgia,serif;margin:0}
 #inside.rede article p{font:1rem/1.5 DM,sans-serif;margin:0 0 10px}
 #inside.rede article a{margin-top:auto;color:#285346;text-decoration:underline;text-underline-offset:4px}
 .rede .meta{font:.86rem/1.5 DM,sans-serif;color:#675d49}
 .rede h3{margin:28px 0 5px;font:italic 1.7rem Georgia}
 </style><a href="#">← Início</a><h1>Outros olhares</h1><p>Pardilhó nas palavras, nas fotografias e nos filmes de quem a conhece.</p>
 <div class="bar"><input type="search" aria-label="Pesquisar em Outros olhares" placeholder="Pesquisar títulos, temas ou autores"><select aria-label="Formato"><option value="">Todos os formatos</option></select><select aria-label="Tema"><option value="">Todos os temas</option></select><button>Limpar filtros</button></div>
 <div class="bar views"><button>Grelha</button><button>Lista</button><button>Cronologia</button><button>Coleções</button><button>Surpreende-me</button></div>
 <div role="status">A carregar…</div><div class="catalog"></div>`
 const find=s=>root.querySelector(s),q=find('input'),[f,t]=root.querySelectorAll('select'),out=find('.catalog'),status=find('[role=status]'),buttons=[...root.querySelectorAll('.views button')]
 let data
 try{const res=await fetch('./rede.json?v=3',{cache:'no-cache'});if(!res.ok)throw Error();data=await res.json()}catch{status.textContent='Não foi possível carregar a coleção. Recarrega a página.';return}
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 if(!root.contains(out))return
 const themes=x=>x[5].split(',').map(s=>s.trim())
 for(const [el,values] of [[f,data.map(x=>x[4])],[t,data.flatMap(themes)]])for(const v of [...new Set(values)].sort((a,b)=>a.localeCompare(b,'pt')))el.add(new Option(v,v))
 let mode=0,last
 function draw(){
  let rows=data.filter(x=>(!f.value||x[4]===f.value)&&(!t.value||themes(x).includes(t.value))&&norm(x.join(' ')).includes(norm(q.value.trim())))
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===mode)))
  out.replaceChildren();out.classList.toggle('cards',mode===0)
  status.textContent=rows.length?(rows.length===1?'1 registo':rows.length+' registos'):'Sem resultados. Experimenta limpar os filtros.'
  if(mode===4&&rows.length){const pool=rows.length>1?rows.filter(x=>x!==last):rows;last=pool[Math.floor(Math.random()*pool.length)];rows=[last];status.textContent='Escolha aleatória'}
  if(mode===2)rows.sort((a,b)=>(a[8]||'9999').localeCompare(b[8]||'9999'))
  if(mode===3)rows.sort((a,b)=>a[9].localeCompare(b[9],'pt'))
  const add=(parent,tag,value)=>{const el=document.createElement(tag);el.textContent=value;parent.append(el);return el}
  let prev
  for(const x of rows){
   const group=mode===2?x[8]?.slice(0,4)||'Sem data confirmada':mode===3?x[9]:''
   if(group&&group!==prev)add(out,'h3',group)
   prev=group
   const card=add(out,'article','')
   add(card,'div',[x[4],x[6],x[8]?.split('-').reverse().join('/')].filter(Boolean).join(' · ')).className='meta'
   add(card,'h2',x[1]);add(card,'p',x[2])
   add(card,'div',x[5]).className='meta'
   if(/^https:\/\//.test(x[3]))Object.assign(add(card,'a',(x[4]==='Blogue'?'Visitar blogue':x[4]==='Arquivo'?'Explorar o arquivo':'Ver em '+x[7])+' ↗'),{href:x[3],target:'_blank',rel:'noopener noreferrer'})
  }
 }
 buttons.forEach((b,i)=>b.onclick=()=>{mode=i;draw()})
 find('.bar button').onclick=()=>{q.value=f.value=t.value='';mode=0;draw()}
 q.oninput=f.onchange=t.onchange=draw
 draw()
}
