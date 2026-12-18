# Lee Aldar — personal website

Static site (plain HTML + CSS), hosted on GitHub Pages. No build step.

- `index.html` — landing page (bio, research interests, contact)
- `research.html` — research page
- `publications.html` — publications list
- `css/style.css` — all styles; colors and fonts are set at the top in `:root`. After editing it, bump the `?v=` number in the stylesheet link in both HTML files so browsers load the new version.
- `assets/` — photos and favicon
- `js/lately.js` — rotates the "Lately" items on the home page (edit the list in `index.html`)
- `content/bio.md` — working copy of the site text

## Publish on GitHub Pages
1. Create a repository (e.g. `<username>.github.io` for a site at that address).
2. Push these files to the `main` branch.
3. In the repo: Settings → Pages → Source: "Deploy from a branch", Branch: `main` / root.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` and visit http://localhost:8000.
