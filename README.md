# Zara Skincare

Botanical skincare website for **Zara Skincare**, a Pakistani brand. Static, dependency-free and responsive.

## Run
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Structure
```
index.html        Page markup (all sections)
css/style.css     Design tokens, layout, animations, responsive rules
js/main.js        Products, bag (localStorage), search, carousel, scroll effects
assets/img/       Optimised photos (Unsplash)
docs/             Design comparison with the reference video
```

## Features
- Glass pill navigation that turns solid after the hero
- Product carousel with variant swatches, live PKR pricing, search filter
- Slide-in bag drawer with quantity controls, subtotal and toast messages
- Scroll-driven story card, word-by-word text reveal, gallery drift, review marquee with count-up rating
- Newsletter validation, mobile menu, reduced-motion support

Fonts: Bricolage Grotesque (headings), Plus Jakarta Sans (body), DM Serif Display Italic (accents & logo) via Google Fonts.
