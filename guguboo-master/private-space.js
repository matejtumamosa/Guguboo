(function initPrivateSpace() {
  "use strict";

  // V2: vlastné kľúče (V1 na rovnakej doméne používa guguboo-private-space-v1).
  const STORAGE_KEY = "guguboo-m-private-space";
  const AUTH_STORAGE_KEY = "guguboo-m-private-space-auth";
  const SCHEMA_VERSION = 1;
  const PBKDF2_ITERATIONS = 310000;
  const INACTIVITY_MS = 2 * 60 * 1000;
  const AAD = new TextEncoder().encode("guguboo-private-space-v1");
  const root = document.getElementById("privateSpaceApp");
  const view = document.getElementById("privateSpace");
  // Master 3.9: zámok v hlavičke denníka je linková ikona „lock“ z iconPaths (predtým emoji 🔒 – v ovládaní nie emoji).

  if (!root || !view) return;
  if (!window.crypto?.subtle) {
    const secureUrl = "https://guguboo.com" + window.location.pathname + window.location.search + window.location.hash;
    root.innerHTML = `<div class="private-shell"><header class="private-heading"><span class="private-lock" aria-hidden="true">${window.GugubooV5 ? window.GugubooV5.icon("lock") : ""}</span><div><h1>Môj súkromný denník</h1><p>Vyžaduje bezpečné pripojenie</p></div></header><section class="private-auth-card"><p>Na ochranu súkromných zápisov otvor aplikáciu cez zabezpečenú adresu HTTPS.</p><a class="private-primary" href="${secureUrl}">Otvoriť bezpečne</a></section></div>`;
    return;
  }

  // Beta V2: rovnako ako hlavný stav len na čas otvorenej karty (sessionStorage).
  // Master 2.6: zašifrovaný denník sa ukladá natrvalo v telefóne ako hlavný stav (odomknutie ostáva len na čas karty).
  // Master 4.10.2 (kontrola webu 28. 12., S1): v ukážke (?ukazka=) denník len v pamäti – web sľubuje „nič sa neuloží“ a ukážka
  // na guguboo.com zdieľa úložisko s appkou na ploche (Android, počítač), nesmie vidieť ani prepísať skutočný denník.
  const isDemo = Boolean(window.__g2Demo) || /[?&]ukazka=/.test(location.search);
  const demoMem = new Map();
  const betaStorage = isDemo
    ? { getItem: k => (demoMem.has(k) ? demoMem.get(k) : null), setItem: (k, v) => { demoMem.set(k, String(v)); }, removeItem: k => { demoMem.delete(k); } }
    : window.localStorage;
  // Master 4.1 (Samo): potvrdenie cez vlastné okno Guguboo (G2Confirm v g2-windows.js); bez okna sa nič nevymaže.
  const askConfirm = opts => (window.G2Confirm ? window.G2Confirm.ask(opts) : Promise.resolve(false));
  const privateStore = {
    read() {
      const raw = betaStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      try {
        const record = JSON.parse(raw);
        return record?.version === SCHEMA_VERSION ? record : null;
      } catch (_) {
        return null;
      }
    },
    write(record) { betaStorage.setItem(STORAGE_KEY, JSON.stringify(record)); },
    clear() { betaStorage.removeItem(STORAGE_KEY); }
  };

  let privateData = null;
  let encryptionKey = null;
  let selectedMood = "";
  let selectedType = "";
  let editingId = "";
  let openedId = "";
  let inactivityTimer = 0;
  let operationGeneration = 0;

  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#039;"
  })[character]);
  const bytesToBase64 = bytes => {
    let binary = "";
    for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index]);
    return btoa(binary);
  };
  const base64ToBytes = value => Uint8Array.from(atob(value), character => character.charCodeAt(0));
  const randomBytes = length => crypto.getRandomValues(new Uint8Array(length));
  const createId = () => crypto.randomUUID ? crypto.randomUUID() : bytesToBase64(randomBytes(18)).replace(/[+/=]/g, "");
  const isActive = () => view.classList.contains("active");
  // Môj priestor je pre mamu v tehotenstve aj po pôrode (predtým sa v tehotenstve hneď zavrel).
  const isPostpartum = () => typeof state !== "undefined" && ["born", "expecting"].includes(state.profile?.status);
  const formatDate = value => new Intl.DateTimeFormat("sk-SK", {
    dateStyle: "medium", timeStyle: "short"
  }).format(new Date(value));

  function readAuthState() {
    try {
      const value = JSON.parse(sessionStorage.getItem(AUTH_STORAGE_KEY) || "{}");
      return { failures: Number(value.failures) || 0, blockedUntil: Number(value.blockedUntil) || 0 };
    } catch (_) {
      return { failures: 0, blockedUntil: 0 };
    }
  }

  function writeAuthState(value) {
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(value));
  }

  function clearAuthState() {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }

  async function deriveKey(pin, salt, iterations) {
    const material = await crypto.subtle.importKey(
      "raw", new TextEncoder().encode(pin), "PBKDF2", false, ["deriveKey"]
    );
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function encryptPayload(payload, key, salt, iterations = PBKDF2_ITERATIONS) {
    const iv = randomBytes(12);
    const clear = new TextEncoder().encode(JSON.stringify(payload));
    const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv, additionalData: AAD }, key, clear);
    return {
      version: SCHEMA_VERSION,
      kdf: { name: "PBKDF2", hash: "SHA-256", iterations, salt: bytesToBase64(salt) },
      cipher: { name: "AES-GCM", iv: bytesToBase64(iv), data: bytesToBase64(new Uint8Array(encrypted)) }
    };
  }

  async function decryptRecord(record, pin) {
    if (record?.kdf?.name !== "PBKDF2" || record?.kdf?.hash !== "SHA-256" ||
        record?.cipher?.name !== "AES-GCM" || !Number.isInteger(record.kdf.iterations)) throw new Error("invalid-record");
    const salt = base64ToBytes(record.kdf.salt);
    const key = await deriveKey(pin, salt, record.kdf.iterations);
    const clear = await crypto.subtle.decrypt({
      name: "AES-GCM", iv: base64ToBytes(record.cipher.iv), additionalData: AAD
    }, key, base64ToBytes(record.cipher.data));
    const payload = JSON.parse(new TextDecoder().decode(clear));
    if (payload?.version !== SCHEMA_VERSION || !Array.isArray(payload.entries)) throw new Error("invalid-payload");
    return { key, payload };
  }

  async function persistPrivateData() {
    if (!privateData || !encryptionKey) throw new Error("locked");
    const current = privateStore.read();
    if (!current) throw new Error("missing-record");
    const salt = base64ToBytes(current.kdf.salt);
    const record = await encryptPayload(privateData, encryptionKey, salt, current.kdf.iterations);
    privateStore.write(record);
  }

  function setMessage(text, kind = "") {
    const message = root.querySelector("[data-private-message]");
    if (!message) return;
    message.textContent = text;
    message.dataset.kind = kind;
  }

  function focusSoon(selector) {
    window.setTimeout(() => {
      if (isActive()) root.querySelector(selector)?.focus();
    }, 30);
  }

  function pinInput(id, label, autocomplete) {
    return `<label class="private-pin-label" for="${id}">${label}</label>
      <input class="private-pin" id="${id}" name="${id}" type="password" inputmode="numeric"
        pattern="[0-9]{4}" minlength="4" maxlength="4" autocomplete="${autocomplete}"
        aria-describedby="privateMessage" required>`;
  }

  // Master 4.0 (Audit T51, T75, T88, T100): jeden názov „PIN“ (nie prístupový kód / kód), „v tomto telefóne“.
  function renderSetup() {
    root.innerHTML = `<div class="private-shell private-auth-shell">
      <header class="private-heading"><span class="private-lock" aria-hidden="true">${window.GugubooV5 ? window.GugubooV5.icon("lock") : ""}</span><div><h1>Môj súkromný denník</h1><p>Nastav si PIN</p></div></header>
      <form class="private-auth-card" data-private-setup novalidate>
        ${pinInput("privatePinNew", "Zadaj presne štyri číslice", "new-password")}
        ${pinInput("privatePinConfirm", "Zopakuj PIN", "new-password")}
        <p class="private-security-note">Zápisy budú v tomto telefóne šifrované a chránené tvojím PIN-om. Štvorciferný PIN však nenahrádza silné heslo, používateľský účet ani ochranu zariadenia.</p>
        <p class="private-message" id="privateMessage" data-private-message role="status" aria-live="polite"></p>
        <button class="private-primary" type="submit">Nastaviť a pokračovať</button>
      </form>
    </div>`;
    focusSoon("#privatePinNew");
  }

  function renderLocked() {
    root.innerHTML = `<div class="private-shell private-auth-shell">
      <header class="private-heading"><span class="private-lock" aria-hidden="true">${window.GugubooV5 ? window.GugubooV5.icon("lock") : ""}</span><div><h1>Môj súkromný denník</h1><p>Zadaj svoj PIN</p></div></header>
      <form class="private-auth-card" data-private-unlock novalidate>
        ${pinInput("privatePinUnlock", "PIN", "current-password")}
        <p class="private-message" id="privateMessage" data-private-message role="status" aria-live="polite"></p>
        <button class="private-primary" type="submit">Odomknúť</button>
        <button class="private-link" type="button" data-private-forgot>Nepamätám si PIN</button>
      </form>
    </div>`;
    updateUnlockDelay();
    focusSoon("#privatePinUnlock");
  }

  const moods = [
    ["very-low", "😞", "Veľmi ťažko"], ["low", "🙁", "Skôr ťažko"],
    ["neutral", "😐", "Neutrálne"], ["good", "🙂", "Celkom dobre"], ["very-good", "😊", "Veľmi dobre"]
  ];
  // Typy zápisov. „List“ = list pre bábätko (zobrazuje sa s jeho menom), „Nálada“ = rýchly zápis jedným ťuknutím.
  const LETTER = "List";
  const MOOD_ONLY = "Nálada";
  const types = ["Myšlienka", "Vďaka", "Potrebujem", LETTER];
  const babyName = () => (typeof state !== "undefined" && state.profile?.name) || "bábätko";
  // „pre“ + akuzatív: Oliver → Olivera, Ema → Emu, Marko → Marka (jednoduché pravidlo, pri iných tvaroch ostane meno).
  const babyNameAcc = () => {
    const name = babyName();
    if (name === "bábätko") return name;
    if (/a$/i.test(name)) return name.slice(0, -1) + "u";
    if (/o$/i.test(name)) return name.slice(0, -1) + "a";
    if (/[bcčdďfghjklľmnňprsštťvzž]$/i.test(name)) return name + "a";
    return name;
  };
  const typeLabel = type => type === LETTER ? "List pre " + babyNameAcc() : type;
  const localDayKey = value => { const date = value ? new Date(value) : new Date(); return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

  // Otázka na dnes – krátka, podľa obdobia; každý deň iná, dá sa vymeniť. Nehodnotí, len pozýva.
  const PROMPTS = {
    expecting: [
      "Na čo sa najviac tešíš, keď bude bábätko na svete?",
      "Čo ti dnes urobilo radosť?",
      "Čo cítiš, keď sa bábätko pohne?",
      "Čo by si chcela bábätku raz povedať o tomto období?",
      "Čo ťa dnes trochu znepokojilo – a čo by ti pomohlo?",
      "Za čo si dnes na sebe vďačná?",
      "Čo potrebuješ od svojich blízkych tento týždeň?",
      "Aké meno, pieseň alebo miesto ti dnes prišlo na myseľ pri bábätku?",
      "Čo si chceš zapamätať z dnešného dňa?",
      "Čo ti dnes pomohlo oddýchnuť si?"
    ],
    born: [
      "Čo ťa dnes na bábätku prekvapilo?",
      "Čo ti dnes pomohlo?",
      "Za čo si dnes na sebe vďačná?",
      "Ktorá chvíľa dnes bola najkrajšia?",
      "Čo bolo dnes najťažšie – a ako si to zvládla?",
      "Čo potrebuješ zajtra trochu viac?",
      "Čo by si chcela bábätku raz povedať o tomto dni?",
      "Kto ti dnes urobil radosť alebo pomohol?",
      "Čo si chceš zapamätať, kým je bábätko takéto malé?",
      "Čo môžeš dnes pustiť a nemusíš to riešiť?"
    ]
  };
  let promptShift = 0;
  let answeringPrompt = "";
  let listFilter = "all";
  function todayPrompt() {
    const list = PROMPTS[(typeof state !== "undefined" && state.profile?.status === "born") ? "born" : "expecting"];
    const day = Math.floor(Date.now() / 86400000);
    return list[(day + promptShift) % list.length];
  }
  // Pre kruh Pohoda: „Ako sa dnes cítim“ sa odfajkne, keď je dnes v denníku zápis (ukladá sa len dátum, nie obsah).
  function markDiaryToday() {
    if (typeof state === "undefined") return;
    state.v5 ||= {};
    state.v5.diaryLastEntry = localDayKey();
    window.GugubooV5?.persist?.();
    window.GugubooV5?.renderHome?.();
  }

  function renderEntries() {
    const list = root.querySelector("[data-private-list]");
    if (!list || !privateData) return;
    const entries = privateData.entries
      .filter(entry => listFilter === "letters" ? entry.type === LETTER : true)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (!entries.length) {
      list.innerHTML = listFilter === "letters"
        ? `<div class="private-empty"><span aria-hidden="true">✉</span><strong>Zatiaľ žiadny list</strong><p>Napíš pár viet o tom, čo práve prežívaš. Raz si ich spolu prečítate.</p></div>`
        : `<div class="private-empty"><span aria-hidden="true">✦</span><strong>Zatiaľ tu nie je žiadny zápis</strong><p>Stačí ťuknúť na náladu alebo odpovedať na otázku na dnes.</p></div>`;
      return;
    }
    list.innerHTML = entries.map(entry => {
      const mood = moods.find(item => item[0] === entry.mood);
      const isOpen = openedId === entry.id;
      const meta = [entry.type ? typeLabel(entry.type) : "", mood?.[1]].filter(Boolean).join(" · ");
      return `<article class="private-entry${entry.type === LETTER ? " private-letter" : ""}">
        <button class="private-entry-head" type="button" data-private-open="${escapeHtml(entry.id)}" aria-expanded="${isOpen}">
          <span><strong>${escapeHtml(meta || "Súkromný zápis")}</strong><small>${escapeHtml(formatDate(entry.createdAt))}</small></span><span aria-hidden="true">${isOpen ? "⌃" : "⌄"}</span>
        </button>
        ${isOpen ? `<div class="private-entry-body">${entry.prompt ? `<em class="private-entry-prompt">${escapeHtml(entry.prompt)}</em>` : ""}${entry.text ? `<p>${escapeHtml(entry.text).replace(/\n/g, "<br>")}</p>` : `<p class="private-muted">Len nálada: ${escapeHtml(mood?.[2] || "")}</p>`}
          ${entry.updatedAt !== entry.createdAt ? `<small>Upravené ${escapeHtml(formatDate(entry.updatedAt))}</small>` : ""}
          <div class="private-entry-actions"><button type="button" data-private-edit="${escapeHtml(entry.id)}">Upraviť</button><button class="private-danger" type="button" data-private-delete="${escapeHtml(entry.id)}">Vymazať</button></div></div>` : ""}
      </article>`;
    }).join("");
  }

  function renderUnlocked() {
    const todayMood = privateData.entries.find(entry => entry.type === MOOD_ONLY && localDayKey(entry.createdAt) === localDayKey())?.mood || "";
    const letterCount = privateData.entries.filter(entry => entry.type === LETTER).length;
    const name = escapeHtml(babyName());
    const editorTitle = editingId ? "Upraviť zápis" : answeringPrompt ? escapeHtml(answeringPrompt) : selectedType === LETTER ? "List pre " + escapeHtml(babyNameAcc()) : "Nový zápis";
    root.innerHTML = `<div class="private-shell private-unlocked">
      <header class="private-heading private-unlocked-head"><span class="private-lock" aria-hidden="true">🔓</span><div><h1>Môj súkromný denník</h1><p>Len pre teba – nikto iný ho nevidí</p></div><button class="private-lock-button" type="button" data-private-lock>Uzamknúť</button></header>
      <main class="private-content">
        <section class="private-card" aria-labelledby="privateMoodTitle"><h2 id="privateMoodTitle">Ako sa dnes máš?</h2><p>Stačí ťuknúť – uloží sa hneď.</p>
          <div class="private-moods" role="group" aria-label="Nálada">${moods.map(([value, emoji, label]) => `<button type="button" data-private-mood="${value}" aria-label="${label}" aria-pressed="${todayMood === value}"><span aria-hidden="true">${emoji}</span><small>${label}</small></button>`).join("")}</div>
        </section>
        <section class="private-card private-prompt-card" aria-labelledby="privatePromptTitle"><small>Otázka na dnes</small><h2 id="privatePromptTitle">${escapeHtml(todayPrompt())}</h2>
          <div class="private-prompt-actions"><button class="private-primary" type="button" data-private-answer>Odpovedať</button><button type="button" data-private-next-prompt>Iná otázka</button></div>
          <button class="private-letter-button" type="button" data-private-letter>✉ Napísať list pre ${escapeHtml(babyNameAcc())}</button>
        </section>
        <section class="private-card" aria-labelledby="privateEditorTitle"><h2 id="privateEditorTitle">${editorTitle}</h2>
          <form data-private-entry-form><fieldset><legend>Typ zápisu – nepovinné</legend><div class="private-types">${types.map(type => `<button type="button" data-private-type="${type}" aria-pressed="${selectedType === type}">${escapeHtml(typeLabel(type))}</button>`).join("")}</div></fieldset>
            <label for="privateEntryText">Text zápisu</label><textarea id="privateEntryText" rows="6" required placeholder="${selectedType === LETTER ? "Ahoj " + name + ", …" : "Stačí jedna veta."}"></textarea>
            <p class="private-message" data-private-message role="status" aria-live="polite"></p>
            <div class="private-form-actions"><button class="private-primary" type="submit">${editingId ? "Uložiť úpravy" : "Uložiť zápis"}</button>${editingId || answeringPrompt ? `<button type="button" data-private-cancel-edit>Zrušiť</button>` : ""}</div>
          </form>
        </section>
        <section class="private-card private-list-card" aria-labelledby="privateListTitle"><h2 id="privateListTitle">Moje zápisy</h2>
          <div class="private-filter" role="group" aria-label="Filter zápisov"><button type="button" data-private-filter="all" aria-pressed="${listFilter === "all"}">Všetko</button><button type="button" data-private-filter="letters" aria-pressed="${listFilter === "letters"}">Listy pre ${escapeHtml(babyNameAcc())}${letterCount ? " · " + letterCount : ""}</button></div>
          <div class="private-list" data-private-list></div></section>
        <p class="private-limit-note">PIN chráni šifrované zápisy, ktoré sú uložené len v tomto telefóne. Ak PIN zabudneš, zápisy sa nedajú otvoriť.</p>
      </main>
    </div>`;
    renderEntries();
    resetInactivityTimer();
    if (editingId || answeringPrompt || selectedType === LETTER) focusSoon("#privateEntryText");
  }

  function clearEditor() {
    selectedMood = "";
    selectedType = "";
    editingId = "";
    openedId = "";
    answeringPrompt = "";
  }

  function lock() {
    operationGeneration += 1;
    window.clearTimeout(inactivityTimer);
    inactivityTimer = 0;
    privateData = null;
    encryptionKey = null;
    clearEditor();
    if (privateStore.read()) renderLocked(); else renderSetup();
  }

  function resetInactivityTimer() {
    if (!privateData) return;
    window.clearTimeout(inactivityTimer);
    inactivityTimer = window.setTimeout(() => {
      lock();
      setMessage("Denník bol uzamknutý po neaktivite.");
    }, INACTIVITY_MS);
  }

  function onEnter() {
    if (!isPostpartum()) {
      lock();
      if (typeof switchView === "function") switchView("home");
      return;
    }
    if (privateData) {
      renderUnlocked();
    } else if (privateStore.read()) {
      renderLocked();
    } else {
      renderSetup();
    }
  }

  function updateUnlockDelay() {
    const button = root.querySelector("[data-private-unlock] button[type='submit']");
    const input = root.querySelector("#privatePinUnlock");
    if (!button || !input) return;
    const auth = readAuthState();
    const remaining = Math.ceil((auth.blockedUntil - Date.now()) / 1000);
    const blocked = remaining > 0;
    button.disabled = blocked;
    input.disabled = blocked;
    if (blocked) {
      setMessage(`Skús to znova o ${remaining} s.`, "error");
      window.setTimeout(updateUnlockDelay, 250);
    }
  }

  function recordFailedAttempt() {
    const auth = readAuthState();
    const failures = auth.failures + 1;
    const delays = [0, 1000, 2000, 5000, 10000, 30000];
    const delay = delays[Math.min(failures, delays.length - 1)];
    writeAuthState({ failures, blockedUntil: Date.now() + delay });
  }

  async function handleSetup(form) {
    const pin = form.elements.privatePinNew.value;
    const confirmation = form.elements.privatePinConfirm.value;
    if (!/^\d{4}$/.test(pin)) return setMessage("PIN musí mať presne štyri číslice.", "error");
    if (pin !== confirmation) return setMessage("PIN sa nezhoduje. Skús ho zadať znova.", "error");
    const generation = ++operationGeneration;
    const submit = form.querySelector("button[type='submit']");
    submit.disabled = true;
    setMessage("Pripravujem šifrovaný priestor…");
    try {
      const salt = randomBytes(16);
      const key = await deriveKey(pin, salt, PBKDF2_ITERATIONS);
      const payload = { version: SCHEMA_VERSION, entries: [] };
      const record = await encryptPayload(payload, key, salt);
      if (generation !== operationGeneration || !isActive()) return;
      privateStore.write(record);
      encryptionKey = key;
      privateData = payload;
      clearAuthState();
      renderUnlocked();
    } catch (_) {
      submit.disabled = false;
      setMessage("Priestor sa nepodarilo vytvoriť. Skús to znova.", "error");
    }
  }

  async function handleUnlock(form) {
    const pin = form.elements.privatePinUnlock.value;
    if (!/^\d{4}$/.test(pin)) return setMessage("Zadaj presne štyri číslice.", "error");
    const auth = readAuthState();
    if (auth.blockedUntil > Date.now()) return updateUnlockDelay();
    const generation = ++operationGeneration;
    const submit = form.querySelector("button[type='submit']");
    submit.disabled = true;
    setMessage("Overujem PIN…");
    try {
      const result = await decryptRecord(privateStore.read(), pin);
      if (generation !== operationGeneration || !isActive()) return;
      encryptionKey = result.key;
      privateData = result.payload;
      clearAuthState();
      renderUnlocked();
    } catch (_) {
      if (generation !== operationGeneration || !isActive()) return;
      recordFailedAttempt();
      form.elements.privatePinUnlock.value = "";
      submit.disabled = false;
      setMessage("PIN nie je správny.", "error");
      updateUnlockDelay();
    }
  }

  async function handleEntrySave(form) {
    const text = form.querySelector("#privateEntryText").value.trim();
    if (!text) return setMessage("Napíš text zápisu.", "error");
    const now = new Date().toISOString();
    if (editingId) {
      const entry = privateData.entries.find(item => item.id === editingId);
      if (!entry) return;
      entry.text = text;
      entry.mood = selectedMood || null;
      entry.type = selectedType || null;
      entry.updatedAt = now;
    } else {
      privateData.entries.push({
        id: createId(), createdAt: now, updatedAt: now,
        mood: selectedMood || null, type: selectedType || null, text, prompt: answeringPrompt || null
      });
    }
    try {
      await persistPrivateData();
      // Časová os spomienok: uloží sa len dátum prvého listu bábätku, nikdy jeho obsah.
      if (selectedType === LETTER && typeof state !== "undefined") {
        state.v5 ||= {};
        (state.v5.momentMarks ||= {}).firstLetter ||= now;
      }
      markDiaryToday();
      clearEditor();
      renderUnlocked();
      setMessage("Súkromný zápis je uložený.");
    } catch (_) {
      setMessage("Zápis sa nepodarilo bezpečne uložiť. Skús to znova.", "error");
    }
  }

  root.addEventListener("input", event => {
    if (event.target.matches(".private-pin")) event.target.value = event.target.value.replace(/\D/g, "").slice(0, 4);
    if (privateData) resetInactivityTimer();
  });

  root.addEventListener("submit", event => {
    event.preventDefault();
    if (event.target.matches("[data-private-setup]")) handleSetup(event.target);
    if (event.target.matches("[data-private-unlock]")) handleUnlock(event.target);
    if (event.target.matches("[data-private-entry-form]")) handleEntrySave(event.target);
  });

  root.addEventListener("click", async event => {
    if (privateData) resetInactivityTimer();
    const mood = event.target.closest("[data-private-mood]");
    if (mood && privateData) {
      // Nálada jedným ťuknutím = zápis hneď (jeden za deň, ďalšie ťuknutie ho len zmení).
      const now = new Date().toISOString();
      const existing = privateData.entries.find(entry => entry.type === MOOD_ONLY && localDayKey(entry.createdAt) === localDayKey());
      if (existing) { existing.mood = mood.dataset.privateMood; existing.updatedAt = now; }
      else privateData.entries.push({ id: createId(), createdAt: now, updatedAt: now, mood: mood.dataset.privateMood, type: MOOD_ONLY, text: "" });
      selectedMood = mood.dataset.privateMood;
      try {
        await persistPrivateData();
        markDiaryToday();
        renderUnlocked();
        setMessage("Nálada je uložená. Ak chceš, pridaj k nej jednu vetu.");
      } catch (_) {
        setMessage("Náladu sa nepodarilo uložiť. Skús to znova.", "error");
      }
      return;
    }
    if (event.target.closest("[data-private-answer]")) {
      answeringPrompt = todayPrompt();
      editingId = "";
      renderUnlocked();
      return;
    }
    if (event.target.closest("[data-private-next-prompt]")) {
      promptShift += 1;
      if (answeringPrompt) answeringPrompt = todayPrompt();
      renderUnlocked();
      return;
    }
    if (event.target.closest("[data-private-letter]")) {
      selectedType = LETTER;
      answeringPrompt = "";
      editingId = "";
      renderUnlocked();
      return;
    }
    const filter = event.target.closest("[data-private-filter]");
    if (filter) {
      listFilter = filter.dataset.privateFilter;
      openedId = "";
      root.querySelectorAll("[data-private-filter]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.privateFilter === listFilter)));
      renderEntries();
      return;
    }
    const type = event.target.closest("[data-private-type]");
    if (type) {
      selectedType = selectedType === type.dataset.privateType ? "" : type.dataset.privateType;
      root.querySelectorAll("[data-private-type]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.privateType === selectedType)));
      return;
    }
    const open = event.target.closest("[data-private-open]");
    if (open) {
      openedId = openedId === open.dataset.privateOpen ? "" : open.dataset.privateOpen;
      renderEntries();
      return;
    }
    const edit = event.target.closest("[data-private-edit]");
    if (edit && privateData) {
      const entry = privateData.entries.find(item => item.id === edit.dataset.privateEdit);
      if (!entry) return;
      editingId = entry.id;
      selectedMood = entry.mood || "";
      selectedType = entry.type || "";
      renderUnlocked();
      root.querySelector("#privateEntryText").value = entry.text;
      root.querySelector("#privateEntryText").focus();
      return;
    }
    if (event.target.closest("[data-private-cancel-edit]")) {
      clearEditor();
      renderUnlocked();
      return;
    }
    const remove = event.target.closest("[data-private-delete]");
    if (remove && privateData) {
      // Master 4.1 (Samo): vlastné potvrdzovacie okno namiesto systémového confirm()
      const confirmed = await askConfirm({ title: "Vymazať zápis?", text: "Naozaj chceš tento súkromný zápis natrvalo vymazať?", ok: "Vymazať", danger: true });
      if (!confirmed || !privateData) return;
      privateData.entries = privateData.entries.filter(item => item.id !== remove.dataset.privateDelete);
      try {
        await persistPrivateData();
        openedId = "";
        renderUnlocked();
        setMessage("Súkromný zápis bol vymazaný.");
      } catch (_) {
        setMessage("Zápis sa nepodarilo vymazať. Skús to znova.", "error");
      }
      return;
    }
    if (event.target.closest("[data-private-lock]")) {
      lock();
      return;
    }
    if (event.target.closest("[data-private-forgot]")) {
      // Master 4.1 (Samo): vlastné potvrdzovacie okno namiesto systémového confirm()
      const confirmed = await askConfirm({ title: "Nastaviť nový PIN?", text: "Nový PIN natrvalo vymaže zápisy v súkromnom denníku. Ostatné údaje ostanú.", ok: "Pokračovať", danger: true });
      if (!confirmed) return;
      privateStore.clear();
      clearAuthState();
      lock();
      setMessage("Súkromný denník bol vymazaný. Môžeš nastaviť nový PIN.");
    }
  });

  ["pointerdown", "keydown", "touchstart"].forEach(type => document.addEventListener(type, () => {
    if (privateData) resetInactivityTimer();
  }, { passive: true }));

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && privateData) lock();
  });
  window.addEventListener("pagehide", () => {
    if (privateData) lock();
  });
  document.getElementById("saveProfile")?.addEventListener("click", () => window.setTimeout(() => {
    if (!isPostpartum() && (isActive() || privateData)) {
      lock();
      if (typeof switchView === "function") switchView("home");
    }
  }, 0));

  let wasActive = isActive();
  new MutationObserver(() => {
    const active = isActive();
    if (active && !wasActive) onEnter();
    if (!active && wasActive && privateData) lock();
    wasActive = active;
  }).observe(view, { attributes: true, attributeFilter: ["class"] });

  if (wasActive) onEnter();

  window.GugubooPrivateSpaceTest = Object.freeze({
    storageKey: STORAGE_KEY,
    inactivityMs: INACTIVITY_MS,
    lock,
    isUnlocked: () => Boolean(privateData && encryptionKey)
  });
})();
