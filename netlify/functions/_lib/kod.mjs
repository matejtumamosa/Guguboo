// Guguboo – pozývacie kódy z automatického schvaľovania (Master 4.6.5, 3. 12. 2026, Matej a Samo).
// Kód č. N = HMAC-SHA256(tajomstvo, "guguboo-kod-N") prevedený na 8 znakov (XXXX-XXXX).
// Tajomstvo je len v nastaveniach Netlify (GUGUBOO_KODY_TAJOMSTVO), nikdy v repe. Appka má len odtlačky kódov (g2-pin.js).
// Čísla 1–32 sú ručné kódy (súbor u Sama), automatické sú PRVY_KOD–POSLEDNY_KOD.
import { createHmac } from "node:crypto";

export const PRVY_KOD = 33;
export const POSLEDNY_KOD = 232;
const ABECEDA = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 znakov, bez I, O, 0, 1 (ľahko sa pomýlia)

export function kodPreCislo(tajomstvo, n) {
  if (!tajomstvo || tajomstvo.length < 32) throw new Error("Chýba GUGUBOO_KODY_TAJOMSTVO");
  const bajty = createHmac("sha256", tajomstvo).update("guguboo-kod-" + n).digest();
  let kod = "";
  for (let i = 0; i < 8; i++) kod += ABECEDA[bajty[i] & 31];
  return kod.slice(0, 4) + "-" + kod.slice(4);
}
