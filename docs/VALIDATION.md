# Export validation

The export is derived from the latest CosmoScale source with the Saturn ring clipping correction. The hosted website was not edited or republished during this export.

## Passed checks

- 46 JavaScript files: syntax and relative imports/HTML assets.
- Six Node test cases covering solar and galaxy catalogs, main feature integration, bilingual switching, 81 ordered solar-body comparison pairs and both visualization modes, 1,458 responsive bounding and scale calculations, Saturn volume container ring bounds, generic texture fallback, and galaxy controls.
- Local HTTP development server: root page and all 42 source assets loaded; JS/CSS MIME types correct; private paths such as .git/config and package.json were not served.
- Galaxy data and planet data remain separated into individual records.

## Verification limits

The tests use native ES modules with deterministic mocked browser DOM/canvas methods for interaction and geometric tests. The HTTP smoke test verifies files and MIME types but not visual output. A new live browser visual check of the exported modular code on desktop/mobile was not performed. Before public release, open the local site and manually verify size scale (especially Saturn left/right), volume fill, atlas/profile cards, Galaxy Explorer, and both languages at desktop and mobile sizes.

The galaxy visualization remains an illustrative model rather than a detailed physical simulation; the current shared-scale comparison is between Milky Way and Andromeda.


## Version 2.2 Live Moon update

- 54 files passed syntax/relative module and HTML asset checks; all nine automated tests passed.
- USNO's December 2026 primary phase events matched Astronomy Engine within three minutes of the published rounded times.
- Validated local midnight and noon, new/full/quarter phases, illumination and distance bounds, 30-day year rollover, two observing cities, date preview, live reset and bilingual output.
- The equivalent hosted Moon feature was checked in a desktop browser with its actual NASA/LROC texture, EN/BN translation, date preview, city selection and Live reset. No actual mobile viewport browser test was performed.
- The tracker computes an approximate north-up lunar phase image, not a direct observation; astronomical rise/set calculations assume an ideal horizon.

## Version 2.2.1

- Compared 12 USNO primary events spanning December 2026 through February 2027; maximum difference was approximately 75 seconds compared with published minute-rounded times.
- USNO Dhaka city-center data for 2026-12-24: moonrise 17:35, moonset 06:48, illuminated fraction rounded to 100%; Astronomy Engine 17:34:52, 06:48:01 and noon 99.84%.
- Desktop browser confirmed the green Live Moon indicator and 2.5-second repeating animation. CSS respects reduced-motion preferences.
- These are sample-based reference checks, not exhaustive validation across all dates/locations.

## Version 2.3.0

- All 54 syntax/module/HTML checks and 11 automated test cases passed.
- Verified exact Bangladesh time conversion, midnight rollover, invalid input rejection, time-dependent phase/distance, daily rise/set invariance, 30-day calendar synchronization, bilingual mode, and live reset.
- Desktop preview: December 25, 2026 at 06:00 versus 20:30 showed 98.6% versus 96.3% illumination; Bengali switching and live reset worked. No actual mobile browser test was performed.

## Version 2.3.1

- All 54 syntax/module/HTML checks and 12 automated tests passed.
- Tests verify explicit 12-hour AM/PM formatting in English and Bengali, including 02:45 AM vs PM, midnight (12:00 AM), noon (12:00 PM), and the calendar snapshot time and accessible date-time label.

## Version 2.3.2
- 55 files passed syntax/module and HTML asset checks; all 13 automated tests passed.
- Local SIL OFL Noto Sans and Noto Sans Bengali fonts share the same CSS sizes and line metrics; all four font assets are bundled.
- Desktop hosted preview (1348px viewport) verified the counter at 53px, header at 78px, stable navigation and language controls, Moon toolbar and visualization dimensions, 30 calendar days and no horizontal overflow in either language.
- Switching both directions using the visible language controls preserved the Moon heading position within 1px. Longer translations may still wrap naturally. Mobile responsive rules are included; no actual mobile browser test was performed.


## Version 2.4.0 — Live Sun Tracker

