(() => {
  "use strict";

  const TOTAL_PAGES = 22;
  const TOTAL_LEAVES = 12; // Leaf 0 (Cover / P1) ... Leaf 11 (P22 / Back Cover)

  const CHAPTERS = [
    {
      id: 1,
      title: "Prolog & Pengantar Praaksara",
      short: "Prolog",
      startPage: 1,
      endPage: 4,
      era: "Pengantar · ±50.000 SM",
      summary:
        "Lucy mendapat tugas sejarah tentang Zaman Praaksara dan mengunjungi Museum Sejarah & Purbakala. Gelang teknologinya bereaksi dengan batu kuno hingga membawanya ke masa 50.000 SM. Di sini kita belajar arti Praaksara (Nirleka), sumber sejarah berupa Fosil dan Artefak, serta empat pembagian babak sosial-ekonomi manusia purba.",
    },
    {
      id: 2,
      title: "Masa Paleolitikum (Berburu & Meramu Tingkat Awal)",
      short: "Paleolitikum",
      startPage: 5,
      endPage: 8,
      era: "Zaman Batu Tua",
      summary:
        "Lucy mendarat di masa berburu dan meramu tingkat awal. Manusia purba hidup berkelompok kecil dan berpindah-pindah (nomaden) dengan sistem Food Gathering—mengumpulkan buah, umbi, serta berburu. Perkakasnya masih kasar dan belum diasah seperti Kapak Perimbas / Kapak Genggam serta alat dari tulang dan tanduk.",
    },
    {
      id: 3,
      title: "Masa Mesolitikum (Berburu & Meramu Tingkat Lanjut)",
      short: "Mesolitikum",
      startPage: 9,
      endPage: 12,
      era: "Zaman Batu Tengah",
      summary:
        "Di tepi pantai, Lucy menemukan Kjokkenmoddinger (tumpukan sampah kulit kerang purba). Manusia mulai mengenal pembagian kerja, menggunakan api untuk memasak, memakai Kapak Sumatra (Pebble) yang diasah sebagian dan Bone Culture, serta melukis cap tangan dan hewan di dinding gua sebagai awal sistem kepercayaan.",
    },
    {
      id: 4,
      title: "Masa Neolitikum (Masa Bercocok Tanam)",
      short: "Neolitikum",
      startPage: 13,
      endPage: 17,
      era: "Zaman Batu Baru",
      summary:
        "Terjadi revolusi besar dari Food Gathering menjadi Food Producing! Manusia hidup menetap (sedenter) di rumah kayu, bergotong royong di ladang, mengasah kapak batu hingga halus dan tajam, serta membaca Rasi Bintang Waluku (Orion) sebagai kalender tanam. Lucy hampir memicu Butterfly Effect karena benih jagung modernnya terjatuh.",
    },
    {
      id: 5,
      title: "Masa Megalitikum (Zaman Batu Besar)",
      short: "Megalitikum",
      startPage: 18,
      endPage: 22,
      era: "Zaman Batu Besar",
      summary:
        "Masyarakat mengembangkan bangunan batu raksasa untuk ritual dan pemujaan roh nenek moyang (Animisme & Dinamisme). Lucy menyaksikan langsung Menhir (tugu batu), Dolmen (meja batu sesaji), Sarkofagus (peti mati batu beserta bekal kubur), hingga berlari menaiki Punden Berundak sebelum portal membawanya menuju Zaman Logam.",
    },
  ];

  const GLOSSARY = [
    {
      term: "Praaksara (Nirleka)",
      desc: "Masa sebelum manusia mengenal tulisan. Di Indonesia berakhir sekitar abad ke-4/5 Masehi dengan ditemukannya Prasasti Yupa di Kutai.",
    },
    {
      term: "Fosil & Artefak",
      desc: "Sumber utama sejarah praaksara: fosil adalah sisa makhluk hidup yang membatu, sedangkan artefak adalah benda perkakas buatan manusia purba.",
    },
    {
      term: "Food Gathering",
      desc: "Cara hidup mengumpulkan makanan langsung dari alam (meramu buah/umbi dan berburu), ciri utama masa Paleolitikum.",
    },
    {
      term: "Kapak Perimbas / Genggam",
      desc: "Perkakas batu zaman Paleolitikum yang masih kasar dan belum diasah, dibuat dengan membenturkan batu untuk mendapat sisi tajam.",
    },
    {
      term: "Kjokkenmoddinger",
      desc: "Tumpukan sampah dapur berupa kulit kerang dan siput laut yang menggunung di tepi pantai pada masa Mesolitikum.",
    },
    {
      term: "Kapak Sumatra (Pebble)",
      desc: "Batu bulat yang dipangkas pada satu sisinya hingga tajam sementara sisi lainnya dibiarkan bulat agar nyaman digenggam.",
    },
    {
      term: "Sedenter & Food Producing",
      desc: "Pola hidup menetap di desa terorganisir sambil memproduksi makanan sendiri lewat bercocok tanam dan beternak pada masa Neolitikum.",
    },
    {
      term: "Rasi Bintang Waluku (Orion)",
      desc: "Kalender alam yang diamati masyarakat Neolitikum untuk menentukan datangnya musim hujan dan waktu menanam benih.",
    },
    {
      term: "Menhir, Dolmen & Sarkofagus",
      desc: "Peninggalan Megalitikum: Menhir (tugu batu pemujaan roh), Dolmen (meja batu sesaji), dan Sarkofagus (peti mati batu berisi bekal kubur).",
    },
    {
      term: "Punden Berundak",
      desc: "Bangunan batu bertingkat pada zaman Megalitikum yang berfungsi sebagai tempat suci pemujaan roh nenek moyang.",
    },
    {
      term: "Animisme & Dinamisme",
      desc: "Sistem kepercayaan purba terhadap roh leluhur (Animisme) serta kekuatan gaib yang bersemayam pada benda atau alam (Dinamisme).",
    },
  ];

  const QUIZ = [
    {
      q: "1. Di Indonesia, berakhirnya Zaman Praaksara sekitar abad ke-4 atau ke-5 Masehi ditandai dengan ditemukannya...",
      options: [
        "Prasasti Yupa di Kutai",
        "Tumpukan Kjokkenmoddinger",
        "Lukisan cap tangan di gua",
        "Bangunan Punden Berundak",
      ],
      answer: 0,
      explain: "Pada halaman 3, buku sejarah Lucy menjelaskan Prasasti Yupa di Kutai menandai berakhirnya masa praaksara di Indonesia.",
    },
    {
      q: "2. Tumpukan cangkang kerang raksasa yang merupakan sampah dapur manusia purba di masa Mesolitikum disebut...",
      options: ["Sarkofagus", "Kjokkenmoddinger", "Kapak Perimbas", "Abris Sous Roche"],
      answer: 1,
      explain: "Di Chapter 3 (halaman 9), Lucy mendarat di atas bukit kerang raksasa yang disebut Kjokkenmoddinger.",
    },
    {
      q: "3. Perubahan besar cara hidup dari Food Gathering menjadi Food Producing dan hidup menetap (sedenter) terjadi pada masa...",
      options: ["Paleolitikum", "Mesolitikum", "Neolitikum", "Megalitikum"],
      answer: 2,
      explain: "Revolusi Neolitikum (Chapter 4, halaman 13) menandai manusia mulai bercocok tanam, beternak, dan tinggal di rumah kayu permanen.",
    },
    {
      q: "4. Pada masa Neolitikum, rasi bintang apakah yang dijadikan kalender alam untuk menentukan waktu menanam benih?",
      options: ["Rasi Pari", "Rasi Waluku (Orion)", "Rasi Biduk", "Rasi Scorpio"],
      answer: 1,
      explain: "Di halaman 14, ketua adat dan masyarakat Neolitikum membaca Rasi Bintang Waluku (Orion) untuk memprediksi musim hujan.",
    },
    {
      q: "5. Bangunan meja batu untuk meletakkan sesaji penghormatan arwah nenek moyang pada zaman Megalitikum disebut...",
      options: ["Menhir", "Sarkofagus", "Dolmen", "Kapak Sumatra"],
      answer: 2,
      explain: "Di halaman 19, Lucy mengamati ritual di sekitar Dolmen, yaitu meja batu tempat meletakkan sesaji.",
    },
  ];

  // State
  const state = {
    singleMode: window.innerWidth < 860,
    manualMode: false,
    spread: 0, // 0..12 in 2-page mode
    singlePage: 0, // 0..23 in 1-page mode (0=Cover, 1..22=Pages, 23=Back)
    zoom: 1,
    panX: 0,
    panY: 0,
    soundEnabled: true,
    activeStudyTab: "summary",
    quizAnswers: {},
    isAnimating: false,
  };

  // DOM References
  const stage = document.getElementById("stage");
  const zoomViewport = document.getElementById("zoomViewport");
  const bookWrapper = document.getElementById("bookWrapper");
  const book = document.getElementById("book");

  const btnHome = document.getElementById("btnHome");
  const btnViewMode = document.getElementById("btnViewMode");
  const viewModeLabel = document.getElementById("viewModeLabel");
  const btnZoomOut = document.getElementById("btnZoomOut");
  const btnZoomReset = document.getElementById("btnZoomReset");
  const btnZoomIn = document.getElementById("btnZoomIn");
  const btnThumbs = document.getElementById("btnThumbs");
  const btnStudy = document.getElementById("btnStudy");
  const btnSound = document.getElementById("btnSound");
  const soundIconOn = document.getElementById("soundIconOn");
  const soundIconOff = document.getElementById("soundIconOff");
  const btnFullscreen = document.getElementById("btnFullscreen");

  const btnPrevSide = document.getElementById("btnPrevSide");
  const btnNextSide = document.getElementById("btnNextSide");
  const btnFirst = document.getElementById("btnFirst");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const btnLast = document.getElementById("btnLast");
  const pageSlider = document.getElementById("pageSlider");
  const currentChapterBadge = document.getElementById("currentChapterBadge");
  const pageCounter = document.getElementById("pageCounter");
  const chapterPills = Array.from(document.querySelectorAll(".ch-pill"));
  const stageHint = document.getElementById("stageHint");

  const thumbsBackdrop = document.getElementById("thumbsBackdrop");
  const thumbsGrid = document.getElementById("thumbsGrid");
  const btnCloseThumbs = document.getElementById("btnCloseThumbs");

  const studyBackdrop = document.getElementById("studyBackdrop");
  const studyBody = document.getElementById("studyBody");
  const btnCloseStudy = document.getElementById("btnCloseStudy");
  const tabBtns = Array.from(document.querySelectorAll(".tab-btn"));

  let audioCtx = null;
  let leaves = [];
  let singleCards = [];

  // Helpers
  function pageSrc(num) {
    return `assets/pages/page-${String(num).padStart(2, "0")}.jpg`;
  }

  function thumbSrc(num) {
    return `assets/thumbs/page-${String(num).padStart(2, "0")}.jpg`;
  }

  function getChapterForPage(pageNum) {
    if (pageNum <= 0 || pageNum > TOTAL_PAGES) return null;
    return CHAPTERS.find((c) => pageNum >= c.startPage && pageNum <= c.endPage) || null;
  }

  function playFlipSound() {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const duration = 0.16;
      const sampleRate = audioCtx.sampleRate;
      const buffer = audioCtx.createBuffer(1, Math.floor(sampleRate * duration), sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const env = Math.sin((i / data.length) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.28;
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1100, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2400, audioCtx.currentTime + duration);
      filter.Q.value = 1.2;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.22, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      noise.start();
    } catch (_) {
      // Ignore audio errors when blocked
    }
  }

  // Cover & Back Cover HTML builders
  function buildFrontCoverHTML() {
    return `
      <div class="cover-card">
        <div class="cover-top">
          <span class="cover-tag">Komik Edukasi Sejarah</span>
          <span class="cover-pages-badge">5 Chapter · 22 Halaman</span>
        </div>
        <div class="cover-hero">
          <img src="${pageSrc(1)}" alt="Ilustrasi Sampul Petualangan Lucy di Zaman Praaksara" />
          <div class="cover-hero-scrim">
            <span class="cover-kicker">Edisi Flipbook Interaktif</span>
            <h1 class="cover-title">Petualangan Lucy:<br/>Menjelajahi Zaman Praaksara</h1>
            <p class="cover-subtitle">Dari ruang kelas dan museum purbakala hingga menembus portal waktu 50.000 Sebelum Masehi.</p>
          </div>
        </div>
        <div class="cover-footer">
          <div class="cover-eras">
            <span>Prolog</span>
            <span>Paleolitikum</span>
            <span>Mesolitikum</span>
            <span>Neolitikum</span>
            <span>Megalitikum</span>
          </div>
          <button class="cover-cta" data-action="open-book">
            Buka Buku &amp; Mulai Membaca
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>
    `;
  }

  function buildBackCoverHTML() {
    return `
      <div class="back-cover-card">
        <div class="back-cover-body">
          <h2>Tamat Bagian I: Zaman Batu</h2>
          <p>Lucy telah melampaui empat babak penting kehidupan manusia purba sebelum portal membawanya menuju babak berikutnya: <strong>Zaman Logam (Masa Perundagian)</strong>!</p>
          <div class="timeline-mini">
            <div class="timeline-item">
              <strong>1. Paleolitikum (Hal. 5–8)</strong>
              <span>Food Gathering · Nomaden · Kapak Perimbas</span>
            </div>
            <div class="timeline-item">
              <strong>2. Mesolitikum (Hal. 9–12)</strong>
              <span>Kjokkenmoddinger · Kapak Sumatra · Lukisan Gua</span>
            </div>
            <div class="timeline-item">
              <strong>3. Neolitikum (Hal. 13–17)</strong>
              <span>Food Producing · Sedenter · Rasi Bintang Waluku</span>
            </div>
            <div class="timeline-item">
              <strong>4. Megalitikum (Hal. 18–22)</strong>
              <span>Menhir · Dolmen · Sarkofagus · Punden Berundak</span>
            </div>
          </div>
        </div>
        <div class="back-cover-actions">
          <button class="back-btn" data-action="restart-book">Baca dari Awal</button>
          <button class="back-btn primary" data-action="open-quiz">Uji Pemahaman (Kuis)</button>
        </div>
      </div>
    `;
  }

  function createPageImageFace(pageNum, sideClass) {
    const face = document.createElement("div");
    face.className = `page-face ${sideClass}`;

    const img = document.createElement("img");
    img.className = "page-img";
    img.alt = `Halaman ${pageNum} Komik Zaman Praaksara`;
    img.decoding = "async";
    img.dataset.src = pageSrc(pageNum);
    if (pageNum <= 4) img.src = pageSrc(pageNum);

    const cue = document.createElement("div");
    cue.className = "corner-cue";

    face.appendChild(img);
    face.appendChild(cue);
    return face;
  }

  // Build 2-Page Spread Leaves
  function buildSpreadBook() {
    book.innerHTML = "";
    leaves = [];
    singleCards = [];

    for (let i = 0; i < TOTAL_LEAVES; i++) {
      const leaf = document.createElement("div");
      leaf.className = "leaf";
      leaf.dataset.leafIndex = String(i);

      // Front face (right side before flip)
      let frontFace;
      if (i === 0) {
        frontFace = document.createElement("div");
        frontFace.className = "page-face page-front";
        frontFace.innerHTML = buildFrontCoverHTML();
        const cue = document.createElement("div");
        cue.className = "corner-cue";
        frontFace.appendChild(cue);
      } else {
        const frontPageNum = i * 2;
        frontFace = createPageImageFace(frontPageNum, "page-front");
      }

      // Back face (left side after flip)
      let backFace;
      if (i === TOTAL_LEAVES - 1) {
        backFace = document.createElement("div");
        backFace.className = "page-face page-back";
        backFace.innerHTML = buildBackCoverHTML();
        const cue = document.createElement("div");
        cue.className = "corner-cue";
        backFace.appendChild(cue);
      } else {
        const backPageNum = i * 2 + 1;
        backFace = createPageImageFace(backPageNum, "page-back");
      }

      leaf.appendChild(frontFace);
      leaf.appendChild(backFace);
      book.appendChild(leaf);
      leaves.push(leaf);
    }

    attachCoverActions();
    updateSpreadVisuals(false);
  }

  // Build Single-Page 3D Deck
  function buildSingleBook() {
    book.innerHTML = "";
    leaves = [];
    singleCards = [];

    for (let p = 0; p <= TOTAL_PAGES + 1; p++) {
      const card = document.createElement("div");
      card.className = "leaf";
      card.dataset.singleIndex = String(p);

      const front = document.createElement("div");
      front.className = "page-face page-front";
      if (p === 0) {
        front.innerHTML = buildFrontCoverHTML();
      } else if (p === TOTAL_PAGES + 1) {
        front.innerHTML = buildBackCoverHTML();
      } else {
        const img = document.createElement("img");
        img.className = "page-img";
        img.alt = `Halaman ${p} Komik Zaman Praaksara`;
        img.decoding = "async";
        img.dataset.src = pageSrc(p);
        if (p <= 4) img.src = pageSrc(p);
        front.appendChild(img);
      }

      const cue = document.createElement("div");
      cue.className = "corner-cue";
      front.appendChild(cue);

      card.appendChild(front);
      book.appendChild(card);
      singleCards.push(card);
    }

    attachCoverActions();
    updateSingleVisuals(false);
  }

  function attachCoverActions() {
    book.querySelectorAll('[data-action="open-book"]').forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        nextPage();
      });
    });
    book.querySelectorAll('[data-action="restart-book"]').forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        goToPosition(0);
      });
    });
    book.querySelectorAll('[data-action="open-quiz"]').forEach((el) => {
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        openStudyModal("quiz");
      });
    });
  }

  // Sizing calculation so the book always fits cleanly inside stage
  function resizeBook() {
    const rect = stage.getBoundingClientRect();
    const padX = window.innerWidth < 760 ? 20 : 120;
    const padY = 44;
    const availW = Math.max(240, rect.width - padX);
    const availH = Math.max(300, rect.height - padY);
    const aspect = 1200 / 1905; // ~0.6299

    let pageH = availH;
    let pageW = pageH * aspect;

    if (state.singleMode) {
      if (pageW > availW) {
        pageW = availW;
        pageH = pageW / aspect;
      }
    } else {
      if (pageW * 2 > availW) {
        pageW = availW / 2;
        pageH = pageW / aspect;
      }
    }

    document.documentElement.style.setProperty("--page-w", `${Math.floor(pageW)}px`);
    document.documentElement.style.setProperty("--page-h", `${Math.floor(pageH)}px`);
  }

  // Preload nearby images
  function preloadNearby(centerPage) {
    const start = Math.max(1, centerPage - 3);
    const end = Math.min(TOTAL_PAGES, centerPage + 5);
    const imgs = book.querySelectorAll("img[data-src]");
    imgs.forEach((img) => {
      const m = img.dataset.src.match(/page-(\d+)\.jpg/);
      if (!m) return;
      const num = parseInt(m[1], 10);
      if (num >= start && num <= end && !img.getAttribute("src")) {
        img.src = img.dataset.src;
      }
    });
  }

  // Update Spread Mode visuals
  function updateSpreadVisuals(playSound = true) {
    const s = state.spread;
    book.classList.remove("single-mode", "pos-front", "pos-back");
    if (s === 0) book.classList.add("pos-front");
    else if (s === TOTAL_LEAVES) book.classList.add("pos-back");

    leaves.forEach((leaf, idx) => {
      leaf.style.transform = "";
      if (idx < s) {
        leaf.classList.add("flipped");
        leaf.style.zIndex = String(idx + 1);
      } else {
        leaf.classList.remove("flipped");
        leaf.style.zIndex = String(TOTAL_LEAVES - idx + 1);
      }
    });

    if (playSound) playFlipSound();
    const centerPage = s === 0 ? 1 : s === TOTAL_LEAVES ? 22 : s * 2;
    preloadNearby(centerPage);
    syncUI();
  }

  // Update Single-Page Mode visuals
  function updateSingleVisuals(playSound = true) {
    const p = state.singlePage;
    book.classList.add("single-mode");
    book.classList.remove("pos-front", "pos-back");

    singleCards.forEach((card, idx) => {
      if (idx < p) {
        card.style.transform = "rotateY(-120deg)";
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.zIndex = String(idx + 1);
      } else if (idx === p) {
        card.style.transform = "rotateY(0deg)";
        card.style.opacity = "1";
        card.style.pointerEvents = "auto";
        card.style.zIndex = String(TOTAL_PAGES + 10);
      } else {
        card.style.transform = "rotateY(0deg)";
        card.style.opacity = idx === p + 1 ? "1" : "0";
        card.style.pointerEvents = "none";
        card.style.zIndex = String(TOTAL_PAGES + 5 - idx);
      }
    });

    if (playSound) playFlipSound();
    preloadNearby(p === 0 ? 1 : p);
    syncUI();
  }

  function syncUI() {
    let activeChapter = null;
    let activePages = [];

    if (state.singleMode) {
      const p = state.singlePage;
      pageSlider.max = String(TOTAL_PAGES + 1);
      pageSlider.value = String(p);

      if (p === 0) {
        currentChapterBadge.textContent = "Sampul Depan";
        pageCounter.textContent = `Sampul · ${TOTAL_PAGES} Halaman`;
      } else if (p === TOTAL_PAGES + 1) {
        currentChapterBadge.textContent = "Penutup & Ringkasan";
        pageCounter.textContent = `Sampul Belakang`;
      } else {
        activeChapter = getChapterForPage(p);
        activePages = [p];
        currentChapterBadge.textContent = activeChapter ? `Chapter ${activeChapter.id}: ${activeChapter.title}` : "Komik";
        pageCounter.textContent = `Halaman ${p} / ${TOTAL_PAGES}`;
      }

      const atStart = p === 0;
      const atEnd = p === TOTAL_PAGES + 1;
      btnPrevSide.disabled = btnPrev.disabled = btnFirst.disabled = atStart;
      btnNextSide.disabled = btnNext.disabled = btnLast.disabled = atEnd;
      stageHint.style.opacity = p === 0 ? "1" : "0.75";
    } else {
      const s = state.spread;
      pageSlider.max = String(TOTAL_LEAVES);
      pageSlider.value = String(s);

      if (s === 0) {
        currentChapterBadge.textContent = "Sampul Depan";
        pageCounter.textContent = `Sampul · ${TOTAL_PAGES} Halaman`;
      } else if (s === TOTAL_LEAVES) {
        currentChapterBadge.textContent = "Penutup & Ringkasan";
        pageCounter.textContent = `Sampul Belakang`;
      } else {
        const leftP = s * 2 - 1;
        const rightP = s * 2;
        activePages = [leftP, rightP];
        const chLeft = getChapterForPage(leftP);
        const chRight = getChapterForPage(rightP);
        activeChapter = chRight || chLeft;
        if (chLeft && chRight && chLeft.id !== chRight.id) {
          currentChapterBadge.textContent = `Ch ${chLeft.id} → Ch ${chRight.id}: ${chRight.short}`;
        } else if (activeChapter) {
          currentChapterBadge.textContent = `Chapter ${activeChapter.id}: ${activeChapter.title}`;
        }
        pageCounter.textContent = `Halaman ${leftP}–${rightP} / ${TOTAL_PAGES}`;
      }

      const atStart = s === 0;
      const atEnd = s === TOTAL_LEAVES;
      btnPrevSide.disabled = btnPrev.disabled = btnFirst.disabled = atStart;
      btnNextSide.disabled = btnNext.disabled = btnLast.disabled = atEnd;
      stageHint.style.opacity = s === 0 ? "1" : "0.75";
    }

    // Highlight active chapter pill
    chapterPills.forEach((pill) => {
      const cid = parseInt(pill.dataset.chapter, 10);
      pill.classList.toggle("active", Boolean(activeChapter && activeChapter.id === cid));
    });

    // Highlight active thumbnails
    thumbsGrid.querySelectorAll(".thumb-card").forEach((card) => {
      const pNum = parseInt(card.dataset.page, 10);
      card.classList.toggle("active", activePages.includes(pNum));
    });

    viewModeLabel.textContent = state.singleMode ? "1 Hal" : "2 Hal";
  }

  // Navigation
  function goToPosition(pos, playSound = true) {
    if (state.singleMode) {
      const clamped = Math.max(0, Math.min(TOTAL_PAGES + 1, pos));
      if (clamped === state.singlePage) return;
      state.singlePage = clamped;
      updateSingleVisuals(playSound);
    } else {
      const clamped = Math.max(0, Math.min(TOTAL_LEAVES, pos));
      if (clamped === state.spread) return;
      state.spread = clamped;
      updateSpreadVisuals(playSound);
    }
  }

  function goToPage(pageNum) {
    if (pageNum <= 0) {
      goToPosition(0);
      return;
    }
    if (pageNum > TOTAL_PAGES) {
      goToPosition(state.singleMode ? TOTAL_PAGES + 1 : TOTAL_LEAVES);
      return;
    }
    if (state.singleMode) {
      goToPosition(pageNum);
    } else {
      const spreadIdx = Math.ceil(pageNum / 2);
      goToPosition(spreadIdx);
    }
  }

  function nextPage() {
    if (state.singleMode) goToPosition(state.singlePage + 1);
    else goToPosition(state.spread + 1);
  }

  function prevPage() {
    if (state.singleMode) goToPosition(state.singlePage - 1);
    else goToPosition(state.spread - 1);
  }

  // Switch between 1-page & 2-page mode preserving current page
  function setSingleMode(enable) {
    if (state.singleMode === enable) return;
    let currentPageNum = 0;
    if (state.singleMode) {
      currentPageNum = state.singlePage;
    } else {
      if (state.spread === 0) currentPageNum = 0;
      else if (state.spread === TOTAL_LEAVES) currentPageNum = TOTAL_PAGES + 1;
      else currentPageNum = state.spread * 2 - 1;
    }

    state.singleMode = enable;
    resetZoom();
    resizeBook();

    if (enable) {
      state.singlePage = Math.max(0, Math.min(TOTAL_PAGES + 1, currentPageNum));
      buildSingleBook();
    } else {
      if (currentPageNum === 0) state.spread = 0;
      else if (currentPageNum > TOTAL_PAGES) state.spread = TOTAL_LEAVES;
      else state.spread = Math.ceil(currentPageNum / 2);
      buildSpreadBook();
    }
  }

  // Zoom & Pan
  function applyZoomTransform(animate = true) {
    bookWrapper.classList.toggle("no-transition", !animate);
    zoomViewport.classList.toggle("is-zoomed", state.zoom > 1);
    btnZoomReset.textContent = `${Math.round(state.zoom * 100)}%`;

    if (state.zoom <= 1) {
      state.panX = 0;
      state.panY = 0;
    } else {
      const maxPanX = (book.offsetWidth * (state.zoom - 1)) / 2 + 80;
      const maxPanY = (book.offsetHeight * (state.zoom - 1)) / 2 + 80;
      state.panX = Math.max(-maxPanX, Math.min(maxPanX, state.panX));
      state.panY = Math.max(-maxPanY, Math.min(maxPanY, state.panY));
    }

    bookWrapper.style.transform = `translate3d(${state.panX}px, ${state.panY}px, 0) scale(${state.zoom})`;
  }

  function setZoom(newZoom) {
    state.zoom = Math.max(1, Math.min(2.6, Math.round(newZoom * 100) / 100));
    applyZoomTransform(true);
  }

  function resetZoom() {
    state.zoom = 1;
    state.panX = 0;
    state.panY = 0;
    applyZoomTransform(true);
  }

  // Pointer Interactions: Drag-to-flip (when zoom=1), Click-to-flip, Double-click Zoom, Pan (when zoom>1)
  let pointerState = null;

  zoomViewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("button")) return;

    if (state.zoom > 1) {
      pointerState = {
        mode: "pan",
        startX: e.clientX,
        startY: e.clientY,
        origPanX: state.panX,
        origPanY: state.panY,
        moved: false,
      };
      zoomViewport.classList.add("is-panning");
      zoomViewport.setPointerCapture(e.pointerId);
      return;
    }

    // Determine side relative to book rect
    const bookRect = book.getBoundingClientRect();
    const clickX = e.clientX - bookRect.left;
    let side = "right";
    if (!state.singleMode && state.spread > 0 && state.spread < TOTAL_LEAVES) {
      side = clickX < bookRect.width / 2 ? "left" : "right";
    } else if (state.singleMode) {
      side = clickX < bookRect.width * 0.35 ? "left" : "right";
    } else if (!state.singleMode && state.spread === TOTAL_LEAVES) {
      side = "left";
    }

    let dragLeaf = null;
    if (!state.singleMode) {
      if (side === "right" && state.spread < TOTAL_LEAVES) {
        dragLeaf = leaves[state.spread];
      } else if (side === "left" && state.spread > 0) {
        dragLeaf = leaves[state.spread - 1];
      }
    }

    pointerState = {
      mode: "flip",
      side,
      dragLeaf,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      moved: false,
      angle: side === "right" ? 0 : -180,
      pageWidth: parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--page-w")) || 400,
    };

    if (dragLeaf) {
      dragLeaf.style.zIndex = String(TOTAL_LEAVES + 15);
    }
    zoomViewport.setPointerCapture(e.pointerId);
  });

  zoomViewport.addEventListener("pointermove", (e) => {
    if (!pointerState) return;
    const dx = e.clientX - pointerState.startX;
    const dy = e.clientY - pointerState.startY;

    if (Math.hypot(dx, dy) > 8) pointerState.moved = true;

    if (pointerState.mode === "pan") {
      state.panX = pointerState.origPanX + dx;
      state.panY = pointerState.origPanY + dy;
      applyZoomTransform(false);
      return;
    }

    if (pointerState.mode === "flip" && pointerState.dragLeaf && pointerState.moved) {
      pointerState.dragLeaf.classList.add("dragging");
      const span = Math.max(160, pointerState.pageWidth * 0.9);
      let angle;
      if (pointerState.side === "right") {
        angle = Math.max(-180, Math.min(0, (dx / span) * 180));
      } else {
        angle = Math.max(-180, Math.min(0, -180 + (dx / span) * 180));
      }
      pointerState.angle = angle;
      pointerState.dragLeaf.style.transform = `rotateY(${angle}deg)`;
    }
  });

  function finishPointer(e) {
    if (!pointerState) return;
    const ps = pointerState;
    pointerState = null;

    if (ps.mode === "pan") {
      zoomViewport.classList.remove("is-panning");
      return;
    }

    const dx = e.clientX - ps.startX;
    const dt = performance.now() - ps.startTime;

    if (ps.dragLeaf) {
      ps.dragLeaf.classList.remove("dragging");
      ps.dragLeaf.style.transform = "";
    }

    if (!ps.moved) {
      // Single click on page half
      if (ps.side === "right") nextPage();
      else prevPage();
      return;
    }

    // Swiped or dragged
    if (state.singleMode) {
      if (dx < -45) nextPage();
      else if (dx > 45) prevPage();
      return;
    }

    const velocity = Math.abs(dx) / Math.max(1, dt);
    if (ps.side === "right") {
      if (ps.angle < -55 || (dx < -35 && velocity > 0.35)) {
        nextPage();
      } else {
        updateSpreadVisuals(false);
      }
    } else {
      if (ps.angle > -125 || (dx > 35 && velocity > 0.35)) {
        prevPage();
      } else {
        updateSpreadVisuals(false);
      }
    }
  }

  zoomViewport.addEventListener("pointerup", finishPointer);
  zoomViewport.addEventListener("pointercancel", finishPointer);

  // Double click resets zoom when zoomed in (keeps rapid page-flip clicks reliable)
  zoomViewport.addEventListener("dblclick", (e) => {
    if (e.target.closest("button")) return;
    if (state.zoom > 1) resetZoom();
  });

  // Wheel zoom (Ctrl+wheel or when zoomed)
  zoomViewport.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || state.zoom > 1) {
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.2 : -0.2;
        setZoom(state.zoom + delta);
      }
    },
    { passive: false }
  );

  // Populate Thumbnail Drawer
  function buildThumbnails() {
    thumbsGrid.innerHTML = "";
    CHAPTERS.forEach((ch) => {
      const group = document.createElement("div");
      group.className = "thumb-chapter-group";

      const title = document.createElement("h3");
      title.innerHTML = `<span>Chapter ${ch.id}: ${ch.title}</span><small>${ch.era}</small>`;
      group.appendChild(title);

      const grid = document.createElement("div");
      grid.className = "thumb-grid";

      for (let p = ch.startPage; p <= ch.endPage; p++) {
        const btn = document.createElement("button");
        btn.className = "thumb-card";
        btn.dataset.page = String(p);
        btn.title = `Buka Halaman ${p}`;
        btn.innerHTML = `<img src="${thumbSrc(p)}" loading="lazy" alt="Halaman ${p}" /><span class="thumb-label">Hal. ${p}</span>`;
        btn.addEventListener("click", () => {
          goToPage(p);
          closeThumbs();
        });
        grid.appendChild(btn);
      }

      group.appendChild(grid);
      thumbsGrid.appendChild(group);
    });
  }

  function openThumbs() {
    thumbsBackdrop.classList.add("open");
    thumbsBackdrop.setAttribute("aria-hidden", "false");
    syncUI();
  }

  function closeThumbs() {
    thumbsBackdrop.classList.remove("open");
    thumbsBackdrop.setAttribute("aria-hidden", "true");
  }

  // Study Guide & Quiz Modal
  function renderStudyTab(tab) {
    state.activeStudyTab = tab;
    tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));

    if (tab === "summary") {
      studyBody.innerHTML = `
        <div class="summary-grid">
          ${CHAPTERS.map(
            (ch) => `
            <article class="summary-card">
              <div class="summary-card-head">
                <h3>Chapter ${ch.id}: ${ch.title}</h3>
                <button class="jump-link" data-jump-page="${ch.startPage}">Buka Hal. ${ch.startPage}</button>
              </div>
              <p>${ch.summary}</p>
            </article>
          `
          ).join("")}
        </div>
      `;
      studyBody.querySelectorAll("[data-jump-page]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const p = parseInt(btn.dataset.jumpPage, 10);
          closeStudyModal();
          goToPage(p);
        });
      });
      return;
    }

    if (tab === "glossary") {
      studyBody.innerHTML = `
        <div class="glossary-list">
          ${GLOSSARY.map(
            (g) => `
            <div class="glossary-item">
              <strong>${g.term}</strong>
              <span>${g.desc}</span>
            </div>
          `
          ).join("")}
        </div>
      `;
      return;
    }

    // Quiz tab
    renderQuiz();
  }

  function renderQuiz() {
    const answeredCount = Object.keys(state.quizAnswers).length;
    const score = QUIZ.reduce((acc, item, idx) => acc + (state.quizAnswers[idx] === item.answer ? 1 : 0), 0);

    studyBody.innerHTML = `
      <div class="quiz-wrap">
        <div class="quiz-score-bar">
          <span>Skor Kuis: ${score} / ${QUIZ.length} (${answeredCount} terjawab)</span>
          <button class="jump-link" id="btnResetQuiz">Ulangi Kuis</button>
        </div>
        ${QUIZ.map((item, qIdx) => {
          const picked = state.quizAnswers[qIdx];
          const isAnswered = picked !== undefined;
          return `
            <div class="quiz-card">
              <p class="quiz-q">${item.q}</p>
              <div class="quiz-options">
                ${item.options
                  .map((opt, oIdx) => {
                    let cls = "quiz-opt";
                    if (isAnswered) {
                      if (oIdx === item.answer) cls += " correct";
                      else if (oIdx === picked) cls += " wrong";
                    }
                    return `<button class="${cls}" data-q="${qIdx}" data-o="${oIdx}" ${isAnswered ? "disabled" : ""}>${opt}</button>`;
                  })
                  .join("")}
              </div>
              ${isAnswered ? `<div class="quiz-feedback">${picked === item.answer ? "Benar! " : "Belum tepat. "}${item.explain}</div>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;

    studyBody.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = parseInt(btn.dataset.q, 10);
        const oIdx = parseInt(btn.dataset.o, 10);
        state.quizAnswers[qIdx] = oIdx;
        renderQuiz();
      });
    });

    const resetBtn = document.getElementById("btnResetQuiz");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.quizAnswers = {};
        renderQuiz();
      });
    }
  }

  function openStudyModal(tab = "summary") {
    renderStudyTab(tab);
    studyBackdrop.classList.add("open");
    studyBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeStudyModal() {
    studyBackdrop.classList.remove("open");
    studyBackdrop.setAttribute("aria-hidden", "true");
  }

  // Controls Wiring
  btnHome.addEventListener("click", () => goToPosition(0));
  btnFirst.addEventListener("click", () => goToPosition(0));
  btnPrev.addEventListener("click", prevPage);
  btnPrevSide.addEventListener("click", prevPage);
  btnNext.addEventListener("click", nextPage);
  btnNextSide.addEventListener("click", nextPage);
  btnLast.addEventListener("click", () => goToPosition(state.singleMode ? TOTAL_PAGES + 1 : TOTAL_LEAVES));

  pageSlider.addEventListener("input", (e) => {
    goToPosition(parseInt(e.target.value, 10), false);
  });

  chapterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const chId = parseInt(pill.dataset.chapter, 10);
      const ch = CHAPTERS.find((c) => c.id === chId);
      if (ch) goToPage(ch.startPage);
    });
  });

  btnViewMode.addEventListener("click", () => {
    state.manualMode = true;
    setSingleMode(!state.singleMode);
  });

  btnZoomIn.addEventListener("click", () => setZoom(state.zoom + 0.3));
  btnZoomOut.addEventListener("click", () => setZoom(state.zoom - 0.3));
  btnZoomReset.addEventListener("click", resetZoom);

  btnThumbs.addEventListener("click", openThumbs);
  btnCloseThumbs.addEventListener("click", closeThumbs);
  thumbsBackdrop.addEventListener("click", (e) => {
    if (e.target === thumbsBackdrop) closeThumbs();
  });

  btnStudy.addEventListener("click", () => openStudyModal(state.activeStudyTab));
  btnCloseStudy.addEventListener("click", closeStudyModal);
  studyBackdrop.addEventListener("click", (e) => {
    if (e.target === studyBackdrop) closeStudyModal();
  });
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => renderStudyTab(btn.dataset.tab));
  });

  btnSound.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundIconOn.classList.toggle("hidden", !state.soundEnabled);
    soundIconOff.classList.toggle("hidden", state.soundEnabled);
  });

  btnFullscreen.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (thumbsBackdrop.classList.contains("open")) return closeThumbs();
      if (studyBackdrop.classList.contains("open")) return closeStudyModal();
      if (state.zoom > 1) return resetZoom();
      return;
    }

    if (thumbsBackdrop.classList.contains("open") || studyBackdrop.classList.contains("open")) return;

    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault();
      nextPage();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevPage();
    } else if (e.key === "Home") {
      e.preventDefault();
      goToPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToPosition(state.singleMode ? TOTAL_PAGES + 1 : TOTAL_LEAVES);
    } else if (e.key === "+" || e.key === "=") {
      setZoom(state.zoom + 0.25);
    } else if (e.key === "-") {
      setZoom(state.zoom - 0.25);
    } else if (e.key.toLowerCase() === "z") {
      if (state.zoom > 1) resetZoom();
      else setZoom(1.75);
    } else if (e.key.toLowerCase() === "m") {
      state.manualMode = true;
      setSingleMode(!state.singleMode);
    } else if (e.key.toLowerCase() === "t") {
      openThumbs();
    } else if (e.key.toLowerCase() === "g") {
      openStudyModal("summary");
    } else if (e.key.toLowerCase() === "f") {
      btnFullscreen.click();
    }
  });

  // Responsive resize listener
  window.addEventListener("resize", () => {
    if (!state.manualMode) {
      const shouldSingle = window.innerWidth < 860;
      if (shouldSingle !== state.singleMode) {
        setSingleMode(shouldSingle);
        return;
      }
    }
    resizeBook();
  });

  // Initialize
  resizeBook();
  buildThumbnails();
  if (state.singleMode) buildSingleBook();
  else buildSpreadBook();
})();
