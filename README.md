# Personal Developer Portfolio

A premium, fully responsive personal portfolio built with **HTML5, CSS3 and vanilla JavaScript only**.
No backend, no database, no build step and no frameworks. It runs as a static site on **GitHub Pages**.

## Project structure

```
├── index.html          # All page content and sections
├── css/style.css       # Styles: dark theme, green accents, responsive layout
├── js/script.js        # Interactions + the CONFIG block with your personal details
├── images/
│   ├── profile.jpg     # Your profile photo (currently a placeholder)
│   ├── subsidy.png     # Project screenshots (currently illustrative mockups)
│   ├── salesmultiplier.png
│   └── brightfitness.png
├── favicon.ico
└── README.md
```

## 1. Personalise the site

### Your details (one place)
Open `js/script.js`. At the top is the `CONFIG` object:

```js
const CONFIG = {
  name: "Miracle",
  email: "you@example.com",
  whatsappNumber: "2340000000000",   // digits only, with country code, no "+"
  whatsappMessage: "Hi! I came across your portfolio and would love to connect.",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
  university: "University of Nigeria Nsukka",
  graduationYear: "Graduation Year",
  projects: {
    subsidy: "",          // Google Play Store URL
    salesmultiplier: "",  // Shopify App Store URL
    brightfitness: "",    // Live website URL
  },
};
```

Your name, initials, email, WhatsApp link, social links, university, graduation year and project links
are all applied from here automatically. A project link left as `""` shows a **"Link coming soon"** button
instead of a broken link.

### SEO text in `index.html`
Search engines read the HTML before JavaScript runs, so if you change your name, also update it in the `<head>`
of `index.html` (the `<title>`, `description`, `author` and `og:` tags).

### Images
Replace the files in `images/` with your own, **keeping the same file names**:

| File | Recommended size |
|---|---|
| `profile.jpg` | Portrait, about 520 × 620 px or larger (5:6 ratio) |
| `subsidy.png`, `salesmultiplier.png`, `brightfitness.png` | 1200 × 800 px (3:2 ratio) |

Compress images (for example with [Squoosh](https://squoosh.app)) to keep the site fast.

### Project technology tags
The tags on each project card are in `index.html` (look for `<ul class="tags">`). Update them to match
the exact stack you used for each project.

## 2. Run it locally

Just open `index.html` in a browser, or for the closest match to GitHub Pages use VS Code's
**Live Server** extension, or run:

```bash
python3 -m http.server 8000
```

then visit `http://localhost:8000`.

## 3. Publish on GitHub Pages

1. Create a new repository on GitHub (for example `portfolio`). Make it **Public**.
2. Upload these files to the root of the repository, either by dragging them into the GitHub web
   page (**Add file → Upload files**) or with Git:

   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/REPOSITORY-NAME.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **Deploy from a branch**.
5. Set **Branch** to `main` and folder to `/ (root)`, then click **Save**.
6. Wait a minute or two, then refresh the Pages settings. Your site will be live at:

   ```
   https://YOUR-GITHUB-USERNAME.github.io/REPOSITORY-NAME/
   ```

> Tip: name the repository `YOUR-GITHUB-USERNAME.github.io` and the site will be served at
> `https://YOUR-GITHUB-USERNAME.github.io/` with no repository name in the URL.

All asset paths are relative (`css/style.css`, `images/...`), so the site works in either location.
To update the live site later, push new commits to `main`; GitHub Pages redeploys automatically.

## How the contact form works

There is no server, so the form never stores or silently "sends" anything:

- **Send via Email** validates the fields, then builds a `mailto:` link that opens the visitor's email
  app with your address, subject and message pre-filled. They press Send in their email app.
- **Send via WhatsApp** validates the fields, then opens `wa.me` with the message pre-filled.

The visitor needs an email app configured on their device for the mailto option; the success message
also shows your email address (with a copy button) as a fallback.

## Features

- Responsive layout for phones, tablets, laptops and desktops
- Animated mobile menu (closes on link click or Escape)
- Smooth scrolling and active navigation highlighting
- Scroll-reveal animations, hover effects and 3D tilt on project cards
- Expandable project feature lists
- Back-to-top button with scroll progress ring
- Automatic copyright year
- Semantic HTML, skip link, keyboard focus styles, ARIA attributes
- Respects `prefers-reduced-motion`
- Lazy-loaded images and SEO / Open Graph metadata
