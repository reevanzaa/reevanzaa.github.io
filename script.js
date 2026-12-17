/* ============================================================
   Reevanza Abel Desta Arifin — Portfolio scripts
   ============================================================ */

const PROJECTS = [
  {
    cat: "llm-nlp",
    tag: "LLM · RAG · MCP",
    year: "2026",
    kind: "LLM Applications · Backend",
    title: "UMKM AI — RAG-Powered Bookkeeping & Financial Q&A Assistant",
    image: "images/umkm_ai_real.png",
    fit: "contain-flush",
    mediaBg: "#f1f5f9",
    metrics: ["FastAPI + MCP", "Pydantic Validation", "SQL-Grounded RAG"],
    summary: "Natural-language bookkeeping assistant extracting transactions into validated Pydantic schemas and persisting them to SQLite, paired with a grounded RAG + SQL financial Q&A workflow.",
    detail: "Implements text normalization, completeness checks, and relative date resolution before persisting entries to SQLite. Combines knowledge-base retrieval with exact SQL transaction summaries for hallucination-free financial reports; exposed via FastAPI (date-filtered history) and MCP tools (catat_transaksi, laporan, riwayat, daftar_usaha), verified end-to-end with a Pytest suite.",
    stack: ["Python", "FastAPI", "Pydantic", "SQLite", "LLM API", "MCP", "Pytest"],
    link: "https://github.com/reevanzaa/UMKM-AI",
    linkLabel: "View on GitHub"
  },
  {
    cat: "vision-ml",
    tag: "ICoAILO 2026",
    year: "2026",
    kind: "Computer Vision · Medical AI",
    title: "Lung Cytology Image Synthesis with Pix2Pix cGAN",
    image: "images/lung_cytology_real.png",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["3,808 Paired Images", "87 Patient Groups", "3-Seed Eval"],
    summary: "Conditional GAN synthesis of lung adenocarcinoma cytology images from nucleus segmentation masks for medical education, using patient-grouped splitting to prevent data leakage.",
    detail: "Prepared 3,808 paired 512×512 nucleus masks and cytology images across 87 patient groups covering both H&E and PAP staining. Trained Pix2Pix (U-Net generator + PatchGAN discriminator) over three random seeds and evaluated image fidelity and structure with FID, SSIM, PSNR, and LPIPS.",
    stack: ["Python", "TensorFlow", "Pix2Pix cGAN", "U-Net", "PatchGAN", "Computer Vision"],
    link: "https://drive.google.com/file/d/1Nn2h_FtOVUqtWSm1mZdljaG0ChvGj7Ok/view?usp=drive_link",
    linkLabel: "Read Paper"
  },
  {
    cat: "llm-nlp",
    tag: "NLP · KMP",
    year: "2026",
    kind: "NLP · Cross-Platform App",
    title: "MindCare — Multi-label Mental Health Text Classification",
    image: "images/mindcare.png",
    metrics: ["92.74% Weighted F1", "85.86% Accuracy", "9,113 Indonesian Texts"],
    summary: "Fine-tuned IndoBERT on 9,113 Indonesian texts to detect stress, anxiety, and depression indicators, integrated into a cross-platform mobile experience.",
    detail: "Achieved 85.86% accuracy, 92.74% weighted F1, and 78.47% macro F1 on multi-label mental health classification. Built a Kotlin Multiplatform application featuring text and audio input, user authentication, personal analytics dashboard, and scheduled check-in reminders communicating via Ktor Client.",
    stack: ["Python", "PyTorch", "Transformers", "IndoBERT", "Kotlin Multiplatform", "Ktor"],
    link: "https://drive.google.com/file/d/1FvydHJGWrss0AfaA_4y6JslsxTX2QW4Y/view?usp=sharing",
    linkLabel: "View Showcase"
  },
  {
    cat: "llm-nlp",
    tag: "NLP · PyTorch",
    year: "2026",
    kind: "NLP · Sequence Labeling",
    title: "Indonesian Part-of-Speech Tagger (LFF-POS)",
    image: "images/lff_pos.jpg",
    metrics: ["94.92% Weighted F1", "81.80% OOV F1", "8-Config Ablation"],
    summary: "From-scratch PyTorch reimplementation of Linguistic Feature Fusion (BiLSTM + Self-Attention) across 10,030 Indonesian sentences and 24 POS tags, with an interactive Gradio demo.",
    detail: "Evaluated word, character, affix, and contextual representations through an eight-configuration ablation study, reaching 94.92% overall weighted F1 and strong 81.80% out-of-vocabulary (OOV) weighted F1, packaged with an interactive Gradio inference UI.",
    stack: ["Python", "PyTorch", "BiLSTM", "Self-Attention", "Gradio"],
    link: "https://colab.research.google.com/drive/159MpuW_jYrbfWefuY0QPIm-BUrVQBkAH?usp=sharing",
    linkLabel: "Open Notebook"
  },
  {
    cat: "vision-ml",
    tag: "Big Data · ML",
    year: "2026",
    kind: "Big Data · Time-Series Forecasting",
    title: "E-Commerce Demand Forecasting (PySpark + LightGBM)",
    image: "images/bigdata_forecast.png",
    modalImage: "images/bigdata_comparison.png",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["109.95M Events", "MAE 1.56 (Normal)", "PySpark + LightGBM"],
    summary: "Product-level daily demand forecasting pipeline processing 109.95M e-commerce events (~13.67 GiB raw CSV) with PySpark & Parquet into a LightGBM forecasting model across 7,552 active products.",
    detail: "Converted multi-gigabyte REES46 clickstream logs into Snappy-compressed Parquet with Apache PySpark, ran market-demand & Pareto long-tail EDA (Pandas/PyArrow), and engineered lag, rolling, conversion-ratio, relative-price, and momentum features over a 460,672-row daily panel. LightGBM v2 (log1p target) outperformed Naive and 7-Day MA baselines across MAE (1.5568), RMSE (8.4334), and Non-zero MAPE (62.00%) on normal days, with explicit anomaly evaluation of the 7x spike on 17 Nov.",
    stack: ["Python", "PySpark", "LightGBM", "Parquet", "Pandas", "PyArrow"],
    link: "https://github.com/reevanzaa/bigdata-ecommerce-demand-forecasting",
    linkLabel: "View on GitHub"
  },
  {
    cat: "vision-ml",
    tag: "Optimization · GIS",
    year: "2026",
    kind: "Operations Research · Spatial ML",
    title: "EV Charging Station Placement (SPKLU P-Median)",
    image: "images/spklu_p21_map.png",
    modalImage: "images/spklu_p21_summary.png",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["1,550 Configs", "21 Optimal Sites", "1.708 km Avg Dist"],
    summary: "Spatial optimization pipeline for Bandung City EV charging station (SPKLU) placement using a P-Median ILP model over real road-network distances.",
    detail: "Snapped 151 kelurahan demand points (7,136 weighted EVs) and 272 candidate sites to the strongly connected OSMnx road graph and computed shortest-path matrices via Dijkstra. Evaluated 1,550 configurations and selected 21 optimal sites from 1,460 optimal CBC solutions (avg. distance 1.708 km), complete with Folium interactive maps and monotonicity validation.",
    stack: ["Python", "PuLP", "NetworkX", "GeoPandas", "Folium", "SciPy"],
    link: "https://github.com/reevanzaa/Magang-SPKLU",
    linkLabel: "View on GitHub"
  },
  {
    cat: "llm-nlp",
    tag: "Research · vLLM",
    year: "2026",
    kind: "LLM Serving · Research Internship",
    title: "Automated LLM Problem Generator (vLLM)",
    image: "images/llm_generator.jpg",
    metrics: ["1,000+ Questions / mo", "~90% Accuracy", "vLLM Serving"],
    summary: "High-throughput vLLM inference pipeline for automated practice question generation, producing 1,000+ validated questions in one month at ~90% accuracy.",
    detail: "Designed structured prompt workflows, decoding configurations, and validation loops in collaboration with a Telkom University faculty supervisor to improve generation consistency and scale domain-specific educational datasets.",
    stack: ["vLLM", "LLM APIs", "Python", "Prompt Engineering", "NLP"],
    link: "https://github.com/multiagent-system-tutor/tutoring-flow",
    linkLabel: "View on GitHub"
  },
  {
    cat: "systems",
    tag: "Desktop · CV",
    year: "2026",
    kind: "Computer Vision · Desktop App",
    title: "Iris-Sotoshop — Image Processing Suite",
    image: "images/iris_real.png",
    fit: "contain-flush",
    mediaBg: "#f0f0f0",
    metrics: ["Compression + CV", "Segmentation Suite", "Side-by-Side UI"],
    summary: "Python desktop image-processing studio implementing classical compression, segmentation, edge detection, and morphological pipelines from scratch.",
    detail: "Features lossless and lossy compression (Huffman, Arithmetic, DCT, RLE), segmentation (Otsu, K-Means, Region Growing, Watershed), edge detectors (Canny, Sobel, Prewitt), noise modeling, and histogram equalization in a multi-pane desktop interface.",
    stack: ["Python", "OpenCV", "NumPy", "Tkinter"],
    link: "https://github.com/reevanzaa/Iris-Sotoshop",
    linkLabel: "View on GitHub"
  }
];

