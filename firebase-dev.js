'use strict';
// Fichier client réservé à develop. Aucun repli sur la configuration de production.
(() => {
  const local = ['http://localhost:5000', 'http://127.0.0.1:5000'].includes(location.origin);
  const app = local ? {
    projectId: 'demo-spm-gestion-rh',
    apiKey: 'demo-spm-dev-only',
    appId: '1:123456789000:web:0000000000000000000000',
    authDomain: 'localhost'
  } : null;
  window.SPM_TEST_FIREBASE = app && Object.freeze(app);
})();
