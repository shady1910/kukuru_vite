# kukuru

kukuru ist eine House-Eventreihe aus Moers. Die Website zeigt kommende Veranstaltungen und
Rückblicke auf vergangene Events. Die Hauptnavigation und die Links zu den Veranstaltungsquellen
funktionieren auch ohne JavaScript.

Der Stack besteht aus HTML5, CSS, Tailwind CSS 4, Vanilla JavaScript mit ES-Modulen, Vite und npm.
Alle npm-Pakete sind Entwicklungsabhängigkeiten. Für die Veröffentlichung genügt ein statischer
Webserver.

## Voraussetzungen und Installation

- Node.js 22 LTS ab **22.16.0**. Die Datei `.nvmrc` wählt die 22er-Linie. Verwende einen
  aktuellen Patchstand dieser Linie. Das Feld `engines` erlaubt zusätzlich Node.js 24 und 26 LTS.
- npm als Paketmanager. Das Projekt wurde mit Node.js 22.16.0 und npm 11.6.2 geprüft.
- Die Chromium-Headless-Umgebung von Playwright für die Browserprüfungen.

Öffne den Projektordner im Terminal. Wenn du nvm und Node.js 22 bereits installiert hast, wähle die
Version mit `nvm use`.

```bash
npm ci
npx playwright install chromium --only-shell
npm run dev
```

