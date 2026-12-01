# kukuru – Design Guidelines

## 1. Design Identity

kukuru ist eine House-Eventreihe aus Moers mit Fokus auf elektronische Musik, Open-Air-Veranstaltungen und Gemeinschaft.

Die Website vermittelt die Atmosphäre moderner Club- und Festivalkultur.

### Gestalterische Ausrichtung

- Festival Editorial Design
- Neo-Brutalismus
- Zeitgenössisches Clubdesign
- Expressive, überdimensionierte Typografie
- Kräftige Farbkontraste
- Kantige, geometrische Gestaltung
- Bewusste Asymmetrie
- Großzügige Freiflächen
- Authentische Eventfotografie

Die Website darf expressiv, mutig und unkonventionell wirken. Sie soll nicht wie eine klassische Unternehmenswebsite oder ein generisches SaaS-Template aussehen.

## 2. Brand Identity

- Markenname: kukuru
- Schreibweise: ausschließlich kleingeschrieben
- Wortmarke: kukuru.
- Region: Moers / Niederrhein
- Musikalischer Schwerpunkt: House
- Wiederkehrendes Motiv: Flamingo

Der farblich abgesetzte Punkt ist ein charakteristischer Bestandteil der Wortmarke und der Überschriftengestaltung.

### Logo

Bestehende Logo-Datei:

`src/assets/images/optimized/kukuru-open-air-logo.png`

- Seitenverhältnis beibehalten.
- Logo nicht verzerren.
- Keine zusätzlichen Effekte hinzufügen.
- Auf dunklen Hintergründen die bestehende weiße Darstellung verwenden.
- Die Wortmarke nicht durch alternative Schriftarten nachbilden.

## 3. Color Palette

### Hauptfarben

| Bezeichnung      | CSS-Variable    | HEX       |
| ---------------- | --------------- | --------- |
| Primary / Pink   | `--pink`        | `#FF5DC0` |
| Secondary / Cyan | `--cyan`        | `#69F5E6` |
| Dark / Ink       | `--ink`         | `#150E18` |
| Light / Paper    | `--paper`       | `#FFF1E7` |
| Muted            | `--light-muted` | `#C9B8C8` |
| Dark Accent      | `--dark-accent` | `#B61075` |

### Ergänzende Hintergrundfarben

| Bereich                 | HEX       |
| ----------------------- | --------- |
| Hero Background         | `#150A1B` |
| Archive Background      | `#1E1123` |
| Media Placeholder       | `#38303E` |
| Dialog Image Background | `#211725` |

### Verwendung

**Pink**

Primäre Markenfarbe für:

- Primäre Call-to-Actions
- Hervorgehobene Satzzeichen
- Dekorative Elemente
- Harte, versetzte Schatten
- Aktive und interaktive Elemente

**Cyan**

Sekundäre Markenfarbe für:

- Sekundäre Call-to-Actions
- Eyebrows und Labels
- Statusanzeigen
- Fokusindikatoren
- Hover-Zustände
- Musikalische Gestaltungselemente

**Ink**

Dunkle Grundfarbe für:

- Seitenhintergründe
- Event-Boards
- Dialoge
- Text auf hellen oder farbigen Flächen

**Paper**

Warme, helle Kontrastfarbe für:

- Text auf dunklen Hintergründen
- Helle Inhaltssektionen
- Sekundäre Bedienelemente

**Muted**

Für untergeordnete Informationen auf dunklen Hintergründen:

- Datumsangaben
- Veranstaltungsorte
- Bildunterschriften
- Ergänzende Beschreibungen

**Dark Accent**

Dunkler Magenta-Farbton für Akzente auf hellen Hintergründen.

### Farbregeln

