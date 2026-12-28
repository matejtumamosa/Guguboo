# Platné pravidlá (prehľad)

Krátky výťah z `rozhodnutia.md` – čo platí dnes. Načíta sa pri každom štarte (namiesto celého záznamu rozhodnutí, ~100 KB).
**Pri práci v nejakej oblasti si v `rozhodnutia.md` vyhľadaj podrobnosti** (napr. `grep -n "Plán" znalosti/rozhodnutia.md`). Keď nové rozhodnutie
zmení platné pravidlo, zapíš ho do `rozhodnutia.md` a uprav aj tento súbor. Dizajn (písmo, farby, tvary, ikony) je v `dizajn.md`.

## Produkt
- **Guguboo je sprievodca, nie lekár** (26. – 28. 11.). Smie: obsah z oficiálneho zdroja v mäkkej informatívnej forme („NHS uvádza…“, „môže sa stať…“,
  „zvykne…“, „môže pomôcť…“), vždy so zdrojom a dátumom overenia. Nesmie: diagnózu, samohodnotenie (vyhodnocovanie zápisov), rozkazy („musíš“,
  „mala by si“, „nevyskakuj“), normy („by sa malo“), ciele, počítadlá a dávky ako povinnosť. **Odborné potvrdenie nerobíme** (28. 11.) – čo by
  potrebovalo lekára alebo pôrodnú asistentku, do appky nepatrí. Kontrola: `test.html`, sada „Sprievodca, nie lekár“.
- **Informujeme, neradíme:** pri zdravotnej téme len čo je bežné (zo zdroja, „každé … je iné“) + jedna pokojná veta, kedy sa ozvať lekárovi + „Zapísať
  ako otázku pre lekára“. Nikdy postupy pri príznakoch, lieky a dávky, vek ako pokyn.
- **Bezpečnostné vety (E0–E7, 155 / 112) len v `g2-safety.js`**, inde sa preberajú doslovne. GuguChat dáva E0 (núdza) ako prvú vo všetkých obdobiach.
- 5 pilierov: vývoj bábätka · každodenná starostlivosť a aktivity · emócie a spomienky · úrady a financie · GuguChat. Hodnotné emocionálne funkcie
  neodstraňovať kvôli minimalizmu. Cieľová skupina: najmä prvorodičky; appku používa mama aj partner.
- **Rozsah: tehotenstvo a 1. rok bábätka.** Obdobie od 1 roka až po spustení (náklady pomenovať zvlášť).
- **Smer (Samo 4. 12.): celoeurópska appka** – Slovensko → Česko → ďalšie krajiny; úrady a dávky v každej krajine s miestnym partnerom; cieľ appka
  v App Store a Google Play. Nové texty a obsah krajiny písať tak, aby sa dali oddeliť (preklady, úrady, sumy, zdroje, núdzové čísla).
- Pohyby bábätka sa nepočítajú (NHS: „You do not need to count…“); Pitný režim bez cieľa; Odsávanie bez predvoleného množstva; umelé mlieko bez
  teploty a pomeru (podľa návodu na balení + spoločné body NHS); kofeín a ryby len „NHS uvádza…“.
- Týždeň tehotenstva = dovŕšené týždne (39+0 až 39+6 = „39. týždeň“), jeden výpočet v `journey-engine.js`; vek bábätka v kalendárnych dňoch.
- Úradné sumy vždy s dátumom („Sumy platné v roku … · overené …“); po Novom roku bez novej kontroly nie „platné“. O nároku rozhoduje úrad.
- **Tvoj mesiac a Aktivity „Pre rodiča“:** len overené vety CDC („Okolo N mesiacov veľa bábätiek…“ + „Každé bábätko je iné“), bez označovania stavu
  („už to robí“) a bez zoznamu „ak zatiaľ nerobí…“; po 12. mesiaci sa časť nezobrazí. Bezpečný spánok len v `g2-safety.js`. Menštruačný kalendár
  zápisy nevyhodnocuje (4.0, 4.0.1).
- **Čas pre teba:** bez odmien, počtov a hodnotenia nálady, nič sa neukladá; Zvuk na upokojenie nesľubuje účinok („Zvuk sa pomaly zosilní a na konci
  sám stíchne.“).
- **Zdieľanie s partnerom a Pozvať partnera** sú počas testu neaktívne („pripravujeme“); appka nemá účty (bez Oprávnení a Upozornení v Rodine).
  Appka ani web nesľubujú Premium, ceny, AI ani zdieľanie, ktoré appka nemá.
- Spoplatnenie nerozhodnuté: nikde nesľubovať „zadarmo“ natrvalo ani ceny – len „počas testovania zadarmo“.
- Testujú **pozvané klientky** (budúce mamy a mamy s bábätkom), nie partneri; každá má vlastný pozývací kód; test ~14 dní.

