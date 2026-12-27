const $ = q => document.querySelector(q)
const main = $('main'), dialog = $('dialog'), stage = $('#stage')
const notebookWorks = ['blade','qing','hills','hamlet','enough'].map(findWork)
const featured = ['blade','hills','hamlet','qing','outrun'].map(findWork)
const frames = [
 [[665,'白衣','In white'],[652,'月下','Under the moon'],[662,'对峙','The encounter']],
 [[212,'田埂','Rice fields'],[234,'河岸','Riverbank'],[219,'灶台','The kitchen']],
 [['hamlet-light','舞台','Stage'],[269,'化妆间','Dressing room'],[273,'天台','Rooftop']],
 [[189,'雪夜','Snowy night'],[194,'春庭','Courtyard'],[188,'诀别','Farewell']],
 [['outrun-scene','场景','Scene'],['outrun-map','地图','Map']]
]
const stillPreviews = {}
let frame=0
let en = Number(new URLSearchParams(location.search).get('lang')==='en')
let slide=0, gallery=[], current=0, active, page='', originScroll=0
const t = (zh,english)=>en?english:zh
const author = ()=>t('片杏','Jingwen XIONG')
const label = pair => pair[en]
const src = n => {
 const path='media/'+n+'.webp'
 return window.PIANXING_SYNC?.images[path] || path
}
const foldSrc = i => src(i===1?249:frames[i][0][0]).replace(/\.webp$/,'-fold.webp')
const phases = {
 works:[.16,.285,.42,.58,.84],
 films:.36, games:.58, archive:.75,
 outrun:.23,canary:.4,twins:.55,limitless:.68,nightshift:.84,wok:.345,vr:.5,
 blade:.25, qing:.5, hills:.67, hamlet:.84, enough:.14,
 faces:.32, mix:.46, wedding:.62, rock:.89, uncle:.75
}
let moonUpdate=0
function updateMoon(){
 cancelAnimationFrame(moonUpdate)
 moonUpdate=requestAnimationFrame(()=>{
  if(dialog.open){
   if(dialog.classList.contains('index-view'))moon.set(.035)
   return
  }
  if(active){moon.set(phases[active.slug]);return}
  const top=$('header').offsetHeight
  const cutoff=Math.max(top+4,innerHeight*.35)
  let section='works'
  for(const group of categories){
   if(document.getElementById(group.id).getBoundingClientRect().top<=cutoff)section=group.id
  }
  if(scrollY>0&&innerHeight+scrollY>=document.documentElement.scrollHeight-2)section='archive'
  const selected=$('nav [aria-current]')
  if(selected?.hash!=='#'+section){
   selected?.removeAttribute('aria-current')
   $('nav a[href="#'+section+'"]').setAttribute('aria-current','location')
  }
  moon.set(section==='works'?phases.works[slide]:phases[section])
 })
}
window.addEventListener('scroll',()=>{if(!active&&!dialog.open)updateMoon()},{passive:true})
window.addEventListener('resize',updateMoon)
dialog.addEventListener('close',updateMoon)
const teasers = [
 ['北宋末年，魏诃丘一心想回家过年。镖局里的一桩旧事，又将他卷回江湖。','Wei Heqiu wants to be home for the New Year. An old debt draws him back into the world of wandering warriors.'],
 ['我带着摄影机回到母亲长大的永修。站在修水边，却认不出记忆里的那条河了。','I returned with my camera to the village where my mother grew up. I could barely recognise the river I remembered.'],
 ['上海，一场《哈姆雷特》的排练。恩师坠台后，年轻的演员收到了一份来自鬼魂的契约。','In Shanghai, an actor rehearses Hamlet. After his mentor falls from the stage, a ghost offers him a contract.'],
 ['春日庭院里，他们一起放过一只纸鸢。那时她还不知道，眼前的青年将成为皇帝。','They flew a kite together one spring. She did not know the young man beside her would become emperor.'],
 findWork('outrun').description
]
const preview = file => document.documentElement.hasAttribute('data-previews') ? 'preview/'+file : file
const picture = (id,alt,eager=false,small=false) => `<img src="${small?preview(src(id)):src(id)}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
const play = '<i class="play" aria-hidden="true"></i>'
function filmControl(w,index,attrs,content,fallback){
 const url=filmUrl(w.slug,index)
 return url
  ? `<a ${attrs} href="${url}" target="_blank" rel="noopener noreferrer">${content}</a>`
  : `<button type="button" ${attrs} ${fallback??`data-play="${w.slug}" data-film-index="${index}"`}>${content}</button>`
}
function filmLabel(w,index){
 const [,cn,eng,duration]=films[w.slug][index]
 return t('播放','Play ')+label(w.title)+' · '+t(cn,eng)+' · '+duration
}
function filmActions(w){
 return films[w.slug].map(([,cn,eng,duration],i)=>filmControl(w,i,'class="film-action"',
  `${play}${t('播放','Play ')}${t(cn,eng)}<time>${duration}</time>`)).join('')
}
function card(w){
 return `<div class="work">
  <div class="frame">${picture(w.cover,'',false,true)}</div>
  <div class="caption"><h3><a href="#${w.slug}">${label(w.title)}</a></h3>
  ${w.video?filmControl(w,0,`class="watch" aria-label="${filmLabel(w,0)}" title="${filmLabel(w,0)}"`,play):''}
  <span>${label(w.genre)}</span></div>
  <small>${w.title[1-en]}</small>
  ${films[w.slug]?.slice(1).map(([,cn,eng,duration],i)=>filmControl(w,i+1,'class="card-film"',
   `${play}${t(cn,eng)} <time>${duration}</time>`)).join('')||''}</div>`
}
function collection(group){
 return `<section class="block category" id="${group.id}">${heading(group.id,...group.name)}
  <div class="shelf">${group.items.map(slug=>card(findWork(slug))).join('')}</div>
 </section>`
}
function publicationPages([id,count,,,numbers]){
 return Array.from({length:count},(_,i)=>'pages/'+id+'-'+(numbers?.[i]??i+1)+'.webp')
}
function pageList(w){
 return (publications[w.slug]||[]).map(book=>{
  const [id,count,cn,eng]=book
  const pages=publicationPages(book)
  return `<section class="folio-pages">${heading(id,cn,eng)}
  <div class="book-info">PDF　/　${count} ${t('页',count===1?'page':'pages')}　·　${t('点击页面放大阅读','Select a page to enlarge')}</div>
  ${pages.map((file,i)=>`<button data-book="${id}" data-page="${i}"><img style="aspect-ratio:auto ${id==='outrun'?'8/3':id==='wok'&&!i?'1.414':id==='wok'||id==='limitless'?'2':'16/9'}" loading="lazy" decoding="async" src="${preview(file)}" alt="${t(cn,eng)} · ${i+1} / ${count}"></button>`).join('')}</section>`
 }).join('')
}
function heading(id,zh,eng){
 return `<div class="heading"><h2>${t(zh,eng)}</h2><small>${t(eng,zh)}</small><i></i></div>`
}
function home(){
 return `<section class="hero" id="works" aria-label="${t('精选作品','Selected works')}">
  <div class="folio">
  <div class="feature" aria-live="polite"></div>
  <div class="folds">${featured.map((w,i)=>`<button data-slide="${i}" class="fold" aria-label="${label(w.title)}"><img src="${i===slide?src(frames[i][0][0]):foldSrc(i)}" alt="" decoding="async"${i===slide?' fetchpriority="high"':''}><span>${label(w.title)}</span></button>`).join('')}</div>
  </div>
  <div class="under">
    <div class="stepper"><button data-step="-1" aria-label="${t('上一部','Previous work')}"></button><span class="position"></span><button data-step="1" aria-label="${t('下一部','Next work')}"></button></div>
    <div class="strip"></div>
  </div>
 </section>
 ${categories.map(collection).join('')}`
}
function showSlide(i){
 slide=(i+featured.length)%featured.length
 const w=featured[slide]
 $('.feature').innerHTML=`<div class="intro">
 <small>${label(w.genre)}</small>
 <h1 class="${w.slug}"><a href="#${w.slug}">${label(w.title)}</a></h1>
 <em>${w.slug==='outrun'?author():w.title[1-en]}</em>
 <p>${label(teasers[slide])}</p>
 <div class="actions">
 ${w.video?filmActions(w):`<button data-gallery="0">${t('浏览原画','View artwork')}</button>`}
 <a class="details-link" href="#${w.slug}">${t('作品详情','Project details')}</a></div></div>`
 document.querySelectorAll('[data-slide]').forEach((b,j)=>{
  b.setAttribute('aria-pressed',slide===j)
  b.classList.toggle('still',slide===j)
  b.setAttribute('aria-label',label(featured[j].title)+(slide===j?t('，打开详情',', open details'):''))
  const img=b.querySelector('img')
  img.fetchPriority=slide===j?'high':'auto'
  if(slide!==j&&img.getAttribute('src')!==foldSrc(j))img.src=foldSrc(j)
 })
 $('.position').innerHTML=`<b>${String(slide+1).padStart(2,'0')}</b><i style="--offset:${slide*100}%"></i>05`
 $('.strip').innerHTML=`<small>${t('选帧','Stills')}</small>${frames[slide].map(([id,cn,eng],n)=>`<button data-frame="${n}">${t(cn,eng)}</button>`).join('')}<button class="go-note" data-read>${t('翻开手记','Read notes')}</button>`
 if(!notebookWorks.includes(w))$('.strip .go-note').remove()
 showFrame(0)
}
function showFrame(n){
 frame=n
 let img=$('.still img')
 const next=src(frames[slide][frame][0])
 if(img.getAttribute('src')!==next||!img.naturalWidth){
  const tiny=stillPreviews[next]
  if(tiny){
   // Replace the element so an older pending download cannot keep its pixels on screen.
   const fresh=img.cloneNode(false)
   fresh.removeAttribute('src')
   fresh.style.background='center / cover no-repeat url('+tiny+')'
   fresh.onload=()=>fresh.style.background=''
   fresh.onerror=()=>{fresh.onerror=null;fresh.src=tiny}
   fresh.src=next
   img.replaceWith(fresh)
   img=fresh
  }else img.src=next
 }
 document.querySelectorAll('[data-frame]').forEach((b,j)=>b.setAttribute('aria-pressed',n===j))
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)img.animate([{opacity:.6},{opacity:1}],{duration:500})
}
let noteIndex=0, leaf=0
function showNote(i){
 noteIndex=i
 updateMoon()
 const study=studies[i], w=notebookWorks[i]
 $('#notebook').innerHTML=`<div class="leaf"></div>
 <div class="annotation">
 <small>${label(w.title)}　/　${label(w.genre)}</small>
 <h3>${label(study.title)}</h3>
 <div class="steps">${study.steps.map((s,j)=>`<button data-leaf="${j}">${s[1+en]}</button>`).join('')}</div>
 <div aria-live="polite" class="comment"></div>
 ${active?'':`<a href="#${w.slug}">${t('进入作品','View project')}</a>`}
 </div>`
 turnLeaf(0)
}
function turnLeaf(n){
 leaf=n
 const study=studies[noteIndex], step=study.steps[n], id=step[0]
 const comparison=Array.isArray(id)
 document.querySelectorAll('[data-leaf]').forEach((b,j)=>b.setAttribute('aria-pressed',n===j))
 $('.comment').innerHTML=`<p>${step[3+en]}</p>${comparison||id===175?`<small>${label(study.credit)}</small>`:''}
 ${id===175?`<button class="read-page" data-text>${t('阅读文字版','Read in Chinese')}</button>`:''}`
 $('.leaf').innerHTML=comparison?`<div class="compare">
 ${picture(id[0],t('现实','Reality'),true)}${picture(id[1],t('梦境','Dream'),true)}
 <div class="line"><i></i></div>
 <input type="range" aria-label="${t('现实画面占比','Reality visible')}" min="0" max="100" value="50">
 <span>${t('现实','Reality')}</span><span>${t('梦境','Dream')}</span></div>`
 :`<button class="print ${[170,174,175].includes(id)?'paper':''}" data-enlarge aria-label="${t('放大查看','Enlarge')} ${step[en+1]}">${picture(id,step[en+1],true)}<i aria-hidden="true">＋</i></button>`
}
document.addEventListener('input',e=>{
 if(e.target.matches('.compare input')){
  const pane=e.target.parentNode
  pane.style.setProperty('--reveal',e.target.value+'%')
  pane.querySelector('span').hidden=e.target.value<20
  pane.lastElementChild.hidden=e.target.value>80
 }
})
const magazinePages=Array.from({length:10},(_,i)=>'pages/faces-magazine-'+(i+1)+'.webp')
let magazinePage=0
function magazine(){
 return `<section class="collection" id="faces-magazine" aria-label="${t('电子杂志','Digital magazine')}">${heading('','图册','Gallery')}
 <div class="magazine-controls">
   <button type="button" data-magazine-step="-1">${t('← 上一跨页','← Previous')}</button>
   <output aria-live="polite"></output>
   <button type="button" data-magazine-step="1">${t('下一跨页 →','Next →')}</button>
 </div>
 <button type="button" class="magazine-spread" data-magazine-open aria-label="${t('放大阅读','Enlarge spread')}">
   <img loading="lazy" decoding="async" width="2676" height="1684" alt="">
 </button></section>`
}
function showMagazine(index){
 const reader=$('#faces-magazine')
 if(!reader)return
 magazinePage=Math.max(0,Math.min(index,magazinePages.length-1))
 const previous=reader.querySelector('img')
 const spread=previous.cloneNode(false)
 const file=magazinePages[magazinePage]
 spread.src=preview(file)
 if(spread.getAttribute('src')!==file)spread.onerror=()=>{spread.onerror=null;spread.src=file}
 spread.alt=t('天生多面 · 跨页 ','SHE of Thousand Faces · Spread ')+(magazinePage+1)
 previous.replaceWith(spread)
 reader.querySelector('output').textContent=(magazinePage+1)+' / '+magazinePages.length
 reader.querySelector('[data-magazine-step="-1"]').disabled=magazinePage===0
 reader.querySelector('[data-magazine-step="1"]').disabled=magazinePage===magazinePages.length-1
 if(index!==0)spread.animate?.([{opacity:.55,transform:'translateX(5px)'},{opacity:1,transform:'translateX(0)'}],
  {duration:matchMedia('(prefers-reduced-motion: reduce)').matches?0:220})
}
function detailScreen(w){
 if(w.slug==='hamlet')return hamletStage()
 const poster=picture(w.cover,label(w.title),true)
 if(!w.video)return `<button class="screen" data-gallery="0">${poster}</button>`
 const primary=filmControl(w,0,'class="screen"',
  `${poster}<span>${play}${label(w.video)}　${w.duration}</span>`)
 const secondary=films[w.slug].slice(1).map(([,cn,eng,duration],i)=>
  filmControl(w,i+1,'class="film-action"',`${play}${t(cn,eng)}<time>${duration}</time>`)).join('')
 return secondary?`<div class="film-screen">${primary}<div class="actions film-alternatives">${secondary}</div></div>`:primary
}
function detail(w){
 const group=categoryFor(w)
 const next=findWork(group.items[(group.items.indexOf(w.slug)+1)%group.items.length])
 const back=group.id
 if(group.id==='archive'&&w.slug!=='faces'){
  return `<article class="pending"><a class="back" href="#archive">${t('返回','Back to ')+label(group.name)}</a>
   <div><small>${label(w.title)}</small><h1>${t('正在施工','Under construction')}</h1></div></article>`
 }
 const groups=w.sections||[[0,'图册','Gallery']]
 const photos=w.slug==='faces'?magazine():groups.map(([start,cn,eng],i)=>{
  const ids=w.gallery.slice(start,groups[i+1]?.[0])
  if(w.artNames)return `<section class="collection">${heading('',cn,eng)}
   <div class="photos ${i?'ham-cast':'ham-scenes'}">${ids.map((id,j)=>{
    const name=label(w.artNames[start+j])
    return `<button data-gallery="${start+j+1}" aria-label="${t('放大查看','Enlarge ')}${name}">${picture(id,name)}${i?`<span>${name}</span>`:''}</button>`
   }).join('')}</div></section>`
  return `<section class="collection">${heading('',cn,eng)}<div class="photos ${ids.length===3?'three':''}">${ids.map((id,j)=>`<button data-gallery="${start+j+1}" aria-label="${t('放大','Enlarge ')}${t(cn,eng)} ${start+j+1}">${picture(id,label(w.title)+' · '+t(cn,eng))}</button>`).join('')}</div></section>`
 }).join('')
 return `<article><div class="detailHead">
 <a class="back" href="#${back}">${t('返回','Back to ')+label(group.name)}</a>
 <div><small>${author()}　/　${label(w.genre)}</small><h1>${label(w.title)}</h1><em>${w.title[1-en]}</em></div>
 ${w.role?`<p>${label(w.role)}</p>`:''}</div>
 ${detailScreen(w)}
 ${w.download?`<a class="download" href="https://github.com/HDTHDT/HDTHDT.github.io/releases/download/v1.0.0/${w.download}">${t('下载 Windows 试玩版','Download Windows demo')}</a>`:''}
 ${pageList(w)}
 ${w.description?`<section class="story"><h2>${w.lead?label(w.lead):t('作品简介','About the work')}</h2><p>${label(w.description)}</p></section>`:''}
 ${notebookWorks.includes(w)?'<section id="notebook"></section>':''}
 ${photos}
 ${/* Keep the original note positions for saved edits after removing two galleries. */ w.slug==='qing'?'<template></template><template></template>':''}
 ${w.note?`<section class="note">${heading('','创作手记','Field Notes')}<p>${label(w.note)}</p><p>${label(w.extra)}</p></section>`:''}
 <a class="further" href="#${next.slug}"><span>${t('下一件作品','Next work')}</span><strong>${label(next.title)}</strong>${picture(next.cover,'')}</a></article>`
}
function render(changeLang=false){
 if(dialog.open)dialog.close()
 const [hash,chapter]=(location.hash.slice(1)||'home').split('/')
 const w=findWork(hash.replace(/-notes$/,''))
 if(w&&featured.includes(w))slide=featured.indexOf(w)
 const newPage=w?.slug||'home'
 const wasHome=page==='home'
 if(wasHome&&w&&!changeLang) originScroll=window.scrollY
 active=w
 document.body.dataset.project=w?.slug||""
 document.documentElement.lang=t('zh-CN','en')
 document.title=(w?label(w.title)+' · ':'')+author()+t('作品集',' · Portfolio')
 $('.name b').textContent=author()
 $('footer a').textContent=author()
 $('meta[name=description]').content=author()+t('的影像、写作与互动叙事作品。',' · Film, writing and interactive storytelling.')
 $('#lang').innerHTML=en?'中 / <span>EN</span>':'<span>中</span> / EN'
 $('#lang').setAttribute('aria-label',t('Switch to English','切换为中文'))
 const section=w?categoryFor(w).id:hash==='home'?'works':hash
 $('nav').innerHTML=[{id:'works',name:['首页','Home']},...categories].map(({id,name})=>`<a href="#${id}" ${section===id?'aria-current="location"':''}>${label(name)}</a>`).join('')
 $('.overview').innerHTML=`<i></i>${t('总览','Index')}`
 $('.overview').setAttribute('aria-pressed','false')
 $('#up').textContent=t('回到页首','Back to top')
 if(newPage!==page||changeLang){
  main.innerHTML=w?detail(w):home()
  if(w?.slug==='hamlet')initHamlet()
  if(w?.slug==='faces')showMagazine(changeLang?magazinePage:0)
  const lastLeaf=leaf, lastFrame=frame
  if(!w)showSlide(slide)
  else if(notebookWorks.includes(w))showNote(notebookWorks.indexOf(w))
  if(changeLang&&!w)showFrame(lastFrame)
  if(changeLang&&$('#notebook'))turnLeaf(lastLeaf)
 }
 lunarNavigation.mount(w)
 if(!changeLang){
  const anchor=categories.some(group=>group.id===hash)?document.getElementById(hash):null
  if(w&&chapter)lunarNavigation.jump(location.hash)
  else if(anchor)anchor.scrollIntoView()
  else if(w&&location.hash.endsWith('-notes'))$('#notebook')?.scrollIntoView()
  else window.scrollTo(0,!w&&page&&!wasHome&&hash==='home'&&!location.hash?originScroll:0)
 }
 page=newPage
 updateMoon()
}
function viewImage(i){
 current=(i+gallery.length)%gallery.length
 const item=gallery[current]
 stage.innerHTML=String(item).startsWith('ham-art-')?`<img style="background:white" src="media/${item}.webp" alt="${label(findWork('hamlet').artNames[Number(item.slice(8))])}">`:String(item).startsWith('pages/')?`<img src="${item}" alt="${$('#media-title').textContent} ${current+1}">`:picture(item,$('#media-title').textContent,true)
 stage.classList.remove('zoom')
 stage.scrollTo(0,0)
 $('.controls span').textContent=(current+1)+' / '+gallery.length
}
function openMedia(video,i,slug,images){
 const w=works.find(item=>item.slug===slug)||active||featured[slide]
 $('#media-title').textContent=label(w.title)+'　'+(video?label(w.video):t('图册','Gallery'))
 $('#close').setAttribute('aria-label',t('关闭','Close'))
 $('#prev').textContent=t('上一张','Previous')
 $('#next').textContent=t('下一张','Next')
 if(video){
  dialog.classList.add('watching')
  stage.innerHTML=cinema(w)
  playFilm(w,i)
 }else{gallery=images||[w.cover,...w.gallery];viewImage(i)}
 $('.controls').hidden=video||gallery.length<2
 dialog.showModal()
}
$('#prev').onclick=()=>viewImage(current-1)
$('#next').onclick=()=>viewImage(current+1)
$('#close').onclick=()=>dialog.close()
dialog.onclose=()=>{stopFilm();stopFilm=()=>{};dialog.classList.remove('watching');stage.replaceChildren();gallery=[];stage.classList.remove('zoom');dialog.classList.remove('index-view','reading');$('.overview').setAttribute('aria-pressed','false')}
$('.overview').onclick=()=>{
 $('.overview').setAttribute('aria-pressed','true')
 dialog.classList.add('index-view')
 $('#media-title').textContent=t('作品总览','Project index')
 $('.controls').hidden=true
 $('#close').setAttribute('aria-label',t('关闭','Close'))
 stage.innerHTML=`<div class="index-list">${catalog.map(w=>`<a href="#${w.slug}">${picture(w.cover,'')}<strong>${label(w.title)}</strong><em>${w.title[1-en]}</em><small>${author()} · ${label(w.genre)}</small></a>`).join('')}</div>`
 dialog.showModal()
 updateMoon()
}
function readPage(){
 dialog.classList.add('reading')
 $('#media-title').textContent=t('借刀　/　第一章　黄沙','Borrowed Blade　/　Chapter 1')
 $('#close').setAttribute('aria-label',t('关闭','Close'))
 $('.controls').hidden=true
 stage.innerHTML=`<section lang="zh-CN" class="excerpt"><h2>黄沙</h2>
 <p>宣和末年。夏。大宋的龙脉似乎被烧断了。</p>
 <p>官道边，一截断了半边的废墙斜插在土中。</p>
 <p>天是破的，地是焦的，风是烫的。</p>
 <p>李厉斜靠在墙根处，那是这方圆几里唯一没晒死人的地方。</p>
 <p>他是个逃兵。还没学会怎么当兵，先学会了逃。</p>
 <p>半年前，他还是个守太原西门的甲士。</p>
 <p>当时，他正蜷缩在马厩的干草堆里，金人的马蹄声第一个惊醒的就是当时靠在马槽边小憩的他，城门砖被踏碎的声音顺着汉家人的土地爬进他的耳朵里。他亲眼看见，往日里吆五喝六的副将为了换一匹快马，亲手把原本要发给城中百姓的口粮换成了督战官的人头。</p>
 <p>那颗头目眦欲裂，张大着嘴，像想说什么。</p>
 <p>李厉听见了，他说快跑。</p>
 <small>《借刀》第一章节选　·　第 7 页</small></section>`
 dialog.showModal()
 stage.scrollTop=0
}
stage.addEventListener('click',e=>{
 if(!gallery.length||e.target.tagName!=='IMG')return
 const rect=e.target.getBoundingClientRect()
 const fraction=(e.clientY-rect.top)/rect.height
 if(stage.classList.toggle('zoom')){
  stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2
  stage.scrollTop=stage.scrollHeight*fraction-stage.clientHeight/2
 }
})
dialog.onclick=e=>{if(e.target===dialog||e.target===stage)dialog.close()}
$('#lang').onclick=()=>{
 en=1-en
 history.replaceState(null,'',location.pathname+(en?'?lang=en':'')+location.hash)
 render(true)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 if(b.hasAttribute('data-play'))openMedia(true,Number(b.dataset.filmIndex||0),b.dataset.play)
 if(b.dataset.gallery!==undefined)openMedia(false,Number(b.dataset.gallery))
 if(b.dataset.magazineStep)showMagazine(magazinePage+Number(b.dataset.magazineStep))
 if(b.hasAttribute('data-magazine-open'))openMedia(false,magazinePage,active.slug,magazinePages)
 if(b.dataset.slide!==undefined){
  const n=Number(b.dataset.slide)
  if(n===slide)location.hash=featured[n].slug
  else showSlide(n)
 }
 if(b.dataset.frame!==undefined)showFrame(Number(b.dataset.frame))
 if(b.dataset.film!==undefined&&b.getAttribute('aria-pressed')!=='true')playFilm(findWork(stage.querySelector('.cinema').dataset.slug),Number(b.dataset.film))
 if(b.dataset.book){
  const book=publications[active.slug].find(a=>a[0]===b.dataset.book)
  const [,,cn,eng]=book
  openMedia(false,Number(b.dataset.page),active.slug,publicationPages(book))
  $('#media-title').textContent=label(active.title)+' · '+t(cn,eng)
 }
 if(b.dataset.leaf!==undefined)turnLeaf(Number(b.dataset.leaf))
 if(b.dataset.step)showSlide(slide+Number(b.dataset.step))
 if(b.hasAttribute('data-text'))readPage()
 if(b.hasAttribute('data-read'))location.hash=featured[slide].slug+'-notes'
 if(b.hasAttribute('data-enlarge'))openMedia(false,leaf,notebookWorks[noteIndex].slug,studies[noteIndex].steps.map(s=>s[0]))
 if(b.hash==='#top'){e.preventDefault();window.scrollTo(0,0)}
 else if(b.hash&&b.hash===location.hash)render()
})
document.addEventListener('keydown',e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.matches('input,video'))return
 const step=e.key==='ArrowRight'?1:-1
 if(dialog.open){if(gallery.length)viewImage(current+step)}
 else if(e.target.closest('#faces-magazine')){e.preventDefault();showMagazine(magazinePage+step)}
 else if(!active&&$('.hero').getBoundingClientRect().bottom>0)showSlide(slide+step)
})
let touch
document.addEventListener('touchstart',e=>{touch=e.touches[0]},{passive:true})
document.addEventListener('touchend',e=>{
 if(!touch)return
 const dx=touch.clientX-e.changedTouches[0].clientX
 if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(touch.clientY-e.changedTouches[0].clientY))return
 if(dialog.open&&gallery.length&&!stage.classList.contains('zoom'))viewImage(current+Math.sign(dx))
 else if(e.target.closest('.magazine-spread'))showMagazine(magazinePage+Math.sign(dx))
 else if(e.target.closest('.folio'))showSlide(slide+Math.sign(dx))
},{passive:true})
history.scrollRestoration='manual'
window.addEventListener('hashchange',()=>render())
render()
