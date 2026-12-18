// A single persistent lunar dial. Phase is expressed in turns, starting at new moon.
const moon = (() => {
 const dial = document.querySelector('#moon')
 const canvas = dial.querySelector('canvas')
 const ctx = canvas.getContext('2d')
 const size = canvas.width
 const surface = ctx.createImageData(size,size)
 const rgba = surface.data
 const motion = matchMedia('(prefers-reduced-motion: reduce)')
 const tau = 2*Math.PI
 const relief = new Float32Array(size*size)
 const depth = new Float32Array(size*size)
 const silver = new Float32Array(size*size)
 const clamp = v=>Math.min(1,Math.max(0,v))
 const smooth = v=>v*v*(3-2*v)
 let seed = 8917
 function random(){
  seed = (Math.imul(seed,1664525)+1013904223)>>>0
  return seed/4294967296
 }
 // Build the mottled mineral surface only once. The lighting moves over it.
 for(let cells=4;cells<=128;cells*=2){
  const stride=cells+1, amplitude=85/Math.pow(cells,.34)
  const noise=Float32Array.from({length:stride*stride},()=>random()-.5)
  for(let y=0;y<size;y++){
   const v=y*cells/size, sy=smooth(v%1)
   for(let x=0;x<size;x++){
    const u=x*cells/size, sx=smooth(u%1)
    const k=Math.floor(v)*stride+Math.floor(u)
    const a=noise[k]*(1-sx)+noise[k+1]*sx
    const b=noise[k+stride]*(1-sx)+noise[k+stride+1]*sx
    relief[y*size+x]+=(a*(1-sy)+b*sy)*amplitude
   }
  }
 }
 for(let i=0;i<depth.length;i++){
  const u=2*(i%size+.5)/size-1, v=2*(Math.floor(i/size)+.5)/size-1
  const radius=Math.hypot(u,v)
  depth[i]=Math.sqrt(Math.max(0,1-radius*radius))
  silver[i]=relief[i]+(random()-.5)*24-16*v-7*u
  rgba[i*4+3]=255*clamp((1-radius)*size/2)
 }
 function paint(turn){
  const dx=Math.sin(tau*turn), dz=-Math.cos(tau*turn)
  for(let i=0;i<depth.length;i++){
   const k=i*4
   if(!rgba[k+3])continue
   const light=dx*(2*(i%size+.5)/size-1)+dz*depth[i]
   const lit=smooth(clamp(.5+light*19))
   const rim=Math.pow(1-depth[i],3)
   const grain=silver[i]
   const shade=grain*.32+rim*46
   const gold=grain+light*31+rim*29
   rgba[k]=(61+shade)*(1-lit)+(215+gold)*lit
   rgba[k+1]=(59+shade)*(1-lit)+(198+gold)*lit
   rgba[k+2]=(79+shade)*(1-lit)+(170+gold)*lit
  }
  ctx.putImageData(surface,0,0)
 }
 let angle, target, request, pulse, paused=false, hintTimer
 function label(){
  const en=document.documentElement.lang==='en'
  const names=en?['New moon','Waxing crescent','First quarter','Waxing gibbous','Full moon','Waning gibbous','Last quarter','Waning crescent']:['朔月','蛾眉月','上弦月','盈凸月','满月','亏凸月','下弦月','残月']
  const name=names[Math.round(target*8)%8]
  const action=paused?(en?'Resume starlight':'恢复星芒'):(en?'Pause starlight':'暂停星芒')
  const text=motion.matches?name:name+' · '+action
  const hint=dial.querySelector('.moon-hint')
  if(hint.textContent===text)return
  hint.textContent=text
  dial.setAttribute('aria-label',text)
  dial.setAttribute('aria-disabled',String(motion.matches))
  dial.toggleAttribute('data-still',paused||motion.matches)
 }
 function set(next){
  if(target===next){label();return}
  target=next
  label()
  cancelAnimationFrame(request)
  if(angle===undefined||motion.matches){
   angle=target
   paint(angle)
   return
  }
  const start=angle, delta=next-start-Math.round(next-start)
  const duration=740+Math.abs(delta)*960, time=performance.now()
  pulse?.cancel()
  pulse=dial.querySelector('.halo').animate([
   {opacity:.64,transform:'scale(1)'},{opacity:1,transform:'scale(1.23)',offset:.46},{opacity:.64,transform:'scale(1)'}
  ],{duration,easing:'ease-in-out'})
  function tick(now){
   const t=clamp((now-time)/duration)
   angle=start+delta*smooth(t)
   paint(angle)
   if(t<1)request=requestAnimationFrame(tick)
  }
  request=requestAnimationFrame(tick)
 }
 dial.onclick=()=>{
  if(!motion.matches)paused=!paused
  label()
  dial.classList.add('show-hint')
  clearTimeout(hintTimer)
  hintTimer=setTimeout(()=>dial.classList.remove('show-hint'),1600)
 }
 motion.addEventListener('change',()=>{
  pulse?.cancel()
  cancelAnimationFrame(request)
  angle=target
  paint(angle)
  label()
 })
 // Modal dialogs occupy the browser's top layer. Keep the same dial in that layer.
 const modal=document.querySelector('dialog')
 const main=document.querySelector('main')
 function place(){
  const parent=modal.open?modal:document.body
  if(parent===dial.parentNode)return
  const before=modal.open?null:main
  if(parent.moveBefore)parent.moveBefore(dial,before)
  else parent.insertBefore(dial,before)
 }
 new MutationObserver(place).observe(modal,{attributeFilter:['open']})
 return {set}
})()
