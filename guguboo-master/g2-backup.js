/*
 * GUGUBOO MASTER 2.6 – Údaje v telefóne, záloha a pridanie na plochu (Samo 15. 11. 2026).
 * Údaje sú len v tomto telefóne (localStorage, kľúče guguboo-m-*). Záloha = súbor JSON, ktorý si mama uloží sama.
 * Nič sa neposiela na server. Vymazanie maže len kľúče Guguboo V2 (V1 na tej istej doméne ostáva nedotknutá).
 *
 * Master 2.9 (Plán F1): záloha schéma 2 = údaje (data) + fotky a nahrávky z IndexedDB (media: { id: { type, data base64 } }).
 * Obnova zvládne schému 1 (bez médií, fotky ako dataURL v stave) aj 2. Poradie obnovy: najprv médiá (zápis + kontrola),
 * potom údaje; ak sa údaje nezmestia, vrátia sa pôvodné. Bez IndexedDB sa médiá vložia späť do stavu ako dataURL.
 * Na iPhone/Androide sa záloha uloží cez zdieľanie (Uložiť do Súborov / Disk), inde sa stiahne.
 * „Vymazať všetky údaje“ zmaže aj databázu fotiek a nahrávok (guguboo-m-media).
 */
(function initG2Backup() {
  "use strict";
  const V5 = window.GugubooV5;
  if (!V5 || !V5.MASTER) return;
  const esc = V5.escapeHtml, icon = V5.icon;
  const byId = id => document.getElementById(id);
  const PREFIX = "guguboo-m-";
  const AUTH = PREFIX + "private-space-auth"; // odomknutie denníka sa nezálohuje
  const SCHEMA = 2;
  const M = () => window.G2Media;
  // Master 4.1 (Samo): potvrdenie cez vlastné okno Guguboo (G2Confirm v g2-windows.js); bez okna sa nič neprepíše ani nevymaže.
  const askConfirm = opts => (window.G2Confirm ? window.G2Confirm.ask(opts) : Promise.resolve(false));
  let installPrompt = null;
  window.addEventListener("beforeinstallprompt", event => { event.preventDefault(); installPrompt = event; });

  // Master 4.5: pozývací kód a PIN nie sú v zálohe (PIN ostáva len v tomto telefóne).
  const NOT_IN_BACKUP = [AUTH, PREFIX + "beta", PREFIX + "pin"];
  // Master 4.6.4 (kontrola súkromia V1): v ukážke (?ukazka=) appka drží údaje len v pamäti – záloha, obnova a vymazanie by pracovali so
  // skutočnými údajmi v telefóne (localStorage, databáza fotiek). V ukážke sa preto nič neukladá, neobnovuje ani nemaže.
  const isDemo = () => Boolean(window.__g2Demo) || /[?&]ukazka=/.test(location.search); // __g2Demo nastaví app.html (v teste ho nastaví test)
  const DEMO_NOTE = "V ukážke sa nič neukladá ani nemaže.";
  const keys = () => Object.keys(localStorage).filter(key => key.startsWith(PREFIX) && !NOT_IN_BACKUP.includes(key));
  const textBytes = () => keys().reduce((sum, key) => sum + (localStorage.getItem(key) || "").length, 0);
  const standalone = () => window.matchMedia?.("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const isMobile = () => isIos() || /android/i.test(navigator.userAgent) || navigator.userAgentData?.mobile === true;
  // Veľkosť: base64 je o tretinu väčší ako súbor.
  const sizeLabel = bytes => bytes < 1024 * 1024 ? Math.max(1, Math.round(bytes / 1024)) + " kB" : (bytes / 1024 / 1024).toFixed(1).replace(".", ",") + " MB";
  async function backupBytes() {
    let media = 0;
    try { media = M() ? await M().usedBytes() : 0; } catch (_) { media = 0; }
    return textBytes() + Math.ceil(media * 4 / 3);
  }

  function overlay() {
    let el = byId("g2BackupOverlay");
    if (el) return el;
    el = document.createElement("div");
    el.id = "g2BackupOverlay";
    el.className = "g2-ring-overlay";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = "<div class='g2-ring-sheet' role='dialog' aria-modal='true' aria-labelledby='g2bTitle'><div class='g2-ring-sheet-head'><span></span><h2 id='g2bTitle' tabindex='-1'>Záloha a appka</h2><button class='v5-icon-button' type='button' data-g2b='close' aria-label='Zavrieť'>" + window.GugubooV5.glyph("close") + "</button></div><div class='g2b-body'></div></div>";
    el.addEventListener("click", event => { if (event.target === el) close(); });
    document.body.appendChild(el);
    return el;
  }
  const act = (a, ic, title, sub) => "<button class='g2r-act' type='button' data-g2b='" + a + "'><i>" + icon(ic) + "</i><span>" + esc(title) + (sub ? "<small" + (a === "save" ? " id='g2bSize'" : "") + ">" + esc(sub) + "</small>" : "") + "</span></button>";
  function render() {
    overlay().querySelector(".g2b-body").innerHTML = [
      "<p class='g2r-lead'>Všetko, čo zapíšeš, je uložené len v tomto telefóne – nikam sa neposiela a nepotrebuješ účet.</p>",
      "<section class='g2r-info'><h3>Pridať na plochu</h3>",
      standalone() ? "<p>Appku už máš na ploche.</p>" /* Master 4.0 (Audit T114) */
        : installPrompt ? act("install", "sparkle", "Pridať Guguboo na plochu", "otvorí sa ako bežná aplikácia")
        : isIos() ? "<p>V Safari ťukni na <strong>Zdieľať</strong> (štvorček so šípkou, v novšom Safari pod ⋯) a vyber <strong>Pridať na plochu</strong>.</p>" /* Master 4.6.1: iOS 26 */
        : "<p>V prehliadači otvor ponuku <strong>⋮</strong> a vyber <strong>Inštalovať aplikáciu</strong> alebo <strong>Pridať na plochu</strong>.</p>",
      "</section>",
      "<section class='g2r-info'><h3>Záloha</h3><p class='g2r-small'>Záloha je súbor so všetkými údajmi z appky, aj s fotkami a nahrávkami. Hodí sa pri novom telefóne. Ulož si ho na bezpečné miesto a nikomu ho neposielaj.</p>", // Master 4.0 (Audit T57)
      isDemo() ? "<p class='g2r-small g2b-demo'>" + DEMO_NOTE + "</p>" :
      act("save", "download", "Uložiť zálohu", "zisťujem veľkosť…"), // Master 4.0 (Audit V9): zámok len pri Súkromnom denníku
      isDemo() ? "" :
      "<label class='g2r-act g2q-file'><i>" + icon("upload") + "</i><span>Obnoviť zo zálohy<small>prepíše údaje v tomto telefóne</small></span><input id='g2bRestore' type='file' accept='application/json,.json'></label>",
      // Master 4.4: kedy bola posledná záloha (pripomienka raz týždenne – v5-mobile.js)
      "<p class='g2r-small'>" + (typeof state !== "undefined" && state.v5?.lastBackupAt ? "Posledná záloha: " + esc(fmtDate(state.v5.lastBackupAt)) : "Zálohu ešte nemáš uloženú.") + "</p>",
      "</section>",
      // Master 4.4 (call 1. 12. + Samo 2. 12.): testovacia verzia, verzia s dátumom (na spárovanie hlásení), prevádzkovateľ a spätná väzba.
      "<section class='g2r-info'><h3>Testovacia verzia</h3><p class='g2r-small'>Guguboo " + esc(window.GUGUBOO_V2_VERSION || "") +
        (window.GUGUBOO_BUILD ? " · " + esc(fmtDate(window.GUGUBOO_BUILD + "T12:00:00")) : "") + ". Prevádzkovateľ: Tumamosa s.r.o.</p>",
      act("feedback", "envelope", "Daj nám vedieť", "spätná väzba k testovacej verzii"),
      // Master 4.6: anonymné počty (Umami) – len keď je vyplnené ID webu; vypnúť ide jedným ťuknutím, zapnúť po otázke so súhlasom.
      window.G2Stats?.configured?.() ? (window.G2Stats.consent() === true
        ? act("stats", "lightbulb", "Anonymné počty: zapnuté", "ťukni a vypneš")
        : act("stats", "lightbulb", "Anonymné počty: vypnuté", "ťukni a zapneš – len ktoré časti appky sa používajú")) : "",
      window.G2Pin?.hasPin?.() ? act("pin", "lock", "Zmeniť PIN", "appka sa ním otvára") : "", // Master 4.5
      "</section>",
      isDemo() ? "" :       "<button class='g2r-link' type='button' data-g2b='wipe'>Vymazať všetky údaje z tohto telefónu</button>"
    ].join("");
    backupBytes().then(bytes => { const el = byId("g2bSize"); if (el) el.textContent = "súbor bude mať približne " + sizeLabel(bytes); });
  }
  function open() { const el = overlay(); el.classList.add("open"); el.setAttribute("aria-hidden", "false"); render(); setTimeout(() => byId("g2bTitle")?.focus({ preventScroll: true }), 60); } // Master 3.9.1: fokus na nadpis (bez rámika na prvom tlačidle)
  function close() { const el = byId("g2BackupOverlay"); if (!el) return; el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); }

  // Master 2.8 (Plán F1-0): formát zálohy v čistých funkciách, aby ho test.html overil tam a späť.
  // Master 2.9: async – pridá fotky a nahrávky z IndexedDB (schéma 2). Vráti JSON text; chýbajúce médiá v .missing.
  let lastMissing = [];
  async function exportPayload() {
    const data = {}; keys().forEach(key => { data[key] = localStorage.getItem(key); });
    let media = {}, missing = [];
    if (M()) ({ media, missing } = await M().exportFor(Object.values(data)));
    lastMissing = missing;
    return JSON.stringify({ app: "guguboo", kind: "zaloha", schema: SCHEMA, created: new Date().toISOString(), data, media });
  }
  function parseBackup(text) {
    const backup = JSON.parse(text);
    if (backup?.app !== "guguboo" || !backup.data || typeof backup.data !== "object") throw new Error("format");
    backup.schema = Number(backup.schema || 1);
    if (!(backup.schema >= 1)) throw new Error("format");
    if (backup.schema > SCHEMA) throw new Error("novsia");
    const media = backup.media && typeof backup.media === "object" ? backup.media : {};
    backup.media = {};
    Object.entries(media).forEach(([id, item]) => {
      if (item && typeof item.type === "string" && typeof item.data === "string" && /^(image|audio|video)\//i.test(item.type)) backup.media[id] = item;
    });
    return backup;
  }
  // Najprv médiá (zápis + kontrola), potom údaje. Pri chybe ostanú pôvodné údaje v telefóne (výnimka ide ďalej).
  async function applyBackup(backup) {
    const data = {};
    Object.entries(backup.data).forEach(([key, value]) => { if (key.startsWith(PREFIX) && key !== AUTH && typeof value === "string") data[key] = value; });
    const media = backup.media || {};
    if (Object.keys(media).length) {
      const idb = M() ? await M().available() : false;
      if (idb) await M().importMedia(media);
      else Object.keys(data).forEach(key => { data[key] = M() ? M().inline(data[key], media) : data[key]; });
    }
    const before = {}; keys().forEach(key => { before[key] = localStorage.getItem(key); });
    try {
      Object.keys(before).forEach(key => localStorage.removeItem(key));
      Object.entries(data).forEach(([key, value]) => localStorage.setItem(key, value));
    } catch (error) {
      keys().forEach(key => localStorage.removeItem(key));
      Object.entries(before).forEach(([key, value]) => { try { localStorage.setItem(key, value); } catch (_) { /* nič */ } });
      const full = new Error("full"); full.cause = error; throw full;
    }
  }
  async function save() {
    if (isDemo()) return V5.announce(DEMO_NOTE); // Master 4.6.4
    V5.persist();
    try { await M()?.sweep?.(); } catch (_) { /* ostane dataURL – záloha ho obsahuje v data */ }
    const payload = await exportPayload();
    const name = "guguboo-zaloha-" + new Date().toISOString().slice(0, 10) + ".json";
    const file = new File([payload], name, { type: "application/json" });
    const done = lastMissing.length ? " Niektoré fotky (" + lastMissing.length + ") sa nepodarilo pridať." : "";
    try {
      if (isMobile() && navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: "Záloha Guguboo" }); markSaved(); return V5.announce("Záloha je pripravená (" + sizeLabel(file.size) + ")." + done); }
    } catch (error) { if (error?.name === "AbortError") return; }
    const url = URL.createObjectURL(file);
    const a = document.createElement("a"); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    markSaved();
    V5.announce("Záloha sa stiahla do telefónu (" + sizeLabel(file.size) + ")." + done);
  }
  // Master 4.4 (call 1. 12.): dátum poslednej zálohy – pre riadok v tomto okne a pripomienku raz týždenne (v5-mobile.js).
  function markSaved() {
    if (typeof state === "undefined") return;
    state.v5.lastBackupAt = new Date().toISOString();
    window.G2Stats?.event?.("zaloha"); // Master 4.6: anonymný počet (so súhlasom)
    V5.persist();
    if (overlay().classList.contains("open")) render();
  }
  const fmtDate = iso => { const d = new Date(iso); return Number.isFinite(d.getTime()) ? d.getDate() + ". " + (d.getMonth() + 1) + ". " + d.getFullYear() : ""; };
  function restore(file) {
    if (isDemo()) return V5.announce(DEMO_NOTE); // Master 4.6.4
    const reader = new FileReader();
    reader.onload = async () => {
      let backup;
      try { backup = parseBackup(reader.result); }
      catch (error) { return V5.announce(error?.message === "novsia" ? "Táto záloha je z novšej verzie Guguboo. Najprv si appku aktualizuj." : "Tento súbor nie je záloha Guguboo."); }
      // Master 4.1 (Samo): vlastné potvrdzovacie okno namiesto systémového confirm()
      const ok = await askConfirm({ title: "Obnoviť zálohu z " + new Date(backup.created).toLocaleDateString("sk-SK") + "?", text: "Prepíše údaje v tomto telefóne.", ok: "Obnoviť zálohu" });
      if (!ok) return;
      try {
        await applyBackup(backup);
        try { sessionStorage.clear(); } catch (_) { /* nič */ }
        window.location.reload();
      } catch (error) {
        V5.announce(error?.message === "full" ? "Záloha sa do pamäte telefónu nezmestila. Tvoje doterajšie údaje ostali." : "Zálohu sa nepodarilo obnoviť. Tvoje doterajšie údaje ostali.");
      }
    };
    reader.readAsText(file);
  }
  async function wipe() {
    if (isDemo()) return V5.announce(DEMO_NOTE); // Master 4.6.4
    // Master 4.1 (Samo): vlastné potvrdzovacie okno namiesto systémového confirm()
    const ok = await askConfirm({ title: "Vymazať všetky údaje Guguboo z tohto telefónu?", text: "Aj fotky a nahrávky. Nedá sa to vrátiť – ak ich chceš mať, najprv si ulož zálohu.", ok: "Vymazať všetko", danger: true });
    if (!ok) return;
    // Najprv databáza fotiek (async), potom kľúče a hneď obnovenie stránky – aby appka medzitým nič neuložila späť.
    try { await M()?.clearAll(); } catch (_) { /* nič */ }
    keys().concat([AUTH, PREFIX + "pin"]).forEach(key => localStorage.removeItem(key)); // Master 4.5: aj PIN (pozývací kód ostáva)
    try { Object.keys(sessionStorage).filter(key => key.startsWith(PREFIX)).forEach(key => sessionStorage.removeItem(key)); } catch (_) { /* nič */ }
    window.location.reload();
  }

  document.addEventListener("click", event => {
    if (event.target.closest("[data-g2b-open]")) { event.preventDefault(); V5.closeDrawer?.(); return open(); }
    const el = event.target.closest("[data-g2b]");
    if (!el) return;
    event.preventDefault();
    const a = el.dataset.g2b;
    if (a === "close") return close();
    if (a === "save") return save();
    if (a === "wipe") return wipe();
    if (a === "feedback") { close(); return window.GugubooV2?.openFeedback?.(); } // Master 4.4
    if (a === "pin") { close(); return window.G2Pin?.change?.(); } // Master 4.5
    if (a === "stats") return window.G2Stats?.toggle?.().then(() => render()); // Master 4.6
    if (a === "install" && installPrompt) { installPrompt.prompt(); installPrompt.userChoice.finally(() => { installPrompt = null; render(); }); }
  });
  // Master 4.1: po „Zrušiť“ sa dá ten istý súbor vybrať znova (pole sa vyprázdni).
  document.addEventListener("change", event => { if (event.target.id === "g2bRestore" && event.target.files?.[0]) { restore(event.target.files[0]); event.target.value = ""; } });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && byId("g2BackupOverlay")?.classList.contains("open")) close(); });
  window.G2Backup = { open, close, exportPayload, parseBackup, applyBackup, backupBytes, PREFIX, AUTH, SCHEMA };
})();
