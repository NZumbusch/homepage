# Aufgabe: Astro 7, Tailwind 4 und übrige Updates

Repo: NZumbusch/homepage (Astro, statisch, GitHub Pages). Ein Push oder Merge auf `main` veröffentlicht die Live-Seite.

## Regeln

- Auf dem bestehenden Branch `claude/project-thread-wasgu6` arbeiten. Dort liegt das neue Design, und er gehört zum offenen Pull Request 1. Keinen neuen Branch und keinen neuen Pull Request anlegen.
- Nie auf `main` committen oder pushen und Pull Request 1 nicht mergen. Er bleibt offen, weil danach auf demselben Branch noch Design- und Textänderungen von mir kommen. Den Merge mache ich ganz am Ende selbst.
- Keine Force-Pushes.
- Aussehen, Texte und Verhalten der Seite dürfen sich nicht ändern. Dieser Teil ist ein reines Update. Design und Texte kommen erst danach, in eigenen Commits.
- Kein `npm audit fix --force`. Das schlägt nach dem Update sogar ein Downgrade auf Astro 5 vor.
- Nach jedem Schritt mit einer Änderung ein eigener Commit.

Die Schritte wurden am 27.12.2026 in einer Kopie getestet, mit Astro 7.5.3, Tailwind 4.3.5 und Node 24.24.0. Falls inzwischen neuere Hauptversionen erschienen sind, zuerst deren Upgrade-Anleitung lesen.

## 1. Vorbereitung

- [ ] `node -v` prüfen. Astro 7 braucht mindestens Node 22.23.4, empfohlen ist Node 24 (LTS). Falls die Version zu alt ist, stoppen und mir sagen, wie ich sie aktualisiere.
- [ ] `git status` prüfen. Ist nur `package-lock.json` geändert, kommt das von einem früheren `npm audit fix`: mit `git checkout package-lock.json` zurücksetzen. Bei anderen Änderungen erst fragen.
- [ ] `git switch claude/project-thread-wasgu6` und `git pull --ff-only`, dann `npm ci` und `npm run build` ausführen.
- [ ] Vorher-Screenshots von `/` und `/music/` machen, jeweils 1280 und 390 Pixel breit. Falls das nicht geht, den alten `dist`-Ordner außerhalb des Repos als Vergleich aufheben.

## 2. Pakete

- [ ] `npm uninstall @astrojs/tailwind gh-pages`
- [ ] `npm install astro@7 @astrojs/sitemap@latest @astrojs/check@latest tailwindcss@4 @tailwindcss/vite@4 typescript@6`
- [ ] TypeScript bei 6 lassen. `@astrojs/check` 0.9.12 unterstützt Version 7 noch nicht.
- [ ] In `package.json` die Skripte `predeploy` und `deploy` löschen. Veröffentlicht wird über GitHub Actions, `gh-pages` wird nicht gebraucht.

## 3. `astro.config.mjs`

- [ ] Den Import von `@astrojs/tailwind` durch `import tailwindcss from '@tailwindcss/vite';` ersetzen.
- [ ] `tailwind()` aus `integrations` entfernen und `vite: { plugins: [tailwindcss()] },` ergänzen.
- [ ] `compressHTML: true,` ergänzen. Ohne diese Zeile verschluckt Astro 7 Leerzeichen, zum Beispiel vor dem Link „amabilebrass.de“ auf der Musikseite.
- [ ] Die Weiterleitung `/computer-science` nach `/#work` unverändert lassen.

## 4. `src/content.config.ts`

- [ ] `z` nicht mehr aus `astro:content` importieren, sondern mit `import { z } from 'astro/zod';`.

## 5. Tailwind 4 (`src/app.css`)

- [ ] Die drei `@tailwind`-Zeilen ersetzen durch:

```css
@import 'tailwindcss';

@theme {
  --color-paper: #ebe1cb;
  --color-paper-light: #f7f1e3;
  --color-ink: #1b1815;
  --color-accent: #b3122f;
  --font-display: Gloock, Georgia, serif;
  --font-sans: Figtree, system-ui, sans-serif;
}
```