const GITHUB_REPOS = [
  {
    name: "UMKM-AI",
    url: "https://github.com/reevanzaa/UMKM-AI",
    desc: "RAG-powered bookkeeping & financial Q&A assistant with FastAPI, Pydantic schema validation, SQLite ledger, MCP tool server, and Pytest verification.",
    lang: "Python",
    tags: ["RAG", "MCP", "FastAPI", "SQLite"],
    updated: "Dec 2026"
  },
  {
    name: "bigdata-ecommerce-demand-forecasting",
    url: "https://github.com/reevanzaa/bigdata-ecommerce-demand-forecasting",
    desc: "Big Data & ML demand forecasting pipeline over 109.95M e-commerce events (~13.67 GiB) using PySpark, Snappy Parquet, Pandas/PyArrow, and LightGBM.",
    lang: "Jupyter Notebook",
    tags: ["PySpark", "LightGBM", "Parquet", "Forecasting"],
    updated: "Dec 2026"
  },
  {
    name: "Magang-SPKLU",
    url: "https://github.com/reevanzaa/Magang-SPKLU",
    desc: "Bandung City EV charging station (SPKLU) spatial optimization pipeline using P-Median ILP (PuLP/CBC), OSMnx road graphs, and interactive Folium maps.",
    lang: "Jupyter Notebook",
    tags: ["P-Median", "PuLP", "NetworkX", "Folium"],
    updated: "Aug 2026"
  },
  {
    name: "Iris-Sotoshop",
    url: "https://github.com/reevanzaa/Iris-Sotoshop",
    desc: "Python desktop image-processing application covering image compression, edge detection, morphological transforms, and segmentation pipelines.",
    lang: "Python",
    tags: ["OpenCV", "NumPy", "Computer Vision"],
    updated: "Jun 2026"
  },
  {
    name: "Absensi-FaceRecognition-HandGesture",
    url: "https://github.com/reevanzaa/Absensi-FaceRecognition-HandGesture",
    desc: "Real-time computer vision attendance system combining face recognition with hand gesture verification for anti-spoofing check-ins.",
    lang: "Python",
    tags: ["Face Recognition", "Hand Gesture", "OpenCV"],
    updated: "Nov 2025"
  },
  {
    name: "Motion-Store",
    url: "https://github.com/reevanzaa/Motion-Store",
    desc: "Native Android mobile store application built with Kotlin for the Motion Laboratory final project.",
    lang: "Kotlin",
    tags: ["Kotlin", "Android", "Mobile"],
    updated: "Feb 2026"
  }
];