Playwright lädt Chromium in seinen Benutzer-Cache. Auf Linux können zusätzliche
[Systembibliotheken für Chromium](https://playwright.dev/docs/browsers#install-system-dependencies)
erforderlich sein. Installiere die Browser-Binaries nach Playwright-Updates erneut. Vite zeigt die
lokale URL beim Start an und aktualisiert die Seite bei Änderungen. Verwende `npm ci` für
reproduzierbare Installationen und versioniere `package-lock.json` zusammen mit `package.json`.

## Projektstruktur

```text
kukuru_vite/
├── .vscode/                     Editor-Einstellungen und Erweiterungen
├── public/                      Statische Dateien, die Vite unverändert kopiert
│   ├── icon.png
│   └── robots.txt
├── src/
│   ├── assets/
│   │   ├── fonts/               Lokale Schriften
│   │   └── images/
│   │       ├── originals/       Quellen für die Bildoptimierung
│   │       └── optimized/       WebP-Dateien zur Verwendung auf der Seite
│   ├── css/main.css             Tailwind-Einstieg, Design-Tokens und eigene Stile
│   └── js/
│       ├── main.js              Moduleinstieg der Website
│       └── modules/             Flamingo-Animation und Rückblickdialog
├── scripts/                     Bildoptimierung und Bereinigung
├── tests/accessibility.spec.js  Automatisierte Browserprüfungen
├── index.html                    Einstieg und vollständiger Seiteninhalt
├── package.json
├── package-lock.json
└── dist/                         Generierte Produktionsdateien
```

Die Dateien im Projektwurzelverzeichnis konfigurieren EditorConfig, Prettier, HTMLHint, ESLint,
Stylelint, Playwright und Vite. Git ignoriert generierte Dateien, Umgebungsdateien und lokale Caches.
Die Originale, WebP-Dateien und VS-Code-Konfigurationen können versioniert werden.

## npm-Befehle

| Befehl                    | Funktion                                                          |
| ------------------------- | ----------------------------------------------------------------- |
| `npm run dev`             | Vite-Entwicklungsserver mit Hot Module Replacement starten        |
| `npm run build`           | Produktionsdateien in `dist/` erzeugen                            |
| `npm run preview`         | Vorhandenen Produktions-Build lokal öffnen                        |
| `npm run format`          | HTML, CSS, JavaScript, JSON und Markdown mit Prettier formatieren |
| `npm run format:check`    | Formatierung überprüfen                                           |
| `npm run lint`            | ESLint, Stylelint und HTMLHint ausführen                          |
| `npm run lint:js`         | JavaScript einschließlich Scripts, Tests und Konfiguration prüfen |
| `npm run lint:css`        | CSS unter `src/` mit Stylelint prüfen                             |
| `npm run lint:html`       | `index.html` mit HTMLHint prüfen                                  |
| `npm run lint:fix`        | ESLint- und Stylelint-Korrekturen anwenden und HTML prüfen        |
| `npm run test:a11y`       | Playwright-Prüfungen in Chromium starten                          |
| `npm run images:optimize` | WebP-Dateien aus Originalbildern erzeugen oder aktualisieren      |
| `npm run check`           | Formatierung, Linting und Barrierefreiheit prüfen                 |
| `npm run clean`           | `dist/`, `playwright-report/` und `test-results/` entfernen       |

## Entwicklungsworkflow

1. Starte `npm run dev` und bearbeite Inhalte in `index.html`.
2. Passe Design-Tokens in `src/css/main.css` an. Lege zusätzliche JavaScript-Module unter
   `src/js/modules/` ab und importiere sie bei Bedarf aus `src/js/main.js`.
3. Lege neue Rasterbilder unter `src/assets/images/originals/` ab, führe
   `npm run images:optimize` aus und verlinke die erzeugten WebP-Dateien.
4. Führe `npm run format` und `npm run check` aus.
5. Erzeuge `dist/` mit `npm run build` und kontrolliere die Ausgabe mit `npm run preview`.

Die Hauptnavigation verwendet native Ankerlinks. Der Flamingo im Hero bewegt sich bei erlaubter
Animation in einer Sieben-Sekunden-Schleife. Rückblickkarten öffnen einen nativen Dialog und
verweisen ohne JavaScript auf die jeweiligen Quellen.

### Formatierung, Linting und VS Code

Öffne `kukuru_vite/` als Workspace und installiere die empfohlenen Erweiterungen aus
`.vscode/extensions.json`. Prettier übernimmt das Formatieren beim Speichern. EditorConfig
vereinheitlicht Einrückung, UTF-8 und LF-Zeilenenden. ESLint, Stylelint und HTMLHint zeigen
Diagnosen an. Tailwind CSS IntelliSense verwendet `src/css/main.css`.

ESLint verwendet die Flat Config und unterscheidet Browser-Code und Node.js-Werkzeuge. Stylelint
erweitert `stylelint-config-standard` und erlaubt gezielt die Tailwind-Direktiven und
Text-Token-Suffixe. Die Kombination Stylelint 17 und Standard-Konfiguration 40 unterstützt die
hier geprüfte Node.js-Version. Stylelint 18 verlangt in der 22er-Linie mindestens Node.js 22.22.2.

Die HTMLHint-Version wird mit einem eng auf HTMLHint begrenzten npm-Override auf gepatchte
Versionen von `glob` und `minimatch` aufgelöst. Prüfe nach Aktualisierungen von HTMLHint, ob
dieser Override noch erforderlich ist, und führe `npm audit` erneut aus.

### Tailwind CSS und eigene CSS-Regeln

Die offizielle Vite-Integration verarbeitet Tailwind beim Entwickeln und Bauen. Die CSS-first-
Konfiguration liegt in `src/css/main.css`. `@source` legt die durchsuchten Quellen fest. Ergänze
weitere Quellpfade dort, wenn dein Projekt zusätzliche HTML- oder JavaScript-Dateien außerhalb
der bestehenden Pfade erhält.

Die kukuru-Design-Tokens und Komponentenregeln liegen in `src/css/main.css`. Das Blatt bindet
Archivo und Space Grotesk aus `src/assets/fonts/` ein. Prettier sortiert Klassen anhand desselben
Stylesheets, das Vite verarbeitet.

## Bildoptimierung

Sharp liest JPEG, JPG, PNG und WebP rekursiv aus `src/assets/images/originals/`.
Groß- und Kleinschreibung der Dateiendungen sind unerheblich. SVG und sonstige nicht
unterstützte Dateitypen werden ignoriert. Animiertes WebP und APNG werden übersprungen.
Die Originale bleiben erhalten. Die Optimierung wird bewusst über
`npm run images:optimize` gestartet.

Die zentralen Einstellungen in `scripts/optimize-images.js` sind **1920 Pixel maximale Breite**
und **WebP-Qualität 80**. Sharp wendet zuerst die EXIF-Ausrichtung an, behält das Seitenverhältnis
und die Transparenz bei, verkleinert bei Bedarf und entfernt unnötige Metadaten. Kleine Bilder
behalten ihre Abmessungen.

`originals/gallery/foto.jpg` erscheint als `optimized/gallery/foto.webp`. Teilen sich mehrere
Dateien einen Basisnamen, erhält eine davon den einfachen Namen. Die übrigen bekommen einen
Endungszusatz wie `foto.png.webp` und falls nötig eine Nummer. Die Zuordnung ist für denselben
Quellbestand deterministisch. Prüfe bei neuen Kollisionen oder umbenannten Quellen die
Bildreferenzen. Vorhandene WebP-Dateien zu entfernten Quellen werden für bestehende Referenzen
beibehalten und können gezielt von Hand entfernt werden.

Ein ignorierter Cache vergleicht den Inhalt der Quelle, die Optimierungseinstellungen, die
Sharp-Versionen und die erzeugte Datei. Verglichen werden im Ergebnisbericht ausschließlich
Quellen mit erzeugter oder bestätigter aktueller Ausgabe. Bei sehr kleinen oder bereits stark
komprimierten Quellen kann die Ersparnis negativ sein.

Binde verwendete Bilder direkt aus `src/assets/images/optimized/` ein. Vite nimmt referenzierte
Dateien in den Build auf. Das Hero-Artwork wird aus dem vorhandenen WebP geladen:

```html
<img
  src="/src/assets/images/optimized/kukuru-flamingo.webp"
  alt=""
  width="1536"
  height="1024"
  fetchpriority="high"
/>
```

- Gib `width` und `height` entsprechend den Abmessungen der WebP-Datei an. CSS skaliert das Bild
  passend zum Layout. Prüfe den Alternativtext im Seitenkontext. Rein dekorative Bilder
  erhalten ein leeres `alt=""`.
- Setze `loading="lazy"` bei Bildern weiter unten auf der Seite ein. Das sichtbare Hero-Bild
  wird sofort geladen.
- Verwende `srcset` nur für wirklich vorhandene Varianten. Das Script erzeugt genau eine
  Ausgabe pro Eingabedatei. Für mehrere Breiten bereite entsprechend benannte und passende
  Eingabedateien vor, optimiere sie und verwende die tatsächlichen Ausgabebreiten als
  `w`-Deskriptoren. `sizes` beschreibt die gerenderte Breite je Viewport, damit der Browser
  eine passende Datei wählen kann.
- Verwende `picture`, wenn verschiedene Viewports unterschiedliche Bildausschnitte brauchen.
  Gib die tatsächlich vorhandenen Dateien in `source` an und behalte ein `img` als Fallback.

## Barrierefreiheit prüfen

`npm run test:a11y` startet vorübergehend einen lokalen Entwicklungsserver auf
`127.0.0.1:4174`. Playwright beendet den Testserver nach dem Lauf. Chromium prüft Desktop und
einen mobilen Viewport. axe scannt die unterstützten A- und AA-Regeln aus WCAG 2.0, 2.1 und 2.2
einschließlich der Zielgröße. Die Suite prüft zusätzlich den Skip-Link, die Tastaturbedienung
der mobilen Navigation, den Rückblickdialog, die Flamingo-Animation und die Ankerlinks ohne
JavaScript. Bei Funden zeigt der Test die Regel und
betroffene HTML-Elemente. Der Bericht liegt in `playwright-report/`.

Automatisierte Tests ersetzen keine vollständige manuelle Barrierefreiheitsprüfung und
garantieren keine WCAG-2.2-AA-Konformität. Prüfe die angepasste Website manuell mit Tastatur,
Screenreader, vergrößertem Text und Zoom sowie mit reduzierter Bewegung. Kontrolliere dabei
insbesondere Fokusreihenfolge, Kontraste, Alternativtexte und die Bedienbarkeit bei schmaler
Darstellung.

## Build und Deployment

```bash
npm run build
npm run preview
```

Vite bündelt und minifiziert CSS und JavaScript. Das Stylesheet liegt unter `dist/assets/styles.css`.
JavaScript liegt unter `dist/assets/script.js`. Vite versieht verarbeitete Bilder und Schriften mit Dateihashes. Dateien aus `public/`
werden mit ihren festen Namen kopiert. Lade den **Inhalt von
`dist/`** per Hosting-Dateimanager, SFTP oder deinem Deployment-Workflow auf den Webserver.
Der Zielordner muss `index.html` als Indexdatei ausliefern. Hosts können die Dateitypen aus den
Endungen ableiten. Die Site benötigt weder Node.js auf dem Server noch Routing-Rewrites.

Die Vite-Konfiguration verwendet `base: './'`. Dadurch verwendet die erzeugte HTML-Datei
relative Asset-URLs. Derselbe Build funktioniert in der Domainwurzel und in einem
Unterverzeichnis wie `/projekt/`. Öffne Unterverzeichnisse mit abschließendem Slash oder mit
`/projekt/index.html`. Konfiguriere andernfalls eine Weiterleitung, damit der Browser relative
Pfade auf der richtigen Ebene auflöst. Teste über HTTP mit `npm run preview` oder auf dem Webserver. Die Vite-Konfiguration erzeugt
zusätzlich einen Build, der sich lokal über `file://` öffnen lässt.

Für eine dauerhaft bekannte Deployment-URL kannst du mit
`npm run build -- --base=/projekt/` einen festen Basispfad setzen. Dieser Build ist an den Pfad
gebunden. Vite passt statisch erkannte URLs in HTML, CSS und Modul-Imports an. Für dynamisch
zusammengesetzte Asset-URLs nutze `import.meta.env.BASE_URL`. Öffentliche Canonical- und Open-Graph-
URLs sowie Sitemap-Pfade setzt du nach dem tatsächlichen Hosting-Standort. Siehe
[Vite zur relativen Base](https://vite.dev/guide/build#relative-base).