- Bestehende CSS-Variablen konsequent wiederverwenden.
- Keine neuen globalen Markenfarben ohne ausdrückliche Freigabe.
- Keine generischen Tailwind-Standardfarben als Ersatz verwenden.
- Pink und Cyan gezielt einsetzen.
- Auf ausreichenden Farbkontrast achten.
- Reines Weiß nicht als Ersatz für Paper verwenden.
- Bestehende Posterfarben gelten als komponentenspezifische Ausnahmen.

## 4. Typography

### Schriftfamilien

| Verwendung            | Schriftart    |
| --------------------- | ------------- |
| Display und Headlines | Archivo       |
| Fließtext und UI      | Space Grotesk |

### Font Assets

- `src/assets/fonts/archivo.woff2`
- `src/assets/fonts/space-grotesk.woff2`

Beide Schriftarten werden lokal eingebunden.

### CSS-Variablen

- `--display`: Archivo, Arial Black, sans-serif
- `--body`: Space Grotesk, Arial, sans-serif

### Font Weights

| Verwendung        | Gewicht |
| ----------------- | ------- |
| Fließtext         | 400     |
| Navigation        | 600     |
| Hero Subheadline  | 600     |
| Buttons           | 700     |
| Eyebrows          | 700     |
| Event Headlines   | 700     |
| Display Headlines | 900     |
| Wortmarke         | 900     |

### Typografische Hierarchie

| Element          | Schriftgröße                      |
| ---------------- | --------------------------------- |
| Hero H1          | `clamp(5.4rem, 14.65vw, 15rem)`   |
| Hero Subheadline | `clamp(1.85rem, 4.25vw, 4.35rem)` |
| Section H2       | `clamp(3.15rem, 7.75vw, 8.2rem)`  |
| Event H3         | `clamp(1.95rem, 3.55vw, 3.65rem)` |
| Archive H3       | `clamp(1.16rem, 2.05vw, 1.7rem)`  |
| Body             | `1rem`                            |
| Eyebrow          | `0.875rem`                        |
| Buttons          | `0.97rem`                         |
| Footer Links     | `0.9rem`                          |

### Display Typography

Hero H1:

- Font Weight: 900
- Font Stretch: 115 %
- Line Height: 0.84
- Letter Spacing: -0.102em

Section H2:

- Font Weight: 900
- Font Stretch: 111 %
- Line Height: 0.89
- Letter Spacing: -0.09em

Body:

- Line Height: 1.55

Eyebrows:

- Uppercase
- Font Weight: 700
- Letter Spacing: 0.13em
- Line Height: 1.3

### Typografische Regeln

- Große Headlines sind ein zentraler Bestandteil der Markenidentität.
- Headlines dürfen bewusst kompakt und plakativ gesetzt werden.
- Farbige Satzzeichen gezielt als Gestaltungsmittel verwenden.
- Schriftgrößen bevorzugt fluid mit `clamp()` definieren.
- Keine zusätzlichen Schriftfamilien einführen.
- Keine unnötigen Textschatten verwenden.
- Fließtexte kompakt und gut lesbar halten.

## 5. Layout & Spacing

### Container

Bestehende Container-Klasse: `.shell`

| Eigenschaft          | Wert                             |
| -------------------- | -------------------------------- |
| Maximale Breite      | `105rem`                         |
| Horizontaler Abstand | `clamp(1.2rem, 5.35vw, 6rem)`    |
| Section Padding      | `clamp(3.75rem, 8.7vw, 8.25rem)` |
| Action Gap           | `0.7rem`                         |

Der horizontale Seitenabstand wird über `--gutter` gesteuert.

### Layout-Prinzipien

- Großzügige vertikale Abstände zwischen Hauptsektionen.
- Bewusst asymmetrische Grid-Layouts.
- Großflächige Typografie mit ausreichendem Freiraum.
- Inhalte nicht unnötig in zusätzliche Cards verschachteln.
- Visuelle Hierarchie durch Größe, Farbe und Position erzeugen.
- Responsive Layouts mit CSS Grid und Flexbox umsetzen.

