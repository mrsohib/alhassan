// المزيد: السبحة، رمضان، قصص الأنبياء، السيرة، الإذاعة، الإعدادات، المصادر
const ICO = {
  hifz: '<path d="M12 3a4 4 0 014 4v5a4 4 0 01-8 0V7a4 4 0 014-4z"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  tasbih: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/>',
  ramadan: '<path d="M20 14A8 8 0 1110 4a6 6 0 0010 10z"/>',
  prophets: '<path d="M3 20h18M5 20V10l7-6 7 6v10"/><path d="M10 20v-5h4v5"/>',
  seerah: '<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5"/>',
  radio: '<rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="8" cy="14" r="2.5"/><path d="M14 12h4M14 16h4M7 8l10-5"/>',
  qibla: '<circle cx="12" cy="12" r="9"/><path d="M12 4l3 8-3 8-3-8z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h.01"/>',
};
const tile = (go, ar, en, sar, sen) => `<button class="tile" data-go2="${go}"><svg viewBox="0 0 24 24">${ICO[go] || ""}</svg><b>${tt(ar, en)}</b><span>${tt(sar, sen)}</span></button>`;
function tilesClick() { $("app").onclick = (e) => { const g = e.target.closest("[data-go2]"); if (g) go(g.dataset.go2); }; }

VIEWS.more = () => {
  view(`<h1>${t("more")}</h1><div class="grid">
   ${tile("hifz", "الحفظ والمراجعة", "Memorise & review", "تسميع وتصحيح واختبارات", "Recite, correct, test")}
   ${tile("tasbih", "السبحة", "Tasbih", "عدّاد التسبيح", "Dhikr counter")}
   ${tile("ramadan", "رمضان", "Ramadan", "إمساكية وختمة وأدعية", "Timetable, khatma, duas")}
   ${tile("prophets", "قصص الأنبياء", "Prophets", "من القرآن بالتفسير", "From the Quran, with tafsir")}
   ${tile("seerah", "السيرة النبوية", "Seerah", "من البخاري ومسلم", "From Bukhari and Muslim")}
   ${tile("radio", "إذاعات القرآن", "Quran radio", "بث مباشر", "Live streams")}
   ${tile("qibla", "القبلة", "Qibla", "اتجاه الكعبة", "Kaaba direction")}
   ${tile("settings", "الإعدادات", "Settings", "الشكل واللغة والخط", "Look, language, font")}
   ${tile("about", "عن الحسن", "About", "المصادر والرخص", "Sources and licences")}</div>`);
  tilesClick();
};

// ---------- السبحة ----------
const TSB = [["سُبْحَانَ اللَّهِ", "SubhanAllah"], ["الْحَمْدُ لِلَّهِ", "Alhamdulillah"], ["اللَّهُ أَكْبَرُ", "Allahu Akbar"], ["لَا إِلَهَ إِلَّا اللَّهُ", "La ilaha illallah"], ["أَسْتَغْفِرُ اللَّهَ", "Astaghfirullah"], ["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", "SubhanAllahi wa bihamdihi"], ["اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", "Salawat on the Prophet ﷺ"], ["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", "La hawla wa la quwwata illa billah"]];
VIEWS.tasbih = () => {
  const T = S.tasbih, d = ymd(); T.days[d] = T.days[d] || 0;
  view(`<h1>${tt("السبحة", "Tasbih")}</h1>
  <div class="chips" id="tz">${TSB.map(([ar, en], i) => `<button class="chip" data-i="${i}" aria-pressed="${T.i === i}">${esc(S.lang === "en" ? en : ar)}</button>`).join("")}</div>
  <div class="center"><p class="ayah-day" style="font-family:Changa;font-size:24px">${esc(TSB[T.i][0])}</p>
   <button class="bead" id="bd" aria-label="${tt("سبّح", "Count")}"><span id="bn">${AR(T.n)}</span></button>
   <p class="mute">${tt("الهدف", "Goal")}: <span id="bg">${AR(T.n % T.goal)} / ${AR(T.goal)}</span> · ${tt("النهارده", "Today")}: <span id="bt">${AR(T.days[d])}</span></p>
   <div class="chips" style="justify-content:center" id="gl">${[33, 100, 1000].map((g) => `<button class="chip" data-g="${g}" aria-pressed="${T.goal === g}">${AR(g)}</button>`).join("")}<button class="chip" id="z0">${t("reset")}</button></div></div>`);
  const upd = () => { $("bn").textContent = AR(T.n); $("bg").textContent = `${AR(T.n % T.goal)} / ${AR(T.goal)}`; $("bt").textContent = AR(T.days[d]); };
  $("bd").onclick = () => { T.n++; T.days[d]++; save(); upd(); try { navigator.vibrate?.(T.n % T.goal === 0 ? [60, 40, 60] : 10); } catch {} if (T.n % T.goal === 0) toast(tt(`كمّلت ${AR(T.goal)}، تقبّل الله`, `${T.goal} done, may Allah accept`)); };
  $("tz").onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) { T.i = +b.dataset.i; T.n = 0; save(); VIEWS.tasbih(); } };
  $("gl").onclick = (e) => { const b = e.target.closest("[data-g]"); if (b) { T.goal = +b.dataset.g; save(); VIEWS.tasbih(); } if (e.target.id === "z0") { T.n = 0; save(); upd(); } };
};

