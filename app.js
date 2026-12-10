{
/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const enc = encodeURIComponent;
const mapsSearch = q => `https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const mapsGo = q => `https://www.google.com/maps/dir/?api=1&destination=${enc(q)}&travelmode=walking`;
const imgSearch = q => `https://www.google.com/search?tbm=isch&q=${enc(q)}`;
const IMG = k => `img/${k}.jpg`;
const store = {
  get(k, d) { try { const v = localStorage.getItem("r27-" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("r27-" + k, JSON.stringify(v)); } catch {} }
};
const I = {
  pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  go:'<svg viewBox="0 0 24 24"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
  play:'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  stop:'<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  img:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
  cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  check:'<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  back:'<svg viewBox="0 0 24 24"><path d="M15 5 8 12l7 7"/></svg>',
  x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  chev:'<svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg>',
  clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  walk:'<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2-6 3 3v3M8 11l3-3 3 1 2 3M11 8l-1 6"/></svg>',
  sun:'<svg viewBox="0 0 24 24"><path d="M3 17h18M6 17a6 6 0 0 1 12 0M12 5v2M4.9 9.9l1.4 1.4M19.1 9.9l-1.4 1.4"/></svg>',
  fork:'<svg viewBox="0 0 24 24"><path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-2 1-3 3.5-3 7h3v11"/></svg>',
  ticket:'<svg viewBox="0 0 24 24"><path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-9-9.5C2 6.9 4.4 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 2.9 0 5.3 2.4 4.3 6C19.5 15.4 12 20 12 20z"/></svg>',
  chat:'<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>',
  bulb:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  list:'<svg viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  cloud:'<svg viewBox="0 0 24 24"><path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/></svg>',
  sos:'<svg viewBox="0 0 24 24"><path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17h.01"/></svg>',
  map:'<svg viewBox="0 0 24 24"><path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/></svg>',
  trash:'<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>'
};

/* ---------- state ---------- */
let done = new Set(store.get("done", []));
let hidden = new Set(store.get("hidden", []));
let custom = store.get("custom", {});
let retos = new Set(store.get("retos", []));
let checks = new Set(store.get("checks", []));
const saveDone = () => store.set("done", [...done]);
const saveHidden = () => store.set("hidden", [...hidden]);

/* ---------- photos (IndexedDB, only on this phone) ---------- */
const DB = (() => {
  let dbp;
  const open = () => dbp ||= new Promise((res, rej) => {
    try {
      const r = indexedDB.open("roma2027", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("photos", { keyPath: "id" });
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    } catch (e) { rej(e); }
  });
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction("photos", mode); const r = fn(t.objectStore("photos")); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }); };
  return {
    add: (key, blob) => tx("readwrite", s => s.put({ id: key + ":" + Date.now() + Math.random().toString(36).slice(2, 6), key, blob, ts: Date.now() })),
    del: id => tx("readwrite", s => s.delete(id)),
    list: async key => { try { const all = await tx("readonly", s => s.getAll()); return (all || []).filter(p => p.key === key).sort((a, b) => a.ts - b.ts); } catch { return []; } }
  };
})();
const urls = [];
const blobUrl = b => { const u = URL.createObjectURL(b); urls.push(u); return u; };
async function shrink(file) {
  try {
    const bmp = await createImageBitmap(file);
    const s = Math.min(1, 1800 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
    c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
    return await new Promise(r => c.toBlob(b => r(b || file), "image/jpeg", .86));
  } catch { return file; }
}
async function galleryHTML(key, label = "Añadir foto") {
  const ps = await DB.list(key);
  return `<div class="gal" data-gal="${esc(key)}">${ps.map(p => `<button data-photo="${esc(p.id)}" data-key="${esc(key)}" aria-label="Ver foto"><img src="${blobUrl(p.blob)}" alt=""></button>`).join("")}
    <label class="add">${I.cam}<span>${esc(label)}</span><input type="file" accept="image/*" data-upload="${esc(key)}" hidden></label></div>`;
}
async function refreshGal(key) {
  const g = document.querySelector(`[data-gal="${CSS.escape(key)}"]`);
  if (g) g.outerHTML = await galleryHTML(key, g.querySelector(".add span")?.textContent);
}

/* ---------- time ---------- */
const qs = new URLSearchParams(location.search);
const NOW = () => qs.get("now") ? new Date(qs.get("now")) : new Date();
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const mins = t => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
function stopsOf(day) {
  const base = day.stops.filter(s => !hidden.has(s.id));
  const extra = (custom[day.id] || []).map(c => ({ ...c, k: c.k || "v", mine: true }));
  return [...base, ...extra].sort((a, b) => mins(a.t) - mins(b.t));
}
function tripState() {
  const n = NOW(), today = ymd(n);
  const di = DAYS.findIndex(d => d.date === today);
  if (di >= 0) {
    const day = DAYS[di], list = stopsOf(day), m = n.getHours() * 60 + n.getMinutes();
    let ci = -1; list.forEach((s, i) => { if (mins(s.t) <= m) ci = i; });
    return { mode: "trip", day, list, cur: list[Math.max(ci, 0)], next: list[ci + 1], started: ci >= 0 };
  }
  const start = new Date(TRIP.start + "T00:00:00");
  if (n < start) return { mode: "before", days: Math.ceil((start - new Date(today + "T00:00:00")) / 864e5) };
  return { mode: "after" };
}
const findStop = id => { for (const d of DAYS) for (const s of stopsOf(d)) if (s.id === id) return { d, s }; return null; };

/* ---------- views ---------- */
const view = $("#view");
function setTab(t) { document.querySelectorAll(".tabbar a").forEach(a => a.classList.toggle("on", a.dataset.tab === t)); }

const FALLBACK = { coronari:"coronari", sanluigi:"sanluigi", ignazio:"ignazio", margutta:"margutta", tiendas1:"spagna", palatino:"palatino", campidoglio:"campidoglio", vincoli:"vincoli", monti:"monti", coliseonoche:"coliseo", gianicolo:"gianicolo", acquapaola:"acquapaola", smtrastevere:"trastevere", trilussa:"trilussa", sabina:"aranci", aranci:"aranci", circo:"palatino", bocca:"bocca", gueto:"gueto", argentina:"panteon", despedida:"panteon", popolo:"popolo", pincio:"pincio", popolochiesa:"popolo" };
const imgOf = s => FALLBACK[s.id] || s.img || (s.k === "f" ? "comida" : "portada");
const MINI_ICON = { m: '<svg viewBox="0 0 24 24"><path d="M12 3v18M8 7l4-4 4 4"/></svg>', r: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20H3z"/></svg>' };
function isNowStop(s, d, st) { return st && st.mode === "trip" && st.day.id === d.id && st.cur && st.cur.id === s.id && st.started; }
function stopCard(s, d, st) {
  const isNow = isNowStop(s, d, st), isDone = done.has(s.id);
  if (s.k === "m" || s.k === "r")
    return `<button class="mini-row" data-open="${esc(s.id)}"><span class="t">${esc(s.t)}</span>${s.k === "r" ? MINI_ICON.r : I.walk}<span><b>${esc(s.n)}</b>${s.s ? " · " + esc(s.s) : ""}</span></button>`;
  return `<div class="sc ${isDone ? "done" : ""}" data-open="${esc(s.id)}" role="button" tabindex="0">
    <img class="bg" src="${IMG(imgOf(s))}" alt="" loading="lazy">
    <div class="tx"><div class="tm2">${esc(s.t)}${s.k === "f" ? ' · <span class="fd">Comer</span>' : ""}${isNow ? " <em>Ahora</em>" : ""}${s.mine ? " · Vuestra" : ""}</div>
    <div class="name">${esc(s.n)}</div><div class="sub">${esc(s.s || "")}</div></div>
    <button class="chk ${isDone ? "on" : ""}" data-done="${esc(s.id)}" aria-label="Marcar como hecho">${I.check}</button></div>`;
}
function timeline(list, d, st) {
  return `<div class="tl">${list.map(s => `<div class="tli ${s.k === "m" || s.k === "r" ? "mini" : ""} ${s.k === "f" ? "f" : ""} ${done.has(s.id) ? "isdone" : ""} ${isNowStop(s, d, st) ? "isnow" : ""}" id="s-${esc(s.id)}">${stopCard(s, d, st)}</div>`).join("")}</div>`;
}

function routeStrip(d, st) {
  const list = stopsOf(d).filter(s => s.k !== "m" && s.k !== "r");
  return `<div class="route" aria-label="Recorrido del día">${list.map(s => {
    const now = st && st.mode === "trip" && st.day.id === d.id && st.cur && st.cur.id === s.id;
    return `<a class="rs ${s.k === "f" ? "f" : ""} ${done.has(s.id) ? "done" : ""} ${now ? "now" : ""}" href="#s-${esc(s.id)}" data-jump="${esc(s.id)}"><i></i><time>${esc(s.t)}</time><span>${esc(s.n)}</span></a>`;
  }).join("")}</div>`;
}
function dayRouteUrl(d) {
  const pts = stopsOf(d).filter(s => s.k === "v" && s.q).map(s => s.q);
  if (pts.length < 2) return mapsSearch(pts[0] || "Roma");
  const o = pts[0], de = pts[pts.length - 1], w = pts.slice(1, -1).slice(0, 8);
  return `https://www.google.com/maps/dir/?api=1&origin=${enc(o)}&destination=${enc(de)}${w.length ? "&waypoints=" + w.map(enc).join("%7C") : ""}&travelmode=walking`;
}

function renderHoy() {
  const st = tripState();
  if (st.mode === "trip") { renderDias(st.day.id, true); setTab("hoy"); return; }
  setTab("hoy");
  const doneN = [...retos].length, chkN = [...checks].length;
  const top = st.mode === "before"
    ? `<div class="now"><div class="kick">Cuenta atrás</div><div class="count"><b>${st.days}</b><h2 style="margin-bottom:6px">${st.days === 1 ? "día" : "días"} para Roma</h2></div>
       <p style="margin-top:8px;color:rgba(255,255,255,.75)">Jueves 7 de enero · vuelo a las 07:15 desde Barcelona.</p></div>`
    : `<div class="now"><div class="kick">Grazie, Roma</div><h2 style="margin-top:6px">Ya estáis de vuelta</h2></div>`;
  view.innerHTML = `
  <header class="hero"><img src="${IMG("portada")}" alt="Tejados y cúpulas de Roma"><div class="in"><div class="kick">7–10 de enero de 2027</div><h1>Nuestra Roma</h1>
    <div class="meta"><span class="pill">${I.clock}4 días</span><span class="pill">${I.pin}Prati · Vaticano</span></div></div></header>
  <div class="wrap" style="margin-top:18px">${top}
    <div class="sec"><h2>Los 4 días</h2></div>
    <div class="dlist">${DAYS.map((d, i) => `<a class="dl" href="#${d.id}"><span class="dn"><small>${d.short}</small><b>${d.num}</b></span><span><b>${esc(d.title)}</b><small>Día ${i + 1} · ${stopsOf(d).filter(s => s.k === "v").length} visitas · ${esc(d.km)}</small></span>${I.chev}</a>`).join("")}</div>
    <div class="sec"><h2>Atajos</h2></div>
    <div class="tiles">
      <a class="tile" href="#entradas">${I.ticket}<b>Entradas y reservas</b><small>Coliseo, Vaticano, vuelos</small></a>
      <a class="tile" href="#comer">${I.fork}<b>Dónde comer</b><small>Desayunos, comidas y cenas</small></a>
      <a class="tile" href="#check">${I.list}<b>Antes de salir</b><small>${chkN} de ${CHECKLIST.length} hechos</small><div class="bar"><i style="width:${chkN / CHECKLIST.length * 100}%"></i></div></a>
      <a class="tile" href="#retos">${I.heart}<b>Retos de pareja</b><small>${doneN} de ${RETOS.length}</small><div class="bar"><i style="width:${doneN / RETOS.length * 100}%"></i></div></a>
      <a class="tile" href="#italiano">${I.chat}<b>Italiano básico</b><small>20 frases con audio</small></a>
      <a class="tile" href="#fotos">${I.cam}<b>Fotos de pareja</b><small>Dónde y a qué hora</small></a>
    </div>
    <p class="foot">Funciona sin conexión · lo que marquéis se guarda en este móvil</p>
  </div>`;
}
const PLAIN = true;
function legHTML(txt, icon) { return `<div class="leg">${icon}<span>${txt}</span></div>`; }
function dayFlow(d, st) {
  const list = stopsOf(d); let out = "", pending = [];
  const isLeg = s => s.k === "m" || s.k === "r";
  list.forEach((s, i) => {
    if (isLeg(s)) { pending.push(s); return; }
    if (out) {
      if (pending.length) pending.forEach(p => out += legHTML(`<b>${esc(p.n)}</b>${p.s ? " · " + esc(p.s) : ""}${p.w ? " · " + esc(p.w) : ""}`, p.k === "r" ? '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20H3z"/></svg>' : (/fiumicino|aeropuerto/i.test(p.n) ? '<svg viewBox="0 0 24 24"><path d="M10 13 3 11V9l7 1V5a2 2 0 0 1 4 0v5l7-1v2l-7 2v5l2 2v1l-4-1-4 1v-1l2-2z"/></svg>' : /metro|bus|taxi/i.test(p.n + p.s) ? '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/></svg>' : I.walk)));
      else legHTML("", "");
      if (!pending.length && s.w) { const w = s.w.charAt(0).toUpperCase() + s.w.slice(1); out += legHTML(esc(w), /taxi|metro|bus/i.test(w) ? '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/></svg>' : I.walk); }
    } else pending.forEach(p => out += legHTML(`<b>${esc(p.t)} ${esc(p.n)}</b>${p.s ? " · " + esc(p.s) : ""}`, I.walk));
    pending = [];
    out += PLAIN ? plainCard(s, d, st) : `<div class="fl">${stopCard(s, d, st)}</div>`;
  });
  pending.forEach(p => out += legHTML(`<b>${esc(p.t)} ${esc(p.n)}</b>${p.s ? " · " + esc(p.s) : ""}${p.w ? " · " + esc(p.w) : ""}`, I.walk));
  return `<div class="flow">${out}</div>`;
}
function plainCard(s, d, st) {
  const isDone = done.has(s.id), isNow = isNowStop(s, d, st);
  return `<div class="fl"><div class="pc ${s.k === "f" ? "food" : ""} ${isDone ? "done" : ""} ${isNow ? "cur" : ""}" data-open="${esc(s.id)}" role="button" tabindex="0">
    <div class="pt">${esc(s.t)}</div>
    <div class="px">${s.k === "f" ? '<div class="pk">Comer</div>' : ""}<div class="name">${esc(s.n)}</div><div class="sub">${esc(s.s || "")}</div></div>
    <button class="chk ${isDone ? "on" : ""}" data-done="${esc(s.id)}" aria-label="Marcar como hecho">${I.check}</button></div></div>`;
}
function renderDias(id, fromHoy) {
  setTab("dias");
  const st = tripState();
  const d = DAYS.find(x => x.id === id) || (st.mode === "trip" ? st.day : DAYS[0]);
  view.innerHTML = `
  <nav class="days top">${DAYS.map(x => `<a href="#${x.id}" class="${x.id === d.id ? "on" : ""}"><small>${x.short}</small><b>${x.num}</b></a>`).join("")}</nav>
  <div class="wrap">
    <div class="dhead"><div><div class="kick">Día ${DAYS.indexOf(d) + 1} · ${esc(d.short)} ${d.num} de enero</div><h1 style="margin-top:4px">${esc(d.title)}</h1>
      <div class="chips" style="margin:10px 0 0"><span class="pill">${I.walk}${esc(d.km)}</span><span class="pill">${I.sun}Atardecer ${esc(d.sunset)}</span></div></div></div>
    ${st.mode === "trip" && st.day.id === d.id && st.cur ? `<div class="now" style="margin-top:14px"><div class="kick">${st.started ? "Ahora" : "Primera parada"} · ${esc(st.cur.t)}</div><h2 style="margin-top:4px">${esc(st.cur.n)}</h2>
      <div class="btns"><a class="btn acc" href="${mapsGo(st.cur.q || st.cur.n + " Roma")}" target="_blank" rel="noopener">${I.go}Ir</a><button class="btn" data-open="${esc(st.cur.id)}">${I.list}Ficha</button><button class="btn" data-speak="${esc(st.cur.id)}">${I.play}Oír</button></div>
      ${st.next ? `<div class="nx">Después · <b style="color:#fff">${esc(st.next.t)} ${esc(st.next.n)}</b></div>` : ""}</div>` : ""}
    <a class="btn line full" style="margin:14px 0 18px" href="${dayRouteUrl(d)}" target="_blank" rel="noopener">${I.map}Ver la ruta del día en Google Maps</a>
    ${dayFlow(d, st)}
  </div>`;
}

async function openStop(id) {
  const f = findStop(id); if (!f) return;
  const { d, s } = f;
  if (s.k === "f") return openFood(s.food, s, d);
  const hasHero = !!s.img;
  const chips = [s.price && `<span class="pill acc">${esc(s.price)}</span>`, s.dur && `<span class="pill">${I.clock}${esc(s.dur)}</span>`, s.hours && `<span class="pill">${esc(s.hours)}</span>`, s.w && `<span class="pill">${I.walk}${esc(s.w)}</span>`].filter(Boolean).join("");
  const tk = s.ticket && TICKETS.find(t => t.id === s.ticket);
  sheetOpen(`
    <div class="hero"><img src="${IMG(imgOf(s))}" alt=""><div class="in"><div class="kick">${esc(d.short)} ${d.num} · ${esc(s.t)}${s.mine ? " · Vuestra" : ""}</div><h1>${esc(s.n)}</h1>${s.s ? `<p style="margin-top:4px;opacity:.85;font-size:13.5px">${esc(s.s)}</p>` : ""}</div></div>
    <button class="topbtn l" data-close aria-label="Volver">${I.back}</button>
    <div class="body">
      ${chips ? `<div class="chips" style="margin-top:0">${chips}</div>` : ""}
      <div class="btns">
        <a class="btn acc" href="${mapsGo(s.q || s.n + " Roma")}" target="_blank" rel="noopener">${I.go}Cómo llegar</a>
        <button class="btn" data-speak="${esc(s.id)}">${I.play}Escuchar</button>
        <a class="btn" href="${imgSearch((s.q || s.n) + " Roma")}" target="_blank" rel="noopener">${I.img}Ver fotos</a>
      </div>
      ${s.que ? `<div class="blk"><h3>${s.k === "v" ? "Qué es" : "Cómo funciona"}</h3><p>${esc(s.que)}</p></div>` : ""}
      ${s.ver && s.ver.length ? `<div class="blk"><h3>${s.k === "v" ? "Qué mirar" : "Detalles"}</h3><ul class="dots">${s.ver.map(v => `<li>${esc(v)}</li>`).join("")}</ul></div>` : ""}
      ${s.foto ? `<div class="blk note"><b>Foto de pareja</b><p>${esc(s.foto)}</p></div>` : ""}
      ${s.tip ? `<div class="blk note gold"><b>Consejo</b><p>${esc(s.tip)}</p></div>` : ""}
      ${tk ? `<div class="blk"><a class="btn line full" href="#entradas" data-close>${I.ticket}Entrada: ${esc(tk.when)}</a></div>` : ""}
      <div class="blk"><h3>Nuestras fotos</h3><p class="mute" style="font-size:14px;margin-bottom:10px">Entradas, recuerdos o lo que queráis tener a mano. Se guardan en este móvil.</p>${await galleryHTML("stop:" + s.id)}</div>
      <div class="blk btns two">
        <button class="btn ${done.has(s.id) ? "dark" : "line"}" data-done="${esc(s.id)}" data-redraw="${esc(s.id)}">${I.check}${done.has(s.id) ? "Hecho" : "Marcar hecho"}</button>
        ${s.mine ? `<button class="btn line" data-delcustom="${esc(s.id)}" data-day="${d.id}">${I.trash}Borrar</button>` : `<button class="btn line" data-hide="${esc(s.id)}">${I.x}Quitar del plan</button>`}
      </div>
    </div>`, "s-" + id);
}

function openFood(key, s, d) {
  const f = FOOD[key]; if (!f) return;
  sheetOpen(`
    <div class="hero"><img src="${IMG("comida")}" alt=""><div class="in"><div class="kick">${s ? `${esc(d.short)} ${d.num} · ${esc(s.t)}` : "Dónde comer"}</div><h1>${esc(f.title)}</h1></div></div>
    <button class="topbtn l" data-close aria-label="Volver">${I.back}</button>
    <div class="body">
      <div class="zone">${I.pin}<div><b>Zona: ${esc(f.zone)}</b><div class="sub">Si nada os convence, buscad aquí mismo.</div></div></div>
      <a class="btn acc full" style="margin-top:10px" href="${mapsSearch(f.zq)}" target="_blank" rel="noopener">${I.map}Buscar restaurantes en la zona</a>
      <div class="blk"><h3>Opciones</h3>${f.opts.map(o => `<div class="opt"><div><div class="t">${esc(o.t)}</div><div class="name">${esc(o.n)}</div><div class="sub">${esc(o.d)}</div></div><a class="ico" href="${mapsSearch(o.q)}" target="_blank" rel="noopener" aria-label="Abrir ${esc(o.n)} en Google Maps">${I.pin}</a></div>`).join("")}</div>
      <div class="blk note gold"><b>Truco</b><p>Evitad los sitios con fotos de los platos en la puerta o con alguien captando clientes. Una o dos calles más allá de las plazas grandes se come mejor y más barato.</p></div>
    </div>`, s ? "s-" + s.id : null);
}

function renderComer() {
  setTab("comer");
  view.innerHTML = `<header class="hero" style="height:300px"><img src="${IMG("comida")}" alt=""><div class="in"><div class="kick">Comer en Roma</div><h1>Dónde comer</h1></div></header>
  <div class="wrap" style="margin-top:18px"><div class="sec"><h2>Desayunos</h2></div>
    ${["des", "desc"].map(k => `<button class="meal full" style="text-align:left;display:block" data-food="${k}"><div class="kick" style="color:var(--gold)">${esc(FOOD[k].zone)}</div><h3>${esc(FOOD[k].title)}</h3><div class="sub">${FOOD[k].opts.slice(0, 3).map(o => esc(o.n)).join(" · ")}</div></button>`).join("")}
    ${DAYS.map(d => {
    const meals = d.stops.filter(s => s.k === "f" && s.food !== "des");
    return `<div class="sec"><h2>${esc(d.short)} ${d.num}</h2><a href="#${d.id}">Ver día</a></div>${meals.map(s => {
      const f = FOOD[s.food];
      return `<button class="meal full" style="text-align:left;display:block" data-open="${esc(s.id)}"><div class="kick" style="color:var(--gold)">${esc(s.t)} · ${esc(f.zone)}</div><h3>${esc(f.title)}</h3><div class="sub">${f.opts.slice(0, 3).map(o => esc(o.n)).join(" · ")}${f.opts.length > 3 ? " y más" : ""}</div></button>`;
    }).join("")}`;
  }).join("")}<p class="foot">Reservad la cena del sábado en Trastevere y la comida del domingo en el Gueto</p></div>`;
}

let tstat = store.get("tstat", {}), tix = store.get("tix", []);
const STATES = ["Pendiente", "Comprada", "Reservada"];
const isOk = st => st !== "Pendiente";
async function ticketCard(t, mine) {
  const st = tstat[t.id] || t.status;
  return `<div class="tk">
    <div class="top"><div><div class="kick">${esc(t.when || "")}</div><h3 style="margin-top:4px">${esc(t.n)}</h3></div>
      <button class="stat ${isOk(st) ? "ok" : "pend"}" data-stat="${esc(t.id)}" aria-label="Cambiar estado">${isOk(st) ? I.check : I.clock}${esc(st)}</button></div>
    ${t.what || t.where ? `<dl>${t.what ? `<div><dt>Qué es</dt><dd>${esc(t.what)}</dd></div>` : ""}${t.where ? `<div><dt>Dónde y cuándo</dt><dd>${esc(t.where)}</dd></div>` : ""}</dl>` : '<div style="height:12px"></div>'}
    ${t.q ? `<div class="btns two" style="margin-bottom:12px"><a class="btn" href="${mapsGo(t.q)}" target="_blank" rel="noopener">${I.go}Cómo llegar</a>${t.day ? `<a class="btn" href="#${t.day}">${I.list}Ver el día</a>` : `<a class="btn" href="${mapsSearch(t.q)}" target="_blank" rel="noopener">${I.pin}Mapa</a>`}</div>` : ""}
    ${await galleryHTML("ticket:" + t.id, "Subir entrada")}
    ${mine ? `<button class="tdel" data-tdel="${esc(t.id)}">Borrar esta reserva</button>` : ""}</div>`;
}
async function renderEntradas() {
  setTab("entradas");
  const all = TICKETS.map(t => [t, false]).concat(tix.map(t => [t, true]));
  const cards = await Promise.all(all.map(([t, m]) => ticketCard(t, m)));
  const pend = all.filter(([t]) => !isOk(tstat[t.id] || t.status)).length;
  view.innerHTML = `<div class="wrap" style="padding-top:calc(24px + var(--top))"><div class="kick">Todo a mano</div><h1 style="margin:6px 0 8px">Entradas y reservas</h1>
    <p class="mute" style="margin-bottom:6px">${pend ? `${pend} pendiente${pend > 1 ? "s" : ""}. ` : "Todo comprado y reservado. "}Toca la etiqueta de cada una para cambiar su estado.</p>
    <button class="addlink" data-addtix>${I.plus}Añadir entrada o reserva</button>
    ${cards.join("")}
    <div class="tk"><div class="kick">Alojamiento</div><h3 style="margin:4px 0 10px">Tarjeta para el taxista</h3><p class="it">Via Giovanni Vitelleschi 42</p><p class="mute">00193 Roma · Prati, vicino al Vaticano</p></div></div>`;
}
function openAddTix() {
  sheetOpen(`<div class="nohero"></div><button class="topbtn l" data-close aria-label="Volver">${I.back}</button>
  <div class="body"><div class="kick">Entradas y reservas</div><h1 style="margin:6px 0 16px">Añadir entrada o reserva</h1>
  <form class="form" id="tixf">
  <label>Qué es<input name="n" required maxlength="60" placeholder="Por ejemplo, cena en Roma Sparita"></label>
  <label>Cuándo<input name="when" maxlength="40" placeholder="Por ejemplo, sábado 9 · 20:00"></label>
  <label>Notas<input name="what" maxlength="120" placeholder="Opcional: para cuántos, a nombre de…"></label>
  <label>Dirección o sitio para Google Maps<input name="q" maxlength="100" placeholder="Opcional"></label>
  <label>Estado<span class="seg">${STATES.map((x, i) => `<label><input type="radio" name="st" value="${x}" ${i === 0 ? "checked" : ""}><span>${x}</span></label>`).join("")}</span></label>
  <button class="btn acc full" type="submit">${I.plus}Añadir</button></form></div>`);
  $("#tixf").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), n = String(f.get("n")).trim(); if (!n) return;
    const q = String(f.get("q") || "").trim();
    tix.push({ id: "t" + Date.now(), n, when: String(f.get("when") || "").trim(), what: String(f.get("what") || "").trim(), q: q ? q + (/roma/i.test(q) ? "" : ", Roma") : "", status: String(f.get("st") || "Pendiente") });
    store.set("tix", tix); sheetClose(); toast("Añadida a entradas y reservas");
  });
}

