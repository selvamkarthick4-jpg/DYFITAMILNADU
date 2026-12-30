/* DYFI Tamil Nadu leadership data — the ONLY place to edit names, photos and phone numbers.
   Person: { name, role, phone, photo }  ·  phone: show exactly as written (spaces/hyphens allowed); leave "" if not available (call + WhatsApp icons are then hidden)
   photo: image path; leave "" to use assets/images/profile.png
   Districts: { name, president:{name,phone,photo}, secretary:{name,phone,photo} } — leave name "" to show "விவரம் விரைவில் புதுப்பிக்கப்படும்" */
window.DYFI_DATA = {
  stateLeadership: [
    { name: "செல்வராஜ்", role: "மாநில தலைவர்", phone: "82205 54826", photo: "assets/images/Map/selva.webp" },
    { name: "எஸ்.கார்த்திக்", role: "மாநில செயலாளர்", phone: "95976 12301", photo: "assets/images/Map/karthi.webp" },
    { name: "தீ.சந்துரு", role: "மாநில பொருளாளர்", phone: "9884512215", photo: "assets/images/Map/chandru.webp" },
    { name: "ஆர்.அபிராமி", role: "மாநில துணைத்தலைவர்", phone: "94444 48030", photo: "assets/images/Map/abirami.webp" }
  ],
  stateExecutive: [
    { name: "கோ. அரவிந்தசாமி", role: "மாநில செயற்குழு உறுப்பினர்", phone: "97514 13188", photo: "assets/images/Map/aravind.webp" }
  ],
  districts: [
    { name: "திருவள்ளூர்", president: { name: "மதன் குமார்", phone: "733-9472767", photo: "" }, secretary: { name: "விநாயகமூர்த்தி", phone: "97101 83466", photo: "" } },
    { name: "வடசென்னை", president: { name: "விஜயகுமார்", phone: "99405 68563", photo: "" }, secretary: { name: "நித்யராஜ்", phone: "99622 12958", photo: "" } },
    { name: "மத்தியசென்னை", president: { name: "அருண்குமார்", phone: "9787786902", photo: "" }, secretary: { name: "பார்த்திபன்", phone: "9943072393", photo: "" } },
    { name: "தென்சென்னை", president: { name: "குமரன்", phone: "73053 22532", photo: "" }, secretary: { name: "சந்துரு", phone: "9884512215", photo: "" } },
    { name: "காஞ்சிபுரம்", president: { name: "சூர்யபாரதி", phone: "88708 92114", photo: "" }, secretary: { name: "கோகுலபாரதி", phone: "93619 20932", photo: "" } },
    { name: "செங்கல்பட்டு", president: { name: "ஜீவானந்தம்", phone: "95859 20129", photo: "" }, secretary: { name: "சதீஷ்குமார்", phone: "94446 96479", photo: "" } },
    { name: "ராணிப்பேட்டை", president: { name: "கலைவாணன்", phone: "90479 78575", photo: "" }, secretary: { name: "சிவராமகிருஷ்ணன்", phone: "93445 64060", photo: "" } },
    { name: "வேலூர்-திருப்பத்தூர்", president: { name: "சூர்யா", phone: "94860 56770", photo: "" }, secretary: { name: "வெங்கடேசன்", phone: "86680 06110", photo: "" } },
    { name: "விழுப்புரம்", president: { name: "பிரகாஷ்", phone: "87547 86893", photo: "" }, secretary: { name: "அறிவழகன்", phone: "96776 74944", photo: "" } },
    { name: "கள்ளக்குறிச்சி", president: { name: "சதீஷ்", phone: "99528 00372", photo: "" }, secretary: { name: "சிவகுமார்", phone: "84893 29338", photo: "" } },
    { name: "திருவண்ணாமலை", president: { name: "தமிழ்செல்வன்", phone: "96265 81462", photo: "" }, secretary: { name: "பிரகாஷ்", phone: "81899 28020", photo: "" } },
    { name: "கடலூர்", president: { name: "வினோத்", phone: "9028518986", photo: "" }, secretary: { name: "சின்னதம்பி", phone: "6381996636", photo: "" } },
    { name: "அரியலூர்", president: { role: "ஒருங்கிணைப்பாளர்", name: "குணா", phone: "84893 06359", photo: "" }, secretary: { name: "", phone: "", photo: "" } },
    { name: "பெரம்பலூர்", president: { role: "ஒருங்கிணைப்பாளர்", name: "ராமகிருஷ்ணன்", phone: "63832 79162", photo: "" }, secretary: { name: "", phone: "", photo: "" } },
    { name: "திருச்சி மாநகர்", president: { name: "சந்தோஷ்", phone: "95004 27421", photo: "" }, secretary: { name: "சேதுபதி", phone: "95850 82788", photo: "" } },
    { name: "திருச்சி புறநகர்", president: { name: "சத்தியராஜ்", phone: "91596 13153", photo: "" }, secretary: { name: "பாலகுமார்", phone: "82203 97071", photo: "" } },
    { name: "தஞ்சாவூர்", president: { name: "அர்ஜுன்", phone: "6385-351279", photo: "" }, secretary: { name: "அருளரசன்", phone: "99423 79985", photo: "" } },
    { name: "திருவாரூர்", president: { name: "ஆனந்த்", phone: "77081 89122", photo: "" }, secretary: { name: "பாலா", phone: "97913 93197", photo: "" } },
    { name: "மயிலாடுதுறை", president: { name: "கவியரசன்", phone: "81488 55037", photo: "" }, secretary: { name: "ஐயப்பன்", phone: "99435 39913", photo: "" } },
    { name: "நாகப்பட்டினம்", president: { name: "ஜோதிபாசு", phone: "90473 93867", photo: "" }, secretary: { name: "அருள்தாஸ்", phone: "87541 19991", photo: "" } },
    { name: "புதுக்கோட்டை", president: { name: "ஜனார்தனன்", phone: "93854 90408", photo: "" }, secretary: { name: "மகாதீர்", phone: "8248066363", photo: "" } },
    { name: "சிவகங்கை", president: { name: "சத்தியசீலன்", phone: "90922 86478", photo: "" }, secretary: { name: "சேவுகப்பெருமாள்", phone: "80155 11978", photo: "" } },
    { name: "ராமநாதபுரம்", president: { name: "ராகுல்", phone: "88705 25144", photo: "" }, secretary: { name: "மாரிக்குமார்", phone: "93422 42984", photo: "" } },
    { name: "மதுரை மாநகர்", president: { name: "செல்வராஜ்", phone: "90803 57101", photo: "" }, secretary: { name: "வேல்தேவா", phone: "81221 34909", photo: "" } },
    { name: "மதுரை புறநகர்", president: { name: "கருப்பசாமி", phone: "73731 51540", photo: "" }, secretary: { name: "தமிழரசன்", phone: "6380-777232", photo: "" } },
    { name: "விருதுநகர்", president: { name: "தீபக்", phone: "98947 85828", photo: "" }, secretary: { name: "பரமேஸ்வரன்", phone: "97916 64063", photo: "" } },
    { name: "திண்டுக்கல்", president: { name: "ரஞ்சித் சேகுவேரா", phone: "97894 46155", photo: "" }, secretary: { name: "முகேஷ்", phone: "7358-830032", photo: "" } },
    { name: "தேனி", president: { name: "விக்னேஷ்", phone: "88700 72622", photo: "" }, secretary: { name: "நாகராஜ்", phone: "97874 74236", photo: "" } },
    { name: "தென்காசி", president: { name: "கல்யாண சுந்தரம்", phone: "82489 63674", photo: "" }, secretary: { name: "", phone: "", photo: "" } },
    { name: "திருநெல்வேலி", president: { name: "", phone: "", photo: "" }, secretary: { name: "", phone: "", photo: "" } },
    { name: "தூத்துக்குடி", president: { name: "நேசமணி", phone: "755-0308826", photo: "" }, secretary: { name: "தினேஷ்குமார்", phone: "7402-391977", photo: "" } },
    { name: "கன்னியாகுமரி", president: { name: "ரெத்தீஷ்", phone: "6383-755841", photo: "" }, secretary: { name: "விஷ்ணுகுமார்", phone: "90034 55597", photo: "" } },
    { name: "கரூர்", president: { name: "சதீஸ்", phone: "86672 33381", photo: "" }, secretary: { name: "சிவா", phone: "93632 20069", photo: "" } },
    { name: "சேலம்", president: { role: "ஒருங்கிணைப்பாளர்", name: "", phone: "80569 06651", photo: "" }, secretary: { name: "", phone: "", photo: "" } },
    { name: "நாமக்கல்", president: { name: "மௌலி", phone: "", photo: "" }, secretary: { name: "சரவணன்", phone: "85081 17541", photo: "" } },
    { name: "ஈரோடு", president: { name: "", phone: "", photo: "" }, secretary: { name: "விஸ்வநாதன்", phone: "94868 33411", photo: "" } },
    { name: "திருப்பூர்", president: { name: "நிருபன் சக்கரவர்த்தி", phone: "8695969787", photo: "" }, secretary: { name: "பாலமுரளி", phone: "98431 26224", photo: "" } },
    { name: "கோயம்பத்தூர்", president: { name: "ராஜா", phone: "80564 44614", photo: "" }, secretary: { name: "தினேஷ்ராஜா", phone: "8189802073", photo: "" } },
    { name: "நீலகிரி", president: { name: "மணி", phone: "97875 01742", photo: "" }, secretary: { name: "ரவிக்குமார்", phone: "99430 59277", photo: "" } },
    { name: "தர்மபுரி", president: { name: "குறளரசன்", phone: "75981 65373", photo: "" }, secretary: { name: "கோவிந்தசாமி", phone: "94444 25498", photo: "" } },
    { name: "கிருஷ்ணகிரி", president: { name: "நஞ்சா ரெட்டி", phone: "96062 30818", photo: "" }, secretary: { name: "இளவரசன்", phone: "97502 97544", photo: "" } }
  ]
};