// ---------- رمضان ----------
const hijri = (d) => { const p = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" }).formatToParts(d); const g = (k) => +p.find((x) => x.type === k).value; return { d: g("day"), m: g("month"), y: g("year") }; };
function ramadanDays() {
  const out = []; const d = new Date(); d.setHours(12, 0, 0, 0);
  for (let i = -31; i < 400 && out.length < 30; i++) { const x = new Date(d.getTime() + i * 864e5), h = hijri(x); if (h.m === 9) out.push([x, h]); else if (out.length) break; }
  return out;
}
VIEWS.ramadan = async () => {
  await hisn();
  const days = ramadanDays(), today = ymd(), inR = days.some(([x]) => ymd(x) === today);
  const fmtD = (x) => x.toLocaleDateString(S.lang === "en" ? "en-GB" : "ar-EG", { weekday: "short", day: "numeric", month: "short" });
  const rows = S.city ? days.map(([x, h]) => { const T = times(x); const imsak = new Date(T.fajr.getTime() - 10 * 6e4); return `<tr class="${ymd(x) === today ? "now" : ""}"><td>${AR(h.d)}</td><td>${esc(fmtD(x))}</td><td>${esc(fmt(imsak))}</td><td>${esc(fmt(T.fajr))}</td><td>${esc(fmt(T.maghrib))}</td></tr>`; }).join("") : "";
  const kh = S.rkhatma[days[0] ? days[0][1].y : 0] || {}; const khN = Object.keys(kh).length;
  view(`<h1>${tt("رمضان", "Ramadan")}</h1>
  <div class="hero" style="min-height:150px"><div class="when">${days.length ? tt(`رمضان ${AR(days[0][1].y)} هـ`, `Ramadan ${days[0][1].y} AH`) : ""}</div><div class="big">${inR ? tt(`اليوم ${AR(days.find(([x]) => ymd(x) === today)[1].d)} من رمضان`, `Day ${days.find(([x]) => ymd(x) === today)[1].d}`) : days.length ? tt(`باقي ${AR(Math.ceil((days[0][0] - new Date()) / 864e5))} يوم`, `${Math.ceil((days[0][0] - new Date()) / 864e5)} days to go`) : ""}</div><div>${tt("التاريخ بتقويم أم القرى، وممكن يفرق يوم حسب رؤية الهلال في بلدك.", "Dates use the Umm al-Qura calendar and may differ by a day locally.")}</div></div>
  <h2>${tt("الإمساكية", "Timetable")}</h2>
  ${S.city ? `<div class="card scroll"><table class="tbl"><tr><th>${tt("اليوم", "Day")}</th><th>${tt("التاريخ", "Date")}</th><th>${tt("الإمساك", "Imsak")}</th><th>${tt("الفجر", "Fajr")}</th><th>${tt("المغرب", "Maghrib")}</th></tr>${rows}</table></div><p class="mute small">${esc(cityName())} · ${tt("الإمساك قبل الفجر بـ١٠ دقايق للاحتياط.", "Imsak is set 10 minutes before Fajr as a precaution.")}</p>` : `<p class="note">${tt("اختار مدينتك من صفحة الصلاة عشان تظهر الإمساكية.", "Choose your city on the Prayer page to see the timetable.")}</p>`}
  <h2>${tt("ختمة رمضان", "Ramadan khatma")} <span class="mute small">${AR(khN)} / ${AR(30)}</span></h2>
  <div class="bar"><i style="width:${(khN / 30) * 100}%"></i></div>
  <div class="chips" id="kh">${Array.from({ length: 30 }, (_, i) => `<button class="chip" data-j="${i + 1}" aria-pressed="${!!kh[i + 1]}">${t("juz")} ${AR(i + 1)}</button>`).join("")}</div>
  <h2>${tt("أدعية وأحاديث", "Duas and hadith")}</h2>
  <div class="list" id="rl">
   ${["دعاء رؤية الهلال", "الدعاء عند إفطار الصائم", "الدعاء إذا أفطر عند أهل بيت", "دعاء الصائم إذا حضر الطعام ولم يفطر", "ما يقول الصائم إذا سابه أحد"].map((n) => HISN.find((x) => x.c === n)).filter(Boolean).map((c) => `<button class="item" data-hisn="${esc(c.c)}"><span class="t"><b>${esc(catName(c))}</b><small>${tt("حصن المسلم", "Hisn al-Muslim")}</small></span></button>`).join("")}
   ${[["b", 30], ["b", 31], ["b", 32], ["b", 33], ["m", 13], ["m", 14]].map(([c, k]) => `<button class="item" data-c="${c}" data-k="${k}"><span class="t"><b data-bn="${c}${k}"></b><small>${esc(tt(COLL[c][0], COLL[c][1]))}</small></span></button>`).join("")}</div>`);
  await hIndex(); document.querySelectorAll("[data-bn]").forEach((el) => { const c = el.dataset.bn[0], k = +el.dataset.bn.slice(1); el.textContent = bookName(c, k); });
  $("kh").onclick = (e) => { const b = e.target.closest("[data-j]"); if (!b || !days[0]) return; const y = days[0][1].y; S.rkhatma[y] = S.rkhatma[y] || {}; const j = b.dataset.j; if (S.rkhatma[y][j]) delete S.rkhatma[y][j]; else S.rkhatma[y][j] = 1; save(); VIEWS.ramadan(); };
  $("rl").onclick = async (e) => { const h = e.target.closest("[data-hisn]"); if (h) { await hisn(); const c = HISN.find((x) => x.c === h.dataset.hisn); if (c) go("dhikr", c.id); } const b = e.target.closest("[data-k]"); if (b) go("hbook", { c: b.dataset.c, k: +b.dataset.k }); };
};

// ---------- قصص الأنبياء ----------
VIEWS.prophets = async () => {
  const P = await getJSON("data/prophets.json");
  view(`<h1>${tt("قصص الأنبياء", "Stories of the Prophets")}</h1><p class="note">${tt("لكل نبي: الآيات اللي اتذكر فيها اسمه في القرآن، وتحت كل آية التفسير الميسر. ومعاها أحاديث الأنبياء من صحيح البخاري.", "For each prophet: the verses that mention him by name, each with Tafsir al-Muyassar, plus the Book of Prophets in Sahih al-Bukhari.")}</p>
  <div class="grid" id="pl">${P.map(([ar, en, v], i) => `<button class="tile" data-i="${i}"><b>${esc(tt(ar, en))}</b><span>${AR(v.length)} ${tt("آية", "verses")}</span></button>`).join("")}</div>
  <div class="card" style="margin-top:12px"><button class="item" id="b60"><span class="t"><b>${tt("كتاب أحاديث الأنبياء", "Book of the Prophets")}</b><small>${tt("صحيح البخاري", "Sahih al-Bukhari")}</small></span></button></div>`);
  $("pl").onclick = (e) => { const b = e.target.closest("[data-i]"); if (b) go("prophet", +b.dataset.i); };
  $("b60").onclick = () => go("hbook", { c: "b", k: 60 });
};
VIEWS.prophet = async (i) => {
  const P = await getJSON("data/prophets.json"); await loadQuran(); if (S.lang === "en") await loadEN();
  const [ar, en, v] = P[i];
  view(`<p class="mute small">${tt("قصص الأنبياء", "Prophets")}</p><h1>${esc(tt(ar, en))}</h1><div class="card ayahs" id="pv"><p class="loading">…</p></div>`);
  const html = await Promise.all(v.map(async ([s, a]) => `<div class="ay" data-s="${s}" data-a="${a}"><div class="mute small">${esc(surahName(s))} · ${AR(a)}</div><div class="ar">${esc(Q.surahs[s - 1].a[a - 1])} <span class="an">${ARQ(a)}</span></div>${S.lang === "en" && EN ? `<div class="tr">${esc(EN.a[s - 1][a - 1])}</div>` : ""}<div class="tf">${esc(await tafsir(s, a).catch(() => ""))}</div></div>`));
  $("pv").innerHTML = html.join("");
  $("pv").onclick = (e) => { const b = e.target.closest("[data-s]"); if (b && e.target.closest(".ar")) go("read", { s: +b.dataset.s, a: +b.dataset.a }); };
};

// ---------- السيرة ----------
VIEWS.seerah = async () => {
  await hIndex();
  const L = [["b", 61], ["b", 62], ["b", 63], ["b", 64], ["b", 1], ["m", 43], ["m", 44], ["m", 32]];
  view(`<h1>${tt("السيرة النبوية", "The Prophet's life ﷺ")}</h1><p class="note">${tt("السيرة هنا من أصح المصادر: كتب المناقب والمغازي في صحيح البخاري وصحيح مسلم، بالترتيب ده تقريباً: بدء الوحي، ثم المناقب، ثم الهجرة ومناقب الأنصار، ثم الغزوات.", "The seerah here comes from the most authentic sources: the books of virtues and expeditions in Bukhari and Muslim.")}</p>
  <div class="list" id="sl">${L.map(([c, k]) => `<button class="item" data-c="${c}" data-k="${k}"><span class="t"><b>${esc(bookName(c, k))}</b><small>${esc(tt(COLL[c][0], COLL[c][1]))} · ${AR(HIDX[c].find((x) => x[0] === k)[3])} ${tt("حديث", "hadith")}</small></span></button>`).join("")}</div>
  <h2>${tt("آيات ذُكر فيها اسمه ﷺ", "Verses naming him ﷺ")}</h2><button class="btn alt" id="mv">${tt("افتحها بالتفسير", "Open with tafsir")}</button>`);
  $("sl").onclick = (e) => { const b = e.target.closest("[data-k]"); if (b) go("hbook", { c: b.dataset.c, k: +b.dataset.k }); };
  $("mv").onclick = async () => { const P = await getJSON("data/prophets.json"); go("prophet", P.length - 1); };
};

// ---------- الإذاعة (من mp3quran.net) ----------
VIEWS.radio = async () => {
  view(`<h1>${tt("إذاعات القرآن", "Quran radio")}</h1><p class="mute" id="rm">${tt("بيجيب الإذاعات…", "Loading stations…")}</p><div class="list" id="rl"></div>`);
  try {
    const r = await fetch(`https://mp3quran.net/api/v3/radios?language=${S.lang === "en" ? "eng" : "ar"}`); const j = await r.json();
    const list = (j.radios || []).filter((x) => typeof x.url === "string" && x.url.startsWith("https://"));
    $("rm").textContent = tt(`${AR(list.length)} إذاعة من موقع mp3quran.net`, `${list.length} stations from mp3quran.net`);
    $("rl").innerHTML = list.map((x, i) => `<button class="item" data-i="${i}"><span class="t"><b>${esc(x.name)}</b></span><span>▷</span></button>`).join("");
    $("rl").onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; const P = $("player"); playing = null; P.src = list[+b.dataset.i].url; P.play().then(() => toast(tt("بيشتغل…", "Playing…"))).catch(() => toast(tt("الإذاعة دي مش شغالة دلوقتي", "This station isn't playing right now"))); };
  } catch { $("rm").textContent = tt("الإذاعات محتاجة نت، وبتشتغل في النسخة المنشورة بس، مش جوه صفحة Claude.", "Radio needs internet and works in the published version, not inside Claude."); }
  $("rl").insertAdjacentHTML("afterend", `<div class="center" style="margin-top:12px"><button class="btn alt" id="stop">${tt("وقّف الصوت", "Stop audio")}</button></div>`);
  $("stop").onclick = () => { const P = $("player"); P.pause(); playing = null; };
};

