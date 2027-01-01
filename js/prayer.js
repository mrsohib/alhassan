// مواقيت الصلاة (بتتحسب على الجهاز بمكتبة adhan) والقبلة
const CITIES = [
  ["القاهرة", "Cairo", 30.0444, 31.2357, "Africa/Cairo", "Egyptian"], ["الجيزة", "Giza", 30.0131, 31.2089, "Africa/Cairo", "Egyptian"],
  ["الإسكندرية", "Alexandria", 31.2001, 29.9187, "Africa/Cairo", "Egyptian"], ["المنصورة", "Mansoura", 31.0409, 31.3785, "Africa/Cairo", "Egyptian"],
  ["طنطا", "Tanta", 30.7865, 31.0004, "Africa/Cairo", "Egyptian"], ["الزقازيق", "Zagazig", 30.5877, 31.502, "Africa/Cairo", "Egyptian"],
  ["بنها", "Banha", 30.466, 31.1848, "Africa/Cairo", "Egyptian"], ["شبين الكوم", "Shibin El Kom", 30.559, 31.01, "Africa/Cairo", "Egyptian"],
  ["دمنهور", "Damanhur", 31.0341, 30.4682, "Africa/Cairo", "Egyptian"], ["كفر الشيخ", "Kafr El Sheikh", 31.1107, 30.9388, "Africa/Cairo", "Egyptian"],
  ["دمياط", "Damietta", 31.4175, 31.8144, "Africa/Cairo", "Egyptian"], ["بورسعيد", "Port Said", 31.2653, 32.3019, "Africa/Cairo", "Egyptian"],
  ["الإسماعيلية", "Ismailia", 30.5965, 32.2715, "Africa/Cairo", "Egyptian"], ["السويس", "Suez", 29.9668, 32.5498, "Africa/Cairo", "Egyptian"],
  ["الفيوم", "Faiyum", 29.3084, 30.8428, "Africa/Cairo", "Egyptian"], ["بني سويف", "Beni Suef", 29.0661, 31.0994, "Africa/Cairo", "Egyptian"],
  ["المنيا", "Minya", 28.0871, 30.7618, "Africa/Cairo", "Egyptian"], ["أسيوط", "Asyut", 27.1783, 31.1859, "Africa/Cairo", "Egyptian"],
  ["سوهاج", "Sohag", 26.5591, 31.6957, "Africa/Cairo", "Egyptian"], ["قنا", "Qena", 26.1551, 32.716, "Africa/Cairo", "Egyptian"],
  ["الأقصر", "Luxor", 25.6872, 32.6396, "Africa/Cairo", "Egyptian"], ["أسوان", "Aswan", 24.0889, 32.8998, "Africa/Cairo", "Egyptian"],
  ["الغردقة", "Hurghada", 27.2579, 33.8116, "Africa/Cairo", "Egyptian"], ["شرم الشيخ", "Sharm El Sheikh", 27.9158, 34.33, "Africa/Cairo", "Egyptian"],
  ["مرسى مطروح", "Marsa Matruh", 31.3543, 27.2373, "Africa/Cairo", "Egyptian"], ["العريش", "Arish", 31.1313, 33.7984, "Africa/Cairo", "Egyptian"],
  ["مكة المكرمة", "Makkah", 21.4225, 39.8262, "Asia/Riyadh", "UmmAlQura"], ["المدينة المنورة", "Madinah", 24.4672, 39.6111, "Asia/Riyadh", "UmmAlQura"],
  ["الرياض", "Riyadh", 24.7136, 46.6753, "Asia/Riyadh", "UmmAlQura"], ["جدة", "Jeddah", 21.4858, 39.1925, "Asia/Riyadh", "UmmAlQura"],
  ["دبي", "Dubai", 25.2048, 55.2708, "Asia/Dubai", "Dubai"], ["أبوظبي", "Abu Dhabi", 24.4539, 54.3773, "Asia/Dubai", "Dubai"],
  ["الكويت", "Kuwait City", 29.3759, 47.9774, "Asia/Kuwait", "Kuwait"], ["الدوحة", "Doha", 25.2854, 51.531, "Asia/Qatar", "Qatar"],
  ["عمّان", "Amman", 31.9539, 35.9106, "Asia/Amman", "MuslimWorldLeague"], ["القدس", "Jerusalem", 31.7683, 35.2137, "Asia/Jerusalem", "MuslimWorldLeague"],
  ["بيروت", "Beirut", 33.8938, 35.5018, "Asia/Beirut", "MuslimWorldLeague"], ["دمشق", "Damascus", 33.5138, 36.2765, "Asia/Damascus", "MuslimWorldLeague"],
  ["بغداد", "Baghdad", 33.3152, 44.3661, "Asia/Baghdad", "MuslimWorldLeague"], ["الخرطوم", "Khartoum", 15.5007, 32.5599, "Africa/Khartoum", "Egyptian"],
  ["طرابلس", "Tripoli", 32.8872, 13.1913, "Africa/Tripoli", "MuslimWorldLeague"], ["تونس", "Tunis", 36.8065, 10.1815, "Africa/Tunis", "MuslimWorldLeague"],
  ["الجزائر", "Algiers", 36.7538, 3.0588, "Africa/Algiers", "MuslimWorldLeague"], ["الرباط", "Rabat", 34.0209, -6.8416, "Africa/Casablanca", "MuslimWorldLeague"],
  ["الدار البيضاء", "Casablanca", 33.5731, -7.5898, "Africa/Casablanca", "MuslimWorldLeague"], ["إسطنبول", "Istanbul", 41.0082, 28.9784, "Europe/Istanbul", "Turkey"],
  ["لندن", "London", 51.5074, -0.1278, "Europe/London", "MoonsightingCommittee"], ["نيويورك", "New York", 40.7128, -74.006, "America/New_York", "NorthAmerica"],
];
const METHODS = [["Egyptian", "الهيئة المصرية العامة للمساحة", "Egyptian General Authority"], ["UmmAlQura", "أم القرى (مكة)", "Umm al-Qura"], ["MuslimWorldLeague", "رابطة العالم الإسلامي", "Muslim World League"],
  ["Karachi", "جامعة العلوم الإسلامية بكراتشي", "Karachi"], ["Dubai", "دبي", "Dubai"], ["Kuwait", "الكويت", "Kuwait"], ["Qatar", "قطر", "Qatar"],
  ["Turkey", "تركيا", "Turkey (Diyanet)"], ["NorthAmerica", "أمريكا الشمالية (ISNA)", "ISNA"], ["MoonsightingCommittee", "لجنة رؤية الهلال", "Moonsighting Committee"], ["Singapore", "سنغافورة", "Singapore"]];
