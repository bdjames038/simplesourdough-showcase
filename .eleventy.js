import { readdirSync, readFileSync } from "node:fs";
import { join, basename } from "node:path";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // --- Passthrough static assets ---
  // Originals in src/images are NOT copied to the output; the image transform
  // below emits resized avif/webp/jpeg variants into /img/ instead.
  // og-index.jpg is the exception: social crawlers need one plain JPEG at a
  // stable URL (referenced from a <meta> tag, which the transform can't reach).
  eleventyConfig.addPassthroughCopy({ "src/images/og-index.jpg": "images/og-index.jpg" });
  eleventyConfig.addPassthroughCopy("src/styles.css");
  eleventyConfig.addPassthroughCopy("src/favicon.svg");
  eleventyConfig.addPassthroughCopy("src/nav.js");
  eleventyConfig.addPassthroughCopy("src/lightbox.js");
  eleventyConfig.addPassthroughCopy("src/staticwebapp.config.json");

  // --- Image optimisation: rewrites every <img> in the built HTML to <picture>
  // with avif/webp/jpeg srcsets, width/height, and lazy/async defaults.
  // Per-image overrides: loading, fetchpriority, sizes, eleventy:widths, eleventy:ignore.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["avif", "webp", "jpeg"],
    widths: [400, 800, 1200, 1600],
    urlPath: "/img/",
    outputDir: "./_site/img/",
    htmlOptions: {
      imgAttributes: {
        loading: "lazy",
        decoding: "async",
        sizes: "(min-width: 800px) 800px, 100vw"
      }
    }
  });

  // --- Warn at build time about gallery photos that still have no alt text ---
  eleventyConfig.on("eleventy.before", () => {
    try {
      const data = JSON.parse(readFileSync("src/_data/gallery.json", "utf8"));
      const missing = data.filter(d => !d.alt || !d.alt.trim());
      if (missing.length) console.warn(`[gallery] WARNING: ${missing.length} photo(s) have no alt text: ${missing.map(m => m.file).join(", ")}`);
    } catch {}
  });

  // --- Global data: current year, evaluated at build time (used in footer) ---
  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  // --- Flat image collection (optional, used for hero images etc.) ---
  eleventyConfig.addCollection("images", () => {
    const root = "src/images";
    const files = readdirSync(root);
    return files
      .filter(f => /\.(jpe?g|png|webp|gif)$/i.test(f))
      .map(f => ({
        url: `/images/${f}`,
        alt: f.replace(/\.[^.]+$/, "").replace(/[-_]/g, " ")
      }));
  });

  // --- Grouped image collection for gallery ---
  eleventyConfig.addCollection("imageGroups", () => {
    const root = "src/images";
    const folders = readdirSync(root, { withFileTypes: true })
      .filter(d => d.isDirectory() && d.name !== "gallery") // "gallery" is rendered from src/_data/gallery.json
      .map(d => d.name);

    const groups = [];

    for (const folder of folders) {
      const folderPath = join(root, folder);
      const files = readdirSync(folderPath).filter(f =>
        /\.(jpe?g|png|webp|gif)$/i.test(f)
      );

      // Clean display name: remove numeric prefixes like 01-, 02_ etc.
      const cleanFolderName = folder.replace(/^\d+[-_]?/, "");

      const images = files.map(file => {
        const cleanName = basename(file, file.substring(file.lastIndexOf(".")))
          .replace(/^\d+[-_]?/, "")
          .trim();
        return {
          url: `/images/${folder}/${file}`,
          alt: cleanName,
          caption: cleanName
        };
      });

      groups.push({ name: cleanFolderName, images });
    }

    return groups;
  });

  // --- Directory and template settings ---
  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk", "html"]
  };
}
