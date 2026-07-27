const BUILDS=[
  {vno:"TOME 01",rank:"A",kind:"MACHINE LEARNING · Literarute",title:"Synthesis of Lung Histopathology Images Using Pix2Pix Conditional Generative Adversarial Networks as a Medical Education Tool",
   glyph:'<path d="M4 4h16v16H4z"/><path d="M4 15l5-5 4 4 3-3 4 4"/><circle cx="9" cy="9" r="1.6"/>', 
   imageUrl: "/images/sempro.png",
   summary:"Synthesis of lung cancer histopathology images (ADC & SCC) via Pix2Pix cGAN to enrich local paired datasets.",
   detail:"U-Net generator + PatchGAN discriminator, trained on 18,264 patches of 512×512 at 6GB VRAM. Evaluated with FID, SSIM, PSNR, IS.",
   stack:["PyTorch","cGAN","U-Net","PatchGAN"],link:"https://drive.google.com/file/d/1Nn2h_FtOVUqtWSm1mZdljaG0ChvGj7Ok/view?usp=drive_link",linkLabel:"VIEW DETAIL"},
  {vno:"TOME 02",rank:"A",kind:"NLP · LLM RESEARCH",title:"LLM Problem Generator",
   glyph:'<path d="M4 19V6l8-3 8 3v13"/><path d="M4 19h16"/><path d="M9 12h6M9 15h4"/>',
   summary:"Automatic problem generator built on vLLM, producing over 1,000 practice questions with ~90% accuracy in one month.",
   detail:"Built an inference pipeline for consistent, high-quality dataset generation. Collaborated with a research supervisor to tune the model against feedback, improving performance by up to 40%.",
   stack:["vLLM","LLM","Prompt Design","NLP"],link:"https://github.com/multiagent-system-tutor/tutoring-flow",linkLabel:"VIEW DETAIL"},
  {vno:"TOME 03",rank:"B",kind:"MOBILE · ANDROID",title:"MindCare",
   glyph:'<path d="M12 21s-7-5-7-11a7 7 0 0 1 14 0c0 6-7 11-7 11z"/><path d="M9 10h6M12 7v6"/>',
   imageUrl: "/images/mindcare.png",
   summary:"Mental health classification app (Jetpack Compose + Kotlin) with full use case docs, test cases & flow diagrams.",
   detail:"Alternate stack: Flutter/Kotlin + IndoBERT, XAI (LIME/SHAP), Whisper STT. Focus: user flow, technical chapters, draw.io & PlantUML flowcharts.",
   stack:["Kotlin","Jetpack Compose","IndoBERT","XAI"],link:"https://drive.google.com/file/d/1FvydHJGWrss0AfaA_4y6JslsxTX2QW4Y/view?usp=sharing",linkLabel:"VIEW DETAIL"},
  {vno:"TOME 04",rank:"B",kind:"MOBILE · FLUTTER",title:"MSME Admin Panel",
   glyph:'<rect x="4" y="4" width="16" height="16"/><path d="M4 9h16M9 9v11"/>',
   imageUrl: "/images/msme.png",
   summary:"Role-based mobile admin panel connected to Laravel 11 + Sanctum backend.",
   detail:"Layered architecture: Core, Data, Presentation. Handles token auth flow and PDF document generation.",
   stack:["Flutter","Laravel 11","Sanctum","REST"],link:"https://github.com/kanzennn/ABP-Mobile",linkLabel:"VIEW DETAIL"},
  {vno:"TOME 05",rank:"A",kind:"NLP · RESEARCH",title:"LFF-POS Tagger",
   glyph:'<path d="M4 6h16M4 12h10M4 18h16"/><circle cx="18" cy="12" r="2"/>',
   summary:"Re-implementation of an Indonesian POS tagging paper (linguistic feature fusion) from scratch in modern PyTorch.",
   detail:"Achieved ~94.92% weighted-F1 with a Gradio demo UI and Q&A. Focus on linguistic feature fusion.",
   stack:["PyTorch","Gradio","NLP","POS"],link:"https://colab.research.google.com/drive/159MpuW_jYrbfWefuY0QPIm-BUrVQBkAH?usp=sharing",linkLabel:"VIEW IPYNB"},
  {vno:"TOME 06",rank:"C",kind:"DESKTOP · IMAGE PROCESSING",title:"Iris-Sotoshop",
   glyph:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/>',
   imageUrl: "/images/iris.png",
   summary:"Desktop image processing app built with Python — a final project that became part of the portfolio.",
   detail:"Compression (Huffman, arithmetic, DCT, RLE), segmentation (K-Means, Region Growing, Watershed), edge detection, color spaces. With PlantUML flowcharts.",
   stack:["Python","OpenCV","NumPy","Tkinter"],link:"https://github.com/reevanza/Iris-Sotoshop",linkLabel:"OPEN GITHUB"},
  {vno:"TOME 07",rank:"C",kind:"GEOSPATIAL · INTERNSHIP",title:"SPKLU P-Median",
   glyph:'<path d="M12 21s-7-5.3-7-11a7 7 0 0 1 14 0c0 5.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
   imageUrl: "/images/pmedian_result_map.png",
   summary:"Spatial data acquisition for optimal EV charging station placement in Bandung City.",
   detail:"Full Python pipeline: road network, candidate sites, demand points, ground truth validation — P-Median model.",
   stack:["Python","GeoPandas","OSMnx","P-Median"],link:"#",linkLabel:"VIEW DETAIL"}
];

