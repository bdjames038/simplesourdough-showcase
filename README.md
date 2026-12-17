# 🥖 Simple Sourdough  
*A website built with Eleventy (11ty) and deployed via Azure Static Web Apps*

---

## 📋 Overview

**Simple Sourdough** is a clean, responsive website offering an irreverently humorous, no-nonsense guide for beginners to try their hand at making sourdough bread.

It demonstrates best practices in lightweight static web publishing, such as Markdown-based content, automated builds, and asset optimisation; all using cost-free, scalable services.

This project serves as a **skills showcase** in:

- Microsoft **Azure Static Web Apps (SWA)** hosting  
- Modern static site generation with **Eleventy (11ty)**  
- Automated **CI/CD pipelines** using GitHub Actions  
- Responsive front-end design without frameworks  
- Content organisation for performance and maintainability  
- DNS domain configuration

---

## 🧱 Core Stack

| Layer | Tool / Tech | Purpose |
|-------|--------------|---------|
| **Static Site Generator** | [Eleventy (11ty)](https://www.11ty.dev/) | Converts Markdown content into static HTML |
| **Hosting** | [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/) | Serverless deployment with GitHub Actions |
| **Language / Engine** | Nunjucks (templating) + Markdown | Layout templates and Markdown rendering |
| **Styling** | Pure CSS (mobile-first) | No frameworks; tuned manually for typography and spacing |
| **Source Control** | GitHub | Repo connected to Azure SWA for automatic deployments |

---

## 📂 Project Structure

```
src/
 ├── _includes/         → Layout templates (Nunjucks)
 ├── images/            → All site imagery
 │    ├── hero images   → Page headers
 │    ├── bread/        → Gallery groups
 │    ├── dough/
 │    ├── pizza/
 │    └── starter/
 ├── styles.css         → Global styles
 ├── favicon.svg        → Site icon
 ├── index.md           → Homepage
 ├── bread.md, pizza.md, starter.md … etc.
 └── gallery.md         → Dynamic grouped gallery page
```

---

## 🖼️ Gallery System  
**Dynamic, Grouped & Responsive**

The gallery automatically scans subfolders within `/src/images/` at build time.

- Each subfolder (e.g. `01bread`, `02pizza`, etc.) becomes a **gallery section** with its own heading.  
- Image order follows **numeric filename prefixes** (`01`, `02`, `03…`) for manual sequencing.  
- Folder names are auto-cleaned (e.g. `01bread` → *Bread*) for display.  
- Each image includes **auto-generated alt text** and **captions** for accessibility and SEO.

### 💡 Add New Images or Categories
1. Create a new subfolder under `src/images/` (numeric prefix determines order).  
2. Add `.jpg`, `.jpeg`, `.png`, `.webp`, or `.gif` files.  
3. Redeploy — Eleventy automatically regenerates the gallery.

### 🧩 Responsive Behaviour
- **Desktop:** Grid layout (auto-fit columns, hover zoom, subtle shadow).  
- **Mobile:** Single-column stacked layout for easy scrolling.  
- Captions appear as **overlay text on hover** (desktop) or **inline** (mobile).

---

## 🦴 Hero Image Handling

Each page supports an optional front-matter variable:

```yaml
heroImage: /images/...
```

**Features:**
- Top-aligned with soft box-shadow blending  
- Responsive scaling and cropping  
- Aspect-ratio handling for desktop and mobile  

💡 *Planned enhancement:* standardise hero images to consistent 16:6 or 21:9 ratios for a unified visual style.

---

## 📱 Responsive Design

**Fully mobile-first stylesheet (`styles.css`)** with:

- Flexible layouts using CSS Grid and Flexbox  
- Adaptive text scaling for headers and navigation  
- Optimised spacing rhythm for readability  
- Touch-friendly navigation that wraps neatly on small devices  

---

## 📖 Content Features

- Markdown-driven pages for simplicity and portability  
- `<details>` sections (used in glossary) for optional content reveal  
- Internal linking between recipes, equipment, and gallery sections  
- Site title doubles as a “Home” button for quick navigation  

---

## 🧠 Accessibility & SEO

- Descriptive `alt` text for all images  
- Semantic HTML with proper heading hierarchy  
- Lightweight CSS and minimal JavaScript  
- Favicon (`favicon.svg`) included via Eleventy passthrough  
- Ready for meta description, OpenGraph, and structured data extensions  

---

## ⚙️ Build & Deployment

### 🔧 Local Build
```bash
npm install
npx @11ty/eleventy --serve
```

### 🚀 Deployment
Push to the **main** branch — GitHub Actions automatically triggers an Azure SWA build and deployment from `_site/`.

**Output structure:**
```
_site/
 ├── index.html
 ├── gallery/
 ├── images/
 ├── styles.css
 ├── favicon.svg
 └── ...
```

---

## 🔮 Planned Phase 2 Enhancements

- ✅ SEO optimisation (meta tags, page titles, sitemap)  
- ✅ Image compression and next-gen formats (WebP/AVIF)  
- ✅ Affiliate linking for recommended equipment  
- ✅ Analytics integration  
- ✅ Recipe schema markup for rich Google results  
- ✅ Migration to App Service Plan for scalability
---

## 🌐 Live Site

**Deployed via:** *GitHub Actions* and *Microsoft Azure Static Web Apps*  
**Live site:** [www.simplesourdough.co.uk](https://www.simplesourdough.co.uk)
