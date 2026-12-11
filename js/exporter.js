(function () {
  'use strict';

  const App = window.JamiaApp;

  function cloneCardWithCanvas(cardEl) {
    const clone = cardEl.cloneNode(true);
    const srcCanvases = cardEl.querySelectorAll('canvas');
    const dstCanvases = clone.querySelectorAll('canvas');
    srcCanvases.forEach((src, i) => {
      if (dstCanvases[i]) {
        dstCanvases[i].width = src.width;
        dstCanvases[i].height = src.height;
        dstCanvases[i].getContext('2d').drawImage(src, 0, 0);
      }
    });
    return clone;
  }

  async function rasterizeLogoSvgs(rootEl) {
    const svgs = Array.from(rootEl.querySelectorAll('.logo-slot svg'));
    for (const svg of svgs) {
      try {
        const serializer = new XMLSerializer();
        let svgText = serializer.serializeToString(svg);
        if (!svgText.includes('xmlns="http://www.w3.org/2000/svg"')) {
          svgText = svgText.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
        }
        const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const imgEl = await new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            const c = document.createElement('canvas');
            c.width = 432;
            c.height = 432;
            c.getContext('2d').drawImage(img, 0, 0, 432, 432);
            URL.revokeObjectURL(url);
            const outImg = document.createElement('img');
            outImg.src = c.toDataURL('image/png');
            outImg.style.width = '100%';
            outImg.style.height = '100%';
            outImg.style.display = 'block';
            resolve(outImg);
          };
          img.onerror = (err) => { URL.revokeObjectURL(url); reject(err); };
          img.src = url;
        });
        svg.parentNode.replaceChild(imgEl, svg);
      } catch {
        // Fallback to inline SVG
      }
    }
  }

  async function captureUnscaledCard(cardEl) {
    const clone = cloneCardWithCanvas(cardEl);
    clone.style.position = 'fixed';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.borderRadius = '0px';
    clone.style.boxShadow = 'none';
    clone.style.border = 'none';
    document.body.appendChild(clone);

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      await rasterizeLogoSvgs(clone);
      return await html2canvas(clone, {
        scale: 3,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false
      });
    } finally {
      document.body.removeChild(clone);
    }
  }

  function triggerDownload(url, fileName) {
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function setBulkProgress(visible, text = '', pct = 0) {
    const wrap = document.getElementById('bulkProgressWrap');
    if (!wrap) return;
    if (!visible) {
      wrap.classList.add('hidden');
      return;
    }
    wrap.classList.remove('hidden');
    document.getElementById('bulkProgressText').textContent = text;
    document.getElementById('bulkProgressPct').textContent = `${Math.round(pct)}%`;
    document.getElementById('bulkProgressBar').style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }

  async function exportSingleElementPng(cardEl, fileName, shouldTrack = true) {
    if (typeof html2canvas === 'undefined') {
      App.utils.showToast('Export library loading. Please retry.', true);
      return;
    }
    try {
      App.utils.showToast('Generating HD PNG...');
      const canvas = await captureUnscaledCard(cardEl);
      triggerDownload(canvas.toDataURL('image/png', 1.0), fileName);
      if (shouldTrack) App.counter.trackCards(1);
      App.utils.showToast('HD PNG downloaded!');
    } catch (err) {
      console.error(err);
      App.utils.showToast('Error exporting PNG.', true);
    }
  }

  async function exportCardPairsToPdf(pairs, fileName, showProgress = false) {
    if (typeof html2canvas === 'undefined' || !window.jspdf || !window.jspdf.jsPDF) {
      App.utils.showToast('PDF library still loading. Please retry.', true);
      return;
    }
    const mode = App.inputs.printMode.value;
    const { jsPDF } = window.jspdf;
    let pdf = null;

    try {
      if (showProgress) setBulkProgress(true, `Generating card 1 of ${pairs.length}...`, 5);
      else App.utils.showToast('Generating PDF...');

      for (let i = 0; i < pairs.length; i++) {
        if (showProgress) {
          setBulkProgress(true, `Generating card ${i + 1} of ${pairs.length}...`, ((i + 0.3) / pairs.length) * 100);
        }
        const frontCanvas = await captureUnscaledCard(pairs[i].frontEl);
        const backCanvas = await captureUnscaledCard(pairs[i].backEl);
        const frontData = frontCanvas.toDataURL('image/png', 1.0);
        const backData = backCanvas.toDataURL('image/png', 1.0);

        if (mode === 'card') {
          if (!pdf) {
            pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [54, 85.8] });
          } else {
            pdf.addPage([54, 85.8], 'portrait');
          }
          pdf.addImage(frontData, 'PNG', 0, 0, 54, 85.8, undefined, 'FAST');
          pdf.addPage([54, 85.8], 'portrait');
          pdf.addImage(backData, 'PNG', 0, 0, 54, 85.8, undefined, 'FAST');
        } else {
          const slotOnPage = i % 2;
          if (slotOnPage === 0) {
            if (!pdf) pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
            else pdf.addPage('a4', 'portrait');
          }
          const cardW = 54;
          const cardH = 85.8;
          const gapX = 12;
          const startX = (210 - (cardW * 2 + gapX)) / 2;
          const startY = slotOnPage === 0 ? 18 : 18 + cardH + 14;

          pdf.addImage(frontData, 'PNG', startX, startY, cardW, cardH, undefined, 'FAST');
          pdf.addImage(backData, 'PNG', startX + cardW + gapX, startY, cardW, cardH, undefined, 'FAST');

          pdf.setDrawColor(148, 163, 184);
          pdf.setLineWidth(0.25);
          pdf.rect(startX, startY, cardW, cardH);
          pdf.rect(startX + cardW + gapX, startY, cardW, cardH);
        }

        if (showProgress) {
          setBulkProgress(true, `Generated card ${i + 1} of ${pairs.length}`, ((i + 1) / pairs.length) * 100);
        }
      }

      pdf.save(fileName);
      App.counter.trackCards(pairs.length);
      App.utils.showToast('PDF downloaded successfully!');
    } catch (err) {
      console.error(err);
      App.utils.showToast('Error generating PDF.', true);
    } finally {
      if (showProgress) setTimeout(() => setBulkProgress(false), 900);
    }
  }

  async function exportBulkZip() {
    const students = App.state.bulkStudents;
    if (!students.length) {
      App.utils.showToast('Please upload an Excel file first.', true);
      return;
    }
    if (typeof JSZip === 'undefined' || typeof html2canvas === 'undefined') {
      App.utils.showToast('ZIP/Export library still loading. Please retry.', true);
      return;
    }

    const zip = new JSZip();
    const container = document.getElementById('bulkCardsContainer');
    const sanitize = App.utils.sanitizeFileName;

    try {
      setBulkProgress(true, `Packaging card 1 of ${students.length}...`, 5);
      for (let i = 0; i < students.length; i++) {
        const st = students[i];
        const idxStr = String(i + 1).padStart(2, '0');
        const base = `${idxStr}_${sanitize(st.reg || 'id')}_${sanitize(st.name)}`;
        setBulkProgress(true, `Generating PNGs for card ${i + 1} of ${students.length}...`, ((i + 0.3) / students.length) * 95);

        const frontEl = container.querySelector(`[data-card-front="${st.uid}"]`);
        const backEl = container.querySelector(`[data-card-back="${st.uid}"]`);
        const frontCanvas = await captureUnscaledCard(frontEl);
        const backCanvas = await captureUnscaledCard(backEl);

        zip.file(`${base}_Front.png`, frontCanvas.toDataURL('image/png', 1.0).split(',')[1], { base64: true });
        zip.file(`${base}_Back.png`, backCanvas.toDataURL('image/png', 1.0).split(',')[1], { base64: true });
      }

      setBulkProgress(true, 'Compressing ZIP archive...', 98);
      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, `Jamia_ID_Cards_${students.length}_Students.zip`);
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      setBulkProgress(true, 'ZIP download ready!', 100);
      App.counter.trackCards(students.length);
      App.utils.showToast(`Downloaded ZIP with ${students.length * 2} HD PNG cards!`);
    } catch (err) {
      console.error(err);
      App.utils.showToast('Error creating ZIP archive.', true);
    } finally {
      setTimeout(() => setBulkProgress(false), 1000);
    }
  }

  function updateDynamicPrintPageStyle() {
    const mode = App.inputs.printMode.value;
    const styleEl = document.getElementById('dynamicPageStyle');
    styleEl.textContent = mode === 'card'
      ? `@media print { @page { size: 54mm 85.8mm; margin: 0; } }`
      : `@media print { @page { size: A4 portrait; margin: 10mm; } }`;
  }

  function getActiveCardPairs() {
    if (App.state.activeMode === 'bulk' && App.state.bulkStudents.length > 0) {
      const container = document.getElementById('bulkCardsContainer');
      return App.state.bulkStudents.map((st) => ({
        frontEl: container.querySelector(`[data-card-front="${st.uid}"]`),
        backEl: container.querySelector(`[data-card-back="${st.uid}"]`)
      })).filter((p) => p.frontEl && p.backEl);
    }
    const singleCont = document.getElementById('singlePreviewContainer');
    return [{
      frontEl: singleCont.querySelector('[data-card-front="single"]'),
      backEl: singleCont.querySelector('[data-card-back="single"]')
    }];
  }

  function preparePrintSheet() {
    updateDynamicPrintPageStyle();
    const mode = App.inputs.printMode.value;
    const sheet = document.getElementById('printSheet');
    sheet.innerHTML = '';
    sheet.className = mode === 'card' ? 'mode-card' : 'mode-a4';

    const pairs = getActiveCardPairs();
    const buildFrame = (el) => {
      const frame = document.createElement('div');
      frame.className = 'print-card-frame';
      const scaler = document.createElement('div');
      scaler.className = 'print-card-scaler';
      scaler.appendChild(cloneCardWithCanvas(el));
      frame.appendChild(scaler);
      return frame;
    };

    if (mode === 'card') {
      pairs.forEach((p) => {
        const pg1 = document.createElement('div');
        pg1.className = 'print-card-page';
        pg1.appendChild(buildFrame(p.frontEl));
        const pg2 = document.createElement('div');
        pg2.className = 'print-card-page';
        pg2.appendChild(buildFrame(p.backEl));
        sheet.appendChild(pg1);
        sheet.appendChild(pg2);
      });
    } else {
      for (let i = 0; i < pairs.length; i += 2) {
        const page = document.createElement('div');
        page.className = 'print-a4-page';
        for (let j = i; j < Math.min(i + 2, pairs.length); j++) {
          const row = document.createElement('div');
          row.className = 'print-a4-pair';
          row.appendChild(buildFrame(pairs[j].frontEl));
          row.appendChild(buildFrame(pairs[j].backEl));
          page.appendChild(row);
        }
        sheet.appendChild(page);
      }
    }
    return pairs.length;
  }

  App.exporter = {
    exportSingleElementPng,
    exportCardPairsToPdf,
    exportBulkZip,
    updateDynamicPrintPageStyle,
    getActiveCardPairs,
    preparePrintSheet,
    init() {
      App.inputs.printMode.addEventListener('change', updateDynamicPrintPageStyle);
      window.addEventListener('beforeprint', preparePrintSheet);
      updateDynamicPrintPageStyle();
    }
  };
})();