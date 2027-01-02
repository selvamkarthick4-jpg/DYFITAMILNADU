/* DYFI Tamil Nadu service worker: offline shell. Bump V to force a refresh of cached files. */
const V = "dyfi-v167";
const CORE = ["./", "index.html", "about.html", "team.html", "contact.html", "careers.html", "ilangarmuzhakkam.html", "terms/faq.html", "constitution.html", "terms/tac.html", "offline.html", "assets/css/dyfi.css", "assets/css/app.css", "assets/css/ui.css", "assets/css/home-premium.css", "assets/css/magazine.css", "assets/css/bubble.css", "assets/js/social.js", "assets/js/magazine.js", "assets/js/magazine-data.js", "assets/js/ui.js", "assets/js/gallery.js", "assets/js/gallery-data.js", "assets/js/videos-data.js", "assets/js/home.js", "gallery.html", "assets/css/constitution.css", "assets/js/constitution.js", "assets/js/dyfi.js", "assets/js/app.js", "assets/js/leaders.js", "assets/js/leaders-data.js", "assets/vendor/bootstrap/css/bootstrap.min.css", "assets/vendor/bootstrap/js/bootstrap.bundle.min.js", "app.html", "anti-drug-signature.html", "activities.html", "press.html", "assets/css/dyfi-v123.css", "assets/css/dyfi-v4-sub.css", "assets/js/dyfi-v4.js", "assets/js/firebase-config.js", "assets/js/dyfi-posts.js", "assets/js/stats-data.js", "assets/js/feed-data.js", "assets/js/dyfi-feed.js", "assets/js/dyfi-enhance.js", "districts.html", "search.html", "app/index.html", "app/app.js", "app/app.css", "app/config.js", "app/admin.html", "app/admin.js", "assets/images/red.png", "assets/images/emblem.png", "assets/images/che.png", "assets/images/bhagat.png", "assets/images/p1.webp", "assets/images/p2.webp", "assets/images/p3.webp", "events.html", "campaigns.html", "videos.html", "news.html", "ai.html", "manifest.webmanifest"];
const FONTS = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdnjs\.cloudflare\.com)$/;
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.pathname.endsWith(".pdf")) return;
  if (u.origin === location.origin && (r.mode === "navigate" || /\.(?:html|js|css)$/.test(u.pathname))) {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match("offline.html"))));
    return;
  }
  if (u.origin !== location.origin && !FONTS.test(u.hostname)) return;
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => { if (res.ok || res.type === "opaque") { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; }).catch(() => m);
    return m || net;
  }));
});