const SFX_POOL=["SLASH!!","BAAM!","LEVEL UP!","SKILL!","CAST!","CLANG!","QUEST!","SHIING","SUMMON!","CRITICAL!","HOLY!","SMITE!"];

/* ---- render grimoire ---- */
const grid=document.getElementById('grimGrid');
BUILDS.forEach((b,i)=>{
  const c=document.createElement('article');
  c.className='panel pen-bold inked tome reveal '+(i%3===1?'d2':i%3===2?'d3':'');
  
  const coverMedia = b.imageUrl 
    ? `<img src="${b.imageUrl}" class="tome-img" alt="${b.title}">` 
    : `<svg class="glyph" viewBox="0 0 24 24">${b.glyph}</svg>`;

  c.innerHTML=`<div class="cover"><span class="rank-badge rank-${b.rank}">${b.rank}</span><span class="vno">${b.vno}</span>
    ${coverMedia}
    <span class="open-hint">OPEN<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M9 6l6 6-6 6"/></svg></span></div>
    <div class="meta"><h3>${b.title}</h3><div class="kind">${b.kind}</div></div>`;
    
  c.addEventListener('click',()=>openReader(i));
  grid.appendChild(c);
});

/* ---- reader ---- */
const reader=document.getElementById('reader'),readerBody=document.getElementById('readerBody');const opened=new Set();
function openReader(i){
  const b=BUILDS[i];
  
  const readerMedia = b.imageUrl 
    ? `<img src="${b.imageUrl}" class="reader-img" alt="${b.title}">` 
    : '';

  readerBody.innerHTML=`<div class="vno">${b.vno}</div><div class="reader-rank"><span class="rank-badge rank-${b.rank}" style="position:relative;top:auto;left:auto">${b.rank}</span> RANK ${b.rank} QUEST</div><h2>${b.title}</h2><div class="kind">${b.kind}</div>
    ${readerMedia}
    <p>${b.summary}</p><p>${b.detail}</p><div class="stack-title">SPELL / TECH STACK</div>
    <div class="tags">${b.stack.map(s=>`<span class="tag">${s}</span>`).join('')}</div>
    <a class="btn" href="${b.link}" target="_blank" rel="noopener" data-sfx="OPEN"><svg class="b-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M7 17 17 7M9 7h8v8"/></svg>${b.linkLabel}</a>`;
    
  reader.classList.add('open');
  reader.setAttribute('aria-hidden','false');
  spawnSFX(innerWidth/2,innerHeight/2,"OPEN!");
  grantXP(10);
  award('firsttome','FIRST SPELL','You opened the first tome.');
  opened.add(i);
  if(opened.size>=3)award('scholar','SCHOLAR','3 tomes studied.')
}
function closeReader(){reader.classList.remove('open');reader.setAttribute('aria-hidden','true')}
document.getElementById('readerClose').addEventListener('click',closeReader);
reader.addEventListener('click',e=>{if(e.target===reader)closeReader()});


