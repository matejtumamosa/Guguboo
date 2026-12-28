# Rozhodnutia

Najnovšie hore. Formát: dátum – kto – čo a prečo. Staršie rozhodnutia Samuela (28. 9. 2026) sú
v `guguboo-v2/docs/00-audit-a-plan.md`.

## 2026-12-28 – Product Lead (Master 4.11 – Prvé dni doma, variant A zapracovaný)
- Príprava → Doma: karta „Prvé dni doma“ (prvá veta; pod „Čo sa zmení“ 3 vety – NHS kŕmenie a spánok, slovensko.sk pediater; zdroje, „Overené
  28. 12. 2026“, „Guguboo informuje, neradí…“), potom „Kto s čím pomôže“ (Cesta z pôrodnice · Nákup · Varenie · Domácnosť a pranie · Návštevy,
  „Odškrtni, keď je dohodnuté.“), potom úvodná veta výbavy a výbava bez zmeny. „Dohodnúť pomoc po návrate domov“ odstránené z Dokladov
  (zoznam aj Plán); v Pláne → Doma je „Kto s čím pomôže“ (ten istý kľúč `v5-prenatal-help`, staré odfajknutie ostáva – v Príprave vtedy
  „0 z 5“, v Pláne ✓). Dlaždice: Doma „Prvé dni · pomoc · výbava.“, Doklady „Pediater · poisťovňa.“.
- Úloha „Priprav sa na prvé dni doma“ od 32. t. (okno `from: 32` = od 217. dňa ako ostatné úlohy), priorita 60 > zásoby 55.
- Kontrola obsahu (28. 12.): bez „ideálne“ (zdroj „by sa malo“) → „slovensko.sk uvádza lehotu do troch dní…“; „môže to byť každú 1 až 3 hodiny“;
  „NHS uvádza, že každé bábätko má vlastný rytmus…“; texty NHS uložené v `content/evidence/nhs/`. Nezaradené: veta o kŕmení z fľaše (NHS),
  Samo chce menej textu.
- Nezávislá kontrola kódu – opravené: úloha miesta na spanie / zásob a GuguChat otvoria Doma pri svojej skupine (Spánok, Prebaľovanie…),
  nie navrchu; rozbalené „Čo sa zmení“ ostane po odškrtnutí (riadky neposkočia); nadpis karty h3. **Rozhodol Product Lead (S3):** úlohu
  na domove splní už prvá dohodnutá vec – kto nepotrebuje všetkých 5 (napr. návštevy), nemá ju mať na domove každý deň; úloha Plánu sa
  odfajkne až celou skupinou. Otvorené pre Sama: dlaždica „Podpora pre mamu“ („Pomoc po návrate domov.“, pole „Kto mi môže pomôcť“) sa
  s „Kto s čím pomôže“ čiastočne prekrýva; Úrady majú pri pediatrovi ešte „Ideálne / Odporúčané do troch dní“ (`content/life-admin-sk.js`).
- Testy: sada „Kontrola 4.11“ (P1–P3: okno a poradie úlohy, splnenie, neskorý príchod v 35. a 38. t., 14 dní od 32. t. po jednej veci denne,
  pôrod v 34. t.; karta, skupina, 1 / 4 / 5 odškrtnutí, Doklady a Plán, zoznam pri skupine, noc, 320 × 568).

## 2026-12-28 – Samo (Brevo na testovanie netreba; nepreskakovať etapy)
- Samo: „na naše testovanie Brevo určite netreba“ – pozývacie kódy pošleme ručne. Brevo vzniklo v kóde 3. 12. (Master 4.6.5) a bolo zapísané
  ako rozhodnutie Mateja a Sama; Samo o ňom nevedel. Účet Brevo podľa Mateja (5. 12.) nebol založený.
- Samo: web na testovanie ešte nespúšťame a odosielanie nie je spracované – Claude nemá preskakovať etapy. Úlohy na spustenie testovania
  (telefón, Brevo, Ochrana súkromia, právnik) sú v `stav.md` oddelene, teraz sa nerobia.
- Kód v `netlify/functions/` ostáva bez zmeny (bez nastavení Brevo nič neodošle); čo s ním, sa rozhodne pred spustením testovania.

## 2026-12-28 – Samo (Web: údaje o prevádzkovateľovi, Ochrana súkromia v3 – návrh pre právnika)
- Samo k nálezom kontroly webu: údaje o firme z FinStatu, Brevo pozrieť, súkromie navrhnúť (pozrie právnik), drobnosti urobiť.
- **Ochrana súkromia → Kto sme** (§ 4 ods. 1 zákona č. 22/2004 Z. z., overené na slov-lex 28. 12.): doplnený zápis v Obchodnom registri
  (FinStat 28. 12.) a orgán dozoru SOI (§ 7 zákona; adresa zo soi.sk 28. 12.). Pätička webu: odkaz „Údaje o prevádzkovateľovi“.
- **Telefón zatiaľ nie.** Samo navrhol dočasne vymyslené číslo – Product Lead nesúhlasí: nepravdivý povinný údaj, číslo môže patriť cudziemu
  človeku. Kým firma nemá číslo, chýba (riziko: § 4 ods. 1 písm. c). Rozhodne Samo.
- **Brevo:** hlavička `X-Mailin-Track: 0` (`netlify/functions/_lib/spolocne.mjs`) nie je v dokumentácii Brevo; podľa Brevo sa sledovanie
  pri transakčnom e-maile nedá vypnúť pri jednotlivej správe, len anonymizovať v nastaveniach účtu. Veta „Bez sledovania otvorení a kliknutí“
  nahradená pravdivou. Neoverené: skutočné nastavenie účtu Brevo (pozrie Matej / Samo).
- **Súkromie v3 (návrh, pred širším spustením právnik):** e-mailová korešpondencia (účel, základ, 12 mesiacov), základ pri počasí a záznamoch
  servera Netlify, veta o automatizovanom rozhodovaní (čl. 22 GDPR). Drobnosti: licencia ikon Phosphor v kóde, `aria-live` pri chybách
  formulára, plocha 44 px pre „Preskočiť na obsah“ a „Ako začať“.
