# Nilanjana — Influencer Portfolio Website

React + Vite portfolio website for @an.ineffable.muse — fashion, beauty & lifestyle creator.

## Features
- Glassmorphism design with violet-black + electric pink/rose color palette
- Hero section with stats, niche tags, and CTAs
- About section with bio and location info
- Photo & Video gallery (placeholder cards — swap in real images/reels)
- Instagram & UGC pricing tables with tab switching
- Contact form with enquiry confirmation

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Run the dev server:
   ```
   npm run dev
   ```

3. Open the local URL shown in your terminal (usually http://localhost:5173)

## Build for production
```
npm run build
```
This creates a `dist/` folder you can deploy to Vercel, Netlify, GitHub Pages, etc.

## Customizing

### Replace placeholder photos/videos
Open `src/App.jsx` and find the `Gallery` component. Each photo/video card currently
uses a CSS gradient background as a placeholder. To add real images:

1. Put your image files in a `public/` folder (e.g. `public/photos/fitcheck-1.jpg`)
2. In the `photos` or `videos` array, add an `img: "/photos/fitcheck-1.jpg"` field
3. Replace the gradient `background` style with `backgroundImage: \`url(${p.img})\`` 

### Update contact email
Search for `hello@nilanjana.in` in `src/App.jsx` and replace with the real email.

### Colors
All colors are defined in the `COLORS` object at the top of `src/App.jsx` — change
`accent`, `lavender`, etc. to adjust the palette globally.
