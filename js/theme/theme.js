/* ================= THEME (light / dark) ================= */
(function () {
  const STORAGE_KEY = "stepwise_theme";
  const root = document.documentElement;

  function getSavedTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function getInitialTheme() {
    const saved = getSavedTheme();
    if (saved === "dark" || saved === "light") return saved;
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    const isDark = theme === "dark";
    btn.textContent = isDark ? "☀️" : "🌙";
    btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }

  // 1) Darhol (sahifa chizilishidan oldin): chaqnashsiz
  applyTheme(getInitialTheme());

  // 2) Tugma DOM tayyor bo'lgandan keyin ulanadi
  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;

    applyTheme(root.getAttribute("data-theme"));

    btn.addEventListener("click", (e) => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (err) { }
    });
  });

  // 3) Foydalanuvchi o'zi tanlamagan bo'lsa, qurilma sozlamasini kuzatib boradi
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onSystemChange = (e) => {
    if (!getSavedTheme()) applyTheme(e.matches ? "dark" : "light");
  };
  if (mq.addEventListener) mq.addEventListener("change", onSystemChange);
  else if (mq.addListener) mq.addListener(onSystemChange);
})();