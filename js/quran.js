// المصحف: الفهرس، صفحات مصحف المدينة، التفسير، الترجمة، البحث، العلامات، التلاوات
const PAGE_JUZ = [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30];
const JUZ_START = []; PAGE_JUZ.forEach((j, i) => { if (!JUZ_START[j]) JUZ_START[j] = i + 1; });
const RECITERS = [["Alafasy_128kbps", "مشاري العفاسي", "Mishary Alafasy"], ["Husary_128kbps", "محمود خليل الحصري", "Mahmoud Khalil Al-Husary"],
  ["Minshawy_Murattal_128kbps", "محمد صديق المنشاوي", "Mohamed Siddiq Al-Minshawi"], ["Abdul_Basit_Murattal_192kbps", "عبد الباسط عبد الصمد", "Abdul Basit Abdul Samad"]];
const BASMALA = () => Q.surahs[0].a[0];
const loadingBox = (m) => view(`<p class="loading">${esc(m)}</p>`);

VIEWS.quran = async () => {
  loadingBox(tt("بيحمّل المصحف…", "Loading the mushaf…"));
  await loadQuran(); if (S.lang === "en") await loadEN();
  const lastS = surahOfPage(S.page);
  view(`<h1>${t("quran")}</h1>
  <div class="card feat row2"><div class="sp"><b>${tt("كمّل من حيث وقفت", "Continue reading")}</b><br><span class="mute small">${esc(surahName(lastS))} · ${t("page")} ${AR(S.page)}</span></div><button class="btn gold" id="cont">${tt("افتح", "Open")}</button></div>
  <div class="row2" style="margin-bottom:10px"><input type="search" id="qs" placeholder="${tt("اسم السورة أو رقمها", "Surah name or number")}" aria-label="${t("search")}"><button class="btn alt" id="qsx">${tt("بحث في الآيات", "Search verses")}</button><button class="btn alt" id="mk">${tt("العلامات", "Bookmarks")} (${AR(S.marks.length)})</button></div>
  <div class="chips" id="juz">${Array.from({ length: 30 }, (_, i) => `<button class="chip" data-j="${i + 1}">${t("juz")} ${AR(i + 1)}</button>`).join("")}</div>
  <div class="list" id="sl"></div>`);
  const draw = (f = "") => {
    const q = norm(f).replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    $("sl").innerHTML = Q.surahs.map((s, i) => ({ s, i })).filter(({ s, i }) => !q || norm(s.n).includes(q) || String(i + 1) === q || (EN && EN.names[i][0].toLowerCase().includes(q.toLowerCase())))
      .map(({ s, i }) => `<button class="item" data-s="${i + 1}"><span class="num">${ARQ(i + 1)}</span><span class="t"><b>${esc(s.n)}</b>${S.lang === "en" && EN ? ` · ${esc(EN.names[i][0])}` : ""}<small>${AR(s.a.length)} ${t("ayat")} · ${t(s.t)} · ${t("page")} ${AR(PAGE_START[i + 1])}</small></span></button>`).join("");
  };
  draw();
  $("qs").oninput = (e) => draw(e.target.value);
  $("sl").onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) go("read", { s: +b.dataset.s, a: 1 }); };
  $("juz").onclick = (e) => { const b = e.target.closest("[data-j]"); if (b) go("read", { page: JUZ_START[+b.dataset.j] }); };
  $("cont").onclick = () => go("read", { page: S.page });
  $("qsx").onclick = () => go("qsearch");
  $("mk").onclick = () => go("marks");
};
function surahOfPage(p) { const L0 = PAGES[p - 1].find((L) => L[0] === "w"); return L0 ? L0[1] : 1; }

