(function () {
  "use strict";

  var T = window.SA_T || function (x) { return x; };

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  document.documentElement.classList.add("js");

  /* ---- NAV HEIGHT ---- */
  var navEl = $("#nav");
  function setNavH() { document.documentElement.style.setProperty("--navh", navEl.offsetHeight + "px"); }
  setNavH();
  window.addEventListener("resize", setNavH);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setNavH);
  if ("ResizeObserver" in window) new ResizeObserver(setNavH).observe(navEl);

  /* ---- NAV STUCK ---- */
  window.addEventListener("scroll", function () {
    navEl.classList.toggle("stuck", window.scrollY > 30);
  }, { passive: true });

  /* ---- MOBILE MENU ---- */
  var burger = $("#burger"), mobMenu = $("#mobMenu");
  window.closeMob = function () {
    mobMenu.classList.remove("open");
    burger.textContent = T("Menu");
    burger.setAttribute("aria-expanded", "false");
  };
  burger.addEventListener("click", function () {
    var open = mobMenu.classList.toggle("open");
    burger.textContent = open ? T("Close") : T("Menu");
    burger.setAttribute("aria-expanded", String(open));
  });

  /* ---- HERO PHOTO LOAD ANIMATION ---- */
  function activateHero(id) {
    var hero = $("#" + id);
    if (!hero) return;
    var img = hero.querySelector(".hero-cover__img");
    if (img && img.complete) {
      hero.classList.add("loaded");
    } else if (img) {
      img.addEventListener("load", function () { hero.classList.add("loaded"); });
    }
  }
  activateHero("svcHero");
  activateHero("aboutHero");

  /* ---- PAGE ROUTING (fade) ---- */
  var pages = {
    sessions: document.getElementById("sessions-page"),
    about:    document.getElementById("about-page"),
    coaching: document.getElementById("coaching-page"),
    gallery:  document.getElementById("gallery-page"),
    faq:      document.getElementById("faq-page"),
    testimonials: document.getElementById("testimonials-page"),
    news:     document.getElementById("news-page")
  };
  var busy = false;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.showPage = function (name) {
    if (busy || !pages[name]) return;
    var curEl = null;
    Object.keys(pages).forEach(function (k) {
      if (pages[k] && pages[k].style.display !== "none") curEl = pages[k];
    });
    if (curEl && pages[name] && curEl === pages[name]) return;

    busy = true;
    function swap() {
      Object.keys(pages).forEach(function (k) {
        if (pages[k]) pages[k].style.display = k === name ? "block" : "none";
      });
      $$("[data-page]").forEach(function (a) {
        a.classList.toggle("active", a.dataset.page === name);
      });
      window.scrollTo(0, 0);
      window.dispatchEvent(new Event("scroll"));
      if (pages[name]) pages[name].classList.remove("fading");
      if (name === "about") activateHero("aboutHero");
      if (name === "sessions") activateHero("svcHero");
      try { history.replaceState(null, "", "#" + name); } catch (e) {}
      initReveal(pages[name]);
      busy = false;
    }
    if (curEl && !reduceMotion) {
      curEl.classList.add("fading");
      setTimeout(swap, 270);
    } else {
      swap();
    }
  };

  /* ---- SCROLL REVEAL ---- */
  var revIO = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, delay = parseFloat(el.dataset.delay || 0);
      if (delay) el.style.transitionDelay = delay + "s";
      el.classList.add("in");
      revIO.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.07 }) : null;

  function initReveal(scope) {
    var targets = $$(".r", scope || document);
    if (reduceMotion || !revIO) { targets.forEach(function (el) { el.classList.add("in"); }); return; }
    targets.forEach(function (el) { if (!el.classList.contains("in")) revIO.observe(el); });
  }
  initReveal(document);

  /* ---- IN-PAGE JUMP (booking contents) ---- */
  window.jumpTo = function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.scrollY - navEl.offsetHeight - 8;
    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
  };

  /* ── LIGHTBOX ──────────────────────────────────────────────────────────── */
  var lbImages = [], lbIdx = 0;

  function buildLightboxList() {
    lbImages = $$('.gallery-item[data-src]').map(function (el) {
      return el.dataset.src;
    });
  }

  document.addEventListener('click', function (e) {
    var item = e.target.closest('.gallery-item[data-src]');
    if (!item) return;
    buildLightboxList();
    lbIdx = lbImages.indexOf(item.dataset.src);
    if (lbIdx === -1) lbIdx = 0;
    openLb();
  });

  function openLb() {
    var lb = document.getElementById('lightbox');
    var img = document.getElementById('lbImg');
    img.src = lbImages[lbIdx];
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  window.closeLightbox = function () {
    document.getElementById('lightbox').classList.remove('is-open');
    document.body.style.overflow = '';
  };
  window.lbNav = function (dir) {
    lbIdx = (lbIdx + dir + lbImages.length) % lbImages.length;
    document.getElementById('lbImg').src = lbImages[lbIdx];
  };
  document.addEventListener('keydown', function (e) {
    var lb = document.getElementById('lightbox');
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(1);
  });
  document.getElementById('lightbox').addEventListener('click', function (e) {
    if (e.target === this) closeLightbox();
  });

  /* ── CUSTOM CURSOR - S brand mark ──────────────────────────────────────────
     Uses the actual logo glyph as the cursor.
     Default = 46×64px S    |    Hover = 57×80px S (slightly larger)
  ─────────────────────────────────────────────────────────────────────────── */
  (function () {
    var ok = window.matchMedia("(pointer:fine)").matches &&
             !window.matchMedia("(prefers-reduced-motion:reduce)").matches &&
             !("ontouchstart" in window);
    if (!ok) return;
    if (typeof CURSOR_S_DEFAULT === "undefined") return;

    var root = document.documentElement;
    root.style.setProperty("--cur-default", CURSOR_S_DEFAULT);
    root.style.setProperty("--cur-hover",   CURSOR_S_HOVER);
    root.classList.add("cx-loaded");
  })();

  /* ---- HASH ROUTING ON LOAD (About is the default page) ---- */
  (function () {
    var hash = window.location.hash.replace("#", "");
    /* Links to the old Services, In-Person and Online pages now open the matching part of Sessions */
    var moved = { services: "", booking: "ss-inperson", online: "ss-online" };
    if (moved[hash] !== undefined) {
      showPage("sessions");
      if (moved[hash]) setTimeout(function () { jumpTo(moved[hash]); }, 400);
      return;
    }
    showPage(pages[hash] ? hash : "about");
  })();


})();