- [ ] `theme('colors.accent')` durch `var(--color-accent)` ersetzen.
- [ ] `.gutter`, `.button` und `.text-link` aus `@layer components` herausnehmen und auf oberster Ebene als `@utility gutter { … }`, `@utility button { … }` und `@utility text-link { … }` mit gleichem Inhalt schreiben. Andere Klassen benutzen sie per `@apply`, sonst bricht der Build ab.
- [ ] In `@layer base` ergänzen: `button { cursor: pointer; }`. Tailwind 4 zeigt auf Buttons sonst keinen Handzeiger mehr.
- [ ] `tailwind.config.mjs` löschen.

## 6. GitHub Actions (`.github/workflows/deploy.yaml`)

- [ ] `node-version: 20` auf `24` ändern. Mit Node 20 schlägt das Veröffentlichen fehl.
- [ ] Die Actions auf die aktuellen Hauptversionen setzen. Am 27.12.2026 waren das `checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5` und `deploy-pages@v5`. Vorher in den Release Notes nach Änderungen suchen, die diesen Workflow betreffen.

## 7. Prüfen

- [ ] `node_modules` löschen, dann `npm ci` und `npm run build`. Erwartet: 0 Fehler, 0 Warnungen.
- [ ] Screenshots mit denen aus Schritt 1 vergleichen. Winzige Unterschiede in den Video-Vorschaubildern sind normal, sonst soll alles gleich sein.
- [ ] Repertoire-Filter: All 25, Piano 20, Wind band 13, Brass band 11, Orchestra 5, Unaccompanied 5 (Stand 27.12.2026).
- [ ] Videos: Vor der Zustimmung lädt nichts von YouTube. „No thanks“, „Allow videos“ und „Stop allowing YouTube videos“ funktionieren, und ein Video spielt wirklich ab.
- [ ] `/computer-science` leitet auf `/#work` weiter.
- [ ] Mit 9 vorübergehenden Beiträgen in `src/content/blog/` (Tag `work`, mit Text) prüfen: Der Work-Bereich hat 4 Seiten, der Blog hat 2 Seiten, die Beitragsseiten öffnen sich. Danach die Testbeiträge löschen.
- [ ] `npm audit` ansehen. Am 27.12.2026 blieben 5 Meldungen übrig (3 moderate, 2 high), alle über `svgo` in Astro selbst. Das betrifft nur das Bauen, nicht die Live-Seite. Auf ein Astro-Update warten.

## 8. Update abschließen

- [ ] Commits auf `claude/project-thread-wasgu6` pushen. Pull Request 1 übernimmt sie automatisch. Nicht mergen.
- [ ] Mir kurz die Änderungen und Prüfergebnisse nennen und dann auf meine Design- und Textwünsche warten.

## 9. Danach: Design und Texte

- [ ] Meine Änderungen auf demselben Branch umsetzen, Design und Texte in getrennten Commits. Texte nur so ändern, wie ich es vorgebe, und keine Fakten erfinden.
- [ ] Wo was steht: Work-Einträge in `src/content/blog/`, Repertoire, Videos und Partitur in `src/data/`, Farben und Schriften in `src/app.css`, übrige Texte in `src/pages/index.astro` und `src/pages/music/index.astro`.
- [ ] Das Repo ist öffentlich: keine Adresse, Telefonnummer oder Geburtsdatum committen.
- [ ] Nach den Änderungen `npm run build` ausführen und beide Seiten in 1280 und 390 Pixel Breite ansehen.

## 10. Erst wenn ich sage, dass alles fertig ist

- [ ] Diese Datei (`astro-upgrade-tasks.md`) aus dem Repo löschen und das committen.
- [ ] Beschreibung von Pull Request 1 um Update, Design- und Textänderungen ergänzen. Den Merge mache ich.
- [ ] Nach meinem Merge: prüfen, ob der Workflow grün ist und nathanzumbusch.de richtig lädt.

## Optional, erst nach dem Merge und als eigener Pull Request: alte Fotos aufräumen

In `public/img` liegen rund 100 MB Originalfotos, die bei jedem Veröffentlichen mit hochgeladen werden.

- [ ] Alle Dateien in `public/img` auflisten, die weder in `src` noch in `public/site.webmanifest` vorkommen, mit Größe.
- [ ] Mir die Liste zeigen und erst nach meinem OK löschen. Vorher muss ich sichergehen, dass ich die Originale woanders habe.
- [ ] `public/img/icons` und `public/img/preview.jpg` behalten.
- [ ] Die Git-Historie nicht umschreiben. Das Repo selbst wird dadurch nicht kleiner, die veröffentlichte Seite schon.
