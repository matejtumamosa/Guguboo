// Guguboo – schválenie prihlášky (Master 4.6.5, 3. 12. 2026, Matej a Samo).
// GET  = stránka s potvrdením (niektoré e-mailové programy otvárajú odkazy samy – preto nič neodošle, kým človek neťukne).
// POST = pridelí ďalší voľný pozývací kód (33–232), pošle ho testerke e-mailom s odkazom na appku a zapíše, ktoré číslo kódu dostal kto.
// Záznamy sú v Netlify Blobs (úložisko „guguboo-testerky“): kod/<číslo> = meno, e-mail, dátum; podanie/<id> = číslo kódu.
// Po skončení testovania (najneskôr 12 mesiacov) sa úložisko zmaže – pozri sukromie.html, časť 1.
import { connectLambda, getStore } from "@netlify/blobs";
import { overToken, posliEmail, stranka, esc, appUrl, masterUrl, env } from "./_lib/spolocne.mjs";
import { kodPreCislo, PRVY_KOD, POSLEDNY_KOD } from "./_lib/kod.mjs";

function emailTesterke(meno, kod) {
  const app = appUrl(), web = masterUrl();
  const html = "<div style='font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:16px;line-height:1.6;color:#29243a;max-width:560px'>" +
    "<p>Ahoj " + esc(meno) + ",</p><p>ďakujeme, že nám pomôžeš Guguboo vylepšiť. Tu je tvoj pozývací kód:</p>" +
    "<p style='font-size:28px;font-weight:800;letter-spacing:3px;background:#f3effb;border-radius:12px;padding:14px 18px;text-align:center'>" + esc(kod) + "</p>" +
    "<p><strong>Ako začať</strong></p><ol>" +
    "<li>V telefóne otvor <a href='" + esc(app) + "'>Guguboo</a>" + " (na iPhone v Safari).</li>" +
    "<li>Pridaj si appku na plochu – Android: ⋮ → „Pridať na plochu“ alebo „Inštalovať aplikáciu“; iPhone: Zdieľať → „Pridať na plochu“. Na iPhone zadaj kód až v appke z plochy.</li>" +
    "<li>Zadaj pozývací kód. Stačí raz.</li>" +
    "<li>Nastav si vlastný PIN (4 číslice). Appka sa ním otvára. Zabudnutý PIN sa nedá obnoviť – pomôže len záloha, preto si ju občas ulož (Rodina → Záloha a appka).</li></ol>" +
    "<p>Kód je len pre teba, prosím, nikomu ho neposielaj. Čo nefunguje alebo ti chýba, nám napíš priamo z appky cez „Daj nám vedieť“ alebo odpovedz na tento e-mail.</p>" +
    "<p style='color:#5d5670;font-size:14px'><a href='" + esc(web) + "/podmienky.html'>Podmienky testovania</a> · <a href='" + esc(web) + "/sukromie.html'>Ochrana súkromia</a>. " +
    "Z testovania môžeš kedykoľvek odísť – stačí odpovedať na tento e-mail.</p><p>Tím Guguboo</p></div>";
  const text = "Ahoj " + meno + ",\n\nďakujeme, že nám pomôžeš Guguboo vylepšiť. Tvoj pozývací kód: " + kod + "\n\nAko začať:\n" +
    "1. V telefóne otvor Guguboo: " + app + " (na iPhone v Safari).\n" +
    "2. Pridaj si appku na plochu (Android: ⋮ → Pridať na plochu; iPhone: Zdieľať → Pridať na plochu). Na iPhone zadaj kód až v appke z plochy.\n" +
    "3. Zadaj pozývací kód. Stačí raz.\n" +
    "4. Nastav si vlastný PIN (4 číslice). Zabudnutý PIN sa nedá obnoviť – pomôže len záloha (Rodina → Záloha a appka).\n\n" +
    "Kód je len pre teba, prosím, nikomu ho neposielaj. Spätnú väzbu nám pošli z appky cez „Daj nám vedieť“ alebo odpovedz na tento e-mail.\n\n" +
    "Podmienky testovania: " + web + "/podmienky.html\nOchrana súkromia: " + web + "/sukromie.html\n\nTím Guguboo\n";
  return { html, text };
}

