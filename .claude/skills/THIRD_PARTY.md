# Prevzaté skills

| | |
|---|---|
| Zdroj | https://github.com/addyosmani/agent-skills |
| Verzia | 0.6.19 – commit `57d90c8b288b6d87787e6451f24af6e095ef4488` (3. 12. 2026) |
| Licencia | MIT – © Addy Osmani, plné znenie v `LICENSE-agent-skills.txt` |
| Prevzaté | 4. 12. 2026, schválil Samo (audit AI tímu) |
| Kontrola | celý text prečítal `guguboo-security-privacy` (bez prompt injection, skrytých znakov a pokynov na tajomstvá alebo odosielanie dát) |

## Čo sme prevzali (8)
`code-review-and-quality`, `doubt-driven-development`, `debugging-and-error-recovery`, `incremental-implementation`,
`planning-and-task-breakdown`, `interview-me`, `security-and-hardening`, `accessibility-engineering` – len `SKILL.md` a potrebné prílohy
v `references/shared/`. Kto ich používa: `znalosti/tim.md`.

## Čo sme neprevzali
- Plugin ako celok (`/plugin install`), jeho príkazy, agentov, hooky ani skripty (`scripts/audit-a11y.sh`).
- Ostatných 18 skills – nesedia na statickú appku bez buildu, duplikujú naše postupy alebo idú proti pravidlám (napr. `git-workflow-and-versioning`
  radí `git reset --hard`, `frontend-ui-engineering` stojí na React a Tailwind a protirečí `znalosti/dizajn.md`).
- Prílohy `performance-checklist.md`, `orchestration-patterns.md` (mení nastavenia Claude Code), `hardening-patterns.md` (Express, SQL, knižnice).

## Úpravy (označené „Guguboo“ v texte)
- Všetky: úvodná poznámka – prednosť majú pravidlá Guguboo; bez npm, buildu, priebežných commitov, súborov v repe a nových tokov dát.
- `accessibility-engineering`: bez `npx` (axe, pa11y) a skriptu, kontrola v prehliadači a v `test.html`; odkazy na `znalosti/dizajn.md`.
- `doubt-driven-development`: bez „cross-model“ (Gemini, Codex CLI) – druhý názor len náš nezávislý agent.
- `incremental-implementation`, `definition-of-done.md`: necommituje sa priebežne, nikdy `main`, bez `process.env` a `npx tsc`; vypnutý cudzí kód je zámer;
  bez novej telemetrie.
- `planning-and-task-breakdown`, `interview-me`: žiadny `tasks/` ani `docs/intent/` v repe; GitHub Issues len na pokyn; interview-me len v hlavnej
  relácii pri nejasnom väčšom zadaní.
- `security-and-hardening`, `security-checklist.md`: bez prepisu histórie gitu; `localStorage` je zámer; `npm audit` len pre Netlify Functions;
  hlavičky podľa `_headers`.
- `code-review-and-quality`: formát commitu, mutácie len mimo repa, veľké súbory nedeliť bez rozhodnutia.
- `debugging-and-error-recovery`: testy v `test.html`, `git bisect` len po dohode, bez trvalého zberu chýb a metrík.

## Ďalšie posúdené nástroje (4. 12. 2026)
- **Ponytail** (DietrichGebert/ponytail, v5.3.3, MIT) – plugin, hooky ani panel sme neinštalovali; 5 myšlienok („najprv použi existujúce“, „nájdi
  všetky volania“, „najmenšia zmena“, „nič nemaž“, „povedz, čo si nekontroloval“) je vlastným znením v `incremental-implementation` (označené).
- **RTK** (rtk-ai/rtk v1.3.0) – neprevzaté: hook vie obísť zákazy (`rtk git push …`, issue #3970), skracuje diffy a logy, chyby so skrytím zlyhaní.
- **Caveman** (JuliusBrussee/caveman) – neprevzaté: proxy vypína Remote Control, ukladá prompty, telemetria inštalátora; stačí pravidlo stručnosti v `tim.md`.
- **OmniRoute** (originál cheaper-inference/OmniRoute; `Zyndaai/OmniRoute` je podozrivá kópia) – neprevzaté: vypína Remote Control, riziko
  pri predplatnom, kód by išiel ďalším poskytovateľom.

## Aktualizácia
Len ručne: nová verzia → porovnať zmeny → celý text skontroluje `guguboo-security-privacy` → Samo schváli → prepísať a znova označiť úpravy.
Nič sa neaktualizuje samo (nie je to nainštalovaný plugin).
