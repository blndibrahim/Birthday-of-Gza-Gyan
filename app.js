(() => {
  const STORAGE_KEY = "kurdish_birthday_tribute_v1";

  const DEFAULT_DATA = {
    belovedName: "نازەنین",
    senderName: "هاوڕێ و خۆشەویستت",
    birthdayLabel: "١٥ی تشرینی دووەم",
    startDate: "2022-05-14",
    celebratedYears: 4,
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
        title: "یەکەم پیاسەی ئێوارە",
        date: "بەهاری ٢٠٢٢",
        caption: "ئەو ئێوارەیەی کات بە خێرایی تێپەڕی و نەماندەویست گفتوگۆکەمان کۆتایی بێت.",
        image:
          "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m2",
        title: "گەشتی نێو سروشت",
        date: "هاوینی ٢٠٢٣",
        caption: "هەوای پاک، چای گەرم و پێکەنینە بێکۆتاکانمان لەژێر سێبەری دارەکاندا.",
        image:
          "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m3",
        title: "یادی ساڵێکی پڕ خۆشەویستی",
        date: "پایزی ٢٠٢٤",
        caption: "ساتێکی تایبەت کە تێیدا سوپاسی هەموو ڕۆژە جوانەکانی پێکەوەبوونمان کرد.",
        image:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80"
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

  let state = loadState();
  let isEnvelopeSealed = false;
  let isCandleBlown = false;
  let currentLightboxIndex = 0;

  let audioCtx = null;
  let isMusicPlaying = false;
  let musicTimer = null;

  function loadState() {
    if (window.location.hash.startsWith("#data=")) {
      try {
        const encoded = window.location.hash.slice(6);
        const decoded = decodeURIComponent(escape(atob(encoded)));
        const parsed = JSON.parse(decoded);
        return mergeWithDefaults(parsed);
      } catch (e) {
        console.warn("Invalid shared URL data", e);
      }
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not read localStorage", e);
    }

    return structuredClone(DEFAULT_DATA);
  }

  function mergeWithDefaults(partial) {
    return {
      ...structuredClone(DEFAULT_DATA),
      ...partial,
      memories: Array.isArray(partial.memories)
        ? partial.memories
        : structuredClone(DEFAULT_DATA.memories),
      wishes: Array.isArray(partial.wishes)
        ? partial.wishes
        : structuredClone(DEFAULT_DATA.wishes)
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Storage quota exceeded", e);
    }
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

  function renderAll() {
    document.getElementById("brand-wordmark").textContent = `بۆ ${state.belovedName}`;
    document.getElementById("hero-kicker").textContent = `جەژنی لەدایکبوونت پیرۆز · ${state.birthdayLabel}`;
    document.getElementById("hero-title").textContent = state.heroTitle;
    document.getElementById("hero-subtitle").textContent = state.heroSubtitle;

    document.getElementById("hero-image-frame").innerHTML = `
      <img src="${escapeHTML(state.heroImage)}" alt="وێنەی ${escapeHTML(state.belovedName)}" />
    `;

    const days = calculateDaysTogether(state.startDate);
    document.getElementById("stat-days").textContent = days.toLocaleString("en-US");
    document.getElementById("stat-years").textContent = `${state.celebratedYears} ساڵ`;
    document.getElementById("stat-memories").textContent = state.memories.length;
    document.getElementById("stat-wishes").textContent = state.wishes.length;

    document.getElementById("letter-heading").textContent = `نامەیەک بۆ ${state.belovedName}`;
    document.getElementById("letter-meta-sender").textContent = `لەلایەن: ${state.senderName}`;
    document.getElementById("letter-meta-date").textContent = `بەروار: ${state.birthdayLabel}`;
    renderLetter();

    renderMemories();

    document.getElementById("cake-image-frame").innerHTML = `
      <img src="${escapeHTML(state.cakeImage)}" alt="کێکی لەدایکبوون" />
    `;
    document.getElementById("candle-beloved-meta").textContent = `تایبەت بە: ${state.belovedName}`;
    document.getElementById("candle-date-meta").textContent = state.birthdayLabel;
    renderCandleState();

    renderReasons();
    document.getElementById("wishes-heading").textContent = `پیرۆزباییەکان بۆ ${state.belovedName}`;
    renderWishes();

    document.getElementById("footer-attribution").textContent =
      `بە خۆشەویستییەوە دروستکراوە لەلایەن ${state.senderName} بۆ ${state.belovedName}`;
  }

  function renderLetter() {
    const article = document.getElementById("letter-article");
    const toggleBtn = document.getElementById("seal-toggle-btn");

    toggleBtn.setAttribute("aria-pressed", String(isEnvelopeSealed));
    toggleBtn.textContent = isEnvelopeSealed ? "کردنەوەی نامەکە" : "داخستنی زەرفەکە";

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
      document.getElementById("unseal-inline-btn").addEventListener("click", () => {
        isEnvelopeSealed = false;
        renderLetter();
      });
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
    grid.innerHTML = state.memories
      .map(
        (mem, index) => `
        <button type="button" class="memory-card" data-memory-index="${index}">
          <div class="memory-thumb">
            <img src="${escapeHTML(mem.image)}" alt="${escapeHTML(mem.title)}" loading="lazy" />
          </div>
          <div class="memory-body">
            <span class="memory-date">${escapeHTML(mem.date)}</span>
            <h3 class="memory-title">${escapeHTML(mem.title)}</h3>
            <p class="memory-excerpt">${escapeHTML(mem.caption)}</p>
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

    flame.hidden = isCandleBlown;
    glow.hidden = isCandleBlown;
    smoke.hidden = !isCandleBlown;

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
      document.getElementById("relight-candle-btn").addEventListener("click", () => {
        isCandleBlown = false;
        renderCandleState();
      });
    }
  }

  function renderReasons() {
    const container = document.getElementById("reasons-list");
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
    document.getElementById("stat-wishes").textContent = state.wishes.length;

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
    currentLightboxIndex = (index + state.memories.length) % state.memories.length;
    updateLightboxContent();
    document.getElementById("lightbox-modal").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    document.getElementById("lightbox-modal").hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightboxContent() {
    const mem = state.memories[currentLightboxIndex];
    if (!mem) return;
    document.getElementById("lightbox-meta").textContent =
      `${mem.date} · (${currentLightboxIndex + 1} لە ${state.memories.length})`;
    document.getElementById("lightbox-media").innerHTML =
      `<img src="${escapeHTML(mem.image)}" alt="${escapeHTML(mem.title)}" />`;
    document.getElementById("lightbox-title").textContent = mem.title;
    document.getElementById("lightbox-caption").textContent = mem.caption;
  }

  function toggleBirthdayMusic() {
    const btn = document.getElementById("music-toggle-btn");
    const label = document.getElementById("music-toggle-label");

    if (isMusicPlaying) {
      isMusicPlaying = false;
      clearTimeout(musicTimer);
      btn.classList.remove("is-playing");
      label.textContent = "لێدانی ئاوازی لەدایکبوون";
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
    btn.classList.add("is-playing");
    label.textContent = "وەستاندنی ئاواز";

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

  function openDrawer() {
    populateDrawerInputs();
    document.getElementById("personalize-drawer").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    document.getElementById("personalize-drawer").hidden = true;
    document.body.style.overflow = "";
    document.getElementById("drawer-copy-notice").hidden = true;
    document.getElementById("drawer-upload-error").hidden = true;
  }

  function populateDrawerInputs() {
    document.getElementById("input-beloved-name").value = state.belovedName;
    document.getElementById("input-sender-name").value = state.senderName;
    document.getElementById("input-birthday-label").value = state.birthdayLabel;
    document.getElementById("input-start-date").value = state.startDate;
    document.getElementById("input-celebrated-years").value = state.celebratedYears;
    document.getElementById("input-hero-title").value = state.heroTitle;
    document.getElementById("input-hero-subtitle").value = state.heroSubtitle;

    document.getElementById("reset-hero-photo-btn").hidden =
      state.heroImage === DEFAULT_DATA.heroImage;

    document.getElementById("input-letter-salutation").value = state.letterSalutation;
    document.getElementById("input-letter-body").value = state.letterBody;
    document.getElementById("input-letter-closing").value = state.letterClosing;
    document.getElementById("input-secret-promise").value = state.secretPromise;

    renderDrawerMemories();
  }

  function renderDrawerMemories() {
    const container = document.getElementById("drawer-memories-list");
    container.innerHTML = state.memories
      .map(
        (mem, idx) => `
        <div class="drawer-memory-card" data-idx="${idx}">
          <div class="drawer-memory-top">
            <img src="${escapeHTML(mem.image)}" alt="" class="drawer-memory-preview" />
            <label class="btn btn-outline btn-xs">
              <span>گۆڕینی وێنە</span>
              <input type="file" accept="image/*" class="sr-only drawer-mem-file" data-idx="${idx}" />
            </label>
          </div>
          <div class="form-grid-2">
            <div class="form-field">
              <label class="form-label">ناونیشانی یادگاری</label>
              <input type="text" class="form-input drawer-mem-title" data-idx="${idx}" value="${escapeHTML(mem.title)}" />
            </div>
            <div class="form-field">
              <label class="form-label">بەروار</label>
              <input type="text" class="form-input drawer-mem-date" data-idx="${idx}" value="${escapeHTML(mem.date)}" />
            </div>
          </div>
          <div class="form-field" style="margin-bottom:0;">
            <label class="form-label">وەسفی یادگاری</label>
            <textarea rows="2" class="form-textarea drawer-mem-caption" data-idx="${idx}">${escapeHTML(mem.caption)}</textarea>
          </div>
        </div>
      `
      )
      .join("");

    container.querySelectorAll(".drawer-mem-file").forEach((input) => {
      input.addEventListener("change", (e) => {
        const idx = Number(input.dataset.idx);
        const file = e.target.files?.[0];
        if (!file) return;
        readImageAsDataUrl(file, (dataUrl) => {
          state.memories[idx].image = dataUrl;
          saveState();
          renderAll();
          renderDrawerMemories();
        });
      });
    });
  }

  function readImageAsDataUrl(file, onSuccess) {
    const errorEl = document.getElementById("drawer-upload-error");
    errorEl.hidden = true;

    if (file.size > 3.5 * 1024 * 1024) {
      errorEl.textContent = "قەبارەی وێنەکە زۆر گەورەیە (تکایە وێنەی کەمتر لە ٣.٥ مێگابایت هەڵبژێرە).";
      errorEl.hidden = false;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      onSuccess(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function applyDrawerChanges() {
    state.belovedName = document.getElementById("input-beloved-name").value.trim() || DEFAULT_DATA.belovedName;
    state.senderName = document.getElementById("input-sender-name").value.trim() || DEFAULT_DATA.senderName;
    state.birthdayLabel = document.getElementById("input-birthday-label").value.trim() || DEFAULT_DATA.birthdayLabel;
    state.startDate = document.getElementById("input-start-date").value || DEFAULT_DATA.startDate;
    state.celebratedYears = Math.max(1, Number(document.getElementById("input-celebrated-years").value) || 1);
    state.heroTitle = document.getElementById("input-hero-title").value.trim() || DEFAULT_DATA.heroTitle;
    state.heroSubtitle = document.getElementById("input-hero-subtitle").value.trim() || DEFAULT_DATA.heroSubtitle;

    state.letterSalutation = document.getElementById("input-letter-salutation").value.trim() || DEFAULT_DATA.letterSalutation;
    state.letterBody = document.getElementById("input-letter-body").value.trim() || DEFAULT_DATA.letterBody;
    state.letterClosing = document.getElementById("input-letter-closing").value.trim() || DEFAULT_DATA.letterClosing;
    state.secretPromise = document.getElementById("input-secret-promise").value.trim() || DEFAULT_DATA.secretPromise;

    document.querySelectorAll(".drawer-mem-title").forEach((el) => {
      const idx = Number(el.dataset.idx);
      state.memories[idx].title = el.value.trim() || state.memories[idx].title;
    });
    document.querySelectorAll(".drawer-mem-date").forEach((el) => {
      const idx = Number(el.dataset.idx);
      state.memories[idx].date = el.value.trim() || state.memories[idx].date;
    });
    document.querySelectorAll(".drawer-mem-caption").forEach((el) => {
      const idx = Number(el.dataset.idx);
      state.memories[idx].caption = el.value.trim() || state.memories[idx].caption;
    });

    saveState();
    renderAll();
  }

  function bindEvents() {
    document.getElementById("music-toggle-btn").addEventListener("click", toggleBirthdayMusic);

    document.getElementById("seal-toggle-btn").addEventListener("click", () => {
      isEnvelopeSealed = !isEnvelopeSealed;
      renderLetter();
    });

    document.getElementById("candle-svg-btn").addEventListener("click", () => {
      isCandleBlown = true;
      renderCandleState();
    });

    document.getElementById("wish-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const authorInput = document.getElementById("wish-author");
      const msgInput = document.getElementById("wish-message");
      const errorEl = document.getElementById("wish-error");

      const author = authorInput.value.trim();
      const message = msgInput.value.trim();

      if (!author || !message) {
        errorEl.textContent = "تکایە ناو و پەیامی پیرۆزباییەکەت بنووسە.";
        errorEl.hidden = false;
        return;
      }

      errorEl.hidden = true;
      state.wishes.unshift({
        id: `w_${Date.now()}`,
        author,
        message,
        date: "ئێستا"
      });

      saveState();
      renderWishes();
      authorInput.value = "";
      msgInput.value = "";
    });

    document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-modal").addEventListener("click", (e) => {
      if (e.target.id === "lightbox-modal") closeLightbox();
    });
    document.getElementById("lightbox-prev-btn").addEventListener("click", () => {
      openLightbox(currentLightboxIndex - 1);
    });
    document.getElementById("lightbox-next-btn").addEventListener("click", () => {
      openLightbox(currentLightboxIndex + 1);
    });

    document.getElementById("open-personalize-btn").addEventListener("click", openDrawer);
    document.getElementById("footer-personalize-btn").addEventListener("click", openDrawer);
    document.getElementById("drawer-close-btn").addEventListener("click", closeDrawer);
    document.getElementById("personalize-drawer").addEventListener("click", (e) => {
      if (e.target.id === "personalize-drawer") closeDrawer();
    });

    document.querySelectorAll(".drawer-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.dataset.tab;
        document.querySelectorAll(".drawer-tab").forEach((b) => {
          const active = b.dataset.tab === target;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        document.querySelectorAll(".tab-panel").forEach((panel) => {
          panel.hidden = panel.id !== `tab-panel-${target}`;
        });
      });
    });

    document.getElementById("input-hero-photo").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      readImageAsDataUrl(file, (dataUrl) => {
        state.heroImage = dataUrl;
        document.getElementById("reset-hero-photo-btn").hidden = false;
        saveState();
        renderAll();
      });
    });

    document.getElementById("reset-hero-photo-btn").addEventListener("click", () => {
      state.heroImage = DEFAULT_DATA.heroImage;
      document.getElementById("reset-hero-photo-btn").hidden = true;
      saveState();
      renderAll();
    });

    document.getElementById("drawer-save-close-btn").addEventListener("click", () => {
      applyDrawerChanges();
      closeDrawer();
    });

    document.getElementById("drawer-reset-btn").addEventListener("click", () => {
      state = structuredClone(DEFAULT_DATA);
      localStorage.removeItem(STORAGE_KEY);
      history.replaceState(null, "", window.location.pathname);
      populateDrawerInputs();
      renderAll();
    });

    document.getElementById("drawer-copy-link-btn").addEventListener("click", async () => {
      applyDrawerChanges();
      const shareablePayload = {
        ...state,
        heroImage: state.heroImage.startsWith("data:") ? DEFAULT_DATA.heroImage : state.heroImage,
        memories: state.memories.map((m, i) => ({
          ...m,
          image: m.image.startsWith("data:") ? DEFAULT_DATA.memories[i]?.image : m.image
        }))
      };

      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(shareablePayload))));
      const shareUrl = `${window.location.origin}${window.location.pathname}#data=${encoded}`;

      try {
        await navigator.clipboard.writeText(shareUrl);
        const notice = document.getElementById("drawer-copy-notice");
        notice.textContent = "لینکی تایبەت بە گۆڕانکارییەکانت کۆپی کرا!";
        notice.hidden = false;
      } catch {
        window.location.hash = `data=${encoded}`;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!document.getElementById("lightbox-modal").hidden) closeLightbox();
        if (!document.getElementById("personalize-drawer").hidden) closeDrawer();
      }
    });
  }

  renderAll();
  bindEvents();
})();
