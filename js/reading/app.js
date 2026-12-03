/* StepwiseEnglish — Reading logika (data.js dan keyin ulang) */
(function () {
  const root = document.getElementById("reading-app");
  const KEY = "stepwise.reading.v1";

  /* ---------- Saqlash (faqat "o'qildi" belgilari) ---------- */
  let store = { read: {} };
  try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { }
  if (!store.read || typeof store.read !== "object") store.read = {};
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify({ read: store.read })); } catch (e) { }
  };

  /* ---------- Daraja: URL'dan olinadi (reading.html?level=A1) ---------- */
  function levelFromUrl() {
    const lv = (new URLSearchParams(location.search).get("level") || "").toUpperCase();
    const found = READING_LEVELS.find((l) => String(l.id).toUpperCase() === lv);
    return found ? found.id : "ALL";
  }
  let level = levelFromUrl();

  function syncUrl() {
    try {
      const u = new URL(location.href);
      if (level === "ALL") u.searchParams.delete("level");
      else u.searchParams.set("level", level);
      history.replaceState(null, "", u);
    } catch (e) { }
  }

  /* ---------- Yordamchi funksiyalar ---------- */
  const byLevel = (lv) => READINGS.filter((r) => r.level === lv);
  const wordCount = (r) => r.text.join(" ").split(/\s+/).length;
  const plain = (s) => s.replace(/\[\[|\]\]/g, "");
  const hl = (s) => s.replace(/\[\[(.+?)\]\]/g, '<mark class="hl">$1</mark>');

  /* ---------- Ro'yxat ko'rinishi ---------- */
  let query = "";
  const filtered = () => READINGS.filter((r) =>
    (level === "ALL" || r.level === level) &&
    r.title.toLowerCase().includes(query.trim().toLowerCase()));

  function showList() {
    const doneAll = READINGS.filter((r) => store.read[r.id]).length;
    const pills = [{ id: "ALL", name: "All", n: READINGS.length }]
      .concat(READING_LEVELS.map((l) => ({ id: l.id, name: l.name, n: byLevel(l.id).length })));

    root.innerHTML = `
      <header class="rd-head">
        <h1>Reading</h1>
        <p>Darajani tanlang va matnni oching: o'qing, so'zlarni o'rganing, topshiriqlarni bajaring.</p>
      </header>
      <div class="rd-filters">
        <div class="rd-pills" role="tablist">
          ${pills.map((p) => `<button class="rd-pill" role="tab" aria-selected="${p.id === level}" data-level="${p.id}">${p.name}<em>${p.n}</em></button>`).join("")}
        </div>
        <input class="rd-search" id="q" type="search" placeholder="Mavzu qidirish | Search for a topic" value="${query}" aria-label="Sarlavha bo'yicha qidirish" autocomplete="off">
      </div>
      <p class="rd-summary">${READINGS.length} matn · ${doneAll} o'qilgan</p>
      <div class="rd-grid" id="grid"></div>`;

    root.querySelectorAll(".rd-pill").forEach((b) => {
      b.onclick = () => {
        level = b.dataset.level;
        syncUrl();
        showList();
      };
    });
    root.querySelector("#q").oninput = (e) => { query = e.target.value; drawGrid(); };
    drawGrid();
  }

  function drawGrid() {
    const list = filtered();
    const grid = root.querySelector("#grid");
    grid.innerHTML = list.length ? list.map((r) => `
      <article class="rd-card ${store.read[r.id] ? "is-read" : ""}" tabindex="0" data-id="${r.id}">
        <div class="rd-card-top"><span class="rd-level">${r.level}</span><span class="rd-badge">${store.read[r.id] ? "✓ O'qildi" : "O'qilmagan"}</span></div>
        <h3>${r.title}</h3>
        <p>${plain(r.text[0]).slice(0, 110)}…</p>
        <footer>${wordCount(r)} so'z</footer>
      </article>`).join("") : '<p class="rd-empty">Hech narsa topilmadi. Sarlavhani boshqacha yozib ko\'ring.</p>';

    grid.querySelectorAll(".rd-card").forEach((c) => {
      c.onclick = () => openReading(c.dataset.id);
      c.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openReading(c.dataset.id); }
      };
    });
  }

  /* ---------- Matn ko'rinishi ---------- */
  function openReading(id) {
    const r = READINGS.find((x) => x.id === id);
    const list = READINGS;
    const i = list.findIndex((x) => x.id === id);
    const prev = list[i - 1], next = list[i + 1];
    const isRead = !!store.read[id];

    root.innerHTML = `<div class="rd-reader">
      <div class="rd-top">
        <button class="rd-link" id="back">← Ro'yxatga qaytish</button>
        <span class="rd-count">${i + 1} / ${list.length}</span>
      </div>
      <article class="rd-paper">
        <span class="rd-level">${r.level}</span>
        <h2>${r.title}</h2>
        <div class="rd-text">${r.text.map((p) => `<p>${hl(p)}</p>`).join("")}</div>
        <button class="rd-btn rd-ghost" id="tr-btn" aria-expanded="false">Tarjimani ko'rsatish</button>
        <div class="rd-trans" id="tr" hidden>${r.translation.map((p) => `<p>${p}</p>`).join("")}</div>
      </article>

      <section class="rd-block">
        <h3>Yangi so'zlar</h3>
        <ul class="rd-vocab">${r.vocab.map(([w, uz]) => `<li><mark class="hl">${w}</mark><span>${uz}</span></li>`).join("")}</ul>
      </section>

      <section class="rd-block">
        <h3>Test</h3>
        ${r.mcq.map((q, n) => `
          <fieldset class="rd-q" data-n="${n}">
            <legend>${n + 1}. ${q.q}</legend>
            ${q.options.map((o, k) => `<label class="rd-opt"><input type="radio" name="q${n}" value="${k}"><span>${o}</span></label>`).join("")}
          </fieldset>`).join("")}
      </section>

      <section class="rd-block">
        <h3>Note completion</h3>
        <p class="rd-note-title">${r.notes.title}</p>
        <ul class="rd-notes">
          ${r.notes.items.map((t, n) => `<li>${t.replace(/\{\{(.+?)\}\}/g, `<input class="rd-gap" data-ans="$1" data-n="${n}" autocomplete="off" aria-label="Bo'sh joy">`)}</li>`).join("")}
        </ul>
        <div class="rd-actions">
          <button class="rd-btn" id="check">Javoblarni tekshirish</button>
          <span class="rd-score" id="score" aria-live="polite"></span>
        </div>
      </section>

      <nav class="rd-nav">
        <button class="rd-btn rd-ghost" id="prev" ${prev ? "" : "disabled"}>← Oldingi</button>
        <button class="rd-btn rd-read ${isRead ? "is-on" : ""}" id="read" aria-pressed="${isRead}">${isRead ? "✓ O'qildi" : "O'qildi deb belgilash"}</button>
        <button class="rd-btn rd-ghost" id="next" ${next ? "" : "disabled"}>Keyingi →</button>
      </nav></div>`;

    window.scrollTo({ top: 0 });
    const $ = (s) => root.querySelector(s);

    $("#back").onclick = showList;
    $("#prev").onclick = () => prev && openReading(prev.id);
    $("#next").onclick = () => next && openReading(next.id);

    $("#tr-btn").onclick = (e) => {
      const box = $("#tr"), show = box.hidden;
      box.hidden = !show;
      e.target.setAttribute("aria-expanded", show);
      e.target.textContent = show ? "Tarjimani yashirish" : "Tarjimani ko'rsatish";
    };

    $("#read").onclick = (e) => {
      store.read[id] = !store.read[id];
      save();
      e.target.classList.toggle("is-on", store.read[id]);
      e.target.setAttribute("aria-pressed", store.read[id]);
      e.target.textContent = store.read[id] ? "✓ O'qildi" : "O'qildi deb belgilash";
    };

    $("#check").onclick = () => {
      let ok = 0;
      const total = r.mcq.length + r.notes.items.length;

      r.mcq.forEach((q, n) => {
        const fs = root.querySelector(`.rd-q[data-n="${n}"]`);
        fs.querySelectorAll(".rd-opt").forEach((l, k) => {
          l.classList.remove("good", "bad");
          if (k === q.answer) l.classList.add("good");
          else if (l.querySelector("input").checked) l.classList.add("bad");
        });
        const picked = fs.querySelector("input:checked");
        if (picked && +picked.value === q.answer) ok++;
      });

      root.querySelectorAll(".rd-gap").forEach((g) => {
        const val = g.value.trim().toLowerCase();
        const good = g.dataset.ans.toLowerCase().split("|").includes(val);
        g.classList.toggle("good", good);
        g.classList.toggle("bad", !good);
        if (good) ok++;
      });

      $("#score").textContent = `Natija: ${ok} / ${total}`;
    };
  }

  showList();
})();
