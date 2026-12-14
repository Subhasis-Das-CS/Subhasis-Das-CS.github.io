# π Pi & Pixels — Live Production Build (`piandpixels.in`)

[![Live Site](https://img.shields.io/badge/Live_Site-piandpixels.in-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white)](https://piandpixels.in/)
[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-181717?style=for-the-badge&logo=github&logoColor=white)](https://pages.github.com/)

> **Production Deployment Repository** — This repository/branch contains the compiled static build (`dist/`) served live at **[https://piandpixels.in/](https://piandpixels.in/)**.  
> Files here are auto-generated from the source repository during build and deployment. **Do not edit compiled files directly.**

---

## Live Links

| Section | URL | Description |
| :--- | :--- | :--- |
| **Academy Home** | [piandpixels.in](https://piandpixels.in/) | Main website, courses, ICSE board results & admission inquiry |
| **Student Portal** | [piandpixels.in/#/portal](https://piandpixels.in/#/portal) | Google Sign-In portal for MCQs, Timed Digital Tests, Videos & Local/Global Leaderboards |
| **Study Hub (Notes)** | [piandpixels.in/#/notes](https://piandpixels.in/#/notes) | Free chapter-wise ICSE & ISC Computer Science notes (Classes 8–12) |
| **School Admissions** | [piandpixels.in/school.html](https://piandpixels.in/school.html) | Dedicated enrollment landing page for school batches |
| **Sitemap** | [piandpixels.in/sitemap.xml](https://piandpixels.in/sitemap.xml) | Search engine sitemap covering static SEO routes |

---

## What's Inside This Build

- **`index.html` & `assets/`** — Minified React + Tailwind CSS production bundles built with Vite.
- **`CNAME`** — Custom domain configuration pointing GitHub Pages to `piandpixels.in`.
- **`school.html`** — Standalone admission campaign entry point.
- **Pre-rendered SEO Pages & `sitemap.xml`** — Static HTML routes generated during the build step for fast indexing across ICSE/ISC topics and chapters.
- **`favicon.png`** — Brand icon assets.

---

## About Pi & Pixels

**Pi & Pixels — Academy of Computer Science**, founded by **Subhasis Das** (Shyamnagar, West Bengal), trains students from **ICSE / ISC (Classes VI–XII)** and **CBSE (Classes IX–XII)** through **University Computer Science (B.Tech, BCA, MCA, B.Sc CS), AI, and Data Science**.

The live platform includes:
- **Interactive MCQ Practice Arena** with Mistake Bank, bookmarks, and instant explanations
- **Timed Digital Test Engine** with countdown timer, tab-switch tracking, and solution review
- **Dual Leaderboards** featuring both class-filtered **Local Ranks** and platform-wide **Global Ranks**
- **Class-Filtered Video & Resource Hub** plus an integrated **Admin Command Center**

---

## Deployment Workflow

Updates to this repository are published automatically from the main source codebase:

```bash
npm run build
npm run deploy
```

Running `npm run build` compiles the Vite production bundle and regenerates all static SEO pages and `sitemap.xml` before publishing the `dist/` output to GitHub Pages.

---

## Contact

- **Founder & Instructor:** Subhasis Das
- **Website:** [https://piandpixels.in/](https://piandpixels.in/)
- **Email:** piandpixels@gmail.com
- **Location:** Indradeep, Pincol, Shyamnagar, West Bengal
- **Social:** [Instagram (@piandpixelscs)](https://www.instagram.com/piandpixelscs/) • [Facebook (/piandpixels)](https://www.facebook.com/piandpixels)

---

&copy; Pi & Pixels — Academy of Computer Science. All rights reserved.