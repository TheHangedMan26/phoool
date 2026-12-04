// Start the flower animation after the page has loaded.
window.addEventListener('load', () => {
  window.setTimeout(() => {
    document.body.classList.remove('not-loaded');
  }, 1000);
});
