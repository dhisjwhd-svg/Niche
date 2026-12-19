# Content and design guide

My Niches should feel like a personal editorial archive: considered, welcoming, visually distinct, and written by a real person.

## Visual direction

- Keep the existing editorial language: generous spacing, clear typography, fine rules, and intentional image placement.
- Prefer a few strong visual elements over piles of cards, badges, gradients, or decorative effects.
- Use SVG for interface icons when it improves clarity; keep stroke, scale, and visual weight consistent.
- Avoid generic filler. Every description should tell visitors something specific and worth knowing.
- Give images thoughtful crops and enough room to breathe. Do not force every image into the same shape.

## Writing and content

- Give each section a clear purpose and avoid repeating the same introduction in several places.
- Use accurate names, titles, creator credits, dates, and descriptions.
- Keep summaries engaging, concise, and spoiler-conscious unless a page clearly signals otherwise.
- Distinguish personal opinion from factual background.
- Link to official publishers, artist pages, app stores, project pages, or other reliable primary sources when possible.
- Credit photography and artwork where required.
- Do not invent personal details about public figures or contributors.

## Code and assets

- Put styles in `Welcome/assets/css/main.css`.
- Put navigation and interactions in `Welcome/assets/js/main.js`.
- Keep the main page structure in `Welcome/index.html`.
- Store shared site images and artwork in the root `assets/` directory.
- Name new assets with lowercase, descriptive, hyphen-separated names, for example `laufey-live-photo.jpg`.
- Compress large images before adding them. Choose a suitable format while preserving image quality.
- Update every reference when renaming or removing an asset.

## Interaction and accessibility

- Keep navigation usable with a keyboard and provide visible focus states.
- Give interactive controls accessible names.
- Add meaningful alternative text to informative images; use empty alt text only for decorative images.
- Keep text readable on mobile and avoid horizontal overflow.
- Preserve reduced-motion support.
- When opening a new section, start at its beginning and provide a clear way back.

## Publishing checks

Keep the site compatible with GitHub Pages. After a substantial change, validate JavaScript, inspect asset paths, test the main navigation and story links, check mobile presentation, and wait for the latest Pages workflow to succeed before announcing that the update is live.
