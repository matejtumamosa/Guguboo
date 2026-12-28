/* Guguboo Master 4.6 – anonymné počty používania (Umami) so súhlasom a stopa obrazoviek pre „Daj nám vedieť“.
 *
 * Rozhodnutie (Samo 2. 12., za Mateja): počas testu chceme vedieť, ktoré časti appky sa používajú – len počty, bez cookies, údaje v EÚ (Umami Cloud).
 * - Nič sa neposiela, kým nie je vyplnené ID webu (window.GUGUBOO_ANALYTICS.umami v app.html) A používateľ nesúhlasil (guguboo-m-consent).
 * - Posiela sa len: ktorá obrazovka / okno sa otvorilo (identifikátor z kódu + pevný názov funkcie), druh zápisu z kruhu (napr. „feed“),
 *   identifikátor úlohy alebo odpovede GuguChatu a typ chyby JS (súbor:riadok). Nikdy text, ktorý niekto napísal, mená, dátumy, hodnoty zápisov,
 *   týždeň tehotenstva ani číslo pozývacieho kódu (to ide len so spätnou väzbou, ktorú človek pošle sám).
 * - Stopa obrazoviek (posledné 4 názvy) je len v pamäti – pošle sa len spolu so spätnou väzbou (guguchat.js).
 * - Ukážka (?ukazka=), testy (__g2NoGate) a localhost nič neposielajú.
 */
