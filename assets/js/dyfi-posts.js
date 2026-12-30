/* DYFI daily updates: reads Firestore `posts` (published only).
   Admin panel (dyfitamilnadu.org/app/admin.html) writes posts; website shows them.
   Graceful fallback: on error/empty, static content on the page remains. */
(function(){
"use strict";
var LABELS={news:"செய்தி",press:"பத்திரிகை அறிக்கை",event:"நிகழ்ச்சி",campaign:"இயக்கம்",video:"காணொளி",protest:"போராட்டம்",muzakkam:"இளைஞர் முழக்கம்"};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function safeImg(u){u=String(u||"").trim();return /^(https?:\/\/|\/|\.\/)?[\w\-./%~:?#[\]@!$&'()*+,;=]+$/.test(u)&&!/^javascript:/i.test(u)?u:""}
function fmtDate(p){
  var d=p.date||"";
  if(d){var t=new Date(d+"T00:00:00");if(!isNaN(t))return t.toLocaleDateString("ta-IN",{day:"numeric",month:"long",year:"numeric"})}
  if(p.created_at&&p.created_at.toDate)return p.created_at.toDate().toLocaleDateString("ta-IN",{day:"numeric",month:"long",year:"numeric"});
  return "";
}
function sortKey(p){return String(p.date||"")+"|"+(p.created_at&&p.created_at.seconds?p.created_at.seconds:0)}
function ytId(u){var m=String(u||"").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);return m?m[1]:""}
function videoEmbed(p){
  var u=String(p.video_url||p.url||p.link||"").trim();
  if(!u&&p.body){var m=p.body.match(/https?:\/\/[^\s]+/);if(m)u=m[0]}
  var id=ytId(u);
  if(id)return '<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/'+esc(id)+'" title="'+esc(p.title||"DYFI காணொளி")+'" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  if(/^https:\/\/(www\.)?(facebook\.com|fb\.watch|instagram\.com)\//.test(u))
    return '<p><a class="btn red" href="'+esc(u)+'" target="_blank" rel="noopener">▶ காணொளியைக் காண</a></p>';
  return "";
}
function card(p){
  var img=safeImg(p.image_url);
  var embed=p.category==="video"?videoEmbed(p):"";
  return '<article class="press-card dyfi-post">'
    +(embed||(img?'<img src="'+esc(img)+'" alt="" loading="lazy" style="width:100%;height:180px;object-fit:cover;border-radius:18px;margin-bottom:14px">':""))
    +'<p class="eyebrow">'+esc(LABELS[p.category]||p.category||"செய்தி")+(fmtDate(p)?" · "+esc(fmtDate(p)):"")+"</p>"
    +"<h3>"+esc(p.title)+"</h3>"
    +(p.body?'<p style="white-space:pre-line">'+esc(p.body)+"</p>":"")
    +"</article>";
}
function render(el,posts){
  var cats=(el.getAttribute("data-categories")||"").split(",").map(function(s){return s.trim()}).filter(Boolean);
  var limit=parseInt(el.getAttribute("data-limit")||"6",10)||6;
  var upcoming=el.getAttribute("data-upcoming")==="1";
  var today=new Date();today.setHours(0,0,0,0);
  var list=posts.filter(function(p){return !cats.length||cats.indexOf(p.category)>-1})
    .filter(function(p){if(!upcoming)return true;var d=p.date?new Date(p.date+"T00:00:00"):null;return d&&!isNaN(d)&&d>=today})
    .sort(function(a,b){return upcoming?(sortKey(a)<sortKey(b)?-1:1):(sortKey(b)<sortKey(a)?-1:1)}).slice(0,limit);
  if(!list.length)return; /* keep static fallback */
  el.innerHTML=list.map(card).join("");
  var sec=el.closest("[data-dyfi-posts-section]"); if(sec)sec.hidden=false;
}
function init(){
  var els=document.querySelectorAll("[data-dyfi-posts]"); if(!els.length)return;
  var cfg=(window.DYFI_CONFIG||{}).FIREBASE_CONFIG;
  if(!cfg||!cfg.apiKey||!window.firebase)return;
  try{
    if(!firebase.apps.length)firebase.initializeApp(cfg);
    firebase.firestore().collection("posts").where("published","==",true).limit(60).get()
      .then(function(snap){
        var posts=[];snap.forEach(function(d){var p=d.data();p.id=d.id;posts.push(p)});
        els.forEach(function(el){render(el,posts)});
      }).catch(function(){/* offline/rules not yet published: static fallback stays */});
  }catch(e){/* static fallback */}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
