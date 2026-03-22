# Map2Vote — TN Elections 2026 Map Builder

A free, open-source web tool to build, visualise and export election maps for the Tamil Nadu Assembly Elections 2026.

**Live demo:** `https://yourusername.github.io/map2vote`

---

## Features

- 🗺️ **Popular Maps** — Pre-built 2021 results, margins, alliances, constituency maps
- 🛠️ **BYOM (Build Your Own Map)** — 7-step no-code map builder with your own data
- 📤 **Export** — High-quality PNG / JPEG with title + legend layout
- 🌙 **Dark / Light mode** — Matches system preference, toggle in header
- 📱 **Responsive** — Works on desktop and mobile
- 💾 **My Maps** — Last 10 exports stored locally in your browser

---

## Quick Start — GitHub Pages

### 1. Fork / clone this repository

```bash
git clone https://github.com/yourusername/map2vote.git
cd map2vote
```

### 2. Open locally (optional)

No build step needed — just open `index.html` in your browser, or serve it with any static server:

```bash
# Python
python3 -m http.server 8080

# Node (npx)
npx serve .
```

Then visit `http://localhost:8080`.

### 3. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 4. Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select `Deploy from a branch`
4. Choose **Branch: `main`** and **folder: `/ (root)`**
5. Click **Save**

Your site will be live at:
```
https://yourusername.github.io/map2vote
```

It may take 1–2 minutes on first deploy. Check the **Actions** tab for progress.

### 5. Update the GitHub link

Open `index.html` and replace the placeholder URL:

```html
<a href="https://github.com/yourusername/map2vote" ...>
```

---

## File Structure

```
map2vote/
├── index.html              # Single-page app shell
├── css/
│   └── style.css           # Design system + all component styles
├── data/
│   └── election-data.js    # TN 2021 results, party colours, district data
├── js/
│   ├── map-core.js         # Leaflet init, tile layers, GeoJSON utilities
│   ├── data-manager.js     # Excel/CSV parsing, template download
│   ├── export-engine.js    # html2canvas export, localStorage My Maps
│   ├── popular.js          # Popular module — cards, search, filter, preview
│   ├── byom.js             # BYOM 7-step builder — state, rendering, layers
│   ├── mymaps.js           # My Maps grid — display, download, delete
│   └── app.js              # App bootstrap, routing, theme, keyboard shortcuts
└── README.md
```

---

## Map Builder — Steps Overview

| Step | What you configure |
|------|--------------------|
| 1 | **Basemap** — Light, Dark, OpenStreetMap, Satellite, Topo |
| 2 | **Default Extent** — India, Tamil Nadu, Chennai |
| 3 | **Boundary Layers** — India States / TN Districts / TN Assembly (max 2 active, labels toggle) |
| 4 | **Data Range** — States / Districts / Assembly Constituencies |
| 5 | **Headers & Units** — Up to 10 columns (Count, Percentage, Text/Name) |
| 6 | **Data Import** — Download pre-filled Excel template → fill values → upload |
| 7 | **Legend & Export** — Title, legend, format, visibility |

---

## Tech Stack

| Library | Version | Purpose |
|---------|---------|---------|
| [Leaflet.js](https://leafletjs.com/) | 1.9.4 | Interactive map |
| [SheetJS (xlsx)](https://sheetjs.com/) | 0.18.5 | Excel template generation + parsing |
| [html2canvas](https://html2canvas.hertzen.com/) | 1.4.1 | Map PNG/JPEG export |
| OpenStreetMap | — | Default base tiles |
| ESRI World Imagery | — | Satellite basemap |
| CartoDB Basemaps | — | Light / Dark tiles |

No framework. No build step. Pure HTML + CSS + Vanilla JS.

---

## GeoJSON Sources

Boundary data is loaded at runtime from the [datameet/maps](https://github.com/datameet/maps) public repository:

- **India States** — `datameet/maps/Country/india-states.geojson`
- **TN Districts** — `datameet/maps/Districts/tamilnadu.geojson`

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `⌘K` / `Ctrl+K` | Jump to search |
| `1` | Go to Popular |
| `2` | Go to BYOM Builder |
| `3` | Go to My Maps |
| `Esc` | Close any open modal |

---

## Contributing

Pull requests are welcome! To contribute:

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add: your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## Data Credits

- Election results: Election Commission of India (2021 Tamil Nadu Legislative Assembly Elections)
- GeoJSON boundaries: [datameet/maps](https://github.com/datameet/maps) (CC BY 4.0)
- Base tiles: OpenStreetMap contributors, CartoDB, ESRI

---

## License

MIT License — free to use, modify and distribute.
