// Viral CapCut / TikTok 2026 -> 2027 Templates

export const TEMPLATES = [
  {
    id: 'final-cut-2027',
    name: '365/365 The Final Cut',
    tag: 'Trending #1',
    slots: 30,
    totalDur: 24.0,
    bpm: 124,
    musicStyle: 'cinematic',
    desc: 'Counter 1/365→365/365, animasi odometer 2026→2027, strobe flash B&W, lalu 30 foto + rolling movie end credits.'
  },
  {
    id: 'polaroid-12',
    name: '12 Bulan Photo Dump',
    tag: 'Aesthetic',
    slots: 12,
    totalDur: 14.5,
    bpm: 105,
    musicStyle: 'lofi',
    desc: 'Tumpukan Polaroid Jan–Des 2026 jatuh bergantian di atas latar blur lembut dengan caption elegan.'
  },
  {
    id: 'flash-strobe-15',
    name: 'Kinetic Strobe 2026→2027',
    tag: 'Beat Drop',
    slots: 15,
    totalDur: 13.5,
    bpm: 132,
    musicStyle: 'edm',
    desc: 'Intro kinetic teks cepat B&W (THANK YOU / FOR / 2026) → 15 foto zoom punch & slide beat-drop.'
  },
  {
    id: 'film-strip-10',
    name: '35mm Kodak Film Strip',
    tag: 'Film Look',
    slots: 10,
    totalDur: 15.0,
    bpm: 98,
    musicStyle: 'lofi',
    desc: 'Gulungan film 35mm bergerak vertikal dengan lubang sprocket, date stamp \'26 12 31, dan tone hangat.'
  },
  {
    id: 'editorial-8',
    name: 'Editorial Magazine Recap',
    tag: 'Vogue Style',
    slots: 8,
    totalDur: 14.0,
    bpm: 112,
    musicStyle: 'synth',
    desc: 'Gaya majalah editorial: split-frame bersih, tipografi besar, chapter 01–08, dan transisi wipe modern.'
  }
];

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];

export function getTemplateDuration(tpl) {
  return tpl.totalDur;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp(t, 0, 1), 3);
}

function easeInOutCubic(t) {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function drawCoverImage(ctx, img, w, h, scale = 1, offsetX = 0, offsetY = 0) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const baseScale = Math.max(w / iw, h / ih) * scale;
  const dw = iw * baseScale;
  const dh = ih * baseScale;
  const dx = (w - dw) / 2 + offsetX;
  const dy = (h - dh) / 2 + offsetY;
  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawCoverInRect(ctx, img, rx, ry, rw, rh, scale = 1, ox = 0, oy = 0) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const sc = Math.max(rw / iw, rh / ih) * scale;
  const dw = iw * sc;
  const dh = ih * sc;
  ctx.drawImage(img, rx + (rw - dw) / 2 + ox, ry + (rh - dh) / 2 + oy, dw, dh);
  ctx.restore();
}

