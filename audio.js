// Original seamless eight-bar loops, rendered once per arrangement.
async function compose(night) {
  const beat = 60 / (night ? 120 : 96);
  const ctx = new OfflineAudioContext(2, 44100 * beat * 32, 44100);
  const master = ctx.createGain();
  master.gain.value = 0.54;
  master.connect(ctx.destination);
  function note(key, start, length, amp, type = 'sine', attack = 0.01, pan = 0) {
    const osc = ctx.createOscillator(),
      env = ctx.createGain(),
      stereo = ctx.createStereoPanner();
    const time = start * beat;
    stereo.pan.value = pan;
    osc.type = type;
    osc.frequency.value = 440 * 2 ** ((key - 69) / 12);
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(amp, time + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, time + length * beat);
    osc.connect(env).connect(stereo).connect(master);
    osc.start(time);
    osc.stop(time + length * beat);
  }
  const chords = night
    ? [
        [45, 60, 64, 67],
        [41, 57, 60, 64],
        [48, 55, 60, 64],
        [43, 59, 62, 67],
      ]
    : [
        [41, 57, 60, 64],
        [48, 55, 59, 64],
        [45, 55, 60, 64],
        [43, 55, 59, 62],
      ];
  const melody = night ? [76, 72, 69, 67, 69, 72, 76, 79] : [72, 76, 79, 76, 72, 71, 67, 69];
  for (let bar = 0; bar < 8; bar++) {
    const [root, ...chord] = chords[bar % 4],
      t = bar * 4;
    chord.forEach((k, j) => note(k, t + j * 0.04, 3.8, 0.15, 'triangle', 0.12, (j - 1) * 0.45));
    for (let i = 0; i < 4; i++) {
      if (night || i % 2 === 0) {
        note(35, t + i, 0.42, 0.43);
        note(root, t + i + (night ? 0.5 : 0), night ? 0.48 : 1.85, 0.32);
      }
      if (i % 2) note(81, t + i, 0.13, 0.07, 'triangle');
      const key = melody[(bar * 3 + i) % 8];
      if (i !== 2 || bar % 2) {
        note(key, t + i, 1, 0.21);
        note(key + 12, t + i + 0.375, 0.58, 0.063, 'sine', 0.01, 0.55);
      }
    }
  }
  return ctx.startRendering();
}

export class AudioEngine {
  cache = new Map();
  open() {
    this.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    return this.ctx.resume();
  }
  async load(track) {
    if (!this.cache.has(track)) {
      const pending =
        track instanceof File
          ? track.arrayBuffer().then((b) => this.ctx.decodeAudioData(b))
          : track.endsWith('.mp3')
            ? fetch(track)
                .then((r) => r.arrayBuffer())
                .then((b) => this.ctx.decodeAudioData(b))
            : compose(track === 'midnight');
      this.cache.set(track, pending);
      pending.catch(() => this.cache.delete(track));
    }
    return this.cache.get(track);
  }
  stop() {
    this.source?.stop();
    this.source?.disconnect();
    this.source = null;
  }
  play(buffer, duration, offset, destination = this.ctx.destination) {
    this.stop();
    const ctx = this.ctx,
      src = ctx.createBufferSource(),
      gain = ctx.createGain();
    src.buffer = buffer;
    src.loop = true;
    src.connect(gain).connect(destination);
    const now = ctx.currentTime,
      length = Math.max(0.01, duration - offset);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.9, now + Math.min(0.18, length / 3));
    gain.gain.setValueAtTime(0.9, now + length - Math.min(length / 2, 1.2));
    gain.gain.linearRampToValueAtTime(0, now + length);
    src.start(now, offset % buffer.duration, length);
    this.source = src;
  }
}
