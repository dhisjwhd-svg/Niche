# Architecture

## Entry points

- The repository-root `index.html` forwards to `/Niche/Welcome/`.
- `Welcome/index.html` is the canonical application entry.
- `NICHE/index.html` remains as a compatibility redirect for the older `/NICHE/` route.

## Application layers

| File | Responsibility |
|---|---|
| `Welcome/index.html` | Semantic page structure, content, and section markup |
| `Welcome/assets/css/main.css` | Typography, layout, responsive rules, transitions, and reduced-motion support |
| `Welcome/assets/js/main.js` | Single-page navigation, category rendering, interactions, and state |

The CSS and JavaScript were separated from the HTML so each layer can be maintained without searching through one very large file. The application remains a static GitHub Pages site; no build step or framework is required.

## Shared assets

The root `assets/` directory holds image files referenced by the experience. The page uses relative paths for repository-owned images so those files are served from the same GitHub Pages deployment.

Keep existing asset filenames stable unless every reference is updated in the same change.

## Navigation principles

- Keep the main experience on its canonical URL.
- Use the existing in-page navigation patterns for sections and categories.
- Preserve working back controls and scroll-to-top behavior when opening a section.
- Do not revive the old empty category placeholder pages as separate destinations.

## Quality checks

Before merging or publishing a change:

1. Confirm the HTML still points to the external stylesheet and script.
2. Validate the JavaScript syntax.
3. Check that all local asset paths exist in the repository.
4. Check mobile layout and keyboard focus states.
5. Respect `prefers-reduced-motion`.
6. Confirm the GitHub Pages workflow succeeds for the latest commit.
