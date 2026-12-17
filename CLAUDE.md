# Simple Sourdough – notes for Claude Code

Eleventy 3 site (simplesourdough.co.uk), deployed to Azure Static Web Apps by GitHub Actions on every push to `main`.
Images are optimised at build time by `eleventyImageTransformPlugin` (see `.eleventy.js`): write a plain `<img src="/images/...">`
and the build emits avif/webp/jpeg srcsets into `/img/`. Originals in `src/images/` are NOT published (only `og-index.jpg` is copied as-is).

## "Add the new gallery photos"

The user drops JPEGs into `src/images/gallery/_inbox/` (gitignored, never published) and asks you to add them.
Photos are data-driven: `src/_data/gallery.json` -> "Latest photos" section on `/gallery/`. **Never edit templates for this.**

1. Run `npm run gallery:prep`. It auto-rotates, strips ALL metadata (GPS!), caps at 2400px, saves q85 JPEG,
   moves the file to `src/images/gallery/` as `YYYY-MM-DD-<name>.jpg`, and adds an entry to `gallery.json`
   (newest first) with an empty `alt`. Camera-style names (IMG_1234) become `<date>-photo-<time>.jpg`.
   If it reports nothing in the inbox, tell the user and stop.
2. Open each new image (Read the file in `src/images/gallery/`) and, in `gallery.json`:
   - Write `alt`: what the bread/starter/etc. actually looks like (crumb, crust, rise, jar, ...). Plain English,
     under ~125 characters, no "image of" / "photo of". Never leave it empty.
   - Add a short `caption` only if one is obvious; otherwise leave `""`.
   - Give generic filenames a descriptive one: `npm run gallery:rename -- <current-filename.jpg> <short-description>`
     (e.g. `day-6-starter-jar`). This keeps the date prefix and updates `gallery.json`.
   - **Show the user the filenames, alt text and captions and wait for approval/tweaks before committing.**
3. `npx @11ty/eleventy` locally. It must build with no `[gallery] WARNING` about missing alt text.
4. Commit `src/images/gallery/` + `src/_data/gallery.json` as "Add N gallery photos" and push to `main`
   (that deploys). Never commit anything from `_inbox/`.

Notes: only JPEG/PNG are accepted (HEIC is skipped with a warning; ask the user to export as JPEG).
The older gallery groups (numbered folders under `src/images/`) are separate and still filename-driven; leave them alone.
Full human instructions: `docs/ADDING-GALLERY-IMAGES.md`.
