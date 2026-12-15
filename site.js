const c=document.getElementById('sky'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,mx,my,t=0,mode='hole';try{mode=localStorage.getItem('bg')||mode}catch(e){}
const stars=Array.from({length:450},()=>[Math.random(),Math.random(),Math.random()*1.6+.3]);
const disk=Array.from({length:900},()=>[1.35+Math.random()**2*2.2,Math.random()*6.283]);
const sun=new Image();sun.src='https://sdo.gsfc.nasa.gov/assets/img/latest/latest_1024_0304.jpg?'+Math.floor(Date.now()/9e5);sun.onload=()=>still&&draw();
function size(){W=c.width=innerWidth;H=c.height=innerHeight;mx=W*.72;my=H*.35;if(still)draw()}
addEventListener('resize',size);addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY});
function draw(){x.fillStyle='#05060d';x.fillRect(0,0,W,H);const R=Math.min(W,H)*.09;
for(const[a,b,s]of stars){let X=(a*W+t*s*3)%W,Y=b*H;if(mode=='hole'){const dx=X-mx,dy=Y-my,d=Math.hypot(dx,dy)||1,k=1+R*R*2.5/(d*d);X=mx+dx*k;Y=my+dy*k}x.fillStyle='#dfe6ff';x.fillRect(X,Y,s,s)}
if(mode=='sun'){const S=Math.min(W,H)*1.1;x.globalAlpha=.75;x.globalCompositeOperation='screen';x.drawImage(sun.complete&&sun.naturalWidth?sun:c,(W-S)/2,(H-S)/2,S,S);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
if(mode=='hole'){const dots=front=>{for(const[r,p]of disk){const a=p+t*1.6/r**1.5,s=Math.sin(a);if((s>0)!=front)continue;x.fillStyle=`hsl(${48-r*9} 100% ${82-r*14}%)`;x.fillRect(mx+Math.cos(a)*r*R*1.3,my+s*r*R*.34,2.4,1.6)}};
dots(false);x.shadowColor='#ff9d4d';x.shadowBlur=35;x.fillStyle='#000';x.strokeStyle='#ffd9a8';x.lineWidth=3;x.beginPath();x.arc(mx,my,R,0,7);x.fill();x.stroke();x.shadowBlur=0;dots(true)}}
function loop(){t+=.016;draw();requestAnimationFrame(loop)}
const mb=document.querySelectorAll('[data-m]'),mark=()=>mb.forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==mode));
mb.forEach(b=>b.onclick=()=>{mode=b.dataset.m;try{localStorage.setItem('bg',mode)}catch(e){}mark();draw()});mark();size();still?draw():loop();
document.querySelectorAll('#ds button').forEach(b=>b.onclick=()=>{dt.textContent=b.dataset.t});
document.querySelectorAll('.c').forEach(b=>b.onclick=()=>{di.src=b.dataset.src;di.alt=b.innerText;d.showModal()});