# Dizajn Guguboo

Zdroj pravdy sú tokeny v CSS (`guguboo-master/g2-text.css` pre písmo, `v5-mobile.css`, `master.css`). Tu je prehľad,
aby nové veci vyzerali rovnako.

## Písmo
- **Montserrat** (záložne `Segoe UI`, `system-ui`). Zdroj pravdy: `guguboo-master/g2-text.css` (Master 3.7), tokeny `--t-*`.
  Súbor písma je variabilný; `fonts/montserrat.css` má rozsah **400–800** (Master 4.2.8 – predtým 500–800 a 400 sa zobrazila ako 500).
- **Pokojnejšie písmo – variant D (Master 4.2.8, Samo 29. 11.):** text Regular 400, nadpisy a odkazy 600, tmavá mäkšia `#3a3350`,
  v noci jemnejšia biela `#ebe6f5` a sivá `#bfb9cf`. Veľkosti, 3 úrovne, sivá cez deň, farba značky a farby plôch bez zmeny.
  Porovnanie variantov: `guguboo-master/prototyp-pismo.html`.
- **3 úrovne textu na obrazovke (Master 3.7, platí prednostne):** na jednej obrazovke najviac tri podoby textu + odkaz:

| Úroveň | Token | Hodnota | Farba | Kde |
|---|---|---|---|---|
| Hlavné | `--t-main` | 600 · 18/24 px (od 4.2.8; 3.9.1 – 4.2.7: 700, predtým 800) | `--t-ink` | pozdrav, meno bábätka / týždeň, úloha „Dnes stačí jedno“, hlavička obrazovky a okna, nadpis karty |
| Bežné | `--t-text` | 400 · 15/22 px (od 4.2.8, predtým 500) | `--t-ink` | skratky, hľadanie, „Dnes“ v kruhu, názvy riadkov, odseky, voľby, záložky |
| Drobné | `--t-small` | 400 · 14/20 px (od 4.2.8, predtým 500) | `--t-muted` (jediná sivá) | podnadpisy, štítky (bez kapitálok), popisky lišty, stav, poznámky, zdroje |
| Odkaz | `--t-link` | 600 · 15/20 px (od 4.2.8, predtým 700) | `--t-brand` (tlačidlá farbou tlačidla) | ťukateľné textové odkazy („Neskôr“, „… ›“), text tlačidiel |

  Štítok lišty a osi dňa `--t-label` 400 · 14/16 px, polia `--t-input` 400 · 16/24 px. Hrúbky úrovní aj samostatne (pre pravidlá, ktoré
  menia len hrúbku): `--t-w-main` 600, `--t-w-text` 400, `--t-w-small` 400, `--t-w-link` 600. Zvýraznenie `b` / `strong` a nadpisy
  `h1`–`h6` bez vlastného pravidla majú 600 (prehliadač by dal 700). „×“ v stave kruhu („3×“) 600 – o stupeň hrubšie ako stav.
  Výnimky: Číslo 800 24/28 (44/48) len pri bežiacom čase (stred kruhu, časovač v okne; v 4.2.8 nemenené) – počty, súhrny a upravovaný čas sú Hlavné;
  polia formulárov 16 px (iPhone nepribližuje); ikony a znaky bez písmen sa nerátajú. Aktívna položka lišty a záložky = len farba
  značky, nie hrúbka. Fialová len na odkazy. Žiadne kapitálky ani roztiahnuté písmená (letter-spacing > 0,02 em).
  V okne nič väčšie ako jeho nadpis. Fokus po otvorení okna ide na nadpis (bez rámika); rámik na tlačidlách len pri `:focus-visible`.
  Test: domov ≤ 4 kombinácie (veľkosť + hrúbka), hlavné obrazovky a ďalšie okná ≤ 5 – prehliadka, úvod, Poslať prehľad,
  Profily rodiny, záloha, oznámenie, denník, Plán, Kalendár, okná kruhu (`test.html`, sada Typografia).
