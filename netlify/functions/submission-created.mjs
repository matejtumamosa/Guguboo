// Guguboo – nová prihláška na testovanie (Master 4.6.5, 3. 12. 2026, Matej a Samo: poloautomatické schvaľovanie).
// Netlify spustí túto funkciu sám po každom overenom odoslaní formulára (spam odfiltruje Netlify/Akismet ešte predtým).
// Pri formulári „testerky“ pošle tímu e-mail s tlačidlom „Schváliť“. Kód testerke odíde až po schválení (schvalit.mjs).
// Bežné upozornenie Netlify Forms (issue #12) chodí popri tom ďalej.
import { token, posliEmail, timAdresy, webUrl, esc, platnyEmail, cisteMeno } from "./_lib/spolocne.mjs";

export const handler = async event => {
  let payload;
  try { payload = JSON.parse(event.body || "{}").payload || {}; } catch (_) { return { statusCode: 400, body: "zly vstup" }; }
  if (payload.form_name !== "testerky") return { statusCode: 200, body: "iny formular" };
  const data = payload.data || {};
  const meno = cisteMeno(data.meno);
  const email = String(data.email || "").trim().toLowerCase();
  if (!meno || !platnyEmail(email)) return { statusCode: 200, body: "neuplna prihlaska" };

  const odkaz = webUrl() + "/.netlify/functions/schvalit?t=" + token({ id: String(payload.id || ""), meno, email });
  const html = "<p>Nová prihláška na testovanie Guguboo:</p><p><strong>" + esc(meno) + "</strong> · " + esc(email) + "</p>" +
    "<p>Prijaté podmienky testovania: " + esc(data.podmienky || "-") + "</p>" +
    "<p><a href='" + esc(odkaz) + "' style='display:inline-block;background:#5f4fb1;color:#fff;font-weight:700;padding:12px 22px;border-radius:999px;text-decoration:none'>Schváliť a poslať kód</a></p>" +
    "<p style='color:#777;font-size:13px'>Odkaz otvorí stránku s potvrdením – kód odíde až po ťuknutí na tlačidlo tam. Platí 30 dní. Ak prihlášku neschválite, netreba nič robiť.</p>";
  const text = "Nová prihláška na testovanie Guguboo: " + meno + " · " + email + "\n\nSchváliť a poslať kód: " + odkaz + "\n";
  try {
    await posliEmail({ komu: timAdresy(), predmet: "Guguboo: nová prihláška – " + meno, html, text, odpovedatNa: email });
  } catch (err) {
    console.error("Upozornenie tímu sa neodoslalo:", err.message);
    return { statusCode: 500, body: "email" };
  }
  return { statusCode: 200, body: "ok" };
};
