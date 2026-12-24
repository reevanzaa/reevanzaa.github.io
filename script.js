/* ============================================================
   Reevanza Abel Desta Arifin — Portfolio scripts
   ============================================================ */

const PROJECTS = [
  {
    cat: "llm-nlp",
    flagship: "Flagship 1",
    tag: "LLM · RAG · MCP",
    year: "2026",
    kind: "LLM Applications · Backend",
    role: "Sole AI & Backend Engineer",
    title: "UMKM AI — Database-Grounded Financial Assistant",
    image: "images/umkm_ai_real.png",
    fit: "contain-flush",
    mediaBg: "#f1f5f9",
    metrics: ["SQL-Grounded Totals", "4 MCP Tools", "Pytest Verified"],
    summary: "Natural-language bookkeeping assistant extracting informal Indonesian transactions into validated Pydantic schemas persisted to SQLite, paired with hybrid KB RAG + exact SQL Q&A via FastAPI & MCP.",
    detail: "Prevents LLM arithmetic and relative-date drift with a strict Pydantic schema gate on writes (text normalization, completeness checks, relative date resolution such as 'kemarin' → ISO, splitting valid vs rejected items with reasons). On reads, exact SQLite aggregation supplies totals, cashflow delta, and top-5 products while KB RAG grounds bookkeeping advice — exposed via FastAPI REST endpoints and 4 MCP tools (catat_transaksi, laporan, riwayat, daftar_usaha) verified by a modular Pytest suite.",
    stack: ["Python", "FastAPI", "Pydantic", "SQLite", "LLM API", "RAG", "MCP", "Pytest"],
    link: "https://github.com/reevanzaa/UMKM-AI",
    linkLabel: "View on GitHub"
  },
  {
    cat: "llm-nlp",
    flagship: "Flagship 2",
    tag: "NLP · XAI · Android",
    year: "2026",
    kind: "NLP, XAI & Android · PT Dutormasi Membangun Indonesia",
    role: "Project Manager · ML/DL Engineer · NLP & XAI · Mobile Developer",
    title: "MindCare — Explainable Mental Health App",
    image: "images/mindcare.png",
    modalExtraImage: "images/mindcare_real_screens.png",
    modalExtraBg: "#f2f5f3",
    modalExtraAlt: "MindCare Android UI — 7-day trend dashboard, LIME XAI highlights, and session history",
    metrics: ["0.788 Macro F1", "86.95% Accuracy", "19 / 19 UAT", "HKI No. 001392775"],
    summary: "Explainable Indonesian mental-health screening Android app classifying text & voice (Whisper Small) for Stress, Depression & Anxiety with IndoBERT + word-level LIME highlights.",
    detail: "Selected IndoBERT as best across 3 model families and 45+ training configurations (IndoBERT 0.788 macro F1 vs MultiscaleCNN 0.760 and LR+GloVe 0.676), reaching 86.95% accuracy and passing 19/19 UAT cases. Built with Kotlin & Jetpack Compose backed by FastAPI, PostgreSQL & JWT, featuring word-level LIME explanations, a 7-day trend dashboard, session history, and check-in notifications. Registered under Surat Pencatatan Ciptaan (HKI) No. 001392775 (Program Komputer, Universitas Telkom).",
    note: "Early-screening aid, not a medical diagnosis. Group project of 7 (Computing Project, Telkom University · Partner: PT Dutormasi Membangun Indonesia). Team: Reevanza Abel D.A. (PM), Jian Hazel Sitorus, Mikhael Restu Mahardhika, Naufal Arrafi Revanza, Maulida Helyati, Faiz Elfahad Kurniawan, Mohammad Aditya Wiraprana.",
    stack: ["Kotlin", "Jetpack Compose", "FastAPI", "PyTorch", "IndoBERT", "LIME", "Whisper Small", "PostgreSQL", "JWT"],
    link: "https://github.com/Mental-Health-Classifier/Frontend-Mobile",
    linkLabel: "View on GitHub",
    secondaryLink: "https://drive.google.com/file/d/1FvydHJGWrss0AfaA_4y6JslsxTX2QW4Y/view?usp=sharing",
    secondaryLinkLabel: "View Showcase"
  },
  {
    cat: "llm-nlp",
    flagship: "Flagship 3",
    tag: "NLP · PyTorch",
    year: "2026",
    kind: "Sequence Labeling · Ablation Study",
    role: "NLP Researcher & Builder",
    title: "Indonesian POS Tagger (LFF-POS)",
    image: "images/lff_pos.jpg",
    modalExtraImage: "images/lff_pos_gradio.png",
    modalExtraBg: "#0b0f19",
    modalExtraAlt: "LFF-POS Live Gradio Demo — Indonesian POS Tagging Output",
    metrics: ["94.92% Weighted F1", "81.80% OOV F1", "10,030 Sentences · 24 Tags"],
    summary: "From-scratch PyTorch reimplementation of Linguistic Feature Fusion (BiLSTM + Self-Attention) across 10,030 Indonesian sentences and 24 POS tags, with an 8-config ablation and live Gradio demo.",
    detail: "Addresses sharp OOV degradation on morphologically rich Indonesian prefix/suffix patterns (me-, -kan, -an) by fusing word, character, affix, and contextual positional features into a BiLSTM encoder with self-attention. Conducted an 8-configuration ablation study to isolate OOV lift, achieving 94.92% overall weighted F1 and 81.80% OOV weighted F1 with an interactive Gradio tagging UI.",
    stack: ["Python", "PyTorch", "BiLSTM", "Self-Attention", "Gradio"],
    link: "https://colab.research.google.com/drive/159MpuW_jYrbfWefuY0QPIm-BUrVQBkAH?usp=sharing",
    linkLabel: "Colab Notebook"
  },
  {
    cat: "vision-ml",
    tag: "ICoAILO 2026 · 1st Author",
    year: "2026",
    kind: "Medical Computer Vision · Research",
    role: "1st Author · ML Researcher (Telkom Univ · ITB · UNISBA · RS Paru Rotinsulu)",
    title: "Lung Cytology Synthesis with Pix2Pix cGAN",
    image: "images/lung_cytology_real.png",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["3,808 Paired Images", "87 Patient Groups", "H&E 0.4491 / PAP 0.5484 SSIM"],
    summary: "1st-author ICoAILO 2026 manuscript (completed, pending upload) synthesizing lung adenocarcinoma cytology images from nucleus masks using leakage-free patient-grouped splits.",
    detail: "Built 3,808 paired 512×512 adenocarcinoma nucleus masks & H&E/PAP crops across 87 patient groups (61/13/13 patient-grouped split, 0 hash overlap) and trained U-Net + 70×70 PatchGAN over 3 seeds (17, 42, 2026; val-L1 selection). Frozen-test mean ± SD — H&E (n=320): FID 234.71 ± 6.67, SSIM 0.4491 ± 0.0091, PSNR 14.84 ± 0.19 dB, LPIPS 0.3669 ± 0.0074; PAP (n=292): FID 224.87 ± 45.87, SSIM 0.5484 ± 0.0079, PSNR 14.43 ± 0.19 dB, LPIPS 0.4506 ± 0.0415.",
    note: "Paper: “Synthesis of Lung Cytology Images Using Pix2Pix Conditional Generative Adversarial Networks for Potential Use in Medical Education” (exploratory feasibility scope only; not clinical validation).",
    stack: ["Python", "Pix2Pix", "U-Net", "PatchGAN", "torch-fidelity", "LPIPS"],
    link: "https://drive.google.com/file/d/1Nn2h_FtOVUqtWSm1mZdljaG0ChvGj7Ok/view?usp=drive_link",
    linkLabel: "Read Manuscript"
  },
  {
    cat: "vision-ml",
    tag: "Optimization · MILP",
    year: "2026",
    kind: "Operations Research · Geospatial MILP",
    role: "Optimization Intern",
    title: "SPKLU EV Station Siting (Bandung)",
    image: "images/spklu_p21_map.png",
    modalImage: "images/spklu_p21_summary.png",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["1,550 Configs", "p = 21 (<5% >3 km)", "1.708 km Weighted Avg"],
    summary: "Geospatial P-Median MILP optimization for Bandung City EV charging station (SPKLU) siting over the OSMnx road network using PuLP + HiGHS (CBC fallback) & Folium maps.",
    detail: "Evaluated 31 category combinations × p = 1..50 (1,550 configs: 1,460 optimal, 90 infeasible) across 151 kelurahan demand points and 272 candidate sites using Dijkstra road-network distances. Recommended operational p = 21 achieves a 12,188,303 EV-m objective, 1.708 km weighted avg / 1.706 km median distance (<5% EV >3 km), distributed across 8 offices, 5 SPBU, 3 malls, 3 hospitals, and 2 hotels (mathematical minimum at p = 109 / 272 candidates; subject to land, grid & partner validation).",
    stack: ["Python", "PuLP", "HiGHS", "CBC", "OSMnx", "Folium"],
    link: "https://github.com/reevanzaa/Magang-SPKLU",
    linkLabel: "View on GitHub"
  },
  {
    cat: "vision-ml",
    tag: "Big Data · ML",
    year: "2026",
    kind: "Big Data · Tabular Time-Series ML",
    role: "Big Data & ML Engineer",
    title: "E-Commerce Demand Forecasting",
    image: "images/bigdata_forecast.png",
    modalImage: "images/bigdata_comparison.png",
    modalExtraImage: "images/bigdata_features.png",
    modalExtraAlt: "Top 15 LightGBM v2 Gain Features",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["109.95M Events", "1.5568 Normal MAE", "8.4334 RMSE"],
    summary: "Product-level daily demand forecasting over 109.95M REES46 e-commerce events (~13.67 GiB CSV) using PySpark + Snappy Parquet ETL and LightGBM v2 (log1p + momentum).",
    detail: "Built a PySpark + Snappy Parquet parallel ETL pipeline feeding Pandas/PyArrow Pareto & seasonality EDA and LightGBM v2 (log1p target + momentum features) across 7,552 active products (460,672 rows, 14-day time split), explicitly isolating the extreme ~7× Nov-17 spike (153,390 purchases). On normal days (18–30 Nov), beats Naive (2.54 MAE), MA-7 (2.35), and LGBM v1 (1.87) with 1.5568 MAE, 8.4334 RMSE, and 62.00% non-zero MAPE (full-period MAE 2.7765). Top gain features: purchases_roll_mean_7 (35.2%), roll_mean_3 (29.0%), views_lag_1 (6.5%).",
    stack: ["Python", "PySpark", "Parquet", "Pandas", "PyArrow", "LightGBM"],
    link: "https://github.com/reevanzaa/bigdata-ecommerce-demand-forecasting",
    linkLabel: "View on GitHub"
  },
  {
    cat: "vision-ml",
    tag: "CV · Anti-Spoofing",
    year: "2025",
    kind: "Computer Vision · Attendance & HRIS",
    role: "CV & AI Backend Engineer",
    title: "GajadiCair — Face & Gesture Attendance",
    image: "images/gajadicair_real.jpg",
    modalExtraImage: "images/gajadicair_hris.png",
    modalExtraBg: "#f4f6fa",
    modalExtraAlt: "GajadiCair HRIS Backend — Attendance Summary and Overview Payroll",
    fit: "",
    mediaBg: "#090c14",
    metrics: ["9 MediaPipe Gestures", "3-Tier Anti-Spoofing", "8 FastAPI Endpoints"],
    summary: "Dockerized FastAPI AI service combining Haar Cascade + KNN (k=5) face recognition with 9 MediaPipe hand gestures & 3-tier anti-spoofing, feeding an HRIS attendance & payroll backend.",
    detail: "Mitigates photo/proxy check-in spoofing that compromises daily attendance logs and downstream payroll reconciliation. Exposes 8 Dockerized FastAPI endpoints (/enroll, /recognize, and HRIS sync) with 3-tier liveness verification — Basic (Face), Pro (Face + 1 Gesture), and Ultra (Face + 2 Different Hand Gestures) — integrated directly into daily H/T/I/S/A Attendance Summary and Overview Payroll reconciliation, verified with Pytest.",
    stack: ["Python", "OpenCV", "MediaPipe", "FastAPI", "Docker", "Pytest"],
    link: "https://github.com/kanzennn/GajadiCair-Face-Recognition",
    linkLabel: "View on GitHub"
  },
  {
    cat: "llm-nlp",
    tag: "Research · vLLM",
    year: "2026",
    kind: "LLM Serving · Research Internship",
    role: "Research Intern — LLMs (Dec 2025 – Feb 2026)",
    title: "vLLM Automated Question Generator",
    image: "images/llm_generator.jpg",
    metrics: ["1,000+ Questions (1 mo)", "~90% Accuracy", "vLLM Serving"],
    summary: "High-throughput vLLM generation pipeline with structured prompt templates and decoding tuning, producing 1,000+ verified practice questions in one month at ~90% accuracy.",
    detail: "Built during the Dec 2025 – Feb 2026 Telkom University lab internship to scale consistent practice question authoring for large student cohorts through an iterative faculty-supervisor refinement loop.",
    note: "Internal lab pipeline (Telkom University): model checkpoints, prompts, and generated question banks were hosted on internal laboratory infrastructure.",
    stack: ["vLLM", "Python", "LLMs", "Prompt Engineering"],
    link: "",
    linkLabel: ""
  },
  {
    cat: "systems",
    tag: "Desktop · Python",
    year: "2026",
    kind: "Desktop CV · Image Processing",
    role: "Desktop CV Developer",
    title: "Iris-Sotoshop CV Studio",
    image: "images/iris_real.png",
    fit: "contain-flush",
    mediaBg: "#f0f0f0",
    metrics: ["Compression + CV", "Segmentation Suite", "Multi-Pane UI"],
    summary: "Python/OpenCV desktop image-processing studio implementing compression (Huffman, DCT, RLE), segmentation (Otsu, K-Means, Watershed) & edge detection (Canny, Sobel, Prewitt) from scratch.",
    detail: "Multi-pane Tkinter desktop application displaying original, HSV, Canny edge, and RGB histogram views side-by-side alongside from-scratch implementations of classical compression, morphological operations, noise filters, and segmentation algorithms.",
    stack: ["Python", "OpenCV", "NumPy", "Tkinter"],
    link: "https://github.com/reevanzaa/Iris-Sotoshop",
    linkLabel: "View on GitHub"
  },
  {
    cat: "systems",
    tag: "Mobile · Kotlin",
    year: "2025",
    kind: "Native Android Application",
    role: "Android Developer",
    title: "MotionMyAnimeList",
    image: "images/motion_myanimelist_real.jpg",
    fit: "contain",
    mediaBg: "#ffffff",
    metrics: ["Ranked Catalog", "Keyword Search", "Local Favorites"],
    summary: "Native Kotlin Android application for browsing ranked anime (type, episodes, score, rank), real-time keyword search, and local favorites management.",
    detail: "Built in native Kotlin with Gradle KTS, covering a ranked anime catalog feed displaying title metadata (type, episode count, score, rank), interactive keyword search & filtered results, and persistent local favorites.",
    stack: ["Kotlin", "Android", "Gradle KTS"],
    link: "https://github.com/reevanzaa/MotionMyAnimeList",
    linkLabel: "View on GitHub"
  },
  {
    cat: "systems",
    archived: true,
    tag: "Mobile · Kotlin",
    year: "2025",
    kind: "Native Android · MotionLab",
    role: "Android Developer",
    title: "MotionStore",
    image: "images/motion_store_real.png",
    fit: "contain",
    mediaBg: "#f4f5f8",
    metrics: ["Jetpack Compose", "Room + Retrofit", "MVVM · Archived"],
    summary: "Android e-commerce app built with Jetpack Compose, Room, Retrofit & MVVM — covering catalog explore, product detail, shopping cart, and checkout flow.",
    detail: "Archived Motion Laboratory Android project implementing a complete e-commerce flow (Explore, Detail, Cart & Checkout) with declarative Jetpack Compose screens, local Room storage, Retrofit networking, and clean MVVM architecture.",
    stack: ["Kotlin", "Jetpack Compose", "Room", "Retrofit", "MVVM"],
    link: "https://github.com/reevanzaa/Motion-Store",
    linkLabel: "View Repo (Archived)"
  }
];

