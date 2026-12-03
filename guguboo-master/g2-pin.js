/*
 * GUGUBOO MASTER 4.5 – Pozývací kód a PIN (Samo 2. 12. 2026).
 *
 * 1) Pozývací kód: appku otvorí len ten, kto dostal kód (testerky, ~30 ľudí). Kód sa zadá raz pri prvom spustení.
 *    V appke (verejné repo) sú len odtlačky kódov (PBKDF2-SHA256, 150 000 opakovaní) – samotné kódy má len tím (mimo repa).
 *    Kontrola je v telefóne (bez servera, nič sa neposiela): náhodného návštevníka zastaví, technicky zdatného človeka nie.
 *    Nahrádza „overenie e-mailom“ z callu 1. 12. – bez zbierania e-mailov a bez servera.
 * 2) PIN (4 číslice): povinný – nastaví sa po úvode (alebo pri prvom otvorení novej verzie). Appka sa zamkne pri otvorení a po 5 minútach
 *    na pozadí. V telefóne je len odtlačok PIN-u (PBKDF2 s náhodnou soľou). Zabudnutý PIN sa nedá obnoviť – len vymazať údaje
 *    a vrátiť ich zo zálohy. PIN ani kód nie sú v zálohe.
 * Ukážka (app.html?ukazka=…) a testy (window.__g2NoGate) sú bez kódu aj PIN-u.
 */
