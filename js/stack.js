const sheet=document.querySelector('#sheet')
const discipline=['PRODUCT','PRODUCT','GRAPHIC','TYPOGRAPHY','EDITORIAL','EDITORIAL','ILLUSTRATION','APP DESIGN','WEB DESIGN','WEB DESIGN','PRODUCT','BRANDING','BOOK DESIGN','BRANDING']
const words=['CAVE / SHELTER','TOASTER / REDESIGN','TWO / ROBOTS','TYPE / STUDIES','FAMILY / RECIPES','SPREADING / RUMORS','SLEEP / PARALYSIS','RECIPE / FINDER','PLAYFUL / RECORDS','SEOUL / WAYFINDING','SEOUL / BOARD GAME','A PLACE / TO TALK','OBJECTS / ATTACHMENT','DESK / NEST']
let index=Math.max(0,list.findIndex(p=>p.id===location.hash.slice(1)))
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),stage=canvas.parentNode
const still=stage.querySelector('img')
const pages=[],wrap=i=>(i+list.length)%list.length
let scale,extent,running=false,ready=false
function resize(){
 const ratio=stage.clientWidth/600
 extent=Math.ceil(innerWidth/ratio/2)+2
 scale=Math.min(2.25,ratio*devicePixelRatio*1.2,4000/(2*extent))
 canvas.width=2*extent*scale;canvas.height=960*scale
 canvas.style.width=2*extent*ratio+'px';canvas.style.height=960*ratio+'px'
 ctx.setTransform(scale,0,0,scale,canvas.width/2-300*scale,canvas.height/2-375*scale)
 if(ready&&!running)paint(index,0)
}
async function page(k){
 const p=list[k],i=PROJECTS.indexOf(p),num=String(k+1).padStart(2,'0')
 const paper=document.createElement('canvas');paper.width=840;paper.height=1125
 const c=paper.getContext('2d')
 c.scale(3,3);c.translate(0,10)
 // Sample the blank vellum center and brighten it for the printed sheet.
 c.save()
 c.filter='grayscale(1) brightness(1.215)'
 c.drawImage(still,still.naturalWidth*.34,still.naturalHeight*.31,still.naturalWidth*.39,still.naturalHeight*.39,0,0,280,365)
 c.restore()
 c.strokeStyle='#fafafa';c.lineWidth=.75;c.strokeRect(.4,.4,279,364)
 // Grayscale plus screen maps black to the exact ink and white to white.
 c.save()
 c.beginPath();c.rect(94,164,98,105);c.clip()
 c.fillStyle='white';c.fillRect(94,164,98,105)
 const {remote,local}=source(p,'cover.jpg')
 const cover=new Image()
 cover.referrerPolicy='no-referrer'
 cover.src=remote
 try{
 let timer
 try{await Promise.race([cover.decode(),new Promise((_,fail)=>{timer=setTimeout(fail,3500)})])}
 catch{cover.src=local;await cover.decode()}
 finally{clearTimeout(timer)}
 const size=Math.min(cover.width,cover.height)
 c.drawImage(cover,(cover.width-size)/2,(cover.height-size)/2,size,size,94,164,98,105)
 }catch{ c.fillStyle='#222';c.fillText(p.title,98,214) }
 c.globalCompositeOperation='saturation'
 c.fillStyle='#808080';c.fillRect(94,164,98,105)
 c.globalCompositeOperation='screen'
 c.fillStyle='#EF4B3E';c.fillRect(94,164,98,105)
 c.restore()
 c.globalCompositeOperation='multiply'
 function text(s,x,y,size,right=false){
 c.fillStyle='#141414';c.font='bold '+size+'px monospace';c.textAlign=right?'right':'left';c.fillText(s,x,y)
 }
 text(num,12,36,13);c.fillRect(12,43,22,3)
 text(discipline[i],90,37,14);text(p.year,90,53,14);text('[ Z / '+num+' ]',262,27,7,true)
 text('FIG. '+num,88,172,6,true);text('('+p.year+')',94,278,6)
 const lines=[]
 for(const word of p.title.toUpperCase().split(' ')){
 if(lines.length&&lines.at(-1).length+word.length<14)lines[lines.length-1]+=' '+word
 else lines.push(word)
 }
 lines.forEach((s,j)=>text(s,263,307-(lines.length-j-1)*16,15,true))
 text(words[i],263,328,11,true);text('VIEW PROJECT ↗',263,341,8,true)
 pages[k]=paper
}
// Integrate the paper tangent across its width. Its normal controls diffuse light,
// its height controls the projected edge and penumbra on the print underneath.
function draw(k,t,depth){
 const lift=Math.sin(Math.PI*t),travel=Math.pow(t,1.45)
 const x=115+depth*6-(extent+300)*travel,y=318+depth*8-48*lift
 const angle=-.335+.031*depth-.21*lift+.09*t
 const count=t?56:1, step=280/count
 const points=[{x:0,y:0,z:0}]
 let dx=0,z=0
 for(let j=0;j<count;j++){
 const u=(j+.5)/count
 const slope=lift*(1.2*Math.pow(u,2)-.34+.24*Math.sin(6*u-5*t))
 dx+=step*Math.cos(slope);z+=step*Math.sin(slope)
 points.push({x:dx,y:-z*.46,z,slope})
 }
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(1+.045*lift,1+.045*lift)
 ctx.save()
 ctx.translate(-3-29*lift,4+30*lift)
 ctx.beginPath()
 for(const a of points)ctx.lineTo(a.x-a.z*.35,a.y+a.z*.55)
 for(const a of [...points].reverse())ctx.lineTo(a.x-a.z*.35,a.y+365+a.z*.55)
 ctx.closePath();ctx.fillStyle='rgba(24,24,24,'+(.48-.15*lift)+')'
 ctx.filter='blur('+((3+16*lift)*scale)+'px)';ctx.fill();ctx.restore()
 for(let j=0;j<count;j++){
 const a=points[j],b=points[j+1]
 ctx.save()
 ctx.transform((b.x-a.x)/step,(b.y-a.y)/step,0,1,a.x,a.y)
 ctx.drawImage(pages[k],j*step*3,0,step*3,1125,0,-10,step+(j<count-1?.7:0),375)
 if(lift){
 const shade=.31*Math.sin(b.slope)+.11*(1-Math.cos(b.slope))-.045*lift
 ctx.fillStyle=shade>0?'rgba(39,39,39,'+shade+')':'rgba(250,250,250,'+(-shade)+')'
 ctx.fillRect(0,0,step+.05,365)
 }
 ctx.restore()
 }
 ctx.restore()
}
let released=false
const smooth=x=>x*x*(3-2*x)
function metal(u){
 const pull=smooth(Math.min(1,u/.52))
 const slide=smooth(Math.max(0,(u-.46)/.54))
 const bounce=u>.86?Math.sin((u-.86)*Math.PI/.14)*2:0
 const lift=Math.sin(Math.PI*slide)
 const angle=-.335+.79*slide+.13*lift+.015*bounce
 ctx.save()
 ctx.translate(115,318);ctx.rotate(-.335);ctx.translate(60,34-88*pull)
 ctx.rotate(.335)
 const x=115+60*Math.cos(.335)-54*Math.sin(.335),y=318-60*Math.sin(.335)-54*Math.cos(.335)
 ctx.translate((42-x)*slide,(233-y)*slide-31*lift-bounce)
 ctx.rotate(angle)
 ctx.scale(.85,.85)
 // The shorter return wire is behind the stack until it clears the top edge.
 const front=new Path2D('M -11 26 L -11 -35 A 11 11 0 0 1 11 -35 L 11 38 A 9 9 0 0 1 -7 38 L -7 -23')
 const back=new Path2D('M -7 -23 A 6 6 0 0 1 5 -23 L 5 26')
 const edge=(88*pull-34)/.85
 function stroke(w,color,offset=0){
 ctx.save();ctx.translate(offset,0);ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke(front)
 ctx.beginPath();ctx.rect(-18,-60,36,60+edge);ctx.clip();ctx.stroke(back);ctx.restore()
 }
 ctx.save()
 ctx.translate(-2-8*lift,2+10*lift)
 ctx.filter='blur('+scale*(1.6+5*lift)+'px)'
 stroke(5,'#231f2094')
 ctx.restore()
 const light=ctx.createLinearGradient(0,-48,0,48)
 ;['#ecebea','#676663','#bab9b6','#ffffff','#585654','#c4c3c0','#494745','#f3f2ef'].forEach((c,i)=>light.addColorStop(i/7,c))
 stroke(3.6,'#302e2d');stroke(2.7,light);stroke(.95,'#ffffff',.68-.45*lift)
 ctx.restore()
}

