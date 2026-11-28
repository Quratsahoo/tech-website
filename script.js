const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (!window.siteMap) throw new Error('The site navigation data did not load.');

const scriptPath = document.querySelector('script[src$="script.js"]').getAttribute('src');
const rootPath = scriptPath.startsWith('../') ? '../' : '';
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);
const navLink = (page) => {
  const active = window.location.pathname.endsWith(`/${page.path}`) || (page.path === 'index.html' && window.location.pathname.endsWith('/'));
  return `<a href="${rootPath}${escapeHtml(page.path)}"${active ? ' aria-current="page"' : ''}>${escapeHtml(page.label)}</a>`;
};

navigation.innerHTML = [
  navLink({ label: 'Home', path: 'index.html' }),
  ...window.siteMap.map((group) => `<details class="nav-group"><summary>${escapeHtml(group.label)}<span aria-hidden="true">⌄</span></summary><div class="nav-dropdown">${group.overview ? navLink({ label: `All ${group.label}`, path: group.overview }) : ''}${group.pages.map(navLink).join('')}</div></details>`),
  `<a class="nav-contact" href="${rootPath}contact.html"${window.location.pathname.endsWith('/contact.html') ? ' aria-current="page"' : ''}>Let's talk <span aria-hidden="true">↗</span></a>`,
].join('');

const navGroups = navigation.querySelectorAll('.nav-group');
navGroups.forEach((group) => group.addEventListener('toggle', () => {
  if (group.open) navGroups.forEach((other) => { if (other !== group) other.open = false; });
}));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    navGroups.forEach((group) => { group.open = false; });
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }
});

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      navigation.classList.remove('is-open');
      navGroups.forEach((group) => { group.open = false; });
    }
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const filterButtons = document.querySelectorAll('[data-filter]');
const scenarios = document.querySelectorAll('[data-category]');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });

    scenarios.forEach((scenario) => {
      scenario.hidden = button.dataset.filter !== 'all' && scenario.dataset.category !== button.dataset.filter;
    });
  });
});

const form = document.querySelector('#inquiry-form');

if (form) {
  const status = document.querySelector('#form-status');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const inquiry = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Organization: ${data.get('company') || 'Not provided'}`,
      `Interest: ${data.get('interest') || 'Not specified'}`,
      '',
      String(data.get('message')),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(inquiry);
      status.classList.remove('error');
      status.textContent = 'Inquiry copied. Paste it into your preferred email app; nothing was sent.';
    } catch {
      status.classList.add('error');
      status.textContent = 'Could not access the clipboard. Try serving this site over HTTPS or localhost.';
    }
  });
}
