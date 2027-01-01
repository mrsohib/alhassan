// الأذكار: حصن المسلم بعدّاد، وأدعية من القرآن
let HISN = null;
async function hisn() { if (!HISN) HISN = await getJSON("data/hisn.json"); return HISN; }
const TOP = ["أذكار الصباح والمساء", "أذكار النوم", "أذكار الاستيقاظ من النوم", "الأذكار بعد السلام من الصلاة", "الاستغفار و التوبة", "دعاء الهم والحزن", "دعاء السفر", "الدعاء عند إفطار الصائم"];
const catName = (c) => (S.lang === "en" && c.ce ? c.ce : c.c);

VIEWS.adhkar = async () => {
  await hisn();
  const top = TOP.map((n) => HISN.find((c) => c.c === n)).filter(Boolean);
  view(`<h1>${t("adhkar")}</h1>
  <div class="grid">${top.map((c) => `<button class="tile" data-id="${c.id}"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg><b>${esc(catName(c))}</b><span>${AR(c.i.length)} ${tt("ذكر", "items")}</span></button>`).join("")}
   <button class="tile" id="qd"><svg viewBox="0 0 24 24"><path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/></svg><b>${tt("أدعية من القرآن", "Duas from the Quran")}</b><span>${tt("الآيات اللي فيها «ربنا»", "Verses with Rabbana")}</span></button>
   <button class="tile" data-go2="tasbih"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="9"/></svg><b>${tt("السبحة", "Tasbih")}</b><span>${tt("عدّاد تسبيح", "Counter")}</span></button></div>
  <h2>${tt("كل أبواب حصن المسلم", "All chapters of Hisn al-Muslim")}</h2>
  <input type="search" id="aq" placeholder="${tt("دوّر على باب، زي المطر أو الكرب", "Find a chapter")}" aria-label="${t("search")}">
  <div class="list" id="al" style="margin-top:10px"></div>
  <p class="mute small" style="margin-top:12px">${tt("المصدر: حصن المسلم للشيخ سعيد بن علي بن وهف القحطاني.", "Source: Hisn al-Muslim by Sa'id ibn Ali ibn Wahf al-Qahtani.")}</p>`);
  const draw = (f = "") => { const q = norm(f).toLowerCase(); $("al").innerHTML = HISN.filter((c) => !q || norm(c.c).includes(q) || c.ce.toLowerCase().includes(q)).map((c) => `<button class="item" data-id="${c.id}"><span class="t"><b>${esc(catName(c))}</b><small>${AR(c.i.length)} ${tt("ذكر", "items")}</small></span></button>`).join(""); };
  draw(); $("aq").oninput = (e) => draw(e.target.value);
  $("app").onclick = (e) => { const b = e.target.closest("[data-id]"); if (b) go("dhikr", +b.dataset.id); const g = e.target.closest("[data-go2]"); if (g) go(g.dataset.go2); };
  $("qd").onclick = () => go("qduas");
};

VIEWS.dhikr = async (id) => {
  await hisn(); $("app").onclick = null;
  const c = HISN.find((x) => x.id === id); if (!c) return go("adhkar");
  const day = ymd(); const st = (S.adhkar[id] && S.adhkar[id].d === day) ? S.adhkar[id] : (S.adhkar[id] = { d: day, n: {} });
  view(`<h1>${esc(catName(c))}</h1><div class="bar" style="margin-bottom:12px"><i id="pr"></i></div>
  <div class="list" id="dl">${c.i.map(([tx, n, en], i) => { const done = (st.n[i] || 0) >= n; return `<div class="card dhikr"><div class="tx">${esc(tx)}</div>${S.lang === "en" && en ? `<div class="hd-en">${esc(en)}</div>` : ""}
    <button class="cnt${done ? " done" : ""}" data-i="${i}" aria-label="${tt("عدّ", "Count")}">${done ? tt("خلصت ✓", "Done ✓") : `${AR(st.n[i] || 0)} / ${AR(n)}`}</button></div>`; }).join("")}</div>
  <div class="center"><button class="btn alt" id="rs">${t("reset")}</button></div>`);
  const prog = () => { const tot = c.i.length, d = c.i.filter((x, i) => (st.n[i] || 0) >= x[1]).length; $("pr").style.width = (d / tot) * 100 + "%"; };
  prog();
  $("dl").onclick = (e) => {
    const b = e.target.closest(".cnt"); if (!b) return; const i = +b.dataset.i, n = c.i[i][1];
    if ((st.n[i] || 0) >= n) return; st.n[i] = (st.n[i] || 0) + 1; save();
    try { navigator.vibrate?.(15); } catch {}
    const done = st.n[i] >= n; b.classList.toggle("done", done); b.textContent = done ? tt("خلصت ✓", "Done ✓") : `${AR(st.n[i])} / ${AR(n)}`;
    prog(); if (done) b.closest(".card").nextElementSibling?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  $("rs").onclick = () => { S.adhkar[id] = { d: day, n: {} }; save(); VIEWS.dhikr(id); };
};

VIEWS.qduas = async () => {
  $("app").onclick = null;
  await loadQuran(); if (S.lang === "en") await loadEN();
  const list = await getJSON("data/qduas.json");
  view(`<h1>${tt("أدعية من القرآن", "Duas from the Quran")}</h1><p class="note">${tt("دي كل الآيات اللي ورد فيها «رَبَّنَا»، بنصها من المصحف. دوس على أي آية تفتحها في مكانها.", "Every verse containing “Rabbana”, exactly as in the mushaf. Tap one to open it in place.")}</p>
  <div class="list" id="ql">${list.map(([s, a]) => `<button class="item" data-s="${s}" data-a="${a}"><span class="t"><span class="ayah-day" style="font-size:21px">${esc(Q.surahs[s - 1].a[a - 1])}</span>${S.lang === "en" && EN ? `<small dir="ltr">${esc(EN.a[s - 1][a - 1])}</small>` : ""}<small>${esc(surahName(s))} · ${AR(a)}</small></span></button>`).join("")}</div>`);
  $("ql").onclick = (e) => { const b = e.target.closest("[data-s]"); if (b) go("read", { s: +b.dataset.s, a: +b.dataset.a }); };
};
