// Applies translated text and artwork URLs once, then limits updates to changed DOM regions.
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
  if(feature){
   const href=feature.querySelector('h1 a')?.getAttribute('href')||document.querySelector('.feature h1 a')?.getAttribute('href')
   state=href?.slice(1)||''
  }
  const comment=el.closest('.comment,.leaf')
  if(comment)state=String([...document.querySelectorAll('[data-leaf]')].findIndex(x=>x.getAttribute('aria-pressed')==='true'))
  const lang=document.documentElement.lang==='en'?1:0
  return `${lang}|${scope}|${state}|${pathOf(node,root)}|${value}`
 }
 const editing=document.currentScript.hasAttribute('data-editor')
 const lookup=k=>{
  const pos=k?.split('|').slice(0,4).join('|')
  const saved=data.texts[k]??textByPosition[pos]
  if(saved!==undefined)return saved
  // A removed Borrowed Blade notebook caption must not reappear in English.
  if(/^1\|blade\|[0-3]\|/.test(pos)&&textByPosition['0'+pos.slice(1)]==='')return ''
 }
 if(editing)window.pianxingEditorBaseline=lookup
 const apply=root=>{
  if(!editing){
   const nodes=[]
   if(root.nodeType===3)nodes.push(root)
   else{
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
    let node
    while(node=walker.nextNode())nodes.push(node)
   }
   for(const node of nodes){
    if(!node.data.trim()||node.parentElement?.closest('portfolio-editor'))continue
    const value=lookup(keyFor(node,node.data))
    if(value!==undefined)node.data=value
   }
  }
  if(root.nodeType!==1&&root.nodeType!==9)return
  if(root.matches?.('img,video[poster]'))updateImage(root)
  root.querySelectorAll?.('img,video[poster]').forEach(updateImage)
 }
 const updateImage=img=>{
  if(img.closest('[data-slide]'))return
  const attr=img.matches('video')?'poster':'src',src=img.getAttribute(attr),next=data.images[src]
  if(next)img.setAttribute(attr,next)
 }
 apply(document.body)
 let scheduled=false,added=new Set()
 const observer=new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes)if(node.nodeType===1||node.nodeType===3)added.add(node)
  if(scheduled)return
  scheduled=true
  queueMicrotask(()=>{
   scheduled=false
   const roots=[...added];added.clear()
   roots.filter(root=>root.isConnected).forEach(apply)
  })
 })
 observer.observe(document.body,{childList:true,subtree:true})
})()
