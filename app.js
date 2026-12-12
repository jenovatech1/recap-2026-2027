import { TEMPLATES, timeline, renderFrame } from './templates.js';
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
];
const $ = (id) => document.getElementById(id);
const canvas = $('preview'),
  ctx = canvas.getContext('2d');
const items = [],
  demo = [],
  active = new Set();
let template = TEMPLATES[0],
  custom = null,
  muted = true,
  time = 0,
  playing = false,
  frame,
  version = 0,
  busy = false,
  recording = false;
const tracks = new Map([
  ['sunset', 'Sunset · Dreamy pop'],
  ['midnight', 'Midnight · Synth pop'],
  ...TEMPLATES.filter((t) => !t.dynamic).map((t) => [t.audioUrl, t.audioTitle]),
  ['none', 'Tanpa musik'],
]);
for (const [url, title] of tracks) $('music').add(new Option(title, url));
const clock = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
function plan() {
  return timeline(template, items.length || DEMO_URLS.length, +$('speed').value);
}
function draw(move = playing) {
  const tpl = plan();
  const sources = items.length ? mediaSources : demo;
  const previous = new Set(active);
  active.clear();
  renderFrame(ctx, 720, 1280, time, tpl, sources, {
    subText: $('intro').value.trim() || 'My 2026 Story',
    outroText: $('outro').value.trim() || 'Welcome 2027',
  });
  for (const video of previous)
    if (!active.has(video)) {
      video.pause();
      video.currentTime = 0;
    }
  if (move) for (const video of active) if (video.paused) video.play().catch(() => {});
  $('seek').value = time;
  $('time').textContent = clock(time) + ' / ' + clock(Math.ceil(tpl.totalDur));
}
function stop() {
  version++;
  playing = false;
  cancelAnimationFrame(frame);
  audioEngine.stop();
  active.forEach((v) => v.pause());
  $('play').classList.remove('playing');
  $('play').textContent = '▸';
  $('play').ariaLabel = 'Putar pratinjau';
  $('listen').textContent = '▸';
}
function rewind() {
  stop();
  active.forEach((v) => (v.currentTime = 0));
  time = 0;
}
function soundUI() {
  $('sound').textContent = muted ? '♫̸' : '♫';
  $('sound').ariaLabel = muted ? 'Aktifkan suara' : 'Bisukan pratinjau';
  $('listen').disabled = $('sound').disabled = $('music').value === 'none';
}
async function soundtrack() {
  if ($('music').value === 'none') return null;
  await audioEngine.open();
  return audioEngine.load($('music').value === 'custom' ? custom : $('music').value);
}
async function start() {
  stop();
  if (time >= plan().totalDur) rewind();
  const token = version;
  playing = true;
  $('play').classList.add('playing');
  $('play').ariaLabel = 'Jeda pratinjau';
  $('play').textContent = 'Ⅱ';
  $('listen').textContent = muted ? '▸' : 'Ⅱ';
  const total = plan().totalDur;
  try {
    const buffer = muted ? null : await soundtrack();
    if (token !== version) return;
    if (buffer) audioEngine.play(buffer, total, time);
  } catch {
    if (token !== version) return;
    $('notice').textContent = 'Musik gagal dimuat. Coba lagu lain.';
  }
  const origin = performance.now() - time * 1000;
  function tick(now) {
    if (token !== version) return;
    time = Math.max(0, (now - origin) / 1000);
    if (time >= total) {
      rewind();
      start();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
}
let mediaSources = [];
function refresh() {
  mediaSources = items.map((x) => x.media);
  rewind();
  const tpl = plan(),
    n = items.length;
  $('pace').hidden = !tpl.dynamic;
  $('words').hidden = tpl.id === 'film-strip-10';
  $('introLabel').hidden = tpl.id === 'flash-strobe-15';
  $('count').textContent = n + ' media';
  $('duration').textContent =
    tpl.dynamic && !n ? 'Durasi otomatis' : tpl.totalDur.toFixed(1).replace('.0', '') + ' detik';
  $('seek').max = tpl.totalDur;
  $('make').disabled = !n || busy;
  $('pick').hidden = !!n;
  $('hint').textContent =
    (!tpl.dynamic && n > tpl.slots
      ? 'Hanya ' + tpl.slots + ' media pertama dipakai. Pilih Infinite Scroll untuk semua. '
      : !tpl.dynamic && n && n < tpl.slots
        ? 'Media diulang sesuai slot. '
        : '') + 'Klip diputar dari awal tanpa suara, mengikuti durasi tiap adegan.';
  $('grid').replaceChildren(...items.map(tile));
  soundUI();
  draw(false);
}
function swap(i, j) {
  if (j < 0 || j >= items.length || busy) return;
  [items[i], items[j]] = [items[j], items[i]];
  refresh();
  $('grid').children[j].scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function tile(item, i) {
  const el = document.createElement('div');
  el.className = 'item';
  el.draggable = true;
  el.innerHTML =
    '<img draggable="false" alt=""><span></span><button class="del">×</button><button>←</button><button>→</button>';
  el.querySelector('img').src = item.thumb;
  el.querySelector('span').textContent = (item.video ? '▸ ' : '') + (i + 1);
  const [del, left, right] = el.querySelectorAll('button');
  del.ariaLabel = 'Hapus media ' + (i + 1);
  left.ariaLabel = 'Geser ke kiri';
  right.ariaLabel = 'Geser ke kanan';
  del.onclick = () => {
    if (busy) return;
    rewind();
    active.delete(item.media);
    item.dispose();
    items.splice(i, 1);
    refresh();
  };
  left.disabled = !i;
  right.disabled = i === items.length - 1;
  left.onclick = () => swap(i, i - 1);
  right.onclick = () => swap(i, i + 1);
  el.ondragstart = (e) => e.dataTransfer.setData('text/plain', i);
  el.ondragover = (e) => e.preventDefault();
  el.ondrop = (e) => {
    e.preventDefault();
    const from = e.dataTransfer.getData('text/plain');
    if (/^\d+$/.test(from) && items[from]) swap(+from, i);
  };
  return el;
}
function resize(source, w, h, max) {
  const c = document.createElement('canvas'),
    scale = Math.min(1, max / Math.max(w, h));
  c.width = Math.max(1, Math.round(w * scale));
  c.height = Math.max(1, Math.round(h * scale));
  c.getContext('2d').drawImage(source, 0, 0, c.width, c.height);
  return c;
}
async function decode(file) {
  const video = file.type.startsWith('video/');
  const src = video ? document.createElement('video') : new Image();
  const url = URL.createObjectURL(file);
  function release() {
    if (video) src.pause();
    src.removeAttribute('src');
    if (video) src.load();
    URL.revokeObjectURL(url);
  }
  try {
    if (video) {
      src.muted = true;
      src.defaultMuted = true;
      src.loop = true;
      src.playsInline = true;
      src.preload = 'auto';
      src.onFrame = () => active.add(src);
    }
    await new Promise((resolve, reject) => {
      const timer = setTimeout(reject, 20000);
      src.onerror = () => {
        clearTimeout(timer);
        reject();
      };
      src[video ? 'onloadeddata' : 'onload'] = () => {
        clearTimeout(timer);
        resolve();
      };
      src.src = url;
    });
    const w = src.videoWidth || src.naturalWidth,
      h = src.videoHeight || src.naturalHeight;
    const thumb = resize(src, w, h, 180).toDataURL('image/jpeg', 0.8);
    if (video) return { video, media: src, thumb, dispose: release };
    // Limit decoded photo memory to about 3.4 MB per frame.
    const maxEdge = Math.min(1280, Math.sqrt(840000 / (w * h)) * Math.max(w, h));
    const frame = resize(src, w, h, maxEdge);
    release();
    // Compressed images let mobile browsers evict offscreen pixel buffers.
    const blob = await new Promise((resolve) => frame.toBlob(resolve, 'image/jpeg', 0.91));
    frame.width = 0;
    if (!blob) throw new Error('Invalid image');
    const media = new Image();
    media.src = URL.createObjectURL(blob);
    const dispose = () => URL.revokeObjectURL(media.src);
    try {
      await media.decode();
    } catch (e) {
      dispose();
      throw e;
    }
    return { media, thumb, dispose };
  } catch (e) {
    release();
    throw e;
  }
}
function lock(value) {
  busy = value;
  $('editor').inert = value;
  $('pick').textContent = value ? 'Memuat…' : '＋ Foto & video';
  $('play').disabled = $('seek').disabled = value;
  soundUI();
  if (value) $('sound').disabled = true;
}
$('pick').onclick = $('add').onclick = () => $('files').click();
$('files').onchange = async (e) => {
  const files = Array.from(e.target.files);
  e.target.value = '';
  if (!files.length) return;
  stop();
  lock(true);
  let failed = 0;
  for (const [i, file] of files.entries()) {
    $('add').textContent = 'Memuat ' + (i + 1) + ' / ' + files.length;
    try {
      items.push(await decode(file));
    } catch {
      failed++;
    }
  }
  $('notice').textContent = failed
    ? failed + ' file tidak terbaca. Coba JPG atau MP4 (H.264).'
    : '';
  $('add').textContent = '＋  Tambah foto atau video';
  lock(false);
  refresh();
};
$('upload').onclick = () => $('song').click();
$('song').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  stop();
  lock(true);
  try {
    await audioEngine.open();
    await audioEngine.load(file);
    audioEngine.cache.delete(custom);
    custom = file;
    $('music').querySelector('[value="custom"]')?.remove();
    $('music').add(new Option(file.name, 'custom', true, true));
    $('notice').textContent = '';
    $('music').onchange();
  } catch {
    $('notice').textContent = 'Lagu gagal dibuka. Coba file MP3 lain.';
  } finally {
    lock(false);
  }
};
$('music').onchange = () => {
  muted = false;
  soundUI();
  start();
};
$('listen').onclick = () => {
  if (playing && !muted) stop();
  else $('music').onchange();
};
let soundChosen = false;
$('sound').onclick = () => {
  soundChosen = true;
  muted = !muted;
  soundUI();
  start();
};
$('play').onclick = () => (playing ? stop() : start());
$('seek').oninput = () => {
  stop();
  time = +$('seek').value;
  draw(false);
};
let editorScroll = 0;
$('watch').onclick = () => {
  editorScroll = window.scrollY;
  rewind();
  if (!soundChosen) muted = false;
  soundUI();
  if (matchMedia('(max-width:740px)').matches) {
    $('editor').hidden = true;
    $('closePreview').hidden = false;
    window.scrollTo(0, 0);
  }
  start();
};
$('closePreview').onclick = () => {
  stop();
  $('editor').hidden = false;
  $('closePreview').hidden = true;
  $('watch').focus({ preventScroll: true });
  window.scrollTo(0, editorScroll);
};
$('next').onclick = () => {
  const index = (TEMPLATES.indexOf(template) + 1) % TEMPLATES.length;
  $('templates').children[index].click();
};
$('speed').onchange = refresh;
$('intro').oninput = () => {
  rewind();
  draw();
};
$('outro').oninput = () => {
  stop();
  time = plan().totalDur - 0.5;
  draw();
};
for (const tpl of TEMPLATES) {
  const btn = document.createElement('button');
  btn.innerHTML =
    tpl.name +
    '<small>' +
    (tpl.dynamic ? 'Durasi otomatis' : tpl.slots + ' slot · ' + tpl.totalDur + ' dtk') +
    '</small>';
  btn.ariaPressed = String(template === tpl);
  btn.onclick = () => {
    if ($('music').value === template.audioUrl && !musicChosen) $('music').value = tpl.audioUrl;
    template = tpl;
    for (const child of $('templates').children) child.ariaPressed = String(child === btn);
    btn.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    refresh();
    start();
  };
  $('templates').append(btn);
}
let musicChosen = false;
$('music').addEventListener('change', () => (musicChosen = true));

let cancel, sharedFile;
$('share').onclick = async () => {
  try {
    await navigator.share({ files: [sharedFile] });
  } catch (e) {
    if (e.name !== 'AbortError')
      $('info').textContent = 'Gagal membagikan. Coba unduh videonya dulu.';
  }
};
function edit() {
  sharedFile = null;
  $('share').hidden = true;
  $('result').pause();
  if ($('result').src) URL.revokeObjectURL($('result').src);
  $('result').removeAttribute('src');
  $('result').hidden = $('output').hidden = true;
  $('editor').hidden = $('transport').hidden = canvas.hidden = $('play').hidden = false;
  lock(false);
  refresh();
}
$('back').onclick = () => (recording ? cancel?.() : edit());
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (recording) cancel?.('Ekspor terhenti. Biarkan tab tetap terbuka saat membuat video.');
    else stop();
  }
});
$('make').onclick = async () => {
  if (busy || !items.length) return;
  rewind();
  lock(true);
  recording = true;
  const wakeLock = navigator.wakeLock?.request('screen').catch(() => null);
  $('editor').hidden = $('transport').hidden = $('play').hidden = $('download').hidden = true;
  $('output').hidden = $('progress').hidden = false;
  $('progress').value = 0;
  $('status').textContent = 'Membuat video…';
  $('back').textContent = 'Batalkan';
  $('info').textContent = 'Tetap di halaman ini selama video diproses.';
  window.scrollTo(0, 0);
  const tracks = [],
    chunks = [];
  let recorder,
    raf,
    error = 'Ekspor gagal. Coba browser terbaru atau kurangi jumlah media.';
  const aborted = new Promise(
    (_, reject) => (cancel = (message) => reject(new Error(message || ''))),
  );
  try {
    const duration = plan().totalDur;
    error = 'Musik gagal dimuat. Pilih lagu lain atau Tanpa musik.';
    const buffer = await Promise.race([soundtrack(), aborted]);
    error = 'Ekspor gagal. Coba browser terbaru atau kurangi jumlah media.';
    draw(false);
    tracks.push(...canvas.captureStream(30).getVideoTracks());
    const dest = buffer ? audioEngine.ctx.createMediaStreamDestination() : null;
    if (dest) tracks.push(...dest.stream.getAudioTracks());
    const mimeType = [
      'video/mp4;codecs=avc1.42E01F,mp4a.40.2',
      'video/mp4',
      'video/webm;codecs=vp8,opus',
      'video/webm',
    ].find((m) => MediaRecorder.isTypeSupported(m));
    recorder = new MediaRecorder(new MediaStream(tracks), {
      mimeType,
      videoBitsPerSecond: 5000000,
    });
    recorder.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    recorder.onerror = () => {
      if (recording) cancel(error);
    };
    const stopped = new Promise((resolve) => (recorder.onstop = resolve));
    recorder.start(500);
    if (buffer) audioEngine.play(buffer, duration, 0, dest);
    const origin = performance.now();
    const rendered = new Promise((resolve, reject) => {
      function tick(now) {
        try {
          time = Math.min(duration, Math.max(0, (now - origin) / 1000));
          draw(true);
          $('progress').value = time / duration;
          $('info').textContent =
            'Sisa ' + Math.ceil(duration - time) + ' detik · Biarkan tab ini terbuka';
          if (time >= duration) resolve();
          else raf = requestAnimationFrame(tick);
        } catch (e) {
          reject(e);
        }
      }
      raf = requestAnimationFrame(tick);
    });
    await Promise.race([rendered, aborted]);
    recorder.stop();
    await Promise.race([stopped, aborted]);
    if (!chunks.length) throw new Error(error);
    const type = chunks[0].type || recorder.mimeType;
    const blob = new Blob(chunks, { type });
    const ext = type.includes('mp4') ? 'mp4' : 'webm';
    $('download').href = $('result').src = URL.createObjectURL(blob);
    $('download').download = 'recap-2026-2027.' + ext;
    $('download').hidden = $('result').hidden = false;
    if (navigator.canShare && navigator.share) {
      sharedFile = new File([blob], $('download').download, { type: 'video/' + ext });
      $('share').hidden = !navigator.canShare({ files: [sharedFile] });
    }
    $('progress').hidden = canvas.hidden = true;
    $('status').textContent = 'Video siap!';
    $('info').textContent =
      ext.toUpperCase() + ' · 720 × 1280 · ' + (blob.size / 1e6).toFixed(1) + ' MB';
    $('back').textContent = 'Kembali ke editor';
  } catch (e) {
    edit();
    $('notice').textContent =
      e.message === '' ? '' : e.message.startsWith('Ekspor terhenti') ? e.message : error;
  } finally {
    recording = false;
    wakeLock?.then((lock) => lock?.release()).catch(() => {});
    cancelAnimationFrame(raf);
    if (recorder?.state === 'recording') recorder.stop();
    tracks.forEach((track) => track.stop());
    stop();
  }
};

// Keep the demo usable even when the photo CDN is unavailable.
DEMO_URLS.forEach((url, i) => {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = 620;
  const g = c.getContext('2d'),
    sky = g.createLinearGradient(0, 0, 0, 620);
  sky.addColorStop(0, ['#628299', '#d67252', '#365871'][i % 3]);
  sky.addColorStop(0.68, '#ffc384');
  sky.addColorStop(1, '#a75342');
  g.fillStyle = sky;
  g.fillRect(0, 0, 480, 620);
  g.fillStyle = '#fff2c6';
  g.beginPath();
  g.arc(140 + i * 23, 240, 69, 0, 7);
  g.fill();
  for (let k = 0; k < 4; k++) {
    g.fillStyle = ['#bb7661', '#925659', '#553b47', '#2b2633'][k];
    g.beginPath();
    g.moveTo(0, 620);
    for (let x = 0; x <= 480; x += 4)
      g.lineTo(x, 365 + k * 60 + 48 * Math.sin(x / 129 + i + k * 2) + 13 * Math.sin(x / 37 + k));
    g.lineTo(480, 620);
    g.fill();
  }
  demo.push(c);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    demo[i] = img;
    if (!items.length && !playing) draw();
  };
  img.src = url;
});
refresh();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) start();
