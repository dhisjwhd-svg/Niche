# Content and design guide

Niche should feel like a personal editorial space: considered, warm, minimal, and distinctly human.

## Visual direction

- Keep the existing clean editorial language: generous spacing, crisp type, fine rules, and intentional image placement.
- Prefer a few strong visual elements over piles of cards, badges, gradients, or decorative effects.
- Use SVG for interface icons when it improves clarity; keep icons consistent in stroke and scale.
- Avoid generic filler copy. Descriptions should say something specific about the subject.
- Keep image crops intentional. Preserve artwork and photography rather than forcing everything into identical rounded cards.

## Content

- Give each section a distinct purpose; avoid repeating the same material in multiple sections.
- Use accurate names, descriptions, and source links.
- Add meaningful `alt` text to informative images. Use empty alt text only for purely decorative imagery.
- Keep external links descriptive and make them open the intended destination.
- Do not expose private account information or personal playlists unintentionally.

## Code and assets

- Put styles in `Welcome/assets/css/main.css`.
- Put interactions in `Welcome/assets/js/main.js`.
- Keep page content and semantic markup in `Welcome/index.html`.
- Store shared site images in the root `assets/` directory.
- Name new assets with lowercase, descriptive, hyphen-separated names, for example `laufey-live-photo.jpg`.
- Compress large images before adding them. Prefer modern formats when browser support and source quality allow.
- Update all references when renaming or removing an asset.

## Interaction and accessibility

- Keep navigation usable with a keyboard and provide visible focus states.
- Ensure controls have accessible names.
- Keep text readable on mobile and avoid horizontal overflow.
- Preserve reduced-motion support.
- When opening a new section, start at its beginning and preserve a clear way back.

## Deployment discipline

Keep the site static and GitHub Pages friendly. Validate JavaScript, inspect changed paths, and wait for the latest Pages workflow to finish successfully before announcing a release.