function drawVignette(ctx, w, h, alpha = 0.5) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, h * 0.72);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, `rgba(0,0,0,${alpha})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function drawText(ctx, text, x, y, font, color = '#fff', align = 'center', shadow = false) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  if (shadow) {
    ctx.shadowColor = 'rgba(0,0,0,0.75)';
    ctx.shadowBlur = 18;
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

// =========================================================================
// TEMPLATE 1: 365/365 THE FINAL CUT (Recreated from viral reference video)
// =========================================================================
function renderFinalCut(ctx, w, h, t, tpl, photos, opts) {
  const s = w / 720;
  const getPhoto = (i) => (photos.length ? photos[i % photos.length] : null);
  const bgImg = getPhoto(0);

  // ACT 1: 0.0s -> 7.6s (Day counter + Odometer 2026 -> 2027)
  if (t < 7.6) {
    // Dramatic crimson/sunset graded background
    if (bgImg) {
      ctx.save();
      drawCoverImage(ctx, bgImg, w, h, 1.08 + (t / 7.6) * 0.06);
      // Warm crimson cinematic overlay
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(210, 42, 22, 0.85)';
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#4a0808');
      g.addColorStop(0.5, '#b81d13');
      g.addColorStop(1, '#120303');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    // Subtle dark gradient for legibility
    const topGrad = ctx.createLinearGradient(0, 0, 0, h);
    topGrad.addColorStop(0, 'rgba(0,0,0,0.45)');
    topGrad.addColorStop(0.35, 'rgba(0,0,0,0.15)');
    topGrad.addColorStop(1, 'rgba(0,0,0,0.65)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, h);

    const baseX = w * 0.17;
    const numY = h * 0.30;
    const labelY = h * 0.225;

    if (t < 2.6) {
      // Phase 1A: Rapid ticking 1/365 -> 365/365 and 1 -> 2026
      const p = clamp(t / 2.4, 0, 1);
      const eased = easeOutCubic(p);
      const day = Math.max(1, Math.min(365, Math.round(1 + eased * 364)));
      const yearNum = Math.max(1, Math.min(2026, Math.round(1 + Math.pow(p, 1.35) * 2025)));

      drawText(ctx, `${day}/365`, baseX, labelY, `600 ${26 * s}px Oswald, Inter, sans-serif`, 'rgba(255,255,255,0.92)', 'left', true);
      drawText(ctx, String(yearNum), baseX, numY, `700 ${136 * s}px Oswald, "Bebas Neue", sans-serif`, '#ffffff', 'left', true);
    } else if (t < 3.5) {
      // Phase 1B: Hold 365/365 GOODBYE + 2026
      const p = clamp((t - 2.6) / 0.5, 0, 1);
      const byeAlpha = easeOutCubic(p);
      drawText(ctx, '365/365', baseX, labelY, `600 ${26 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.9)', 'left', true);
      ctx.save();
      ctx.globalAlpha = byeAlpha;
      drawText(ctx, 'GOODBYE', baseX + 105 * s, labelY, `600 ${26 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      ctx.restore();
      drawText(ctx, '2026', baseX, numY, `700 ${136 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
    } else if (t < 5.0) {
      // Phase 1C: Odometer digit roll 6 -> 7, GOODBYE -> WELCOME
      const p = easeInOutCubic((t - 3.5) / 1.15);

      // Top label crossfade/slide
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, labelY - 24 * s, w, 48 * s);
      ctx.clip();
      ctx.globalAlpha = 1 - p;
      drawText(ctx, '365/365  GOODBYE', baseX, labelY - p * 36 * s, `600 ${26 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      ctx.globalAlpha = p;
      drawText(ctx, 'W E L C O M E', baseX, labelY + (1 - p) * 36 * s, `600 ${26 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      ctx.restore();

      // Static "202" + rolling "6" -> "7"
      const fontBig = `700 ${136 * s}px Oswald, sans-serif`;
      ctx.font = fontBig;
      const prefixW = ctx.measureText('202').width;
      drawText(ctx, '202', baseX, numY, fontBig, '#ffffff', 'left', true);

      const digitH = 148 * s;
      ctx.save();
      ctx.beginPath();
      ctx.rect(baseX + prefixW - 4 * s, numY - digitH * 0.55, 110 * s, digitH * 1.1);
      ctx.clip();
      drawText(ctx, '6', baseX + prefixW, numY - p * digitH, fontBig, '#ffffff', 'left', true);
      drawText(ctx, '7', baseX + prefixW, numY + (1 - p) * digitH, fontBig, '#ffffff', 'left', true);
      ctx.restore();

      // Sub-caption "A NEW BEGINNING" fading in
      if (p > 0.45) {
        ctx.save();
        ctx.globalAlpha = clamp((p - 0.45) / 0.55, 0, 1);
        drawText(ctx, 'A NEW BEGINNING', baseX + 4 * s, numY + 86 * s, `600 ${22 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.9)', 'left', true);
        ctx.restore();
      }
    } else {
      // Phase 1D: Dramatic hold on WELCOME 2027 / A NEW BEGINNING
      drawText(ctx, 'W E L C O M E', baseX, labelY, `600 ${26 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.92)', 'left', true);
      drawText(ctx, '2027', baseX, numY, `700 ${136 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      drawText(ctx, 'A NEW BEGINNING', baseX + 4 * s, numY + 86 * s, `600 ${22 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.9)', 'left', true);
    }
    return;
  }

  // ACT 2: 7.6s -> 9.6s (High-impact Black & White Strobe Flash: 2 -> 20 -> 202 -> 2026)
  if (t < 9.6) {
    const localT = t - 7.6;
    const steps = [
      { bg: '#050507', fg: '#ffffff', txt: '2' },
      { bg: '#ffffff', fg: '#050507', txt: '20' },
      { bg: '#050507', fg: '#ffffff', txt: '202' },
      { bg: '#ffffff', fg: '#050507', txt: '2026' }
    ];
    const stepIdx = Math.min(3, Math.floor((localT / 2.0) * 4));
    const cur = steps[stepIdx];
    ctx.fillStyle = cur.bg;
    ctx.fillRect(0, 0, w, h);
    drawText(ctx, cur.txt, w / 2, h / 2, `700 ${145 * s}px Oswald, sans-serif`, cur.fg, 'center', false);
    return;
  }

  // ACT 3: 9.6s -> 24.0s (30 Crisp Photo Cuts + Right-Edge Dark Vignette + Scrolling Movie End Credits)
  const montageDur = 13.4; // 9.6 -> 23.0
  const fadeOutDur = 1.0;  // 23.0 -> 24.0
  const relT = t - 9.6;
  const photoDur = montageDur / tpl.slots;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / photoDur));
  const localP = clamp((relT - idx * photoDur) / photoDur, 0, 1);
  const img = getPhoto(idx);

  if (img) {
    const zoom = 1.03 + localP * 0.04;
    drawCoverImage(ctx, img, w, h, zoom);
  }

  // Right-side cinematic dark gradient (for movie end-credits legibility, just like reference)
  const rightGrad = ctx.createLinearGradient(w * 0.38, 0, w, 0);
  rightGrad.addColorStop(0, 'rgba(0,0,0,0)');
  rightGrad.addColorStop(0.55, 'rgba(0,0,0,0.48)');
  rightGrad.addColorStop(1, 'rgba(0,0,0,0.92)');
  ctx.fillStyle = rightGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle top/bottom vignette
  drawVignette(ctx, w, h, 0.35);

  // Scrolling Cinema End Credits along the right edge
  const sub = (opts.subText || 'My 2026 Story').toUpperCase();
  const intro = (opts.introText || 'GOODBYE 2026').toUpperCase();
  const outro = (opts.outroText || 'WELCOME 2027').toUpperCase();
  const credits = [
    { type: 'title', text: 'THE FINAL CUT' },
    { type: 'space' },
    { type: 'role', text: 'A FILM BY' },
    { type: 'name', text: sub },
    { type: 'space' },
    { type: 'role', text: 'CHAPTER' },
    { type: 'name', text: '365 DAYS OF 2026' },
    { type: 'space' },
    { type: 'role', text: 'STARRING' },
    { type: 'name', text: 'EVERY MEMORY' },
    { type: 'name', text: 'EVERY LESSON' },
    { type: 'name', text: 'EVERY SMILE' },
    { type: 'space' },
    { type: 'role', text: 'DIRECTED BY' },
    { type: 'name', text: 'TIME & DESTINY' },
    { type: 'space' },
    { type: 'role', text: 'HIGHLIGHTS' },
    { type: 'name', text: 'JANUARY — DECEMBER' },
    { type: 'name', text: intro },
    { type: 'space' },
    { type: 'role', text: 'SPECIAL THANKS' },
    { type: 'name', text: 'FAMILY & FRIENDS' },
    { type: 'name', text: 'WHO STAYED IN 2026' },
    { type: 'space' },
    { type: 'role', text: 'NEXT CHAPTER' },
    { type: 'title', text: outro },
    { type: 'name', text: '2027' }
  ];

  const creditProgress = clamp(relT / montageDur, 0, 1);
  const lineH = 26 * s;
  const totalCreditsH = credits.length * lineH;
  const startY = h * 0.96 - creditProgress * (totalCreditsH + h * 0.72);
  const creditX = w * 0.84;

  ctx.save();
  credits.forEach((item, i) => {
    const y = startY + i * lineH;
    if (y < -40 || y > h + 40 || item.type === 'space') return;
    if (item.type === 'title') {
      drawText(ctx, item.text, creditX, y, `700 ${17 * s}px Oswald, Inter, sans-serif`, '#ffffff', 'center', false);
    } else if (item.type === 'role') {
      drawText(ctx, item.text, creditX, y, `600 ${11 * s}px Inter, sans-serif`, 'rgba(255,255,255,0.6)', 'center', false);
    } else {
      drawText(ctx, item.text, creditX, y, `600 ${14 * s}px Inter, sans-serif`, 'rgba(255,255,255,0.92)', 'center', false);
    }
  });
  ctx.restore();

  // Clean fade to black at the end
  if (relT > montageDur) {
    const fadeP = clamp((relT - montageDur) / fadeOutDur, 0, 1);
    ctx.fillStyle = `rgba(0,0,0,${fadeP})`;
    ctx.fillRect(0, 0, w, h);
  }
}

// =========================================================================
// TEMPLATE 2: 12 BULAN PHOTO DUMP (Polished Polaroid Stack)
// =========================================================================
function renderPolaroidDump(ctx, w, h, t, tpl, photos, opts) {
  const s = w / 720;
  const getPhoto = (i) => (photos.length ? photos[i % photos.length] : null);
  const introDur = 2.0;
  const outroDur = 2.3;
  const photoAreaDur = tpl.totalDur - introDur - outroDur;
  const photoDur = photoAreaDur / tpl.slots;

  if (t < introDur) {
    const p = clamp(t / introDur, 0, 1);
    const bg = getPhoto(0);
    if (bg) {
      ctx.save();
      ctx.filter = `blur(${Math.round(18 * s)}px) brightness(0.45)`;
      drawCoverImage(ctx, bg, w, h, 1.15 + p * 0.08);
      ctx.restore();
    }
    drawText(ctx, '2026', w / 2, h * 0.43, `italic 700 ${130 * s}px "Playfair Display", Georgia, serif`, '#fff', 'center', true);
    drawText(ctx, opts.introText || 'Photo Dump', w / 2, h * 0.54, `600 ${34 * s}px Inter, sans-serif`, 'rgba(255,255,255,0.9)', 'center', true);
    return;
  }

  if (t >= introDur + photoAreaDur) {
    const p = clamp((t - introDur - photoAreaDur) / outroDur, 0, 1);
    const bg = getPhoto(tpl.slots - 1);
    if (bg) {
      ctx.save();
      ctx.filter = `blur(${Math.round(20 * s)}px) brightness(0.4)`;
      drawCoverImage(ctx, bg, w, h, 1.12);
      ctx.restore();
    }
    const sc = 0.9 + easeOutCubic(Math.min(1, p * 2)) * 0.1;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(sc, sc);
    drawText(ctx, '2027', 0, -40 * s, `italic 700 ${140 * s}px "Playfair Display", Georgia, serif`, '#ffffff', 'center', true);
    drawText(ctx, opts.outroText || 'New Chapter ✨', 0, 56 * s, `600 ${34 * s}px Inter, sans-serif`, '#f5d0a9', 'center', true);
    ctx.restore();
    return;
  }

  const relT = t - introDur;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / photoDur));
  const localP = clamp((relT - idx * photoDur) / photoDur, 0, 1);
  const curImg = getPhoto(idx);

  // Blurred current background
  if (curImg) {
    ctx.save();
    ctx.filter = `blur(${Math.round(22 * s)}px) brightness(0.48)`;
    drawCoverImage(ctx, curImg, w, h, 1.2);
    ctx.restore();
  }

  const drawPolaroid = (pIdx, dropProgress) => {
    const img = getPhoto(pIdx);
    if (!img) return;
    const angles = [-0.07, 0.055, -0.04, 0.075, -0.06, 0.045];
    const angle = angles[pIdx % angles.length];
    const cardW = w * 0.78;
    const cardH = cardW * 1.2;
    const pad = 26 * s;
    const dropY = (1 - easeOutCubic(Math.min(1, dropProgress * 2.4))) * -h * 0.55;

    ctx.save();
    ctx.translate(w / 2, h / 2 + dropY);
    ctx.rotate(angle);

    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 32 * s;
    ctx.fillStyle = '#faf8f2';
    ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
    ctx.shadowBlur = 0;

    // Masking tape at top
    ctx.fillStyle = 'rgba(235, 225, 200, 0.55)';
    ctx.fillRect(-55 * s, -cardH / 2 - 14 * s, 110 * s, 28 * s);

    drawCoverInRect(ctx, img, -cardW / 2 + pad, -cardH / 2 + pad, cardW - pad * 2, cardH - pad * 4.2, 1.04);
    drawText(ctx, `${MONTHS[pIdx % 12]} 2026`, 0, cardH / 2 - pad * 1.55, `italic 700 ${34 * s}px "Playfair Display", Georgia, serif`, '#252525', 'center', false);
    ctx.restore();
  };

  // Draw up to 2 previous polaroids underneath for realistic stack depth
  if (idx >= 2) drawPolaroid(idx - 2, 1);
  if (idx >= 1) drawPolaroid(idx - 1, 1);
  drawPolaroid(idx, localP);
}

