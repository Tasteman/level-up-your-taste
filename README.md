# Level Up Your Taste: Übergabe

Stand: 26.12.2026. Live-Seite: https://level-up-your-taste.com

Die Seite besteht aus einfachem HTML, CSS und JavaScript. Es gibt kein Framework und keinen Build-Schritt. GitHub Pages veröffentlicht den Branch `main`: **Was in `main` landet, ist nach 1 bis 2 Minuten live.**

## So arbeitest du mit

1. Repository klonen und einen eigenen Branch anlegen, nicht direkt auf `main` arbeiten.
2. Im Hauptordner `python3 -m http.server 8000` starten und http://localhost:8000 öffnen. Ein Doppelklick auf die HTML-Datei reicht für die Karte nicht.
3. Änderung am Handy- und am Computer-Format ansehen, dann einen Pull Request öffnen.
4. Nach dem Merge die Live-Seite mit Strg+F5 neu laden.

**Achtung:** Auch die lokale Karte nutzt die echte Datenbank. Bewertungen und Profile, die du beim Testen anlegst, sind echt. Zum Testen am besten in `doener-map/config.js` ein eigenes Supabase-Projekt eintragen und diese Änderung nicht committen.

## Aufbau

| Ort | Inhalt |
|---|---|
| `index.html` | Startseite |
| `level-serie/` | Alle Level-Folgen mit EXP-Leiste |
| `tasteman/` | Seite mit den Tasteman-Urteilen |
| `doener-map/index.html` | Street-Food-Map. Die Läden stehen direkt in der Datei (`shopdata`) |
| `doener-map/tasteman.js` | Texte und Noten der Tasteman-Urteile |
| `doener-map/missions.js` | Level-Folgen auf der Karte, mit Bild und Video-Links |
| `doener-map/rpg.js`, `rpg.css` | Profile, XP, Level, Trophäen, Avatare, Quests, Bestenlisten |
| `doener-map/store.js`, `config.js` | Verbindung zur Datenbank (Supabase) |
| `doener-map/karte.json` | Umrisse, Straßen und Städte der Karte |
| `doener-map/admin.html`, `admin.js` | Admin-Bereich |
| `doener-map/aufsteller.html` | QR-Aufsteller zum Drucken |
| `doener-map/img/`, `assets/`, `fonts/` | Avatare und Trophäen, Bilder und Musik, Schriften |
| `supabase/` | SQL-Dateien und [Anleitung zur Datenbank](supabase/ANLEITUNG-FOOD-RPG.md) |
| `impressum/`, `datenschutz/` | Pflichtseiten |
| `CNAME` | Eigene Domain. Nicht löschen, sonst ist die Seite dort nicht mehr erreichbar |

Die Karte hat drei Reiter: Die Community Map wird nur von Fans aufgedeckt, die My Taste Map zeigt die eigenen Läden, und die Tasteman Map zeigt Level- und Test-Orte.

## Häufige Änderungen

- **Neues Tasteman-Urteil:** Eintrag in `doener-map/tasteman.js` ergänzen, mit allen Feldern wie bei den vorhandenen.
- **Neue Level-Folge:** Karte in `level-serie/index.html` und Eintrag in `doener-map/missions.js` ergänzen. Danach die Texte zu „Level 8“ auf der Startseite und der Level-Seite anpassen.
- **Neuer Laden:** auf der Karte vorschlagen und im Admin-Bereich freischalten.

## Datenbank

Die Datenbank ist schon eingerichtet. Für ein neues, leeres Supabase-Projekt die Dateien in dieser Reihenfolge ausführen: `rpg-00-grundtabelle.sql`, `rpg-01-schema.sql`, `rpg-02-shops.sql`, `rpg-03-namen.sql`. Danach die Anmeldung wie in der Anleitung einstellen.

Der Schlüssel in `config.js` ist der öffentliche und darf dort stehen. Den geheimen Schlüssel (`service_role` oder `sb_secret_…`) und Passwörter nie ins Repository schreiben, denn es ist öffentlich.

## Zugänge, die der Inhaber vergibt

- **GitHub:** Schreibrechte für dieses Repository.
- **Supabase:** nur nötig, wenn du an der Datenbank arbeitest.
- **Admin-Bereich:** Profil auf der Karte anlegen, dann kann ein Admin dich unter „Benutzer“ ernennen.

## Offene Punkte

- [ ] [Pull Request 5](https://github.com/tasteman/level-up-your-taste/pull/5) prüfen und mergen: Der Nebel verrutscht beim Zoomen nicht mehr. Auf einem echten Handy ist das noch nicht getestet.
- [ ] Bonus-Level 5.1 (Enjoy) zeigt auf der Karte das Bild von Level 5. In `doener-map/missions.js` gehört dort `80ff5a2e79fbc40f973b962ca0af7494.jpg` hin.
- [ ] Prüfen, ob `rpg-03-namen.sql` in der echten Datenbank gelaufen ist. Wenn nicht, werden Profilnamen mit Leerzeichen abgelehnt.
- [ ] Das Etikett der Curry-Sauce ist unscharf. Es fehlt ein größeres Originalbild.
- [ ] Den Avatar „TasteMan“ kann jeder wählen. Der Inhaber entscheidet, ob das so bleibt.
- [ ] „Passwort vergessen“ braucht einen eigenen Mailversand in Supabase (SMTP).
- [ ] Die Karte zeigt nur Schleswig-Holstein. Für weitere Bundesländer fehlen die Kartendaten.
- [ ] Level 8 steht noch aus.
