/* ================= FILTER & RENDER LOGIC (Catalog Pages) ================= */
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
      level === "all"
        ? items
        : items.filter((item) => item.level.toLowerCase() === level);

    if (resultsCount) {
      const label = level === "all" ? "All levels" : level.toUpperCase();
      resultsCount.textContent = `${label}: ${filtered.length} item(s) available`;
    }

    if (filtered.length === 0) {
      cardsGrid.innerHTML = `
        <div class="empty-state">
          No items added for ${level.toUpperCase()} yet.
        </div>
      `;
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
        </article>
      `
      )
      .join("");
  }

  function applyFilter(level, updateUrl = true) {
    const normalized = validLevels.includes(level.toLowerCase())
      ? level.toLowerCase()
      : "all";

    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.level.toLowerCase() === normalized;
      btn.classList.toggle("active", isMatch);
    });

    if (updateUrl) {
      const url = new URL(window.location);
      if (normalized === "all") {
        url.searchParams.delete("level");
      } else {
        url.searchParams.set("level", normalized.toUpperCase());
      }
      window.history.replaceState({}, "", url);
    }

    renderCards(normalized);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyFilter(btn.dataset.level, true);
    });
  });

  applyFilter(initialLevel, false);
}

/* ================= HOME PAGE: HERO INTERACTIVE DEMO ================= */
function initHeroInteractiveDemo() {
  const buttons = document.querySelectorAll(".verb-btn");
  const blankFirst = document.getElementById("blankSlot");
  const blankSecond = document.getElementById("blankSlotTwo");
  const feedback = document.getElementById("heroFeedback");

  if (
    !buttons.length ||
    !blankFirst ||
    !blankSecond ||
    !feedback ||
    typeof HERO_INTERACTIVE_DEMO === "undefined"
  ) {
    return;
  }

  const demo = HERO_INTERACTIVE_DEMO;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.verb;

      buttons.forEach((b) => b.classList.remove("is-selected", "is-wrong"));
      blankFirst.classList.remove("filled-correct", "filled-wrong", "pop-in");
      blankSecond.classList.remove("filled-correct");
      void blankFirst.offsetWidth; // Animatsiyani qayta ishga tushirish

      if (chosen === demo.correctFirstVerb) {
        btn.classList.add("is-selected");
        blankFirst.textContent = demo.correctFirstVerb;
        blankFirst.classList.add("filled-correct", "pop-in");

        blankSecond.textContent = demo.correctSecondVerb;
        blankSecond.classList.add("filled-correct");

        feedback.innerHTML = demo.successFeedback;
        feedback.className = "feedback-text is-success";
      } else {
        btn.classList.add("is-wrong");
        blankFirst.textContent = chosen;
        blankFirst.classList.add("filled-wrong", "pop-in");
        blankSecond.textContent = "_____";

        feedback.innerHTML = demo.warningTemplate(chosen);
        feedback.className = "feedback-text is-warning";
      }
    });
  });
}

/* ================= HOME PAGE: DYNAMIC FEATURED LESSONS ================= */
function initHomeFeaturedLessons() {
  const featuredContainer = document.querySelector(".lessons-grid");
  if (!featuredContainer || typeof SITE_DATA === "undefined") return;

  // Har bir bo'limdan bittadan sara dars olib ko'rsatamiz
  const featuredItems = [
    SITE_DATA.grammar?.[1],     // A1 Present Simple
    SITE_DATA.vocabulary?.[1],  // A2 Transport & Travel
    SITE_DATA.grammar?.[3]      // B1 Present Perfect
  ].filter(Boolean);

  if (!featuredItems.length) return;

  featuredContainer.innerHTML = featuredItems
    .map(
      (item, index) => `
      <article class="lesson-card anim-fade-up ${index > 0 ? `anim-delay-${index}` : ""}">
        <div class="tags">
          <span class="tag tag-level">${item.level}</span>
          <span class="tag tag-stage">${item.stage}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <a href="${item.url}" class="lesson-link">Open lesson →</a>
      </article>
    `
    )
    .join("");
}