- Pôvodných 7 štýlov (3.6) ostáva ako aliasy tokenov (`--t-title`/`--t-head` = Hlavné, `--t-strong`/`--t-body` = Bežné,
  `--t-caption`/`--t-label` = Drobné); tabuľka nižšie je história:

| Štýl | Hodnota | Farba | Kde |
|---|---|---|---|
| Titulok | 800 · 20/26 px | `--t-ink` | jeden na obrazovku: hlavička domova, záložky, okna |
| Nadpis | 800 · 17/22 px | `--t-ink` | nadpis karty alebo sekcie, meno bábätka / týždeň na domove |
| Silné | 700 · 15/20 px | ink alebo farba tlačidla | názov riadku, úloha, tlačidlá, odkazy, popisky polí, záložky |
| Telo | 500 · 16/24 px | `--t-ink` | odseky, správy GuguChatu, polia formulárov |
| Popis | 500 · 14/20 px | `--t-muted` | jediná sivá: podnadpisy, text pod názvom, poznámky, zdroje, skratky na domove, súhrn v oknách kruhu |
| Štítok | 700 · 13/16 px | sekcia: KAPITÁLKY +.06em `--t-brand` (len v oknách – kicker, skupiny Plánu); inak bez kapitálok `--t-muted` | „Dnes stačí jedno“, lišta, os grafu, kicker týždňa/mesiaca |
| Číslo | 800 · 24/28 px (veľké 44/48) | `--t-ink` | časovač, počty, Pitný režim |

- **Hrúbky len 400/600/800** (od 4.2.8; 3.6 – 4.2.7: 500/700/800), 800 len bežiaci čas. Kapitálky len Štítok sekcie. Min. 14 px (13 px len Štítok). Stav = farba, nie hrúbka.
- Farby textu (od 4.2.8): `--t-ink` `#3a3350` (predtým `#29243a`), `--t-muted` `#5d5768`, `--t-brand` `#5f4fb1`; noc `#ebe6f5` / `#bfb9cf` / `#c6bcff`
  (predtým `#f5f2fb` / `#c9c3d8`). Úvod rovnako (`--ink` `#3a3350` v `g2-intro.css`). Kontrast: `#3a3350` na bielej ≈ 11,9 : 1, v noci na `#2a2438`
  `#ebe6f5` ≈ 12,2 : 1 a `#bfb9cf` ≈ 7,9 : 1.
- Výnimky: odznak týždňa (`.v2-week-badge`). Master 3.9: stav v dieli kruhu = Drobné 14 px (alebo sa v diele vynechá); šípky „›“ „‹“ a „×“ sú ikony `chevronRight` / `chevronLeft` / `close` cez `GugubooV5.glyph(…)` (1em, farba textu).

## Farby
| Použitie | Hodnota |
|---|---|
| Text | `--v5-ink` / `--g2-ink` = `--t-ink` `#3a3350` (od 4.2.8; noc `#ebe6f5`) |
| Tlmený text | `--v5-muted` = `--t-muted` `#5d5768` (noc `#bfb9cf`) |
| Značka (fialová, tmavá) | `--v5-brand-dark` `#5f4fb1`, ikony `#6a4fc4` |
| Fialová svetlá | `#8171ce` |
| Ružová (srdce, cieľ) | `#f07f98`, text `#d4627d` |
| Broskyňová (akcent, iskričky) | `#f6c89f` |
| Stránka a karty (Master 4.8, variant B) | stránka `--v5-bg` `#f4eff4`, karta biela; noc stránka `#0b0e18`, karta `--v5-surface` `#20263a`, `--v5-surface-soft` `#2a3049`. Karta sa od stránky odlíši plochou (deň 1,14 : 1, noc 1,28 : 1), nie rámikom. Úvod bez zmeny (`#fbf8f7`). |
| Pozadie kariet | prechod `#f6f0ff` → `#fff1ec`; karta týždňa / bábätka (hero) od 4.8 `#f9f6ff` → `#fff6f2` (predtým `#f4f0ff` → `#fff4f0` – na tónovanej stránke splývala) |
| Oblasti | Bábätko `#eaf4fb`/`#2f6a8f`, Mama `#fdecf1`/`#a24766`, Rodina `#e5f3ee`/`#24715f`, Ja `#fff7dc`/`#7d5a10` |

