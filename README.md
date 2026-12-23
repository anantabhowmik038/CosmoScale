# CosmoScale — Solar System & Galaxy Explorer

An interactive, bilingual astronomy learning website. Compare the eight planets and the Sun, explore their histories, and visualize the Milky Way and Andromeda galaxies.

**Current export:** v2.1.0 (based on the deployed version with the Saturn ring-clipping fix). This repository is a standalone copy; it does not need or connect to ChatGPT Sites.

## Features

- Compare any two of the nine solar-system bodies (including the Sun).
- Relative diameter and volume-equivalence calculations; animated illustrative volume-fill mode.
- Responsive canvas rendering with ring-aware sizing for Saturn.
- Explore Planets atlas with English and Bengali histories, facts, diameters, masses and orbital periods.
- Galaxy Explorer with Milky Way/Andromeda disk-size and distance comparisons, close-up mode, tilt and rotation.
- English/Bangla switch; language preference stored locally.
- No backend, accounts, API keys, external packages, or paid hosting required.

## Run locally

Prerequisite: Node.js 18 or higher and a modern browser.

```sh
npm start
```

Open **http://localhost:5173**. Stop the server with Ctrl+C.
No `npm install` is needed: this app uses browser-native ES modules.

Alternatively, serve this directory with VS Code Live Server. Do not double-click `index.html` as a file URL: ES module imports need an HTTP server.

## Validation

```sh
npm run check
npm test
```

The three test files run six test cases, including 81 ordered solar-system pairs, 1,458 responsive geometry combinations, Saturn ring bounding checks, mock canvas rendering, galaxy UI interactions and language switching. CI runs the same checks on GitHub push/PR.

## Project structure

```text
cosmoscale/
├── index.html
├── package.json
├── src/
│   ├── main.js
│   ├── data/
│   │   ├── planets/          # Each of the eight planets has its own file
│   │   │   ├── mercury.js, venus.js, earth.js, mars.js
│   │   │   ├── jupiter.js, saturn.js, uranus.js, neptune.js
│   │   │   └── index.js
│   │   ├── stars/            # sun.js and star registry
│   │   ├── galaxies/         # milky-way.js, andromeda.js, and registry
│   │   └── solar-system.js   # Combined list and lookup
│   ├── features/
│   │   ├── comparison/      # Controller, geometry, comparisons
│   │   ├── planet-explorer/  # Atlas and planet profile
│   │   ├── planet-renderer/  # Sphere/ring rendering; per-body textures/
│   │   └── galaxy-explorer/  # Galaxy UI and seeded 3D particle renderer
│   ├── i18n/                # English and Bengali UI text, galaxy dictionaries
│   ├── shared/              # DOM and mathematical utilities
│   └── styles/              # Base and galaxy stylesheets
├── scripts/                 # Dependency-free development server and syntax check
├── tests/                   # Data, geometry, integration and UI logic tests
├── docs/
│   ├── ADDING_BODIES.md
│   ├── GITHUB_SETUP_BN.md
│   └── VALIDATION.md
└── .github/workflows/ci.yml
```

See [ADDING_BODIES.md](docs/ADDING_BODIES.md) for the data schema and extension workflow. See [GITHUB_SETUP_BN.md](docs/GITHUB_SETUP_BN.md) for Bengali Git/GitHub instructions.

## Publishing on GitHub

Create an empty repository and use the following from the extracted project directory:

```sh
git init
git add .
git commit -m "Initialize CosmoScale Explorer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

Replace the example URL with your actual repository URL. The export contains no existing Git history, credentials, or remote. If you created a non-empty remote, clone it first and copy the source into that checkout rather than force-pushing.

Optional: GitHub Pages can serve this app from the main branch's root directory (Settings → Pages → Deploy from a branch → main / root). All asset URLs are relative and no build step is required. The .nojekyll file ensures static publication.

## Scientific scope and sources

Planet comparison: diameter ratio = larger mean radius / smaller mean radius. Volume ratio = diameter ratio cubed. Ratios are based on the NASA mean radii stored in the individual data files. The animation represents equivalent volume, *not* literal physical packing of planets. Sphere textures and galaxy particle distributions are artistic illustrations, not photographic textures or a physics-accurate simulation.

Galaxy comparison uses NASA’s 2006 broad stellar disk estimates of 100,000 and 260,000 light-years; other measurements define galaxy edges differently, and the interface explicitly notes a 152,000-light-year alternative for Andromeda. The galaxy comparison panel is intentionally scoped to the Milky Way and Andromeda in this release.

- [NASA Planetary Fact Sheets](https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
- [NASA Solar System](https://science.nasa.gov/solar-system/planets/)
- [NASA Sun Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html)
- [NASA — Amazing Andromeda Galaxy](https://science.nasa.gov/photojournal/amazing-andromeda-galaxy/)
- [NASA — How Big Is Our Galaxy?](https://science.nasa.gov/universe/stories/quick-reads/how-big-is-our-galaxy-the-milky-way/)
- [NASA — Hubble observes Andromeda](https://science.nasa.gov/missions/hubble/hubble-zooms-into-the-rosy-tendrils-of-andromeda/)
- [NASA — Uncertain future encounter](https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/)

The app includes additional per-body and history source links. As the owner, choose a repository license before publicly releasing the source.
