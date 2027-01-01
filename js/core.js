// الحسن (نسخة من الباقيات): الأساسيات (التخزين على الجهاز، اللغة، التنقل، تحميل البيانات)
const $ = (id) => document.getElementById(id);
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const AR = (n) => (S.lang === "ar" ? String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]) : String(n));
const ARQ = (n) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]); // أرقام الآيات بالعربي دايماً
const BASE = new URL("./", location.href).href;
const ymd = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// ---------- التخزين: كل حاجة على الجهاز بس ----------
const KEY = "alhassan.v1";
const DEF = { lang: "ar", skin: "paper", mode: "light", qsize: 26, view: "page", page: 1, showTr: false, showTf: true, marks: [], favH: [],
  city: null, method: "Egyptian", madhab: "Shafi", alarm: false, reciter: "Alafasy_128kbps",
  adhkar: {}, tasbih: { i: 0, goal: 33, n: 0, days: {} }, hifz: { items: [], log: {}, days: {}, goal: 10, mode: "read" }, khatma: {}, rkhatma: {}, lastH: null };
let S = (() => { try { return Object.assign(structuredClone(DEF), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { return structuredClone(DEF); } })();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} }

// ---------- الكلمات بالعربي والإنجليزي ----------
const L = {
  ar: { home: "الرئيسية", quran: "القرآن", hadith: "الحديث", adhkar: "الأذكار", prayer: "الصلاة", more: "المزيد", sub: "قرآن وحديث وذكر",
    settings: "الإعدادات", search: "دوّر", surahs: "السور", page: "صفحة", juz: "الجزء", meccan: "مكية", medinan: "مدنية", ayat: "آية",
    tafsir: "التفسير الميسر", translation: "الترجمة الإنجليزية", play: "استمع", bookmark: "علّم عليها", copy: "انسخ", copied: "اتنسخ",
    saved: "اتحفظ", more_btn: "اعرض أكتر", reset: "ابدأ من الأول", back: "رجوع", next: "التالي", prev: "السابق" },
  en: { home: "Home", quran: "Quran", hadith: "Hadith", adhkar: "Adhkar", prayer: "Prayer", more: "More", sub: "Quran, hadith and dhikr",
    settings: "Settings", search: "Search", surahs: "Surahs", page: "Page", juz: "Juz", meccan: "Meccan", medinan: "Medinan", ayat: "ayat",
    tafsir: "Tafsir al-Muyassar (Arabic)", translation: "English translation", play: "Listen", bookmark: "Bookmark", copy: "Copy", copied: "Copied",
    saved: "Saved", more_btn: "Show more", reset: "Start over", back: "Back", next: "Next", prev: "Previous" },
};
const t = (k) => (L[S.lang] && L[S.lang][k]) || L.ar[k] || k;
const tt = (ar, en) => (S.lang === "en" ? en : ar);

// الألوان الأربعة ولون شريط الموبايل لكل واحد
const SKINS = { paper: "#5a3e28", olive: "#56633a", navy: "#2c3b55", night: "#2b2622" };
const DED = () => tt("صدقة جارية على روح الحاج حسن اليوسفي", "Sadaqah jariyah for the soul of Al-Hajj Hassan Al-Yousfi");
function applyLook() {
  const r = document.documentElement;
  r.lang = S.lang; r.dir = S.lang === "en" ? "ltr" : "rtl";
  if (!SKINS[S.skin]) S.skin = "paper";
  r.dataset.skin = S.skin;
  r.dataset.mode = S.skin === "night" ? "dark" : "light";
  document.querySelector('meta[name=theme-color]').content = SKINS[S.skin];
  $("lang").textContent = S.lang === "en" ? "العربية" : "English";
  $("title").textContent = tt("الحسن", "Al-Hassan");
  $("foot").textContent = DED();
  $("sub").textContent = t("sub");
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  r.style.setProperty("--qs", S.qsize + "px");
}

