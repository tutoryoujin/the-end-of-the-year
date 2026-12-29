(()=>{
 const toggle=document.getElementById('snowSwitch');
 const layers=document.querySelectorAll('.snowfall');
 const preference=matchMedia('(prefers-reduced-motion: reduce)');
 const key='yearbook.snow.v1';
 let choice=null;
 try{choice=localStorage.getItem(key)}catch{}
 function sync(){
  const enabled=choice===null?!preference.matches:choice==='on';
  document.body.classList.toggle('snowing',enabled);
  toggle.setAttribute('aria-pressed',String(enabled));
  toggle.title=enabled?'눈 끄기':'눈 켜기'
 }
 toggle.addEventListener('click',()=>{
  choice=toggle.getAttribute('aria-pressed')==='true'?'off':'on';
  try{localStorage.setItem(key,choice)}catch{}
  sync()
 });
 preference.addEventListener('change',sync);
 window.addEventListener('storage',e=>{if(e.key===key){choice=e.newValue;sync()}});
 const rand=(min,max)=>min+Math.random()*(max-min);
 function size(layer,width,height){
  if(!width||!height)return;
  const near=layer.classList.contains('flurry');
  const density=near?2650:14300;
  const n=Math.min(near?126:100,Math.ceil(width*height/density));
  layer.style.setProperty('--fall',height+42+'px');
  while(layer.childElementCount>n)layer.lastChild.remove();
  while(layer.childElementCount<n){
   const f=document.createElement('i'),depth=Math.random(),crystal=Math.random()<(near?.095:.14);
   if(crystal)f.className='crystal';
   f.dataset.speed=(near?17:12)+depth*(near?32:20);
   const px=crystal?rand(9,16):1.6+depth*3.4;
   const alpha=near?.52+depth*.46:.19+depth*.22;
   f.style.cssText='--left:'+rand(-3,102)+'%;--size:'+px+'px;--alpha:'+alpha+';--offset:-'+rand(0,90)+'s;--sway:'+rand(1.7,4.1)+'s;--drift:'+rand(5,22)+'px;--breeze:'+rand(-18,42)+'px';
   layer.append(f)
  }
  for(const f of layer.children)f.style.setProperty('--duration',(height+42)/Number(f.dataset.speed)+'s')
 }
 const resize=new ResizeObserver(entries=>{
  for(const {target,contentRect:r} of entries)size(target,r.width,r.height)
 });
 const observer=new IntersectionObserver(entries=>{
  for(const e of entries)e.target.classList.toggle('resting',!e.isIntersecting)
 });
 layers.forEach(layer=>{resize.observe(layer);observer.observe(layer)});
 sync()
})();
