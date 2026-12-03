/*--------------------section-1-start----------------------*/
const topicsGrid = document.getElementById('topicsGrid');
const levelTabs = document.getElementById('levelTabs');
const wordModal = document.getElementById('wordModal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const wordsList = document.getElementById('wordsList');
const closeModal = document.getElementById('closeModal');
const toggleBlurBtn = document.getElementById('toggleBlurBtn');
const searchInput = document.getElementById('topicSearch');
const clearSearchBtn = document.getElementById('clearSearch');
const searchInfo = document.getElementById('searchInfo');

/* ===== Daraja: URL'dan olinadi (vocabulary.html?level=A1) ===== */
function levelFromUrl() {
  const lv = (new URLSearchParams(location.search).get('level') || '').toUpperCase();
  const exists = vocabularyData.some(t => String(t.level).toUpperCase() === lv);
  if (!exists) return 'ALL';
  // data.js dagi aynan shu yozilishdagi qiymatni qaytaramiz (masalan "A1")
  return vocabularyData.find(t => String(t.level).toUpperCase() === lv).level;
}

// Tanlangan darajani manzil satriga yozadi (sahifa yangilansa ham saqlanadi)
function syncUrl() {
  try {
    const u = new URL(location.href);
    if (currentLevel === 'ALL') u.searchParams.delete('level');
    else u.searchParams.set('level', currentLevel);
    history.replaceState(null, '', u);
  } catch (e) { }
}

let currentLevel = levelFromUrl();
let cachedVoices = [];

function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  cachedVoices = window.speechSynthesis.getVoices();
}

if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function getBritishVoice() {
  if (!cachedVoices.length && 'speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
  }

  const gbVoices = cachedVoices.filter((v) =>
    v.lang.toLowerCase().replace('_', '-').startsWith('en-gb')
  );

  if (gbVoices.length > 0) {
    const priorityList = [
      /daniel.*enhanced/i,
      /daniel/i,
      /oliver.*enhanced/i,
      /oliver/i,
      /google uk english male/i,
      /arthur/i,
      /serena/i
    ];

    for (const pattern of priorityList) {
      const match = gbVoices.find((v) => pattern.test(v.name));
      if (match) return match;
    }

    return gbVoices[0];
  }

  return null;
}

/* ===== Daraja tugmalari (All + har bir daraja, ichida mavzular soni) ===== */
function renderLevelTabs() {
  const levels = [...new Set(vocabularyData.map(t => t.level))].sort();
  const tabs = [{ id: 'ALL', label: 'All', count: vocabularyData.length }]
    .concat(levels.map(l => ({
      id: l,
      label: l,
      count: vocabularyData.filter(t => t.level === l).length
    })));

  levelTabs.innerHTML = tabs.map(t =>
    `<button class="level-btn${t.id === currentLevel ? ' active' : ''}" data-level="${t.id}">${t.label} <span class="level-count">${t.count}</span></button>`
  ).join('');
}

/* ===== Qidiruv ===== */
// Katta-kichik harf va o'zbekcha apostrof variantlarini (o', oʻ, o‘, o’) bir xil qiladi
function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[ʻʼ‘’`´′]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

// "1) The family" dagi tartib raqamini olib tashlaydi
function stripNumber(text) {
  return text.replace(/^\d+\)\s*/, '');
}

const SEPARATORS = /[\s,.;:!?()\/|\-"“”]+/;

function tokenize(text) {
  return normalize(text).split(SEPARATORS).filter(Boolean);
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/* ----- Fuzzy (xatoga chidamli) qidiruv ----- */

// Ikki so'z orasidagi farq (nechta harf almashtirish/qo'shish/o'chirish kerak)
function levenshtein(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      if (curr[j] < rowMin) rowMin = curr[j];
    }
    if (rowMin > max) return max + 1; // erta to'xtatish (tezlik uchun)
    prev = curr;
  }
  return prev[b.length];
}

// Qisqa so'zlarda xatoga yo'l qo'yilmaydi, uzunroqlarda 1-2 ta xato mumkin
function maxTypos(len) {
  return len <= 3 ? 0 : len <= 6 ? 1 : 2;
}

function fuzzyMatchToken(term, token) {
  const max = maxTypos(term.length);
  if (max === 0) return false;
  if (levenshtein(term, token, max) <= max) return true;
  // Foydalanuvchi so'zni hali oxirigacha yozmagan bo'lishi mumkin: tokenning boshi bilan solishtiramiz
  if (token.length > term.length) {
    return levenshtein(term, token.slice(0, term.length), max) <= max;
  }
  return false;
}

function termMatches(term, text, tokens, fuzzy) {
  if (text.includes(term)) return true;
  return fuzzy && tokens.some(tok => fuzzyMatchToken(term, tok));
}

/* ----- Ajratib ko'rsatish (highlight) ----- */

// Matnda qaysi bo'laklar qidiruvga mos kelganini aniqlaydi
function matchedParts(text, terms, fuzzy) {
  const parts = new Set();
  const norm = normalize(text);
  const tokens = fuzzy ? tokenize(text) : [];

  terms.forEach(t => {
    if (norm.includes(t)) {
      parts.add(t);
    } else if (fuzzy) {
      tokens.forEach(tok => { if (fuzzyMatchToken(t, tok)) parts.add(tok); });
    }
  });
  return [...parts];
}

// Matnni xavfsiz (HTML escape qilingan) holda qaytaradi, mos qismlar <mark> ichida
function highlight(text, terms = [], fuzzy = false) {
  const parts = terms.length ? matchedParts(text, terms, fuzzy) : [];
  if (!parts.length) return escapeHtml(text);

  const pattern = parts
    .sort((a, b) => b.length - a.length)
    .map(p => escapeRegExp(p).replace(/'/g, "['ʻʼ‘’`´′]"))
    .join('|');

  return text
    .split(new RegExp(`(${pattern})`, 'gi'))
    .map((chunk, i) => (i % 2 ? `<mark>${escapeHtml(chunk)}</mark>` : escapeHtml(chunk)))
    .join('');
}

