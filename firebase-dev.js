'use strict';
// Fichier client réservé à develop. Aucun repli sur la configuration de production.
(() => {
  const local = ['http://localhost:5000', 'http://127.0.0.1:5000'].includes(location.origin);
  // Seul le paquet en ligne du projet de test reçoit l'identifiant client du SDK Web.
  const webKey = '__SPM_FIREBASE_DEV_WEB__';
  const hosted = ['https://spm-gestion-rh-dev.stonyatoll8.chatgpt.site','https://spm-gestion-rh-dev.web.app','https://spm-gestion-rh-dev.firebaseapp.com'].includes(location.origin)
    && /^AIza[\w-]{35}$/.test(webKey);
  const app = local ? {
    projectId: 'demo-spm-gestion-rh',
    apiKey: 'demo-spm-dev-only',
    appId: '1:123456789000:web:0000000000000000000000',
    authDomain: 'localhost'
  } : hosted ? {
    projectId: 'spm-gestion-rh-dev',
    apiKey: webKey,
    appId: '1:102098958575:web:92d23697dc31c5455e031a',
    authDomain: 'spm-gestion-rh-dev.firebaseapp.com'
  } : null;
  window.SPM_TEST_FIREBASE = app && Object.freeze(app);
})();
