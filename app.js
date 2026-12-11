import { TEMPLATES, getTemplateDuration, renderFrame } from './templates.js';
import { AudioEngine } from './audio.js';

const audioEngine = new AudioEngine();

const state = {
  template: TEMPLATES[0],
  photos: [], // Array of { id, url, img, isDemo }
  usingDemo: true,
  isPlaying: false,
  isRecording: false,
  currentTime: 0,
  lastTick: 0,
  rafId: null,
  lastBlobUrl: null
};

// 30 curated aesthetic Unsplash photos (CORS-friendly)
const UNSPLASH_DEMO_URLS = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1504150558240-0b4fd8946624?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=720&q=80',
  'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?auto=format&fit=crop&w=720&q=80'
];

// DOM elements
const templateGrid = document.getElementById('templateGrid');
const slotCounter = document.getElementById('slotCounter');
const dropzone = document.getElementById('dropzone');
const dropzoneHint = document.getElementById('dropzoneHint');
const photoInput = document.getElementById('photoInput');
const btnPickPhotos = document.getElementById('btnPickPhotos');
const btnFillDemo = document.getElementById('btnFillDemo');
const btnClearPhotos = document.getElementById('btnClearPhotos');
const photoStrip = document.getElementById('photoStrip');

const introText = document.getElementById('introText');
const outroText = document.getElementById('outroText');
const subText = document.getElementById('subText');
const resolutionSelect = document.getElementById('resolutionSelect');
const useAudioToggle = document.getElementById('useAudioToggle');
const audioInput = document.getElementById('audioInput');
const btnPickAudio = document.getElementById('btnPickAudio');
const audioName = document.getElementById('audioName');

const canvas = document.getElementById('previewCanvas');
const ctx = canvas.getContext('2d');
const recordingBadge = document.getElementById('recordingBadge');
const timelineSlider = document.getElementById('timelineSlider');
const currentTimeLabel = document.getElementById('currentTimeLabel');
const totalTimeLabel = document.getElementById('totalTimeLabel');
const btnPlayPause = document.getElementById('btnPlayPause');
const btnGenerate = document.getElementById('btnGenerate');
const exportProgressWrap = document.getElementById('exportProgressWrap');
const exportProgressBar = document.getElementById('exportProgressBar');
const exportStatusText = document.getElementById('exportStatusText');
const downloadCard = document.getElementById('downloadCard');
const downloadLink = document.getElementById('downloadLink');

function getOptions() {
  return {
    introText: introText.value.trim() || 'Goodbye 2026',
    outroText: outroText.value.trim() || 'Welcome 2027 ✨',
    subText: subText.value.trim()
  };
}

function updateResolution() {
  const res = Number(resolutionSelect.value);
  canvas.width = res;
  canvas.height = Math.round((res * 16) / 9);
  drawCurrentFrame();
}

function renderTemplatesUI() {
  templateGrid.innerHTML = '';
  for (const tpl of TEMPLATES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tpl-card${tpl.id === state.template.id ? ' active' : ''}`;
    btn.innerHTML = `
      <div class="tpl-top">
        <span class="tpl-tag">${tpl.tag}</span>
        <span class="tpl-slots">${tpl.slots} foto • ${getTemplateDuration(tpl).toFixed(0)}d</span>
      </div>
      <div class="tpl-name">${tpl.name}</div>
      <div class="tpl-desc">${tpl.desc}</div>
    `;
    btn.addEventListener('click', async () => {
      if (state.isRecording) return;
      stopPlayback();
      state.template = tpl;
      state.currentTime = 0;
      renderTemplatesUI();
      if (state.usingDemo) {
        await fillDemoPhotos(true);
      } else {
        updateSlotUI();
        drawCurrentFrame();
      }
      updateTimeUI();
      startPlayback();
    });
    templateGrid.appendChild(btn);
  }
}

function updateSlotUI() {
  const count = state.photos.length;
  const needed = state.template.slots;
  slotCounter.textContent = `${count} / ${needed}`;
  dropzoneHint.textContent =
    count === 0
      ? `Template ini butuh ${needed} foto (atau klik "Isi Foto Demo" untuk langsung coba)`
      : count < needed
      ? `Baru ${count} dari ${needed} foto — foto akan otomatis diulang jika langsung generate`
      : `Lengkap! ${count} foto siap dirender.`;
  btnClearPhotos.hidden = count === 0;
}

function renderPhotoStrip() {
  photoStrip.innerHTML = '';
  state.photos.forEach((p, i) => {
    const el = document.createElement('div');
    el.className = 'photo-thumb';
    el.innerHTML = `
      <img src="${p.url}" alt="Foto ${i + 1}" />
      <span class="idx">${i + 1}</span>
      <button type="button" class="rm" title="Hapus">×</button>
    `;
    el.querySelector('.rm').addEventListener('click', () => {
      if (p.url.startsWith('blob:')) URL.revokeObjectURL(p.url);
      state.photos.splice(i, 1);
      renderPhotoStrip();
      updateSlotUI();
      drawCurrentFrame();
    });
    photoStrip.appendChild(el);
  });
}

function loadImageFile(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ id: crypto.randomUUID(), url, img });
    img.onerror = reject;
    img.src = url;
  });
}

async function addFiles(fileList) {
  const files = Array.from(fileList).filter((f) => f.type.startsWith('image/'));
  if (!files.length) return;
  if (state.usingDemo) {
    state.photos = [];
    state.usingDemo = false;
  }
  const loaded = await Promise.all(files.map(loadImageFile));
  state.photos.push(...loaded);
  renderPhotoStrip();
  updateSlotUI();
  drawCurrentFrame();
}

// Fallback gradient photo if offline
function createFallbackPhoto(index) {
  const palettes = [
    ['#ff5f6d', '#ffc371'],
    ['#36d1dc', '#5b86e5'],
    ['#c33764', '#1d2671'],
    ['#11998e', '#38ef7d'],
    ['#fc466b', '#3f5efb'],
    ['#f7971e', '#ffd200'],
    ['#833ab4', '#fd1d1d'],
    ['#00c6ff', '#0072ff']
  ];
  const [c1, c2] = palettes[index % palettes.length];
  const off = document.createElement('canvas');
  off.width = 720;
  off.height = 1280;
  const octx = off.getContext('2d');

  const g = octx.createLinearGradient(0, 0, 720, 1280);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  octx.fillStyle = g;
  octx.fillRect(0, 0, 720, 1280);

  octx.fillStyle = '#ffffff';
  octx.textAlign = 'center';
  octx.font = '900 120px Inter, sans-serif';
  octx.fillText(`#${index + 1}`, 360, 610);
  octx.font = '700 42px Inter, sans-serif';
  octx.fillText('MOMEN 2026', 360, 690);

  const dataUrl = off.toDataURL('image/jpeg', 0.85);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ id: crypto.randomUUID(), url: dataUrl, img, isDemo: true });
    img.src = dataUrl;
  });
}

