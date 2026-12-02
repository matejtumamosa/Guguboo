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

## Compliance a GDPR

| Bod | Stav | Poznámka |
|---|---|---|
| Prevádzkovateľ a kontakt | **ČAKÁ NA MATEJA** | Na calle: Tumamosa s.r.o. Kontaktný e-mail sa doplní do zásad (do verejného repa ho nepíšeme). |
| Zásady ochrany súkromia v appke | **ČAKÁ NA MATEJA** | V appke zatiaľ obrazovka so zásadami nie je (na webe je náhľad `sukromie.html`). Text od Mateja vložíme do appky. |
| Ako sa testerky dostanú k appke („ako appka, nie odkaz na plochu“) – @Samuel | **NA ROZHODNUTIE** | Možnosti sú nižšie v časti „Appka ako aplikácia z obchodu“. |
| Externé toky dát | **HOTOVÉ** (zoznam) | Zoznam toho, čo dnes Master posiela von, je nižšie. Je krátky a nič z neho nejde k nám. |
| Spätná väzba v appke – @Samuel | **ČIASTOČNE** | V GuguChate je „Dať spätnú väzbu“: krátky dotazník, uloží sa ako súbor, nič sa neposiela. Chýba tlačidlo „Daj nám vedieť“ v menu s odkazom na formulár a výzva po 3 a 14 dňoch. Treba odkaz na formulár od Mateja. |
| Analytika a heatmapa – @Samuel | **NA ROZHODNUTIE** | Odporúčanie je nižšie v časti „Analytika“. |
| Upozornenie „nenahrádza lekára“ | **HOTOVÉ** | „Guguboo informuje, neradí – pri otázkach o zdraví ti najlepšie pomôže tvoj lekár.“ (`g2-safety.js`), všade pri zdravotných témach so zdrojom. |
| Beta upozornenie v úvode appky – @Samuel | **UROBÍ SAMO / CLAUDE** | Dnes je len v GuguChate („Beta verzia … údaje sú uložené len v tomto telefóne“). Pribudne jedna veta v úvode. Text môže Matej upraviť. |
| Beta upozornenie na landing page | **ČAKÁ NA MATEJA** | |
| Konzultácia s právnikom | **ČAKÁ NA MATEJA** | |

### Čo Master dnes posiela mimo telefónu (externé toky)

- **Netlify (hosting):** stiahnutie súborov appky pri otvorení. Netlify vidí IP adresu (ako každý web).
- **Open-Meteo (počasie, Švajčiarsko):** len keď si používateľ počasie zapne. Pošle sa mesto, ktoré napíše, alebo poloha zaokrúhlená na približne 1 km. Poloha sa neukladá.
- **Odkazy na zdroje** (NHS, slovensko.sk, socpoist.sk…): otvoria sa len po ťuknutí.
- **Zdieľanie cez telefón** (správa, udalosť do kalendára): posiela sám používateľ cez svoju aplikáciu (WhatsApp, SMS…), nie my.
- **Nič iné:** písmo je priamo v appke (žiadny Google Fonts), nie je tu analytika, server ani účty. **Nominatim (OpenStreetMap) Master nepoužíva**, bol len v starej verzii.

## Technické úlohy – blokujúce pred betou

| Bod | Stav | Poznámka |
|---|---|---|
| Obnova zo zálohy (import) | **HOTOVÉ** | Rodina → Záloha a appka: „Stiahnuť zálohu“ aj „Obnoviť zo zálohy“. Pred prepísaním sa appka opýta, kontroluje verziu súboru a obnoví aj fotky (od Master 2.6 a 2.9). |
| Fotky mimo localStorage – @Samuel | **HOTOVÉ** | Od Master 2.9 sú fotky a nahrávky v pamäti telefónu (IndexedDB), nikam do cloudu nejdú a záloha ich obsahuje. Zmenšovanie fotiek pred uložením zatiaľ nie je, dá sa doplniť. |
| Ochrana pred stratou dát | **HOTOVÉ** (okrem pripomienky) | `navigator.storage.persist()` a návod „Pridať na plochu“ (aj pre iPhone) sú v Zálohe a appke. **Chýba pripomienka zálohy raz týždenne**, doplníme. |
| Google Fonts lokálne | **HOTOVÉ** | Od Master 2.9 je písmo Montserrat priamo v appke. Google sa pri otvorení nevolá. |
| Poloha – zaokrúhliť – @Samuel | **UROBÍ SAMO / CLAUDE** | Nominatim sa nepoužíva. Počasie zisťuje polohu len po ťuknutí a dnes ju zaokrúhľuje na 2 desatinné miesta (asi 1 km). Zmeníme na 1 desatinné miesto (asi 10 km). |
| „Zdieľať s partnerom“ – @Samuel | **NA ROZHODNUTIE** | V Master **funguje bez servera**: pošle sa cez zdieľanie v telefóne (správa a udalosť do kalendára), nič nejde cez nás. Zápis to opisuje podľa starej verzie. Nechať, alebo počas testu skryť? |
| Tykanie – @Samuel | **HOTOVÉ** | Celá Master appka tyká, kontroluje to automatický test. Vykanie bolo v starej verzii. |
| Zásady a upozornenia v appke | **ČAKÁ NA MATEJA** | Vložíme hneď, ako budú texty. |
| Verzia appky v nastaveniach | **ČIASTOČNE** | Verzia je v GuguChate („Beta verzia Master 4.3.7“). Doplníme ju aj do Rodina → Záloha a appka s dátumom. |
| Overenie e-mailom a PIN pri každom otvorení – @Samuel | **NA ROZHODNUTIE** | Overenie e-mailom potrebuje server a ukladanie e-mailov. To mení zásadu „nič neposielame“ a GDPR (pozri prvý odsek zápisu). PIN sa dá urobiť len v telefóne, ako PIN v Mojom súkromnom denníku. Zabudnutý PIN však bez servera znamená stratu údajov. **Návrh:** v uzavretej bete bez e-mailu, PIN voliteľný. Prístup k bete chráni heslo na Netlify. |