function renderMas() {
  setTab("mas");
  const items = [["retos", I.heart, "Retos de pareja", `${[...retos].length} de ${RETOS.length} conseguidos`], ["fotos", I.cam, "Fotos de pareja", "Los mejores sitios y a qué hora"], ["italiano", I.chat, "Italiano básico", "20 frases con audio"], ["trucos", I.bulb, "Trucos romanos", "Coperto, café, nasoni, transporte"], ["check", I.list, "Antes de salir", `${[...checks].length} de ${CHECKLIST.length} hechos`], ["tiempo", I.cloud, "El tiempo", "Previsión para Roma"], ["sos", I.sos, "Emergencias", "112 y datos útiles"]];
  view.innerHTML = `<div class="wrap" style="padding-top:calc(24px + var(--top))"><div class="kick">Roma 2027</div><h1 style="margin:6px 0 10px">Más</h1>
    <div class="menu">${items.map(([h, ic, t, s]) => `<a href="#${h}"><span class="ico">${ic}</span><span><b>${t}</b><small>${s}</small></span>${I.chev}</a>`).join("")}</div>
    <p class="foot">Hecha para nosotros dos · funciona sin conexión</p></div>`;
}

function page(title, kick, inner) {
  view.innerHTML = `<div class="wrap" style="padding-top:calc(16px + var(--top))"><a href="#mas" class="btn line" style="min-height:40px;padding:0 12px;margin-bottom:14px">${I.back}Más</a><div class="kick">${kick}</div><h1 style="margin:6px 0 14px">${title}</h1>${inner}</div>`;
}
function renderRetos() {
  setTab("mas");
  const n = [...retos].length;
  page("Retos de pareja", `${n} de ${RETOS.length}`, `<div class="bar" style="margin-bottom:10px"><i style="width:${n / RETOS.length * 100}%"></i></div>
    ${RETOS.map((r, i) => `<button class="ck ${retos.has(i) ? "on" : ""}" data-reto="${i}"><span class="chk ${retos.has(i) ? "on" : ""}">${I.check}</span><span>${esc(r)}</span></button>`).join("")}`);
}
function renderFotos() {
  setTab("mas");
  page("Fotos de pareja", "Dónde y cuándo", FOTOS.map(f => `<div class="ph-row"><div><b>${esc(f.n)}</b><div class="sub">${esc(f.d)}</div><div class="kick" style="margin-top:4px;color:var(--gold)">${esc(f.h)}</div></div><a class="ico" href="${mapsSearch(f.q)}" target="_blank" rel="noopener" aria-label="Abrir en Maps">${I.pin}</a></div>`).join(""));
}
function renderItaliano() {
  setTab("mas");
  page("Italiano básico", "Toca para escucharlo", ITALIANO.map(([es, it], i) => `<div class="ph-row"><div><div class="sub">${esc(es)}</div><div class="it">${esc(it)}</div></div><button class="ico" data-it="${i}" aria-label="Escuchar">${I.play}</button></div>`).join(""));
}
function renderTrucos() {
  setTab("mas");
  page("Trucos romanos", "Para moverse como uno más", TRUCOS.map(([t, d]) => `<div class="blk" style="margin-top:16px"><h3>${esc(t)}</h3><p class="mute" style="margin-top:4px">${esc(d)}</p></div>`).join(""));
}
function renderCheck() {
  setTab("mas");
  page("Antes de salir", `${[...checks].length} de ${CHECKLIST.length}`, CHECKLIST.map((c, i) => `<button class="ck ${checks.has(i) ? "on" : ""}" data-chk="${i}"><span class="chk ${checks.has(i) ? "on" : ""}">${I.check}</span><span>${esc(c)}</span></button>`).join(""));
}
function renderTiempo() {
  setTab("mas");
  page("El tiempo", "Roma en enero", `<p class="mute">En enero, entre 3 y 13 °C. Puede llover: llevad capas y un paraguas plegable. Atardece hacia las 16:55.</p>
    <div class="list" style="margin-top:16px">${DAYS.map(d => `<a class="card row" href="https://www.google.com/search?q=${enc("tiempo Roma " + d.num + " enero")}" target="_blank" rel="noopener"><div class="tm">${d.short} ${d.num}</div><div><div class="name">${esc(d.title)}</div><div class="sub">Ver la previsión</div></div>${I.chev}</a>`).join("")}</div>`);
}
function renderSos() {
  setTab("mas");
  page("Emergencias", "Por si acaso", `<div class="tk"><div class="kick">Emergencias en toda Europa</div><p style="font-size:44px;font-weight:800;line-height:1.1;margin:6px 0">112</p><p class="mute">Gratis desde cualquier móvil, también sin saldo.</p><a class="btn acc full" style="margin-top:12px" href="tel:112">Llamar al 112</a></div>
    <div class="tk"><div class="kick">Alojamiento</div><h3 style="margin:4px 0">Guesthouse Serafino</h3><p class="mute">Via Giovanni Vitelleschi 42, 00193 Roma</p><a class="btn full" style="margin-top:12px" href="${mapsGo(TRIP.hotel.q)}" target="_blank" rel="noopener">${I.go}Cómo volver</a></div>
    <div class="tk"><div class="kick">Consulado General de España en Roma</div><p class="mute" style="margin-top:6px">Para pérdida o robo del DNI. Buscadlo en Google Maps para ver la dirección y el horario actual.</p><a class="btn full" style="margin-top:12px" href="${mapsSearch("Consolato Generale di Spagna Roma")}" target="_blank" rel="noopener">${I.pin}Abrir en Maps</a></div>`);
}

