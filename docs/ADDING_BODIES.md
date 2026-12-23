# Extending the catalog

## Add or edit a planet

1. Copy an existing file under `src/data/planets/` as a template.
2. Give the new object a unique, stable, filesystem-friendly `id`. Never rename an existing ID casually: it identifies the record and its texture.
3. Fill in verified English and Bengali names, mean radius (km), mass (10^24 kg), orbital period (Earth days), type, historical description, interesting fact, color and source URL. English is array index 0; Bengali is index 1.
4. Import the file and add the new object to `PLANETS` in `src/data/planets/index.js`.
5. The combined solar-system catalog is built from the planet and star registries. Registered objects appear in both comparison dropdowns and the Explore Planets atlas. The atlas count is computed from the registries.
6. An unrecognized body ID uses the generic artistic texture based on its `color`. To give it a custom texture, add `src/features/planet-renderer/textures/<id>.js` with an exported function accepting normalized sphere coordinates (x, y, z) and returning an RGB array, then register it in the texture index. If the body has rings, extend the renderer and the conservative visual bounding function in `src/features/comparison/layout.js` so they fit the canvas. Do not classify moons, dwarf planets or exoplanets as solar-system planets; add an appropriate category/registry first.

## Add or edit a galaxy

1. Copy either `src/data/galaxies/milky-way.js` or `andromeda.js` as a template in the galaxies folder.
2. Set a stable unique ID, approximate stellar disk diameter in light-years, source URL and both language records. Each language object needs name, alias, type, description, stars, fact and history.
3. Choose a `visual` preset: `barred-spiral`, `ring-spiral`, or `spiral`, and a numeric seed. These are artistic models, not observations.
4. Import and append the record in `src/data/galaxies/index.js` to add its profile card and texture to the Galaxy Explorer automatically.
5. The current shared-scale scene and distance comparison are specifically between IDs `mw` and `m31`. To compare arbitrary galaxies, add selector controls and derive their diameters/distance from selected records; update the comparison labels, methodology, and tests. Adding a profile alone does not change the comparison pair.

## Before committing

- Validate claims against the listed primary sources. Avoid unverified values.
- Run `npm run check` and `npm test`. When the catalog count changes, update explicit expected counts and extend tests while preserving the Saturn clipping and ratio regression.
- Switch both language modes and inspect the full profile and visualization in a browser.
- Commit by topic, for example `Add Neptune history details`, `Add galaxy profile for M33`, or `Refine Saturn ring rendering`.
