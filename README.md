# Rachel Success — Premium Portfolio Website

A modern, conversion-focused portfolio website for graphic designers and creative brands. **No backend required** — fully static HTML, CSS, and JavaScript.

## Features

- Hero with animated background and CTAs
- About, Services, Portfolio (filterable + lightbox)
- Testimonials, Process timeline, Pricing packages
- Contact form (opens email client via `mailto:`)
- Floating WhatsApp button
- Dark / light mode toggle
- Sticky navigation, page loader, scroll animations
- Fully responsive (mobile-first)
- SEO meta tags
- Easy customization via `js/config.js`

## Quick Start

1. Open `index.html` in your browser, or use a local server:

```bash
npx serve .
```

2. Edit **`js/config.js`** to update brand info, colors, portfolio, pricing, and contact details.

3. Replace **`assets/logo.png`** and **`assets/favicon.png`** with your own logo files.

4. Add your photo as **`assets/hero-designer.jpg`** and update `hero.image` in config.

## Customization Guide

### Brand & Contact

Edit `SITE_CONFIG` in `js/config.js`:

| Field | Description |
|-------|-------------|
| `brand.name` | Business name |
| `brand.tagline` | Short tagline |
| `contact.email` | Email address |
| `contact.whatsapp` | WhatsApp number (digits only for links) |
| `contact.instagram` | Full Instagram URL |
| `contact.behance` | Full Behance URL |

### Colors

Default palette (black, white, gold) is in `css/styles.css` under `:root`. To switch:

- **Option 2 (Navy + Cyan):** Set `--color-accent: #06B6D4` and `--color-black: #111827`
- **Option 3 (Charcoal + Purple):** Set `--color-accent: #7C3AED` and `--color-black: #1E1E1E`

### Portfolio Images

Add items to `portfolio` array in config:

```js
{
  title: "Project Name",
  category: "flyers", // flyers | presentations | labels | brand | social
  description: "Short description",
  image: "assets/my-project.jpg"
}
```

### Pricing

Update the `pricing` array with your real prices and feature lists.

## File Structure

```
rachel-portifolio/
├── index.html          # Main page
├── css/
│   └── styles.css      # All styles
├── js/
│   ├── config.js       # ← Edit this for content
│   └── main.js         # Interactivity
├── assets/
│   ├── logo.png        # Brand logo (nav, footer, loader)
│   └── favicon.png     # Browser tab icon
└── README.md
```

## Deployment

Upload the entire folder to any static host:

- **Netlify** — drag & drop the folder
- **Vercel** — `vercel deploy`
- **GitHub Pages** — push to `gh-pages` branch
- **Cloudflare Pages** — connect repo

No build step required.

## Contact Form

The form uses `mailto:` — it opens the user's email app with a pre-filled message. For automated form handling later, you can integrate Formspree, Netlify Forms, or similar without changing the design.

---

**Rachel Success** — Premium graphic design that converts.
