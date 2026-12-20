# Food-RPG einschalten – Anleitung

Die Street-Food-Map läuft auch ohne diese Schritte weiter wie bisher. Profile, XP, Erfolge, Quests und der Admin-Bereich starten erst, wenn die Datenbank erweitert ist. Reihenfolge egal: Webseite zuerst oder Datenbank zuerst, beides geht.

## 1. Datenbank erweitern (5 Minuten)

1. In Supabase dein Projekt öffnen, links **SQL Editor**, dann **New query**.
2. Den kompletten Inhalt von `rpg-01-schema.sql` einfügen und auf **Run** klicken.
3. Neue Query, den kompletten Inhalt von `rpg-02-shops.sql` einfügen, **Run**.
4. Neue Query, den kompletten Inhalt von `rpg-03-namen.sql` einfügen, **Run** (erlaubt Namen mit Leerzeichen und Umlauten; ändert keine Daten).
   Am Ende steht eine kleine Tabelle: Anzahl Läden, übernommene Bewertungen, gesicherte Einträge.

Was dabei passiert:
- Vorher wird eine **Sicherung** aller bisherigen Bewertungen angelegt (`rpg_backup.docs_vor_rpg`). Die bestehende Tabelle `docs` wird nicht verändert.
- Alle bisherigen Bewertungen werden einmal durchgerechnet, damit XP und Erfolge stimmen (zum Beispiel wer welchen Laden zuerst bewertet hat).
- Beide Dateien kann man gefahrlos noch einmal ausführen.

## 2. Anmeldung einstellen

In Supabase unter **Authentication → Sign In / Providers**:
- **Anonymous sign-ins**: an lassen (so funktioniert Bewerten ohne Konto).
- **Email**: an.
- **Confirm email**: empfohlen **aus**. Der eingebaute Mailversand von Supabase schickt nur an Team-Mitglieder und höchstens wenige Mails pro Stunde. Wenn du später einen eigenen Mailversand (SMTP, zum Beispiel über Brevo oder Postmark) unter **Authentication → Emails → SMTP Settings** einrichtest, kannst du die Bestätigung einschalten. Die Webseite kommt mit beiden Varianten klar. Auch „Passwort vergessen“ braucht einen funktionierenden Mailversand.

Unter **Authentication → URL Configuration**:
- **Site URL**: `https://level-up-your-taste.com/doener-map/`
- **Redirect URLs**: `https://level-up-your-taste.com/doener-map/` hinzufügen.

## 3. Dich selbst zum Admin machen

1. Auf der Street-Food-Map oben rechts auf **Profil anlegen** tippen und ein Profil mit deiner E-Mail anlegen.
2. Im SQL Editor ausführen (deine E-Mail einsetzen):

```sql
insert into public.rpg_admins(user_id)
select id from auth.users where email = 'DEINE@EMAIL.de';
```

3. Danach ist der Admin-Bereich unter `https://level-up-your-taste.com/doener-map/admin.html` erreichbar (oder im Profil unter Einstellungen). Weitere Admins kannst du dort unter „Benutzer“ ernennen.

## 4. Was im Admin-Bereich geht

- **Dashboard**: neue Profile, Bewertungen, freigeschaltete Läden, Quests, mit Verlauf über 7 bis 365 Tage.
- **Moderation**: Meldungen, auffällige Muster (Bots, Bewertungswellen, nur Extremnoten, mehrere Konten aus demselben Netz), Bewertungen und Fotos entfernen, Konten sperren. Entfernte Bewertungen werden in `rpg_backup.removed_ratings` gesichert.
- **Läden**: vorgeschlagene Läden prüfen und freischalten (dann gibt es die XP), Läden bearbeiten, vegetarisch/vegan/halal mit Quelle (Betreiber, geprüft, Community), Folgen und Comic-Cover zuordnen, doppelte Einträge zusammenführen, QR-Aufsteller drucken.
- **Benutzer**: suchen, sperren, XP anpassen, Admins ernennen.
- **Erfolge** und **Quests**: anlegen, ändern, zeitlich begrenzen, veröffentlichen.
- **Einstellungen**: XP-Werte, Gastro-Ränge und Grenzen (5 / 25 Bewertungen), Schutz-Limits, Levelgrenzen, Bundesländer, Wortfilter.

## Notfall: alles wieder ausschalten

Die Webseite läuft dann wie vorher, alle Daten bleiben erhalten:

```sql
drop trigger if exists rpg_docs_trigger on public.docs;
```

Zum Wiedereinschalten einfach `rpg-01-schema.sql` erneut ausführen.
