/* Homepage: stats (stats-data.js) + Facebook collected feed (feed-data.js) */
(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var sg=document.getElementById("statsGrid");
if(sg&&window.DYFI_STATS)sg.innerHTML=window.DYFI_STATS.map(function(s){
  return '<div class="stat-card"><b>'+esc(s.value)+'</b><span>'+esc(s.label)+'</span></div>'}).join("");
var grid=document.getElementById("feedGrid"); if(!grid||!window.DYFI_FEED)return;
var shown=12,filter="all";
function card(p){
  return '<article class="feed-card"><a class="feed-img" href="'+esc(p.page)+'#'+esc(p.cat)+'"><img src="'+esc(p.img)+'" alt="'+esc(p.title)+'" loading="lazy"></a>'
  +'<div class="feed-body"><p class="feed-meta"><span class="feed-chip">'+esc(p.label)+'</span>'+esc(p.date)+'</p>'
  +'<h3>'+esc(p.title)+'</h3>'
  +'<p class="feed-links"><a href="'+esc(p.page)+'#'+esc(p.cat)+'">மேலும் பார்க்க</a>'
  +(p.fb?' · <a href="'+esc(p.fb)+'" target="_blank" rel="noopener">Facebook பதிவு</a>':'')+'</p></div></article>';
}
function render(){
  var list=window.DYFI_FEED.filter(function(p){return filter==="all"||p.cat===filter});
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
