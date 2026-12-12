// Viral 2026 -> 2027 Video Templates

export const TEMPLATES = [
  { id:'scroll',name:'Infinite Scroll',dynamic:true,audioUrl:'sunset' },
  { id:'wall',name:'Photo Wall',dynamic:true,audioUrl:'midnight' },
  {
    id: 'final-cut-2027',
    name: '365 Final Cut',
    slots: 30,
    totalDur: 24.0,
    audioUrl: './assets/sound-final-cut.mp3',
    audioTitle: 'And with that, 2026 comes to an end'
  },
  {
    id: 'polaroid-12',
    name: '12 Bulan Dump',
    slots: 12,
    totalDur: 14.5,
    audioUrl: './assets/sound-polaroid.mp3',
    audioTitle: 'Nostalgic Lo-Fi Dump'
  },
  {
    id: 'flash-strobe-15',
    name: 'Strobe 2026',
    slots: 15,
    totalDur: 13.5,
    audioUrl: './assets/sound-strobe.mp3',
    audioTitle: 'Strobe Beat Drop'
  },
  {
    id: 'film-strip-10',
    name: '35mm Film',
    slots: 10,
    totalDur: 15.0,
    audioUrl: './assets/sound-film.mp3',
    audioTitle: 'Warm 35mm Ambient'
  },
  {
    id: 'editorial-8',
    name: 'Magazine',
    slots: 8,
    totalDur: 14.0,
    audioUrl: './assets/sound-magazine.mp3',
    audioTitle: 'Editorial Pulse'
  }
];

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];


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
  img.onFrame?.();
  const iw = img.videoWidth || img.naturalWidth || img.width;
  const ih = img.videoHeight || img.naturalHeight || img.height;
  const baseScale = Math.max(w / iw, h / ih) * scale;
  const dw = iw * baseScale;
  const dh = ih * baseScale;
  ctx.drawImage(img, (w - dw) / 2 + offsetX, (h - dh) / 2 + offsetY, dw, dh);
}

function drawCoverInRect(ctx, img, rx, ry, rw, rh, scale = 1, ox = 0, oy = 0) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(rx, ry, rw, rh);
  ctx.clip();
  img.onFrame?.();
  const iw = img.videoWidth || img.naturalWidth || img.width;
  const ih = img.videoHeight || img.naturalHeight || img.height;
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
  ctx.fillText(text, x, y, ctx.canvas.width * 0.92);
  ctx.restore();
}