// ---------- القراءة ----------
let rd = { page: 1, hl: null };
VIEWS.read = async (a) => {
  loadingBox(tt("بيحمّل المصحف…", "Loading the mushaf…"));
  await loadQuran(); if (S.lang === "en" || S.showTr) await loadEN();
  rd.page = a && a.page ? a.page : a && a.s ? PAGE_OF[a.s + ":" + (a.a || 1)] : S.page;
  rd.hl = a && a.s && a.a ? a.s + ":" + a.a : null;
  drawRead();
};
function drawRead() {
  const p = rd.page; S.page = p; save();
  const s0 = surahOfPage(p);
  view(`<div class="row2" style="margin-bottom:10px"><b class="sp">${esc(surahName(s0))} · ${t("juz")} ${AR(PAGE_JUZ[p - 1])}</b>
    <div class="chips" style="margin:0"><button class="chip" id="vPage" aria-pressed="${S.view === "page"}">${tt("صفحات المصحف", "Mushaf pages")}</button><button class="chip" id="vList" aria-pressed="${S.view === "list"}">${tt("آيات وتفسير", "Verses & tafsir")}</button></div></div>
    <div id="rd"></div>
    <div class="pager"><button class="btn alt" id="pNext" aria-label="${t("next")}">${S.lang === "ar" ? "◀" : "▶"} ${t("next")}</button><select id="pSel" aria-label="${t("page")}">${Array.from({ length: 604 }, (_, i) => `<option value="${i + 1}"${i + 1 === p ? " selected" : ""}>${t("page")} ${AR(i + 1)}</option>`).join("")}</select><button class="btn alt" id="pPrev" aria-label="${t("prev")}">${t("prev")} ${S.lang === "ar" ? "▶" : "◀"}</button></div>
    <div class="row2 center" style="justify-content:center"><button class="btn sm alt" id="playPg">${t("play")} ▷</button><button class="btn sm alt" id="hifzPg">${tt("سمّع الصفحة دي", "Recite this page")}</button></div>`);
  if (S.view === "page") drawPage(p); else drawList(p);
  $("vPage").onclick = () => { S.view = "page"; drawRead(); };
  $("vList").onclick = () => { S.view = "list"; drawRead(); };
  $("pNext").onclick = () => turn(1); $("pPrev").onclick = () => turn(-1);
  $("pSel").onchange = (e) => { rd.page = +e.target.value; rd.hl = null; drawRead(); };
  $("playPg").onclick = () => { const f = firstAyahOfPage(p); playAyah(f[0], f[1], true); };
  $("hifzPg").onclick = () => { const f = firstAyahOfPage(p), l = lastAyahOfPage(p); go("hifz", { s: f[0], from: f[1], to: f[0] === l[0] ? l[1] : Q.surahs[f[0] - 1].a.length }); };
  $("rd").onclick = (e) => { const el = e.target.closest("[data-sa]"); if (el) { const [s, a] = el.dataset.sa.split(":").map(Number); ayahSheet(s, a); } };
  if (rd.hl) document.querySelector(`[data-sa="${rd.hl}"]`)?.scrollIntoView({ block: "center" });
}
function turn(d) { const n = rd.page + d; if (n < 1 || n > 604) return; rd.page = n; rd.hl = null; drawRead(); }
function firstAyahOfPage(p) { for (const L of PAGES[p - 1]) if (L[0] === "w") return [L[1], L[2][0][0]]; return [1, 1]; }
function lastAyahOfPage(p) { let r = [1, 1]; for (const L of PAGES[p - 1]) if (L[0] === "w") r = [L[1], L[2][L[2].length - 1][0]]; return r; }
function ayahsOfPage(p) { const out = []; const seen = new Set(); for (const L of PAGES[p - 1]) if (L[0] === "w") for (const x of L[2]) { const k = L[1] + ":" + x[0]; if (!seen.has(k)) { seen.add(k); out.push([L[1], x[0]]); } } return out; }