const LANG_COLORS = {
  "Python": "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  "Kotlin": "#A97BFF",
  "Go": "#00ADD8",
  "Java": "#B07219",
  "CSS": "#563D7C",
  "JavaScript": "#F1E05A"
};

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

  const metricsHtml = p.metrics
    ? `<div class="project-metrics">${p.metrics.map(m => `<span>${esc(m)}</span>`).join('')}</div>`
    : '';
  const extBadge = p.link
    ? `<span class="project-ext">${esc(p.linkLabel)}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>`
    : '';

  const imgClass = [p.fit || '', p.cropTop ? 'crop-top' : ''].filter(Boolean).join(' ');
  const mediaStyle = p.mediaBg ? ` style="background:${p.mediaBg}"` : '';

  el.innerHTML = `
    <div class="project-media"${mediaStyle}>
      <img src="${p.image}" alt="${esc(p.title)}" loading="${i === 0 ? 'eager' : 'lazy'}" class="${imgClass}">
    </div>
    <div class="project-body">
      <div class="project-meta-row">
        <span class="project-kind">${esc(p.kind)}</span>
        <span class="project-badges-inline">
          <span class="project-tag">${esc(p.tag)}</span>
          <span class="project-year">${esc(p.year)}</span>
        </span>
      </div>
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.summary)}</p>
      ${metricsHtml}
      <div class="chips sm">${p.stack.slice(0, 5).map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="project-foot">
        <span class="project-more">Case study <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
        ${extBadge}
      </div>
    </div>`;
  el.setAttribute('aria-label', `Open project: ${p.title}`);
  el.addEventListener('click', () => openProject(i));
  grid.appendChild(el);
});

