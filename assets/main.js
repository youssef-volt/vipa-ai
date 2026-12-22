/* ==========================================================================
   VIPA AI — download links
   --------------------------------------------------------------------------
   Flip a platform live by putting its real download URL in the line below.
   Nothing else to touch. Leave it as "" and the button stays visibly closed.
   ========================================================================== */

const BUILDS = {
  android: { url: "", file: "" },
  windows: { url: "", file: "" },
  macos:   { url: "", file: "" },
  linux:   { url: "", file: "" }
};

/* ------------------------------------------------------------------------ */

(function () {
  const grid = document.getElementById("dl-grid");
  if (!grid) return;

  Object.keys(BUILDS).forEach(function (platform) {
    const build = BUILDS[platform] || {};
    const card = grid.querySelector('[data-platform="' + platform + '"]');
    if (!card || !build.url) return;

    const old = card.querySelector(".btn-dl");
    if (!old) return;

    const link = document.createElement("a");
    link.className = "btn btn-dl";
    link.href = build.url;
    link.rel = "noopener";
    link.textContent = "التنزيل";
    if (build.file) {
      link.setAttribute("download", build.file);
      link.title = build.file;
    }

    old.replaceWith(link);
    card.classList.add("is-ready");

    const status = card.querySelector(".dl-status");
    if (status) status.textContent = "متاح";
  });
})();