Nočný režim (`body.night`) má vlastné hodnoty tých istých tokenov – nové farby pridávaj ako token aj pre noc.
Svetlé zvýraznené karty (prechod fialová → broskyňa) majú v noci prechod `--g2-hero` `#252a3d` → `#2c2534` – karta týždňa aj „Ďalšia úloha“ v okne oblasti Plánu (4.2.8).
Oblasti v noci (tokeny `--g2-baby`, `--g2-mama`, `--g2-rod`, `--g2-me` + `-bg` v `master.css`): Bábätko `#2b4166`/`#a9c4f2` (4.2.2, predtým `#24324a` splývala s kartou),
Mama `#3a2a3a`/`#ffc4d6` (4.2.6, predtým `#f0b0c6` – ikona na vínovej dlaždici slabo čitateľná), Rodina `#1f3530`/`#8fd6c2`, Ja `#3a3424`/`#f2d98e`.

**Farba podľa oblasti (Master 4.2):** štvorček pod ikonou funkcie má farbu oblasti, kam funkcia patrí (skupina vo Všetko):
Bábätko / Mama / Rodina – na domove, v záložkách aj vo Všetko rovnako. Dlaždica je biela (povrch), farebný je len štvorček.
Výnimka: Oddych · Telo · Opora v Čase pre teba (identita kruhu Pohody) – ružová, broskyňová, fialová `#ebe3fc` (4.2.2: Opora už nie modrá Bábätka); v noci `--g2q-pink-1`, tlmený jantár `#5c4633` (4.2.3 – nie svetlejší ani sýtejší ako ostatné), `--g2q-lilac-1` so svetlým textom (4.2.2a).
Vnútri okna jednou farbou oblasti, kam okno patrí (4.2.2: Starostlivosť celá modrá, aj Kontakty na pomoc); „+“ Pitného režimu v Mame = farba Mamy.
Master 4.2.3: Naše momenty celé zelené (Rodina) – Prvé razy, časová os, Albumy, Naposledy, Stalo sa už?; Príprava na pôrod = Mama (ružová)
všade, aj vo Všetko a na lište. Vo Všetko sú všetky položky dlaždice (aj Nálada – na celú šírku, bez šípky).
Master 4.2.6: Plán patrí Rodine – štvorčeky ikon zelené (aj okno oblasti z Plánu); Pôrodnica je v Pláne zelená, v Príprave ružová (farba = oblasť
okna). Pruh postupu zoznamov v noci: tmavá dráha `#262d3f` s jemným obrysom, výplň vo farbe oblasti.
Master 4.2.11: Aktivity majú štvorčeky ikon podľa druhu aktivity (Pohyb modrá, Reč broskyňa, Blízkosť ružová, Objavovanie zelená – `--tone` /
`--tone-ink`); v noci ich nočný náprotivok (tokeny oblastí `--g2-baby*`, `--g2-mama*`, `--g2-rod*`, Reč `#5c4633` / `#f6c89f`), ikona ≥ 4,5 : 1.

**Kruh na domove – farby dielov ako tokeny (Master 4.2):** `--g2q-<farba>-0…3` (4 zastávky prechodu) a `--g2q-<farba>-ink` (ikona, stav):

