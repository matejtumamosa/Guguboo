# Checklist na betu – stav bodov

_Podklad: „Guguboo beta – checklist na call so Samom“ (call 1. 12. 2026). Stav k 2. 12. 2026, appka **Master 4.3.7**. Spísal Claude pre Sama a Mateja._

## Info pre Mateja – zápis vychádzal zo starej verzie

Zápis vychádza z kódu vo vetve **`main`** (commit z 25. 9. 2026). To je **stará verzia appky (V7.6)**, od septembra sa nemenila.
Appka, ktorú ideme testovať, je **Guguboo Master** vo vetve **`v2`**, priečinok `guguboo-master/`. Náhľad:
https://v2--tranquil-lamington-f829d9.netlify.app/guguboo-master/app.html

Preto je časť bodov **už hotová** alebo dnes funguje inak, než píše zápis (záloha a jej obnova, fotky, písmo, poloha, tykanie…).

**Odpoveď na otázku z callu „Zodpovedá main verzii v2?“: nie.** Beta pôjde z vetvy `v2`. Vetvu `main` nahradí Master,
keď sa spustí guguboo.com (PR #8).

Značky stavu: **HOTOVÉ** · **ČIASTOČNE** · **UROBÍ SAMO / CLAUDE** · **ČAKÁ NA MATEJA** · **NA ROZHODNUTIE**

**Plán krok po kroku je na konci** (časť „Plán krok po kroku“). Appka pôjde **bez Google Play a App Store** – inštalácia z guguboo.com.

## Compliance a GDPR

| Bod | Stav | Poznámka |
|---|---|---|
| Prevádzkovateľ a kontakt | **ČAKÁ NA MATEJA** | Na calle: Tumamosa s.r.o. Kontaktný e-mail sa doplní do zásad (do verejného repa ho nepíšeme). |
| Zásady ochrany súkromia v appke | **ČAKÁ NA MATEJA** | V appke zatiaľ obrazovka so zásadami nie je (na webe je náhľad `sukromie.html`). Text od Mateja vložíme do appky. |
| Ako sa testerky dostanú k appke („ako appka, nie odkaz na plochu“) – @Samuel | **ROZHODNUTÉ** | Bez obchodov – inštalácia z guguboo.com (časť „Ako sa appka dostane k ľuďom“). Otvorené: adresa bety bez prihlásenia alebo s kódom. |
| Externé toky dát | **HOTOVÉ** (zoznam) | Zoznam toho, čo dnes Master posiela von, je nižšie. Je krátky a nič z neho nejde k nám. |
| Spätná väzba v appke – @Samuel | **HOTOVÉ (4.6)** | „Daj nám vedieť“ (Rodina, Všetko, Záloha a appka) odošle správu cez **Netlify Forms** (formulár `guguboo-feedback`): typ (Chyba · Text · Nápad · Iné), text, 2 krátke otázky + verzia, telefón, posledné obrazovky, posledná chyba appky a **číslo pozývacieho kódu** (nie meno ani zápisy). Pod poľom veta „Nepíš sem zdravotné údaje…“. Bez siete ponúkne uloženie ako súbor. **Matej: zapnúť Form detection na Netlify.** Chýba výzva po 3 a 14 dňoch. |
| Analytika a heatmapa – @Samuel | **PRIPRAVENÉ (4.6)** | Rozhodnuté 2. 12. (Samo za Mateja): **Umami Cloud** (plán Hobby, dáta v EÚ, bez cookies), len so súhlasom. Zapne sa doplnením ID webu od Mateja (`GUGUBOO_ANALYTICS` v `app.html`). Heatmapa nie. |
| Upozornenie „nenahrádza lekára“ | **HOTOVÉ** | „Guguboo informuje, neradí – pri otázkach o zdraví ti najlepšie pomôže tvoj lekár.“ (`g2-safety.js`), všade pri zdravotných témach so zdrojom. |
| Beta upozornenie v úvode appky – @Samuel | **HOTOVÉ (4.4)** | „Testovacia verzia · bez reklám. Údaje sú len v tvojom telefóne – občas si ulož zálohu.“ Matej môže text upraviť. |
| Beta upozornenie na landing page | **ČAKÁ NA MATEJA** | |
| Konzultácia s právnikom | **ČAKÁ NA MATEJA** | |

### Čo Master dnes posiela mimo telefónu (externé toky)

- **Netlify (hosting):** stiahnutie súborov appky pri otvorení. Netlify vidí IP adresu (ako každý web).
- **Open-Meteo (počasie, Švajčiarsko):** len keď si používateľ počasie zapne. Pošle sa mesto, ktoré napíše, alebo poloha zaokrúhlená na približne 10 km (od 4.4). Poloha sa neukladá.
- **Odkazy na zdroje** (NHS, slovensko.sk, socpoist.sk…): otvoria sa len po ťuknutí.
- **Zdieľanie cez telefón** (správa, udalosť do kalendára): posiela sám používateľ cez svoju aplikáciu (WhatsApp, SMS…), nie my.
- **Netlify Forms (od 4.6):** len keď človek sám odošle „Daj nám vedieť“ – text správy, verzia, typ telefónu, posledné obrazovky, posledná chyba appky a číslo pozývacieho kódu.
- **Umami Cloud (od 4.6, EÚ):** len so súhlasom a až po doplnení ID webu – ktorá obrazovka sa otvorila, druh zápisu z kruhu (napr. plienka), identifikátor odpovede GuguChatu. Nikdy text, mená, dátumy, hodnoty ani číslo kódu. Bez cookies.
- **Nič iné:** písmo je priamo v appke (žiadny Google Fonts), nie je tu server ani účty. **Nominatim (OpenStreetMap) Master nepoužíva**, bol len v starej verzii.

## Technické úlohy – blokujúce pred betou

| Bod | Stav | Poznámka |
|---|---|---|
| Obnova zo zálohy (import) | **HOTOVÉ** | Rodina → Záloha a appka: „Stiahnuť zálohu“ aj „Obnoviť zo zálohy“. Pred prepísaním sa appka opýta, kontroluje verziu súboru a obnoví aj fotky (od Master 2.6 a 2.9). |
| Fotky mimo localStorage – @Samuel | **HOTOVÉ** | Od Master 2.9 sú fotky a nahrávky v pamäti telefónu (IndexedDB), nikam do cloudu nejdú a záloha ich obsahuje. Zmenšovanie fotiek pred uložením zatiaľ nie je, dá sa doplniť. |
| Ochrana pred stratou dát | **HOTOVÉ (4.4)** | `navigator.storage.persist()`, návod „Pridať na plochu“ (aj iPhone) a od 4.4 pripomienka zálohy raz týždenne + „Posledná záloha“ v Zálohe a appke. |
| Google Fonts lokálne | **HOTOVÉ** | Od Master 2.9 je písmo Montserrat priamo v appke. Google sa pri otvorení nevolá. |
| Poloha – zaokrúhliť – @Samuel | **HOTOVÉ (4.4)** | Nominatim sa nepoužíva. Počasie zisťuje polohu len po ťuknutí, zaokrúhlenú na 1 desatinné miesto (~10 km). |
| „Zdieľať s partnerom“ – @Samuel | **HOTOVÉ (4.4)** | Počas testu neaktívne s popisom „pripravujeme“ (Kalendár, návšteva lekára, Pozvať partnera v Pláne) – rozhodol Matej. |
| Tykanie – @Samuel | **HOTOVÉ** | Celá Master appka tyká, kontroluje to automatický test. Vykanie bolo v starej verzii. |
| Zásady a upozornenia v appke | **ČAKÁ NA MATEJA** | Vložíme hneď, ako budú texty. |
| Verzia appky v nastaveniach | **HOTOVÉ (4.4)** | Rodina → Záloha a appka → Testovacia verzia: „Guguboo Master 4.4 · 2. 12. 2026. Prevádzkovateľ: Tumamosa s.r.o.“ |
| Overenie e-mailom a PIN pri každom otvorení – @Samuel | **HOTOVÉ (4.5) – inak** | Namiesto e-mailu **pozývací kód** (30 kódov, zadá sa raz; len pozvané testerky), bez zbierania e-mailov a bez servera. **PIN** (4 číslice) povinný, appka sa zamyká pri otvorení a po 5 min na pozadí. Zabudnutý PIN = obnova zo zálohy. **Matej: potvrdiť, že e-mail z appky vypúšťame.** |

## Dôležité, ale nie blokujúce

| Bod | Stav | Poznámka |
|---|---|---|
| Netlify – logy a Netlify Analytics | **UROBÍ SAMO** | Treba pozrieť v účte Netlify. |
| Bezpečnostné hlavičky (CSP) | **ČIASTOČNE (4.4)** | V `_headers` pre appku Master zatiaľ v režime hlásenia (nič neblokuje). Po kontrole konzoly na Netlify sa zapnú naostro. |
| Vymazanie všetkých dát jedným tlačidlom | **HOTOVÉ** | Záloha a appka → „Vymazať všetky údaje z tohto telefónu“, s potvrdením. Zmaže aj fotky, nahrávky a Môj súkromný denník. |
| Hlásenie chýb bez osobných údajov | **HOTOVÉ (4.6)** | So správou „Daj nám vedieť“ ide verzia, telefón, posledné obrazovky a posledná chyba appky (text chyby a súbor:riadok) – bez údajov z appky. |
| Test na zariadeniach | **ČIASTOČNE** | Prvé snímky z iPhonu (30. 11.) sú opravené v 4.3.7: lišta nad systémovým pásikom, ostrá hlavička. Ostáva Android Chrome, Samsung Internet a scenár so zálohou. |
| Release postup | **ČIASTOČNE** | Každú verziu kontrolujú automatické testy (`test.html`, ~190 testov) a po väčšej verzii aj nezávislá kontrola. Samostatná adresa pre betu sa rozhodne so spustením. |

## Spätná väzba a testovanie

| Bod | Stav | Poznámka |
|---|---|---|
| „Daj nám vedieť“ v menu s formulárom | **HOTOVÉ (4.6)** | Netlify Forms namiesto Tally / Google Form (bez ďalšej služby, odpovede sú v Netlify pri webe). Matej zapne Form detection a upozornenia e-mailom. |
| Výzva na dotazník po 3 a 14 dňoch | **UROBÍ SAMO / CLAUDE** | Dátum prvého spustenia sa uloží len v telefóne. |
| Kanál pre testerov, triedenie, videohovory | **ČAKÁ NA MATEJA** | |

## Analytika (odpoveď na @Samuel)

- **Heatmapu neodporúčame.** Nástroje na heatmapy (Hotjar, Microsoft Clarity) nahrávajú obrazovku a používajú cookies. V appke o tehotenstve a bábätku by zaznamenali citlivé údaje. Je to proti zásade z prvého odseku zápisu.
- **Ak analytiku, tak Umami alebo Plausible** bez cookies, len počty (otvorila časť X, uložila zápis) a so súhlasom v appke. Aj vtedy treba upraviť zásady a mať súhlas Mateja. Aj „otvorila Kontrakcie“ prezrádza tehotenstvo.
- **Pre prvú vlnu odporúčame bez analytiky.** Namiesto nej rozhovory so zdieľaním obrazovky (tie ukážu viac ako heatmapa), dotazník a „testovaciu správu“, ktorú si testerka sama pozrie a pošle. Navrhli sme ju v `znalosti/dalsie-kroky.md`.
- **Rozhodnutie 2. 12. (Samo za Mateja):** Umami Cloud so súhlasom – pripravené v Master 4.6, zapne sa ID webu od Mateja.

## Ako sa appka dostane k ľuďom (Samo, 2. 12.)

- **Bez Google Play a App Store.** Appka sa bude inštalovať z **guguboo.com**.
- **Android aj iPhone – inštalácia z webu:** na guguboo.com bude tlačidlo „Nainštalovať Guguboo“. Na Androide stačí jedno ťuknutie, na iPhone stránka ukáže 2 kroky (Zdieľať → Pridať na plochu). Po inštalácii je to plnohodnotná appka: vlastná ikona, celá obrazovka, funguje aj bez internetu, údaje sú v telefóne.
- **Web (Netlify alebo iný hosting)** je potrebný len na prvú inštaláciu a na nové verzie.
- **Android neskôr voliteľne aj súbor APK** na stiahnutie z guguboo.com, úplne nezávislý od webu (telefón raz upozorní na „neznámy zdroj“).
- **iPhone** bez App Store inú možnosť nemá – len „Pridať na plochu“.
- **Okno Netlify pri otváraní** sa ukazuje len na testovacej adrese, ktorá je za prihlásením Netlify. Na guguboo.com nebude.

## Plán krok po kroku (zápis z callu + debata 2. 12.)

### Krok 1 – Rozhodnúť (Matej + Samo)
1. **Adresa bety:** guguboo.com bez prihlásenia s neverejným odkazom len pre testerky (odporúčanie), alebo prístupový kód v appke.
2. **Meranie používania:** ROZHODNUTÉ 2. 12. – Umami Cloud (EÚ, bez cookies, so súhlasom). Heatmapa nie.
3. **Formulár spätnej väzby:** ROZHODNUTÉ 2. 12. – Netlify Forms priamo z appky (Master 4.6).
4. **E-mail a PIN pri otvorení:** ROZHODNUTÉ 2. 12. – pozývací kód namiesto e-mailu, povinný PIN (Master 4.5).
5. **Počet testeriek a dátum 1. vlny.**

### Krok 2 – Matej: texty a právo
1. Zásady ochrany súkromia v ľudskej reči (appka aj web): Netlify, Open-Meteo, meranie a formulár, práva a kontakt.
2. Text súhlasu s meraním (ak bude meranie) a beta oznam na web.
3. Formulár spätnej väzby → poslať odkaz.
4. Účet na meranie (ak bude).
5. Kanál pre testerky a nábor.
6. Právnik – najneskôr pred 2. vlnou (FB skupiny).

### Krok 3 – Samo / Claude: appka – HOTOVÉ v Master 4.4 (okrem bodu 8)
1. Beta veta v úvode: „Toto je testovacia verzia. Údaje sú len v tvojom telefóne – občas si ulož zálohu.“ (Matej môže upraviť.)
2. „Zdieľať s partnerom“ a „Pozvať partnera“ neaktívne s popisom „pripravujeme“ (rozhodol Matej).
3. Poloha pre počasie zaokrúhlená na 1 desatinné miesto.
4. Verzia a dátum v Rodina → Záloha a appka.
5. Pripomienka zálohy raz týždenne.
6. Hláška „Je nová verzia – obnoviť“.
7. Bezpečnostné hlavičky (CSP).
8. Súhlas a meranie – **HOTOVÉ v Master 4.6** (Umami, zapne sa ID webu od Mateja).

### Krok 4 – Samo / Claude: po podkladoch od Mateja
1. Zásady súkromia ako obrazovka v appke.
2. „Daj nám vedieť“ (formulár s verziou a obrazovkou) a hlásenie chýb bez osobných údajov – **HOTOVÉ v Master 4.6** (Netlify Forms).
3. Výzva na dotazník po 3 a 14 dňoch.
4. Zapnúť meranie so súhlasom – stačí doplniť ID webu Umami do `app.html` (`GUGUBOO_ANALYTICS.umami`).

### Krok 5 – Web guguboo.com
1. Stránka s inštaláciou (Android tlačidlo, iPhone návod s obrázkami) – Claude.
2. Zásady a beta oznam na webe – texty Matej.
3. Zlúčiť PR #8 (Master nahradí starú appku na guguboo.com) – Samo, až keď sú zásady hotové.

### Krok 6 – Overenie pred spustením
1. Test na zariadeniach: iPhone (Safari aj appka na ploche), Android Chrome, Samsung Internet. Scenár: úvod, fotka, záloha, vymazanie, obnova.
2. Celá sada testov a nezávislá kontrola appky.
3. Netlify: aké logy sa ukladajú – Samo pošle Matejovi do zásad.

### Krok 7 – 1. vlna (5–8 testeriek)
Inštalácia z guguboo.com, rozhovory so zdieľaním obrazovky (Samo aspoň na dvoch), dotazníky, triedenie hlásení (Matej).

### Neskôr
2. vlna (FB skupiny, po právnikovi), prípadne APK pre Android, rozhodnutie o účtoch a synchronizácii (zdieľanie s partnerom).

## Ochrana súkromia (`sukromie.html`) – čo doplniť podľa Master 4.6 (kontrola súkromia 2. 12., texty píše Matej)

**Stav 3. 12. (issue #15):** návrh verzie 2 je v `guguboo-master/sukromie.html` – body 2–8 zapracované. Ostáva: dátum účinnosti pri zverejnení,
región a DPA Umami (#13) a posúdenie právnikom (#20). Súhlas v prihláške (#14) nahradili Podmienky testovania (Master 4.6.5).

Súhlas v prihláške odkazuje na túto stránku, preto má byť aktuálna skôr, než pošleme prvé kódy. Konečné posúdenie patrí právnikovi.
1. Dátum účinnosti a verzia – odstrániť „[DOPLNIŤ DÁTUM]“.
2. **Prihláška testeriek:** číslo pozývacieho kódu priradené k prihláške a účel „spojiť spätnú väzbu z appky s prihláškou“; Netlify Forms ukladá
   aj IP adresu a prehliadač; kópie v e-mailových upozorneniach Netlify; mazanie po teste; po odvolaní súhlasu zmazať aj spojenie kódu s osobou.
   **Súhlas v prihláške doplniť o to isté a zmeniť hodnotu `ano-v1-2026-11` na novú verziu.**
3. **Pozývací kód a PIN:** sú len v telefóne ako odtlačok, nie sú v zálohe; zabudnutý PIN = obnova zo zálohy; zápisy zatiaľ nešifrované
   (Môj súkromný denník áno).
4. **Daj nám vedieť:** čo sa posiela (typ, text, 2 odpovede, verzia, zariadenie, posledné 4 obrazovky, posledná chyba, číslo kódu), Netlify a ich
   kontrola spamu (Akismet), právny základ, doba uchovania, súbor namiesto odoslania bez siete.
5. **Počty používania (Umami):** len so súhlasom (zmena v Rodina → Záloha a appka), čo sa posiela, IP prechodne, z obrazoviek sa dá odvodiť
   obdobie; **región (EÚ?), zmluva o spracúvaní (DPA) a subdodávatelia v USA – overiť pri zakladaní účtu**.
6. Časť o appke: „nikam ich neposielame“ nahradiť výnimkami (Daj nám vedieť, Umami, Počasie, kontrola novej verzie z guguboo.com).
7. Počasie: „asi 1 km“ → „asi 10 km“; mesto si appka pamätá v telefóne.
8. Prenos mimo EÚ (Akismet, Umami, Google pri Pomoci v okolí), serverové záznamy Netlify, bezpečnosť (PIN, šifrovaný denník, nešifrovaná záloha).
