# Profile Card — Mehwish Hakeemullah Khan

A premium, glassmorphic profile card built with React, Vite, and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── App.jsx                        # page layout + animated gradient background
├── index.css                      # Tailwind import + design tokens + animations
├── assets/
│   └── profile-photo.png          # profile photo
└── components/
    ├── ProfileCard.jsx            # main card — composes everything below
    ├── Avatar.jsx                 # photo, glow ring, availability dot
    ├── SkillTags.jsx              # skill/tag pills
    ├── SocialLinks.jsx            # circular social icon buttons
    ├── ActionButtons.jsx          # "Hire Me" / "Contact" buttons
    └── icons/
        └── SocialIcons.jsx        # inline SVG icons (no icon library needed)
```

## Customizing

- **Your info** — edit the `PERSON` object at the top of `src/components/ProfileCard.jsx`
  (name, title, bio, skills).
- **Your photo** — replace `src/assets/profile-photo.png` with your own image
  (keep the same filename, or update the import in `ProfileCard.jsx`).
- **Social links** — edit the `links` array in `src/components/SocialLinks.jsx`.
- **Button links** — edit the `href`s in `src/components/ActionButtons.jsx`
  and the "View Full Profile" link in `ProfileCard.jsx`.
- **Colors / fonts** — edit the `@theme` block in `src/index.css`
  (`--color-accent`, `--color-gold`, `--font-display`, etc.). Every color
  there automatically becomes Tailwind utilities like `bg-accent`, `text-gold`.

## Notes

- Fonts (Sora, Inter) load from Google Fonts in `index.html`, with system
  sans-serif as a fallback if the connection is offline.
- The background aurora animation and avatar glow respect
  `prefers-reduced-motion`.
- No extra UI/icon libraries — social icons are plain inline SVG components.
