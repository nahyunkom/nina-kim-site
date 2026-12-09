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
for(let i=0;i<2;i++){const clone=group.cloneNode(true);clone.setAttribute('aria-hidden','true');clone.querySelectorAll('button,a').forEach(x=>x.tabIndex=-1);track.append(clone);}
let offset=0,last=0,dragging=false,lastX=0,inertia=0,dragDistance=0;const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const marquee=document.querySelector('.marquee');
marquee.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;inertia=0;dragDistance=0;});
marquee.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX;lastX=e.clientX;offset-=dx;inertia=-dx;dragDistance+=Math.abs(dx);if(dragDistance>5)marquee.setPointerCapture(e.pointerId);});
marquee.addEventListener('pointerup',()=>{dragging=false;});marquee.addEventListener('pointercancel',()=>{dragging=false;});
marquee.addEventListener('click',e=>{if(dragDistance>5){e.preventDefault();e.stopPropagation();}},true);
function tick(t){const dt=last?Math.min(t-last,64):0;if(!dragging&&!reduced.matches){offset+=dt/1000*42+inertia*dt/16.6667;inertia*=Math.pow(.95,dt/16.6667);}last=t;const width=group.getBoundingClientRect().width;if(width)offset=(offset%width+width)%width;track.style.transform=`translateX(${-offset}px)`;requestAnimationFrame(tick);}requestAnimationFrame(tick);
const indexLayer=document.getElementById('index-layer'),projectLayer=document.getElementById('project-layer'),aboutLayer=document.getElementById('about-layer');
const originalProject=projectLayer.innerHTML;
const originalText=[...projectLayer.querySelectorAll('.bodycopy-dark')].map(e=>e.innerHTML).join('<br>');
const works=[...indexLayer.querySelectorAll('column-set')].filter(e=>e.querySelector('.work-image')).map((row,i)=>{
 const title=row.querySelector('.work-image').getAttribute('aria-label'),image=row.querySelector('img').getAttribute('src'),meta=row.querySelector('.caption-indented').innerHTML;
 const id=['wish-auction-house','memorive','gayageum-ensemble','graphic-studies'][i]||'work-'+(i+1);
 row.querySelectorAll('a').forEach(a=>a.href='#'+id);return {id,title,image,meta};
});
function galleryMarkup(media,title){return '<section class="still-gallery" aria-label="Project image gallery" tabindex="0"><div class="gallery-heading"><span>SELECTED STILLS</span><span class="gallery-counter" aria-live="polite">01 / '+String(media.length).padStart(2,'0')+'</span></div><button class="zoom gallery-stage" data-image="'+media[0]+'" aria-label="Enlarge selected image"><img src="'+media[0]+'" alt="'+title+'"></button><div class="gallery-bottom-bar"><div class="gallery-thumbnails">'+media.map((src,i)=>'<button class="gallery-thumb" data-src="'+src+'" aria-label="Show image '+(i+1)+'" aria-pressed="'+(i===0)+'"><img src="'+src+'" alt="" loading="lazy"></button>').join('')+'</div><div class="gallery-arrows" '+(media.length===1?'hidden':'')+'><button data-step="-1" aria-label="Previous image">←</button><button data-step="1" aria-label="Next image">→</button></div></div></section>';}
function selectStill(gallery,index){const thumbs=[...gallery.querySelectorAll('.gallery-thumb')];index=(index+thumbs.length)%thumbs.length;thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));const selected=thumbs[index],stage=gallery.querySelector('.gallery-stage');stage.dataset.image=selected.dataset.src;stage.querySelector('img').src=selected.dataset.src;gallery.querySelector('.gallery-counter').textContent=String(index+1).padStart(2,'0')+' / '+String(thumbs.length).padStart(2,'0');selected.scrollIntoView({block:'nearest',inline:'nearest'});}
projectLayer.addEventListener('click',e=>{const gallery=e.target.closest('.still-gallery');if(!gallery)return;const thumbs=[...gallery.querySelectorAll('.gallery-thumb')],thumb=e.target.closest('.gallery-thumb'),arrow=e.target.closest('[data-step]');if(thumb)selectStill(gallery,thumbs.indexOf(thumb));if(arrow)selectStill(gallery,thumbs.findIndex(b=>b.getAttribute('aria-pressed')==='true')+Number(arrow.dataset.step));});
projectLayer.addEventListener('keydown',e=>{const g=e.target.closest('.still-gallery');if(g&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){e.preventDefault();selectStill(g,[...g.querySelectorAll('.gallery-thumb')].findIndex(b=>b.getAttribute('aria-pressed')==='true')+(e.key==='ArrowRight'?1:-1));}});
projectLayer.addEventListener('click',e=>{const button=e.target.closest('[data-film]');if(!button)return;const video=button.closest('.project-video');video.querySelector('iframe').src='https://www.youtube.com/embed/'+button.dataset.film+'?rel=0';video.querySelector('iframe').title=button.dataset.title+' — Gayageum Ensemble';video.querySelector('.film-external').href='https://www.youtube.com/watch?v='+button.dataset.film;video.querySelectorAll('[data-film]').forEach(b=>{const active=b===button;b.setAttribute('aria-pressed',String(active));b.querySelector('.film-state').textContent=active?'NOW SHOWING':'WATCH FILM';});});
function renderProject(work){
 const descriptions={
 'graphic-studies':'A selection of graphic studies exploring composition, colour, and visual rhythm through a series of cards.<br><br>카드 형식으로 구성과 색채, 시각적 리듬을 탐구한 그래픽 작업입니다.',
 'wish-auction-house':'Wish Auction House brings generative AI and creative coding into an interactive installation. Built with p5.js, Node.js, and Socket.IO, the project connects digital imagery with a participatory spatial experience.<br><br>Wish Auction House는 생성형 AI와 크리에이티브 코딩을 결합한 인터랙티브 설치 작업입니다. p5.js, Node.js, Socket.IO를 활용해 디지털 이미지와 관객이 참여하는 공간 경험을 연결합니다.',
 'memorive':'Memorive explores the intersection of UI/UX design and AI through a digital application. Developed with React Native and Supabase, the project translates design ideas into an interactive digital experience.<br><br>Memorive는 UI/UX 디자인과 AI의 접점을 탐구하는 디지털 애플리케이션입니다. React Native와 Supabase를 활용하여 디자인 아이디어를 인터랙티브한 디지털 경험으로 구현합니다.'};
 const media=work.id==='gayageum-ensemble'?['assets/forest.png','assets/ink.png','assets/performance.jpg','assets/watercolor.png','assets/mountain.png']:[work.image];
 const films=[{id:'G4Wc-R473CE',title:'03 그날숲'},{id:'LSgPDSGry_M',title:'04 빛의 여정'},{id:'1reRf58jruo',title:'06 물든'}];
 const video=work.id==='gayageum-ensemble'?'<div class="project-video"><div class="film-heading"><span>GAYAGEUM ENSEMBLE</span><span>3 FILMS / ONE PROJECT</span></div><iframe src="https://www.youtube.com/embed/'+films[0].id+'?rel=0" title="'+films[0].title+' — Gayageum Ensemble" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><nav class="film-selector" aria-label="Select performance film">'+films.map((film,i)=>'<button type="button" data-film="'+film.id+'" data-title="'+film.title+'" aria-pressed="'+(i===0)+'"><span>'+film.title+'</span><span class="film-state">'+(i===0?'NOW SHOWING':'WATCH FILM')+'</span></button>').join('')+'</nav><a class="film-external" href="https://www.youtube.com/watch?v='+films[0].id+'" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></div>':'';
 projectLayer.innerHTML='<div class="project-media">'+video+galleryMarkup(media,work.title)+'</div><div class="sheet project-description"><div class="project-summary"><h1>'+work.title+'</h1><div class="caption-indented">'+work.meta+'</div></div><div class="project-text-label"><hr><span class="caption">Text</span></div><div class="bodycopy-dark project-text">'+(work.id==='gayageum-ensemble'?originalText:descriptions[work.id]||work.meta)+'</div></div><section class="other-works"><h2>OTHER WORKS</h2><div class="other-works-grid">'+works.filter(w=>w.id!==work.id).map(w=>'<a href="#'+w.id+'"><img src="'+w.image+'" alt="'+w.title+'" loading="lazy"><span>'+w.title+'</span></a>').join('')+'</div><a class="return-index" href="#index">Return to Index ↗</a></section>';
 projectLayer.setAttribute('aria-label',work.title);
}
function route(){const route=location.hash.slice(1),work=works.find(w=>w.id===route)||(route==='example-project-page'?works[2]:null);if(work){renderProject(work);indexLayer.hidden=true;projectLayer.hidden=false;aboutLayer.hidden=true;projectLayer.scrollTop=0;}else if(route==='index'){const was=indexLayer.hidden;indexLayer.hidden=false;projectLayer.hidden=true;aboutLayer.hidden=true;if(was)indexLayer.scrollTop=0;}else if(route==='information'){aboutLayer.hidden=false;projectLayer.hidden=true;indexLayer.hidden=true;aboutLayer.scrollTop=0;}else{indexLayer.hidden=true;projectLayer.hidden=true;aboutLayer.hidden=true;}size();}
addEventListener('hashchange',route);route();
const lightbox=document.getElementById('lightbox');
document.addEventListener('click',e=>{const zoom=e.target.closest('.zoom');if(zoom){lightbox.querySelector('img').src=zoom.dataset.image;lightbox.showModal();}if(e.target.closest('.close-lightbox'))lightbox.close();});
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lightbox.open){location.hash=!projectLayer.hidden?'index':'home';}});
