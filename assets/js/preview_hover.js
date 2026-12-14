// Hover-to-play thumbnails (`.preview-swap`): publications (see _layouts/bib.liquid) and the post cards
// on the blog page (see _includes/anim_thumb.liquid).
//
// Each entry shows the still frame of its thumbnail. While the pointer is over the entry (the whole
// card, not just the image) or keyboard focus is inside it, the animated SVG is loaded into the
// <iframe> and faded in over the still frame once it has loaded. When the pointer leaves, the
// iframe fades out and is unloaded, so the animation stops and starts from the beginning next time.
// Works for entries added later too (the lazily rendered "all" list on the start page), because the
// listeners sit on the document. On touch screens, tapping an entry plays it. Readers who prefer
// reduced motion keep the still frame.
(function () {
  "use strict";

  var ENTRY = ".publications ol.bibliography li, .blog-index .post-card, .blog-index .featured-card";
  var FADE_MS = 250;

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  function play(entry) {
    var swap = entry.querySelector(".preview-swap");
    var frame = swap && swap.querySelector(".preview-swap__anim");
    if (!frame || (reduceMotion && reduceMotion.matches)) return;
    clearTimeout(frame._unloadTimer);
    swap.classList.add("is-wanted");
    if (frame.getAttribute("src") === frame.dataset.src) {
      if (frame._loaded) swap.classList.add("is-playing");
      return;
    }
    frame._loaded = false;
    frame.onload = function () {
      if (frame.getAttribute("src") !== frame.dataset.src) return;
      frame._loaded = true;
      if (swap.classList.contains("is-wanted")) swap.classList.add("is-playing");
    };
    frame.setAttribute("src", frame.dataset.src);
  }

  function stop(entry) {
    var swap = entry.querySelector(".preview-swap");
    var frame = swap && swap.querySelector(".preview-swap__anim");
    if (!frame) return;
    swap.classList.remove("is-wanted", "is-playing");
    clearTimeout(frame._unloadTimer);
    frame._unloadTimer = setTimeout(function () {
      frame._loaded = false;
      frame.setAttribute("src", "about:blank");
    }, FADE_MS);
  }

  var hovered = null;

  function setHovered(entry) {
    if (entry === hovered) return;
    if (hovered && !hovered.contains(document.activeElement)) stop(hovered);
    hovered = entry;
    if (entry) play(entry);
  }

  document.addEventListener("mouseover", function (e) {
    setHovered(e.target.closest ? e.target.closest(ENTRY) : null);
  });
  document.documentElement.addEventListener("mouseleave", function () {
    setHovered(null);
  });

  document.addEventListener("focusin", function (e) {
    var entry = e.target.closest ? e.target.closest(ENTRY) : null;
    if (entry) play(entry);
  });
  document.addEventListener("focusout", function (e) {
    var entry = e.target.closest ? e.target.closest(ENTRY) : null;
    if (entry && entry !== hovered && !entry.contains(e.relatedTarget)) stop(entry);
  });
})();
