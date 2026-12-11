// Audio Engine using the bundled viral 2026->2027 MP3 (assets/sound.mp3)
// Supports custom MP3 override and clean muxing into MediaRecorder

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.defaultBuffer = null;
    this.customBuffer = null;
    this.currentSource = null;
    this.loadingPromise = null;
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

  async loadDefaultTrack() {
    if (this.defaultBuffer) return this.defaultBuffer;
    if (this.loadingPromise) return this.loadingPromise;
    this.loadingPromise = (async () => {
      try {
        const res = await fetch('./assets/sound.mp3');
        if (!res.ok) return null;
        const arr = await res.arrayBuffer();
        const ctx = this.ensureContext();
        this.defaultBuffer = await ctx.decodeAudioData(arr);
        return this.defaultBuffer;
      } catch (_) {
        return null;
      }
    })();
    return this.loadingPromise;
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

  async start(durationSec, startOffsetSec = 0, forRecording = false) {
    this.stop();
    if (!forRecording && this.muted) return null;

    const ctx = this.ensureContext();
    const buffer = this.customBuffer || (await this.loadDefaultTrack());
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