// Load real Unsplash photo with CORS support for canvas recording
const demoCache = new Map();
function createDemoPhoto(index) {
  const url = UNSPLASH_DEMO_URLS[index % UNSPLASH_DEMO_URLS.length];
  if (demoCache.has(url)) {
    return Promise.resolve({ id: crypto.randomUUID(), url, img: demoCache.get(url), isDemo: true });
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      demoCache.set(url, img);
      resolve({ id: crypto.randomUUID(), url, img, isDemo: true });
    };
    img.onerror = () => {
      createFallbackPhoto(index).then(resolve);
    };
    img.src = url;
  });
}

async function fillDemoPhotos(replaceAll = true) {
  btnFillDemo.disabled = true;
  btnFillDemo.textContent = '⏳ Memuat Unsplash...';
  try {
    const needed = state.template.slots;
    if (replaceAll) {
      state.photos = [];
    }
    state.usingDemo = true;
    const startIdx = state.photos.length;
    const count = Math.max(1, needed - startIdx);
    const demos = await Promise.all(
      Array.from({ length: count }, (_, i) => createDemoPhoto(startIdx + i))
    );
    state.photos.push(...demos);
    renderPhotoStrip();
    updateSlotUI();
    drawCurrentFrame();
  } finally {
    btnFillDemo.disabled = false;
    btnFillDemo.textContent = '✨ Isi Foto Demo';
  }
}

function drawCurrentFrame() {
  const imgs = state.photos.map((p) => p.img);
  renderFrame(ctx, canvas.width, canvas.height, state.currentTime, state.template, imgs, getOptions());
}

function updateTimeUI() {
  const total = getTemplateDuration(state.template);
  currentTimeLabel.textContent = `${state.currentTime.toFixed(1)}s`;
  totalTimeLabel.textContent = `${total.toFixed(1)}s`;
  timelineSlider.value = Math.round((state.currentTime / total) * 1000);
}

function stopPlayback() {
  state.isPlaying = false;
  if (state.rafId) cancelAnimationFrame(state.rafId);
  state.rafId = null;
  audioEngine.stop();
  btnPlayPause.textContent = '▶ Putar Preview';
}

function startPlayback() {
  const total = getTemplateDuration(state.template);
  if (state.currentTime >= total - 0.05) state.currentTime = 0;

  state.isPlaying = true;
  state.lastTick = performance.now();
  btnPlayPause.textContent = '⏸ Jeda Preview';

  if (useAudioToggle.checked) {
    audioEngine.start(state.template, total, state.currentTime, false);
  }

  const loop = (now) => {
    if (!state.isPlaying) return;
    const dt = (now - state.lastTick) / 1000;
    state.lastTick = now;
    state.currentTime += dt;

    if (state.currentTime >= total) {
      state.currentTime = total;
      drawCurrentFrame();
      updateTimeUI();
      stopPlayback();
      return;
    }

    drawCurrentFrame();
    updateTimeUI();
    state.rafId = requestAnimationFrame(loop);
  };
  state.rafId = requestAnimationFrame(loop);
}

