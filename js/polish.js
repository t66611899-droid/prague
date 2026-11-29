/* polish: עיצוב בלבד. לא נוגע בנתונים, בכספת, בכרטיסים או בפריט הפרטי.
   • אייקוני קו דקים ואחידים במקום אימוג'י צבעוניים: בתפריט, בכפתורים, בתחנות, בצ'יפים ובכותרות.
     אימוג'י שאין לו אייקון: נעלם מכפתורים וכותרות, ובמקומות של אייקון מופיעה נקודה עדינה.
   • מסכי סיום יום ופתיחים: בלי נצנצים, שלג, כתב נטוי ומוטה. טיפוגרפיה נקייה, כרטיס זכוכית שקט.
   • חלונות: גרירה לסגירה רק מהחלק העליון, כדי שגלילה בתוך החלון לא "תיתקע".
   מוגן: אם משהו כאן נכשל, האפליקציה נשארת כמו קודם. */
"use strict";
(function () {
try {
const P = {
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.6-4.6",
  ticket: "M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3zM14 6v12",
  talk: "M4 5h16v11H10l-5 4v-4H4zM8 9.5h8M8 12.5h5",
  camera: "M4 8h3l2-3h6l2 3h3v11H4zM12 10.5a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z",
  hotel: "M3 20V9l9-5 9 5v11M9 20v-5h6v5M3 20h18",
  sos: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6",
  bag: "M6 8.5h12l1 11.5H5zM9 8.5V6.5a3 3 0 0 1 6 0v2",
  suitcase: "M4 8h16v11H4zM9 8V5h6v3M9 12v3M15 12v3",
  lock: "M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3",
  gear: "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1",
  signal: "M5 19v-3M9.5 19v-6M14 19v-9M18.5 19V6",
  sun: "M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19",
  check: "M4 12.5l5 5L20 6.5",
  bell: "M6 16v-5a6 6 0 1 1 12 0v5l2 2H4zM10 20.5a2 2 0 0 0 4 0",
  compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
  cloud: "M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18z",
  phone: "M8 3h8v18H8zM11 18h2",
  pin: "M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10zM12 9.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8z",
  map: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",
  down: "M12 4v11M7 10.5l5 5 5-5M5 20h14",
  plus: "M12 5v14M5 12h14",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
  film: "M4 5h16v14H4zM8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  snow: "M12 2v20M4.2 7l15.6 10M19.8 7L4.2 17M9 4l3 2 3-2M9 20l3-2 3 2",
  tree: "M12 3l-6 8h3.5L6 16h12l-3.5-5H18zM12 16v5",
  gem: "M6 4h12l3 5-9 11L3 9zM3 9h18M9 4l3 16 3-16",
  bridge: "M2 17h20M4 17v-4a8 8 0 0 1 16 0v4M8 17v-3M12 17v-4M16 17v-3",
  palette: "M12 3a9 9 0 0 0 0 18c1 0 1.5-.8 1.5-1.6 0-.9-.7-1.4-.7-2.2 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4C21 6.7 17 3 12 3zM7.5 11h.01M10 7.5h.01M14.5 7.5h.01",
  food: "M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-1.7 0-3 2-3 5s1.3 4 3 4v9",
  castle: "M4 21V9h3V6h2v3h2V5h2v4h2V6h2v3h3v12zM10 21v-4a2 2 0 0 1 4 0v4",
  sunset: "M3 18h18M7 18a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.6 1.6M19.1 8.9l-1.6 1.6M2 14h2M20 14h2",
  music: "M4 15v-3a8 8 0 0 1 16 0v3M4 15h3v5H4zM17 15h3v5h-3z",
  building: "M5 21V4h14v17M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4",
  waves: "M2 10c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 16c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2",
  shirt: "M8 4l4 2 4-2 4 3-2 4-2-1v10H8V10l-2 1-2-4z",
  glass: "M6 3h12l-1.5 9a4.5 4.5 0 0 1-9 0zM12 16.5V21M8 21h8",
  shoe: "M3 16V9l4 1 3 3 5 1c3 .5 6 1.5 6 3.5V19H3z",
  train: "M6 4h12v11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2zM6 10h12M9 13.5h.01M15 13.5h.01M8.5 17L6.5 20M15.5 17l2 3",
  plane: "M2.5 13.5l7-1.5L13 4h2.5l-1.5 8 5.5-1.2 1.5-2.3h1.5L21 13l1 3h-1.5l-1.5-2.3-5.5 1.2 1.5 6.1H13l-3.5-6.1-7 1.6z",
  home: "M4 11l8-7 8 7v9H4zM10 20v-5h4v5",
  moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
  lamp: "M9 3h6l1 4H8zM12 7v13M8 21h8M10 10h4",
  id: "M3 6h18v12H3zM8.5 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM6 16c.5-1.2 1.5-1.8 2.5-1.8s2 .6 2.5 1.8M14 10h4M14 13.5h3",
  car: "M4 16v-4l2-5h12l2 5v4zM4 16v3M20 16v3M7.5 13h.01M16.5 13h.01",
  receipt: "M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21zM9 8h6M9 12h6M9 16h4",
  cash: "M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM6 10v4M18 10v4",
  ship: "M3 15l1.5 5h15l1.5-5zM6 15V9h12v6M12 4v5M9 6h6",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  door: "M6 21V3h12v18M4 21h16M14.5 12h.01",
  walk: "M13 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10 21l2-6-2-3 1-4 3 2 3 1M12 15l3 6M9 12l-2 2",
  warn: "M12 3L2 20h20zM12 9v5M12 17h.01",
  book: "M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11",
  people: "M9 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM3 20c.7-3 3.2-4.5 6-4.5s5.3 1.5 6 4.5M16 6.5a2.5 2.5 0 1 1 0 5M18 15c1.6.6 2.6 2 3 4",
  thermo: "M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z",
  rain: "M7 15h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 15zM8 18l-1 2M12 18l-1 2M16 18l-1 2",
  coin: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM14.5 9.5c-.5-.9-1.4-1.4-2.5-1.4-1.4 0-2.4.8-2.4 1.9 0 2.6 5 1.4 5 4 0 1.1-1 1.9-2.5 1.9-1.2 0-2.1-.5-2.6-1.4M12 6.5v1.6M12 15.9v1.6",
  key: "M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM11 13l9-9M17 7l2 2M15 9l1.5 1.5",
  chat: "M4 5h16v11H10l-5 4v-4H4z",
  play: "M7 4l13 8-13 8z",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6",
  dot: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
};
const E = {
  "🔍": "search", "🔎": "search", "🎟": "ticket", "🎫": "ticket", "🗣": "talk", "📸": "camera", "📷": "camera", "🏨": "hotel", "🛏": "hotel", "🆘": "sos",
  "🧳": "suitcase", "🛄": "suitcase", "🔒": "lock", "⚙": "gear", "📶": "signal", "☀": "sun", "🌤": "sun", "✅": "check", "🔔": "bell", "🧭": "compass", "☁": "cloud",
  "📲": "phone", "📱": "phone", "📍": "pin", "🗺": "map", "🏙": "building", "📥": "down", "➕": "plus", "📅": "cal", "🗓": "cal", "🎬": "film", "⏱": "clock", "🕐": "clock",
  "🕰": "clock", "⏰": "clock", "⏳": "clock", "🥶": "snow", "❄": "snow", "🎄": "tree", "🌳": "tree", "🛍": "bag", "🎒": "bag", "💎": "gem", "🌉": "bridge", "🎨": "palette",
  "🍕": "food", "🍜": "food", "🍽": "food", "🥐": "food", "☕": "food", "🏰": "castle", "🏯": "castle", "⛪": "castle", "🌆": "sunset", "🌄": "sunset", "🎧": "music", "🏢": "building",
  "🏛": "building", "🌊": "waves", "🧥": "shirt", "🍻": "glass", "🍸": "glass", "👟": "shoe", "🚆": "train", "🚋": "train", "🚇": "train", "✈": "plane", "🛫": "plane", "🛬": "plane",
  "🏠": "home", "🌙": "moon", "🏮": "lamp", "🪪": "id", "🛂": "id", "🚕": "car", "🚖": "car", "🧾": "receipt", "💵": "cash", "💶": "cash", "💰": "coin", "💱": "coin", "🚢": "ship",
  "💌": "mail", "✉": "mail", "⭐": "star", "❤": "heart", "🚪": "door", "🚶": "walk", "⚠": "warn", "📔": "book", "📖": "book", "👨‍👩‍👦": "people", "🧑‍🤝‍🧑": "people", "🌡": "thermo",
  "🌧": "rain", "☔": "rain", "🔑": "key", "💬": "chat", "▶": "play", "🗿": "building", "🐴": "building", "🗼": "building", "🌿": "tree", "🎉": "music", "🍺": "glass", "🧆": "food", "🥗": "food",
  "🛒": "bag", "🏧": "cash", "🚻": "door", "🌍": "map", "🗑": "trash", "✨": "spark", "🇨🇿": "map"
};
const svg = k => `<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k] || P.dot}"/></svg>`;
const RX = /^\s*((?:\p{Extended_Pictographic}|\p{Regional_Indicator}{2})(?:️|‍(?:\p{Extended_Pictographic}))*️?)\s*/u;
const keyOf = e => E[e] || E[e.replace(/️/g, "")] || E[[...e][0]] || null;
/* אייקון במקום אימוג'י בתחילת אלמנט. box = מקום של אייקון בלבד (אז תמיד מציגים משהו) */
function swap(el, box) {
  if (!el || el.dataset.pi) return; el.dataset.pi = "1";
  const tn = [...el.childNodes].find(n => n.nodeType === 3 && n.nodeValue.trim()) ; if (!tn) return;
  const m = RX.exec(tn.nodeValue); if (!m || (tn.previousSibling && tn.previousSibling.nodeType === 1 && !box)) return;
  const k = keyOf(m[1]); tn.nodeValue = tn.nodeValue.slice(m[0].length);
  if (k || box) { const t = document.createElement("template"); t.innerHTML = svg(k || "dot"); el.insertBefore(t.content.firstChild, tn); }
}
const BOX = ".st-ic, .nx-ic, .m6 button > span:first-child, .mgrp summary > span:first-child, .menu button > span:first-child, .hero > span";
const LEAD = ".btn, .chipbtn, .mchip, #dayStrip span, .pill, .opt-b, h2, h3, .pc-tip, .meta span, .jb, .nx-btns a, .nx-btns button, .lnk, .rmain b, summary b, .card > b, .pin-l, .jm-del";
function pass(root) {
  try { const r = root && root.querySelectorAll ? root : document;
    r.querySelectorAll(BOX).forEach(el => swap(el, true));
    r.querySelectorAll(LEAD).forEach(el => { if (el.closest("#tkView, input, textarea, [contenteditable]")) return; swap(el, false); });
  } catch (e) {}
}
let q = new Set(), raf = 0;
const mo = new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(n => { if (n.nodeType === 1) q.add(n.parentElement || n); }); if (!raf) raf = requestAnimationFrame(() => { raf = 0; const list = [...q]; q.clear(); list.forEach(pass); }); });
const start = () => { if (!document.body) return setTimeout(start, 50); pass(document); mo.observe(document.body, { childList: true, subtree: true }); };
start();

/* ---------- חלונות: גרירה לסגירה רק מהחלק העליון (הכותרת והידית), שגלילה לא תיתקע ---------- */
document.addEventListener("touchstart", e => { try { const mb = document.getElementById("mbox"); if (!mb || !mb.contains(e.target)) return; const y = e.touches[0].clientY - mb.getBoundingClientRect().top, t = e.target;
  if (y > 90 && t.classList && !t.classList.contains("no-drag")) { t.classList.add("no-drag"); setTimeout(() => { try { t.classList.remove("no-drag"); } catch (x) {} }, 700); } } catch (x) {} }, { capture: true, passive: true });

/* "לאן?" מבקש מיקום (רק כשנפתח), ואז הוא נכבה לבד אחרי 10 דקות */
try { if (typeof window.openGo === "function") window.openGo = (o => function () { try { if (typeof gps === "undefined" || !gps) startGPS(true); else window.__gpsT = Date.now(); } catch (e) {} return o.apply(this, arguments); })(window.openGo); } catch (e) {}
/* בלי "קונפטי של שלג" ברגעים חגיגיים */
try { window.snowBurst = function () {}; } catch (e) {}
const css = document.createElement("style");
css.textContent = `
/* אייקוני קו */
.pi{width:1.15em;height:1.15em;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;vertical-align:-.2em}
.jm-del .pi,.btn .pi,.chipbtn .pi,.mchip .pi,.opt-b .pi,.nx-btns .pi{margin-inline-end:.4em}
h2 .pi,h3 .pi,summary b .pi,.card > b .pi{display:none}
.meta span .pi,.jb .pi,#dayStrip span .pi,.pc-tip .pi{width:1em;height:1em;margin-inline-end:.35em;opacity:.8}
.pin-l .pi{display:none}
.st-ic,.nx-ic{color:var(--c,var(--ink))}
.st-ic .pi{width:20px;height:20px;stroke-width:1.8}
.nx-ic .pi{width:26px;height:26px;stroke-width:1.7}
.hero > span{display:grid;place-items:center}
.hero > span .pi{width:84px;height:84px;stroke-width:1.2;color:#fff;opacity:.95}
/* תפריט: אריחים נקיים */
.m6 button > span:first-child,.menu button > span:first-child{display:grid;place-items:center;color:var(--ink)}
.m6 button > span:first-child .pi{width:30px;height:30px;stroke-width:1.6}
.menu button > span:first-child .pi{width:24px;height:24px}
.mgrp summary > span:first-child{display:grid;place-items:center}.mgrp summary > span:first-child .pi{width:22px;height:22px}
.m6 button{box-shadow:none!important;border:1px solid var(--line)}
/* שקט יותר: צללים רכים, פחות צבע */
.st-ic{background:color-mix(in srgb,var(--c,#888) 10%,var(--card))!important}
#dayStrip span{background:transparent;border:1px solid var(--line);font-weight:600}
#nxMore .ask,.ask{box-shadow:none}
/* חלונות: גלילה חלקה */
.mbox{overscroll-behavior:contain;-webkit-overflow-scrolling:touch}

/* ---------- מסכי קולנוע (סיום יום, פתיחים): אלגנטי ושקט ---------- */
#cine [class*="snow"],#cine snow,#intro [class*="snow"],#intro snow,#cine [class*="confetti"],#intro [class*="confetti"],#cine .sparks,#intro .sparks,#intro .bokeh,#intro [class*="bokeh"]{display:none!important}
#cine .cn-title{animation:pFade .7s ease forwards!important;transform:none!important}
#cine .cn-title small{transform:none!important;background:rgba(255,255,255,.16)!important;color:#fff!important;font-weight:600!important;letter-spacing:.04em;border-radius:999px;padding:5px 12px!important;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
#cine .cn-title h1{transform:none!important;font-weight:700!important;-webkit-text-stroke:0!important;text-shadow:0 2px 18px rgba(0,0,0,.45)!important;letter-spacing:-.025em}
#cine .cn-title p{opacity:.85}
#cine .cn-stats{border:1px solid rgba(255,255,255,.14)!important;background:rgba(14,16,28,.62)!important;border-radius:22px!important;bottom:calc(env(safe-area-inset-bottom,0px) + 218px)!important;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
#cine .cn-nums b{font-weight:600!important;font-size:1.7rem!important}
#cine .cn-nums small{opacity:.65!important;font-size:.72rem!important;letter-spacing:.02em}
#cine .cn-done{left:16px!important;right:16px!important;bottom:calc(env(safe-area-inset-bottom,0px) + 16px)!important;background:rgba(14,16,28,.72);border:1px solid rgba(255,255,255,.12);border-radius:22px;padding:16px 16px 14px;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);text-align:start!important}
#cine .cn-done h2{transform:none!important;color:#fff!important;font-size:1.25rem!important;font-weight:600!important;text-shadow:none!important;margin:0 0 4px!important}
#cine .cn-push{color:rgba(255,255,255,.8)!important;font-weight:500!important;font-size:.95rem!important}
#cine .cn-done p{opacity:.8;font-size:.92rem}
#cine .cn-done .row{justify-content:stretch!important}#cine .cn-done .row .btn{flex:1}
#cine .cn-lvl{background:rgba(255,255,255,.16)!important;color:#fff!important;font-weight:600!important;backdrop-filter:blur(10px)}
#cine .cn-land h1,#intro h1,#intro h2{text-shadow:0 2px 18px rgba(0,0,0,.4)!important;-webkit-text-stroke:0!important}
#intro .stamp{transform:none!important}
.burst,.snow,#intro .fx,#cine .fx,#cine canvas.fx{display:none!important}
header.jd:not(:has(img)){aspect-ratio:auto!important;min-height:0;background:linear-gradient(135deg,color-mix(in srgb,var(--day,#d42a33) 85%,#000),#1b1d26)!important}
header.jd:not(:has(img))::after{display:none}
header.jd:not(:has(img)) div{padding:18px 18px 16px;text-shadow:none}
#cine .cn-title{background:rgba(14,16,28,.52);border:1px solid rgba(255,255,255,.1);border-radius:22px;padding:14px 16px 12px;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}
#cine .cn-title small{background:rgba(255,255,255,.12)!important}
#cine .cn-title h1{font-size:clamp(1.8rem,8.5vw,2.6rem)!important;text-shadow:none!important}
#cine .cn-title p{text-shadow:none!important}
.btn.what{background:var(--card2)!important;border:1px solid var(--line)!important;color:var(--ink)!important;box-shadow:none!important;font-weight:600}
@keyframes pFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
`;
document.head.appendChild(css);
(window.__mods = window.__mods || {}).polish = "ok";
} catch (err) { try { (window.__mods = window.__mods || {}).polish = "fail"; } catch (e) {} }
})();