/* ---------- sheet & viewer ---------- */
const sheet = $("#sheet");
let sheetFrom = null;
function sheetOpen(html, back) {
  sheetFrom = back;
  sheet.innerHTML = html; sheet.hidden = false; sheet.scrollTop = 0;
  document.body.style.overflow = "hidden";
  if (location.hash.indexOf("#f-") !== 0) history.pushState({ sheet: 1 }, "", location.hash);
}
function sheetClose(fromPop) {
  if (sheet.hidden) return;
  stopSpeak();
  sheet.hidden = true; sheet.innerHTML = ""; document.body.style.overflow = "";
  if (!fromPop && history.state && history.state.sheet) history.back();
  route();
  if (sheetFrom) setTimeout(() => document.getElementById(sheetFrom)?.scrollIntoView({ block: "center" }), 30);
}
window.addEventListener("popstate", () => { if (!sheet.hidden) sheetClose(true); else route(); });

const viewer = $("#viewer");
async function openViewer(id, key) {
  const ps = await DB.list(key), p = ps.find(x => x.id === id); if (!p) return;
  viewer.innerHTML = `<div class="vb"><button data-vclose>${I.x}Cerrar</button><button data-vdel="${esc(id)}" data-key="${esc(key)}">${I.trash}Borrar</button></div><img src="${blobUrl(p.blob)}" alt="">`;
  viewer.hidden = false;
}

