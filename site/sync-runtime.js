// Applies the approved editing draft to the live portfolio while preserving its interactions.
(()=>{
 const data=window.PIANXING_SYNC
 if(!data)return
 const textByPosition={}
 for(const [key,value] of Object.entries(data.texts)){
  const bits=key.split('|')
  textByPosition[bits.slice(0,4).join('|')]=value
 }
 const pathOf=(node,root)=>{const parts=[];while(node!==root){const parent=node.parentNode,siblings=node.nodeType===3?parent.childNodes:parent.children;parts.unshift((node.localName||'text')+Array.prototype.indexOf.call(siblings,node));node=parent}return parts.join('/')}
 const keyFor=(node,value)=>{
  const el=node.parentElement,main=document.querySelector('main'),root=el.closest('#moon,header,footer,dialog,main')
  if(!root)return null
  let scope=root===main?(document.body.dataset.project||'home'):root.localName==='dialog'?(root.classList.contains('index-view')?'index':root.classList.contains('reading')?'excerpt':root.querySelector('.cinema')?.dataset.slug||'gallery'):root.id||root.localName
  let state=''
  const feature=el.closest('.feature,.strip,.position')
  if(feature){const href=feature.querySelector('h1 a')?.getAttribute('href');state=href?.slice(1)||''}
  const comment=el.closest('.comment,.leaf')
  if(comment)state=String([...document.querySelectorAll('[data-leaf]')].findIndex(x=>x.getAttribute('aria-pressed')==='true'))
  const lang=document.documentElement.lang==='en'?1:0
  return `${lang}|${scope}|${state}|${pathOf(node,root)}|${value}`
 }
 // In the editor, expose the baseline without writing over live input.
 const editing=document.currentScript.hasAttribute('data-editor')
 const lookup=k=>data.texts[k]??textByPosition[k?.split('|').slice(0,4).join('|')]
 if(editing)window.pianxingEditorBaseline=lookup
 const applyText=()=>{
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
  let node
  while(node=walker.nextNode()){
   if(!node.data.trim()||node.parentElement.closest('portfolio-editor'))continue
   const v=lookup(keyFor(node,node.data))
   if(v!==undefined)node.data=v
  }
 }
 const apply=()=>{
  if(!editing)applyText()
  for(const img of document.querySelectorAll('img,video[poster]')){
   const attr=img.matches('video')?'poster':'src',src=img.getAttribute(attr),next=data.images[src]
   if(next)img.setAttribute(attr,next)
  }
 }
 let scheduled=false
 const schedule=()=>{if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;apply()})}
 new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true})
 apply()
 window.addEventListener('hashchange',schedule)
})()