const PR = [["fajr", "الفجر", "Fajr"], ["sunrise", "الشروق", "Sunrise"], ["dhuhr", "الظهر", "Dhuhr"], ["asr", "العصر", "Asr"], ["maghrib", "المغرب", "Maghrib"], ["isha", "العشاء", "Isha"]];
const KAABA = [21.4225, 39.8262];

function times(date = new Date()) {
  if (!S.city || !self.adhan) return null;
  const p = (adhan.CalculationMethod[S.method] || adhan.CalculationMethod.Egyptian)();
  p.madhab = S.madhab === "Hanafi" ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
  return new adhan.PrayerTimes(new adhan.Coordinates(S.city.lat, S.city.lng), date, p);
}
const fmt = (d) => d.toLocaleTimeString(S.lang === "en" ? "en-GB" : "ar-EG", { hour: "numeric", minute: "2-digit", timeZone: S.city?.tz || undefined });
const cityName = () => (S.city ? (S.lang === "en" ? S.city.en || S.city.ar : S.city.ar) : "");
function nextPrayer() {
  const now = new Date(); let T = times(now); if (!T) return null;
  for (const [k, ar, en] of PR) if (k !== "sunrise" && T[k] > now) return { k, name: tt(ar, en), at: T[k] };
  T = times(new Date(now.getTime() + 864e5)); return { k: "fajr", name: tt("الفجر", "Fajr"), at: T.fajr };
}
function left(ms) { const m = Math.max(0, Math.round(ms / 6e4)); const h = Math.floor(m / 60), mm = m % 60; return h ? tt(`${AR(h)} ساعة و${AR(mm)} دقيقة`, `${h}h ${mm}m`) : tt(`${AR(mm)} دقيقة`, `${mm} min`); }

