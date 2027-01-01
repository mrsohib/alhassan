// الحسن: شاشة الترحيب، صورة الحاج حسن كبيرة مع الدعاء ٥ ثواني وبعدين الرئيسية
// كل فتحة بتبدّل بين الصورتين
(function () {
  var root = document.documentElement, st = {}, n = 0;
  try { st = JSON.parse(localStorage.getItem("alhassan.v1") || "{}") || {}; } catch (e) {}
  var skins = { paper: 1, olive: 1, navy: 1, night: 1 }, skin = skins[st.skin] ? st.skin : "paper";
  root.dataset.skin = skin; root.dataset.mode = skin === "night" ? "dark" : "light";
  if (st.lang === "en") { root.lang = "en"; root.dir = "ltr"; }
  try { n = (+localStorage.getItem("alhassan.splash") || 0) + 1; localStorage.setItem("alhassan.splash", String(n)); } catch (e) {}
  var img = document.getElementById("splashImg");
  img.src = n % 2 ? "img/hassan-1.jpg" : "img/hassan-2.jpg";
  img.alt = st.lang === "en" ? "Al-Hajj Hassan Al-Yousfi" : "الحاج حسن اليوسفي";
  if (st.lang === "en") {
    document.getElementById("splashDua").textContent = "O Allah, have mercy on him and forgive him";
    document.getElementById("splashFor").textContent = "Sadaqah jariyah for the soul of Al-Hajj Hassan Al-Yousfi";
  }
  var el = document.getElementById("splash");
  setTimeout(function () { el.classList.add("out"); setTimeout(function () { el.hidden = true; }, 700); }, 5000);
})();