### Section Rhythm

Die bestehende Website folgt einem kontrastreichen Aufbau:

1. Dunkler Hero-Bereich
2. Heller Event-Bereich
3. Dunkler Impressionen-Bereich
4. Dunkler Footer

Neue Sektionen müssen sich in diesen visuellen Rhythmus einfügen.

## 6. Responsive Design

### Bestehende Breakpoints

| Breakpoint | Verhalten               |
| ---------- | ----------------------- |
| Bis 900px  | Tablet-Anpassungen      |
| Bis 620px  | Mobile Layout           |
| Bis 370px  | Kompaktes Mobile Layout |

Bestehende projektspezifische Breakpoints haben Vorrang vor generischen Tailwind-Breakpoints.

Der Hero füllt mindestens die sichtbare Viewport-Höhe und wächst bei Bedarf mit seinem Inhalt.

### Desktop

- Hero-Text und Artwork bilden eine gemeinsame Komposition.
- Artwork rechts ausrichten.
- Event-Bereich zweispaltig gestalten.
- Archiv mit drei asymmetrischen Spalten darstellen.
- Großzügige horizontale Abstände beibehalten.

### Tablet

- Archiv auf zwei Spalten reduzieren.
- Hervorgehobenen Archivbeitrag über beide Spalten darstellen.

### Mobile

- Das Hero-Artwork auch auf Mobilgeräten über die volle Hero-Höhe hinter dem Text zeigen.
- Hero H1: `clamp(4.5rem, 17vw, 6.6rem)`.
- Hero Subheadline: `clamp(1.76rem, 7vw, 2.6rem)`.
- Event-Bereich einspaltig darstellen.
- Archiv grundsätzlich zweispaltig beibehalten.
- Navigation kompakt halten.
- Instagram-Link visuell auf das Symbol reduzieren.
- Horizontales Scrollen vermeiden.

## 7. Components

### Buttons

Bestehende Komponenten:

- `.button`
- `.button-pink`
- `.button-cyan`
- `.button-ghost`

| Eigenschaft   | Wert              |
| ------------- | ----------------- |
| Mindesthöhe   | `3.2rem`          |
| Padding       | `0.62rem 1.15rem` |
| Font Weight   | 700               |
| Border Width  | 1px               |
| Border Radius | 0                 |
| Transition    | 200ms             |

**Primary Button**

- Hintergrund: Pink
- Text: Ink
- Hover: Cyan

**Secondary Button**

- Hintergrund: Cyan
- Text: Ink
- Hover: Pink

**Ghost Button**

- Transparenter Hintergrund
- Helle, semitransparente Kontur
- Text: Paper
- Hover: Paper als Hintergrund, Ink als Text

**Interaction**

- Hover: vertikale Verschiebung um -3px
- Active: Rückkehr zur Ausgangsposition
- Fokus: sichtbarer Fokusindikator

Keine abgerundeten Standardbuttons oder Pill-Buttons einführen.

### Event Board

Bestehende Komponente: `.event-board`

- Hintergrund: Ink
- Text: Paper
- Kantige Geometrie
- Pinkfarbener, harter Schlagschatten
- Schattenversatz: `0.48rem 0.48rem`
- Padding: `clamp(1.35rem, 3.2vw, 3rem)`
- Cyanfarbener Statusindikator
- Pinkfarbenes dekoratives Symbol
- Kompakte Beschreibung mit maximal 36ch

Neue Veranstaltungsinformationen sollen auf dieser Komponente aufbauen.

### Archive / Memory Cards

Bestehende Komponenten:

- `.memory`
- `.memory-feature`
- `.memory-art`
- `.memory-caption`
- `.memory-plus`
- `.memory-poster`

Desktop-Grid:

`1.64fr 1fr 1fr`

Gestaltung:

