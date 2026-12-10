/* SPM Gestion RH v0.5.10 — bloquer le zoom gestuel sur iOS.
   La navigation à un doigt, les champs et le défilement restent actifs. */
(() => {
  'use strict';
  // Safari/WKWebView : la gesture native n'est pas systématiquement couverte
  // par touch-action ou par la meta viewport.
  for (const name of ['gesturestart', 'gesturechange', 'gestureend']) {
    document.addEventListener(name, event => event.preventDefault(), { passive: false });
  }
  document.addEventListener('touchmove', event => {
    if (event.touches.length > 1) event.preventDefault();
  }, { passive: false });
})();