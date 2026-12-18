const positions=new Map()
let stopFilm=()=>{}
function cinema(w){
 const list=films[w.slug]
 return `<div data-slug="${w.slug}" class="cinema ${list.length>1?'dual':''}">
 <div class="projection"><video controls playsinline preload="none" poster="${src(w.cover)}"></video>
 <output hidden></output></div>
 ${list.length===1?'':`<aside><strong>${t('点击月亮切换影片','Select a moon to switch films')}</strong>
 ${list.map(([key,cn,eng,duration],i)=>filmControl(w,i,'class="cinema-choice"',`<i></i><span>${t(cn,eng)}<time>${duration}</time></span>`,`data-film="${i}"`)).join('')}</aside>`}
 </div>`
}
function playFilm(w,index){
 if(filmUrl(w.slug,index))return
 stopFilm()
 const list=films[w.slug]
 const [key,cn,eng]=list[index]
 const video=stage.querySelector('video'), notice=stage.querySelector('output')
 const abort=new AbortController(), signal=abort.signal
 let hd=location.protocol==='file:'&&key!=='outrun', resume=positions.get(key)||0
 const status=text=>{notice.hidden=!text;notice.textContent=text}
 stopFilm=()=>{
  if(video.currentTime>0)positions.set(key,video.ended?0:video.currentTime)
  abort.abort()
  video.pause()
  video.removeAttribute('src')
  video.load()

  notice.onclick=null
 }
 const title=label(w.title)+'　'+t(cn,eng)
 $('#media-title').textContent=title
 video.setAttribute('aria-label',title)
 stage.querySelectorAll('[data-film]').forEach((b,j)=>b.setAttribute('aria-pressed',j===index))
 moon.set(list.length>1?(index ? .78 : .22):phases[w.slug])
 const start=()=>{
  status(t('影片载入中…','Loading…'))
  video.src=(location.protocol==='file:'?'../片杏作品集-高清版/media/':'media/')+key+(hd?'-hd':'')+'.mp4'
  video.play().catch(e=>{if(e.name==='NotAllowedError')status('')})
 }
 video.addEventListener('loadedmetadata',()=>{
  if(hd&&!video.videoWidth){fallback();return}
  if(resume>0&&resume<video.duration-1)video.currentTime=resume
  const quality=video.videoHeight===2160?'4K':video.videoHeight+'p'
  document.getElementById("media-title").textContent=title+' · '+quality
 },{signal})
 video.addEventListener('canplay',()=>status(''),{signal})
 function fallback(){
  if(hd){
   resume=video.currentTime||resume
   hd=false
   start()
  }else{
   status(t('加载失败，点击重试','Loading failed. Tap to retry.'))
   notice.onclick=()=>playFilm(w,index)
  }
 }
 video.addEventListener('error',fallback,{signal})
 start()
}