/* ---------- speech ---------- */
let speaking = null, keep = null;
const SAY = "Escuchar";
function setBtn(btn, on) { if (!btn) return; const lbl = btn.dataset.lbl || (btn.dataset.lbl = btn.textContent.trim()); btn.innerHTML = (on ? I.stop : I.play) + (lbl ? (on ? "Parar" : lbl) : ""); }
function stopSpeak() { clearInterval(keep); try { speechSynthesis.cancel(); } catch {} if (speaking) { setBtn(speaking, false); speaking = null; } }
function pickVoice(lang) {
  const vs = speechSynthesis.getVoices(), l2 = lang.slice(0, 2);
  return vs.find(v => v.lang.replace("_", "-") === lang && v.localService) || vs.find(v => v.lang.replace("_", "-") === lang) || vs.find(v => v.lang.slice(0, 2) === l2);
}
let lastErr = "";
function speak(text, lang, btn) {
  if (!("speechSynthesis" in window)) return toast("Este móvil no permite leer en voz alta");
  const same = speaking && speaking === btn;
  const wasBusy = speechSynthesis.speaking;
  if (wasBusy || speaking) stopSpeak();
  if (same) return;
  const parts = (text.match(/[^.!?:]+[.!?:]*/g) || [text]).map(x => x.trim()).filter(Boolean);
  const chunks = []; let cur = "";
  for (const p of parts) { if ((cur + " " + p).length > 180 && cur) { chunks.push(cur); cur = p; } else cur = cur ? cur + " " + p : p; }
  if (cur) chunks.push(cur);
  const go = () => {
    const v = pickVoice(lang);
    chunks.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c);
      u.lang = lang; if (v) u.voice = v; u.rate = lang.startsWith("it") ? .9 : 1; u.volume = 1;
      if (i === chunks.length - 1) u.onend = () => { if (speaking === btn) stopSpeak(); };
      u.onerror = e => { lastErr = e.error || "error"; };
      speechSynthesis.speak(u);
    });
  };
  // En iPhone, hablar justo después de cancelar se pierde: esperamos un momento
  if (wasBusy) setTimeout(go, 200); else go();
  if (btn && btn.dataset.speak) { speaking = btn; setBtn(btn, true); }
}
const stopText = s => [s.n + ".", s.que, s.ver && s.ver.length ? (s.k === "v" ? "Qué mirar: " : "") + s.ver.join(". ") : "", s.foto ? "Foto de pareja: " + s.foto : "", s.tip ? "Consejo: " + s.tip : ""].filter(Boolean).join(" ");