/* ---- STATUS WINDOW ---- */
const sw=document.getElementById('statusWindow');
document.getElementById('openStatus').addEventListener('click',()=>{sw.classList.add('open');sw.setAttribute('aria-hidden','false');
  spawnSFX(innerWidth/2,innerHeight/2,"STATUS!");award('status','STATUS OPEN','Status window revealed.');grantXP(8)});
function closeSW(){sw.classList.remove('open');sw.setAttribute('aria-hidden','true')}
document.getElementById('swClose').addEventListener('click',closeSW);
sw.addEventListener('click',e=>{if(e.target===sw)closeSW()});

/* ---- XP (tracking tersembunyi — dipakai award system) ---- */
let xp=0;
function grantXP(n){xp=Math.min(100,xp+n);if(xp>=100)award('max','QUEST COMPLETE','All pages explored.')}

/* ---- SFX / TOAST ---- */
function spawnSFX(x,y,t){const el=document.createElement('div');el.className='sfx';
  el.textContent=t||SFX_POOL[Math.floor(Math.random()*SFX_POOL.length)];el.style.left=x+'px';el.style.top=y+'px';
  el.style.fontSize=(1.7+Math.random()*1.4)+'rem';document.body.appendChild(el);setTimeout(()=>el.remove(),620)}
document.addEventListener('click',e=>{const c=e.target.closest('[data-sfx]');spawnSFX(e.clientX,e.clientY,c?c.getAttribute('data-sfx'):null)});
const earned=new Set();
function award(id,title,msg){if(earned.has(id))return;earned.add(id);const t=document.createElement('div');t.className='toast';
  t.innerHTML=`<div class="t-top"><svg class="t-ico" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 17l-4.9 2.2.9-5.5-4-3.9L9.5 8z"/></svg>${title}</div><div class="t-msg">${msg}</div>`;
  document.getElementById('toastStack').appendChild(t);spawnSFX(innerWidth-140,60,"LEVEL UP!");
  setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),400)},3200)}

/* ---- PARALLAX (halus) ---- */
const pEls=[...document.querySelectorAll('[data-parallax]')];let px=0,py=0,tx=0,ty=0;
addEventListener('mousemove',e=>{tx=(e.clientX/innerWidth-.5);ty=(e.clientY/innerHeight-.5)});
(function loop(){px+=(tx-px)*.06;py+=(ty-py)*.06;pEls.forEach(el=>{const f=parseFloat(el.dataset.parallax)*100;el.style.transform=`translate(${px*f}px,${py*f}px)`});requestAnimationFrame(loop)})();

/* ---- REVEAL (cards, frames) ---- */
const revObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revObs.unobserve(en.target)}}),{threshold:.18});
document.querySelectorAll('.reveal').forEach(el=>revObs.observe(el));

/* ---- ENTRANCE ANIMATIONS (left / right / up) ---- */
// Hero + typewriter triggered by loading screen (see below)
// Other sections enter on scroll
const enterObs=new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){en.target.classList.add('in');enterObs.unobserve(en.target)}
}),{threshold:.14});
document.querySelectorAll('.enter-left,.enter-right,.enter-up').forEach(el=>{
  if(!el.closest('#hero'))enterObs.observe(el);
});

/* ---- SECTION PROGRESS + ACTIVE NAV ---- */
const visited=new Set();
const secObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const id=en.target.id;
  if(!visited.has(id)){visited.add(id);grantXP(16);document.querySelector(`.stop[data-stop="${id}"]`)?.classList.add('done')}}}),{threshold:.4});
document.querySelectorAll('.chapter').forEach(s=>secObs.observe(s));

const navObs=new IntersectionObserver(es=>es.forEach(en=>{
  const lnk=document.querySelector(`.stop[data-stop="${en.target.id}"]`);
  if(lnk)lnk.classList.toggle('active',en.isIntersecting);
}),{threshold:.35,rootMargin:`-${64}px 0px -30% 0px`});
document.querySelectorAll('.chapter').forEach(s=>navObs.observe(s));

