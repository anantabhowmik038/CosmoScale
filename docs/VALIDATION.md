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