/* ---------- toast ---------- */
let tt;
function toast(msg, undo) {
  const t = $("#toast"); t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button data-undo>Deshacer</button>' : ""}`; t.hidden = false;
  t.onclick = e => { if (e.target.closest("[data-undo]")) { undo(); t.hidden = true; } };
  clearTimeout(tt); tt = setTimeout(() => t.hidden = true, 4500);
}

/* ---------- add stop form ---------- */
function openAdd(dayId) {
  const d = DAYS.find(x => x.id === dayId);
  sheetOpen(`<div class="nohero"></div><button class="topbtn l" data-close aria-label="Volver">${I.back}</button>
  <div class="body"><div class="kick">${esc(d.short)} ${d.num}</div><h1 style="margin:6px 0 16px">Añadir una parada</h1>
  <form class="form" id="addf"><label>Hora<input name="t" type="time" required value="12:00"></label>
  <label>Nombre<input name="n" required maxlength="60" placeholder="Por ejemplo, Galleria Sciarra"></label>
  <label>Nota<input name="s" maxlength="80" placeholder="Opcional"></label>
  <label>Lugar para Google Maps<input name="q" maxlength="100" placeholder="Opcional: dirección o nombre del sitio"></label>
  <button class="btn acc full" type="submit">${I.plus}Añadir al día</button></form></div>`);
  $("#addf").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), n = String(f.get("n")).trim(); if (!n) return;
    (custom[dayId] ||= []).push({ id: "c" + Date.now(), t: String(f.get("t")), n, s: String(f.get("s") || "").trim(), q: String(f.get("q") || "").trim() || n + ", Roma", k: "v" });
    store.set("custom", custom); sheetClose(); toast("Parada añadida");
  });
}