- Na `v2` (web.html, sukromie.html) a v PR do `main` (#47, čaká na Samov súhlas).

## 2026-12-28 – Samo (Prvé dni doma pred pôrodom – prototyp, variant A)
- Samo: „prvé dni doma by mali byť v predpôrodnej časti, aby prišli domov pripravení… možno delegovanie úloh na partnera… ukázať sa načas“.
  Prototyp `guguboo-master/prototyp-prve-dni.html` (varianty A a B, nezávislá UX kontrola zo snímky).
- **Samo: „odškrtnutie bez mien“ = variant A.** Príprava na pôrod → Doma: navrchu karta „Prvé dni doma“ (prvá veta, pod „Čo sa zmení“ 3 overené
  vety – NHS kŕmenie a spánok, slovensko.sk pediater), pod ňou „Kto s čím pomôže“ – 5 riadkov na odškrtnutie (Cesta z pôrodnice · Nákup · Varenie ·
  Domácnosť a pranie · Návštevy), potom výbava ako doteraz. Nahradí „Dohodnúť pomoc po návrate domov“ v Dokladoch. Úloha na domove
  „Priprav sa na prvé dni doma“ od 32. týždňa (predtým „Dohodni s blízkymi prvé dni doma“ od 35.), s prednosťou pred „Priprav prvé zásoby“.
- Nezvolené: variant B (meno ku každému riadku) – bez zdieľania s partnerom by mená boli len poznámka v jednom telefóne a išlo by o novú funkciu
  (Samo 21. 12.: „žiadne nové funkcie“). Mená sa vrátia so zdieľaním s partnerom. Čo treba mať = existujúca výbava, nič nové.
- Zapracovanie: Master 4.11 (texty karty pred zapracovaním skontroluje kontrolór obsahu; testy aj pre neskorý príchod a pôrod pred 37. t.).

## 2026-12-28 – Samo (Kontrola webu guguboo.com podľa 18 bodov; skill kontrola-webu)
- Samo poslal zoznam 18 bodov, čo má web spĺňať (čitateľnosť, popisky obrázkov, prístupnosť, tlačidlá, klávesnica, zásady ochrany údajov,
  cookies, analytika, služby tretích strán, súhlasy, len nevyhnutné údaje, povinné údaje o podnikaní, podmienky, vrátenie peňazí, miestne zákony,
  recenzie, licencie). Samo: „sprav globálny skill“ a „daj aj na VizitWeb“ – skill `kontrola-webu` je u Sama v `~/.claude/skills/` (všetky
  projekty). Podstata pre toho, kto ho nemá: tabuľka 18 bodov OK / chýba / netýka sa s dôkazom, nálezy V / S / N, tvrdenie o zákone len
  s oficiálnym zdrojom a dátumom overenia; prístupnosť (WCAG 2.2 AA, klávesnica) v prehliadači na 375 a 1280 px.
- Výsledok guguboo.com (2 agenti, overené orchestrátorom): prístupnosť a čitateľnosť OK; žiadna analytika ani cookies na webe (lišta netreba);
  vrátenie peňazí netýka sa. Nálezy: S1 ukážka zapisovala súkromný denník do telefónu (web sľubuje „nič sa neuloží“) – **Samo: „oprav ukážku
  webu“ → Master 4.10.2**; S2 chýbajú povinné údaje podľa § 4 ods. 1 zákona č. 22/2004 Z. z. (znenie od 28. 6. 2025, overené na slov-lex.sk
  28. 12.: obchodné meno a sídlo, DIČ pri platiteľovi DPH, e-mail a telefón, register a číslo zápisu, orgán dozoru) – čaká na údaje od Sama;
  S3 veta o Brevo „bez sledovania otvorení a kliknutí“ neoverená (overiť v zdrojovom kóde prijatého e-mailu s kódom); S4 medzery v Ochrane
  súkromia podľa čl. 13 GDPR (právny základ pri počasí a záznamoch servera, e-mailová korešpondencia, automatizované rozhodovanie); drobnosti
  (licencia ikon Phosphor na webe, živé chybové hlásenia formulára, odkaz „Ako začať“ 23 px). Prístupnosť podľa zákona č. 351/2022 Z. z.
  sa nevzťahuje na služby mikropodniku (§ 2 ods. 3, overené 28. 12.) – či je TUMAMOSA mikropodnik, neoverené. Zásady ešte nevidel právnik.

## 2026-12-23 – Samo (Web guguboo.com – druhá kontrola očami nováčika, PR #45)
- Nezávislý UX agent znova prešiel web, aj s ťukaním v živej ukážke. Samo: „urob všetky tri a zlúč“:
  1. Ochrana súkromia: miesta v appke podľa Master 4.7 – „☰ na domove → Vymazať všetky údaje“ a „(☰ na domove → Daj nám vedieť)“ (predtým Rodina).
  2. Pokyn nad ukážkou: „…ťukni na čokoľvek alebo sa opýtaj v hľadaní, napr. „Čo ma teraz čaká?““ – na termín kontroly GuguChat správne povie
     „nemám overenú odpoveď“ a nováčik si myslel, že nefunguje.
  3. Prepínač Tehotenstvo / S bábätkom prepne aj živú ukážku (?ukazka=pred|po).
- Nemenené: prihláška pre každého („Chcem sa zapojiť“) – odporuje rozhodnutiu „len pozvané“ (PR #43); „Pokojnú noc“ v ukážke (agent bol na webe po 22:00).
  Nepotvrdené: oznam „Uložené · Vrátiť“ nad hlavičkou GuguChatu (pri skúške sa skryl po otvorení okna).
- Nízke body (Samo: „rozhodni ty“ – Product Lead): **web sa nemení.**
  - „Zmažeme po skončení testovania, najneskôr do 12 mesiacov“ už pri prihláške je (agent to prehliadol).
  - Prosba nezverejňovať snímky ostáva len v Podmienkach (človek ich pri prihláške potvrdí); pri tlačidle by pôsobila ako zákaz a odrádzala.
    Ak ju chceme pripomenúť, patrí do e-mailu s kódom (netlify/functions/schvalit.mjs) – len po dohode, mení živý tok e-mailov.
  - Ľudia za Guguboo: na webe ostáva firma s adresou a IČO; mená a príbeh len ak ich Samo a Matej sami chcú zverejniť (nič nevymýšľať).
  - Právnické slová v Ochrane súkromia ostávajú: právny základ (čl. 6 GDPR) tam byť musí, „odtlačok“ je hneď vysvetlený („nie v čitateľnej
    podobe“); jednoduché zhrnutie je na webe pod „Viac“.

- Matej chcel, aby Claude prešiel web ako niekto, kto Guguboo vidí prvýkrát. UX agent (375 px): jasné, čo to je a pre koho; nejasné, ako appku
  získať (pozvánka / prihláška / kód), a kto za tým stojí.
- Samo: **testujú len pozvané (ako doteraz)** – web to povie hneď hore („Appku zatiaľ testujeme s mamami, ktoré sme pozvali.“); Testovanie
  „Máš od nás pozvánku? Pošli prihlášku – keď ju schválime, pozývací kód ti príde e-mailom.“ Otvorené prihlášky pre všetkých nie (zmena rozhodnutia + GDPR).
- Ďalej schválené: „Ťukneš na farebný diel kruhu (napr. Kŕmenie)…“, Ako začať „Najprv pridaj Guguboo na plochu, potom ho otvor odtiaľ a zadaj kód.“
  (dôvod pod iPhone), pätka „© 2026 TUMAMOSA s. r. o., Bratislava“ (údaje z Ochrany súkromia).
- GuguChat (Samo: „vysvetli ho niekde“): karta Čo v appke nájdeš – „Hľadanie v appke: opýtaj sa vlastnými slovami, ukáže ti, kde čo nájdeš. Nie je to
  umelá inteligencia.“ (3 riadky na mobile ako ostatné karty).
- Snímka domova v tehotenstve prefotená z aktuálnej appky (Samo: „rozhodni“ – Product Lead: áno, starý pozdrav bol v prvej obrazovke webu;
  skript ako 20. 12.: ukážka, 375 px, 2×, 10:40). Ostatné snímky bez zmeny.
- Súkromie pod „Viac“ jednoduchšie (Samo: „áno, nahraj a zlúč“, PR #44): „Tvoje zápisy z telefónu neodchádzajú. Von ide len toto:“; Daj nám vedieť
  = správa + pár technických údajov + číslo kódu; Počty používania vrátane témy odpovede v GuguChate (Product Lead nechal kvôli presnosti);
  „službe počasia“; nové verzie „ako každá webová stránka“. Open-Meteo, IP adresa a ~10 km ostávajú v celom znení sukromie.html.
  Okno Ochrana súkromia v appke ostáva podrobnejšie (názvy rovnaké). Samo: Matejovi to netreba posielať na kontrolu.

## 2026-12-23 – Matej, Samo (Web guguboo.com – texty pre návštevníka, ktorý appku nepozná)
- Matej (WhatsApp): web vidia klienti prvýkrát bez úvodu – „nastavuje sa na najmenej chápajúceho klienta“; živá ukážka je „mega pecka“, ale treba
  povedať, kam ťuknúť; „priamo z domova“ nie je jasné.
- Samo schválil: pokyn „Telefón nižšie je naozajstná appka – ťukni na čokoľvek. Ukážkové údaje, nič sa neuloží.“ (pokyn je na mobile aj počítači
  nad telefónom); karta Kŕmenie a spánok „… záznamy hneď na prvej obrazovke appky“. Nie „úvodná obrazovka“ (Úvod = prvé spustenie), „domovská“
  (plocha telefónu) ani „jedným ťuknutím“ (ťuk nič hneď neuloží, 20. 12.). `index.html` (main, PR #42) a `guguboo-master/web.html`.

## 2026-12-21 – agenti (Samo to nechal na nich) – Master 4.10.1: kedy „Označ, čo už máš vybavené“
- Prepočet príchodu v každom období (4.–40. t., bábätko 1.–360. deň) ukázal, že pravidlo 4.10 („aspoň 2 čakajúce úlohy“) dalo „Označ…“ aj v 13. t.
  a 1.–7. deň po pôrode, keď sa úlohy práve otvorili a nič sa ešte nedalo stihnúť – a rozhoduje sa natrvalo.
- Rozhodnutie (UX architekt, možnosť B): „Označ…“ len keď čakajú **aspoň 2 úlohy, ktorých obdobie začalo aspoň 14 dní pred príchodom** (`sinceDays`
  z `placement`, `CATCHUP_SINCE = 14`). Výsledok: 4.–14. t. a 1.–13. deň po pôrode úloha; 16.–40. t. a od 14. dňa bábätka „Označ…“; 180. deň a ďalej úloha.
- Protiargument: mama v prvých 13 dňoch po pôrode mohla niečo vybaviť vopred – appka sa pýta po jednej úlohe a „Označ…“ už nepríde; zmierňuje to
  Vybavené pri úlohe a veci hotové z údajov (kontakt, zoznamy). Ak by to vadilo, najmenšia úprava je 7 dní. Test: D3 (4.10).

## 2026-12-21 – Samo (Master 4.10: „Dnes stačí jedno“ – jedna vec na deň, tempo podľa termínov, neskorý príchod)
- Samo: „jedna vec na deň áno, ale aj podľa toho, v akej dobe sa prihlási“ – mesiac pred pôrodom treba viac za deň; po pôrode (napr. s mesačným
  bábätkom) môže mať veci hotové – nech si ich označí. Algoritmus (`GugubooJourney.homeToday`, journey-engine.js):
  - **Jedna vec na deň.** Po splnení „Na dnes hotovo“ / „Ďalšie ti ukážem zajtra“ (ak niečo čaká) alebo „Ďalšie, keď príde čas“; ťuk = Plán.
    Nový deň (polnoc, miestny čas) = ďalšia vec. Nič na teraz: „Na dnes hotovo“ / „Užívaj si deň“ (predtým „Hotovo · celý plán“; nie zápor „Nič
    netreba“); od 37. t. namiesto toho „Bábätko je na svete?“.
  - **Tempo:** úlohy podľa termínu (koniec obdobia úlohy, pred pôrodom najneskôr 37+0); k-tá najbližšia potrebuje k vecí za toľko dní →
    za deň max(1, ⌈k / dni⌉), najviac 3. Pri tempe 1 štítok „Dnes stačí jedno“, pri vyššom „Na dnes“ (sľub „stačí jedno“ by neplatil);
    druhá a tretia vec v ten deň „Ďalšia vec na dnes“. Počet za deň sa nikde neukazuje. Do limitu sa rátajú len úlohy tohto obdobia
    (nie nástroje a momenty – napr. 3 zápisy v kruhu po pôrode); deň splnenia = čas Vybavené, pri hotovom z údajov deň, keď to appka uvidí.
  - **Neskorý príchod:** keď pri prvom otvorení (nová používateľka aj prvé otvorenie 4.10) čakajú aspoň 2 úlohy, prvá vec je „Označ, čo už máš
    vybavené“ → Plán (Vybavené pri každej úlohe). V ten deň sa limit nepočíta (označené boli hotové skôr). Rozhodne sa až po načítaní úloh
    z Úradov (po pôrode sú to hlavne ony – napr. 30. deň).
  - Kedy je vec hotová: hotové z údajov (kontakt…) nemajú čas → zapíše sa deň, keď ich appka prvýkrát uvidí hotové (`journey.seen`); pri prvom
    spustení 4.10 sa len zapamätá, čo už hotové je. „Vrátiť ako nehotové“ ho zmaže. Plán, GuguChat (`next_best_action`) a „Neskôr“ (7 dní) bez zmeny.
- **Samo 21. 12. večer: „nechcem pridávať žiadne nové funkcie, ale treba myslieť, že každý používateľ sa prihlási v inom období“.** Doplnkové
  úlohy v prázdnych obdobiach a pripomienky (návrh UX agenta 21. 12.) sa teraz nerobia – v prázdnom období „Na dnes hotovo · Užívaj si deň“.
  O tom, kedy ukázať „Označ, čo už máš vybavené“, rozhodnú agenti podľa prepočtu príchodu v každom období (Samo to nechal na nich).
  Nezávislá kontrola (code reviewer): V1 (zápisy v kruhu uzavreli deň), S1 (poradie načítania Úradov), S2 (noc), S3/N6 (texty), S4 (test
  mesačného bábätka), N1, N3 – opravené; N2 (prah 2 úloh pre „Označ…“ aj pri novej v 13. t.) a N4 (rozdeliť `homeToday` na zápis a výpočet
  pred pripomienkami) – ponechané, rozhodne Samo / pri pripomienkach. GuguChat po Vybavené ďalej ponúkne „Ďalší krok“ (kto sa pýta, chce viac).
  Testy: sada „Kontrola 4.10“ (D1–D3).

## 2026-12-21 – Samo, Claude (Master 4.9.2: úloha dňa sa splní, GuguChat „ďalej“ a „hotovo“, pozdrav)
- Samov test na iPhone (4. t.): „Ulož kontakt na gynekológa“ ostala na domove aj po uložení kontaktu – formulár mal predvolený typ Pediater
  (úloha sa ráta len s typom Gynekológ / Pôrodnica, QA N2 4.2.5). **Pred pôrodom je predvolený Gynekológ, kým nie je uložený**, potom Pediater.
  Už uložený kontakt s typom Pediater sa nezmení (zmazať a pridať znova, alebo Vybavené).
- GuguChat: samotné „Ďalej“, „čo ďalej“, „ďalšia úloha“ → Plán (Teraz je dôležité). Krátke hlásenie „hotovo“, „mám to“, „kontakt mám uložený, čo ďalej“
  → „„…“ v appke ešte nie je označené ako hotové. Ak to máš vybavené, ťukni na Vybavené – ukážem ďalší krok.“ + Vybavené. Nie pri otázke, zápore,
  narodení, úradoch ani pri vete o inej veci (QA V1 – „Mám to ťažké“, „Mám to brať?“ ostávajú bez zmeny). Pri kontakte aj „Ráta sa kontakt s typom
  Gynekológ alebo Pôrodnica.“ (`doneHint` v journey-engine).
- Pozdrav cez deň (10–18 h): „Dnes si to môžeš vziať pomaly.“ → **„Pekne, že si tu.“** (ako ráno). Samo: nejasné, čo si vziať pomaly;
  „Pokojný deň.“ zamietnuté kontrolou (dvakrát „deň“ pod „Dobrý deň“). Samo môže zvoliť iný text.
- Otvorené (Samo): logika „Dnes stačí jedno“ po splnení (jedna vec denne, „Na dnes hotovo · Ďalšie ti ukážem zajtra“, doplnkové úlohy v prázdnych
  obdobiach) a pripomienky z tej istej logiky – návrh UX agenta 21. 12., čaká na rozhodnutie. Testy: sada „Kontrola 4.9.2“.

## 2026-12-21 – Samo (web: výzva „Vyskúšaj si appku“ nad živou ukážkou)
- Samo: upozorniť, že do telefónu v sekcii „Čo v appke nájdeš“ sa dá klikať a vyskúšať funkcie. Doterajší sivý popis pod telefónom nebolo vidieť
  (na počítači pod okrajom obrazovky). **Schválené („áno, daj na web“):** nad telefónom ikona `hand-tap` (Phosphor, MIT – rovnaká sada ako appka),
  „Vyskúšaj si appku“ (Montserrat 600 17 px) a „Ťukni na čokoľvek v telefóne. Ukážkové údaje, nič sa neuloží.“ (15 px sivá); popis pod telefónom preč.
  Bez pilulky a blikajúcej bodky (web bez AI šablóny).
- Výraznejšia možnosť ostáva v zálohe: karty vľavo by otvorili funkciu v telefóne – web by tým závisel od vnútorného kódu appky (`openFeature`).
- Sivý posuvník v ukážke na počítači (Samo: „ak nie je v appke, nemá to tu čo hľadať“): na telefóne ho appka nemá (len krátky systémový ukazovateľ
  pri posúvaní). Ukážka na webe teraz otvára `app.html?ukazka=pred&frame=1` – rovnaký režim ako rámček telefónu (`html.v2-in-frame`, Samo 10. 11.).

## 2026-12-21 – Samo (AI v GuguChate až po teste, „AI vyberá, nepíše“)
- Samo sa pýtal, či dať do GuguChatu AI a či sa dá nastaviť, aby neradila. **Rozhodnutie (Samo „áno, zapíš“): počas testu nie; po teste len ako
  navigátor.** Potvrdzuje pravidlo „AI verzia GuguChatu až po testoch, hlavne ako navigátor“.
- Dôvody: otázky o tehotenstve a bábätku sú zdravotné údaje (GDPR, osobitná kategória) – AI by ich posielala poskytovateľovi = nový tok údajov
  (súhlas, zmluva so spracovateľom, nové texty o súkromí; schvaľuje Matej); web aj appka testerkám sľubujú „GuguChat nie je lekár ani umelá
  inteligencia“; kľúč nesmie byť v appke (Netlify Function, limit otázok, ochrana pred zneužitím).
- Princíp **„AI vyberá, nepíše“**: kontrola núdze E0 a pravidlá bežia v telefóne pred akýmkoľvek odoslaním; AI len pochopí otázku (aj s preklepmi,
  bez diakritiky) a vyberie z uzavretého zoznamu – funkcia appky, overený článok alebo „Na toto zatiaľ nemám overenú odpoveď.“; text, ktorý človek
  vidí, je vždy z overeného obsahu so zdrojom a dátumom. Pokyny modelu samé nestačia (nikdy nie 100 %). Pred vydaním sada skúšobných otázok
  (lieky, dávky, diagnózy, príznaky, núdza, pokusy obísť pravidlá).
- Najsilnejší argument proti AI vôbec: dnešný GuguChat je bezpečný, zadarmo a nič neposiela. Počas testu sledovať (počty používania), na čo sa
  mamy pýtajú a kde dostanú „nemám overenú odpoveď“ – podľa toho po teste rozhodnúť, či stačí rozšíriť pravidlá. Cena API = za otázku (malý model
  stačí), presne sa spočíta z aktuálneho cenníka pri návrhu.

## 2026-12-21 – Samo (web bez „Stiahni aplikáciu“; náhľad odkazu)
- **Na webe nie je tlačidlo „Stiahni aplikáciu“** (Samo sa pýtal, rozhodol „ok, zapíš“): appka nie je v App Store ani Google Play – nie je čo
  stiahnuť a web nesľubuje, čo appka nemá; bez pozývacieho kódu by bola slepá ulička (Matej 3. 12.: na webe ani „Otvoriť appku“); na iPhone
  by kód zadaný v Safari pred pridaním na plochu v appke na ploche chýbal (rozhodnutie 2. 12. – „Mám pozývací kód“ vedie na Ako začať).
  Pozvaná mama má odkaz v e-maile a postup v „Ako začať“. **Keď bude appka v obchodoch, pridáme oficiálne odznaky App Store / Google Play.**
- **Náhľad odkazu** (značky `og:` a `twitter:card`, obrázok `guguboo-master/web-og.jpg` 1200 × 630 – logo, nadpis úvodu, dva telefóny s appkou
  v kruhu): pozvánky posiela tím osobne cez správy, bez náhľadu sa ukázal holý odkaz. Žiadny nový tok údajov.
- **Ľahká kontrola namiesto plného auditu** (Samo: „áno, všetky tri“): QA tester + UX copywriter (~240 tis. tokenov). Opravené: veta „Appku môže
  používať aj partner“ preč (podmienky: kód len pre teba; test len mamy), spätná väzba dobrovoľná („kedykoľvek nám môžeš napísať“), pri prihláške
  „Pozývací kód už máš? Prihlášku netreba – pozri Ako začať“ (pozvánka ≠ kód), krok „Pošli prihlášku“ (nie „Prihlás sa“ – znie ako účet),
  „zmažeme najneskôr do 12 mesiacov“ ako v súkromí; v podmienkach doplnený dátum účinnosti 20. 12. 2026 (deň zverejnenia na main) a veta pre núdzu
  doslovne E0 z `g2-safety.js`. `sukromie.html` ide do samostatnej úlohy (zoznam v `stav.md`).

## 2026-12-21 – Samo („Mám pozvánku“ k hlavnému tlačidlu)
- „Mám pozvánku“ už nie je v lište vpravo hore, ale ako druhé tlačidlo pri „Pozri, čo appka vie“ (sklo: priesvitné s bielym obrysom, bez 3D tieňa –
  hlavné tlačidlo ostáva biele). Na počítači vedľa seba (pod sebou by dve tlačidlá rôznej šírky pôsobili nevyvážene), na mobile pod sebou.
  Dôvod: na web teraz chodia hlavne pozvané mamy (nábor posiela tím osobne), vstup pre ne má byť pri hlavnom kroku. Vstupy na test ostávajú dva:
  „Mám pozvánku“ (prihláška) a „Už máš pozývací kód? Ako začať“. Lišta má len logo.
- **Rozloženie textov webu** (Samo: „aby to bolo graficky pekne“ – osamotené „zápisy.“ na riadku): odseky `text-wrap: pretty` (bez osamoteného
  slova), nadpisy a „Viac“ `balance`, odsek v `main` najviac 62ch (~70 znakov); nezlomiteľná medzera po jednopísmenových predložkách a spojkách
  (a, i, o, u, v, z, s, k), pred pomlčkou „–“ a medzi číslom a jednotkou – ako `g2NbWrap` v appke, na webe priamo v texte (`&nbsp;`).
  Nový text na webe písať rovnako.

## 2026-12-21 – Samo (úvod webu: medzery, text vyššie, okraj kruhu, prepínač)
- Samo na živom webe (počítač aj iPhone): prepínač „trošku blízko“ telefónu (na počítači 3 px, kruh zasahoval pod prepínač), na počítači
  „moc voľného miesta“ nad nadpisom (~200 px – text bol v strede vedľa vysokého telefónu, na každej šírke, nielen na väčšom monitore),
  „raster mi vadí“ (rozmazaný vnútorný okraj kruhu, prechod masky ~4 px), „pohrať sa“ s prepínačom Tehotenstvo / S bábätkom, na mobile
  veľa prázdna pod bielym oblúkom. Pri overení 20. 12. som medzery na počítači prehliadol – chyba orchestrátora.
- Riešenie: na počítači text hore (`align-items: start`), prepínač a telefón od vrchu, odstup prepínača 30 px (mobil) / 40 px (počítač),
  kruh s ostrým okrajom (±0,5 px), na 320 px užší kruh (inak orezaný), oblúk na mobile 56 px a sekcia pod ním bez horného odsadenia,
  biely rámik fokusu na tmavej ploche.
- Prepínač: prototyp `prototyp-web-prepinac.html` (A sklo · B biela s plnou fialovou · C záložky). **Dizajnér (nezávisle) vybral A** – priesvitný
  pás s obrysom, vybraná voľba biela s tmavým textom, Montserrat 600: stav nesie výplň, nie len farba; B by na mobile dala druhú veľkú bielu
  pilulku pod bielym tlačidlom („nálepka“), C vyzerá ako navigácia stránky. Ikony k voľbám nie – appka nemá ikonu „Tehotenstvo“ (brucho = Pohyby
  a Kontrakcie, jedna vec = jedna ikona).

## 2026-12-20 večer – Samo (web = domovská stránka appky; testovanie len pre pozvané)
- **Web guguboo.com je domovská stránka appky a zároveň miesto pre pozvané testerky.** Nábor posiela tím sám (osobné pozvánky); náhodní
  návštevníci sa na test nemajú hlásiť – úvod preto nevyzýva „Zapojiť sa do testovania“ ani „Chcem vyskúšať“, test je nenápadný vstup pre pozvané.
  Formulár prihlášky ostáva (Samo potvrdil: pozvané dostanú odkaz na web, prihlásia sa, tím schvaľuje a posiela kód – `testovanie-prihlasky.md`).
  Náhodný návštevník si appku len pozrie – žiadny zber e-mailov ani „daj mi vedieť“ (bol by to nový tok údajov).
- Úvod D po nasadení (PR #33): **veta nad nadpisom preč** („Pre budúce mamy a mamy s bábätkom“ – netreba); **logo v bielej tabletke „hrozné“**,
  biele logo na svetlofialovej s bielym okrúhlym písmom **„ako reklama na Milku“**; smer: **„skôr sa s písmom pohrať“**, nie ďalší odtieň pozadia.
- **Samo nechce riešiť detaily dizajnu** („máme agentov na vytvorenie super stránky“): návrh robí UI dizajnér (3 smery), výber hodnotitelia,
  Samo dostane jeden hotový výsledok na áno / nie (PR).
- **Výsledok:** prototyp `prototyp-web-pismo.html` (A tmavá fialová, B krémová + Montserrat, C rozdelená plocha). Dizajnér odporučil A, UX hodnotiteľ A,
  produktový B (svetlá – riziko „prázdne“, ktoré Samo 2× zamietol). Rozhodol orchestrátor: **A + nadpisy celej stránky Montserrat 600** (písmo appky –
  biele okrúhle Nunito 800 bolo súčasťou dojmu „Milka“; Samo: „pohrať sa s písmom“). Logo plnofarebné na tmavej fialovej; úvod: „Pozri, čo appka vie“ +
  „Už máš pozývací kód? Ako začať“, v lište „Mám pozvánku“ (dva vstupy pre pozvané namiesto troch – podmienka oboch hodnotiteľov); sekcia #zapojit
  „Testovanie Guguboo“ pre pozvané; z úvodu a popisu stránky preč „Počas testovania zadarmo“. Web nesľubuje test náhodným návštevníkom.

## 2026-12-20 – Samo (úvod nasadeného webu: „prázdna prvá strana, nudná, červené písmo hrozné, chceme fakt super web“)
- Nový web je od 20. 12. na guguboo.com (PR #32). Samo po nasadení zamietol vzhľad úvodu: **ružový druhý riadok nadpisu (`#d4627d`) už nie**
  (predtým schválený), prázdna pravá polovica na počítači a na mobile bez appky na prvej obrazovke.
- Prototyp `guguboo-master/prototyp-web-uvod.html` – 3 varianty, texty bez zmeny: **A** telefón s appkou (tehotenstvo) v kruhu vo farbách kruhu
  appky, fialový riadok; **B** dva telefóny (tehotenstvo → bábätko), broskyňové zvýraznenie; **C** fialová plocha značky, biele písmo, broskyňový riadok,
  biele tlačidlo, telefón s appkou (bábätko). Nezávislý UI kontrolór odporučil C.
- **Samo: web nesmie vyzerať ako od AI** („hlavne tie podčiarknuté nadpisy“) – platia jeho pravidlá z VizitWebu (24. 11.), teraz globálny skill
  `web-bez-ai-sablony` a súhrn v `dizajn.md` (Web guguboo.com). **B vyradený** (zvýraznenie „fixkou“). A aj C upravené: nadpis jedným tónom
  (bez farebného druhého riadku), nad nadpisom text s čiarou „Pre budúce mamy a mamy s bábätkom“ namiesto štítkov (štítok „Aj pre partnera“
  z úvodu preč – testujú mamy), C bez rozmazanej žiary.
- Samovi sa páčia A aj C; **výber nechal na skupine agentov** (cieľová skupina, identita značky – „či tá fialová môže fungovať“).
  Výsledok: UX architekt **A**, UI dizajnér (značka) **A**, produktový stratég C → **A** (svetlé a pokojné ako appka, logo a zvyšok webu sú
  pastelové; celoplošná fialová by z akcentu urobila plochu – „iná značka“). Do A doplnené podmienky skupiny: prepínač „Tehotenstvo / S bábätkom“
  nad telefónom (skutočné snímky appky – nájde sa aj mama s bábätkom), sýtejší kruh vo farbách kruhu appky, väčšie logo, vybraný stav prepínača
  svetlý (plná fialová len na hlavnom tlačidle). **Fialová ako plocha:** jeden pás nižšie (prihláška), nie celý úvod – návrh pri úprave zvyšku webu.
- **Samo: „biela mi príde prázdna“, páči sa mu fialová s farebnými prechodmi; výber nechal na odborníkoch.** Pribudli C (fialová s rozmazanou
  žiarou – v rozpore s jeho pravidlom) a D (fialová s kruhom vo farbách kruhu appky, bez rozmazania). Druhé kolo tých istých troch agentov:
  **D 3 : 0** (C vypadol pre žiaru). Zapracované podmienky: prepínač Tehotenstvo / S bábätkom aj v D (predvolené tehotenstvo), presná farba
  značky `#5f4fb1` → `#6a58c6` (bez modrého nádychu), logo v bielej tabletke väčšie. Ďalej: biely oblúk = farba sekcie pod ním (`#fff`),
  nižšie jeden fialový pás (prihláška), aby úvod nepôsobil ako iná stránka. **Samo schválil D na web („Áno, daj D na web“).** Kontrola značky
  pred PR: pás prihlášky – biely text, čísla krokov biele kolieska s fialovým číslom (pôvodné priehľadné ≈ 4 : 1); menšia medzera pod úvodom na počítači.
- **Skills (Samo 20. 12., pravidlo pre všetky projekty):** skill pridaný do jedného projektu má Claude používať všade – všeobecné skills
  globálne (`~/.claude/skills/`), v projekte len skills s predponou projektu; zapísané v Samovom globálnom `CLAUDE.md`.

## 2026-12-20 – Product Lead (stavba nového webu podľa `prototyp-web-ac.html`, schválené a nasadené – PR #32)
- **Písmo Nunito** stiahnuté z Google Fonts (v32, latin + latin-ext, 75 kB) so Samovým súhlasom – `fonts/nunito.css`, licencia `fonts/OFL-nunito.txt`.
- **Ukážky appky = skutočné snímky** v ukážkovom režime (`web-ukazky/*.webp`, 375 px, 2×, denný čas 10:40) + jedna živá appka (Čo v appke nájdeš).
  Kde by snímka v malom telefóne bola nečitateľná (Sprievodca, Súkromie), je čitateľný **výrez z appky** s popiskom „Výrez z appky: …“.
- **Zdravotná ukážka na webe len s vetou doslovne zo zdroja:** Sprievodca ukazuje tému „Brucho a panvové dno“ (obe vety v NHS), nie Prsia – tam veta
  o príznakoch v zdroji nie je (oprava v appke je samostatná úloha).
- Texty podľa appky: okno zo stredu kruhu = **Dnes** (nie „Náš deň“); „Tvoje **zápisy** ostávajú u teba“ (nie „údaje“ – meno a e-mail z prihlášky
  máme); zoznam „Z telefónu odchádza len toto“ má všetkých 5 položiek s názvami z appky; Poslať prehľad blízkym „po pôrode“; ťuk neukladá hneď
  („priamo z domova“ namiesto „jedným ťuknutím“ v karte Kŕmenie a spánok); otázka o partnerovi z Otázok preč (2. 12. – testujú mamy).
- „Už máš pozývací kód? Ako začať“ pod tlačidlom v úvode (pravidlo z 2. 12.) – vedie na postup pridania na plochu, nie do appky.

## 2026-12-20 – Samo (smer nového webu, návrh – ešte neschválený na nasadenie)
- Web má byť prezentácia appky: pochopiteľná, hravá a upokojujúca, málo textu, informácie v sekciách. **Prvky webu identické s appkou** (ikony
  z `iconPaths`, karty, farby oblastí, názvy) – nekreslia sa nanovo; ukážky appky radšej živá appka v ukážke (`?ukazka=`) alebo skutočné snímky.
- **Ovocie len kreslené (`baby-figure.js`) a len na karte týždňa** – nikdy fotka ani ovocie ako ikona či dekorácia („nie predajňa ovocia“).
- Prototyp B s písmom appky zamietnutý; smer „medzi A a C“, detaily nechal Samo na UI dizajnérovi: písmo **Nunito** (Fredoka nemá
  slovenské znaky, Montserrat pôsobí na webe chladnejšie). Na ostrom webe písmo z vlastného servera.
- Kontakt webu a upozornení ostáva `feedback@tumamosa.com` (skupina; členovia founders@, samuel@, matej@), nie founders@.

## 2026-12-20 – Samo (spustenie úvodnej stránky na guguboo.com, PR #30)
- Na guguboo.com ide nová úvodná stránka (`guguboo-master/web.html` ako koreňový `index.html`, bez `noindex`) **spolu s appkou Master 4.9.1**
  v `guguboo-master/` – živá ukážka v telefóne potrebuje Master; appku chráni pozývací kód. Stará V1 v koreni ostáva bez zmeny.
- Dátum účinnosti v `sukromie.html` = deň zlúčenia (doplní sa pri zlúčení; PR je dovtedy rozpracovaný).
- **Zverejniť bez kontroly právnikom** (Samo, po upozornení na riziko GDPR pri zbere e-mailov testeriek); úloha #20 ostáva otvorená.
- PR #30 nahrádza zastaraný PR #8 (Master 2.7). Pred zlúčením: Form detection a premenné Brevo / kódov pre Production na Netlify.

## 2026-12-05 – Matej (náhľad webu – opravy faktov, #16)
- Issue #16 opisovalo nový web, ktorý Samo 3. 12. zamietol – sekcie beta pruh, Ako prebieha test, Časté otázky a `zacat.html` na náhľade nie sú.
- V pôvodnom náhľade (`web.html`) opravené len nepravdivé fakty (dizajn bez zmeny): Súkromie – von ide aj „Daj nám vedieť“ a počty so súhlasom
  (nie „jediná výnimka je počasie“); kruh pred pôrodom podľa appky (Pohyby + vybrané diely, od 36. t. pribudnú Kontrakcie); stred kruhu ťuknutím
  otvorí okno merania (neukončí ho); návod na plochu „☰ → Záloha a appka“. `sukromie.html`: Umami – uloženie v EÚ (Frankfurt), dodávatelia v USA,
  štandardné zmluvné doložky; súhlas sa mení „☰ → Počty používania“. Na guguboo.com až po Samovom schválení.
- Otvorené pre Mateja: lehota zmazania mena a e-mailu z prihlášky na webe („po skončení zmažeme“) a „približne 14 dní“ na webe.

## 2026-12-05 – Matej (Umami Cloud a Netlify Forms zapnuté)
- **Umami Cloud:** účet firmy, plán Hobby (zadarmo, 100 tis. udalostí mesačne, 1 web, uchovanie 6 mesiacov), **dátový región EU (Frankfurt)** –
  overené v nastaveniach účtu, nedá sa zmeniť. DPA Umami sa prijíma používaním účtu (bez podpisu), obsahuje štandardné zmluvné doložky EÚ.
  Mimo regiónu môžu byť CDN, bezpečnosť, podpora a prevádzkové logy (dodávatelia v USA – AWS, Cloudflare, Axiom). ID webu je v `app.html` (Master 4.9.1).
- Texty o súkromí: presné je „štatistiky sú uložené v EÚ (Frankfurt)“, nie „všetky údaje v EÚ“. Či a ako zmeniť text súhlasu a zásad, rozhodne Samo
  (dovtedy platí „počty bez mena“ bez „v EÚ“).
- **Netlify Forms:** Form detection zapnutá, upozornenia idú na firemnú skupinovú adresu (potvrdená v Netlify). Formuláre `testerky`
  a `guguboo-feedback` zaregistrované z deployu `v2`; guguboo.com (`main`) ich zatiaľ nemá.

## 2026-12-04 – Samo (smer: celoeurópska appka, appka v obchodoch)
- **Guguboo má byť celoeurópske:** začíname Slovenskom, potom Česko, potom ďalšie krajiny. Úrady a dávky sú v každej krajine iné – riešenie
  podľa Sama: **spojiť sa s partnerom v danej krajine** (dodá a overí miestny obsah). Zdravotný obsah (NHS, CDC, WHO) je spoločný.
- **Smer: plnohodnotná appka v App Store a Google Play** (dnes len PWA cez prehliadač).
- Dôsledok (orchestrátor): appka dnes nemá jazykovú ani krajinovú vrstvu – texty sú napevno po slovensky v kóde (`v5-mobile.js` 655 KB,
  `guguchat.js`), úrady a dávky sú už v samostatných súboroch `sk` (`guguboo-v2/content/`), ale núdzové čísla (155 / 112), prehliadky a zdroje sú napevno slovenské. Pred Českom treba oddeliť texty (preklady) a obsah krajiny (úrady, sumy,
  zdroje, núdzové čísla, partner a dátum overenia). Podklad: `znalosti/zhodnotenie-trhu-2026-12-04.md`. Kedy a ako, rozhodne Samo (s Matejom pri dátach).
- **Priorita Sama: appka má posielať upozornenia** (testerka: „čo ma čaká, čo mám urobiť, upozornenie v správnom čase“). Možnosti a návrh bez
  údajov na serveri: `znalosti/odporucanie-vyvoj-2026-12-04.md` – rozhodnú Samo a Matej spolu (nový tok dát, GDPR).

## 2026-12-04 – Samo (Master 4.9: navigácia „Plocha + Knižnica“ – záložka = čo je teraz, Všetko = všetky funkcie)
- **Problém (Samo):** Všetko (úchyt lišty) obsahovalo to isté ako záložky Bábätko / Mama / Rodina, nešlo až hore a v Mame bola navrchu veľká karta
  Čas pre teba. **Model ako iPhone** (Samo: „plocha ukazuje vybrané appky a Knižnica appiek všetky – toto je správne smerovanie“; „jednoduchosť nájdenia
  aplikácií je dôležitá funkcia, lebo ich je veľa“). Prototyp `prototyp-vsetko.html`, schválená varianta P1 + podmienená kartička.
- **Záložka = plocha:** 4–6 vecí dôležitých v tomto období (redakčný výber, nič nehodnotí) + posledný riadok **„Všetko v Bábätku / Mame / Rodine ›“**
  (otvorí Všetko s touto skupinou navrchu a rozbalenou). Zoznamy v `g2HubIds` (`v5-mobile.js`):
  po pôrode Bábätko: Denné záznamy, Starostlivosť, Zdravotná knižka, Tvoj mesiac + Spánok a zvuky (do 4 mesiacov) alebo Aktivity (od dovŕšených 4 mesiacov);
  Mama: Čas pre teba, Pitný režim, Nálada a spánok, Telo po pôrode; Rodina: Plán, Kalendár, Úrady a doklady, Naše momenty, Nákup.
  Pred pôrodom Bábätko: Tvoj týždeň, Pohyby, Otázky pre lekára, Tehotenská knižka, od 37. t. Bábätko je na svete; Mama: Čas pre teba, Pitný režim,
  Nálada a podpora, Tvoje telo, Čo je bežné, od 20. t. Príprava na pôrod; Rodina: Plán, Kalendár, **Úrady a doklady** (doplnené po kontrole UX –
  materské a doklady sú pred pôrodom hlavná téma; inak by mala Rodina od 14. t. len 3 položky), Nákup, do 14. t. Oznámiť tehotenstvo.
- **Kartička „Kontrola po pôrode“** v Mame len v 28.–55. dni (5.–8. týždeň), termín = narodenie + 42 dní: „o N dní · D. M.“, od 42. dňa
  „6 týždňov po pôrode · D. M.“ (nie „dnes“ ani „pred N dňami“ – termín slúži na načasovanie, nepôsobí ako zmeškaný). Mimo okna je Kontrola vo Všetko.
- **Všetko = všetky funkcie, vzhľad ako v 4.8.1:** knižnicu z prototypu (pole hľadania, fialové návrhy, mriežka 3 stĺpcov, zbaliteľné skupiny) Samo
  po ukážke v appke zamietol („menu je neprehľadné, návrhy sa dizajnovo nehodia, pôsobí to neupratane“ – „v 4.8.1 to bolo prehľadnejšie a krajšie“).
  Ostáva zásuvka 4.8.1 (dlaždice v 2 stĺpcoch, ikona vo farbe oblasti + názov, nadpisy skupín s ikonou, pätka Kontakty na pomoc a Nastavenia
  a profil, bez „Naposledy“). Z 4.9 ostáva: „Všetko v X ›“ dá skupinu X navrchu, výška do 92 % obrazovky s horným bezpečným okrajom, krok späť vráti
  Všetko v rovnakom poradí a na to isté miesto (len v pamäti). Hľadanie ostáva na domove a v GuguChate. Nič sa nestratilo (test V1 porovnáva so zoznamom 4.8.1).
- **Mama pred pôrodom ostáva so 6 položkami** (Samo nechal na agentoch; rozhodol orchestrátor): UX navrhol jednu odobrať (podobnosť so skupinou Mama
  vo Všetko), ale na 375 × 667 je obsah o ~140 px vyšší ako obrazovka – ani bez jednej položky by sa „Všetko v Mame“ nezmestilo bez posunutia.
  Záložka sa smie posúvať (pravidlo „bez posúvania“ platí pre domov); Všetko je vždy aj cez úchyt lišty.
- **Čas pre teba** v Mame = jeden riadok: názov a tri čipy Oddych · Telo · Opora (bez „Malá chvíľa“); na 320 px názov nad čipmi.
- **GuguChat:** vety o mieste funkcie podľa novej navigácie („… nájdeš vo Všetko v skupine Mama“); tlačidlá „Jedlo a pohyb“ a „Kontrola po pôrode“
  otvoria časť Mamy priamo (`GugubooV5.openMamaSection`) – predtým ťukali na riadok záložky, ktorý už nie je (Kontrola V1).
- Čo je nové: záznam „Verzia 4.9“. Ikona „Všetko v …“ = `grid` ako v prototype (rovnakú majú Albumy).
- Nezávislá kontrola: Code Reviewer (V1 tlačidlá GuguChatu, S texty GuguChatu a kartičky), QA v prehliadači (bez V; S1 fokus po návrate do Všetko
  sa nepodarilo zopakovať – fokus je na nadpise), UI dizajnér (bez V), UX architekt (Úrady v Rodine pred pôrodom, texty GuguChatu).
  Nechané na neskôr: Kartička narodenia len v Pláne a v hľadaní (UX S1, ako pred 4.9), Oznámiť tehotenstvo nie je dlaždica vo Všetko (ako pred 4.9),
  úchyt zásuvky je prvý v poradí Tab (ako pred 4.9). Testy: sada „Kontrola 4.9“ (V1–V9).

## 2026-12-04 – Samo (Master 4.8.1: pohlavie bábätka po pôrode povinné, Jazyk na jednom riadku)
- **Pohlavie bábätka:** pred pôrodom nepovinné – prázdna voľba „Zatiaľ nevieme“ (predtým „Nechcem uviesť / zatiaľ nevieme“, na telefóne orezané);
  **po pôrode povinné** (Samo: „každý by mal vyplniť, či má chlapca alebo dievča“) – Dievčatko / Chlapček: v Profile bábätka po pôrode („Vyber…“,
  bez výberu sa neuloží), v okne „Bábätko je na svete“ (predvyplnené z tehotenstva) a v úvode po pôrode pri menách (Pokračovať neaktívne, kým
  nevyberie; schválené zo snímok). Veta pri chybe: „Vyber, či je to dievčatko alebo chlapček.“ Testerky bez pohlavia sa vyzve pri ďalšom uložení profilu.
  Pohlavie mení len slovné tvary (kartička „Narodila sa / Narodil sa“, moment „Bude to dievčatko“); staré témy `theme-boy/girl` na vzhľad Master
  nemajú vplyv (overené: 0 rozdielov farieb na domove, v Mame a v profile). Odporúčanie nechať po pôrode nepovinné (menej údajov) Samo nezvolil.
- **Jazyk** v Nastaveniach a profile: podnadpis na 375 px na jednom riadku (na 320 px smie mať dva – text sa nemení).
- Nezávislá kontrola: Code Reviewer (S1 – starý formulár „pred pôrodom“ po zápise pôrodu by pohlavie zmazal → profil sa prekreslí a starý formulár
  sa neuloží), QA v prehliadači bez V/S; šípky vo voľbe v úvode, `aria-required` / `aria-invalid`. Testy: sada „Kontrola 4.8.1“ (J1, M1, P1–P4).

## 2026-12-04 – Samo (ďalšie nástroje pre Claude Code, overenie tímu, šifrovanie PIN-om)
- **Overenie tímu (fáza 3):** konfigurácia sa načítala (agenti, 10 skills, QA bez Bash), zákazy blokujú (aj `sh -c`, `env`, `git -c`, `--force-with-lease`),
  bežný push do `v2` prejde. Tri skúšobné úlohy vo vetve `faza3-skusky` (Jazyk, Pohlavie, špecifikácia šifrovania) – nezávislé kontroly našli skutočné
  chyby (text v rozpore so schváleným prototypom; možná strata údajov pri šifrovaní). Výsledky sú základ na porovnanie pri ďalšom meraní.
- **Nástroje (audit 4. 12., Samo schválil):** **Ponytail** len ako 5 viet vlastným znením v `incremental-implementation` (bez pluginu, hookov a panela);
  **RTK, Caveman, OmniRoute neprevzaté** – RTK vie obísť naše zákazy a skracuje diffy; Caveman a OmniRoute vypínajú Remote Control a posielajú
  alebo ukladajú dáta; OmniRoute z poslaného odkazu (`Zyndaai/OmniRoute`) je podozrivá kópia, originál je `cheaper-inference/OmniRoute`.
  Dôvody v `.claude/skills/THIRD_PARTY.md`.
- **Zákazy s hviezdičkou na začiatku** (`*git push *main*`, `*git * push *main*`…), aby ich neobišli obaly. Push do `v2` ako samostatný príkaz.
- **Šetrenie tokenov podľa merania** (`tim.md`): najdrahší je veľký kontext (2,73 mld. tokenov opakovaného čítania vs. 4,3 mil. odpovedí) → nová relácia
  pre väčšiu úlohu, čítanie po častiach, ťažké čítanie agentom, menej snímok, stručnosť bez skracovania varovaní. Skripty: `.claude/tools/meranie-*.ps1`.
- **Šifrovanie PIN-om (#24):** počas testu sa formát údajov ani PIN-u nemení; najprv **ochranná verzia** (stará otvorená karta, nejasné stavy, plná pamäť –
  nesmú zmazať údaje). Špecifikácia a jej kritika lokálne v `guguboo-v2/docs/master/sifrovanie-pin-spec.md`. Otvorené: vlastná subdoména pre appku,
  úprimnejší text o sile 4-ciferného PIN-u v zásadách (Matej).

## 2026-12-04 – Samo (AI tím v Claude Code: agenti, skills, zákazy a kratšie pravidlá)
- **Samo** chcel posunúť vývoj na úroveň profesionálneho tímu a preveriť Agent Skills (addyosmani/agent-skills). Po audite (fáza 1) schválil:
  - **Nie celý plugin, ale 8 skopírovaných skills** na overenej verzii 0.6.19 (commit `57d90c8`, MIT): code-review-and-quality, doubt-driven-development,
    debugging-and-error-recovery, incremental-implementation, planning-and-task-breakdown, interview-me, security-and-hardening, accessibility-engineering.
    Celý text skontroloval `guguboo-security-privacy` (bez skrytých pokynov); konfliktné miesta upravené a označené „Guguboo“ (bez npx, externých AI,
    priebežných commitov a súborov v repe). Plugin by mal 26 skills pre projekty s npm / CI, príkazy kolidujúce so vstavanými a agentov bez obmedzení.
    `frontend-ui-engineering` vyradený (React, Tailwind, protirečí `dizajn.md`). Záznam a licencia: `.claude/skills/THIRD_PARTY.md`.
  - **Tím 9 agentov + orchestrátor** (hlavná relácia): nový `guguboo-code-reviewer` (nezávislá kontrola pred nahratím), `guguboo-product-analyst` zlúčený
    s `guguboo-product-strategist`; agenti majú aktuálne fakty (Master, `znalosti/`), užšie nástroje (kontrolóri len čítajú) a model (Opus na kontrolu
    a bezpečnosť, Sonnet na QA, UI, UX, produkt). Vlastné skills `guguboo-release` a `guguboo-qa-kolo`. Úrovne úloh a Definition of Done: `tim.md`.
  - **Technické zákazy** v `.claude/settings.json` (push do `main`, force push, `reset --hard`, `clean`, `branch -D`, `npx`, `npm install`; agenti
    nespúšťajú ďalších agentov). Úprava nastavení Claude sa vždy pýta.
  - **CLAUDE.md načítava `pravidla.md` (prehľad platných pravidiel) a `tim.md` namiesto celého `rozhodnutia.md`** (~100 KB → ~15 KB pri každom štarte
    relácie aj agenta). Prehľad nezávisle porovnal `guguboo-product-strategist` s celým záznamom (doplnených 15 bodov).
  - **Autopush ostáva** (Samo: „nechať“). **Push do `v2` po testoch ako doteraz**; `main` len so Samovým súhlasom.
  - Matej informovaný (issue #25) a požiadaný o ochranu vetvy `main` na GitHube.
  - Po nezávislej kontrole konfigurácie: zákaz pushu do `main` v každom tvare (aj `-q`, `-C`), force push aj cez `+`, mazanie vetiev na GitHube;
    QA a architekt bez Bash (kontrolóri len čítajú); `doubt-driven-development` používa len orchestrátor; `guguboo-release` len hlavná relácia;
    úprava agentov, skills a nastavení sa vždy pýta; `.claude/serve.ps1` je v repe. Zápis má len UI dizajnér (prototypy, do worktree zo zadania).

## 2026-12-04 – Samo (Master 4.8: výraznejšie karty – variant B „Kontrast plôch“)
- **Samo:** rámčeky splývajú s pozadím a appka pôsobí „porozhadzovane“. UI dizajnér pripravil `guguboo-master/prototyp-karty.html`
  (skutočná appka, 7 obrazoviek, deň aj noc) so 4 variantmi: A jemný zdvih (výraznejší okraj a tieň), B kontrast plôch, C skupiny (riadky v jednej
  karte), D = B + C (odporúčanie dizajnéra). **Samo vybral B.**
- **B:** stránka o odtieň tmavšia `#f4eff4` (v noci `#0b0e18`), karty čisto biele (v noci `#20263a`) – karta sa odlíši plochou (1,14 : 1, noc 1,28 : 1;
  predtým 1,04 a 1,10), okraj ostáva jemný. Jeden recept okraja a tieňa pre všetky karty a riadky (tokeny `--g2-card-*`, pozri `dizajn.md`).
  Karta týždňa / bábätka o odtieň svetlejšia, aby na tónovanej stránke nesplynula. Rozloženie, texty, písmo, ikony, farby značky a oblastí bez zmeny;
  úvod bez zmeny. Farba lišty prehliadača / plochy (`theme-color`, manifest) `#f4eff4`.
- Testy: sada „Kontrola 4.8“ (B1 plochy domova a ich rozdiel, B2 žiadna plocha so starou farbou stránky na 16 obrazovkách a oknách, deň aj noc,
  pred aj po pôrode); kontrast textu ≥ 4,5 : 1 na oknách (sada Kontrast) bez zmeny. CACHE `guguboo-m-app-4.8`.

## 2026-12-04 – Samo (Master 4.7.1: tri chyby zo snímok z iPhonu)
- **„Nepamätám si PIN“ je len textový odkaz** (v noci ho všeobecné pravidlo tlačidiel orámovalo – teraz bez pozadia, rámika a tieňa).
- **Profil bábätka v noci:** karta fotky a rozbaľovacie časti (Narodenie a pôrodné údaje, Aktuálne merania…) sú tmavé – mali denné svetlé pozadie.
- **Domov bez obdĺžnika za pozdravom:** matné sklo z 4.3.7 (vrstva pod hlavičkou) je len mimo domova – domov sa neposúva, sklo tam netreba.
- Testy: „Kontrola 4.7.1“ (K1–K3).

## 2026-12-03 – Samo / Product Lead (Master 4.7: Nastavenia a profil pod ☰)
- **☰ na domove = okno „Nastavenia a profil“ ako rozcestník** (Samo: „sekcia nastavenia + informácie“, vzor appka Spendee; prototyp
  `guguboo-master/prototyp-nastavenia.html` schválil Samo 3. 12. po kontrole piatich agentov – UX, UI, texty, súkromie, architektúra).
  Skupiny len textom (Drobné, bez ikon): **Profil** (meno / Tvoj profil; meno bábätka / Profil bábätka · N. týždeň alebo · N. mesiac, s fotkou 40 × 40)
  · **Nastavenia** (Čo sledujem v kruhu – do 1 roka, Záloha a appka s „Posledná záloha: …“, Zmeniť PIN – len s PIN-om, Počty používania – len s ID
  webu Umami, Jazyk) · **Informácie** (Daj nám vedieť, Časté otázky, Ukázať prehliadku, Ochrana súkromia). Pod nimi Zamknúť appku (len s PIN-om),
  24 px nižšie jemne ružová karta Vymazať všetky údaje a pätka vľavo: „Guguboo Master X.Y · dátum“, „Čo je nové ›“, prevádzkovateľ, veta Guguboo informuje.
- **Riadky ako v Rodine a Mame** (`.g2-hub-row`): 8 px medzi riadkami, 14 px medzi skupinami; štvorčeky ikon neutrálne (okno nepatrí žiadnej oblasti);
  na lište svieti Domov (☰ je na domove). Podokná (Tvoj profil, Profil bábätka, Čo sledujem v kruhu, Ochrana súkromia, Čo je nové, Časté otázky)
  majú názov v hlavičke okna; späť = rozcestník, × zavrie okno; podokno otvorené odinakiaľ (napr. Zdravotná knižka → Profil bábätka) – späť vráti tam.
- **Jazyk** je riadok bez šípky a bez podokna („Slovenčina“, „appka je zatiaľ len po slovensky“) – výber pribudne s druhým jazykom.
  **Počty používania** = prepínač (`role=switch`): zapnutie cez otázku na súhlas, vypnutie jedným ťuknutím s vetou „Počty používania sú vypnuté.“
  Otázka na súhlas: „…napríklad „otvorený Plán“ alebo „zápis kŕmenia“… Zmeníš to kedykoľvek v Nastaveniach a profile (tri čiarky na domove).“
- **Zamknúť appku** zamkne hneď (po odomknutí je Domov). **Vymazať všetky údaje** – potvrdenie povie, kedy bola posledná záloha (alebo že ešte nie je)
  a že pozývací kód ostane. V ukážke nie je Zmeniť PIN, Zamknúť ani Vymazať.
- **Záloha a appka** má už len Pridať na plochu a zálohu (jedna vec, jedno miesto); Záloha a appka a Daj nám vedieť nie sú v Rodine ani vo Všetko,
  v hľadaní ostávajú. GuguChat a prehliadka: „Nastavenia a profil (tri čiarky vpravo hore na domove)“.
- **Tvoj profil:** meno (povinné, ako v úvode), telefón (pre Offline kartu v Cestovaní), poisťovňa, „Úrady a doklady pre“; pred pôrodom pod Uložiť
  odkaz Moja pôrodnica. Staršie údaje, ktoré appka už nepoužíva (e-mail, dátum narodenia, kontaktná osoba, poznámky, zoznam blízkych), sa ukážu
  len s hodnotou a dajú sa vymazať – nemažú sa potichu. **Profil bábätka pred pôrodom:** termín pôrodu navrchu (rovnaké hranice ako úvod), meno
  alebo „Ešte nemáme vybrané“, pohlavie, pod Uložiť „Bábätko je na svete“. Po pôrode formulár bez zmeny.
- **Ochrana súkromia, Časté otázky, Čo je nové** – texty podľa skutočnosti (čo odchádza z telefónu: Daj nám vedieť, počty so súhlasom, počasie,
  kontrola novej verzie, odkazy a zdieľanie; PIN len zamyká, zápisy zatiaľ nie sú šifrované; záloha nie je šifrovaná). Celé zásady doplníme.
- **Testy nič nesťahujú ani nezdieľajú** (Samo: počas testov vyskočilo okno „Uložiť ako“ pre `guguboo-spatna-vazba-….json`): v testovacom rámci
  odkaz so súborom (spätná väzba, záloha, .ics, kartičky, albumy) len zapamätá názov a zdieľanie telefónu v ňom nie je. Testy: sada „Kontrola 4.7“
  (R1–R8), upravené B1 (4.4), S1 a F2 (4.6), Esc pri Vymazať a typografia okien (aj podokná). Nové ikony: `ringParts`, `pinCode`, `barChart`,
  `globe`, `shield`, `trash`, `refresh`. CACHE `guguboo-m-app-4.7`.
## 2026-12-03 – Matej a Samo (prihlásenie na testovanie – Master 4.6.5)
- **Prihláška na webe:** tlačidlo „Zapojiť sa do testovania“ → len **meno alebo prezývka a e-mail** (bez priezviska, bez otázky na tehotenstvo
  a typ telefónu – obdobie si človek vyberie až v appke). **Jedno políčko:** „Mám aspoň 16 rokov a súhlasím s Podmienkami testovania“ (`podmienky.html`).
  VOP netreba (appka je zadarmo). Právny základ prihlášky = plnenie dohody o testovaní (čl. 6 ods. 1 písm. b), nie súhlas. Nahrádza issue #14.
- **Poloautomatické schvaľovanie:** po prihláške príde tímu e-mail s tlačidlom „Schváliť a poslať kód“. Po potvrdení odíde testerke automaticky
  e-mail s pozývacím kódom a odkazom na appku (`netlify/functions/`). E-maily cez **Brevo** (EÚ, bez sledovania). Neskôr sa dá prepnúť na plne automatické.
- **Kódy 33–232** vznikajú z tajomstva v nastaveniach Netlify; v appke sú len odtlačky (ako pri ručných 1–32). Kto dostal ktoré číslo kódu,
  je v Netlify Blobs (`guguboo-testerky`) – po teste zmazať. Názov v textoch: **pozývací kód** (nie „pinkód“ – PIN je vlastný PIN človeka).
- Návod na nastavenie: `znalosti/testovanie-prihlasky.md`.

## 2026-12-03 – Product Lead (Master 4.6.4: dve opravy z kontroly súkromia pri prototype Nastavení)
- **Ukážka (`?ukazka=`) nič neukladá ani nemaže:** v okne Záloha a appka nie je Uložiť zálohu, Obnoviť zo zálohy ani Vymazať (namiesto nich „V ukážke
  sa nič neukladá ani nemaže.“) a funkcie majú poistku. Predtým by v ukážke pracovali so skutočnými údajmi v telefóne (localStorage, databáza fotiek) –
  na Androide zdieľa appka na ploche úložisko s prehliadačom. Ukážku pozná appka podľa príznaku `window.__g2Demo` z app.html.
- **„Nepamätám si PIN“ na zamknutej obrazovke** ukáže potvrdenie nad zámkom (predtým ho zámok skryl a prekryl). Testy: „Kontrola 4.6.4“ (H1, H2).

## 2026-12-03 – Samo (web guguboo.com – späť pôvodný náhľad)
- **Nový web (návrh 3.1 aj verzia 4) Samo zamietol** („ten onboarding je hrozný, chcem naspäť starý“). Vrátený je pôvodný náhľad
  `guguboo-master/web.html` a `dakujeme.html` (verzia 2 zo 16. 11.); `zacat.html`, `web.css`, `web-img/` a písma Fraunces / DM Sans sú preč.
  Živý guguboo.com sa nemenil. Ostáva v platnosti: testujú pozvané mamy, test cca 14 dní, appka 4.6.1 (texty o súkromí, upozornenie pre iPhone
  pri kóde) a zoznam pre Ochranu súkromia (`beta-checklist-stav.md`). Ďalší návrh webu len cez prototyp jednej obrazovky na schválenie.

## 2026-12-02 – Samo (testovanie: kto a ako dlho)
- **Testujú pozvané klientky (budúce mamy a mamy s bábätkom), nie partneri.** Každá dostane od nás vlastný pozývací kód. **Test trvá cca 14 dní.**
  Web podľa toho upravený: „Hľadáme budúce mamy a mamy s bábätkom…“, „Približne 14 dní…“, otázka o partnerovi preč, „Pre pozvané testerky“.

## 2026-12-02 – Samo (Web guguboo.com – verzia 4: vzhľad ako dnešný guguboo.com)
- **Samo k návrhu 3.1:** „vôbec nevyzerá tak, ako je aktuálne www.guguboo.com“. Web 4 preto preberá **vzhľad, rozloženie a sekcie dnešného
  guguboo.com** (`index.html` a `v4-landing.css` z vetvy `main`): pätkové nadpisy Fraunces, text DM Sans, pruh navrchu, telefón v čiernom rámiku so
  žiarou, karty s prechodom, tmavá fialová sekcia, „Zaznamenať. Pochopiť. Uchovať.“, záver „Pomoc pre dnešok. Spomienky na celý život.“
- **Obsah je podľa aktuálnej appky a nálezov piatich agentov (3.1):** tykanie; v telefóne skutočné snímky appky; nová sekcia „Nahliadni do
  aplikácie“ (5 obrazoviek); ikony z appky namiesto emoji; **bez Premium, cien, AI a zdieľania s partnerom** (appka ich nemá – namiesto cenníka
  „Ako prebieha test“ + prihláška, namiesto „Jedna rodina“ súkromie, namiesto ciest Úrady a doklady); „Mám pozývací kód“ → Ako začať.
- **Písma Fraunces a DM Sans z vlastného servera** (`fonts/web-fonts.css`, OFL) – Samo povolil stiahnuť ich z Google Fonts, aby web nič
  neposielal Googlu (dnešný guguboo.com ich načítava z Google Fonts).
- Otvorené body ostávajú ako pri 3.1 (partneri, 2 týždne, názov firmy, súhlas a `sukromie.html` – Matej).


## 2026-12-02 – Samo / Product Lead (Web guguboo.com – návrh 3.1 podľa aktuálnej appky, posúdený piatimi agentmi)
- **Samo:** nový web „podľa aktuálnej appky – grafická, textová, vzhľadová aj informatívna časť“ a „zapoj agentov zodpovedných za všetko“.
  Návrh 3 posúdili UI dizajnér, UX architekt, UX copywriter, kontrola obsahu a kontrola súkromia; ich nálezy sú zapracované (3.1). Zatiaľ náhľad
  (`guguboo-master/web.html`, `zacat.html`, `dakujeme.html`, `web.css`, `web-img/`), `noindex`. Na guguboo.com až po schválení Samom.
- **Štruktúra:** úvod (jedno tlačidlo „Chcem testovať“ + odkaz „Už máš pozývací kód? Ako začať“, dva telefóny Pred / Po pôrode) → Pred pôrodom aj po ňom
  → Takto vyzerá appka (5 ukážok: Zápis z domova, Týždeň po týždni, Dnes stačí jedno, Čas pre teba, Naše momenty; „A tiež“ GuguChat a Nočný režim)
  → Súkromie a dôvera (4 karty + „Guguboo informuje, neradí…“) → Ako prebieha test + prihláška → Otázky → záver. Zoznam všetkých funkcií je len
  v otázke „Čo všetko v appke nájdem?“ (31 štítkov pôsobilo ako zahltenie – proti „Dnes stačí jedno“).
- **„Mám pozývací kód“ vedie na stránku Ako začať, nie do appky.** Na iPhone má appka na ploche vlastné úložisko (WebKit) – kód a zápisy zo Safari
  by v nej neboli. Postup: otvoriť Guguboo → pridať na plochu (iOS 26: Zdieľať pod ⋯) → otvoriť z ikony → kód → úvod → PIN; záložky iPhone /
  Android (aj Samsung Internet), na počítači veta „otvor v telefóne“, „Niečo nejde? Odpíš na e-mail s kódom“. Názvy položiek v ponukách treba overiť
  na telefónoch.
- **Vzhľad ako appka:** Montserrat 400 / 600, farby a štvorčeky ikon podľa oblasti, tlačidlá ako v appke (bez fialovej žiary), bez farebného
  prechodu v nadpisoch, logo 38 kB (predtým 810 kB), predložky a čísla prilepené ako `g2NbWrap`, okraj polí ≥ 3 : 1. Snímky sú skutočné obrazovky
  appky v ukážke s vymyslenými údajmi.
- **Texty o súkromí podľa skutočnosti (4.6.1):** „Zápisy len v tvojom telefóne“ (nie „údaje“), spätná väzba príde s číslom kódu („vieme, od koho
  je“), „počty bez mena a bez cookies“, PIN appku zamyká, zápisy zatiaľ nešifruje (Môj súkromný denník áno), záloha je nešifrovaný súbor, sumy
  „orientačné, o nároku rozhoduje úrad“, zdroje „napríklad“, bez „pravidelne overujeme“.
- **Ďakujeme** po prihláške: bez „Otvoriť appku“ (bez kódu sa do appky nedá) – „Keď na teba príde rad, pošleme ti kód a návod.“
- **Na rozhodnutie / overenie:** (1) testujú aj partneri s vlastným kódom? (web to tak píše), (2) „približne 2 týždne“ a nepovinný videohovor –
  podľa plánu v `dalsie-kroky.md`, potvrdí Matej, (3) názov firmy jednotne (TUMAMOSA s.r.o. / Tumamosa s.r.o.), (4) Matej: súhlas v prihláške
  doplniť o číslo kódu a spájanie spätnej väzby (verzia v2) a `sukromie.html` podľa 4.6 (zoznam v `beta-checklist-stav.md`), (5) pri presune
  do koreňa domény odkazy na `/guguboo-master/app.html` a CSP aj pre `/`.


## 2026-12-02 – Product Lead (Master 4.6.1: opravy v appke po kontrole nového webu – súkromie a texty)
- **Daj nám vedieť:** pod formulárom „…a číslo tvojho pozývacieho kódu – podľa neho vieme, od koho správa je. Tvoje zápisy nie.“ (predtým „nie tvoje
  meno“ – zavádzalo, číslo kódu sa páruje s prihláškou; kontrola súkromia V1). **Súhlas v prihláške testeriek (Matej) treba doplniť** o pridelenie
  čísla kódu a spojenie spätnej väzby s prihláškou (nová verzia súhlasu `ano-v2-…`).
- **Počty (Umami):** nejde `birth_recorded` (prezrádza pôrod) ani úroveň otázky v GuguChate (urgent / support = núdza, nálada). Otázka na súhlas:
  „len počty bez mena“ (nie „anonymné“ – Umami spracúva IP adresu prechodne) a bez „v EÚ“, kým Matej neoverí región a zmluvu o spracúvaní (DPA) –
  vo verejných dokumentoch Umami sú subdodávatelia aj v USA.
- **Posledná chyba** v správe je bez textu v úvodzovkách (mohol by byť z toho, čo niekto napísal).
- **Pozývací kód:** pod poľom „Kód dostaneš e-mailom po prihlásení na testovanie.“, pri zlom kóde „…Ak nepomôže, odpíš na e-mail, v ktorom ti
  prišiel.“; na iPhone v Safari (nie z plochy) upozornenie, aby si appku najprv pridali na plochu – appka na ploche má na iPhone vlastné úložisko
  (WebKit), kód a zápisy zo Safari by v nej neboli.
- **PIN:** „Vyber si také, ktoré si zapamätáš – PIN sa nedá obnoviť.“ (predtým „tvoje údaje sú tak v bezpečí“ – PIN appku zamyká, údaje zatiaľ
  nešifruje). Návod Pridať na plochu: v novšom Safari (iOS 26) je Zdieľať pod ⋯. GuguChat: „Plienku zapíšeš na pár ťuknutí.“
- Testy: sada „Kontrola 4.6.1“ (G1–G3). CACHE ostáva `guguboo-m-app-4.6`.


## 2026-12-02 – Samo (za Mateja) (Master 4.6: spätná väzba cez Netlify Forms, anonymné počty cez Umami so súhlasom)
- **„Daj nám vedieť“ odošle správu priamo z appky cez Netlify Forms** (formulár `guguboo-feedback` – skrytý v `app.html`, appka posiela cez fetch
  na „/“). Predtým sa ukladal súbor, ktorý mala testerka poslať sama. Netlify Forms namiesto Tally / Google Form: bez ďalšej služby, odpovede sú
  pri webe na Netlify. Matej zapne v Netlify **Form detection** a upozornenia e-mailom.
- **Čo ide so správou:** typ (Chyba · Text · Nápad · Iné), text, „Pomohlo ti dnes Guguboo?“, „Potrebuješ popri Guguboo ešte inú appku?“ (všetko
  nepovinné, aspoň jedno), verzia s dátumom, typ telefónu (napr. „iPhone · iOS 18.1 · Safari · na ploche · 390×844“), posledné 4 obrazovky
  (pevné názvy z appky), posledná chyba appky (text a súbor:riadok) a **číslo pozývacieho kódu** (1–30; Matej si ho spáruje s testerkou).
  Nikdy meno, zápisy ani obdobie / týždeň. Pod poľom: „Nepíš sem, prosím, zdravotné údaje o sebe ani o bábätku.“ (call 1. 12.)
  Bez siete správa ostane napísaná – „Skúsiť znova“ alebo „Uložiť ako súbor“.
- **Pozývací kód si pamätá svoje číslo** (poradie v zozname kódov u Sama – overené, že odtlačky v `g2-pin.js` majú rovnaké poradie).
- **Anonymné počty – Umami Cloud** (plán Hobby, dáta v EÚ, bez cookies), **len so súhlasom** a až keď je v `app.html` vyplnené ID webu
  (`GUGUBOO_ANALYTICS.umami`, pošle Matej). Kým je prázdne, nič sa neposiela a nič sa nepýta. Posielajú sa len: otvorená obrazovka / okno
  (identifikátor z kódu + pevný názov funkcie), druh zápisu z kruhu („zapis“, napr. `diaper`), identifikátor úlohy alebo odpovede GuguChatu,
  uloženie zálohy, odoslaná spätná väzba a typ chyby appky (súbor:riadok). **Nikdy** text, mená, dátumy, hodnoty zápisov, týždeň ani číslo kódu.
  Priamo cez `POST https://gateway.umami.is/api/send` (bez skriptu Umami – posielame len to, čo sami zvolíme). Ukážka, testy a localhost nič.
- **Otázka na súhlas** (vlastné okno, nie systémové): „Pomôžeš nám zlepšiť Guguboo?“ – nie v prvej polhodine používania (úvod, PIN, prehliadka),
  ale pri ďalšom otvorení appky na domove bez otvoreného okna; raz. „Nie, ďakujem“ (aj ×) = nepýta sa znova. Zmeniť: Rodina → Záloha a appka →
  „Anonymné počty: zapnuté / vypnuté“ (vypnutie jedným ťuknutím, zapnutie po otázke). Súhlas je v `guguboo-m-consent`.
- CSP (Report-Only) povoľuje `gateway.umami.is` a `cloud.umami.is`. Testy: sada „Kontrola 4.6“ (F1, F2, S1, S2). CACHE `guguboo-m-app-4.6`.
- **Ostáva (Matej):** účet Umami (EU, Hobby) → ID webu; Form detection na Netlify; zásady súkromia (Netlify Forms, Umami, kód a PIN). Po prvom
  nasadení s Form detection overiť jednou skúšobnou správou, že prišla.


## 2026-12-02 – Samo (Master 4.5: pozývací kód a PIN)
- **Pozývací kód namiesto overenia e-mailom** (call 1. 12.: „overenie e-mailom pri registrácii + PIN“). Cieľ (Samo): do appky sa dostane len
  ~30 pozvaných testeriek, nie náhodný človek, ktorý ju nájde. Kód sa zadá raz pri prvom spustení (pred úvodom). V appke sú len odtlačky kódov
  (PBKDF2-SHA256, 150 000 opakovaní) – samotné kódy má tím mimo repa (30 kódov, súbor u Sama). Bez e-mailov a bez servera (nič sa neposiela).
  Kontrola je v telefóne: náhodného návštevníka zastaví, technicky zdatného človeka nie (na to by bol potrebný server). Matej má potvrdiť,
  že e-mail z appky vypúšťame.
- **PIN (4 číslice), povinný** – nastaví sa po úvode (existujúci používatelia pri prvom otvorení 4.5). Appka sa zamkne pri otvorení a po 5 minútach
  na pozadí. V telefóne je len odtlačok PIN-u (PBKDF2 s náhodnou soľou). Po 5 zlých pokusoch 30 s pauza. „Nepamätám si PIN“ = vymazať údaje
  a vrátiť ich zo zálohy (PIN sa nedá obnoviť). PIN a kód nie sú v zálohe. Zmeniť PIN: Rodina → Záloha a appka. Údaje zatiaľ nie sú šifrované
  (PIN zamyká appku) – šifrovanie je ďalší krok.
- Ukážka (`app.html?ukazka=…`) a testy sú bez kódu aj PIN-u. Testy: sada „Kontrola 4.5“ (P1, P2). CACHE `guguboo-m-app-4.5`.

## 2026-12-02 – Samo / Matej (Master 4.4: kroky z callu 1. 12. – appka pripravená na betu z guguboo.com)
- **Spätná väzba nie je v zásuvke hľadania** (Samo: „nemá byť v GuguChate“) – „Daj nám vedieť“ je v Rodine a vo Všetko (skupina Rodina) a v okne
  Záloha a appka. Formulár ostáva zatiaľ v telefóne (3 otázky, uloží sa súbor) – po odkaze od Mateja sa napojí na Tally / Google Form.
- **Záloha a appka – Testovacia verzia:** verzia s dátumom zostavenia (`GUGUBOO_BUILD`) a „Prevádzkovateľ: Tumamosa s.r.o.“ (call 1. 12.).
  Kontaktný e-mail zatiaľ nie – pravidlo projektu: žiadne e-maily v kóde verejného repa (čaká na rozhodnutie Sama).
- **Beta veta v úvode:** „Testovacia verzia · bez reklám. Údaje sú len v tvojom telefóne – občas si ulož zálohu.“ (text môže Matej upraviť).
- **Zdieľať s partnerom** (Kalendár, návšteva lekára) a **Pozvať partnera** (Plán) počas testu neaktívne s popisom „pripravujeme“ (rozhodol Matej).
- **Počasie:** poloha zaokrúhlená na 1 desatinné miesto (~10 km, predtým ~1 km).
- **Pripomienka zálohy raz týždenne:** prvá po týždni používania, potom najviac raz za týždeň, kým si používateľ zálohu neuloží; ťuk otvorí Zálohu
  a appku. V Zálohe a appke riadok „Posledná záloha: D. M. RRRR“.
- **„Je nová verzia Guguboo · Obnoviť“:** pri návrate do appky (najviac raz za 30 min) appka porovná verziu s app.html na webe.
- **Bezpečnostné hlavičky (CSP)** pre `/guguboo-master/*` v `_headers` zatiaľ len v režime hlásenia (Report-Only) – po overení v konzole na
  Netlify sa zapnú naostro. Von smie len Open-Meteo.
- Testy: sada „Kontrola 4.4“ (B1–B3). CACHE `guguboo-m-app-4.4`.

## 2026-11-30 – Samo / Matej (Master 4.3.7: opravy z iPhonu)
- **Spodná lišta nad systémovým pásikom iPhonu:** `viewport-fit=cover` v `app.html` – bez neho iPhone hlásil bezpečné okraje 0 a lišta bola pod
  pásikom „domov“ (ťuk na Bábätko / Mamu chytilo gesto systému). Lišta a okná už s `env(safe-area-inset-bottom)` počítali.
- **Rozmazaná hlavička domova (GitHub #9):** matné sklo (`backdrop-filter`) presunuté do vrstvy pod textom (`#v5Header::before`) – vzhľad
  rovnaký, text ostrý. Treba overiť na iPhone (v prehliadači na počítači sa to nedá).
- **Úrady a doklady – Vybavené:** odfajknutá vec (v Úradoch, v Pláne aj z iného obdobia – napr. Určenie otcovstva pred pôrodom) je v skupine
  „Vybavené“ s fajkou, nie medzi „Na vybavenie“. Úloha Plánu napojená na Úrady (Rodný list, Pediater…) sa odfajkne aj v Úradoch.
- **Kartička narodenia:** polia Dátum a Čas na iPhone nepresahujú rámik (iPhone dáva dátumovým poliam vlastnú šírku).
- **Otázka pre pediatra:** „Hotovo“ je textové tlačidlo, nie biely krúžok (malo rovnakú značku ako × a preberalo jeho štýl 44 px).

## 2026-11-30 – Samo (Master 4.3.6: ďalšie veci pre mamu v zozname Doma)
- **Pre mamu** (Príprava na pôrod → Doma): pribudli „Popôrodné vložky na prvé týždne po pôrode“ (NHS Tameside & Glossop Maternity – Post birth
  bleeding: „you will need some maternity pads“) a „Malý vankúš za chrbát pri kŕmení“ (NHS Your post-pregnancy body, last reviewed 20. 7. 2026:
  „Put a small pillow or cushion behind your waist…“). Overené 30. 11. 2026. Len veci na doma, bez rád (napr. o tampónoch nič). Podprsenky na
  dojčenie, vložky do podprsenky, krém na bradavky a odsávačka ostávajú v skupine Kŕmenie.

## 2026-11-30 – Samo (Master 4.3.5: zoznam Doma – bez košíka, „Pre mamu“ s vankúšmi)
- **„Postieľka alebo prenosná postieľka“** (predtým „…alebo košík“ – NHS „Moses basket“; Samo: košík je u nás nezvyčajný a nejasný).
- **Doma → nová skupina „Pre mamu“:** „Vankúše pod bruško a medzi kolená (aj tehotenský vankúš)“. Samo: „aby aj mama vedela dobre ležať“.
  Zdroj NHS Tiredness and sleep problems in pregnancy (overené 30. 11. 2026): „You can try supporting your bump with pillows and putting
  a pillow between your knees.“ Rovnaká veta v Mame → Únava a spánok: „NHS uvádza, že môže pomôcť podoprieť bruško vankúšmi a dať vankúš
  medzi kolená.“ (informatívne, bez rozkazu).

## 2026-11-30 – Samo (Master 4.3.4: povinné mená v úvode, druhé ťuknutie na záložku ju zavrie)
- **Úvod – mená sú povinné** pred aj po pôrode: tvoje meno vždy; meno bábätka, pred pôrodom stačí „Ešte nemáme vybrané“ (uloží sa „Bábätko“).
  Kým chýbajú, „Pokračovať“ je neaktívne; po ťuku sa pod prázdnym poľom ukáže pokojná veta („Napíš, ako ťa môžeme oslovovať.“, „Napíš meno
  bábätka…“) a fokus ide do poľa. Podnadpis „Zmeníš kedykoľvek.“ (predtým „Nepovinné, zmeníš kedykoľvek.“). Prečo (Samo): prázdne mená
  nemajú pustiť ďalej.
- **Lišta: druhé ťuknutie na otvorenú záložku** (Bábätko, Mama, Rodina) ju zavrie a vráti Domov – záložky nemajú × ani šípku späť (2.3)
  a nebolo jasné, ako ponuku schovať.

## 2026-11-30 – Samo (rýchlejšie testovanie)
- **Pri malej oprave stačia testy, ktorých sa zmena týka** (`test.html?test=…`, 1–3 min), potom hneď nahrať. **Celá sada** (~190 testov, ~15 min)
  raz za deň a pri väčšej verzii (X.Y). Nahrádza pravidlo zo 16. 11. „pred každým commitom celý zelený“. Prečo (Samo): „chcem, aby to bolo čo
  najrýchlejšie.“ Ak celá sada neskôr niečo nájde, oprava ide v ďalšej verzii.

## 2026-11-30 – Samo (Master 4.3.3: Oznámiť tehotenstvo v hľadaní a v Pláne v Rodine)
- **Oznámiť tehotenstvo je v Pláne v oblasti Rodina** (Samo 30. 11.) – nová oblasť pred pôrodom, ako po pôrode „Oznámiť narodenie – kartička“; obe
  oznámenia sú na rovnakom mieste. Doklady majú opäť presne tie isté úlohy ako zoznam Doklady v Príprave (výnimka z 4.2.7 zrušená).
- **Oznámiť tehotenstvo** (len pred pôrodom): v hľadaní, návrhoch a GuguChate otvorí rovno kartičku (`announce`, ikona `cards`, „Kartička pre blízkych“);
  predtým viedla do Našich momentov, kde nebola. Kde ešte: Plán → Rodina → „Oznámiť tehotenstvo blízkym“, návrh
  v hľadaní do 14. týždňa. Odfajkne sa samo po zdieľaní kartičky; zdieľaná kartička je v Našich momentoch na časovej osi („Oznámili sme to blízkym“).

## 2026-11-30 – Samo (Master 4.3.2: obrázok bábätka v úvode po pôrode, Kartička narodenia v hľadaní)
- **Úvod po pôrode – náhľad pri dátume narodenia** („10 dní · narodené … · prvý mesiac“) ukazuje bábätko v zavinovačke (`swaddleSvg`) ako koniec
  úvodu; predtým plod zo 40. týždňa („bábätko v brušku“ – Samo: „nerozumiem tej ikone“).
- **Kartička narodenia** (len po pôrode): v hľadaní / Všetko otvorí rovno kartičku (ikona `cards`, „Oznám narodenie blízkym“); predtým viedla
  do Našich momentov, kde bola len hotová kartička. Kde sa ukazuje: domov „Dnes stačí jedno“ prvých 60 dní, kým nie je hotová; Plán → Rodina;
  GuguChat („kartička“); hotová v Našich momentoch („Ukázať kartičku narodenia“). Pred pôrodom je namiesto nej „Oznámiť tehotenstvo“.

## 2026-11-30 – Samo (Master 4.3.1: odkaz „od úvodu“ v rámčeku, automatické vyplnenie, týždeň a vek)
- **`app.html?ukazka=uvod`** = appka od úvodu bez údajov, nič sa neuloží (na skúšanie a ukážky). Na počítači sa otvorí v rámčeku telefónu
  (`frame.html` prenesie parameter `ukazka` – aj `pred` a `po`). Predtým `test.html?nahlad=uvod` bol bez rámčeka.
- **Úvod – automatické vyplnenie prehliadača** (napr. meno) už nedáva do poľa modrý obdĺžnik a čierny text – pole vyzerá ako vyplnené ručne.
- **Týždeň tehotenstva = dovŕšené týždne** (Samo podľa odporúčania PL): 39+0 až 39+6 = „39. týždeň“ – rovnaké číslo ako pred „+“ v tehotenskej
  knižke a ako v textoch NHS („You're 39 weeks pregnant“). Predtým sa týždeň menil o deň neskôr (39+0 = 39., 39+1 už 40.). Jeden výpočet
  `40 − ceil(dni do termínu / 7)` v `journey-engine.js`, `app.html` (pregnancyWeek), úvode a pri návšteve lekára v Kalendári.
- **Vek bábätka v kalendárnych dňoch** – deň pribudne o polnoci (predtým až na poludnie, v `journey-engine.js`; `babyAge()` už počítal kalendárne).
- Oba bývalé „nálezy na rozhodnutie“ v `test.html` sú teraz riadne testy.

## 2026-11-30 – Samo (appka pripravená na prvé testerky)
- **Master 4.3 je pripravená na prvé testerky** – uzavretý test s 5–8 mamami, nie verejné spustenie. Ďalšie kroky, zber dát a harmonogram:
  `znalosti/dalsie-kroky.md` (pre Sama aj Mateja).
- Odporúčaný zber dát pre prvý test (Product Lead): rozhovory a dotazník + „testovacia správa“, ktorú testerka pošle sama – appka naďalej
  nič neposiela na server (2.6). Automatické anonymné počty až pri 50+ testerkách a po samostatnom rozhodnutí.

## 2026-11-30 – Samo (Master 4.3: Zvuk na upokojenie v Čase pre teba)
- **„Šum na zaspávanie“ → „Zvuk na upokojenie“** s výberom **Dážď · More · Hnedý šum** a dĺžkou 10 / 20 / 45 min (zdriemnutie po pôrode cez deň
  ostáva „Zdriemni si, kým spí“ s 20 / 45 min a rovnakým výberom zvuku). Samo: dospelí to podľa neho nebudú používať na spánok, skôr na upokojenie;
  a namiesto šumu skôr dážď, more a podobné zvuky.
- **Kde:** v noci navrchu Času pre teba (prehľad aj Nočná chvíľka); v Oddychu vždy – deň aj noc, pred aj po pôrode (predtým v tehotenstve cez deň
  nebol – pravidlo NHS o zdriemnutí sa týka zdriemnutia, nie zvuku). „Uložiť sa na spánok“ v noci: „Spustiť zvuk na upokojenie“ / „Bez zvuku“.
- **Prečo (dáta, overené 30. 11. 2026):** 38 % dospelých zaspáva so zvukom alebo šumom (Talker Research pre Newsweek, 11/2024, 1 000 ľudí v USA);
  najpúšťanejšie zvuky v appke Sleep Cycle sú večerný dážď a vlny mora. Vlastné dáta Guguboo nemá (nič nezbiera) – overiť v teste s mamami.
  Účinok zvuku na spánok je podľa prehľadov štúdií slabo doložený (Riedy a kol. 2021, Capezuti a kol. 2022) – appka preto nič nesľubuje,
  píše len „Zvuk sa pomaly zosilní a na konci sám stíchne.“
- **Technicky:** zvuky z Web Audio bez súborov (funguje bez signálu, nič sa nesťahuje) – dážď = ružový šum + nepravidelné kvapky, more = vlny
  s periódou ~9 s v 27 s slučke, hnedý šum ako doteraz; slučky bez cvaknutia (prelínanie), rovnaká hlasitosť (RMS). Výber sa pamätá len kým je
  appka otvorená (Čas pre teba nič neukladá – 2.0), predvolený Dážď. Ak by umelé zvuky neboli dosť prirodzené, ďalší krok sú krátke nahrávky
  s voľnou licenciou (~1 MB na zvuk, offline v telefóne). Zvuky bábätka (Spánok a zvuky) zatiaľ bez zmeny.
- Testy: sada „Kontrola 4.3“ (Z1 názvy a okno, Z2 zvuky – hlasitosť, bez prebudenia, more s vlnami). CACHE `guguboo-m-app-4.3`.

## 2026-11-30 – Product Lead (Master 4.2.11: opravy po kontrole 4.2.10)
- **V1 (vysoké, bezpečnosť) – GuguChat rozpozná ďalšie formulácie núdze.** Len rozpoznanie, odpovede sú tie isté ako doteraz (nový obsah žiadny):
  „(dieťa / bábätko) sa dusí“, „zadúša sa“, „zamodralo“, „je ochabnuté / ochablé“ = E0 ako prvá veta (ako „ťažko dýcha“); pád („spadlo z prebaľovacieho
  pultu / z postele / z gauča“, „bábätko spadlo na zem“), úder do hlavy („udrel si hlavu“, „buchlo sa do hlavy“) a prehltnutá batéria, magnet či ostrý
  predmet = naliehavá odpoveď „Pri tomto je najlepšie ozvať sa hneď odborníkovi…“ + E0 a tlačidlá 155 / 112. S diakritikou aj bez; má prednosť pred
  každou témou (Prebaľovanie), plačom aj náladou. Bez poplachu: spadnutý cumlík / fľaša, „spadol mi tlak“, ochabnuté brušné svaly, dusená zelenina.
- **GuguChat – smerovanie:**
  - **S1:** „čo mám robiť“ s rolou („ako partner / otec / manžel / mama“) alebo časom („v 3. týždni“) = Plán ako pred 4.2.10; s papiermi, rodným
    listom, materskou… = odpoveď Úrady (bez modulu Úradov Plán). Iná téma („…, keď bábätko nespí“) ostáva mimo Plánu.
  - **S2:** plač / krik – kto: iný človek alebo zviera („manžel na mňa kričí“, „susedia kričia“, „plače mi pes“, „staršie dieťa plače“) = „Na toto
    zatiaľ nemám overenú odpoveď.“ bez vety o pediatrovi (pri blízkom dospelom tlačidlo Kontakty na pomoc – okno o mame); prvá osoba („kričím na dieťa“,
    „mám chuť kričať“, „plačem“) = existujúca odpoveď o nálade; bez podmetu = bábätko. Keď je v otázke aj nálada pýtajúceho („…a ja už nevládzem“),
    má prednosť odpoveď o nálade.
  - **S3:** plač bábätka aj v tehotenstve = odpoveď o bábätku (pediater + E5), nie o mame (gynekológ + E1).
  - **S4:** „mama / manželka / partnerka plače“ (pýta sa blízky) = len navigácia „Tu sú Nálada a spánok (pred pôrodom Nálada a podpora) a Kontakty
    na pomoc – aj pre blízkeho človeka.“ s týmito tlačidlami; nie „To, čo cítiš…“. Nový zdravotný obsah žiadny.
  - **S7:** napísaný názov miesta („Kalendár“, „Tvoje telo“, „Pitný režim“, „Doklady“…) = „<Názov> nájdeš tu:“ + tlačidlo s presným názvom
    (ženské názvy v 4. páde ako inde v appke – „Prípravu na pôrod nájdeš tu:“). Krátka otázka, ktorej každé slovo sedí na jediné miesto
    („nákupný zoznam“ → Nákup, po pôrode „Doklady“ → Úrady a doklady), tiež. Inak bez zmeny. Do hľadania pribudli Doklady (pred pôrodom, zoznam
    v Príprave) a Otázky pre lekára (po pôrode).
  - **N4:** „Vybavené“ s ikonou fajky (nie znak ✓); „som plačlivá / plačlivý“ = odpoveď o nálade.
- **S5:** jedno delenie textu na vety pre celú appku (`GugubooV5.sentences`) – bodka za číslom nie je koniec vety. NHS texty sa už nelámu na
  „…až do 3.“ / „trimestra (od 28.“ (Tvoj týždeň › Čo sa práve vyvíja a Tvoje telo, Mama › Tvoje telo, karta týždňa na domove). Text sa nemení.
- **S6:** Plán od 37. týždňa – karta „Bábätko je na svete?“ podľa 3 úrovní (nadpis Hlavné, „Prepnúť na prvé dni“ Drobné 14 px), ikona `baby`
  (rovnaká ako „Bábätko je na svete“ vo Všetko a v hľadaní; `swaddle` je Starostlivosť) v štvorčeku farby Rodiny namiesto znaku ♡ s natvrdo zapísanou farbou.
- **S8:** Aktivity v noci – štvorčeky ikon v nočných odtieňoch farby druhu aktivity (Pohyb modrá, Blízkosť ružová, Objavovanie zelená = nočné tokeny
  oblastí; Reč = tlmený jantár `#5c4633` s `#f6c89f` ako nočný čip Telo); aj karta „Skúsme dnes“ (predtým fialová výnimka 4.0.1). Cez deň bez zmeny.
- **N1:** odkaz dole v Mojej pôrodnici (aj Podpora pre mamu, predtým „Späť“) je ten istý ako v Taške – `.v5-check-categories-button`, ikona 16 px
  na strede textu, rovnaké odsadenie.
- **N2:** Moja pôrodnica (aj Taška / Doma) otvorená z riadku „Dnes stačí jedno“ – späť (šípka, Esc, odkaz dole „‹ Domov“) vráti rovno Domov.
- **N4:** Plán – popis úlohy bez osamoteného slova na poslednom riadku (`text-wrap: pretty`).
- **Po nezávislom reteste 4.2.11 (Product Lead, pred nahratím):**
  - **Bezpečnosť:** E0 aj pri 1. osobe („nemôžem dýchať“, „nemôžem sa nadýchnuť“) a „nemôže / nevie chytiť dych“, „je ako handrová bábika“, „je bledé
    a studené“; naliehavá odpoveď aj pri páde v 1. osobe („spadla som na schodoch“, „pošmykla som sa“), veci na hlavu („telefón mu spadol na hlavu“)
    a batérii v ústach („má v ústach batériu“, „olízala batériu“). Bez poplachu: spadnutá vec bez bábätka („spadla mi fľaša zo stola“, „spadol mi
    cumlík z postieľky“) a varenie („ako dlho zadusiť mrkvu“, „dusí sa mäso“); „dusí sa mäsom“ ostáva núdza.
  - „mala som chuť kričať“, „včera som kričala na malú“, „nakričal som na dcéru“ = odpoveď o nálade (predtým „mala“ = „malá“ → pediater).
  - V tehotenstve „bábätko má horúčku / nespí / kašle“ = odpoveď o bábätku (pediater + E5); o plode („v brušku“, „kope“, pohyby) ostáva odpoveď pre mamu.
  - Ikona karty „Bábätko je na svete?“ = `baby` (S6 vyššie); „Vybavené“ v GuguChate – medzera medzi fajkou a textom; štítok druhu na karte „Skúsme
    dnes“ v noci vo farbe druhu; názov úlohy v Pláne `text-wrap: balance` („Oznámenie narodenia / matrike“ bez osamoteného slova).
  - Moja pôrodnica sa pri každom novom otvorení začne navrchu – prehliadač si posun skrytého okna pamätal a po zobrazení ho vrátil (o 72 px nižšie,
    pole „Názov pôrodnice“ pod hlavičkou); posun sa vynuluje pri odchode z okna.
  - Nemenené (na neskôr): presná zhoda s názvom miesta v GuguChate pred témami („Nálada a spánok“, „Kontakty na pomoc“, „Taška do pôrodnice“ po pôrode,
    „Cviky“, „Dýchaj so mnou“, „Čo beriem“ – teraz téma alebo „nemám overenú odpoveď“); GuguChat → „Doklady ›“ → späť ukáže dlaždice Prípravy
    (krok naprázdno); po pôrode odpoveď o nálade začína „V prvom týždni po pôrode…“ aj 6 mesiacov po pôrode (existujúci obsah).
- **Na rozhodnutie Sama:** ikony „Zápisy pre lekára“ a „Na kontrolu so sebou“ (nemenené); ikonu postieľky (Príprava na pôrod) overiť 5-sekundovým
  testom s mamami (QA N3); „mama plače“ má zatiaľ len navigačný text (bez vlastného obsahu pre blízkeho človeka).
- Testy: sada „Kontrola 4.2.11“ v `test.html` (V1, R1, R2, S1, S2–S4, S5, S6, S7, S8, N1–N2, N4); test S4 v „Kontrola 4.2.10“ upravený – plač bábätka
  v tehotenstve už má vetu o pediatrovi (S3).

## 2026-11-29 – Product Lead (Master 4.2.10: ikona Prípravy = postieľka, opravy po kontrole 4.2.8)
- **Ikona Prípravy na pôrod = postieľka** (`birthPrep`; stĺpiky s guľkami, oblúk čela, priečky – návrh „Postieľka“ z
  `guguboo-master/prototyp-ikona-priprava.html`). Samo výber nechal na Product Leadovi („nechám výber na teba“) a požiadal dokončiť bez neho.
  Prečo postieľka: význam „miesto pre bábätko je pripravené – môže prísť domov“ sedí na prípravu, v appke nemá dvojníka (podobnosť s ikonami
  ≤ 0,41, z blízkych významom najviac `document` 0,32), nepletie sa s Taškou (`bag`) ani s budúcim darčekom („Darovať Guguboo“). Pri 17 px pôsobí
  trochu ako mriežka – postieľku z nej robia guľky na stĺpikoch a oblúk. Cumlík (4.2.8) pri malej veľkosti pôsobil abstraktne a hovoril „bábätko“.
- **Pôrodnica – tlačidlá podľa okna, ktoré otvárajú:** „Podrobná príprava“ → **„Taška do pôrodnice“** (otvára Tašku); „Späť“ → **„‹ Plán“**
  (Moja pôrodnica z Plánu) alebo **„‹ Príprava na pôrod“** (z dlaždíc) – ako odkaz dole v Taške. „Uložiť pôrodnicu“ bez zmeny.
  Taška otvorená z Mojej pôrodnice má odkaz dole „‹ Moja pôrodnica“.
- **Opravy po nezávislej kontrole 4.2.8:**
  - **S2:** tlačidlá v odpovedi GuguChatu (Začať, Vysvetli mi to, Pripomeň o týždeň, ✓ Vybavené, Plán ›) sú v noci pilulky ako tlačidlá Plánu
    (`--v5-brand-soft`, text `#c6bcff`, vnútorný obrys), cez deň bez zmeny; výška aspoň 44 px (predtým 38). Naliehavé (Zavolať 155 / 112) ostávajú svetlé.
  - **S3:** krok späť cez Pôrodnicu – Taška → späť = Moja pôrodnica → späť = dlaždice Prípravy (alebo Plán) → Domov; bez kroku naprázdno
    (rovnako Príprava → Taška → späť → späť = Domov).
  - **S4:** GuguChat – plač bábätka („Bábätko plače, čo mám robiť?“, „kričí“, „neutíši sa“, s diakritikou aj bez) dostane tú istú bezpečnú odpoveď
    ako „Bábätko veľa plače“ (pediater + E5 z `g2-safety.js`, nový obsah žiadny); „mama / manželka plače“ = odpoveď o nálade. „Čo mám robiť“
    s inou témou už nie je otázka na Plán – téma má prednosť, inak pokojné „Na toto zatiaľ nemám overenú odpoveď“. Samotné „Čo mám robiť?“
    ostáva Plán. E0 (núdza) má stále prednosť.
  - **N2:** Aktivity – farba textu = token `--t-ink` (predtým vlastná `#393342`, v noci `#f7eef8`).
  - **N4:** karta týždňa na 320 × 568 – veľkosť (napr. „· 48,6 cm“) ostane za koncom prirovnania v druhom riadku, ak sa zmestí; na nový riadok
    (bez bodky) ide len vtedy, keď ním začína riadok. Predtým išla na 3. riadok, ktorý karta orezala (19., 24., 25., 34., 36.–38. týždeň). Text bez zmeny.
  - **N5:** Moja pôrodnica – bez prázdneho miesta pod hlavičkou; úloha „Vyber si pôrodnicu“ má ikonu `hospital` v Pláne aj na konci úvodu.
  - **N6:** nadpisy blokov v Tvojom mesiaci a Tvojom týždni majú text v `<span>` – predložky sa prilepia („u mnohých“), nadpis je flex.
  - **N7:** GuguChat – pás pod poľom na písanie je nepriehľadný (pri posúvaní v ňom nepresvitá obsah).
  - **N8:** Aktivity – „Vyskúšali sme“ / „Iný nápad“ vždy na jednom riadku: vedľa seba, kým sa zmestia, inak pod sebou (320 px).
  - **N9:** úvod – veta „Bez reklám. Údaje ostávajú len v tvojom telefóne.“ sa zalomí vyvážene (bez osamoteného slova).
  - **N10:** `net::ERR_UNKNOWN_URL_SCHEME` sa nepodarilo zopakovať (prechod všetkými funkciami pred aj po pôrode, s fotkami aj úvodom bez chyby);
    takto by sa prejavil len obrázok s neprevedeným odkazom `media:` alebo otvorenie `tel:` / `sms:` – v appke sú ošetrené. Nemenené.
- **Farba podľa oblasti (2A):** Praktické zoznamy po pôrode patria vo Všetko do Rodiny – štvorčeky ikon zelené (zoznam oblastí aj hlavička zoznamu),
  hlavička na ploche karty s jemným zeleným okrajom (ako pred pôrodom v Mame, 4.2.5). Zaškrtávanie a tlačidlá vo farbe značky.
- Súhrn testov skloňuje počty („1 známy nález“, „2 známe nálezy“, „5 známych nálezov“; „1 červený“, „3 zelené“).
- Testy: sada „Kontrola 4.2.10“ v `test.html` (I1, S2–S4, N2, N4–N9, F1, Z1); S3 v „Kontrola 4.2.8“ overuje postieľku.

## 2026-11-29 – Samo (Master 4.2.9: Tvoje telo od 36. týždňa)
- **Od 36. týždňa je na domove skratka Tvoje telo namiesto „Otázky pre lekára“.** Otázky pre lekára sú vtedy dielom kruhu (predvolene) a skratka
  ich zdvojovala s rovnakou ikonou – proti pravidlu 2.2.2 „čo je v kruhu, nie je skratkou“ (nález QA 4.2.7 S4). Tvoje telo je skratkou aj do
  19. týždňa (ružová, Mama). Ak si Otázky z kruhu odstránili („Čo sledujem v kruhu“), skratka Otázky ostáva ako predtým.
- **Ikona Prípravy na pôrod:** cumlík (4.2.8) Samovi nesedí – dizajnér pripravuje ďalšie návrhy (`guguboo-master/prototyp-ikona-priprava.html`).

## 2026-11-29 – Samo (Master 4.2.8: pokojnejšie písmo + opravy po kontrole 4.2.7)
- **Variant D z `guguboo-master/prototyp-pismo.html`:** Hlavné 600 · 18/24 (predtým 700), Bežné 400 · 15/22 (predtým 500), Drobné 400 · 14/20
  (predtým 500), Odkaz 600 · 15/20 (predtým 700), štítok lišty 400 · 14/16, polia 400 · 16/24. Tmavá textu `#3a3350` (predtým `#29243a`),
  sivá cez deň bez zmeny `#5d5768`; v noci `#ebe6f5` / `#bfb9cf` (predtým `#f5f2fb` / `#c9c3d8`); farba značky bez zmeny (`#5f4fb1`, noc `#c6bcff`).
  Hrúbky v appke len **400 / 600 / 800**; **Číslo (bežiaci čas) ostáva 800** – Samo ho nemenil. Veľkosti, 3 úrovne a farby plôch bez zmeny.
- **Prečo (Samo):** „hrubý tmavý čierny text je proti hodnotám appky (pokojný sprievodca)“. Dizajnér porovnal 12 appiek a smerníc (Flo, BabyCenter,
  What to Expect, Pregnancy+, Ovia, Huckleberry, Peanut, Kinedu, Wonder Weeks, Headspace, Calm, iOS HIG): text Regular 400, nadpisy 600–700,
  takmer čierna s nádychom farby, v noci teplá lomená biela. Mäkkosť nesie tenší ťah, nie svetlejšia farba – preto D, nie C (C = tenké aj
  svetlé písmo – číta sa horšie).
- **Technicky:** písmo `fonts/montserrat.css` má rozsah `font-weight: 400 800` (súbory sú variabilné 100–900; pri rozsahu 500–800 sa 400 zobrazila
  ako 500). Nové tokeny hrúbky `--t-w-main/-text/-small/-link` (pravidlá, ktoré menia len hrúbku: lišta, stav v kruhu, „Bezpečne:“ v Aktivitách,
  denník). Zvýraznenie `b` / `strong` a nadpisy bez vlastného pravidla = 600 (predtým prehliadačové 700); „×“ v stave kruhu („3×“) 600 (predtým 800).
  Natvrdo zapísané `#29243a` / `#f5f2fb` pri texte → tokeny (diely Času pre teba, stred kruhu, „+“ v zoznamoch v noci, × v potvrdzovacom okne).
  Staršie tokeny v `g2-type.css` a `v5-mobile.css` zladené s D. Ponechané: farba ikon a stavu v nočných dieloch kruhu (`--g2q-*-ink` `#f5f2fb` –
  kontrast na jantári vyladený v 4.2.2a), starý stred kruhu `.g2-ring-center` / `.g2q-center` (v Master sa nezobrazuje), plochy (tmavá bublina „Uložené“).
- **Opravy po nezávislej kontrole 4.2.7 (Product Lead; 4.2.7 ide von len spolu so 4.2.8):**
  - **V1 (vysoké):** úloha v Pláne, ktorá otvára zoznam alebo Moju pôrodnicu („Zbaľ tašku do pôrodnice“, „Vyber si pôrodnicu“) – späť (šípka, Esc,
    systémové späť, odkaz dole) vráti Plán a odkaz dole je „‹ Plán“. Príčina: ťuk v Pláne Plán zatvoril skôr, než `guguchat.js` otvoril cieľ, a
    `openPrep` už nevidel otvorený Plán; teraz si appka pamätá čerstvý ťuk z Plánu (`g2PlanTapAt` vo `v5-mobile.js`).
  - **V2 (vysoké):** karta „Ďalšia úloha“ / „Vybraná úloha“ v okne oblasti Plánu je v noci tmavá – prechod `--g2-hero` ako karta týždňa (predtým
    svetlá, nadpis 1,02 : 1); „Ako to vybaviť ›“ je Odkaz (600 15, farba značky) bez tmavého obdĺžnika, ktorý mu v noci dávalo staré pravidlo tlačidiel.
  - **S1:** iný zoznam v Príprave na pôrod sa otvorí navrchu (okno `#v5Checklists` si pamätalo posun predošlého zoznamu).
  - **S2:** krok späť do Plánu (oblasť → Podrobný zoznam → späť → späť) vráti Plán na to isté miesto; nové otvorenie Plánu začína navrchu.
  - **S3:** ikona Prípravy na pôrod (`birthPrep`) = **cumlík** (štít, cumeľ, krúžok; linkový, ťah 16). Srdce s fajkou sa pri 16–20 px pletlo so srdcom
    Našich momentov a Prvých razov (oboje vo Všetko). Zvažované: kolíska (pri 20 px pôsobila ako košík / radiátor a pletie sa s kočíkom Bábätka),
    kočík, zavinovačka a body sú už obsadené, darček je blízko tašky. Cumlík je jednoznačný už pri 16 px a nepodobá sa žiadnej ikone v appke.
  - **N1:** odkaz dole v zozname otvorenom z oblasti Plánu nesie názov oblasti („‹ Doma“, „‹ Pôrodnica“, „‹ Doklady“) – späť vedie najprv do oblasti.
  - **N3:** Plán v noci – obrys tlačidiel „Vybavené“ / „Pripomeň o týždeň“ je vnútorný tieň namiesto rámika, na 375 px ostanú vedľa seba.
  - **N4:** okno oblasti Plánu (a ostatné okná `#v5OMenu`) – hlavička ostáva hore pri posúvaní a je nepriehľadná (ako okná kruhu). Stlmený pás
    lišty pod oknom ostáva – rovnako ako pod ostatnými krátkymi oknami.
  - **Po nezávislej kontrole 4.2.8:** odrážky v odpovediach GuguChatu = Bežné 400 (ostali 500); nočný text položiek zoznamov (`label`, `summary`)
    = token `--t-ink` (predtým studená `#f4f6fa` zo starého pravidla v `app.html`).
  - Nemenené (čaká na Sama): skratka „Otázky“ od 36. týždňa (duplicita s dielom kruhu), názvy tlačidiel v Pôrodnici. Ikona cumlíka pre Prípravu na pôrod čaká na potvrdenie Sama
    (kontrola: pri 17–20 px pôsobí abstraktne a významom sedí slabo – „bábätko“, nie „príprava“).
- Testy: sada „Kontrola 4.2.8“ v `test.html` (P1–P5: tokeny D deň aj noc aj v úvode, rozsah písma 400–800 a 400 užšie ako 500, na viditeľnom texte
  len 400 / 600 / 800 na domove, v Pláne, Mame, Všetko a v okne kruhu, nočná karta Ďalšia úloha, kontrast domova; V1, V2, S1, S2, S3, N3, N4 –
  opravy po kontrole 4.2.7; N1 v teste C2 sady 4.2.7). Kontroly hrúbok v sade Typografia a v sadách 4.2.x prepnuté na 400 / 600 / 800.

## 2026-11-29 – Samo (Master 4.2.7)
- **Plán a Príprava na pôrod sa neprekrývajú:** oblasť Plánu (Doma, Pôrodnica, Doklady) ukazuje len hlavné úlohy; podrobný zoznam je jeden –
  v Príprave na pôrod. V okne oblasti je odkaz „Podrobný zoznam v Príprave ›“ (Doma → Doma, Pôrodnica → Taška do pôrodnice, Doklady → Doklady);
  „Zoznam do tašky“ pri úlohách Pôrodnice otvorí rovno Tašku (predtým dlaždice Prípravy). Zoznam otvorený z Plánu: späť (šípka, Esc, systémové
  späť aj odkaz dole „‹ Plán“) vráti oblasť a potom Plán; rovnako úlohy Plánu, ktoré otvárajú zoznam alebo Moju pôrodnicu. Farba = okno: oblasť
  v Pláne zelená (Rodina), zoznam v Príprave ružový (Mama). Fajky úloh ostávajú prepojené ako doteraz. Po pôrode Plán bez zmeny – jeho oblasti
  (Doma, Doklady, Rodina) nemajú rovnaký podrobný zoznam (Praktické zoznamy po pôrode sú Zdravie, Lekár, Starostlivosť, Cesta).
- **Príprava na pôrod má jeden vstup – dlaždice „Čo chceš pripraviť?“.** Zoznam „Vyber oblasť“ sa pred pôrodom už neukazuje (Praktické zoznamy,
  späť zo zoznamu, história – všetko vedie na dlaždice); kód zoznamu ostáva pre obdobie po pôrode.
- **Vlastné ikony:** Doklady = `document` (list s ohnutým rohom a riadkami; predtým knižka `book` ako Tehotenská a Zdravotná knižka) – v Pláne,
  Príprave, zozname Doklady aj pri úlohách „Skontrolovať doklady rodiča“ a „Rodný list“; Príprava na pôrod = `birthPrep` (srdce s fajkou;
  predtým `checklist` ako úlohy Plánu) – domov, Všetko, hľadanie, Mama. Taška ostáva `bag`.
- **Lišta:** pri otvorenom Pláne svieti Rodina (Plán patrí Rodine), nie Domov – rovnako ako Príprava → Mama (4.2.3).
- **Názov na skratke domova je vždy na jednom riadku** – na každej šírke (aj 320 px) a v každom budúcom jazyku; nikdy „…“ ani druhý riadok.
  Funkcia môže mať **krátky názov len pre skratku** (údaj `short` pri funkcii, `features.X.short`, alebo `{ label, short }` pri skratke –
  preklad dodá vlastný); plný názov ostáva v hlavičke okna, vo Všetko, v hľadaní a v `aria-label` skratky. Krátke názvy: Príprava na pôrod →
  „Príprava“, Otázky pre lekára → „Otázky“, Zdravotná knižka → „Knižka“. Starostlivosť, Čo je bežné, Tvoje telo, Kalendár, Aktivity a Zúbky
  bez zmeny (Starostlivosť má na 320 px po zmene okraj ≥ 8 px bez zmeny názvu aj písma). **Rozpočet pre preklad:** krátky názov ≤ 61 px pri
  14 px (≈ 8 znakov). Prečo (Samo): Guguboo má byť európska / svetová appka – zalomené názvy pôsobia pokazene a dlhšie jazyky (DE, HU, FI) by
  to zhoršili. Meranie: `guguboo-v2/docs/ux-master/audit-skratky-4.2.7.md`.
- Testy: sada „Kontrola 4.2.7“ v `test.html` (C5 meria jeden riadok a okraj vo všetkých obdobiach na 320 × 568 a 360 × 780, pseudopreklad × 1,4
  len ako upozornenie). Testy 4.2.3 (skratka „Príprava / na pôrod“), 4.2.5 (N5) a 4.2.6 (B9, B10) upravené – zoznam „Vyber oblasť“ už nie je.

## 2026-11-29 – Samo (Master 4.2.6)
- **Jeden názov pre jednu oblasť:** „Doma“ (nie „Domov pre bábätko“) a „Doklady“ (nie „Doklady a vybavovanie“ ani „Vybaviť“) – v Pláne,
  Príprave na pôrod, Praktických zoznamoch aj v odpovediach GuguChatu. Overené, že ide o tú istú oblasť: úlohy Plánu „Doma“ sa odfajknú
  zo skupín zoznamu Doma, oblasť Plánu „Doklady“ má tie isté úlohy ako zoznam Doklady (+ oznámenie tehotenstva). Staré názvy ostávajú
  v hľadaní ako synonymá. Lišta „Domov“ (domovská obrazovka) je iná vec a ostáva.
- **Taška do pôrodnice má vlastnú ikonu `bag`** (taška so širokým uchom a malým srdcom, linková 24 × 24, ťah 16 – nová, žiadna existujúca
  nesedela: `travel` = kufor Cestovania, `shopping` = vozík Nákupu, `lock` má podobný oblúk). Všade, kde je Taška: Príprava na pôrod,
  Praktické zoznamy (riadok aj hlavička), Plán (úloha „Zbaľ tašku do pôrodnice“), hľadanie (nová položka „Taška do pôrodnice“ – GuguChat ju ponúkne ako miesto v appke a otvorí zoznam; jeho tlačidlá sú bez ikon),
  Naše momenty („Taška do pôrodnice je zbalená“). Oblasť Plánu „Pôrodnica“ ostáva s ikonou `hospital` (4.2.5).
- **Plán patrí Rodine:** štvorčeky ikon v Pláne zelené (`--g2-rod` / `--g2-rod-bg`, deň aj noc) – úlohy, oblasti prípravy aj okno oblasti
  otvorené z Plánu. Tlačidlá ostávajú vo farbe značky. Tvoj mesiac patrí Bábätku (skupina Bábätko vo Všetko) a nemá štvorčeky ikon – nemenené.
  Pôrodnica: v Pláne zelená, v Príprave na pôrod ružová – farba = oblasť okna.
- **Opravy (Product Lead):** predložky a spojky v položkách zoznamov sa nezalomia na konci riadku (`g2NbWrap` vynecháva už len text priamo
  v `<label>`, nie celý popisok); pruh postupu v noci s tmavou dráhou a výplňou vo farbe oblasti (pred pôrodom Mama, po pôrode Rodina) –
  nahrádza svetlú dráhu `#7a7398` z 4.0.3, počet je vždy aj textom; nočná ružová Mamy svetlejšia `#ffc4d6` (predtým `#f0b0c6`) a ikona
  v hlavičke zoznamu 26 px; počty jednotne „0 z 13“; políčko 12 px od textu; Plán „Aby bolo jasné, kam ísť a čo čakať.“ (bez rodu, aj
  Ošetrovné v Úradoch); úvodná veta Plánu 18 px pod hlavičkou; Tvoj mesiac – poznámky a zdroj vľavo, odkaz na zdroj vo farbe značky bez
  podčiarknutia (v ostatných oknách ostáva zdroj sivý s bodkovaným podčiarknutím podľa Audit V21 – na rozhodnutie, či zjednotiť).
- Testy: sada „Kontrola 4.2.6“ v `test.html`.

## 2026-11-29 – Product Lead (Master 4.2.5: drobné nálezy)
- **Karta týždňa:** keď sa „· 37,6 cm“ zalomí (320 px), druhý riadok začína „37,6 cm“ – bodka sa na zalomení skryje (ostáva pre čítačku);
  v jednom riadku ostáva „karfiol · 37,6 cm“. Zalomenie meria JS (`g2HeroDot`), text v DOM sa nemení.
- **Skloňovanie čísla so slovom:** pri rozsahu rozhoduje posledné číslo – „0–1 mesiac“, „1–2 / 2–3 / 3–4 mesiace“, „4–6 mesiacov“
  (odznak Tvojho mesiaca aj popis čipov pre čítačku; na čipe ostáva „mes.“). Rovnako „1 deň / 2 dni / 5 dní“ (dni do termínu, GuguChat
  „o N dní“, Naše momenty, starší kód), „1 fotografia / 2 fotografie“, „1 prvý raz / 2 prvé razy“, „1 položka / 2 položky“.
- **Tvoj mesiac:** „Každé bábätko je iné a má vlastné tempo.“ je poznámka pod zoznamom (Drobné sivé), nie odrážka; text bez zmeny.
- **Pôrodnica má vlastnú ikonu** `hospital` (budova s krížikom, Phosphor ako ostatné) – oblasť Plánu aj voľba v Príprave na pôrod
  (predtým ikona úloh / Plánu, resp. špendlík). Taška ostáva so zoznamom.
- **Podstránky Prípravy na pôrod** (Taška, Doma, Doklady = Praktické zoznamy pred pôrodom) majú štvorčeky ikon vo farbe Mamy; zaškrtávanie
  a tlačidlá ostávajú vo farbe značky. Po pôrode Praktické zoznamy bez zmeny.
- **Plán a Tvoj mesiac** sa otvárajú cez rovnaký závoj ako ostatné okná (rgba(40, 33, 51, .32) + rozmazanie 11 px), nie tmavý tieň bez rozmazania.
- **Všetko – „Telo po pôrode“:** zalomenie nespôsobuje prilepená predložka – na 390 px sa názov nezmestí (113 px textu, 110 px miesta);
  bez prilepenia by bolo „Telo po / pôrode“. Na 430 px je v jednom riadku. Nemenené (zmena odsadení dlaždíc = dizajn); test overuje,
  že sa názov dlaždice zalomí len vtedy, keď sa nezmestí.

## 2026-11-29 – Product Lead (Master 4.2.4: opravy po nezávislej kontrole snímok 4.2.3)
- **Plán:** „Vybavené“ a „Pripomeň o týždeň“ sú aj v noci tlačidlá – nočná fialová pilulka `--v5-brand-soft` s textom `#c6bcff`
  (≥ 4,5 : 1), text = Odkaz 700 15 (deň aj noc). Štítok „Príprava podľa oblastí“ zarovnaný s „Teraz“.
- **Oblasť „Doma“** pred aj po pôrode (predtým pred pôrodom „Domov“ – ten istý názov ako Domov na lište); aj v okne Príprava na pôrod.
  Zoznam „Domov pre bábätko“ v Praktických zoznamoch je iná vec a ostáva.
- **Tvoj mesiac:** vybraný čip bez fialovej žiary, číslo a „mes.“ / „teraz“ bližšie k sebe. Nadpisy kariet sú Hlavné 700 18 = rovnako ako
  nadpis okna (nič väčšie ani hrubšie – overuje test aj pre Plán a Prvé razy).
- **Jedna vec = jedna ikona:** Telo po pôrode = lotos (ako Tvoje telo; lístok ostáva Čo je bežné), Kontrola po pôrode = stetoskop (ako
  návšteva lekára; kalendár ostáva Kalendáru).
- **Karta týždňa:** „· 37,6 cm“ sa zalomí spolu – bodka ide na nový riadok s údajom (prvok `.g2-hero-size`), text sa nemení.
- **Mama:** veta „Guguboo informuje, neradí…“ zarovnaná s kartami a 14 px pod nimi. Štítky sekcií (Spolu, Čakanie na teba, Tehotenská
  knižka) bez odsadenia – zarovnané s podnadpisom.
- **Domov:** tieň kariet sa už neoreže rovnými hranami – posúvateľný domov siaha cez okraje stránky a 22 px pod poslednú kartu
  (obsah ostáva na mieste, domov sa neposúva). Platí od výšky 540 px (nižšie sa domov posúva celý).

## 2026-11-29 – Samo (Master 4.2.3)
- **Naše momenty celé vo farbe oblasti Rodina** (zelená `--g2-rod` / `--g2-rod-bg`, v noci nočné tokeny): Prvé razy (dlaždice zelené,
  ikona v bielom krúžku zelená, v noci krúžok `#2c4a42`; zapísaný prvý raz = zelený rámik 2 px), časová os (bodky a čiara), Albumy
  (štvorčeky), „Naposledy“ a karta „Stalo sa už?“. Prečo: Prvé razy boli fialové, kým rozcestník Naše momenty už mal zelené ikony –
  rozhodnuté zjednotiť celú časť, nie len Prvé razy. Tlačidlá (Uložiť moment, Áno, dnes) ostávajú vo farbe značky.
- **Plán má rovnaký rám ako ostatné okná:** zaoblená karta s okrajom a tieňom nad lištou (šírka min(100vw − 20 px, 460 px), zhora 6 px,
  zdola nad lištou), hlavička ako jednotná hlavička okna (výška 68 px, nepriehľadná, rovnaká poloha tlačidiel). Platí aj pre Tvoj mesiac –
  je to to isté okno (`.g2-window`).
- **Všetko – „Nálada a spánok“ / „Nálada a podpora“ = dlaždica ako ostatné** (ikona + názov, bez šípky „›“ a podnadpisu), na celú šírku
  navrchu skupiny Mama.
- **Príprava na pôrod patrí Mame (ružová) všade:** skratka na domove, Všetko (presunutá zo skupiny Bábätko do Mama), záložka Mama
  (nový riadok pod Jedlo a pohyb), vnútro okna (štvorčeky ružové) a lišta (pri otvorenej Príprave a Taške pred pôrodom svieti Mama).
  V záložke Bábätko pred pôrodom už nie je – pravidlo 2A „farba = skupina vo Všetko“ by inak neplatilo. Po pôrode bez zmeny.
- **Skratka na domove sa zalomí „Príprava / na pôrod“:** názov skratky je v `<span class='g2-short-name'>` (bol priamo vo flexe a
  `g2NbWrap` ho vynechával), predložka sa prilepí systémovo; text sa nemení.
- **Mama v noci – čip Telo tlmený** `#5c4633` (predtým sýty jantár `--g2q-peach-3`): rovnako tmavý a nie sýtejší ako Oddych a Opora,
  text ≥ 4,5 : 1. Kruh na domove má jantár ďalej.
- Testy: sada „Kontrola 4.2.3“ v `test.html`.

## 2026-11-28 – Product Lead (Master 4.2.2a: druhá kontrola snímok 4.2.2, odolnejšie testy)
- **Jantár v noci – svetlejší začiatok prechodu** `#b2721f` → `#9a6220` → `#7b4c19` → `#6c4216`; kontrast ikony ≥ 4,5 : 1 sa meria pod ikonou
  (ikona leží v strede prechodu), nie na každej zastávke.
- **Zalomenie:** prilepujú sa aj predložky po, na, do, od, za, zo, vo, ku, so, bez, pri, pod, nad, pre, cez; „·“ ostáva pri slove pred ním
  a číslo s jednotkou („37,6 cm“) sa neroztrhne.
- **Noc:** čipy Oddych / Telo / Opora v nočných odtieňoch (ružová, jantár, fialová) so svetlým textom; úchyt zásuvky Všetko a lišty bez
  pozadia (za úchytom bol obdĺžnik, značka aktívnej položky bola prekrytá); vrch zásuvky v noci s jemnou svetlou linkou a o odtieň
  svetlejší (`#141a2b`); Prvé razy majú nočný krúžok pod ikonou.
- Veta „Guguboo informuje, neradí…“ je všade vľavo. Koniec úvodu: „Kontakt si môžeš uložiť do Guguboo.“ (bez rozkazu).
- **Testy (`test.html`):** v testovacom rámci sú prechody a animácie vypnuté (v karte na pozadí ich prehliadač neposúva – okno ostalo
  „visibility: hidden“), `waitFor` čaká do 8 s, `sleep` sa plánuje cez MessageChannel (v karte na pozadí by reťaz časovačov
  spomalila beh na hodiny), `?test=časť|časť` spustí len vybrané testy. Appka sa kvôli testom nemenila.

## 2026-11-28 – Product Lead (Master 4.2.2: opravy po nezávislej kontrole snímok 4.2.1)
- **Kruh v noci – broskyňa = sýty teplý jantár** `#9a6220` → `#6c4216` (odtieň ~32°, sýtosť ≥ .6), nie hnedá/medená (`#93603f` z 4.2.1).
  Ikona `#f5f2fb` má ≥ 4,5 : 1 na každej zastávke – preto svetlejší jantár nejde (napr. `#b7773a` by mal len ~3,3 : 1). Platí pre Spánok
  po pôrode aj Čo beriem pred pôrodom.
- **Krúžok ovocia na karte týždňa v noci** z nočnej palety (fialová `--g2q-lilac-3`, okraj `#6b5ca6`), nie olivovo-khaki.
- **Modrá Bábätka v noci** `#2b4166` (predtým `#24324a` splývala s kartou a pôsobila ako neutrálny tmavomodrý krúžok). Skratky po pôrode
  (Starostlivosť, Aktivity, Zdravotná knižka) sú všetky funkcie Bábätka, preto majú všetky modrú – rovnaké pravidlo ako pred pôrodom (2A).
- **Celé okno jednou farbou oblasti:** Starostlivosť je celá modrá (Bábätko) – aj Kontakty na pomoc (nahrádza „Kontakty na pomoc zelené“ z 4.2.1).
- **Hlavička okna nepriehľadná** (deň aj noc, všetky okná s jednotnou hlavičkou) – posúvaný obsah pod ňou nepresvitá.
- **Pretočenie (Prvé razy)** = bábätko na chrbte (hlava, telo, nôžky a ručička hore) + oblúková šípka.
- **Jednopísmenové predložky a spojky** (a, i, o, u, v, z, s, k) nezostávajú na konci riadku a rok v dátume nie je sám na riadku –
  systémovo pri vykreslení (`g2NbWrap` vo `v5-mobile.js`, prvok `<g2-nb>` s `white-space: nowrap`); text sa nemení (aj hľadanie a testy
  vidia obyčajnú medzeru). Vynechané polia, editovateľný text, hlavička okna, popisky polí a text priamo vo flex/grid kontajneri.
- **Koniec úvodu:** veta = Bežné (tmavá), zdroj pod ňou = Drobné 14 px sivý; „overené 13. 11. 2026“ sa nezalomí.
- **Plán:** „Prvý rok s bábätkom“ (obdobie) = Bežné tmavé ako nadpis obdobia, „Teraz“ ostáva skupina Drobné s väčšou medzerou nad ňou.
- **Všetko:** „Nálada a spánok“ bez ružového okraja – rovnaký okraj ako ostatné karty (nevyzerá ako vybraný stav).
- **Mama:** „+“ Pitného režimu vo farbe Mamy (ružová, ≥ 4,5 : 1); Opora v Čase pre teba fialová `#ebe3fc`, nie modrá Bábätka.

## 2026-11-28 – Product Lead (Master 4.2.1: opravy po nezávislej kontrole snímok 4.2)
- **Jeden názov „Nálada a spánok“** po pôrode aj vo Všetko (tá istá časť ako v Mame). Pred pôrodom ostáva „Nálada a podpora“ – je to
  otázka do GuguChatu o pomoci a podpore (bez spánku); rovnako „Nálada a podpora“ v Čase pre teba (linka a kontakty).
- **Nadpisy skupín vo Všetko = Bežné vo farbe oblasti** (nie Hlavné), štvorček svetlý ako všade – nadpis okna „Všetko“ je najvýraznejší.
- **Farba oblasti aj vo vnútri okien:** Starostlivosť – štvorčeky modré (Bábätko), Kontakty na pomoc zelené (Rodina);
  „Plač, teplota a iné“ má ikonu teplomera (iskra patrí Prvým razom).
- **Skratky na domove aj na nízkom telefóne** (výška < 720 px) majú ikonu v štvorčeku farby oblasti (menšom, 26 px).
- **Kruh v noci – broskyňa = teplý jantárový súmrak** (`#93603f` → `#66402c`), nie hnedá/khaki; ikona ≥ 3 : 1.
- **Prvé razy:** názvy dlaždíc Bežné 500; podnadpis „Ťukni a zapíše sa. Druhým ťuknutím zrušíš.“; pretočenie, sedenie a lezenie
  ako hrubšie postavy (telo 36–40, končatiny 20), lezenie bez „schodov“.
- **Drobné texty:** Nákup – „napr. veľkosť 3“; Naše momenty – nad poslednou spomienkou „Naposledy“; Mama – Pitný režim bez
  „pridať pohár“ (stačí „+“); Plán – „Vybavené“ a „Pripomeň o týždeň“ vedľa seba.
- **Koniec úvodu po pôrode:** vek len raz (vo vete, bez pilulky); veta o hlase informatívne podľa zdroja („Bábätko rado počúva tvoj
  hlas – keď sa s ním rozprávaš, čítaš mu alebo spievaš.“, PBB: „They enjoy hearing your voice.“ – rovnako v Tvojom mesiaci);
  pri zdroji dátum overenia.
- **Testy čakajú na vykreslenie** (`waitFor`, poll do 2 s) namiesto pevných oneskorení; nadpis okna sa zladí hneď pri zmene obsahu
  (nie cez `requestAnimationFrame`, ktorý prehliadač v skrytom rámci brzdí).

## 2026-11-28 – Samo (Master 4.2: 8 dizajnových návrhov podľa odporúčania, `guguboo-master/prototyp-navrhy.html`)
- **1B Kruh v noci = vlastná nočná paleta** (tokeny `--g2q-<farba>-0…3` a `--g2q-<farba>-ink` v `master.css`, deň aj noc): tmavé
  tóny ruže, broskyne, modrej, fialovej a mätovej, ikony a stav svetlé `#f5f2fb` (ikona .85), bez filtra jasu. V tme svieti najmenej.
- **2A Štvorček pod ikonou má farbu oblasti, kam funkcia patrí** (Bábätko modrá, Mama ružová, Rodina zelená – podľa skupín vo Všetko):
  rovnaká funkcia = rovnaká farba na domove, v záložkách aj vo Všetko (napr. Starostlivosť, Aktivity, Zdravotná knižka modré,
  Kalendár zelený, Tvoje telo a Pitný režim ružové). Všetko bez opačného vzoru: biela dlaždica, farebný štvorček. Oddych · Telo ·
  Opora v Čase pre teba ostávajú farebné.
- **3A Nálada a podpora = bublina so srdcom** (`moodBubble`) všade (Všetko, Mama, Nálada a spánok, Čas pre teba), nie záchranné koleso.
- **4A Bábätko:** bez tlačidla „+ Nový záznam“; riadok Denné záznamy má okrúhle „+“ 48 px (aria-label Nový záznam) – riadok = Prehľad
  dňa, „+“ = Čo chceš zaznamenať?
- **5A Naše momenty:** karta Naša časová os ukáže poslednú spomienku (názov a dátum, s fotkou fotku); bez spomienky pôvodný stav.
- **6A Koniec úvodu po pôrode:** bábätko v zavinovačke (`GugubooBabyFigure.swaddleSvg`, paleta plodu), vek v pilulke („10 dní“).
- **7A Prvé razy, časová os a „Stalo sa už?“ = linkové ikony** namiesto emoji (rovnaká vec = rovnaká ikona ako inde: Pohyby bellyKick,
  Bruško camera, kočík babyHub, mesiac moon, príkrm bowlFood, Prehliadky health, Očkovanie checklist…; nové smile, laugh, roll,
  sprout = klíček, heartbeat = srdiečko, onesie = prvá vec, sit, crawl, stand). Emoji ostáva len v obrázku albumu na zdieľanie.
- **8A Jeden nadpis v hlavičke okna, na jednom riadku:** hlavička = názov otvoreného okna alebo časti (Mama → „Nálada a spánok“,
  Naše momenty → „Prvé razy“); bývalý druhý nadpis v obsahu je Drobné (Nákup → „Spoločný zoznam“, Plán → „Teraz“). Ak sa názov na
  úzkom telefóne nezmestí, v hlavičke sa skryje lupa (hľadanie ostáva na domove a vo Všetko), „…“ až potom.

## 2026-11-28 – Samo (Master 4.1: vlastné potvrdzovacie okná, dátum súm)
- **Žiadne systémové okienka** (`confirm()`, `prompt()`, `alert()`) – namiesto nich jedno okno Guguboo `G2Confirm` v `g2-windows.js`
  (`G2Confirm.ask({ title, text, ok, cancel, danger, input })` → `Promise<boolean>`, s poľom → text alebo `null`). Esc, systémové späť,
  × (44 px) aj ťuk vedľa = Zrušiť; fokus po otvorení na nadpis (pri poli do poľa), po zatvorení späť na tlačidlo, ktoré ho otvorilo;
  nadpis Hlavné, text Bežné, tlačidlá Odkaz. Pri mazaní tlačidlo jemne ružové (farba Mamy), nie výstražná červená; bezpečná voľba
  „Zrušiť“. Texty bez zmeny významu – otázka je nadpis, vysvetlenie text. Výbery `<select>` a polia dátumu/času zatiaľ ostávajú systémové.
  `test.html` kontroluje, že v kóde Master niet `confirm(` / `prompt(` / `alert(`.
- **Pri úradných sumách vždy dátum:** navrchu Úradov Drobné „Sumy platné v roku 2026 · overené 16. 11. 2026. Kde štát už zverejnil
  sumy na rok 2027, sú uvedené tiež; ostatné doplníme, keď ich zverejní.“ (z dát `meta.amounts_checked`). Po Novom roku bez novej
  kontroly appka nepíše „platné“, ale „Od 1. 1. RRRR sa mohli zmeniť – aktuálnu sumu nájdeš na oficiálnej stránke úradu.“
  Pri sume v detaile „Orientačná suma · overené D. M. RRRR · údaj platí od … (ak to zdroj uvádza). Presnú výšku určí úrad v rozhodnutí.“
  Rovnaká veta je v GuguChate pri príspevkoch so sumou; na webe veta „Sumy a úradné údaje pravidelne overujeme…“.

## 2026-11-28 – Samo (bez odborného potvrdzovania)
- **Odborné potvrdenie (lekár, pôrodná asistentka) nerobíme a nebudeme** – Guguboo nie je lekárska appka. Značky ⚕ „na potvrdenie
  garantom“ už neplatia. Dôsledok: v appke smie byť len ľahký informatívny obsah, ktorý doslovne zodpovedá oficiálnemu zdroju
  (so zdrojom a dátumom overenia); čo by potrebovalo odborné posúdenie, do appky nepatrí. Nahrádza „garant ⚕“ z 16. 11. a 2.7.

## 2026-11-28 – Product Lead (Master 4.0.3)
- **Bežiaci čas v strede kruhu:** slovo („Spí“, „Kontrakcia“…) má prednosť pred veľkosťou času – najprv sa skryje ikona, čas sa zmenší
  až na 15 px, až potom zmizne slovo; v najmenšom strede čas bez sekúnd v tvare „1 h 47“ (celý čas je v okne merania).

## 2026-11-28 – Product Lead (Master 4.0.2: dorovnanie po kontrole snímok)
- **Zvuk na domove:** keď hrá biely šum / uspávanka, ovládanie je v riadku „Dnes stačí jedno“ („Hrá · Biely šum · Vypnúť“), plávajúci
  prehrávač sa na domove neukazuje – kruh sa kvôli nemu nezmenší (375 × 667 ~188 px). Hlasitosť a časovač sú v okne Spánok a zvuky.
- **Fokus po otvorení okna** vždy na nadpis (bez rámika), rámik na tlačidlách len pri klávesnici (`:focus-visible`) – systémovo v `g2-windows.js`.
- **Kontakty na pomoc:** „Zavolať 155“ a „Zavolať 112“ navrchu, plné ako v GuguChate; pod nimi jedna veta (155 najviac dvakrát).
- Jeden odkaz späť dole (odkaz vo farbe značky, bez pozadia) – aj v Albumoch a Našich momentoch („‹ Naše momenty“ namiesto tlačidla „Späť“).
- Aktivity: jeden zdroj CDC s jedným dátumom pod stránkou; „Pre rodiča“ s ikonou chevron. Plán: „Hotovo 0 z 5“; názvy úloh bez osamoteného slova.

## 2026-11-28 – Samo (Master 4.0.1: opravy po kontrolnom audite 4.0)
- **Núdzová veta E0 (nová, `g2-safety.js`) ⚕ na potvrdenie pediatrom / záchranárom:** „Ak niekto nedýcha alebo ťažko dýcha, dusí sa,
  modrie, je v bezvedomí, má kŕče, silno krváca alebo sa vážne zranil, volaj hneď 155 (záchranná služba) alebo 112.“ Zdroj slovensko.sk
  (životná situácia o národných linkách, zmena 17. 2. 2021), overené 27. 11. 2026. GuguChat ju pri akútnom ohrození (bábätko, mama,
  ktokoľvek) dáva ako prvú, vo všetkých obdobiach; rozpoznáva bežné formulácie s aj bez diakritiky („ťažko/zle dýcha“, „modré pery“,
  „je celé modré“, „nedá sa zobudiť“, „dusí sa“, kŕče, vážny úraz…). Prečo: audit našiel, že „bábätko ťažko dýcha“ dostalo
  „nemám overenú odpoveď“.
- **Bezpečnostné vety podľa situácie:** sebapoškodenie (aj „mám myšlienky, že si ublížim“) = E6 (112 + Nezábudka); E7 len pôrodné príznaky
  (plodová voda, krvácanie v tehotenstve, kontrakcie) a doplnená o spúšťače a naliehavosť NHS („nečakaj do rána, aj v noci“, overené
  27. 11. 2026) ⚕; silné krvácanie a iné príznaky po pôrode = E1; mžitky, rozmazané videnie, silná bolesť hlavy v tehotenstve = E2.
  Kontakty na pomoc otvorené z Nálady sú o mame (E6, Nezábudka, po pôrode E1), inde po pôrode pediater + E5 + E1.
- **Aktivity „Pre rodiča“ (OBSAH N4, Samo 28. 11.):** bez označovania stavu („Už to robí / Zatiaľ neviem / Opýtať sa pediatra“ – bolo to
  samohodnotenie; kód vypnutý, nie zmazaný). Namiesto toho informatívny zoznam overených viet CDC z Tvojho mesiaca („Okolo N mesiacov
  veľa bábätiek…“) + „Každé bábätko je iné…“, Zdroj: CDC · overené 13. 11. 2026; po 12. mesiaci sa časť nezobrazí (nie je overená veta).
- Drobné: Dýchaj so mnou bez tipu 40. týždňa (Z10 ostáva na Samovi); Tvoj mesiac po 12. mesiaci bez „teraz“ a s vetou „Obsah je zatiaľ
  do 1. roka“; zoznamy „Na kontrolu so sebou“ a „Zápisy pre lekára“ (predtým dva podobné názvy); veta „Telefón ani reproduktor
  nedávaj k hlave dieťaťa“ a „Svoje meno začne poznávať okolo 9. mesiaca“ (bez zdroja, norma/pokyn) preč.

## 2026-11-27 – Samo (Master 4.0: zmeny funkcie po úplnom audite 3.9.2)
- **Profil → Rodina bez oprávnení a upozornení** (audit F7): appka nemá účty ani zdieľanie, nikto iný ju nevidí – voľby
  „Oprávnenie“ a „Upozornenia“ sú vypnuté (kód ostáva, podmienka `MASTER`), kým neprídu účty.
- **Stred kruhu pri bežiacom spánku / kontrakcii / kŕmení / Na brušku** (F8): ťuk meranie neukončí – otvorí okno merania
  („Zobudilo sa teraz“, „Skončila teraz“… je tlačidlo v okne) a z neho je odkaz „Dnes ›“ na Prehľad dňa. V strede už nie je pilulka „Zobudilo sa“.
- **„Denné záznamy“ = história záznamov = Prehľad dňa** (T2): Bábätko, Všetko a GuguChat otvoria okno Dnes; odkaz „Všetky denné
  záznamy ›“ v okne Dnes zmizol (viedol na „Čo chceš zaznamenať?“). „+ Nový záznam“ (Kúpanie, Teplota, Poznámka) ostáva; Spánok,
  Kŕmenie a Plienky v ňom otvoria okno dielu kruhu (jedna vec, jeden názov a ikona).
- **Prvý pohyb: „Cítim už dlhšie“** (F17): vedľa „Cítila som ho“ – rovno k zápisu pohybov, bez dátumu a bez spomienky s dnešným dátumom
  (`state.v5.firstMoveEarlier`).

## 2026-11-27 – Samo (Master 4.0, časť B: spresnené pravidlo „sprievodca, nie lekár“)
- **Spresnené pravidlo (nahrádza „odstráň, ak sa nedá“ z 26. 11.):**
  - **Povolené:** obsah z oficiálneho zdroja v mäkkej informatívnej forme („Podľa NHS…“, „NHS uvádza…“, „môže sa stať…“,
    „zvykne…“, „môže pomôcť…“), vždy so zdrojom a dátumom overenia. Aj množstvá, ak sú podané ako „NHS uvádza najviac 200 mg“.
  - **Zakázané:** diagnóza a samohodnotenie (vyhodnocovanie zápisov, „ak dieťa nerobí X…“ ako posudok), rozkazy („musíš“,
    „nesmieš“, „nevyskakuj“, „mala by si“), normy („by sa malo“) a tlak – ciele, počítadlá, dávky ako povinnosť.
- **Čo sa podľa toho v 4.0 zmenilo** (audit `AUDIT_3.9.2_ZDRAVIE.md`): kofeín a ryby ostávajú ako „NHS uvádza…“ + otázka pre lekára;
  Cviky bez cieľa 150 min a bez počítadiel (dáta záznamov ostávajú), postup cvikov po pôrode ako opis NHS bez rozkazov;
  Tvoj týždeň – tipy a vety „Ty“ prepísané na „môže pomôcť…“, vety „by sa malo hýbať“ preč (E3 od 24. t.), 42. t. „urýchliť“ preč;
  Tvoj mesiac – „Okolo N mesiacov veľa bábätiek…“ + „Každé bábätko je iné“, bez zoznamu „ak zatiaľ nerobí…“ (len veta pre pediatra
  + otázka), obdobia po 12. mesiaci skryté; bezpečný spánok na jednom mieste (`g2-safety.js`, NHS, ⚕), inde len odkaz;
  menštruačný kalendár zápisy nevyhodnocuje; fľaša „podľa návodu na balení“ (3.5.1); Zúbky – informatívna veta NHS;
  Počasie – vety „Podľa NHS / AAP / WHO / The Lullaby Trust…“, bez zdrojov cez TASR; kruh bez pokynov k telu bez zdroja.
- **155 / 112 a bezpečnostné vety len v `g2-safety.js`:** GuguChat, Zúbky a kruh preberajú E1/E3/E5/E6/E7 doslovne;
  E6 a E7 majú zdroj a dátum overenia (27. 11. 2026).
- Kontrola: `test.html`, sada „Sprievodca, nie lekár“ (rozkazy, „mala by si“, „by sa malo“, ciele, počítadlá, „Väčšina … do N“,
  samohodnotenie, 155/112 mimo `g2-safety.js`).
- Na rozhodnutie Sama ostáva: Z10 (Dýchaj so mnou), Z12 postupy v úlohách Rodiny, Z15 (zoznam „vynechať“, alkohol), Z32, Z33, Z35.
  Úradné sumy 2027 (Z28–Z30) bez zmeny – treba overiť po zverejnení.

## 2026-11-27 – Samo (Master 3.9.2: skratky ostávajú s textom, tri nové ikony)
- **Skratky na domove ostávajú s textom.** Slepý test (`guguboo-master/prototyp-skratky.html`) ukázal, že bez textu fungujú
  len Kalendár, Zúbky, Aktivity (kocky) a Starostlivosť (zavinuté bábätko); Tvoje telo, Čo je bežné, obe knižky, Otázky pre lekára
  a Príprava na pôrod nie – v každom období by bola aspoň jedna nezrozumiteľná. Sprievodca to nezachráni (skratky sa menia podľa obdobia).
- **Nové ikony všade, kde je funkcia:** Starostlivosť `swaddle` (namiesto ruky so srdcom – pôsobila ako charita),
  Aktivity `blocks` (namiesto postavy – pôsobila ako cvičenie), Otázky pre lekára `doctorQ` (rovnaká ako diel kruhu).

## 2026-11-27 – Samo (Master 3.9.1: Hlavné 700, prehliadka podľa systému)
- **Hlavné = 700 namiesto 800** (token `--t-main` v `g2-text.css`, platí všade: pozdrav, meno bábätka / týždeň, úloha
  „Dnes stačí jedno“, nadpisy okien a kariet, aj úvod). Prečo: Samo – „Dobrý deň, Kristína“ a „Ozvi sa pediatrovi po návrate
  domov“ boli „strašne hrubé“. Odkaz ostáva 700 vo farbe značky; 800 už len pri bežiacom čase (Číslo).
- **Prehliadka (`v2-tour.js`) zladená s 3 úrovňami:** nadpis = Hlavné (predtým 19–22 px), text = Bežné, „Vitaj v Guguboo“ /
  počítadlo krokov = Drobné bez roztiahnutia písmen (predtým 11 px fialové tučné), „Teraz nie“ / „Preskočiť“ = Odkaz vo farbe
  značky (predtým 16/800 sivé), popisky lišty v kroku Spodná lišta = Drobné. Texty bez zmeny. Fokus po otvorení na nadpis
  (bez rámika), ako okná kruhu v 3.9 – rovnako okno Údaje a záloha. V noci „Teraz nie“ bez tmavého obdĺžnika a iskra viditeľná.
- **Nič v okne nie je väčšie ako jeho nadpis – ani v úvode:** počet pohárov v okne Pitného režimu (bol 44 px), upravovaný čas
  v okne Upraviť (36 px) a vek bábätka na konci úvodu po pôrode (bol 44–54 px) sú Hlavné. Výnimka ostáva len pre bežiaci čas.
- Dorovnané podľa nového testu: Plán („Čoskoro“ bez kapitálok, „budúci týždeň“ 12 px → Drobné), okná kruhu (dni a hodiny
  v mriežke Pohybov a dni v Čo beriem 11–12 px → Drobné, „dnes“ len farbou; položky Čo beriem a otázky = Bežné; „Upraviť“
  v Prehľade dňa = Odkaz), Oznámenie (voľby 13,5/600 → Bežné, nadpisy kariet = Hlavné), úvod (tlačidlá a odkazy boli 500 –
  prehrávali kvôli váhe `:is()`, teraz Odkaz; „Späť“ vo farbe značky).
- **Na rozhodnutie (Samo):** koniec úvodu po pôrode – v kruhu je teraz len „10 / dní“ v Hlavnom (predtým veľké číslo), kruh pôsobí
  prázdnejšie; možnosti: nechať, alebo doplniť ilustráciu bábätka ako pred pôrodom (ovocie).

## 2026-11-27 – Product Lead (Master 3.9: grafické dorovnanie)
- **Stav v dieli kruhu má vždy 14 px (úroveň Drobné, min. 13 px), alebo sa v tom diele vynechá** (pravidlo 3.4) – už žiadna
  výnimka 10,5 px. Ikony ostávajú presne na mieste ako v 3.8 (poloha sa nepočíta s väčším stavom). Dôsledok: na 390 × 844 sa
  zmestia krátke stavy (čas, „3×“, „1 z 2“, „2 otázky“, „120 ml“, „bdie 2 h“); „pred 45 min“ sa do pásu nezmestí nikde a na
  375 × 667 / 320 × 568 ostáva v kruhu väčšinou len ikona. Stav je vždy aj v aria-label dielu a v okne dielu.
- **Šípky „›“ „‹“ a zatvorenie „×“ sú linkové ikony** (`chevronRight`, `chevronLeft`, `close` v `iconPaths`, ťah 16), v texte cez
  `GugubooV5.glyph(…)` – veľkosť 1em, farba textu. Texty a aria-labely bez zmeny. „×“ ako „krát“ pri počtoch („3×“) ostáva písmom.
- **Zámok v súkromnom denníku = ikona `lock`** (nie emoji 🔒) – v ovládaní nie emoji.
- **Malý telefón (len CSS podľa výšky):** pod 720 px kruh vyplní celú výšku karty a karta má tenší okraj (375 × 667: kruh ~165–187 px);
  pod 600 px sa karta kruhu smie zmenšiť pod 150 px, aby sa domov neposúval (320 × 568: kruh ~95–140 px); na úzkom a nízkom
  telefóne (šírka < 360, výška < 660) majú skratky len názov bez ikony (názov sa inak orezával).
- **Po vizuálnej kontrole (QA 3.9):** malý kruh (≤ 150 px) má v strede len slovo „Dnes“ bez hodín; na 320 × 568 tesnejšie
  medzery domova (kruh v 38. t. 95 → 127 px); v noci text karty týždňa/bábätka bez vlastného pozadia; okná bez tlačidla späť majú
  nadpis pri okraji; zámok s užším a vyšším oblúkom (ikona `lock` všade); „✓ Vybavené“ v Pláne a Úradoch = ikona `check`;
  „×“ v stave „3×“ hrubšie ako písmo okolo.
- **Retest QA 3.9:** názov skratky na domove je vždy celý v karte s okrajom aspoň 8 px – na šírke ≤ 380 px Drobné 14 px,
  na ≤ 359 px 13 px s tesnejším písmom a medzerou kariet 4 px (text sa neskracuje). Okno kruhu po otvorení dáva fokus nadpisu
  (nie prvému tlačidlu – bez rámika po ťuknutí). V Mame pri Pitnom režime už nie je „· nastaviť“ (zvyšok po cieli z 3.8).

## 2026-11-26 – Samo (Master 3.8: sprievodca, nie lekár; jednotné názvy kruhu)
- **Guguboo je sprievodca, nie lekár:** smú byť len ľahké informatívne tvrdenia so zdrojom a dátumom overenia; nikdy rada,
  postup, diagnóza, norma ani cieľ (za tie nenesieme zodpovednosť). Existujúce bezpečnostné odkazy na lekára/pôrodnicu
  (`g2-safety.js`) ostávajú. Preto sa v 3.8 nepridala veta o bezpečnom spánku pri Na brušku (postup) ani o kofeíne (odporúčanie).
- **Pohyby bez počítania (NHS Your baby's movements, overené 26. 11. 2026: „You do not need to count…“, „every baby is different“):**
  appka nikde neukazuje počet pohybov – v okne Pohybov aj v okne Dnes len čas posledného zápisu, mriežka 7 dní ukazuje len,
  v ktorej hodine je zápis (bez sýtosti podľa počtu). Informatívna veta „Pohyby netreba počítať – každé bábätko je iné.“ so zdrojom;
  pod ňou E3 so zdrojom a dátumom z `g2-safety.js`. Prečo: počítanie pôsobí ako norma a zápisy nie sú skutočné pohyby.
- **Pitný režim bez cieľa:** len počet pohárov dnes (a 7 dní v okne kruhu); preč „Denný cieľ“, jeho nastavenie, pruh k cieľu
  a hláška „Denný cieľ pitia je splnený“. Staré pole `goal` v údajoch sa ignoruje.
- **Jednotné názvy (jedna vec = jeden názov):** Pitný režim (aj diel kruhu), Čo beriem (nie Vitamíny), Otázky pre lekára,
  Môj hlas pre bábätko, Odsávanie, Prsník; stred kruhu „Dnes“ (aj aria-label a zdieľaná správa „Dnes do …“); kruh = „Rýchle
  záznamy“ pred aj po pôrode; termín „kontrola“ (nie prehliadka); odkaz „Spánok a zvuky ›“; bežiaci čas „… sa meria“.
- Odsávanie bez predvoleného množstva pri prvom zápise (Uložiť až po voľbe) – predvolba pôsobila ako „očakávané“ množstvo.
- Plán pôrodu: veta „Pôrod sa nie vždy dá naplánovať.“ ostáva (NHS, emocionálna ochrana) – skrátenie zamietnuté.

## 2026-11-26 – Samo (Master 3.7: 3 úrovne textu na obrazovke)
- **Na jednej obrazovke najviac 3 úrovne textu + odkaz** (prísnejšie ako 7 štýlov z 3.6): **Hlavné** 800 18 tmavá (pozdrav, meno
  bábätka / týždeň, úloha „Dnes stačí jedno“, hlavičky okien) · **Bežné** 500 15 tmavá (skratky, hľadanie, „Dnes“ v kruhu, obsah) ·
  **Drobné** 500 14 jediná sivá (podnadpisy, štítky bez kapitálok, lišta, stav) · **Odkaz** 700 15 farba značky (len ťukateľné
  textové odkazy a text tlačidiel). Číslo (časovač, počty) len v oknách. Prečo: Samo po 3.6.5 videl na domove stále „asi
  10 veľkostí“ – domov mal 6 podôb textu, teraz 3 úrovne (+ odkaz „Neskôr“ pred pôrodom).
- 3.7.1: v okne nie je žiadny text väčší ako nadpis okna (čísla súhrnu = Hlavné; 24/44 len bežiaci čas); rovnocenné karty
  a riadky majú rovnaký názov (napr. v Mame „Čas pre teba“ = „Pitný režim“ = riadky).
- Aktívna položka lišty/záložky len farbou; fialová len na odkazy; kapitálky už nikde. Rozloženie, farby plôch, ikony a texty bez zmeny.
- Test (`test.html`): domov ≤ 4 kombinácie veľkosť + hrúbka, Bábätko · Mama · Rodina · Prehľad dňa · Kŕmenie · Všetko · GuguChat ≤ 5.

## 2026-11-26 – Samo (Master 3.6: jednotná typografia)
- **7 štýlov písma pre celú appku** (`guguboo-master/g2-text.css`, načítava sa ako posledný CSS, tokeny `--t-*` pre deň aj noc):
  Titulok 800 20/26 · Nadpis 800 17/22 · Silné 700 15/20 · Telo 500 16/24 · Popis 500 14/20 (jediná sivá) ·
  Štítok 700 13/16 · Číslo 800 24/28 (veľké 44/48). Prečo: appka mala 24 veľkostí, 6 hrúbok a 6 druhov kapitálok –
  pôsobilo to ako „rôzne fonty“.
- **Pravidlá:** hrúbky len 500/700/800; kapitálky len pri Štítku sekcie („Dnes stačí jedno“, kicker týždňa/mesiaca, skupiny Plánu);
  jedna čierna `#29243a` a jedna sivá `#5d5768` (noc `#f5f2fb` / `#c9c3d8`); sekundárny text min. 14 px, 13 px len Štítok;
  stav (aktívne/vybrané) len farbou, nie hrúbkou; jeden Titulok na obrazovku – vnútorný nadpis okna je Nadpis.
- **Domov:** pozdrav = Titulok (rovnako ako hlavičky Bábätko/Mama/Rodina), meno bábätka / týždeň = Nadpis; skratky na domove
  = Štítok bez kapitálok, tlmené ako popisky v lište (nahrádza 600 a sivú z 3.5).
- **3.6.5 (po nezávislej grafickej kontrole):** „Dnes stačí jedno“ je Štítok bez kapitálok v tlmenej farbe – na domove už
  nie sú kapitálky; odkazy („Neskôr“, „Zapísať spätne ›“) jednotne Silné vo farbe značky; skratky na domove = Popis
  (500 14/20 – tenšie, väčšie riadkovanie; 600 je mimo systému); stred kruhu „Dnes“ = Silné; súhrn v oknách kruhu
  („dnes / naposledy“) = Popis; pozdrav sa na úzkom displeji neoreže, smie mať dva riadky.
- **Kontrola:** `test.html` – sada Typografia (na domove pred aj po pôrode ≤ 12 kombinácií písma, nič pod 13 px, hrúbky 500/700/800).
- Zatiaľ ostáva: šípky „›“ a „×“ ako písmo (neskôr ikony), stav v dieli kruhu 10,5 px (pri 13 px sa do dielu nezmestí) –
  na rozhodnutie. Upratanie starých pravidiel písma (g2-type.css, master.css…) = Master 3.7.

## 2026-11-24 – Samo (Master 3.4: kruh = tracker)
- **Kruh na domove = tracker** podľa schváleného `guguboo-master/prototyp-tracker.html` (tvar 2.9, esovité diely, 3–5 dielov).
  V dieli len ikona (názov je v aria-label a hlavičke okna) a pod ňou jemný stav, ak sa zmestí; inak sa stav vynechá len v tom diele.
  Ikony jemne (priehľadnosť .58, v noci .7). Stred: ikona hodín + slovo „Dnes“ (Prehľad dňa), alebo bežiaci časovač.
- **Obsah:** po pôrode Kŕmenie · Spánok · Plienky + voliteľne Odsávanie a Na brušku („Čo sledujem v kruhu“); pred pôrodom
  Pohyby · Pitie · Vitamíny · Pre lekára, od 36. týždňa Kontrakcie namiesto Pitia; od 1 roka Jedlo · Spánok · Aktivita.
  Bruško a Hlas z kruhu vypadli (ostávajú v Našich momentoch). Prvý pohyb: kým nie je zapísaný, okno Pohybov ukáže pokojné očakávanie.
- **„Ak to má byť v kruhu, musí to byť funkčná miniaplikácia“:** každé okno dielu má súhrn dňa a malú os dňa / 7 dní, veľké
  tlačidlá, jednu obrazovku – bez rád, noriem, cieľov a hodnotenia. Pohyby „Tvoj rytmus“ (mriežka 7 × 24, veta len z g2-safety E3),
  Pitie (ten istý stav ako Pitný režim v Mame), Čo beriem (vlastný zoznam, appka nič nenavrhuje, 7 bodiek týždňa, pripomienka
  cez .ics), Pre lekára (otázky na prehliadku, najbližší termín Zdravie z Kalendára, „zodpovedané“).
- **Nová sada ikon** (po slepých testoch): breastfeed, sleepZ, diaperFront, breastPump, tummyTime, bellyKick, glassWater, capsule,
  doctorQ, bellyWave – v `iconPaths`, linkové (ťah 16).

## 2026-11-17 – Samo (kruh)
- **Verzie kruhu** sú uložené ako snímky v `znalosti/kruh-verzie/` (README s poznámkami). Smer: návrat k originálu (Master 2.9) alebo k variantu D (živá scéna), prípadne niečo medzi.
- **Pravidlo pre návrhy:** pochopí to unavená mama za 2 sekundy bez vysvetlenia – žiadne farebné kódy ani abstraktné grafy; pred ukázaním Samovi návrh posúdi nezávislý agent len zo snímky.
- **Ikony ostávajú** (3.0), texty čo najkratšie (3.3); 3.1 (návrat ikon) bol omyl.

## 2026-11-25 – Samo (Master 3.5)
- **Umelé mlieko (Master 3.5.1, pôvodne 2.6.1):** appka neuvádza žiadnu teplotu vody ani pomer – presný postup je na balení
  každého mlieka a výrobcovia sa líšia. Úloha „Pripraviť fľašu“ odkazuje na návod na balení + spoločné body NHS: čerstvo na jedno
  kŕmenie, nie mikrovlnka, test na zápästí, zvyšok vyliať. Pole „Voda / teplota“ → „Voda / príprava“. Zdroj: NHS 111 Wales
  (overené 16. 11. 2026).
- **Bez červeného 💯:** albumy majú linkové ikony (Naše čakanie srdce, 100 dní spolu kalendár, Moje prvé iskra, Prvý rok slnko);
  míľnik 100 dní na časovej osi 🌼. Emoji ostáva len v obrázku albumu na zdieľanie.
- **Skratky na domove:** názov jemnejším písmom (600) a tlmenou farbou – ikona nesie význam, text len tam, kde treba.
- **Kruh sa dá prispôsobiť:** v okne Dnes ikony dielov + „+“ (nie skrytý textový odkaz). Po pôrode Kŕmenie, Spánok, Plienky vždy
  (+ Odsávanie, Na brušku). Pred pôrodom Pohyby vždy, od 36. t. aj Kontrakcie; voliteľne Pitie, Vitamíny, Pre lekára, Bruško, Hlas.
  V kruhu je 3 až 5 dielov (viac sa nezmestí čitateľne). Tým sa dá vyriešiť aj duplicita „Pre lekára“ v 36.+ t.

## 2026-11-16 – Samo (plán k 9–10/10, spustenie)
- **Plán Fáza 1 schválený** (zhoda tímu: hodnotiteľ, stratég, UI, UX, Content & Safety, architekt):
  testovacia stránka · úrady a sumy k 1. 1. 2027 · skryť zvyšky Premium · fotky a hlas do IndexedDB + záloha ·
  overenie na iPhone (Samo) · vlastné písmo · ikony (v kruhu ikona + slovo, „Dnes stačí jedno“ ostáva slovom) ·
  časová os nárokov ako náhľad · test s mamami. Fáza 2 až po teste.
- **Bez garanta a bez režimu pre stratu tehotenstva / vážne situácie** – appka na to nie je zameraná.
- **Spustenie guguboo.com:** nová úvodná stránka + appka Master nahradí V1 cez PR do `main` (Samo zlúči, keď sa začne testovanie).
- **Testy:** pred každým commitom appky musí byť `guguboo-master/test.html` celý zelený.
- **Spoplatnenie zatiaľ nerozhodnuté:** nikde nesľubovať „zadarmo“ natrvalo ani ceny – len „počas testovania zadarmo“.
- **Smer spoplatnenia (podľa analytika, Samo súhlasí):** jeden balík na celú cestu (tehotenstvo až 1. narodeniny), nie zvlášť
  pred a po pôrode; 14 dní na vyskúšanie; časť natrvalo zadarmo (týždeň a veľkosť bábätka, základný zápis, otázky pre lekára,
  základ úradov, bezpečnostné vety); orientačne „Celá cesta“ jednorazovo 39–49 € alebo mesačne 4–5 €; od 36. týždňa
  do 6 týždňov po pôrode žiadna výzva na platbu; možnosť darčeka (partner, starí rodičia). Po skončení predplatného sa
  vlastné záznamy a záloha nikdy nezamknú. Nespoplatňovať pred testom s mamami – presnú cenu overiť v teste.
  Technika (keď príde čas): platobná brána ako predajca (Stripe Managed Payments, náhradne Paddle), lístok o platbe v telefóne,
  bez vlastných účtov; právne texty a DPH s právnikom a účtovníkom.

## 2026-11-16 – Samo (Master 2.7)
- **Jeden spôsob práce:** všetci pracujú vo vetve `v2`, priamo v `guguboo-master/` (Claude na Samovom PC predtým
  pracoval v lokálnej vetve a do `guguboo-master/` len kopíroval – zrušené, aby sa si práca neprepisovala).
- **Informujeme, neradíme (platí pre celú appku aj GuguChat):** pri zdravotnej téme len *čo je bežné* (zo zdroja,
  „každé … je iné“) + jedna pokojná veta, kedy sa ozvať lekárovi + tlačidlo **„Zapísať ako otázku pre lekára“**.
  Nikdy postupy pri príznakoch, „mala by si“, vek ako pokyn (príkrmy appka nediktuje), lieky a dávky, samohodnotenie
  ani zoznam toho, čo robí lekár na prehliadke. Vážne situácie (E1–E7) majú jednu pokojnú vetu na jednom mieste:
  `g2-safety.js`. Vety označené ⚕ má pred testom s ľuďmi potvrdiť pediater / pôrodná asistentka (garant).
- **Otázky pre lekára** sú na jednom mieste s časťami *Pre mňa* a *Pre bábätko* (`state.v5.doctorQuestions`).
- **Rozsah:** appka sa rieši do 1. roka bábätka; obdobie od 1 roka sa dopracuje po spustení.
- **Ikony namiesto textu (nové pravidlo):** kde sa dá, nahradiť text peknou, jemnou ikonou, ktorá navodzuje pokoj
  a vysvetľuje význam (napr. diely kruhu). Texty stále minimalizovať.
- **Web guguboo.com** (náhľad `web.html`): formulár testeriek cez Netlify Forms s minimom údajov (bez týždňa
  tehotenstva – zdravotný údaj), web bez Google Fonts. Pôvodnú V1 nikto nepoužíva – pri spustení ju Master nahradí.
- **GuguChat ako AI** až po testoch, hlavne ako navigátor po appke; **odborný garant** (pediater) – hľadáme.

## 2026-11-16 – Samo
- `CLAUDE.md` zosúladený s praxou (úložisko `guguboo-m-*`, `sw.js` CACHE, prototypy, QA, verejné repo).
  Každé nové rozhodnutie o dizajne, textoch alebo postupe sa zapisuje sem, aby ho videl aj Matej.
- Oprava prípravy umelého mlieka – odložené, vyriešené v Master 3.5.1 (25. 11.).

## 2026-11-15 – Samo (Master 2.0 – 2.6)
- **Čas pre teba (2.0 – 2.1):** kruh z prototypu `prototyp-kruh.html` – stred = okamžitá pomoc bez otázok, Oddych · Telo · Opora
  ako priamo použiteľné nástroje; bez odmien, počtov a otázky na náladu, nič sa neukladá. Presunutý z domova navrch sekcie Mama.
- **Kruh na domove = rýchle záznamy (2.1 – 2.2):** jedno pravidlo pre všetky obdobia. Tehotenstvo: Pohyby · Bruško · Hlas
  (od 36. týždňa Kontrakcie); 0–12 mesiacov: Kŕmenie · Spánok · Plienky; od 1 roka: Jedlo · Spánok · Aktivita.
  Ťuk nikdy hneď neuloží – otvorí malé okno; po uložení „Uložené · Vrátiť“. Stred = bežiaci časovač alebo „Náš deň“.
- **Bez duplicít (2.2.2):** čo je v kruhu, nie je skratkou; kŕmenie, spánok a plienky sa zapisujú všade rovnako.
- **Pokojné názvy (2.2):** napr. „Keď sa bábätko trápi“ → „Starostlivosť o bábätko“.
  **Rozsah zmien (Samo 16. 11.): meniť sa má LEN kruh (→ kvet); ostatný dizajn appky ostáva, ak Samo výslovne nepovie inak.**
  **Kvet prípravy (Samo 16. 11., smer – rozhodne sa po prototype):** v tehotenstve kvet namiesto kruhu – lupene = kategórie Plánu (pôrodnica, úrady, výbava, pediater…), farbia sa aj plynutím času, nikdy nepôsobia ako „nesplnené“; nahrádza vizualizáciu Plánu (bez duplicity), riadok Dnes ukáže lupeň na rade; podržanie stredu otvorí ikony (s viditeľným náznakom a náhradou ťuknutím). Po pôrode ostáva kruh rýchlych záznamov. Prototyp `guguboo-master/prototyp-kvet.html`.
  **Hľadanie = GuguChat (Samo 16. 11.):** pole „Hľadaj alebo sa opýtaj“ a lupa otvárajú len GuguChat; zásuvka Všetko (spodná lišta) obsahuje len aplikácie.
  **Pravidlo (Samo 16. 11.): v názvoch a ikonách nekomunikujeme negatíva** – „Bežné ťažkosti“ → „Čo je bežné“, „Keď je mi ťažko“ → „Nálada a podpora“, bez náplastí a varovných ikon. Bezpečnostné vety (g2-safety.js) ostávajú.
- **Zdieľanie s partnerom (2.2):** cez telefón (text + .ics do kalendára, pozvánka do Guguboo), bez servera.
  Účty a synchronizácia prídu neskôr (Matej).
- **Lišta ako záložky (2.3):** Bábätko, Mama, Rodina sú záložky – bez šípky späť a ×; tie majú len okná otvorené z nich.
- **Počasie automaticky (2.4):** mesto alebo približná poloha, poloha sa neukladá; rady len z overených zdrojov.
  Hranice chladno/teplo (pocitovo pod 10 °C / nad 24 °C) sú produktové rozhodnutie, v appke to tak aj píšeme.
- **Kruh podľa zhody tímu (2.5):** „naposledy“ do hodiny v minútach, potom v hodinách, po 24 h nič – žiadna výčitka.
  Pohyby bábätka sa zapisujú z kruhu, appka sa na ne nepýta (žiadny tlak).
- **Údaje v telefóne (2.6):** natrvalo len v telefóne (`localStorage`, kľúče `guguboo-m-*`), nič na server;
  záloha = súbor, ktorý si používateľ uloží sám. Appka sa dá pridať na plochu (manifest a service worker len
  pre `guguboo-master/`, aby sa V1 na doméne nezmenila).

## 2026-11-14 – Samo (Master 1.8 – 1.9.1)
- **Nový úvod (1.9):** 5 obrazoviek, len 3 otázky (obdobie → termín alebo narodenie → oslovenie),
  na konci „aha moment“. Všetko na stred, tlačidlá pevne dole, vlastný otočný výber dátumu so živým náhľadom.
  Najprv schválený prototyp `prototyp-uvod.html`. Prečo: rýchlejší štart bez formulára.
- **Jeden systém okien (1.8):** všetky okná v jednom zásobníku – späť = o krok, × = zavrie okno a ostaneš tam,
  odkiaľ si ho otvorila (nie vždy Domov), Esc, systémové späť a fokus fungujú rovnako; rozpísané údaje
  sa bez upozornenia nestratia. Prečo: každé okno sa predtým správalo inak.
- **Kruh Čas pre teba:** návrh v prototype (`prototyp-kruh.html`), zapracovaný až v Master 2.0. Stred = okamžitá
  pomoc bez otázok; bez odmien, počtov a hodnotenia nálady.
- **QA postup:** po väčšej verzii nezávislá kontrola, opravy podľa závažnosti v samostatných verziách
  (1.9.1 vysoké nálezy, 1.9.2 stredné), jeden výpočet týždňa tehotenstva pre celú appku.

## 2026-11-13 – Samo (Master 0.1 – 1.7)
- **Nový domov K-4 (0.1):** samostatná vývojová verzia `guguboo-master/` s vlastnými kľúčmi `guguboo-m-*`,
  V2 ostáva nedotknutá. Domov v jednom pevnom poradí: hľadanie · hero (týždeň/vek) · 3 skratky podľa obdobia ·
  kruh · jeden riadok „Dnes stačí jedno“. Prečo: pokoj namiesto zoznamu povinností.
- **Domov bez posúvania (1.3):** všetko na jednu obrazovku. Celý zoznam úloh je v okne Plán, na domove len jedna vec.
- **„Dnes“ = úloha (1.6.8):** v riadku je vždy vec, ktorú treba vybaviť, kúpiť alebo pripraviť; v noci po pôrode
  žiadne úlohy (len Spánok a zvuky).
- **Kruh na domove:** len Pohoda – bez percent a počtov; príprava je v okne Plán.
- **Lišta:** 4 položky Domov · Bábätko · Mama · Rodina (GuguChat nie je v lište, je na domove ako pole).
  Hľadanie v hlavičke (lupa), nie pilulka na lište (0.1.1). Lišta sa dá vytiahnuť nahor – úchyt vnútri lišty
  otvorí Všetko ťuknutím aj potiahnutím (1.6.5 – 1.6.7).
- **Zásuvka „Hľadaj alebo sa opýtaj“ (1.0):** pevné pole hľadania + krátke návrhy podľa obdobia, pod tým všetky
  funkcie v skupinách Bábätko · Mama · Rodina (poradie ako lišta). Hľadá aj hovorové slová a preklepy.
  Na domove samostatné tlačidlo „Všetko“ (1.2), lebo samotné pole nehovorí, že ukáže aj ostatné časti.
- **Starostlivosť o bábätko** (pôvodne „Keď sa bábätko trápi“) ostáva skratkou na domove celý 1. rok – vtedy je
  najviac neistoty.
- **Vývoj bábätka (1.6):** v tehotenstve odznak s okrúhlym ovocím + „N. týždeň“ + veľkosť; podrobnosti
  so štylizovanou ilustráciou až v Tvojom týždni. Po pôrode Tvoj mesiac (0–36 mesiacov, len overené vety so zdrojom).
- **Typografia (1.4 – 1.6):** čitateľnosť na mobile – bežný text ~16 px, sekundárny min. 14 px, 12 px len výnimočne;
  kontrast aj v noci.
- **Texty (1.7):** viditeľná len prvá krátka veta, zvyšok toho istého textu pod „Viac“ (text sa nemení, len rozdelí).
  Úlohy pomenované ako činnosť. Chyba sa ukáže pri poli, nie ako hlásenie.

## 2026-11-14 – Matej
- Spoločné pokyny pre Claude sú v `CLAUDE.md` a `znalosti/` v repe. Projekt v Claude chate ich načíta
  cez integráciu GitHub (po zmene „Sync now“); Claude Code ich číta sám.

## 2026-11-04 – Matej (úpravy vo V2; kód je aj v `guguboo-master/`)
- **Domov:** namiesto okna „Pre teba dnes“ je rozbaľovacie tlačidlo **Dnešný malý moment**
  (Stalo sa už?, Fotka dňa, Jedna veta, Prvé razy, Môj hlas pre bábätko, Naše momenty).
  Okno „Pre teba dnes“ (termín, súhrn dňa, tento týždeň) je vypnuté, nie zmazané – `deckHtml()` v `v2-moments.js`.
  „Oznámiť tehotenstvo“ nie je v menu, je to úloha v Kruhu prípravy.
- **Domov pred pôrodom:** okienka Tehotenská knižka, Mama, Dieťa sú len s piktogramom; vysvetlenie je v sprievodcovi.
- **Sprievodca:** všetky názvy a piktogramy presne ako v appke (nie emoji); odznak týždňa je zmenšený odznak z domova.
- **Úvod – meno:** pole „Meno bábätka“ + box „Ešte nemáme vybrané meno“ → uloží sa „Bábätko“
  (box je len pred pôrodom). Meno sa doplní pri pôrode alebo v profile.
- **Úvod – termín pôrodu:** najprv výber spôsobu (lekár / menštruácia / počatie), polia až podľa voľby.
- **Úvod – dátumy:** termín najviac 42 týždňov dopredu, menštruácia najviac 42 a počatie 40 týždňov dozadu,
  dieťa do 3 rokov.
- **Úvod – posledná stránka:** náhľad domova s okienkami len s piktogramami a karta **„Ideme na to!“** –
  cesta, po ktorej pomaly dokola chodí pulzujúci bežec po „ste tu“. Pred pôrodom cieľ „Narodenie“,
  po pôrode od „Narodenia“ k „1. narodeninám“.
