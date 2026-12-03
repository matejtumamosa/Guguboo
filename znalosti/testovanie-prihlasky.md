# Prihlásenie na testovanie – ako to funguje a čo nastaviť

_Master 4.6.5, 3. 12. 2026 (Matej a Samo). Kód: `netlify/functions/`, formulár v `guguboo-master/web.html`._

## Ako to funguje

1. Na webe klikne človek na **Zapojiť sa do testovania** a vyplní meno alebo prezývku, e-mail a políčko
   „Mám aspoň 16 rokov a súhlasím s Podmienkami testovania“ (`podmienky.html`).
2. Netlify Forms prihlášku uloží (formulár `testerky`) a odfiltruje spam.
3. Funkcia `submission-created` pošle tímu e-mail s tlačidlom **Schváliť a poslať kód**.
4. Tlačidlo otvorí stránku s potvrdením. Až po ťuknutí na **Schváliť a poslať kód** funkcia `schvalit`:
   - pridelí ďalší voľný pozývací kód (č. 33–232),
   - pošle testerke e-mail s kódom, odkazom na appku a krátkym návodom (plocha → kód → vlastný PIN),
   - zapíše do Netlify Blobs (úložisko `guguboo-testerky`), ktoré číslo kódu dostal kto.
5. Testerka zadá kód v appke. Appka kód overí v telefóne (odtlačky v `g2-pin.js`), nič neposiela.

Druhé ťuknutie na ten istý odkaz už nič nepošle („Už schválené“). Ak sa e-mail neodošle, stačí odkaz otvoriť znova – pošle sa ten istý kód.
Neschválená prihláška: netreba nič robiť.

## Čo treba nastaviť (Matej / Samo)

### 1. Brevo (odosielanie e-mailov)
1. Založiť účet za TUMAMOSA s.r.o. na brevo.com (bezplatný plán stačí – do 300 e-mailov denne).
2. **Senders, Domains → Domains:** pridať doménu (napr. `guguboo.com`) a u registrátora domény doplniť DNS záznamy,
   ktoré Brevo ukáže (Brevo kód, DKIM, DMARC). Bez toho budú e-maily padať do spamu.
3. **Senders:** pridať odosielateľa, napr. `testovanie@guguboo.com` (meno „Guguboo“).
4. **SMTP & API → API Keys:** vytvoriť kľúč (len pre Guguboo).
5. Zmluva o spracúvaní (DPA) je súčasťou podmienok Brevo – overiť a uložiť si ju.

### 2. Netlify – premenné prostredia
**Site configuration → Environment variables → Add a variable** (rozsah aspoň *Functions*). Hodnoty nepísať do repa ani do issue:

| Premenná | Hodnota |
|---|---|
| `GUGUBOO_KODY_TAJOMSTVO` | tajomstvo, z ktorého vznikajú kódy 33–232 (dostal Matej v súbore od Claude). **Nemeniť** – inak kódy nebudú sedieť s appkou. |
| `BREVO_API_KEY` | kľúč z Brevo |
| `GUGUBOO_ODOSIELATEL` | overená adresa odosielateľa v Brevo |
| `GUGUBOO_TIM_EMAIL` | kam chodí „Schváliť“ (viac adries oddelených čiarkou) |
| `GUGUBOO_MASTER_URL` | voliteľné – adresa priečinka appky v e-mailoch. Pre testovanie na guguboo.com: adresa, kde bude `app.html` (po PR #8). |

Po pridaní premenných spraviť nový deploy (**Deploys → Trigger deploy**).

### 3. Netlify Forms
**Forms → Enable form detection** (issue #12). Netlify si `package.json` a `netlify/functions/` nájde sám (koreň repa).
Bežné upozornenie Netlify na novú prihlášku môže ostať zapnuté popri tom.

### 4. Skúška
Odoslať prihlášku so svojím e-mailom → príde „Schváliť“ → schváliť → príde kód → zadať v appke. Logy: **Logs → Functions**.

## Pozor

- Na náhľade vetvy (`v2--…netlify.app`, za prihlásením Netlify) sa testerky do appky nedostanú. Ostré testovanie až na guguboo.com
  (PR #8), prípadne `GUGUBOO_MASTER_URL` na adresu, ktorá je verejná.
- **Kódy sa minuli** (po 200 schváleniach): vygenerovať ďalšie odtlačky (rovnaké tajomstvo, čísla od 233), pridať ich na koniec
  `CODE_HASHES` v `g2-pin.js` a zvýšiť `POSLEDNY_KOD` v `netlify/functions/_lib/kod.mjs`.
- **Po teste (najneskôr 12 mesiacov):** zmazať prihlášky v Netlify Forms, úložisko `guguboo-testerky` v Netlify Blobs a e-maily
  s prihláškami (sľubujeme to v Ochrane súkromia, časť 1). Kto z testu odíde skôr, zmazať jeho prihlášku a záznam `kod/<číslo>`.
- Plne automatický režim (bez „Schváliť“) sa dá zapnúť neskôr – `submission-created` by volala pridelenie kódu priamo. Pred 2. vlnou
  (FB skupiny) radšej ponechať schvaľovanie.