## UX a navigácia
- **Jeden systém okien:** späť = o krok, × zavrie okno a ostaneš tam, odkiaľ si ho otvorila; Esc a systémové späť rovnako; rozpísané údaje sa
  bez upozornenia nestratia. **Žiadne systémové okienká** (`confirm`/`prompt`/`alert`) – len `G2Confirm` (`g2-windows.js`).
- Fokus po otvorení okna na nadpis (bez rámika); rámik len pri `:focus-visible`. Jeden nadpis v hlavičke okna na jednom riadku (8A).
- **Domov bez posúvania** (od výšky 540 px), pevné poradie: pozdrav · hľadanie · karta týždňa / bábätka · 3 skratky podľa obdobia · kruh · jeden riadok
  „Dnes stačí jedno“ (v noci po pôrode žiadne úlohy). **Jedna vec na deň (Samo 21. 12., Master 4.10):** po nej „Na dnes hotovo · Ďalšie ti ukážem
  zajtra“; viac (najviac 3) len keď je úloh viac ako dní do termínov (pred pôrodom do 37. t.); pri neskorom príchode najprv „Označ, čo už máš
  vybavené“ (Plán) – len keď čakajú aspoň 2 úlohy, ktorých obdobie začalo ≥ 14 dní pred príchodom (4.10.1). V prázdnom období „Užívaj si deň“
  (doplnkové úlohy ani pripomienky nie – Samo: žiadne nové funkcie). Logika `GugubooJourney.homeToday` – spoločná aj pre budúce pripomienky. Čo je v kruhu, nie je skratkou (od 36. t. preto skratka Tvoje telo namiesto Otázok).
  Názov skratky vždy na jednom riadku (krátky tvar `short`, ≤ 61 px pri 14 px, rezerva na preklad).
- **Kruh = rýchle záznamy**, 3–5 dielov: po pôrode Kŕmenie · Spánok · Plienky + voliteľne Odsávanie, Na brušku; pred pôrodom Pohyby (vždy), Pitný režim,
  Čo beriem, Otázky pre lekára – od 36. t. Kontrakcie namiesto Pitného režimu; od 1 roka Jedlo · Spánok · Aktivita. Každý diel je **funkčná miniaplikácia**
  (súhrn dňa, os dňa, veľké tlačidlá, jedna obrazovka) bez rád, noriem a cieľov. Ťuk nikdy hneď neuloží – otvorí okno; po uložení „Uložené · Vrátiť“.
  Stred = „Dnes“ alebo bežiaci čas (ťuk otvorí okno merania, neukončí ho).
- **GuguChat nemá vlastný zdravotný obsah:** čo nemá overenú odpoveď, dostane „Na toto zatiaľ nemám overenú odpoveď.“; núdza (E0) má prednosť pred
  každou témou, aj bez diakritiky; pri plači rozlišuje, kto plače (bábätko = pediater + E5, pýtajúci sa = odpoveď o nálade). „Daj nám vedieť“ nie je
  v GuguChate ani v zásuvke hľadania. AI verzia GuguChatu až po testoch, len ako navigátor:
  **AI vyberá, nepíše** – E0 a pravidlá bežia v telefóne pred odoslaním, AI len zaradí otázku do uzavretého zoznamu (funkcia, overený článok, „nemám
  overenú odpoveď“), text odpovede je vždy z overeného obsahu (21. 12.). Pred AI: súhlas Mateja (GDPR), výslovný súhlas človeka, nové texty o súkromí.
- **Lišta:** Domov · Bábätko · Mama · Rodina (záložky bez × a späť; druhé ťuknutie zavrie). Úchyt lišty otvorí Všetko. Hľadanie = GuguChat.
- **Záložka = plocha, Všetko = knižnica (4.9, model iPhone):** záložka ukazuje 4–6 vecí dôležitých v tomto období (`g2HubIds`) + posledný riadok
  „Všetko v Bábätku / Mame / Rodine ›“ (skupina navrchu); Všetko má všetky funkcie – vzhľad ako v 4.8.1 (dlaždice v 2 stĺpcoch, bez poľa, návrhov
  a mriežky – Samo ich zamietol ako neupratané).
  Čo nie je v záložke, je vo Všetko a v hľadaní – nič sa nestráca. Kartička „teraz“ len pri udalosti s dátumom (Kontrola po pôrode v 28.–55. dni).
  Vety o mieste funkcie (GuguChat, sprievodca) podľa toho, kde naozaj je („vo Všetko v skupine Mama“).
- **Jedna vec = jeden názov a jedna ikona** všade (domov, lišta, Všetko, hľadanie, sprievodca, GuguChat). V názvoch a ikonách nekomunikujeme negatíva.
- Plán (Rodina) má hlavné úlohy; pred pôrodom je podrobný zoznam jeden – v Príprave na pôrod (Mama). Oblasti: „Doma“, „Doklady“, „Pôrodnica“.
  Oznámiť tehotenstvo (pred pôrodom) a Kartička narodenia (po pôrode) sú v Pláne → Rodina; v hľadaní otvoria rovno kartičku.
