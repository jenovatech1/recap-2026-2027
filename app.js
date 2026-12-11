import { TEMPLATES, getTemplateDuration, renderFrame } from './templates.js';
import { AudioEngine } from './audio.js';

const audioEngine = new AudioEngine();

// Hidden demo Unsplash photos — ONLY used for template preview, never shown in user upload list
const DEMO_URLS = [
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

const state = {
  template: TEMPLATES[0],
  demoImgs: [],
  userPhotos: [], // { id, url, img }
  isPlaying: false,
  isRecording: false,
  currentTime: 0,
  lastTick: 0,
  rafId: null,
  lastBlobUrl: null
};

// Screens
const screenTemplate = document.getElementById('screenTemplate');
const screenUpload = document.getElementById('screenUpload');
const screenResult = document.getElementById('screenResult');

// Screen 1 DOM
const templateList = document.getElementById('templateList');
const previewCanvas = document.getElementById('previewCanvas');
const previewCtx = previewCanvas.getContext('2d');
const stageTapArea = document.getElementById('stageTapArea');
const playOverlay = document.getElementById('playOverlay');
const btnMuteToggle = document.getElementById('btnMuteToggle');
const miniProgressFill = document.getElementById('miniProgressFill');
const btnUseTemplate = document.getElementById('btnUseTemplate');

// Screen 2 DOM
const btnBackToTemplate = document.getElementById('btnBackToTemplate');
const chosenTplName = document.getElementById('chosenTplName');
const slotBadge = document.getElementById('slotBadge');
const photoInput = document.getElementById('photoInput');
const btnPickPhotos = document.getElementById('btnPickPhotos');
const uploadSub = document.getElementById('uploadSub');
const photoGrid = document.getElementById('photoGrid');
const subText = document.getElementById('subText');
const outroText = document.getElementById('outroText');
const audioInput = document.getElementById('audioInput');
const btnPickAudio = document.getElementById('btnPickAudio');
const audioLabel = document.getElementById('audioLabel');
const btnStartGenerate = document.getElementById('btnStartGenerate');

// Screen 3 DOM
const btnBackToUpload = document.getElementById('btnBackToUpload');
const resultTitle = document.getElementById('resultTitle');
const exportCanvas = document.getElementById('exportCanvas');
const exportCtx = exportCanvas.getContext('2d');
const resultVideo = document.getElementById('resultVideo');
const renderStatus = document.getElementById('renderStatus');
const renderProgressFill = document.getElementById('renderProgressFill');
const renderStatusText = document.getElementById('renderStatusText');
const resultActions = document.getElementById('resultActions');
const btnDownload = document.getElementById('btnDownload');
const btnCreateAgain = document.getElementById('btnCreateAgain');

function showScreen(target) {
  [screenTemplate, screenUpload, screenResult].forEach((s) => s.classList.remove('active'));
  target.classList.add('active');
}

function getOptions() {
  return {
    subText: subText.value.trim() || 'My 2026 Story',
    outroText: outroText.value.trim() || 'Welcome 2027'
  };
}

// Preload Unsplash images silently for preview
function preloadDemoImages() {
  DEMO_URLS.forEach((url, idx) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      state.demoImgs[idx] = img;
      if (idx === 0 && !state.isPlaying) drawPreview();
    };
    img.src = url;
  });
}

function getPreviewImages() {
  return state.demoImgs.filter(Boolean);
}

function drawPreview() {
  const total = getTemplateDuration(state.template);
  renderFrame(previewCtx, previewCanvas.width, previewCanvas.height, state.currentTime, state.template, getPreviewImages(), getOptions());
  miniProgressFill.style.width = `${Math.min(100, (state.currentTime / total) * 100)}%`;
}

function stopPreview() {
  state.isPlaying = false;
  if (state.rafId) cancelAnimationFrame(state.rafId);
  state.rafId = null;
  audioEngine.stop();
  playOverlay.hidden = false;
}

function startPreview(fromStart = false) {
  const total = getTemplateDuration(state.template);
  if (fromStart || state.currentTime >= total - 0.05) state.currentTime = 0;

  if (state.rafId) cancelAnimationFrame(state.rafId);
  state.isPlaying = true;
  state.lastTick = performance.now();
  playOverlay.hidden = true;

  audioEngine.start(state.template.audioUrl, total, state.currentTime, false);

  const loop = (now) => {
    if (!state.isPlaying) return;
    const dt = (now - state.lastTick) / 1000;
    state.lastTick = now;
    state.currentTime += dt;

    if (state.currentTime >= total) {
      state.currentTime = 0;
      audioEngine.start(state.template.audioUrl, total, 0, false);
    }

    drawPreview();
    state.rafId = requestAnimationFrame(loop);
  };
  state.rafId = requestAnimationFrame(loop);
}

