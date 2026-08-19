# Khadija Asghar — Portfolio

A personal portfolio site with a code-editor inspired design, built with vanilla HTML, CSS, and JavaScript.

## Sections

- **Hero** — animated "code editor" intro
- **About** — background and current focus
- **Skills** — core stack, concepts, and technologies currently being learned
- **Projects** — featured projects, including the Amber Calculator
- **Resume** — education and experience timeline
- **Contact** — email, GitHub, and LinkedIn

## Features

- Fully responsive layout (mobile nav with toggle menu)
- Smooth scrolling between sections
- Scroll-triggered fade-in animations (IntersectionObserver)
- Hover effects on project cards, skill tags, and buttons
- Active nav-link highlighting based on scroll position
- Respects `prefers-reduced-motion` for accessibility

## Project structure

```
portfolio/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run it

Open `index.html` directly in a browser, or serve locally:

```bash
npx serve .
```

## Deploy

**GitHub Pages:**
1. Push this repo to GitHub.
2. Go to **Settings → Pages**.
3. Under "Branch", select `main` and `/ (root)`, then save.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

## License

Free to use and modify.