VIEWS.prayer = () => {
  if (!S.city) return cityPicker();
  const T = times(), np = nextPrayer(), now = new Date();
  const hij = new Intl.DateTimeFormat(S.lang === "en" ? "en-u-ca-islamic-umalqura" : "ar-EG-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(now);
  view(`<h1>${t("prayer")}</h1>
  <div class="hero" style="min-height:170px"><div class="when">${esc(cityName())} · ${esc(hij)}</div><div class="big">${esc(np.name)} ${esc(fmt(np.at))}</div><div>${tt("باقي", "in")} ${left(np.at - now)}</div></div>
  <div class="card" style="margin-top:12px"><table class="tbl">${PR.map(([k, ar, en]) => `<tr class="${np.k === k ? "now" : ""}"><td>${tt(ar, en)}</td><td style="text-align:end">${esc(fmt(T[k]))}</td></tr>`).join("")}</table></div>
  <div class="card"><div class="row2"><div class="sp"><b>${tt("تنبيه وقت الصلاة", "Prayer-time alert")}</b><br><span class="mute small">${tt("نغمة هادية وقت كل صلاة طول ما الابليكيشن مفتوح", "A soft tone at each prayer while the app is open")}</span></div><button class="chip" id="al" aria-pressed="${S.alarm}">${S.alarm ? tt("شغّال", "On") : tt("مقفول", "Off")}</button></div></div>
  <div class="grid"><button class="tile" id="qb"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 4l3 8-3 8-3-8z"/></svg><b>${tt("القبلة", "Qibla")}</b><span>${tt("اتجاه الكعبة من مكانك", "Direction of the Kaaba")}</span></button>
  <button class="tile" id="ch"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><b>${tt("غيّر المدينة", "Change city")}</b><span>${esc(cityName())}</span></button></div>
  <div class="field" style="margin-top:12px"><label for="me">${tt("طريقة الحساب", "Calculation method")}</label><select id="me">${METHODS.map(([k, ar, en]) => `<option value="${k}"${S.method === k ? " selected" : ""}>${esc(tt(ar, en))}</option>`).join("")}</select></div>
  <div class="field"><label for="md">${tt("العصر", "Asr")}</label><select id="md"><option value="Shafi"${S.madhab !== "Hanafi" ? " selected" : ""}>${tt("الجمهور (شافعي ومالكي وحنبلي)", "Standard (Shafi, Maliki, Hanbali)")}</option><option value="Hanafi"${S.madhab === "Hanafi" ? " selected" : ""}>${tt("حنفي", "Hanafi")}</option></select></div>
  <p class="mute small">${tt("المواقيت بتتحسب على جهازك بالحساب الفلكي، وممكن تختلف دقيقة أو اتنين عن إمساكية بلدك.", "Times are calculated on your device and may differ by a minute or two from local timetables.")}</p>`);
  $("al").onclick = () => { S.alarm = !S.alarm; save(); if (S.alarm) { beep(); toast(tt("هتسمع النغمة دي وقت كل صلاة", "You'll hear this tone at each prayer")); } VIEWS.prayer(); };
  $("qb").onclick = () => go("qibla"); $("ch").onclick = () => cityPicker();
  $("me").onchange = (e) => { S.method = e.target.value; save(); VIEWS.prayer(); };
  $("md").onchange = (e) => { S.madhab = e.target.value; save(); VIEWS.prayer(); };
};

function cityPicker() {
  view(`<h1>${tt("اختار مدينتك", "Choose your city")}</h1>
  <button class="btn" id="gl">${tt("استخدم مكاني الحالي", "Use my location")}</button><p class="mute small" id="gm"></p>
  <input type="search" id="cq" placeholder="${tt("دوّر على مدينة", "Search a city")}"><div class="list" id="cl" style="margin-top:10px"></div>
  <details class="card" style="margin-top:12px"><summary>${tt("مدينتي مش موجودة", "My city isn't listed")}</summary>
   <p class="mute small">${tt("اكتب خط العرض وخط الطول (من خرائط جوجل مثلاً).", "Enter latitude and longitude (e.g. from Google Maps).")}</p>
   <div class="row2"><input type="number" step="0.0001" id="la" placeholder="${tt("خط العرض", "Latitude")}"><input type="number" step="0.0001" id="lo" placeholder="${tt("خط الطول", "Longitude")}"><button class="btn" id="ok">${tt("احفظ", "Save")}</button></div></details>`);
  const draw = (f = "") => { const q = norm(f).toLowerCase(); $("cl").innerHTML = CITIES.map((c, i) => ({ c, i })).filter(({ c }) => !q || norm(c[0]).includes(q) || c[1].toLowerCase().includes(q)).map(({ c, i }) => `<button class="item" data-i="${i}"><span class="t"><b>${esc(tt(c[0], c[1]))}</b></span></button>`).join(""); };
  draw(); $("cq").oninput = (e) => draw(e.target.value);
  $("cl").onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; const c = CITIES[+b.dataset.i]; S.city = { ar: c[0], en: c[1], lat: c[2], lng: c[3], tz: c[4] }; S.method = c[5]; save(); go("prayer", null, false); };
  $("ok").onclick = () => { const la = parseFloat($("la").value), lo = parseFloat($("lo").value); if (!(Math.abs(la) <= 90 && Math.abs(lo) <= 180)) return toast(tt("الأرقام دي مش مظبوطة", "Those numbers aren't valid")); S.city = { ar: tt("مكاني", "My place"), en: "My place", lat: la, lng: lo, tz: null }; save(); go("prayer", null, false); };
  $("gl").onclick = () => {
    $("gm").textContent = tt("بيحدد مكانك…", "Finding you…");
    if (!navigator.geolocation) return ($("gm").textContent = tt("تحديد المكان مش متاح هنا، اختار مدينتك من القايمة", "Location isn't available here, pick your city"));
    navigator.geolocation.getCurrentPosition((p) => { S.city = { ar: tt("مكاني", "My place"), en: "My place", lat: +p.coords.latitude.toFixed(4), lng: +p.coords.longitude.toFixed(4), tz: null }; save(); go("prayer", null, false); },
      () => { $("gm").textContent = tt("مقدرتش أعرف مكانك هنا، اختار مدينتك من القايمة", "Couldn't get your location here, pick your city from the list"); }, { timeout: 10000 });
  };
}