async function pridelKod(store, zaznam) {
  const hint = (await store.get("pocitadlo", { type: "json" }))?.dalsie || PRVY_KOD;
  for (let n = Math.max(PRVY_KOD, hint); n <= POSLEDNY_KOD; n++) {
    const res = await store.setJSON("kod/" + n, Object.assign({ n }, zaznam), { onlyIfNew: true });
    if (res?.modified !== false) { await store.setJSON("pocitadlo", { dalsie: n + 1 }); return n; }
  }
  return 0;
}

export const handler = async event => {
  connectLambda(event);
  const params = event.httpMethod === "POST" ? new URLSearchParams(event.body || "") : new URLSearchParams(event.rawQuery || "");
  const t = params.get("t") || event.queryStringParameters?.t || "";
  const data = overToken(t);
  if (!data) return stranka("Odkaz neplatí", "<p>Odkaz je neplatný alebo starší ako 30 dní. Ak chceš prihlášku schváliť, napíš testerke, aby sa prihlásila znova.</p>", 400);

  const store = getStore({ name: "guguboo-testerky", consistency: "strong" });
  const kluc = "podanie/" + (data.id || data.email);
  const uz = await store.get(kluc, { type: "json" });
  if (uz?.odoslane) return stranka("Už schválené", "<p>Prihláška <strong>" + esc(data.meno) + "</strong> (" + esc(data.email) + ") už bola schválená " + esc(String(uz.at || "").slice(0, 10)) + " – pozývací kód č. " + esc(uz.n) + ".</p>");

  if (event.httpMethod !== "POST") {
    return stranka("Schváliť prihlášku?", "<div class='box'><p><strong>" + esc(data.meno) + "</strong><br>" + esc(data.email) + "</p></div>" +
      "<p>Po schválení dostane e-mailom pozývací kód a odkaz na appku.</p><form method='post'><input type='hidden' name='t' value='" + esc(t) + "'><button type='submit'>Schváliť a poslať kód</button></form>");
  }

  const at = new Date().toISOString();
  const n = uz?.n || await pridelKod(store, { meno: data.meno, email: data.email, id: data.id || "", at }); // pri opakovanom pokuse ten istý kód
  if (!n) return stranka("Kódy sa minuli", "<p>Všetky automatické kódy (" + PRVY_KOD + "–" + POSLEDNY_KOD + ") sú rozdané. Treba pridať ďalšie odtlačky do appky (g2-pin.js) a zvýšiť POSLEDNY_KOD.</p>", 409);
  await store.setJSON(kluc, { n, at, odoslane: false });

  try {
    const kod = kodPreCislo(env("GUGUBOO_KODY_TAJOMSTVO"), n);
    const { html, text } = emailTesterke(data.meno, kod);
    await posliEmail({ komu: [{ email: data.email, name: data.meno }], predmet: "Tvoj pozývací kód do Guguboo", html, text, odpovedatNa: env("GUGUBOO_TIM_EMAIL").split(",")[0] || undefined });
  } catch (err) {
    console.error("E-mail testerke sa neodoslal:", err.message);
    // Záznam ostane s odoslane: false – ďalší pokus pošle ten istý kód.
    return stranka("E-mail sa neodoslal", "<p>Kód č. " + esc(n) + " sa nepodarilo poslať (" + esc(err.message.slice(0, 120)) + "). Skontroluj nastavenia Brevo a skús odkaz otvoriť znova.</p>", 502);
  }
  await store.setJSON(kluc, { n, at, odoslane: true });
  return stranka("Hotovo", "<p><strong>" + esc(data.meno) + "</strong> dostane e-mailom pozývací kód č. " + esc(n) + ".</p>");
};
