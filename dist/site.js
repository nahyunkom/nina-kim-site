/* Viewport sizing and typography follow the supplied Cargo source. */
const root=document.documentElement;
const measure=document.createElement('div');measure.style.cssText='position:fixed;height:100lvh;visibility:hidden;pointer-events:none';document.body.append(measure);
function size(){
 const w=root.clientWidth,h=measure.getBoundingClientRect().height,mobile=w<770;
 const ratio=Math.min(1,Math.max(0,(h/w-1)/.777777778));
 const weight=(mobile&&w>h?18:9)+5*ratio;
 const base=Math.max(20,Math.min(w,h)*weight/100)*.16;
 root.style.setProperty('--base-size',`${base}px`);
 root.classList.toggle('mobile',mobile);
 document.querySelectorAll('column-set').forEach(set=>{
  const font=base*(mobile?1.4:1),gap=parseFloat(mobile&&set.hasAttribute('mobile-gutter')?set.getAttribute('mobile-gutter'):set.getAttribute('gutter')||'1.4');
  const gapPx=Math.round(gap*font);set.style.setProperty('--column-gap',`${gapPx}px`);
  const children=[...set.children],used=children.reduce((n,c)=>n+(Number(c.getAttribute('span'))||0),0),auto=children.filter(c=>!c.hasAttribute('span')).length;
  const total=set.getBoundingClientRect().width;let spanSum=0,previous=0;
  children.forEach((c,i)=>{const span=Number(c.getAttribute('span'))||((12-used)/auto);spanSum+=span;const edge=Math.round((total+gapPx)*spanSum/12*2)/2;let width=i===children.length-1?total-previous:edge-previous-gapPx;c.style.setProperty('--column-width',`${Math.max(0,width)}px`);previous=edge;});
 });
}
size();addEventListener('resize',size);
const track=document.querySelector('.marquee-track'),group=document.querySelector('.marquee-group');
for(let i=0;i<2;i++){const clone=group.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.querySelectorAll('button').forEach(x=>x.tabIndex=-1);track.append(clone);}
let offset=0,last=0,dragging=false,lastX=0,inertia=0,dragDistance=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const marquee=document.querySelector('.marquee');
marquee.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;inertia=0;dragDistance=0;marquee.setPointerCapture(e.pointerId);});
marquee.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX;lastX=e.clientX;offset-=dx;inertia=-dx;dragDistance+=Math.abs(dx);});
marquee.addEventListener('pointerup',()=>{dragging=false;});marquee.addEventListener('pointercancel',()=>{dragging=false;});
marquee.addEventListener('click',e=>{if(dragDistance>5){e.preventDefault();e.stopPropagation();}},true);
function tick(t){const dt=last?Math.min(t-last,64):0;if(!dragging&&!reduced.matches){offset+=dt/1000*42+inertia*dt/16.6667;inertia*=Math.pow(.95,dt/16.6667);}last=t;const width=group.getBoundingClientRect().width;if(width)offset=(offset%width+width)%width;track.style.transform=`translateX(${-offset}px)`;requestAnimationFrame(tick);}requestAnimationFrame(tick);
const indexLayer=document.getElementById('index-layer'),projectLayer=document.getElementById('project-layer'),aboutLayer=document.getElementById('about-layer');
function route(){const route=location.hash.slice(1);if(route==='example-project-page'){indexLayer.hidden=false;projectLayer.hidden=false;aboutLayer.hidden=true;projectLayer.scrollTop=0;}else if(route==='index'){const was=indexLayer.hidden;indexLayer.hidden=false;projectLayer.hidden=true;aboutLayer.hidden=true;if(was)indexLayer.scrollTop=0;}else if(route==='information'){aboutLayer.hidden=false;projectLayer.hidden=true;indexLayer.hidden=true;aboutLayer.scrollTop=0;}else{indexLayer.hidden=true;projectLayer.hidden=true;aboutLayer.hidden=true;}size();}
addEventListener('hashchange',route);route();
const lightbox=document.getElementById('lightbox');
document.addEventListener('click',e=>{const zoom=e.target.closest('.zoom');if(zoom){lightbox.querySelector('img').src=zoom.dataset.image;lightbox.showModal();}if(e.target.closest('.close-lightbox'))lightbox.close();});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lightbox.open){location.hash=!projectLayer.hidden?'index':'home';}});
