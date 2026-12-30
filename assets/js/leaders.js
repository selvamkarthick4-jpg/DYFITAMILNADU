/* DYFI Tamil Nadu — renders the Team page from assets/js/leaders-data.js */
(function () {
  "use strict";
  var D = window.DYFI_DATA, $ = function (i) { return document.getElementById(i); };
  if (!D || !$("dgrid")) return;
  var P = "விவரம் விரைவில் புதுப்பிக்கப்படும்", PROFILE = "assets/images/profile.png", SUF = " மாவட்டம்";
  var SVG = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#e5e7eb"/><circle cx="50" cy="38" r="17" fill="#9ca3af"/><path d="M14 100c2-26 18-38 36-38s34 12 36 38z" fill="#9ca3af"/></svg>');
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function digits(v) { return String(v || "").replace(/[\s-]/g, "").replace(/^\+/, ""); }
  function ok(v) { return /^(91)?\d{10}$/.test(digits(v)); }
  function ten(v) { var d = digits(v); return d.length === 12 ? d.slice(2) : d; }
  function tel(v) { return "tel:+91" + ten(v); }
  function wa(v) { return "https://wa.me/91" + ten(v); }
  function img(src, alt) {
    var i = new Image(); i.alt = alt || ""; i.width = 80; i.height = 80; i.loading = "lazy"; i.decoding = "async";
    i.onerror = function () { i.onerror = function () { i.onerror = null; i.src = SVG; }; i.src = PROFILE; };
    i.src = src || SVG; return i;
  }
  function act(icon, label, href, cls) {
    var a = el("a", "pp-a " + cls); a.href = href; a.title = label; a.setAttribute("aria-label", label);
    if (cls === "wa") { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML = icon.indexOf("<svg")===0 ? icon : '<i class="' + icon + '" aria-hidden="true"></i>'; return a;
  }
  function person(r, big) {
    var w = el("div", "pp"), av = el("span", "pp-av" + (big ? " big" : "")), b = el("div", "pp-b");
    av.appendChild(img(r.photo, r.name || r.role));
    b.appendChild(el("div", "pp-n" + (r.name ? "" : " pend"), r.name || P)); b.appendChild(el("div", "pp-r", r.role));
    if (ok(r.phone)) {
      var c = el("div", "pp-c"), n = el("a", "pp-t", r.phone); n.href = tel(r.phone);
      c.appendChild(n); c.appendChild(act("fa-solid fa-phone", "அழைக்க " + r.phone, tel(r.phone), "call")); c.appendChild(act('<svg class="dyfi-social-icon dyfi-social-whatsapp" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="#25D366" d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8zm5.2 13.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>', "WhatsApp " + r.phone, wa(r.phone), "wa")); b.appendChild(c);
    }
    w.appendChild(av); w.appendChild(b); return w;
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" }) : null;
  if (io) document.documentElement.classList.add("js-rv");
  function reveal(n, i) { n.classList.add("rv"); n.style.setProperty("--d", (i % 4) * 70 + "ms"); if (io) io.observe(n); }
  function card(r, i) { var c = el("div", "pc"); c.appendChild(person(r, true)); reveal(c, i); return c; }
  var leadRows = D.stateLeadership.slice(0,18);
  while (leadRows.length < 18) leadRows.push({name:"",role:"விவரம் விரைவில் புதுப்பிக்கப்படும்",phone:"",photo:""});
  leadRows.forEach(function (r, i) {
    var c = card(r, i);
    var p = el("p", "pp-mini", r.name ? "மாநிலக் குழுவின் பொறுப்பில் செயல்படுபவர்." : "பெயர், பொறுப்பு மற்றும் புகைப்படம் வழங்கப்படவில்லை.");
    c.querySelector(".pp-b").appendChild(p);
    $("stLead").appendChild(c);
  });
  var leadTrack = $("stLead"), prev = $("dyfiLeadPrev"), next = $("dyfiLeadNext");
  function moveLead(dir){ if(leadTrack) leadTrack.scrollBy({left:dir*Math.max(leadTrack.clientWidth*.78,240),behavior:"smooth"}); }
  if(prev) prev.addEventListener("click",function(){moveLead(-1);});
  if(next) next.addEventListener("click",function(){moveLead(1);});
  D.stateExecutive.forEach(function (r, i) { $("stExec").appendChild(card(r, i)); });
  var filled = 0, pend = 0, named = D.stateLeadership.concat(D.stateExecutive).filter(function (r) { return r.name; }).length;
  var g = $("dgrid"), q = $("dq");
  var cards = D.districts.map(function (d, n) {
    var a = el("article", "dcx"), h = el("h3");
    h.appendChild(el("span", "", d.name + SUF)); h.appendChild(el("small", "", ("0" + (n + 1)).slice(-2)));
    [d.president, d.secretary].forEach(function (p) { if (p.name) filled++; else pend++; });
    a.appendChild(h);
    a.appendChild(person({ name: d.president.name, role: "மாவட்ட " + (d.president.role || "தலைவர்"), phone: d.president.phone, photo: d.president.photo }, false));
    a.appendChild(person({ name: d.secretary.name, role: "மாவட்ட " + (d.secretary.role || "செயலாளர்"), phone: d.secretary.phone, photo: d.secretary.photo }, false));
    a._k = (d.name + SUF + " " + d.president.name + " " + d.secretary.name).toLowerCase(); reveal(a, n); g.appendChild(a); return a;
  });
  $("cDist").textContent = cards.length; $("cAvail").textContent = named + filled; $("cPend").textContent = pend;
  function find() { var s = q.value.trim().toLowerCase(), n = 0; cards.forEach(function (c) { var m = !s || c._k.indexOf(s) > -1; c.hidden = !m; if (m) { n++; c.classList.add("in"); } }); $("dcount").textContent = n ? n + " / " + cards.length + " மாவட்டங்கள் காட்டப்படுகின்றன" : "பொருந்தும் மாவட்டம் அல்லது பெயர் இல்லை."; }
  q.addEventListener("input", find); find();
})();
