# Adding photos to the gallery

## With Claude Code (normal way)

1. Copy your JPEGs (straight off the phone, any filename) into `src/images/gallery/_inbox/`.
2. Tell Claude: **"add the new gallery photos"**.
3. Claude will process them, write alt text and captions, and show them to you. Approve or tweak.
4. Claude builds, commits ("Add N gallery photos") and pushes. GitHub Actions deploys the site in a minute or two.

The inbox is gitignored and never published, so raw phone photos (which contain your location) never reach GitHub or the site.

## By hand

```sh
cp ~/Pictures/*.jpg src/images/gallery/_inbox/
npm run gallery:prep
```

This rotates each photo correctly, **removes all metadata including GPS**, shrinks it to max 2400px, renames it
(`2026-11-25-photo-140311.jpg`) and adds an entry to `src/_data/gallery.json`, newest first.

Then edit `src/_data/gallery.json`:

- `alt` (required): plain-English description under ~125 characters, e.g. `"Sliced sandwich loaf with an open, even crumb and a dark crust"`.
- `caption` (optional): short text shown over the photo. Leave `""` for none.
- Optionally give it a nicer filename: `npm run gallery:rename -- 2026-11-25-photo-140311.jpg day-6-starter-jar`

Check and deploy:

```sh
npx @11ty/eleventy      # should print no "[gallery] WARNING" about missing alt text
git add src/images/gallery src/_data/gallery.json
git commit -m "Add N gallery photos"
git push
```

Safe to re-run `npm run gallery:prep`: it only touches files in the inbox. HEIC files are skipped (export as JPEG first).
To remove a photo, delete its entry from `gallery.json` and its file from `src/images/gallery/`.
