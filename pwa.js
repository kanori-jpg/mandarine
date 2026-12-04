'use strict';
/* ============ L'application installable ============
   Le service worker garde le site sur l'appareil : il s'ouvre et fonctionne sans connexion. */
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* pas grave : le site marche quand même */ });
  });
}

// La proposition d'installation, discrète, une seule fois
let invite = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  invite = e;
  if (localStorage.getItem('zhongwen-install-vu')) return;
  const b = document.createElement('button');
  b.className = 'btn gold';
  b.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:70';
  b.textContent = '📲 Installer Zhongwen';
  b.onclick = async () => {
    b.remove();
    localStorage.setItem('zhongwen-install-vu', '1');
    invite.prompt();
  };
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 20000);
});

// Hors connexion : on le dit une fois, pour que rien ne paraisse cassé
window.addEventListener('offline', () => { if (typeof toast === 'function') toast('Hors connexion : le site continue, mais les voix du navigateur peuvent manquer.'); });
