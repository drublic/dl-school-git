const kiosk = new URLSearchParams(window.location.search).has("kiosk");

// DL School header on every slide (skip if already present in markup)
(function injectDlHeaders() {
  const headerHtml =
    '<div class="dl-header">' +
    '<img src="images/dl-school-logo-icon.svg" alt="DL">' +
    '<div class="dl-header-text">' +
    '<span class="dl-top">DIGITALE LEUTE</span>' +
    '<span class="dl-bottom">SCHOOL</span>' +
    "</div>" +
    "</div>";

  const tagLabels = { repeat: "Repeat", bonus: "Bonus" };

  function ensureSlideTag(sec, header) {
    const tag = (sec.getAttribute("data-slide-tag") || "").toLowerCase();
    if (!tag || !tagLabels[tag] || header.querySelector(".slide-tag"))
      return;
    const el = document.createElement("span");
    el.className = "slide-tag slide-tag-" + tag;
    el.textContent = tagLabels[tag];
    header.appendChild(el);
  }

  document
    .querySelectorAll(".reveal .slides > section")
    .forEach(function (sec) {
      const inner = sec.querySelector(":scope > .slide-inner");
      if (!inner) return;

      let header = inner.querySelector(":scope > .dl-header");
      if (!header) {
        inner.insertAdjacentHTML("afterbegin", headerHtml);
        header = inner.querySelector(":scope > .dl-header");
        const bg = (
          sec.getAttribute("data-background-color") || ""
        ).toLowerCase();
        if (bg === "#151616" || bg === "#000" || bg === "#000000") {
          header.classList.add("dl-header-dark");
        }
      }

      ensureSlideTag(sec, header);

      // Title slide: drop the old large standalone logo to avoid double branding
      const legacyLogo = inner.querySelector(
        'img[src="images/dl-school-logo.svg"]',
      );
      if (legacyLogo && legacyLogo.closest(".col-60, .col-40")) {
        // keep white-box logo on dark outro card; only remove title-area logos that sit as brand mark
        if (!legacyLogo.closest('[style*="rgba(255,255,255"]')) {
          legacyLogo.remove();
        }
      }
    });
})();

Reveal.initialize({
  hash: true,
  loop: !kiosk,
  transition: "slide",
  backgroundTransition: "fade",
  slideNumber: kiosk ? false : "c/t",
  showSlideNumber: "all",
  controls: !kiosk,
  controlsLayout: "bottom-right",
  controlsTutorial: false,
  controlsBackArrows: "visible",
  progress: !kiosk,
  keyboard: !kiosk,
  touch: !kiosk,
  center: false,
  width: 1280,
  height: 720,
  margin: 0.05,
  // Speaker view (press S): clock, elapsed timer, current + next slide
  // totalTime = 3h pacing guide in the speaker window
  totalTime: 3 * 60 * 60,
  plugins: [RevealNotes],
});

if (kiosk)
  document.head.insertAdjacentHTML(
    "beforeend",
    "<style>#nav-btn,#nav-overlay,#deck-chrome-meta{display:none!important}</style>",
  );