// شاشة المصحف: نفس صفحات مصحف المدينة (٦٠٤ صفحة × ١٥ سطر). لو خط صفحات المجمع (KFGQPC V4) اتحمّل، كل كلمة بتترسم زي المطبوع بالظبط
let GLYPHS = null, glyphsP = null, packIdx = null; const pageFonts = {}, packs = {};
const sha256 = async (b) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", b))].map((x) => x.toString(16).padStart(2, "0")).join("");
function loadGlyphs() {
  if (!glyphsP) glyphsP = (async () => {
    const b = await (await fetch(BASE + "glyphs.json")).arrayBuffer();
    if (await sha256(b) !== "f2f3edec9c0aa5266ffa95e02e3429825e37c6e90415affc8a001db18f073d83") throw new Error("glyphs.json changed");
    GLYPHS = JSON.parse(new TextDecoder().decode(b));
  })().catch((e) => { console.error(e); glyphsP = null; });
  return glyphsP;
}
function pageFont(n) {
  if (!pageFonts[n]) pageFonts[n] = (async () => {
    if (!packIdx) packIdx = fetch(BASE + "qpcpack/index.json").then((r) => r.json());
    const [pk, off, len, sha] = (await packIdx)[n];
    if (!packs[pk]) packs[pk] = fetch(BASE + `qpcpack/pack${String(pk).padStart(2, "0")}.bin`).then((r) => r.arrayBuffer());
    const buf = (await packs[pk]).slice(off, off + len);
    if (await sha256(buf) !== sha) throw new Error("page font " + n + " changed"); // الخط بيتراجع ببصمته قبل الاستخدام
    const f = await new FontFace("qpc" + n, buf).load(); document.fonts.add(f); return f;
  })().catch((e) => { delete pageFonts[n]; throw e; });
  return pageFonts[n];
}
function drawPage(p) {
  const head = `<div class="pghead"><span>${esc("سورة " + Q.surahs[surahOfPage(p) - 1].n)}</span><span>${t("juz")} ${AR(PAGE_JUZ[p - 1])}</span></div>`;
  const out = [`<div class="mushaf${p <= 2 ? " opening" : ""}">${head}<div class="frame"><div class="qtext" id="pgT" data-p="${p}">`];
  for (const Ln of PAGES[p - 1]) {
    if (Ln[0] === "h") { out.push(`<div class="ln hd"><span>سُورَةُ ${esc(Q.surahs[Ln[1] - 1].n)}</span></div>`); continue; }
    if (Ln[0] === "b") { out.push(`<div class="ln bs">${esc(BASMALA())}</div>`); continue; }
    const s = Ln[1], toks = [];
    for (const [a, k0, k1, e] of Ln[2]) {
      const ws = Q.surahs[s - 1].a[a - 1].split(" "); const hl = rd.hl === s + ":" + a ? " hl" : "";
      for (let k = k0; k <= k1; k++) toks.push(`<span class="w${hl}" data-sa="${s}:${a}" data-g="${s}:${a}:${k}">${esc(ws[k])}</span>`);
      if (e) toks.push(`<span class="an${hl}" data-sa="${s}:${a}" data-e="${s}:${a}">${ARQ(a)}</span>`);
    }
    out.push(`<div class="ln wl">${toks.join("")}</div>`);
  }
  out.push(`</div></div><div class="pgnum"><span>${ARQ(p)}</span></div></div>`);
  $("rd").innerHTML = out.join("");
  fitPage(); document.fonts?.ready?.then(fitPage);
  usePageFont(p);
}
// خطوط صفحات المجمع (KFGQPC V4) شروطها بتطلب إذن المجمع قبل أي نشر للناس، فهي مقفولة لحد ما الإذن ييجي
const QPC = false;
async function usePageFont(n) {
  if (!QPC) return;
  try { await loadGlyphs(); const G = GLYPHS && GLYPHS[n]; if (!G) return; await pageFont(n);
    const el = $("pgT"); if (!el || +el.dataset.p !== n) return;
    el.querySelectorAll(".ln.wl").forEach((ln) => { ln.style.fontFamily = `"qpc${n}"`; ln.classList.add("qpc"); });
    el.querySelectorAll("[data-g]").forEach((w) => { const g = G.w[w.dataset.g]; if (g) w.textContent = g; });
    el.querySelectorAll("[data-e]").forEach((w) => { const g = G.e[w.dataset.e]; if (g) w.textContent = g; });
    fitPage();
  } catch (e) { console.error(e); } // لو الخط ما اتحمّلش بيفضل خط حفص بتاع المجمع
}
function fitPage() {
  const el = $("pgT"); if (!el) return; const W = el.clientWidth; if (!W) return;
  const lines = [...el.querySelectorAll(".ln.wl")];
  lines.forEach((ln) => ln.classList.remove("short"));
  el.style.fontSize = "30px"; let worst = 1;
  lines.forEach((ln) => { const w = [...ln.children].reduce((x, c) => x + c.offsetWidth, 0) * 1.04; const r = W / w; if (r < worst) worst = r; });
  el.style.fontSize = Math.max(12, Math.min(56, 30 * worst)) + "px";
  // زي المطبوع: كل السطور متوزّعة على عرض الصفحة، ما عدا صفحتين الفاتحة وأول البقرة وآخر سطر في السورة لو قصير، دول بيتوسّطوا
  const p = +el.dataset.p, nextHead = (PAGES[p] || [])[0]?.[0] === "h" || p === 604;
  lines.forEach((ln, i) => {
    const w = [...ln.children].reduce((x, c) => x + c.offsetWidth, 0);
    const endOfSurah = ln.nextElementSibling ? ln.nextElementSibling.classList.contains("hd") : nextHead;
    if (p <= 2 || (endOfSurah && w < W * 0.8)) ln.classList.add("short");
  });
}
addEventListener("resize", () => fitPage());

