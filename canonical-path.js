// Directory routes work on static hosts without a client-side router.
const target =
  document.body.dataset.redirect ??
  (window.location.pathname.endsWith("/index.html") ? "./" : null);

if (target) {
  const destination = new URL(target, window.location.href);
  destination.search = window.location.search;
  destination.hash = window.location.hash;
  window.location.replace(destination.href);
}