function paint(k,t,u=released?1:0,under=wrap(k+1)){
 ctx.clearRect(300-extent,-106,extent*2+3,965)
 if(t>0)draw(wrap(under+1),0,1)
 draw(under,0,1-t)
 if(u===1)metal(1)
 draw(k,t,0)
 if(u<1)metal(u)
}
function info(){
 sheet.href=url(list[index]);sheet.setAttribute('aria-label',list[index].title+' 상세 보기')
 document.querySelector('output').textContent=String(index+1).padStart(2,'0')+' / '+list.length
}
let pending=null, visibleProject=index
function previewProject(target){
 window.dispatchEvent(new CustomEvent("prepareproof",{detail:target}))
 pending=target
 flushPreview()
}
function flushPreview(){
 if(!ready||running||pending===null)return
 const target=pending
 pending=null
 if(target!==index)move(target-index,true)
}
function move(d,preview=false){
 if(!ready||running)return
 running=true
 const next=wrap(index+d),from=d>0?index:next
 const duration=matchMedia('(prefers-reduced-motion:reduce)').matches?0:preview?480:850
 const delay=released||!duration?0:preview?490:840
 const start=performance.now()
 function frame(now){
 const elapsed=Math.max(0,now-start)
 if(elapsed<delay){paint(index,0,elapsed/delay);requestAnimationFrame(frame);return}
 released=true
 const v=duration?Math.min(1,Math.max(0,(elapsed-delay)/duration)):1
 const t=v*v*(3-2*v)
 // Switch the preview on the rendered frame where the moving edge
 // crosses the cover, independent of clip delay and viewport width.
 const turn=d>0?t:1-t
 if(v<1)paint(from,turn,1,d>0?next:index)
 const displacement=(extent+300)*Math.pow(turn,1.45)
 if(visibleProject!==next && (v===1 || (d>0?displacement>=145:displacement<=145))){
  visibleProject=next
  window.dispatchEvent(new CustomEvent('proofchange',{detail:next}))
 }
 if(v<1){requestAnimationFrame(frame);return}
 index=next;running=false;paint(index,0);info()
 history.replaceState(null,'','#'+list[index].id)
 flushPreview()
 }
 requestAnimationFrame(frame)
}
sheet.onclick=e=>{if(running)e.preventDefault()}
addEventListener('resize',resize)
resize();info()
still.decode().then(()=>Promise.all(list.map((_,k)=>page(k)))).then(()=>{ready=true;paint(index,0);flushPreview()})
document.querySelectorAll('nav button').forEach((b,k)=>b.onclick=()=>move(k?1:-1))
onkeydown=e=>{if(document.querySelector('dialog[open]'))return;if(['ArrowDown','ArrowRight'].includes(e.key))move(1);if(['ArrowUp','ArrowLeft'].includes(e.key))move(-1)}
let last=0,start
onwheel=e=>{if(document.querySelector('dialog[open]'))return;if(e.ctrlKey||Math.abs(e.deltaY)<4)return;const now=Date.now();if(now-last>190)move(Math.sign(e.deltaY));last=now}
main.ontouchstart=e=>start=e.touches[0]
main.ontouchend=e=>{const t=e.changedTouches[0],x=start.clientX-t.clientX,y=start.clientY-t.clientY;if(Math.max(Math.abs(x),Math.abs(y))>38){if(e.cancelable)e.preventDefault();move(Math.sign(Math.abs(x)>Math.abs(y)?x:y))}}