- Rechteckige Bildflächen
- Keine abgerundeten Bildecken
- Hervorgehobener Hauptbeitrag
- Titel, Veranstaltungsort und Datum unterhalb des Motivs
- Dezente Trennlinie unterhalb der Beschriftung
- Quadratischer Plus-Indikator
- Fotografien oder typografische Poster als Vorschaumotiv

Hover:

- Bildskalierung auf 1.045
- Plus-Indikator wechselt zu Cyan
- Leichte Rotation des Plus-Indikators um -8 Grad

### Event Posters

Typografische Poster können verwendet werden, wenn keine geeignete Eventfotografie vorhanden ist.

Gestaltung:

- Pink- oder Cyan-basierte Farbflächen
- Gezielte Farbverläufe
- Feine diagonale Linienstrukturen
- Überdimensionierte Typografie
- Großformatige, transparente Sternsymbole
- Kantige Flächen
- Keine generischen Stockgrafiken

### Navigation

- Transparenter Header über dem Hero
- Logo links
- Hauptnavigation mittig
- Instagram-Link rechts
- Kurze Navigationsbezeichnungen
- Pinkfarbener Hover-Zustand
- Keine zusätzliche Navigationsleiste ohne funktionalen Bedarf

### Footer

- Dunkler Hintergrund
- Dezente obere Trennlinie
- Wortmarke mit pinkfarbenem Punkt
- Instagram-Verlinkung
- Link zurück zum Seitenanfang
- Reduzierter, kompakter Aufbau

### Dialogs

Bestehende Komponente: `.memory-dialog`

- Native HTML-Dialog-Komponente verwenden.
- Maximale Breite: 45rem.
- Dunkler Hintergrund.
- Helle Typografie.
- Kantige Geometrie.
- Abgedunkelter Hintergrund mit 8px Backdrop Blur.
- Quadratischer Schließen-Button.
- Bilder ohne unnötigen Beschnitt darstellen.
- Bildnachweise sichtbar integrieren, sofern erforderlich.
- Tastaturbedienung und Fokusverwaltung sicherstellen.

## 8. Icons & Decorative Elements

Wiederkehrende Gestaltungselemente:

- Sternsymbole: ✦ und ✳
- Equalizer- und Soundbar-Motive
- Farblich abgesetzte Satzzeichen
- Quadratische Plus-Symbole
- Instagram-Symbol
- Horizontale Linien
- Harte, versetzte Farbschatten

Regeln:

- Dekorative Elemente sparsam und gezielt einsetzen.
- Bestehende Symbolsprache wiederverwenden.
- Keine zusätzlichen Icon-Bibliotheken ohne konkreten Bedarf installieren.
- Dekorative Elemente vor assistiven Technologien verbergen.
- Funktionale Icons mit zugänglichen Beschriftungen versehen.

## 9. Images & Art Direction

### Hero Artwork

Bestehendes Asset:

`src/assets/images/optimized/kukuru-flamingo.webp`

- Seitenverhältnis: 3:2
- Originalgröße: 1536 × 1024px
- Pinker Flamingo im Stil einer 3D-Animationsfigur mit facettierten, geschichteten Federn und einem großen, glänzenden Auge
- Dunkle, kontrastreiche Festivalästhetik
- Den Bildbereich formatfüllend beschneiden. Den Ausschnitt auf Kopf und Flügel des Flamingos ausrichten.
- Lesbarkeit der darüberliegenden Typografie sicherstellen
- Bestehende Masken und Farbverläufe berücksichtigen

### Event Photography

Bevorzugte Motive:

- Authentische Menschenmengen
- DJs und Bühnen
- Open-Air-Veranstaltungen
- Atmosphärische Lichtinstallationen
- Pink- und Cyan-Lichtstimmungen
- Tanzende Menschen
- Gemeinschaft und Festivalatmosphäre

Vermeiden:

- Generische Business-Stockfotografie
- Austauschbare Party-Stockbilder
- Unnatürliche oder übermäßige Bildbearbeitung
- Bildmaterial ohne Bezug zu kukuru

