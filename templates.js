// Viral CapCut / TikTok 2026 -> 2027 Templates

export const TEMPLATES = [
  {
    id: 'beat-drop-5',
    name: '2026 → 2027 Beat Drop',
    tag: 'Viral TikTok',
    slots: 5,
    introDur: 2.0,
    photoDur: 1.1,
    outroDur: 2.0,
    bpm: 128,
    musicStyle: 'edm',
    desc: '5 foto highlight dengan zoom beat-drop, flash putih, dan transisi cepat 2026 ke 2027.'
  },
  {
    id: 'fast-cut-30',
    name: '30 Foto Fast-Cut Recap',
    tag: 'Trend 30 Foto',
    slots: 30,
    introDur: 1.8,
    photoDur: 0.28,
    outroDur: 2.0,
    bpm: 140,
    musicStyle: 'hyper',
    desc: 'Tren "My 2026 in 12 Seconds": 30 foto berganti super cepat mengikuti beat + efek shake.'
  },
  {
    id: 'polaroid-12',
    name: '12 Bulan Photo Dump',
    tag: 'Aesthetic',
    slots: 12,
    introDur: 2.0,
    photoDur: 0.85,
    outroDur: 2.2,
    bpm: 105,
    musicStyle: 'lofi',
    desc: '12 foto ala Polaroid Jan–Des 2026 dengan latar blur lembut dan frame miring aesthetic.'
  },
  {
    id: 'cinematic-8',
    name: 'Cinematic Film Roll',
    tag: 'Film Look',
    slots: 8,
    introDur: 2.2,
    photoDur: 1.35,
    outroDur: 2.2,
    bpm: 96,
    musicStyle: 'cinematic',
    desc: '8 foto dengan letterbox bioskop, warm film tint, ken burns zoom halus, dan grain.'
  },
  {
    id: 'neon-glitch-15',
    name: 'Neon Glitch Countdown',
    tag: 'Cyber 2027',
    slots: 15,
    introDur: 2.1,
    photoDur: 0.55,
    outroDur: 2.0,
    bpm: 132,
    musicStyle: 'synth',
    desc: '15 foto dengan countdown 3-2-1, efek RGB split glitch, scanline, dan slide cepat.'
  }
];

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];

export function getTemplateDuration(tpl) {
  return tpl.introDur + tpl.slots * tpl.photoDur + tpl.outroDur;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp(t, 0, 1), 3);
}