- All 61 syntax/module/HTML checks and 20 automated tests passed.
- Compared calculated Dhaka sunrise/noon/sunset against the minute-rounded Time and Date tables for [24 December 2026](https://www.timeanddate.com/sun/bangladesh/dhaka?month=12&year=2026) and [21 June 2026](https://www.timeanddate.com/sun/bangladesh/dhaka?month=6&year=2026). Each of the six sampled events differs by less than one minute; this is not exhaustive validation of every date or city.
- Verified eight division-center city presets, 30-day calendar and year rollover, date preview, invalid dates, live countdown transition, Bangla/English labels, and lunar regression tests.
- Desktop browser preview (1348px viewport): image loaded at its original 1024px dimensions, both languages rendered without horizontal document overflow, language switching kept the Sun section heading position within 1px, and Rangpur/date/calendar selection and live reset worked. Existing Moon calendar still contained 30 days.
- Image is a locally bundled archived NASA/SDO 304 Å extreme-ultraviolet observation (22 February 2024), presented in false color; it is not AI-generated or a live photograph.
- Mobile responsive CSS is included; actual mobile viewport browser testing was not performed.
- Calculation times are approximate for an ideal horizon and city-center coordinates, not a guarantee of observed sunrise/sunset at a particular building or site.

## Version 2.4.1 — Live navigation
- All 61 syntax/module/HTML checks and all 21 automated tests passed.
- Browser preview verified English and Bengali labels and fixed emoji, distinct green/amber dot colors, and the shared 2.5-second animation. Desktop header size and both live link rectangles were identical across languages.
- Narrow-width embedded browser previews at 320px, 390px and 480px visually verified both languages; at 320px labels wrap onto two readable lines without clipping. No physical mobile-device test was performed.
- Reduced-motion fallback is covered by the markup/CSS regression test. Moon and Sun astronomical calculations and calendars are unchanged.

## Version 2.4.2 — Interactive size-scale simulation
- 62 JavaScript/module/HTML asset checks and all 23 automated tests passed.
- All 81 ordered pairs render both modes and seek at 0%, 50%, 100%. Diameter measurement tests exercise all pairs at six widths and five progress values, preserving the exact final diameter ratio and skipping unresolvable tick marks.
- Playback state tests cover Start, Pause, Resume, Replay, Reset, timeline scrubbing, 0.5×/1×/2×/4× speeds, language changes, and resetting on pair/mode changes, including reduced-motion manual playback.
- Desktop browser preview verified enabled size controls, Earth/Jupiter measuring sweep and 10.97× final ratio, speed/mode changes, reset, pause and preserved progress across English/Bengali, Saturn in both positions without clipped rings, and continued volume-fill playback. Physical mobile-device testing was not performed.
- No scientific data, astronomical trackers or shared bilingual navigation styles changed.

## Version 2.5.0 — Cosmic Explorer and planetary gravity

- All 84 JavaScript syntax/relative-module and HTML asset checks passed; all 28 automated tests passed.
- Verified all 121 ordered unit conversions and round trips, eleven reference light routes and their reversals, simulation playback and reset, six hierarchy levels, all sixteen ordered nebula pairs, valid locally bundled JPEGs with credits, and eight planetary gravity references plus solar gravity and weight-force calculations.
- Desktop browser preview at 1348 CSS pixels confirmed both languages without horizontal document overflow; the Sun–Earth default, Earth–Moon simulation and replay, hierarchy navigation, Ring/Crab nebula photos and 10× width comparison, and Jupiter's 231 N result for a 10 kg object. Language switching preserved selections and progress.
- Distance conversions use vacuum light speed and a Julian year. Light routes use reference separations rather than live ephemerides; animation duration is compressed. Nebular boundaries are diffuse, and credited telescope photographs may show only part of the quoted region. Planetary gravity is the rounded NASA equatorial effective acceleration (1-bar reference for giant planets); gravity varies with location, rotation and altitude.
- Responsive CSS is included; no physical mobile-device test was performed.

## Version 2.5.1 — Photographic Earth
- All 85 JavaScript/module/HTML asset checks and all 30 automated tests passed.
- The local NASA/JSC Apollo 17 Blue Marble JPEG (AS17-148-22727, 7 December 1972) loads before the first render. Shared rendering crops the surrounding space and clips to the exact requested circle without changing the comparison geometry. A missing/failed image or four-second timeout preserves the existing procedural fallback.
- Automated checks cover JPEG/source metadata, failed and timed-out loading, deduplicated preloading, exact drawing bounds at multiple radii and the thumbnail. All earlier simulation and astronomical tests still pass.
- Desktop browser at 1348px verified the real Earth photograph in both language modes, the Earth/Venus size comparison (1.05× diameter), both positions, Earth/Jupiter volume-fill animation, Earth atlas/profile and credits, light travel and cosmic hierarchy. All other planet data, textures, layout and astronomical calculations are unchanged. No physical mobile-device test was performed.
- Photograph is a historical observation of one hemisphere, not a live view or a rotating globe.

## Version 2.6.0 — Black Hole Explorer
- 93 JavaScript syntax/relative-module and HTML asset checks passed; all 34 automated tests passed.
- Added two independently sourced bilingual records and locally bundled EHT Collaboration JPEGs, with image source, release date and CC BY 4.0 attribution on each card.
- Schwarzschild calculations use the IAU nominal solar gravitational parameter and vacuum light speed. Tests verify radius and diameter, kilometre/AU conversion, all four ordered catalog comparisons (including equal pairs), 1,625× diameter ratio for the rounded masses, logarithmic slider bounds, presets, reference sizes, invalid inputs and preserved choices in both languages. The result is a non-rotating, uncharged reference model, not a measured diameter or an image of the event horizon itself.
- Desktop browser preview at 1348 CSS pixels verified both images loaded, the swapping of the two selections, the 10 solar mass result (approximately 59.065 km diameter), Earth orbit reference, invalid input validation, and Bengali/English state retention. No horizontal document overflow was observed in either language.
- Black hole panels retain their wrapper elements during translation to cooperate with the existing language scroll-anchor helper; longer translated text can still change the layout height. Responsive CSS is included, but physical mobile-device testing was not performed.
- No live data service, backend, API key or dependency installation is required. Existing comparison, planets, galaxies, Moon, Sun and cosmic calculations remain unchanged.
