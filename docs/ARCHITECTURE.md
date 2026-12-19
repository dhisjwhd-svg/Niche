# Architecture

## Entry points

- The repository-root `index.html` redirects visitors to `/Niche/Welcome/`.
- `Welcome/index.html` is the canonical website entry point.
- `NICHE/index.html` preserves the older uppercase route and redirects it to the canonical experience.

These redirects are intentional. Keep them in place unless the public URLs are being changed deliberately.

## Application layers

| File | Responsibility |
| --- | --- |
| `Welcome/index.html` | Main page structure and markup |
| `Welcome/assets/css/main.css` | Typography, layout, responsive styling, transitions, and reduced-motion support |
| `Welcome/assets/js/main.js` | In-page navigation, category content, interactions, and state |
| `assets/` | Shared photographs, artwork, and project visuals |

The main stylesheet and JavaScript are kept separate from the HTML to make the large experience easier to maintain. The site is static and does not require a framework, package manager, or build step.

## Navigation principles

- Keep the main experience on its canonical URL.
- Use the existing in-page navigation patterns for sections and categories.
- Preserve working back controls and scroll-to-top behavior when opening a section.
- Keep individual feature pages connected to their category and provide a clear way back.
- Do not replace working archive destinations with empty placeholder pages.

## Asset paths

The main page lives one directory below the repository root. Repository-owned shared images are therefore normally referenced from the page with paths such as `../assets/example.jpg`.

Keep filenames stable unless every reference is updated in the same change. Prefer descriptive, lowercase, hyphen-separated names for new files.

## Quality checks

Before publishing a change:

1. Confirm the HTML still loads the external stylesheet and script.
2. Validate JavaScript syntax.
3. Check that local asset paths resolve to files in the repository.
4. Test category navigation, story-page buttons, and back controls.
5. Check mobile layout, keyboard focus, and horizontal overflow.
6. Respect `prefers-reduced-motion`.
7. Review browser-console errors and broken images.
8. Confirm the latest GitHub Pages workflow succeeds for the latest commit.
