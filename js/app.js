(function () {
  'use strict';

  const App = window.JamiaApp;

  function getSingleData() {
    const inp = App.inputs;
    return {
      name: inp.name.value.trim(),
      reg: inp.reg.value.trim(),
      studentId: inp.studentId.value.trim(),
      dob: inp.dob.value.trim(),
      father: inp.father.value.trim(),
      className: inp.className.value.trim(),
      issueDate: inp.issueDate.value.trim(),
      expiryDate: inp.expiryDate.value.trim(),
      jamiaAddress: inp.jamiaAddress.value.trim(),
      contact: inp.contact.value.trim(),
      board: inp.board.value.trim()
    };
  }

  function renderSinglePreview() {
    const data = getSingleData();
    const container = document.getElementById('singlePreviewContainer');
    container.innerHTML = `
      <div class="w-full flex flex-col items-center gap-2.5">
        <span class="no-print px-3 py-1 rounded-full bg-teal-50 text-[#007673] border border-teal-200 text-xs font-bold uppercase tracking-wider">Front Side</span>
        <div class="card-viewport-wrap">
          <div class="card-scale-stage" data-card-stage>${App.renderer.buildFrontCardHtml(data, 'single')}</div>
        </div>
      </div>
      <div class="w-full flex flex-col items-center gap-2.5">
        <span class="no-print px-3 py-1 rounded-full bg-lime-50 text-[#588a1e] border border-lime-300 text-xs font-bold uppercase tracking-wider">Back Side</span>
        <div class="card-viewport-wrap">
          <div class="card-scale-stage" data-card-stage>${App.renderer.buildBackCardHtml(data, 'single')}</div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('.student-photo-canvas');
    const zoom = Number(App.inputs.photoZoom.value);
    const posX = Number(App.inputs.photoX.value);
    const posY = Number(App.inputs.photoY.value);
    document.getElementById('zoomVal').textContent = `${zoom}%`;
    document.getElementById('posXVal').textContent = `${posX}px`;
    document.getElementById('posYVal').textContent = `${posY}px`;

    App.renderer.drawStudentPhotoOnCanvas(canvas, App.state.singlePhotoImg, zoom, posX, posY);
    App.utils.fitCardsToViewport();
  }

  function setActiveMode(mode) {
    App.state.activeMode = mode;
    const tabSingle = document.getElementById('tabSingle');
    const tabBulk = document.getElementById('tabBulk');
    const panelSingle = document.getElementById('panelSingle');
    const panelBulk = document.getElementById('panelBulk');

    if (mode === 'single') {
      panelSingle.classList.remove('hidden');
      panelBulk.classList.add('hidden');
      tabSingle.className = 'py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 bg-[#007673] text-white shadow-sm';
      tabBulk.className = 'py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 text-slate-600 hover:bg-slate-100';
    } else {
      panelSingle.classList.add('hidden');
      panelBulk.classList.remove('hidden');
      tabBulk.className = 'py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 bg-[#007673] text-white shadow-sm';
      tabSingle.className = 'py-2.5 px-4 rounded-xl text-sm font-bold transition flex items-center justify-center gap-2 text-slate-600 hover:bg-slate-100';
    }
    App.utils.fitCardsToViewport();
  }

  App.renderSinglePreview = renderSinglePreview;
  App.setActiveMode = setActiveMode;

  function wireSingleAndGlobalEvents() {
    const inp = App.inputs;

    [
      inp.name, inp.reg, inp.studentId, inp.dob,
      inp.father, inp.className, inp.issueDate,
      inp.expiryDate, inp.jamiaAddress, inp.contact, inp.board
    ].forEach((el) => el.addEventListener('input', renderSinglePreview));

    [inp.photoZoom, inp.photoX, inp.photoY].forEach((el) => {
      el.addEventListener('input', () => {
        const canvas = document.querySelector('#singlePreviewContainer .student-photo-canvas');
        const zoom = Number(inp.photoZoom.value);
        const posX = Number(inp.photoX.value);
        const posY = Number(inp.photoY.value);
        document.getElementById('zoomVal').textContent = `${zoom}%`;
        document.getElementById('posXVal').textContent = `${posX}px`;
        document.getElementById('posYVal').textContent = `${posY}px`;
        App.renderer.drawStudentPhotoOnCanvas(canvas, App.state.singlePhotoImg, zoom, posX, posY);
      });
    });

    inp.photo.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          App.state.singlePhotoImg = img;
          inp.photoZoom.value = 100;
          inp.photoX.value = 0;
          inp.photoY.value = 0;
          renderSinglePreview();
          App.utils.showToast('Student photo uploaded!');
        };
        img.onerror = () => App.utils.showToast('Invalid image file.', true);
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });

    document.getElementById('btnClearPhoto').addEventListener('click', () => {
      inp.photo.value = '';
      App.state.singlePhotoImg = null;
      inp.photoZoom.value = 100;
      inp.photoX.value = 0;
      inp.photoY.value = 0;
      renderSinglePreview();
      App.utils.showToast('Photo cleared.');
    });

    document.getElementById('btnUseTalagang').addEventListener('click', () => {
      inp.jamiaAddress.value = 'Markazi Jamia Tul Madina Talagang';
      renderSinglePreview();
      App.utils.showToast('Address set to Markazi Jamia Tul Madina Talagang.');
    });

    document.getElementById('btnResetSingle').addEventListener('click', () => {
      Object.keys(App.defaultSingle).forEach((k) => { inp[k].value = App.defaultSingle[k]; });
      inp.photo.value = '';
      App.state.singlePhotoImg = null;
      inp.photoZoom.value = 100;
      inp.photoX.value = 0;
      inp.photoY.value = 0;
      renderSinglePreview();
      App.utils.showToast('Single card form reset.');
    });

    // Mode tabs
    document.getElementById('tabSingle').addEventListener('click', () => setActiveMode('single'));
    document.getElementById('tabBulk').addEventListener('click', () => setActiveMode('bulk'));
    document.getElementById('btnQuickOpenBulk').addEventListener('click', () => {
      setActiveMode('bulk');
      document.getElementById('panelBulk').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Single export buttons
    document.getElementById('btnDownloadFront').addEventListener('click', () => {
      const el = document.querySelector('#singlePreviewContainer [data-card-front="single"]');
      App.exporter.exportSingleElementPng(el, `${App.utils.sanitizeFileName(inp.name.value)}_id_front.png`, true);
    });

    document.getElementById('btnDownloadBack').addEventListener('click', () => {
      const el = document.querySelector('#singlePreviewContainer [data-card-back="single"]');
      App.exporter.exportSingleElementPng(el, `${App.utils.sanitizeFileName(inp.name.value)}_id_back.png`, false);
    });

    document.getElementById('btnDownloadSinglePdf').addEventListener('click', () => {
      const singleCont = document.getElementById('singlePreviewContainer');
      const pairs = [{
        frontEl: singleCont.querySelector('[data-card-front="single"]'),
        backEl: singleCont.querySelector('[data-card-back="single"]')
      }];
      const suffix = inp.printMode.value === 'card' ? '54x85mm' : 'a4';
      App.exporter.exportCardPairsToPdf(pairs, `${App.utils.sanitizeFileName(inp.name.value)}_id_card_${suffix}.pdf`, false);
    });

    // Header Print & PDF
    document.getElementById('btnHeaderPrint').addEventListener('click', () => {
      const count = App.exporter.preparePrintSheet();
      App.counter.trackCards(count);
      window.print();
    });

    document.getElementById('btnHeaderPdf').addEventListener('click', () => {
      if (App.state.activeMode === 'bulk' && App.state.bulkStudents.length > 0) {
        document.getElementById('btnBulkDownloadPdf').click();
      } else {
        document.getElementById('btnDownloadSinglePdf').click();
      }
    });

    window.addEventListener('resize', App.utils.fitCardsToViewport);
  }

  window.addEventListener('DOMContentLoaded', () => {
    App.initInputs();
    wireSingleAndGlobalEvents();
    App.exporter.init();
    App.bulk.init();
    renderSinglePreview();
    App.counter.init();
  });
})();