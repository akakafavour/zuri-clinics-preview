# Zuri Clinics preview

Next.js static export. Build: `npm run build`, publish `out` (Netlify, see netlify.toml).

## Images — upload these 11 files to the repo root
Binary files cannot go through the Muse GitHub connector, so upload them once
via GitHub web upload (Add file → Upload files) into the repository root,
keeping these exact names. The build script copies them into `public/images/`
before building, so Netlify resolves `/images/...` automatically.

- hero.jpg — home hero / Melanin Glow
- clinician.jpg — nav overlay / About
- consultation.jpg — consultation card
- facial.jpg — facials / Melanin Glow
- injectables.jpg — Botox & fillers / PDO
- hair.jpg — hair transplant
- room.jpg — body & wellness / Why Zuri band / About
- products.jpg — fat dissolving / offer texture
- map.jpg — locations map (Ajah / Dawaki labels are HTML)
- footer-wave.jpg — footer panoramic / contact banner
- strip.jpg — final CTA photo strip

Until these are uploaded, the deployed site will show broken images.
Uploading them triggers a fresh Netlify deploy automatically.
