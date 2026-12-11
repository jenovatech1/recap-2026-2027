// Procedural Web Audio Beat Generator + Custom Audio File Player
// Supports routing directly into MediaRecorder via MediaStreamDestination

export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.customBuffer = null;
    this.activeNodes = [];
    this.destination = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  async loadCustomFile(file) {
    const ctx = this.ensureContext();
    const arrayBuffer = await file.arrayBuffer();
    this.customBuffer = await ctx.decodeAudioData(arrayBuffer);
  }

  clearCustomAudio() {
    this.customBuffer = null;
  }

  stop() {
    for (const node of this.activeNodes) {
      try {
        node.stop?.();
        node.disconnect?.();
      } catch (_) {}
    }
    this.activeNodes = [];
  }

  /**
   * Starts audio playback for `durationSec`.
   * If `forRecording` is true, returns a MediaStream containing the audio track.
   */
  start(tpl, durationSec, startOffsetSec = 0, forRecording = false) {
    this.stop();
    const ctx = this.ensureContext();
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.65, now);

    let stream = null;
    if (forRecording) {
      this.destination = ctx.createMediaStreamDestination();
      master.connect(this.destination);
      stream = this.destination.stream;
    }
    // Also play to speakers during preview (mute or keep low during recording)
    if (!forRecording) {
      master.connect(ctx.destination);
    }

    if (this.customBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.customBuffer;
      src.loop = true;
      src.connect(master);
      const offset = startOffsetSec % this.customBuffer.duration;
      src.start(now, offset, Math.max(0.1, durationSec - startOffsetSec));
      this.activeNodes.push(src);
      return stream;
    }

    // Procedural synth beat tailored to template BPM & style
    const bpm = tpl.bpm || 128;
    const beatDur = 60 / bpm;
    const remaining = Math.max(0.2, durationSec - startOffsetSec);
    const totalBeats = Math.ceil(remaining / beatDur);

    const chordRoots =
      tpl.musicStyle === 'lofi'
        ? [220, 196, 174.61, 164.81]
        : tpl.musicStyle === 'cinematic'
        ? [130.81, 146.83, 164.81, 196.0]
        : [146.83, 174.61, 196.0, 220.0];

    for (let i = 0; i < totalBeats; i++) {
      const beatTime = now + i * beatDur;

      // Kick drum
      const kickOsc = ctx.createOscillator();
      const kickGain = ctx.createGain();
      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(140, beatTime);
      kickOsc.frequency.exponentialRampToValueAtTime(42, beatTime + 0.12);
      kickGain.gain.setValueAtTime(0.9, beatTime);
      kickGain.gain.exponentialRampToValueAtTime(0.001, beatTime + 0.18);
      kickOsc.connect(kickGain);
      kickGain.connect(master);
      kickOsc.start(beatTime);
      kickOsc.stop(beatTime + 0.2);
      this.activeNodes.push(kickOsc);

      // Hi-hat on off-beat
      const hatTime = beatTime + beatDur * 0.5;
      if (hatTime < now + remaining) {
        const hatOsc = ctx.createOscillator();
        const hatGain = ctx.createGain();
        hatOsc.type = 'triangle';
        hatOsc.frequency.setValueAtTime(6500, hatTime);
        hatGain.gain.setValueAtTime(0.12, hatTime);
        hatGain.gain.exponentialRampToValueAtTime(0.001, hatTime + 0.05);
        hatOsc.connect(hatGain);
        hatGain.connect(master);
        hatOsc.start(hatTime);
        hatOsc.stop(hatTime + 0.06);
        this.activeNodes.push(hatOsc);
      }

      // Synth chord/bass every 2 beats
      if (i % 2 === 0) {
        const root = chordRoots[Math.floor(i / 2) % chordRoots.length];
        const synthOsc = ctx.createOscillator();
        const synthGain = ctx.createGain();
        synthOsc.type = tpl.musicStyle === 'lofi' || tpl.musicStyle === 'cinematic' ? 'triangle' : 'sawtooth';
        synthOsc.frequency.setValueAtTime(root, beatTime);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(tpl.musicStyle === 'lofi' ? 900 : 1800, beatTime);

        synthGain.gain.setValueAtTime(0.001, beatTime);
        synthGain.gain.linearRampToValueAtTime(0.22, beatTime + 0.04);
        synthGain.gain.exponentialRampToValueAtTime(0.001, beatTime + beatDur * 1.9);

        synthOsc.connect(filter);
        filter.connect(synthGain);
        synthGain.connect(master);
        synthOsc.start(beatTime);
        synthOsc.stop(beatTime + beatDur * 1.95);
        this.activeNodes.push(synthOsc);
      }
    }

    return stream;
  }
}
