# Niche

**A personal digital space by Moon.D.Flower.**

Niche brings together personal identity, interests, creative work, and collections in one carefully curated experience.

**Live site:** https://dhisjwhd-svg.github.io/Niche/Welcome/

## Repository layout

```text
.
├── index.html                  # Root entry; forwards visitors to the live experience
├── Welcome/
│   ├── index.html              # Main single-page experience and content markup
│   └── assets/
│       ├── css/main.css        # Site-wide presentation and responsive styles
│       └── js/main.js          # Navigation, interactions, and page behavior
├── assets/                     # Shared photographs and artwork used by the site
├── NICHE/
│   └── index.html              # Compatibility redirect for the older route
└── docs/
    ├── ARCHITECTURE.md         # How the site is organized
    └── CONTENT-GUIDE.md        # Safe conventions for future edits
```

## Main areas

- **My Corner** — the landing and personal home space.
- **Orivelle** — the identity and introduction section.
- **Personal Archive** — interests, media, and curated collections.

The experience is designed to stay within one main URL. Sections are navigated inside the page rather than opening unrelated standalone pages.

## Editing

1. Update content in `Welcome/index.html`.
2. Update visual styling in `Welcome/assets/css/main.css`.
3. Update interactions and navigation in `Welcome/assets/js/main.js`.
4. Keep shared image assets in the root `assets/` directory.
5. Follow the conventions in [the content guide](docs/CONTENT-GUIDE.md).

## Deployment

The repository is published with GitHub Pages. Changes pushed to `main` trigger the Pages workflow.

After each change, verify that the workflow has completed successfully and that its commit SHA matches the latest `main` commit before considering the update live.
