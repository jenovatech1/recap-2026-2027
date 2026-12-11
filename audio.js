// Per-template Audio Engine + Custom MP3 override + MediaRecorder muxing

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.cache = new Map();
    this.customBuffer = null;
    this.currentSource = null;
    this.muted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  async loadTrack(url) {
    if (!url) return null;
    if (this.cache.has(url)) return this.cache.get(url);
    try {
      const res = await fetch(url);
      if (!res.ok) return null;
      const arr = await res.arrayBuffer();
      const ctx = this.ensureContext();
      const buf = await ctx.decodeAudioData(arr);
      this.cache.set(url, buf);
      return buf;
    } catch (_) {
      return null;
    }
  }

  async loadCustomFile(file) {
    const ctx = this.ensureContext();
    const arr = await file.arrayBuffer();
    this.customBuffer = await ctx.decodeAudioData(arr);
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.muted) this.stop();
  }

  stop() {
    if (this.currentSource) {
      try {
        this.currentSource.stop();
        this.currentSource.disconnect();
      } catch (_) {}
      this.currentSource = null;
    }
  }

  async start(audioUrl, durationSec, startOffsetSec = 0, forRecording = false) {
    this.stop();
    if (!forRecording && this.muted) return null;

    const ctx = this.ensureContext();
    const buffer = this.customBuffer || (await this.loadTrack(audioUrl));
    if (!buffer) return null;

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    let stream = null;
    if (forRecording) {
      const dest = ctx.createMediaStreamDestination();
      src.connect(dest);
      stream = dest.stream;
    } else {
      src.connect(ctx.destination);
    }

    const offset = startOffsetSec % buffer.duration;
    const playLen = Math.max(0.1, durationSec - startOffsetSec);
    src.start(ctx.currentTime, offset, playLen);
    this.currentSource = src;
    return stream;
  }
}
