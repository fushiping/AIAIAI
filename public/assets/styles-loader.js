const stylesheet = document.getElementById('siteStyles');
if (stylesheet) {
  stylesheet.media = 'all';
  stylesheet.addEventListener('load', () => {
    document.documentElement.dataset.siteStyles = 'ready';
  }, { once: true });
}
