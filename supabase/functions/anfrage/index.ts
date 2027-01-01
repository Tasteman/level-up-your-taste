// Nimmt das Anfrageformular der Startseite entgegen: prüfen, speichern, per E-Mail weiterleiten.
// Muss ohne JWT-Prüfung laufen (verify_jwt = false), weil Besucher nicht angemeldet sind.
// Secrets für den Mailversand (ohne sie wird nur gespeichert): GMAIL_USER, GMAIL_APP_PASSWORT
import nodemailer from "npm:nodemailer@7";

const EMPFAENGER = {
  botan: { name: "Botan Food", mail: "level.up.tasteman@gmail.com" },
  op: { name: "OP Solution Food", mail: "info@op-solution.food" },
};
const REGION: Record<string, string> = { sh: "Schleswig-Holstein", de: "Anderes Bundesland", at: "Österreich" };
const INTERESSE = ["Kostenlose Muster", "Preisliste", "Buns", "Döner-Saucen"];
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const antwort = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, "Content-Type": "application/json" } });
const zeile = (v: unknown, max: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, max);

function geheimerSchluessel(): string {
  try {
    const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "")["default"];
    if (k) return k;
  } catch { /* ältere Projekte haben nur den service_role-Schlüssel */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
}

async function rpc(name: string, args: unknown) {
  const key = geheimerSchluessel();
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (!key.startsWith("sb_")) headers.Authorization = "Bearer " + key;
  const r = await fetch(Deno.env.get("SUPABASE_URL") + "/rest/v1/rpc/" + name, { method: "POST", headers, body: JSON.stringify(args) });
  const text = await r.text();
  if (!r.ok) throw new Error(text);
  return text ? JSON.parse(text) : null;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
  if (req.method !== "POST") return antwort(405, { fehler: "methode" });

  let d: Record<string, unknown>;
  try {
    const roh = await req.text();
    if (roh.length > 10000) return antwort(413, { fehler: "zu_lang" });
    d = JSON.parse(roh);
    if (!d || typeof d !== "object") throw 0;
  } catch { return antwort(400, { fehler: "ungueltig" }); }

  // Unsichtbares Feld: füllen nur Bots aus. Sie bekommen eine normale Antwort.
  if (d.webseite) return antwort(200, { ok: true });

  const a = {
    region: zeile(d.region, 2),
    betrieb: zeile(d.betrieb, 120),
    name: zeile(d.name, 120),
    ort: zeile(d.ort, 120),
    email: zeile(d.email, 200),
    telefon: zeile(d.telefon, 50),
    interesse: Array.isArray(d.interesse) ? INTERESSE.filter((i) => (d.interesse as unknown[]).includes(i)) : [],
    nachricht: String(d.nachricht ?? "").trim().slice(0, 2000),
  };
  const mailGueltig = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(a.email);
  if (!Object.hasOwn(REGION, a.region) || !a.betrieb || !a.name || !a.ort || (!a.email && !a.telefon) || (a.email && !mailGueltig)) {
    return antwort(400, { fehler: "ungueltig" });
  }

  let id: string;
  try {
    id = await rpc("anfrage_speichern", { p: a, p_ip: (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() });
  } catch (e) {
    if (String(e).includes("anfrage:limit")) return antwort(429, { fehler: "limit" });
    console.error("Speichern fehlgeschlagen", e);
    return antwort(500, { fehler: "speichern" });
  }

  const user = Deno.env.get("GMAIL_USER"), pass = Deno.env.get("GMAIL_APP_PASSWORT");
  let mail = false;
  if (user && pass) {
    const an = a.region === "sh" ? EMPFAENGER.botan : EMPFAENGER.op;
    try {
      // Port 465: Supabase sperrt 25 und 587.
      const post = nodemailer.createTransport({ host: Deno.env.get("SMTP_HOST") ?? "smtp.gmail.com", port: 465, secure: true, auth: { user, pass } });
      await post.sendMail({
        from: { name: "Level Up Your Taste", address: user },
        to: an.mail,
        cc: an.mail === user ? undefined : user,
        replyTo: a.email || undefined,
        subject: `Muster-Anfrage: ${a.betrieb}, ${a.ort}`,
        text: [
          "Neue Anfrage über level-up-your-taste.com", "",
          "Laden: " + a.betrieb, "Name: " + a.name, "Ort: " + a.ort + " (" + REGION[a.region] + ")",
          "E-Mail: " + (a.email || "nicht angegeben"), "Telefon: " + (a.telefon || "nicht angegeben"),
          "Interesse: " + (a.interesse.join(", ") || "nicht angegeben"), "", "Nachricht:", a.nachricht || "(keine)", "",
          "Ansprechpartner: " + an.name,
        ].join("\n"),
      });
      mail = true;
      await rpc("anfrage_mail_ok", { p_id: id });
    } catch (e) { console.error("E-Mail fehlgeschlagen", e); }
  }
  return antwort(200, { ok: true, mail });
});
