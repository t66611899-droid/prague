/* mapclean: מפה שקטה.
   • ברירת מחדל: רק התחנות של היום הנבחר, ממוספרות 1, 2, 3… לפי הסדר, עם קו דק ביניהן. צבע אחד לכל יום.
   • המלון תמיד על המפה, באייקון משלו (לא כמספר).
   • סימנים שנופלים אחד על השני: הראשון בתור (או "הבא") נשאר עם מספר, השאר נהיים נקודה קטנה עד שמתקרבים.
   • שמות רק מזום קרוב, ורק כשיש להם מקום (בלי חפיפות).
   • "📅 כל הימים": כל התחנות של כל הימים, כל יום בצבע שלו. "⭐ שמורים": המקומות השמורים והנקודות של "שווה בסביבה".
     הם בשכבה נפרדת, מוסתרים כברירת מחדל כדי שהמסלול של היום יהיה נקי. תוצאות חיפוש ("לאן?") מופיעות רק כשמחפשים.
   מוגן: אם משהו כאן נכשל, המפה הקודמת נשארת. */
"use strict";
(function () {
try {
if (typeof DAYC === "undefined" || typeof drawMarkers !== "function") return;
["#5c6470", "#d42a33", "#7a4fe0", "#0e9a86", "#1971c2"].forEach((c, i) => { if (i < DAYC.length) DAYC[i] = c; }); /* 30.11 טיסה · 1.12 · 2.12 · 3.12 · 4.12 חזרה */
try { document.documentElement.style.setProperty("--day", DAYC[curDay]); } catch (e) {}
const S = { all: false, extra: false };
let hotelMk = null;
const isHotel = s => s.at === "hotel";
const PRI = { next: 0, now: 1, "": 2, fx: 2, later: 3, past: 4, done: 5, skip: 5 };

function mkPin(lead, n, st, color, di) {
  const inf = sinfo(lead), pl = lead.at ? place(lead.at) : null, name = pl ? pl.name : lead.n.split(" – ")[0];
  const c = document.createElement("div"); c.className = "mkc stop"; c.style.zIndex = st === "next" ? 9 : st === "now" ? 8 : st === "past" || st === "done" ? 2 : 5;
  c.dataset.pri = (PRI[st] != null ? PRI[st] : 2) * 100 + n + (di || 0) * 1000;
  c.innerHTML = `<button type="button" class="pin ${st}${isFixed(lead) ? " fx" : ""}" style="${color ? "--day:" + color : ""}" aria-label="${esc(n + ". " + name)}"><span class="pin-n">${st === "done" ? "✓" : n}</span><span class="pin-l">${inf.ic} ${bd(name)}</span></button>`;
  c.firstChild.addEventListener("click", e => { e.stopPropagation(); openPlace({ stopId: lead.id }); });
  return c;
}
function drawDay(di, color, withStatus) {
  const L = withStatus ? live(di) : null, groups = new Map(); let n = 0;
  plan[di].stops.forEach(s => { const l = loc(s); if (!l || isHotel(s) || (window.__optNo && window.__optNo(plan[di].date, s))) return; /* "לא הולך": לא על המפה */ n++; const k = l.lat.toFixed(4) + "," + l.lng.toFixed(4); if (!groups.has(k)) groups.set(k, { l, items: [] }); groups.get(k).items.push({ s, n }); });
  for (const g of groups.values()) {
    const sts = g.items.map(x => withStatus ? stopStatus(x.s, L) : ""), gone = x => ["done", "skip", "past", "later"].includes(x);
    const lead = g.items[sts.indexOf("next")] || g.items[sts.indexOf("now")] || g.items.find((x, i) => !gone(sts[i])) || g.items[g.items.length - 1];
    const st = sts.includes("next") ? "next" : sts.includes("now") ? "now" : sts.length && sts.every(x => x === "done") ? "done" : sts.length && sts.every(gone) ? "past" : "";
    const el = mkPin(lead.s, lead.n, st, color, di);
    stopMarkers.push({ m: new maplibregl.Marker({ element: el }).setLngLat([g.l.lng, g.l.lat]).addTo(map), el });
  }
}
function drawHotel() {
  const h = place("hotel"); if (!h || h.lat == null) return;
  if (!hotelMk) { const c = document.createElement("div"); c.className = "mkc hotelmk"; c.style.zIndex = 7;
    c.innerHTML = `<button type="button" class="pin-h" aria-label="המלון"><span>🏨</span></button>`;
    c.firstChild.addEventListener("click", e => { e.stopPropagation(); openPlace({ placeKey: "hotel" }); });
    hotelMk = new maplibregl.Marker({ element: c }).setLngLat([h.lng, h.lat]).addTo(map); }
  else hotelMk.setLngLat([h.lng, h.lat]);
}
const oldDraw = window.drawMarkers;
window.drawMarkers = function () {
  try {
    if (!map) return;
    stopMarkers.forEach(x => x.m.remove()); stopMarkers = [];
    if (S.all) plan.forEach((d, i) => drawDay(i, DAYC[i], false)); else drawDay(curDay, null, true);
    drawHotel();
    $("#map").classList.toggle("few", false);
    drawPoi(); applyVis(); declutter();
  } catch (e) { try { oldDraw(); } catch (x) {} }
};
/* כל הימים: הקווים של כל הימים, כל אחד בצבע שלו */
const oldRoute = window.drawRoute;
window.drawRoute = function () {
  if (!S.all) return oldRoute.apply(this, arguments);
  try { if (!map || !map.getSource("plan")) return; const f = [];
    plan.forEach((d, i) => { const L = dayLine(i); L.legs.filter(l => l.coords.length > 1).forEach(l => f.push({ type: "Feature", properties: { real: l.real, c: DAYC[i] }, geometry: { type: "LineString", coordinates: l.coords } })); });
    map.getSource("plan").setData({ type: "FeatureCollection", features: f }); map.getSource("nextleg").setData(emptyFC); if (map.getSource("meline")) map.getSource("meline").setData(emptyFC);
  } catch (e) { return oldRoute.apply(this, arguments); }
};

/* ---------- בלי חפיפות ---------- */
let raf = 0;
function declutter() {
  if (!map || !stopMarkers.length) return; const z = map.getZoom(), taken = [], boxes = [];
  const items = stopMarkers.map(x => ({ el: x.el, p: map.project(x.m.getLngLat()), pri: +x.el.dataset.pri || 0 })).sort((a, b) => a.pri - b.pri);
  if (hotelMk) { const p = map.project(hotelMk.getLngLat()); taken.push(p); }
  const R = S.all ? 22 : 30, labelZ = S.all ? 16 : 15;
  for (const it of items) {
    const pin = it.el.firstChild, next = pin.classList.contains("next"), hit = taken.some(q => Math.abs(q.x - it.p.x) < R && Math.abs(q.y - it.p.y) < R);
    pin.classList.toggle("tuck", hit && !next); if (!hit || next) taken.push(it.p);
    if (!it.el.dataset.z) it.el.dataset.z = it.el.style.zIndex || 5; it.el.style.zIndex = hit && !next ? 1 : it.el.dataset.z; /* נקודה קטנה תמיד מתחת למספרים */
    let lb = false;
    if (!hit && (z >= labelZ || (next && z >= 13.5))) { const lab = pin.querySelector(".pin-l"), w = (lab && lab.offsetWidth) || 120, b = { x1: it.p.x - w / 2, x2: it.p.x + w / 2, y1: it.p.y + 20, y2: it.p.y + 42 };
      lb = !boxes.some(o => b.x1 < o.x2 && b.x2 > o.x1 && b.y1 < o.y2 && b.y2 > o.y1) && !taken.some(q => q !== it.p && q.x > b.x1 - 14 && q.x < b.x2 + 14 && q.y > b.y1 - 14 && q.y < b.y2 + 14); if (lb) boxes.push(b); }
    pin.classList.toggle("lb", lb);
  }
}
const dq = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; try { declutter(); } catch (e) {} }); };

