# Feedback-Formular: Einrichtung

Die Seite `/feedback/` schickt Verbesserungsvorschläge, Fehler und Fragen direkt an die Datenbankfunktion `feedback_senden`. Sie prüft die Angaben und speichert sie in der Tabelle `feedback`. Es gibt keinen Mailversand.

Einrichten: `feedback-01.sql` im SQL Editor ausführen (braucht `rpg-01-schema.sql`).

Lesen: im Admin-Bereich unter **Feedback**. Dort kann man antworten, abhaken und löschen.

Spamschutz: höchstens 5 Nachrichten pro Anschluss und 100 insgesamt in 24 Stunden.