// =========================================================================
// TEMPLATE 3: KINETIC STROBE 2026 -> 2027 (CapCut Beat Drop)
// =========================================================================
function renderKineticStrobe(ctx, w, h, t, tpl, photos, opts) {
  const s = w / 720;
  const getPhoto = (i) => (photos.length ? photos[i % photos.length] : null);
  const introDur = 2.4;
  const outroDur = 2.1;
  const photoAreaDur = tpl.totalDur - introDur - outroDur;
  const photoDur = photoAreaDur / tpl.slots;

  if (t < introDur) {
    const words = ['THANK YOU', 'FOR THE', 'MEMORIES', '2026'];
    const i = Math.min(3, Math.floor((t / introDur) * 4));
    const isWhite = i % 2 === 1;
    ctx.fillStyle = isWhite ? '#ffffff' : '#08080c';
    ctx.fillRect(0, 0, w, h);
    drawText(ctx, words[i], w / 2, h / 2, `700 ${i === 3 ? 165 * s : 92 * s}px Oswald, sans-serif`, isWhite ? '#08080c' : '#ffffff', 'center', false);
    return;
  }

  if (t >= introDur + photoAreaDur) {
    const p = clamp((t - introDur - photoAreaDur) / outroDur, 0, 1);
    ctx.fillStyle = '#07070b';
    ctx.fillRect(0, 0, w, h);
    const sc = 1.25 - easeOutCubic(Math.min(1, p * 2.2)) * 0.25;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(sc, sc);
    drawText(ctx, '2027', 0, -40 * s, `700 ${170 * s}px Oswald, sans-serif`, '#ffffff', 'center', false);
    drawText(ctx, (opts.outroText || 'WELCOME 2027').toUpperCase(), 0, 66 * s, `700 ${34 * s}px Oswald, sans-serif`, '#fe2c55', 'center', false);
    ctx.restore();
    return;
  }

  const relT = t - introDur;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / photoDur));
  const localP = clamp((relT - idx * photoDur) / photoDur, 0, 1);
  const img = getPhoto(idx);

  if (img) {
    // Hard beat-drop zoom punch + alternate slide
    const zoom = 1.32 - easeOutCubic(localP) * 0.26;
    const dir = idx % 2 === 0 ? 1 : -1;
    const slideX = (1 - easeOutCubic(Math.min(1, localP * 3))) * dir * 90 * s;
    drawCoverImage(ctx, img, w, h, zoom, slideX, 0);
  }

  drawVignette(ctx, w, h, 0.45);
  if (localP < 0.16) {
    ctx.fillStyle = `rgba(255,255,255,${(1 - localP / 0.16) * 0.75})`;
    ctx.fillRect(0, 0, w, h);
  }
  drawText(ctx, `2026 // ${String(idx + 1).padStart(2, '0')}`, w / 2, h - 85 * s, `700 ${30 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.9)', 'center', true);
}

// =========================================================================
// TEMPLATE 4: 35MM KODAK FILM STRIP (Continuous vertical film roll)
// =========================================================================
function renderFilmStrip(ctx, w, h, t, tpl, photos, opts) {
  const s = w / 720;
  const getPhoto = (i) => (photos.length ? photos[i % photos.length] : null);
  const introDur = 1.8;
  const outroDur = 2.2;
  const rollDur = tpl.totalDur - introDur - outroDur;

  ctx.fillStyle = '#0e0c0a';
  ctx.fillRect(0, 0, w, h);

  if (t < introDur) {
    drawText(ctx, 'KODAK PORTRA 400', w / 2, h * 0.42, `600 ${26 * s}px Oswald, sans-serif`, '#e89b3c', 'center', false);
    drawText(ctx, '2026 ROLL', w / 2, h * 0.50, `700 ${110 * s}px Oswald, sans-serif`, '#f5efe6', 'center', false);
    return;
  }

  if (t >= introDur + rollDur) {
    drawText(ctx, 'END OF ROLL 2026', w / 2, h * 0.43, `600 ${26 * s}px Oswald, sans-serif`, '#e89b3c', 'center', false);
    drawText(ctx, '2027', w / 2, h * 0.52, `700 ${145 * s}px Oswald, sans-serif`, '#f5efe6', 'center', false);
    return;
  }

  const p = clamp((t - introDur) / rollDur, 0, 1);
  const frameW = w * 0.76;
  const frameH = h * 0.56;
  const gap = 52 * s;
  const stepH = frameH + gap;
  const totalScroll = (tpl.slots - 1) * stepH;
  const scrollY = p * totalScroll;

  const sideW = (w - frameW) / 2;

  // Draw visible film frames
  for (let i = 0; i < tpl.slots; i++) {
    const fy = (h - frameH) / 2 + i * stepH - scrollY;
    if (fy + frameH < -60 || fy > h + 60) continue;

    const img = getPhoto(i);
    if (img) {
      drawCoverInRect(ctx, img, sideW, fy, frameW, frameH, 1.02);
      // Warm film tint
      ctx.fillStyle = 'rgba(255, 180, 95, 0.12)';
      ctx.fillRect(sideW, fy, frameW, frameH);
    }

    // Orange camera date stamp
    drawText(ctx, `'26  12  ${String(Math.min(31, 10 + i * 2)).padStart(2, '0')}`, sideW + frameW - 22 * s, fy + frameH - 26 * s, `700 ${24 * s}px monospace`, '#ff7b29', 'right', true);
    // Frame number on sprocket border
    drawText(ctx, `${String(i + 1).padStart(2, '0')}A`, sideW / 2, fy + frameH / 2, `700 ${18 * s}px monospace`, '#d48d3b', 'center', false);
  }

  // Scrolling 35mm sprocket holes on both edges
  const holePitch = 64 * s;
  const holeOffset = scrollY % holePitch;
  ctx.fillStyle = '#1f1b17';
  for (let y = -holeOffset; y < h + holePitch; y += holePitch) {
    ctx.beginPath();
    ctx.roundRect(18 * s, y, 28 * s, 36 * s, 6 * s);
    ctx.roundRect(w - 46 * s, y, 28 * s, 36 * s, 6 * s);
    ctx.fill();
  }
}

