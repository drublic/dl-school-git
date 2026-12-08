/**
 * DL Git workshop — load slide content, then start Reveal + i18n + navigator.
 */
(function () {
  var MANIFEST_URL = "content/manifest.json";

  function showFatal(err) {
    var el = document.getElementById("deck-boot-status");
    if (!el) return;
    el.hidden = false;
    el.textContent =
      "Could not load slides. Serve this folder over HTTP (npm start) and refresh.\n" +
      String(err && err.message ? err.message : err);
  }

  function loadPart(path) {
    return fetch(path, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(path + " → " + r.status);
      return r.text();
    });
  }

  function loadSlides() {
    return fetch(MANIFEST_URL, { cache: "no-store" })
      .then(function (r) {
        if (!r.ok) throw new Error("manifest.json → " + r.status);
        return r.json();
      })
      .then(function (files) {
        if (!Array.isArray(files) || !files.length) {
          throw new Error("manifest.json is empty");
        }
        return Promise.all(
          files.map(function (f) {
            return loadPart("content/" + f);
          }),
        );
      })
      .then(function (parts) {
        var host = document.querySelector(".reveal .slides");
        if (!host) throw new Error(".reveal .slides missing");
        host.innerHTML = parts.join("\n");
      });
  }

  function runScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () {
        resolve();
      };
      s.onerror = function () {
        reject(new Error("Failed to load " + src));
      };
      document.body.appendChild(s);
    });
  }

  function boot() {
    var status = document.getElementById("deck-boot-status");
    loadSlides()
      .then(function () {
        if (status) status.hidden = true;
        // reveal-init expects Reveal global already present
        return runScript("js/reveal-init.js");
      })
      .then(function () {
        return runScript("i18n.js");
      })
      .then(function () {
        return runScript("js/navigator.js");
      })
      .catch(function (err) {
        console.error("[boot]", err);
        showFatal(err);
      });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
