/* =====================================================================
   READING PAGE (faqat reading.html uchun)
   Ma'lumot: js/reading/data.js (READING_LEVELS, READING_TEXTS)

   Holatlar:
     "O'qilmagan" (none)  — matn hali o'qilmagan, karta neytral
     "O'qildi"   (active) — foydalanuvchi "O'qib bo'ldim" ni bosgan

   Havolalar:
     reading.html               — barcha darajalar
     reading.html?level=A1      — A1 tanlangan holda (navbar dropdown uchun)
     reading.html#a1-my-family  — to'g'ridan-to'g'ri matnga
   ===================================================================== */
document.addEventListener("DOMContentLoaded", initReading);

function initReading() {
  const app = document.getElementById("readingApp");
  if (!app) return;

  if (typeof READING_TEXTS === "undefined" || typeof READING_LEVELS === "undefined") {
    app.innerHTML = `<p class="r-empty">Ma'lumot yuklanmadi. js/reading/data.js yo'lini tekshiring.</p>`;
    return;
  }

  const texts = READING_TEXTS;
  const levels = READING_LEVELS;
  const STORAGE_KEY = "stepwise_reading_done";
  const isReady = (t) => Array.isArray(t.text) && t.text.length > 0;
  const wordCount = (t) => t.text.join(" ").split(/\s+/).length;
  const minutes = (t) => Math.max(1, Math.round(wordCount(t) / 80));

  const levelParam = new URLSearchParams(location.search).get("level") || "All";
  const state = {
    level: (levels.find((l) => l.code.toLowerCase() === levelParam.toLowerCase()) || {}).code || "All",
    topic: "All"
  };

  /* ---------- Yordamchilar ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]
  ));
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  function loadDone() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }

  function setDone(id, value) {
    const done = loadDone();
    if (value) done[id] = true; else delete done[id];
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(done)); } catch (e) {}
  }

  function setLevel(code) {
    state.level = code;
    try {
      const url = new URL(location.href);
      if (code === "All") url.searchParams.delete("level");
      else url.searchParams.set("level", code);
      history.replaceState(null, "", url);
    } catch (e) {}
  }

  // Matndagi kalit so'zlarni belgilaydi (buy → buys, buying ham topiladi)
  function highlight(html, words) {
    if (!words || !words.length) return html;
    const map = {};
    words.forEach((w) => { map[w.en.toLowerCase()] = w.uz; });
    const bases = words.map((w) => escRe(esc(w.en))).sort((a, b) => b.length - a.length).join("|");
    const re = new RegExp(`\\b(${bases})(?:s|es|ed|ing)?\\b`, "gi");
    return html.replace(re, (m, base) =>
      `<mark class="r-key" title="${esc(map[base.toLowerCase()] || "")}">${m}</mark>`);
  }

  /* ---------- 1) Ro'yxat: daraja tugmalari, mavzular, kartochkalar ---------- */
  function renderList() {
    const tabs = [{ code: "All", count: texts.length }]
      .concat(levels.map((l) => ({ code: l.code, count: texts.filter((t) => t.level === l.code).length })));

    app.innerHTML = `
      <header class="r-head">
        <h1>Reading</h1>
        <p class="r-sub">Darajangizni tanlang, mavzuga mos matnni o'qing va tugatgach "O'qib bo'ldim" ni belgilang.</p>
      </header>
      <div class="r-tabs" role="group" aria-label="Daraja">
        ${tabs.map((t) => `
          <button type="button" class="r-tab" data-level="${t.code}" aria-pressed="${state.level === t.code}">
            ${t.code}<span class="r-count">${t.count}</span>
          </button>`).join("")}
      </div>
      <div class="r-chips" id="readingChips" role="group" aria-label="Mavzu"></div>
      <p class="r-summary" id="readingSummary"></p>
      <div class="r-progress" aria-hidden="true"><i id="readingBar"></i></div>
      <div id="readingResults"></div>`;

    app.querySelectorAll(".r-tab").forEach((btn) => {
      btn.addEventListener("click", () => { setLevel(btn.dataset.level); state.topic = "All"; renderList(); });
    });

    document.getElementById("readingChips").addEventListener("click", (e) => {
      const chip = e.target.closest(".r-chip");
      if (!chip) return;
      state.topic = chip.dataset.topic;
      renderChips();
      renderResults();
    });

    document.getElementById("readingResults").addEventListener("click", (e) => {
      const card = e.target.closest(".r-card");
      if (card) location.hash = card.dataset.id;
    });

    renderChips();
    renderResults();
  }

  function renderChips() {
    const scope = texts.filter((t) => state.level === "All" || t.level === state.level);
    const topics = [...new Set(scope.map((t) => t.topic).filter(Boolean))];
    if (state.topic !== "All" && !topics.includes(state.topic)) state.topic = "All";

    document.getElementById("readingChips").innerHTML = ["All"].concat(topics).map((tp) => `
      <button type="button" class="r-chip" data-topic="${esc(tp)}" aria-pressed="${state.topic === tp}">
        ${tp === "All" ? "Barcha mavzular" : esc(tp)}
      </button>`).join("");
  }

  function cardHtml(t, n, done) {
    const ready = isReady(t);
    const read = ready && done[t.id];
    const status = !ready ? "Tez orada" : read ? "✓ O'qildi" : "○ O'qilmagan";
    const meta = ready ? `~${minutes(t)} daq · ${wordCount(t)} so'z` : "";
    return `
      <button type="button" class="r-card${ready ? "" : " r-soon"}${read ? " r-read" : ""}" data-id="${t.id}">
        <span class="r-card-top">
          <span class="r-num">${t.level} · ${String(n).padStart(2, "0")}</span>
          <span class="r-status">${status}</span>
        </span>
        <span class="r-topic">${esc(t.topic || "")}</span>
        <b>${esc(t.title)}</b>
        <small>${esc(t.uz)}</small>
        <span class="r-meta">${meta}</span>
      </button>`;
  }

  function renderResults() {
    const done = loadDone();
    const visible = levels.filter((l) => state.level === "All" || l.code === state.level);
    let total = 0, ready = 0, read = 0;

    const sections = visible.map((l) => {
      const all = texts.filter((t) => t.level === l.code);
      total += all.length;
      ready += all.filter(isReady).length;
      read += all.filter((t) => isReady(t) && done[t.id]).length;

      const list = all
        .map((t, i) => ({ t, n: i + 1 }))
        .filter(({ t }) => state.topic === "All" || t.topic === state.topic);
      if (!list.length) return "";

      return `
        <section class="r-level">
          ${state.level === "All"
            ? `<h2 class="r-level-title">${l.code} — ${esc(l.name)}<span>${all.length} matn</span></h2>`
            : ""}
          <div class="r-grid">${list.map(({ t, n }) => cardHtml(t, n, done)).join("")}</div>
        </section>`;
    }).join("");

    const level = levels.find((l) => l.code === state.level);
    document.getElementById("readingSummary").textContent =
      `${level ? `${level.code} — ${level.name} · ` : ""}${total} matn · ${ready} tayyor · ${read} o'qilgan`;
    document.getElementById("readingBar").style.width = ready ? `${Math.round((read / ready) * 100)}%` : "0%";

    document.getElementById("readingResults").innerHTML =
      sections || `<p class="r-empty">Bu mavzuda matn topilmadi.</p>`;
  }

  /* ---------- 2) Bitta matn sahifasi ---------- */
  function renderText(id) {
    const index = texts.findIndex((t) => t.id === id);
    const item = texts[index];
    if (!item) { renderList(); return; }

    if (state.level !== "All" && state.level !== item.level) setLevel(item.level);

    const backLabel = state.level === "All" ? "Barcha matnlar" : `${state.level} matnlari`;
    const backBtn = `<button type="button" class="r-back" id="readingBack">← ${backLabel}</button>`;
    const goBack = () => { location.hash = ""; };

    if (!isReady(item)) {
      app.innerHTML = `${backBtn}<div class="r-sec"><h2>${esc(item.title)}</h2><p>Bu matn tez orada qo'shiladi.</p></div>`;
      document.getElementById("readingBack").addEventListener("click", goBack);
      return;
    }

    const sameLevel = texts.filter((t) => t.level === item.level && isReady(t));
    const pos = sameLevel.findIndex((t) => t.id === item.id);
    const prev = sameLevel[pos - 1];
    const next = sameLevel[pos + 1];
    const canSpeak = "speechSynthesis" in window;

    app.innerHTML = `
      ${backBtn}
      <h1>${esc(item.title)}</h1>
      <p class="r-sub">${esc(item.uz)} · ${item.level} · ${esc(item.topic || "")} · ~${minutes(item)} daq · ${wordCount(item)} so'z</p>

      <article class="r-sec r-article">
        ${canSpeak ? `<button type="button" class="r-btn r-ghost r-listen" id="readingListen">🔊 Tinglash</button>` : ""}
        ${item.text.map((p) => `<p>${highlight(esc(p), item.words)}</p>`).join("")}
      </article>

      ${item.words && item.words.length ? `
      <section class="r-sec">
        <h2>Kalit so'zlar</h2>
        <div class="r-words">
          ${item.words.map((w) => `<div class="r-word"><b>${esc(w.en)}</b><span>${esc(w.uz)}</span></div>`).join("")}
        </div>
      </section>` : ""}

      <section class="r-sec r-finish">
        <p id="readingHint"></p>
        <button type="button" class="r-done-btn" id="readingDone" aria-pressed="false"></button>
      </section>

      <div class="r-nav">
        ${prev ? `<button type="button" class="r-btn r-ghost" data-go="${prev.id}">← ${esc(prev.title)}</button>` : "<span></span>"}
        ${next ? `<button type="button" class="r-btn" data-go="${next.id}">${esc(next.title)} →</button>` : ""}
      </div>`;

    // "O'qib bo'ldim" holati: none ⇄ active
    const doneBtn = document.getElementById("readingDone");
    const hint = document.getElementById("readingHint");
    const paintDone = () => {
      const on = !!loadDone()[item.id];
      doneBtn.setAttribute("aria-pressed", String(on));
      doneBtn.textContent = on ? "✓ O'qildi" : "O'qib bo'ldim";
      hint.textContent = on
        ? "Ajoyib! Matn o'qilgan deb belgilandi. Xohlasangiz, belgini bekor qilishingiz mumkin."
        : "Matnni oxirigacha o'qib bo'lgach, shu tugmani bosing.";
    };
    paintDone();
    doneBtn.addEventListener("click", () => {
      setDone(item.id, !loadDone()[item.id]);
      paintDone();
    });

    document.getElementById("readingBack").addEventListener("click", goBack);
    app.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => { location.hash = b.dataset.go; }));

    // Matnni ovoz chiqarib o'qish (brauzer ovozi, sekinroq tezlikda)
    const listenBtn = document.getElementById("readingListen");
    if (listenBtn) {
      const reset = () => { listenBtn.textContent = "🔊 Tinglash"; };
      listenBtn.addEventListener("click", () => {
        const synth = window.speechSynthesis;
        if (synth.speaking) { synth.cancel(); reset(); return; }
        const u = new SpeechSynthesisUtterance(item.text.join(" "));
        u.lang = "en-US";
        u.rate = 0.85;
        u.onend = reset;
        u.onerror = reset;
        listenBtn.textContent = "⏹ To'xtatish";
        synth.speak(u);
      });
    }
  }

  /* ---------- 3) Marshrut (#matn-id) ---------- */
  function route() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const id = location.hash.slice(1);
    if (id) renderText(id); else renderList();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", route);
  route();
}
