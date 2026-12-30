/* DYFI Tamil Nadu — இளைஞர் முழக்கம்: ticker, featured stories, headlines, filterable feed, Read More dialog, sharing (data: assets/js/magazine-data.js) */
(function () {
  "use strict";
  var d = document, items = window.DYFI_MAGAZINE || [], $ = function (i) { return d.getElementById(i); };
  var lead = $("mgLead"), sub = $("mgSub"), hl = $("mgHL"), tk = $("mgTicker"), feed = $("mgFeed"), chips = $("mgChips"), dlg = $("mgDlg");
  if (!feed || !dlg) return;
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function el(t, c, x) { var e = d.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function by(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return null; }
  function pageUrl(it) { return location.href.split("#")[0] + "#" + it.id; }
  function dateOf(it) { return it.date || (it.demo ? "மாதிரி உள்ளடக்கம்" : ""); }
  function meta(it) {
    var m = el("div", "mg-meta"); m.appendChild(el("span", "mg-cat", it.cat || "")); var dt = dateOf(it);
    if (dt) { var s = el("span", "mg-dt" + (it.date ? "" : " is-demo"), dt); m.appendChild(s); } return m;
  }
  function pic(it, eager) {
    if (!it.img) return null; var f = el("div", "mg-pic"), i = new Image();
    i.src = it.img; i.alt = ""; i.decoding = "async"; i.loading = eager ? "eager" : "lazy"; i.width = 800; i.height = 500; f.appendChild(i); return f;
  }
  function more(it, label) { var b = el("button", "mg-more", label || "மேலும் படிக்க"); b.type = "button"; b.setAttribute("aria-label", it.title + " - மேலும் படிக்க"); b.addEventListener("click", function () { openIt(it); }); return b; }
  function shares(it) {
    var u = pageUrl(it), tx = it.title + " - இளைஞர் முழக்கம் | DYFI தமிழ்நாடு", e = encodeURIComponent, row = el("div", "mg-share");
    row.setAttribute("role", "group"); row.setAttribute("aria-label", "பகிர");
    [["WhatsApp", '<svg class="dyfi-social-icon dyfi-social-whatsapp" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="#25D366" d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8zm5.2 13.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.3z"/></svg>', "https://wa.me/?text=" + e(tx + " " + u)], ["Facebook", '<svg class="dyfi-social-icon dyfi-social-facebook" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="#1877F2" d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5h1.3V4.9c-.3 0-1.1-.1-2-.1-2 0-3.4 1.2-3.4 3.5V11H8.5v3H11v7h2.5z"/></svg>', "https://www.facebook.com/sharer/sharer.php?u=" + e(u)],
     ["X", '<svg class="dyfi-social-icon dyfi-social-x" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path fill="#000" d="M4 3.5h3.7l4.1 5.6 4.8-5.6h2.6l-6.2 7.2 6.6 9.8h-3.7l-4.5-6.2-5.3 6.2H3.5l6.7-7.8L4 3.5z"/></svg>', "https://twitter.com/intent/tweet?text=" + e(tx) + "&url=" + e(u)], ["Telegram", '<svg class="dyfi-social-icon dyfi-social-telegram" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10" fill="#229ED9"/><path fill="#fff" d="M17.7 6.9 15.9 16c-.1.6-.5.8-1 .5l-2.8-2-1.3 1.3c-.2.2-.3.3-.7.3l.2-2.8 5.1-4.6c.2-.2 0-.3-.3-.1l-6.3 4-2.7-.9c-.6-.2-.6-.6.1-.9l10.6-4.1c.5-.2.9.1.9.8z"/></svg>', "https://t.me/share/url?url=" + e(u) + "&text=" + e(tx)]].forEach(function (s) {
      var a = el("a", "mg-sh"); a.href = s[2]; a.target = "_blank"; a.rel = "noopener noreferrer"; a.title = s[0] + "-இல் பகிர"; a.setAttribute("aria-label", s[0] + "-இல் பகிர"); a.innerHTML = s[1]; row.appendChild(a);
    });
    var c = el("button", "mg-sh"); c.type = "button"; c.title = "இணைப்பை நகலெடு"; c.setAttribute("aria-label", "இணைப்பை நகலெடு / பகிர"); c.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i>';
    c.addEventListener("click", function () {
      if (navigator.share) { navigator.share({ title: it.title, url: u }).catch(function () {}); return; }
      var done = function () { c.classList.add("ok"); c.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i>'; setTimeout(function () { c.classList.remove("ok"); c.innerHTML = '<i class="fa-solid fa-link" aria-hidden="true"></i>'; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done, function () {}); else { var t = el("textarea"); t.value = u; d.body.appendChild(t); t.select(); try { d.execCommand("copy"); done(); } catch (x) {} t.remove(); }
    });
    row.appendChild(c); return row;
  }
  function demoTag(it) { return it.demo ? el("span", "mg-demo-tag", "மாதிரி") : null; }

  /* ---- Read More dialog ---- */
  var lastFocus = null;
  function openIt(it) {
    lastFocus = d.activeElement;
    $("mgdT").textContent = it.title; var m = $("mgdM"); m.textContent = ""; m.appendChild(meta(it));
    var im = $("mgdI"); im.textContent = ""; var p = pic(it, true); if (p) im.appendChild(p);
    var b = $("mgdB"); b.textContent = ""; (it.body && it.body.length ? it.body : [it.desc]).forEach(function (t) { b.appendChild(el("p", "", t)); });
    if (it.demo) b.appendChild(el("p", "mg-demo-note", "இது வடிவமைப்புக் காட்சிக்கான மாதிரி உள்ளடக்கம்; இணையதளத்தில் ஏற்கனவே உள்ள தகவல்களிலிருந்து உருவாக்கப்பட்டது."));
    var l = $("mgdL"); l.textContent = ""; if (it.link && it.link.href) { var a = el("a", "mg-go", it.link.label || "மேலும்"); a.href = it.link.href; l.appendChild(a); }
    var s = $("mgdS"); s.textContent = ""; s.appendChild(shares(it));
    if (dlg.showModal) { if (!dlg.open) dlg.showModal(); } else dlg.setAttribute("open", "");
    try { history.replaceState(null, "", "#" + it.id); } catch (e) {}
  }
  $("mgdX").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", function () { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {} if (lastFocus && lastFocus.focus) lastFocus.focus(); });

  /* ---- ticker (continuous marquee, pauses on hover/focus) ---- */
  function fillTicker() {
    function run(hidden) {
      var r = el("div", "mg-tk-run");
      items.forEach(function (it) {
        var b = el("button", "mg-tk-i", it.title); b.type = "button"; if (hidden) b.tabIndex = -1; b.addEventListener("click", function () { openIt(it); });
        var s = el("i", "fa-solid fa-star mg-tk-s"); s.setAttribute("aria-hidden", "true"); r.appendChild(b); r.appendChild(s);
      });
      if (hidden) r.setAttribute("aria-hidden", "true"); return r;
    }
    tk.appendChild(run(false));
    if (!calm) { tk.appendChild(run(true)); tk.style.setProperty("--mg-tk-t", Math.max(30, items.length * 7) + "s"); tk.classList.add("run"); }
  }

  /* ---- featured ---- */
  function leadCard(it) {
    var a = el("article", "mg-lead"), p = pic(it, true); if (p) a.appendChild(p);
    var b = el("div", "mg-lead-b"); b.appendChild(meta(it)); var h = el("h2", "", it.title); b.appendChild(h); b.appendChild(el("p", "", it.desc));
    var r = el("div", "mg-row"); r.appendChild(more(it)); r.appendChild(shares(it)); b.appendChild(r); var t = demoTag(it); if (t) a.appendChild(t); a.appendChild(b); return a;
  }
  function card(it, small) {
    var a = el("article", "mg-card" + (small ? " is-sm" : "")), p = pic(it, false); if (p) a.appendChild(p);
    var b = el("div", "mg-card-b"); b.appendChild(meta(it)); b.appendChild(el("h3", "", it.title)); b.appendChild(el("p", "", it.desc));
    var r = el("div", "mg-row"); r.appendChild(more(it)); r.appendChild(shares(it)); b.appendChild(r); var t = demoTag(it); if (t) a.appendChild(t); a.appendChild(b); a.id = "s-" + it.id; return a;
  }
  function fillFeatured() {
    if (items[0]) lead.appendChild(leadCard(items[0]));
    items.slice(1, 3).forEach(function (it) { sub.appendChild(card(it, true)); });
    var ul = hl, list = items.slice();
    function add(it) { var li = el("li"), b = el("button", "mg-hl-i"); b.type = "button"; b.appendChild(el("span", "mg-hl-c", it.cat || "")); b.appendChild(el("span", "", it.title)); b.addEventListener("click", function () { openIt(it); }); li.appendChild(b); ul.appendChild(li); }
    list.forEach(add);
    if (!calm) { list.forEach(function (it) { add(it); ul.lastChild.setAttribute("aria-hidden", "true"); ul.lastChild.firstChild.tabIndex = -1; }); ul.parentNode.classList.add("run"); ul.parentNode.style.setProperty("--mg-hl-t", Math.max(30, items.length * 6) + "s"); }
  }

  /* ---- latest feed with category chips ---- */
  var rest = items.slice(3), cur = "";
  function drawFeed() {
    feed.textContent = ""; var n = 0;
    rest.forEach(function (it) { if (cur && it.cat !== cur) return; feed.appendChild(card(it)); n++; });
    if (!n) feed.appendChild(el("p", "mg-empty", "இந்த வகையில் செய்திகள் இல்லை."));
  }
  function fillChips() {
    var cats = []; rest.forEach(function (it) { if (it.cat && cats.indexOf(it.cat) < 0) cats.push(it.cat); });
    ["" ].concat(cats).forEach(function (c) {
      var b = el("button", "mg-chip" + (c === cur ? " on" : ""), c || "அனைத்தும்"); b.type = "button"; b.setAttribute("aria-pressed", c === cur ? "true" : "false");
      b.addEventListener("click", function () { cur = c; [].forEach.call(chips.children, function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on ? "true" : "false"); }); drawFeed(); });
      chips.appendChild(b);
    });
  }

  var today = $("mgToday"); if (today) { try { var n = new Date(); today.textContent = n.toLocaleDateString("ta-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }); today.setAttribute("datetime", n.toISOString().slice(0, 10)); } catch (e) {} }
  if (!items.length) { feed.appendChild(el("p", "mg-empty", "செய்திகள் விரைவில் சேர்க்கப்படும்.")); return; }
  fillTicker(); fillFeatured(); fillChips(); drawFeed();
  var h = (location.hash || "").slice(1); if (h && by(h)) openIt(by(h));
})();