### Technical Image Rules

- WebP als Standardformat für Rasterbilder verwenden.
- SVG für geeignete Vektorgrafiken verwenden.
- Bestehende PNG-Logos bei Bedarf beibehalten.
- Bilder vor Integration optimieren.
- Bilddimensionen in HTML angeben.
- Hero-Bilder nicht verzögert laden.
- Nicht unmittelbar sichtbare Bilder per Lazy Loading laden.
- Aussagekräftige Alt-Texte für informative Bilder vergeben.
- Dekorative Bilder mit leerem Alt-Attribut versehen.
- Nutzungsrechte und Bildnachweise berücksichtigen.

## 10. Motion & Animation

Animationen sollen die Festivalatmosphäre unterstützen, ohne von den Inhalten abzulenken.

### Existing Motion

- Dezente Flamingo-Animation im Hero
- Animationsdauer: 7 Sekunden
- Timing: Ease-in-out
- Wiederholende, subtile Bewegungen
- Endlosschleife, wenn das System keine reduzierte Bewegung anfordert
- Button-Hover mit vertikaler Bewegung
- Bildvergrößerung im Archiv
- Rotation der Plus-Indikatoren

### Motion Rules

- Standard-Transition für UI-Elemente: 200ms.
- Bild-Hover: 420ms.
- Bevorzugt `transform` und `opacity` animieren.
- Keine störenden Scroll-Animationen hinzufügen.
- Der Spotify-Player startet automatisch, wenn der Browser Autoplay erlaubt.
- `prefers-reduced-motion` berücksichtigen.
- Kontinuierliche Animationen müssen pausierbar sein. Für die Flamingo-Animation gilt als Ausnahme die Systemeinstellung für reduzierte Bewegung.
- Inhalte müssen auch ohne Animation vollständig zugänglich bleiben.

## 11. Accessibility

Zielstandard: WCAG 2.2 AA.

- Semantische HTML-Struktur verwenden.
- Logische Überschriftenhierarchie beibehalten.
- Skip-Link zum Hauptinhalt erhalten.
- Tastaturbedienbarkeit sicherstellen.
- Sichtbare Fokuszustände erhalten.
- Cyanfarbener Fokusrahmen auf dunklem Hintergrund.
- Ink-farbener Fokusrahmen auf hellem Hintergrund.
- Fokusrahmen: 3px mit 5px Abstand.
- Ausreichende Farbkontraste gewährleisten.
- Interaktive Elemente eindeutig beschriften.
- Informationen nicht ausschließlich über Farben vermitteln.
- Dialoge korrekt beschriften.
- Reduzierte Bewegung respektieren.
- Neue Bedienelemente ausreichend groß gestalten.

Die Einhaltung des Zielstandards muss bei Änderungen geprüft werden. Sie darf nicht allein aufgrund dieser Dokumentation vorausgesetzt werden.

## 12. Content & Tone of Voice

Die Kommunikation erfolgt grundsätzlich auf Deutsch.

### Sprachstil

- Direkt
- Locker
- Kurz
- Selbstbewusst
- Authentisch
- Musik- und kulturbezogen

### Textgestaltung

- Kurze Headlines bevorzugen.
- Satzfragmente gezielt einsetzen.
- Keine unnötigen Einleitungstexte.
- Besucher direkt ansprechen.
- Keine übertriebene Marketingsprache.
- Keine generischen Werbefloskeln.
- Veranstaltungsinformationen klar strukturieren.
- Daten, Veranstaltungsorte und Ticketinformationen korrekt wiedergeben.

### Brand Writing

- kukuru grundsätzlich kleingeschrieben.
- Englische Begriffe verwenden, wenn sie zur Club- und Eventkultur passen.
- Satzzeichen als Teil der visuellen Gestaltung betrachten.
- Neue Veranstaltungstermine niemals erfinden.

