# Agil Prasetyo - Software Engineer Portfolio

Personal portfolio website of **Agil Prasetyo**, built as a lightweight static multipage web application targeting global remote engineering roles across full-time and contract engagements (Full-Stack Web Applications, Enterprise Systems, Workflow Automation, and IoT Telemetry).

**Live Site:** [agilprasetyo.vercel.app](https://agilprasetyo.vercel.app)  
**GitHub:** [github.com/agilPrasetyo](https://github.com/agilPrasetyo)

---

## Pages & Overview

- `index.html` - Hero section, Remote Readiness Strip, Core Capabilities, Technical Stack, Recent Work preview, Engineering Experience & Education, Testimonials, and Contact section.
- `about.html` - Engineering overview, Core Technical Competencies, chronological Work Experience & Education timeline, and recruiter CTAs.
- `portfolio.html` - Selected Engineering Case Studies (6 projects with tech stack pills, Problem & Solution summaries, editable Impact lines, and Demo/Repo links).
- `portfolio-details.html` - Dynamic single case study view powered by `?project=<slug>` query routing with previous/next project navigation.
- `contact.html` - Remote availability details, location & timezone (`UTC+7`), and a static-friendly inquiry form wired to `mailto:` and GitHub links.

---

## Tech Stack & Architecture

- **Frontend:** Static HTML5, CSS3 (Bootstrap grid, `assets/css/main.css`, and custom modular overrides in `assets/css/profile-custom.css`), Vanilla JavaScript (`assets/js/profile-custom.js`).
- **Centralized Data Layer:** Plain JS data modules (`assets/data/profile.js` and `assets/data/projects.js`) loaded directly in the browser with no bundler or build step required.
- **Navigation & UX:** Cross-document `@view-transition` fade navigation, hover/touch and idle page prefetching, custom inline SVG wordmark (`agil.`) supporting light/dark modes, and responsive 2x2 mobile grid layouts.
- **Deployment:** Hosted on Vercel with automatic deployments from the `main` branch.

---

## Project Structure

```text
.
├── index.html                  # Home page
├── about.html                  # About & experience timeline
├── portfolio.html              # 6 mini case studies
├── portfolio-details.html      # Dynamic project case study view (?project=slug)
├── contact.html                # Remote contact & inquiry form
└── assets/
    ├── css/
    │   ├── main.css            # Base template styles
    │   └── profile-custom.css  # Custom recruiter-focused components & responsive overrides
    ├── data/
    │   ├── profile.js          # Centralized CV, GitHub, LinkedIn, Email configuration
    │   └── projects.js         # Centralized 6 portfolio case studies
    ├── fonts/                  # Local icon fonts (FontAwesome, Remixicon)
    ├── images/
    │   ├── logo/               # Wordmark SVG (agil-wordmark.svg) & favicon (logo_revisi.png)
    │   ├── portfolio/          # Project screenshots
    │   └── ...                 # Section illustrations, avatars, shapes, icons
    └── js/
        ├── main.js             # Template UI & plugin initialization
        └── profile-custom.js   # Profile hydration, portfolio rendering, form & prefetching
```

---

## Customization Guide

All shared links and portfolio content can be updated from two files without touching any HTML markup:

### 1. Profile & Contact Links (`assets/data/profile.js`)

Edit `window.AGIL_PROFILE` to update header, hero, contact, and footer links across every page:

```js
window.AGIL_PROFILE = {
    NAME: "Agil Prasetyo",
    ROLE_TITLE: "Software Engineer",
    CV_DOWNLOAD_URL: "/cv-agil-prasetyo.pdf",
    GITHUB_URL: "https://github.com/agilPrasetyo",
    LINKEDIN_URL: "https://linkedin.com/in/YOUR_LINKEDIN_USERNAME",
    EMAIL: "agil40728@gmail.com",
    ENGAGEMENT: "Full-Time / Contract · Remote",
    TIMEZONE: "UTC+7 (Flexible Global Overlap)"
};
```

*(Place your CV PDF file at the repository root as `cv-agil-prasetyo.pdf` or update `CV_DOWNLOAD_URL` to an external link.)*

### 2. Portfolio Case Studies (`assets/data/projects.js`)

Edit `window.AGIL_PROJECTS` to update project titles, tech stack pills, `problemSolution`, `impact` metrics, `demoUrl`, `repoUrl`, or toggle which items appear on the Home preview via `featuredOnHome: true`.

---

## Running Locally

Because this site uses static HTML, CSS, and Vanilla JS with no build step, serve the root directory with any static file server (recommended so clean transitions and prefetching behave like production):

```bash
# Using Node.js
npx serve .

# Or using Python
python -m http.server 8000
```

Then open `http://localhost:3000` (for `serve`) or `http://localhost:8000` in your browser.

---

## Contact

- **Email:** agil40728@gmail.com
- **GitHub:** [https://github.com/agilPrasetyo](https://github.com/agilPrasetyo)
