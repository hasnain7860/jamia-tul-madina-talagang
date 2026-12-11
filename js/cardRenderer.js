(function () {
  'use strict';

  const App = window.JamiaApp;

  function createCardBgSvg() {
    return `
      <svg class="absolute top-0 left-0 w-full h-full pointer-events-none" viewBox="0 0 360 572" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M 0,138 L 360,82 L 360,122 L 50,302 Q 36,310 22,300 L 0,284 Z" fill="#e6e8ea" />
        <path d="M 262,0 L 360,0 L 360,82 Q 360,92 350,98 L 194,188 Q 178,197 162,188 L 112,158 L 262,74 Z" fill="#7bc133" />
        <path d="M 0,0 L 264,0 L 264,74 Q 264,92 248,101 L 92,191 Q 78,199 64,190 L 0,149 Z" fill="#007673" />
        <path d="M 304,515 Q 320,501 338,510 L 360,524 L 360,572 L 285,572 Z" fill="#7bc133" />
        <path d="M 136,572 L 270,498 Q 284,490 299,499 L 360,536 L 360,572 Z" fill="#007673" />
      </svg>
    `;
  }

  function createJamiaLogoSvg(uid) {
    return `
      <svg viewBox="0 0 180 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="globeGrad_${uid}" cx="45%" cy="38%" r="58%">
            <stop offset="0%" stop-color="#f1f5f9" />
            <stop offset="45%" stop-color="#b8c9e0" />
            <stop offset="100%" stop-color="#627cad" />
          </radialGradient>
          <linearGradient id="domeGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#149647" />
            <stop offset="55%" stop-color="#066e31" />
            <stop offset="100%" stop-color="#034a20" />
          </linearGradient>
          <linearGradient id="nibGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#facc15" />
            <stop offset="50%" stop-color="#fef08a" />
            <stop offset="100%" stop-color="#d97706" />
          </linearGradient>
          <path id="arcMain_${uid}" d="M 30,95 A 60,60 0 0,0 150,95" />
          <path id="arcSub_${uid}" d="M 17,95 A 73,73 0 0,0 163,95" />
          <clipPath id="globeClip_${uid}">
            <circle cx="90" cy="79" r="59" />
          </clipPath>
        </defs>
        <g stroke="rgba(255,255,255,0.7)" stroke-width="1.3" stroke-linecap="round">
          <line x1="90" y1="20" x2="90" y2="2" />
          <line x1="80" y1="21" x2="72" y2="4" />
          <line x1="100" y1="21" x2="108" y2="4" />
          <line x1="70" y1="24" x2="55" y2="10" />
          <line x1="110" y1="24" x2="125" y2="10" />
          <line x1="62" y1="29" x2="43" y2="18" />
          <line x1="118" y1="29" x2="137" y2="18" />
        </g>
        <circle cx="90" cy="95" r="78" fill="#118c43" stroke="#0c6e34" stroke-width="1.5" />
        <circle cx="90" cy="79" r="59" fill="url(#globeGrad_${uid})" />
        <g clip-path="url(#globeClip_${uid})" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1">
          <ellipse cx="90" cy="79" rx="15" ry="59" />
          <ellipse cx="90" cy="79" rx="32" ry="59" />
          <ellipse cx="90" cy="79" rx="47" ry="59" />
          <line x1="90" y1="20" x2="90" y2="138" />
          <line x1="31" y1="79" x2="149" y2="79" />
          <path d="M 35,56 Q 90,69 145,56" />
          <path d="M 42,37 Q 90,50 138,37" />
          <path d="M 35,102 Q 90,89 145,102" />
          <path d="M 42,121 Q 90,108 138,121" />
        </g>
        <g transform="translate(90, 21)">
          <path d="M 0,0 L 8.5,17 L 5.5,33 L -5.5,33 L -8.5,17 Z" fill="url(#nibGrad_${uid})" stroke="#b45309" stroke-width="1" />
          <line x1="0" y1="1" x2="0" y2="20" stroke="#92400e" stroke-width="1.2" />
          <circle cx="0" cy="21" r="2.1" fill="#92400e" />
          <rect x="-6" y="31.5" width="12" height="3.2" rx="1" fill="#eab308" stroke="#b45309" stroke-width="0.8" />
        </g>
        <g>
          <line x1="90" y1="57" x2="90" y2="65" stroke="#facc15" stroke-width="1.7" />
          <circle cx="90" cy="60" r="1.7" fill="#facc15" />
          <path d="M 66,94 C 66,74 78,64 90,64 C 102,64 114,74 114,94 Z" fill="url(#domeGrad_${uid})" stroke="#023d1a" stroke-width="1" />
          <rect x="64" y="93" width="52" height="9.5" fill="#ffffff" />
          <g fill="#0c2d57">
            <path d="M 67,102.5 L 67,96.8 Q 70,94 73,96.8 L 73,102.5 Z" />
            <path d="M 75.5,102.5 L 75.5,96.8 Q 78.5,94 81.5,96.8 L 81.5,102.5 Z" />
            <path d="M 84,102.5 L 84,96.8 Q 87,94 90,96.8 L 90,102.5 Z" />
            <path d="M 92.5,102.5 L 92.5,96.8 Q 95.5,94 98.5,96.8 L 98.5,102.5 Z" />
            <path d="M 101,102.5 L 101,96.8 Q 104,94 107,96.8 L 107,102.5 Z" />
            <path d="M 109.5,102.5 L 109.5,96.8 Q 112,94 114,96.8 L 114,102.5 Z" />
          </g>
          <rect x="67" y="102.5" width="46" height="5.5" fill="#1e293b" />
          <path d="M 69,108 L 75,102.5 L 81,108 L 87,102.5 L 93,108 L 99,102.5 L 105,108 L 111,102.5" fill="none" stroke="#e2e8f0" stroke-width="1.1" />
        </g>
        <g>
          <path d="M 38,118 L 90,122 L 142,118 L 138,123 L 90,126 L 42,123 Z" fill="rgba(0,0,0,0.22)" />
          <path d="M 39,111 L 48,100 Q 71,100 90,110 L 90,121 Q 67,115 39,118 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
          <path d="M 141,111 L 132,100 Q 109,100 90,110 L 90,121 Q 113,115 141,118 Z" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
          <path d="M 39,111 Q 67,110 90,118 Q 113,110 141,111 L 141,118 Q 113,116 90,122 Q 67,116 39,118 Z" fill="#e2e8f0" />
        </g>
        <text fill="#ffffff" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="11.2" letter-spacing="0.35">
          <textPath href="#arcMain_${uid}" startOffset="50%" text-anchor="middle">JAMIA-TUL-MADINA</textPath>
        </text>
        <text fill="#e2f7e9" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="7.1" letter-spacing="0.2">
          <textPath href="#arcSub_${uid}" startOffset="50%" text-anchor="middle">(Dawat-e-Islami)</textPath>
        </text>
      </svg>
    `;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      return;
    }
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawStudentPhotoOnCanvas(canvas, imgObj, zoomPct = 100, offsetX = 0, offsetY = 0) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2;
    const outerR = 164;
    const borderPx = 10;
    const innerR = outerR - borderPx;

    ctx.clearRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.fillStyle = '#d1d5db';
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, innerR, 0, Math.PI * 2);
    ctx.clip();

    const bgGrad = ctx.createRadialGradient(cx, cy * 0.85, 16, cx, cy, innerR * 1.15);
    bgGrad.addColorStop(0, '#38bdf8');
    bgGrad.addColorStop(0.55, '#0099ff');
    bgGrad.addColorStop(1, '#0284c7');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    if (imgObj && imgObj.naturalWidth > 0) {
      const diameter = innerR * 2;
      const baseScale = Math.max(diameter / imgObj.naturalWidth, diameter / imgObj.naturalHeight);
      const scale = baseScale * (zoomPct / 100);
      const drawW = imgObj.naturalWidth * scale;
      const drawH = imgObj.naturalHeight * scale;
      const drawX = cx - drawW / 2 + offsetX * 2;
      const drawY = cy - drawH / 2 + offsetY * 2;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imgObj, drawX, drawY, drawW, drawH);
    } else {
      const s = W / 200;
      ctx.save();
      ctx.scale(s, s);

      ctx.beginPath();
      ctx.moveTo(24, 205);
      ctx.bezierCurveTo(28, 154, 62, 142, 100, 142);
      ctx.bezierCurveTo(138, 142, 172, 154, 176, 205);
      ctx.closePath();
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(83, 144);
      ctx.lineTo(100, 162);
      ctx.lineTo(117, 144);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.fillStyle = '#b07550';
      drawRoundedRect(ctx, 85, 122, 30, 26, 10);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(100, 96, 34, 40, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#c0835c';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(55, 82);
      ctx.bezierCurveTo(53, 42, 75, 26, 102, 26);
      ctx.bezierCurveTo(129, 26, 149, 44, 145, 82);
      ctx.bezierCurveTo(132, 66, 116, 58, 100, 58);
      ctx.bezierCurveTo(82, 58, 68, 68, 55, 82);
      ctx.closePath();
      ctx.fillStyle = '#f8fafc';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(60, 72);
      ctx.quadraticCurveTo(100, 45, 142, 68);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(15, 23, 42, 0.58)';
      drawRoundedRect(ctx, 42, 166, 116, 20, 10);
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.font = '600 9.5px Inter, Arial, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('UPLOAD PHOTO', 100, 176.5);

      ctx.restore();
    }
    ctx.restore();
  }

  function buildFrontCardHtml(data, uid) {
    const esc = App.utils.escapeHtml;
    return `
      <div class="id-card" data-card-front="${uid}">
        ${createCardBgSvg()}
        <div class="logo-slot absolute" style="top: 12px; left: 32px; width: 108px; height: 108px;">
          ${createJamiaLogoSvg('f_' + uid)}
        </div>
        <div class="absolute" style="top: 114px; left: 98px; width: 164px; height: 164px;">
          <canvas class="student-photo-canvas" width="328" height="328" style="width: 164px; height: 164px; border-radius: 50%; display: block;"></canvas>
        </div>
        <div class="absolute left-0 right-0 flex flex-col items-center px-5" style="top: 298px;">
          <div class="text-[23px] font-bold text-black tracking-tight text-center leading-[1.25] break-words max-w-full">
            ${esc(data.name || 'Student Name')}
          </div>
          <div class="bg-black" style="width: 190px; height: 2px; margin-top: 8px;"></div>
        </div>
        <div class="absolute left-0 right-0 px-[44px]" style="top: 356px;">
          <div class="grid text-[14px] leading-[1.55] text-[#111111]" style="grid-template-columns: 124px 14px 1fr; row-gap: 4px;">
            <div>Reg #</div>
            <div class="text-center font-medium">:</div>
            <div class="break-words">${esc(data.reg || '-')}</div>

            <div>Student ID</div>
            <div class="text-center font-medium">:</div>
            <div class="break-words">${esc(data.studentId || '-')}</div>

            <div>Date of birth</div>
            <div class="text-center font-medium">:</div>
            <div class="break-words">${esc(data.dob || '-')}</div>

            <div>Father/Guardian</div>
            <div class="text-center font-medium">:</div>
            <div class="break-words">${esc(data.father || '-')}</div>

            <div>Class</div>
            <div class="text-center font-medium">:</div>
            <div class="break-words">${esc(data.className || '-')}</div>
          </div>
        </div>
      </div>
    `;
  }

  function buildBackCardHtml(data, uid) {
    const esc = App.utils.escapeHtml;
    return `
      <div class="id-card" data-card-back="${uid}">
        ${createCardBgSvg()}
        <div class="logo-slot absolute" style="top: 12px; left: 46px; width: 120px; height: 120px;">
          ${createJamiaLogoSvg('b_' + uid)}
        </div>
        <div class="absolute flex items-center" style="top: 175px; right: 6px; transform: rotate(-28deg); transform-origin: center;">
          <div class="flex items-end text-black font-extrabold tracking-tight select-none" style="font-size: 21px; line-height: 1; letter-spacing: -0.03em;">
            <span>DAWAT</span>
            <svg class="inline-block mx-[1.5px]" style="width: 14px; height: 27px; margin-bottom: -1px;" viewBox="0 0 28 54" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="14" y1="2" x2="14" y2="8" stroke="#000" stroke-width="2" />
              <path d="M 8,16 Q 14,7 20,16 Z" fill="#000" />
              <rect x="6" y="16" width="16" height="3" rx="1" fill="#000" />
              <rect x="9" y="20" width="10" height="7" fill="#000" />
              <rect x="7" y="27.5" width="14" height="2.8" rx="1" fill="#000" />
              <rect x="9" y="31.5" width="10" height="7.5" fill="#000" />
              <rect x="7" y="40" width="14" height="3" rx="1" fill="#000" />
              <rect x="8.5" y="44" width="11" height="8" fill="#000" />
            </svg>
            <span>ISLAMI</span>
          </div>
        </div>
        <div class="absolute left-0 right-0 px-[48px]" style="top: 248px;">
          <div class="grid text-[14px] leading-[1.6] text-[#111111]" style="grid-template-columns: 118px 16px 1fr;">
            <div>Date of Issue</div>
            <div class="text-center font-medium">:</div>
            <div>${esc(data.issueDate || '-')}</div>

            <div>Expires date</div>
            <div class="text-center font-medium">:</div>
            <div>${esc(data.expiryDate || '-')}</div>
          </div>
        </div>
        <div class="absolute bg-black" style="top: 298px; left: 9%; width: 82%; height: 1.5px;"></div>
        <div class="absolute left-0 right-0 flex flex-col px-[46px]" style="top: 308px;">
          <div class="flex items-start gap-2 text-[13px] leading-[1.38] text-[#111111]">
            <span class="shrink-0 rounded-full mt-[4.5px]" style="width: 8.5px; height: 8.5px; background-color: #007673;"></span>
            <div class="break-words">${esc(data.board || 'Affiliate with Kanzul Madaris Board of Pakistan')}</div>
          </div>
          <div class="flex items-start gap-2 text-[13px] leading-[1.38] text-[#111111] mt-1.5">
            <span class="shrink-0 rounded-full mt-[4.5px]" style="width: 8.5px; height: 8.5px; background-color: #007673;"></span>
            <div>After receiving the lost card deliver it to the concerned jamia.</div>
          </div>
          <div class="flex items-center justify-end gap-2" style="margin-top: 6px; margin-bottom: 10px;">
            <div dir="rtl" class="urdu-font text-[14px] font-semibold text-[#111111] text-right">
              گمشدہ کارڈ ملنے پر متعلقہ جامعہ پہنچادیں۔
            </div>
            <span class="shrink-0 rounded-full" style="width: 8.5px; height: 8.5px; background-color: #007673;"></span>
          </div>
          <div class="text-[13px] leading-[1.5] text-[#111111]" style="margin-top: 4px;">
            <div class="break-words">Address: ${esc(data.jamiaAddress || '-')}</div>
            <div>Principle Cont# : ${esc(data.contact || '-')}</div>
          </div>
        </div>
        <div class="absolute flex flex-col items-center" style="top: 506px; left: 48px; width: 135px;">
          <div class="w-full bg-black" style="height: 1.5px;"></div>
          <div class="text-[13px] leading-[1.32] text-[#111111] text-center mt-1.5">
            Principle Sign<br />or Stamp
          </div>
        </div>
      </div>
    `;
  }

  App.renderer = {
    drawStudentPhotoOnCanvas,
    buildFrontCardHtml,
    buildBackCardHtml
  };
})();