## 13. Technical Implementation

### Technology Stack

- HTML5
- Vanilla JavaScript
- Tailwind CSS 4
- Vite
- npm
- Prettier
- ESLint
- Stylelint
- HTMLHint

### Relevant Files

| Datei                    | Aufgabe                       |
| ------------------------ | ----------------------------- |
| `index.html`             | Seitenstruktur und Inhalte    |
| `src/css/main.css`       | Zentrales Quell-Stylesheet    |
| `dist/assets/styles.css` | Generiertes Stylesheet        |
| `src/js/`                | Interaktionen und Dialoglogik |
| `src/assets/`            | Bilder und Schriftarten       |
| `DESIGN.md`              | Gestalterische Vorgaben       |
| `AGENTS.md`              | Arbeitsanweisungen für Codex  |

### CSS Architecture

- `src/css/main.css` ist die technische Single Source of Truth.
- `dist/assets/styles.css` wird durch den Build generiert.
- `dist/assets/styles.css` niemals manuell bearbeiten.
- Bestehende CSS-Variablen in `:root` wiederverwenden.
- Bestehende semantische Komponentenklassen erhalten.
- Tailwind-Utilities einsetzen, wenn sie sinnvoll sind.
- Komplexe, projektspezifische Styles im Quell-Stylesheet belassen.
- Bestehendes CSS nicht ohne konkreten Grund vollständig in Tailwind-Utilities umwandeln.
- Keine zusätzlichen CSS- oder JavaScript-Frameworks einführen.

### Validation

Nach relevanten Änderungen:

1. `npm run lint`
2. `npm run build`
3. Responsive Darstellung kontrollieren.
4. Interaktionen kontrollieren.
5. Zugänglichkeit prüfen.
6. Generiertes Stylesheet mit dem Quell-Stylesheet synchron halten.

## 14. Design Restrictions

Folgende Gestaltungsmittel sollen nicht ohne ausdrückliche Freigabe eingeführt werden:

- Neue globale Markenfarben
- Neue Schriftfamilien
- Abgerundete Standard-Cards
- Pill-Buttons
- Glassmorphism
- Generische SaaS-Layouts
- Unnötige weiche Schlagschatten
- Beliebige Farbverläufe
- Übermäßige Animationen
- Generische UI-Kits
- Austauschbare Stockfotografie
- Zusätzliche CSS-Frameworks
- Unbegründete Änderungen am bestehenden Hero

Bestehende komponentenspezifische Farbverläufe, Masken und Backdrop-Effekte bleiben hiervon unberührt.

## 15. Instructions for Codex

Vor jeder gestalterischen Änderung:

1. Diese Datei vollständig lesen.
2. Bestehende Komponenten in `index.html` und `src/css/main.css` prüfen.
3. Vorhandene Design-Tokens wiederverwenden.
4. Die bestehende visuelle Identität erhalten.
5. Änderungen möglichst lokal und gezielt umsetzen.
6. Keine nicht angeforderten Redesigns durchführen.
7. Desktop-, Tablet- und Mobile-Darstellung berücksichtigen.
8. Accessibility-Anforderungen prüfen.
9. Linting und Build ausführen.
10. Diese Dokumentation bei ausdrücklich genehmigten Designänderungen aktualisieren.

Bei Widersprüchen zwischen dieser Dokumentation und der bestehenden Implementierung zunächst die Abweichung benennen. Keine eigenständige globale Designänderung durchführen.

Neue Komponenten müssen so gestaltet sein, dass sie wie ein natürlicher Bestandteil der bestehenden kukuru-Website wirken.

## 16. References

Live Website:

https://shady1910.github.io/kukuru/

Repository:

https://github.com/shady1910/kukuru

Design Source:

`src/css/main.css`

HTML Reference:

`index.html`

Dokumentationsstand: 27.11.2026
