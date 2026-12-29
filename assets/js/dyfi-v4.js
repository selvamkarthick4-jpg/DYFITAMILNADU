(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Hero slider (3 existing slogans): auto-rotate + arrows, pauses on hover/focus
  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var now = document.getElementById("slideNow");
  var bar = document.getElementById("slideProgress");
  if (slides.length > 1) {
    var idx = 0, timer = null;
    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) {
        s.hidden = k !== idx;
        s.classList.toggle("active", k === idx);
      });
      if (now) now.textContent = ("0" + (idx + 1)).slice(-2);
      if (bar) bar.style.width = ((idx + 1) / slides.length * 100) + "%";
    }
    function start() {
      if (reduced || timer) return;
      timer = setInterval(function () { show(idx + 1); }, 5000);
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    var prev = document.getElementById("slidePrev");
    var next = document.getElementById("slideNext");
    if (prev) prev.addEventListener("click", function () { stop(); show(idx - 1); start(); });
    if (next) next.addEventListener("click", function () { stop(); show(idx + 1); start(); });
    var hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("mouseenter", stop);
      hero.addEventListener("mouseleave", start);
      hero.addEventListener("focusin", stop);
      hero.addEventListener("focusout", start);
    }
    show(0); start();
  }

  // Scroll reveal (safe: content is visible by default in CSS; we only
  // hide-then-reveal once JS + IntersectionObserver are confirmed working,
  // and a timeout reveals everything no matter what).
  var revealEls = document.querySelectorAll(".reveal");
  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }
  if ("IntersectionObserver" in window && !reduced) {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // Fallback: nothing may stay invisible if IO misbehaves on a phone.
    setTimeout(revealAll, 2500);
  } else {
    revealAll();
  }

  // Animated counters (values already present in the page; no invented numbers)
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (reduced || isNaN(target)) { el.textContent = target; return; }
    var t0 = null, dur = 1200;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(animateCount);
  }

  // District search
  var search = document.getElementById("districtSearch");
  var list = document.getElementById("districtList");
  var note = document.getElementById("districtCount");
  if (search && list) {
    var items = Array.prototype.slice.call(list.children);
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (li) {
        var match = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.hidden = !match;
        if (match) shown++;
      });
      if (note) {
        note.textContent = q
          ? shown + " மாவட்ட அலகுகள் காணப்படுகின்றன"
          : "மொத்தம் 41 மாவட்ட அலகுகள்";
      }
    });
  }

  // Membership form: setup in progress, nothing is sent anywhere.
  var form = document.getElementById("joinForm");
  var notice = document.getElementById("joinNotice");
  if (form && notice) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      notice.hidden = false;
      notice.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    });
  }

  // Footer year
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