## Dôležité, ale nie blokujúce

| Bod | Stav | Poznámka |
|---|---|---|
| Netlify – logy a Netlify Analytics | **UROBÍ SAMO** | Treba pozrieť v účte Netlify. |
| Bezpečnostné hlavičky (CSP) | **UROBÍ SAMO / CLAUDE** | Google Fonts už netreba povoliť. Povolené budú vlastná doména a Open-Meteo. |
| Vymazanie všetkých dát jedným tlačidlom | **HOTOVÉ** | Záloha a appka → „Vymazať všetky údaje z tohto telefónu“, s potvrdením. Zmaže aj fotky, nahrávky a Môj súkromný denník. |
| Hlásenie chýb bez osobných údajov | **UROBÍ SAMO / CLAUDE** | Spojíme to s tlačidlom „Daj nám vedieť“ (verzia, zariadenie, obrazovka, bez údajov). |
| Test na zariadeniach | **ČIASTOČNE** | Prvé snímky z iPhonu (30. 11.) sú opravené v 4.3.7: lišta nad systémovým pásikom, ostrá hlavička. Ostáva Android Chrome, Samsung Internet a scenár so zálohou. |
| Release postup | **ČIASTOČNE** | Každú verziu kontrolujú automatické testy (`test.html`, ~190 testov) a po väčšej verzii aj nezávislá kontrola. Samostatná adresa pre betu sa rozhodne so spustením. |

## Spätná väzba a testovanie

| Bod | Stav | Poznámka |
|---|---|---|
| „Daj nám vedieť“ v menu s formulárom | **ČAKÁ NA MATEJA** (odkaz) | Prepojenie (verzia, zariadenie, obrazovka) dorobíme, keď bude formulár. Odporúčanie: Tally (EÚ) skôr ako Google Form. |
| Výzva na dotazník po 3 a 14 dňoch | **UROBÍ SAMO / CLAUDE** | Dátum prvého spustenia sa uloží len v telefóne. |
| Kanál pre testerov, triedenie, videohovory | **ČAKÁ NA MATEJA** | |

## Analytika (odpoveď na @Samuel)

- **Heatmapu neodporúčame.** Nástroje na heatmapy (Hotjar, Microsoft Clarity) nahrávajú obrazovku a používajú cookies. V appke o tehotenstve a bábätku by zaznamenali citlivé údaje. Je to proti zásade z prvého odseku zápisu.
- **Ak analytiku, tak Umami alebo Plausible** bez cookies, len počty (otvorila časť X, uložila zápis) a so súhlasom v appke. Aj vtedy treba upraviť zásady a mať súhlas Mateja. Aj „otvorila Kontrakcie“ prezrádza tehotenstvo.
- **Pre prvú vlnu odporúčame bez analytiky.** Namiesto nej rozhovory so zdieľaním obrazovky (tie ukážu viac ako heatmapa), dotazník a „testovaciu správu“, ktorú si testerka sama pozrie a pošle. Navrhli sme ju v `znalosti/dalsie-kroky.md`.

## Appka ako aplikácia z obchodu (odpoveď na @Samuel)

- **Dnes:** Guguboo sa dá pridať na plochu. Na Androide Chrome ponúkne „Inštalovať“ a appka sa otvára bez prehliadača ako bežná aplikácia. Na iPhone sa pridáva cez Safari → Zdieľať → Pridať na plochu.
- **Android – Google Play, interné testovanie:** tá istá appka zabalená ako „Trusted Web Activity“ (napr. cez PWABuilder). Kód sa nemení, treba vývojársky účet Google Play a súbor na overenie domény na Netlify. Je to rýchle, testerky si ju stiahnu z Google Play.
- **iPhone – TestFlight:** appka zabalená cez Capacitor, potrebný je účet Apple Developer a Mac s Xcode. Pre testerky mimo tímu robí Apple kontrolu a appky, ktoré sú len „web v obale“, môže zamietnuť.
- **Návrh:** prvá vlna cez „Pridať na plochu“ (návod v appke už je), prípadne Android cez Google Play interné testovanie. iPhone cez TestFlight až neskôr, ak bude treba.

## Čo urobíme hneď (Samo / Claude)

1. Beta veta v úvode appky. Návrh textu: „Toto je testovacia verzia. Údaje sú len v tvojom telefóne – občas si ulož zálohu.“ Matej ho môže upraviť.
2. Poloha pre počasie zaokrúhlená na 1 desatinné miesto.
3. Verzia a dátum v Rodina → Záloha a appka.
4. Pripomienka zálohy raz týždenne.
5. Bezpečnostné hlavičky (CSP).

## Čo potrebujeme od Mateja

- Text zásad, upozornení a beta oznamu.
- Odkaz na formulár spätnej väzby (Tally alebo Google Form).
- Rozhodnutia: analytika (áno/nie), „Zdieľať s partnerom“ (nechať/skryť), e-mail a PIN, Google Play / TestFlight.
