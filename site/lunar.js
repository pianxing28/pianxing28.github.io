// Chapter rules follow the rendered article order. Only existing blocks get a link.
const lunarNavigation=(()=>{
 const phases=[.125,.25,.5,.875]
 const rules=[
  ['.detailHead','intro','作品首页','Overview'],
  ['.screen,.film-screen','media','封面','Cover'],
  ['.veil','stage','互动舞台','Interactive stage'],
  ['.folio-pages','folio'],
  ['.story','story','作品简介','About the work'],
  ['#notebook','notebook','创作笔记','Notebook'],
  ['.collection','gallery'],
  ['.note','notes']
 ]
 function chapters(work){
  if(!work)return Array.from(document.querySelectorAll('header nav a'),a=>({
   el:document.getElementById(a.hash.slice(1)),name:a.textContent,hash:a.hash
  }))
  const items=[]
  for(const el of document.querySelector('article').children){
   const rule=rules.find(([selector])=>el.matches(selector))
   if(!rule)continue
   let [,id,zh,english]=rule
   if(id==='media'&&work.video)[zh,english]=work.video
   if(id==='folio')id+='-'+el.querySelector('[data-book]').dataset.book
   if(id==='gallery'&&items.some(item=>item.id===id))id+='-2'
   const name=zh?t(zh,english):el.querySelector('.heading h2').textContent
   items.push({el,id,name,hash:'#'+work.slug+'/'+id})
  }
  return items
 }
 const make=(tag,cls,parent)=>{
  const el=document.createElement(tag)
  el.className=cls
  parent.append(el)
  return el
 }
 // The second half ellipse is the terminator projected onto the lunar disc.
 function MoonPhaseIcon(parent){
  const ns='http://www.w3.org/2000/svg'
  const svg=document.createElementNS(ns,'svg')
  svg.setAttribute('viewBox','0 0 32 32')
  svg.setAttribute('aria-hidden','true')
  svg.innerHTML='<circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" stroke-width="1.35"/><path fill="currentColor"/>'
  parent.append(svg)
  return p=>{
   const c=Math.cos(2*Math.PI*p),side=p<=.5?1:0
   const arc='M16 2 A14 14 0 0 '+side+' 16 30 A'+(14*Math.abs(c)).toFixed(3)+' 14 0 0 '+(c<0?side:1-side)+' 16 2Z'
   svg.lastChild.setAttribute('d',p<=0||p>=1?'':arc)
  }
 }
 function LunarIndex(nav,items){
  const list=make('div','lunar-list',nav)
  return {list,decorate(a,i){MoonPhaseIcon(a)(phases[i]??i/items.length)}}
 }
 function LunarProgress(nav){
  const draw=MoonPhaseIcon(nav)
  const list=make('div','lunar-list',nav)
  const number=make('span','lunar-number',nav)
  const digits=document.createTextNode('00%')
  number.append(digits)
  let previous=-1
  return {list,update(p){
   p=Math.round(p*1000)/1000
   if(previous===p)return
   previous=p
   draw(p)
   list.style.setProperty('--read',p)
   const value=String(p===1?100:Math.min(99,Math.round(p*100))).padStart(2,'0')+'%'
   if(digits.data!==value)digits.data=value
  }}
 }
 const compact=matchMedia('(max-width:760px), (max-height:480px)')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 let mounted
 function mount(work){
  mounted?.destroy()
  mounted=null
  const items=chapters(work)
  if(!items.length)return
  const nav=make('nav','lunar '+(work?'progress':'index'),document.body)
  const label=work?t('章节目录','Chapters'):t('月相索引','Lunar index')
  nav.setAttribute('aria-label',label)
  const toggle=make('button','lunar-toggle',nav)
  toggle.type='button'
  toggle.setAttribute('aria-label',label)
  toggle.setAttribute('aria-controls','lunar-links')
  const mobileMoon=MoonPhaseIcon(toggle)
  const component=work?LunarProgress(nav):LunarIndex(nav,items)
  const list=component.list
  list.id='lunar-links'
  items.forEach((item,i)=>{
   const a=make('a','lunar-link',list)
   a.href=item.hash
   a.setAttribute('aria-label',item.name)
   component.decorate?.(a,i)
   make('span','lunar-label',a).textContent=item.name
   item.a=a
  })
  const header=document.querySelector('header')
  const controller=new AbortController()
  const on=(target,type,fn,capture=false)=>target.addEventListener(type,fn,{signal:controller.signal,capture})
  function expand(open){
   nav.classList.toggle('open',open)
   toggle.setAttribute('aria-expanded',String(open))
  }
  expand(false)
  on(toggle,'click',()=>expand(!nav.classList.contains('open')))
  on(document,'pointerdown',e=>{if(!nav.contains(e.target))expand(false)})
  on(nav,'focusout',e=>{if(!nav.contains(e.relatedTarget))expand(false)})
  on(nav,'keydown',e=>{
   e.stopPropagation()
   if(e.key==='Escape'){expand(false);toggle.focus({preventScroll:true})}
  })
  let frame=0,dirty=true,limit=0,selected=-1,target=null,animating=false
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)}
  const invalidate=()=>{dirty=true;schedule()}
  const cancel=()=>{target=null;animating=false}
  function measure(){
   dirty=false
   const offset=header.getBoundingClientRect().height+12
   limit=Math.max(0,document.documentElement.scrollHeight-innerHeight)
   const theme=getComputedStyle(main)
   nav.style.setProperty('--page-ink',theme.color)
   nav.style.setProperty('--page-paper',theme.getPropertyValue('--base').trim()||'var(--paper)')
   const height=list.clientHeight
   items.forEach((item,i)=>{
    item.y=i?Math.max(0,Math.min(limit,scrollY+item.el.getBoundingClientRect().top-offset)):0
    item.pos=limit?height*item.y/limit:0

   })
   if(work&&!compact.matches){
    // Only spread markers that would otherwise overlap.
    let prev=-24
    for(const item of items){item.stop=Math.max(prev+24,item.pos);prev=item.stop}
    let next=height+24
    for(const item of items.slice().reverse()){
     item.stop=Math.min(next-24,item.stop)
     next=item.stop
     item.a.style.setProperty('--at',item.stop+'px')
    }
   }
   if(target&&!animating&&Math.abs(scrollY-target.y)>1)window.scrollTo({top:target.y,behavior:'instant'})
  }
  function update(){
   frame=0
   if(dirty)measure()
   const y=Math.min(limit,Math.max(0,scrollY))
   const p=limit&&y>=limit-1?1:limit?y/limit:0
   let i=0
   if(work){
    items.forEach((item,k)=>{if(y+1>=item.y)i=k})
    if(target&&Math.abs(y-target.y)<=1)i=items.indexOf(target)
    component.update(p)
    if(compact.matches)mobileMoon(p)
   }else{
    const line=Math.max(header.offsetHeight+4,innerHeight*.35)
    const film=document.getElementById('films').getBoundingClientRect()
    const positions=items.map(item=>item.el.getBoundingClientRect().top)
    const inverse=!compact.matches?items.map(item=>{
     const rect=item.a.getBoundingClientRect(),mid=rect.top+rect.height/2
     return mid>=film.top&&mid<film.bottom
    }):null
    positions.forEach((top,k)=>{if(top<=line)i=k})
    if(inverse)items.forEach((item,k)=>item.a.classList.toggle('inverse',inverse[k]))
    if(p===1)i=items.length-1
    if(i!==selected)mobileMoon(phases[i])
   }
   if(i!==selected){
    selected=i
    items.forEach(({a},k)=>{
     if(k===i)a.setAttribute('aria-current','location')
     else a.removeAttribute('aria-current')
     a.classList.toggle('past',k<i)
    })
   }
  }
  function jump(hash,smooth){
   target=items.find(it=>it.hash===hash)
   if(!target)return
   animating=true
   measure()
   animating=smooth&&!reduced.matches&&Math.abs(scrollY-target.y)>1
   window.scrollTo({top:target.y,behavior:animating?'smooth':'instant'})
   schedule()
  }
  on(nav,'click',e=>{
   const a=e.target.closest('a')
   if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   e.stopPropagation()
   if(compact.matches){toggle.focus({preventScroll:true});expand(false)}
   if(location.hash!==a.hash)history.pushState(null,'',a.hash)
   jump(a.hash,true)
  })
  on(window,'scroll',()=>{if(target&&!animating&&!dirty&&Math.abs(scrollY-target.y)>2)cancel();schedule()})
  on(window,'scrollend',()=>{
   if(animating){animating=false;invalidate()}
   else if(target&&Math.abs(scrollY-target.y)>2)cancel()
  })
  for(const event of ['wheel','touchstart','pointerdown','keydown'])on(window,event,cancel,true)
  on(window,'resize',invalidate)
  on(compact,'change',()=>{expand(false);invalidate()})
  // ResizeObserver already tracks image-driven size changes.
  on(main,'loadedmetadata',invalidate,true)
  const observer=new ResizeObserver(invalidate)
  for(const el of [document.body,header,main,...items.map(x=>x.el)])observer.observe(el)
  mounted={jump,destroy(){
   controller.abort()
   observer.disconnect()
   cancelAnimationFrame(frame)
   nav.remove()
  }}
  update()
 }
 return {mount,jump(hash){mounted?.jump(hash,false)}}
})()
