function hamletStage(){
 return `<section class="veil">
 <div class="veil-tools">
 <button disabled data-unveil>${t('全部揭开','Reveal all')}</button>
 <button disabled data-restore>${t('重置','Reset')}</button></div>
 <div class="veil-art"><img src="media/hamlet-light.webp" draggable="false" alt="${t('金色舞台上的王子','Prince on the golden stage')}">
 <canvas width="1920" height="1080" aria-label="${t('涂抹后，暗色舞台上显出倒下的王子','Paint to reveal the fallen prince on a dark stage')}"></canvas><span class="veil-hint" aria-live="polite">${t('按住拖动，擦开舞台的另一面','Drag across the stage to reveal the other side')}</span></div></section>`
}
function initHamlet(darkSource='media/hamlet-dark.webp'){
 const box=$('.veil'), canvas=box.querySelector('canvas'), ctx=canvas.getContext('2d')
 const reveal=box.querySelector('[data-unveil]'),reset=box.querySelector('[data-restore]')
 const dark=new Image()
 dark.onerror=()=>{box.querySelector('span').textContent=t('暗色原画加载失败','Dark artwork unavailable')}
 dark.onload=()=>{
  const W=canvas.width,H=canvas.height
  let pointer=null,last=null
  reveal.disabled=false
  const hint=box.querySelector('.veil-hint'), prompt=hint.textContent
  // A separate coverage map works even for file:// images on a tainted canvas.
  const cells=new Uint8Array(96*54)
  let covered=0
  function mark(x,y,r){
   for(let j=Math.max(0,Math.floor((y-r)/20));j<54&&j*20<y+r;j++){
    for(let i=Math.max(0,Math.floor((x-r)/20));i<96&&i*20<x+r;i++){
     const k=j*96+i
     if(!cells[k]&&(20*i+10-x)**2+(20*j+10-y)**2<r*r){cells[k]=1;covered++}
    }
   }
  }
  function finish(){
   pointer=last=null
   ctx.drawImage(dark,0,0,W,H)
   reset.disabled=false;reveal.disabled=true
   hint.textContent=t('你已经看破真相，吗？','You’ve seen the truth… or have you?')
   hint.className='veil-hint final'
  }
  reveal.onclick=finish
  reset.onclick=()=>{
   pointer=last=null;covered=0;cells.fill(0)
   ctx.clearRect(0,0,W,H);reset.disabled=true;reveal.disabled=false
   hint.textContent=prompt;hint.className='veil-hint'
  }
  const brush=document.createElement('canvas')
  brush.width=brush.height=240
  const pen=brush.getContext('2d')
  const fade=pen.createRadialGradient(120,120,0,120,120,120)
  fade.addColorStop(0,'black');fade.addColorStop(.56,'black');fade.addColorStop(1,'transparent')
  function paint(e){
   const b=canvas.getBoundingClientRect()
   const x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height
   const r=Math.min(145,Math.max(76,40*W/b.width))
   const [a,c]=last||[x,y]
   const count=Math.max(1,Math.ceil(Math.hypot(x-a,y-c)/(r*.24)))
   for(let i=1;i<=count;i++){
    const l=a+(x-a)*i/count-r,top=c+(y-c)*i/count-r
    pen.globalCompositeOperation='source-over'
    pen.clearRect(0,0,240,240)
    pen.drawImage(dark,l,top,2*r,2*r,0,0,240,240)
    pen.globalCompositeOperation='destination-in'
    pen.fillStyle=fade
    pen.fillRect(0,0,240,240)
    ctx.drawImage(brush,l,top,2*r,2*r)
    mark(l+r,top+r,r*.8)
   }
   if(covered>=cells.length*.97)return finish()
   hint.className='veil-hint painting'
   last=[x,y];reset.disabled=false
  }
  canvas.onpointerdown=e=>{
   if(pointer!==null||e.button!==0||reveal.disabled)return
   pointer=e.pointerId;canvas.setPointerCapture(pointer);paint(e)
  }
  canvas.onpointermove=e=>{if(e.pointerId===pointer)paint(e)}
  canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=e=>{
   if(e.pointerId===pointer){pointer=null;last=null}
  }
 }
 dark.src=darkSource
}
