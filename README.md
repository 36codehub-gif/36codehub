# 36CODEHUB — Static Software Company Website

**Tagline:** Innovate. Develop. Transform.  
Built with pure HTML5, CSS3, Vanilla JavaScript, Three.js (CDN), GSAP (CDN), Font Awesome (CDN), Google Fonts, and Leaflet.js + OpenStreetMap. Zero paid APIs or compulsory backend required.

## Configuration Before Publishing
1. Open `assets/js/contact.js` and replace `whatsappNumber` (`"910000000000"`) and `phoneDisplay` with your active number.
2. Open `index.html` and replace `REPLACE_WITH_GSC_VERIFICATION_CODE` with your Google Search Console verification token.
3. Update `canonical` URLs and `sitemap.xml` if you deploy to a custom domain other than `https://www.36codehub.com/`.

## GitHub Upload Instructions
1. Create a new repository on GitHub (e.g., `36codehub-website`).
2. Open a terminal inside the `36CODEHUB/` folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: 36CODEHUB static website"
   git branch -M main
   git remote add origin [https://github.com/](https://github.com/)<your-username>/36codehub-website.git
   git push -u origin main
