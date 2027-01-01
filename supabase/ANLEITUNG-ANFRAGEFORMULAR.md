# Anfrageformular: Einrichtung

Das Formular auf der Startseite schickt Anfragen an die Supabase-Funktion `anfrage`. Sie speichert die Anfrage in der Tabelle `anfragen` und verschickt eine E-Mail: Schleswig-Holstein geht an Botan Food, alles andere an OP Solution Food (mit Kopie an Botan Food). Ist die Funktion nicht erreichbar, bietet das Formular die Anfrage als fertige E-Mail an.

1. `anfragen-01.sql` im SQL Editor ausführen (braucht `rpg-01-schema.sql`).
2. `functions/anfrage/index.ts` als Edge Function `anfrage` veröffentlichen, **ohne** JWT-Prüfung (`verify_jwt = false`).
3. Für den Mailversand unter **Edge Functions → Secrets** eintragen:
   - `GMAIL_USER`: die Gmail-Adresse, von der die Mails kommen
   - `GMAIL_APP_PASSWORT`: ein App-Passwort dieses Kontos (Google-Konto → Sicherheit, Bestätigung in zwei Schritten muss an sein). Nie ins Repository schreiben.

**Stand Januar 2027:** Schritt 1 und 2 sind erledigt, Schritt 3 ist bewusst offen. Ohne Schritt 3 werden Anfragen nur gespeichert, und Anfragen für OP Solution Food leitet man im Admin-Bereich per Knopf weiter. Wer Schritt 3 nachholt, muss Gmail in der Datenschutzerklärung (Punkt 3) ergänzen.

 Alle Anfragen stehen im Admin-Bereich unter **Anfragen**, dort kann man sie abhaken und löschen.
