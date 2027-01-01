# الحسن — المصادر والرخص / Credits and licences

This app is a copy of Al-Baqiyat with the same content, a new look (4 themes) and a dedication. The photos in `img/` are photos of Al-Hajj Hassan Al-Yousfi provided by his family, and are not under any open licence.


- Quran text: quran-json 3.1.2 (QuranEnc / King Fahd Glorious Quran Printing Complex text, Hafs, Uthmani), CC BY-SA 4.0 — `quran-json-CC-BY-SA-4.0.txt`. Same file and checksum as the app إتقان.
- English (the app switches fully between Arabic and English): Quran meanings = Saheeh International (via tanzil.net, in quran-json 3.1.2); Bukhari and Muslim = the English editions in hadith-api (eng-bukhari, eng-muslim); Hisn al-Muslim = the English file of Islamic-Pro-azkar-API. Tafsir al-Muyassar has no open English version, so it stays Arabic. The Quran, hadith and adhkar Arabic texts are always shown as they are.
- Quran font: KFGQPC Uthmanic Script HAFS © King Fahd Glorious Quran Printing Complex (free to use and distribute, not for sale, not modified).
- Mushaf look: same 604 pages and 15 lines per page as the printed Madinah mushaf, drawn with the Complex's own KFGQPC Uthmanic Script HAFS font (free to distribute). The Complex's per-page V4 fonts are switched off in the code: their terms ask for the Complex's prior permission before publishing.
- Page and line layout: quran-qcf4 page data (MIT); juz per page: quran-meta (MIT). Reused from إتقان.
- Tafsir al-Muyassar (King Fahd Complex), from github.com/spa5k/tafsir_api `ar-tafsir-muyassar` (repository MIT — `tafsir_api-MIT.txt`; its listed source is qul.tarteel.ai resource 38).
- Sahih al-Bukhari and Sahih Muslim, Arabic and English: github.com/fawazahmed0/hadith-api (Unlicense, public domain — `hadith-api-Unlicense.txt`). Arabic book titles taken from github.com/AhmedBaset/hadith-json chapter names (titles only).
- Hisn al-Muslim by Sa'id ibn Ali ibn Wahf al-Qahtani, Arabic and English: github.com/YousefAsalya/Islamic-Pro-azkar-API (MIT — `hisn-azkar-api-MIT.txt`).
- Prayer times: adhan 4.4.6 (MIT — `adhan-MIT.txt`), calculated on the device.
- Recitation correction: Tilawa v6 models and SDK (MIT), ONNX Runtime Web (MIT), the same engine as إتقان (see إتقان's LICENSES).
- Recitation audio (streamed, not bundled): everyayah.com. Radio list (streamed): mp3quran.net.
- UI font: Changa, SIL Open Font License 1.1.
- "Quranic duas" = every verse containing «ربنا», computed from the Quran text. "Stories of the prophets" = verses naming each prophet, computed from the Quran text; the lists for هود، صالح، يحيى were checked by hand because those words also have other meanings.
- Tilawa v6 third-party notices: `tilawa-NOTICE.md`.