/* ----- Mavzularni qidirish ----- */

// Qidiruv ma'lumotlari bir marta oldindan tayyorlanadi (tezroq ishlaydi)
const searchIndex = vocabularyData.map(topic => {
  const titleSrc = stripNumber(topic.title) + ' ' + stripNumber(topic.uzTitle);
  const wordsSrc = topic.words.map(w => w.en + ' ' + w.uz).join(' | ');
  return {
    topic,
    titleText: normalize(titleSrc),
    titleTokens: [...new Set(tokenize(titleSrc))],
    wordsText: normalize(wordsSrc),
    wordsTokens: [...new Set(tokenize(wordsSrc))]
  };
});

function findTopics(level, query) {
  const q = normalize(query);

  // Qidiruv bo'sh bo'lsa, tanlangan daraja (yoki All bo'lsa hamma) mavzulari ko'rsatiladi
  if (!q) {
    return {
      results: vocabularyData
        .filter(t => level === 'ALL' || t.level === level)
        .map(topic => ({ topic, inTitle: true })),
      terms: [],
      fuzzy: false
    };
  }

  // Bir nechta so'z yozilsa, hammasi mavzuda uchrashi kerak (family oila)
  const terms = q.split(' ');

  const run = (fuzzy) =>
    searchIndex
      .map(entry => {
        let score = 0;
        let inTitle = true;

        for (const t of terms) {
          if (termMatches(t, entry.titleText, entry.titleTokens, fuzzy)) {
            score += 3;          // mavzu nomida topildi
            continue;
          }
          inTitle = false;
          if (termMatches(t, entry.wordsText, entry.wordsTokens, fuzzy)) {
            score += 1;          // mavzu ichidagi so'zlarda topildi
            continue;
          }
          return null;
        }
        return { topic: entry.topic, inTitle, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score);

  // Avval aniq qidiruv, natija bo'lmasa xatoga chidamli qidiruv
  let results = run(false);
  let fuzzy = false;
  if (results.length === 0) {
    results = run(true);
    fuzzy = results.length > 0;
  }

  return { results, terms, fuzzy };
}

// Mavzu ichida qidiruvga mos kelgan so'zlar indekslari
function getMatchedWordIndexes(topic, terms, fuzzy) {
  const found = [];
  topic.words.forEach((w, i) => {
    const src = w.en + ' ' + w.uz;
    const text = normalize(src);
    const tokens = fuzzy ? tokenize(src) : [];
    if (terms.some(t => termMatches(t, text, tokens, fuzzy))) found.push(i);
  });
  return found;
}

function renderTopics(level, query = '') {
  const q = query.trim();
  const isSearching = q.length > 0;
  const { results, terms, fuzzy } = findTopics(level, query);

  topicsGrid.innerHTML = '';
  clearSearchBtn.hidden = !isSearching;
  searchInfo.hidden = false;

  if (!isSearching) {
    searchInfo.textContent = `${results.length} ta mavzu`;
  } else if (results.length === 0) {
    searchInfo.textContent = '';
  } else if (fuzzy) {
    searchInfo.textContent = `“${q}” bo‘yicha aniq natija topilmadi. O‘xshash ${results.length} ta mavzu ko‘rsatilmoqda`;
  } else {
    searchInfo.textContent = `“${q}” bo‘yicha ${results.length} ta mavzu topildi`;
  }

  if (results.length === 0) {
    const msg = isSearching
      ? `“${escapeHtml(q)}” bo‘yicha mavzu topilmadi 😕 Boshqacha yozib ko‘ring.`
      : 'Bu daraja uchun tez orada mavzular qo‘shiladi.';
    topicsGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center;">${msg}</p>`;
    return;
  }

  results.forEach(({ topic }) => {
    // Kartada topilgan so'zlardan 3 tasini ko'rsatamiz
    let foundHtml = '';
    if (isSearching) {
      const idx = getMatchedWordIndexes(topic, terms, fuzzy);
      if (idx.length) {
        const items = idx.slice(0, 3).map(i => {
          const w = topic.words[i];
          return `<li><b>${highlight(w.en, terms, fuzzy)}</b> — ${highlight(w.uz, terms, fuzzy)}</li>`;
        });
        if (idx.length > 3) items.push(`<li>+${idx.length - 3} ta yana</li>`);
        foundHtml = `<ul class="topic-found">${items.join('')}</ul>`;
      }
    }

    const card = document.createElement('div');
    card.className = 'topic-card';
    card.innerHTML = `
      <div>
        ${(isSearching || level === 'ALL') ? `<span class="topic-level">${topic.level}</span>` : ''}
        <div class="topic-icon">${topic.icon}</div>
        <div class="topic-title">${highlight(topic.title, terms, fuzzy)}</div>
        <div class="topic-uz">${highlight(topic.uzTitle, terms, fuzzy)}</div>
        ${foundHtml}
      </div>
      <div class="topic-meta">
        <span>${topic.words.length} ta so‘z</span>
        <span>O‘rganish &rarr;</span>
      </div>
    `;
    card.addEventListener('click', () =>
      openTopicModal(topic, isSearching ? { terms, fuzzy } : null)
    );
    topicsGrid.appendChild(card);
  });
}

/* ===== Modal ===== */
function openTopicModal(topic, search = null) {
  const terms = search ? search.terms : [];
  const fuzzy = search ? search.fuzzy : false;
  const foundSet = new Set(search ? getMatchedWordIndexes(topic, terms, fuzzy) : []);

  modalTitle.textContent = `${topic.icon} ${topic.title} — ${topic.uzTitle}`;
  modalSubtitle.textContent = foundSet.size
    ? `${topic.level} Daraja • ${topic.words.length} ta so‘z • ${foundSet.size} ta mos so‘z topildi`
    : `${topic.level} Daraja • ${topic.words.length} ta so‘z`;

  wordsList.innerHTML = '';
  wordsList.classList.remove('hide-uz');
  toggleBlurBtn.classList.remove('active');

  topic.words.forEach((word, i) => {
    const row = document.createElement('div');
    row.className = 'word-item' + (foundSet.has(i) ? ' found' : '');
    row.innerHTML = `
      <div class="word-en-group">
        <button class="audio-btn" data-word="${escapeHtml(word.en)}" title="Tinglash">🔊</button>
        <span class="word-en">${highlight(word.en, terms, fuzzy)}</span>
      </div>
      <span class="word-uz">${highlight(word.uz, terms, fuzzy)}</span>
    `;
    wordsList.appendChild(row);
  });

  wordModal.classList.add('open');

  // Birinchi topilgan so'zga avtomatik o'tish
  if (foundSet.size) {
    requestAnimationFrame(() => {
      const first = wordsList.querySelector('.found');
      if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
    });
  }
}

function speakWord(text) {
  if (!('speechSynthesis' in window)) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const britishVoice = getBritishVoice();

  utterance.lang = 'en-GB';
  if (britishVoice) {
    utterance.voice = britishVoice;
  }

  utterance.rate = 0.85;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}

/* ===== Hodisalar (events) ===== */
levelTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.level-btn');
  if (!btn) return;
  levelTabs.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentLevel = btn.dataset.level;
  syncUrl();                       // tanlangan daraja URL'ga yoziladi
  searchInput.value = '';          // daraja almashganda qidiruv tozalanadi
  renderTopics(currentLevel);
});

// Qidiruv: yozish to'xtagach ishlaydi (debounce)
let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => renderTopics(currentLevel, searchInput.value), 150);
});

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') clearSearch();
});

clearSearchBtn.addEventListener('click', clearSearch);

function clearSearch() {
  searchInput.value = '';
  renderTopics(currentLevel);
  searchInput.focus();
}

toggleBlurBtn.addEventListener('click', () => {
  wordsList.classList.toggle('hide-uz');
  toggleBlurBtn.classList.toggle('active');
});

function closeWordModal() {
  wordModal.classList.remove('open');
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

closeModal.addEventListener('click', closeWordModal);
wordModal.addEventListener('click', (e) => {
  if (e.target === wordModal) closeWordModal();
});

// Escape modal ochiq bo'lganda uni yopadi
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && wordModal.classList.contains('open')) {
    closeWordModal();
  }
});

// 🔊 tugmasi (apostrofli so'zlarda ham ishlaydi)
wordsList.addEventListener('click', (e) => {
  const btn = e.target.closest('.audio-btn');
  if (btn) speakWord(btn.dataset.word);
});

renderLevelTabs();
renderTopics(currentLevel);
/*--------------------section-1-end----------------------*/
