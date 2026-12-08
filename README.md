# Xporate Growth
React 18 + Vite, responsive digital marketing and website development agency homepage.

## Start
Use Node.js 20+ (22 recommended). In the project directory:

```bash
npm install
npm run dev
```
Open the localhost URL printed in the terminal. Production: `npm run build` and deploy `dist/` to static hosting. `npm run preview` previews that build.

## Structure
- `src/App.jsx`: page composition, navigation, modal and scroll animation lifecycle
- `src/sections.jsx`: individually exported React homepage sections
- `src/components.jsx`: reusable React components, chart, carousel, services, FAQ and newsletter
- `src/Discovery.jsx`: AI SEO, SEO, content/brand and paid-media animated graphics
- `src/data.js`: editable service, FAQ, story and article copy
- `src/styles.css`: responsive layout, design tokens, animation and reduced-motion support
- `public/assets/`: locally bundled reference-derived demonstration imagery and text playbook
- `public/brand.svg`: original Xporate Growth glyph

## Launch configuration
This is a frontend-only demonstration, not a live CRM, analytics feed or backend. Growth chart, rankings, sample projects and team imagery are illustrative. Replace reference-derived photos with licensed agency photos before publishing; do not represent the pictured people as your staff or customers. Configure a public contact email in `.env` using `.env.example` to open a mail draft; without it, the form downloads a brief. Newsletter stores email in the browser only. Add a real contact and newsletter integration and real policies before going live. The motion graphics are CSS/SVG, not video assets; they pause off screen and support reduced motion.

## Verification
All JSX files were syntax-transpiled successfully. A Chromium preview using a locally available React 18.2 runtime passed the service modal, FAQ, carousel and contact-dialog smoke checks; 390px and 320px layouts had no horizontal overflow. The package registry was inaccessible in the build environment, so `npm install` and the actual Vite production build were not run here. Run those commands on your development machine.

## Version 2.0 — viewport and motion refinement
- Desktop header and hero form one minimum-100svh composition; normal-height desktops fit the image, card, buttons and trust row. Short viewports and mobile can scroll naturally rather than hiding content.
- Shared SVG arrow icon rotates counter-clockwise (up-left) on hover and keyboard focus, without spinning circular button backgrounds. Previous-story and back-to-top controls keep appropriate directional variants.
- Refined comparison table, responsive footer layout, larger brand wordmark, line-by-line hero entrance and eased/staggered scroll reveals. Reduced-motion preferences respected.
- Existing contact/newsletter demo behavior and illustrative assets/data retained.
