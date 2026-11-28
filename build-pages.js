const fs = require('node:fs');
const path = require('node:path');
const siteMap = require('./site-map');

const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

let created = 0;
for (const group of siteMap) {
  for (const page of group.pages) {
    if (!page.intro) continue;

    const output = path.join(__dirname, page.path);
    const relativeRoot = '../';
    const siblings = group.pages.filter((item) => item.path !== page.path).slice(0, 4);
    const topicCards = page.topics.map((topic, index) => {
      const separator = topic.indexOf(': ');
      const title = separator === -1 ? `Focus 0${index + 1}` : topic.slice(0, separator);
      const description = separator === -1 ? topic : topic.slice(separator + 2);
      return `<article class="detail-card"><span class="value-number">0${index + 1}</span><h3>${escapeHtml(title)}</h3><p>${escapeHtml(description)}</p></article>`;
    }).join('');
    const related = siblings.map((item) => `<a href="${relativeRoot}${escapeHtml(item.path)}">${escapeHtml(item.label)} <span aria-hidden="true">↗</span></a>`).join('');
    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(page.intro)}">
  <title>${escapeHtml(page.label)} | MAC Group</title>
  <link rel="stylesheet" href="../styles.css">
  <script src="../site-map.js" defer></script><script src="../script.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header"><div class="container header-inner">
    <a class="brand" href="../index.html" aria-label="MAC Group home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>MAC <span class="brand-light">GROUP</span><small>SECURITY · IT INFRASTRUCTURE</small></span></a>
    <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation"><a href="../index.html">Home</a><a href="../about.html">About</a><a href="../solutions.html">Services</a><a href="../case-studies.html">Clients</a><a class="nav-contact" href="../contact.html">Contact ↗</a></nav>
  </div></header>
  <main id="main">
    <section class="page-hero page-hero--${page.path.split('/')[0]}"><div class="container"><p class="eyebrow light"><a href="../index.html">Home</a> / ${escapeHtml(group.label)}</p><h1>${escapeHtml(page.label)}<em>.</em></h1><p>${escapeHtml(page.intro)}</p></div><div class="page-hero-shape" aria-hidden="true"></div></section>
    <section class="section-pad"><div class="container"><p class="eyebrow">${escapeHtml(group.label)} / ${escapeHtml(page.label)}</p><h2 class="detail-heading">Key information.</h2><div class="detail-grid">${topicCards}</div></div></section>
    <section class="related-section section-pad"><div class="container"><p class="eyebrow">Keep exploring</p><h2>More in ${escapeHtml(group.label)}.</h2><div class="related-links">${related}</div></div></section>
    <section class="cta-band"><div class="container cta-inner"><div><p class="eyebrow light">Plan a project</p><h2>Security and IT, <em>built to work.</em></h2></div><a class="button button-light" href="../contact.html">Get in touch <span aria-hidden="true">↗</span></a></div></section>
  </main>
  <footer class="site-footer"><div class="container"><div class="footer-top"><div><a class="brand footer-brand" href="../index.html"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span>MAC <span class="brand-light">GROUP</span><small>SECURITY · IT INFRASTRUCTURE</small></span></a><p>Surveillance, networking and cybersecurity.<br>Islamabad, Pakistan.</p></div><div class="footer-links"><div><strong>Explore</strong><a href="../about.html">About</a><a href="../solutions.html">Services</a><a href="../case-studies.html">Clients</a></div><div><strong>Connect</strong><a href="../contact.html">Contact</a><a href="mailto:info@macgrouppk.com">Email us</a></div></div></div><div class="footer-bottom"><span>© <span data-year>2026</span> MAC Group. Photos are illustrative; see <a href="../README.md">credits</a>.</span><a href="#main">Back to top ↑</a></div></div></footer>
</body>
</html>
`;

    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, html);
    created++;
  }
}

console.log(`Generated ${created} original pages.`);