/* ---- SCROLL PROGRESS + BACK TO TOP ---- */
const prog=document.getElementById('scrollProgress');
const backTop=document.getElementById('backTop');
addEventListener('scroll',()=>{
  const pct=scrollY/(document.body.scrollHeight-innerHeight)*100;
  if(prog)prog.style.width=pct+'%';
  if(backTop)backTop.classList.toggle('visible',scrollY>innerHeight*.55);
},{passive:true});
if(backTop)backTop.addEventListener('click',()=>{
  window.scrollTo({top:0,behavior:'smooth'});
  spawnSFX(innerWidth/2,innerHeight/2,"WARP!");
});

/* ---- TYPEWRITER ---- */
function typeWriter(el,text,speed){
  el.textContent='';
  const cur=document.createElement('span');
  cur.className='tw-cursor';cur.textContent='|';
  el.appendChild(cur);
  let i=0;
  const tick=()=>{
    if(i<text.length){el.insertBefore(document.createTextNode(text[i++]),cur);setTimeout(tick,speed+(Math.random()*35));}
    else{setTimeout(()=>{cur.style.animation='none';cur.style.opacity='0';},1200);}
  };
  tick();
}

/* ---- LOADING SCREEN ---- */
(function(){
  const ls=document.getElementById('loadScreen');
  const heroEl=document.querySelectorAll('#hero .enter-left,#hero .enter-right');
  const sub=document.getElementById('heroSub');
  const dismiss=()=>{
    if(ls){ls.classList.add('out');setTimeout(()=>{ls.remove();},720);}
    heroEl.forEach(el=>el.classList.add('in'));
    if(sub&&sub.dataset.text)setTimeout(()=>typeWriter(sub,sub.dataset.text,62),400);
  };
  const minWait=new Promise(r=>setTimeout(r,2000));
  const fontsOk=document.fonts?document.fonts.ready:Promise.resolve();
  Promise.all([minWait,fontsOk]).then(dismiss);
})();

/* ---- CUSTOM CURSOR ---- */
(function(){
  if(!window.matchMedia('(pointer:fine)').matches)return;
  const ring=document.getElementById('cursorRing'),dot=document.getElementById('cursorDot');
  if(!ring||!dot)return;

  let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,lastP=0;

  document.addEventListener('mousemove',e=>{
    mx=e.clientX;my=e.clientY;
    dot.style.left=mx+'px';dot.style.top=my+'px';
    const now=Date.now();
    if(now-lastP>38){lastP=now;trail(mx,my);}
  });

  (function rl(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;ring.style.left=rx+'px';ring.style.top=ry+'px';requestAnimationFrame(rl);})();

  /* hover state on interactive elements */
  const sel='a,button,.tome,.stop,input,textarea';
  document.querySelectorAll(sel).forEach(el=>{
    el.addEventListener('mouseenter',()=>ring.classList.add('hovered'));
    el.addEventListener('mouseleave',()=>ring.classList.remove('hovered'));
  });
  /* watch dynamically added tomes */
  new MutationObserver(()=>{
    document.querySelectorAll('.tome:not([data-cur])').forEach(el=>{
      el.dataset.cur='1';
      el.addEventListener('mouseenter',()=>ring.classList.add('hovered'));
      el.addEventListener('mouseleave',()=>ring.classList.remove('hovered'));
    });
  }).observe(document.getElementById('grimGrid')||document.body,{childList:true});

  document.addEventListener('mousedown',()=>ring.classList.add('clicked'));
  document.addEventListener('mouseup',()=>ring.classList.remove('clicked'));

  /* Cursor idle — spin dashed ring after 3s no movement */
  let idleT;
  const resetIdle=()=>{ring.classList.remove('idle');clearTimeout(idleT);idleT=setTimeout(()=>ring.classList.add('idle'),3000);};
  document.addEventListener('mousemove',resetIdle,{passive:true});
  document.addEventListener('click',resetIdle);

  function trail(x,y){
    const p=document.createElement('div');
    p.className='cursor-particle';
    const s=2+Math.random()*3.5;
    const a=Math.random()*Math.PI*2;
    const d=5+Math.random()*14;
    p.style.cssText=`width:${s}px;height:${s}px;left:${x}px;top:${y}px;--px:${+(Math.cos(a)*d).toFixed(1)}px;--py:${+(Math.sin(a)*d).toFixed(1)}px`;
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),680);
  }
})();

