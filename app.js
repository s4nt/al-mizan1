(function () {
  "use strict";

  const STORAGE_KEY_SAVED = "almizan_saved_ids_v1";

  const dictionary = window.ALMIZAN_DICTIONARY || [];
  const nahwuList = window.ALMIZAN_NAHWU || [];
  const alfiyahList = window.ALMIZAN_ALFIYAH || [];
  const shorof = window.ALMIZAN_SHOROF;

  const state = {
    activeTab: "kamus", // 'kamus' | 'nahwu' | 'alfiyah' | 'saved'
    query: "",
    lapisFilter: "all",
    kalimahFilter: "all",
    savedIds: loadSavedIds(),
    shorofRoot: "علم",
    shorofWazanId: "bab-4",
    shorofMode: "ishtilahi"
  };

  // DOM References
  const el = {
    searchInput: document.getElementById("search-input"),
    btnClearSearch: document.getElementById("btn-clear-search"),
    btnToggleKbd: document.getElementById("btn-toggle-keyboard"),
    arabicKbd: document.getElementById("arabic-keyboard"),
    kbdGrid: document.getElementById("kbd-grid"),
    tabPills: Array.from(document.querySelectorAll(".tab-pill")),
    kamusSubfilters: document.getElementById("kamus-subfilters"),
    lapisChips: Array.from(document.querySelectorAll("[data-lapis]")),
    kalimahChips: Array.from(document.querySelectorAll("[data-kalimah]")),
    countKamus: document.getElementById("count-kamus"),
    countNahwu: document.getElementById("count-nahwu"),
    countAlfiyah: document.getElementById("count-alfiyah"),
    countSaved: document.getElementById("count-saved"),
    cardsGrid: document.getElementById("cards-grid"),
    emptyState: document.getElementById("empty-state"),
    btnResetFilters: document.getElementById("btn-reset-filters"),
    btnOpenShorof: document.getElementById("btn-open-shorof"),
    btnKodeGandul: document.getElementById("btn-kode-gandul"),
    detailModal: document.getElementById("detail-modal"),
    detailBadges: document.getElementById("detail-badges"),
    detailBody: document.getElementById("detail-body"),
    shorofModal: document.getElementById("shorof-modal"),
    shorofRootInput: document.getElementById("shorof-root-input"),
    btnGenerateTashrif: document.getElementById("btn-generate-tashrif"),
    shorofPresets: document.getElementById("shorof-presets"),
    shorofWazanSelect: document.getElementById("shorof-wazan-select"),
    shorofMauzunHint: document.getElementById("shorof-mauzun-hint"),
    shorofModeTabs: Array.from(document.querySelectorAll("[data-shorof-mode]")),
    shorofOutput: document.getElementById("shorof-output"),
    gandulModal: document.getElementById("gandul-modal"),
    toast: document.getElementById("toast")
  };

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVED);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(state.savedIds));
    } catch (_) {
      // Ignore storage quota errors in restricted WebViews
    }
  }

  // Normalisasi teks Arab: hilangkan harakat/tashkeel & seragamkan alif/hamzah agar pencarian fleksibel
  function normalizeText(str) {
    if (!str) return "";
    return str
      .toString()
      .toLowerCase()
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // harakat & tatweel
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .trim();
  }

  function escapeHtml(str) {
    return (str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add("hidden");
    }, 2200);
  }

  function matchesQuery(fields, rawQuery) {
    const q = normalizeText(rawQuery);
    if (!q) return true;
    const joined = normalizeText(fields.join(" "));
    if (joined.includes(q)) return true;
    // Pencarian madah tanpa spasi (mis. علم cocok dengan "ع ل م")
    const qNoSpace = q.replace(/\s+/g, "");
    const joinedNoSpace = joined.replace(/\s+/g, "");
    return joinedNoSpace.includes(qNoSpace);
  }

  function getFilteredKamus() {
    return dictionary.filter((item) => {
      if (state.lapisFilter !== "all" && String(item.lapis) !== state.lapisFilter) {
        return false;
      }
      if (state.kalimahFilter !== "all" && item.kalimah !== state.kalimahFilter) {
        return false;
      }
      return matchesQuery(
        [
          item.word,
          item.plain,
          item.transliteration,
          item.kalimah,
          item.type,
          item.madah,
          item.madahRoot,
          item.maknaLatin,
          item.maknaPegon,
          item.artiLengkap,
          item.contoh
        ],
        state.query
      );
    });
  }

  function getFilteredNahwu() {
    return nahwuList.filter((item) =>
      matchesQuery(
        [
          item.kategori,
          item.judulArab,
          item.judul,
          item.rumus,
          item.ringkasan,
          item.contohArab,
          item.irabAnalisis
        ],
        state.query
      )
    );
  }

  function getFilteredAlfiyah() {
    return alfiyahList.filter((item) =>
      matchesQuery(
        [
          item.bab,
          item.baitNo,
          item.syatr1,
          item.syatr2,
          item.syatr3 || "",
          item.syatr4 || "",
          item.terjemah,
          item.syarah,
          (item.kataKunci || []).join(" ")
        ],
        state.query
      )
    );
  }

  function getSavedItems() {
    return dictionary.filter((item) => state.savedIds.includes(item.id));
  }

  function renderCounts(kamusCount, nahwuCount, alfiyahCount, savedCount) {
    el.countKamus.textContent = kamusCount;
    el.countNahwu.textContent = nahwuCount;
    el.countAlfiyah.textContent = alfiyahCount;
    el.countSaved.textContent = savedCount;
  }

  function toggleBookmark(id) {
    const idx = state.savedIds.indexOf(id);
    if (idx === -1) {
      state.savedIds.push(id);
      showToast("Disimpan ke daftar hafalan");
    } else {
      state.savedIds.splice(idx, 1);
      showToast("Dihapus dari daftar tersimpan");
    }
    persistSavedIds();
    render();
  }

  function renderKamusCard(item) {
    const isSaved = state.savedIds.includes(item.id);
    const kalimahClass =
      item.kalimah === "FI'IL" ? "fiil" : item.kalimah === "HURUF" ? "huruf" : "";

    const shorofBtn = item.madahRoot
      ? `<button type="button" class="shorof-link-btn" data-open-root="${escapeHtml(item.madahRoot)}" data-wazan-bab="${item.wazanBab || 1}">Lihat tashrif akar kata ini →</button>`
      : `<span class="word-translit">Huruf mabni (tidak ditashrif)</span>`;

    return `
      <article class="entry-card">
        <div>
          <div class="card-top-row">
            <span class="badge-mint ${kalimahClass}">${escapeHtml(item.kalimah)} • ${escapeHtml(item.type)} • Lapis ${item.lapis}</span>
            <div class="card-top-right">
              <span class="badge-madah">Madah: <span class="arab-inline" dir="rtl">${escapeHtml(item.madah)}</span></span>
              <button type="button" class="bookmark-btn ${isSaved ? "saved" : ""}" data-bookmark-id="${escapeHtml(item.id)}" aria-label="Simpan kosakata" title="Simpan kosakata">
                ${isSaved ? "★" : "☆"}
              </button>
            </div>
          </div>

          <div class="card-word-row">
            <span class="word-translit">${escapeHtml(item.transliteration)}</span>
            <div class="word-arab-lg" dir="rtl" data-open-detail="${escapeHtml(item.id)}">${escapeHtml(item.word)}</div>
          </div>

          <div class="makna-box">
            <span class="makna-latin">Makna: <strong>"${escapeHtml(item.maknaLatin)}"</strong></span>
            <span class="makna-pegon" dir="rtl">${escapeHtml(item.maknaPegon)}</span>
          </div>
        </div>

        <div class="card-footer-row">
          <button type="button" class="detail-link-btn" data-open-detail="${escapeHtml(item.id)}">Detail &amp; I'rab</button>
          ${shorofBtn}
        </div>
      </article>
    `;
  }

  function renderNahwuCard(item) {
    return `
      <article class="entry-card">
        <div>
          <div class="card-top-row">
            <span class="badge-mint">${escapeHtml(item.kategori)} • Lapis ${item.lapis}</span>
            <span class="badge-madah">${escapeHtml(item.kodeGandul)}</span>
          </div>

          <div class="nahwu-title-arab" dir="rtl">${escapeHtml(item.judulArab)}</div>
          <h3 class="nahwu-title-id">${escapeHtml(item.judul)}</h3>

          <div class="rumus-box" dir="rtl" style="margin: 10px 0;">${escapeHtml(item.rumus)}</div>

          <p class="nahwu-desc">${escapeHtml(item.ringkasan)}</p>

          <div class="irab-box" style="margin-top: 10px;">
            <div class="irab-arab-example" dir="rtl">${escapeHtml(item.contohArab)}</div>
            <div><strong>Makna:</strong> ${escapeHtml(item.contohArti)}</div>
            <div><strong>I'rab:</strong> ${escapeHtml(item.irabAnalisis)}</div>
          </div>
        </div>

        <div class="card-footer-row">
          <button type="button" class="shorof-link-btn" data-jump-alfiyah="${escapeHtml(item.alfiyahRefId || "")}">
            Lihat bait Alfiyah terkait →
          </button>
        </div>
      </article>
    `;
  }

  function renderAlfiyahCard(item) {
    const extraLine = item.syatr3
      ? `
        <div class="bait-line">
          <div class="syatr">${escapeHtml(item.syatr3)}</div>
          <div class="syatr">${escapeHtml(item.syatr4 || "")}</div>
        </div>`
      : "";

    const fullBaitText = [item.syatr1, item.syatr2, item.syatr3, item.syatr4].filter(Boolean).join(" / ");

    return `
      <article class="entry-card">
        <div>
          <div class="card-top-row" style="margin-bottom: 10px;">
            <span class="badge-mint">${escapeHtml(item.bab)} • ${escapeHtml(item.baitNo)}</span>
            <button type="button" class="copy-btn" data-copy-text="${escapeHtml(fullBaitText)}">Salin Bait</button>
          </div>

          <div class="bait-box">
            <div class="bait-line">
              <div class="syatr">${escapeHtml(item.syatr1)}</div>
              <div class="syatr">${escapeHtml(item.syatr2)}</div>
            </div>
            ${extraLine}
          </div>

          <p class="nahwu-desc" style="margin-top: 10px;">
            <strong>Terjemah:</strong> ${escapeHtml(item.terjemah)}
          </p>
          <p class="syarah-text" style="margin-top: 6px;">
            <strong>Syarah Ringkas:</strong> ${escapeHtml(item.syarah)}
          </p>
        </div>
      </article>
    `;
  }

  function render() {
    const kamusItems = getFilteredKamus();
    const nahwuItems = getFilteredNahwu();
    const alfiyahItems = getFilteredAlfiyah();
    const savedItems = getSavedItems();

    renderCounts(kamusItems.length, nahwuItems.length, alfiyahItems.length, savedItems.length);

    el.kamusSubfilters.classList.toggle("hidden", state.activeTab !== "kamus");

    let html = "";
    let currentCount = 0;

    if (state.activeTab === "kamus") {
      currentCount = kamusItems.length;
      html = kamusItems.map(renderKamusCard).join("");
    } else if (state.activeTab === "nahwu") {
      currentCount = nahwuItems.length;
      html = nahwuItems.map(renderNahwuCard).join("");
    } else if (state.activeTab === "alfiyah") {
      currentCount = alfiyahItems.length;
      html = alfiyahItems.map(renderAlfiyahCard).join("");
    } else if (state.activeTab === "saved") {
      const filteredSaved = savedItems.filter((item) =>
        matchesQuery([item.word, item.plain, item.maknaLatin, item.artiLengkap], state.query)
      );
      currentCount = filteredSaved.length;
      html = filteredSaved.map(renderKamusCard).join("");
    }

    el.cardsGrid.innerHTML = html;
    el.emptyState.classList.toggle("hidden", currentCount > 0);
    el.cardsGrid.classList.toggle("hidden", currentCount === 0);
  }

  // Modal helpers
  function openModal(modalEl) {
    modalEl.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
    const anyOpen = [el.detailModal, el.shorofModal, el.gandulModal].some(
      (m) => !m.classList.contains("hidden")
    );
    if (!anyOpen) {
      document.body.style.overflow = "";
    }
  }

  function openDetailModal(id) {
    const item = dictionary.find((d) => d.id === id);
    if (!item) return;

    el.detailBadges.innerHTML = `
      <span class="badge-mint">${escapeHtml(item.kalimah)} • ${escapeHtml(item.type)} • Lapis ${item.lapis}</span>
      <span class="badge-madah">Madah: <span class="arab-inline" dir="rtl">${escapeHtml(item.madah)}</span></span>
    `;

    const shorofAction = item.madahRoot
      ? `<button type="button" class="primary-small-btn" style="padding: 10px 16px;" data-detail-shorof="${escapeHtml(item.madahRoot)}" data-wazan-bab="${item.wazanBab || 1}">Buka Tashrif Akar Kata Ini →</button>`
      : "";

    el.detailBody.innerHTML = `
      <div class="detail-hero">
        <div>
          <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 4px;">${escapeHtml(item.transliteration)}</div>
          <div style="font-size: 14px; font-weight: 600; color: #065f46;">Kode Gandul: ${escapeHtml(item.kodeGandul)}</div>
        </div>
        <div class="detail-word-arab" dir="rtl" id="detail-word">${escapeHtml(item.word)}</div>
      </div>

      <div class="makna-box" style="margin-top: 14px;">
        <span class="makna-latin">Makna Gandul: <strong>"${escapeHtml(item.maknaLatin)}"</strong></span>
        <span class="makna-pegon" dir="rtl">${escapeHtml(item.maknaPegon)}</span>
      </div>

      <div class="detail-section">
        <h3>Pengertian &amp; Penjelasan Lintas Lapis</h3>
        <p style="margin: 0 0 10px; font-size: 14px; line-height: 1.6;">${escapeHtml(item.artiLengkap)}</p>
        <div class="lapis-list">
          <div class="lapis-item"><span class="lapis-tag">Lapis 1 • Makna Dasar / Leksikal</span><div>${escapeHtml(item.lintasLapis.lapis1)}</div></div>
          <div class="lapis-item"><span class="lapis-tag">Lapis 2 • Analisis Nahwu / Shorof</span><div>${escapeHtml(item.lintasLapis.lapis2)}</div></div>
          <div class="lapis-item"><span class="lapis-tag">Lapis 3 • Istilah Fan / Kitab Kuning</span><div>${escapeHtml(item.lintasLapis.lapis3)}</div></div>
        </div>
      </div>

      <div class="detail-section">
        <h3>Contoh Kalimat &amp; Analisis I'rab</h3>
        <div class="irab-box">
          <div class="irab-arab-example" dir="rtl">${escapeHtml(item.contoh)}</div>
          <div><strong>Makna Gandul:</strong> ${escapeHtml(item.artiContoh)}</div>
          <div style="margin-top: 4px;"><strong>I'rab:</strong> ${escapeHtml(item.irabRingkas)}</div>
        </div>
      </div>

      <div style="margin-top: 16px; display: flex; justify-content: flex-end;">
        ${shorofAction}
      </div>
    `;

    openModal(el.detailModal);
  }

  // Ekosistem Shorof
  function initShorofUI() {
    if (!shorof) return;

    el.shorofPresets.innerHTML = shorof.PRESETS.map(
      (p) =>
        `<button type="button" class="preset-chip" data-preset-root="${escapeHtml(p.root)}" data-preset-bab="${p.bab}" title="${escapeHtml(p.arti)}">${escapeHtml(p.label)}</button>`
    ).join("");

    el.shorofWazanSelect.innerHTML = shorof.WAZANS.map(
      (w) => `<option value="${escapeHtml(w.id)}">[${escapeHtml(w.group)}] ${escapeHtml(w.name)}</option>`
    ).join("");
  }

  function openShorofModal(rootStr, babNum) {
    if (rootStr) {
      state.shorofRoot = rootStr;
      el.shorofRootInput.value = rootStr;
    }
    if (babNum && babNum >= 1 && babNum <= 6) {
      state.shorofWazanId = `bab-${babNum}`;
      el.shorofWazanSelect.value = state.shorofWazanId;
    }
    renderShorofOutput();
    openModal(el.shorofModal);
  }

  function renderShorofOutput() {
    if (!shorof) return;
    const rootVal = (el.shorofRootInput.value || "علم").trim();
    state.shorofRoot = rootVal;
    const wazanId = el.shorofWazanSelect.value || "bab-1";
    state.shorofWazanId = wazanId;

    const wazanObj = shorof.WAZANS.find((w) => w.id === wazanId) || shorof.WAZANS[0];
    el.shorofMauzunHint.innerHTML = `Mauzun rujukan: <strong dir="rtl" style="font-family: var(--font-arab); font-size: 16px;">${escapeHtml(wazanObj.mauzun)}</strong>`;

    document.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.classList.toggle("active", chip.getAttribute("data-preset-root") === rootVal);
    });

    if (state.shorofMode === "ishtilahi") {
      const rows = shorof.buildIshtilahi(rootVal, wazanId);
      el.shorofOutput.innerHTML = `
        <div class="ishtilahi-grid">
          ${rows
            .map(
              (r) => `
            <div class="sighat-card">
              <div class="sighat-name">${escapeHtml(r.sighat)}</div>
              <div class="sighat-arab" dir="rtl">${escapeHtml(r.arab)}</div>
              <div class="sighat-arti">${escapeHtml(r.arti)}</div>
            </div>`
            )
            .join("")}
        </div>
      `;
    } else {
      const rows = shorof.buildLughawi(rootVal, wazanId);
      el.shorofOutput.innerHTML = `
        <div class="lughawi-table-wrap">
          <table class="lughawi-table">
            <thead>
              <tr>
                <th style="text-align: left;">Dhamir</th>
                <th>Fi'il Madhi</th>
                <th>Fi'il Mudhari'</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr>
                  <td class="dhamir-cell">${escapeHtml(r.dhamir)}</td>
                  <td class="arab-cell" dir="rtl">${escapeHtml(r.madhi)}</td>
                  <td class="arab-cell" dir="rtl">${escapeHtml(r.mudhari)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  // Mini Arabic Keyboard
  function initArabicKeyboard() {
    const letters = [
      "ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص",
      "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي", "ء", "ة"
    ];
    const buttons = letters
      .map((ch) => `<button type="button" class="kbd-key" data-kbd-char="${ch}">${ch}</button>`)
      .join("");
    el.kbdGrid.innerHTML =
      buttons +
      `<button type="button" class="kbd-key kbd-key-wide" data-kbd-action="space">Spasi</button>
       <button type="button" class="kbd-key kbd-key-wide" data-kbd-action="backspace">Hapus</button>`;
  }

  // Event Listeners
  function bindEvents() {
    el.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      el.btnClearSearch.classList.toggle("hidden", !state.query);
      render();
    });

    el.btnClearSearch.addEventListener("click", () => {
      state.query = "";
      el.searchInput.value = "";
      el.btnClearSearch.classList.add("hidden");
      render();
      el.searchInput.focus();
    });

    el.btnToggleKbd.addEventListener("click", () => {
      const willOpen = el.arabicKbd.classList.contains("hidden");
      el.arabicKbd.classList.toggle("hidden", !willOpen);
      el.btnToggleKbd.classList.toggle("active", willOpen);
      el.btnToggleKbd.setAttribute("aria-expanded", String(willOpen));
    });

    el.kbdGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const ch = btn.getAttribute("data-kbd-char");
      const action = btn.getAttribute("data-kbd-action");
      if (ch) {
        el.searchInput.value += ch;
      } else if (action === "space") {
        el.searchInput.value += " ";
      } else if (action === "backspace") {
        el.searchInput.value = el.searchInput.value.slice(0, -1);
      }
      state.query = el.searchInput.value;
      el.btnClearSearch.classList.toggle("hidden", !state.query);
      render();
    });

    el.tabPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.activeTab = pill.getAttribute("data-tab");
        el.tabPills.forEach((p) => {
          const isActive = p === pill;
          p.classList.toggle("active", isActive);
          p.setAttribute("aria-selected", String(isActive));
        });
        render();
      });
    });

    el.lapisChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.lapisFilter = chip.getAttribute("data-lapis");
        el.lapisChips.forEach((c) => c.classList.toggle("active", c === chip));
        render();
      });
    });

    el.kalimahChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.kalimahFilter = chip.getAttribute("data-kalimah");
        el.kalimahChips.forEach((c) => c.classList.toggle("active", c === chip));
        render();
      });
    });

    el.btnResetFilters.addEventListener("click", () => {
      state.query = "";
      state.lapisFilter = "all";
      state.kalimahFilter = "all";
      el.searchInput.value = "";
      el.btnClearSearch.classList.add("hidden");
      el.lapisChips.forEach((c) => c.classList.toggle("active", c.getAttribute("data-lapis") === "all"));
      el.kalimahChips.forEach((c) => c.classList.toggle("active", c.getAttribute("data-kalimah") === "all"));
      render();
    });

    // Delegasi klik pada grid kartu
    el.cardsGrid.addEventListener("click", (e) => {
      const bookmarkBtn = e.target.closest("[data-bookmark-id]");
      if (bookmarkBtn) {
        toggleBookmark(bookmarkBtn.getAttribute("data-bookmark-id"));
        return;
      }

      const detailBtn = e.target.closest("[data-open-detail]");
      if (detailBtn) {
        openDetailModal(detailBtn.getAttribute("data-open-detail"));
        return;
      }

      const shorofBtn = e.target.closest("[data-open-root]");
      if (shorofBtn) {
        const root = shorofBtn.getAttribute("data-open-root");
        const bab = parseInt(shorofBtn.getAttribute("data-wazan-bab") || "1", 10);
        openShorofModal(root, bab);
        return;
      }

      const jumpAlfiyahBtn = e.target.closest("[data-jump-alfiyah]");
      if (jumpAlfiyahBtn) {
        const refId = jumpAlfiyahBtn.getAttribute("data-jump-alfiyah");
        const targetBait = alfiyahList.find((a) => a.id === refId);
        state.activeTab = "alfiyah";
        el.tabPills.forEach((p) => p.classList.toggle("active", p.getAttribute("data-tab") === "alfiyah"));
        if (targetBait) {
          state.query = targetBait.baitNo;
          el.searchInput.value = targetBait.baitNo;
          el.btnClearSearch.classList.remove("hidden");
        }
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const copyBtn = e.target.closest("[data-copy-text]");
      if (copyBtn) {
        const text = copyBtn.getAttribute("data-copy-text");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("Bait Alfiyah disalin"));
        } else {
          showToast("Siap disalin: " + text.slice(0, 24) + "...");
        }
      }
    });

    // Detail modal actions
    el.detailModal.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-detail-shorof]");
      if (btn) {
        const root = btn.getAttribute("data-detail-shorof");
        const bab = parseInt(btn.getAttribute("data-wazan-bab") || "1", 10);
        closeModal(el.detailModal);
        openShorofModal(root, bab);
      }
    });

    // Ekosistem Shorof events
    el.btnOpenShorof.addEventListener("click", () => openShorofModal(state.shorofRoot, null));
    el.btnKodeGandul.addEventListener("click", () => openModal(el.gandulModal));

    el.btnGenerateTashrif.addEventListener("click", renderShorofOutput);
    el.shorofRootInput.addEventListener("input", renderShorofOutput);
    el.shorofWazanSelect.addEventListener("change", renderShorofOutput);

    el.shorofPresets.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-preset-root]");
      if (!chip) return;
      const root = chip.getAttribute("data-preset-root");
      const bab = parseInt(chip.getAttribute("data-preset-bab") || "1", 10);
      el.shorofRootInput.value = root;
      el.shorofWazanSelect.value = `bab-${bab}`;
      renderShorofOutput();
    });

    el.shorofModeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.shorofMode = tab.getAttribute("data-shorof-mode");
        el.shorofModeTabs.forEach((t) => t.classList.toggle("active", t === tab));
        renderShorofOutput();
      });
    });

    // Close modal buttons & overlay clicks
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-close-modal");
        closeModal(document.getElementById(id));
      });
    });

    [el.detailModal, el.shorofModal, el.gandulModal].forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        [el.detailModal, el.shorofModal, el.gandulModal].forEach((m) => {
          if (!m.classList.contains("hidden")) closeModal(m);
        });
      }
    });
  }

  // Android Back-Button Handler (dipanggil oleh MainActivity.kt)
  window.almizanHandleBack = function () {
    const openModals = [el.detailModal, el.shorofModal, el.gandulModal].filter(
      (m) => !m.classList.contains("hidden")
    );
    if (openModals.length > 0) {
      openModals.forEach(closeModal);
      return true;
    }
    if (state.activeTab !== "kamus" || state.query !== "") {
      state.activeTab = "kamus";
      state.query = "";
      el.searchInput.value = "";
      el.btnClearSearch.classList.add("hidden");
      el.tabPills.forEach((p) => p.classList.toggle("active", p.getAttribute("data-tab") === "kamus"));
      render();
      return true;
    }
    return false;
  };

  // Init
  initArabicKeyboard();
  initShorofUI();
  bindEvents();
  render();

  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http") && !window.location.hostname.includes("appassets.androidplatform.net")) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
