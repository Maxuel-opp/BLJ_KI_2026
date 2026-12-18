// Preserve app links shared before the landing page was introduced.
function openAppLink() {
  if (location.hash && !document.getElementById(location.hash.slice(1))) {
    location.replace('index.html' + location.search + location.hash);
  }
}
openAppLink();
window.addEventListener('hashchange', openAppLink);
