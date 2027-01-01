// الحسن: بيخزّن ملفات الابليكيشن على الجهاز عشان يفتح من غير نت بعد أول مرة
const V = "alhassan-v1";
const SHELL = ["./", "index.html", "styles.css", "manifest.json", "icon.svg", "icon-192.png", "lib/adhan-4.4.6.umd.min.js", "js/splash.js", "js/core.js", "img/hassan-1.jpg", "img/hassan-2.jpg", "img/hassan-face.jpg", "js/quran.js", "js/hadith.js", "js/adhkar.js", "js/prayer.js", "js/hifz.js", "js/more.js", "js/main.js",
  "quran.json", "pages.json", "kfgqpc-hafs.otf", "data/en.json", "data/hisn.json", "data/t/index.json", "data/h/index.json", "data/prophets.json", "data/qduas.json",
  "fonts/changa-arabic-400-normal.woff2", "fonts/changa-arabic-500-normal.woff2", "fonts/changa-arabic-700-normal.woff2", "fonts/changa-latin-400-normal.woff2", "fonts/changa-latin-500-normal.woff2", "fonts/changa-latin-700-normal.woff2"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V && !k.startsWith("tilawa")).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || /\.onnx$|\.wasm$/.test(u.pathname)) return;
  const put = (r) => { if (r.ok) { const cp = r.clone(); caches.open(V).then((c) => c.put(e.request, cp)); } return r; };
  // كود الابليكيشن بيتجاب من النت الأول عشان التحديثات توصل علطول، ولو مفيش نت بيفتح من الجهاز
  if (/\/$|\.(html|js|css|webmanifest)$|manifest\.json$/.test(u.pathname)) { e.respondWith(fetch(e.request).then(put).catch(() => caches.match(e.request, { ignoreSearch: true }))); return; }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then(put)));
});