/* ---------- שכבה נפרדת: שמורים + "שווה בסביבה" ---------- */
const EXTRA = ["poi-dot", "poi-label", "saved-dot", "saved-label"];
function applyVis() { try { if (!map || !map.getStyle()) return; const v = S.extra ? "visible" : "none"; EXTRA.forEach(id => { if (map.getLayer(id) && map.getLayoutProperty(id, "visibility") !== v) map.setLayoutProperty(id, "visibility", v); }); } catch (e) {} }

/* ---------- המתגים הקטנים ---------- */
function chips() {
  const hud = $("#hud"); if (!hud || $("#mapChips")) return;
  const w = document.createElement("div"); w.id = "mapChips";
  w.innerHTML = `<button type="button" class="mchip" id="mcAll" aria-pressed="false">📅 כל הימים</button><button type="button" class="mchip" id="mcExtra" aria-pressed="false">⭐ שמורים</button>`;
  hud.appendChild(w);
  $("#mcAll").onclick = () => setAll(!S.all); $("#mcExtra").onclick = () => setExtra(!S.extra);
}
function setAll(on) {
  S.all = on; const b = $("#mcAll"); if (b) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }
  document.documentElement.classList.toggle("alldays", on); window.drawMarkers(); window.drawRoute();
  if (on) { try { const pts = plan.flatMap(d => d.stops.map(loc).filter(Boolean)); const bb = pts.reduce((a, p) => [[Math.min(a[0][0], p.lng), Math.min(a[0][1], p.lat)], [Math.max(a[1][0], p.lng), Math.max(a[1][1], p.lat)]], [[180, 90], [-180, -90]]);
      const inCity = pts.filter(p => hav(p, { lat: 50.0875, lng: 14.4213 }) < 6000); const cb = inCity.reduce((a, p) => [[Math.min(a[0][0], p.lng), Math.min(a[0][1], p.lat)], [Math.max(a[1][0], p.lng), Math.max(a[1][1], p.lat)]], [[180, 90], [-180, -90]]);
      map.fitBounds(inCity.length ? cb : bb, { padding: mapPad(), maxZoom: 15, pitch: 0, bearing: 0, duration: REDUCED ? 0 : 700 }); } catch (e) {} }
  else flyDay(curDay);
}
function setExtra(on) { S.extra = on; const b = $("#mcExtra"); if (b) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); } applyVis(); if (on) toast("⭐ שמורים ו\"שווה בסביבה\" על המפה", 1800); }
/* בחירת יום מחזירה למסלול של אותו יום */
if (typeof window.selectDay === "function") window.selectDay = (old => function () { if (S.all) { S.all = false; const b = $("#mcAll"); if (b) { b.classList.remove("on"); b.setAttribute("aria-pressed", false); } document.documentElement.classList.remove("alldays"); } return old.apply(this, arguments); })(window.selectDay);

