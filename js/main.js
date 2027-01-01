// الرئيسية وتشغيل الابليكيشن
const STAR = (() => { const pts = []; for (let i = 0; i < 16; i++) { const r = i % 2 ? 62 : 100, a = (i * Math.PI) / 8; pts.push(`${(110 + r * Math.sin(a)).toFixed(1)},${(110 - r * Math.cos(a)).toFixed(1)}`); } return pts.join(" "); })();
const HERO_ART = `<svg class="art" viewBox="0 0 220 220" aria-hidden="true"><polygon points="${STAR}"/><polygon points="${STAR}" transform="rotate(22.5 110 110) scale(.72) translate(42.8 42.8)"/><circle cx="110" cy="110" r="40"/><circle cx="110" cy="110" r="104" stroke-dasharray="2 6"/></svg>`;

VIEWS.home = async () => {
  const np = S.city ? nextPrayer() : null, now = new Date();
  const hij = new Intl.DateTimeFormat(S.lang === "en" ? "en-u-ca-islamic-umalqura" : "ar-EG-u-ca-islamic-umalqura", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  const due = S.hifz.items.filter((x) => x.due <= ymd()).length;
  const mm = (S.adhkar[27] && S.adhkar[27].d === ymd()) ? Object.keys(S.adhkar[27].n).length : 0;
  view(`<div class="ded-top"><img src="img/hassan-face.jpg" alt="${tt("الحاج حسن اليوسفي", "Al-Hajj Hassan Al-Yousfi")}" width="68" height="68"><p><b>${esc(DED())}</b>${tt("، اللهم ارحمه واغفر له", ". O Allah, have mercy on him and forgive him.")}</p></div>
  <div class="chips" id="lsw" style="justify-content:center;margin:0 0 10px"><button class="chip" data-l="ar" aria-pressed="${S.lang === "ar"}">العربية</button><button class="chip" data-l="en" aria-pressed="${S.lang === "en"}">English</button></div>
  <div class="hero">${HERO_ART}<div class="when">${esc(hij)}</div>
   ${np ? `<div class="big">${esc(np.name)} ${esc(fmt(np.at))}</div><div>${tt("باقي", "in")} ${left(np.at - now)} · ${esc(cityName())}</div>` : `<div class="big">${tt("الحسن", "Al-Hassan")}</div><div>${tt("اختار مدينتك عشان تظهر مواقيت الصلاة", "Choose your city to see prayer times")}</div>`}
   <div class="row2" style="margin-top:12px"><button class="chip" data-go2="${np ? "prayer" : "prayer"}">${np ? tt("كل المواقيت", "All times") : tt("اختار المدينة", "Choose city")}</button><button class="chip" data-go2="qibla">${tt("القبلة", "Qibla")}</button></div></div>
  <div class="grid" style="margin-top:12px">
   <button class="tile" data-go2="read"><svg viewBox="0 0 24 24"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/></svg><b>${tt("كمّل القراءة", "Continue reading")}</b><span>${t("page")} ${AR(S.page)}</span></button>
   <button class="tile" data-dh="27"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg><b>${tt("أذكار الصباح والمساء", "Morning & evening")}</b><span>${mm ? tt(`بدأت ${AR(mm)} ذكر النهارده`, `${mm} started today`) : tt("بعدّاد لكل ذكر", "With a counter")}</span></button>
   <button class="tile" data-go2="hifz"><svg viewBox="0 0 24 24"><path d="M12 3a4 4 0 014 4v5a4 4 0 01-8 0V7a4 4 0 014-4z"/><path d="M5 11a7 7 0 0014 0"/></svg><b>${tt("الحفظ والمراجعة", "Memorise & review")}</b><span>${due ? tt(`${AR(due)} مراجعة النهارده`, `${due} due today`) : tt("تسميع وتصحيح", "Recite and correct")}</span></button>
   <button class="tile" data-go2="tasbih"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/></svg><b>${tt("السبحة", "Tasbih")}</b><span>${tt("النهارده", "Today")}: ${AR(S.tasbih.days[ymd()] || 0)}</span></button>
   <button class="tile" data-go2="hadith"><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/></svg><b>${t("hadith")}</b><span>${tt("البخاري ومسلم", "Bukhari & Muslim")}</span></button>
   <button class="tile" data-go2="ramadan"><svg viewBox="0 0 24 24"><path d="M20 14A8 8 0 1110 4a6 6 0 0010 10z"/></svg><b>${tt("رمضان", "Ramadan")}</b><span>${tt("إمساكية وختمة", "Timetable & khatma")}</span></button></div>
  <h2>${tt("آية النهارده", "Verse of the day")}</h2><div class="card" id="ad"><p class="loading">…</p></div>`);
  $("app").onclick = (e) => { const l = e.target.closest("[data-l]"); if (l) return setLang(l.dataset.l); const g = e.target.closest("[data-go2]"); if (g) return go(g.dataset.go2); const d = e.target.closest("[data-dh]"); if (d) go("dhikr", +d.dataset.dh); };
  try {
    await loadQuran(); if (cur !== "home") return;
    const day = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5) + now.getFullYear() * 7; let n = (day * 2654435761) % 6236, s = 1;
    while (n >= Q.surahs[s - 1].a.length) { n -= Q.surahs[s - 1].a.length; s++; }
    const a = n + 1; if (S.lang === "en") await loadEN();
    $("ad").innerHTML = `<div class="ayah-day">${esc(Q.surahs[s - 1].a[a - 1])} <span class="an">${ARQ(a)}</span></div>${S.lang === "en" && EN ? `<p class="hd-en">${esc(EN.a[s - 1][a - 1])}</p>` : ""}<div class="row2"><span class="mute small sp">${esc(surahName(s))} · ${AR(a)}</span><button class="btn sm alt" id="adO">${tt("افتح بالتفسير", "Open with tafsir")}</button></div>`;
    $("adO").onclick = (e) => { e.stopPropagation(); ayahSheet(s, a); };
  } catch (e) { $("ad").innerHTML = `<p class="mute">${tt("المصحف ما اتحمّلش، افتح الصفحة تاني", "The mushaf didn't load; reopen the page")}</p>`; }
};

function setLang(l) { S.lang = l; if (l === "en") S.showTr = true; save(); applyLook(); go(cur, arg, false); }
function beforeGo(v) { if (cur === "hifz" && v !== "hifz" && mic) stopMic(); }

{
  applyLook();
  $("tabs").onclick = (e) => { const b = e.target.closest("[data-go]"); if (b) go(b.dataset.go); };
  $("back").onclick = goBack;
  $("gear").onclick = () => go("settings");
  $("lang").onclick = () => setLang(S.lang === "en" ? "ar" : "en");
  $("sheetX").onclick = closeSheet;
  $("sheet").onclick = (e) => { if (e.target === $("sheet")) closeSheet(); };
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("sheet").hidden) closeSheet(); });
  addEventListener("hashchange", () => { const v = location.hash.slice(1); if (v && v !== cur && VIEWS[v]) go(v); });
  const v0 = location.hash.slice(1);
  go(VIEWS[v0] && !["read", "hbook", "dhikr", "prophet"].includes(v0) ? v0 : "home", null, false);
  // نسخة الويب المنشورة بتشتغل من غير نت بعد أول فتح (جوه صفحة Claude ده مش متاح)
  if ("serviceWorker" in navigator && !hasClaude()) navigator.serviceWorker.register("sw.js").catch(() => {});
}
