// page-transition.js
// Minimal fade in/out transition for same-origin link navigation.
// Usage: <script src="page-transition.js" defer></script> before </body>

(function () {
  const DURATION = 400; // ms — keep in sync with the CSS below


  // 1. Inject the fade styles
  const style = document.createElement('style');
  style.textContent = `
    html { opacity: 0; transition: opacity ${DURATION}ms ease; }
    html.page-loaded { opacity: 1; }
  `;
  document.head.appendChild(style);

  // 2. Fade in once the page has loaded
  window.addEventListener('load', () => {
    document.documentElement.classList.add('page-loaded');
  });

  // 3. Fade out on same-origin link clicks, then navigate
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || link.target === '_blank' ||
        link.hasAttribute('download') || /^(mailto:|tel:|javascript:)/.test(href) ||
        link.origin !== location.origin) return;

    e.preventDefault();
    document.documentElement.style.opacity = '0';
    setTimeout(() => { location.href = href; }, DURATION);
  });
})();