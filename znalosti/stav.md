# Aktuálny stav – kde sme skončili

Krátky prehľad pre ďalší chat. **Na konci každej práce ho aktualizuj** (verzia, čo je hotové, čo ďalej).

_Naposledy aktualizované: 28. 12. 2026 (Claude – kontrola webu podľa 18 bodov, Master 4.10.2, Prvé dni doma)_

## Otvorené úlohy

### Teraz
- **Na Samov súhlas čakajú PR do `main`:** #46 (Master 4.10.2 – ukážka na webe nič neukladá ani neodosiela), #47 (údaje o prevádzkovateľovi,
  Ochrana súkromia v3, drobnosti z kontroly webu).
- **Samo rozhodne (Master 4.11):** dlaždica „Podpora pre mamu“ v Príprave sa s „Kto s čím pomôže“ čiastočne prekrýva (nechať / zlúčiť);
  pri pediatrovi v Úradoch „Ideálne / Odporúčané do troch dní“ vs. zdroj „by sa malo“ (`content/life-admin-sk.js`).

### Pred spustením testovania (nie teraz – Samo 28. 12.: nepreskakovať etapy)
- **Pozývacie kódy bez Brevo** (Samo 28. 12.: „na naše testovanie Brevo určite netreba“): kódy pošleme ručne. Pred spustením upraviť
  Ochranu súkromia (časť 1 opisuje automatický e-mail cez Brevo) a rozhodnúť, čo s funkciami v `netlify/functions/` (bez nastavení Brevo
  e-maily neodošlú). Formulár „Zapojiť sa do testovania“ je na guguboo.com už viditeľný – prihláška sa uloží v Netlify Forms.
- **Telefón na webe:** zákon č. 22/2004 Z. z. (§ 4 ods. 1 písm. c) chce e-mail aj telefón prevádzkovateľa; firma telefón zatiaľ nemá.
  Vymyslené číslo nie (nepravdivý povinný údaj, môže patriť cudziemu človeku). Samo vyberie: nechať zatiaľ prázdny (riziko malé, kým testujú
  len pozvané mamy) · dočasne číslo jedného zo zakladateľov · lacná SIM alebo VoIP číslo, rádovo pár eur mesačne (cena neoverená).
  Potom doplniť do `guguboo-master/sukromie.html` → Kto sme.
- **Google Workspace (Matej):** overiť v Admin konzole prijaté podmienky spracúvania údajov (Cloud Data Processing Addendum).
- **Ochrana súkromia v3** – návrh, pred spustením ju pozrie právnik.

## Verzia

- **Master 4.11 – Prvé dni doma** (28. 12., variant A): Príprava → Doma s kartou Prvé dni doma a „Kto s čím pomôže“ (5 vecí bez mien),
  úloha od 32. t., pomoc už nie je v Dokladoch. Kto mal odfajknuté „Dohodnúť pomoc“, má v Pláne ✓ a v Príprave „0 z 5“. Podrobnosti v `rozhodnutia.md`.

