/* DYFI website enhancements: Tamil/English toggle, site search, membership
   form -> Firestore `members`, district cards/modal. Glass+neo pages only.
   Safe storage: localStorage may throw in some in-app previews. */
(function () {
  "use strict";
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- 5. Tamil / English toggle (nav + headings) ---------- */
  var I18N = {
    "முகப்பு": "Home", "அறிமுகம்": "About", "நிர்வாகிகள்": "Leaders",
    "மாவட்டங்கள்": "Districts", "படத்தொகுப்பு": "Gallery", "சேவைகள்": "Services",
    "பணிகள்": "Activities", "செய்திகள்": "News", "கையெழுத்து இயக்கம்": "Signature Campaign",
    "இளைஞர் முழக்கம்": "Ilangar Muzhakkam", "அமைப்பு சட்டம்": "Constitution",
    "கிளை பதிவு App": "Branch App", "கிளை பதிவு": "Branch Registration",
    "தொடர்புகொள்ள": "Contact", "இணைந்திட": "Join", "தேடுக": "Search",
    "காணொளிகள்": "Videos", "நிகழ்ச்சிகள்": "Events",
    "எங்கள் முழக்கம்": "Our Slogan", "இயக்கத்தின் செயல்பாடுகள்": "Our Activities",
    "எங்கள் பணிகள்": "Our Work", "பத்திரிகை செய்திகள்": "Press News",
    "சமீபத்திய செய்திகள்": "Latest News", "வரவிருக்கும் நிகழ்ச்சிகள்": "Upcoming Events",
    "DYFI-யில் இணைய": "Join DYFI", "மேலும் அறிய": "Learn More", "பகத் சிங்": "Bhagat Singh", "சே குவேரா": "Che Guevara", "இணைந்திடுங்கள்": "Join Us",
    "அனைவருக்கும் கல்வி.": "Education For All", "அனைவருக்கும் வேலை.": "Work For All", "அனைவருக்கும்": "For All", "கல்வி.": "Education", "வேலை.": "Work", "சுகாதாரம்.": "Healthcare",
    "அனைவருக்கும் சுகாதாரம்.": "Healthcare for all",
    "தமிழ்நாடு முழுவதும் — 41 மாவட்டக்குழுக்கள்": "Across Tamil Nadu — 41 District Units",
    "மாவட்டக்குழுக்கள்": "District Units", "விரைவில்": "Coming Soon",
    "இணையதளத்தில் தேடுக": "Search the Website",
    "இயக்கங்கள்": "Movements", "போராட்டங்கள்": "Protests", "மாநாடுகள்": "Conferences",
    "சேவைப் பணிகள்": "Service Work", "நினைவு / அஞ்சலி": "Remembrance", "கலாச்சாரம் / விளையாட்டு": "Culture / Sports",
    "நிகழ்வுகள்": "Events", "பத்திரிக்கை செய்தி": "Press News", "பத்திரிகை அறிக்கைகள்": "Press Statements",
    "சமீபத்திய அறிக்கைகள்": "Latest Statements", "ஊடக வெளியீடுகள்": "Media Releases",
    "போதையற்ற தமிழ்நாடு": "Drug-Free Tamil Nadu", "மாநில தலைமை": "State Leadership",
    "உள்ளூர் பிரச்சனைகளில் DYFI": "DYFI on Local Issues",
    "வேலைவாய்ப்பிற்கான போராட்டங்களில் DYFI": "DYFI for Employment",
    "மாநில அரசியல் பிரச்சனைகளில் DYFI": "DYFI on State Politics",
    "தேசிய அரசியல் பிரச்சனைகளில் DYFI": "DYFI on National Politics",
    "ஏகாதிபத்திய எதிர்ப்பு போரில் DYFI": "DYFI Against Imperialism",
    "இரத்ததான பணியில் DYFI": "DYFI in Blood Donation",
    "சுற்றுச்சூழல் செயல்பாட்டில் DYFI": "DYFI for Environment",
    "வெள்ள நிவாரணப் பணிகளில் DYFI": "DYFI in Flood Relief",
    "தூய்மைப் பணிகளில் DYFI": "DYFI in Cleanliness Work",
    "மாநாடுகள் · நினைவு · கலாச்சாரம்": "Conferences · Remembrance · Culture",
    "மாவட்டக்குழு · பகுதிக்குழு · கிளை பதிவு App": "District · Area · Branch App",
    "அனைவருக்கும் கல்வி. அனைவருக்கும் வேலை.": "Education For All. Work For All.",
    "இந்திய ஜனநாயக வாலிபர் சங்கம் - தமிழ் மாநிலக் குழு": "Democratic Youth Federation of India - Tamil Nadu State Committee",
    "இந்திய ஜனநாயக வாலிபர் சங்கம் - தமிழ் மாநிலக் குழு.": "Democratic Youth Federation of India - Tamil Nadu State Committee.",
    "எல்லா நிகழ்வுகளும்": "All Events", "எல்லா செய்திகளும்": "All News",
    "மேலும் பார்க்க": "See More", "படிக்க": "Read",
    "DYFI திட்டம் · நோக்கங்கள்": "DYFI Programme · Objectives",
    "நோக்கங்களும் இலட்சியங்களும்": "Objectives and Ideals",
    "இளைஞர்களின் மேம்பாட்டிற்காகவும் நல்வாழ்விற்காகவும் போராடும் பரந்த, ஒருங்கிணைந்த இளைஞர் இயக்கத்தை இந்தியாவில் கட்டியெழுப்புவதே DYFI-யின் நோக்கம்.": "DYFI aims to build a broad, united youth movement in India that fights for the advancement and well-being of young people.",
    "DYFI திட்டம் மற்றும் அமைப்புச் சட்டத்திலிருந்து.": "From the DYFI Programme and Constitution.",
    "எல்லோருக்கும் வேலை, எல்லோருக்கும் கல்வி": "Work for All, Education for All",
    "வேலை உரிமையை அரசமைப்பில் அடிப்படை உரிமையாக்கப் போராடுவோம்; வேலை கிடைக்கும் வரை வேலையின்மை நிவாரணம் வழங்க வேண்டும்.": "We fight to make the right to work a fundamental right in the Constitution, with unemployment relief until work is provided.",
    "இளைஞர்களின் ஜனநாயக உரிமைகள்": "Democratic Rights of Youth",
    "கருத்து மற்றும் செயல் சுதந்திரம், அமைப்புகள் உருவாக்கும் உரிமை, பொது அமைப்புகளில் பங்கேற்கும் உரிமை என முழு ஜனநாயக உரிமைகளுக்காகப் போராடுவோம்.": "Full democratic rights for youth: freedom of thought and action, the right to form organisations, and to participate in public bodies.",
    "இலவச, கட்டாயக் கல்வி": "Free, Compulsory Education",
    "உயர்நிலை வரை அனைவருக்கும் இலவச, கட்டாயக் கல்வி; அறிவியல் பூர்வமான, ஜனநாயக, மதச்சார்பற்ற கல்வி முறை; எழுத்தறிவின்மைக்கு எதிராக இரவுப் பள்ளிகளும் முதியோர் கல்வியும்.": "Free and compulsory education for all up to the higher secondary level; a scientific, democratic and secular education system; night schools and adult education against illiteracy.",
    "சமூக நீதியும் மனித மாண்பும்": "Social Justice and Human Dignity",
    "இனம், பாலினம், சாதி, மதம், மொழி, பிரதேச அடிப்படையிலான பாகுபாட்டையும் ஒடுக்குமுறையையும் எதிர்ப்போம்; தலித், சிறுபான்மையினர், பழங்குடியினர் உரிமைகளைப் பாதுகாப்போம். தீண்டாமை, வரதட்சணை, குழந்தைத் திருமணம், ஊழல் போன்ற தீமைகளுக்கு எதிராகப் பிரச்சாரம் செய்வோம்.": "Against discrimination and oppression based on race, gender, caste, religion, language or region; protecting the rights of Dalits, minorities and tribal people, and campaigning against untouchability, dowry, child marriage and corruption.",
    "பெண்கள் சமத்துவம்": "Equality for Women",
    "பெண்களுக்கு எதிரான சமூக அசமத்துவத்தையும் பாகுபாட்டையும் அகற்றப் போராடுவோம்.": "We fight to remove social inequality and discrimination against women.",
    "இறையாண்மையும் சோசலிசமும்": "Sovereignty and Socialism",
    "ஏகாதிபத்திய உலகமயமாக்கலில் இருந்து இந்தியாவின் இறையாண்மையைப் பாதுகாப்போம்; காலனியாதிக்கத்தை ஒழித்து, ஜனநாயகமும் சோசலிச சமூக அமைப்பும் உருவாகப் பங்கேற்போம். சோசலிசமே எதிர்காலம்.": "Defending India's sovereignty from imperialist globalisation, ending colonialism, and taking part in building democracy and a socialist society. Socialism is the future.",
    "கல்வி, கலாச்சாரம், விளையாட்டு": "Education, Culture and Sports",
    "பிற்போக்கான கலாச்சாரத்திற்கு எதிராக முன்னேறிய, ஜனநாயக, முற்போக்கான விழுமியங்களை வளர்ப்போம்; கிளப்புகள், உடற்பயிற்சிக் கூடங்கள், நூலகங்கள், விவாதங்கள், கருத்தரங்குகள் மூலம் இளைஞர்களை ஒன்றிணைப்போம்.": "Promoting advanced, democratic and progressive values against reactionary culture, and uniting youth through clubs, gymnasiums, libraries, debates and seminars.",
    "சமூக சேவையும் சுற்றுச்சூழலும்": "Social Service and Environment",
    "இயற்கைப் பேரிடர், பெருவிபத்து, தொற்றுநோய் காலங்களில் நிவாரணம் மற்றும் மறுவாழ்வுப் பணிகளில் தலைமையேற்போம்; சுற்றுச்சூழலையும் சூழலியல் சமநிலையையும் பாதுகாப்போம்.": "Leading relief and rehabilitation work during natural disasters, major accidents and epidemics, and protecting the environment and ecological balance."
  };
  var lang = store.get("dyfi-lang") === "en" ? "en" : "ta";
  function applyLang(next) {
    lang = next === "en" ? "en" : "ta";
    store.set("dyfi-lang", lang);
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!el.dataset.ta) el.dataset.ta = el.textContent.trim();
      var ta = el.dataset.ta;
      el.textContent = lang === "en" ? (el.dataset.en || I18N[ta] || ta) : ta;
    });
    document.querySelectorAll("nav.main a, .foot-links a").forEach(function (a) {
      if (!a.dataset.ta) a.dataset.ta = a.textContent.trim();
      var ta = a.dataset.ta;
      if (I18N[ta]) a.textContent = lang === "en" ? I18N[ta] : ta;
    });
    document.querySelectorAll("h1,h2,h3,.btn,a").forEach(function (h) {
      if (h.children.length) return;
      if (!h.dataset.ta) h.dataset.ta = h.textContent.trim();
      var ta = h.dataset.ta;
      if (I18N[ta]) h.textContent = lang === "en" ? I18N[ta] : ta;
    });
    var btn = document.getElementById("langToggle");
    if (btn) { btn.textContent = lang === "en" ? "தமிழ்" : "English"; btn.setAttribute("aria-pressed", lang === "en" ? "true" : "false"); }
  }

  var trCache={};
  try{ trCache=JSON.parse(window.localStorage.getItem("dyfi-tr2")||"{}"); }catch(e){}
  function saveCache(){ try{ window.localStorage.setItem("dyfi-tr2",JSON.stringify(trCache)); }catch(e){} }
  var MONTHS={"ஜனவரி":"January","பிப்ரவரி":"February","மார்ச்":"March","ஏப்ரல்":"April","மே":"May","ஜூன்":"June","ஜூலை":"July","ஆகஸ்ட்":"August","செப்டம்பர்":"September","அக்டோபர்":"October","நவம்பர்":"November","டிசம்பர்":"December"};
  function translateText(ta){
    if(window.DYFI_TITLE_EN&&DYFI_TITLE_EN[ta]) return Promise.resolve(DYFI_TITLE_EN[ta]);
    if(I18N[ta]) return Promise.resolve(I18N[ta]);
    var dm=ta.match(/^(\d+)\s+(\S+)\s+(\d{4})$/);
    if(dm&&MONTHS[dm[2]]) return Promise.resolve(dm[1]+" "+MONTHS[dm[2]]+" "+dm[3]);
    if(trCache[ta]) return Promise.resolve(trCache[ta]);
    return fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=ta&tl=en&dt=t&q="+encodeURIComponent(ta.slice(0,450)))
      .then(function(r){return r.json();})
      .then(function(j){
        var t=j&&j[0]&&j[0].map(function(x){return x[0];}).join("");
        if(t && t.indexOf("MYMEMORY")<0){ trCache[ta]=t; saveCache(); return t; }
        return ta;
      }).catch(function(){ return ta; });
  }
  var EXACT=[
    ["அனைவருக்கும்<br>கல்வி.","Education<br>For All"],
    ["அனைவருக்கும்<br>வேலை.","Work<br>For All"],
    ["அனைவருக்கும்<br>சுகாதாரம்.","Healthcare<br>for all"],
    ["அனைவருக்கும் கல்வி · அனைவருக்கும் வேலை · அனைவருக்கும் சுகாதாரம்","Education For All · Work For All · Healthcare for all"]
  ];
  function setGoogleLang(en){
    document.querySelectorAll("h1,.foot-bottom").forEach(function(el){
      if(!el._html) el._html=el.innerHTML;
      if(!en){ el.innerHTML=el._html; return; }
      EXACT.forEach(function(pair){ if(el._html.indexOf(pair[0])>=0) el.innerHTML=el._html.replace(pair[0],pair[1]); });
    });
    var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
      acceptNode:function(n){
        if(!n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if(!/[\u0B80-\u0BFF]/.test(n.nodeValue)) return NodeFilter.FILTER_REJECT;
        var tag=n.parentElement&&n.parentElement.tagName;
        if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA") return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }});
    var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
    if(!en){
      nodes.forEach(function(n){ if(n._ta) n.nodeValue=n._ta; });
      return;
    }
    var i=0;
    nodes.forEach(function(n){
      if(!n._ta) n._ta=n.nodeValue;
      var ta=n._ta.trim();
      if(ta.length>450) return;
      setTimeout(function(){
        if(lang!=="en") return;
        translateText(ta).then(function(t){ if(lang==="en") n.nodeValue=n._ta.replace(ta,t); });
      }, i*60);
      i++;
    });
  }
  function injectHeaderTools() {
    var bar = document.querySelector("header.site .bar");
    if (!bar || document.getElementById("langToggle")) return;
    var tools = document.createElement("span");
    tools.className = "header-tools";
    tools.innerHTML = '<a class="tool-btn search-btn" href="search.html" aria-label="தேடுக / Search"><svg class="search-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="16.5" y1="16.5" x2="21" y2="21"></line></svg><span data-i18n>தேடுக</span></a>'
      + '<button type="button" class="tool-btn" id="langToggle" aria-pressed="false">English</button>';
    var menuBtn = document.getElementById("menuBtn");
    if (menuBtn) bar.insertBefore(tools, menuBtn); else bar.appendChild(tools);
    document.getElementById("langToggle").addEventListener("click", function () {
      var next=lang === "en" ? "ta" : "en"; applyLang(next); setGoogleLang(next==="en");
    });
  }

  /* ---------- 4. Site search (pages / categories / districts) ---------- */
  var DISTRICTS = [
    ["திருவள்ளூர்", "Tiruvallur"], ["வடசென்னை", "North Chennai"], ["மத்தியசென்னை", "Central Chennai"],
    ["தென்சென்னை", "South Chennai"], ["காஞ்சிபுரம்", "Kanchipuram"], ["செங்கல்பட்டு", "Chengalpattu"],
    ["ராணிப்பேட்டை", "Ranipet"], ["வேலூர்-திருப்பத்தூர்", "Vellore-Tirupattur"], ["விழுப்புரம்", "Villupuram"],
    ["கள்ளக்குறிச்சி", "Kallakurichi"], ["திருவண்ணாமலை", "Tiruvannamalai"], ["கடலூர்", "Cuddalore"],
    ["அரியலூர்", "Ariyalur"], ["பெரம்பலூர்", "Perambalur"], ["திருச்சி மாநகர்", "Trichy City"],
    ["திருச்சி புறநகர்", "Trichy Rural"], ["தஞ்சாவூர்", "Thanjavur"], ["திருவாரூர்", "Tiruvarur"],
    ["மயிலாடுதுறை", "Mayiladuthurai"], ["நாகப்பட்டினம்", "Nagapattinam"], ["புதுக்கோட்டை", "Pudukkottai"],
    ["சிவகங்கை", "Sivagangai"], ["ராமநாதபுரம்", "Ramanathapuram"], ["மதுரை மாநகர்", "Madurai City"],
    ["மதுரை புறநகர்", "Madurai Rural"], ["விருதுநகர்", "Virudhunagar"], ["திண்டுக்கல்", "Dindigul"],
    ["தேனி", "Theni"], ["தென்காசி", "Tenkasi"], ["திருநெல்வேலி", "Tirunelveli"],
    ["தூத்துக்குடி", "Thoothukudi"], ["கன்னியாகுமரி", "Kanniyakumari"], ["கரூர்", "Karur"],
    ["சேலம்", "Salem"], ["நாமக்கல்", "Namakkal"], ["ஈரோடு", "Erode"],
    ["திருப்பூர்", "Tiruppur"], ["கோயம்பத்தூர்", "Coimbatore"], ["நீலகிரி", "Nilgiris"],
    ["தர்மபுரி", "Dharmapuri"], ["கிருஷ்ணகிரி", "Krishnagiri"]
  ];
  window.DYFI_DISTRICTS = DISTRICTS;
  var SEARCH_INDEX = [
    { t: "முகப்பு Home", d: "DYFI Tamil Nadu முகப்பு பக்கம்", u: "index.html", k: "home main" },
    { t: "அறிமுகம் About", d: "அமைப்பு பற்றி", u: "about.html", k: "about history" },
    { t: "நிர்வாகிகள் Leaders", d: "மாநில நிர்வாகிகள்", u: "team.html", k: "leaders team president secretary" },
    { t: "மாவட்டங்கள் Districts", d: "41 மாவட்டக்குழுக்கள்", u: "districts.html", k: "district units 41" },
    { t: "பணிகள் Activities", d: "போராட்டங்கள் இயக்கங்கள் மாநாடுகள் சேவை", u: "activities.html", k: "protest movement conference service" },
    { t: "போராட்டங்கள் Protests", d: "உள்ளூர் வேலைவாய்ப்பு மாநில தேசிய ஏகாதிபத்திய எதிர்ப்பு", u: "activities.html#protests", k: "protest struggle" },
    { t: "இயக்கங்கள் Movements", d: "இயக்கங்கள் மற்றும் பிரச்சாரங்கள்", u: "activities.html#movements", k: "campaign movement" },
    { t: "மாநாடுகள் Conferences", d: "மாநில மாவட்ட மாநாடுகள்", u: "activities.html#conferences", k: "conference" },
    { t: "சேவைப் பணிகள் Service", d: "இரத்ததானம் நிவாரணம் மரம் நடுதல்", u: "activities.html#service", k: "blood donation relief service" },
    { t: "நினைவு / அஞ்சலி Remembrance", d: "நினைவேந்தல் நிகழ்ச்சிகள்", u: "activities.html#memorial", k: "memorial tribute" },
    { t: "கலாச்சாரம் / விளையாட்டு Culture & Sports", d: "கலாச்சாரம் விளையாட்டு போட்டிகள்", u: "activities.html#culture", k: "culture sports" },
    { t: "போதையற்ற தமிழ்நாடு — கையெழுத்து இயக்கம்", d: "போதைக்கு எதிரான ஒரு கோடி கையெழுத்து இயக்கம்", u: "anti-drug-signature.html", k: "anti drug signature campaign" },
    { t: "பத்திரிகை செய்திகள் Press", d: "அறிக்கைகள் செய்தி வெளியீடுகள்", u: "press.html", k: "press statement news" },
    { t: "காணொளிகள் Videos", d: "YouTube Facebook காணொளிகள்", u: "videos.html", k: "video youtube facebook" },
    { t: "வரவிருக்கும் நிகழ்ச்சிகள் Events", d: "நிகழ்ச்சி நாட்காட்டி", u: "events.html", k: "events calendar" },
    { t: "சமீபத்திய செய்திகள் Latest News", d: "தினசரி புதுப்பிப்புகள்", u: "news.html", k: "latest updates daily" },
    { t: "பிரச்சாரங்கள் Campaigns", d: "இயக்கங்கள் கையெழுத்து இயக்கம்", u: "campaigns.html", k: "campaigns movements signature" },
    { t: "உதவி AI FAQ Assistant", d: "தமிழ் FAQ உதவியாளர்", u: "ai.html", k: "ai assistant faq help chat" },
    { t: "உறுப்பினராக இணைய Join", d: "உறுப்பினர் / தன்னார்வலர் படிவம்", u: "index.html#join", k: "join membership form" },
    { t: "படத்தொகுப்பு Gallery", d: "புகைப்படங்கள்", u: "gallery.html", k: "gallery photos" },
    { t: "இளைஞர் முழக்கம்", d: "இதழ்", u: "ilangarmuzhakkam.html", k: "magazine ilangar muzhakkam" },
    { t: "அமைப்பு சட்டம் Constitution", d: "DYFI அமைப்பு சட்டம்", u: "constitution.html", k: "constitution rules" },
    { t: "கிளை பதிவு App", d: "dyfitamilnadu.org/app", u: "app/", k: "branch app login" },
    { t: "தொடர்புகொள்ள Contact", d: "மாநிலக் குழு அலுவலகம் சென்னை", u: "contact.html", k: "contact address phone" },
    { t: "இரத்ததானம் Blood Donation", d: "இரத்ததான முகாம்", u: "blood-donation.html", k: "blood" },
    { t: "வேலைவாய்ப்பு Employment", d: "வேலை உரிமை", u: "employment.html", k: "employment jobs" },
    { t: "விளையாட்டு Sports Club", d: "விளையாட்டு நிகழ்வுகள்", u: "sports-club.html", k: "sports" }
  ].concat(DISTRICTS.map(function (d, i) {
    return { t: d[0] + " " + d[1], d: "மாவட்டக்குழு " + ("0" + (i + 1)).slice(-2) + " · District unit", u: "districts.html#d" + (i + 1), k: "district " + d[1].toLowerCase() };
  }));
  function initSearch() {
    var input = document.getElementById("siteSearch");
    var out = document.getElementById("searchResults");
    if (!input || !out) return;
    function render(q) {
      q = (q || "").trim().toLowerCase();
      var hits = SEARCH_INDEX.filter(function (x) {
        return !q || (x.t + " " + x.d + " " + x.k).toLowerCase().indexOf(q) !== -1;
      }).slice(0, 40);
      out.innerHTML = hits.length ? hits.map(function (x) {
        return '<a class="search-hit" href="' + esc(x.u) + '"><b>' + esc(x.t) + "</b><span>" + esc(x.d) + "</span></a>";
      }).join("") : '<p class="act-empty">முடிவுகள் இல்லை — வேறு சொல்லில் தேடிப் பாருங்கள்.</p>';
      var n = document.getElementById("searchCount");
      if (n) n.textContent = hits.length + " முடிவுகள்";
    }
    var params = new URLSearchParams(window.location.search);
    if (params.get("q")) input.value = params.get("q");
    render(input.value);
    input.addEventListener("input", function () { render(input.value); });
  }

  /* ---------- 6. District cards + detail modal ---------- */
  function initDistricts() {
    var grid = document.getElementById("districtCards");
    if (!grid) return;
    function norm(n) { return String(n || "").replace(/[\s\-–—]/g, ""); }
    var leaders = {};
    ((window.DYFI_DATA && window.DYFI_DATA.districts) || []).forEach(function (x) { leaders[norm(x.name)] = x; });
    function person(p) {
      if (!p || (!p.name && !p.phone)) return "விரைவில்";
      if (!p.name) return p.phone;
      return p.name + (p.phone ? " · " + p.phone : "");
    }
    function personHtml(p) {
      if (!p || (!p.name && !p.phone)) return "விரைவில்";
      var tel = p.phone ? String(p.phone).replace(/[^0-9+]/g, "") : "";
      return esc(p.name || "") + (p.phone ? (p.name ? " · " : "") + '<a class="dc-phone" href="tel:' + tel + '">' + esc(p.phone) + "</a>" : "");
    }
    function roleLabel(p, fallback) { return (p && p.role) || fallback; }
    function leaderFor(name) { return leaders[norm(name)] || {}; }
    grid.innerHTML = DISTRICTS.map(function (d, i) {
      var code = ("0" + (i + 1)).slice(-2);
      var L = leaderFor(d[0]);
      return '<article tabindex="0" role="button" class="district-card" id="d' + (i + 1) + '" data-district="' + esc(d[0]) + '" data-en="' + esc(d[1]) + '" data-code="' + code + '">'
        + "<span>" + code + "</span><b>" + esc(d[0]) + "</b><small>" + esc(d[1]) + "</small>"
        + '<small class="dc-leader">' + esc(roleLabel(L.president, "தலைவர்")) + ': ' + personHtml(L.president) + "</small>"
        + '<small class="dc-leader">' + esc(roleLabel(L.secretary, "செயலாளர்")) + ': ' + personHtml(L.secretary) + "</small></article>";
    }).join("");
    var filter = document.getElementById("districtFilter");
    if (filter) filter.addEventListener("input", function () {
      var q = filter.value.trim().toLowerCase(), shown = 0;
      grid.querySelectorAll(".district-card").forEach(function (c) {
        var hit = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
        c.hidden = !hit; if (hit) shown++;
      });
      var n = document.getElementById("districtCardCount");
      if (n) n.textContent = shown + " / 41 மாவட்டக்குழுக்கள்";
    });
    var modal = document.getElementById("districtModal");
    function open(card) {
      if (!modal) return;
      document.getElementById("dmTitle").textContent = card.dataset.district + " · " + card.dataset.en;
      document.getElementById("dmCode").textContent = card.dataset.code + " · மாவட்டக்குழு";
      var L = leaderFor(card.dataset.district);
      var dp = document.getElementById("dmPresident"); if (dp) dp.innerHTML = personHtml(L.president);
      var ds = document.getElementById("dmSecretary"); if (ds) ds.innerHTML = personHtml(L.secretary);
      var dpl = document.getElementById("dmPresidentLabel"); if (dpl) dpl.textContent = "மாவட்ட" + (L.president && L.president.role ? " " : "த்") + roleLabel(L.president, "தலைவர்") + ":";
      var dsl = document.getElementById("dmSecretaryLabel"); if (dsl) dsl.textContent = "மாவட்டச்" + roleLabel(L.secretary, "செயலாளர்") + ":";
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      var close = document.getElementById("dmClose"); if (close) close.focus();
    }
    function closeModal() { if (modal) { modal.hidden = true; document.body.style.overflow = ""; } }
    grid.addEventListener("click", function (e) {
      if (e.target.closest("a.dc-phone")) return; var card = e.target.closest(".district-card"); if (card) open(card);
    });
    if (modal) {
      modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
      var cb = document.getElementById("dmClose");
      if (cb) cb.addEventListener("click", closeModal);
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
    }
    if (window.location.hash) {
      var target = document.querySelector(window.location.hash + ".district-card");
      if (target) { target.scrollIntoView({ block: "center" }); open(target); }
    }
  }

  /* ---------- 3. Membership form -> Firestore `members` ---------- */
  function initJoin() {
    var form = document.getElementById("joinForm");
    var notice = document.getElementById("joinNotice");
    if (!form || !notice) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var name = (document.getElementById("jName") || {}).value || "";
      var mobile = ((document.getElementById("jMobile") || {}).value || "").replace(/\D/g, "");
      var district = (document.getElementById("jDistrict") || {}).value || "";
      var age = parseInt((document.getElementById("jAge") || {}).value, 10);
      var area = (document.getElementById("jArea") || {}).value || "";
      function show(html) {
        notice.innerHTML = html; notice.hidden = false;
        notice.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      if (!/^[6-9]\d{9}$/.test(mobile)) { show("<strong>கைபேசி எண்ணைச் சரிபாருங்கள்.</strong><br>10 இலக்க சரியான எண்ணை உள்ளிடுங்கள்."); return; }
      var cfg = (window.DYFI_CONFIG || {}).FIREBASE_CONFIG;
      if (!cfg || !cfg.apiKey || !window.firebase) {
        show("<strong>இப்போது அனுப்ப முடியவில்லை.</strong><br>மாநிலக் குழுவைத் தொடர்பு கொள்ளுங்கள்:  · <a href=\"mailto:info@tndyfi.com\">info@tndyfi.com</a>");
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      if (btn) { btn.disabled = true; btn.textContent = "அனுப்பப்படுகிறது…"; }
      try {
        if (!firebase.apps.length) firebase.initializeApp(cfg);
        firebase.firestore().collection("members").add({
          name: name.trim(), mobile: mobile, district: district, age: age,
          area: area.trim(), source: "website",
          created_at: firebase.firestore.FieldValue.serverTimestamp()
        }).then(function () {
          form.reset();
          show("<strong>நன்றி தோழர்! உங்கள் விவரங்கள் பதிவாகிவிட்டன.</strong><br>" + esc(district) + " மாவட்ட அலகில் இருந்து விரைவில் தொடர்பு கொள்வார்கள்.");
        }).catch(function () {
          show("<strong>அனுப்புவதில் சிக்கல்.</strong><br>சிறிது நேரம் கழித்து முயற்சிக்கவும், அல்லது மாநிலக் குழுவைத் தொடர்பு கொள்ளுங்கள்: ");
        }).finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = "இணைய விண்ணப்பிக்க"; }
        });
      } catch (err) {
        if (btn) { btn.disabled = false; btn.textContent = "இணைய விண்ணப்பிக்க"; }
        show("<strong>அனுப்புவதில் சிக்கல்.</strong><br>மாநிலக் குழுவைத் தொடர்பு கொள்ளுங்கள்: ");
      }
    });
  }

  function init() { injectHeaderTools(); applyLang(lang); if(lang==="en") setGoogleLang(true); initSearch(); initDistricts(); initJoin(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