// ---------- الإعدادات ----------
VIEWS.settings = () => {
  const opt = (id, val, label) => `<button class="chip" data-k="${id}" data-v="${val}" aria-pressed="${String(S[id]) === String(val)}">${label}</button>`;
  view(`<h1>${t("settings")}</h1>
  <div class="card"><h3>${tt("الألوان", "Colours")}</h3><div class="swatches">${[
    ["paper", "ورق المصحف", "Mushaf paper", ["#f3ead6", "#5a3e28", "#a07c3c"]],
    ["olive", "زيتوني وبيج", "Olive & beige", ["#eeede0", "#56633a", "#968552"]],
    ["navy", "كحلي وكريمي", "Navy & cream", ["#f2ede0", "#2c3b55", "#9a8860"]],
    ["night", "ليلي هادي", "Calm night", ["#1d1a17", "#4c4237", "#c3a470"]],
   ].map(([k, ar, en, c]) => `<button class="sw" data-k="skin" data-v="${k}" aria-pressed="${S.skin === k}"><i>${c.map((x) => `<span style="background:${x}"></span>`).join("")}</i><b>${tt(ar, en)}</b></button>`).join("")}</div></div>
  <div class="card"><h3>${tt("اللغة", "Language")}</h3><div class="chips">${opt("lang", "ar", "العربية")}${opt("lang", "en", "English")}</div></div>
  <div class="card"><h3>${tt("حجم خط القرآن في الآيات والتسميع", "Quran font size (verses & recitation)")}</h3><div class="chips">${[22, 26, 30, 34].map((n) => opt("qsize", n, AR(n))).join("")}</div>
   ${Q ? `<p class="ayah-day" style="font-size:${S.qsize}px">${esc(Q.surahs[0].a[1])}</p>` : ""}</div>
  <div class="card"><h3>${tt("القارئ", "Reciter")}</h3><div class="chips">${RECITERS.map(([k, ar, en]) => opt("reciter", k, esc(tt(ar, en)))).join("")}</div><p class="mute small">${tt("التلاوات من everyayah.com ومحتاجة نت.", "Recitations stream from everyayah.com and need internet.")}</p></div>
  <div class="card"><h3>${tt("بياناتك", "Your data")}</h3><p class="mute small">${tt("كل تقدّمك متخزن على الجهاز ده بس، من غير حساب. تقدر تنسخ نسخة احتياطية وتلزقها على جهاز تاني.", "Everything stays on this device, no account. Copy a backup to paste on another device.")}</p>
   <div class="row2"><button class="btn alt" id="bk">${tt("انسخ نسخة احتياطية", "Copy backup")}</button><button class="btn alt" id="rsT">${tt("رجّع نسخة", "Restore")}</button></div><textarea id="rsX" hidden style="width:100%;min-height:90px;margin-top:8px;border-radius:12px;border:1px solid var(--line);background:var(--card);padding:8px"></textarea></div>`);
  $("app").onclick = (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k; S[k] = k === "qsize" ? +b.dataset.v : b.dataset.v; if (k === "lang" && S.lang === "en") S.showTr = true; save(); applyLook(); VIEWS.settings(); };
  $("bk").onclick = (e) => { e.stopPropagation(); copyText(JSON.stringify(S)); };
  $("rsT").onclick = (e) => { e.stopPropagation(); const x = $("rsX"); if (x.hidden) { x.hidden = false; x.placeholder = tt("الزق النسخة هنا ودوس «رجّع نسخة» تاني", "Paste the backup and tap Restore again"); return; } try { const o = JSON.parse(x.value); if (typeof o !== "object" || !o) throw 0; S = Object.assign(structuredClone(DEF), o); save(); applyLook(); toast(t("saved")); VIEWS.settings(); } catch { toast(tt("النسخة دي مش سليمة", "That backup isn't valid")); } };
};