| Farba | Deň (0 → 3, ikona) | Noc (0 → 3, ikona) |
|---|---|---|
| pink | `#f9d5df` → `#df91aa`, `#6a2240` | `#6b4560` → `#472e40`, `#f5f2fb` |
| peach | `#fde0c4` → `#e6955a`, `#5a2f0c` | **nočná jantárová** `#b2721f` → `#9a6220` → `#7b4c19` → `#6c4216` (sýty teplý jantár, odtieň ~32°, 4.2.2a – predtým `#93603f` pôsobila hnedo), `#f5f2fb` ≥ 4,5 : 1 pod ikonou |
| blue | `#d6e0fa` → `#768fd8`, `#1c2a66` | `#3a4870` → `#2a3454`, `#f5f2fb` |
| lilac | `#ebe3fc` → `#9f87df`, `#352270` | `#544a7a` → `#383156`, `#f5f2fb` |
| mint | `#d9f2e8` → `#6dbda1`, `#123f33` | `#3a5f55` → `#274139`, `#f5f2fb` |

V noci bez filtra jasu, ikona priehľadnosť .85, stav .92.

## Tvary
- Karty zaoblené 22–24 px, jemný tieň, tenký fialový okraj `rgba(117, 96, 181, .14)`.
- **Jeden recept karty (Master 4.8):** tokeny `--g2-card-line` (okraj, deň `rgba(91, 76, 132, .10)`, noc `rgba(224, 216, 255, .10)`), `--g2-card-sh`
  (tieň karty), `--g2-card-sh2` (karta týždňa), `--g2-row-sh` (riadok), `--g2-card-hi` (v noci jemná svetlá linka hore) – karty domova, kruh,
  Pitný režim aj riadky (Rodina, Mama, Bábätko, Nastavenia) rovnako. Nová karta = tieto tokeny, nie vlastný okraj a tieň. CSS na konci `master.css`.
- Okno = zaoblená karta nad lištou (25 px, na širšom displeji 30 px; okraj `rgba(104, 82, 139, .13)`), hlavička 68 px nepriehľadná – aj Plán a Tvoj mesiac (4.2.3).
- Ikona v štvorčeku: 34–46 px, zaoblenie 12–15 px; pozadie a farba ikony podľa oblasti (vyššie), mimo oblastí `rgba(123, 97, 200, .12)` / `#6a4fc4`.
- Hlavička okna (Master 4.2): jeden nadpis = názov otvoreného okna alebo časti, na jednom riadku (na úzkom displeji sa najprv skryje lupa,
  „…“ až potom); druhý nadpis v obsahu = Drobné. Názov časti sa označí `data-g2-name` (flowHead to robí sám), presun robí `g2SyncHead`.
- Hlavička okna má nepriehľadné pozadie `--v5-bg` bez rozmazania (Master 4.2.2) – posúvaný obsah pod ňou nepresvitá, deň aj noc.
- Krúžok ovocia na karte týždňa v noci: `--g2q-lilac-3` s okrajom `#6b5ca6` (4.2.2, nie olivovo-khaki).
- Zalomenie (Master 4.2.2, 4.2.2a): predložka/spojka (a, i, o, u, v, z, s, k, po, na, do, od, za, zo, vo, ku, so, bez, pri, pod, nad, pre, cez) sa „prilepí“ k ďalšiemu slovu, dátum a „·“ k slovu pred nimi, číslo k jednotke
  (`<g2-nb>`, `white-space: nowrap`, systémovo v `v5-mobile.js` – `g2NbWrap`); text sa nemení. Netýka sa polí, hlavičky okna a textu priamo vo flex/grid.
- Odznak týždňa (`.v2-week-badge`): číslo + „TÝŽDEŇ“, prechod `#f3eeff` → `#fff1ea`.
- **Skratky na domove (Master 4.2.7):** názov (`.g2-short-name`) vždy na jednom riadku na každej šírke (aj 320 px) a v každom jazyku – nikdy „…“
  ani druhý riadok (`white-space: nowrap`). Dlhý názov má krátky tvar len pre skratku (`features.X.short`: „Príprava“, „Otázky“, „Knižka“), plný
  ostáva inde aj v `aria-label`. Rozpočet krátkeho názvu pre preklad ≤ 61 px pri 14 px (≈ 8 znakov); od 360 px má stĺpec 86,7 px, na 320 px
  si tri názvy delia 232 px. Okraj textu v dlaždici ≥ 8 px (3.9).

