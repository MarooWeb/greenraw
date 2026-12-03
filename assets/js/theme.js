/* GreenRaw — dark / light mode */
(function () {
  const KEY = "greenraw-theme";
  function get() {
    try { return localStorage.getItem(KEY) || "light"; } catch (e) { return "light"; }
  }
  function apply(mode) {
    document.documentElement.setAttribute("data-theme", mode);
    const btn = document.getElementById("themeBtn");
    if (btn) {
      btn.textContent = mode === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }
    try { localStorage.setItem(KEY, mode); } catch (e) {}
  }
  // Apply as early as possible to avoid a flash of the wrong theme.
  apply(get());
  document.addEventListener("DOMContentLoaded", () => {
    apply(get());
    const btn = document.getElementById("themeBtn");
    if (btn) btn.addEventListener("click", () => {
      apply(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  });
})();
