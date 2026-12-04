# Zhodnotenie Guguboo – trh, zákazníčky a zarábanie (4. 12. 2026)

Podklad pre Sama a Mateja. Otázka Sama: *„Čo treba zlepšiť, aby Guguboo zarobilo a oslovilo čo najviac zákazníkov?“*
Vypracoval agent `guguboo-product-strategist` (podklady: `pravidla.md`, `stav.md`, `guguboo-v2/docs/00-audit-a-plan.md`, zhodnotenie
feedbacku beta testerky, produktová mapa, texty webu, hľadanie na webe), doplnil orchestrátor (Claude) podľa poznania appky.
Je to **odporúčanie, nie rozhodnutie** – čo z toho robiť, rozhodne Samo (a pri dátach a GDPR Matej). Odhady sú označené ako odhad.

## 1. Verdikt
Guguboo má šancu ako **kvalitná nika, nie masová appka**: slovenská prvorodička, ktorá chce pokojného sprievodcu, kde sú úrady, termíny
a spomienky pokope, bez účtu a bez reklám. Plošne konkurovať BabyCenter, Pregnancy+ alebo modrykonik.sk sa nedá. Produkt je silný;
slabé je, **ako sa k nemu mama dostane, prečo sa vráti a ako na ňom zarobiť.**

- **Trh je malý a klesá:** SR 2025 – 42 019 narodených (ŠÚ SR podľa noviny.sk; oficiálnu publikáciu sme neoverili),
  CZ 2025 – 77 636 (ČSÚ, predbežne, 31. 3. 2026). Aj 5 % SR ≈ 2 100 rodín ročne (odhad) → rast neskôr znamená aj Česko.
- **Konkurencia je zadarmo:** Bebbo (UNICEF a ÚVZ, zdravie a očkovanie 0–6 r.), modrykonik.sk (komunita, ~1,1 mil. návštev mesačne –
  odhad Ahrefs, jún 2025), BabyCenter (~9,1 mil. – odhad Semrush, nov. 2025), Pregnancy+ (veľká knižnica obsahu, Premium).
  Slovenskú appku, ktorá spája tehotenstvo, úrady a 1. rok, agent nenašiel.

## 2. Čo nás odlišuje
1. **Slovenské úrady a dávky v správnom týždni** (Plán, Úrady a doklady) so zdrojom a dátumom overenia – hlavný dôvod, prečo si ju mama stiahne (odhad).
2. **Pokračujeme po pôrode:** tehotenské appky končia pôrodom, Guguboo ide celý 1. rok (kruh, Kartička narodenia, Prvé razy). Zhoduje sa so
   zhodnotením feedbacku testerky (kontinuita odlíši viac než ďalší katalóg tehotenského obsahu).
3. **Súkromie ako fakt:** bez účtu, bez reklám, údaje len v telefóne. Platí len ak sa to hovorí pravdivo (PIN zatiaľ nešifruje – `pravidla.md`).
4. **Pokojný tón a emócie:** Čas pre teba, Naše momenty, uspávanky, Kartička narodenia – odlišuje od trackerov.
5. **Disciplína obsahu** (zdroje s dátumom, „sprievodca, nie lekár“) – menšie právne riziko a dôvera, ktorú ocenia aj partneri.

## 3. Čo brzdí rast (podľa vplyvu)
1. **Nie sme v App Store ani Google Play**, kde mamy appky hľadajú. Na iPhone sa appka pridáva na plochu cez Safari a ešte sa zadáva kód;
   úložisko appky na ploche je oddelené od Safari. Odhad: veľká strata už pri inštalácii.
2. **Appka sa sama neozve** – bez upozornení sa otvára len z vlastnej vôle. Testerka chcela presne to: vedieť, čo ju čaká, čo má urobiť,
   a dostať upozornenie v správnom čase.
