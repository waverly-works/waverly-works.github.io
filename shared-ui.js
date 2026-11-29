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
    function init() {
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