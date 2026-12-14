# Repository guide

- Keep the root selector static and use relative URLs for GitHub Pages project paths.
- Preserve mobile gameplay and controls unless the task explicitly changes them.
- Keep the `ramd1` mobile storage key and JSON saves compatible. Verify both storage and import when changing persistence.
- Keep the root `sw.js` available to retire legacy registrations. The mobile worker lives under `mobile/`.
- Reserve `desktop/` for the owner's prototype. Use a separate storage key when desktop persistence is introduced.
- Version the editions independently using their `VERSION` files. At a mobile release, also update the cache version in `mobile/sw.js`. Record releases in `CHANGELOG.md`.
- Review `GAME_DESIGN.md` and `ROADMAP.md` before changing game or release scope.
