(function () {
  function buildNav() {
    const sections = Array.from(
      document.querySelectorAll(".reveal .slides > section"),
    );
    const list = document.getElementById("nav-list");
    list.innerHTML = "";

    sections.forEach(function (sec, i) {
      const eyebrowEl = sec.querySelector(".eyebrow");
      const h2El = sec.querySelector("h2");
      const h1El = sec.querySelector("h1");
      const isBreak = !eyebrowEl && !h2El;

      const item = document.createElement("div");
      item.className = "nav-item" + (isBreak ? " is-break" : "");
      item.dataset.idx = i;

      const num = document.createElement("div");
      num.className = "nav-num";
      num.textContent = i + 1;

      const label = document.createElement("div");
      label.className = "nav-label";

      if (eyebrowEl) {
        const ey = document.createElement("div");
        ey.className = "nav-eyebrow";
        ey.textContent = eyebrowEl.textContent.trim();
        label.appendChild(ey);
      }

      const title = document.createElement("div");
      title.className = "nav-title";
      title.textContent = (h2El || h1El)?.textContent.trim() || "—";
      label.appendChild(title);

      item.appendChild(num);
      item.appendChild(label);
      item.addEventListener("click", function () {
        Reveal.slide(i);
        navClose();
      });

      list.appendChild(item);
    });
  }

  function markActive() {
    const idx = Reveal.getState().indexh;
    document.querySelectorAll(".nav-item").forEach(function (el) {
      const active = parseInt(el.dataset.idx, 10) === idx;
      el.classList.toggle("active", active);
      if (active)
        el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  window.navToggle = function () {
    const ov = document.getElementById("nav-overlay");
    if (ov.classList.contains("open")) {
      navClose();
    } else {
      ov.classList.add("open");
      markActive();
    }
  };

  window.navClose = function () {
    document.getElementById("nav-overlay").classList.remove("open");
  };

  document.addEventListener("keydown", function (e) {
    if (
      (e.key === "g" || e.key === "G") &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey
    ) {
      navToggle();
    }
    if (e.key === "Escape") navClose();
  });

  window.navRebuild = function () {
    buildNav();
    markActive();
  };

  function init() {
    buildNav();
    Reveal.on("slidechanged", markActive);
  }

  if (window.Reveal) {
    Reveal.isReady() ? init() : Reveal.on("ready", init);
  }

  document.addEventListener("dl-lang-change", function () {
    if (typeof window.navRebuild === "function") window.navRebuild();
  });
})();
