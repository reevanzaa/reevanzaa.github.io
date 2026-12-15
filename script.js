/* ============================================================
   Reevanza — Portfolio scripts
   ============================================================ */

const PROJECTS = [
  {
    cat: "ai", tag: "Research", kind: "Machine Learning · Medical Imaging",
    title: "Lung Histopathology Image Synthesis with Pix2Pix cGAN",
    image: "images/sempro.png",
    icon: '<path d="M4 4h16v16H4z"/><path d="M4 15l5-5 4 4 3-3 4 4"/><circle cx="9" cy="9" r="1.6"/>',
    summary: "Synthesis of lung cancer histopathology images (ADC & SCC) using a Pix2Pix conditional GAN to enrich local paired datasets, designed as a medical education tool.",
    detail: "U-Net generator with a PatchGAN discriminator, trained on 18,264 patches of 512×512 within a 6 GB VRAM budget. Evaluated with FID, SSIM, PSNR and Inception Score.",
    stack: ["PyTorch", "cGAN", "U-Net", "PatchGAN"],
    link: "https://drive.google.com/file/d/1Nn2h_FtOVUqtWSm1mZdljaG0ChvGj7Ok/view?usp=drive_link", linkLabel: "Read the paper"
  },
  {
    cat: "ai", tag: "Research", kind: "NLP · LLM",
    title: "LLM Problem Generator",
    icon: '<path d="M4 19V6l8-3 8 3v13"/><path d="M4 19h16"/><path d="M9 12h6M9 15h4"/>',
    summary: "Automatic problem generator built on vLLM, producing over 1,000 practice questions with ~90% accuracy in one month.",
    detail: "Built an inference pipeline for consistent, high-quality dataset generation. Collaborated with a research supervisor to tune the model against feedback, improving performance by up to 40%.",
    stack: ["vLLM", "LLM", "Prompt Design", "NLP"],
    link: "https://github.com/multiagent-system-tutor/tutoring-flow", linkLabel: "View on GitHub"
  },
  {
    cat: "mobile", tag: "Android", kind: "Mobile · Android",
    title: "MindCare",
    image: "images/mindcare.png",
    icon: '<path d="M12 21s-7-5-7-11a7 7 0 0 1 14 0c0 6-7 11-7 11z"/><path d="M9 10h6M12 7v6"/>',
    summary: "Mental health classification app built with Jetpack Compose and Kotlin, with complete use-case documentation, test cases and flow diagrams.",
    detail: "Explored an alternate stack with Flutter/Kotlin + IndoBERT, explainability via LIME/SHAP and Whisper speech-to-text. Focused on user flow, technical documentation and draw.io / PlantUML diagrams.",
    stack: ["Kotlin", "Jetpack Compose", "IndoBERT", "XAI"],
    link: "https://drive.google.com/file/d/1FvydHJGWrss0AfaA_4y6JslsxTX2QW4Y/view?usp=sharing", linkLabel: "View details"
  },
  {
    cat: "mobile", tag: "Flutter", kind: "Mobile · Flutter",
    title: "MSME Admin Panel",
    image: "images/msme.png", contain: true,
    icon: '<rect x="4" y="4" width="16" height="16"/><path d="M4 9h16M9 9v11"/>',
    summary: "Role-based mobile admin panel connected to a Laravel 11 + Sanctum backend.",
    detail: "Layered architecture (Core, Data, Presentation) with a token-based authentication flow and PDF document generation.",
    stack: ["Flutter", "Laravel 11", "Sanctum", "REST"],
    link: "https://github.com/kanzennn/ABP-Mobile", linkLabel: "View on GitHub"
  },
  {
    cat: "ai", tag: "NLP", kind: "NLP · Research",
    title: "LFF-POS Tagger",
    icon: '<path d="M4 6h16M4 12h10M4 18h16"/><circle cx="18" cy="12" r="2"/>',
    summary: "Re-implementation of an Indonesian POS tagging paper (linguistic feature fusion) from scratch in modern PyTorch.",
    detail: "Reached ~94.92% weighted-F1, shipped with a Gradio demo UI and Q&A.",
    stack: ["PyTorch", "Gradio", "NLP", "POS Tagging"],
    link: "https://colab.research.google.com/drive/159MpuW_jYrbfWefuY0QPIm-BUrVQBkAH?usp=sharing", linkLabel: "Open notebook"
  },
  {
    cat: "other", tag: "Desktop", kind: "Desktop · Image Processing",
    title: "Iris-Sotoshop",
    image: "images/iris.png",
    icon: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    summary: "Desktop image-processing application built with Python, covering compression, segmentation and edge detection.",
    detail: "Compression (Huffman, arithmetic, DCT, RLE), segmentation (K-Means, Region Growing, Watershed), edge detection and color-space conversion — documented with PlantUML flowcharts.",
    stack: ["Python", "OpenCV", "NumPy", "Tkinter"],
    link: "https://github.com/reevanza/Iris-Sotoshop", linkLabel: "View on GitHub"
  },
  {
    cat: "other", tag: "Geospatial", kind: "Geospatial · Internship",
    title: "SPKLU P-Median Placement",
    image: "images/pmedian_result_map.png",
    icon: '<path d="M12 21s-7-5.3-7-11a7 7 0 0 1 14 0c0 5.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    summary: "Spatial data acquisition and modelling for optimal EV charging station placement in Bandung City.",
    detail: "End-to-end Python pipeline: road network, candidate sites, demand points and ground-truth validation feeding a P-Median model.",
    stack: ["Python", "GeoPandas", "OSMnx", "P-Median"],
    link: "", linkLabel: ""
  }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- render projects ---------- */
const grid = $('#projectGrid');
PROJECTS.forEach((p, i) => {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'project reveal';
  el.dataset.cat = p.cat;
  el.style.setProperty('--rd', i % 2);
  const media = p.image
    ? `<img src="${p.image}" alt="" loading="lazy" class="${p.contain ? 'contain' : ''}">`
    : `<div class="placeholder"><svg viewBox="0 0 24 24">${p.icon}</svg></div>`;
  el.innerHTML = `
    <div class="project-media"><span class="project-tag">${esc(p.tag)}</span>${media}</div>
    <div class="project-body">
      <span class="project-kind">${esc(p.kind)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <div class="chips sm">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <span class="project-more">View details <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
    </div>`;
  el.setAttribute('aria-label', `Open project: ${p.title}`);
  el.addEventListener('click', () => openProject(i));
  grid.appendChild(el);
});

/* ---------- modals ---------- */
let lastFocus = null;
function openModal(m) {
  lastFocus = document.activeElement;
  m.classList.add('open');
  m.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => $('[data-close].icon-btn', m)?.focus(), 50);
}
function closeModal(m) {
  if (!m.classList.contains('open')) return;
  m.classList.remove('open');
  m.setAttribute('aria-hidden', 'true');
  if (!$('.modal.open')) document.body.classList.remove('modal-open');
  lastFocus?.focus?.();
}
$$('.modal').forEach(m => $$('[data-close]', m).forEach(b => b.addEventListener('click', () => closeModal(m))));
addEventListener('keydown', e => { if (e.key === 'Escape') $$('.modal.open').forEach(closeModal); });

