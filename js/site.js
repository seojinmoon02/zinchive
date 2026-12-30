const main=document.querySelector('main'),params=new URLSearchParams(location.search||location.hash.slice(1))
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const rays=repeat(12,i=>`<rect x="-8" y="-49" width="16" height="50" transform="rotate(${i*30})"/>`)
const folder=p=>'assets/images/projects/'+p.id+'/'
function source(p,name){
 const key=p.id+'/'+name
 const thumb=name.startsWith('thumb-')
 const id=driveImages[key.replace('thumb-','')]
 const width=thumb?600:name==='cover.jpg'&&!params.has('id')?1200:2200
 const local=thumb||name==='cover.jpg'||p.id==='project-12'||key==='project-08/03.jpg'?'backup/'+key:folder(p)+name
 return {local,remote:id?'https://lh3.googleusercontent.com/d/'+id+'=w'+width:local}
}
function setImage(img,p,name){
 const {local,remote}=source(p,name)
 img.referrerPolicy='no-referrer'
 img.onerror=()=>{img.onerror=null;img.src=local}
 img.src=remote
}
function art(p){
 const {local,remote}=source(p,'cover.jpg')
 return `<div class="art"><img alt="${p.title}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${local}'" src="${remote}"></div>`
}
const url=p=>'project.html?id='+p.id
const list=[...PROJECTS].sort((a,b)=>b.year-a.year || (b.priority||0)-(a.priority||0))
const project=list.find(p=>p.id===params.get('id'))
if(project){
 const p=project,i=list.indexOf(p)
 document.title=p.title+' — zinchive'
 main.innerHTML=`<nav><a href="index.html#${p.id}" class="back" aria-label="포트폴리오로 돌아가기">←</a><span>${i+1} / ${list.length}</span></nav><article class="detail">
  <div class="description">
   <h1>${p.title}</h1>
   <p>${p.description}</p>
   <ol><li>${p.year}</li><li>${p.categories.join(' · ')}</li><li>${p.role}</li></ol>
  </div>
  <div class="media"></div>
 </article>`
 const gallery=main.querySelector('.media')
 const pictures=[]
 // These numbered files duplicate the project's cover in the supplied archive.
 const duplicate={'project-07':3,'project-11':3,'project-13':1}
 const coverId=driveImages[p.id+'/cover.jpg']
 for(let j=0;j<=p.images;j++){
  const name=j===0?'cover.jpg':String(j).padStart(2,'0')+'.jpg'
  if(j>0&&(j===duplicate[p.id]||driveImages[p.id+'/'+name]===coverId&&coverId))continue
  const button=document.createElement('button')
  button.className='photo'
  const img=new Image()
  const n=pictures.length
  img.alt=p.title+' '+(n+1)
  button.setAttribute('aria-label',img.alt+' 확대 보기')
  button.setAttribute('aria-haspopup','dialog')
  img.loading=n<2?'eager':'lazy'
  img.decoding='async'
  img.dataset.file=name
  setImage(img,p,name)
  button.append(img)
  button.onclick=()=>{showPhoto(n);viewer.showModal()}
  pictures.push(button)
 }
 for(let j=1;j<=p.videos;j++){
  const video=document.createElement('video')
  video.controls=true
  video.preload='metadata'
  video.onerror=()=>video.remove()
  video.src=folder(p)+'video-'+String(j).padStart(2,'0')+'.mp4'
  gallery.append(video)
 }
 const viewer=document.createElement('dialog')
 viewer.id='viewer'
 viewer.setAttribute('aria-label',p.title+' 이미지 확대 보기')
 viewer.innerHTML=`<button class="exit" aria-label="닫기" autofocus>×</button>
 <button class="prev" aria-label="이전 이미지">←</button>
 <img alt="" referrerpolicy="no-referrer">
 <button class="next" aria-label="다음 이미지">→</button>
 <output aria-live="polite"></output>`
 document.body.append(viewer)
 const enlarged=viewer.querySelector('img')
 let current=0
 function showPhoto(n){
  current=(n+pictures.length)%pictures.length
  const img=pictures[current].firstElementChild
  enlarged.alt=img.alt
  enlarged.onerror=()=>{enlarged.onerror=null;enlarged.src=source(p,img.dataset.file).local}
  enlarged.src=img.currentSrc||img.src
  viewer.querySelector('output').textContent=(current+1)+' / '+pictures.length
 }
 viewer.querySelector('.exit').onclick=()=>viewer.close()
 viewer.querySelector('.prev').onclick=()=>showPhoto(current-1)
 viewer.querySelector('.next').onclick=()=>showPhoto(current+1)
 if(pictures.length===1){
  gallery.classList.add('single')
  viewer.querySelectorAll('.prev,.next').forEach(b=>b.hidden=true)
 }
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   showPhoto(current+(e.key==='ArrowRight'?1:-1))
  }
 }
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 let start
 enlarged.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
 enlarged.ontouchend=e=>{
  if(!start)return
  const dx=e.changedTouches[0].clientX-start.clientX
  const dy=e.changedTouches[0].clientY-start.clientY
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))showPhoto(current+(dx<0?1:-1))
  start=null
 }
 const columns=[document.createElement('div'),document.createElement('div')]
 columns.forEach(column=>column.className='photo-column')
 const mobile=matchMedia('(max-width:650px)')
 function layoutImages(){
  if(mobile.matches||pictures.length===1){
   gallery.prepend(...pictures)
   columns.forEach(column=>column.remove())
  }else{
   gallery.prepend(...columns)
   pictures.forEach((picture,n)=>columns[n%2].append(picture))
  }
 }
 layoutImages()
 mobile.addEventListener('change',layoutImages)
}else if(location.pathname.endsWith("archive.html")){
 const cats=['All',...new Set(PROJECTS.flatMap(p=>p.categories))]
 main.innerHTML=`<div class="hero"><h1>zinchive<svg viewBox="-50 -50 100 100" fill="#ff5424">${rays}</svg></h1><div class="meta">2022 — 2026 <br><span aria-live="polite"></span></div></div><div class="bar"><div class="filters">${cats.map(c=>'<button>'+c+'</button>').join('')}</div><select aria-label="정렬"><option>최신순 ↓</option><option>오래된순 ↑</option><option>A–Z</option><option>Z–A</option></select></div><div class="grid"></div>`
 const sort=document.querySelector('select'),buttons=document.querySelectorAll('button')
 let cat=cats.includes(params.get('cat'))?params.get('cat'):'All'
 sort.selectedIndex=[0,1,2,3][params.get('sort')]||0
 function render(){
 buttons.forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat))
 const k=sort.selectedIndex,items=list.filter(p=>cat==='All'||p.categories.includes(cat))
 if(k===1)items.sort((a,b)=>a.year-b.year)
 if(k>1)items.sort((a,b)=>(k===2?1:-1)*a.title.localeCompare(b.title,'en'))
 document.querySelector('.meta span').textContent=String(items.length).padStart(2,'0')+' / 12 Projects'
 document.querySelector('.grid').innerHTML=items.map(p=>`<a href="${url(p)}">${art(p)}<div class="caption">${p.title}<span>${p.year}</span></div><small>${p.categories.join(' · ')}</small></a>`).join('')
 }
 function update(){render();history.replaceState(null,'','#cat='+encodeURIComponent(cat)+'&sort='+sort.selectedIndex)}
 buttons.forEach(b=>b.onclick=()=>{cat=b.textContent;update()})
 sort.onchange=update;render()
}
