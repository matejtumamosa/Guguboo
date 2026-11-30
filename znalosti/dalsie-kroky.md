# Ďalšie kroky – Guguboo pripravená na prvé testerky

_30. 11. 2026 · rozhodol Samo, spísal Claude (Product Lead) · pre Sama a Mateja_

## Kde sme

- **Samo 30. 11.: appku Master považujeme za pripravenú na prvé testerky** – uzavretý test s pár mamami, nie verejné spustenie.
- Aktuálna verzia: **Master 4.3** (vetva `v2`). Náhľad (za prihlásením Netlify):
  https://v2--tranquil-lamington-f829d9.netlify.app/guguboo-master/app.html
- Hodnotenie ako uzavretá beta: **približne 7/10** (15. 11. bolo 6/10 – `guguboo-v2/docs/master/HODNOTENIE_DO_10.md`).
  Ďalší posun už nedá kód, ale test so skutočnými mamami: zatiaľ ju nepoužívala ani jedna.

### Čo appka vie (v skratke)

- **Tehotenstvo a prvý rok:** domov s týždňom alebo vekom bábätka, 3 skratky podľa obdobia, kruh rýchlych záznamov
  (po pôrode kŕmenie, spánok, plienky; pred pôrodom pohyby, pitný režim, čo beriem, otázky pre lekára, od 36. týždňa kontrakcie)
  a jedna vec na dnes („Dnes stačí jedno“).
- **Bábätko · Mama · Rodina:** Plán, Príprava na pôrod (taška, doma, doklady, pôrodnica), Úrady so sumami, Kalendár,
  Naše momenty (fotky, prvé razy, albumy), Tvoj týždeň / Tvoj mesiac, Mama (telo, nálada, Čas pre teba), Aktivity, Zúbky.
- **GuguChat:** sprievodca appkou a overené odpovede podľa pravidiel (nie AI). Pri núdzi dá ako prvú vetu 155 / 112.
- **Súkromie:** údaje len v telefóne, záloha do súboru, nič sa neposiela na server. Funguje bez signálu, dá sa pridať na plochu,
  má denný aj nočný režim.
- **Obsah:** informujeme, neradíme – len overené zdroje (NHS, CDC, WHO, slovensko.sk, socpoist.sk…) s dátumom overenia.

### Čo pribudlo naposledy (29.–30. 11.)

- **4.2.7 – 4.2.9:** Plán a Príprava na pôrod sa neprekrývajú, názvy skratiek vždy na jeden riadok (pripravené na preklady),
  pokojnejšie písmo, od 36. týždňa skratka Tvoje telo.
- **4.2.10 – 4.2.11:** ikona Prípravy na pôrod = postieľka; GuguChat spozná viac núdzových formulácií (dusenie, pád, úder do
  hlavy, prehltnutá batéria…); opravy po dvoch nezávislých kontrolách.
- **4.3:** Čas pre teba – Zvuk na upokojenie (dážď, more, hnedý šum).
- **Kontrola kvality:** 190 automatických testov (`guguboo-master/test.html`), po každej väčšej verzii nezávislá kontrola.

## Pred testom (nutné)

