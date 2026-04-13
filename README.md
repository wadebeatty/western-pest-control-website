# Western Pest Control - Professional Website

A modern, responsive marketing website for Western Pest Control serving Southern Utah (St. George, Washington, Hurricane, Ivins, Santa Clara, Cedar City).

## Features

✅ **Professional Design** — Modeled after altapestcontrol.com, with Southern Utah focus
✅ **Full Responsive** — Mobile-first design, works on all devices
✅ **Fast & Lightweight** — Pure HTML/CSS/JS, no frameworks
✅ **Real Reviews** — 8 customer testimonials with staff photos
✅ **Interactive FAQ** — Smooth accordion with animations
✅ **Trust Signals** — 1,600+ Google reviews, 5-star rated, same-day service
✅ **Scorpion Specialists** — Southern Utah's biggest pest control challenge

## Sections

1. **Top Bar** — Phone, service areas, careers
2. **Header/Nav** — Sticky navigation, mobile hamburger menu
3. **Hero** — Headline, badge, CTAs, stats
4. **Highlights** — 4 trust signals
5. **Brand Statement** — "Here for Good" with photo grid
6. **Services** — 4 main service offerings (General Pest, Scorpion, Rodent, Mosquito/Wasp)
7. **Get a Free Quote CTA** — Phone & email CTAs
8. **How It Works** — 4-step process with guarantee badge
9. **Reviews** — 8 testimonials with real staff photos
10. **Pest Library** — 6 Southern Utah pests
11. **FAQ** — 7 common questions
12. **Footer** — Full multi-column layout

## Tech Stack

- HTML5
- CSS3 (no preprocessor, vanilla)
- Vanilla JavaScript (mobile nav, FAQ accordion, scroll animations)
- Google Fonts (Poppins, Inter)

## Files

- `index.html` — Main HTML structure
- `styles.css` — All styling (25KB, responsive)
- `script.js` — Mobile nav, FAQ accordion, animations
- `images/staff/` — Staff photos (Austin, Scott, Silver, Chris, Adam)

## Colors

- Primary: `#1a3a2e` (Deep Forest Green)
- Accent: `#c9a84c` (Gold)
- Text: `#1a2e1f` (Dark Green)
- Backgrounds: White, `#f5f7f5` (Light Gray), `#2d5a45` (Mid Green)

## Deploy

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --dir=. --prod
```

### GitHub Pages
```bash
git remote add origin https://github.com/YOUR_ORG/western-pest-control-website.git
git push -u origin main
# Then enable GitHub Pages in repo settings
```

### Vercel
```bash
npm install -g vercel
vercel
```

### Basic Server (Local Testing)
```bash
python3 -m http.server 8000
# Visit http://localhost:8000
```

## Customization

- **Phone Number**: (435) 632-1400 — appears as `tel:` links throughout
- **Service Areas**: St. George, Washington, Hurricane, Ivins, Santa Clara, Cedar City
- **Contact Email**: info@wpest.com (update in footer/CTAs)
- **Colors**: Edit `:root` in `styles.css`
- **Staff Photos**: Replace/add images in `images/staff/`

## Performance

- **No dependencies** — loads instantly
- **Mobile optimized** — responsive grid, touch-friendly buttons
- **Accessibility** — semantic HTML, proper contrast, ARIA labels
- **SEO ready** — meta tags, headings structure, fast load

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari (iOS 14+)

---

**Built for Western Pest Control**
Serving Southern Utah since 2010+
