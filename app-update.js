/* SPM Gestion RH — contrôle de version pour l'application installée (v0.5.8).
   Aucune donnée RH ne transite par ce contrôle. */
(() => {
  'use strict';
  const button = document.getElementById('checkAppUpdate');
  const label = document.getElementById('appUpdateStatus');
  const current = document.querySelector('header .pill')?.textContent.match(/(\d+\.\d+\.\d+)/)?.[1] || '';
  let last = 0;
  let running = false;
  let pendingVersion = '';

  function text(value) { if (label) label.textContent = value; }

  function showUpdate(version) {
    pendingVersion = version;
    text('Nouvelle version ' + version + ' disponible.');
    if (button) button.textContent = 'Installer la v' + version;
  }

  async function check(force = false) {
    const now = Date.now();
    if (running || (!force && now - last < 120000) || !navigator.onLine) return;
    running = true;
    last = now;
    if (force) text('Vérification…');
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'});
        await reg.update();
      }
      const res = await fetch('./index.html?version-check=' + now, {cache:'no-store'});
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const html = await res.text();
      const latest = html.match(/<span class="pill">Version\s+(\d+\.\d+\.\d+)<\/span>/)?.[1];
      if (latest && latest !== current) {
        showUpdate(latest);
      } else if (force) {
        text('Version ' + current + ' à jour.');
        if (button) button.textContent = 'Vérifier les mises à jour';
      }
    } catch (_) {
      if (force) text('Vérification indisponible. Réessaie avec une connexion Internet.');
    } finally {
      running = false;
    }
  }

  button?.addEventListener('click', async () => {
    if (pendingVersion) {
      // Rechargement voulu par l'utilisateur, sans effacer localStorage ni Firebase.
      const url = new URL(location.href);
      url.searchParams.set('version', pendingVersion);
      location.replace(url.href);
    } else {
      await check(true);
    }
  });
  window.addEventListener('pageshow', () => check(), {passive:true});
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) check();
  }, {passive:true});
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => check(), {once:true});
  } else {
    check();
  }
})();