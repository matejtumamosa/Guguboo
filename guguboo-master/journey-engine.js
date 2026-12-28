/*
 * GUGUBOO V2 – Journey Engine (mozog produktu).
 *
 * Z profilu (termín / dátum narodenia / krajina) a z toho, čo už je hotové, vypočíta:
 *   - kde na ceste používateľka je (fáza, týždeň tehotenstva, vek dieťaťa),
 *   - čo je relevantné TERAZ (NOW), čo sa blíži (SOON) a čo počká (LATER),
 *   - jeden najlepší ďalší krok a kontext pre GuguChat.
 *
 * Položky cesty sú dáta (JOURNEY_ITEMS), nie logika v UI. Engine je deterministický:
 * rovnaký stav + rovnaký dátum = rovnaký výstup (dá sa testovať s pevným dátumom cez `now`).
 * Obsah zatiaľ neobsahuje žiadne legislatívne sumy ani zdravotné tvrdenia – tie prídu
 * z overenej znalostnej vrstvy (zdroj + dátum overenia).
 */
(function initGugubooJourney() {
  "use strict";

  const DAY = 86400000;
  const LIMITS = { now: 3, soon: 2 };

  // anchor "week" = týždeň tehotenstva, anchor "age" = vek dieťaťa v dňoch.
  const JOURNEY_ITEMS = [
    // ——— Tehotenstvo ———
    {
      id: "preg.contacts", stage: "pregnancy", type: "task", priority: 70,
      window: { anchor: "week", from: 1, to: 42 },
      title: "Ulož kontakt na gynekológa",
      why: "Keď ho budeš potrebovať, nemusíš nič hľadať.", // Master 4.0 (Audit T89)
      doneHint: "Ráta sa kontakt s typom Gynekológ alebo Pôrodnica.", // Master 4.9.2 (QA N2): GuguChat pri „kontakt mám uložený“
      // QA N2: splnené až kontaktom na gynekológa alebo pôrodnicu (nie hocijakým kontaktom)
      feature: "contacts", done: s => (s.contacts || []).some(contact => /gynek|pôrod|porod/i.test(String(contact.type || "") + " " + String(contact.name || "")))
    },
    {
      id: "preg.voice", stage: "pregnancy", type: "moment", priority: 45,
      window: { anchor: "week", from: 18, to: 42 },
      title: "Nahraj bábätku svoj hlas",
      why: "Po narodení ti ho Guguboo pripraví pri zaspávaní. Stačí minúta.",
      feature: "voice", done: s => (s.lullabies || []).length > 0
    },
    {
      id: "preg.hospital", stage: "pregnancy", type: "task", priority: 80,
      window: { anchor: "week", from: 20, to: 36 }, soonLeadDays: 21,
      title: "Vyber si pôrodnicu",
      why: "Aby bolo jasné, kam ísť a čo čakať.", // Master 4.2.6: bez rodu
      icon: "hospital", // Master 4.2.10 (QA 4.2.8 N5): ikona Pôrodnice (ako oblasť Plánu a dlaždica Prípravy), nie zoznam úloh
      feature: "beforeBirth", prep: "hospital", checkAny: ["prep-hospital-admission"], done: s => !!s.prenatal?.hospital
    },
    {
      id: "preg.pediatrician", stage: "pregnancy", type: "task", priority: 75,
      window: { anchor: "week", from: 28, to: 40 }, soonLeadDays: 14,
      title: "Vyber pediatra ešte pred pôrodom",
      why: "Vybraný vopred, nech prvá poradňa nie je zhon.",
      feature: "beforeBirth", prep: "doctor", checkAny: ["prep-doctor-pediatrician", "v5-health-pediatrician"]
    },
    {
      id: "preg.sleep-place", stage: "pregnancy", type: "task", priority: 65,
      window: { anchor: "week", from: 28, to: 38 }, soonLeadDays: 14,
      title: "Priprav miesto na spanie bábätka",
      why: "Doma pripravené, kým ešte máš na to silu.",
      feature: "beforeBirth", prep: "equipment", checkAny: ["equip-sleep-bed", "v5-home-sleep"]
    },
    {
      id: "preg.supplies", stage: "pregnancy", type: "task", priority: 55,
      window: { anchor: "week", from: 32, to: 39 }, soonLeadDays: 14,
      title: "Priprav prvé zásoby",
      why: "Nech večer nikto nehľadá plienky ani vodu.",
      feature: "beforeBirth", prep: "supplies", checkAny: ["prep-supplies-diapers"]
    },
    {
      id: "preg.bag", stage: "pregnancy", type: "task", priority: 90,
      window: { anchor: "week", from: 34, to: 42 }, soonLeadDays: 14,
      title: "Zbaľ tašku do pôrodnice",
      why: "Zbalená vopred = pokoj v deň, keď to príde.",
      icon: "bag", // Master 4.2.6 (Samo 29. 11.): ikona tašky
      feature: "beforeBirth", prep: "bag", checkAny: ["prep-bag-leave-seat"], checkAll: ["v5-bag-mother", "v5-bag-baby", "v5-bag-hygiene", "v5-bag-home"]
    },
    {
      id: "preg.home-plan", stage: "pregnancy", type: "task", priority: 60,
      // Master 4.11 (Samo 28. 12., variant A): od 32. týždňa (predtým od 35.) – pomoc treba dohodnúť s ľuďmi skôr; priorita 60 > zásoby 55.
      // Otvorí Príprava na pôrod → Doma (karta Prvé dni doma + „Kto s čím pomôže“). Splnené už prvou dohodnutou vecou (kontrola 4.11 S3,
      // rozhodol Product Lead): kto nepotrebuje všetkých 5, nemá mať úlohu na domove každý deň; zoznam ostáva v Príprave a úloha Plánu
      // v5-prenatal-help sa odfajkne až celou skupinou.
      window: { anchor: "week", from: 32, to: 42 }, soonLeadDays: 10,
      title: "Priprav sa na prvé dni doma",
      why: "Kto pomôže s domácnosťou, nákupom a návštevami.",
      feature: "beforeBirth", prep: "home", checkAny: ["prep-home-family", "v5-prenatal-help", "home-help-ride", "home-help-shopping", "home-help-cooking", "home-help-household", "home-help-visits"]
    },
    {
      id: "preg.birth-ready", stage: "pregnancy", type: "transition", priority: 50,
      window: { anchor: "week", from: 37, to: 42 },
      title: "Bábätko je na svete?",
      why: "Stačí dátum narodenia.",
      action: "birth"
    },

    // ——— Po pôrode a bábätko ———
    {
      id: "baby.birth-card", stage: ["postpartum", "baby"], type: "moment", priority: 85,
      window: { anchor: "age", from: 0, to: 60 },
      title: "Vytvor kartičku narodenia",
      why: "Meno, dátum a čas narodenia na jednej krásnej kartičke.",
      feature: "cards", done: s => !!s.birthCard?.complete
    },
    {
      id: "baby.first-days", stage: "postpartum", type: "tool", priority: 80,
      window: { anchor: "age", from: 0, to: 14 },
      title: "Zapisuj kŕmenie a plienky",
      why: "Pri prvej kontrole u pediatra budeš mať všetko po ruke.",
      action: "quickRecord", done: s => (s.events || []).length >= 3
    },
    {
      id: "baby.pediatrician-visit", stage: "postpartum", type: "task", priority: 88,
      window: { anchor: "age", from: 0, to: 10 },
      title: "Ozvi sa pediatrovi po návrate domov",
      why: "Dohodnete prvú kontrolu. Kontakt si môžeš uložiť do Guguboo.", // Master 4.2.2a (QA N7): bez rozkazu
      feature: "contacts"
    },
    {
      id: "baby.activities", stage: ["postpartum", "baby"], type: "tool", priority: 40,
      window: { anchor: "age", from: 14, to: 730 },
      title: "Nápad na spoločnú chvíľu",
      why: "Nápad na pár minút, ktorý sedí na vek bábätka.",
      feature: "activities", repeatable: true
    },
    {
      id: "baby.teeth", stage: "baby", type: "tool", priority: 35,
      window: { anchor: "age", from: 120, to: 1095 }, soonLeadDays: 14,
      title: "Zúbky: čo čakať",
      why: "Mapa mliečnych zúbkov a starostlivosť podľa veku.",
      feature: "teeth"
    },
    {
      id: "baby.100days", stage: ["postpartum", "baby"], type: "moment", priority: 95,
      window: { anchor: "age", from: 99, to: 106 }, soonLeadDays: 7,
      title: "Dnes ste spolu 100 dní ❤️",
      soonTitle: "O pár dní ste spolu 100 dní",
      why: "Guguboo ti pripraví kartičku k tomuto dňu.",
      feature: "memories"
    }
  ];

  const toDate = value => {
    if (!value) return null;
    const date = new Date(String(value).length <= 10 ? value + "T12:00:00" : value);
    return Number.isFinite(date.getTime()) ? date : null;
  };
  const daysBetween = (from, to) => Math.floor((to.getTime() - from.getTime()) / DAY);
  // Master 1.9.2 (QA S2): JEDEN výpočet pre celú appku – kalendárne dni medzi dneškom a termínom (bez hodín a letného času).
  // Používa ho Plán, Domov, Tvoj týždeň, knižky, GuguChat aj úvod (app.html → pregnancyWeek / calcDueDays).
  function calendarDueDays(dueValue, now = new Date()) {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(dueValue || ""));
    if (!m) return null;
    return Math.round((Date.UTC(+m[1], +m[2] - 1, +m[3]) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / DAY);
  }
  function weekFromDueDays(dueDays) {
    // Master 4.3.1 (Samo 30. 11.): týždeň = dovŕšené týždne ako v tehotenskej knižke a v NHS („39+0 až 39+6“ = 39. týždeň); predtým
    // 40 − floor(dni / 7) menilo týždeň o deň neskôr (39+0 = 39., ale 39+1 už 40.).
    return dueDays === null || !Number.isFinite(dueDays) ? null : Math.min(42, Math.max(1, 40 - Math.ceil(dueDays / 7)));
  }
  const asArray = value => Array.isArray(value) ? value : [value];

  function journeyState(s) {
    s.v2 ||= {};
    s.v2.journey ||= { done: {}, snoozed: {}, dismissed: {} };
    return s.v2.journey;
  }

  function context(s, now = new Date()) {
    const profile = s.profile || {};
    const due = toDate(profile.due);
    const birth = toDate(profile.birth);
    const born = profile.status === "born" && birth;
    const ctx = {
      now, country: profile.country || "SK", name: profile.name || "", userName: s.user?.name || "",
      life_stage: "setup", due_date: profile.due || "", birth_date: profile.birth || "",
      pregnancy_week: null, due_days: null, baby_age_days: null
    };
    if (born) {
      // Master 4.3.1 (Samo 30. 11.): vek v kalendárnych dňoch – deň pribudne o polnoci (predtým od narodenia o 12:00, takže až na poludnie);
      // rovnako ako babyAge() vo v5-mobile.js. Pri zlom dátume ostáva pôvodný výpočet.
      const cal = calendarDueDays(profile.birth, now);
      const age = cal === null ? daysBetween(birth, now) : -cal;
      ctx.baby_age_days = age;
      ctx.life_stage = age <= 42 ? "postpartum" : age <= 365 ? "baby" : "parenthood";
    } else if (due) {
      const dueDays = calendarDueDays(profile.due, now);
      ctx.due_days = dueDays;
      ctx.pregnancy_week = weekFromDueDays(dueDays);
      ctx.life_stage = "pregnancy";
    }
    return ctx;
  }

  function isDone(item, s) {
    const j = journeyState(s);
    if (j.done[item.id]) return true;
    // Príprava má vo V1 dva zoznamy (podrobný „beforeBirth“ a v5 checklisty) – rátame oba.
    if (item.checkAny?.some(key => s.checks?.[key])) return true;
    if (item.checkAll?.length && item.checkAll.every(key => s.checks?.[key])) return true;
    if (typeof item.done === "function") {
      try { return !!item.done(s); } catch (_) { return false; }
    }
    return false;
  }

  // Vráti { horizon, startsInDays, endsInDays } alebo null, ak položka nepatrí do fázy.
  function placement(item, ctx) {
    if (!asArray(item.stage).includes(ctx.life_stage)) return null;
    const lead = item.soonLeadDays ?? 14;
    let position; // dni od začiatku okna (záporné = okno ešte nezačalo)
    let length;
    if (item.window.anchor === "week") {
      if (ctx.pregnancy_week === null) return null;
      const dayOfPregnancy = (40 * 7) - ctx.due_days;
      position = dayOfPregnancy - (item.window.from - 1) * 7;
      length = (item.window.to - item.window.from + 1) * 7;
    } else if (item.window.anchor === "due") {
      // Dni voči termínu pôrodu (záporné = pred termínom) – používa Life Admin z overených zdrojov.
      if (ctx.due_days === null) return null;
      const daysFromDue = -ctx.due_days;
      position = daysFromDue - item.window.from;
      length = item.window.to - item.window.from + 1;
    } else {
      if (ctx.baby_age_days === null) return null;
      position = ctx.baby_age_days - item.window.from;
      length = item.window.to - item.window.from + 1;
    }
    const endsInDays = length - position;
    if (position >= 0 && endsInDays > 0) return { horizon: "now", startsInDays: 0, endsInDays, sinceDays: position }; // sinceDays: Master 4.10.1
    if (position < 0 && -position <= lead) return { horizon: "soon", startsInDays: -position, endsInDays };
    if (position < 0) return { horizon: "later", startsInDays: -position, endsInDays };
    return null; // okno už skončilo
  }

  function compute(s, now = new Date()) {
    const ctx = context(s, now);
    const j = journeyState(s);
    const today = now.getTime();
    const buckets = { now: [], soon: [], later: [], done: [] };
    let transition = null;
    JOURNEY_ITEMS.forEach(item => {
      const place = placement(item, ctx);
      if (!place) return;
      // Prechod (napr. „Bábätko je na svete“) nie je úloha – nezaberá miesto v limite TERAZ.
      if (item.type === "transition") { if (place.horizon === "now") transition = { ...item, ...place }; return; }
      if (j.dismissed[item.id]) return;
      const entry = { ...item, ...place, done: isDone(item, s) };
      if (entry.done && !item.repeatable) { buckets.done.push(entry); return; }
      const snoozedUntil = j.snoozed[item.id] ? new Date(j.snoozed[item.id]).getTime() : 0;
      if (snoozedUntil > today && place.horizon === "now") { buckets.later.push({ ...entry, horizon: "later", snoozed: true }); return; }
      if (place.horizon === "soon" && item.soonTitle) entry.title = item.soonTitle;
      buckets[place.horizon].push(entry);
    });
    // Poradie: priorita, potom čo skôr končí (naliehavosť).
    const rank = (a, b) => (b.priority - a.priority) || (a.endsInDays - b.endsInDays);
    buckets.now.sort(rank);
    buckets.soon.sort((a, b) => a.startsInDays - b.startsInDays || rank(a, b));
    buckets.later.sort((a, b) => a.startsInDays - b.startsInDays);
    const nowItems = buckets.now.slice(0, LIMITS.now);
    const overflow = buckets.now.slice(LIMITS.now).map(item => ({ ...item, horizon: "later", overflow: true }));
    return {
      context: ctx,
      what_is_relevant_now: nowItems,
      what_is_coming: buckets.soon.slice(0, LIMITS.soon),
      later: [...overflow, ...buckets.later],
      done: buckets.done,
      next_best_action: nowItems.find(item => item.type === "task") || nowItems[0] || null,
      emotional_moment: nowItems.find(item => item.type === "moment") || null,
      transition,
      counts: { now: buckets.now.length, soon: buckets.soon.length, later: buckets.later.length + overflow.length, done: buckets.done.length }
    };
  }

  // ——— Master 4.10 (Samo 21. 12.): riadok „Dnes stačí jedno“ – jedna vec na deň; viac len keď sa blížia termíny (najviac 3);
  // pri neskorom príchode (alebo prvom otvorení tejto verzie) s viacerými úlohami naraz najprv „Označ, čo už máš vybavené“.
  // Len pre riadok na domove (a neskôr pripomienky) – compute(), next_best_action, Plán ani GuguChat sa nemenia.
  const PER_DAY_MAX = 3;
  const CATCHUP_SINCE = 14; // Master 4.10.1: „Označ…“ len pri úlohách, ktorých obdobie začalo aspoň 14 dní pred príchodom
  const localDay = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  // opts.ready === false: obsah (úlohy z Úradov) sa ešte načítava – „Označ, čo už máš vybavené“ sa ešte natrvalo nerozhoduje (QA 4.10 S1).
  function homeToday(s, now = new Date(), opts = {}) {
    const plan = compute(s, now);
    const ctx = plan.context;
    const j = journeyState(s);
    const today = localDay(now);
    let changed = false;
    // Kedy sa úloha stala hotovou: označená (Vybavené) má čas v journey.done; hotová z údajov (kontakt, zoznam…) čas nemá – zapíše sa
    // deň, keď ju appka prvýkrát uvidí hotovú (journey.seen). Pri prvom spustení 4.10 sa len zapamätá, čo už hotové je (nie „dnes“).
    const first = !j.seen;
    if (first) { j.seen = {}; changed = true; }
    plan.done.forEach(e => { if (!(e.id in j.seen)) { j.seen[e.id] = first ? "" : today; changed = true; } });
    [...plan.what_is_relevant_now, ...plan.what_is_coming, ...plan.later].forEach(e => { if (!e.done && e.id in j.seen) { delete j.seen[e.id]; changed = true; } });
    const doneDay = e => j.done[e.id] ? localDay(new Date(j.done[e.id])) : j.seen[e.id];
    const pending = [...plan.what_is_relevant_now, ...plan.later.filter(e => e.overflow)].filter(e => e.type === "task" && !e.done);
    // Tempo: k-ty najbližší termín potrebuje k vecí za toľko dní (pred pôrodom najneskôr do 37. týždňa) → koľko vecí za deň (1–3).
    const cap = ctx.life_stage === "pregnancy" && ctx.due_days !== null ? Math.max(0, ctx.due_days - 21) : Infinity;
    const deadlines = pending.map(e => Math.max(1, Math.min(e.endsInDays, cap))).sort((a, b) => a - b);
    const pace = deadlines.reduce((max, d, i) => Math.max(max, (i + 1) / d), 0);
    const perDay = Math.min(PER_DAY_MAX, Math.max(1, Math.ceil(pace)));
    // Master 4.10.1 (rozhodli agenti 21. 12., Samo to nechal na nich): „Označ, čo už máš vybavené“ len keď čakajú aspoň 2 úlohy, ktoré mohla
    // už stihnúť (obdobie úlohy začalo aspoň 14 dní pred príchodom) – nie 13. t. ani prvé dni po pôrode, keď sa všetko práve otvorilo.
    const stale = pending.filter(e => (e.sinceDays || 0) >= CATCHUP_SINCE);
    let catchup = j.catchup;
    if (catchup === undefined) { catchup = stale.length >= 2 ? "open" : "no"; if (opts.ready !== false) { j.catchup = catchup; changed = true; } }
    else if (catchup === "open" && stale.length < 2) { catchup = j.catchup = today; changed = true; } // označila inou cestou (Plán, GuguChat)
    const base = { plan, changed, perDay, pending: pending.length, stale: stale.length };
    if (catchup === "open") return { ...base, state: "catchup" };
    // Rátajú sa len úlohy tohto obdobia hotové dnes – nie nástroje, momenty ani úlohy z obdobia pred pôrodom (QA 4.10 V1).
    // V deň „Označ, čo už máš vybavené“ sa limit nepočíta (označené veci boli hotové skôr).
    const doneCount = catchup === today ? 0 : plan.done.filter(e => e.type === "task" && doneDay(e) === today).length;
    const open = plan.what_is_relevant_now.filter(e => !e.done && !/na svete/i.test(e.title || ""));
    if (doneCount >= perDay) return { ...base, state: "doneToday", doneCount, more: open.length > 0 };
    if (open.length) return { ...base, state: "task", doneCount, item: open[0] };
    return { ...base, state: "nothing", doneCount };
  }
  function catchupDone(s, now = new Date()) { journeyState(s).catchup = localDay(now); }

  // Ďalšie moduly (napr. Life Admin z overenej znalostnej vrstvy) pridávajú položky ako dáta.
  function registerItems(items) {
    (items || []).forEach(entry => {
      const index = JOURNEY_ITEMS.findIndex(existing => existing.id === entry.id);
      if (index >= 0) JOURNEY_ITEMS[index] = entry; else JOURNEY_ITEMS.push(entry);
    });
  }

  function markDone(s, id) { journeyState(s).done[id] = new Date().toISOString(); }
  function undo(s, id) { const j = journeyState(s); delete j.done[id]; delete j.snoozed[id]; delete j.dismissed[id]; }
  function snooze(s, id, days = 7) { journeyState(s).snoozed[id] = new Date(Date.now() + days * DAY).toISOString(); }
  function item(id) { return JOURNEY_ITEMS.find(entry => entry.id === id) || null; }

  function stageLabel(ctx) {
    if (ctx.life_stage === "pregnancy") return ctx.pregnancy_week + ". týždeň tehotenstva";
    if (ctx.life_stage === "postpartum") return "Prvé týždne s bábätkom";
    if (ctx.life_stage === "baby") return "Prvý rok s bábätkom";
    if (ctx.life_stage === "parenthood") return "Rastieme spolu";
    return "Nastavme tvoju cestu";
  }

  window.GugubooJourney = { items: JOURNEY_ITEMS, dueDays: calendarDueDays, pregnancyWeek: (value, now) => weekFromDueDays(calendarDueDays(value, now)), context, compute, homeToday, catchupDone, markDone, undo, snooze, item, stageLabel, registerItems, LIMITS };
})();
