---
name: guguboo-qa-kolo
description: QA kolo po väčšej verzii Guguboo Master – nezávislá kontrola agentmi (UX, UI, texty, funkcie, podľa témy obsah a bezpečnosť), nálezy podľa závažnosti V/S/N, opravy v samostatných verziách a retest. Použi po verzii X.Y alebo keď Samo chce kontrolu.
---

# QA kolo

1. **Rozsah:** čo sa zmenilo od poslednej kontroly (git log / diff), ktoré obrazovky a obdobia (pred / po pôrode, deň / noc).
2. **Kontrolóri (paralelne, každý len číta):** `guguboo-qa-tester` (funkcie, navigácia, regresie, prístupnosť v prehliadači),
   `guguboo-ui-designer` (vizuál), `guguboo-ux-architect` (cesty, navigácia), `guguboo-ux-copywriter` (texty); podľa témy
   `guguboo-content-reviewer` (zdravie, úrady, sumy) a `guguboo-security-privacy` (údaje, toky von). Dostanú verziu, port lokálneho servera,
   zoznam zmien a obrazoviek – nie závery orchestrátora. Neposielaj tých, ktorých sa zmena netýka.
3. **Zlúčenie nálezov:** odstráň duplicity, over sporné nálezy sám (snímka alebo test), označ **V1, V2… / S1… / N1…**. Nález bez dôkazu nie je nález.
4. **Opravy v samostatných verziách:** X.Y.1 vysoké, X.Y.2 stredné (nízke podľa času). V kóde `// Master X.Y.1 (QA V2): …`, test v sade
   „Kontrola X.Y.Z“. Zmena vzhľadu alebo správania nad rámec nálezu = najprv otázka na Sama.
5. **Retest:** `guguboo-qa-tester` overí opravené nálezy a okolie (regresie). Najviac jedno kolo opráv a retestu; zvyšok na rozhodnutie Samovi.
6. **Samovi:** prehľad nálezov (počet podľa závažnosti), čo je opravené, čo čaká na jeho rozhodnutie, snímky. Vydanie: skill `guguboo-release`.