/* ---------- render GitHub repositories ---------- */
const repoGrid = $('#repoGrid');
function renderRepos(repos) {
  repoGrid.innerHTML = '';
  repos.forEach((r, i) => {
    const a = document.createElement('a');
    a.href = r.url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = 'repo-card reveal in';
    a.style.setProperty('--rd', i % 3);
    const dotColor = LANG_COLORS[r.lang] || '#6b93ff';
    const tagsHtml = (r.tags || []).map(t => `<span>${esc(t)}</span>`).join('');
    a.innerHTML = `
      <div class="repo-top">
        <span class="repo-name">
          <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
          ${esc(r.name)}
        </span>
        <svg class="repo-arrow" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>
      </div>
      <p class="repo-desc">${esc(r.desc)}</p>
      <div class="repo-tags">${tagsHtml}</div>
      <div class="repo-meta">
        <span class="repo-lang"><span class="lang-dot" style="background:${dotColor}"></span>${esc(r.lang || 'Code')}</span>
        <span class="repo-updated">Updated ${esc(r.updated)}</span>
      </div>`;
    repoGrid.appendChild(a);
  });
}
renderRepos(GITHUB_REPOS);

/* Silently hydrate live repo count & updated dates from GitHub API when online */
(async () => {
  try {
    const res = await fetch('https://api.github.com/users/reevanzaa/repos?per_page=100&sort=updated');
    if (!res.ok) return;
    const live = await res.json();
    if (!Array.isArray(live) || !live.length) return;
    const publicCount = live.filter(r => !r.fork).length;
    const pill = $('#ghRepoCount');
    if (pill && publicCount) pill.textContent = `${publicCount} public repos`;

    const byName = new Map(live.map(r => [r.name.toLowerCase(), r]));
    const hydrated = GITHUB_REPOS.map(repo => {
      const match = byName.get(repo.name.toLowerCase());
      if (!match) return repo;
      const d = new Date(match.updated_at);
      const updated = isNaN(d) ? repo.updated : d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      return {
        ...repo,
        lang: match.language || repo.lang,
        updated
      };
    });
    renderRepos(hydrated);
  } catch (e) {
    /* Graceful offline fallback: baked-in repo data is already rendered */
  }
})();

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
  if (m === cvModal) unmountCv();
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
  const metrics = p.metrics
    ? `<div class="modal-metrics">${p.metrics.map(m => `<span>${esc(m)}</span>`).join('')}</div>`
    : '';
  const link = p.link
    ? `<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${esc(p.linkLabel)}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
    : '';
  const modalSrc = p.modalImage || p.image;
  const modalClass = p.fit || '';
  const modalStyle = p.mediaBg ? ` style="background:${p.mediaBg}"` : '';
  $('#projectBody').innerHTML = `
    <div class="modal-media"${modalStyle}><img src="${modalSrc}" alt="${esc(p.title)}" class="${modalClass}"></div>
    <div class="modal-content">
      <div class="project-kind">${esc(p.kind)} · ${esc(p.year)}</div>
      <h3 id="pmTitle">${esc(p.title)}</h3>
      ${metrics}
      <p>${esc(p.summary)}</p>
      <p>${esc(p.detail)}</p>
      <h4>Tech Stack</h4>
      <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="modal-actions">${link}</div>
    </div>`;
  openModal(projectModal);
}

const cvModal = $('#cvModal');
const cvEmbedWrap = $('#cvEmbedWrap');
function mountCv() {
  if (!cvEmbedWrap || cvEmbedWrap.childElementCount) return;
  cvEmbedWrap.innerHTML = `<object class="cv-embed" data="CV_Reevanza_Abel_Desta_Arifin.pdf" type="application/pdf">
    <div class="cv-fallback">
      <p>Your browser can't display the PDF inline.</p>
      <a class="btn btn-primary" href="CV_Reevanza_Abel_Desta_Arifin.pdf" download>Download resume</a>
    </div>
  </object>`;
}
function unmountCv() {
  if (cvEmbedWrap) cvEmbedWrap.innerHTML = '';
}
$$('[data-open-cv]').forEach(b => b.addEventListener('click', () => { closeMenu(); mountCv(); openModal(cvModal); }));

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
setTimeout(startHero, 1000);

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
  }, 2700);
  const measure = () => {
    const w = Math.max(...roles.map(r => r.getBoundingClientRect().width));
    if (w > 0) $('#roleRotator').style.minWidth = Math.ceil(w) + 'px';
  };
  (document.fonts?.ready || Promise.resolve()).then(measure);
  addEventListener('resize', measure);
})();

/* ---------- counters ---------- */
function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const dec = parseInt(el.dataset.decimals || '0', 10);
  const fmt = v => dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
  if (reduceMotion) { el.textContent = fmt(target); return; }
  const dur = 1500, t0 = performance.now();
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
}, { threshold: .12, rootMargin: '0px 0px -36px 0px' });
$$('.reveal').forEach(el => io.observe(el));
setTimeout(() => $$('.hero [data-count]').forEach(countUp), 850);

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
  if (scrollY < innerHeight * .35) active = null;
  navLinks.forEach(a => a.classList.toggle('is-active', a === active));
  moveIndicator(active);
}

/* ---------- timeline progress ---------- */
const timeline = $('#timeline'), tlFill = $('#tlFill'), tlItems = $$('.tl-item');
function updateTimeline() {
  if (!timeline) return;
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
  if (!btn || !filterInd) return;
  filterInd.style.width = btn.offsetWidth + 'px';
  filterInd.style.transform = `translateX(${btn.offsetLeft - 4}px)`;
}
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => {
    const on = b === btn;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', on);
  });
  placeFilterInd(btn);
  const f = btn.dataset.filter;
  const cards = $$('.project');
  cards.forEach(c => c.classList.add('fade'));
  setTimeout(() => {
    cards.forEach(c => {
      c.classList.toggle('hide', f !== 'all' && c.dataset.cat !== f);
      c.classList.add('in');
    });
    grid.classList.toggle('filtered', f !== 'all');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      cards.filter(c => !c.classList.contains('hide')).forEach((c, i) => {
        c.style.transitionDelay = (i * 55) + 'ms';
        c.classList.remove('fade');
        setTimeout(() => { c.style.transitionDelay = ''; }, 560 + i * 55);
      });
    }));
  }, reduceMotion ? 0 : 240);
}));
const placeActiveFilter = () => placeFilterInd($('.filter.is-active'));
(document.fonts?.ready || Promise.resolve()).then(placeActiveFilter);
addEventListener('resize', placeActiveFilter);
addEventListener('resize', updateActive);

/* ---------- pointer effects (desktop only) ---------- */
if (finePointer && !reduceMotion) {
  grid.addEventListener('pointermove', e => {
    const card = e.target.closest('.project');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  $$('.magnetic').forEach(btn => {
    btn.addEventListener('pointermove', e => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * .2;
      const y = (e.clientY - r.top - r.height / 2) * .28;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
  });

  const portrait = $('#portrait');
  if (portrait) {
    portrait.addEventListener('pointermove', e => {
      const r = portrait.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      portrait.style.transform = `perspective(900px) rotateY(${(px - .5) * 8}deg) rotateX(${(.5 - py) * 8}deg)`;
      portrait.style.setProperty('--mx', px * 100 + '%');
      portrait.style.setProperty('--my', py * 100 + '%');
    });
    portrait.addEventListener('pointerleave', () => { portrait.style.transform = ''; });
  }

  const blobs = $$('.blob');
  addEventListener('pointermove', e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    blobs.forEach((b, i) => { b.style.translate = `${x * (i ? -30 : 40)}px ${y * (i ? -30 : 40)}px`; });
  }, { passive: true });
}

/* ---------- copy email button ---------- */
const copyBtn = $('#copyEmail');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const label = $('.copy-label', copyBtn);
    try {
      await navigator.clipboard.writeText('reevanzaa@gmail.com');
      copyBtn.classList.add('copied');
      label.textContent = 'Copied';
      setTimeout(() => {
        copyBtn.classList.remove('copied');
        label.textContent = 'Copy';
      }, 2000);
    } catch (e) {
      label.textContent = 'reevanzaa@gmail.com';
    }
  });
}

/* ---------- contact form ---------- */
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
  window.location.href = `mailto:reevanzaa@gmail.com?subject=${subject}&body=${body}`;
  note.className = 'form-note ok';
  note.textContent = 'Opening your email app… Thanks for reaching out!';
  form.reset();
});

$('#year').textContent = new Date().getFullYear();