(function () {
  "use strict";
  const KEY = "guguboo-m-consent";
  const demo = /[?&]ukazka=/.test(location.search);
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const cfg = () => window.GUGUBOO_ANALYTICS || {};
  const site = () => String(cfg().umami || "").trim();
  const host = () => String(cfg().host || "https://gateway.umami.is").replace(/\/+$/, "");
  const testing = () => window.__g2StatsTest === true;
  // Master 4.10.2 (kontrola webu 28. 12.): v ukážke voľba len v pamäti, do telefónu sa nič nezapíše.
  let demoValue = null;
  const store = {
    get() { if (demo) return demoValue; try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (_) { return null; } },
    set(value) { if (demo) { demoValue = value; return; } try { localStorage.setItem(KEY, JSON.stringify(value)); } catch (_) { /* nič */ } }
  };
  // Zapnuté = je ID webu a nie je to ukážka, test ani počítač vývojára.
  const configured = () => Boolean(site()) && (testing() || (!demo && !local && !window.__g2NoGate));
  const consent = () => store.get()?.analytics;
  const allowed = () => configured() && consent() === true;

  // ——— Názvy obrazoviek: len pevné názvy z kódu (nikdy text, ktorý napísal človek) ———
  const LAYER_NAMES = {
    v5DrawerOverlay: "Všetko", v5QuickRecordOverlay: "Čo chceš zaznamenať?", g2PlanOverlay: "Plán", g2MonthOverlay: "Tvoj mesiac",
    v2AdminOverlay: "Úrady a doklady", g2RingOverlay: "Čas pre teba", g2QuickOverlay: "Kruh", g2WeatherOverlay: "Počasie",
    g2BackupOverlay: "Záloha a appka", g2AskQ: "Zapísať ako otázku", v2FeedbackOverlay: "Daj nám vedieť", v5OOverlay: "Okno"
  };
  const VIEW_NAMES = { home: "Domov", welcome: "Úvod", calendar: "Kalendár", checklists: "Praktické zoznamy", assistant: "GuguChat" };
  function knownNames() {
    const set = new Set(Object.values(LAYER_NAMES).concat(Object.values(VIEW_NAMES)));
    Object.values(window.GugubooV5?.features || {}).forEach(f => { if (f?.label) set.add(f.label); });
    return set;
  }
  function featureName(view) {
    const hit = Object.values(window.GugubooV5?.features || {}).find(f => f?.view === view);
    return hit?.label || VIEW_NAMES[view] || "";
  }
  function nameFor(kind, id, el) {
    if (kind === "view") return featureName(id) || id;
    if (id === "v5OOverlay") {
      // Spoločné okno (Starostlivosť, oblasť Plánu…) – nadpis len ak je to známy názov funkcie.
      const head = (el?.querySelector?.(".v5-universal-window-head strong, h2")?.textContent || "").trim();
      return knownNames().has(head) ? head : LAYER_NAMES[id];
    }
    return LAYER_NAMES[id] || id;
  }
  const slug = text => String(text).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // ——— Stopa obrazoviek (len v pamäti, pre spätnú väzbu) ———
  const trail = [];
  function remember(name) {
    if (!name || name === LAYER_NAMES.v2FeedbackOverlay) return;
    if (trail[trail.length - 1] === name) return;
    trail.push(name);
    if (trail.length > 4) trail.shift();
  }

  // ——— Posledná chyba JS (pre spätnú väzbu a ako počet do Umami bez textu) ———
  let lastError = "";
  const fileOf = src => String(src || "").split("?")[0].split("#")[0].split("/").pop() || "";
  function onError(message, src, line, kind) {
    const where = fileOf(src) + (line ? ":" + line : "");
    // Master 4.6.1 (kontrola súkromia N5): text v úvodzovkách (mohol by byť z toho, čo niekto napísal) sa vynechá.
    const clean = String(message || "").replace(/(["'„“‚‘`]).*?(["'“”‘’`])/g, "…").slice(0, 160);
    lastError = (clean + (where ? " · " + where : "")).trim();
    event("chyba_js", { typ: kind || "Error", miesto: where || "-" });
  }
  window.addEventListener("error", e => { if (e?.message) onError(e.message, e.filename, e.lineno, e.error?.name); });
  window.addEventListener("unhandledrejection", e => {
    const r = e?.reason;
    onError(r?.message || String(r || "Promise"), (r?.stack || "").match(/https?:\/\/[^\s)]+?\.js/)?.[0] || "", 0, r?.name || "Promise");
  });

  // ——— Odoslanie do Umami (bez cookies; Umami Cloud: POST /api/send) ———
  const sent = []; // posledné odoslané (len pre test.html)
  let lastUrl = "", lastUrlAt = 0;
  function clean(data) {
    const out = {};
    Object.entries(data || {}).slice(0, 6).forEach(([key, value]) => {
      if (typeof value === "number" && isFinite(value)) out[key] = value;
      else if (typeof value === "boolean") out[key] = value;
      else if (typeof value === "string" && value.length <= 60 && /^[\w.:\-/ ]*$/.test(value)) out[key] = value;
    });
    return out;
  }
  function send(fields) {
    if (!allowed()) return false;
    const payload = Object.assign({
      website: site(), hostname: location.hostname, language: "sk",
      screen: (window.screen?.width || 0) + "x" + (window.screen?.height || 0), referrer: ""
    }, fields);
    sent.push(payload);
    if (sent.length > 30) sent.shift();
    try {
      fetch(host() + "/api/send", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "event", payload }) }).catch(() => {});
    } catch (_) { /* bez siete nič */ }
    return true;
  }
  function screen(kind, id, el) {
    const name = nameFor(kind, id, el);
    remember(name);
    const ring = id === "g2QuickOverlay" ? String(window.GugubooV5?.ringSheet?.() || "").replace(/[^a-z0-9-]/gi, "") : "";
    const url = "/" + (kind === "view" ? id : "okno/" + id + (id === "v5OOverlay" && name !== LAYER_NAMES.v5OOverlay ? "/" + slug(name) : "") + (ring ? "/" + ring : ""));
    const now = Date.now();
    if (url === lastUrl && now - lastUrlAt < 1500) return;
    lastUrl = url; lastUrlAt = now;
    send({ url, title: name });
  }
  function event(name, data) {
    if (!/^[a-z_]{2,30}$/.test(name)) return false;
    return send({ url: "/" + (window.GugubooV5?.currentView?.() || "home"), title: "", name, data: clean(data) });
  }

  // ——— Súhlas ———
  const QUESTION = {
    title: "Pomôžeš nám zlepšiť Guguboo?",
    // Master 4.6.1 (kontrola súkromia S1): „počty bez mena“ (Umami spracúva IP prechodne), región EÚ zatiaľ neoverený – bez „v EÚ“.
    // Master 4.7: prepínač je v Nastaveniach a profile (☰ na domove), nie v Zálohe a appke; príklad aj so zápisom (počíta sa len, že bol).
    text: "Počas testovania by sme radi videli, ktoré časti appky sa používajú – len počty bez mena, napríklad „otvorený Plán“ alebo „zápis kŕmenia“. " +
      "Nikdy nič, čo zapíšeš alebo napíšeš, ani mená či dátumy. Bez cookies, cez službu Umami. Zmeníš to kedykoľvek v Nastaveniach a profile (tri čiarky na domove).",
    ok: "Áno, súhlasím", cancel: "Nie, ďakujem"
  };
  async function ask() {
    if (!configured() || !window.G2Confirm) return false;
    const ok = await window.G2Confirm.ask(QUESTION);
    store.set({ analytics: Boolean(ok), at: new Date().toISOString(), v: 1 });
    if (ok) screen("view", window.GugubooV5?.currentView?.() || "home");
    return Boolean(ok);
  }
  function set(on) {
    store.set({ analytics: Boolean(on), at: new Date().toISOString(), v: 1 });
  }
  async function toggle() {
    if (consent() === true) { set(false); return false; } // vypnúť ide hneď, bez otázky
    return ask();
  }
  // Kedy sa opýtať: nie pri prvom spustení (úvod, PIN, prehliadka), ale pri ďalšom otvorení, keď nie je otvorené žiadne okno.
  function busy() {
    if (document.documentElement.classList.contains("g2-locked")) return true;
    const gate = document.getElementById("g2Gate");
    if (gate && !gate.hidden && gate.offsetParent !== null) return true;
    if (typeof state === "undefined" || state.onboarded !== true) return true;
    if ((window.GugubooV5?.currentView?.() || "home") !== "home") return true;
    if ((window.G2Win?.stack?.() || []).length) return true;
    if (document.querySelector("#g2Ask.open, .g2-confirm.open, #v2Tour.open, .v2-tour.open, .v2-tour-overlay.open")) return true;
    return false;
  }
  let tries = 0;
  function maybeAsk() {
    if (!configured() || consent() !== undefined && consent() !== null) return;
    const first = typeof state !== "undefined" ? state.v5?.firstUseAt : "";
    if (!first || Date.now() - new Date(first).getTime() < 30 * 60 * 1000) return; // nie v prvej pol hodine používania
    if (busy()) { if (++tries < 12) setTimeout(maybeAsk, 10000); return; }
    ask();
  }
  let hiddenAt = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > 30 * 60 * 1000) {
      tries = 0;
      setTimeout(() => { if (!busy()) screen("view", window.GugubooV5?.currentView?.() || "home"); maybeAsk(); }, 1500);
    }
  });
  // Otvorenie appky: prvá obrazovka, keď je appka odomknutá (PIN), a otázka na súhlas.
  function start() {
    let waited = 0;
    const tick = () => {
      if (document.documentElement.classList.contains("g2-locked") && waited++ < 120) return setTimeout(tick, 1000);
      screen("view", window.GugubooV5?.currentView?.() || "home");
      setTimeout(maybeAsk, 6000);
    };
    setTimeout(tick, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  window.G2Stats = {
    screen, event, ask, toggle, set, configured, allowed, consent,
    trail: () => trail.slice(), lastError: () => lastError, KEY,
    test: { sent: () => sent.slice(), reset() { sent.length = 0; trail.length = 0; lastError = ""; lastUrl = ""; tries = 0; }, maybeAsk, busy }
  };
})();
