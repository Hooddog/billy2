# Billy the Hood Dog ($BILLY)

Statische Website für den Meme Coin **$BILLY** — inklusive einem clientseitigen PFP-Mask-Generator (reine Canvas-API, kein Server, kein Build-Schritt nötig).

## Struktur

```
billy-hood-dog/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js              # Nav-Toggle + Scroll-Reveal-Animationen
│   ├── mask-generator.js    # PFP-Mask-Generator (Canvas)
│   └── gimmicks.js          # Pfoten-Cursor-Trail, redigierte Textstellen, Loot-Stamp
└── assets/
    ├── logo.png              # Markenlogo (transparent)
    ├── masks/
    │   ├── mask-1.png         # Maske "Toxic Green"
    │   └── mask-2.png         # Maske "Dust Tan"
    └── video/
        ├── billy-hero.mp4         # kleines Auto-Play-Video oben im Hero ("Live Feed")
        └── billy-hero-poster.jpg  # Vorschaubild, bis das Video geladen ist
```

## Deployment auf GitHub Pages (kein Python, kein Build-Schritt)

Das ganze Projekt ist reines HTML/CSS/JS — nichts davon braucht Python, Node oder einen Build-Schritt. Python wurde nur einmalig **von mir** benutzt, um die Masken-Bilder freizustellen (transparenter Hintergrund) — das Ergebnis sind fertige `.png`-Dateien in `assets/`, im Repo selbst liegt keine `.py`-Datei.

1. Neues Repo auf GitHub erstellen und alle Dateien aus diesem Ordner pushen (Struktur wie oben beibehalten).
2. Im Repo: **Settings → Pages → Build and deployment → Source: „Deploy from a branch"**.
3. Branch `main` und Ordner `/ (root)` auswählen, speichern.
4. Nach ein bis zwei Minuten ist die Seite live unter `https://<dein-username>.github.io/<repo-name>/`.

Alternativ funktioniert genauso: Repo bei [Vercel](https://vercel.com) oder [Netlify](https://netlify.com) importieren — auch dort ohne Build-Command, einfach als statische Seite deployen.

## Seiteninhalt

- **Hero** — Wanted-Poster/Mugshot-Optik mit Case-File-Nummer, Chain-Badge und einem kleinen, automatisch abspielenden "Live Feed"-Video neben dem Mugshot
- **About** — vollständige Lore ("Who Let The Dogs Out?")
- **Tokenomics** — Evidence-Karten (Tax, Supply, LP Lock, Contract, Chain, Launchpad) + Buyback-&-Burn-Erklärung
- **Meme Gallery** — Platzhalter-Corkboard für zukünftige Memes
- **Mask Generator** — der PFP-Generator (Details unten)
- **How to Buy** — 4-Schritte-Anleitung + Links zu DexScreener/Uniswap
- **Footer** — Social-Links + rechtlicher Disclaimer

Alle Platzhalter (Launchpad-Link, Contract Address, Total Supply, Telegram-Link, Twitter-Handle, Meme-Bilder) sind mit `TBA` / `#` markiert und sollten vor dem Live-Gang ersetzt werden.

## PFP Mask Generator — Funktionen

- **Foto-Upload**, komplett lokal — es wird nichts an einen Server geschickt
- **2 Masken** zur Auswahl (`mask-1.png`, `mask-2.png`), beide mit transparentem Hintergrund
- **Verschieben**: Maske direkt auf dem Canvas anfassen und ziehen
- **Skalieren**: grünen Eckpunkt ziehen *oder* den Größen-Slider benutzen
- **Rotieren**: gelben Punkt über der Maske ziehen *oder* den Dreh-Slider benutzen (−180° bis 180°)
- **Spiegeln**: "Mirror Mask"-Button klappt die Maske horizontal um
- **Zurücksetzen** auf Standardposition/-größe/-drehung/-spiegelung per Klick
- **Download** als sauberes PNG (600×600 px, `billy-hood-dog-pfp.png`) — die grünen/gelben Bedienpunkte werden beim Export automatisch ausgeblendet, die landen nie im Bild

Alles läuft über Pointer-Events, funktioniert also gleichermaßen mit Maus, Trackpad und Touch.

## Kleine Gimmicks (js/gimmicks.js)

- **Pfoten-Cursor-Trail**: kleine 🐾-Symbole folgen der Maus und verblasen wieder. Nur bei echter Maus (nicht bei Touch/Scroll), respektiert `prefers-reduced-motion`.
- **Redigierte Akten-Stellen**: zwei Textpassagen in der "Open Full Case File"-Story sind wie in einer geschwärzten Behördenakte versteckt (`<span class="redacted">`). Hover/Fokus zeigt sie auf Desktop, Tap schaltet sie auf Touch-Geräten um.
- **"Loot Secured"-Stamp**: beim Klick auf "Download PFP" poppt ein Stempel plus kurzer Konfetti-Burst über dem Canvas auf (ausgelöst über ein `billy:pfp-downloaded`-Event, das `mask-generator.js` feuert — sauber getrennt vom Export-Code).

Weitere redigierte Stellen einbauen: einfach zusätzlichen Text mit `<span class="redacted" tabindex="0" role="button" aria-label="Redacted — tap or hover to reveal">…</span>` umschließen, keine JS-Änderung nötig.

## Hero-Video austauschen

Das kleine Auto-Play-Video im Hero-Bereich ("LIVE FEED · CAM 04") liegt unter `assets/video/billy-hero.mp4` plus einem Vorschaubild `billy-hero-poster.jpg`. Es spielt automatisch, stumm und in Dauerschleife — Browser lassen Auto-Play nur zu, wenn `muted` gesetzt ist, deshalb hat das Video absichtlich keinen Ton.

Eigenes Video einsetzen (mit `ffmpeg`, kostenlos):

```bash
ffmpeg -i dein-video.mp4 -vf "scale=480:-2" -an -c:v libx264 -crf 27 -preset slow -movflags +faststart assets/video/billy-hero.mp4
ffmpeg -i assets/video/billy-hero.mp4 -frames:v 1 -q:v 3 assets/video/billy-hero-poster.jpg
```

Dateiname und Pfad beibehalten, dann übernimmt `index.html` das neue Video automatisch.

### Eigene Masken ergänzen

1. Neue transparente PNG-Datei nach `assets/masks/` legen (Freistellung z. B. mit Photoshop, Photopea oder `remove.bg`).
2. In `index.html` im Block `#maskPicker` einen weiteren Eintrag ergänzen:

```html
<button type="button" class="mask-thumb" data-mask="assets/masks/mask-3.png" title="Neue Maske">
  <img src="assets/masks/mask-3.png" alt="Neue Maske">
</button>
```

Der Generator erkennt neue Masken automatisch — keine JS-Änderung nötig.

## Lokal testen (optional, kein Python nötig)

Die Seite direkt als `index.html` per Doppelklick im Browser zu öffnen funktioniert in den meisten Browsern bereits vollständig, inklusive Mask Generator. Falls ein Browser lokale Bilder per `file://` blockiert (Canvas/CORS), reicht irgendein einfacher statischer Server — z. B. die kostenlose VS-Code-Erweiterung **„Live Server"** (Rechtsklick auf `index.html` → „Open with Live Server"), oder direkt über GitHub Pages testen (siehe oben).
