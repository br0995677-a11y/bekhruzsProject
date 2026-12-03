/* ================= KATALOG SAHIFALARI: FILTR VA RENDER (o'zgarmagan) ================= */
function initLevelFilter() {
  const pageType = document.body.dataset.page;
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cardsGrid = document.getElementById("cardsGrid");
  const resultsCount = document.getElementById("resultsCount");

  if (!pageType || !cardsGrid || typeof SITE_DATA === "undefined") return;

  const items = SITE_DATA[pageType] || [];
  const validLevels = ["all", "a1", "a2", "b1", "b2"];

  const params = new URLSearchParams(window.location.search);
  const rawLevel = (params.get("level") || "all").toLowerCase();
  const initialLevel = validLevels.includes(rawLevel) ? rawLevel : "all";

  function renderCards(level) {
    const filtered =
      level === "all" ? items : items.filter((item) => item.level.toLowerCase() === level);

    if (resultsCount) {
      const label = level === "all" ? "All levels" : level.toUpperCase();
      resultsCount.textContent = `${label}: ${filtered.length} item(s) available`;
    }

    if (filtered.length === 0) {
      cardsGrid.innerHTML = `<div class="empty-state">No items added for ${level.toUpperCase()} yet.</div>`;
      return;
    }

    cardsGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="card">
          <div>
            <div class="card-meta">
              <span class="badge-level">${item.level}</span>
              <span class="badge-stage">${item.stage}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
          </div>
          <a href="${item.url}" class="card-link">Open lesson →</a>
        </article>`
      )
      .join("");
  }

  function applyFilter(level, updateUrl = true) {
    const normalized = validLevels.includes(level.toLowerCase()) ? level.toLowerCase() : "all";

    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.level.toLowerCase() === normalized);
    });

    if (updateUrl) {
      const url = new URL(window.location);
      if (normalized === "all") url.searchParams.delete("level");
      else url.searchParams.set("level", normalized.toUpperCase());
      window.history.replaceState({}, "", url);
    }

    renderCards(normalized);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.level, true));
  });

  applyFilter(initialLevel, false);
}

/* ================= BOSH SAHIFA: 4 USTUN VA AUDITORIYA ================= */
function initHomeCards() {
  const pillars = document.getElementById("pillarsGrid");
  const audience = document.getElementById("audienceGrid");

  if (pillars && typeof HOME_PILLARS !== "undefined") {
    pillars.innerHTML = HOME_PILLARS.map(
      (p) => `<div class="pillar-card"><h3>${p.title}</h3><p>${p.text}</p></div>`
    ).join("");
  }

  if (audience && typeof HOME_AUDIENCE !== "undefined") {
    audience.innerHTML = HOME_AUDIENCE.map(
      (a) => `<div class="audience-card"><h3>${a.title}</h3><p>${a.text}</p></div>`
    ).join("");
  }
}

/* ================= BOSH SAHIFA: "SINAB KO'RING" MINI-DEMO ================= */
function initTryIt() {
  const card = document.getElementById("tryItCard");
  if (!card || typeof TRY_IT_WORDS === "undefined") return;

  const els = {
    progress: document.getElementById("tryProgress"),
    score: document.getElementById("tryScore"),
    word: document.getElementById("tryWord"),
    ipa: document.getElementById("tryIpa"),
    play: document.getElementById("tryPlay"),
    options: document.getElementById("tryOptions"),
    feedback: document.getElementById("tryFeedback"),
    next: document.getElementById("tryNext"),
    cta: document.getElementById("tryCta"),
    note: document.getElementById("tryNote")
  };

  const total = TRY_IT_WORDS.length;
  let index = 0;
  let score = 0;
  let wrongThisRound = false;
  let britishVoice = null;
  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;

  function pickVoice() {
    if (!synth) return;
    const voices = synth.getVoices();
    britishVoice =
      voices.find((v) => v.lang.replace("_", "-").toLowerCase() === "en-gb") ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ||
      null;
  }

  if (synth) {
    pickVoice();
    synth.addEventListener?.("voiceschanged", pickVoice);
  } else {
    els.note.hidden = false;
  }

  function speak() {
    if (!synth) {
      els.note.hidden = false;
      return;
    }
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(TRY_IT_WORDS[index].word);
    utter.lang = "en-GB";
    if (britishVoice) utter.voice = britishVoice;
    utter.rate = 0.85;
    utter.onstart = () => els.play.classList.add("is-playing");
    utter.onend = utter.onerror = () => els.play.classList.remove("is-playing");
    synth.speak(utter);
  }

  function renderWord() {
    const item = TRY_IT_WORDS[index];
    wrongThisRound = false;

    els.progress.textContent = `So'z ${index + 1} / ${total}`;
    els.score.textContent = `To'g'ri javoblar: ${score}`;
    els.word.textContent = item.word;
    els.ipa.textContent = `${item.ipa} • 🇬🇧 British`;
    els.feedback.textContent = TRY_IT_TEXT.start;
    els.feedback.className = "tryit-feedback";
    els.next.hidden = true;
    els.cta.hidden = true;

    els.options.innerHTML = "";
    item.options.forEach((text, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tryit-option";
      btn.textContent = text;
      btn.addEventListener("click", () => choose(btn, i));
      els.options.appendChild(btn);
    });
  }

  function choose(btn, i) {
    const item = TRY_IT_WORDS[index];

    if (i === item.correct) {
      btn.classList.add("is-correct");
      els.options.querySelectorAll("button").forEach((b) => (b.disabled = true));
      if (!wrongThisRound) score += 1;
      els.score.textContent = `To'g'ri javoblar: ${score}`;
      els.feedback.innerHTML = TRY_IT_TEXT.success(item.explain);
      els.feedback.className = "tryit-feedback is-success";

      if (index < total - 1) {
        els.next.hidden = false;
      } else {
        els.feedback.innerHTML += `<br>${TRY_IT_TEXT.finish(score, total)}`;
        els.cta.hidden = false;
      }
    } else {
      wrongThisRound = true;
      btn.classList.add("is-wrong");
      btn.disabled = true;
      els.feedback.textContent = TRY_IT_TEXT.warning;
      els.feedback.className = "tryit-feedback is-warning";
    }
  }

  els.play.addEventListener("click", speak);
  els.next.addEventListener("click", () => {
    index += 1;
    renderWord();
  });

  renderWord();
}

/* ================= ISHGA TUSHIRISH ================= */
document.addEventListener("DOMContentLoaded", () => {
  initLevelFilter();
  initHomeCards();
  initTryIt();
});