## Ikony
- Linkové SVG 24×24 z `iconPaths` vo `v5-mobile.js`, volané cez `GugubooV5.icon("meno")`.
- Rovnaká vec = rovnaká ikona všade (domov, lišta, zásuvka, sprievodca). Nová ikona sa pridá do `iconPaths`.
- Master 4.2 nové ikony (linkové, ťah 16): `moodBubble` (Nálada a podpora), `sprout` (klíček – začiatok s Guguboo), `heartbeat`
  (srdiečko), `onesie` (prvá vec pre bábätko), `smile`, `laugh`, `roll` (pretočenie), `sit`, `crawl`, `stand`. Prvé razy a časová os
  majú ikony v `v2-moments.js` (`FIRST_ICON`, `TL_ICON`), emoji len v obrázku albumu na zdieľanie.
- Master 4.2.6: `bag` = Taška do pôrodnice (taška so širokým uchom a srdcom; nie `travel` kufor, `shopping` vozík ani `lock`), `hospital` = Pôrodnica (4.2.5).
- Master 4.2.7: `document` = Doklady (list s ohnutým rohom a riadkami; `book` ostáva knižkám), `birthPrep` = Príprava na pôrod (srdce s fajkou; nie `checklist` – úlohy, `listChecks` – Plán, `bag` – Taška, `memory` – srdce bez fajky).
- Master 4.2.8 (QA 4.2.7 S3): `birthPrep` = **cumlík** (štít, cumeľ a krúžok) namiesto srdca s fajkou – srdce sa pri 16–20 px pletlo s `memory`
  (Naše momenty) a `heartbeat` (Prvé razy). Ikona Prípravy nesmie byť srdce, taška, zoznam, kalendár, knižka, list, dom ani nemocnica.
- Master 4.2.10: `birthPrep` = **postieľka** (stĺpiky s plnými guľkami, oblúk čela, spodná priečka a tri priečky; linková, ťah 16) – nahrádza cumlík
  (pri 17–20 px abstraktný, významom „bábätko“). Výber Product Lead (Samo ho nechal na ňom), návrh `prepCrib` z `guguboo-master/prototyp-ikona-priprava.html`.
  Zoznam zakázaných tvarov platí ďalej (nie srdce, taška, zoznam, kalendár, knižka, list, dom ani nemocnica); test S3 („Kontrola 4.2.8“) stráži,
  aby sa nepodobala ikonám s blízkym významom ani spánku (`sleepZ`, `moon`).
- Master 4.2.11: „Bábätko je na svete?“ (Plán od 37. t.) = `baby` ako vo Všetko a v hľadaní (predtým znak ♡; `swaddle` je Starostlivosť); „Vybavené“ v GuguChate = `check`
  ako v Pláne (predtým znak ✓).
- Master 4.7 (Nastavenia a profil): `ringParts` = Čo sledujem v kruhu (tri oblúky okolo bodky), `pinCode` = Zmeniť PIN (pole so štyrmi bodkami),
  `barChart` = Počty používania, `globe` = Jazyk, `shield` = Ochrana súkromia, `trash` = Vymazať všetky údaje, `refresh` = Appka a nové verzie
  (v Ochrane súkromia). Tvoj profil = `user`, Záloha a appka = `download`, Zamknúť appku = `lock`. Plné bodky v ikone mimo `<g stroke>`
  (`svg.ph [stroke] *` má `fill: none`).

## Všetko a záložky (Master 4.9)
- **Záložka (plocha):** riadky v recepte karty 4.8 (`--g2-card-*`, `--g2-row-sh`); posledný riadok „Všetko v … ›“ (`.g2-all-in`, ≥ 44 px, ikona `grid`
  v neutrálnom štvorčeku 40 px – rovnakú ikonu majú Albumy). Kartička „teraz“ (`.g2-now-card`, Kontrola po pôrode) navrchu Mamy: recept karty, ≥ 76 px,
  nadpis Hlavné, podnadpis Drobné, ikona v štvorčeku 46 px vo farbe Mamy. Čas pre teba = jeden riadok (`.g2q-me-row`): názov Bežné + tri čipy ≥ 44 px
  vo farbách kruhu Pohody; na 320 px názov nad čipmi.