3. **Test zatiaľ nič nemeria** – chýba ID webu Umami (Matej), takže ~14 dní testu by prebehlo bez počtov.
4. **Strata údajov = strata zákazníčky:** výmena alebo vymazanie telefónu, záloha je ručný súbor JSON. Pri platenej verzii reputačné riziko.
5. **Partner sa nezapojí** – zdieľanie je „pripravujeme“, appka nemá účty.
6. **Obsah a komunita konkurencie:** Guguboo nemá komunitu ani články, ktoré nájde Google.

## 4. Čo zlepšiť – poradie podľa (vplyv ÷ náročnosť)
**Teraz, počas testu (malé):**
1. **Umami ID (Matej)** – bez neho sa nedá rozhodovať podľa dát.
2. **Návod na inštaláciu** v e-maile s kódom a na webe, zvlášť iPhone / Android („najprv na plochu, potom kód“; obrázky alebo 20 s video).
   Meranie: % kódov aktivovaných v appke na ploche do 24 h.
3. **Kalendár do telefónu (.ics):** termíny úradov a prehliadok podľa termínu pôrodu / narodenia, vytvorený priamo v telefóne – pripomienky
   bez servera a bez nového toku dát. Meranie: koľko testerok si kalendár pridalo a vrátilo sa do 7 dní.
4. **Jeden jasný sľub na webe:** „Vieš, čo ťa čaká a čo vybaviť – v správnom týždni“ s príkladom (napr. 26. týždeň). Web len cez schválený prototyp.
5. **V januári overiť sumy na rok 2027** – úrady sú hlavný ťahák a po Novom roku bez novej kontroly nesmú byť „platné“ (`pravidla.md`).