| Čo | Prečo | Kto |
|---|---|---|
| Vyskúšať na **iPhone** – Safari, pridanie na plochu, zvuk (aj pri tichom režime) | doteraz overené len na Androide a v počítači | Samo |
| Rozhodnúť, **ako sa testerky dostanú k appke** | náhľad je za heslom Netlify; alebo spustiť guguboo.com (PR #8) – vtedy treba doplniť zásady súkromia (dátum účinnosti, kontakt) a nechať ich pozrieť právnikovi | Samo + Matej |
| **Nábor 5–8 testeriek** | mix: tehotné (2. a 3. trimester), mamy do 3 mesiacov a do 1 roka, aspoň jeden partner; Android aj iPhone | dohodnúť |
| **Inštrukcie pre testerky** (1 strana) | údaje sú len v telefóne – nemazať prehliadač; kto chce, nech si robí zálohu | Claude pripraví |
| **Sumy na rok 2027** | ak test potrvá cez Nový rok – overiť po zverejnení (okolo 2. 1. 2027) | Claude |

## Ako budeme zbierať dáta

Appka zámerne nič neposiela na server (rozhodnutie Master 2.6). Preto má prvý test dve časti a tretia je až na neskôr:

**A. Rozhovory a dotazník – bez zmeny v appke**
- Úvodné stretnutie (osobne alebo videohovor) s úlohami – pozorujeme, kde sa testerka zasekne. Napríklad: „zapíš kŕmenie“,
  „nájdi tašku do pôrodnice“, „pridaj otázku pre lekára“, „spusti Zvuk na upokojenie“, „urob si zálohu“.
- Krátky dotazník na 3., 7. a 14. deň (3–5 otázok).
- Záverečný rozhovor: čo chýbalo, čo bolo navyše, odporučila by si appku kamarátke?
- Už 5 ľudí odhalí väčšinu problémov s ovládaním.

**B. Testovacia správa – treba doprogramovať (približne jedna verzia)**
- Tlačidlo „Poslať spätnú väzbu“: súhrn bez osobných údajov – koľkokrát otvorila ktorú časť, počet zápisov, otázky,
  na ktoré GuguChat nevedel odpovedať. Testerka si ho najprv prečíta a pošle ho sama (e-mailom alebo cez formulár).
- Odkaz „Napíš nám“ na krátky formulár.
- Appka stále nič neposiela sama – zásada ostáva.

**C. Automatické anonymné počty – až pri 50+ testerkách**
- Nástroj bez cookies so serverom v EÚ (napr. Plausible alebo Umami), len so súhlasom v appke.
- Mení zásadu „nič neposiela“ – treba rozhodnutie, úpravu zásad súkromia a právnika. Pozor: aj údaj „otvorila Kontrakcie“
  prezrádza tehotenstvo (zdravotný údaj).

**Odporúčanie: A + B pre prvý test, C až podľa výsledkov.**

### Čo budeme merať

- **Aktivácia:** dokončený úvod a prvý zápis do 24 hodín.
- **Návrat:** použitie na 3., 7. a 14. deň.
- **Používanie:** ktoré časti sa používajú a ktoré nikto neotvoril.
- **GuguChat:** koľko otázok ostalo bez odpovede a aké.
- **Úlohy:** zvládla sama / s pomocou / nezvládla, koľko času.
- **Pocit:** pôsobí appka pokojne, alebo stresuje? Odporučila by si ju (0–10)?

## Návrh harmonogramu

1. **1. týždeň:** iPhone, prístup pre testerky, inštrukcie, testovacia správa (B), scenár úloh a dotazník, nábor.
2. **2. – 3. týždeň:** test – 2 týždne bežného používania.
3. **4. týždeň:** vyhodnotenie → zoznam zmien podľa závažnosti → opravy v samostatných verziách.

Po teste sa rozhodne: spustenie guguboo.com, GuguChat ako AI (hlavne navigátor po appke), účty a synchronizácia
(zdieľanie s partnerom), spoplatnenie (zatiaľ nerozhodnuté – nikde nesľubovať ceny ani „zadarmo navždy“).

## Overiť v teste (otvorené otázky)

- **Ikona Prípravy na pôrod (postieľka):** spoznajú ju mamy bez textu do 5 sekúnd?
- **Zvuk na upokojenie:** znejú dážď a more prirodzene? Ak nie, nahradiť krátkymi nahrávkami s voľnou licenciou.
- **GuguChat:** na aké otázky nemá odpoveď a ako často.
- **Na rozhodnutie Sama:** ikony „Zápisy pre lekára“ a „Na kontrolu so sebou“; „mama plače“ v GuguChate má zatiaľ len odkaz
  na Náladu a Kontakty na pomoc. (Týždeň a vek rozhodnuté v 4.3.1: dovŕšené týždne, deň pribudne o polnoci.)

## Kde čo nájdeš

- `znalosti/stav.md` – kde sme skončili (verzie, čo ostáva).
- `znalosti/rozhodnutia.md` – všetky rozhodnutia s dátumom a dôvodom.
- `znalosti/dizajn.md` – písmo, farby, ikony.
- `guguboo-master/test.html` – automatické testy (pred každou verziou musia byť zelené).
- Interné analýzy agentov sú len lokálne – repo je verejné.
