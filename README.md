# Zuri Clinics preview

Next.js 15, TypeScript, Tailwind v4. Golden Thread blueprint, mobile-first.
Inter Tight, Title Case, weight 600, -0.035em headings, 72/110 section spacing.
No bottom dock. One white-pill CTA per screen (navy text, small green WhatsApp glyph).
Hero: warm portrait, navy gradient scrim, 2-line clamp headline, white price line,
card deck held → spread on scroll → snap. Menu sheet navy, no gold outline.
Home has no calendar: Ready When You Are band → dedicated /book page
(calendar + preferred time, location, treatment, live ticket, WhatsApp send, FAQ).
All booking CTAs link to /book, preselect via ?location=ajah&treatment=Z-02.

Data contract: `src/content/clinic.ts` — IS_PREVIEW=true, verified prices only.
Unconfirmed items (addresses, hours, reviews, team, dermatologist/technology claims,
Laser peel, "Treatment from ₦70,000") are hidden or "shared on booking".

Preview photography in public/assets (alt: preview-stock-*), replace with clinic photos at launch.
Script wordmark is a preview stand-in for her logo file.

## Deploy (Netlify, static export)
`npm run build` outputs `out/`. Netlify: build command `npm run build`, publish `out`
(see netlify.toml), or drag `out/` onto app.netlify.com/drop.
Anonymous CLI preview: `npx netlify-cli deploy --prod --allow-anonymous --no-build --dir out`
(claim within 1 hour or it is removed; password-protected until claimed).
