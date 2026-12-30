/* DYFI Tamil Nadu — PWA install: Android prompt + iOS instructions */
(function () {
  "use strict";
  var me = document.currentScript;
  var base = me ? me.src.replace(/assets\/js\/pwa-install\.js.*$/, "") : "./";
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register(base + "sw.js?v=59").catch(function () {});
    });
  }
  var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) return;
  try { if (sessionStorage.getItem("dyfi-install-dismissed")) return; } catch (e) {}
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var deferred = null;

  var style = document.createElement("style");
  style.textContent =
    "#dyfiInstallBtn{position:fixed;right:16px;bottom:16px;z-index:9998;display:flex;align-items:center;gap:8px;" +
    "min-height:52px;padding:12px 20px;border:2px solid #f5b301;border-radius:999px;cursor:pointer;" +
    "background:linear-gradient(135deg,#d90429,#7f0418);color:#fff;font:700 17px/1.2 inherit;" +
    "box-shadow:0 10px 28px rgba(74,2,16,.45)}" +
    "#dyfiInstallBtn:active{transform:scale(.97)}" +
    "#dyfiInstallSheet{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;" +
    "background:rgba(23,10,14,.62);padding:16px}" +
    "#dyfiInstallSheet .box{background:#fff8ec;color:#170a0e;border-radius:24px;max-width:440px;width:100%;" +
    "padding:24px;box-shadow:0 18px 50px rgba(0,0,0,.4);font-size:17px;line-height:1.65}" +
    "#dyfiInstallSheet h2{margin:0 0 10px;font-size:22px;color:#a6031f}" +
    "#dyfiInstallSheet ol{margin:8px 0 16px;padding-left:24px}" +
    "#dyfiInstallSheet button{width:100%;min-height:52px;border:0;border-radius:14px;cursor:pointer;" +
    "background:linear-gradient(135deg,#d90429,#7f0418);color:#fff;font:700 17px inherit}";
  document.head.appendChild(style);

  var btn = document.createElement("button");
  btn.id = "dyfiInstallBtn";
  btn.type = "button";
  btn.innerHTML = "⬇ செயலியாக நிறுவு";
  btn.setAttribute("aria-label", "DYFI Tamil Nadu செயலியாக நிறுவு");
  document.body.appendChild(btn);

  function sheet() {
    var old = document.getElementById("dyfiInstallSheet");
    if (old) old.remove();
    var steps = isIOS
      ? "<li>Safari-யில் கீழே உள்ள <b>Share (பகிர்)</b> பொத்தானை அழுத்துங்கள்.</li>" +
        "<li><b>“Add to Home Screen”</b> (முகப்புத் திரையில் சேர்) என்பதைத் தேர்ந்தெடுங்கள்.</li>" +
        "<li><b>Add</b> அழுத்தினால் DYFI செயலி உங்கள் phone-ல் வந்துவிடும்.</li>"
      : "<li>Chrome-ல் மேலே உள்ள <b>⋮ Menu</b> பொத்தானை அழுத்துங்கள்.</li>" +
        "<li><b>“Install app”</b> / <b>“Add to Home screen”</b> என்பதைத் தேர்ந்தெடுங்கள்.</li>" +
        "<li><b>Install</b> அழுத்தினால் DYFI செயலி உங்கள் phone-ல் வந்துவிடும்.</li>";
    var wrap = document.createElement("div");
    wrap.id = "dyfiInstallSheet";
    wrap.innerHTML = '<div class="box" role="dialog" aria-modal="true" aria-label="செயலியாக நிறுவு">' +
      "<h2>செயலியாக நிறுவு</h2><ol>" + steps + "</ol>" +
      '<button type="button">சரி</button></div>';
    wrap.addEventListener("click", function (e) {
      if (e.target === wrap || e.target.tagName === "BUTTON") wrap.remove();
    });
    document.body.appendChild(wrap);
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });
  window.addEventListener("appinstalled", function () {
    deferred = null;
    btn.remove();
  });
  btn.addEventListener("click", function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        if (choice && choice.outcome === "accepted") btn.remove();
        deferred = null;
      }).catch(function () { deferred = null; });
    } else {
      sheet();
    }
  });
})();
