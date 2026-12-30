const main=document.querySelector('main'),params=new URLSearchParams(location.search||location.hash.slice(1))
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const rays=repeat(12,i=>`<rect x="-8" y="-49" width="16" height="50" transform="rotate(${i*30})"/>`)
const folder=p=>'assets/images/projects/'+p.id+'/'
function source(p,name){
 const key=p.id+'/'+name
 const thumb=name.startsWith('thumb-')
 const id=driveImages[key.replace('thumb-','')]
 const width=thumb?600:name==='cover.jpg'?1200:2200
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
const list=[...PROJECTS].sort((a,b)=>b.year-a.year)
const project=list.find(p=>p.id===params.get('id'))
if(project){
 const p=project,i=list.indexOf(p),next=list[(i+1)%list.length]
 document.title=p.title+' — zinchive'
 main.innerHTML=`<nav><a href="index.html#${p.id}" class="back" aria-label="포트폴리오로 돌아가기">←</a><span>${i+1} / ${list.length}</span></nav><article class="detail">
  <div class="description">
   <h1>${p.title}</h1>
   <p>${p.description}</p>
   <ol><li>${p.year}</li><li>${p.categories.join(' · ')}</li><li>${p.role}</li></ol>
  </div>
  <div class="media">${art(p)}</div>
 </article><nav><a href="index.html#${p.id}" class="back" aria-label="포트폴리오로 돌아가기">←</a><a href="${url(next)}">${next.title} →</a></nav>`
 for(const video of [false,true])for(let j=1;j<=(video?p.videos:p.images);j++){
 const el=document.createElement(video?'video':'img')
 if(!video){el.loading='lazy';el.decoding='async'}
 el.controls=true;el.alt=p.title+' '+j;el.preload='metadata'
 el.onerror=()=>el.remove()
 if(!video)setImage(el,p,String(j).padStart(2,'0')+'.jpg')
 else el.src='assets/images/projects/'+p.id+'/'+(video?'video-':'')+String(j).padStart(2,'0')+(video?'.mp4':'.jpg')
 document.querySelector('.media').append(el)
 }
 const gallery=main.querySelector('.media')
 const pictures=[...gallery.querySelectorAll(':scope > .art, :scope > img')]
 const columns=[document.createElement('div'),document.createElement('div')]
 columns.forEach(column=>column.className='photo-column')
 const mobile=matchMedia('(max-width:650px)')
 function layoutImages(){
  if(mobile.matches){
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