// =========================================================================
// TEMPLATE 5: EDITORIAL MAGAZINE RECAP (Vogue / Apple Style)
// =========================================================================
function renderEditorial(ctx, w, h, t, tpl, photos, opts) {
  const s = w / 720;
  const getPhoto = (i) => (photos.length ? photos[i % photos.length] : null);
  const introDur = 1.8;
  const outroDur = 2.2;
  const areaDur = tpl.totalDur - introDur - outroDur;
  const photoDur = areaDur / tpl.slots;

  if (t < introDur) {
    ctx.fillStyle = '#f6f4ef';
    ctx.fillRect(0, 0, w, h);
    drawText(ctx, 'ISSUE NO. 2026', w / 2, h * 0.36, `600 ${24 * s}px Inter, sans-serif`, '#666', 'center', false);
    drawText(ctx, 'THE RECAP', w / 2, h * 0.46, `italic 700 ${96 * s}px "Playfair Display", Georgia, serif`, '#111', 'center', false);
    drawText(ctx, (opts.subText || 'YEAR IN REVIEW').toUpperCase(), w / 2, h * 0.56, `600 ${22 * s}px Inter, sans-serif`, '#111', 'center', false);
    return;
  }

  if (t >= introDur + areaDur) {
    ctx.fillStyle = '#111114';
    ctx.fillRect(0, 0, w, h);
    drawText(ctx, 'NEXT ISSUE', w / 2, h * 0.38, `600 ${22 * s}px Inter, sans-serif`, '#aaa', 'center', false);
    drawText(ctx, '2027', w / 2, h * 0.48, `italic 700 ${150 * s}px "Playfair Display", Georgia, serif`, '#f6f4ef', 'center', false);
    drawText(ctx, (opts.outroText || 'WELCOME 2027').toUpperCase(), w / 2, h * 0.58, `600 ${26 * s}px Inter, sans-serif`, '#e0c097', 'center', false);
    return;
  }

  const relT = t - introDur;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / photoDur));
  const localP = clamp((relT - idx * photoDur) / photoDur, 0, 1);
  const img = getPhoto(idx);

  ctx.fillStyle = '#f6f4ef';
  ctx.fillRect(0, 0, w, h);

  // Magazine header
  drawText(ctx, '2026 ARCHIVE', 48 * s, 72 * s, `700 ${22 * s}px Inter, sans-serif`, '#111', 'left', false);
  drawText(ctx, `0${idx + 1} / 0${tpl.slots}`, w - 48 * s, 72 * s, `700 ${22 * s}px Inter, sans-serif`, '#111', 'right', false);

  // Horizontal reveal wipe on editorial frame
  const reveal = easeOutCubic(Math.min(1, localP * 2.4));
  const boxX = 48 * s;
  const boxY = 128 * s;
  const boxW = w - 96 * s;
  const boxH = h - 320 * s;

  if (img) {
    drawCoverInRect(ctx, img, boxX, boxY, boxW * reveal, boxH, 1.04 + localP * 0.05);
  }

  // Editorial bottom caption
  drawText(ctx, `Chapter ${String(idx + 1).padStart(2, '0')}`, 48 * s, h - 125 * s, `italic 700 ${54 * s}px "Playfair Display", Georgia, serif`, '#111', 'left', false);
  drawText(ctx, '2026 → 2027', w - 48 * s, h - 118 * s, `600 ${22 * s}px Inter, sans-serif`, '#555', 'right', false);
}

// =========================================================================
// MAIN DISPATCHER
// =========================================================================
export function renderFrame(ctx, w, h, t, tpl, photos, opts) {
  ctx.save();
  ctx.fillStyle = '#07070b';
  ctx.fillRect(0, 0, w, h);

  if (tpl.id === 'final-cut-2027') {
    renderFinalCut(ctx, w, h, t, tpl, photos, opts);
  } else if (tpl.id === 'polaroid-12') {
    renderPolaroidDump(ctx, w, h, t, tpl, photos, opts);
  } else if (tpl.id === 'flash-strobe-15') {
    renderKineticStrobe(ctx, w, h, t, tpl, photos, opts);
  } else if (tpl.id === 'film-strip-10') {
    renderFilmStrip(ctx, w, h, t, tpl, photos, opts);
  } else if (tpl.id === 'editorial-8') {
    renderEditorial(ctx, w, h, t, tpl, photos, opts);
  }

  ctx.restore();
}
