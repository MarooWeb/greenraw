/* GreenRaw — shared UI: mobile menu, scroll reveal, contact form, footer year */
(function () {
  const WA_NUMBER = "201042869292";

  function setupMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navLinks");
    if (!toggle || !nav) return;
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  function setupReveal() {
    if (window.observeReveal) window.observeReveal(document);
  }

  function setupContact() {
    document.addEventListener("submit", (e) => {
      if (!e.target || e.target.id !== "contactForm") return;
      e.preventDefault();
      const form = e.target;
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();
      const err = document.getElementById("formError");
      if (!name || !message) {
        if (err) { err.textContent = window.i18n.t("contact.form.required"); err.style.display = "block"; }
        return;
      }
      if (err) err.style.display = "none";
      const isAr = window.i18n.lang === "ar";
      const lines = isAr
        ? [`مرحباً GreenRaw، معك ${name}`, phone ? `رقم التواصل: ${phone}` : "", subject ? `الموضوع: ${subject}` : "", "", message]
        : [`Hello GreenRaw, this is ${name}`, phone ? `Phone: ${phone}` : "", subject ? `Subject: ${subject}` : "", "", message];
      const text = lines.filter((l, i) => l !== "" || i === 3).join("\n");
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  function setupSplash() {
    const splash = document.getElementById("splash");
    if (!splash) return;
    const hide = () => splash.classList.add("hide");
    const start = performance.now();
    // Keep the logo on screen for at least ~0.7s, then fade out once the page has loaded.
    const hideSoon = () => setTimeout(hide, Math.max(0, 700 - (performance.now() - start)));
    if (document.readyState === "complete") hideSoon();
    else window.addEventListener("load", hideSoon);
    setTimeout(hide, 4000); // safety net so it never gets stuck
    window.addEventListener("pageshow", (e) => { if (e.persisted) hide(); });
    // Show it again when moving to another page of the site.
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto:|tel:)/.test(href)) return;
      if (a.origin !== location.origin) return;
      splash.classList.remove("hide");
    });
  }

  function setupHeaderShadow() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    let ticking = false;
    const update = () => { header.classList.toggle("scrolled", window.scrollY > 8); ticking = false; };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  function setupYear() {
    document.querySelectorAll("[data-year]").forEach(el => { el.textContent = new Date().getFullYear(); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    setupMenu();
    setupReveal();
    setupContact();
    setupSplash();
    setupYear();
    setupHeaderShadow();
  });
})();