**Po teste (stredné):**
6. Pripomienka zálohy a záloha jedným ťuknutím (zdieľať do iCloudu / na Disk); potom šifrovanie (#24).
7. Partner bez účtu: Poslať prehľad / odkaz na Plán (Poslať prehľad už existuje). Skutočná synchronizácia = server a účty – rozhodnutie Samo a Matej.
8. Stránky o úradoch na webe pre vyhľadávanie („Čo vybaviť po pôrode“, „Materská 2027“, „Rodičovský príspevok“) s dátumom overenia – bez rád.
9. „Pozvi kamarátku“ – odporúčanie s kódom (merať len počet kódov, nie osoby).

**Neskôr (veľké, treba rozhodnutie):**
10. **App Store a Google Play** (obal PWA – Capacitor / TWA). Apple Developer 99 USD ročne, Google Play 25 USD jednorazovo (podľa cenníkov,
    overiť pri registrácii); kontrola Apple; údaje z terajšej appky na ploche by sa museli preniesť (záloha → obnova).
11. **Skutočné upozornenia (push):** iPhone ich v appke na ploche vie (od iOS 16.4), ale potrebujú server – **nový tok dát**, rozhodnutie
    s Matejom (GDPR, DPA).
12. **Česká verzia úradov a dávok** (CZ ≈ 1,85× viac narodení) – až keď SR ukáže, že sa mamy vracajú.

Ďalší nápad (agent): verejná stránka „Ako overujeme obsah“ (zdroje a dátumy). Pozor: odborné potvrdenie nerobíme (`pravidla.md`) –
poďakovanie odborníčke nie je schválenie obsahu.

## 5. Ako zarobiť (od najreálnejšieho) – zatiaľ nerozhodnuté
1. **Partneri (B2B):** pôrodnice, predpôrodné kurzy, pôrodné asistentky, laktačné poradkyne, pediatri, poisťovne, mestá. Platia za kódy
   pre svoje klientky so svojou značkou, **nikdy nedostanú údaje**. Najreálnejší príjem v 1. – 2. roku (odhad); dlhý predajný cyklus, treba ostať neutrálni.
2. **Fyzické veci z appky:** tlač Kartičky narodenia, album / fotokniha z Našich momentov – za emóciu sa platí prirodzene. Objednávka = samostatný
   tok so súhlasom človeka.
3. **Jednorazový nákup „plus“** (napr. albumy, exporty, šifrovaná záloha): jednoduchý a súkromný, ale pri malom trhu malý príjem – len v kombinácii.
4. **Predplatné** až keď pribudne trvalá služba (zdieľanie, synchronizácia, upozornenia). Pre porovnanie: Huckleberry ~120 USD ročne.
5. Sponzorovaný obsah len mimo zdravotných tém a jasne označený – riziko pre dôveru, skôr nie.

**Nerobiť:** predaj dát, reklamu pri zdravotných témach, sledovacie SDK, sľub „zadarmo navždy“ ani ceny pred rozhodnutím.

## 6. Kanály na získanie zákazníčok (SR)
1. Predpôrodné kurzy, pôrodné asistentky, duly, laktačné poradkyne – leták s QR a kódom; lacné, menší ale kvalitný dosah.
2. Skupiny mamičiek na Facebooku / Instagrame a menšie slovenské influencerky – pokojný tón, nie predaj.
3. Stránky o úradoch pre Google – pomaly rastie, nezávislé od sociálnych sietí.
4. Inštitúcie a siete: pôrodnice, mestá, lekárne a drogérie (leták s kódom) – vyššia dôvera, pomalé schvaľovanie.
5. App Store a Google Play po obalení – najväčší dosah; treba popis a kľúčové slová po slovensky.
6. Odporúčanie testerkami – najlacnejšie, ak sa mamy vracajú.

## 7. Čo zistiť v teraz bežiacom teste
1. **Aktivácia:** koľko pozvaných dokončilo inštaláciu a úvod a kde odpadli (iPhone a Android zvlášť).
2. **Návrat:** koľko sa vrátilo 3., 7. a 14. deň (len počty so súhlasom; súvisí s #22 – dotazník po 3 a 14 dňoch).
3. **Čo ťahá:** Plán a úrady, kruh, GuguChat alebo spomienky – rozhodne, čím sa Guguboo predstaví.
4. **Rozhovor:** „Čo ti chýbalo, aby si appku otvorila sama?“, „Čo by si urobila, keby appka zajtra zmizla?“, „Zaplatila by si? Za čo a koľko?“
5. **Súkromie a záloha:** rozumejú, že údaje ostávajú v telefóne, a je to pre ne dôvod? Uložila si niekto zálohu? Prišiel niekto o údaje?

## 8. Smer od Sama (4. 12.): celoeurópska appka v obchodoch
- **Krajiny:** Slovensko → Česko → ďalšie. Úrady a dávky rieši v každej krajine **miestny partner** (dodá a overí obsah, dátum overenia).
  Zdravotný obsah (NHS, CDC, WHO) je spoločný; bezpečnostné vety a núdzové čísla sú podľa krajiny.
- **Appka v App Store a Google Play** ako plnohodnotná appka. Výhoda navyše: appka z obchodu vie **upozornenia naplánovať priamo v telefóne**
  (bez servera a bez nového toku dát) – rieši bod 3.2 bez kompromisu so súkromím. Zároveň stabilnejšie úložisko a platby cez obchod.
- Zapísané v `rozhodnutia.md`.

## 9. Čo zlepšiť priamo v appke (orchestrátor – nielen obchod)
Obchod rieši, ako sa k appke mama dostane. Samotná appka má tieto medzery (zoradené podľa vplyvu):
1. **„Čo ma čaká“ nie je vidno.** Testerka chcela vedieť, čo ju čaká a čo má urobiť. Domov ukazuje kartu týždňa a jednu úlohu („Dnes stačí jedno“);
   Plán je v Rodine. Chýba krátky výhľad **„Najbližšie týždne“** – prehliadka, úrad, termín, čo príde vo vývoji – na jednom mieste. Toto je jadro
   hodnoty Guguboo a dnes je rozdrobené. (Väčšia zmena domova → prototyp a schválenie.)
2. **Dôvod otvoriť appku pred pôrodom je slabší** ako po pôrode (kruh s kŕmením a spánkom sa používa denne). Pred pôrodom: týždeň, Pohyby,
   Pitný režim. Viac overeného obsahu na každý týždeň (NHS „week by week“) a „Čo príde“ by dali dôvod vracať sa každý týždeň.
3. **Údaje:** PIN nešifruje, záloha je ručná, nie je synchronizácia medzi telefónmi. Pre platenú appku z obchodu je to základ dôvery –
   ochranná verzia (#24), šifrovanie, záloha jedným ťuknutím, neskôr voliteľná synchronizácia (server – rozhodnutie s Matejom).
4. **Partner:** appku majú používať mama aj partner, ale každý má vlastný telefón bez spojenia. Bez zdieľania stráca zmysel časť Rodina.
5. **Úvod:** pozývací kód + 3 otázky + povinný PIN. V obchode kód odpadne; povinný PIN hneď na začiatku je možné miesto, kde mamy odpadnú – zmerať v teste.
6. **GuguChat** často odpovie „Na toto zatiaľ nemám overenú odpoveď“ – môže sklamať. AI verzia ako navigátor po teste (podľa plánu).
7. **Základ pre Európu a obchod (technický dlh):** všetky texty sú napevno po slovensky v kóde (`v5-mobile.js` 655 KB, jeden súbor s mnohými
   vrstvami opráv; CSS s vynútenými pravidlami `!important`). Pred Českom treba: (a) **texty do jazykových súborov** (preklady), (b) **obsah krajiny** (úrady a dávky už sú v samostatných súboroch `guguboo-v2/content/life-admin-sk.js`, `dieta-sk.js` s kľúčmi `sk.*` a strážením zmien v zdrojoch – dobrý základ; zvyšok ako núdzové čísla, prehliadky a očkovanie ešte nie)
   ako dáta (úrady, sumy, zdroje, partner, dátum overenia, núdzové čísla), (c) rozdeliť veľký súbor na menšie časti, aby sa appka dala bezpečne
   rozvíjať a testovať. Je to najväčšia technická práca – oplatí sa ju spraviť **spolu s prechodom do obchodu**, nie potom.

**Odporúčané poradie:** test (merať) → „Najbližšie týždne“ (prototyp) → ochrana údajov a záloha → appka v obchode s upozorneniami v telefóne
+ jazyková a krajinová vrstva → Česko s partnerom → partner v appke (zdieľanie).

## Zdroje (overené 4. 12. 2026)
- [ŠÚ SR – narodení 2025 (noviny.sk)](https://www.noviny.sk/slovensko/1189162-statistiky-hovoria-jasne-pocet-obyvatelov-na-slovensku-opaet-klesol-porodnost-je-rekordne-nizka)
- [ČSÚ – počet narodených 2025](https://csu.gov.cz/csu/czso/pocet-narozenych-byl-loni-nejnizsi-za-poslednich-240-let)
- [Bebbo – UNICEF a ÚVZ (touchit.sk)](https://touchit.sk/bebbo-mobilna-aplikacia-unicef-pre-rodicov-deti-od-0-do-6-rokov/612345/)
- [Ahrefs – modrykonik.sk](https://ahrefs.com/top/modrykonik.sk) · [Semrush – BabyCenter](https://www.semrush.com/website/babycenter.com/overview/) ·
  [Digiday – BabyCenter](https://digiday.com/media/babycenter-blues-massive-millennial-publisher-growing-pains)
- [Huckleberry – ceny](https://huckleberrycare.com/pricing)
- [slovensko.sk – životná situácia Tehotenstvo](https://www.slovensko.sk/sk/zivotne-situacie/zivotna-situacia/_tehotenske/)

**Neoverené:** cena a model Pregnancy+ Premium; modely Flo, Kinedu, Emimino; počet slovenských prvorodičiek; poplatky obchodov (z cenníkov,
overiť pri registrácii). Návštevnosť konkurencie sú odhady tretích strán, nie oficiálne čísla.