/* ---- AMBIENT MAGIC PARTICLES ---- */
(function(){
  let count=0;
  const MAX=22;
  function spawn(){
    if(count>=MAX||document.hidden)return;
    count++;
    const p=document.createElement('div');
    p.className='ambient-particle';
    const size=1.5+Math.random()*3.5;
    const dur=6+Math.random()*5;
    const del=Math.random()*.5;
    const op=.1+Math.random()*.22;
    const dx1=(Math.random()-.5)*90;
    const dx2=(Math.random()-.5)*55;
    p.style.cssText=`width:${size}px;height:${size}px;left:${Math.random()*100}%;bottom:${Math.random()*14}vh;--dur:${dur}s;--del:${del}s;--op:${op};--dx1:${dx1}px;--dx2:${dx2}px;`;
    document.body.appendChild(p);
    p.addEventListener('animationend',()=>{p.remove();count--;},{once:true});
  }
  setInterval(spawn,650);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)spawn();});
  /* denser burst when cursor clicks */
  document.addEventListener('click',e=>{
    for(let i=0;i<3;i++){
      const p=document.createElement('div');
      p.className='ambient-particle';
      const size=1+Math.random()*2.5;
      p.style.cssText=`width:${size}px;height:${size}px;left:${e.clientX}px;bottom:${innerHeight-e.clientY}px;--dur:${2.5+Math.random()*2}s;--del:${Math.random()*.15}s;--op:.35;--dx1:${(Math.random()-.5)*60}px;--dx2:${(Math.random()-.5)*40}px;`;
      document.body.appendChild(p);
      p.addEventListener('animationend',()=>p.remove(),{once:true});
    }
  });
})();

/* ---- CV MODAL ---- */
const cvModal=document.getElementById('cvModal');
function openCVModal(){cvModal.classList.add('open');cvModal.setAttribute('aria-hidden','false');spawnSFX(innerWidth/2,innerHeight/2,"SCROLL!");}
function closeCVModal(){cvModal.classList.remove('open');cvModal.setAttribute('aria-hidden','true');}
document.getElementById('openCV').addEventListener('click',openCVModal);
document.getElementById('cvClose').addEventListener('click',closeCVModal);
cvModal.addEventListener('click',e=>{if(e.target===cvModal)closeCVModal();});

/* ---- KONAMI → SECRET ---- */
const K=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
const KS=['ArrowUp','ArrowUp','ArrowDown','ArrowDown'];let seq=[];const secret=document.getElementById('secret');
addEventListener('keydown',e=>{seq.push(e.key);if(seq.length>K.length)seq.shift();
  if(seq.slice(-K.length).join(',')===K.join(',')||seq.slice(-KS.length).join(',')===KS.join(',')){openSecret();seq=[]}
  if(e.key==='Escape'){closeReader();closeSecret();closeSW();closeCVModal();}});
function openSecret(){secret.classList.add('blow');secret.setAttribute('aria-hidden','false');spawnSFX(innerWidth/2,innerHeight/2,"FLASH!");award('secret','HIDDEN SCROLL','The secret scroll is revealed.');grantXP(20)}
function closeSecret(){secret.classList.remove('blow');secret.setAttribute('aria-hidden','true')}
document.getElementById('secretClose').addEventListener('click',closeSecret);
secret.addEventListener('click',e=>{if(e.target===secret)closeSecret()});

/* form demo — GANTI aksi dgn Formspree/mailto/API */
document.getElementById('sendBtn').addEventListener('click',()=>{const n=document.getElementById('f-name').value.trim();
  spawnSFX(innerWidth/2,innerHeight/2,"SEND!");award('quest','QUEST POSTED',n?`Quest from ${n} recorded.`:'Quest recorded.')});