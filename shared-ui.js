/* shared-ui.js — drives the amber fill on every .scene-slider__input.
   Load once per page, any time after the slider exists (end of body). */
   (function () {
    function bind(slider) {
      function update() {
        const min = parseFloat(slider.min) || 0;
        const max = parseFloat(slider.max) || 100;
        const pct = ((parseFloat(slider.value) - min) / (max - min)) * 100;
        slider.style.setProperty("--pct", pct + "%");
      }
      update();
      slider.addEventListener("input", update);
    }
    /* Contact dropdown: toggle `.active` on trigger + panel (same pattern
       as the about-page .leadership-header / .leadership-content). */
    function setupContactMenu() {
      const menu = document.querySelector(".contact-menu");
      if (!menu) return;
      const toggle = menu.querySelector(".contact-toggle");
      const panel = menu.querySelector(".contact-dropdown");
      if (!toggle || !panel) return;
  
      function setOpen(open) {
        toggle.classList.toggle("active", open);
        panel.classList.toggle("active", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
  
      toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        setOpen(!panel.classList.contains("active"));
      });
      document.addEventListener("click", (e) => {
        if (!menu.contains(e.target)) setOpen(false);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setOpen(false);
      });
      panel.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
    }
  
    function init() {
      setupContactMenu();
      document.querySelectorAll(".scene-slider__input").forEach(bind);
      // sliders created later by exploreday.js / aboutday.js
      new MutationObserver(() => {
        document.querySelectorAll(".scene-slider__input:not([data-bound])").forEach((s) => {
          s.dataset.bound = "1";
          bind(s);
        });
      }).observe(document.body, { childList: true, subtree: true });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
  })();