// ---------- رسائل صغيرة ونافذة من تحت ----------
let toastT;
function toast(msg) { const el = $("toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2200); }
function openSheet(html) { $("sheetBody").innerHTML = html; $("sheet").hidden = false; $("sheetX").focus(); }
function closeSheet() { $("sheet").hidden = true; $("sheetBody").innerHTML = ""; }
async function copyText(s) { try { await navigator.clipboard.writeText(s); toast(t("copied")); } catch { toast(tt("النسخ مش متاح هنا", "Copy isn't available here")); } }

// ---------- تحميل البيانات ----------
const cache = {};
function getJSON(p) {
  if (!cache[p]) cache[p] = fetch(BASE + p).then((r) => { if (!r.ok) throw new Error(p + " " + r.status); return r.json(); }).catch((e) => { delete cache[p]; throw e; });
  return cache[p];
}
let Q = null, PAGES = null, EN = null; const PAGE_OF = {}; const PAGE_START = [];
async function loadQuran() {
  if (S.lang === "en") await loadEN();
  if (Q) return;
  // نص المصحف بيتراجع ببصمته قبل ما يتعرض، زي إتقان، عشان لو اتغير حرف ما يظهرش
  const buf = await (await fetch(BASE + "quran.json")).arrayBuffer();
  const hex = [...new Uint8Array(await crypto.subtle.digest("SHA-256", buf))].map((b) => b.toString(16).padStart(2, "0")).join("");
  if (hex !== "661f6a03e17b2123610335e9691f403cb482c3d0ab63f301a26d780e14b7ef31") throw new Error("quran.json changed");
  Q = JSON.parse(new TextDecoder().decode(buf));
  PAGES = await getJSON("pages.json");
  PAGES.forEach((lines, p) => lines.forEach((Ln) => { if (Ln[0] === "w") Ln[2].forEach((x) => { const k = Ln[1] + ":" + x[0]; if (!(k in PAGE_OF)) PAGE_OF[k] = p + 1; }); }));
  for (let s = 1; s <= 114; s++) PAGE_START[s] = PAGE_OF[s + ":1"];
}
async function loadEN() { if (!EN) EN = await getJSON("data/en.json"); return EN; }
let TIDX = null;
async function tafsir(s, a) { if (!TIDX) TIDX = await getJSON("data/t/index.json"); const g = await getJSON(`data/t/${TIDX[s]}.json`); return g[s][a - 1]; }
const surahName = (s) => (S.lang === "en" && EN ? `Surah ${EN.names[s - 1][0]}` : "سورة " + Q.surahs[s - 1].n);

// تطبيع النص العربي للبحث (من غير تشكيل)
function norm(x) {
  return String(x).replace(/\u0649\u0670/g, "\u0649").replace(/\u0670/g, "ا").replace(/[\u06e6\u06e7]/g, "ي").replace(/ٱ/g, "ا")
    .replace(/[ـ\u06e5\u06de\u06e9]/g, "").replace(/\p{Mn}/gu, "").replace(/[إأآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/\s+/g, " ").trim();
}

// ---------- التنقل ----------
const VIEWS = {};
const TAB_OF = { home: "home", quran: "quran", read: "quran", qsearch: "quran", marks: "quran", hadith: "hadith", hbook: "hadith", hfav: "hadith", adhkar: "adhkar", dhikr: "adhkar", qduas: "adhkar", prayer: "prayer", qibla: "prayer" };
let cur = "home", arg = null; const hist = [];
function go(v, a = null, push = true) {
  if (!VIEWS[v]) v = "home";
  if (push && (v !== cur || a !== arg)) hist.push([cur, arg]);
  if (self.beforeGo) beforeGo(v);
  cur = v; arg = a;
  closeSheet(); $("app").onclick = null;
  if (location.hash.slice(1) !== v) history.replaceState(null, "", "#" + v);
  document.querySelectorAll("#tabs button").forEach((b) => b.setAttribute("aria-current", b.dataset.go === (TAB_OF[v] || "more") ? "page" : "false"));
  $("back").hidden = v === "home";
  window.scrollTo(0, 0);
  Promise.resolve(VIEWS[v](a)).catch((e) => { console.error(e); $("app").innerHTML = `<div class="card"><h3>${tt("حصلت مشكلة وهي بتفتح الصفحة دي", "Something went wrong opening this page")}</h3><p class="mute small">${esc(e.message || e)}</p><button class="btn" onclick="go('home')">${t("home")}</button></div>`; });
}
function goBack() { const p = hist.pop(); if (p) go(p[0], p[1], false); else go("home", null, false); }
const view = (html) => { $("app").innerHTML = html; };
const hasClaude = () => !!(self.claude && self.claude.use);
