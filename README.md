# Raise a Million Dead

The root page links to both editions. Mobile is playable and Desktop has a placeholder until the prototype is supplied.

| Edition | Route | Version source |
| --- | --- | --- |
| Mobile | `mobile/` | [mobile/VERSION](mobile/VERSION) |
| Desktop | `desktop/` | [desktop/VERSION](desktop/VERSION) |

Serve the repository root with a static HTTP server to preview the pages. With Python installed, run `python -m http.server 8000` and open `http://localhost:8000/`. The mobile game registers its offline worker on HTTPS.

GitHub Pages can publish this static site from the repository root. Existing mobile progress carries over in the same browser profile on the same Pages origin. Use JSON export and import when moving between origins or profiles.

See [AGENTS.md](AGENTS.md), [GAME_DESIGN.md](GAME_DESIGN.md), [ROADMAP.md](ROADMAP.md), and [CHANGELOG.md](CHANGELOG.md).
