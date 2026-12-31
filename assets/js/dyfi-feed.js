/* Homepage: stats (stats-data.js) + Facebook collected feed (feed-data.js) */
(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* Stats are hardcoded in index.html — do not overwrite. */
if(!window.DYFI_FEED)return;
document.querySelectorAll("[data-sub-count]").forEach(function(el){el.textContent=window.DYFI_FEED.filter(function(p){return p.sub===el.getAttribute("data-sub-count")}).length});
document.querySelectorAll("[data-feed-grid]").forEach(function(g){
  var cats=(g.getAttribute("data-cats")||"").split(","),subs=(g.getAttribute("data-subs")||"").split(","),lim=parseInt(g.getAttribute("data-limit")||"6",10)||6;
  var list=g.hasAttribute("data-latest")?window.DYFI_FEED.slice():window.DYFI_FEED.filter(function(p){return subs[0]?subs.indexOf(p.sub)>-1:cats.indexOf(p.cat)>-1});
  var more=g.parentElement.querySelector(".feed-more a");
  var seeAll=more?'<a class="feed-card see-all-card" href="'+more.getAttribute("href")+'"><span>மேலும் பார்க்க<br>See all →</span></a>':"";
  if(more)more.parentElement.style.display="none";
  g.innerHTML=(list.slice(0,lim).map(card).join("")||'<p class="sub">இந்தப் பிரிவில் பதிவுகள் இன்னும் சேர்க்கப்படவில்லை — விரைவில் சேர்க்கப்படும்.</p>')+seeAll;
});
var grid=document.getElementById("feedGrid"); if(!grid)return;
var shown=12,filter="all";
function card(p){
  var idx=window.DYFI_FEED.indexOf(p);
  var read=p.cat==="press"?'<button class="btn red press-read" type="button" data-press-read="'+idx+'">இங்கேயே முழுவதும் படிக்க</button> ':'';
  return '<article class="feed-card"><a class="feed-img" href="'+esc(p.page)+'#'+esc(p.cat)+'"><img src="'+esc(p.img)+'" alt="'+esc(p.title)+'" loading="lazy"></a>'
  +'<div class="feed-body"><p class="feed-meta"><span class="feed-chip">'+esc(p.label)+'</span>'+esc(p.date)+'</p>'
  +'<h3>'+esc(p.title)+'</h3>'
  +'<p class="feed-links">'+read+'<a href="'+esc(p.page)+'#'+esc(p.cat)+'">மேலும் பார்க்க</a>'
  +(p.fb?' · <a href="'+esc(p.fb)+'" target="_blank" rel="noopener">Facebook பதிவு</a>':'')+'</p></div></article>';
}
/* protest photo strip */
var strip=document.querySelector("[data-protest-strip]");
if(strip)strip.innerHTML=window.DYFI_FEED.filter(function(p){return p.cat==="protests"}).slice(0,8).map(function(p){return '<img src="'+esc(p.img)+'" alt="" loading="lazy">'}).join("");
/* press modal: full available text onsite */
var modal=document.getElementById("pressModal");
function openPress(p){
  if(!modal)return;
  document.getElementById("pressModalDate").textContent=p.date+" · "+p.label;
  document.getElementById("pressModalTitle").textContent=p.title;
  var im=document.getElementById("pressModalImg"); im.src=p.img; im.alt=p.title;
  document.getElementById("pressModalText").innerHTML="<p><strong>"+esc(p.date)+"</strong></p><p>"+esc(p.body||p.text||p.title)+"</p><p>DYFI தமிழ் மாநிலக் குழுவின் பத்திரிக்கை செய்தி.</p>";
  var emb=document.getElementById("pressModalEmbed"),fr=document.getElementById("pressModalFrame");
  if(emb&&fr){if(p.fb){fr.src="https://www.facebook.com/plugins/post.php?href="+encodeURIComponent(p.fb)+"&show_text=true&width=500";emb.hidden=false}else{fr.removeAttribute("src");emb.hidden=true}}
  document.getElementById("pressModalLinks").innerHTML=(p.fb?'<a href="'+esc(p.fb)+'" target="_blank" rel="noopener">Facebook பதிவு</a> · ':'')+'<a href="press.html">எல்லா பத்திரிக்கை செய்திகளும்</a>';
  modal.hidden=false; document.body.style.overflow="hidden";
}
function closePress(){if(modal){modal.hidden=true;document.body.style.overflow="";var fr=document.getElementById("pressModalFrame");if(fr)fr.removeAttribute("src");var emb=document.getElementById("pressModalEmbed");if(emb)emb.hidden=true}}
document.addEventListener("click",function(e){
  var b=e.target.closest("[data-press-read]"); if(b){openPress(window.DYFI_FEED[+b.getAttribute("data-press-read")]);return}
  if(e.target.id==="pressModalClose"||e.target===modal)closePress();
});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closePress()});
function render(){
  var list=window.DYFI_FEED.filter(function(p){return filter==="all"?(["protests","press","movements","service"].indexOf(p.cat)<0):p.cat===filter});
  grid.innerHTML=list.slice(0,shown).map(card).join("")||'<p class="sub">பதிவுகள் விரைவில்.</p>';
  var more=document.getElementById("feedMore");
  if(more)more.hidden=list.length<=shown;
}
document.querySelectorAll("[data-feed-filter]").forEach(function(b){
  b.addEventListener("click",function(){
    document.querySelectorAll("[data-feed-filter]").forEach(function(x){x.classList.remove("is-active");x.setAttribute("aria-pressed","false")});
    b.classList.add("is-active");b.setAttribute("aria-pressed","true");
    filter=b.getAttribute("data-feed-filter");shown=12;render();
  });
});
var more=document.getElementById("feedMore");
if(more)more.addEventListener("click",function(){shown+=12;render()});
render();
})();