(function initG2Pin() {
  "use strict";
  const KEY_BETA = "guguboo-m-beta";
  const KEY_PIN = "guguboo-m-pin";
  const LOCK_AFTER = 5 * 60000;
  const ITER = 150000;
  const CODE_SALT = "guguboo-beta-2026";
  // Odtlačky pozývacích kódov (hex). Kódy: súbor u Sama a Mateja (nie v repe). Nový kód = nový odtlačok sem.
  const CODE_HASHES = [
    "7353d9dd38d1b7217b5236ceb6d741d7e25f8058abcddf87d015b923434387ec", "a3f2701b08366afbc0b7d82d246d061c7d550917d84c6b8557a6a5aa47f9604a",
    "7d43c5ec13e266530c1fcf46f08abcd75d27bc7829650660530ea10d4dc87418", "e36d2f7071ea4f2d8af11e87dc77e6c4375fde73b80a2ff898c5f75d9c321b9b",
    "56db4fe95833eea4ee863c2fc8023497829c0ebb845a4ce552cf616555958c3f", "fbdf3044d19dee74fa816a4f403ef8dad1c5d740d5c90c1d0b42fa07e8ae2b0b",
    "ca105328a63e43ae5393e6b586d62cc7f766900440daf9c35f92be66100f6e03", "0cd354722b7dcbf94470538591416d7b352e9012924e0f56b02b6cfc8427c6a8",
    "59c0f0e83ffd85d49c615043481be05fdcb5a2ddb116d0d068201527bb52fb14", "6b78dff7312b64b1ff132de14be67373487e7a4dad057febfbc05746e364db04",
    "dd6dabc4e1bc5ab87b398b5b3c25908701053b9f86b6b6d233809e6c162ee615", "774dda95077c716fab0af077044366bb6fb5f64744da9c9c98079b483934fd46",
    "48f40770985d14018cb81efebcc916342eb61457d7eccd96e4bbd452b1a8a0d6", "64c5c80d2ee8738f89e26751e4c2d555ce9f303ca40d41a2385314a6968482d4",
    "983cd5d0646775f0cd5f6142a19cc210db2651dda955fa692ce62f79f9e29991", "4b0aa4411f29ec26171e8e9a55240362d60f88dc97d71a2ef0f669019834e315",
    "a7e10b4ede31beb5ee105a9b9870635439320abb78e8d915d73364b6af1fd24d", "77bee0d36b6403527cb31d3e1445f90f2d0926d27af4783721625627126f2fbe",
    "620b180544ffd37c5f35093ecec893b4883b91b7520e25a56fec7d5655a6f47d", "faffe5b974ca24f8129da43ca231736a9cd742df70fa12ad3d794feed116bc7f",
    "f9956e2bf3861495bff5bd7c090e07c0d57fc64435fa3eabeb8dde819dcc4fab", "d5c363631ba1454422469a5d4666b941c289732f4ee2faf09a7529cdad0c1612",
    "5c5d5bbfce21167a1dd8ed36b42b9b81eceb1e335f75b1c2ccf5c74bf6eb0130", "2e4036c66c8f54f95b7e7cf6b09606b57c0fbc7af0fc973ed58a4542f34b250a",
    "a9ef3d8bd301ef6f726a4542c2d09c85ba0b56a7b1d738942c2f0c1530741115", "5344f789d0c5dd5896dee30dd337383531c797dadc8e51705d1a4972599f9ff4",
    "1d2309c1c480bc0a4fc08699bebdca64b109b9df8d85fc8057fd52cd65367bee", "4ef37cddc49743ca0e70f732d2ebf13f1bb7c923ee8c72d29b6eff4b08113f86",
    "1046ea938c8c8882a889a0d6e9cc1bc8f8726d6dc11057dd60d5a790be71152f", "e064115d07b44f0442e9e0c1e24550abd1735f6671e1918ec610a2da60fd1fea",
    // Master 4.6.2: kódy 31 a 32 = Samo (druhý počítač), kódy len u Sama
    "753c21ac528865d42bd5452d102ef2f8b121918a8f56d594777fe329bf9874c3", "aac6dd6cc66b5ce9b2e4675b1029f04cabc531b259ca992ec2521f64c1ed8770"
  ];
  const testCodes = new Set();
  const demo = /[?&]ukazka=/.test(location.search);
  const skip = () => demo || window.__g2NoGate === true || !(window.crypto && crypto.subtle);
  const byId = id => document.getElementById(id);
  const V5 = () => window.GugubooV5;
  const store = {
    get: key => { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set: (key, value) => { try { localStorage.setItem(key, value); } catch (_) { /* nič */ } },
    del: key => { try { localStorage.removeItem(key); } catch (_) { /* nič */ } }
  };
  const enc = new TextEncoder();
  const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
  const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function pbkdf2(text, saltBytes, iterations = ITER) {
    const key = await crypto.subtle.importKey("raw", enc.encode(text), "PBKDF2", false, ["deriveBits"]);
    return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: saltBytes, iterations }, key, 256);
  }
  const normCode = code => String(code || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  async function codeHash(code) { return hex(await pbkdf2(normCode(code), enc.encode(CODE_SALT))); }
  // Master 4.6: číslo kódu (1–30 = poradie v zozname u Sama a Mateja; 0 = skúšobný kód testov; -1 = neznámy) – pošle sa len so spätnou väzbou.
  async function codeNum(code) {
    const n = normCode(code);
    if (n.length < 6) return -1;
    if (testCodes.has(n)) return 0;
    return CODE_HASHES.indexOf(await codeHash(n)) + 1 || -1;
  }
  const codeNumber = () => { try { return JSON.parse(store.get(KEY_BETA) || "null")?.n || ""; } catch (_) { return ""; } };
  async function pinSave(pin) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    store.set(KEY_PIN, JSON.stringify({ v: 1, it: ITER, salt: b64(salt), hash: b64(await pbkdf2(pin, salt)) }));
  }
  async function pinOk(pin) {
    try {
      const saved = JSON.parse(store.get(KEY_PIN) || "null");
      if (!saved) return false;
      return b64(await pbkdf2(pin, unb64(saved.salt), saved.it || ITER)) === saved.hash;
    } catch (_) { return false; }
  }
  const hasPin = () => Boolean(store.get(KEY_PIN));
  const betaOk = () => Boolean(store.get(KEY_BETA));
  const onboarded = () => typeof state !== "undefined" && state.onboarded === true;

  // ——— Okno (celá obrazovka) ———
  let mode = "", entry = "", first = "", fails = 0, waitUntil = 0, busy = false, hiddenAt = 0;
  function el() {
    let root = byId("g2Gate");
    if (!root) {
      root = document.createElement("div");
      root.id = "g2Gate";
      root.className = "g2-gate";
      root.setAttribute("role", "dialog");
      root.setAttribute("aria-modal", "true");
      root.setAttribute("aria-labelledby", "g2GateTitle");
      document.body.appendChild(root);
      root.addEventListener("click", onClick);
      root.addEventListener("submit", onSubmit);
      document.addEventListener("keydown", onKey, true);
    }
    return root;
  }
  // Master 4.6.1 (kontrola webu V1): na iPhone má appka na ploche vlastné úložisko – kód zadaný v Safari by v nej nebol.
  const iosBrowser = () => (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) &&
    !navigator.standalone && !window.matchMedia?.("(display-mode: standalone)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const TEXT = {
    code: ["Guguboo je zatiaľ v testovaní", "Zadaj pozývací kód, ktorý ti poslal tím Guguboo."],
    // Master 4.6.1 (kontrola webu): PIN appku zamyká, údaje zatiaľ nešifruje – bez „v bezpečí“; PIN sa nedá obnoviť (vopred, nie až pri zabudnutí).
    "pin-set": ["Nastav si PIN", "4 číslice. Appka sa nimi bude otvárať. Vyber si také, ktoré si zapamätáš – PIN sa nedá obnoviť."],
    "pin-confirm": ["Zopakuj PIN", "Ešte raz tie isté 4 číslice."],
    "pin-enter": ["Zadaj PIN", ""],
    "pin-old": ["Zadaj doterajší PIN", "Potom si nastavíš nový."]
  };
  function render(message, typed) {
    const root = el(), [title, sub] = TEXT[mode];
    const isCode = mode === "code";
    root.innerHTML = "<div class='g2-gate-card'>" +
      "<div class='g2-gate-logo' aria-hidden='true'>" + (window.GugubooV5?.icon ? window.GugubooV5.icon("lock") : "") + "</div>" +
      "<h1 id='g2GateTitle' tabindex='-1'>" + esc(title) + "</h1>" + (sub ? "<p class='g2-gate-sub'>" + esc(sub) + "</p>" : "") +
      (isCode
        ? (iosBrowser() ? "<p class='g2-gate-tip'>Na iPhone si Guguboo najprv pridaj na plochu: Zdieľať (štvorček so šípkou, v novšom Safari pod ⋯) → Pridať na plochu. Kód zadaj až v appke otvorenej z plochy.</p>" : "") +
          "<form class='g2-gate-code' data-g2gate-form><label for='g2GateCode'>Pozývací kód</label><input id='g2GateCode' autocomplete='off' autocapitalize='characters' spellcheck='false' maxlength='14' placeholder='napr. K7MP-3QXA' value='" + esc(typed || "") + "'>" +
          /* Master 4.6.3: chyba hneď pod poľom (inak ju na telefóne zakryje klávesnica) */ "<p class='g2-gate-msg' role='alert'>" + esc(message || "") + "</p><button class='g2-gate-btn' type='submit'>Pokračovať</button></form>" +
          "<p class='g2-gate-note'>Kód dostaneš e-mailom po prihlásení na testovanie.</p><p class='g2-gate-note'>" + esc(window.GUGUBOO_V2_VERSION || "") + "</p>"
        : "<div class='g2-gate-dots' aria-hidden='true'>" + [0, 1, 2, 3].map(i => "<span class='" + (i < entry.length ? "on" : "") + "'></span>").join("") + "</div>" +
          "<p class='g2-gate-sr' aria-live='polite'>" + entry.length + " zo 4</p>" +
          "<div class='g2-gate-keys'>" + ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"].map(k => k === "" ? "<span></span>" :
            "<button type='button' class='g2-gate-key" + (k === "del" ? " del" : "") + "' data-g2gate-key='" + k + "' aria-label='" + (k === "del" ? "Zmazať" : k) + "'>" + (k === "del" ? (window.GugubooV5?.glyph ? window.GugubooV5.glyph("chevronLeft") : "‹") : k) + "</button>").join("") + "</div>") +
      (isCode ? "" : "<p class='g2-gate-msg' role='alert'>" + esc(message || "") + "</p>") +
      (mode === "pin-enter" ? "<button type='button' class='g2-gate-link' data-g2gate-forgot>Nepamätám si PIN</button>" : "") +
      (mode === "pin-old" ? "<button type='button' class='g2-gate-link' data-g2gate-cancel>Zrušiť</button>" : "") +
      "</div>";
    // Master 4.6.3: pri chybe kódu bez fokusu na pole – klávesnica sa zavrie a hlásenie je vidno
    if (isCode && message) { document.activeElement?.blur?.(); return; }
    setTimeout(() => (isCode ? byId("g2GateCode") : byId("g2GateTitle"))?.focus({ preventScroll: true }), 40);
  }
  function show(next, message) {
    mode = next; entry = "";
    document.documentElement.classList.add("g2-locked");
    el().classList.add("on");
    render(message);
  }
  function hide() {
    mode = ""; entry = ""; first = "";
    byId("g2Gate")?.classList.remove("on");
    document.documentElement.classList.remove("g2-locked");
  }
  // Kroky: kód → (úvod) → nastaviť PIN → zamknúť
  function decide() {
    if (skip()) { document.documentElement.classList.remove("g2-locked"); return; }
    if (!betaOk()) return show("code");
    if (!onboarded()) return hide(); // úvod – PIN až po ňom (afterIntro)
    if (!hasPin()) return show("pin-set");
    return show("pin-enter");
  }
  async function onSubmit(event) {
    if (!event.target.closest("[data-g2gate-form]")) return;
    event.preventDefault();
    if (busy) return;
    const code = byId("g2GateCode")?.value || "";
    busy = true;
    const num = await codeNum(code).catch(() => -1);
    busy = false;
    if (num < 0) return render("Tento kód nepoznáme. Skontroluj ho, prosím. Ak nepomôže, odpíš na e-mail, v ktorom ti prišiel.", code) /* Master 4.6.1 (kontrola webu S5) */;
    store.set(KEY_BETA, JSON.stringify(Object.assign({ ok: true, at: new Date().toISOString() }, num ? { n: num } : {})));
    decide();
  }
  async function digit(k) {
    if (busy || !mode || mode === "code") return;
    if (Date.now() < waitUntil) return render("Skús to znova o " + Math.ceil((waitUntil - Date.now()) / 1000) + " s.");
    if (k === "del") { entry = entry.slice(0, -1); return render(); }
    if (entry.length >= 4) return;
    entry += k;
    render();
    if (entry.length < 4) return;
    const pin = entry;
    busy = true;
    try {
      if (mode === "pin-set") { first = pin; mode = "pin-confirm"; entry = ""; return render(); }
      if (mode === "pin-confirm") {
        if (pin !== first) { first = ""; mode = "pin-set"; entry = ""; return render("PIN-y sa nezhodujú. Skús to znova."); }
        await pinSave(pin);
        hide();
        return V5()?.announce?.("PIN je nastavený.");
      }
      const ok = await pinOk(pin);
      if (!ok) {
        fails += 1;
        entry = "";
        if (fails >= 5) { waitUntil = Date.now() + 30000; fails = 0; return render("Skús to znova o 30 s."); }
        return render("Nesprávny PIN.");
      }
      fails = 0;
      if (mode === "pin-old") { mode = "pin-set"; entry = ""; return render(); }
      hide();
    } finally { busy = false; }
  }
  async function forgot() {
    const ask = window.G2Confirm?.ask;
    if (!ask) return;
    const ok = await ask({ title: "Vymazať údaje a začať odznova?", text: "PIN sa nedá obnoviť. Údaje v tomto telefóne sa vymažú – potom ich môžeš vrátiť zo zálohy.", ok: "Vymazať a začať odznova", danger: true });
    if (!ok) return;
    try { await window.G2Media?.clearAll?.(); } catch (_) { /* nič */ }
    try { Object.keys(localStorage).filter(key => key.startsWith("guguboo-m-") && key !== KEY_BETA).forEach(key => localStorage.removeItem(key)); } catch (_) { /* nič */ }
    try { Object.keys(sessionStorage).filter(key => key.startsWith("guguboo-m-")).forEach(key => sessionStorage.removeItem(key)); } catch (_) { /* nič */ }
    window.location.reload();
  }
  function onClick(event) {
    const key = event.target.closest("[data-g2gate-key]");
    if (key) return digit(key.dataset.g2gateKey);
    if (event.target.closest("[data-g2gate-forgot]")) return forgot();
    if (event.target.closest("[data-g2gate-cancel]")) return hide();
  }
  function onKey(event) {
    if (!mode || mode === "code") return;
    if (/^[0-9]$/.test(event.key)) { event.preventDefault(); event.stopImmediatePropagation(); digit(event.key); }
    else if (event.key === "Backspace") { event.preventDefault(); event.stopImmediatePropagation(); digit("del"); }
    else if (event.key === "Escape" && mode !== "pin-old") { event.preventDefault(); event.stopImmediatePropagation(); } // zámok sa nedá zavrieť
  }
  // Zamknúť po 5 minútach na pozadí
  document.addEventListener("visibilitychange", () => {
    if (skip()) return;
    if (document.visibilityState === "hidden") { hiddenAt = Date.now(); return; }
    if (hiddenAt && Date.now() - hiddenAt > LOCK_AFTER && hasPin() && !mode) show("pin-enter");
    hiddenAt = 0;
  });

  window.G2Pin = {
    afterIntro: () => { if (!skip() && !hasPin()) show("pin-set"); },
    change: () => { if (!skip() && hasPin()) show("pin-old"); },
    lock: () => { if (!skip() && hasPin()) show("pin-enter"); },
    hasPin, betaOk, codeHash, codeNumber, KEY_BETA, KEY_PIN,
    // len pre test.html (window.__g2NoGate): skúšobný kód a spustenie krokov bez obídenia
    test: { addCode: code => testCodes.add(normCode(code)), run: () => { window.__g2NoGate = false; decide(); }, state: () => mode, digit, submitCode: async code => { byId("g2GateCode").value = code; await onSubmit({ target: byId("g2Gate").querySelector("[data-g2gate-form]"), preventDefault() {} }); } }
  };
  decide();
})();