- **Prvé dni doma (4.11):** Príprava → Doma začína kartou „Prvé dni doma“ (len overené vety pod „Čo sa zmení“) a skupinou „Kto s čím pomôže“
  (5 vecí na odškrtnutie, **bez mien** – mená až so zdieľaním s partnerom). Úloha „Priprav sa na prvé dni doma“ od 32. t., splnená prvou
  dohodnutou vecou; úloha Plánu „Kto s čím pomôže“ (Doma) až celou skupinou. Úloha alebo GuguChat otvorí zoznam Doma pri svojej skupine.
- ☰ na domove = Nastavenia a profil (4.7): Profil · Nastavenia · Informácie, Zamknúť appku, Vymazať všetky údaje, pätka s verziou.
- Úvod: 3 otázky (obdobie → termín alebo narodenie → oslovenie), mená povinné; pozývací kód pri prvom spustení; povinný PIN (4 číslice).
- **Pohlavie bábätka (4.8.1):** pred pôrodom nepovinné („Zatiaľ nevieme“); po pôrode povinné (Dievčatko / Chlapček) v úvode, v okne
  „Bábätko je na svete“ aj v Profile bábätka.

## Texty
- Slovenčina, tykanie, kde sa dá bez rodu. Pokojný tón, bez výčitiek a strašenia; 155 / 112 len keď to situácia vyžaduje.
- Viditeľná je krátka prvá veta, zvyšok pod „Viac“. Úlohy pomenované ako činnosť. Chyba sa ukáže pri poli.
- „Guguboo informuje, neradí…“ vľavo pod obsahom. Zdroj s dátumom overenia pri každom tvrdení o zdraví a úradoch.
- „Pozývací kód“ (nie „pinkód“ – PIN je vlastný PIN človeka).

## Dáta a súkromie
- Údaje len v telefóne (`localStorage`, kľúče `guguboo-m-*`; fotky a nahrávky v IndexedDB); záloha = súbor JSON, ktorý si uloží človek.
- Von ide len: „Daj nám vedieť“ (Netlify Forms – typ, text, verzia, telefón, posledné obrazovky, chyba, číslo kódu; nikdy meno ani zápisy),
  so súhlasom počty cez Umami (identifikátory obrazoviek a druhy zápisov; nikdy text, mená, dátumy, hodnoty, týždeň, číslo kódu, pôrod
  `birth_recorded` ani úroveň otázky v GuguChate – núdza, nálada), počasie (poloha zaokrúhlená ~10 km), kontrola novej verzie. Nový tok dát len po dohode.
  Pod „Daj nám vedieť“: „Nepíš sem, prosím, zdravotné údaje o sebe ani o bábätku.“
- Súhlas s počtami: nie v prvej polhodine, až pri ďalšom otvorení na domove, raz („Nie, ďakujem“ = už nepýtať); zmena prepínačom v Nastaveniach.
- PIN zamyká appku, zápisy zatiaľ nešifruje (ďalší krok); PIN a kód nie sú v zálohe. Ukážka (`?ukazka=`) nič neukladá ani nemaže.
- **Texty o súkromí podľa skutočnosti:** „počty bez mena“ (nie „anonymné“) a bez „v EÚ“, kým Samo neschváli nový text (Matej 5. 12. overil: Umami región EU – Frankfurt, DPA prijaté; presne „štatistiky uložené v EÚ“); PIN appku „zamyká“ –
  nikdy „údaje sú v bezpečí“; záloha je nešifrovaný súbor; spätná väzba ide s číslom kódu („podľa neho vieme, od koho správa je“).
- Web: „Mám pozývací kód“ vedie na Ako začať, nie do appky (na iPhone má appka na ploche vlastné úložisko).
- Testy používajú len izolované úložisko a nič nesťahujú ani nezdieľajú.

## Postup
- Väčšia zmena (vzhľad, nový domov, okno, web): **najprv prototyp → Samovo schválenie → appka**. Web guguboo.com nemeniť bez schváleného prototypu.
  Pred ukázaním Samovi návrh posúdi nezávislý agent zo snímky – unavená mama ho musí pochopiť za 2 sekundy (bez farebných kódov a abstraktných grafov).
- Testy: pri malej oprave súvisiace (`test.html?test=…`), celá sada raz denne a pri verzii X.Y. Časové testy medzi 00:00 a 01:05 môžu padnúť – spustiť znova.
- Po väčšej verzii QA kolo: nálezy V / S / N, opravy v samostatných verziách, retest (skill `guguboo-qa-kolo`). Vydanie verzie: skill `guguboo-release`.
- Tím, úrovne úloh, Definition of Done a bezpečnosť: `tim.md`.
