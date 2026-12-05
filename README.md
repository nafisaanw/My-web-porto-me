# BLOOM 3.0 — Release candidate

A complete Vite + React + TypeScript project, based on BLOOM 2.8 with the existing portfolio, photo gallery, certificates and research case studies preserved.

## Local test
Open this extracted folder in VS Code, not just a single HTML file. Use Node.js 22 (LTS release line).

```sh
npm install
npm run dev
npm run build
npm run preview -- --host
```

If the build fails, do not deploy until the error is resolved. Check the production preview on desktop and a phone (same Wi-Fi). Test all navigation, project dialogs, image galleries, filters, swipe, certificate previews, CV folder, social links, and `/404.html`. On the deployed site also test a nonexistent path. The 404.html is a static custom error page; hosting behavior must be confirmed after deployment.

## Deploy with Vercel
Create a GitHub repository containing the extracted project contents (not the ZIP). Import it at https://vercel.com/new. Framework: Vite. Root: repository root. Build command: `npm run build`. Output: `dist`. No secrets are required. Deploy after local checks pass. Alternatively, use `npx vercel` in the project folder and `npx vercel --prod` after checking the preview.

Set `SITE_URL` to the actual production origin in Vercel's environment variables and redeploy if the social preview uses a relative URL; the Vite config also attempts to use Vercel's production URL environment variable. No canonical URL is fabricated. Use LinkedIn Post Inspector to check the preview after deployment.

## Before sharing publicly
- Confirm permission to publish group photographs, organization designs and third-party imagery, including the fan poster. Remove any confidential product information and any unwanted certificate QR codes or personal details from public materials. Original gallery files have been preserved, not altered.
- Confirm the CV folder is accessible to signed-out visitors and contains only intended public documents. Verify personal social links and replace the Yugma LinkedIn search link with the official company URL when known.
- Three reference photographs and Google Fonts are still externally hosted; confirm they load and retain the existing attribution. If needed, obtain licensed local copies. The fallback for a failed photo is text, not generated imagery.
- Confirm project status and research title descriptions are current. The research visuals are references, not research results. Do not treat marketing figures visible on the Yugma screenshot as verified outcomes.

## Verification performed here
All 29 gallery images decode correctly and match the original BLOOM 2.8 files byte-for-byte. TSX/TS transpilation syntax diagnostics: zero. The complete dependency install/build and React rendering could not be executed here because registry.npmjs.org DNS access failed; external photo downloads also failed for DNS reasons. No deployment has been made. This package is a release candidate, not a tested production build.
