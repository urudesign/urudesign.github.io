/* URU DESIGN | 우르 — minimal interactions */
(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var isMenuOpen = false;

  /* Header state on scroll */
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  function setMenu(open) {
    if (!nav || !toggle || !header) return;
    isMenuOpen = open;
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("no-scroll", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!isMenuOpen);
    });
  }

  if (nav) {
    nav.addEventListener("click", function (e) {
      var link = e.target.closest ? e.target.closest("a") : null;
      if (link && isMenuOpen) setMenu(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isMenuOpen) {
      setMenu(false);
      if (toggle) toggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 940 && isMenuOpen) setMenu(false);
  });

  /* Reveal on scroll */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!("IntersectionObserver" in window) || reduceMotion) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealEls.forEach(function (el, i) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------
     Site archive — 업종 필터 + 라이트박스
     구조: index.html 의 #site-archive (li.arc-cell[data-archive])
     ------------------------------------------------------------------ */
  var arcCells = Array.prototype.slice.call(document.querySelectorAll("[data-archive]"));
  var arcTabs = Array.prototype.slice.call(document.querySelectorAll(".arc-tab"));

  function updateArcCounts() {
    var counts = { all: arcCells.length };
    arcCells.forEach(function (cell) {
      var key = cell.getAttribute("data-cat") || "";
      counts[key] = (counts[key] || 0) + 1;
    });
    arcTabs.forEach(function (tab) {
      var key = tab.getAttribute("data-filter");
      var num = tab.querySelector(".arc-tab-n");
      var n = counts[key] || 0;
      if (num) num.textContent = String(n);
      tab.hidden = n === 0;
    });
  }

  function applyArcFilter(cat) {
    arcCells.forEach(function (cell) {
      var show = cat === "all" || cell.getAttribute("data-cat") === cat;
      cell.hidden = !show;
      if (show) cell.classList.add("is-visible");
    });
  }

  arcTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var cat = tab.getAttribute("data-filter");
      arcTabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-pressed", on ? "true" : "false");
      });
      applyArcFilter(cat);
    });
  });
  updateArcCounts();

  var lb = document.getElementById("archive-lightbox");
  if (lb && arcCells.length) {
    var lbImg = document.getElementById("lb-img");
    var lbCat = document.getElementById("lb-cat");
    var lbTitle = document.getElementById("lb-title");
    var lbIndex = document.getElementById("lb-index");
    var lbPrev = lb.querySelector(".lb-prev");
    var lbNext = lb.querySelector(".lb-next");
    var lbClose = lb.querySelector(".lb-close");
    var lbPhotos = [];
    var lbPos = 0;
    var lbLastFocus = null;
    var lbPlaceholder = lbImg.getAttribute("src") || "";

    var collectPhotos = function (cell) {
      var list = [];
      var main = cell.querySelector(".arc-media img");
      if (main) list.push({ src: main.getAttribute("src"), alt: main.getAttribute("alt") || "" });
      var tpl = cell.querySelector("template.arc-more");
      var more = tpl && tpl.content ? tpl.content.querySelectorAll("img") : [];
      Array.prototype.forEach.call(more, function (img) {
        list.push({ src: img.getAttribute("src"), alt: img.getAttribute("alt") || "" });
      });
      return list;
    };

    var showPhoto = function (i) {
      if (!lbPhotos.length) return;
      lbPos = ((i % lbPhotos.length) + lbPhotos.length) % lbPhotos.length;
      var p = lbPhotos[lbPos];
      lbImg.setAttribute("src", p.src);
      lbImg.setAttribute("alt", p.alt);
      lbIndex.textContent = (lbPos + 1) + " / " + lbPhotos.length;
      var single = lbPhotos.length < 2;
      lbPrev.hidden = single;
      lbNext.hidden = single;
    };

    var openLightbox = function (cell) {
      lbPhotos = collectPhotos(cell);
      if (!lbPhotos.length) return;
      lbCat.textContent = cell.getAttribute("data-cat-label") || "";
      lbTitle.textContent = cell.getAttribute("data-title") || "";
      lbLastFocus = document.activeElement;
      lb.hidden = false;
      document.body.classList.add("no-scroll");
      showPhoto(0);
      if (lbClose) lbClose.focus();
    };

    var closeLightbox = function () {
      if (lb.hidden) return;
      lb.hidden = true;
      if (lbPlaceholder) lbImg.setAttribute("src", lbPlaceholder);
      else lbImg.removeAttribute("src");
      document.body.classList.remove("no-scroll");
      if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus();
    };

    arcCells.forEach(function (cell) {
      var btn = cell.querySelector(".arc-card");
      if (!btn) return;
      btn.addEventListener("click", function () { openLightbox(cell); });
    });

    Array.prototype.forEach.call(lb.querySelectorAll("[data-lb-close]"), function (el) {
      el.addEventListener("click", closeLightbox);
    });

    /* 사진 바깥의 빈 공간(패널·스테이지)을 눌러도 닫힌다 */
    var lbPanel = lb.querySelector(".lb-panel");
    var lbStage = lb.querySelector(".lb-stage");
    if (lbPanel) {
      lbPanel.addEventListener("click", function (e) {
        if (e.target === lbPanel || e.target === lbStage) closeLightbox();
      });
    }
    if (lbPrev) lbPrev.addEventListener("click", function () { showPhoto(lbPos - 1); });
    if (lbNext) lbNext.addEventListener("click", function () { showPhoto(lbPos + 1); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") { closeLightbox(); return; }
      if (e.key === "ArrowLeft") { showPhoto(lbPos - 1); return; }
      if (e.key === "ArrowRight") { showPhoto(lbPos + 1); return; }
      if (e.key === "Tab") {
        var focusable = Array.prototype.filter.call(
          lb.querySelectorAll("button"),
          function (b) { return !b.hidden; }
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* 터치 스와이프 (좌우로 넘기기) */
    var touchX = null;
    var touchY = null;
    lb.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var t = e.changedTouches[0];
      var dx = t.clientX - touchX;
      var dy = t.clientY - touchY;
      touchX = null;
      touchY = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) && lbPhotos.length > 1) {
        showPhoto(lbPos + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  /* Footer year */
  var yearEls = document.querySelectorAll("[data-year]");
  var year = new Date().getFullYear();
  yearEls.forEach(function (el) { el.textContent = String(year); });
})();