function pickSupportedMime() {
  const candidates = [
    'video/mp4;codecs=avc1,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm'
  ];
  for (const mime of candidates) {
    if (window.MediaRecorder && MediaRecorder.isTypeSupported(mime)) {
      return mime;
    }
  }
  return '';
}

async function generateVideo() {
  if (state.isRecording) return;
  if (state.photos.length === 0) {
    await fillDemoPhotos();
  }

  stopPlayback();
  state.isRecording = true;
  downloadCard.hidden = true;
  recordingBadge.hidden = false;
  exportProgressWrap.hidden = false;
  btnGenerate.disabled = true;
  btnPlayPause.disabled = true;

  const totalDur = getTemplateDuration(state.template);
  const mimeType = pickSupportedMime();
  const isMp4 = mimeType.includes('mp4');

  const videoStream = canvas.captureStream(30);
  const combinedTracks = [...videoStream.getVideoTracks()];

  if (useAudioToggle.checked) {
    const audioStream = audioEngine.start(state.template, totalDur, 0, true);
    if (audioStream) {
      combinedTracks.push(...audioStream.getAudioTracks());
    }
  }

  const combinedStream = new MediaStream(combinedTracks);
  const chunks = [];
  const recorder = new MediaRecorder(combinedStream, {
    mimeType: mimeType || undefined,
    videoBitsPerSecond: canvas.width >= 1080 ? 8_000_000 : 4_500_000
  });

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const donePromise = new Promise((resolve) => {
    recorder.onstop = resolve;
  });

  recorder.start(200);
  const startTime = performance.now();

  await new Promise((resolve) => {
    const step = (now) => {
      const elapsed = (now - startTime) / 1000;
      state.currentTime = Math.min(elapsed, totalDur);
      drawCurrentFrame();
      updateTimeUI();

      const pct = Math.min(100, Math.round((state.currentTime / totalDur) * 100));
      exportProgressBar.style.width = `${pct}%`;
      exportStatusText.textContent = `Merender video... ${pct}% (${state.currentTime.toFixed(1)}s / ${totalDur.toFixed(1)}s)`;

      if (elapsed >= totalDur) {
        resolve();
        return;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  recorder.stop();
  audioEngine.stop();
  await donePromise;

  const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
  if (state.lastBlobUrl) URL.revokeObjectURL(state.lastBlobUrl);
  state.lastBlobUrl = URL.createObjectURL(blob);

  const ext = isMp4 ? 'mp4' : 'webm';
  downloadLink.href = state.lastBlobUrl;
  downloadLink.download = `recap-2026-2027-${state.template.id}.${ext}`;
  downloadLink.textContent = `⬇ Download Video (.${ext.toUpperCase()})`;

  state.isRecording = false;
  recordingBadge.hidden = true;
  exportProgressWrap.hidden = true;
  downloadCard.hidden = false;
  btnGenerate.disabled = false;
  btnPlayPause.disabled = false;
}

// Event listeners
btnPickPhotos.addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', (e) => {
  addFiles(e.target.files);
  photoInput.value = '';
});

dropzone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropzone.classList.add('dragover');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
dropzone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropzone.classList.remove('dragover');
  addFiles(e.dataTransfer.files);
});

btnFillDemo.addEventListener('click', fillDemoPhotos);
btnClearPhotos.addEventListener('click', () => {
  state.photos.forEach((p) => {
    if (p.url.startsWith('blob:')) URL.revokeObjectURL(p.url);
  });
  state.photos = [];
  renderPhotoStrip();
  updateSlotUI();
  drawCurrentFrame();
});

btnPickAudio.addEventListener('click', () => audioInput.click());
audioInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  audioName.textContent = 'Memuat audio...';
  try {
    await audioEngine.loadCustomFile(file);
    audioName.textContent = file.name;
    useAudioToggle.checked = true;
  } catch (_) {
    audioName.textContent = 'Gagal memuat audio';
  }
});

[introText, outroText, subText].forEach((el) => {
  el.addEventListener('input', drawCurrentFrame);
});
resolutionSelect.addEventListener('change', updateResolution);

timelineSlider.addEventListener('input', () => {
  if (state.isRecording) return;
  stopPlayback();
  const total = getTemplateDuration(state.template);
  state.currentTime = (Number(timelineSlider.value) / 1000) * total;
  updateTimeUI();
  drawCurrentFrame();
});

btnPlayPause.addEventListener('click', () => {
  if (state.isRecording) return;
  if (state.isPlaying) stopPlayback();
  else startPlayback();
});

btnGenerate.addEventListener('click', generateVideo);

// Init
renderTemplatesUI();
updateSlotUI();
updateResolution();
updateTimeUI();
fillDemoPhotos(true);
document.fonts?.ready.then(drawCurrentFrame);
