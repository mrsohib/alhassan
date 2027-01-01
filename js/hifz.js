// الحفظ والتسميع: تصحيح التلاوة بنموذج Tilawa (نفس محرك إتقان) واختبارات الحفظ والمراجعة اليومية
const GAPS = [1, 2, 4, 7, 15, 30, 60]; // أيام بين كل مراجعة والتانية
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
const H = () => S.hifz;

VIEWS.hifz = async (a) => {
  await loadQuran();
  if (a && a.s) return hifzSession(a);
  const today = ymd(), due = H().items.filter((x) => x.due <= today), weak = Object.entries(H().log).sort((x, y) => y[1] - x[1]).slice(0, 8);
  const it = (x) => `<div class="item"><span class="t"><b>${esc(surahName(x.s))}</b><small>${tt("من آية", "Ayah")} ${AR(x.from)} ${tt("لـ", "to")} ${AR(x.to)} · ${x.due <= today ? tt("عليها مراجعة النهارده", "Due today") : tt("المراجعة الجاية", "Next review") + " " + esc(x.due)}</small></span>
    <button class="btn sm" data-go="${x.id}">${tt("سمّع", "Recite")}</button><button class="btn sm alt" data-del="${x.id}" aria-label="${tt("امسح", "Remove")}">✕</button></div>`;
  view(`<h1>${tt("الحفظ والمراجعة", "Memorise & review")}</h1>
  <div class="card feat"><h3>${tt("مراجعة النهارده", "Today's review")}</h3>${due.length ? `<div class="list">${due.map(it).join("")}</div>` : `<p class="mute">${H().items.length ? tt("مفيش مراجعة عليك النهارده، ما شاء الله.", "Nothing due today.") : tt("ضيف اللي حافظه تحت، والابليكيشن هيفكرك تراجعه في الوقت المناسب.", "Add what you've memorised below and you'll be reminded to review it on schedule.")}</p>`}</div>
  <div class="card"><h3>${tt("ضيف محفوظ جديد", "Add a memorised passage")}</h3>
   <div class="row2"><select id="hs">${Q.surahs.map((s, i) => `<option value="${i + 1}">${ARQ(i + 1)}. ${esc(s.n)}${S.lang === "en" && EN ? " · " + esc(EN.names[i][0]) : ""}</option>`).join("")}</select></div>
   <div class="row2" style="margin-top:8px"><label class="sp">${tt("من", "From")} <select id="hf"></select></label><label class="sp">${tt("لـ", "To")} <select id="ht"></select></label></div>
   <div class="row2" style="margin-top:10px"><button class="btn" id="hadd">${tt("ضيفه للمراجعة", "Add to review")}</button><button class="btn alt" id="hnow">${tt("سمّعه دلوقتي", "Recite now")}</button></div></div>
  ${H().items.length ? `<h2>${tt("محفوظاتي", "My passages")}</h2><div class="list" id="mine">${H().items.map(it).join("")}</div>` : ""}
  <div class="grid" style="margin-top:12px"><button class="tile" id="rnd"><b>${tt("اختبار عشوائي", "Random test")}</b><span>${tt("آيات من محفوظاتك والنص مخفي", "Hidden text from your passages")}</span></button><button class="tile" id="find"><b>${tt("اعرف الآية بصوتك", "Find a verse by voice")}</b><span>${tt("اقرأ وهو يعرفلك هي فين", "Recite and it finds it")}</span></button></div>
  ${weak.length ? `<h2>${tt("آيات محتاجة تركيز", "Verses that need focus")}</h2><div class="list" id="weak">${weak.map(([k, n]) => { const [s, a] = k.split(":").map(Number); return `<button class="item" data-ws="${s}" data-wa="${a}"><span class="t">${esc(surahName(s))}، ${tt("آية", "ayah")} ${AR(a)}<small>${AR(n)} ${tt("مرات غلط", "slips")}</small></span></button>`; }).join("")}</div>` : ""}`);
  const fill = () => { const n = Q.surahs[$("hs").value - 1].a.length, o = Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${AR(i + 1)}</option>`).join(""); $("hf").innerHTML = o; $("ht").innerHTML = o; $("ht").value = String(Math.min(n, 10)); };
  fill(); $("hs").onchange = fill;
  const rng = () => { const s = +$("hs").value; let f = +$("hf").value, to = +$("ht").value; if (to < f) [f, to] = [to, f]; return { s, from: f, to }; };
  $("hadd").onclick = () => { const r = rng(); H().items.push({ id: Date.now().toString(36), ...r, lvl: 0, due: today }); save(); toast(t("saved")); VIEWS.hifz(); };
  $("hnow").onclick = () => go("hifz", rng());
  $("app").querySelectorAll("[data-go]").forEach((b) => { b.onclick = () => { const x = H().items.find((y) => y.id === b.dataset.go); if (x) go("hifz", { s: x.s, from: x.from, to: x.to, item: x.id, test: true }); }; });
  $("app").querySelectorAll("[data-del]").forEach((b) => { b.onclick = () => { H().items = H().items.filter((y) => y.id !== b.dataset.del); save(); VIEWS.hifz(); }; });
  $("rnd").onclick = () => { const pool = H().items.length ? H().items : [{ s: 1, from: 1, to: 7 }]; const x = pool[Math.floor(Math.random() * pool.length)]; const st = x.from + Math.floor(Math.random() * (x.to - x.from + 1)); go("hifz", { s: x.s, from: st, to: Math.min(x.to, st + 4), test: true }); };
  $("find").onclick = () => go("vfind");
  $("weak")?.addEventListener("click", (e) => { const b = e.target.closest("[data-ws]"); if (b) go("hifz", { s: +b.dataset.ws, from: +b.dataset.wa, to: +b.dataset.wa }); });
};

// ---------- المحرك (من إتقان) ----------
let engine = null, engineP = null, session = null, mic = null, hz = null, wordEls = {}, heard = new Set(), mistakes = new Map(), lastCur = [];
const MEMO = { wrong_word: ["كلمة غلط", "Wrong word"], omitted_word: ["كلمة ناقصة", "Missed word"], added_word: ["كلمة زيادة", "Extra word"], skipped_passage: ["جزء اتساب", "Skipped part"] };
const PRON = { short_vowel: "الحركة", long_vowel: "حرف المد", vowel_length: "طول الحركة", missing_shadda: "الشدة", madd_natural: "المد", tafkheem: "التفخيم والترقيق", ghunna: "الغنة", qalqalah: "القلقلة" };
const lab = (e) => MEMO[e.errorClass] ? tt(...MEMO[e.errorClass]) : (PRON[e.errorClass] || tt("نطق حرف", "Pronunciation")) + tt(" · تجريبي", " · beta");
const tkFor = (s, a) => Q.tk[`${s}:${a}`];
const kIdx = (s, a, w) => { const m = tkFor(s, a); return m ? (m[w - 1] || []) : [w - 1]; };
const setSt = (a, b = "") => { if ($("stT")) { $("stT").textContent = a; $("stS").textContent = b; } };
async function pickStorage(T) { try { if (typeof caches !== "undefined") { await caches.open("baq-probe"); return T.cacheStorage("tilawa-v6"); } } catch {} return T.memoryStorage(); }
function ensureEngine() {
  if (engine) return Promise.resolve();
  if (engineP) return engineP;
  setSt(tt("بيجهّز نموذج الصوت…", "Preparing the speech model…"), tt("أول مرة بس، حوالي ٥٥ ميجا", "First time only, about 55 MB"));
  engineP = (async () => {
    const T = await import(BASE + "engine.js");
    const reference = await (await fetch(BASE + "tl/reference/ref-v6-45.json")).json();
    engine = await T.createTilawa({ assetBase: BASE + "tl/", wasmPaths: { wasm: BASE + "tl/ort/ort-wasm-simd-threaded.wasm" }, reference, storage: await pickStorage(T), threads: 1, telemetry: false,
      onProgress: (p) => { if (p.stage === "model") setSt(tt("بيجهّز نموذج الصوت…", "Preparing the speech model…"), `${AR(Math.round(p.fraction * 100))}%`); if (p.stage === "warmup") setSt(tt("خلاص تقريباً…", "Almost ready…")); } });
  })().catch((e) => { engineP = null; console.error(e); setSt(tt("النموذج ما اشتغلش على الجهاز ده", "The model couldn't start on this device"), tt("جرّب كروم أو إيدج حديث، واتأكد من النت", "Try a recent Chrome or Edge and check your internet")); throw e; });
  return engineP;
}

function hifzSession(a) {
  const n = Q.surahs[a.s - 1].a.length;
  hz = { s: a.s, from: Math.max(1, a.from), to: Math.min(n, a.to || a.from), item: a.item || null, test: a.test ?? H().mode === "test" };
  view(`<p class="mute small">${tt("تسميع", "Recitation")}</p><h1>${esc(surahName(a.s))}</h1>
  <div class="row2"><label>${tt("من", "From")} <select id="zf">${Array.from({ length: n }, (_, i) => `<option value="${i + 1}"${i + 1 === hz.from ? " selected" : ""}>${AR(i + 1)}</option>`).join("")}</select></label>
   <label>${tt("لـ", "To")} <select id="zt">${Array.from({ length: n }, (_, i) => `<option value="${i + 1}"${i + 1 === hz.to ? " selected" : ""}>${AR(i + 1)}</option>`).join("")}</select></label>
   <span class="sp"></span><div class="chips" style="margin:0"><button class="chip" id="mR" aria-pressed="${!hz.test}">${tt("قراءة وتصحيح", "Read & correct")}</button><button class="chip" id="mT" aria-pressed="${hz.test}">${tt("اختبار حفظ", "Memory test")}</button></div></div>
  <div class="card" style="margin-top:10px"><div class="qtext hz${hz.test ? " hide" : ""}" id="zx" style="font-size:var(--qs);line-height:2.1"></div></div>
  <div class="center"><button class="rec" id="mic" disabled aria-label="${tt("ابدأ التسجيل", "Start recording")}"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button><div class="meter"><i id="lvl"></i></div>
   <p><b id="stT"></b><br><span class="mute small" id="stS"></span></p>
   <div class="row2" style="justify-content:center">${hz.test ? `<button class="btn sm alt" id="peek">${tt("بص بسرعة", "Peek")}</button>` : ""}<button class="btn sm alt" id="upB">${tt("ارفع تسجيل", "Upload a recording")}</button><input type="file" id="up" accept="audio/*" hidden></div></div>
  <div id="res"></div>
  <div class="card"><h3>${tt("قيّم نفسك", "Rate yourself")}</h3><p class="mute small">${tt("لو المايك مش متاح، سمّع لنفسك أو لحد جنبك وقيّم.", "If the mic isn't available, recite and rate yourself.")}</p><div class="row2"><button class="btn" id="good">${tt("سمّعت كويس", "Went well")}</button><button class="btn alt" id="bad">${tt("محتاج أراجع", "Needs work")}</button></div></div>`);
  drawHz();
  $("zf").onchange = (e) => { hz.from = +e.target.value; if (hz.to < hz.from) hz.to = hz.from; $("zt").value = hz.to; drawHz(); };
  $("zt").onchange = (e) => { hz.to = +e.target.value; if (hz.to < hz.from) hz.from = hz.to; $("zf").value = hz.from; drawHz(); };
  $("mR").onclick = () => { H().mode = "read"; save(); hifzSession({ ...hz, test: false }); };
  $("mT").onclick = () => { H().mode = "test"; save(); hifzSession({ ...hz, test: true }); };
  $("mic").onclick = toggleMic;
  if ($("peek")) { const on = () => $("zx").classList.add("peek"), off = () => $("zx").classList.remove("peek"); $("peek").onpointerdown = on; $("peek").onpointerup = off; $("peek").onpointerleave = off; $("peek").onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); on(); setTimeout(off, 2500); } }; }
  $("upB").onclick = () => $("up").click();
  $("up").onchange = (e) => { fromFile(e.target.files[0]); e.target.value = ""; };
  $("good").onclick = () => rate(true); $("bad").onclick = () => rate(false);
  setSt(tt("دوس على المايك وابدأ", "Tap the mic and start"), hz.test ? tt("الآيات مخفية، وكل كلمة تقولها صح هتظهر", "Verses are hidden; each word you say correctly appears") : tt("اقرأ من أول الآية اللي قدامك", "Start from the first verse shown"));
  ensureEngine().then(() => { if ($("mic")) { $("mic").disabled = false; setSt(tt("دوس على المايك وابدأ", "Tap the mic and start"), hz.test ? tt("الآيات مخفية، وكل كلمة تقولها صح هتظهر", "Verses are hidden; each word you say correctly appears") : tt("اقرأ من أول الآية اللي قدامك", "Start from the first verse shown")); } }).catch(() => {});
}
function drawHz() {
  const A = Q.surahs[hz.s - 1].a, parts = [];
  if (hz.from === 1 && hz.s !== 1 && hz.s !== 9) parts.push(`<div class="ln bs">${esc(BASMALA())}</div>`);
  for (let a = hz.from; a <= hz.to; a++) { A[a - 1].split(" ").forEach((w, k) => parts.push(`<span class="w" data-a="${a}" data-k="${k}">${esc(w)}</span> `)); parts.push(`<span class="an">${ARQ(a)}</span> `); }
  $("zx").innerHTML = parts.join(""); wordEls = {}; $("zx").querySelectorAll(".w").forEach((el) => { wordEls[el.dataset.a + ":" + el.dataset.k] = el; });
  heard = new Set(); mistakes = new Map(); $("res").innerHTML = "";
}
function startSession() { drawHz(); session = engine.startMemorization({ surah: hz.s, fromAyah: hz.from, toAyah: hz.to }, { pronunciation: true, confirm: { after: "next-word" } }); session.subscribe(onEvent); }
function mark(ref, cls, on) { if (ref.surah !== hz.s) return []; return kIdx(ref.surah, ref.ayah, ref.word).map((k) => { const el = wordEls[ref.ayah + ":" + k]; if (el) el.classList.toggle(cls, on); return el; }).filter(Boolean); }
function onEvent(e) {
  if (e.type === "position") {
    (e.withdrawn || []).forEach((r) => { mark(r, "ok", false); heard.delete(r.ayah + ":" + r.word); });
    const c = e.observed && e.observed[0];
    if (e.state === "locked" && c && c.span.start.surah === hz.s) {
      for (let a = c.span.start.ayah; a <= c.word.ayah; a++) {
        const words = (tkFor(hz.s, a) || Q.surahs[hz.s - 1].a[a - 1].split(" ")).length;
        const w0 = a === c.span.start.ayah ? c.span.start.word : 1, w1 = a === c.word.ayah ? c.word.word : words;
        for (let w = w0; w <= w1; w++) { mark({ surah: hz.s, ayah: a, word: w }, "ok", true); heard.add(a + ":" + w); }
      }
      lastCur.forEach((el) => el.classList.remove("cur")); lastCur = mark(c.word, "cur", true); lastCur[0]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  } else if (e.type === "checker") {
    const show = e.state === "confirmed" || (e.state === "suspected" && e.due), gone = e.state === "resolved" || e.state === "uncertain";
    const cls = MEMO[e.errorClass] ? "err" : "warn";
    if (show) { const prev = mistakes.get(e.id); if (prev) mark(prev.location, prev._cls, false); e._cls = cls; mistakes.set(e.id, e); mark(e.location, cls, true); }
    else if (gone && mistakes.has(e.id)) { const prev = mistakes.get(e.id); mark(prev.location, prev._cls, false); mistakes.delete(e.id); }
  }
}
async function toggleMic() {
  if (mic) return stopMic(); if (!engine) return;
  const T = await import(BASE + "engine.js"); let prepared;
  try { prepared = T.prepareMicrophone(); } catch { return micFail(); }
  startSession();
  try { mic = await engine.listen(session, { prepared, vad: false, onLevel: (db) => { if ($("lvl")) $("lvl").style.width = Math.max(0, Math.min(100, (db + 60) * 2)) + "%"; } }); }
  catch { mic = null; session.dispose(); return micFail(); }
  $("mic").classList.add("live"); setSt(tt("بيسمعك…", "Listening…"), tt("دوس تاني لما تخلص", "Tap again when you finish"));
}
function micFail() { setSt(tt("المايك مش متاح هنا", "The mic isn't available here"), tt("اسمح باستخدام المايك، أو دوس «ارفع تسجيل» وارفع تسجيل صوتك", "Allow the mic, or tap Upload a recording")); }
async function stopMic() { const m = mic; mic = null; $("mic")?.classList.remove("live"); if ($("lvl")) $("lvl").style.width = "0"; setSt(tt("بيراجع آخر كلمة…", "Checking the last word…")); try { await m.stop(); } catch {} finish(); }
async function fromFile(file) {
  if (!file) return; await ensureEngine().catch(() => {}); if (!engine) return;
  if (!/^audio\//.test(file.type || "audio/") || file.size > 60 * 1024 * 1024) return setSt(tt("الملف ده مش مناسب", "That file won't work"), tt("ارفع ملف صوت أصغر من ٦٠ ميجا", "Upload an audio file under 60 MB"));
  setSt(tt("بيسمع التسجيل…", "Listening to the recording…"));
  try {
    const buf = await file.arrayBuffer(); const ctx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 16000, 16000); const au = await ctx.decodeAudioData(buf);
    if (au.duration > 20 * 60) return setSt(tt("التسجيل طويل أوي", "Recording is too long"), tt("أقل من ٢٠ دقيقة", "Under 20 minutes"));
    const ch = au.getChannelData(0); startSession();
    for (let i = 0; i < ch.length; i += au.sampleRate) session.pushAudio(ch.slice(i, i + au.sampleRate), au.sampleRate);
    await session.end(); finish();
  } catch (e) { console.error(e); setSt(tt("مش قادر أقرأ التسجيل ده", "Couldn't read that recording"), tt("جرّب mp3 أو wav أو m4a", "Try mp3, wav or m4a")); }
}
function finish() {
  const list = session ? session.mistakes() : [];
  let done = 0; for (let a = hz.from; a <= hz.to; a++) { const w = (tkFor(hz.s, a) || Q.surahs[hz.s - 1].a[a - 1].split(" ")).length; if (heard.has(a + ":" + w)) done++; }
  const memo = list.filter((e) => MEMO[e.errorClass]);
  if (done) {
    const d = ymd(); H().days[d] = (H().days[d] || 0) + done;
    const bad = new Set(memo.map((e) => hz.s + ":" + e.location.ayah));
    for (let a = hz.from; a <= hz.to; a++) { const k = hz.s + ":" + a; if (bad.has(k)) H().log[k] = (H().log[k] || 0) + 1; else if (H().log[k]) { H().log[k]--; if (!H().log[k]) delete H().log[k]; } }
    save();
    if (done === hz.to - hz.from + 1) rate(memo.length === 0, true);
  }
  const head = done === 0 ? tt("ما اتسمعش آيات كاملة", "No complete verses were heard") : memo.length === 0 ? tt(`قريت ${AR(done)} آية من غير أخطاء في الكلمات، بارك الله فيك`, `${done} verses with no word mistakes`) : tt(`قريت ${AR(done)} آية، وفيه ${AR(memo.length)} أخطاء في الكلمات`, `${done} verses, ${memo.length} word mistakes`);
  $("res").innerHTML = `<div class="card"><h3>${head}</h3><ul>${list.map((e) => { const w = kIdx(e.location.surah, e.location.ayah, e.location.word).map((k) => Q.surahs[e.location.surah - 1].a[e.location.ayah - 1].split(" ")[k] || "").join(" "); return `<li><span class="qtext">${esc(w)}</span> · ${esc(lab(e))} · ${tt("آية", "ayah")} ${AR(e.location.ayah)}</li>`; }).join("")}</ul>
   <p class="mute small">${tt("ملاحظات النطق والتجويد تجريبية، والتصحيح وسيلة مساعدة ومش بديل عن شيخ متقن.", "Pronunciation notes are experimental; this helps but doesn't replace a qualified teacher.")}</p></div>`;
  setSt(tt("دوس على المايك عشان تعيد", "Tap the mic to try again"));
}
function rate(ok, auto) {
  let x = hz.item && H().items.find((y) => y.id === hz.item);
  if (!x) x = H().items.find((y) => y.s === hz.s && y.from <= hz.from && y.to >= hz.to);
  if (!x) { if (!auto) toast(tt("ضيف المقطع ده لمحفوظاتك عشان يتجدول للمراجعة", "Add this passage to your list to schedule reviews")); return; }
  x.lvl = ok ? Math.min(GAPS.length - 1, (x.lvl || 0) + 1) : 0; x.due = addDays(GAPS[x.lvl]); save();
  toast(tt(`المراجعة الجاية بعد ${AR(GAPS[x.lvl])} يوم`, `Next review in ${GAPS[x.lvl]} days`));
}

// ---------- اعرف الآية بصوتك ----------
let findMic = null, findSes = null, found = null;
VIEWS.vfind = async () => {
  await loadQuran();
  view(`<h1>${tt("اعرف الآية بصوتك", "Find a verse by voice")}</h1><div class="center"><button class="rec" id="fm" disabled aria-label="${tt("ابدأ", "Start")}"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg></button><p><b id="stT"></b><br><span class="mute small" id="stS"></span></p><div id="fr"></div></div>`);
  ensureEngine().then(() => { $("fm").disabled = false; setSt(tt("دوس على المايك واقرأ آية أو اتنين", "Tap the mic and recite a verse or two")); }).catch(() => {});
  $("fm").onclick = async () => {
    if (findMic) return stopFind();
    const T = await import(BASE + "engine.js"); let prepared; try { prepared = T.prepareMicrophone(); } catch { return micFail(); }
    found = null; $("fr").innerHTML = ""; findSes = engine.startFreeRecitation();
    findSes.subscribe((e) => { if (e.type !== "position" || e.state !== "locked") return; const c = e.observed && e.observed[0]; if (c && c.confidence >= 0.7) { found = c.span.start; stopFind(); } });
    try { findMic = await engine.listen(findSes, { prepared }); } catch { findMic = null; findSes.dispose(); return micFail(); }
    $("fm").classList.add("live"); setSt(tt("بيسمعك…", "Listening…"));
  };
};
async function stopFind() {
  const m = findMic; findMic = null; $("fm")?.classList.remove("live"); try { await m?.stop(); } catch {}
  if (found) { const f = found; setSt(tt("لقيتها:", "Found it:")); $("fr").innerHTML = `<button class="btn gold" id="of">${esc(surahName(f.surah))}، ${tt("آية", "ayah")} ${ARQ(f.ayah)}</button>`; $("of").onclick = () => go("read", { s: f.surah, a: f.ayah }); }
  else setSt(tt("ملقتهاش، جرّب تقرأ آية أطول بصوت واضح", "Not found; try a longer verse, clearly"));
}