async function drawList(p) {
  const list = ayahsOfPage(p);
  if (S.showTr) await loadEN();
  $("rd").innerHTML = `<div class="chips"><button class="chip" id="tTf" aria-pressed="${S.showTf}">${t("tafsir")}</button><button class="chip" id="tTr" aria-pressed="${S.showTr}">${t("translation")}</button></div>
  <div class="card ayahs">${await Promise.all(list.map(async ([s, a]) => `${a === 1 ? `<div class="ln hd">${esc(surahName(s))}</div>` : ""}<div class="ay${rd.hl === s + ":" + a ? " hl" : ""}" data-sa="${s}:${a}"><div class="ar">${esc(Q.surahs[s - 1].a[a - 1])} <span class="an">${ARQ(a)}</span></div>
    ${S.showTr && EN ? `<div class="tr">${esc(EN.a[s - 1][a - 1])}</div>` : ""}${S.showTf ? `<div class="tf">${esc(await tafsir(s, a).catch(() => ""))}</div>` : ""}</div>`)).then((x) => x.join(""))}</div>`;
  $("tTf").onclick = (e) => { e.stopPropagation(); S.showTf = !S.showTf; save(); drawList(p); };
  $("tTr").onclick = (e) => { e.stopPropagation(); S.showTr = !S.showTr; save(); drawList(p); };
}

async function ayahSheet(s, a) {
  openSheet(`<p class="loading">…</p>`);
  const [tf] = await Promise.all([tafsir(s, a).catch(() => tt("التفسير ما اتحمّلش", "Tafsir didn't load")), loadEN()]);
  const marked = S.marks.some((m) => m[0] === s && m[1] === a);
  $("sheetBody").innerHTML = `<p class="mute small">${esc(surahName(s))} · ${tt("آية", "Ayah")} ${AR(a)} · ${t("page")} ${AR(PAGE_OF[s + ":" + a])}</p>
   <div class="qa">${esc(Q.surahs[s - 1].a[a - 1])} <span class="an">${ARQ(a)}</span></div>
   <div class="chips"><button class="chip" id="aPlay">${t("play")} ▷</button><button class="chip" id="aMark" aria-pressed="${marked}">${t("bookmark")}</button><button class="chip" id="aCopy">${t("copy")}</button><button class="chip" id="aHifz">${tt("سمّع من هنا", "Recite from here")}</button></div>
   <h3>${t("tafsir")}</h3><p>${esc(tf)}</p>
   <h3>${t("translation")}</h3><p dir="ltr" style="text-align:left">${esc(EN.a[s - 1][a - 1])}</p>
   <p class="mute small">${tt("الترجمة: Saheeh International. التفسير: التفسير الميسر، مجمع الملك فهد.", "Translation: Saheeh International. Tafsir: al-Muyassar, King Fahd Complex.")}</p>`;
  $("aPlay").onclick = () => playAyah(s, a, false);
  $("aCopy").onclick = () => copyText(`${Q.surahs[s - 1].a[a - 1]} [${Q.surahs[s - 1].n}: ${ARQ(a)}]`);
  $("aMark").onclick = (e) => { const i = S.marks.findIndex((m) => m[0] === s && m[1] === a); if (i >= 0) S.marks.splice(i, 1); else S.marks.unshift([s, a, Date.now()]); save(); e.target.setAttribute("aria-pressed", i < 0); toast(i < 0 ? t("saved") : tt("اتشالت العلامة", "Bookmark removed")); };
  $("aHifz").onclick = () => go("hifz", { s, from: a, to: Math.min(Q.surahs[s - 1].a.length, a + S.hifz.goal - 1) });
}

