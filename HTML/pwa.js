'use strict';

// Ältere Installationen können noch den früheren Startpunkt gespeichert haben.
if (location.pathname === '/index.html' && !location.hash && !location.search &&
    (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true)) {
  location.replace('/');
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, { once: true });
}