const hook = () => { if (!map || !map.on) return setTimeout(hook, 400);
  map.on("zoom", dq); map.on("moveend", dq); map.on("rotate", dq); map.on("pitch", dq);
  map.on("styledata", applyVis); map.on("style.load", () => setTimeout(() => { applyVis(); declutter(); }, 60));
  chips(); window.drawMarkers(); };
hook();
window.__mapClean = { S, setAll, setExtra, declutter };
(window.__mods = window.__mods || {}).mapclean = "ok";
} catch (err) { try { (window.__mods = window.__mods || {}).mapclean = "fail: " + (err && err.message || err); } catch (e) {} }
})();

/* ---------- 30.11 על המפה: מודיעין → נתב״ג (רכבת) → טרמינל 3 → קשת טיסה לפראג → המלון (נסיעה) ----------
   בלי כתובת הבית בשום מקום. המלון: הנקודה שכבר קיימת (בטלפון היא מתעדכנת מהכספת). עד הנחיתה המפה מתמקדת בישראל, אחריה בפראג. */
(function () {
try {
const D0 = "2026-11-30", IL = p => p && p.lng > 30; /* נקודות בישראל */
const isD0 = () => { try { return plan[curDay] && plan[curDay].date === D0 && !(window.__mapClean && window.__mapClean.S.all); } catch (e) { return false; } };
const landed = () => { try { const T = tripNow(); return T.w.getTime() >= Date.UTC(2026, 10, 30, 21, 35) + (typeof fltAdj === "function" ? fltAdj("out") : 0); } catch (e) { return false; } };
const P = k => TRIP.places[k];
/* מסלול הרכבת (בערך לאורך הקו): מודיעין מרכז → פאתי מודיעין → נתב״ג */
const RAIL = () => [[P("modiin").lng, P("modiin").lat], [34.9607, 31.8935], [34.9330, 31.9290], [34.8990, 31.9700], [P("tlvrail").lng, P("tlvrail").lat]];
function arc(a, b, n = 48) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], c = [mx - dy * 0.18, my + dx * 0.18], out = [];
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); } return out; }
/* getRoute: בישראל לא שואלים את שרת ההליכה (זו רכבת), אז מחזירים קו בלי "🚶" */
if (typeof window.getRoute === "function") window.getRoute = (o => function (a, b) { if (IL(a) && IL(b)) { const dd = hav(a, b); return { coords: [[a.lng, a.lat], [b.lng, b.lat]], dist: dd, dur: dd > 3000 ? 17 : Math.max(3, dd / WALK), real: false }; } return o.apply(this, arguments); })(window.getRoute);
/* נסיעה מהשדה למלון: מסלול כביש אמיתי (פעם אחת, נשמר בטלפון), אחרת קו ישר */
let car = LS.get("carAir", null), carBusy = false;
function carRoute(h) { const a = P("airport"), k = h.lat.toFixed(4) + "," + h.lng.toFixed(4); if (car && car.k === k) return decodePoly(car.g);
  if (!carBusy && navigator.onLine !== false) { carBusy = true; fetch(`https://routing.openstreetmap.de/routed-car/route/v1/driving/${a.lng},${a.lat};${h.lng},${h.lat}?overview=full&geometries=polyline`).then(r => r.json()).then(j => { const R = j.routes && j.routes[0]; if (R) { car = { k, g: R.geometry }; LS.set("carAir", car); try { window.drawRoute(); } catch (e) {} } }).catch(() => {}).finally(() => { carBusy = false; }); }
  return [[a.lng, a.lat], [h.lng, h.lat]]; }
