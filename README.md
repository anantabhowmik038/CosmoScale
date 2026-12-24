# CosmoScale — Solar System & Galaxy Explorer

An interactive, bilingual astronomy learning website. Compare the eight planets and the Sun, explore their histories, and visualize the Milky Way and Andromeda galaxies, track lunar phases, and explore daily sunrise and sunset times in Bangladesh.

**Current export:** v2.6.0 (Black Hole Explorer). This repository is a standalone copy; it does not need or connect to ChatGPT Sites.

## Features

- Compare any two of the nine solar-system bodies (including the Sun).
- Relative diameter and volume-equivalence calculations; animated illustrative volume-fill and true-scale diameter-measurement modes.
- Responsive canvas rendering with ring-aware sizing for Saturn. Earth uses the locally bundled [NASA/JSC Apollo 17 Blue Marble photograph](https://science.nasa.gov/resource/the-blue-marble/) (AS17-148-22727, 7 December 1972); the same shared renderer displays it in all planet views and simulations. The photo is historical, not live.
- Black Hole Explorer: separate Sagittarius A* and M87* records, credited EHT radio images, true linear model horizon comparisons, a logarithmic mass slider and an interactive Schwarzschild horizon calculator.
- Bilingual Cosmic Explorer: astronomical unit converter, 11 bidirectional reference light routes, six levels of cosmic structure, four nebula records with real telescope images and approximate linear width comparison, and planetary gravity/weight-force calculations.
- Explore Planets atlas with English and Bengali histories, facts, diameters, masses and orbital periods.
- Galaxy Explorer with Milky Way/Andromeda disk-size and distance comparisons, close-up mode, tilt and rotation.
- Live Moon Tracker with phase, distance, lunar age, city-specific rise/set times and an interactive 30-day calendar.
- Live Sun Tracker with sunrise, sunset, solar noon, day/night duration, real-time next-event countdown, eight division-center cities, and an interactive 30-day calendar.
- Real archived NASA/SDO solar observation (304 Å extreme ultraviolet, false color), with source credit; not a live solar photograph.
- English/Bangla switch; language preference stored locally.
- No backend, accounts, API keys, package installation, or paid hosting required.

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

The seven test files run 34 test cases, including 81 ordered solar-system pairs, 1,458 responsive geometry combinations, Saturn ring bounding checks, mock canvas rendering, galaxy UI interactions, lunar ephemeris, dates, city selection, solar rise/set and seasonal timing, and language switching. CI runs the same checks on GitHub push/PR.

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
│   │   ├── moon/             # Phase records, city presets and NASA/LROC texture
│   │   ├── sun/              # Solar city presets, real SDO image and credits
│   │   ├── cosmic/           # Units, light routes, hierarchy, gravity sources
│   │   ├── nebulae/          # Modular records and credited telescope images
│   │   └── solar-system.js   # Combined list and lookup
│   ├── features/
│   │   ├── comparison/      # Controller, geometry, comparisons
│   │   ├── planet-explorer/  # Atlas and planet profile
│   │   ├── planet-renderer/  # Sphere/ring rendering; per-body textures/
│   │   ├── galaxy-explorer/  # Galaxy UI and seeded 3D particle renderer
│   │   ├── moon-tracker/     # Lunar calculations, rendering, UI, translations
│   │   ├── cosmic/           # Units, light, hierarchy, nebulae, gravity modules
│   │   └── sun-tracker/      # Solar calculations, UI and translations
│   ├── vendor/astronomy-engine/ # Pinned MIT-licensed ephemeris
│   ├── i18n/                # English and Bengali UI text, galaxy dictionaries
│   ├── shared/              # DOM and mathematical utilities
│   └── styles/              # Base, bilingual, galaxy, Moon and Sun stylesheets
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

Planet comparison: diameter ratio = larger mean radius / smaller mean radius. Volume ratio = diameter ratio cubed. Ratios are based on the NASA mean radii stored in the individual data files. The animation represents equivalent volume, *not* literal physical packing of planets. Earth uses the archived Apollo 17 photograph when available, with the previous artistic globe as a fallback. Other sphere textures and galaxy particle distributions are artistic illustrations, not photographic textures or a physics-accurate simulation.

Galaxy comparison uses NASA’s 2006 broad stellar disk estimates of 100,000 and 260,000 light-years; other measurements define galaxy edges differently, and the interface explicitly notes a 152,000-light-year alternative for Andromeda. The galaxy comparison panel is intentionally scoped to the Milky Way and Andromeda in this release.

- [NASA Planetary Fact Sheets](https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
- [NASA Solar System](https://science.nasa.gov/solar-system/planets/)
- [NASA Sun Fact Sheet](https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html)
- [NASA — Amazing Andromeda Galaxy](https://science.nasa.gov/photojournal/amazing-andromeda-galaxy/)
- [NASA — How Big Is Our Galaxy?](https://science.nasa.gov/universe/stories/quick-reads/how-big-is-our-galaxy-the-milky-way/)
- [NASA — Hubble observes Andromeda](https://science.nasa.gov/missions/hubble/hubble-zooms-into-the-rosy-tendrils-of-andromeda/)
- [NASA — Uncertain future encounter](https://science.nasa.gov/missions/hubble/apocalypse-when-hubble-casts-doubt-on-certainty-of-galactic-collision/)

The app includes additional per-body and history source links. As the owner, choose a repository license before publicly releasing the source.


## Live Moon Tracker (v2.2)

- Real-time astronomical phase, illuminated fraction, lunar age and geocentric distance.
- Moonrise and moonset estimates for five Bangladesh city-center presets.
- Thirty-day calendar, selectable date and time in Bangladesh standard time (UTC+6), and four upcoming primary phase events. All calendar snapshots use the displayed time of day; live mode follows the current time. Moonrise and moonset are for the selected date and city.
- Calculations are browser-local and refresh every minute in Live mode. No API key, server, paid service, or GPS permission is needed.
- The lunar surface is a north-up mean-face projection of the NASA/LROC color map. Illumination is calculated; this is not a live photograph, and local orientation, libration, eclipses, clouds and terrain are not modeled.
- Modules: `src/features/moon-tracker/`, `src/data/moon/`, `src/styles/moon.css`. Astronomy Engine v2.1.19 is vendored unchanged in `src/vendor/astronomy-engine/` (MIT notice in source).
- Texture: [NASA SVS CGI Moon Kit](https://svs.gsfc.nasa.gov/4720/), visualization by Ernie Wright, derived from NASA/LROC WAC data. Asset projected locally from `lroc_color_2k.jpg`.
- Regression event checks: [USNO 2026 primary lunar phases](https://aa.usno.navy.mil/calculated/moon/phases?year=2026).

### v2.2.1
- Added a gentle green, 2.5-second Live Moon navigation indicator (disabled by reduced-motion preference).
- Additional phase comparisons against USNO and a Dhaka rise/set check.

### v2.2.2
- Added bilingual copyright attribution in the site footer. Third-party licenses and credits remain unchanged.

### v2.3.0
- Added a minute-resolution time picker alongside the date picker; the Moon phase, illuminated fraction, distance, age, and upcoming events use the selected moment.
- Calendar snapshots use the same time of day, with a visible bilingual time label. Back to live restores the current Bangladesh date and time.

### v2.3.1
- Show explicit AM/PM in all Moon date-time summaries, calendar accessibility labels, and event times, in English and Bengali.

### v2.3.2
- Consistent English/Bengali typography with local Noto Sans and Noto Sans Bengali fonts (SIL OFL 1.1, see src/assets/fonts/OFL.txt).
- Shared counter sizing, stable header and Moon toolbar grids, and scroll-anchor preservation when switching languages. Longer translated descriptions can still wrap naturally.


### v2.4.0 — Live Sun Tracker
- Calculate sunrise, sunset and solar noon for an ideal sea-level horizon using Astronomy Engine and approximate city-center coordinates. Daylight is sunrise to sunset; night is sunset to following sunrise. Displayed times and durations are rounded to the nearest minute.
- The 30-day calendar and live countdown use Bangladesh standard time (UTC+6) and update locally without an external API, sign-in or backend. A chosen date enters preview mode and suppresses the live countdown until Back to live.
- Eight division-center city presets: existing five Moon locations plus Barishal, Rangpur and Mymensingh. Coordinates for the added cities are documented in `src/data/sun/locations.js`.
- Solar image: NASA/SDO 304 Å archived extreme-ultraviolet observation, 22 February 2024. False color, original JPEG included locally. See [image credit](src/data/sun/IMAGE_CREDIT.md) and [NASA source](https://svs.gsfc.nasa.gov/14535/).
- The Sun and Moon trackers share the existing fixed-Bangladesh-time helper functions; the lunar logic and results are unchanged.

### v2.4.1 — Live navigation
- Matched Moon and Sun navigation cues with gentle 2.5-second green and amber pulses, respectively, and stationary Moon and Sun emoji.
- Emoji remain in both languages; translation updates affect only the labels. Reduced-motion preference disables the pulse.
- Equal live navigation slots and two-row navigation on narrow screens keep both links accessible.

### v2.4.2 — Interactive size scale
- Start, pause, resume, replay, reset, timeline scrubbing and all four playback speeds work in both visualization modes for every ordered solar-system pair.
- Size scale retains the true relative mean diameters while a ruler sweeps across both bodies. The measured count uses the smaller body's diameter as the unit; each resolved tick represents one such diameter, and crowded ticks are omitted rather than magnified. Rings are not part of the measured diameter.
- The displayed diameter ratio and the right-side scientific values stay constant; only the measuring guide and measured count progress. Volume-fill behavior is unchanged, including automatic playback when reduced motion is not requested.
- Size scale starts in a static true-scale preview until the user presses Start. Progress and language are independent; changing a body, swapping, or changing visualization resets the animation.

### v2.5.0 — Cosmic Explorer
- Convert km, light-seconds/minutes/hours/days, AU, light-years, parsecs, kiloparsecs, megaparsecs and gigaparsecs. Defined constants use vacuum light speed, the exact AU and the Julian year. A light-year is distance.
- Eleven sourced, bidirectional light routes: Sun to all eight planets, Earth to Moon, Proxima Centauri and Andromeda. The eight-second 1× animation is illustrative; one-way reference light times remain scientific values, not live ephemerides.
- Explore six interactive hierarchy levels from planet through observable universe. A nebula is not a fixed tier, and there is no fixed number of stars per galaxy.
- Four individually maintained nebula records (Ring, Crab, Orion and Tarantula); real NASA/ESA Hubble and Webb images are bundled with full credits and source links in [IMAGE_CREDITS.md](src/data/nebulae/IMAGE_CREDITS.md). Widths are estimates of differently defined structures, not sharply bounded spheres. Images are not drawn to the width scale; the bars are.
- Added gravitational acceleration to every solar-system body profile. NASA's comparative planetary fact sheet gives rounded effective gravity near the equator; for giant planets the reference is the 1-bar atmospheric level. Sun reference: 274 m/s². Gravity Lab compares all eight planets and computes object weight force (N) from a specified mass (kg).
- Existing Moon/Sun calendars, comparison simulations and nebula-free galaxy data are unchanged. All modules initialize in both languages.