function easeInOutQuad(t) {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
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

function drawVignette(ctx, w, h, alpha = 0.5) {
  const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, h * 0.72);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, `rgba(0,0,0,${alpha})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function drawCenteredText(ctx, text, x, y, font, color = '#fff', shadow = true) {
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (shadow) {
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 24;
  }
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function renderFrame(ctx, w, h, t, tpl, photos, opts) {
  const { introText, outroText, subText } = opts;
  const totalDur = getTemplateDuration(tpl);
  const s = w / 720; // scale factor relative to 720px width

  ctx.save();
  ctx.fillStyle = '#07070b';
  ctx.fillRect(0, 0, w, h);

  const photoStart = tpl.introDur;
  const photoEnd = tpl.introDur + tpl.slots * tpl.photoDur;

  const getPhoto = (idx) => {
    if (!photos.length) return null;
    return photos[idx % photos.length];
  };

  // --- INTRO ---
  if (t < photoStart) {
    const p = clamp(t / tpl.introDur, 0, 1);
    const bgImg = getPhoto(0);

    if (bgImg) {
      ctx.save();
      ctx.globalAlpha = 0.28 + 0.15 * p;
      ctx.filter = `blur(${Math.round(14 * s)}px)`;
      drawCoverImage(ctx, bgImg, w, h, 1.15 + p * 0.1);
      ctx.restore();
    }

    if (tpl.id === 'neon-glitch-15') {
      // Countdown 3, 2, 1
      const step = Math.min(2, Math.floor(p * 3));
      const num = String(3 - step);
      const localP = (p * 3) % 1;
      const scale = 1.4 - easeOutCubic(localP) * 0.4;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(scale, scale);
      drawCenteredText(ctx, num, -6 * s, 0, `900 ${190 * s}px Inter`, '#25f4ee', false);
      drawCenteredText(ctx, num, 6 * s, 0, `900 ${190 * s}px Inter`, '#fe2c55', false);
      drawCenteredText(ctx, num, 0, 0, `900 ${190 * s}px Inter`, '#ffffff', true);
      ctx.restore();
      drawCenteredText(ctx, introText, w / 2, h * 0.28, `800 ${42 * s}px Inter`, '#ffffff');
    } else {
      const pop = 0.85 + easeOutCubic(Math.min(1, p * 1.8)) * 0.15;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(pop, pop);
      drawCenteredText(ctx, '2026', 0, -56 * s, `900 ${136 * s}px Inter`, '#ffffff');
      drawCenteredText(ctx, introText, 0, 48 * s, `700 ${40 * s}px Inter`, '#25f4ee');
      if (subText) {
        drawCenteredText(ctx, subText, 0, 108 * s, `500 ${26 * s}px Inter`, 'rgba(255,255,255,0.8)');
      }
      ctx.restore();
    }

    // Flash right before beat drop
    if (p > 0.85) {
      const flash = (p - 0.85) / 0.15;
      ctx.fillStyle = `rgba(255,255,255,${flash * 0.85})`;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.restore();
    return;
  }

  // --- OUTRO ---
  if (t >= photoEnd) {
    const p = clamp((t - photoEnd) / tpl.outroDur, 0, 1);
    const lastImg = getPhoto(tpl.slots - 1);

    if (lastImg) {
      ctx.save();
      ctx.globalAlpha = 0.35;
      ctx.filter = `blur(${Math.round(16 * s)}px)`;
      drawCoverImage(ctx, lastImg, w, h, 1.1 + p * 0.08);
      ctx.restore();
    }

    // Subtle animated glow
    const grad = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w * 0.7);
    grad.addColorStop(0, 'rgba(254,44,85,0.32)');
    grad.addColorStop(0.5, 'rgba(37,244,238,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const pop = 0.8 + easeOutCubic(Math.min(1, p * 2.2)) * 0.2;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.scale(pop, pop);
    drawCenteredText(ctx, '2027', 0, -48 * s, `900 ${156 * s}px Inter`, '#ffffff');
    drawCenteredText(ctx, outroText, 0, 62 * s, `800 ${42 * s}px Inter`, '#fe2c55');
    if (subText) {
      drawCenteredText(ctx, subText, 0, 122 * s, `500 ${24 * s}px Inter`, 'rgba(255,255,255,0.75)');
    }
    ctx.restore();

    if (p < 0.15) {
      ctx.fillStyle = `rgba(255,255,255,${(1 - p / 0.15) * 0.75})`;
      ctx.fillRect(0, 0, w, h);
    }

    ctx.restore();
    return;
  }

  // --- PHOTO SCENES ---
  const relT = t - photoStart;
  const idx = Math.min(tpl.slots - 1, Math.floor(relT / tpl.photoDur));
  const localP = clamp((relT - idx * tpl.photoDur) / tpl.photoDur, 0, 1);
  const img = getPhoto(idx);

  if (!img) {
    drawCenteredText(ctx, 'Upload foto untuk preview', w / 2, h / 2, `700 ${32 * s}px Inter`, '#9898b0');
    ctx.restore();
    return;
  }

  if (tpl.id === 'beat-drop-5') {
    // Punchy zoom-in + flash + slight tilt
    const zoom = 1.28 - easeOutCubic(localP) * 0.24;
    const tilt = (idx % 2 === 0 ? 1 : -1) * (1 - easeOutCubic(localP)) * 0.045;
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(tilt);
    ctx.translate(-w / 2, -h / 2);
    drawCoverImage(ctx, img, w, h, zoom);
    ctx.restore();

    drawVignette(ctx, w, h, 0.45);
    if (localP < 0.18) {
      ctx.fillStyle = `rgba(255,255,255,${(1 - localP / 0.18) * 0.7})`;
      ctx.fillRect(0, 0, w, h);
    }
    drawCenteredText(ctx, `2026 • #${idx + 1}`, w / 2, h - 100 * s, `800 ${28 * s}px Inter`, 'rgba(255,255,255,0.92)');
  } else if (tpl.id === 'fast-cut-30') {
    // Fast flash-cut with micro shake + bold counter
    const zoom = 1.08 + localP * 0.12;
    const shakeX = (Math.sin(idx * 17.3 + localP * 18) * 8) * s;
    const shakeY = (Math.cos(idx * 11.7 + localP * 15) * 8) * s;
    drawCoverImage(ctx, img, w, h, zoom, shakeX, shakeY);
    drawVignette(ctx, w, h, 0.4);

    if (localP < 0.2) {
      ctx.fillStyle = `rgba(255,255,255,${(1 - localP / 0.2) * 0.45})`;
      ctx.fillRect(0, 0, w, h);
    }

    // Top pill badge
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath();
    ctx.roundRect(w / 2 - 90 * s, 68 * s, 180 * s, 44 * s, 22 * s);
    ctx.fill();
    drawCenteredText(ctx, `2026 • ${idx + 1}/${tpl.slots}`, w / 2, 90 * s, `800 ${22 * s}px Inter`, '#fff', false);
  } else if (tpl.id === 'polaroid-12') {
    // Blurred background + tilted polaroid card
    ctx.save();
    ctx.filter = `blur(${Math.round(18 * s)}px) brightness(0.55)`;
    drawCoverImage(ctx, img, w, h, 1.18);
    ctx.restore();

    const angle = (idx % 2 === 0 ? -1 : 1) * 0.055;
    const dropY = (1 - easeOutCubic(Math.min(1, localP * 2.2))) * -140 * s;
    const cardW = w * 0.78;
    const cardH = cardW * 1.18;
    const pad = 26 * s;

    ctx.save();
    ctx.translate(w / 2, h / 2 + dropY);
    ctx.rotate(angle);

    // Shadow + white polaroid frame
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 35 * s;
    ctx.fillStyle = '#faf9f5';
    ctx.fillRect(-cardW / 2, -cardH / 2, cardW, cardH);
    ctx.shadowBlur = 0;

    // Photo inside frame
    const imgBoxW = cardW - pad * 2;
    const imgBoxH = cardH - pad * 4.2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(-imgBoxW / 2, -cardH / 2 + pad, imgBoxW, imgBoxH);
    ctx.clip();
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const sc = Math.max(imgBoxW / iw, imgBoxH / ih) * (1 + localP * 0.06);
    ctx.drawImage(img, (-iw * sc) / 2, -cardH / 2 + pad + (imgBoxH - ih * sc) / 2, iw * sc, ih * sc);
    ctx.restore();

    // Month label
    const monthLabel = `${MONTHS[idx % 12]} 2026`;
    drawCenteredText(ctx, monthLabel, 0, cardH / 2 - pad * 1.6, `italic 700 ${34 * s}px "Playfair Display", Georgia, serif`, '#222', false);
    ctx.restore();
  } else if (tpl.id === 'cinematic-8') {
    // Ken Burns slow zoom + warm film tint + letterbox
    const dir = idx % 2 === 0 ? 1 : -1;
    const zoom = 1.06 + easeInOutQuad(localP) * 0.1;
    const panX = dir * (localP - 0.5) * 40 * s;
    drawCoverImage(ctx, img, w, h, zoom, panX, 0);

    // Warm cinematic grade
    ctx.fillStyle = 'rgba(255, 175, 95, 0.11)';
    ctx.fillRect(0, 0, w, h);
    drawVignette(ctx, w, h, 0.55);

    // Letterbox bars
    const barH = h * 0.11;
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, w, barH);
    ctx.fillRect(0, h - barH, w, barH);

    drawCenteredText(ctx, `SCENE 0${idx + 1} — 2026`, w / 2, barH / 2, `700 ${22 * s}px Inter`, 'rgba(255,255,255,0.75)', false);
    if (subText) {
      drawCenteredText(ctx, subText.toUpperCase(), w / 2, h - barH / 2, `600 ${20 * s}px Inter`, 'rgba(255,255,255,0.65)', false);
    }
  } else if (tpl.id === 'neon-glitch-15') {
    // Slide-in + RGB glitch burst
    const slideX = (1 - easeOutCubic(Math.min(1, localP * 2.5))) * (idx % 2 === 0 ? w * 0.35 : -w * 0.35);
    const zoom = 1.12 + localP * 0.08;
    drawCoverImage(ctx, img, w, h, zoom, slideX, 0);

    // RGB glitch overlay on transition
    if (localP < 0.25) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.35 * (1 - localP / 0.25);
      ctx.fillStyle = '#25f4ee';
      ctx.fillRect(-10 * s, 0, w, h);
      ctx.fillStyle = '#fe2c55';
      ctx.fillRect(10 * s, 0, w, h);
      ctx.restore();
    }

    // Subtle scanlines
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    for (let y = 0; y < h; y += Math.max(4, Math.round(6 * s))) {
      ctx.fillRect(0, y, w, Math.max(1, Math.round(2 * s)));
    }

    drawCenteredText(ctx, `2026 >> 2027`, w / 2, h - 92 * s, `900 ${32 * s}px Inter`, '#25f4ee');
  }

  // Progress bar at very bottom
  const overallP = clamp(t / totalDur, 0, 1);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(0, h - 6 * s, w, 6 * s);
  ctx.fillStyle = '#fe2c55';
  ctx.fillRect(0, h - 6 * s, w * overallP, 6 * s);

  ctx.restore();
}