const projectModal = $('#projectModal');
function openProject(i) {
  const p = PROJECTS[i];
  const media = p.image
    ? `<div class="modal-media"><img src="${p.image}" alt="${esc(p.title)}" class="${p.contain ? 'contain' : ''}"></div>`
    : `<div class="modal-media project-media" style="border-bottom:1px solid var(--border)"><div class="placeholder"><svg viewBox="0 0 24 24">${p.icon}</svg></div></div>`;
  const link = p.link
    ? `<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${esc(p.linkLabel)}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
    : '';
  $('#projectBody').innerHTML = `${media}
    <div class="modal-content">
      <div class="project-kind">${esc(p.kind)}</div>
      <h3 id="pmTitle">${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      <p>${esc(p.detail)}</p>
      <h4>Tech stack</h4>
      <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      ${link}
    </div>`;
  openModal(projectModal);
}

const cvModal = $('#cvModal');
$$('[data-open-cv]').forEach(b => b.addEventListener('click', () => { closeMenu(); openModal(cvModal); }));

/* ---------- theme toggle ---------- */
$('#themeToggle').addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const next = current === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (e) {}
});

/* ---------- mobile menu ---------- */
const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
function closeMenu() { mobileMenu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
menuBtn.addEventListener('click', () => {
  const open = !mobileMenu.classList.contains('open');
  mobileMenu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('a', mobileMenu).forEach(a => a.addEventListener('click', closeMenu));

/* ---------- hero load-in ---------- */
const startHero = () => requestAnimationFrame(() => document.body.classList.add('loaded'));
(document.fonts?.ready || Promise.resolve()).then(startHero);
setTimeout(startHero, 1200); // fallback if fonts are slow

/* ---------- role rotator ---------- */
(() => {
  const roles = $$('#roleRotator .role');
  if (roles.length < 2 || reduceMotion) return;
  let i = 0;
  setInterval(() => {
    const cur = roles[i];
    i = (i + 1) % roles.length;
    const next = roles[i];
    cur.classList.remove('is-active');
    cur.classList.add('is-leaving');
    next.classList.remove('is-leaving');
    next.classList.add('is-active');
    setTimeout(() => cur.classList.remove('is-leaving'), 700);
  }, 2600);
  // size the rotator to the widest role so the layout does not jump
  const w = Math.max(...roles.map(r => r.getBoundingClientRect().width));
  $('#roleRotator').style.minWidth = Math.ceil(w) + 'px';
})();

/* ---------- counters ---------- */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const dec = parseInt(el.dataset.decimals || '0', 10);
  const fmt = v => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
  if (reduceMotion) { el.textContent = fmt(target); return; }
  const dur = 1600, t0 = performance.now();
  const tick = now => {
    const t = Math.min(1, (now - t0) / dur);
    const e = 1 - Math.pow(1 - t, 4);
    el.textContent = fmt(target * e);
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- scroll reveal ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('in');
    $$('[data-count]', en.target).forEach(c => { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } });
    io.unobserve(en.target);
  });
}, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => io.observe(el));
// hero badge counter
setTimeout(() => $$('.hero [data-count]').forEach(countUp), 900);

/* ---------- nav: scrolled state, active link, indicator ---------- */
const nav = $('#nav'), navLinks = $$('#navLinks a'), indicator = $('#navIndicator');
function moveIndicator(link) {
  if (!link) { indicator.style.opacity = 0; return; }
  indicator.style.opacity = 1;
  indicator.style.width = link.offsetWidth + 'px';
  indicator.style.transform = `translateX(${link.offsetLeft}px)`;
}
const sections = navLinks.map(a => $('#' + a.dataset.section));
function updateActive() {
  const y = scrollY + innerHeight * .35;
  let active = null;
  sections.forEach((s, i) => { if (s && s.offsetTop <= y) active = navLinks[i]; });
  if (scrollY < innerHeight * .4) active = null;
  navLinks.forEach(a => a.classList.toggle('is-active', a === active));
  moveIndicator(active);
}

/* ---------- timeline progress ---------- */
const timeline = $('#timeline'), tlFill = $('#tlFill'), tlItems = $$('.tl-item');
function updateTimeline() {
  const r = timeline.getBoundingClientRect();
  const mid = innerHeight * .6;
  const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
  tlFill.style.transform = `scaleY(${p})`;
  tlItems.forEach(it => {
    const ir = it.getBoundingClientRect();
    it.classList.toggle('active', ir.top + 28 < mid);
  });
}

/* ---------- scroll loop ---------- */
const progress = $('#scrollProgress');
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    nav.classList.toggle('scrolled', scrollY > 10);
    updateActive();
    updateTimeline();
    ticking = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* ---------- project filters ---------- */
const filterBtns = $$('.filter'), filterInd = $('#filterIndicator');
function placeFilterInd(btn) {
  filterInd.style.width = btn.offsetWidth + 'px';
  filterInd.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
}
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', on); });
  placeFilterInd(btn);
  const f = btn.dataset.filter;
  const cards = $$('.project');
  cards.forEach(c => c.classList.add('fade'));
  setTimeout(() => {
    cards.forEach(c => {
      c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f);
      c.classList.add('in');
    });
    // re-order "featured" layout only applies to the first visible card in "All"
    grid.classList.toggle('filtered', f !== 'all');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      cards.filter(c => !c.classList.contains('hide')).forEach((c, i) => {
        c.style.transitionDelay = (i * 60) + 'ms';
        c.classList.remove('fade');
        setTimeout(() => { c.style.transitionDelay = ''; }, 600 + i * 60);
      });
    }));
  }, reduceMotion ? 0 : 260);
}));
const placeActiveFilter = () => placeFilterInd($('.filter.is-active'));
(document.fonts?.ready || Promise.resolve()).then(placeActiveFilter);
addEventListener('resize', placeActiveFilter);
addEventListener('resize', updateActive);

/* ---------- pointer effects (desktop only) ---------- */
if (finePointer && !reduceMotion) {
  // spotlight on project cards
  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.project');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  // magnetic buttons
  $$('.magnetic').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .22;
      const y = (e.clientY - r.top - r.height / 2) * .3;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  // 3D tilt on portrait
  const portrait = $('#portrait');
  portrait.addEventListener('pointermove', e => {
    const r = portrait.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    portrait.style.transform = `perspective(900px) rotateY(${(px - .5) * 8}deg) rotateX(${(.5 - py) * 8}deg)`;
    portrait.style.setProperty('--mx', px * 100 + '%');
    portrait.style.setProperty('--my', py * 100 + '%');
  });
  portrait.addEventListener('pointerleave', () => { portrait.style.transform = ''; });

  // subtle parallax for hero blobs
  const blobs = $$('.blob');
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    blobs.forEach((b, i) => { b.style.translate = `${x * (i ? -30 : 40)}px ${y * (i ? -30 : 40)}px`; });
  }, { passive: true });
}

/* ---------- contact form (opens the visitor's email client) ---------- */
const form = $('#contactForm'), note = $('#formNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
  $$('.field', form).forEach(f => f.classList.remove('invalid'));
  const bad = [];
  if (!name) bad.push(form.name);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad.push(form.email);
  if (!msg) bad.push(form.message);
  if (bad.length) {
    bad.forEach(i => i.closest('.field').classList.add('invalid'));
    note.className = 'form-note error';
    note.textContent = 'Please fill in every field with a valid email.';
    bad[0].focus();
    return;
  }
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`${msg}\n\n— ${name} (${email})`);
  window.location.href = `mailto:exsnois@gmail.com?subject=${subject}&body=${body}`;
  note.className = 'form-note ok';
  note.textContent = 'Opening your email app… Thanks for reaching out!';
  form.reset();
});

$('#year').textContent = new Date().getFullYear();