let plane = null;
function planeMk(on, pts) { try { if (!on) { if (plane) { plane.remove(); plane = null; } return; } const i = Math.floor(pts.length / 2), p = pts[i], q = pts[i + 1], ang = Math.atan2(q[0] - p[0], q[1] - p[1]) * 180 / Math.PI;
  if (!plane) { const c = document.createElement("div"); c.className = "mkc"; c.style.zIndex = 4; c.innerHTML = `<div class="fl-mk"><span class="fl-ic">✈️</span><b>18:25 → 21:35</b><small>QS1285 · שעון ישראל → שעון פראג</small></div>`; plane = new maplibregl.Marker({ element: c }).setLngLat(p).addTo(map); }
  else plane.setLngLat(p); const ic = plane.getElement().querySelector(".fl-ic"); if (ic) ic.style.transform = `rotate(${ang - 45}deg)`; } catch (e) {} }
const oldR = window.drawRoute;
window.drawRoute = function () {
  if (!isD0()) { planeMk(false); return oldR.apply(this, arguments); }
  try { if (!map || !map.getSource("plan")) return; const c = DAYC[0] || "#5c6470", h = place("hotel"), f = [];
    const L = (coords, real) => f.push({ type: "Feature", properties: { real, c }, geometry: { type: "LineString", coordinates: coords } });
    L(RAIL(), true); L([[P("tlvrail").lng, P("tlvrail").lat], [P("tlvt3").lng, P("tlvt3").lat]], true);
    const fl = arc([P("tlvt3").lng, P("tlvt3").lat], [P("airport").lng, P("airport").lat]); L(fl, false);
    if (h && h.lat != null) L(carRoute(h), true);
    map.getSource("plan").setData({ type: "FeatureCollection", features: f }); map.getSource("nextleg").setData(emptyFC); if (map.getSource("meline")) map.getSource("meline").setData(emptyFC);
    planeMk(true, fl);
  } catch (e) { return oldR.apply(this, arguments); }
};
/* בחירת 30.11: קודם ישראל (מודיעין–נתב״ג), אחרי הנחיתה פראג (השדה והמלון) */
const oldFly = window.flyDay;
window.flyDay = function (di, instant) {
  try { if (plan[di] && plan[di].date === D0 && map) { const h = place("hotel"), pts = landed() ? [[P("airport").lng, P("airport").lat], [h.lng, h.lat]] : [[P("modiin").lng, P("modiin").lat], [P("tlvrail").lng, P("tlvrail").lat], [P("tlvt3").lng, P("tlvt3").lat]];
      const b = new maplibregl.LngLatBounds(pts[0], pts[0]); pts.forEach(p => b.extend(p)); map.fitBounds(b, { padding: mapPad(), maxZoom: 13.5, pitch: 0, bearing: 0, duration: instant || REDUCED ? 0 : 1600 }); return; } } catch (e) {}
  return oldFly.apply(this, arguments);
};
/* ברשימה: בין מודיעין לנתב״ג רכבת, בין טרמינל 3 לפראג טיסה (לא "🚕 נסיעה") */
const oldL = window.renderList;
window.renderList = function () { const r = oldL.apply(this, arguments);
  try { if (plan[curDay] && plan[curDay].date === D0) $$("#list li.st[data-id]").forEach(li => { const s = findStop(li.dataset.id); if (!s) return; const nt = li.querySelector(".nt1"); if (!nt) return;
    if (s.at === "tlvrail") nt.innerHTML = nt.innerHTML.replace("🚕 נסיעה", "🚆 רכבת 17 דק'"); else if (s.at === "airport") nt.innerHTML = nt.innerHTML.replace("🚕 נסיעה", "✈️ טיסה"); }); } catch (e) {}
  return r; };
const css = document.createElement("style");
css.textContent = `.fl-mk{position:absolute;left:0;top:0;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:2px;pointer-events:none;white-space:nowrap}
.fl-ic{font-size:26px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.4))}
.fl-mk b{font-size:13px;padding:2px 8px;border-radius:9px;background:var(--card);color:var(--ink);box-shadow:var(--sh1);direction:ltr}
.fl-mk small{font-size:10px;color:var(--mut);background:color-mix(in srgb,var(--card) 85%,transparent);padding:0 6px;border-radius:6px}`;
document.head.appendChild(css);
} catch (e) {}
})();
