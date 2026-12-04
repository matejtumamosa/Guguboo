---
name: guguboo-release
description: Len hlavná relácia (orchestrátor), nikdy subagent. Vydanie novej verzie appky Guguboo Master (Master X.Y alebo X.Y.Z) – číslo verzie, ?v= súborov, CACHE service workera, testy, kontrola v prehliadači, zápis do znalostí, commit, zlúčenie z worktree a push do vetvy v2. Použi vždy, keď je zmena v guguboo-master/ hotová a má ísť na náhľad.
---

# Vydanie verzie Guguboo Master

Postup podľa `CLAUDE.md` (Verzie a cache) a `znalosti/tim.md` (Definition of Done). Pracuje sa vo worktree `Guguboo-intXX`, nie v hlavnom priečinku.

## 1. Číslo verzie
- Nová vec = `Master X.Y` (dve čísla); oprava = `Master X.Y.Z`. Komentár pri oprave z QA: `// Master X.Y.Z (QA S2): …`.
- `guguboo-master/app.html`: `window.GUGUBOO_V2_VERSION = "Master X.Y.Z"` a `window.GUGUBOO_BUILD = "RRRR-MM-DD"` (dnešný dátum).
- Každý zmenený CSS / JS súbor: zvýš `?v=` v `app.html` (`m4.8`, druhá oprava v tej istej verzii `m4.8a`).
- `guguboo-master/sw.js`: `CACHE = "guguboo-m-app-X.Y"` – len pri novom X.Y (pri X.Y.Z ostáva).

## 2. Testy a overenie (dôkaz, nie dojem)
- Nové správanie má test v `guguboo-master/test.html` (sada „Kontrola X.Y.Z“, vložená pred predošlú sadu).
- Malá oprava: súvisiace testy `test.html?test=<časť názvu>|<ďalšia>`. Verzia X.Y: **celá sada** (~15 min; okno prehliadača viditeľné,
  alebo neviditeľný Chrome s `--dump-dom`). Testy medzi 00:00 a 01:05 môžu padnúť na čase – spustiť znova.
- Prehliadač: 375 × 667 (aj 320 × 568 pri texte), pred aj po pôrode, deň aj noc, konzola bez chýb. Náhľad:
  `test.html?nahlad=po|pred&noc=1&w=375&h=667&otvor=<funkcia>`. Snímky pošli Samovi pri vizuálnej zmene.
- Stredná a komplexná úloha: pred commitom nezávislá kontrola `guguboo-code-reviewer` (diff do súboru v pracovnom priečinku relácie).

## 3. Znalosti
- `znalosti/rozhodnutia.md` – nový záznam navrch (dátum – kto – čo a prečo, testy). Ak sa zmenilo platné pravidlo, aj `znalosti/pravidla.md`.
- `znalosti/stav.md` – verzia a čo ostáva; `znalosti/dizajn.md` pri zmene vzhľadu. Verejné repo: žiadne e-maily, heslá, kľúče, zmluvy, financie.

## 4. Commit a nahratie
- Commit vo worktree: `Master X.Y.Z: krátky popis po slovensky`, na konci `Co-Authored-By` podľa pokynov relácie. Prototyp má vlastný commit `Prototyp …`.
- Hlavný priečinok: `git pull --rebase -q`, potom `git merge --ff-only -q <vetva>` a `git push -q origin v2`. Ak sa `v2` medzitým pohla:
  vo worktree `git rebase origin/v2`, konflikty vyrieš tak, aby ostali obe zmeny (verzie v `app.html` vezmi vyššie), znova súvisiace testy.
- **Nikdy push do `main`, force push ani `reset --hard`.** guguboo.com (`main`) len cez PR so Samovým súhlasom.
- Netlify nasadí `v2` do 1–2 min. Samovi napíš: čo sa zmenilo, dôkaz (testy, snímky), čo ostáva. Návrat: `git revert <commit>` + push.
