# Odporúčanie na ďalší vývoj Guguboo (4. 12. 2026)

Na stretnutie **Sama a Mateja** – čo robiť ďalej a čo treba rozhodnúť. Pripravil orchestrátor (Claude) po zhodnotení appky, feedbacku testerky
a smeru od Sama (celoeurópska appka, appka v App Store a Google Play – `rozhodnutia.md`, 4. 12.). Je to **odporúčanie, nie rozhodnutie.**

Východisko z feedbacku testerky: mama chce **vedieť, čo ju čaká, čo má urobiť, a dostať upozornenie v správnom čase.** Appka dnes vie veľa,
ale toto jadro je rozdrobené a appka sa sama neozve.

## 1. Upozornenia (priorita Sama)

**Dajú sa urobiť už v testovacej verzii (PWA) – na iPhone aj Androide.** Možnosti:

| | A. Kalendár do telefónu (.ics) | B. Upozornenia z appky (Web Push) | C. Appka z obchodu (neskôr) |
|---|---|---|---|
| Ako | Appka vytvorí kalendár s termínmi (úrady, prehliadky, Plán) a pripomienkami; mama si ho pridá do kalendára v telefóne. | Appka požiada o súhlas a malý server (Netlify, ktorý už máme pre prihlášky) ju raz za čas „cinkne“. | Appka si upozornenia naplánuje sama v telefóne. |
| iPhone | áno | áno – od iOS 16.4, len appka **pridaná na plochu** (testerky ju tak majú) | áno |
| Android | áno | áno | áno |
| Server | nie | áno – len ako „budík“ | nie |
| Nový tok dát | nie | áno – adresa na doručenie upozornení (rozhodnutie Mateja, GDPR, zásady súkromia) | nie |
| Kedy | hneď (malá úloha) | po rozhodnutí (stredná až väčšia úloha) | po prechode do obchodov |
| Slabina | upozorní kalendár, nie appka; pri zmene termínu treba kalendár pridať znova | doručenie nie je zaručené (vypnuté upozornenia, úsporný režim); súhlas sa pýta až v appke na ploche | treba appku v obchodoch |

**Návrh pre B – server nič nevie:** server uchováva len adresu na doručenie a raz týždenne (alebo denne) pošle **prázdne „cinknutie“ všetkým rovnako**.
Text upozornenia si **zostaví telefón z vlastných údajov** (napr. „Tento týždeň: prihlásiť bábätko k pediatrovi“). Server tak nevie nič o tehotenstve,
termíne ani bábätku – nemá ani čas upozornenia viazaný na konkrétnu mamu. Technicky: Netlify funkcia podľa rozvrhu, kľúče na doručenie (VAPID) len
v nastaveniach Netlify (nie v repe), súhlas tlačidlom „Zapnúť upozornenia“, vypnutie v Nastaveniach. Pravidlá platia: upozornenie informuje,
nehodnotí a neprikazuje („Tento týždeň ťa čaká…“, nie „Musíš…“); v noci po pôrode nič.

**Odporúčanie:** A hneď (do testu), B po rozhodnutí Mateja (GDPR, zásady súkromia), C pri prechode do obchodov.

## 2. Ďalšie zlepšenia appky