// =========================================================================
// TEMPLATE 1: 365 FINAL CUT (Fixed: counts cleanly 1 -> 365, then 2026 -> 2027)
// =========================================================================
function renderFinalCut(ctx, w, h, t, tpl, photos, opts) {
  const s = w / 720;
  const getPhoto = (i) => (photos.length ? photos[i % photos.length] : null);
  const bgImg = getPhoto(0);

  // ACT 1: 0.0s -> 7.6s
  if (t < 7.6) {
    if (bgImg) {
      ctx.save();
      drawCoverImage(ctx, bgImg, w, h, 1.08 + (t / 7.6) * 0.06);
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(205, 38, 20, 0.85)';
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

    const topGrad = ctx.createLinearGradient(0, 0, 0, h);
    topGrad.addColorStop(0, 'rgba(0,0,0,0.45)');
    topGrad.addColorStop(0.35, 'rgba(0,0,0,0.12)');
    topGrad.addColorStop(1, 'rgba(0,0,0,0.68)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, w, h);

    const baseX = w * 0.17;
    const numY = h * 0.30;
    const labelY = h * 0.225;

    if (t < 2.2) {
      // Phase 1A: Counts cleanly 1 -> 365 (both small and big counter!)
      const p = easeOutCubic(t / 2.0);
      const day = Math.max(1, Math.min(365, Math.round(1 + p * 364)));
      drawText(ctx, `DAY ${day}/365`, baseX, labelY, `600 ${26 * s}px Oswald, Inter, sans-serif`, 'rgba(255,255,255,0.92)', 'left', true);
      drawText(ctx, String(day), baseX, numY, `700 ${140 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
    } else if (t < 3.5) {
      // Phase 1B: Transition from 365 -> 2026 GOODBYE
      const p = clamp((t - 2.2) / 0.45, 0, 1);
      drawText(ctx, '365/365  GOODBYE', baseX, labelY, `600 ${26 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.95)', 'left', true);
      ctx.save();
      ctx.globalAlpha = easeOutCubic(p);
      drawText(ctx, '2026', baseX, numY, `700 ${140 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      ctx.restore();
    } else if (t < 5.0) {
      // Phase 1C: Odometer digit roll 6 -> 7, GOODBYE -> WELCOME
      const p = easeInOutCubic((t - 3.5) / 1.15);

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, labelY - 24 * s, w, 48 * s);
      ctx.clip();
      ctx.globalAlpha = 1 - p;
      drawText(ctx, '365/365  GOODBYE', baseX, labelY - p * 36 * s, `600 ${26 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      ctx.globalAlpha = p;
      drawText(ctx, 'W E L C O M E', baseX, labelY + (1 - p) * 36 * s, `600 ${26 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      ctx.restore();

      const fontBig = `700 ${140 * s}px Oswald, sans-serif`;
      ctx.font = fontBig;
      const prefixW = ctx.measureText('202').width;
      drawText(ctx, '202', baseX, numY, fontBig, '#ffffff', 'left', true);

      const digitH = 152 * s;
      ctx.save();
      ctx.beginPath();
      ctx.rect(baseX + prefixW - 4 * s, numY - digitH * 0.55, 110 * s, digitH * 1.1);
      ctx.clip();
      drawText(ctx, '6', baseX + prefixW, numY - p * digitH, fontBig, '#ffffff', 'left', true);
      drawText(ctx, '7', baseX + prefixW, numY + (1 - p) * digitH, fontBig, '#ffffff', 'left', true);
      ctx.restore();

      if (p > 0.45) {
        ctx.save();
        ctx.globalAlpha = clamp((p - 0.45) / 0.55, 0, 1);
        drawText(ctx, 'A NEW BEGINNING', baseX + 4 * s, numY + 86 * s, `600 ${22 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.9)', 'left', true);
        ctx.restore();
      }
    } else {
      drawText(ctx, 'W E L C O M E', baseX, labelY, `600 ${26 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.92)', 'left', true);
      drawText(ctx, '2027', baseX, numY, `700 ${140 * s}px Oswald, sans-serif`, '#ffffff', 'left', true);
      drawText(ctx, 'A NEW BEGINNING', baseX + 4 * s, numY + 86 * s, `600 ${22 * s}px Oswald, sans-serif`, 'rgba(255,255,255,0.9)', 'left', true);
    }
    return;
  }

  // ACT 2: 7.6s -> 9.6s (B&W Strobe: 2 -> 20 -> 202 -> 2026)
  if (t < 9.6) {
    const localT = t - 7.6;
    const steps = [
      { bg: '#050507', fg: '#ffffff', txt: '2' },
      { bg: '#ffffff', fg: '#050507', txt: '20' },
      { bg: '#050507', fg: '#ffffff', txt: '202' },
      { bg: '#ffffff', fg: '#050507', txt: '2026' }
    ];
    const cur = steps[Math.min(3, Math.floor((localT / 2.0) * 4))];
    ctx.fillStyle = cur.bg;
    ctx.fillRect(0, 0, w, h);
    drawText(ctx, cur.txt, w / 2, h / 2, `700 ${145 * s}px Oswald, sans-serif`, cur.fg, 'center', false);
    return;
  }

  // ACT 3: 9.6s -> 24.0s (30 Crisp Photo Cuts + Scrolling Movie End Credits)
  const montageDur = 13.4;
  const fadeOutDur = 1.0;
  const relT = t - 9.6;
  const photoDur = montageDur / tpl.slots;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / photoDur));
  const localP = clamp((relT - idx * photoDur) / photoDur, 0, 1);
  const img = getPhoto(idx);

  if (img) {
    drawCoverImage(ctx, img, w, h, 1.03 + localP * 0.04);
  }

  const rightGrad = ctx.createLinearGradient(w * 0.38, 0, w, 0);
  rightGrad.addColorStop(0, 'rgba(0,0,0,0)');
  rightGrad.addColorStop(0.55, 'rgba(0,0,0,0.48)');
  rightGrad.addColorStop(1, 'rgba(0,0,0,0.92)');
  ctx.fillStyle = rightGrad;
  ctx.fillRect(0, 0, w, h);
  drawVignette(ctx, w, h, 0.35);

  const sub = (opts.subText || 'My 2026 Story').toUpperCase();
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
    { type: 'role', text: 'SPECIAL THANKS' },
    { type: 'name', text: 'FAMILY & FRIENDS' },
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

  if (relT > montageDur) {
    const fadeP = clamp((relT - montageDur) / fadeOutDur, 0, 1);
    ctx.fillStyle = `rgba(0,0,0,${fadeP})`;
    ctx.fillRect(0, 0, w, h);
  }
}

// =========================================================================
// TEMPLATE 2: 12 BULAN DUMP (Polaroid Stack)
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
    drawText(ctx, opts.subText || 'Photo Dump', w / 2, h * 0.54, `600 ${32 * s}px Inter, sans-serif`, 'rgba(255,255,255,0.9)', 'center', true);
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
    drawText(ctx, opts.outroText || 'Welcome 2027', 0, 56 * s, `600 ${34 * s}px Inter, sans-serif`, '#f5d0a9', 'center', true);
    ctx.restore();
    return;
  }

  const relT = t - introDur;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / photoDur));
  const localP = clamp((relT - idx * photoDur) / photoDur, 0, 1);
  const curImg = getPhoto(idx);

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

    ctx.fillStyle = 'rgba(235, 225, 200, 0.55)';
    ctx.fillRect(-55 * s, -cardH / 2 - 14 * s, 110 * s, 28 * s);

    drawCoverInRect(ctx, img, -cardW / 2 + pad, -cardH / 2 + pad, cardW - pad * 2, cardH - pad * 4.2, 1.04);
    drawText(ctx, `${MONTHS[pIdx % 12]} 2026`, 0, cardH / 2 - pad * 1.55, `italic 700 ${34 * s}px "Playfair Display", Georgia, serif`, '#252525', 'center', false);
    ctx.restore();
  };

  if (idx >= 2) drawPolaroid(idx - 2, 1);
  if (idx >= 1) drawPolaroid(idx - 1, 1);
  drawPolaroid(idx, localP);
}

// =========================================================================
// TEMPLATE 3: STROBE 2026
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
// TEMPLATE 4: 35MM FILM
// =========================================================================
function renderFilmStrip(ctx, w, h, t, tpl, photos) {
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
  const scrollY = p * (tpl.slots - 1) * stepH;
  const sideW = (w - frameW) / 2;

  for (let i = 0; i < tpl.slots; i++) {
    const fy = (h - frameH) / 2 + i * stepH - scrollY;
    if (fy + frameH < -60 || fy > h + 60) continue;
    const img = getPhoto(i);
    if (img) {
      drawCoverInRect(ctx, img, sideW, fy, frameW, frameH, 1.02);
      ctx.fillStyle = 'rgba(255, 180, 95, 0.12)';
      ctx.fillRect(sideW, fy, frameW, frameH);
    }
    drawText(ctx, `'26  12  ${String(Math.min(31, 10 + i * 2)).padStart(2, '0')}`, sideW + frameW - 22 * s, fy + frameH - 26 * s, `700 ${24 * s}px monospace`, '#ff7b29', 'right', true);
    drawText(ctx, `${String(i + 1).padStart(2, '0')}A`, sideW / 2, fy + frameH / 2, `700 ${18 * s}px monospace`, '#d48d3b', 'center', false);
  }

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
// TEMPLATE 5: MAGAZINE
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

  drawText(ctx, '2026 ARCHIVE', 48 * s, 72 * s, `700 ${22 * s}px Inter, sans-serif`, '#111', 'left', false);
  drawText(ctx, `0${idx + 1} / 0${tpl.slots}`, w - 48 * s, 72 * s, `700 ${22 * s}px Inter, sans-serif`, '#111', 'right', false);

  const reveal = easeOutCubic(Math.min(1, localP * 2.4));
  if (img) {
    drawCoverInRect(ctx, img, 48 * s, 128 * s, (w - 96 * s) * reveal, h - 320 * s, 1.04 + localP * 0.05);
  }

  drawText(ctx, `Chapter ${String(idx + 1).padStart(2, '0')}`, 48 * s, h - 125 * s, `italic 700 ${54 * s}px "Playfair Display", Georgia, serif`, '#111', 'left', false);
  drawText(ctx, '2026 → 2027', w - 48 * s, h - 118 * s, `600 ${22 * s}px Inter, sans-serif`, '#555', 'right', false);
}

export function renderFrame(ctx, w, h, t, tpl, photos, opts) {
  ctx.save();
  ctx.fillStyle = '#07070b';
  ctx.fillRect(0, 0, w, h);

  if (tpl.dynamic) renderRoll(ctx, w, h, t, tpl, photos, opts);
  else if (tpl.id === 'final-cut-2027') renderFinalCut(ctx, w, h, t, tpl, photos, opts);
  else if (tpl.id === 'polaroid-12') renderPolaroidDump(ctx, w, h, t, tpl, photos, opts);
  else if (tpl.id === 'flash-strobe-15') renderKineticStrobe(ctx, w, h, t, tpl, photos, opts);
  else if (tpl.id === 'film-strip-10') renderFilmStrip(ctx, w, h, t, tpl, photos, opts);
  else if (tpl.id === 'editorial-8') renderEditorial(ctx, w, h, t, tpl, photos, opts);

  ctx.restore();
}

// Two seconds for each title, with a half-slot hold at both ends.
export function timeline(template, count, seconds) {
  if (!template.dynamic) return template;
  const slots = Math.max(1, count);
  return { ...template, slots, seconds, totalDur: 4 + slots * seconds };
}

function renderRoll(ctx,w,h,t,tpl,photos,opts){
  ctx.scale(w/720,h/1280);
  ctx.fillStyle='#201916';
  ctx.fillRect(0,0,720,1280);
  if (!photos.length) return;
  const n=photos.length;
  const position=clamp((t-2)/tpl.seconds-.5,0,n-1);
  const wall=tpl.id==='wall' && n>1;
  const cols=wall?(n<7?2:3):1;
  for(let col=0;col<cols;col++){
    const rows=Math.ceil((n-col)/cols);
    // Extend the grid past the edges, even with just two clips.
    const center=wall?((rows-1)*position/(n-1) + .28*(position/(n-1)-.5)):position;
    const step=wall?(cols===2?490:350):824;
    const dir=col%2?-1:1;
    const start=wall?Math.floor(center)-3:Math.max(0,Math.floor(center)-1);
    const end=wall?Math.ceil(center)+4:Math.min(rows,Math.ceil(center)+2);
    for(let row=start;row<end;row++){
      const i=((row*cols+col)%n+n)%n;
      const y=640+(row-center)*step*dir+(wall?(col%2?78:-48):0);
      if(y < -step/2 || y > 1280+step/2) continue;
      ctx.save();
      ctx.translate((col+.5)*720/cols,y);
      if(wall){
        const width=720/cols-12;
        drawCoverInRect(ctx,photos[i],-width/2,6-step/2,width,step-12);
      }else{
        ctx.rotate(i%2?.045:-.045);
        ctx.fillStyle='#fff6e6';
        ctx.fillRect(-306,-380,612,760);
        drawCoverInRect(ctx,photos[i],-290,-364,580,666);
        drawText(ctx,'2026   /   '+String(i+1).padStart(2,'0'),-270,342,'bold 22px monospace','#30281f','left');
        drawText(ctx,'✳︎',264,343,'34px serif','#de6739');
      }
      ctx.restore();
    }
  }
  const remaining=tpl.totalDur-t;
  const alpha=clamp((2-Math.min(t,remaining))/.55,0,1);
  if(alpha){
    ctx.globalAlpha=alpha;
    ctx.fillStyle='#10090788';
    ctx.fillRect(0,0,720,1280);
    drawText(ctx,t<2?'2 0 2 6   /   R E C A P':'2 0 2 7   /   ✳︎',360,561,'600 24px Inter, sans-serif','#ffcfaa');
    drawText(ctx,t<2?opts.subText:opts.outroText,360,653,'italic 600 88px "Playfair Display", Georgia, serif','#fff6e6','center',true);
  }
}