// ---------- التلاوة (ملفات صوت كل آية من everyayah.com) ----------
let playing = null;
function playAyah(s, a, cont) {
  const P = $("player");
  const url = `https://everyayah.com/data/${S.reciter}/${String(s).padStart(3, "0")}${String(a).padStart(3, "0")}.mp3`;
  playing = { s, a, cont };
  P.src = url;
  P.play().then(() => toast(tt(`بيقرأ سورة ${Q.surahs[s - 1].n}، آية ${ARQ(a)}`, `Playing ${s}:${a}`))).catch(() => audioFail());
}
function audioFail() { playing = null; toast(tt("التلاوات محتاجة نت، وبتشتغل في النسخة المنشورة بس، مش جوه صفحة Claude", "Recitations need internet and work in the published version, not inside Claude")); }
$("player").addEventListener("error", () => { if (playing) audioFail(); });
$("player").addEventListener("ended", () => {
  if (!playing || !playing.cont) return;
  const { s, a } = playing; const n = Q.surahs[s - 1].a.length;
  if (a < n) playAyah(s, a + 1, true); else if (s < 114) playAyah(s + 1, 1, true);
});

// ---------- البحث في الآيات ----------
let QN = null;
VIEWS.qsearch = async () => {
  await loadQuran();
  view(`<h1>${tt("بحث في الآيات", "Search the Quran")}</h1><input type="search" id="qq" placeholder="${tt("اكتب كلمة من الآية، من غير تشكيل", "Type Arabic words, no diacritics needed")}" autofocus><p class="mute small" id="qn"></p><div class="list" id="qr"></div>`);
  $("qn").textContent = tt("بيجهّز البحث…", "Preparing search…");
  QN = QN || await getJSON("data/qn.json");
  $("qn").textContent = "";
  let tm; $("qq").oninput = (e) => { clearTimeout(tm); tm = setTimeout(() => run(e.target.value), 200); };
  function run(v) {
    const q = norm(v); if (q.length < 2) { $("qr").innerHTML = ""; $("qn").textContent = ""; return; }
    const res = []; QN.forEach((s, si) => s.forEach((x, ai) => { if (x.includes(q)) res.push([si + 1, ai + 1]); }));
    $("qn").textContent = tt(`${AR(res.length)} آية`, `${res.length} verses`) + (res.length > 150 ? tt("، بيظهر أول ١٥٠", ", showing the first 150") : "");
    $("qr").innerHTML = res.slice(0, 150).map(([s, a]) => `<button class="item" data-s="${s}" data-a="${a}"><span class="t"><span class="ayah-day" style="font-size:20px">${esc(Q.surahs[s - 1].a[a - 1])}</span><small>${esc(surahName(s))} · ${AR(a)}</small></span></button>`).join("");
  }
  $("qr").onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) go("read", { s: +b.dataset.s, a: +b.dataset.a }); };
};

VIEWS.marks = async () => {
  await loadQuran();
  view(`<h1>${tt("العلامات", "Bookmarks")}</h1>${S.marks.length ? "" : `<p class="note">${tt("لسه مفيش علامات. دوس على أي آية في المصحف واختار «علّم عليها».", "No bookmarks yet. Tap any verse and choose Bookmark.")}</p>`}
  <div class="list" id="ml">${S.marks.map(([s, a]) => `<button class="item" data-s="${s}" data-a="${a}"><span class="t"><span class="ayah-day" style="font-size:20px">${esc(Q.surahs[s - 1].a[a - 1].split(" ").slice(0, 10).join(" "))}…</span><small>${esc(surahName(s))} · ${AR(a)}</small></span></button>`).join("")}</div>`);
  $("ml").onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) go("read", { s: +b.dataset.s, a: +b.dataset.a }); };
};

// تمرير الصفحات بالأسهم في الكيبورد
addEventListener("keydown", (e) => { if (cur !== "read" || /INPUT|SELECT/.test(document.activeElement?.tagName)) return; if (e.key === "ArrowLeft") turn(S.lang === "ar" ? 1 : -1); if (e.key === "ArrowRight") turn(S.lang === "ar" ? -1 : 1); });
