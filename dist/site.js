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
const sharedHeader=document.querySelector('.home-header');
const headerObserver=new ResizeObserver(()=>root.style.setProperty('--shared-header-height',`${sharedHeader.getBoundingClientRect().height}px`));
headerObserver.observe(sharedHeader);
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
const originalProject=projectLayer.innerHTML;
const originalText=[...projectLayer.querySelectorAll('.bodycopy-dark')].map(e=>e.innerHTML).join('<br>');
const works=[...indexLayer.querySelectorAll('column-set')].filter(e=>e.querySelector('.work-image')).map((row,i)=>{
 const title=row.querySelector('.work-image').getAttribute('aria-label'),image=row.querySelector('img').getAttribute('src'),meta=row.querySelector('.caption-indented').innerHTML;
 const id=['wish-auction-house','memorive','gayageum-ensemble'][i]||'work-'+(i+1);
 row.querySelectorAll('a').forEach(a=>a.href='#'+id);return {id,title,image,meta};
});
function renderProject(work){
 const descriptions={
 'wish-auction-house':'Wish Auction House brings generative AI and creative coding into an interactive installation. Built with p5.js, Node.js, and Socket.IO, the project connects digital imagery with a participatory spatial experience.<br><br>Wish Auction House는 생성형 AI와 크리에이티브 코딩을 결합한 인터랙티브 설치 작업입니다. p5.js, Node.js, Socket.IO를 활용해 디지털 이미지와 관객이 참여하는 공간 경험을 연결합니다.',
 'memorive':'Memorive explores the intersection of UI/UX design and AI through a digital application. Developed with React Native and Supabase, the project translates design ideas into an interactive digital experience.<br><br>Memorive는 UI/UX 디자인과 AI의 접점을 탐구하는 디지털 애플리케이션입니다. React Native와 Supabase를 활용하여 디자인 아이디어를 인터랙티브한 디지털 경험으로 구현합니다.'};
 const media=work.id==='gayageum-ensemble'?['assets/forest.png','assets/ink.png','assets/performance.jpg','assets/watercolor.png','assets/mountain.png']:[work.image];
 const video=work.id==='gayageum-ensemble'?'<div class="project-video"><iframe src="https://www.youtube.com/embed/LSgPDSGry_M?rel=0" title="Gayageum Ensemble — performance video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><a href="https://www.youtube.com/watch?v=LSgPDSGry_M" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>':'';
 projectLayer.innerHTML='<div class="project-media">'+video+media.map((src,i)=>'<button class="zoom '+(i===0&&!video?'project-cover':'')+'" data-image="'+src+'" aria-label="Enlarge artwork"><img src="'+src+'" alt="'+work.title+'" '+(i?'loading="lazy"':'')+'></button>').join('')+'</div><div class="sheet project-description"><div class="project-summary"><h1>'+work.title+'</h1><div class="caption-indented">'+work.meta+'</div></div><div class="project-text-label"><hr><span class="caption">Text</span></div><div class="bodycopy-dark project-text">'+(work.id==='gayageum-ensemble'?originalText:descriptions[work.id]||work.meta)+'</div></div><section class="other-works"><h2>OTHER WORKS</h2><div class="other-works-grid">'+works.filter(w=>w.id!==work.id).map(w=>'<a href="#'+w.id+'"><img src="'+w.image+'" alt="'+w.title+'" loading="lazy"><span>'+w.title+'</span></a>').join('')+'</div><a class="return-index" href="#index">Return to Index ↗</a></section>';
 projectLayer.setAttribute('aria-label',work.title);
}
function route(){const route=location.hash.slice(1),work=works.find(w=>w.id===route)||(route==='example-project-page'?works[2]:null);if(work){renderProject(work);indexLayer.hidden=true;projectLayer.hidden=false;aboutLayer.hidden=true;projectLayer.scrollTop=0;}else if(route==='index'){const was=indexLayer.hidden;indexLayer.hidden=false;projectLayer.hidden=true;aboutLayer.hidden=true;if(was)indexLayer.scrollTop=0;}else if(route==='information'){aboutLayer.hidden=false;projectLayer.hidden=true;indexLayer.hidden=true;aboutLayer.scrollTop=0;}else{indexLayer.hidden=true;projectLayer.hidden=true;aboutLayer.hidden=true;}size();}
addEventListener('hashchange',route);route();
const lightbox=document.getElementById('lightbox');
document.addEventListener('click',e=>{const zoom=e.target.closest('.zoom');if(zoom){lightbox.querySelector('img').src=zoom.dataset.image;lightbox.showModal();}if(e.target.closest('.close-lightbox'))lightbox.close();});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lightbox.open){location.hash=!projectLayer.hidden?'index':'home';}});
