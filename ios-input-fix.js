/* SPM Gestion RH v0.5.7 — correction adaptative de largeur des saisies iOS.
   Corrige uniquement la presentation, sans intervenir dans les données. */
(() => {
  'use strict';
  const selector = '.field input[type="time"],.field input[type="date"],.field input[type="datetime-local"]';
  let scheduled = false;

  function fitNativeInputs() {
    scheduled = false;
    for (const input of document.querySelectorAll(selector)) {
      const field = input.closest('.field');
      if (!field || !input.getClientRects().length) continue;

      // Réévaluer les dimensions depuis zéro à chaque changement d'onglet ou d'écran.
      input.style.removeProperty('width');
      input.style.removeProperty('inline-size');
      input.style.removeProperty('max-width');
      const parent = field.getBoundingClientRect();
      let box = input.getBoundingClientRect();
      if (!parent.width || !box.width) continue;

      // Certains contrôles iOS débordent de 30–50 px malgré width:100%.
      // Réduire uniquement les éléments qui débordent réellement.
      const limit = parent.right - 2;
      for (let i = 0; i < 3 && box.right > limit + 1; i++) {
        const amount = box.right - limit;
        const next = Math.max(90, Math.floor(box.width - amount - 1));
        input.style.setProperty('width', next + 'px', 'important');
        input.style.setProperty('inline-size', next + 'px', 'important');
        input.style.setProperty('max-width', next + 'px', 'important');
        box = input.getBoundingClientRect();
      }
    }
  }

  function scheduleFit() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(fitNativeInputs);
  }

  function scheduleAfterNavigation(event) {
    if (event.target.closest('.tabs button')) {
      scheduleFit();
    }
  }
  window.addEventListener('resize', scheduleFit, { passive: true });
  window.addEventListener('pageshow', scheduleFit);
  document.addEventListener('click', scheduleAfterNavigation, true);
  const panels = document.querySelectorAll('.panel');
  const observer = new MutationObserver(scheduleFit);
  panels.forEach(panel => observer.observe(panel, {attributes:true,attributeFilter:['class','style']}));
  scheduleFit();
})();
