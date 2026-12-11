(function () {
  'use strict';

  const App = window.JamiaApp;

  function downloadExcelTemplate() {
    if (typeof XLSX === 'undefined') {
      App.utils.showToast('Excel library is still loading. Please retry in a moment.', true);
      return;
    }
    const rows = [
      {
        'Name': 'Muhammad Hasnain Tariq',
        'Reg #': '03046909964',
        'Student ID': '36402-1789939-9',
        'Date of birth': '10-05-2011',
        'Father/Guardian': 'Muhammad Hassan',
        'Class': 'Dars-e-Nizami',
        'Date of Issue': '01-05-2026',
        'Expires date': '30-05-2027',
        'Jamia Address': 'Markazi Jamia Tul Madina Talagang',
        'Principle Cont#': '+92 347 9232526',
        'Photo Filename': '03046909964.jpg'
      },
      {
        'Name': 'Muhammad Bilal Attari',
        'Reg #': '03051122334',
        'Student ID': '37203-4455667-1',
        'Date of birth': '15-08-2010',
        'Father/Guardian': 'Abdul Rehman',
        'Class': 'Dars-e-Nizami (Oola)',
        'Date of Issue': '01-05-2026',
        'Expires date': '30-05-2027',
        'Jamia Address': 'Markazi Jamia Tul Madina Talagang',
        'Principle Cont#': '+92 347 9232526',
        'Photo Filename': '03051122334.jpg'
      },
      {
        'Name': 'Hafiz Usman Madani',
        'Reg #': '03069988776',
        'Student ID': '37203-8899001-3',
        'Date of birth': '22-03-2012',
        'Father/Guardian': 'Muhammad Tariq',
        'Class': 'Hifz-ul-Quran',
        'Date of Issue': '01-05-2026',
        'Expires date': '30-05-2027',
        'Jamia Address': 'Markazi Jamia Tul Madina Talagang',
        'Principle Cont#': '+92 347 9232526',
        'Photo Filename': '03069988776.jpg'
      }
    ];

    const ws = XLSX.utils.json_to_sheet(rows);
    ws['!cols'] = [
      { wch: 24 }, { wch: 16 }, { wch: 19 }, { wch: 14 },
      { wch: 22 }, { wch: 22 }, { wch: 14 }, { wch: 14 },
      { wch: 34 }, { wch: 18 }, { wch: 20 }
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Students');
    XLSX.writeFile(wb, 'Jamia_tul_Madina_ID_Cards_Template.xlsx');
    App.utils.showToast('Excel template downloaded!');
  }

  function pickCol(normRow, aliases) {
    for (const a of aliases) {
      const val = normRow[a];
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        return String(val).trim();
      }
    }
    return '';
  }

  function updateBulkCounters() {
    const count = App.state.bulkStudents.length;
    document.getElementById('bulkCountBadge').textContent = String(count);
    const pill = document.getElementById('bulkStatusPill');
    pill.textContent = count
      ? `${count} Student Card${count === 1 ? '' : 's'} Ready`
      : 'No Excel loaded yet';
  }

  function renderBulkCardsList() {
    updateBulkCounters();
    const container = document.getElementById('bulkCardsContainer');
    const students = App.state.bulkStudents;
    const esc = App.utils.escapeHtml;
    const sanitize = App.utils.sanitizeFileName;

    if (!students.length) {
      container.innerHTML = `
        <div class="no-print bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center space-y-2">
          <p class="text-sm sm:text-base font-bold text-slate-700">No bulk student cards loaded yet</p>
          <p class="text-xs sm:text-sm text-slate-500">Click <strong>Download Template (.xlsx)</strong> above, add your students, and upload the Excel file to generate all cards automatically.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    students.forEach((st, idx) => {
      const num = String(idx + 1).padStart(2, '0');
      const wrapper = document.createElement('div');
      wrapper.className = 'bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 space-y-4';
      wrapper.innerHTML = `
        <div class="no-print flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-slate-100">
          <div class="flex items-center gap-2.5">
            <span class="px-2.5 py-1 rounded-lg bg-[#007673] text-white text-xs font-extrabold">#${num}</span>
            <div>
              <h3 class="text-sm sm:text-base font-bold text-slate-800">${esc(st.name)}</h3>
              <p class="text-xs text-slate-500">Reg #: ${esc(st.reg || '-')} • Class: ${esc(st.className || '-')}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <label class="px-2.5 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 text-xs font-semibold cursor-pointer transition">
              <span>Photo</span>
              <input type="file" accept="image/*" class="hidden" data-bulk-photo="${st.uid}" />
            </label>
            <button type="button" data-bulk-edit="${st.uid}" class="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition">Edit in Single</button>
            <button type="button" data-bulk-dl-front="${st.uid}" class="px-2.5 py-1.5 rounded-lg bg-teal-50 hover:bg-teal-100 text-[#007673] border border-teal-200 text-xs font-semibold transition">Front PNG</button>
            <button type="button" data-bulk-dl-back="${st.uid}" class="px-2.5 py-1.5 rounded-lg bg-lime-50 hover:bg-lime-100 text-[#588a1e] border border-lime-300 text-xs font-semibold transition">Back PNG</button>
            <button type="button" data-bulk-remove="${st.uid}" class="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition">Remove</button>
          </div>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start justify-items-center">
          <div class="card-viewport-wrap">
            <div class="card-scale-stage" data-card-stage>${App.renderer.buildFrontCardHtml(st, st.uid)}</div>
          </div>
          <div class="card-viewport-wrap">
            <div class="card-scale-stage" data-card-stage>${App.renderer.buildBackCardHtml(st, st.uid)}</div>
          </div>
        </div>
      `;
      container.appendChild(wrapper);

      const canvas = wrapper.querySelector('.student-photo-canvas');
      App.renderer.drawStudentPhotoOnCanvas(canvas, st.photoImg, 100, 0, 0);
    });

    container.querySelectorAll('[data-bulk-photo]').forEach((inp) => {
      inp.addEventListener('change', (e) => {
        const uid = inp.getAttribute('data-bulk-photo');
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const st = App.state.bulkStudents.find((s) => s.uid === uid);
        if (!st) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            st.photoImg = img;
            const cardFront = container.querySelector(`[data-card-front="${uid}"]`);
            App.renderer.drawStudentPhotoOnCanvas(cardFront.querySelector('.student-photo-canvas'), img, 100, 0, 0);
            App.utils.showToast(`Photo updated for ${st.name}`);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });
    });

    container.querySelectorAll('[data-bulk-edit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const st = App.state.bulkStudents.find((s) => s.uid === btn.getAttribute('data-bulk-edit'));
        if (!st) return;
        const inp = App.inputs;
        inp.name.value = st.name;
        inp.reg.value = st.reg;
        inp.studentId.value = st.studentId;
        inp.dob.value = st.dob;
        inp.father.value = st.father;
        inp.className.value = st.className;
        inp.issueDate.value = st.issueDate;
        inp.expiryDate.value = st.expiryDate;
        inp.jamiaAddress.value = st.jamiaAddress;
        inp.contact.value = st.contact;
        inp.board.value = st.board;
        App.state.singlePhotoImg = st.photoImg || null;
        inp.photoZoom.value = 100;
        inp.photoX.value = 0;
        inp.photoY.value = 0;
        App.renderSinglePreview();
        App.setActiveMode('single');
        App.utils.showToast(`Loaded "${st.name}" into Single Card Mode.`);
      });
    });

    container.querySelectorAll('[data-bulk-dl-front]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-bulk-dl-front');
        const st = App.state.bulkStudents.find((s) => s.uid === uid);
        const el = container.querySelector(`[data-card-front="${uid}"]`);
        if (st && el) {
          App.exporter.exportSingleElementPng(el, `${sanitize(st.reg || st.name)}_${sanitize(st.name)}_Front.png`, true);
        }
      });
    });

    container.querySelectorAll('[data-bulk-dl-back]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-bulk-dl-back');
        const st = App.state.bulkStudents.find((s) => s.uid === uid);
        const el = container.querySelector(`[data-card-back="${uid}"]`);
        if (st && el) {
          App.exporter.exportSingleElementPng(el, `${sanitize(st.reg || st.name)}_${sanitize(st.name)}_Back.png`, false);
        }
      });
    });

    container.querySelectorAll('[data-bulk-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const uid = btn.getAttribute('data-bulk-remove');
        App.state.bulkStudents = App.state.bulkStudents.filter((s) => s.uid !== uid);
        renderBulkCardsList();
        App.utils.showToast('Student removed from bulk list.');
      });
    });

    App.utils.fitCardsToViewport();
  }

  function handleExcelUpload(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (typeof XLSX === 'undefined') {
      App.utils.showToast('Excel library not loaded yet.', true);
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = new Uint8Array(ev.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const rawRows = XLSX.utils.sheet_to_json(firstSheet, { raw: false, defval: '' });

        const defIssue = App.inputs.bulkDefIssue.value.trim() || '01-05-2026';
        const defExpiry = App.inputs.bulkDefExpiry.value.trim() || '30-05-2027';
        const defAddr = App.inputs.bulkDefAddress.value.trim() || 'Markazi Jamia Tul Madina Talagang';
        const defContact = App.inputs.bulkDefContact.value.trim() || '+92 347 9232526';

        const parsed = [];
        rawRows.forEach((row) => {
          const norm = {};
          Object.keys(row).forEach((k) => {
            norm[k.toLowerCase().replace(/[^a-z0-9]/g, '')] = row[k];
          });

          const name = pickCol(norm, ['name', 'studentname', 'fullname']);
          const reg = pickCol(norm, ['reg', 'regno', 'regnum', 'registration', 'registrationno']);
          const studentId = pickCol(norm, ['studentid', 'cnic', 'bform', 'id', 'idcard']);
          const dob = pickCol(norm, ['dateofbirth', 'dob', 'birthdate']);
          const father = pickCol(norm, ['fatherguardian', 'fathername', 'father', 'guardian']);
          const className = pickCol(norm, ['class', 'course', 'grade', 'darja']);
          const issueDate = pickCol(norm, ['dateofissue', 'issuedate', 'issue']) || defIssue;
          const expiryDate = pickCol(norm, ['expiresdate', 'expirydate', 'expiry', 'validtill']) || defExpiry;
          const jamiaAddress = pickCol(norm, ['jamiaaddress', 'jamianame', 'address', 'jamia']) || defAddr;
          const contact = pickCol(norm, ['principlecont', 'principalcont', 'contact', 'phone', 'mobile', 'principlecontact']) || defContact;
          const photoFilename = pickCol(norm, ['photofilename', 'photo', 'image', 'picture']);

          if (!name && !reg && !studentId) return;

          parsed.push({
            uid: 's' + (App.state.nextStudentUid++),
            name: name || 'Student Name',
            reg,
            studentId,
            dob,
            father,
            className,
            issueDate,
            expiryDate,
            jamiaAddress,
            contact,
            board: 'Affiliate with Kanzul Madaris Board of Pakistan',
            photoFilename,
            photoImg: null
          });
        });

        if (parsed.length === 0) {
          App.utils.showToast('No valid student rows found in Excel file.', true);
          return;
        }

        App.state.bulkStudents = parsed;
        document.getElementById('photoMatchBadge').classList.add('hidden');
        renderBulkCardsList();
        App.utils.showToast(`Loaded ${parsed.length} student cards from Excel!`);
      } catch (err) {
        console.error(err);
        App.utils.showToast('Failed to read Excel file. Please use the provided template.', true);
      }
    };
    reader.readAsArrayBuffer(file);
  }

  async function handleBulkPhotosUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    if (!App.state.bulkStudents.length) {
      App.utils.showToast('Please upload the filled Excel file first.', true);
      return;
    }

    const normKey = App.utils.normalizeMatchKey;
    let matchedCount = 0;

    const loadImg = (file) => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => resolve({ file, img });
        img.onerror = () => resolve(null);
        img.src = ev.target.result;
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });

    for (const file of files) {
      const loaded = await loadImg(file);
      if (!loaded) continue;
      const fileKey = normKey(file.name);
      const match = App.state.bulkStudents.find((st) => {
        const keys = [
          normKey(st.photoFilename),
          normKey(st.reg),
          normKey(st.studentId),
          normKey(st.name)
        ].filter(Boolean);
        return keys.includes(fileKey);
      });
      if (match) {
        match.photoImg = loaded.img;
        matchedCount++;
      }
    }

    renderBulkCardsList();
    const badge = document.getElementById('photoMatchBadge');
    badge.textContent = `${matchedCount} photo${matchedCount === 1 ? '' : 's'} matched`;
    badge.classList.remove('hidden');
    App.utils.showToast(`${matchedCount} of ${files.length} photos matched to students!`);
  }

  App.bulk = {
    downloadExcelTemplate,
    renderBulkCardsList,
    init() {
      document.getElementById('btnQuickTemplate').addEventListener('click', downloadExcelTemplate);
      document.getElementById('btnDownloadTemplate').addEventListener('click', downloadExcelTemplate);
      App.inputs.bulkExcel.addEventListener('change', handleExcelUpload);
      App.inputs.bulkPhotos.addEventListener('change', handleBulkPhotosUpload);

      document.getElementById('btnApplyBulkDefaults').addEventListener('click', () => {
        if (!App.state.bulkStudents.length) {
          App.utils.showToast('No bulk cards loaded yet.', true);
          return;
        }
        const issue = App.inputs.bulkDefIssue.value.trim();
        const expiry = App.inputs.bulkDefExpiry.value.trim();
        const addr = App.inputs.bulkDefAddress.value.trim();
        const contact = App.inputs.bulkDefContact.value.trim();
        App.state.bulkStudents.forEach((st) => {
          if (issue) st.issueDate = issue;
          if (expiry) st.expiryDate = expiry;
          if (addr) st.jamiaAddress = addr;
          if (contact) st.contact = contact;
        });
        renderBulkCardsList();
        App.utils.showToast('Common defaults applied to all loaded cards!');
      });

      document.getElementById('btnClearBulk').addEventListener('click', () => {
        App.state.bulkStudents = [];
        App.inputs.bulkExcel.value = '';
        App.inputs.bulkPhotos.value = '';
        document.getElementById('photoMatchBadge').classList.add('hidden');
        renderBulkCardsList();
        App.utils.showToast('Bulk list cleared.');
      });

      document.getElementById('btnBulkDownloadPdf').addEventListener('click', () => {
        if (!App.state.bulkStudents.length) {
          App.utils.showToast('Please upload an Excel file first.', true);
          return;
        }
        const pairs = App.exporter.getActiveCardPairs();
        const suffix = App.inputs.printMode.value === 'card' ? '54x85mm' : 'a4';
        App.exporter.exportCardPairsToPdf(pairs, `Jamia_Bulk_ID_Cards_${pairs.length}_${suffix}.pdf`, true);
      });

      document.getElementById('btnBulkDownloadZip').addEventListener('click', App.exporter.exportBulkZip);

      document.getElementById('btnBulkPrint').addEventListener('click', () => {
        if (!App.state.bulkStudents.length) {
          App.utils.showToast('Please upload an Excel file first.', true);
          return;
        }
        const count = App.exporter.preparePrintSheet();
        App.counter.trackCards(count);
        window.print();
      });
    }
  };
})();