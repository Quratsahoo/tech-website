# Aperture Grid concept site

An original, static 49-page concept for a technology integration company. All copy and visuals are newly authored; no Techno Q code, text, logos or assets are included. The brand and case-study scenarios are fictional.

The styling uses an orange, charcoal, white and light-neutral palette inspired by the reference site's colors; the layouts and illustrations are original.

## Preview

Open `index.html` in a browser. For full clipboard functionality on the contact page, serve the folder from `localhost` or HTTPS (for example with `npx serve .` if a static server is available).

## Pages and interactions

- Home, About, Solutions, Case studies, Contact, plus individual pages for every menu destination
- Responsive six-group dropdown navigation with keyboard-accessible links
- Case-study category filters
- Contact form validates required fields and copies an inquiry; it **does not send or store messages**. Connect it to a real backend or form service and update the privacy copy before publishing.

Replace the placeholder brand, fictional scenarios and contact workflow with your own approved business details before launch. Google Fonts are requested at runtime; local system-font fallbacks are provided.

The submenu page data and navigation are maintained in `site-map.js`. After editing them, run `node build-pages.js` to regenerate the nested HTML pages. Company biographies, partner claims, client projects, press releases and investor disclosures are deliberately **not invented**; the relevant pages explain their illustrative status and what verified information a real organization should supply.
# tech-website