const GITHUB_REPOS = [
  {
    name: "UMKM-AI",
    url: "https://github.com/reevanzaa/UMKM-AI",
    desc: "Database-grounded bookkeeping & financial Q&A assistant with FastAPI, Pydantic schema validation, SQLite ledger, 4 MCP tools, and Pytest verification.",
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
    desc: "Bandung City EV charging station (SPKLU) siting via P-Median MILP (PuLP + HiGHS/CBC), OSMnx road graphs, and interactive Folium maps.",
    lang: "Jupyter Notebook",
    tags: ["P-Median MILP", "PuLP", "OSMnx", "Folium"],
    updated: "Aug 2026"
  },
  {
    name: "Iris-Sotoshop",
    url: "https://github.com/reevanzaa/Iris-Sotoshop",
    desc: "Python/OpenCV desktop image-processing studio for compression (Huffman, DCT, RLE), segmentation (Otsu, K-Means, Watershed) & edge detection.",
    lang: "Python",
    tags: ["OpenCV", "NumPy", "Tkinter"],
    updated: "Jun 2026"
  },
  {
    name: "MotionMyAnimeList",
    url: "https://github.com/reevanzaa/MotionMyAnimeList",
    desc: "Native Kotlin Android application for browsing ranked anime catalogs (type, episodes, score, rank), keyword search, and local favorites.",
    lang: "Kotlin",
    tags: ["Kotlin", "Android", "Gradle KTS"],
    updated: "Feb 2026"
  },
  {
    name: "Motion-Store",
    url: "https://github.com/reevanzaa/Motion-Store",
    desc: "Archived Android e-commerce application built with Jetpack Compose, Room, Retrofit & MVVM — explore, product detail, cart & checkout flow.",
    lang: "Kotlin",
    tags: ["Jetpack Compose", "Room", "Retrofit", "MVVM"],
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

  const flagshipBadge = p.flagship
    ? `<span class="project-flagship">★ ${esc(p.flagship)}</span>`
    : '';
  const archivedBadge = p.archived
    ? `<span class="project-archived">Archived</span>`
    : '';

  el.innerHTML = `
    <div class="project-media"${mediaStyle}>
      <img src="${p.image}" alt="${esc(p.title)}" loading="${i === 0 ? 'eager' : 'lazy'}" class="${imgClass}">
    </div>
    <div class="project-body">
      <div class="project-meta-row">
        <span class="project-kind">${esc(p.kind)}</span>
        <span class="project-badges-inline">
          ${flagshipBadge}
          ${archivedBadge}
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
  const primaryLink = p.link
    ? `<a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">${esc(p.linkLabel)}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
    : '';
  const secondaryLink = p.secondaryLink
    ? `<a class="btn btn-ghost" href="${p.secondaryLink}" target="_blank" rel="noopener">${esc(p.secondaryLinkLabel)}<svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`
    : '';
  const roleHtml = p.role
    ? `<div class="modal-role"><span>Role</span><strong>${esc(p.role)}</strong></div>`
    : '';
  const noteHtml = p.note
    ? `<p class="modal-note">${esc(p.note)}</p>`
    : '';
  const flagshipModal = p.flagship
    ? `<span class="project-flagship">★ ${esc(p.flagship)}</span>`
    : '';
  const archivedModal = p.archived
    ? `<span class="project-archived">Archived</span>`
    : '';
  const modalSrc = p.modalImage || p.image;
  const modalClass = p.fit || '';
  const modalStyle = p.mediaBg ? ` style="background:${p.mediaBg}"` : '';
  const extraBg = p.modalExtraBg || p.mediaBg;
  const extraStyle = extraBg ? ` style="background:${extraBg}"` : '';
  const extraImgHtml = p.modalExtraImage
    ? `<div class="modal-extra-media"${extraStyle}><img src="${p.modalExtraImage}" alt="${esc(p.modalExtraAlt || p.title)}" class="contain" loading="lazy"></div>`
    : '';
  $('#projectBody').innerHTML = `
    <div class="modal-media"${modalStyle}><img src="${modalSrc}" alt="${esc(p.title)}" class="${modalClass}"></div>
    <div class="modal-content">
      <div class="modal-eyebrow-row">
        <div class="project-kind">${esc(p.kind)} · ${esc(p.year)}</div>
        ${flagshipModal}${archivedModal}
      </div>
      <h3 id="pmTitle">${esc(p.title)}</h3>
      ${roleHtml}
      ${metrics}
      <p>${esc(p.summary)}</p>
      <p>${esc(p.detail)}</p>
      ${extraImgHtml}
      ${noteHtml}
      <h4>Tech Stack</h4>
      <div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      ${primaryLink || secondaryLink ? `<div class="modal-actions">${primaryLink}${secondaryLink}</div>` : ''}
    </div>`;
  openModal(projectModal);
}

const cvModal = $('#cvModal');
const cvEmbedWrap = $('#cvEmbedWrap');
function mountCv() {
  if (!cvEmbedWrap || cvEmbedWrap.childElementCount) return;
  cvEmbedWrap.innerHTML = `<object class="cv-embed" data="CV_Reevanza_Abel_Desta_Arifin.pdf?v=2" type="application/pdf">
    <div class="cv-fallback">
      <p>Your browser can't display the PDF inline.</p>
      <a class="btn btn-primary" href="CV_Reevanza_Abel_Desta_Arifin.pdf?v=2" download="CV_Reevanza_Abel_Desta_Arifin.pdf">Download resume</a>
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
  filterInd.style.transform = `translateX(${btn.offsetLeft}px)`;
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