- **Všetko:** vzhľad ako v 4.8.1 – dlaždice v 2 stĺpcoch (ikona vo farbe oblasti + názov), Nálada na celú šírku, nadpisy skupín s ikonou, pätka
  Kontakty na pomoc a Nastavenia a profil. Zmena v 4.9 len výška do 92 % (`min(92dvh, 100dvh − safe-area-top − 8 px, 900px)`). **Mriežka 3 stĺpcov,
  fialové návrhy (pilulky) a pole hľadania vo Všetko – zamietnuté** (Samo 4. 12.: neprehľadné, neupratané).

## Nastavenia a profil (Master 4.7)
- Okno pod ☰ na domove je rozcestník z riadkov `.g2-hub-row` (ako Rodina, Mama): 8 px medzi riadkami, 14 px medzi skupinami, 24 px pred kartou
  Vymazať všetky údaje (jemne ružová `#fdecf1` / text `#a24766`, v noci `#3a2a3a` / `#ffc4d6`). Štítky skupín = Drobné bez ikon; štvorčeky ikon
  neutrálne (okno nepatrí oblasti); na lište svieti Domov. Prepínač Počty používania 44 × 26: vypnutý `#8a8399` (noc `#8f88a6`), zapnutý `#5f4fb1`
  (noc `#c6bcff`, guľka `#1b2130`). Pätka vľavo, Drobné; „Čo je nové ›“ = Odkaz. CSS na konci `master.css` (`.g2-set-*`).

## Pohyb
- Jemné animácie; vždy rešpektuj `prefers-reduced-motion` (bez animácie, rovno výsledok).

## Web guguboo.com – nie ako AI šablóna (Samo 20. 12. 2026)
Celé pravidlá sú v Samovom globálnom skille `web-bez-ai-sablony` (len na jeho počítači) – podstata pre všetkých:
- nadpis jedným tónom – žiadne slovo inou farbou, „fixkou“ ani podčiarknuté;
- nad nadpisom obyčajný text s krátkou čiarou, nie pilulka či štítok so svietiacou bodkou;
- bez rozmazanej farebnej žiary v pozadí a bez farebných svetelných tieňov;
- bez vzoru bodiek, mriežky, bežiaceho pásu a veľkých čísel krokov (01 – 04);
- malé nadpisy sekcií obyčajným písmom, bez kapitálok;
- bez animácií pri posúvaní a nadvihovania kariet; pohyb len `transform` a `prefers-reduced-motion`.
Web: **nadpisy Montserrat 600 (písmo appky), text Nunito**; ikony, farby oblastí a snímky z appky (20. 12. večer). Úvod a pás Testovanie: tmavá fialová
`#2b2168` → `#5f4fb1` s farebným kruhom appky; logo plnofarebné, **nikdy v bielej tabletke ani biele** (Samo: „nálepka“, „reklama na Milku“).
Prepínač Tehotenstvo / S bábätkom (21. 12.): priesvitný pás s bielym obrysom, vybraná voľba biela s tmavofialovým textom, Montserrat 600 15 px;
na počítači text úvodu zarovnaný hore (nie v strede vedľa telefónu); okraj kruhu ostrý (nie rozmazaná maska).
Texty webu (21. 12.): odseky bez osamoteného slova (`text-wrap: pretty`), riadok najviac ~70 znakov (62ch); `&nbsp;` po a, i, o, u, v, z, s, k,
pred „–“ a medzi číslom a jednotkou. „Mám pozvánku“ = druhé tlačidlo (sklo) pri hlavnom, nie v lište.
