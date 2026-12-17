// Gallery photo prep. See docs/ADDING-GALLERY-IMAGES.md.
//
//   npm run gallery:prep                         process everything in the inbox
//   npm run gallery:rename -- <file> <new-slug>  give an already-added photo a descriptive name
//
// For each inbox photo: auto-rotate from EXIF, strip ALL metadata (incl. GPS),
// cap long edge at 2400px, save as q85 JPEG, rename, move into src/images/gallery/,
// and add an entry to src/_data/gallery.json (newest first).
import sharp from "sharp";
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync, renameSync, unlinkSync } from "node:fs";
import { join, extname, basename } from "node:path";

const GALLERY_DIR = "src/images/gallery";
const INBOX = join(GALLERY_DIR, "_inbox");
const DATA_FILE = "src/_data/gallery.json";
const MAX_EDGE = 2400;
const QUALITY = 85;

const loadData = () => (existsSync(DATA_FILE) ? JSON.parse(readFileSync(DATA_FILE, "utf8")) : []);
const saveData = (d) => {
  d.sort((a, b) => (b.taken || b.date).localeCompare(a.taken || a.date));
  writeFileSync(DATA_FILE, JSON.stringify(d, null, 2) + "\n");
};

// Minimal EXIF reader: DateTimeOriginal (Exif IFD) or DateTime (IFD0), returns "YYYY-MM-DDTHH:MM:SS".
function exifDate(buf) {
  try {
    const t = buf.subarray(6);
    const le = t.toString("latin1", 0, 2) === "II";
    const u16 = (o) => (le ? t.readUInt16LE(o) : t.readUInt16BE(o));
    const u32 = (o) => (le ? t.readUInt32LE(o) : t.readUInt32BE(o));
    const find = (ifd, tag) => {
      const n = u16(ifd);
      for (let i = 0; i < n; i++) {
        const e = ifd + 2 + i * 12;
        if (u16(e) === tag) return e;
      }
    };
    const ascii = (e) => t.toString("latin1", u32(e + 8), u32(e + 8) + u32(e + 4) - 1);
    const ifd0 = u32(4);
    let e;
    const sub = find(ifd0, 0x8769);
    if (sub) e = find(u32(sub + 8), 0x9003);
    const s = e ? ascii(e) : find(ifd0, 0x0132) ? ascii(find(ifd0, 0x0132)) : null;
    const m = s && s.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);
    return m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}` : null;
  } catch {
    return null;
  }
}

const slugify = (s) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

// Camera-style names (IMG_1234, DSC01234, PXL_2026..., UUIDs) say nothing; treat as generic.
const isGeneric = (slug) =>
  !slug || /^(img|dsc|dscn|pxl|mvimg|image|photo|pic)?-?\d[\d-]*$/.test(slug) || /^[0-9a-f-]{20,}$/.test(slug);

function uniqueName(base, taken) {
  let name = `${base}.jpg`, n = 2;
  while (taken.has(name) || existsSync(join(GALLERY_DIR, name))) name = `${base}-${n++}.jpg`;
  return name;
}

async function prep() {
  const data = loadData();
  const used = new Set(data.map((d) => d.file));
  const files = readdirSync(INBOX).filter((f) => !f.startsWith(".")).sort();
  if (!files.length) return console.log("Inbox is empty - nothing to do.");

  const added = [];
  for (const f of files) {
    const src = join(INBOX, f);
    if (!/\.(jpe?g|png)$/i.test(f)) {
      console.warn(`SKIP ${f}: only JPEG/PNG supported (export HEIC photos as JPEG first). Left in inbox.`);
      continue;
    }
    const meta = await sharp(src).metadata();
    const taken = (meta.exif && exifDate(meta.exif)) || new Date(statSync(src).mtime).toISOString().slice(0, 19);
    const date = taken.slice(0, 10);
    const slug = slugify(basename(f, extname(f)));
    const desc = isGeneric(slug) ? `photo-${taken.slice(11, 19).replace(/:/g, "")}` : slug;
    const file = uniqueName(`${date}-${desc}`, used);

    // Output has no metadata at all unless explicitly requested - that is what strips GPS.
    await sharp(src)
      .rotate() // apply EXIF orientation to the pixels
      .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(join(GALLERY_DIR, file));
    unlinkSync(src);
    used.add(file);
    data.push({ file, date, taken, alt: "", caption: "" });
    added.push(file);
    console.log(`OK   ${f}  ->  ${file}`);
  }
  if (added.length) saveData(data);
  console.log(`\n${added.length} photo(s) added. Entries with empty "alt" in ${DATA_FILE} still need alt text.`);
}

function rename(oldFile, slug) {
  const data = loadData();
  const item = data.find((d) => d.file === basename(oldFile));
  if (!item) return console.error(`Not in ${DATA_FILE}: ${oldFile}`), process.exit(1);
  const clean = slugify(slug);
  if (!clean) return console.error("Empty slug"), process.exit(1);
  const file = uniqueName(`${item.date}-${clean}`, new Set(data.map((d) => d.file)));
  renameSync(join(GALLERY_DIR, item.file), join(GALLERY_DIR, file));
  console.log(`${item.file}  ->  ${file}`);
  item.file = file;
  saveData(data);
}

const [cmd, a, b] = process.argv.slice(2);
if (cmd === "--rename") rename(a, b);
else await prep();
