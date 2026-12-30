const drawer=document.createElement('dialog')
drawer.id='work-index'
drawer.setAttribute('aria-label','연도별 프로젝트')
drawer.innerHTML='<div class="index-head">INDEX<button aria-label="닫기" autofocus>×</button></div>'
for(const year of new Set(list.map(p=>p.year))){
 const group=document.createElement('section')
 group.innerHTML='<h2>'+year+'</h2>'
 for(const work of list.filter(p=>p.year===year)){
  const link=document.createElement('a')
  link.href=url(work)
  link.textContent=work.title
  if(project===work)link.setAttribute('aria-current','page')
  if(typeof previewProject==='function'){
   let timer
   const cancel=()=>clearTimeout(timer)
   link.onpointerenter=e=>{
    if(e.pointerType==='mouse')timer=setTimeout(()=>{if(drawer.open)previewProject(list.indexOf(work))},85)
   }
   link.onpointerleave=cancel
   link.onfocus=()=>{if(link.matches(':focus-visible'))previewProject(list.indexOf(work))}
   drawer.addEventListener('close',cancel)
  }
  group.append(link)
 }
 drawer.append(group)
}
document.body.append(drawer)
const triggers=document.querySelectorAll('.open-index')
for(const trigger of triggers){
 trigger.setAttribute('aria-controls',drawer.id)
 trigger.setAttribute('aria-haspopup','dialog')
 trigger.onclick=()=>{drawer.showModal();drawer.scrollTop=0}
}
drawer.querySelector('button').onclick=()=>drawer.close()
drawer.onclick=e=>{if(e.clientX>=drawer.getBoundingClientRect().right)drawer.close()}
window.addEventListener('pagehide',()=>drawer.close())

if(typeof previewProject==='function'){
 const proofs=document.createElement('aside')
 proofs.id='proofs'
 proofs.setAttribute('aria-label','프로젝트 미리보기')
 document.querySelector('.stage').append(proofs)
 const cache=new Map()
 function prepare(k){
  if(cache.has(k))return cache.get(k)
  const p=list[k]

  const figure=document.createElement('figure')
  figure.innerHTML=art(p)
  for(const name of p.preview){
   const cell=document.createElement('div')
   cell.className='sample'
   const img=new Image()
   img.alt=p.title+' 미리보기'
   setImage(img,p,name)
   cell.append(img)
   figure.append(cell)
  }
  figure.insertAdjacentHTML('beforeend',`<figcaption><span>${p.title}</span><span>${p.year}</span></figcaption>`)
  cache.set(k,figure)
  return figure
 }
 function display(k){
  if(proofs.dataset.id===list[k].id)return
  proofs.dataset.id=list[k].id
  proofs.replaceChildren(prepare(k))
 }
 triggers.forEach(el=>el.addEventListener('click',()=>display(visibleProject)))
 window.addEventListener('prepareproof',e=>prepare(e.detail))
 window.addEventListener('proofchange',e=>{if(drawer.open)display(e.detail)})
}