// ---------- عن الابليكيشن ----------
VIEWS.about = async () => {
  await loadQuran().catch(() => {});
  view(`<h1>${tt("عن الحسن", "About Al-Hassan")}</h1>
  ${Q ? `<p class="ayah-day">${esc(Q.surahs[17].a[45])}</p><p class="mute small">سورة الكهف · ${ARQ(46)}</p>` : ""}
  <div class="ded-top"><img src="img/hassan-face.jpg" alt="" width="68" height="68"><p><b>${esc(DED())}</b>${tt("، اللهم ارحمه واغفر له", ". O Allah, have mercy on him and forgive him.")}</p></div>
  <p>${tt("ابليكيشن مجاني ومن غير إعلانات، صدقة جارية. مفيش حساب، وكل تقدمك على جهازك بس. مبني على ابليكيشن الباقيات بنفس المحتوى.", "Free, no ads, a sadaqa jariya. No account; your progress stays on your device. Built on the Al-Baqiyat app, same content.")}</p>
  <div class="card"><h3>${tt("المصادر", "Sources")}</h3><ul>
   <li>${tt("نص القرآن: مصحف مجمع الملك فهد برواية حفص بالرسم العثماني (quran-json، رخصة CC BY-SA 4.0)، وخط KFGQPC Uthmanic Script HAFS من المجمع.", "Quran text: King Fahd Complex mushaf, Hafs, Uthmani script (quran-json, CC BY-SA 4.0), KFGQPC HAFS font.")}</li>
   <li>${tt("ترتيب الصفحات والسطور: بيانات quran-qcf4 (MIT)، والأجزاء من quran-meta (MIT).", "Page layout: quran-qcf4 data (MIT); juz: quran-meta (MIT).")}</li>
   <li>${tt("التفسير الميسر: مجمع الملك فهد، عبر مشروع tafsir_api (MIT) من qul.tarteel.ai.", "Tafsir al-Muyassar: King Fahd Complex, via tafsir_api (MIT) from qul.tarteel.ai.")}</li>
   <li>${tt("الترجمة الإنجليزية: Saheeh International عبر tanzil.net.", "English translation: Saheeh International via tanzil.net.")}</li>
   <li>${tt("صحيح البخاري وصحيح مسلم بالعربي والإنجليزي: hadith-api (ملكية عامة).", "Sahih al-Bukhari and Sahih Muslim, Arabic and English: hadith-api (public domain).")}</li>
   <li>${tt("حصن المسلم للشيخ سعيد القحطاني: Islamic-Pro-azkar-API (MIT).", "Hisn al-Muslim by Sa'id al-Qahtani: Islamic-Pro-azkar-API (MIT).")}</li>
   <li>${tt("مواقيت الصلاة: مكتبة adhan (MIT). التسميع: نموذج Tilawa v6 (MIT) نفس محرك إتقان.", "Prayer times: adhan (MIT). Recitation: Tilawa v6 (MIT), the same engine as Itqan.")}</li>
   <li>${tt("التلاوات: everyayah.com. الإذاعات: mp3quran.net.", "Recitations: everyayah.com. Radio: mp3quran.net.")}</li>
   <li>${tt("الخط: Changa (SIL OFL 1.1).", "UI font: Changa (SIL OFL 1.1).")}</li></ul>
   <p class="mute small">${tt("نصوص الرخص كاملة في مجلد LICENSES مع ملفات الابليكيشن.", "Full licence texts are in the LICENSES folder.")}</p></div>`);
};
