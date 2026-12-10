/* SPM Gestion RH v0.5.12 — impression isolée de la fiche de salaire.
   Ne modifie ni calculs, ni données, ni stockage Firebase. */
(() => {
  'use strict';
  const btn = document.getElementById('printSalary');
  if (!btn) return;

  btn.addEventListener('click', event => {
    event.preventDefault();
    event.stopImmediatePropagation(); // empêcher l'ancien onclick de lancer une deuxième impression
    // L'application a déjà rendu la fiche dans l'onglet Salaire.
    // Ne pas rappeler salary() ici : on imprime le mois déjà affiché.
    const paper = document.querySelector('#salary .salary-paper');
    if (!paper) return;

    const printable = paper.cloneNode(true);
    printable.querySelectorAll('button,input,select').forEach(node => node.remove());
    const month = document.getElementById('salaryMonth');
    const y = document.querySelector('#salary .yearSelect');
    const stamp = (y?.value || '') + '-' + String(month?.value || '').padStart(2,'0');
    const title = 'SPM Gestion RH — Fiche de salaire ' + stamp;

    // L'ouverture reste synchrone au clic pour éviter les bloqueurs de pop-up.
    let win;
    try { win = window.open('', '_blank'); } catch (_) { win = null; }
    if (!win) {
      // Compatibilité avec les navigateurs qui interdisent les fenêtres.
      window.print();
      return;
    }

    const html = '<!doctype html><html lang="fr"><head><meta charset="utf-8">'+
      '<meta name="viewport" content="width=device-width,initial-scale=1">'+
      '<title>'+title+'</title>'+
      '<style>'+
      '@page{size:A4;margin:14mm 16mm}'+
      '*{box-sizing:border-box}body{margin:0;background:white;color:#152239;font:13px Arial,Helvetica,sans-serif;line-height:1.42}'+
      'main{max-width:760px;margin:0 auto;padding:22px}h3{font-size:19px;margin:0 0 17px}'+
      '.row{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #e5eaf1;padding:8px 0;break-inside:avoid}'+
      '.row>span{min-width:0}.row>b{white-space:nowrap;text-align:right}'+
      '.mini{font-size:11px;color:#566579;line-height:1.6;margin:16px 0 0}'+
      '.info{padding:12px;background:#fff8eb;border-left:3px solid #e3a441}'+
      '.toolbar{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#eff4fa}'+
      '.toolbar button{padding:9px 13px;border:0;border-radius:8px;background:#165aa7;color:#fff;cursor:pointer}'+
      '.toolbar span{font-size:12px;color:#566579}'+
      '@media print{main{padding:0}.toolbar{display:none!important}body{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'+
      '</style></head><body>'+
      '<div class="toolbar"><button type="button" onclick="window.print()">Imprimer / Enregistrer en PDF</button>'+
      '<span>Si la boîte de dialogue ne s’ouvre pas automatiquement, utilise ce bouton.</span></div>'+
      '<main>'+printable.outerHTML+'</main></body></html>';

    try {
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      // Laisser le navigateur disposer la petite fiche avant la boîte d'impression.
      setTimeout(() => {
        try { if (!win.closed) win.print(); } catch (err) { console.warn('Impression automatique indisponible', err); }
      }, 100);
    } catch (err) {
      try { win.close(); } catch (_) {}
      console.warn('Fenêtre d’impression isolée indisponible', err);
      window.print();
    }
  }, true);
})();