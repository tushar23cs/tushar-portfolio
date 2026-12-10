# Tushar Chaudhary — SEO & Performance Marketing Portfolio

Personal portfolio website for **Tushar Chaudhary**, a Digital Marketing Executive based in Jaipur, India specializing in SEO, Technical SEO, Local SEO, Google Ads, Meta Ads, GEO, and AEO.

## Project Structure

```text
tushar-portfolio/
├── index.html                  # Semantic HTML5 layout and static sections
├── style.css                   # Design tokens, dark/purple theme, bento grids, animations, and responsive breakpoints
├── script.js                   # Dynamic rendering, official brand logo cards, scroll reveals, and mobile menu logic
├── assets/
│   └── images/
│       ├── favicon.svg         # Custom SVG favicon
│       └── logos/              # Official brand logos for all 10 client websites
│           ├── purewood-india.svg
│           ├── purewood-us.webp
│           ├── sandcolour.png
│           ├── boon-doors.png
│           ├── divena-world.png
│           ├── chisel-drop.png
│           ├── jaipur-engineering-college.png
│           ├── agrasen-college.png
│           ├── medical365.png
│           └── leads365.png
└── README.md                   # Documentation & GitHub Pages deployment guide
```

## Key Features

- **Dark SaaS & Purple Glow Aesthetic**: `#000000` canvas, `#140b27` deep purple card surfaces, `#9855ff` accents, translucent glassmorphism buttons, subtle radial glows, and `Inter` typography.
- **Smooth Entrance & Scroll Animations**: Staggered hero reveals, 5-layer isometric card stack with subtle desktop parallax, continuous client ticker, animated technical SEO code-scan and pixel-grid stages, hover glow illumination, and `IntersectionObserver` scroll reveals with full `prefers-reduced-motion` support.
- **Official Brand Logos**: All 10 live client websites feature their authentic downloaded brand logos stored locally in `assets/images/logos/` using `object-fit: contain`, balanced padding, accessible `alt` text, and `error` fallback handling.
- **Responsive Across Devices**: Dedicated layouts for Desktop (`>= 1200px`), Tablet (`810px – 1199.98px`), and Mobile (`<= 809.98px`, including an accessible mobile navigation drawer).

## Running Locally

Because this is a pure static site with no build step, you can run it locally using any static server or by opening `index.html` directly:

```bash
# Option 1: Python HTTP server
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## Deploying to GitHub Pages

1. **Create a GitHub Repository**:
   - Sign in to [GitHub](https://github.com) and click **New repository**.
   - Name it (for example, `tushar-portfolio` or `<your-username>.github.io`), choose **Public**, and click **Create repository**.

2. **Upload All Files**:
   - Either click **Add file -> Upload files** on GitHub and upload `index.html`, `style.css`, `script.js`, `README.md`, and the entire `assets/` folder (keeping the directory structure intact), **or** push via Git from your local `tushar-portfolio` folder:
     ```bash
     git add index.html style.css script.js assets README.md
     git commit -m "Deploy redesigned Tushar Chaudhary portfolio with official brand logos"
     git branch -M main
     git remote add origin https://github.com/<your-username>/<your-repo>.git
     git push -u origin main
     ```

3. **Enable GitHub Pages**:
   - Go to your repository on GitHub and open **Settings -> Pages**.
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.

4. **Publish & Verify**:
   - Wait 1–2 minutes for GitHub Pages to build. Your live site URL will appear at the top of **Settings -> Pages** (e.g. `https://<your-username>.github.io/<your-repo>/`).
   - Open the published URL on desktop and mobile to verify all 10 project logos, external links, and the resume download button.
