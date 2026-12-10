/* SPM Gestion RH v0.5.14 — export PDF local rapide uniquement sur iPhone.
   Le PC garde window.print() et son flux natif. Aucun transfert de données. */
(() => {
  'use strict';
  if (!/\biPhone\b|\biPod\b/i.test(navigator.userAgent)) return;

  const btn = document.getElementById('printSalary');
  if (!btn) return;
  btn.textContent = 'Enregistrer en PDF';
  btn.onclick = null; // l'impression native reste réservée au PC

  const special = {'€':128,'‚':130,'ƒ':131,'„':132,'…':133,'†':134,'‡':135,
    'ˆ':136,'‰':137,'Š':138,'‹':139,'Œ':140,'Ž':142,'‘':145,
    '’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'˜':152,
    '™':153,'š':154,'›':155,'œ':156,'ž':158,'Ÿ':159};

  function escapedText(str) {
    let result = '';
    for (const ch of String(str).replace(/[\u202f\u00a0]/g,' ')) {
      const code = ch.codePointAt(0);
      const b = code >= 32 && code <= 126 ? code
        : (code >= 160 && code <= 255 ? code : special[ch] ?? (ch === '−' ? 45 : 63));
      if (b === 40 || b === 41 || b === 92) result += '\\' + String.fromCharCode(b);
      else if (b > 126) result += '\\' + b.toString(8).padStart(3,'0');
      else result += String.fromCharCode(b);
    }
    return result;
  }

  function wrap(str, maxChars) {
    const words = String(str).split(/\s+/);
    const lines = [];
    let line = '';
    for (const word of words) {
      if (line && (line.length + word.length + 1) > maxChars) {
        lines.push(line);
        line = '';
      }
      line += (line ? ' ' : '') + word;
    }
    if (line) lines.push(line);
    return lines;
  }

  function generatePdf() {
    const salary = document.querySelector('#salary .salary-paper');
    if (!salary) throw Error('Fiche de salaire introuvable.');
    const title = salary.querySelector('h3')?.textContent?.trim() || 'Décompte de salaire — Prévision';
    const rows = [...salary.querySelectorAll('#salaryRows .row')].map(node => ({
      label: node.querySelector('span')?.textContent?.trim() || '',
      amount: node.querySelector('b')?.textContent?.trim() || ''
    }));
    if (!rows.length) throw Error('Aucune fiche de salaire prête à exporter.');

    const source = salary.querySelector('#salarySource')?.textContent?.trim() || '';
    const warning = [...salary.querySelectorAll('.mini')].map(n => n.textContent.trim()).filter(Boolean);
    const commands = [];
    let y = 787;
    const addText = (s,x,top,size=10.5,bold=false) => {
      commands.push('BT /' + (bold?'F2':'F1') + ' ' + size + ' Tf 1 0 0 1 '+
        x.toFixed(2)+' '+top.toFixed(2)+' Tm ('+escapedText(s)+') Tj ET');
    };
    const line = (yy) => commands.push('0.86 0.89 0.93 RG 0.6 w 42 '+yy.toFixed(2)+
      ' m 553 '+yy.toFixed(2)+' l S');

    addText(title,42,y,17,true);
    y-=37;
    for (const row of rows) {
      const labelLines = wrap(row.label,51);
      const bold = /Net estimé|brut indicatif/i.test(row.label);
      for (let i=0;i<labelLines.length;i++) {
        addText(labelLines[i],42,y,10.5,bold);
        if(i < labelLines.length-1) y-=14;
      }
      const textWidth = row.amount.length * 5.9;
      addText(row.amount,Math.max(377,553-textWidth),y,10.6,true);
      y-=14;
      line(y);
      y-=15;
    }

    y-=15;
    for (const note of [...new Set([source,...warning])]) {
      if (!note) continue;
      for (const l of wrap(note,108)) {
        if (y < 60) break;
        addText(l,42,y,8.2,false);
        y-=12;
      }
      y-=5;
    }
    addText('SPM Gestion RH — simulation sans valeur officielle',42,30,8,false);

    // PDF autonome composé uniquement d'ASCII (WinAnsi pour les accents).
    const stream = commands.join('\n')+'\n';
    const objects = [
      '<< /Type /Catalog /Pages 2 0 R >>',
      '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
      '<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream'
    ];
    let pdf = '%PDF-1.4\n';
    const offsets = [0];
    objects.forEach((obj,index) => {
      offsets.push(pdf.length);
      pdf += (index+1)+' 0 obj\n'+obj+'\nendobj\n';
    });
    const xref = pdf.length;
    pdf += 'xref\n0 '+(objects.length+1)+'\n0000000000 65535 f \n';
    for (let i=1;i<offsets.length;i++) {
      pdf += String(offsets[i]).padStart(10,'0')+' 00000 n \n';
    }
    pdf += 'trailer\n<< /Size '+(objects.length+1)+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n';
    return new Blob([new TextEncoder().encode(pdf)],{type:'application/pdf'});
  }

  async function exportPdf() {
    const y = document.querySelector('#salary .yearSelect')?.value || '';
    const m = String(document.getElementById('salaryMonth')?.value || '').padStart(2,'0');
    const name = 'SPM_RH_fiche_salaire_'+y+'-'+m+'.pdf';
    const file = new File([generatePdf()],name,{type:'application/pdf'});

    // iOS : la feuille de partage donne notamment « Enregistrer dans Fichiers ».
    if (navigator.canShare && navigator.canShare({files:[file]}) && navigator.share) {
      await navigator.share({files:[file],title:'Fiche de salaire SPM RH'});
      return;
    }

    // Repli Safari / anciennes versions d'iOS : téléchargement du fichier.
    const url=URL.createObjectURL(file);
    const a=document.createElement('a');
    a.href=url;a.download=name;
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }

  btn.addEventListener('click',async(event)=>{
    // Le clic sur le bouton iPhone ne doit plus déclencher window.print().
    event.preventDefault();
    event.stopImmediatePropagation();
    if(btn.disabled)return;
    btn.disabled=true;
    try {
      await exportPdf();
    } catch (err) {
      if(err?.name!=='AbortError') alert('Export PDF indisponible : '+(err?.message||err));
    } finally {
      btn.disabled=false;
    }
  },true);
})();