| # | Čo | Čo urobí orchestrátor | Čo treba rozhodnúť / od koho | Veľkosť |
|---|---|---|---|---|
| 1 | **Najbližšie týždne** – prehliadka, úrad, termín, čo príde vo vývoji na jednom mieste (dnes: týždeň + jedna úloha na domove, Plán v Rodine) | prototyp; údaje už v appke sú (Plán, úrady s termínmi, týždne, vek) | Samo schváli prototyp | stredná až väčšia |
| 2 | **Viac overeného obsahu na každý týždeň** tehotenstva (dôvod otvárať appku aj pred pôrodom) | 2–3 vety z NHS ku každému týždňu so zdrojom a dátumom, kontrola obsahu agentom | nič | stredná, po častiach |
| 3 | **Ochrana údajov:** ochranná verzia proti strate (#24), pripomienka zálohy, záloha jedným ťuknutím do iCloudu / na Disk | áno | šifrovanie – najprv návrh na schválenie; prenos medzi telefónmi = server (Matej, GDPR) | stredná; šifrovanie väčšia |
| 4 | **Partner** sa nemá ako zapojiť | bez servera len odľahčene: poslať partnerovi Plán, úlohy, zoznam | skutočné prepojenie = server a účty (Samo + Matej) | malá / veľká |
| 5 | **Úvod:** kód + 3 otázky + povinný PIN – kde mamy odchádzajú? | počty krokov úvodu (len identifikátor obrazovky, nič iné) | Umami ID (Matej); „PIN nastaviť neskôr“ mení pravidlo (Samo) | malá |
| 6 | **GuguChat** často „nemám overenú odpoveď“ | namiesto slepej odpovede ponúknuť najbližšie funkcie a témy; bez nového zdravotného obsahu | nič; AI verzia až po teste | stredná |

## 3. Európa a obchody – technický základ
- Úrady a dávky už sú v samostatných súboroch pre Slovensko (`guguboo-v2/content/life-admin-sk.js`, `dieta-sk.js`, kľúče `sk.*`, stráženie zmien
  v zdrojoch) – dobrý základ pre ďalšie krajiny s miestnym partnerom.
- **Texty appky sú napevno po slovensky v kóde** (`v5-mobile.js` 655 KB, `guguchat.js` 103 KB). Pred Českom treba: texty do jazykových súborov,
  obsah krajiny ako dáta (aj núdzové čísla 155 / 112, prehliadky, očkovanie, pôrodnice, zdroje, partner, dátum overenia), rozdeliť veľký súbor.
- Od krajiny nezávisia len úrady: aj termíny prehliadok v tehotenstve, očkovací kalendár, núdzové čísla, pôrodnice – partner v krajine by mal pokryť aj tieto.
- Odporúčanie: spraviť **spolu s prechodom do obchodov** (jedna veľká prestavba namiesto dvoch). Najprv posúdenie architektom, potom po častiach.

## 4. Čo chýba do verejného spustenia (aj keď platobná brána a GDPR sú vyriešené)
1. **Platba bez účtov:** ako sa platená verzia odomkne a obnoví na novom telefóne (návrh: licenčný kód e-mailom – rovnaký mechanizmus ako pozývacie
   kódy); čo je platené; podmienky (`podmienky.html` zatiaľ platby nerieši); 14 dní na odstúpenie pri digitálnom obsahu; faktúry; DPH pri predaji do EÚ.
2. **Aktuálny obsah:** 3 otvorené upozornenia na zmenu oficiálnych zdrojov (#4–#6: poistenie bábätka VšZP, príspevok pri narodení); sumy na rok 2027
   (rodičovský príspevok a daňový bonus 2027 ešte neboli zverejnené).
3. **Ochrana údajov** (bod 2.3) skôr, než za appku niekto zaplatí.
4. **Verejný vstup:** úvod bez pozývacieho kódu; web guguboo.com (PR #8, texty #16, názov firmy #17; `web.html` ešte opisuje starý kruh);
   zásady súkromia (#15), právnik (#20), CSP naostro (#23), Umami (#13), inštalácia overená naživo na iPhone a Androide (#21).
5. **Podpora:** kto odpovedá na „Daj nám vedieť“, za aký čas, a postup pri chybe v obsahu (rýchla oprava a nová verzia).
6. **Obchody:** v App Store a Google Play sa digitálne odomknutie spravidla platí cez ich platby (provízia 15–30 %); vlastná brána tam nejde jednoducho
   (v EÚ výnimky s vlastnými poplatkami – overiť). S vlastnou bránou je rýchlejšie spustiť **najprv web**, obchody potom.

## 5. Navrhované poradie
1. **Teraz (počas testu):** kalendár s pripomienkami (1A), ochrana a záloha údajov (2.3), GuguChat (2.6), počty úvodu (2.5, keď bude Umami ID),
   prototyp Najbližšie týždne (2.1) na schválenie, vyriešiť #4–#6.
2. **Po teste:** Najbližšie týždne do appky, upozornenia cez Web Push (1B, ak ich Matej schváli), obsah na každý týždeň (2.2), partner odľahčene (2.4).
3. **Pred spustením:** body zo štvrtej časti (platba, obsah 2027, web, právne veci, podpora).
4. **Potom:** appka v obchodoch + jazyková a krajinová vrstva, Česko s partnerom, partner v appke (server), AI GuguChat.

## 6. Na rozhodnutie na stretnutí
- [ ] Upozornenia: A hneď? B (Web Push so serverom „budík“) – áno / nie, kedy? (Matej: GDPR, zásady súkromia, kľúče v Netlify)
- [ ] Prototyp Najbližšie týždne – začať?
- [ ] Šifrovanie a záloha: poradie a rozsah (#24)
- [ ] Partner: odľahčene bez servera, alebo rovno server a účty?
- [ ] PIN pri úvode: povinný ako dnes, alebo „nastaviť neskôr“?
- [ ] Spustenie: najprv web s vlastnou platobnou bránou, obchody potom?
- [ ] Platba: čo je platené a ako sa odomkne (licenčný kód)?
- [ ] Európa: kedy začať s textami a obsahom krajiny; kto je partner v Česku?
- [ ] Kto vyrieši #4–#6 a sumy 2027 (obsah) a kto robí podporu?
