# The Melt Ritual – website

A responsive website for The Melt Ritual, a handmade skincare, herbal haircare, candle and décor brand.
Built with HTML5, CSS3 and vanilla JavaScript. No frameworks such as Bootstrap, no backend.

## Files
- `index.html`, `shop.html`, `story.html`, `contact.html` – the four pages
- `css/styles.css` – all styling; the colour palette is defined once at the top
- `js/data.js` – **product list and prices** (replace `price: null` with a number to show a price)
- `js/reviews.js` – **customer reviews** (add real reviews here)
- `js/app.js` – cart, checkout, photo viewer, filters, form validation, scroll curtain, page transition
- `assets/img`, `assets/video`, `assets/logo` – photos, clip and the official logo

## Run it on your computer
Open `index.html` in a browser. (For the cart to remember items, use a local server: `python -m http.server`.)

## Publish with GitHub Pages
1. Create a new public repository, for example `the-melt-ritual`.
2. Upload everything in this folder (not the folder itself) to the repository's main branch.
3. Go to Settings > Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, then Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/the-melt-ritual/`.

## How orders work
The site has no server. The cart is kept in the visitor's browser. At checkout the visitor fills in their
details and sends the order by email (themeltritualco@gmail.com) or copies it and sends it on Instagram (@themeltritual.co).