function renderTemplatePills() {
  templateList.innerHTML = '';
  TEMPLATES.forEach((tpl) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tpl-pill${tpl.id === state.template.id ? ' active' : ''}`;
    btn.innerHTML = `
      <span class="tpl-pill-name">${tpl.name}</span>
      <span class="tpl-pill-count">${tpl.slots} foto</span>
    `;
    btn.addEventListener('click', () => {
      state.template = tpl;
      state.currentTime = 0;
      renderTemplatePills();
      startPreview(true);
    });
    templateList.appendChild(btn);
  });
}

// Screen 2: Upload UI
function updateUploadUI() {
  const count = state.userPhotos.length;
  const needed = state.template.slots;
  chosenTplName.textContent = state.template.name;
  slotBadge.textContent = `${count} / ${needed} foto`;
  uploadSub.textContent = count === 0
    ? `Pilih hingga ${needed} foto sekaligus`
    : count < needed
    ? `Bisa tambah lagi atau langsung generate (${count} foto)`
    : `${count} foto siap digenerate`;

  btnStartGenerate.disabled = count === 0;
  photoGrid.innerHTML = '';
  state.userPhotos.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'photo-item';
    div.innerHTML = `
      <img src="${p.url}" alt="Foto ${i + 1}" />
      <span class="num">${i + 1}</span>
      <button type="button" class="del" aria-label="Hapus">×</button>
    `;
    div.querySelector('.del').addEventListener('click', () => {
      URL.revokeObjectURL(p.url);
      state.userPhotos.splice(i, 1);
      updateUploadUI();
    });
    photoGrid.appendChild(div);
  });
}

function loadUserImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve({ id: crypto.randomUUID(), url, img });
    img.onerror = reject;
    img.src = url;
  });
}

function pickSupportedMime() {
  const list = [
    'video/mp4;codecs=avc1,mp4a.40.2',
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm'
  ];
  return list.find((m) => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}

// Screen 3: Generate Video
async function runGenerate() {
  if (state.isRecording || state.userPhotos.length === 0) return;
  stopPreview();
  showScreen(screenResult);

  state.isRecording = true;
  resultTitle.textContent = 'Membuat Video...';
  exportCanvas.hidden = false;
  resultVideo.hidden = true;
  renderStatus.hidden = false;
  resultActions.hidden = true;
  renderProgressFill.style.width = '0%';
  renderStatusText.textContent = 'Menyiapkan render...';

  const totalDur = getTemplateDuration(state.template);
  const imgs = state.userPhotos.map((p) => p.img);
  const mimeType = pickSupportedMime();
  const isMp4 = mimeType.includes('mp4');

  const videoStream = exportCanvas.captureStream(30);
  const tracks = [...videoStream.getVideoTracks()];
  const audioStream = await audioEngine.start(state.template.audioUrl, totalDur, 0, true);
  if (audioStream) tracks.push(...audioStream.getAudioTracks());

  const recorder = new MediaRecorder(new MediaStream(tracks), {
    mimeType: mimeType || undefined,
    videoBitsPerSecond: 5_000_000
  });

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };
  const stopped = new Promise((r) => {
    recorder.onstop = r;
  });

  recorder.start(200);
  const t0 = performance.now();

  await new Promise((resolve) => {
    const step = (now) => {
      const elapsed = (now - t0) / 1000;
      const t = Math.min(elapsed, totalDur);
      renderFrame(exportCtx, exportCanvas.width, exportCanvas.height, t, state.template, imgs, getOptions());

      const pct = Math.min(100, Math.round((t / totalDur) * 100));
      renderProgressFill.style.width = `${pct}%`;
      renderStatusText.textContent = `Merender video... ${pct}%`;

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
  await stopped;

  const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
  if (state.lastBlobUrl) URL.revokeObjectURL(state.lastBlobUrl);
  state.lastBlobUrl = URL.createObjectURL(blob);

  const ext = isMp4 ? 'mp4' : 'webm';
  btnDownload.href = state.lastBlobUrl;
  btnDownload.download = `recap-2026-2027.${ext}`;

  resultVideo.src = state.lastBlobUrl;
  exportCanvas.hidden = true;
  resultVideo.hidden = false;
  resultVideo.play().catch(() => {});

  resultTitle.textContent = 'Video Siap!';
  renderStatus.hidden = true;
  resultActions.hidden = false;
  state.isRecording = false;
}

// Events
stageTapArea.addEventListener('click', (e) => {
  if (e.target === btnMuteToggle) return;
  if (state.isPlaying) stopPreview();
  else startPreview(false);
});

btnMuteToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  audioEngine.setMuted(!audioEngine.muted);
  btnMuteToggle.textContent = audioEngine.muted ? '🔇' : '🔊';
  if (!audioEngine.muted && state.isPlaying) {
    audioEngine.start(state.template.audioUrl, getTemplateDuration(state.template), state.currentTime, false);
  }
});

btnUseTemplate.addEventListener('click', () => {
  stopPreview();
  if (!audioEngine.customBuffer) {
    audioLabel.textContent = state.template.audioTitle;
  }
  updateUploadUI();
  showScreen(screenUpload);
});

btnBackToTemplate.addEventListener('click', () => {
  showScreen(screenTemplate);
  startPreview(false);
});

btnPickPhotos.addEventListener('click', () => photoInput.click());
photoInput.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'));
  if (!files.length) return;
  const loaded = await Promise.all(files.map(loadUserImage));
  state.userPhotos.push(...loaded);
  photoInput.value = '';
  updateUploadUI();
});

btnPickAudio.addEventListener('click', () => audioInput.click());
audioInput.addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  audioLabel.textContent = 'Memuat...';
  try {
    await audioEngine.loadCustomFile(file);
    audioLabel.textContent = file.name;
  } catch (_) {
    audioLabel.textContent = 'Gagal memuat lagu';
  }
});

btnStartGenerate.addEventListener('click', runGenerate);

btnBackToUpload.addEventListener('click', () => {
  if (state.isRecording) return;
  resultVideo.pause();
  showScreen(screenUpload);
});

btnCreateAgain.addEventListener('click', () => {
  resultVideo.pause();
  showScreen(screenTemplate);
  startPreview(true);
});

// Init
preloadDemoImages();
renderTemplatePills();
drawPreview();
document.fonts?.ready.then(() => {
  drawPreview();
  startPreview(true);
});
