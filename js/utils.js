(function () {
  'use strict';

  let toastTimer = null;

  const App = (window.JamiaApp = {
    state: {
      activeMode: 'single',
      singlePhotoImg: null,
      bulkStudents: [],
      nextStudentUid: 1
    },

    defaultSingle: {
      name: 'Muhammad Hasnain Tariq',
      reg: '03046909964',
      studentId: '36402-1789939-9',
      dob: '10-05-2011',
      father: 'Muhammad Hassan',
      className: 'Dars-e-Nizami',
      issueDate: '01-05-2026',
      expiryDate: '30-05-2027',
      jamiaAddress: 'Jamia Tul Madina Talagang Branch 2',
      contact: '+92 347 9232526',
      board: 'Affiliate with Kanzul Madaris Board of Pakistan'
    },

    inputs: {},

    initInputs() {
      this.inputs = {
        name: document.getElementById('inName'),
        reg: document.getElementById('inReg'),
        studentId: document.getElementById('inStudentId'),
        dob: document.getElementById('inDob'),
        father: document.getElementById('inFather'),
        className: document.getElementById('inClass'),
        issueDate: document.getElementById('inIssueDate'),
        expiryDate: document.getElementById('inExpiryDate'),
        jamiaAddress: document.getElementById('inJamiaAddress'),
        contact: document.getElementById('inContact'),
        board: document.getElementById('inBoard'),
        photo: document.getElementById('inPhoto'),
        photoZoom: document.getElementById('inPhotoZoom'),
        photoX: document.getElementById('inPhotoX'),
        photoY: document.getElementById('inPhotoY'),
        printMode: document.getElementById('inPrintMode'),
        bulkExcel: document.getElementById('inBulkExcel'),
        bulkPhotos: document.getElementById('inBulkPhotos'),
        bulkDefIssue: document.getElementById('bulkDefIssue'),
        bulkDefExpiry: document.getElementById('bulkDefExpiry'),
        bulkDefAddress: document.getElementById('bulkDefAddress'),
        bulkDefContact: document.getElementById('bulkDefContact')
      };
    },

    utils: {
      showToast(message, isError = false) {
        const box = document.getElementById('toastBox');
        const msg = document.getElementById('toastMsg');
        if (!box || !msg) return;
        msg.textContent = message;
        box.classList.remove('hidden', 'bg-slate-900', 'bg-rose-700');
        box.classList.add(isError ? 'bg-rose-700' : 'bg-slate-900');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => box.classList.add('hidden'), 3400);
      },

      escapeHtml(str) {
        return String(str ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      },

      sanitizeFileName(str) {
        return String(str || 'student')
          .replace(/[^a-z0-9_-]/gi, '_')
          .replace(/_+/g, '_')
          .replace(/^_|_$/g, '')
          .toLowerCase() || 'student';
      },

      normalizeMatchKey(str) {
        return String(str || '')
          .toLowerCase()
          .replace(/\.[^/.]+$/, '')
          .replace(/[^a-z0-9]/g, '');
      },

      fitCardsToViewport() {
        document.querySelectorAll('[data-card-stage]').forEach((stage) => {
          const parentWidth = stage.parentElement ? stage.parentElement.clientWidth : 360;
          if (parentWidth > 0 && parentWidth < 360) {
            const scale = Math.max(0.65, (parentWidth - 8) / 360);
            stage.style.transform = `scale(${scale})`;
            stage.style.marginBottom = `${-(572 * (1 - scale))}px`;
          } else {
            stage.style.transform = 'scale(1)';
            stage.style.marginBottom = '0px';
          }
        });
      }
    }
  });
})();