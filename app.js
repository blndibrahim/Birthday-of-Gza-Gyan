(() => {
  const DEFAULT_DATA = {
    belovedName: "گزە",
    senderName: "بن بن",
    birthdayLabel: "١٨ی تشرینی دووەم",
    startDate: "2025-03-5",
    celebratedYears: 1,
    heroTitle: "جەژنی لەدایکبوونت پیرۆز بێت، جوانترین بەشی ژیانم",
    heroSubtitle:
      "ئەم پەڕەیە دیارییەکی بچووکە بۆ یادی ئەو ڕۆژەی جیهان بە هاتنی تۆ ڕووناکتر بوو. سوپاس بۆ هەموو ساتە خۆشەکانمان.",
    heroImage:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80",
    cakeImage:
      "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?auto=format&fit=crop&w=900&q=80",
    letterSalutation: "نازەنینە شیرینەکەم،",
    letterBody:
      "ئەمڕۆ تەنها ڕۆژی لەدایکبوونی تۆ نییە، بەڵکو جەژنی ئەو ڕۆژەیە کە جوانترین مرۆڤ پێی نایە نێو ئەم ژیانەوە و دواتر بوو بە هەموو دنیای من.\n\nلەو ڕۆژەوەی تۆم ناسیوە، هەموو وردەکارییە سادەکانی ڕۆژگار مانایەکی قووڵتریان پەیدا کردووە. پێکەنینەکانت ئارامی دەبەخشن بە دڵم و بوونت هێزێکی بێسنوورم پێ دەدات.\n\nئاواتەخوازم ئەم ساڵە نوێیەی تەمەنت پڕ بێت لە تەندروستی، سەرکەوتن، و بەدیهاتنی هەموو ئەو خەونانەی لە دڵتدایە. من هەمیشە لە تەنیشتت دەمێنمەوە.",
    letterClosing: "بە هەموو خۆشەویستیمەوە،",
    secretPromise:
      "بەڵێن بێت لەم ساڵە نوێیەدا زیاتر لە جاران دڵت خۆش بکەم، پێکەوە گەشت بکەین و هەموو خەونە بچووک و گەورەکانمان بکەین بە ڕاستی.",
    reasons: [
      {
        title: "میهرەبانی و دڵپاکیت",
        text: "شێوازی گرنگیدانت بە دەوروبەر و دڵە گەورەکەت هەمیشە سەرسامم دەکات."
      },
      {
        title: "پێکەنینە پڕ لە ژیانەکەت",
        text: "تەنها یەک زەردەخەنەی تۆ بەسە بۆ ئەوەی ماندوێتی هەموو ڕۆژێکم لەبیر بچێتەوە."
      },
      {
        title: "پاڵپشتی بەردەوامت",
        text: "لە هەموو بارودۆخێکدا باشترین هاوڕێ و پشتیوانی من بوویت."
      },
      {
        title: "تێگەیشتن و ئارامیت",
        text: "لەگەڵ تۆدا تەنانەت بێدەنگییش چێژبەخش و پڕ لە ئاسوودەییە."
      }
    ],
    memories: [
      {
        id: "m1",
        title: "یادگاری یەکەم",
        date: "٢٠٢٥",
        caption: "یەکێک لە جوانترین ساتەکانمان پێکەوە.",
        image:
          "C:\\Users\\hedi\\Desktop\\New folder (3)\\photo_2026-11-28_01-56-04.jpg"
      },
      {
        id: "m2",
        title: "یادگاری دووەم",
        date: "٢٠٢٥",
        caption: "پێکەنین و خۆشییەکی بێکۆتا لەگەڵ تۆ.",
        image:
          "C:\\Users\\hedi\\Desktop\\New folder (3)\\photo_2026-11-28_01-56-16.jpg"
      },
      {
        id: "m3",
        title: "یادگاری سێیەم",
        date: "٢٠٢٥",
        caption: "ساتێکی پڕ لە خۆشەویستی کە هەرگیز لەبیر ناچێت.",
        image:
          "C:\\Users\\hedi\\Desktop\\New folder (3)\\photo_2026-11-28_01-56-49.jpg"
      }
    ],
    wishes: [
      {
        id: "w1",
        author: "هاوڕێکەت",
        message: "جەژنی لەدایکبوونت پیرۆز بێت! هیوای تەمەنێکی درێژ و پڕ لە خۆشیت بۆ دەخوازم.",
        date: "ئەمڕۆ"
      },
      {
        id: "w2",
        author: "خێزانەکەت",
        message: "هەمیشە وەک ئەستێرە بدرەوشێیتەوە و هەموو ساڵێکت پڕ بێت لە بەختەوەری.",
        date: "ئەمڕۆ"
      }
    ]
  };

  // Clear old saved data & URL hash overrides so DEFAULT_DATA always wins
  try {
    localStorage.removeItem("kurdish_birthday_tribute_v1");
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key && key.includes("birthday")) {
        localStorage.removeItem(key);
      }
    }
  } catch (e) {}

  if (window.location.hash && window.location.hash.includes("data=")) {
    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) {}
  }

  const state = structuredClone(DEFAULT_DATA);
  let isEnvelopeSealed = false;
  let isCandleBlown = false;
  let currentLightboxIndex = 0;

  let audioCtx = null;
  let isMusicPlaying = false;
  let musicTimer = null;

  function removeCustomizeControls() {
    const selectors = [
      "#open-personalize-btn",
      "#footer-personalize-btn",
      "#personalize-drawer",
      "[data-open-personalize]",
      "[data-personalize]",
      "#customize-btn",
      ".customize-btn",
      ".personalize-btn"
    ];
    document.querySelectorAll(selectors.join(",")).forEach((el) => el.remove());

    document.querySelectorAll("button, a").forEach((el) => {
      const txt = (el.textContent || "").trim().toLowerCase();
      if (
        txt === "customize" ||
        txt === "edit" ||
        txt === "personalize" ||
        txt.includes("دەستکاری") ||
        txt.includes("تایبەتکردن")
      ) {
        if (el.id !== "seal-toggle-btn" && el.id !== "music-toggle-btn") {
          el.remove();
        }
      }
    });
  }

  function calculateDaysTogether(startDateStr) {
    const start = new Date(startDateStr);
    if (Number.isNaN(start.getTime())) return 1000;
    const now = new Date();
    const diff = Math.max(0, Math.floor((now - start) / (1000 * 60 * 60 * 24)));
    return diff || 1;
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  function setTextIfExists(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function setHTMLIfExists(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  function renderAll() {
    removeCustomizeControls();

    setTextIfExists("brand-wordmark", `بۆ ${state.belovedName}`);
    setTextIfExists("hero-kicker", `جەژنی لەدایکبوونت پیرۆز · ${state.birthdayLabel}`);
    setTextIfExists("hero-title", state.heroTitle);
    setTextIfExists("hero-subtitle", state.heroSubtitle);

    setHTMLIfExists(
      "hero-image-frame",
      `<img src="${escapeHTML(state.heroImage)}" alt="وێنەی ${escapeHTML(state.belovedName)}" />`
    );

    const days = calculateDaysTogether(state.startDate);
    setTextIfExists("stat-days", days.toLocaleString("en-US"));
    setTextIfExists("stat-years", `${state.celebratedYears} ساڵ`);
    setTextIfExists("stat-memories", String(state.memories.length));
    setTextIfExists("stat-wishes", String(state.wishes.length));

    setTextIfExists("letter-heading", `نامەیەک بۆ ${state.belovedName}`);
    setTextIfExists("letter-meta-sender", `لەلایەن: ${state.senderName}`);
    setTextIfExists("letter-meta-date", `بەروار: ${state.birthdayLabel}`);
    renderLetter();

    renderMemories();

    setHTMLIfExists(
      "cake-image-frame",
      `<img src="${escapeHTML(state.cakeImage)}" alt="کێکی لەدایکبوون" />`
    );
    setTextIfExists("candle-beloved-meta", `تایبەت بە: ${state.belovedName}`);
    setTextIfExists("candle-date-meta", state.birthdayLabel);
    renderCandleState();

    renderReasons();
    setTextIfExists("wishes-heading", `پیرۆزباییەکان بۆ ${state.belovedName}`);
    renderWishes();

    setTextIfExists(
      "footer-attribution",
      `بە خۆشەویستییەوە دروستکراوە لەلایەن ${state.senderName} بۆ ${state.belovedName}`
    );
  }

  function renderLetter() {
    const article = document.getElementById("letter-article");
    const toggleBtn = document.getElementById("seal-toggle-btn");

    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(isEnvelopeSealed));
      toggleBtn.textContent = isEnvelopeSealed ? "کردنەوەی نامەکە" : "داخستنی زەرفەکە";
    }

    if (!article) return;

    if (isEnvelopeSealed) {
      article.innerHTML = `
        <div class="letter-sealed-box">
          <div class="wax-seal">♥</div>
          <p class="letter-salutation">زەرفەکە بە مۆری خۆشەویستی داخراوە</p>
          <p class="sidebar-note">بۆ خوێندنەوەی دووبارەی نامەکە، کلیک لە دوگمەی خوارەوە بکە.</p>
          <button type="button" id="unseal-inline-btn" class="btn btn-primary btn-sm">
            کردنەوەی زەرفەکە
          </button>
        </div>
      `;
      const unsealBtn = document.getElementById("unseal-inline-btn");
      if (unsealBtn) {
        unsealBtn.addEventListener("click", () => {
          isEnvelopeSealed = false;
          renderLetter();
        });
      }
      return;
    }

    const paragraphs = state.letterBody
      .split(/\n\s*\n/)
      .filter((p) => p.trim().length > 0)
      .map((p) => `<p class="letter-paragraph">${escapeHTML(p.trim())}</p>`)
      .join("");

    article.innerHTML = `
      <p class="letter-salutation">${escapeHTML(state.letterSalutation)}</p>
      ${paragraphs}
      <p class="letter-closing">${escapeHTML(state.letterClosing)}<br />${escapeHTML(state.senderName)}</p>
    `;
  }

  function renderMemories() {
    const grid = document.getElementById("memories-grid");
    if (!grid) return;

    grid.innerHTML = state.memories
      .map(
        (mem, index) => `
        <button type="button" class="memory-card" data-memory-index="${index}">
          <div class="memory-thumb">
            <img src="${escapeHTML(mem.image)}" alt="${escapeHTML(mem.title || "یادگاری")}" loading="lazy" />
          </div>
          <div class="memory-body">
            ${mem.date ? `<span class="memory-date">${escapeHTML(mem.date)}</span>` : ""}
            ${mem.title ? `<h3 class="memory-title">${escapeHTML(mem.title)}</h3>` : ""}
            ${mem.caption ? `<p class="memory-excerpt">${escapeHTML(mem.caption)}</p>` : ""}
          </div>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".memory-card").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.memoryIndex);
        openLightbox(idx);
      });
    });
  }

  function renderCandleState() {
    const flame = document.getElementById("candle-flame");
    const glow = document.getElementById("candle-glow");
    const smoke = document.getElementById("candle-smoke");
    const statusArea = document.getElementById("candle-status-area");

    if (flame) flame.hidden = isCandleBlown;
    if (glow) glow.hidden = isCandleBlown;
    if (smoke) smoke.hidden = !isCandleBlown;
    if (!statusArea) return;

    if (!isCandleBlown) {
      statusArea.innerHTML = `
        <p class="candle-hint">کلیک لەسەر مۆمەکە بکە بۆ کوژاندنەوەی و بینینی بەڵێنی نهێنی</p>
      `;
    } else {
      statusArea.innerHTML = `
        <div class="secret-promise-box">
          <p class="secret-promise-label">✨ بەڵێنی ئەمساڵی من بۆ تۆ:</p>
          <p class="secret-promise-text">${escapeHTML(state.secretPromise)}</p>
          <button type="button" id="relight-candle-btn" class="btn btn-outline btn-xs">
            داگیرساندنەوەی مۆمەکە
          </button>
        </div>
      `;
      const relightBtn = document.getElementById("relight-candle-btn");
      if (relightBtn) {
        relightBtn.addEventListener("click", () => {
          isCandleBlown = false;
          renderCandleState();
        });
      }
    }
  }

  function renderReasons() {
    const container = document.getElementById("reasons-list");
    if (!container) return;

    container.innerHTML = state.reasons
      .map(
        (reason, i) => `
        <div class="reason-item">
          <span class="reason-number">0${i + 1}</span>
          <div>
            <h3 class="reason-title">${escapeHTML(reason.title)}</h3>
            <p class="reason-text">${escapeHTML(reason.text)}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  function renderWishes() {
    const list = document.getElementById("wishes-list");
    setTextIfExists("stat-wishes", String(state.wishes.length));
    if (!list) return;

    list.innerHTML = state.wishes
      .map(
        (wish) => `
        <article class="wish-card">
          <div class="wish-card-header">
            <span class="wish-author">${escapeHTML(wish.author)}</span>
            <span class="wish-date">${escapeHTML(wish.date)}</span>
          </div>
          <p class="wish-message">${escapeHTML(wish.message)}</p>
        </article>
      `
      )
      .join("");
  }

  function openLightbox(index) {
    if (!state.memories.length) return;
    currentLightboxIndex = (index + state.memories.length) % state.memories.length;
    updateLightboxContent();
    const modal = document.getElementById("lightbox-modal");
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    }
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }
  }

  function updateLightboxContent() {
    const mem = state.memories[currentLightboxIndex];
    if (!mem) return;
    setTextIfExists(
      "lightbox-meta",
      `${mem.date || ""} · (${currentLightboxIndex + 1} لە ${state.memories.length})`
    );
    setHTMLIfExists(
      "lightbox-media",
      `<img src="${escapeHTML(mem.image)}" alt="${escapeHTML(mem.title || "یادگاری")}" />`
    );
    setTextIfExists("lightbox-title", mem.title || "");
    setTextIfExists("lightbox-caption", mem.caption || "");
  }

  function toggleBirthdayMusic() {
    const btn = document.getElementById("music-toggle-btn");
    const label = document.getElementById("music-toggle-label");

    if (isMusicPlaying) {
      isMusicPlaying = false;
      clearTimeout(musicTimer);
      if (btn) btn.classList.remove("is-playing");
      if (label) label.textContent = "لێدانی ئاوازی لەدایکبوون";
      return;
    }

    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    isMusicPlaying = true;
    if (btn) btn.classList.add("is-playing");
    if (label) label.textContent = "وەستاندنی ئاواز";

    const melody = [
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [349.23, 1], [329.63, 2],
      [261.63, 0.75], [261.63, 0.25], [293.66, 1], [261.63, 1], [392.00, 1], [349.23, 2],
      [261.63, 0.75], [261.63, 0.25], [523.25, 1], [440.00, 1], [349.23, 1], [329.63, 1], [293.66, 2],
      [466.16, 0.75], [466.16, 0.25], [440.00, 1], [349.23, 1], [392.00, 1], [349.23, 2.5]
    ];

    let step = 0;
    const playNextNote = () => {
      if (!isMusicPlaying) return;
      const [freq, beats] = melody[step];
      const durationSec = beats * 0.42;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + durationSec);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + durationSec);

      step = (step + 1) % melody.length;
      musicTimer = setTimeout(playNextNote, durationSec * 1000);
    };

    playNextNote();
  }

  function bindEvents() {
    const musicBtn = document.getElementById("music-toggle-btn");
    if (musicBtn) {
      musicBtn.addEventListener("click", toggleBirthdayMusic);
    }

    const sealBtn = document.getElementById("seal-toggle-btn");
    if (sealBtn) {
      sealBtn.addEventListener("click", () => {
        isEnvelopeSealed = !isEnvelopeSealed;
        renderLetter();
      });
    }

    const candleBtn = document.getElementById("candle-svg-btn");
    if (candleBtn) {
      candleBtn.addEventListener("click", () => {
        isCandleBlown = true;
        renderCandleState();
      });
    }

    const wishForm = document.getElementById("wish-form");
    if (wishForm) {
      wishForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const authorInput = document.getElementById("wish-author");
        const msgInput = document.getElementById("wish-message");
        const errorEl = document.getElementById("wish-error");

        const author = authorInput ? authorInput.value.trim() : "";
        const message = msgInput ? msgInput.value.trim() : "";

        if (!author || !message) {
          if (errorEl) {
            errorEl.textContent = "تکایە ناو و پەیامی پیرۆزباییەکەت بنووسە.";
            errorEl.hidden = false;
          }
          return;
        }

        if (errorEl) errorEl.hidden = true;
        state.wishes.unshift({
          id: `w_${Date.now()}`,
          author,
          message,
          date: "ئێستا"
        });

        renderWishes();
        if (authorInput) authorInput.value = "";
        if (msgInput) msgInput.value = "";
      });
    }

    const lightboxClose = document.getElementById("lightbox-close-btn");
    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    const lightboxModal = document.getElementById("lightbox-modal");
    if (lightboxModal) {
      lightboxModal.addEventListener("click", (e) => {
        if (e.target.id === "lightbox-modal") closeLightbox();
      });
    }

    const lightboxPrev = document.getElementById("lightbox-prev-btn");
    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", () => {
        openLightbox(currentLightboxIndex - 1);
      });
    }

    const lightboxNext = document.getElementById("lightbox-next-btn");
    if (lightboxNext) {
      lightboxNext.addEventListener("click", () => {
        openLightbox(currentLightboxIndex + 1);
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const modal = document.getElementById("lightbox-modal");
        if (modal && !modal.hidden) closeLightbox();
      }
    });
  }

  renderAll();
  bindEvents();
})();
