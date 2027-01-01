// الحديث: صحيح البخاري وصحيح مسلم، كتاب كتاب
const COLL = { b: ["صحيح البخاري", "Sahih al-Bukhari"], m: ["صحيح مسلم", "Sahih Muslim"] };
let HIDX = null;
async function hIndex() { if (!HIDX) { const x = await getJSON("data/h/index.json"); HIDX = {}; x.forEach((c) => { HIDX[c.id] = c.list; }); } return HIDX; }
const bookName = (c, k) => { const b = HIDX[c].find((x) => x[0] === k); return b ? (S.lang === "en" ? b[2] : b[1]) : ""; };

VIEWS.hadith = async () => {
  await hIndex();
  view(`<h1>${t("hadith")}</h1>
  <div class="chips" id="hc"><button class="chip" data-c="b" aria-pressed="${(S.hc || "b") === "b"}">${tt(COLL.b[0], COLL.b[1])}</button><button class="chip" data-c="m" aria-pressed="${S.hc === "m"}">${tt(COLL.m[0], COLL.m[1])}</button><button class="chip" id="hf">${tt("المفضلة", "Favourites")} (${AR(S.favH.length)})</button></div>
  ${S.lastH ? `<div class="card feat row2"><div class="sp"><b>${tt("كمّل من حيث وقفت", "Continue")}</b><br><span class="mute small">${esc(tt(COLL[S.lastH.c][0], COLL[S.lastH.c][1]))} · ${esc(bookName(S.lastH.c, S.lastH.k))}</span></div><button class="btn gold" id="hcont">${tt("افتح", "Open")}</button></div>` : ""}
  <input type="search" id="hq" placeholder="${tt("اسم الكتاب، زي الصوم أو الأدب", "Book name, e.g. Fasting")}" aria-label="${t("search")}">
  <div class="list" id="hl" style="margin-top:10px"></div>`);
  const c = S.hc || "b";
  const draw = (f = "") => {
    const q = norm(f).toLowerCase();
    $("hl").innerHTML = HIDX[c].filter((b) => !q || norm(b[1]).includes(q) || b[2].toLowerCase().includes(q))
      .map(([k, ar, en, n]) => `<button class="item" data-k="${k}"><span class="num">${AR(k)}</span><span class="t"><b>${esc(S.lang === "en" ? en : ar)}</b><small>${AR(n)} ${tt("حديث", "hadith")}</small></span></button>`).join("");
  };
  draw();
  $("hq").oninput = (e) => draw(e.target.value);
  $("hc").onclick = (e) => { const b = e.target.closest("[data-c]"); if (b) { S.hc = b.dataset.c; save(); VIEWS.hadith(); } };
  $("hf").onclick = () => go("hfav");
  if ($("hcont")) $("hcont").onclick = () => go("hbook", S.lastH);
  $("hl").onclick = (e) => { const b = e.target.closest("[data-k]"); if (b) go("hbook", { c, k: +b.dataset.k }); };
};

function hCard(c, k, h) {
  const [n, ar, en] = h; const fav = S.favH.some((f) => f.c === c && f.n === n);
  return `<div class="card" data-c="${c}" data-n="${esc(n)}"><div class="row2"><b class="sp">${esc(tt(COLL[c][0], COLL[c][1]))} · ${tt("رقم", "No.")} ${AR(Math.floor(n))}</b>
   <button class="chip" data-fav="${esc(n)}" aria-pressed="${fav}">${tt("مفضلة", "Favourite")}</button><button class="chip" data-cp="${esc(n)}">${t("copy")}</button></div>
   <div class="hd-text">${esc(ar)}</div>${S.lang === "en" && en ? `<div class="hd-en">${esc(en)}</div>` : ""}</div>`;
}

VIEWS.hbook = async (a) => {
  await hIndex();
  const { c, k } = a; S.lastH = { c, k }; save();
  loadingBox(tt("بيحمّل الأحاديث…", "Loading hadith…"));
  const all = await getJSON(`data/h/${c}${k}.json`);
  let shown = 0, list = all;
  view(`<p class="mute small">${esc(tt(COLL[c][0], COLL[c][1]))}</p><h1>${esc(bookName(c, k))}</h1>
   <input type="search" id="hs" placeholder="${tt("دوّر جوه الكتاب ده", "Search in this book")}"><p class="mute small" id="hn"></p><div id="hb"></div><div class="center"><button class="btn alt" id="hm">${t("more_btn")}</button></div>`);
  const more = () => { const part = list.slice(shown, shown + 20); shown += part.length; $("hb").insertAdjacentHTML("beforeend", part.map((h) => hCard(c, k, h)).join("")); $("hm").hidden = shown >= list.length; };
  const reset = (q) => { const nq = norm(q); list = nq.length > 1 ? all.filter((h) => norm(h[1]).includes(nq) || (h[2] && h[2].toLowerCase().includes(q.toLowerCase()))) : all; shown = 0; $("hb").innerHTML = ""; $("hn").textContent = `${AR(list.length)} ${tt("حديث", "hadith")}`; more(); };
  reset("");
  let tm; $("hs").oninput = (e) => { clearTimeout(tm); tm = setTimeout(() => reset(e.target.value), 250); };
  $("hm").onclick = more;
  $("hb").onclick = (e) => hAct(e, c, k, all);
};
function hAct(e, c, k, all) {
  const f = e.target.closest("[data-fav]"), cp = e.target.closest("[data-cp]");
  if (f) { const n = isNaN(+f.dataset.fav) ? f.dataset.fav : +f.dataset.fav; const i = S.favH.findIndex((x) => x.c === c && x.n === n); if (i >= 0) S.favH.splice(i, 1); else S.favH.unshift({ c, k, n }); save(); f.setAttribute("aria-pressed", i < 0); toast(i < 0 ? t("saved") : tt("اتشال من المفضلة", "Removed")); }
  if (cp) { const h = all.find((x) => String(x[0]) === cp.dataset.cp); if (h) copyText(`${h[1]}\n[${COLL[c][0]}، ${ARQ(Math.floor(h[0]))}]`); }
}
VIEWS.hfav = async () => {
  await hIndex();
  view(`<h1>${tt("الأحاديث المفضلة", "Favourite hadith")}</h1><div id="fb">${S.favH.length ? `<p class="loading">…</p>` : `<p class="note">${tt("لسه مفيش. دوس «مفضلة» على أي حديث.", "Nothing yet. Tap Favourite on any hadith.")}</p>`}</div>`);
  if (!S.favH.length) return;
  const html = [];
  for (const f of S.favH) { const all = await getJSON(`data/h/${f.c}${f.k}.json`); const h = all.find((x) => x[0] === f.n); if (h) html.push(hCard(f.c, f.k, h)); }
  $("fb").innerHTML = html.join("");
  $("fb").onclick = async (e) => { const card = e.target.closest(".card"); const f = S.favH.find((x) => x.c === card?.dataset.c && String(x.n) === card?.dataset.n); if (f) hAct(e, f.c, f.k, await getJSON(`data/h/${f.c}${f.k}.json`)); };
};