- **Web guguboo.com – texty podľa Mateja a kontroly očami nováčika** (23. 12., PR #42 a #43 zlúčené so Samovým súhlasom, overené naživo):
  pokyn „Telefón nižšie je naozajstná appka – ťukni na čokoľvek“, karta Kŕmenie a spánok, „Appku zatiaľ testujeme s mamami, ktoré sme pozvali“,
  prihláška → kód e-mailom, GuguChat = „Hľadanie v appke… Nie je to umelá inteligencia.“, pätka TUMAMOSA s. r. o., nová snímka domova.
  Súkromie pod „Viac“ jednoduchšie (PR #44). Druhá kontrola očami nováčika (PR #45): Ochrana súkromia s ☰, príklad otázky pre hľadanie,
  prepínač S bábätkom prepne aj ukážku. Všetko naživo 23. 12. `rozhodnutia.md` 23. 12.

- **Master 4.10.1 – kedy „Označ, čo už máš vybavené“** (rozhodli agenti, Samo to nechal na nich): len pri aspoň 2 úlohách, ktorých obdobie
  začalo ≥ 14 dní pred príchodom (nie 13. t. ani 1.–13. deň po pôrode). `rozhodnutia.md` 21. 12. **guguboo.com má 4.10.1** (PR #41 zlúčený
  21. 12. so Samovým súhlasom). Neoverené: ďalší deň na skutočnom telefóne (ráno má prísť nová úloha).

- **Master 4.10 – „Dnes stačí jedno“: jedna vec na deň** (Samo 21. 12.): po splnení „Na dnes hotovo“; viac za deň len pri blízkych termínoch
  (najviac 3); pri neskorom príchode najprv „Označ, čo už máš vybavené“ (Plán). Podrobne `rozhodnutia.md` 21. 12. Doplnkové
  úlohy a pripomienky Samo teraz nechce (žiadne nové funkcie).

- **Master 4.9.2 – opravy zo Samovho testu na iPhone (21. 12.):** úloha „Ulož kontakt na gynekológa“ sa splní (pred pôrodom predvolený typ
  Gynekológ), GuguChat rozumie „Ďalej“ a krátkemu „hotovo / mám to“ (ponúkne Vybavené), pozdrav cez deň „Pekne, že si tu.“. Na náhľade `v2`;
  guguboo.com (živá ukážka na webe) má stále 4.9.1 – do `main` len PR so Samovým súhlasom. **Čaká na Sama:** logika „Dnes stačí jedno“
  po splnení a pripomienky (návrh lokálne v `guguboo-v2/docs/ux-master/NAVRH_DNES_STACI_JEDNO_2026-12-21.md`); výsledok skúšky kalendára
  na iPhone (`guguboo-master/prototyp-kalendar/`, spôsoby A–F) – bez neho nie je kalendár s pripomienkami (rozpracované vo worktree `Guguboo-int410`).

- **Master 4.9.1 – ID webu Umami** (Matej 5. 12.): počty používania sa po súhlase posielajú do Umami Cloud (región EU – Frankfurt).
  Prepínač Počty používania sa v Nastaveniach ukáže. Netlify Forms zapnuté (upozornenia e-mailom). **Ostáva:** Samo – text súhlasu a zásad
  („štatistiky uložené v EÚ“?); schváliť opravy faktov v náhľade webu a Umami v `sukromie.html` (#16, 5. 12.). V zásadách ostáva dátum účinnosti a právnik (#20).
- **Zhodnotenie trhu a zákazníčok (4. 12.):** `znalosti/zhodnotenie-trhu-2026-12-04.md` – verdikt (nika, malý trh), čo brzdí (obchody s appkami,
  appka sa sama neozve, chýba Umami ID, strata údajov, partner), poradie zlepšení, možnosti zarábania (najreálnejšie B2B partneri), čo zistiť v teste.
  Odporúčanie, nie rozhodnutie – čaká na Sama a Mateja (úloha na GitHube).
- **Odporúčanie na ďalší vývoj (4. 12.):** `znalosti/odporucanie-vyvoj-2026-12-04.md` – upozornenia (priorita Sama: kalendár hneď, Web Push so
  serverom „budík“ bez údajov po rozhodnutí Mateja, v obchode bez servera), Najbližšie týždne, ochrana údajov, partner, úvod, GuguChat, Európa,
  čo chýba do spustenia, poradie a zoznam rozhodnutí na stretnutie Sama a Mateja.
- **Master 4.9 – záložky = čo je teraz** (Samo 4. 12., `prototyp-vsetko.html` P1): Bábätko / Mama / Rodina ukazujú 4–6 vecí podľa obdobia + riadok
  „Všetko v … ›“ (skupina navrchu Všetko); Všetko vyzerá ako v 4.8.1 (mriežku, návrhy a pole Samo po ukážke zamietol), výška do 92 %; Čas pre teba
  v Mame jeden riadok s čipmi; kartička Kontrola po pôrode v 28.–55. dni; Rodina pred pôrodom aj s Úradmi a dokladmi; GuguChat podľa novej navigácie
  (tlačidlá Jedlo a pohyb / Kontrola otvoria časť priamo). Testy „Kontrola 4.9“ (V1–V9); náhľad `test.html?nahlad=po&dni=35` = kartička Kontrola.
  **Ostáva:** overiť na skutočnom iPhone horný okraj Všetko (výrez displeja); Kartička narodenia len v Pláne a hľadaní (UX S1, ako pred 4.9).
- **Master 4.8.1:** pohlavie bábätka po pôrode povinné (úvod, „Bábätko je na svete“, Profil bábätka), pred pôrodom „Zatiaľ nevieme“; Jazyk na jednom riadku.
  Testy „Kontrola 4.8.1“.
- **Master 4.8 – výraznejšie karty** (Samo 4. 12., variant B z `guguboo-master/prototyp-karty.html`): stránka o odtieň tmavšia (`#f4eff4`, noc `#0b0e18`),
  karty biele (noc `#20263a`), jeden recept okraja a tieňa. Testy: „Kontrola 4.8“. CACHE `guguboo-m-app-4.8`.
- **Master 4.7.1:** „Nepamätám si PIN“ len text, Profil bábätka v noci tmavý, domov bez obdĺžnika za pozdravom.
- **AI tím (4. 12., v `v2`):** 9 agentov (nový Code Reviewer, analytik zlúčený so stratégom), 8 skills z addyosmani/agent-skills 0.6.19
  (upravené, bez pluginu) + vlastné `guguboo-release`, `guguboo-qa-kolo`, zákazy v `.claude/settings.json` (aj s obalmi), CLAUDE.md načítava
  `pravidla.md` + `tim.md` namiesto celého `rozhodnutia.md`, šetrenie tokenov v `tim.md`. Overené troma skúšobnými úlohami. RTK, Caveman, OmniRoute nie.
  **Ostáva:** Matej – ochrana vetvy `main` (issue #26); Samo – text voľby Pohlavie, potom opravy Jazyk + Pohlavie ako Master 4.8.1 (vetva `faza3-skusky`);
  o týždeň zopakovať meranie (`.claude/tools/meranie-*.ps1`) a tri skúšobné úlohy; šifrovanie PIN-om – najprv ochranná verzia, formát počas testu bez zmeny.
- **Master 4.7 – Nastavenia a profil pod ☰** (Samo 3. 12., prototyp `guguboo-master/prototyp-nastavenia.html`, pozri `rozhodnutia.md`): ☰ na domove
  otvorí rozcestník Profil (Tvoj profil, Profil bábätka) · Nastavenia (Čo sledujem v kruhu, Záloha a appka, Zmeniť PIN, Počty používania, Jazyk) ·
  Informácie (Daj nám vedieť, Časté otázky, Ukázať prehliadku, Ochrana súkromia), Zamknúť appku, Vymazať všetky údaje a pätka s verziou.
  Záloha a appka má už len Pridať na plochu a zálohu; Daj nám vedieť a Záloha nie sú v Rodine ani vo Všetko (ostávajú v hľadaní).
  Testy: sada „Kontrola 4.7“ (R1–R8); v testoch sa už nič nestiahne ani nezdieľa (odkaz so súborom si len zapamätá názov). CACHE `guguboo-m-app-4.7`.
  **Ostáva:** celé zásady ochrany súkromia (odkaz v Ochrane súkromia), Počty používania sa ukážu až s ID webu Umami od Mateja.
- **Master 4.6.2 – 4.6.4:** nové pozývacie kódy 31, 32; chyba kódu hneď pod poľom; v ukážke sa nič neukladá ani nemaže, potvrdenie
  „Nepamätám si PIN“ nad zámkom.
_Naposledy aktualizované: 3. 12. 2026 (Claude – Master 4.6.5, prihlásenie na testovanie)_

## Verzia

- **Master 4.6.5 – prihlásenie na testovanie (3. 12.):** formulár na webe (meno, e-mail, Podmienky testovania), tímu príde „Schváliť“,
  testerke potom e-mail s pozývacím kódom (kódy 33–232, `netlify/functions/`, Brevo). **Treba nastaviť Netlify a Brevo** – `znalosti/testovanie-prihlasky.md`.
- **Ochrana súkromia (`sukromie.html`) – verzia 2 (3. 12., issue #15):** podľa Master 4.6.3 – prihláška s číslom kódu, Daj nám vedieť,
  Umami so súhlasom, pozývací kód a PIN, počasie ~10 km, Pomoc v okolí (Google Mapy), bezpečnosť. Ostáva: dátum, Umami región/DPA (#13), súhlas v prihláške (#14).
- **Web guguboo.com:** nový návrh Samo zamietol (3. 12.) – vrátený pôvodný náhľad `guguboo-master/web.html` (verzia 2 zo 16. 11.).
- **Master 4.6.1:** texty o súkromí podľa skutočnosti (číslo kódu pri spätnej väzbe, počty bez mena, bez citlivých udalostí, PIN sa nedá obnoviť,
  na iPhone v Safari pri kóde „najprv na plochu“).
- **Master 4.6:** „Daj nám vedieť“ odošle správu cez Netlify Forms (verzia, telefón, obrazovky, posledná chyba, číslo kódu – nie meno ani zápisy);
  anonymné počty cez Umami so súhlasom – pripravené, zapne sa ID webu od Mateja (`GUGUBOO_ANALYTICS` v `app.html`). Matej: Form detection na Netlify,
  účet Umami (EU, Hobby), zásady súkromia. Potom overiť jednou skúšobnou správou.

- **Master 4.5:** pozývací kód (30 kódov, súbor u Sama – nie v repe) a povinný PIN pri otvorení; ďalej šifrovanie údajov PIN-om.

- **Master 4.4 (kroky z callu):** Daj nám vedieť v Rodine (nie v zásuvke), verzia + prevádzkovateľ v Zálohe a appke, beta veta v úvode,
  Zdieľať s partnerom neaktívne, poloha ~10 km, pripomienka zálohy raz týždenne, „Je nová verzia – obnoviť“, CSP v režime hlásenia.

- **Beta checklist (call 1. 12.):** stav bodov v `znalosti/beta-checklist-stav.md` (zápis vychádzal zo starej vetvy `main`; veľa bodov je v Master hotových).

- **Master 4.3.7 (iPhone):** lišta nad pásikom iPhonu (viewport-fit=cover), ostrá hlavička (sklo pod textom – overiť na iPhone), Úrady – skupina
  Vybavené, dátumové polia v Kartičke narodenia, Hotovo v okne otázky.

- **Master 4.3.6:** Pre mamu – popôrodné vložky a malý vankúš za chrbát pri kŕmení (NHS).

- **Master 4.3.5:** zoznam Doma bez košíka, nová skupina „Pre mamu“ (vankúše pod bruško a medzi kolená, NHS); veta aj v Mame → Únava a spánok.

- **Master 4.3.4:** mená v úvode povinné (pred aj po pôrode), druhé ťuknutie na záložku Bábätko / Mama / Rodina ju zavrie.

- **Master 4.3.3:** Oznámiť tehotenstvo v hľadaní a GuguChate otvorí rovno kartičku.

- **Master 4.3.2:** v úvode po pôrode bábätko v zavinovačke (nie plod), Kartička narodenia v hľadaní otvorí rovno kartičku.

- **Master 4.3.1:** odkaz `app.html?ukazka=uvod` (od úvodu, v rámčeku telefónu, nič sa neuloží), automatické vyplnenie v úvode bez modrého poľa,
  týždeň = dovŕšené týždne (39+0 = 39.), vek bábätka sa mení o polnoci.

- **Ďalej: test s prvými testerkami** (Samo 30. 11.: Master 4.3 je pripravená) – kroky, zber dát a harmonogram v `znalosti/dalsie-kroky.md`.
  Najbližšie: iPhone (Samo), prístup pre testerky (náhľad alebo guguboo.com), nábor, inštrukcie, „testovacia správa“ v appke.

- **Master 4.3 – Zvuk na upokojenie** (Samo 30. 11., pozri `rozhodnutia.md`): v Čase pre teba „Šum na zaspávanie“ → „Zvuk na upokojenie“
  s výberom Dážď · More · Hnedý šum (Web Audio, bez súborov) a 10 / 20 / 45 min; v Oddychu vždy, v noci navrchu. Test „Kontrola 4.3“.
  CACHE `guguboo-m-app-4.3`. **Ostáva:** Samo si zvuky vypočuje v telefóne – ak dážď / more neznejú prirodzene, nahradiť krátkymi nahrávkami
  s voľnou licenciou; zvuky bábätka (Spánok a zvuky, 2 s slučky) zvážiť rovnako.

- **Master 4.2.11 – opravy po kontrole 4.2.10** (ide von spolu so 4.2.10; pozri `rozhodnutia.md`): **V1 bezpečnosť** – GuguChat rozpozná „sa dusí“,
  „zadúša sa“, „zamodralo“, „je ochabnuté“ (E0), pád, úder do hlavy a prehltnutú batériu / magnet (naliehavá odpoveď s E0, 155 / 112) – len
  rozpoznanie existujúcich odpovedí. S1 „čo mám robiť ako partner / v 3. týždni“ = Plán, „s papiermi / rodným listom“ = Úrady; S2–S4 plač – kto
  (iný = „nemám overenú odpoveď“ bez pediatra, ja = nálada, bábätko aj v tehotenstve = pediater + E5, mama = navigácia na Náladu a Kontakty na pomoc);
  S5 jedno delenie viet (`GugubooV5.sentences`, NHS texty sa nelámu pri čísle); S6 karta „Bábätko je na svete?“ v Pláne podľa 3 úrovní s ikonou;
  S7 názov miesta v GuguChate = „<Názov> nájdeš tu:“; S8 Aktivity v noci v nočných odtieňoch; N1 odkaz dole v Mojej pôrodnici ako v Taške; N2 z domova
  späť rovno na Domov; N4 „Vybavené“ s ikonou, „plačlivá“, Plán bez osamoteného slova. Sada testov „Kontrola 4.2.11“. CACHE ostáva `guguboo-m-app-4.2`.
  Po reteste: E0 aj „nemôžem dýchať“, „nemôže chytiť dych“; pád v 1. osobe, vec na hlavu, batéria v ústach naliehavé; bez poplachu pri spadnutej
  veci a varení; „mala som chuť kričať“ = nálada; príznak bábätka v tehotenstve = pediater; ikona `baby` v Pláne; Moja pôrodnica vždy navrchu.
  **Ostáva (Samo):** ikony „Zápisy pre lekára“ / „Na kontrolu so sebou“; postieľku overiť 5-sekundovým testom s mamami; „mama plače“ len navigácia.
  **Ostáva (neskôr):** presná zhoda s názvom miesta v GuguChate pred témami; GuguChat → „Doklady ›“ → späť cez dlaždice Prípravy; odpoveď o nálade
  „V prvom týždni po pôrode…“ aj neskôr po pôrode.

- **Master 4.2.10 – ikona Prípravy = postieľka, opravy po kontrole 4.2.8** (pozri `rozhodnutia.md`; výber ikony nechal Samo na Product Leadovi):
  `birthPrep` = postieľka (`prototyp-ikona-priprava.html`, označená ako vybraná). Opravy: S2 tlačidlá GuguChatu v noci ako pilulky, ≥ 44 px;
  S3 späť cez Pôrodnicu o jeden krok (Taška → Moja pôrodnica → dlaždice / Plán), bez kroku naprázdno; tlačidlo „Taška do pôrodnice“ (predtým
  „Podrobná príprava“), odkaz dole „‹ Plán“ / „‹ Príprava na pôrod“ / „‹ Moja pôrodnica“; S4 GuguChat – plač bábätka = bezpečná odpoveď ako
  „Bábätko veľa plače“, „čo mám robiť“ s inou témou nie je Plán; N2 token v Aktivitách; N4 veľkosť na karte týždňa na 320 × 568; N5 bez medzery
  pod hlavičkou Mojej pôrodnice, ikona `hospital` pri úlohe; N6 predložky v nadpisoch Tvojho mesiaca; N7 nepriehľadný pás pod poľom GuguChatu;
  N8 tlačidlá Aktivít na jeden riadok; N9 vyvážené zalomenie v úvode; Praktické zoznamy po pôrode zelené (Rodina); súhrn testov skloňuje počty.
  Sada testov „Kontrola 4.2.10“. CACHE ostáva `guguboo-m-app-4.2`.
  **Ostáva:** N10 (`net::ERR_UNKNOWN_URL_SCHEME`) sa nepodarilo zopakovať – nemenené; ~~„Podpora pre mamu“ v Príprave má ešte odkaz „Späť“~~
  (4.2.11: „‹ Príprava na pôrod“); otázka „…nechce piť z fľaše“ dostane odpoveď o výbave (Kŕmenie) – staršie, mimo rozsahu.

- **Master 4.2.9 – od 36. týždňa skratka Tvoje telo namiesto Otázok pre lekára** (Samo 29. 11., QA 4.2.7 S4): Otázky sú vtedy v kruhu,
  skratka ich zdvojovala. Ak si Otázky z kruhu odstránili („Čo sledujem v kruhu“), skratka Otázky ostáva. Test „Kontrola 4.2.9“ Q1.
  **Ostáva:** ~~nová ikona Prípravy na pôrod~~ (4.2.10: postieľka).

- **Master 4.2.8 – pokojnejšie písmo (variant D)** (pozri `rozhodnutia.md`, Samo 29. 11.; porovnanie `guguboo-master/prototyp-pismo.html`):
  Hlavné a Odkaz 600, Bežné a Drobné 400, tmavá `#3a3350`, v noci `#ebe6f5` / `#bfb9cf`; bežiaci čas ostáva 800. Písmo s rozsahom 400–800
  (`fonts/montserrat.css`, inak sa 400 zobrazí ako 500), tokeny hrúbky `--t-w-*`, `b` / `strong` / nadpisy bez pravidla 600, natvrdo zapísané
  hrúbky a farby textu → tokeny (`g2-text.css`, `g2-type.css`, `g2-ring.css`, `master.css`, `g2-intro.css`, `v5-mobile.css`).
  **Opravy po kontrole 4.2.7 (4.2.7 ide von len so 4.2.8):** V1 úloha Plánu (Taška, Pôrodnica) → späť = Plán, odkaz „‹ Plán“; V2 nočná karta
  „Ďalšia úloha“ tmavá, „Ako to vybaviť ›“ = Odkaz; S1 iný zoznam v Príprave navrchu; S2 Plán si pri kroku späť pamätá posun; S3 ikona Prípravy
  na pôrod = cumlík (nie srdce); N1 odkaz dole v zozname z oblasti = názov oblasti; N3 tlačidlá úloh Plánu v noci vedľa seba; N4 hlavička okna
  oblasti ostáva hore. Sada testov „Kontrola 4.2.8“, kontroly hrúbok 400 / 600 / 800.
  CACHE ostáva `guguboo-m-app-4.2` (v `sw.js` len nová verzia `fonts/montserrat.css?v=m4.2.8` v zozname pri inštalácii).
  **Ostáva:** ikony a stav v nočných dieloch kruhu majú ešte `#f5f2fb` (`--g2q-*-ink`, kontrast na jantári – na rozhodnutie, či zjednotiť
  s `#ebe6f5`); staré obrazovky V1 Nočná pomoc a Sprievodca (len cez starý odkaz) majú 3 úrovne len základne; starý stred kruhu
  (`.g2-ring-center`) a starý úvod (`.welcome-finish-step`) ostali s `#29243a` – v Master sa nezobrazujú. Na rozhodnutie Sama: skratka „Otázky“
  od 36. týždňa (duplicita s dielom kruhu), názvy tlačidiel v Pôrodnici, nová ikona Prípravy (cumlík) – potvrdiť.

- **Master 4.2.7 – Plán a Príprava bez prekryvu, jeden vstup do Prípravy, vlastné ikony, skratky na jeden riadok** (pozri `rozhodnutia.md`,
  Samo 29. 11.): oblasť Plánu ukazuje hlavné úlohy a odkaz „Podrobný zoznam v Príprave ›“ (späť vráti oblasť a Plán), „Zoznam do tašky“ otvorí
  Tašku; Príprava na pôrod len s dlaždicami („Vyber oblasť“ pred pôrodom vypnutý); ikony `document` (Doklady) a `birthPrep` (Príprava na pôrod);
  pri otvorenom Pláne svieti na lište Rodina; názov skratky na domove vždy na jednom riadku – krátke názvy „Príprava“, „Otázky“, „Knižka“
  (`features.X.short`), rozpočet prekladu ≤ 61 px. Sada testov „Kontrola 4.2.7“. CACHE ostáva `guguboo-m-app-4.2`.
  **Ostáva:** ~~v noci je karta „Ďalšia úloha“ v okne oblasti Plánu svetlá~~ (opravené v 4.2.8); pseudopreklad
  × 1,4 sa na 320 px do skratiek nezmestí (test len upozorní – riešiť pri preklade); Praktické zoznamy po pôrode majú štvorčeky ikon fialové;
  `book` ostáva pri položkách Úrady a doklady v hľadaní a pri type „Úrady“ v Kalendári.

- **Master 4.2.6 – Praktické zoznamy, Taška, Plán v Rodine** (pozri `rozhodnutia.md`, Samo 29. 11.): jeden názov oblasti „Doma“ a „Doklady“
  (Plán, Príprava na pôrod, Praktické zoznamy, GuguChat; staré názvy ako synonymá v hľadaní), Taška s vlastnou ikonou `bag` (Príprava,
  zoznamy, Plán, hľadanie, Naše momenty), Plán so zelenými ikonami (Rodina, aj okno oblasti). Opravy: predložky v položkách zoznamov
  sa nezalomia (`g2NbWrap` vynecháva len text priamo v `<label>`), nočný pruh postupu tmavý s výplňou vo farbe oblasti, svetlejšia nočná
  ružová Mamy `#ffc4d6`, „0 z 13“, políčko 12 px od textu, Plán bez rodu („Aby bolo jasné…“) a s odsadením pod hlavičkou, Tvoj mesiac –
  zdroj vľavo, odkaz vo farbe značky. Sada testov „Kontrola 4.2.6“. CACHE ostáva `guguboo-m-app-4.2`.
  **Ostáva:** skratka Príprava na pôrod (domov, Všetko) má ešte ikonu `checklist`; Praktické zoznamy po pôrode majú štvorčeky ikon fialové
  (výplň pruhu v noci je už zelená Rodiny); zdroj ako odkaz vo farbe značky je zatiaľ len v Tvojom mesiaci (inde sivý bodkovaný – Audit V21);
  pri otvorenom Pláne svieti na lište Domov, nie Rodina.

- **Master 4.2.5 – drobné nálezy** (pozri `rozhodnutia.md`): karta týždňa bez „·“ na začiatku zalomeného riadku, skloňovanie
  „1–2 mesiace“ / „4–6 mesiacov“ a „2 dni“ / „5 dní“ (aj GuguChat, Naše momenty, starší kód), „Každé bábätko je iné…“ ako poznámka pod
  zoznamom, Pôrodnica s vlastnou ikonou `hospital`, podstránky Prípravy na pôrod ružové, Plán a Tvoj mesiac s rovnakým závojom
  (rozmazanie) ako ostatné okná. „Telo po pôrode“ vo Všetko sa na 390 px láme, lebo sa nezmestí (nie kvôli prilepenej predložke) – nemenené.
  Sada testov „Kontrola 4.2.5“. CACHE ostáva `guguboo-m-app-4.2`.
  **Ostáva (mimo rozsahu):** v položkách Praktických zoznamov (Taška…) ostávajú predložky na konci riadku („zápisnica o / určení“) – položka
  je `<label>`, ktorý `g2NbWrap` vynecháva; Praktické zoznamy po pôrode sú ešte fialové (nie farba Rodiny); skratka Príprava na pôrod
  na domove má tú istú ikonu ako Plán a Taška.

- **Master 4.2.4 – opravy po kontrole snímok 4.2.3** (pozri `rozhodnutia.md`): Plán v noci s tlačidlami (pilulky), oblasť „Doma“,
  Tvoj mesiac bez žiary čipu, ikony Telo po pôrode (lotos) a Kontrola po pôrode (stetoskop), „· 37,6 cm“ spolu, poznámka v Mame
  zarovnaná, štítky sekcií vľavo, tieň kariet na domove bez rovných hrán. Sada testov „Kontrola 4.2.4“. CACHE ostáva `guguboo-m-app-4.2`.
  Samo potvrdil presun Prípravy na pôrod do Mamy (4.2.3).

- **Master 4.2.3 – rozhodnutia Sama z 29. 11.** (pozri `rozhodnutia.md`): Naše momenty celé zelené (Rodina) – Prvé razy, časová os,
  Albumy, Naposledy, Stalo sa už?; Plán (aj Tvoj mesiac) v ráme a s hlavičkou ako ostatné okná; Všetko – Nálada ako dlaždica bez šípky;
  Príprava na pôrod patrí Mame (ružová na domove, vo Všetko, v Mame, v okne aj na lište; z Bábätka pred pôrodom vypadla); skratka sa
  zalomí „Príprava / na pôrod“; nočný čip Telo tlmený. Sada testov „Kontrola 4.2.3“. `sw.js` CACHE ostáva `guguboo-m-app-4.2`.
  **Ostáva:** Taška a ďalšie podstránky Prípravy (`v5Checklists`) majú ikony ešte fialové; Plán sa otvára cez tmavý závoj bez rozmazania
  (ostatné okná majú rozmazanie pozadia).

- **Master 4.2.2 – opravy po nezávislej kontrole snímok 4.2.1** (pozri `rozhodnutia.md`): nočný kruh – sýta jantárová broskyňa (Spánok,
  Čo beriem), krúžok ovocia v noci fialový, zreteľnejšia nočná modrá Bábätka (skratky), nepriehľadná hlavička okien, nová ikona
  pretočenia, Starostlivosť celá modrá, systémovo prilepené jednopísmenové predložky a dátumy (`g2NbWrap`), zdroj na konci úvodu
  Drobné, Plán – obdobie ako nadpis, Všetko – Nálada a spánok bez ružového okraja, Mama – ružové „+“ a fialová Opora. Nová sada
  testov „Kontrola 4.2.2“. **Ostáva:** kruh Čas pre teba (SVG, starý kruh Pohody) má Oporu stále modrú – v Master sa na domove
  nezobrazuje, len čipy (tie sú fialové).
  **4.2.2a** (tá istá verzia, `?v=m4.2.2a`): druhá kontrola snímok – svetlejší začiatok nočného jantáru, prilepené aj dvojpísmenové
  predložky a „·“, nočné čipy Času pre teba, úchyt zásuvky a lišty v noci bez obdĺžnika, nočný krúžok v Prvých razoch, poznámka v Mame
  vľavo, „Kontakt si môžeš uložiť…“. Testy odolné voči karte na pozadí a spomalenému CPU (bez prechodov v rámci, `waitFor` 8 s, `sleep`
  cez MessageChannel, `?test=` na výber testov). Na neskôr (dizajn): farba Prvých razov, rám Plánu, šípka pri Nálade, farba Prípravy na pôrod.

- **Master 4.2.1 – opravy po nezávislej kontrole snímok 4.2** (pozri `rozhodnutia.md`): jeden názov Nálada a spánok po pôrode,
  skupiny Všetko Bežné, Starostlivosť v farbách oblastí s teplomerom, skratky so štvorčekom aj na nízkom telefóne, jantárová broskyňa
  v nočnom kruhu, Prvé razy 500 a zreteľnejšie ikony, drobné texty (Nákup, Naposledy, Pitný režim, Plán, koniec úvodu). Testy čakajú
  na vykreslenie (`waitFor`). **Ostáva:** na šírke ≤ 380 px majú skratky na domove text Drobné 14 px (rozhodnutie 4.0.1 – Bežné 15 px
  sa do karty nezmestí), cez deň aj v noci, pred aj po pôrode rovnako.

- **Master 4.2 – 8 dizajnových návrhov schválených Samom** (`prototyp-navrhy.html`, všetko podľa odporúčania): kruh v noci
  s vlastnou nočnou paletou (tokeny `--g2q-*`), štvorčeky ikon vo farbe oblasti (domov = záložky = Všetko, Všetko s bielymi
  dlaždicami), ikona Nálada a podpora = bublina so srdcom, Bábätko bez „+ Nový záznam“ (riadok Denné záznamy s „+“), Naše momenty
  s poslednou spomienkou, koniec úvodu po pôrode s bábätkom v zavinovačke, Prvé razy a časová os s linkovými ikonami, jeden nadpis
  v hlavičke okna (druhý = Drobné). Nová sada testov v `test.html` „Dizajnové návrhy (Master 4.2)“.
  Ostáva: riadky v okne Starostlivosť (Zdravotná knižka, Kontakty) a ikony v Pláne sú stále fialové (mimo rozsahu návrhu 2A).
  Master 4.2 obsahuje aj celú 4.1 (zlúčenie vetiev `master41` a `master42`).

- **Master 4.1:** vlastné potvrdzovacie okno `G2Confirm` (g2-windows.js) namiesto všetkých `confirm()` / `prompt()` / `alert()` –
  mazanie udalosti (Kalendár, 2 miesta), výsledku a zápisu kontroly (Tehotenská knižka), súkromného zápisu a nový PIN (denník),
  obnova zálohy a vymazanie údajov (Záloha), „Začať odznova“ (len V2) a teplota (starý blok V1 v app.html). Dátum aktuálnosti súm
  navrchu Úradov, pri každej sume v detaile a v GuguChate; veta na webe. Nová sada testov v `test.html`.
  **Ostáva:** výbery `<select>` a polia dátumu/času v štýle Guguboo (ďalšia verzia).

- **Master 4.0.3:** bežiaci čas v strede kruhu sa prispôsobí aj po neskoršom načítaní písma a v malom strede (~59 px) – poradie: bez ikony,
  menší čas (slovo „Spí“ ostáva), bez slova, len čas, napokon „1 h 47“ bez sekúnd; × 44 px aj s rámikom (test meria rozloženie, nie
  animáciu); 155 / 112 48 px; Praktické zoznamy v noci s viditeľnými okrajmi; riadok zvuku s ikonou. Overené: Plán po pôrode má úlohy
  po pôrode (Doma, Doklady, Rodina) – chyba S4 sa nepotvrdila.

- **Master 4.0.2 – dorovnanie po kontrole snímok:** zvuk na domove v riadku „Dnes“ (kruh sa nezmenší), fokus po otvorení okna na nadpis,
  Kontakty na pomoc s 155 / 112 navrchu, jednotný odkaz späť, Aktivity jeden zdroj, spätná väzba rovnaké poradie odpovedí, „Hotovo 0 z 5“,
  bežiaci čas v strede kruhu s rezervou 6 px (aj v okne prehliadača, nielen headless).

- **Master 4.0.1 – opravy po kontrolnom audite 4.0** (`AUDIT_4.0_KONTROLA_APP.md`, `AUDIT_4.0_KONTROLA_OBSAH.md`, lokálne):
  GuguChat – núdza (nová veta E0 v `g2-safety.js`, ⚕), sebapoškodenie = E6, E7 len pôrodné príznaky s naliehavosťou NHS, krvácanie
  po pôrode = E1, preeklampsia = E2 + testy formulácií v `test.html`; Kontakty na pomoc podľa toho, odkiaľ sa otvorili; Aktivity
  „Pre rodiča“ bez stavov (CDC informatívne); prehrávač zvuku na domove (neprekrýva kruh ani „Dnes stačí jedno“), hláška
  „Uložené · Vrátiť“ v okne kruhu hore, Plán – oblasť a Offline karta podľa 3 úrovní, späť o krok (Plán → Vybaviť → Oznámenie,
  Všetko → Záloha / Čas pre teba, Esc v Starostlivosti), Pitný režim v Mame ako v kruhu, ikony v noci, jedno číslo spánku,
  jedna podoba zdroja „Zdroj: NHS · overené …“, drobné texty. **Ostáva (na rozhodnutie Sama):** V11 dva Hlavné nadpisy, V29 hlavička
  na 2 riadky, F29 iný typ okna Úradov, V12 zvyšok typografie starších okien, F40 „Cítila som ho“, Z10, Z12, Z15, Z31–Z33, Z35,
  N19, N20, N22, N24, sumy 2027, ⚕ vety (E0–E7, bezpečný spánok, cviky po pôrode) na potvrdenie odborníkom.
- **Master 4.0 – upratanie po úplnom audite 3.9.2** (audity `AUDIT_3.9.2_*` v `guguboo-v2/docs/ux-master/`, lokálne), zlúčené
  z troch častí: **A** noc a vizuál (kontrast v noci aj cez deň, štítky na fialovej, bežiaci čas sa zmestí do stredu kruhu
  aj na 320 px, jedna ikona pre jednu vec, ikony namiesto znakov ▶ ■ − ＋ ✓, × 44 px); **B** zdravotný obsah podľa spresneného
  pravidla „sprievodca, nie lekár“ (mäkké vety so zdrojom, Cviky bez cieľa a počítadiel, bezpečnostné vety a 155/112 len cez
  `g2-safety.js`); **C** funkcie, navigácia a texty (stred kruhu pri bežiacom meraní otvorí okno merania, jeden výpočet veku
  `babyAge()`, systém okien, tykanie a bez rodu, jednotná podoba „Zdroj: NHS · overené …“). Pri zlúčení doplnené T3, T10, T14,
  T21, T115. test.html celý zelený.
- **Ostáva:** systémové okienka (alert/confirm) nahradiť oknami appky; sumy 2027 (rodičovský, daňový bonus) overiť po zverejnení;
  vety ⚕ na potvrdenie pediatrom / pôrodnou asistentkou; návrhy na rozhodnutie Sama (Z10 Dýchaj so mnou, Z12 postupy v úlohách
  Rodiny, Z15 zoznam „vynechať“ a alkohol, Z32, Z33, Z35, V32 ikony Aktivít v noci, krízová veta T21 na potvrdenie C&S).
- **Master 3.9.2** (vo vetve `v2`), priečinok `guguboo-master/`. 3.9.2: skratky s textom, nové ikony Starostlivosť (swaddle), Aktivity (blocks), Otázky pre lekára (doctorQ). Otvorené z kontroly 3.9.1: Prehľad dňa (bodka bez textu, výrazné „Upraviť“), koniec úvodu po pôrode (prázdny kruh, vykanie „Ako vás…“), hlavička Oznámenia.
- Náhľad: https://v2--tranquil-lamington-f829d9.netlify.app/guguboo-master/app.html
- Web (náhľad): https://v2--tranquil-lamington-f829d9.netlify.app/guguboo-master/web.html

## Čo je hotové

- **2.0 – 2.6:** pozri `znalosti/rozhodnutia.md` (kruh, lišta, počasie, údaje v telefóne, appka na plochu).
- **2.7 – informujeme, neradíme:** bez liekov, dávok a postupov pri príznakoch; Starostlivosť o bábätko =
  zapíš, čo pozoruješ + otázka pre pediatra; Otázky pre lekára na jednom mieste; vážne situácie v `g2-safety.js`;
  Zúbky bez návodov; kruh Čas pre teba bez „Kŕč v nohe“; Pripravená postieľka (NHS, The Lullaby Trust).
- **Inštalácia na plochu** overená na Androide (Samo, 15. 11.).
- **2.8 (Fáza 1):** testovacia stránka `guguboo-master/test.html` (pred commitom musí byť celá zelená); úrady a sumy k 1. 1. 2027 (Sociálna poisťovňa; rodičovský a daňový bonus 2027 ešte nezverejnené – poznámka), odvodová úľava 300 €, „Orientačná suma“ a upozornenie po dátume kontroly; skryté zvyšky Premium; oprava pádu Menštruačného kalendára.

## Rozpracované / ďalej

- Ikony namiesto textu (nové pravidlo) – najprv kruh a karty; navrhne UI dizajnér.
- **2.9:** fotky a nahrávky v IndexedDB (`g2-media.js`, `guguboo-m-media`, stav schéma 2), záloha schéma 2 aj s médiami, vlastné písmo Montserrat (`fonts/`, bez Google Fonts). 2.8.1–2.8.3: opravy úvodu a rozmazaného textu na iPhone.
- **3.0:** ikony (kruh, okná, Mama, Čas pre teba – bez emoji v ovládaní, 33 ikon Phosphor), názvy bez negatív („Čo je bežné“, „Nálada a podpora“), 84 kratších textov, hľadanie = GuguChat (zásuvka len aplikácie), ukážkový režim `app.html?ukazka=pred|po` pre web.
- **3.1:** mimo kruhu na domove vrátený vzhľad spred 3.0 (ikony, štýly, hlavička bez 2.8.3 – rozmazanie na iPhone #9 ostáva otvorené); názvy bez negatív, kratšie texty a hľadanie = GuguChat ostávajú. Ďalej: pokojnejší úvod GuguChatu (návrh UX, čaká na Sama).
- **3.4 – kruh = tracker** (schválený `prototyp-tracker.html`): esovité diely 3–5, v dieli len ikona (nová sada) a jemný stav,
  stred „Dnes“ (ikona hodín) alebo bežiaci časovač. Po pôrode Kŕmenie · Spánok · Plienky (+ Odsávanie, Na brušku – prepínač
  „Čo sledujem v kruhu“ v okne Dnes a v Nastaveniach); pred pôrodom Pohyby · Pitie · Vitamíny („Čo beriem“) · Pre lekára,
  od 36. t. Kontrakcie namiesto Pitia; od 1 roka bez zmeny. Okná dielov = miniappky (súhrn dňa, os dňa, 7 dní), Prehľad dňa
  s posunom času a zmazaním. Údaje: `state.v5.supplements`, `ringExtras`, `tummyTimer`, udalosti „Odsávanie“ a „Na brušku“
  (všetko v `guguboo-m-state`, záloha ich berie). test.html: 64 zelených.
- **3.5 (Samo 25. 11.):** album 100 dní spolu bez červeného 💯 (albumy majú linkové ikony, 🔒 → ikona zámku); skratky na domove
  jemnejšie (600, tlmená farba); v okne Dnes namiesto odkazu „Čo sledujem v kruhu“ ikony dielov + „+“; pred pôrodom vlastný
  výber dielov (Pohyby vždy, od 36. t. aj Kontrakcie; Pitie, Vitamíny, Pre lekára, Bruško, Hlas; spolu 3–5) – `state.v5.ringPre`.
- **3.5.1:** oprava textov o príprave umelého mlieka (Rodina → Úlohy v rodine → Delegovať rutinu) – pôvodne 2.6.1, bola len lokálne.
- **3.6 – 3.6.4 – jednotná typografia (Samo 26. 11.):** `g2-text.css` (posledný CSS) so 7 štýlmi (Titulok, Nadpis, Silné, Telo,
  Popis, Štítok, Číslo) – domov, lišta, huby, okná, kruh a jeho okná, Prehľad dňa, Všetko, GuguChat, nastavenia, Aktivity, úvod;
  deň aj noc. Domov: 12 → 8 kombinácií písma pred pôrodom, 12 → 9 po pôrode; na 35 obrazovkách spolu 68 → 18 po pôrode a 53 → 17 pred pôrodom (veľkú časť zvyšku tvoria šípky „›“ a „×“).
  test.html: sada Typografia (70 riadkov: 67 zelených, 3 známe nálezy). Ďalej: **3.7 upratanie** starých pravidiel písma (g2-type.css,
  `!important` v master.css, viacnásobné hlavičky vo v2.css) a odobratie `!important` z g2-text.css; šípky „›“/„×“ → ikony;
  rozhodnúť stav v dieli kruhu (10,5 px, pri 13 px sa nezmestí). 3.6.5: dorovnanie po grafickej kontrole (domov bez kapitálok, skratky Popis, pozdrav na 2 riadky).
- **3.7 – 3 úrovne textu na obrazovke (Samo 26. 11.):** Hlavné 800 18 · Bežné 500 15 · Drobné 500 14 sivá · Odkaz 700 15 fialová
  (tokeny `--t-main/-text/-small/-link` v `g2-text.css`, staré názvy sú aliasy). Domov 6 → 4 kombinácie pred pôrodom (3 úrovne + „Neskôr“) a 6 → 3 po pôrode,
  hlavné obrazovky 4–7 → 3–5, všetkých 35 obrazoviek ≤ 5. test.html: nový test hlavných obrazoviek (≤ 5), domov ≤ 4.
  Ďalej ostáva upratanie starých pravidiel (g2-type.css, `!important`) a šípky „›“/„×“ → ikony.
- **3.7.1:** čísla súhrnu v oknách kruhu (a Pitný režim, počasie) = Hlavné 18/800, nikdy väčšie ako nadpis okna (24/44 len bežiaci
  čas); v Mame rovnaký názov kariet aj riadkov (Bežné), „pridať pohár · nastaviť“ = Odkaz; drobné texty v oknách kruhu, Aktivitách
  a súkromnom denníku len v jednej sivej, akcie fialové. test.html: nové kontroly (text v okne ≤ nadpis, Mama jeden názov, domov
  pozdrav = meno = úloha).
- **3.8 (Content & Safety kolo 3 + Texty kolo 3, Samo 26. 11.):** Pohyby sa nepočítajú (v okne aj v Dnes čas posledného zápisu,
  mriežka 7 dní len „zápis áno/nie“, informatívna veta NHS „Pohyby netreba počítať – každé bábätko je iné.“ so zdrojom; E3 so zdrojom
  a dátumom z `g2-safety.js`); Pitný režim bez cieľa (preč „Denný cieľ“, výber cieľa, pruh a hláška „splnené“); jednotné názvy:
  Pitný režim, Čo beriem, Otázky pre lekára, Môj hlas pre bábätko, Odsávanie, stred „Dnes“ (aj aria a zdieľanie), „Rýchle záznamy“
  aj pred pôrodom, „kontrola“, „Spánok a zvuky ›“, „Prsník“, toasty „… sa meria“; Odsávanie bez predvolených 90 ml; prehliadka
  (v2-tour) opisuje aktuálny kruh; Hlas #101 so zdrojom a dátumom. Nepridané (Samo: rada/postup): bezpečný spánok pri Na brušku (S2),
  kofeín (S3). test.html: nové testy Pohyby bez počítania a Pitný režim bez cieľa.
- **3.9 – grafické dorovnanie:** stav v dieli kruhu 14 px (Drobné) alebo v diele vynechaný (už nie 10,5 px; ikony na mieste);
  šípky „›“ „‹“ a „×“ → linkové ikony `chevronRight` / `chevronLeft` / `close` (`GugubooV5.glyph`, 1em, currentColor) v appke
  aj v moduloch (GuguChat, Úrady, Momenty, Albumy, Menštruačný kalendár, Aktivity, Zúbky, prehliadka, okná); zámok denníka = ikona;
  malý telefón len cez CSS podľa výšky (375 × 667 kruh ~165–187 px, 320 × 568 domov bez posúvania). test.html: nová sada
  „Grafické dorovnanie (Master 3.9)“, výnimka „stav v kruhu pod 13 px“ zrušená. Zostáva: staré V1 časti (`v4-upgrade.js`,
  skrytá V1 navigácia v `app.html`) majú ešte znaky/emoji – v Master sa neukazujú. Na rozhodnutie: kratší stav („45 min“ namiesto
  „pred 45 min“), aby sa zmestil aj v dieloch po pôrode. Po vizuálnej kontrole (QA 3.9): stred malého kruhu len „Dnes“,
  320 × 568 tesnejšie medzery, v noci bez tmavého bloku v karte týždňa, nadpis okien kruhu pri okraji, nový zámok, fajka
  v Pláne ako ikona, „×“ v „3×“ hrubšie; test.html: stred kruhu vs. ikony dielov (76 zelených).
- **3.9.1 (Samo 27. 11.):** Hlavné 700 namiesto 800 (token `--t-main`, pozdrav a úloha dňa boli príliš hrubé); prehliadka
  zladená s 3 úrovňami (nadpis Hlavné, text Bežné, „Vitaj v Guguboo“ / počítadlo Drobné bez roztiahnutia, „Teraz nie“ Odkaz),
  fokus po otvorení na nadpis (aj okno Údaje a záloha); nič v okne väčšie ako nadpis (Pitný režim, Upraviť, koniec úvodu po pôrode);
  dorovnané Plán, okná kruhu, Oznámenie, úvod. test.html: Hlavné = 700, nová kontrola ďalších okien (prehliadka, úvod pred aj po,
  Poslať prehľad, Profily rodiny, záloha, oznámenie, denník, Plán, Kalendár, Upraviť, všetky okná kruhu pred aj po). Na rozhodnutie:
  koniec úvodu po pôrode (kruh s „10 dní“ pôsobí prázdnejšie – doplniť ilustráciu?).
- Otvorené po 3.8: `web.html` (riadky ~508, 623, 964–968) ešte opisuje kruh 2.x („Náš deň“, Bruško, Pre bábätko, Prvý pohyb) –
  zosúladiť pri úprave webu; N6 (Kontrakcie v 36. t., odkaz na E7) a vety ⚕ – potvrdí pôrodná asistentka; `knowledge-monitor.mjs`
  doplniť o URL NHS (movements, week-15, birth plan, foods-to-avoid). Na rozhodnutie podľa nového pravidla (bez noriem
  a odporúčaných množstiev): veta v Pitnom režime „NHS uvádza 6 až 8 pohárov tekutín denne…“ ostala (zdroj overený 26. 11. 2026).
- Na rozhodnutie po 3.5: pridať do kruhu aj ďalšie denné záznamy (napr. Teplota, Kúpanie, Prechádzka) – zatiaľ len návrh.
- Otvorené po 3.4: v 36.+ t. je na domove skratka „Otázky pre lekára“ aj diel „Pre lekára“ (duplicita – rozhodne Samo);
  Bruško a Hlas sú už len v Našich momentoch; vety o Pitie/Na brušku bez noriem – overiť v teste s mamami.
- Fáza 1 ďalej: časová os nárokov (náhľad) · rozmazanie na iPhone 16e (úloha #9) · kontrola na iPhone a Androide · test s mamami. Prototyp kvetu namiesto kruhu (`prototyp-kvet.html`) – rozpracovaný.
- ~~Ako počítať týždeň a vek~~ (4.3.1: dovŕšené týždne, vek o polnoci). Na rozhodnutie: Menštruačný kalendár ešte sám hodnotí menštruáciu > 7 dní (audit #28).
- **guguboo.com spustený 20. 12. 2026** (PR #30 zlúčený; PR #8 zavretý): nová úvodná stránka (`index.html` = kópia `guguboo-master/web.html`
  s cestami do `guguboo-master/`) + appka Master 4.9.1 na `/guguboo-master/app.html`; Ochrana súkromia účinná od 20. 12. 2026. Overené na guguboo.com
  (375 px, ukážka, formulár, konzola bez chýb). `main` je teraz kópia – **nové verzie Master na guguboo.com len ďalším PR z `v2`**
  (koreňový `index.html` treba pri zmene `web.html` obnoviť rovnako; odkazy „späť“ v súkromí/podmienkach/ďakujeme sú na `main` `/`).
- Netlify (20. 12.): Form detection zapnuté, formuláre `testerky` a `guguboo-feedback` aktívne, upozornenie na prihlášku ide na tímovú adresu.
  **Chýbajú premenné prostredia** (`GUGUBOO_KODY_TAJOMSTVO`, `BREVO_API_KEY`, `GUGUBOO_ODOSIELATEL`, `GUGUBOO_TIM_EMAIL`) – vloží Samo / Matej
  (`testovanie-prihlasky.md`, časť 2), potom Trigger deploy. Dovtedy sa kódy posielajú ručne. `GUGUBOO_MASTER_URL` netreba (odvodí sa sám).
- Kontakt webu (20. 12.): tímová adresa na webe = skupina Google (členovia: hlavná tímová schránka, Samo, Matej – pridaní 20. 12.); doručenie
  overil Samo 20. 12. PR #31 zlúčený – guguboo.com bez dvoch plávajúcich kartičiek v úvode (kartičky pri kruhu ostali).
- Web – opravy A hotové vo `v2` (20. 12., commit 2176b1c + 3180c7d), **na guguboo.com ešte nie** (čaká na PR spolu s novým vzhľadom):
  bez „Poslať partnerovi“ (v appke vypnuté), texty Hľadanie/Všetko, „v Našich momentoch“, Počasie bez „rád“, Záloha nešifrovaná,
  cesta v Podmienkach cez ☰, dátum účinnosti v `sukromie.html`, menšie logo (`web-logo.png`), **kreslené kiwi z appky namiesto fotky ovocia**
  (Samo: appka má ovocie len kreslené; fotka `pregnancy-oval-fruits-v1.png` je stará, appka ju nepoužíva).
- **Rozpracované: nový vzhľad webu** – Samo 20. 12.: web = prezentácia appky (ľudia majú pochopiť, čo to je), hravý a upokojujúci, málo textu,
  ale informácie v zmysluplných sekciách; prvky identické s appkou; ovocie nie ako ikony. Smer „medzi A a C“ → **`prototyp-web-ac.html`** (úvod +
  „Čo v appke nájdeš“: 5 kariet s ikonami z `iconPaths`, živá appka `app.html?ukazka=pred` v telefóne). Detaily vybral UI dizajnér (Samo ho nechal
  rozhodnúť): písmo Nunito (Fredoka nemá slovenské znaky), ružové slovo `#d4627d` (3,2 : 1 – len veľký text, Samo OK). **Samo 20. 12. schválil** úvod a štruktúru 8 sekcií
  (úvod · pre koho · čo nájdeš · deň s appkou · sprievodca, nie lekár · súkromie · ako sa zapojiť · otázky); karta „Kŕmenie a spánok“.
  **20. 12. večer: Samo schválil, commit `51d4eac` na `v2`; PR #32 do `main` zlúčený – nový web je na guguboo.com** (vetva `web-novy-vzhlad`,
  worktree `../Guguboo-web-main`). Neoverené: skúšobná prihláška cez Netlify Forms a skutočný telefón.
  **Potom Samo: úvod „prázdny, nudný, červené písmo hrozné“** → prototyp `prototyp-web-uvod.html` (B vyradený – „fixka“; po Samovom „biela je prázdna“ skupina agentov
  vybrala **D** 3 : 0 – fialová značky s kruhom appky a prepínačom Tehotenstvo / S bábätkom; snímky `guguboo-v2/docs/ux-master/web-uvod/`,
  lokálne) – **Samo 20. 12. schválil D na web:** `web.html` má úvod D a fialový pás pri prihláške (biele čísla krokov s fialovým číslom, biely text –
  kontrast 6,5 a 5,5 : 1); koreňový `index.html` z neho (skript prepisuje aj `data-img` prepínača); **PR #33 do `main` zlúčený 20. 12. – úvod D je na guguboo.com**
  (vetva `web-uvod-d`, worktree `../Guguboo-web-main`; overené: guguboo.com má nový úvod, obrázky prepínača sa načítajú). Neoverené: skutočný telefón, tablet, prihláška cez Netlify Forms.
  **Potom (20. 12. večer):** Samo – Milka, nálepka, „web = homepage appky, test len pre pozvané“, „rieš to s agentmi“ → smer A z `prototyp-web-pismo.html`
  + nadpisy Montserrat; overené 375, 320, 1280 px, konzola čistá; **PR #34 do `main` zlúčený 21. 12. – homepage je na guguboo.com** (vetva `web-homepage`;
  overené: guguboo.com má „Pozri, čo appka vie“, Montserrat, `theme-color` `#2b2168`, bez `noindex`, všetkých 14 ciest vracia 200).
  Neoverené: skutočný telefón, tablet, prihláška cez Netlify Forms.
  **21. 12.:** Samo (počítač aj iPhone) – prepínač blízko telefónu, priveľa miesta nad nadpisom, rozmazaný okraj kruhu, prázdno pod oblúkom na mobile
  → opravy + prepínač „sklo“ (prototyp `prototyp-web-prepinac.html`, výber dizajnéra A); overené 1920, 1366, 1024, 375, 320 px, prepínač, konzola;
  **PR #35 do `main` zlúčený 21. 12. – opravy sú na guguboo.com** (vetva `web-uvod-opravy`; overené: živý web má nový prepínač, ostrý kruh
  a text hore, bez `noindex`, všetky cesty 200). Neoverené: skutočný telefón, tablet, prihláška cez Netlify Forms.
  Potom Samo: „Mám pozvánku“ z lišty k hlavnému tlačidlu (sklo, na počítači vedľa, na mobile pod ním); overené 1280, 375, 320 px, konzola;
  spolu s rozložením textov (bez osamoteného slova, 62ch, `&nbsp;` po predložkách) a Kontaktom v pätičke = e-mail (predtým to isté ako
  Ochrana súkromia): **PR #36 do `main` zlúčený 21. 12. – na guguboo.com** (vetva `web-pozvanka`; overené na živom webe, všetky cesty 200).
  Neoverené: skutočný iPhone (`text-wrap: pretty` až Safari 26), tablet, prihláška cez Netlify Forms.
  **21. 12. kontrola webu (QA tester + UX copywriter) a náhľad odkazu:** opravené vo `web.html` (bez „aj partner“, spätná väzba dobrovoľná,
  „Pozývací kód už máš? Prihlášku netreba“, „Pošli prihlášku“, 12 mesiacov ako v súkromí, chyby formulára miznú po oprave, „Ako začať“ 44 px,
  og obrázok `web-og.jpg`) a v `podmienky.html` (na živom webe bol „[DOPLNIŤ DÁTUM ZVEREJNENIA]“ → 20. 12. 2026; núdza = E0 doslovne);
  **PR #37 do `main` zlúčený 21. 12. – na guguboo.com** (vetva `web-kontrola`; overené na živom webe: og obrázok 200, podmienky „Účinné od:
  20. 12. 2026“, bez „aj partner“, všetky cesty 200). Správa pre Mateja (overiť prihlášku až po e-mail s kódom, texty o súkromí) pripravená
  pre Sama – či ju poslal, neviem.
  **21. 12. výzva „Vyskúšaj si appku“ nad živou ukážkou** (Samo „áno, daj na web“): **PR #38 do `main` zlúčený 21. 12. – na guguboo.com** (vetva `web-vyskusaj`; overené na živom webe, všetky cesty 200).
  Ukážka bez sivého posuvníka (`&frame=1`): **PR #39 do `main` zlúčený 21. 12. – na guguboo.com** (overené na živom webe, všetky cesty 200).
  Neoverené: na skutočnom iPhone posúvanie prstom cez ukážku (QA S2) – výzva k ťukaniu ho robí dôležitejším.
  **Otvorené – `sukromie.html` (úloha „súkromie podľa appky 4.9.1“):** cesty „Rodina → Záloha a appka → Vymazať…“ a „Daj nám vedieť (Rodina…)“
  sú od 4.7 pod ☰; „v EÚ (Frankfurt)“ pri Umami – pravidlo žiada Samovo schválenie; ženský rod („si prijala“, „sama“…) aj v `podmienky.html:43, :88`;
  výnimky bez časti 6 (mapy); „nezadávaš e-mail“ vs prihláška; „Verzia 2 (Master 4.6.5)“ zastarané; zoznam pri Daj nám vedieť bez „a odpovede“,
  počty bez typu chyby (posúdi security-privacy); logo-odkaz na podstránkach 39 px. Na skutočnom telefóne over: živá ukážka (iframe) môže
  zachytávať posúvanie stránky (QA S2, neoverené dotykom).
  Pôvodne: celý web postavený (`guguboo-master/web.html`, worktree `../Guguboo-webv2`, vetva `web-vylepsenia`): 8 sekcií,
  Nunito z vlastného servera (`fonts/nunito.css`, OFL), ikony z `iconPaths`, ukážky = živá appka + skutočné snímky appky v ukážke (`web-ukazky/*.webp`,
  robí ich skript cez headless Edge, čas 10:40). Kontrola UI, textov a obsahu (37 opráv zapracovaných). Overené 375 / 320 / 1280, konzola bez chýb.
  Snímky: `guguboo-v2/docs/ux-master/web-ac/` (lokálne). Koreňový `index.html` na `v2` je stále V1 – nový je len na `main` (ako pri PR #30).
  **Nájdené mimo webu (samostatné úlohy):** v appke téma Prsia (`content/mama-po-porode.js`, `askText`) – veta „bolí, je horúci alebo opuchnutý,
  ozvi sa…“ nie je v uvedenom zdroji NHS; `sukromie.html` nesedí s appkou 4.9.1 (cesty cez Rodinu namiesto ☰, „Nič pritom neposiela“, verzia 4.6.5).
- Web guguboo.com: zapnúť Netlify Form detection, doplniť dátum účinnosti a e-mail na pozvánky v `sukromie.html`,
  právnik pred spustením. Potom web + Master nahradia V1 na guguboo.com (cez PR do `main`).
- Písmo appky: Montserrat sa načítava z Google Fonts – nahradiť vlastným hostovaním (čaká na súhlas Sama).
- Fotky a nahrávky sú v `localStorage` (~5 MB) – presun médií do IndexedDB.

## Pozor

- Vetva `main` = guguboo.com (od 20. 12. 2026 nový web + Master 4.9.1). Pracuje sa vo `v2` – v GitHub Desktop musí byť *Current branch: v2*.
- Interné analýzy agentov (hodnotenie konkurencie, návrhy) sú len lokálne na Samovom PC – repo je verejné.