// نغمة التنبيه (مش صوت أذان مسجّل)
let actx = null;
function beep() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const notes = [659, 784, 880, 784]; let tm = actx.currentTime;
    for (const f of notes) { const o = actx.createOscillator(), g = actx.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(0, tm); g.gain.linearRampToValueAtTime(0.25, tm + 0.05); g.gain.linearRampToValueAtTime(0, tm + 0.7); o.connect(g).connect(actx.destination); o.start(tm); o.stop(tm + 0.75); tm += 0.6; }
  } catch {}
}
let lastAlarm = "";
setInterval(() => {
  if (!S.alarm || !S.city) return; const T = times(); const now = Date.now();
  for (const [k, ar, en] of PR) { if (k === "sunrise") continue; const d = now - T[k].getTime(); const id = ymd() + k; if (d >= 0 && d < 90e3 && lastAlarm !== id) { lastAlarm = id; beep(); toast(tt(`حان الآن موعد صلاة ${ar}`, `It's time for ${en}`)); } }
}, 20e3);

// ---------- القبلة ----------
function bearing([la1, lo1], [la2, lo2]) {
  const r = Math.PI / 180, y = Math.sin((lo2 - lo1) * r) * Math.cos(la2 * r), x = Math.cos(la1 * r) * Math.sin(la2 * r) - Math.sin(la1 * r) * Math.cos(la2 * r) * Math.cos((lo2 - lo1) * r);
  return (Math.atan2(y, x) / r + 360) % 360;
}
function distKm([la1, lo1], [la2, lo2]) { const r = Math.PI / 180, a = Math.sin((la2 - la1) * r / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin((lo2 - lo1) * r / 2) ** 2; return 6371 * 2 * Math.asin(Math.sqrt(a)); }
let orientOn = null;
VIEWS.qibla = () => {
  if (!S.city) return cityPicker();
  const me = [S.city.lat, S.city.lng], b = bearing(me, KAABA), km = Math.round(distKm(me, KAABA));
  const ticks = Array.from({ length: 72 }, (_, i) => { const a = i * 5, L = i % 18 === 0 ? 14 : i % 2 ? 5 : 9; return `<line x1="150" y1="12" x2="150" y2="${12 + L}" transform="rotate(${a} 150 150)" stroke-width="${i % 18 ? 1.2 : 2.5}"/>`; }).join("");
  view(`<h1>${tt("القبلة", "Qibla")}</h1>
  <p>${tt(`من ${esc(cityName())}: القبلة على زاوية`, `From ${esc(cityName())}: the qibla is at`)} <b>${AR(Math.round(b))}°</b> ${tt("من الشمال ناحية الشرق، والمسافة لمكة حوالي", "clockwise from north, about")} ${AR(km.toLocaleString("en"))} ${tt("كم.", "km to Makkah.")}</p>
  <div class="compass"><svg viewBox="0 0 300 300" id="dial" style="transition:transform .2s"><circle cx="150" cy="150" r="140" fill="var(--card)" stroke="var(--line)" stroke-width="2"/><g stroke="var(--mute)">${ticks}</g>
   <text x="150" y="48" text-anchor="middle" font-size="22" fill="var(--bad)" stroke="none" font-weight="700">${tt("ش", "N")}</text>
   <g transform="rotate(${b} 150 150)"><path d="M150 40 L166 150 L150 136 L134 150 Z" fill="var(--acc)" stroke="none"/><rect x="138" y="58" width="24" height="24" rx="3" fill="var(--ink)" stroke="var(--acc)" stroke-width="2"/></g>
   <circle cx="150" cy="150" r="8" fill="var(--main2)" stroke="none"/></svg></div>
  <div class="center"><button class="btn" id="live">${tt("شغّل البوصلة على الموبايل", "Start live compass")}</button><p class="mute small" id="lm">${tt("من غير البوصلة: خلّي الشمال فوق، والسهم الذهبي يشاور على القبلة.", "Without the compass: hold north at the top and follow the gold arrow.")}</p></div>`);
  $("live").onclick = async () => {
    try { if (window.DeviceOrientationEvent?.requestPermission) { const r = await DeviceOrientationEvent.requestPermission(); if (r !== "granted") throw 0; } } catch { $("lm").textContent = tt("البوصلة مش متاحة هنا، استخدم الشمال والسهم", "The compass isn't available here; use north and the arrow"); return; }
    let got = false;
    if (orientOn) removeEventListener("deviceorientationabsolute", orientOn), removeEventListener("deviceorientation", orientOn);
    orientOn = (e) => { const h = e.webkitCompassHeading ?? (e.absolute || e.type === "deviceorientationabsolute" ? 360 - e.alpha : null); if (h == null || !$("dial")) return; got = true; $("dial").style.transform = `rotate(${-h}deg)`; $("lm").textContent = tt("لف الموبايل لحد ما السهم الذهبي يبقى لفوق", "Turn until the gold arrow points up"); };
    addEventListener("deviceorientationabsolute", orientOn); addEventListener("deviceorientation", orientOn);
    setTimeout(() => { if (!got && $("lm")) $("lm").textContent = tt("الجهاز ده مش بيبعت اتجاه البوصلة هنا، استخدم الشمال والسهم", "This device isn't sending compass data here; use north and the arrow"); }, 1500);
  };
};