/* ---------- events ---------- */
document.addEventListener("click", async e => {
  const t = e.target;
  const el = s => t.closest(s);
  let b;
  if ((b = el("[data-done]"))) {
    e.preventDefault(); e.stopPropagation();
    const id = b.dataset.done; done.has(id) ? done.delete(id) : done.add(id); saveDone();
    if (b.dataset.redraw) { b.classList.toggle("dark", done.has(id)); b.classList.toggle("line", !done.has(id)); b.innerHTML = I.check + (done.has(id) ? "Hecho" : "Marcar hecho"); }
    else route();
    return;
  }
  if ((b = el("[data-jump]"))) { e.preventDefault(); document.getElementById("s-" + b.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
  if ((b = el("[data-food]"))) { openFood(b.dataset.food); return; }
  if ((b = el("[data-open]"))) { e.preventDefault(); openStop(b.dataset.open); return; }
  if ((b = el("[data-close]"))) { e.preventDefault(); const h = b.getAttribute("href"); sheetClose(); if (h) setTimeout(() => location.hash = h, 50); return; }
  if ((b = el("[data-speak]"))) { const f = findStop(b.dataset.speak); if (f) speak(stopText(f.s), "es-ES", b); return; }
  if ((b = el("[data-stat]"))) {
    const id = b.dataset.stat, t = TICKETS.find(x => x.id === id) || tix.find(x => x.id === id);
    const cur = tstat[id] || t.status, base = STATES.includes(cur) ? cur : "Comprada";
    const next = STATES[(STATES.indexOf(base) + 1) % STATES.length];
    tstat[id] = next; store.set("tstat", tstat); renderEntradas(); toast(t.n + ": " + next.toLowerCase()); return;
  }
  if ((b = el("[data-addtix]"))) { openAddTix(); return; }
  if ((b = el("[data-tdel]"))) { const id = b.dataset.tdel, old = tix; tix = tix.filter(x => x.id !== id); store.set("tix", tix); renderEntradas(); toast("Reserva borrada", () => { tix = old; store.set("tix", tix); renderEntradas(); }); return; }
  if ((b = el("[data-it]"))) { speak(ITALIANO[+b.dataset.it][1], "it-IT", b); return; }
  if ((b = el("[data-hide]"))) { const id = b.dataset.hide; hidden.add(id); saveHidden(); sheetClose(); toast("Quitada del plan", () => { hidden.delete(id); saveHidden(); route(); }); return; }
  if ((b = el("[data-unhide]"))) { hidden.delete(b.dataset.unhide); saveHidden(); route(); return; }
  if ((b = el("[data-delcustom]"))) { const day = b.dataset.day, id = b.dataset.delcustom; const old = custom[day]; custom[day] = (old || []).filter(c => c.id !== id); store.set("custom", custom); sheetClose(); toast("Parada borrada", () => { custom[day] = old; store.set("custom", custom); route(); }); return; }
  if ((b = el("[data-addstop]"))) { openAdd(b.dataset.addstop); return; }
  if ((b = el("[data-reto]"))) { const i = +b.dataset.reto; retos.has(i) ? retos.delete(i) : retos.add(i); store.set("retos", [...retos]); renderRetos(); return; }
  if ((b = el("[data-chk]"))) { const i = +b.dataset.chk; checks.has(i) ? checks.delete(i) : checks.add(i); store.set("checks", [...checks]); renderCheck(); return; }
  if ((b = el("[data-photo]"))) { openViewer(b.dataset.photo, b.dataset.key); return; }
  if ((b = el("[data-vclose]"))) { viewer.hidden = true; viewer.innerHTML = ""; return; }
  if ((b = el("[data-vdel]"))) { const key = b.dataset.key; await DB.del(b.dataset.vdel); viewer.hidden = true; viewer.innerHTML = ""; refreshGal(key); toast("Foto borrada"); return; }
});
document.addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.matches("[data-open]")) openStop(e.target.dataset.open);
  if (e.key === "Escape") { if (!viewer.hidden) { viewer.hidden = true; } else sheetClose(); }
});
document.addEventListener("change", async e => {
  const inp = e.target.closest("[data-upload]"); if (!inp || !inp.files.length) return;
  const key = inp.dataset.upload;
  try { for (const f of inp.files) await DB.add(key, await shrink(f)); await refreshGal(key); toast("Foto guardada en este móvil"); }
  catch { toast("No se ha podido guardar la foto"); }
});

