// Guguboo – spoločné pomôcky pre schvaľovanie prihlášok (Master 4.6.5, 3. 12. 2026).
// Nastavenia sú len v Netlify (Site configuration → Environment variables), nikdy v repe – repo je verejné:
//   GUGUBOO_KODY_TAJOMSTVO  tajomstvo na kódy a odkazy „Schváliť“ (aspoň 32 znakov)
//   BREVO_API_KEY           kľúč k Brevo (odosielanie e-mailov)
//   GUGUBOO_ODOSIELATEL     adresa odosielateľa, overená v Brevo (napr. testovanie@guguboo.com)
//   GUGUBOO_TIM_EMAIL       kam príde upozornenie s tlačidlom Schváliť (aj viac adries oddelených čiarkou)
//   GUGUBOO_MASTER_URL      (voliteľné) adresa priečinka appky v e-mailoch, napr. https://guguboo.com po spustení (PR #8);
//                           inak <adresa nasadenia>/guguboo-master
import { createHmac, timingSafeEqual } from "node:crypto";

export const env = name => String(process.env[name] || "").trim();
export const tajomstvo = () => env("GUGUBOO_KODY_TAJOMSTVO");
// Adresa tohto nasadenia: na guguboo.com URL, na náhľade vetvy (v2--…) jej adresa – odkaz Schváliť tak vedie tam, kde funkcia beží.
export const webUrl = () => ((env("CONTEXT") === "production" ? env("URL") : env("DEPLOY_PRIME_URL") || env("URL")) || "https://guguboo.com").replace(/\/+$/, "");
export const masterUrl = () => (env("GUGUBOO_MASTER_URL") || webUrl() + "/guguboo-master").replace(/\/+$/, "");
export const appUrl = () => masterUrl() + "/app.html";

export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const b64u = buf => Buffer.from(buf).toString("base64url");
const podpis = text => createHmac("sha256", tajomstvo()).update("guguboo-schvalit:" + text).digest();

// Odkaz „Schváliť“: údaje prihlášky + podpis. Bez tajomstva ho nikto iný nevyrobí. Platí 30 dní.
export function token(data) {
  const text = b64u(JSON.stringify(Object.assign({ t: Date.now() }, data)));
  return text + "." + b64u(podpis(text));
}
export function overToken(value) {
  const [text, sig] = String(value || "").split(".");
  if (!text || !sig) return null;
  const a = Buffer.from(sig, "base64url"), b = podpis(text);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(text, "base64url").toString("utf8"));
    if (!data.t || Date.now() - data.t > 30 * 86400000) return null;
    return data;
  } catch (_) { return null; }
}

export const platnyEmail = mail => /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(mail) && mail.length <= 120;
export const cisteMeno = meno => String(meno || "").replace(/[\r\n<>]/g, " ").trim().slice(0, 60);

// Odoslanie e-mailu cez Brevo (transakčný e-mail, https://developers.brevo.com/reference/sendtransacemail).
export async function posliEmail({ komu, predmet, html, text, odpovedatNa }) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": env("BREVO_API_KEY"), "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: { name: "Guguboo", email: env("GUGUBOO_ODOSIELATEL") },
      to: komu,
      replyTo: odpovedatNa ? { email: odpovedatNa } : undefined,
      subject: predmet, htmlContent: html, textContent: text,
      headers: { "X-Mailin-Track": "0" } // bez sledovania otvorení a kliknutí
    })
  });
  if (!res.ok) throw new Error("Brevo " + res.status + ": " + (await res.text()).slice(0, 300));
  return true;
}
export const timAdresy = () => env("GUGUBOO_TIM_EMAIL").split(",").map(s => s.trim()).filter(Boolean).map(email => ({ email }));

export function stranka(nadpis, telo, status = 200) {
  return {
    statusCode: status,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex", "referrer-policy": "no-referrer" },
    body: "<!doctype html><html lang='sk'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width, initial-scale=1'><title>" + esc(nadpis) +
      " · Guguboo</title><style>body{margin:0;background:#fbf8f7;color:#29243a;font:500 17px/1.6 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
      "main{width:min(100% - 32px,560px);margin:0 auto;padding:40px 0}h1{font-size:26px;line-height:1.2}p{color:#5d5670}" +
      "button{font:inherit;font-weight:700;border:0;border-radius:999px;padding:14px 26px;background:#5f4fb1;color:#fff;cursor:pointer}" +
      ".box{background:#fff;border:1px solid #e9e3f2;border-radius:16px;padding:16px 20px;margin:16px 0}</style></head><body><main><h1>" +
      esc(nadpis) + "</h1>" + telo + "</main></body></html>"
  };
}
