const $=s=>document.querySelector(s)
const records=[{"id":"CON-000035","title":"Ribeira da Aldeia (Pardilhó)","url":"https://historia-estarreja-murtosa.blogspot.com/2017/05/ribeira-da-aldeia-pardilho.html","type":"Artigo","author":"Marco Pereira","tags":["História","Construção naval"],"summary":"Postal dos anos 1960, procissão de 1973 e imagens de 2016.","date":"2017-05-29","platform":"Blogger","preview":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhajkAiuhhpy9EcUj4_q55CLFuv5L3iwvA1uSEUQ2FYi7OjmIlvrNVOe4xzCozgwdJin4kVd_ILzrebXQ8zjQukNZoE8xjqQrcqYlVXGb5MVBAGfISSlsG0sNiLSZKZVHcjcqamK8UDUGo/s320/Aldeia+1.jpg"},{"id":"CON-000022","title":"Do “caixote do lixo” para os livros · Marco Pereira","url":"https://www.publico.pt/2017/08/06/culturaipsilon/noticia/do-caixote-do-lixo-para-os-livros-as-historias-de-um-advogado-garimpeiro-1781238","type":"Artigo","author":"Mariana Correia Pinto","tags":["História","Literatura"],"summary":"Perfil de Marco Pereira no Público, com fotografia de Adriano Miranda.","date":"2017-08-06","platform":"Público","preview":"https://imagens.publico.pt/imagens.aspx/1151760?tp=UH&db=IMAGENS&type=JPG&w=1024&act=resize"},{"id":"CON-000012","title":"Casas do estilo Farinhas","url":"https://historia-estarreja-murtosa.blogspot.com/2010/03/casas-do-estilo-farinhas.html","type":"Artigo","author":"Marco Pereira","tags":["Arquitetura","História"],"summary":"O estilo do construtor Francisco Farinhas e a evolução urbana da vila.","date":"2010-03-08","platform":"Blogger","preview":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgfOinlN9nQW0dRJpO6bonS8KcFXaZ2f9pV9wLr7HYVnG17q3hdQ147_dMx_jXAVM5AJ5X1YXYpMBS3PD58SpMA3ptyWPCoMyYYV33jMLD2ki63P4TwYfP0IP7djzoxTlkDvbAn0Uws1Ik/s320/16.jpg"},{"id":"CON-000001","title":"Mestre Felisberto e a construção de um mercantel","url":"https://www.youtube.com/watch?v=uKGk9jn95uY","type":"Vídeo","author":"Ondas da Serra","tags":["Construção naval","Tradições"],"summary":"Na Tabuada, o mestre explica como se constrói um dos barcos de trabalho da ria.","date":"2020-07-10","platform":"YouTube","preview":"https://i.ytimg.com/vi/uKGk9jn95uY/hqdefault.jpg"},{"id":"CON-000024","title":"Memórias de Pardilhó · Marco Pereira","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1272&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Infância","Indústria","História oral"],"summary":"As brincadeiras de infância e a relação entre o campo e a fábrica.","date":"","platform":"Memória para Todos"},{"id":"CON-000025","title":"Memórias de Pardilhó · Paulo Nunes","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1165&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Ambiente","Turismo","História oral"],"summary":"As mudanças na ria e a criação da Picapeixe.","date":"","platform":"Memória para Todos"},{"id":"CON-000026","title":"Memórias de Pardilhó · Maria Matos","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1373&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Artesanato","Tradições","História oral"],"summary":"O fabrico de tamancos, as festas e a Ribeira da Aldeia.","date":"","platform":"Memória para Todos"},{"id":"CON-000027","title":"Memórias de Pardilhó · Helena Tavares","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1164&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Tradições","Associativismo","História oral"],"summary":"A vida associativa, as padeiras e o Grupo Etnográfico.","date":"","platform":"Memória para Todos","preview":"https://i.ytimg.com/vi/AxFrwzsAVjY/hqdefault.jpg"},{"id":"CON-000028","title":"Memórias de Pardilhó · António José da Silva Tavares","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1268&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["História","Trabalho","História oral"],"summary":"O transporte de sal e o percurso da família.","date":"","platform":"Memória para Todos"},{"id":"CON-000029","title":"Memórias de Pardilhó · António Amador da Silva Esteves","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1168&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Associativismo","Desporto","História oral"],"summary":"A formação da associação Saavedra Guedes e a vida cultural.","date":"","platform":"Memória para Todos"},{"id":"CON-000030","title":"Memórias de Pardilhó · António da Silva Esteves","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1167&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Construção naval","Trabalho","História oral"],"summary":"Memórias de um mestre construtor naval e do seu estaleiro.","date":"","platform":"Memória para Todos"},{"id":"CON-000031","title":"Memórias de Pardilhó · Maria do Carmo Santos","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1271&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Tradições","Trabalho","História oral"],"summary":"Costura, bailes e festas de São Pedro.","date":"","platform":"Memória para Todos"},{"id":"CON-000032","title":"Memórias de Pardilhó · António Lamego","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1267&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Associativismo","Construção naval","História oral"],"summary":"Os bailes, o moliço e as coletividades.","date":"","platform":"Memória para Todos"},{"id":"CON-000033","title":"Memórias de Pardilhó · Manuel Ramos","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1273&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Teatro","Música","História oral"],"summary":"Acordeão nos bailes e teatro local.","date":"","platform":"Memória para Todos"},{"id":"CON-000034","title":"Memórias de Pardilhó · Moisés Santos","url":"https://memoriaparatodos.pt/inweb/interview.aspx?ida=1269&lang=PO&ns=2001000","type":"Entrevista","author":"Memória para Todos","tags":["Música","História","História oral"],"summary":"Atuação em festas e orquestras locais.","date":"","platform":"Memória para Todos"},{"id":"CON-000036","title":"As seis ribeiras de Pardilhó · Telhadouro","url":"https://despertarpardilho.blogspot.com/2010/05/as-seis-ribeiras-de-pardilho-telhadouro.html","type":"Artigo","author":"Vasco Martins","tags":["Território","Memórias"],"summary":"Vasco Martins dedica esta entrada da série sobre as seis ribeiras de Pardilhó ao Telhadouro.","date":"2010-05","platform":"Blogger"},{"id":"CON-000002","title":"Despertar Pardilhó","url":"https://despertarpardilho.blogspot.com/","type":"Blogue","author":"Vasco Martins","tags":["Memórias","Sociedade"],"summary":"Vasco Martins escreve sobre a vida pública de Pardilhó e percorre as seis ribeiras da vila. Há textos de 2010 e 2011.","date":"","platform":"Blogger"},{"id":"CON-000009","title":"Pardilhó dos Nossos Tempos","url":"https://pardilhodosnossostempos.blogspot.com/","type":"Blogue","author":"António Almeida","tags":["Memórias","Fotografia"],"summary":"No blogue «Pardilhó – Estarreja», António Almeida reúne fotografias e textos sobre a vila, as pessoas e a paisagem. Há publicações desde, pelo menos, 2009.","date":"","platform":"Blogger"},{"id":"CON-000010","title":"Memória para Todos · Pardilhó","url":"https://memoriaparatodos.pt/inweb/ficha.aspx?id=87&lang=UK&ns=310000&pid=30","type":"Arquivo","author":"Memória para Todos","tags":["Memórias","História oral","Construção naval"],"summary":"Moradores de Pardilhó recordam o trabalho nos estaleiros e nos campos, os esteiros da ria e a vida das coletividades.","date":"","platform":"Memória para Todos"},{"id":"CON-000011","title":"História de Estarreja e Murtosa · Pardilhó","url":"https://historia-estarreja-murtosa.blogspot.com/search/label/Fg.%20Pardilh%C3%B3","type":"Blogue","author":"Marco Pereira","tags":["História","Literatura","Memórias"],"summary":"Marco Pereira reúne textos sobre a história de Pardilhó e as suas figuras, entre elas o poeta e tradutor José Bento.","date":"","platform":"Blogger","preview":"https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgImI6EMqN1P9HeZyNsiDIcWRIN9gDGO5E7_AzjQzm1jk1mBkZ3JDKllCYk8k3Zby8wucz95Mn4fHq2-XaZYVAytOiwcPxFJLowSczrajwRZlTu4ovwMyorhZgPeqm1g9aUDNt-pagMayo/s1600-r/banner_estarreja_murtosa.jpg"}]

const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const matchesText=(s,q)=>norm(q).split(' ').every(w=>norm(s).includes(w))
const el=(p,t,v,cls)=>{const a=document.createElement(t);if(cls)a.className=cls;a.textContent=v;p.append(a);return a}
function result(p,title,meta,href){
 const a=el(p,'a','','entry');a.href=href
 el(a,'span',title);el(a,'em',meta);return a
}
const docUrl=r=>'#arquivo/'+r.id
const fields=r=>[r.title,r.type,r.tags,r.author,r.summary,r.date,r.platform,r.id].join(' ')
let geo
function globalSearch(input,out){
 let places=[],notice='A procurar lugares…'
 function draw(){
  if(!out.isConnected)return
  const q=input.value.trim();out.replaceChildren()
  function section(title,rows){
   if(!rows.length)return
   el(out,'h3',title+' · '+rows.length)
   for(const row of rows)result(out,...row)
  }
  section('No site',keys.filter(k=>matchesText(pages[k].join(' '),q)).map(k=>[pages[k][0],pages[k][1]||'Secção','#'+k]))
  if(!q)return
  section('Arquivo',records.filter(r=>matchesText(fields(r),q)).map(r=>[r.title,r.type,docUrl(r)]))
  section('No mapa',places.filter(p=>matchesText([p.name,p.cat,p.addr].join(' '),q)).map(p=>[p.name,p.cat,'#mapa/'+encodeURIComponent(p.name)]))
  if(notice)el(out,'p',notice)
  if(!out.children.length)el(out,'p','Sem resultados. Experimenta «ria» ou «Marco Pereira».')
 }
 input.oninput=draw;draw()
 geo??=fetch('./pardilho.json',{cache:'no-cache'}).then(r=>r.json()).then(data=>{
 const items=[...data.places],seen=new Set(items.map(x=>norm(x.name)))
 for(const {properties:{k,n}} of data.features)if(n&&['road','path','main'].includes(k)&&!seen.has(norm(n))){items.push({name:n,cat:'Ruas'});seen.add(norm(n))}
 return items.sort((a,b)=>a.name.localeCompare(b.name,'pt'))
 })
 geo.then(items=>{places=items;notice='';draw()}).catch(()=>{geo=null;notice='Pesquisa de lugares indisponível.';draw()})
}
let filters=['','','']
const palette=[['#d5e1d8','#234e44'],['#eddbca','#81432d'],['#dbe3e9','#2b495f'],['#e6dfc7','#65532f'],['#e8dada','#713e49']]
function archive(root,key){
 const item=records.find(r=>r.id===key)
 root.innerHTML='<a href="#arquivo">← Arquivo</a>'
 if(item){
 document.title=item.title+' · Arquivo de Pardilhó'
 el(root,'h1',item.title)
 el(root,'p',[item.type,item.author,item.platform!==item.author?item.platform:'',item.date].filter(Boolean).join(' · '),'byline')
 el(root,'p',item.summary)
 const src=el(root,'a','Consultar original ↗','sourceLink')
 src.href=item.url;src.target='_blank';src.rel='noopener noreferrer'
 const cross=el(root,'div','')
 memoryFeed().then(rows=>{
  if(!cross.isConnected)return
  for(const r of rows.filter(r=>r[8]===key||(r[11]||'').split(',').some(id=>id.trim()===key))){
   const line=el(cross,'div','');line.style.cssText='margin:14px 0;padding:12px 0;border-top:1px solid #bdb29d;color:#25493f'
   el(line,'a','Memórias · '+r[1]+' →').href='#memoria/'+r[2]
   if(r[9]){line.append(document.createElement('br'));el(line,'a','Explorar '+r[9]+' →').href=placeUrl(r[9])}
  }
 }).catch(()=>{})
 const topics=el(root,'div','','topics')
 item.tags.forEach(t=>el(topics,'button',t).onclick=()=>{filters=['','',t];location.hash='arquivo'})
 const related=records.filter(r=>r!==item).map(r=>[r,r.tags.filter(t=>item.tags.includes(t)).length+Number(r.author===item.author)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,4)
 if(related.length){el(root,'h2','Também no arquivo');for(const [r] of related)result(root,r.title,r.type,docUrl(r))}
 return
 }
 root.innerHTML='<a href="#">← Início</a><h1>Arquivo</h1><p>Documentos, imagens e testemunhos sobre Pardilhó, reunidos por tema e por autor.</p><div class="filters"><input type="search" placeholder="Pesquisar nomes, temas ou palavras" aria-label="Pesquisar no arquivo"><select aria-label="Formato"></select><select aria-label="Tema"></select><button>Limpar filtros</button></div><div role="status"></div><div class="shelf"></div>'
 const [q,f,t]=root.querySelectorAll('input,select'),shelf=root.querySelector('.shelf')
 for(const [sel,label,vals] of [[f,'Todos os formatos',records.map(r=>r.type)],[t,'Todos os temas',records.flatMap(r=>r.tags)]]){
 sel.add(new Option(label,''));for(const v of [...new Set(vals)].sort((a,b)=>a.localeCompare(b,'pt')))sel.add(new Option(v,v))
 }
 function draw(){
 filters=[q.value,f.value,t.value]
 const rows=records.filter(r=>matchesText(fields(r),q.value)&&(!f.value||r.type===f.value)&&(!t.value||r.tags.includes(t.value)))
 root.querySelector('[role=status]').textContent=rows.length?rows.length+(rows.length===1?' registo':' registos'):'Sem resultados. Experimenta limpar os filtros.'
 shelf.replaceChildren()
 for(const r of rows){
 const a=el(shelf,'a','','folio');a.href=docUrl(r)
 const title=r.title.replace(/^Memórias de Pardilhó · /,'')
 const words=title.trim().split(/\s+/)
 const fig=el(a,'figure',(words[0][0]+words.at(-1)[0]).toUpperCase())
 fig.setAttribute('aria-hidden','true')
 const [bg,ink]=palette[records.indexOf(r)%palette.length]
 fig.style.backgroundColor=bg;fig.style.color=ink
 if(r.preview){
 const img=new Image()
 img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer'
 img.onload=()=>fig.replaceChildren(img)
 img.onerror=()=>img.remove()
 fig.append(img);img.src=r.preview
 }
 el(a,'em',r.type+(r.type==='Entrevista'?' · Memórias de Pardilhó':r.date?' · '+r.date.slice(0,4):''))
 el(a,'h2',title);el(a,'div',r.summary);el(a,'span',r.author+' ↗')
 }
 }
 ;[q.value,f.value,t.value]=filters
 q.oninput=f.onchange=t.onchange=draw
 root.querySelector('button').onclick=()=>{q.value=f.value=t.value='';draw()}
 draw()
}

const pages={
 arquivo:['Arquivo','','','Entrevistas, artigos e documentos de Pardilhó'],
 rede:['Outros olhares','','','Blogues, fotografias, filmes e exposições sobre Pardilhó'],
 mapa:['Mapa','Mapa','mapa','Ruas, cafés, restaurantes, empresas, património e espaços públicos.'],
 memoria:['Memórias','','','Histórias da vila, dos lugares e de quem os conhece.'],
 dossies:['Dossiês','','','Questões em aberto sobre o território. Cada dossiê começa com perguntas a investigar.'],
 projeto:['O Projeto','','','Pardilhó em Volta de Nós é uma iniciativa independente para conhecer a vila, reunir memórias dispersas e acompanhar as decisões que mudam o território.','Uma fotografia antiga pode ajudar a localizar um caminho. Uma conversa sobre esse caminho pode revelar o que mudou e levantar perguntas sobre o que aí vem. É essa ligação que queremos fazer entre o mapa, a memória e os dossiês.','Este protótipo usa imagens ilustrativas geradas por IA. Os textos são propostas editoriais para discussão.'],
 ribeiras:['As seis ribeiras','Memórias','ria','Que nome se dava à ribeira mais próxima de tua casa? E por onde se chegava à água antes de haver estrada até à margem?','Para contar a história das seis ribeiras, queremos começar pelos percursos de quem as conhece. Uma fotografia, o nome de um barco ou a descrição de um cais podem ajudar a ligar uma memória a um ponto do mapa.'],
 campos:['Entre a terra e a água','Memórias','agua','Onde acabava o campo e começava a margem? Na paisagem que se vê de cima há caminhos que só se conhecem a pé.','Queremos reunir recordações dos caminhos de acesso às terras, dos trabalhos de cada estação e dos nomes que as famílias davam a cada parcela.'],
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
 function schedule(){clearTimeout(timer);if(!paused&&!document.hidden&&!$('#home').hidden&&!document.querySelector('dialog[open]')&&!el.matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&el.matches(':hover')))timer=setTimeout(()=>move(1),delay)}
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
 $('#panel').innerHTML=search?'<input type="search" aria-label="Pesquisar no site" placeholder="Pesquisar no site, arquivo e mapa"><div id="results"></div>':list(['mapa','memoria','dossies','rede','projeto','ribeiras','eco'])
 modal.showModal();document.dispatchEvent(new Event('modal'))
 if(search){
 const input=$('#panel input');input.focus();globalSearch(input,$('#results'))
 }
}
$('#menu').onclick=()=>openPanel(false);$('#search').onclick=()=>openPanel(true)
modal.onclick=e=>{if(e.target.closest('a,button')||e.target===modal)modal.close()}
function route(){
 const closeAtlas=window.closeAtlas
 window.closeAtlas=null
 closeAtlas?.()
 const [id,part]=location.hash.slice(1).split('/')
 const inside=$('#inside'),home=$('#home')
 const active=keys.includes(id)
 home.hidden=active;inside.hidden=!active;inside.innerHTML=''
 document.title=(active?pages[id][0]+' · ':'')+'Pardilhó em Volta de Nós'
 inside.classList.toggle("atlas",id==="mapa")
 inside.classList.toggle('rede',id==='rede')
 inside.classList.toggle('archive',id==='arquivo')
 if(id==='arquivo'){archive(inside,part);inside.focus()}
 else if(id==='projeto'){inside.innerHTML="<style>\n#inside .project-v2{box-sizing:border-box;max-width:1450px;margin:0 auto;padding:0 0 40px;color:#292C2F;font:16px/1.6 DM,system-ui,sans-serif}\n#inside .project-v2 *{box-sizing:border-box}\n#inside .project-v2 h1,#inside .project-v2 h2,#inside .project-v2 h3,#inside .project-v2 p{margin:0;letter-spacing:normal}\n#inside .project-v2 h1,#inside .project-v2 h2{font-family:Georgia,serif;font-weight:400}\n#inside .project-v2 h1{font-size:clamp(38px,5vw,65px);line-height:1.05;color:#fff}\n#inside .project-v2 h2{font-size:29px;line-height:1.2;color:#3D4145}\n#inside .project-v2 h3{font:600 17px/1.4 DM,system-ui,sans-serif;color:#3D4145}\n#inside .project-v2 p{margin-top:12px;font:inherit;max-width:none}\n#inside .project-v2 .project-nav{display:flex;justify-content:flex-start;gap:24px;flex-wrap:wrap;margin:0 0 18px;padding:0 0 10px;border:0;border-bottom:1px solid #bfb198}\n#inside .project-v2 .project-nav button{font:600 15px/1.6 DM,system-ui,sans-serif;color:#3D4145;background:none;border:0;padding:4px 0;cursor:pointer}\n#inside .project-v2 .project-hero{background:#3D4145;color:#fff;padding:clamp(24px,3vw,48px);display:grid;grid-template-columns:1fr 1.3fr;gap:clamp(24px,4vw,64px);align-items:center}\n#inside .project-v2 .project-eyebrow,#inside .project-v2 .project-status{font:400 11px/1.5 DM,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#55595D}\n#inside .project-v2 .project-eyebrow{color:#E1E2E1}\n#inside .project-v2 .project-hero p{font:400 clamp(17px,1.35vw,21px)/1.48 Georgia,serif;max-width:54ch;margin:0} #inside .project-v2 .project-hero p+p{margin-top:12px}\n#inside .project-v2 .project-section{margin-top:30px;border-top:1px solid #bfb198;padding-top:22px;scroll-margin-top:20px}\n#inside .project-v2 .project-items{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-top:15px}\n#inside .project-v2 .project-item{background:#E1E2E1;padding:20px;min-height:130px}\n#inside .project-v2 .project-item p{font-size:14px;margin-top:5px}\n#inside .project-v2 .project-status{display:block;margin-top:8px}\n#inside .project-v2 .project-muted{font-size:12px;color:#626568}\n#inside .project-v2 .project-trans{max-width:none}\n#inside .project-v2 details{border:0;padding:9px 0}\n#inside .project-v2 summary{cursor:pointer;font-weight:600;color:#3D4145}\n#inside .project-v2 details p{font-size:14px;max-width:75ch}\n#inside .project-v2 .project-participar{margin-top:30px;border-top:1px solid #bfb198;padding:22px 0 0;color:#292C2F}\n#inside .project-v2 .project-participar h2{color:#3D4145}\n@media(max-width:980px){#inside .project-v2 .project-items{grid-template-columns:repeat(3,minmax(0,1fr))}}\n@media(max-width:650px){#inside .project-v2{padding:0 0 30px}#inside .project-v2 .project-hero,#inside .project-v2 .project-items{grid-template-columns:1fr}#inside .project-v2 .project-hero{padding:24px;gap:12px}#inside .project-v2 .project-section{margin-top:25px}}\n</style><div class=\"project-v2\"><section class=\"project-hero\" id=\"projeto-sobre\"><div><h1>O Projeto</h1></div><div><p>Pardilhó — Em Volta de Nós reúne e organiza informação sobre a história, o território e as transformações da vila.</p><p>É uma iniciativa individual em desenvolvimento, aberta ao conhecimento de quem vive e conhece Pardilhó.</p></div></section><section class=\"project-section\" id=\"projeto-roadmap\"><h2>O que estamos a construir</h2><p class=\"project-muted\">A carregar atualização…</p><div class=\"project-items\" aria-live=\"polite\"><p>A carregar iniciativas…</p></div></section><section class=\"project-section project-trans\" id=\"projeto-transparencia\"><h2>Transparência</h2><p>Fontes, critérios e ferramentas utilizados no projeto.</p><details><summary>Fontes e referências</summary><p>As referências são apresentadas junto dos conteúdos sempre que disponíveis. Entre as fontes utilizadas estão o OpenStreetMap (cartografia), documentação municipal e o trabalho de investigação local de Marco Pereira. O artigo sobre a Ribeira da Aldeia identifica também o folheto Ribeiras de Pardilhó, da Junta de Freguesia e Ventos da Ria (junho de 2016). <a href=\"https://www.openstreetmap.org/\" target=\"_blank\" rel=\"noopener noreferrer\">OpenStreetMap</a> · <a href=\"https://www.cm-estarreja.pt/\" target=\"_blank\" rel=\"noopener noreferrer\">Município de Estarreja</a>. O catálogo completo de referências está em preparação.</p></details><details><summary>Metodologia</summary><p>Na investigação histórica, distinguimos documentos originais, relatos posteriores e questões ainda por esclarecer. Nos lugares do mapa, avaliamos identidade, localização, limites administrativos, atualidade e concordância entre fontes. Uma ausência de resultados não demonstra que um lugar deixou de existir. A validação territorial automatizada funciona atualmente em modo de análise, sem aprovação ou publicação autónoma.</p></details><details><summary>Inteligência artificial</summary><p>ChatGPT apoia a investigação, redação e desenvolvimento do site. O agente territorial utiliza Google Gemini (Gemini 3.5 Flash-Lite, com Gemini 3.1 Flash-Lite como alternativa configurada). A IA pode produzir erros, referências incorretas ou classificações inadequadas; os seus pareceres não substituem evidência documental. Imagens geradas por IA são ilustrações, não registos históricos.</p></details><details><summary>Financiamento e independência</summary><p>O projeto é uma iniciativa individual independente. Não existe ainda um registo público consolidado de despesas, receitas ou apoios. A informação financeira será publicada quando estiver documentada. A independência editorial implica distinguir informação factual de opinião e identificar eventuais relações relevantes.</p></details><details><summary>Histórico de alterações</summary><p>Dezembro de 2026 — disponibilização do mapa, criação da secção Memórias, implementação da análise territorial assistida por IA, reformulação de O Projeto e integração do roadmap com Google Sheets. A sincronização do roadmap foi testada com sucesso; a publicação de uma alteração efetiva ainda carece de validação.</p></details></section><section class=\"project-participar\" id=\"projeto-participar\"><h2>Participar</h2><p>Partilhar memórias, indicar fontes ou corrigir informação. O mecanismo de contributos está em preparação.</p></section></div>";const grid=inside.querySelector('.project-items'),stamp=inside.querySelector('.project-muted');fetch('./roadmap.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('roadmap');return r.json()}).then(data=>{if(!grid.isConnected)return;if(!Array.isArray(data.items))throw Error('roadmap');grid.replaceChildren();for(const item of data.items){const card=document.createElement('article');card.className='project-item';for(const [tag,value,cls] of [['h3',item.title,''],['p',item.description,''],['span',item.status,'project-status']]){const node=document.createElement(tag);node.textContent=value;if(cls)node.className=cls;card.append(node)}grid.append(card)}if(!data.items.length)grid.textContent='Sem iniciativas públicas de momento.';stamp.textContent='Atualizado em '+data.updated}).catch(()=>{if(grid.isConnected){grid.textContent='Não foi possível carregar as iniciativas.';stamp.textContent='Atualização indisponível'}});inside.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>inside.querySelector('#projeto-'+b.dataset.section)?.scrollIntoView({block:'start'}));inside.focus()}
 else if(id==='rede'){rede(inside);inside.focus()}
 else if(id==='memoria'){memorias(inside,part);inside.focus()}
 else if(id==="mapa"){inside.innerHTML='<h1>Mapa</h1>';let feed;const fieldReady=window.openAtlas?.(inside,()=>feed??=memoryFeed().catch(e=>{feed=null;throw e}))
 const field=inside.querySelector('input')
 if(part&&field)fieldReady?.then(()=>{if(field.isConnected&&field.oninput&&!field.value){try{field.value=decodeURIComponent(part);field.oninput();field.openExact?.()}catch{}}})
 inside.focus()}
 else if(active){
 const [title,category,img,...text]=pages[id]
 inside.innerHTML='<a href="#">← Início</a>'+(category&&id!=='mapa'?'<small>'+category+' · Em preparação</small>':'')+'<h1>'+title+'</h1>'+text.map(t=>'<p>'+t+'</p>').join('')
 if(id==='ria')inside.innerHTML+='<p><a href="https://www.rtp.pt/play/p9869/e624247/a-prova-dos-factos" target="_blank" rel="noopener noreferrer">A Prova dos Factos · RTP, 17 de junho de 2022 ↗</a></p>'
 if(img)inside.innerHTML+='<img src="./'+img+'.webp" alt="">'
 inside.innerHTML+=list(id==='memoria'?group('Memórias'):id==='dossies'?group('Dossiês'):['mapa','memoria','dossies'].filter(k=>k!==id))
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

async function memorias(root,part){
 const pending=el(root,'p','A carregar memórias…')
 let rows=[]
 try{
  rows=await memoryFeed()
 }catch{
  if(root.contains(pending)){pending.textContent='Não foi possível carregar as memórias.';el(root,'button','Tentar novamente').onclick=()=>{root.replaceChildren();memorias(root,part)}}
  return
 }
 if(!root.contains(pending))return
 if(part==='local'){
  let name=''
  try{name=decodeURIComponent(location.hash.split('/')[2]||'')}catch{}
  const matches=rows.filter(r=>r[9]&&r[9].trim()===name.trim())
  if(matches.length)return placePage(root,matches)
 }
 const selected=rows.find(r=>r[2]===part)
 if(selected)return leituraAlbum(root,selected)
 root.innerHTML=`<style>
 #inside .mem-home{max-width:1450px;margin:auto;color:#25493f;font:16px/1.4 DM,sans-serif}
 .mem-home .back{display:inline-block;font-size:14px;margin-bottom:clamp(9px,1.6vh,18px)}
 .mem-home .banner{display:grid;grid-template-columns:1.22fr 1fr;background:#25493f;color:#fff8e9}
 .mem-home .banner>div{align-self:center;padding:clamp(19px,3.8vh,44px) clamp(24px,3vw,48px)}
 #inside .mem-home h1{font:400 clamp(42px,min(4.6vw,7.8vh),72px)/1.06 Georgia,serif;letter-spacing:-.04em;margin:0}
 #inside .mem-home .banner p{font:clamp(16px,1.3vw,19px)/1.45 DM;margin:10px 0 0;max-width:43ch}
 .mem-home figure{position:relative;margin:0;min-height:clamp(155px,24svh,265px)}
 #inside .mem-home figure img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;margin:0}
 .mem-home figcaption{position:absolute;bottom:10px;left:12px;background:#fff9ed;color:#25493f;padding:5px 10px;font-size:13px}
 #inside .mem-home h2{font:400 clamp(25px,2.1vw,33px)/1.12 Georgia,serif;letter-spacing:-.025em;margin:clamp(14px,2.8vh,30px) 0 clamp(10px,1.9vh,18px)}
 .mem-home .paths{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(9px,1vw,16px)}
 .mem-home .path{color:#25493f;background:#dce8dc;padding:clamp(13px,1.25vw,21px);display:flex;flex-direction:column;align-items:start;gap:clamp(7px,1.2vh,13px)}
 .mem-home .path:is(:hover,:focus-visible){box-shadow:inset 0 4px #406b5a}
 .mem-home .path svg{width:24px;height:24px;color:#406b5a}
 .mem-home .path strong{font:400 clamp(20px,1.64vw,26px)/1.1 Georgia,serif;letter-spacing:-.03em}
 .mem-home .path span{font-size:clamp(14px,1.05vw,16px);color:#344e44}
 .mem-home .path b{font-size:14px;margin-top:auto;padding-top:4px}
 .mem-home .archive-link{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:14px;border-block:1px solid #bfb198;margin-top:clamp(14px,2.7vh,26px);padding:12px 0}
 .mem-home .archive-link a,.mem-home a:hover:not(.path){text-decoration:underline;text-underline-offset:4px}
 .mem-home .entries{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 30px;margin-top:22px}
 .mem-home .entry{display:block;border-top:1px solid #bfb198;padding:14px 0}
 .mem-home .entry strong{display:block;font:normal 25px Georgia;margin-bottom:7px}
 #inside .mem-home .entry img{height:clamp(200px,23vw,370px);margin:0 0 10px;display:block}
 .mem-home input{width:100%;padding:14px 15px;border:1px solid #ad9c81;background:#fffaf0;font:17px DM;margin-top:18px;color:#25493f}
 @media(min-width:981px) and (max-height:720px){.mem-home figure{min-height:140px}.mem-home .banner>div{padding-block:16px}.mem-home .path{padding:12px;gap:6px}.mem-home .path svg{width:21px;height:21px}#inside .mem-home h2{margin:14px 0 10px}.mem-home .archive-link{margin-top:12px;padding:8px 0}}
 @media(max-width:980px){.mem-home .paths{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:700px){.mem-home .banner,.mem-home .entries{grid-template-columns:1fr}.mem-home .paths{grid-template-columns:repeat(2,minmax(0,1fr))}.mem-home figure{min-height:155px}.mem-home .path:last-child{grid-column:span 2}}
 @media(min-width:981px){
 .mem-home .screen{display:grid;grid-template-rows:auto minmax(min-content,1fr) auto auto;height:calc(100svh - var(--offset,165px) - 14px);min-height:min-content}
 .mem-home .screen .back{justify-self:start}
 }
 </style><section class="mem-home"></section>`
 const page=root.querySelector('.mem-home')
 const pilot=rows.find(r=>r[8]==='CON-000035')
 const places=[...new Set(rows.map(r=>r[9]).filter(Boolean))]
 const interviews=records.filter(r=>r.type==='Entrevista')
 const photos=records.filter(r=>r.preview&&rows.some(a=>a[8]===r.id)).map(r=>[r.url,r.preview,r.id==='CON-000035'?'Postal dos anos 60 · Marco Pereira':r.title])
 if(pilot)photos.push(['https://www.cde-natacao.pt/l/cde-natacao-marcou-presenca-na-inauguracao-da-ribeira-d-aldeia/','https://7af0a75518.clvaw-cdnwnd.com/f0200fdc95989d20d3034ac55ace0f9d/200000400-b04bbb04be/2022_06_27_Ribeira%20D-Aldeia.JPG?ph=7af0a75518','Junho de 2022 · Clube Desportivo de Estarreja'])
 const events=memEvents(rows)
 const icons=['M3 4H21V20H3Z M3 16L9 10L15 16L18 13L21 16 M15 8h2','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','M12 2A10 10 0 1 1 11.99 2 M12 6V12L17 15','M12 3A4 4 0 1 1 11.99 3 M4 21Q4 14 12 14T20 21','M2 4H22V9H2Z M4 9V21H20V9 M10 13H14','M2 6L9 3L15 6L22 3V18L15 21L9 18L2 21Z M9 3V18 M15 6V21']
 const one=rows.length===1&&pilot
 const count=(n,s,p)=>n+' '+(n===1?s:p)
 const paths=[
 ['historia',1,'Ler histórias',one?'O trabalho e a festa na Ribeira da Aldeia.':'Narrativas sobre a vida na vila.',count(rows.length,'história','histórias')],
 ['lugares',5,'Explorar lugares',one?'Localiza a ribeira e conhece a sua margem.':'Descobre os lugares de Pardilhó no mapa.',count(places.length,'lugar','lugares')],
 ['cronologia',2,'Percorrer o tempo',one?'Três momentos entre os anos 60 e 2016.':'Escolhe uma data e descobre o que aconteceu.',count(events.length,'momento','momentos')],
 ['album',0,'Ver fotografias',one?'Compara a ribeira em duas épocas.':'Imagens de Pardilhó ao longo do tempo.',count(photos.length,'fotografia','fotografias')],
 ['pessoas',3,'Ouvir pessoas','Recordações de quem conhece a vila.',count(interviews.length,'entrevista','entrevistas')]]
 const back=el(page,'a',part?'← Voltar a Memórias':'← Início','back')
 back.href=part?'#memoria':'#'
 if(!part){
  const hero=el(page,'div','','banner'),intro=el(hero,'div','')
  el(intro,'h1','Memórias');el(intro,'p','Histórias da vila, dos lugares e de quem os conhece.')
  const fig=el(hero,'figure',''),img=el(fig,'img','')
  img.alt='Ribeira da Aldeia';img.referrerPolicy='no-referrer'
  img.onerror=()=>{fig.remove();hero.style.gridTemplateColumns='1fr'}
  img.src=records.find(r=>r.id==='CON-000035').preview
  el(fig,'figcaption','Ribeira da Aldeia · anos 60')
  el(page,'h2','O que queres fazer?')
  const grid=el(page,'div','','paths')
  for(const [id,i,title,desc,num] of paths){
   const a=el(grid,'a','','path');a.href='#memoria/'+id
   a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
   el(a,'strong',title);el(a,'span',desc);el(a,'b',num+' →')
  }
  const screen=el(page,'div','','screen')
  screen.append(back,hero,page.querySelector('h2'),grid)
  const fit=()=>screen.style.setProperty('--offset',(screen.getBoundingClientRect().top+window.scrollY)+'px')
  fit()
  const observer=new ResizeObserver(fit)
  observer.observe(document.querySelector('header'))
  observer.observe(screen)
  window.addEventListener('hashchange',()=>observer.disconnect(),{once:true})
  const foot=el(page,'div','Procuras um documento, um vídeo ou a fonte de uma história?','archive-link')
  el(foot,'a','Consultar o Arquivo ↗').href='#arquivo'
  return
 }
 const title=paths.find(p=>p[0]===part)?.[2]||(part==='tradicoes'?'Tradições':'')
 if(!title){el(page,'p','Esta memória não está disponível.');return}
 document.title=title+' · Memórias de Pardilhó'
 el(page,'h1',title)
 if(part==='cronologia'){if(events.length)memTimeline(page,rows,part);else el(page,'p','Ainda não há datas publicadas.');return}
 const search=part==='pessoas'?el(page,'input',''):null
 const list=el(page,'div','','entries')
 function entry(url,name,desc){
  const a=el(list,'a','','entry');a.href=url
  el(a,'strong',name+' →');el(a,'span',desc);return a
 }
 if(search){
  search.placeholder='Pesquisar por nome ou assunto';search.setAttribute('aria-label',search.placeholder)
  search.oninput=()=>{
   list.replaceChildren()
   for(const r of interviews.filter(r=>matchesText(fields(r),search.value)))entry(docUrl(r),r.title.split(' · ').pop(),r.summary)
   if(!list.childElementCount)el(list,'p','Sem entrevistas para esta pesquisa.')
  }
  search.oninput();return
 }
 if(part==='lugares')for(const name of places){
  const box=el(list,'div','')
  const r=rows.find(r=>r[9]===name)
  entryForPlace(box,name,r)
 }
 function entryForPlace(box,name,r){
  const a=el(box,'a','','entry');a.href=placeUrl(name)
  el(a,'strong',name+' →');el(a,'span',r[7]||r[12]||'Explorar o lugar')
  el(box,'a','Localizar no mapa ↗').href='#mapa/'+encodeURIComponent(name)
 }
 if(part==='album')for(const [url,src,caption] of photos){
  const a=el(list,'a','','entry');a.href=url;a.target='_blank';a.rel='noopener noreferrer'
  const img=el(a,'img','');img.alt=caption;img.referrerPolicy='no-referrer';img.src=src
  el(a,'span',caption+' ↗')
 }
 if(part==='historia'||part==='tradicoes')for(const r of rows.filter(r=>part==='historia'||r[3]==='Tradições'))entry('#memoria/'+r[2],r[1],r[12]||r[7]||r[4].slice(0,105)+'…')
 if(!list.childElementCount)el(list,'p','Ainda não há conteúdos publicados nesta secção.')
}

function leituraAlbum(root,row){
 const [,title,slug,category,body,,date,deck,archiveId,place,timeline,links,,url,credit]=row
 const source=records.find(r=>r.id===archiveId)
 const key=category.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
 document.title=title+' · Memórias · Pardilhó'
 root.innerHTML=`<style>
 #inside .album-read{max-width:1160px;margin:auto;color:#302e27;--green:#25493f;--rule:1px solid #bdb29d}
 .album-read .edges{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;border-bottom:var(--rule);padding:13px 0;color:var(--green);font:14px DM,sans-serif}
 .album-read a:hover,.album-read summary:hover{text-decoration:underline;text-underline-offset:4px}
 #inside .album-read small{display:block;color:#855029;font:700 12px DM,sans-serif;letter-spacing:.13em;text-transform:uppercase;margin-top:24px}
 #inside .album-read h1{font:400 clamp(33px,3.55vw,52px)/1.1 Georgia,serif;letter-spacing:-.043em;margin:14px 0 18px;text-wrap:balance}
 #inside .album-read .deck{font:17px/1.5 DM,sans-serif;max-width:60ch;margin:0 0 32px;color:#4f554a}
 .album-read .spread{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);column-gap:6%;align-items:start;grid-template-rows:auto 1fr;margin-bottom:24px}
 .album-read .prose{grid-row:1/3;max-width:60ch}
 #inside .album-read .prose p{font:18px/1.68 Georgia,serif;margin:0 0 1em;text-wrap:pretty}
 #inside .album-read .prose h2{color:var(--green);font:400 26px/1.2 Georgia,serif;letter-spacing:-.02em;margin:28px 0 10px}
 #inside .album-read .prose h2:before{content:'';display:block;width:36px;border-top:2px solid #ac6444;margin-bottom:12px}
 .album-read .prose p:first-child:first-letter{float:left;font:54px/.92 Georgia,serif;padding:5px 8px 0 0;color:var(--green)}
 .album-read figure{background:#fffbef;padding:12px;box-shadow:0 4px 12px #50391a20;transform:rotate(-1.3deg);margin:6px;min-width:0}
 #inside .album-read img{display:block;width:100%;height:auto;margin:0}
 .album-read figcaption{font:12px/1.5 DM,sans-serif;color:#645c4d;padding-top:8px;text-align:left}
 .album-read figcaption a,.album-read details a{text-decoration:underline}
 .album-read .dates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(116px,100%),1fr));gap:14px;margin:28px 0 0;font:14px/1.4 DM,sans-serif}
 .album-read .dates div{border-top:var(--rule);padding:9px 0}
 .album-read .dates b{display:block;color:var(--green);font:23px Georgia,serif;margin-bottom:6px}
 .album-read details{flex:1;min-width:210px;line-height:1.6}
 .album-read summary{cursor:pointer}
 .album-read .more{border-top:var(--rule);font:17px/1.4 Georgia,serif;align-items:start}
 .album-read .more a{flex:1;min-width:200px}
 @media(max-width:760px){.album-read .spread{display:flex;flex-direction:column;gap:22px;align-items:stretch}.album-read figure{order:-1}.album-read .dates{grid-template-columns:repeat(3,minmax(0,1fr));margin:0;gap:9px;font-size:12px}.album-read .dates b{font-size:21px}#inside .album-read .prose p{font-size:18px}}
 </style><article class="album-read">
 </article>`
 const page=root.querySelector('.album-read')
 const top=el(page,'div','','edges')
 el(top,'a','← Memórias / '+category).href='#memoria/'+key
 el(top,'span',Math.ceil(body.trim().split(/\s+/).length/220)+' min de leitura')
 const published=/^\d{4}-\d{2}-\d{2}$/.test(date)?new Date(date+'T12:00:00Z').toLocaleDateString('pt-PT',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}):date
 el(page,'small',[category,place,published].filter(Boolean).join(' · '))
 el(page,'h1',title)
 if(deck)el(page,'p',deck,'deck')
 const spread=el(page,'div','','spread'),prose=el(spread,'div','','prose')
 prose.style.whiteSpace='pre-line'
 for(const p of body.split(/\n\s*\n/)){
  if(slug==='postal-da-ribeira'&&p.startsWith('Há também barcos'))el(prose,'h2','Os barcos e o estaleiro')
  el(prose,'p',p)
 }
 const parts=location.hash.split('/')
 if(parts[2]==='pessoa'&&parts[3]){
  let person=''
  try{person=decodeURIComponent(parts[3])}catch{}
  for(const p of prose.children){
   const i=p.textContent.indexOf(person)
   if(!person||i<0)continue
   const t=p.textContent;p.textContent=t.slice(0,i);el(p,'mark',person);p.append(t.slice(i+person.length))
   requestAnimationFrame(()=>{if(p.isConnected)p.scrollIntoView({block:'center'})});break
  }
 }
 const wide=()=>{spread.style.display='block';spread.style.maxWidth='68ch'}
 if(source?.preview){
  const fig=el(spread,'figure',''),link=el(fig,'a','');link.href=source.url
  const img=el(link,'img','');img.alt=source.title;img.referrerPolicy='no-referrer'
  img.onerror=()=>{fig.remove();wide()};img.src=source.preview
  el(el(fig,'figcaption',''),'a',source.title+' · '+source.author+' ↗').href=source.url
 }else wide()
 if(timeline){
 const dates=el(spread,'div','','dates')
 for(const line of timeline.split('\n')){
 const i=line.indexOf('|');if(i<1)continue
 const item=el(dates,'div','');el(item,'b',line.slice(0,i).trim());item.append(line.slice(i+1).split('|')[0].trim())
 }}
 const external=/^https:\/\/[^\s]+$/i.test(url)
 if(source||credit||external||place){
 const end=el(page,'div','','edges');end.style.borderTop='var(--rule)'
 if(source||credit||external){
 const details=el(end,'details','');el(details,'summary','Fontes e créditos')
 if(credit)el(details,'div',credit)
 if(source)el(details,'a','Ficha no arquivo → ').href=docUrl(source)
 if(external)el(details,'a','Consultar fonte ↗').href=url
 }
 if(place)el(end,'a','Memórias deste lugar →').href=placeUrl(place)
 if(place)el(end,'a','Ver '+place+' no mapa ↗').href='#mapa/'+encodeURIComponent(place)
 }
 const related=(links||'').split(',').map(s=>records.find(r=>r.id===s.trim())).filter(Boolean)
 if(related.length){
 el(page,'small','Também no arquivo');const more=el(page,'div','','edges more')
 for(const r of related)el(more,'a',r.title+' →').href=docUrl(r)
 }
}

function memYear(label){
 const decade=label.match(/^anos\s+(\d\d)\b/i)
 if(decade)return 1900+Number(decade[1])
 const year=label.match(/\b(\d{3,4})\b/)
 if(year)return Number(year[1])
 const century=label.match(/s[ée]c(?:ulo|\.)?\s+([ivx]+)\b/i)
 if(!century)return Infinity
 const nums=[...century[1].toUpperCase()].map(c=>({I:1,V:5,X:10})[c])
 return (nums.reduce((s,n,i)=>s+(n<nums[i+1]?-n:n),0)-1)*100+1
}
function memEvents(rows){
 return rows.filter(r=>r[5]==='Publicado').flatMap(row=>(row[10]||'').split('\n').flatMap(line=>{
  const [date,title,context]=line.split('|').map(s=>s.trim())
  if(!date||!title)return []
  const sentence=row[4].split(/\n+|(?<=[.!?])\s+/).find(s=>s.toLowerCase().includes(date.toLowerCase()))
  return [{date,title,year:memYear(date),row,context:context||sentence||row[7]||row[12]||''}]
 })).sort((a,b)=>a.year-b.year)
}
function memTimeline(parent,rows,active){
 const events=memEvents(rows)
 if(!events.length)return
 const box=el(parent,'section','','mem-time')
 box.setAttribute('aria-label','Cronologia de Pardilhó')
 const css=el(box,'style','')
 css.textContent=`
 .mem-time{--green:#25493f;--rust:#945027;margin:26px 0 0;padding-top:18px;border-top:1px solid #a9a392;min-width:0;color:var(--green)}
 .mem-time .mt-head,.mem-time .mt-controls,.mem-time .mt-links{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
 .mem-time .mt-head{justify-content:space-between}
 #inside .mem-time h2{font:400 32px Georgia,serif;margin:0;letter-spacing:-.03em}
 .mem-time .mt-controls button{border:1px solid #b5ae96;border-radius:50%;font:21px Georgia;min-width:40px;min-height:40px;color:var(--green)}
 .mem-time button:disabled{opacity:.35;cursor:default}
 .mem-time button:focus-visible{outline:2px solid var(--rust);outline-offset:-2px}
 .mem-time .mt-track{display:flex;overflow-x:auto;scrollbar-width:thin;padding:6px 0 12px;margin:12px 0 6px}
 .mem-time .mt-track button{position:relative;flex:1 0 112px;min-width:0;color:var(--green);font:22px Georgia,serif;padding:8px 4px 26px;overflow-wrap:anywhere}
 .mem-time .mt-track button:before{content:'';position:absolute;bottom:9px;left:0;width:100%;height:1px;background:#a9a392}
 .mem-time .mt-track button:after{content:'';position:absolute;bottom:4px;left:50%;width:11px;height:11px;background:#f7efe0;border:1px solid currentColor;border-radius:50%;transform:translateX(-50%);box-sizing:border-box}
 .mem-time .mt-track button[aria-pressed=true],.mem-time button:enabled:hover{color:var(--rust)}
 .mem-time .mt-track button[aria-pressed=true]:after{background:currentColor;box-shadow:0 0 0 4px #f7efe0,0 0 0 5px currentColor}
 .mem-time .mt-panel{background:#eee5d3;border-left:3px solid var(--green);padding:20px clamp(16px,3vw,34px);overflow-wrap:anywhere}
 #inside .mem-time h3{margin:8px 0;font:400 clamp(24px,3vw,34px)/1.12 Georgia,serif}
 #inside .mem-time p{font:18px/1.5 Georgia,serif;margin:8px 0 16px;color:#292b23}
 .mem-time .mt-links{font:14px DM,sans-serif;gap:12px 24px}
 .mem-time .mt-links a{text-decoration:underline}
 .mem-time select{max-width:100%;background:transparent;color:inherit;padding:7px;border:1px solid #a9a392;font:inherit}
 .memorias .mem-editorial{min-width:0}
 @media(max-width:600px){.mem-time .mt-track button{flex-basis:86px;font-size:18px}#inside .mem-time h2{font-size:25px}.mem-time .mt-controls{gap:6px}}
 `
 const head=el(box,'div','','mt-head')
 el(head,'h2','Através do tempo')
 const controls=el(head,'div','','mt-controls')
 const options=[...new Set(events.map(e=>e.row[3]))]
 let filter
 if(options.length>1){
  filter=el(controls,'select','');filter.setAttribute('aria-label','Filtrar por tema')
  el(filter,'option','Todos os temas').value=''
  for(const name of options)el(filter,'option',name).value=name
  filter.onchange=draw
 }
 const arrow=(v,label)=>{const b=el(controls,'button',v);b.setAttribute('aria-label',label);return b}
 const prev=arrow('←','Momento anterior'),count=el(controls,'small',''),next=arrow('→','Momento seguinte')
 const track=el(box,'div','','mt-track'),panel=el(box,'div','','mt-panel')
 panel.setAttribute('aria-live','polite');panel.setAttribute('aria-atomic','true')
 function draw(){
  const list=filter?.value?events.filter(e=>e.row[3]===filter.value):events
  track.replaceChildren()
  let current=0
  const buttons=list.map((e,i)=>{
   const b=el(track,'button',e.date)
   b.setAttribute('aria-label',e.date+' · '+e.title)
   b.onclick=()=>select(i)
   b.onkeydown=ev=>{
    const j={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:list.length-1}[ev.key]
    if(buttons[j]){ev.preventDefault();select(j);buttons[j].focus({preventScroll:true})}
   }
   return b
  })
  function select(i){
   if(!list[i])return
   current=i
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   const rect=buttons[i].getBoundingClientRect(),rail=track.getBoundingClientRect()
   track.scrollLeft+=rect.left-rail.left+(rect.width-rail.width)/2
   prev.disabled=i===0;next.disabled=i===list.length-1;count.textContent=(i+1)+' / '+list.length
   panel.replaceChildren()
   const {row,date,title,context}=list[i]
   el(panel,'small',[date,row[9]||row[3]].join(' · '))
   el(panel,'h3',title)
   if(context)el(panel,'p',context)
   const links=el(panel,'div','','mt-links')
   const read=el(links,'a','Ler memória →');read.href='#memoria/'+row[2];read.title=row[1]
   if(row[9]&&active!=='local')el(links,'a','Explorar o lugar →').href=placeUrl(row[9])
   if(row[9])el(links,'a','Ver no mapa ↗').href='#mapa/'+encodeURIComponent(row[9])
   const source=records.find(r=>r.id===row[8])
   if(source)el(links,'a','Ver no arquivo ↗').href=docUrl(source)
   else if(/^https:\/\/[^\s]+$/i.test(row[13]))el(links,'a','Consultar fonte ↗').href=row[13]
   if(!active)el(links,'a','Cronologia completa →').href='#memoria/cronologia'
  }
  prev.onclick=()=>select(current-1);next.onclick=()=>select(current+1);select(0)
 }
 draw()
}

function placeUrl(name){return '#memoria/local/'+encodeURIComponent(name)}
async function memoryFeed(){
  const response=await fetch('./memorias.json',{cache:'no-store'})
  if(!response.ok)throw Error()
  return (await response.json()).filter(r=>Array.isArray(r)&&r[5]==='Publicado'&&/^[a-z0-9-]+$/.test(r[2]))
}
function placePage(root,rows){
 root.replaceChildren()
 const name=rows[0][9]
 document.title=name+' · Memórias de Pardilhó'
 const page=el(root,'article','','memorias place-read')
 el(page,'style',`
 #inside .place-read{display:block;color:#25493f}
 .place-read a{text-decoration:underline;text-underline-offset:4px}
 .place-read .pbar,.place-read .photos{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap}
 .place-read .pbar{border-bottom:1px solid #bdb29d;padding-bottom:12px;font-size:15px}
 #inside .place-read h1{font:400 clamp(38px,5vw,68px)/1.07 Georgia;letter-spacing:-.04em;margin:22px 0 12px}
 #inside .place-read h2{font:400 29px Georgia;margin:22px 0 12px}
 #inside .place-read p{font:19px/1.5 Georgia;color:#292b23;margin:8px 0 18px}
 .place-read .photos a{flex:1 1 240px;min-width:0;background:#fffbef;padding:10px;font-size:14px;box-shadow:0 3px 9px #50391a18;text-decoration:none}
 #inside .place-read .photos img{display:block;height:clamp(150px,21vw,265px);object-fit:cover;margin:0 0 8px}
 .place-read .entry{display:block;border-top:1px solid #bdb29d;padding:13px 0}
 .place-read .entry:hover,.place-read .photos a:hover{color:#945027}
 `)
 el(page,'style',`
 #inside .place-read .welcome{display:grid;grid-template-columns:1fr 1.12fr;gap:5%;align-items:center;padding:clamp(20px,3vw,42px) 0}
 .place-read .eyebrow{font:700 12px DM;letter-spacing:.13em;color:#8e492c;text-transform:uppercase}
 #inside .place-read .welcome h1{font-size:clamp(36px,4.35vw,64px);margin:14px 0}
 #inside .place-read .welcome p{font-size:clamp(18px,1.45vw,22px);max-width:44ch;margin:16px 0 23px}
 .place-read .primary{display:inline-flex;align-items:center;gap:20px;background:#25493f;color:#fff9e9;padding:14px 19px;font-weight:bold;text-decoration:none}
 .place-read .primary span{font-size:13px;color:#eddfbc;font-weight:400}
 .place-read .cover{padding:9px;background:#fffaf0;box-shadow:0 3px 11px #6444201c;min-width:0}
 #inside .place-read .cover img{display:block;width:100%;height:clamp(215px,19vw,300px);margin:0 0 8px}
 .place-read .cover span{display:flex;justify-content:space-between;font:13px DM;gap:6px;flex-wrap:wrap}
 #inside .place-read .question{margin:0 0 16px}
 .place-read .discover{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
 .place-read .clay{display:grid;grid-template-columns:36px 1fr auto;grid-template-areas:'ic t n' '. d d' '. a a';gap:10px 12px;align-items:center;text-align:left;background:#eed4c4;padding:19px 22px;color:#612f28}
 .place-read .clay:hover,.place-read .clay:focus-visible{box-shadow:inset 4px 0 #88422e}
 .place-read .clay:hover b{text-decoration:underline}
 .place-read .clay svg{grid-area:ic;width:25px;height:25px;color:#88422e}
 .place-read .clay strong{grid-area:t;font:24px/1.1 Georgia;letter-spacing:-.02em}
 .place-read .clay em{grid-area:n;font:14px DM;color:#88422e}
 .place-read .clay span{grid-area:d;font:16px/1.4 DM;color:#553b31}
 .place-read .clay b{grid-area:a;font-size:14px}
 .place-read dialog{width:min(820px,94vw);max-height:88dvh;overflow:auto;color:#25493f;padding:22px}
 .place-read .dismiss{float:right;font-size:24px}
 #inside .place-read dialog h2{margin-top:0}
 .place-read dialog .mem-time{margin-top:0;border:0}
 @media(max-width:800px){#inside .place-read .welcome{grid-template-columns:1fr;gap:18px}.place-read .discover{grid-template-columns:1fr}.place-read .clay{grid-template-columns:25px 1fr auto;padding:15px;gap:8px}.place-read .clay strong{font-size:20px}.place-read .clay span,.place-read .clay em{font-size:13px}#inside .place-read .cover img{height:180px}}
`)
 const bar=el(page,'div','','pbar')
 el(bar,'a','← Todos os lugares').href='#memoria/lugares'
 el(bar,'a','Localizar no mapa ↗').href='#mapa/'+encodeURIComponent(name)
 const pilot=rows.find(r=>r[8]==='CON-000035'&&name==='Ribeira da Aldeia')
 const first=pilot||rows[0]
 const welcome=el(page,'div','','welcome'),intro=el(welcome,'div','')
 el(intro,'div','Memórias de Pardilhó · Lugares','eyebrow')
 el(intro,'h1',name)
 el(intro,'p',pilot?'Uma margem da ria onde se construíam barcos e se descarregavam mercadorias. Em 1973, a procissão de São Pedro chegou até aqui.':first[7]||first[12]||'')
 const read=el(intro,'a',pilot?'Ler a história da ribeira':'Ler a história','primary')
 read.href='#memoria/'+first[2]
 el(read,'span',Math.ceil(first[4].trim().split(/\s+/).length/220)+' min →')
 for(const r of rows.filter(r=>r!==first))el(intro,'a',r[1]+' →','entry').href='#memoria/'+r[2]
 const icons=['M3 4H21V20H3Z M3 16L9 10L15 16L18 13L21 16 M15 8h2','M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20','M12 2A10 10 0 1 1 11.99 2 M12 6V12L17 15','M12 3A4 4 0 1 1 11.99 3 M4 21Q4 14 12 14T20 21','M2 4H22V9H2Z M4 9V21H20V9 M10 13H14','M2 6L9 3L15 6L22 3V18L15 21L9 18L2 21Z M9 3V18 M15 6V21']
 const parts=[]
 function panel(title){
  const d=el(page,'dialog','');d.setAttribute('aria-label',title)
  const close=el(d,'button','×','dismiss');close.setAttribute('aria-label','Fechar');close.onclick=()=>d.close()
  d.addEventListener('click',e=>{if(e.target===d||e.target.closest('a'))d.close()})
  if(title!=='Cronologia')el(d,'h2',title)
  return d
 }
 const album=panel('Fotografias'),photos=el(album,'div','','photos')
 function imageLink(url,src,caption){
  const a=el(photos,'a','');a.href=url;a.target='_blank';a.rel='noopener noreferrer'
  const img=el(a,'img','');img.alt=caption;img.referrerPolicy='no-referrer';img.onerror=()=>img.remove();img.src=src
  el(a,'span',caption+' ↗')
 }
 const sources=records.filter(rec=>rows.some(r=>r[8]===rec.id))
 for(const rec of sources)if(rec.preview)imageLink(rec.url,rec.preview,rec.id==='CON-000035'?'Álbum histórico · Marco Pereira':rec.title)
 if(pilot)imageLink('https://www.cde-natacao.pt/l/cde-natacao-marcou-presenca-na-inauguracao-da-ribeira-d-aldeia/','https://7af0a75518.clvaw-cdnwnd.com/f0200fdc95989d20d3034ac55ace0f9d/200000400-b04bbb04be/2022_06_27_Ribeira%20D-Aldeia.JPG?ph=7af0a75518','Junho de 2022 · Clube Desportivo de Estarreja')

 const total=photos.childElementCount
 if(total){
  const cover=el(welcome,'button','','cover')
  const pic=photos.lastElementChild.querySelector('img').cloneNode()
  pic.onerror=()=>pic.remove();cover.append(pic)
  const cap=el(cover,'span',pilot?'Ribeira da Aldeia, junho de 2022':name)
  el(cap,'b',total===1?'Ver fotografia →':'Ver as '+total+' fotografias →')
  cover.onclick=()=>album.showModal()
  parts.push([0,'Fotografias',total===1?'1 imagem':total+' imagens',pilot?'O postal dos anos 60 e a prova de natação de 2022.':'Imagens de '+name+'.','Ver fotografias',album])
 }else welcome.style.gridTemplateColumns='1fr'
 const events=memEvents(rows)
 if(events.length){
  const d=panel('Cronologia')
  parts.push([2,'Cronologia',events.length===1?'1 momento':events.length+' momentos',pilot?'Da descarga de mercadorias ao parque de merendas.':'As datas que marcaram este lugar.','Percorrer a cronologia',d])
 }
 const people=pilot?['Manuel Dias Bastos','José Duarte da Silva','Diniz Tavares de Matos'].filter(n=>pilot[4].includes(n)):[]
 if(people.length){
  const d=panel('Pessoas')
  for(const n of people)el(d,'a',n+' →','entry').href='#memoria/'+pilot[2]+'/pessoa/'+encodeURIComponent(n)
  parts.push([3,'Pessoas',people.length===1?'1 nome':people.length+' nomes','Os homens que construíam e reparavam barcos no estaleiro.','Conhecer as pessoas',d])
 }
 const related=records.filter(rec=>!sources.includes(rec)&&rows.some(r=>(r[11]||'').split(',').map(s=>s.trim()).includes(rec.id)))
 const count=sources.length+related.length
 if(count){
  const d=panel('Arquivo')
  for(const [label,list] of [['Fontes sobre o lugar',sources],['Também no arquivo de Pardilhó',related]]){
   if(list.length)el(d,'h3',label)
   for(const rec of list)el(d,'a',rec.type+' · '+rec.title+' →','entry').href=docUrl(rec)
  }
  parts.push([4,'Arquivo',count===1?'1 fonte':count+' fontes',pilot?'Um artigo sobre a ribeira, um vídeo e uma entrevista sobre Pardilhó.':'Fontes e documentos relacionados.','Consultar o arquivo',d])
 }
 if(parts.length)el(page,'h2','Para saber mais','question')
 const grid=el(page,'div','','discover')
 for(const [i,title,num,desc,action,d] of parts){
  const card=el(grid,'button','','clay')
  card.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="'+icons[i]+'"/></svg>'
  el(card,'strong',title);el(card,'em',num);el(card,'span',desc);el(card,'b',action+' →')
  card.onclick=()=>{d.showModal();if(i===2&&!d.querySelector('.mem-time'))memTimeline(d,rows,'local')}
 }
}