/* ---------- sin zoom ---------- */
["gesturestart", "gesturechange"].forEach(t => document.addEventListener(t, e => e.preventDefault(), { passive: false }));
document.addEventListener("touchmove", e => { if (e.touches && e.touches.length > 1) e.preventDefault(); }, { passive: false });
let lastTap = 0;
document.addEventListener("touchend", e => { const n = Date.now(); if (n - lastTap < 300 && !e.target.closest("input,textarea")) e.preventDefault(); lastTap = n; }, { passive: false });

/* ---------- router ---------- */
function route() {
  urls.splice(0).forEach(u => URL.revokeObjectURL(u));
  const h = (location.hash || "#hoy").slice(1);
  if (/^d[1-4]$/.test(h)) renderDias(h);
  else ({ hoy: renderHoy, dias: () => renderDias(), comer: renderComer, entradas: renderEntradas, mas: renderMas, retos: renderRetos, fotos: renderFotos, italiano: renderItaliano, trucos: renderTrucos, check: renderCheck, tiempo: renderTiempo, sos: renderSos }[h] || renderHoy)();
  if (!/^d[1-4]$/.test(h) || !sheet.hidden) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => { if (sheet.hidden) { route(); window.scrollTo(0, 0); } });
route();
if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices(); }

/* ---------- offline ---------- */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(r => r.update()).catch(() => {});
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !reloaded) { reloaded = true; location.reload(); } });
}
}
