class SonicAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private rockCurve: Float32Array<ArrayBuffer> | null = null;

  private drone: AudioScheduledSourceNode | null = null;
  private extraDrones: AudioScheduledSourceNode[] = [];
  private trackNodes: AudioNode[] = [];
  private timer: number | null = null;
  private playToken = 0;

  private stepIdx = 0;
  private corruption = 0;
  private muted = false;

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.78, this.ctx.currentTime, 0.015);
    }
    if (muted) {
      this.stopAll();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private buildDistortionCurve(amount = 55): Float32Array<ArrayBuffer> {
    const samples = 512;
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    const deg = Math.PI / 180;
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + amount) * x * 20 * deg) / (Math.PI + amount * Math.abs(x));
    }
    return curve;
  }

  private buildNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const bs = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, bs, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bs; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  public init(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0.78, ctx.currentTime);

        const comp = ctx.createDynamicsCompressor();
        comp.threshold.setValueAtTime(-14, ctx.currentTime);
        comp.knee.setValueAtTime(16, ctx.currentTime);
        comp.ratio.setValueAtTime(8, ctx.currentTime);
        comp.attack.setValueAtTime(0.003, ctx.currentTime);
        comp.release.setValueAtTime(0.14, ctx.currentTime);

        master.connect(comp);
        comp.connect(ctx.destination);

        this.ctx = ctx;
        this.masterGain = master;
        this.compressor = comp;
        this.noiseBuffer = this.buildNoiseBuffer(ctx);
        this.rockCurve = this.buildDistortionCurve(60);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getOutput(): AudioNode | null {
    const ctx = this.init();
    if (!ctx || !this.masterGain || this.muted) return null;
    return this.masterGain;
  }

  public stopAll() {
    this.playToken++;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.drone) {
      try {
        this.drone.stop();
      } catch {
        // Already stopped
      }
      try {
        this.drone.disconnect();
      } catch {
        // Already disconnected
      }
      this.drone = null;
    }
    if (this.extraDrones.length > 0) {
      this.extraDrones.forEach((d) => {
        try {
          d.stop();
        } catch {
          // Already stopped
        }
        try {
          d.disconnect();
        } catch {
          // Already disconnected
        }
      });
      this.extraDrones = [];
    }
    if (this.trackNodes.length > 0) {
      this.trackNodes.forEach((n) => {
        try {
          n.disconnect();
        } catch {
          // Already disconnected
        }
      });
      this.trackNodes = [];
    }
  }


  private startLookaheadLoop(stepSec: number, onStep: (when: number) => void) {
    const ctx = this.ctx;
    if (!ctx) return;
    const token = this.playToken;
    let nextTime = ctx.currentTime + 0.025;

    const pump = () => {
      if (this.muted || token !== this.playToken || !this.ctx) return;
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
        return;
      }
      const now = this.ctx.currentTime;
      // If frame stalled, jump cleanly ahead instead of firing stacked catchup bursts
      if (nextTime < now - 0.15) {
        nextTime = now + 0.02;
      }
      let guard = 0;
      while (nextTime < now + 0.1 && guard < 4) {
        onStep(nextTime);
        nextTime += stepSec;
        guard++;
      }
    };

    pump();
    this.timer = window.setInterval(pump, 32);
  }

  public tone(
    freq: number,
    dur = 0.12,
    type: OscillatorType = 'square',
    gainLevel = 0.1,
    when?: number,
    dest?: AudioNode,
  ) {
    const out = dest ?? this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || this.muted || !Number.isFinite(freq) || freq <= 0) return;

    const t = Math.max(ctx.currentTime, when ?? ctx.currentTime);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);

    const safeGain = Math.max(0.002, Math.min(0.45, gainLevel));
    gain.gain.setValueAtTime(safeGain, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + Math.max(0.02, dur));

    osc.connect(gain);
    gain.connect(out);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    osc.start(t);
    osc.stop(t + Math.max(0.02, dur) + 0.015);
  }

  public wind() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(46, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(125, t);
    gain.gain.setValueAtTime(0.05, t);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(t);
    this.drone = osc;
    this.trackNodes.push(filter, gain);
  }

  public greenMusic() {
    this.corruption = 0;
    this.stopAll();
    if (!this.getOutput()) return;
    this.stepIdx = 0;
    const melody = [392, 523, 392, 440, 392, 523, 587, 0, 523, 440, 392, 349, 392, 440, 523, 0];
    this.startLookaheadLoop(0.215, (when) => {
      if (this.corruption >= 0.92) return;
      const base = melody[this.stepIdx % melody.length];
      this.stepIdx++;
      if (base > 0) {
        const detuneRatio = 1 - this.corruption * 0.52;
        const vol = Math.max(0.006, 0.08 * (1 - this.corruption));
        this.tone(base * detuneRatio, 0.18, 'triangle', vol, when);
      }
    });
  }

  public setCorruption(v: number) {
    this.corruption = Math.max(0, Math.min(1, v));
  }

  public chaseAlarm() {
    this.stopAll();
    if (!this.getOutput()) return;
    let high = false;
    this.startLookaheadLoop(0.185, (when) => {
      high = !high;
      this.tone(high ? 168 : 112, 0.15, 'sawtooth', 0.085, when);
    });
  }

  public factoryHum() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'square';
    osc.frequency.setValueAtTime(58, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(190, t);
    gain.gain.setValueAtTime(0.028, t);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(t);
    this.drone = osc;
    this.trackNodes.push(filter, gain);
  }

  public rainAmbient() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2200, ctx.currentTime);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start();
    this.drone = src;
    this.trackNodes.push(filter, gain);
  }

  public tvStatic() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.022, ctx.currentTime);
    src.connect(gain);
    gain.connect(out);
    src.start();
    this.drone = src;
    this.trackNodes.push(gain);
  }

  public step(heavy = false) {
    this.tone(heavy ? 72 : 124, heavy ? 0.08 : 0.05, 'triangle', heavy ? 0.095 : 0.05);
  }

  public staticBurst() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || !this.noiseBuffer) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    src.connect(gain);
    gain.connect(out);
    src.onended = () => {
      try {
        src.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    src.start(t, Math.random() * 1.2);
    src.stop(t + 0.15);
  }

  public teleport() {
    const ctx = this.ctx;
    const now = ctx ? ctx.currentTime : undefined;
    this.tone(760, 0.08, 'sawtooth', 0.12, now);
    this.tone(175, 0.12, 'square', 0.12, now !== undefined ? now + 0.05 : undefined);
  }

  public scream() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    [220, 311, 466, 622, 780].forEach((f) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.linearRampToValueAtTime(f * 1.5, t + 0.25);
      osc.frequency.linearRampToValueAtTime(f * 0.6, t + 0.95);
      gain.gain.setValueAtTime(0.075, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1);
      osc.connect(gain);
      gain.connect(out);
      osc.onended = () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {
          // Ignore cleanup
        }
      };
      osc.start(t);
      osc.stop(t + 1.02);
    });
    this.staticBurst();
  }

  public levelSelectMusic() {
    this.stopAll();
    const out = this.getOutput();
    if (!out) return;
    const chords = [
      [261.63, 329.63, 392.0, 493.88],
      [220.0, 261.63, 329.63, 392.0],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
    ];
    let step = 0;
    this.startLookaheadLoop(2.0, (when) => {
      if (!this.ctx) return;
      const chord = chords[step % chords.length];
      chord.forEach((freq) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, when);
        gain.gain.setValueAtTime(0.0001, when);
        gain.gain.linearRampToValueAtTime(0.045, when + 0.35);
        gain.gain.linearRampToValueAtTime(0.0001, when + 1.8);
        osc.connect(gain);
        gain.connect(out);
        osc.onended = () => {
          try {
            osc.disconnect();
            gain.disconnect();
          } catch {
            // Ignore cleanup
          }
        };
        osc.start(when);
        osc.stop(when + 1.85);
      });
      if (step % 2 === 0 && this.ctx) {
        const melFreq = [523.25, 659.25, 783.99, 880.0][(step / 2) % 4];
        const mo = this.ctx.createOscillator();
        const mg = this.ctx.createGain();
        mo.type = 'triangle';
        mo.frequency.setValueAtTime(melFreq, when + 0.45);
        mg.gain.setValueAtTime(0.0001, when + 0.45);
        mg.gain.linearRampToValueAtTime(0.038, when + 0.75);
        mg.gain.linearRampToValueAtTime(0.0001, when + 1.55);
        mo.connect(mg);
        mg.connect(out);
        mo.onended = () => {
          try {
            mo.disconnect();
            mg.disconnect();
          } catch {
            // Ignore cleanup
          }
        };
        mo.start(when + 0.45);
        mo.stop(when + 1.6);
      }
      step++;
    });
  }

  public continueMusic() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || !this.rockCurve || !this.noiseBuffer) return;

    // Shared persistent overdrive guitar bus (zero per-note WaveShaper allocation)
    const guitarIn = ctx.createGain();
    guitarIn.gain.setValueAtTime(0.9, ctx.currentTime);
    const shaper = ctx.createWaveShaper();
    shaper.curve = this.rockCurve;
    shaper.oversample = 'none';
    const cabFilter = ctx.createBiquadFilter();
    cabFilter.type = 'lowpass';
    cabFilter.frequency.setValueAtTime(2200, ctx.currentTime);
    const guitarMaster = ctx.createGain();
    guitarMaster.gain.setValueAtTime(0.45, ctx.currentTime);

    guitarIn.connect(shaper);
    shaper.connect(cabFilter);
    cabFilter.connect(guitarMaster);
    guitarMaster.connect(out);
    this.trackNodes.push(guitarIn, shaper, cabFilter, guitarMaster);

    const playRockKick = (when: number) => {
      if (!this.ctx || this.muted) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(155, when);
      osc.frequency.exponentialRampToValueAtTime(38, when + 0.1);
      gain.gain.setValueAtTime(0.26, when);
      gain.gain.exponentialRampToValueAtTime(0.001, when + 0.11);
      osc.connect(gain);
      gain.connect(out);
      osc.onended = () => {
        try {
          osc.disconnect();
          gain.disconnect();
        } catch {
          // Ignore cleanup
        }
      };
      osc.start(when);
      osc.stop(when + 0.12);
    };

    const playRockSnare = (when: number) => {
      if (!this.ctx || !this.noiseBuffer || this.muted) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(1900, when);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.16, when);
      gain.gain.exponentialRampToValueAtTime(0.001, when + 0.1);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(out);
      src.onended = () => {
        try {
          src.disconnect();
          hp.disconnect();
          gain.disconnect();
        } catch {
          // Ignore cleanup
        }
      };
      src.start(when, 0.1);
      src.stop(when + 0.105);

      const body = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      body.type = 'triangle';
      body.frequency.setValueAtTime(210, when);
      body.frequency.exponentialRampToValueAtTime(95, when + 0.06);
      bg.gain.setValueAtTime(0.14, when);
      bg.gain.exponentialRampToValueAtTime(0.001, when + 0.07);
      body.connect(bg);
      bg.connect(out);
      body.onended = () => {
        try {
          body.disconnect();
          bg.disconnect();
        } catch {
          // Ignore cleanup
        }
      };
      body.start(when);
      body.stop(when + 0.075);
    };

    const playRockHat = (when: number) => {
      if (!this.ctx || !this.noiseBuffer || this.muted) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(6800, when);
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.055, when);
      gain.gain.exponentialRampToValueAtTime(0.001, when + 0.032);
      src.connect(hp);
      hp.connect(gain);
      gain.connect(out);
      src.onended = () => {
        try {
          src.disconnect();
          hp.disconnect();
          gain.disconnect();
        } catch {
          // Ignore cleanup
        }
      };
      src.start(when, 0.45);
      src.stop(when + 0.035);
    };

    const riffRoots = [
      82.41, 82.41, 123.47, 82.41, 110.0, 82.41, 98.0, 87.31,
      82.41, 82.41, 130.81, 123.47, 110.0, 98.0, 87.31, 98.0,
    ];
    const leadFreqs = [
      329.63, 0, 493.88, 0, 440.0, 392.0, 349.23, 0,
      329.63, 392.0, 523.25, 493.88, 440.0, 392.0, 349.23, 392.0,
    ];

    let idx = 0;
    this.startLookaheadLoop(0.098, (when) => {
      const s = idx % 16;
      const root = riffRoots[s];
      const isAccent = s % 4 === 0 || s === 2 || s === 10;

      // Overdriven power chord (root + 5th) routed into shared distortion bus
      const dur = isAccent ? 0.16 : 0.08;
      const vol = isAccent ? 0.16 : 0.1;
      this.tone(root, dur, 'sawtooth', vol, when, guitarIn);
      this.tone(root * 1.498, dur, 'sawtooth', vol * 0.85, when, guitarIn);

      // Driving sub bass + lead riff
      this.tone(root * 0.5, 0.09, 'sawtooth', 0.09, when, out);
      const lf = leadFreqs[s];
      if (lf > 0) {
        this.tone(lf, 0.11, 'sawtooth', 0.055, when, out);
      }

      if (s === 0 || s === 3 || s === 6 || s === 8 || s === 11 || s === 14) playRockKick(when);
      if (s === 4 || s === 12) playRockSnare(when);
      playRockHat(when);

      idx++;
    });
  }

  public continueTick(sec: number) {
    const freq = sec <= 3 ? 980 : 660;
    this.tone(freq, 0.06, 'square', 0.09);
  }

  public continueConfirm() {
    this.stopAll();
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(523.25, 0.1, 'square', 0.13, now);
    this.tone(659.25, 0.1, 'square', 0.13, now !== undefined ? now + 0.075 : undefined);
    this.tone(783.99, 0.2, 'sawtooth', 0.15, now !== undefined ? now + 0.15 : undefined);
  }

  public jump() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(760, t + 0.13);
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(gain);
    gain.connect(out);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    osc.start(t);
    osc.stop(t + 0.15);
  }

  public trioBossTheme() {
    this.stopAll();
    if (!this.getOutput()) return;
    const bassSeq = [110, 110, 130.81, 146.83, 110, 110, 164.81, 138.59];
    const arpSeq = [220, 329.63, 440, 329.63, 261.63, 392, 523.25, 392];
    let step = 0;
    this.startLookaheadLoop(0.155, (when) => {
      this.tone(bassSeq[step % bassSeq.length], 0.14, 'sawtooth', 0.075, when);
      if (step % 2 === 0) {
        this.tone(arpSeq[(step / 2) % arpSeq.length], 0.12, 'square', 0.045, when);
      }
      step++;
    });
  }

  public failDrone() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    [55, 65.41, 82.41].forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, t);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(160, t);
      gain.gain.setValueAtTime(0.034, t);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      osc.start(t);
      if (!this.drone) this.drone = osc;
      else this.extraDrones.push(osc);
      this.trackNodes.push(filter, gain);
    });
  }

  public introBoysMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    const arp = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63,
                 293.66, 349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 349.23];
    let idx = 0;
    this.startLookaheadLoop(0.24, (when) => {
      const f = arp[idx % arp.length];
      this.tone(f, 0.22, 'triangle', 0.065, when);
      if (idx % 4 === 0) {
        this.tone(f * 0.5, 0.45, 'sine', 0.055, when);
      }
      idx++;
    });
  }

  public roseMusic() {
    this.corruption = 0;
    this.stopAll();
    if (!this.getOutput()) return;
    this.stepIdx = 0;
    const melody = [440, 523.25, 659.25, 523.25, 493.88, 587.33, 659.25, 0, 440, 523.25, 587.33, 493.88, 392, 440, 493.88, 0];
    this.startLookaheadLoop(0.23, (when) => {
      if (this.corruption >= 0.92) return;
      const base = melody[this.stepIdx % melody.length];
      this.stepIdx++;
      if (base > 0) {
        const detuneRatio = 1 - this.corruption * 0.5;
        const vol = Math.max(0.006, 0.075 * (1 - this.corruption));
        this.tone(base * detuneRatio, 0.2, 'sine', vol, when);
      }
    });
  }

  public worstEndingHum() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(52, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(110, t);
    gain.gain.setValueAtTime(0.028, t);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(t);
    this.drone = osc;
    this.trackNodes.push(filter, gain);
  }

  public specialStageMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    // Bouncy 1991 Special Stage rotating-labyrinth synth groove
    const lead = [392, 493.88, 587.33, 493.88, 349.23, 440, 523.25, 440, 329.63, 392, 493.88, 392, 293.66, 349.23, 440, 349.23];
    const bass = [130.81, 130.81, 196.0, 130.81, 116.54, 116.54, 174.61, 116.54];
    let step = 0;
    this.startLookaheadLoop(0.18, (when) => {
      const f = lead[step % lead.length];
      this.tone(f, 0.16, 'sine', 0.068, when);
      if (step % 2 === 0) {
        this.tone(bass[(step / 2) % bass.length], 0.17, 'triangle', 0.075, when);
      }
      step++;
    });
  }

  public musicBoxMusic() {
    this.corruption = 0;
    this.stopAll();
    if (!this.getOutput()) return;
    this.stepIdx = 0;
    const notes = [659.25, 587.33, 523.25, 493.88, 523.25, 0, 659.25, 587.33, 440, 493.88, 523.25, 0];
    this.startLookaheadLoop(0.32, (when) => {
      const f = notes[this.stepIdx % notes.length];
      this.stepIdx++;
      if (f > 0) {
        const drop = 1 - this.corruption * 0.35;
        this.tone(f * drop, 0.28, 'sine', 0.065, when);
        this.tone(f * 2 * drop, 0.14, 'triangle', 0.02, when);
      }
    });
  }

  public qteTrigger() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(880, 0.09, 'triangle', 0.11, now);
    this.tone(440, 0.18, 'sine', 0.08, now !== undefined ? now + 0.06 : undefined);
  }

  public qteDodge() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(587.33, 0.07, 'square', 0.1, now);
    this.tone(880, 0.12, 'triangle', 0.11, now !== undefined ? now + 0.05 : undefined);
  }

  public kickImpact() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + 0.16);
    gain.gain.setValueAtTime(0.22, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(gain);
    gain.connect(out);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    osc.start(t);
    osc.stop(t + 0.19);
    this.staticBurst();
  }

  public surviveChime() {
    this.stopAll();
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(523.25, 0.11, 'triangle', 0.12, now);
    this.tone(659.25, 0.11, 'triangle', 0.12, now !== undefined ? now + 0.09 : undefined);
    this.tone(783.99, 0.12, 'triangle', 0.13, now !== undefined ? now + 0.18 : undefined);
    this.tone(1046.5, 0.28, 'sine', 0.14, now !== undefined ? now + 0.27 : undefined);
  }

  public switchChime(num: number) {
    const freqs = [523.25, 659.25, 880.0];
    const f = freqs[(num - 1) % 3] ?? 523.25;
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(f, 0.14, 'triangle', 0.13, now);
    this.tone(f * 1.5, 0.16, 'sine', 0.08, now !== undefined ? now + 0.07 : undefined);
  }

  public wrongBuzz() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(130, 0.15, 'sawtooth', 0.13, now);
    this.tone(104, 0.18, 'sawtooth', 0.13, now !== undefined ? now + 0.09 : undefined);
  }

  public doorRumble() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || !this.noiseBuffer) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(220, t);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, t);
    gain.gain.exponentialRampToValueAtTime(0.002, t + 1.15);
    src.connect(lp);
    lp.connect(gain);
    gain.connect(out);
    src.onended = () => {
      try {
        src.disconnect();
        lp.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    src.start(t);
    src.stop(t + 1.18);
  }

  public hammerSwing() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(320, 0.08, 'triangle', 0.11, now);
    this.tone(190, 0.09, 'square', 0.08, now !== undefined ? now + 0.04 : undefined);
  }

  public shieldClang() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(980, 0.09, 'square', 0.12, now);
    this.tone(1380, 0.14, 'triangle', 0.11, now !== undefined ? now + 0.02 : undefined);
  }

  public swordSlash() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(620, 0.07, 'sawtooth', 0.1, now);
    this.tone(240, 0.12, 'sawtooth', 0.09, now !== undefined ? now + 0.04 : undefined);
  }

  public pitExplosion() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out || !this.noiseBuffer) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, t);
    lp.frequency.exponentialRampToValueAtTime(65, t + 1.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.002, t + 1.25);
    src.connect(lp);
    lp.connect(gain);
    gain.connect(out);
    src.onended = () => {
      try {
        src.disconnect();
        lp.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    src.start(t);
    src.stop(t + 1.28);
    this.tone(92, 0.55, 'sawtooth', 0.16, t);
  }

  public sallyBossMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    // Gothic snow-duel theme (Whisper of Souls inspired harpsichord/bell + driving low bass)
    const mel = [
      587.33, 659.25, 698.46, 659.25, 587.33, 523.25, 493.88, 523.25,
      587.33, 783.99, 698.46, 659.25, 587.33, 523.25, 440.0, 523.25,
    ];
    const bass = [146.83, 146.83, 130.81, 130.81, 116.54, 116.54, 110.0, 130.81];
    let step = 0;
    this.startLookaheadLoop(0.16, (when) => {
      const m = mel[step % mel.length];
      this.tone(m, 0.14, 'triangle', 0.068, when);
      if (step % 2 === 0) {
        const b = bass[(step / 2) % bass.length];
        this.tone(b, 0.15, 'sawtooth', 0.07, when);
      }
      step++;
    });
  }

  public pitBossMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    // Urgent high-speed freefall final boss rhythm
    const bass = [110, 110, 164.81, 110, 146.83, 130.81, 123.47, 130.81];
    const arp = [440, 523.25, 659.25, 523.25, 392, 493.88, 587.33, 493.88];
    let step = 0;
    this.startLookaheadLoop(0.118, (when) => {
      this.tone(bass[step % bass.length], 0.11, 'sawtooth', 0.08, when);
      this.tone(arp[step % arp.length], 0.1, 'square', 0.045, when);
      step++;
    });
  }

  public voidSilenceHum() {
    this.stopAll();
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(73.42, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(160, t);
    gain.gain.setValueAtTime(0.025, t);
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    osc.start(t);
    this.drone = osc;
    this.trackNodes.push(filter, gain);
  }

  public cheeseChirp() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(720, 0.07, 'square', 0.085, now);
    this.tone(540, 0.11, 'sawtooth', 0.075, now !== undefined ? now + 0.06 : undefined);
  }

  public cheeseBounce() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(420, 0.06, 'triangle', 0.1, now);
    this.tone(620, 0.05, 'sine', 0.07, now !== undefined ? now + 0.025 : undefined);
  }

  public creamStrike() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(520, 0.07, 'triangle', 0.12, now);
    this.tone(860, 0.09, 'sine', 0.1, now !== undefined ? now + 0.035 : undefined);
  }

  public spinDashRev() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(760, t + 0.45);
    gain.gain.setValueAtTime(0.11, t);
    gain.gain.exponentialRampToValueAtTime(0.002, t + 0.48);
    osc.connect(gain);
    gain.connect(out);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    osc.start(t);
    osc.stop(t + 0.5);
  }

  public orbCast() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(360, 0.08, 'sawtooth', 0.09, now);
    this.tone(240, 0.11, 'square', 0.075, now !== undefined ? now + 0.04 : undefined);
  }

  public redVoidMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    // Ominous Red Void pillar showdown theme (driving minor bass + eerie crimson lead)
    const bass = [98.0, 98.0, 146.83, 130.81, 116.54, 116.54, 130.81, 110.0];
    const lead = [392.0, 466.16, 523.25, 466.16, 392.0, 349.23, 392.0, 311.13];
    let step = 0;
    this.startLookaheadLoop(0.135, (when) => {
      this.tone(bass[step % bass.length], 0.125, 'sawtooth', 0.08, when);
      if (step % 2 === 0) {
        this.tone(lead[(step / 2) % lead.length], 0.18, 'triangle', 0.065, when);
      }
      step++;
    });
  }

  public mirrorChaseMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    const bass = [98.0, 110.0, 116.54, 130.81, 98.0, 146.83, 130.81, 116.54];
    const lead = [392.0, 523.25, 466.16, 587.33, 622.25, 587.33, 466.16, 392.0];
    let step = 0;
    this.startLookaheadLoop(0.105, (when) => {
      this.tone(bass[step % bass.length], 0.095, 'sawtooth', 0.09, when);
      this.tone(lead[step % lead.length], 0.085, 'square', 0.058, when);
      if (step % 2 === 0) {
        this.tone(52, 0.07, 'triangle', 0.12, when);
      }
      step++;
    });
  }

  public shieldBlock() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(920, 0.08, 'triangle', 0.15, now);
    this.tone(1380, 0.12, 'sine', 0.12, now !== undefined ? now + 0.03 : undefined);
  }

  public fogAmbienceMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    const notes = [146.83, 174.61, 164.81, 130.81, 146.83, 220.0, 196.0, 138.59];
    let step = 0;
    this.startLookaheadLoop(0.42, (when) => {
      const f = notes[step % notes.length];
      this.tone(f, 0.38, 'sine', 0.06, when);
      this.tone(f * 0.5, 0.36, 'triangle', 0.045, when);
      step++;
    });
  }

  public fogDuoBossMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    const bass = [110.0, 110.0, 146.83, 130.81, 123.47, 110.0, 164.81, 146.83];
    const lead = [440.0, 523.25, 493.88, 659.25, 587.33, 523.25, 493.88, 440.0];
    let step = 0;
    this.startLookaheadLoop(0.12, (when) => {
      this.tone(bass[step % bass.length], 0.11, 'sawtooth', 0.085, when);
      if (step % 2 === 0) {
        this.tone(lead[(step / 2) % lead.length], 0.14, 'square', 0.055, when);
      }
      step++;
    });
  }

  public kindAndFairMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    // Fast midnight carnival chiptune theme for Kind and Fair
    const mel = [
      523.25, 659.25, 783.99, 659.25, 698.46, 587.33, 523.25, 493.88,
      523.25, 659.25, 783.99, 880.0, 783.99, 698.46, 659.25, 587.33,
    ];
    const bass = [130.81, 196.0, 146.83, 196.0, 164.81, 196.0, 146.83, 196.0];
    let step = 0;
    this.startLookaheadLoop(0.125, (when) => {
      this.tone(mel[step % mel.length], 0.105, 'square', 0.06, when);
      this.tone(bass[step % bass.length], 0.115, 'triangle', 0.075, when);
      step++;
    });
  }

  public speedShoeBoost() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(587.33, 0.06, 'square', 0.11, now);
    this.tone(783.99, 0.06, 'square', 0.11, now !== undefined ? now + 0.045 : undefined);
    this.tone(1046.5, 0.09, 'triangle', 0.12, now !== undefined ? now + 0.09 : undefined);
  }

  public nastyParadiseMusic() {
    this.stopAll();
    if (!this.getOutput()) return;
    // Sparkling icy-blue winter bell/arp chiptune inspired by Nasty Paradise
    const mel = [
      659.25, 783.99, 987.77, 1174.66, 987.77, 783.99, 659.25, 587.33,
      523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 493.88,
    ];
    const bass = [164.81, 164.81, 130.81, 130.81, 146.83, 146.83, 123.47, 146.83];
    let step = 0;
    this.startLookaheadLoop(0.145, (when) => {
      this.tone(mel[step % mel.length], 0.13, 'triangle', 0.068, when);
      if (step % 2 === 0) {
        this.tone(bass[(step / 2) % bass.length], 0.14, 'sine', 0.08, when);
      }
      step++;
    });
  }

  public snowballThud() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(240, 0.07, 'triangle', 0.14, now);
    this.tone(390, 0.08, 'sine', 0.11, now !== undefined ? now + 0.03 : undefined);
  }

  public iceShatter() {
    const out = this.getOutput();
    const ctx = this.ctx;
    if (!ctx || !out) return;
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.22);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.065));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1600, t);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.16, t);
    gain.gain.exponentialRampToValueAtTime(0.002, t + 0.22);
    src.connect(hp);
    hp.connect(gain);
    gain.connect(out);
    src.onended = () => {
      try {
        src.disconnect();
        hp.disconnect();
        gain.disconnect();
      } catch {
        // Ignore cleanup
      }
    };
    src.start(t);
    this.tone(1320, 0.08, 'triangle', 0.11, t);
    this.tone(1760, 0.09, 'sine', 0.09, t + 0.03);
  }

  public glitchBurst() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.staticBurst();
    this.tone(190, 0.05, 'square', 0.085, now);
    this.tone(880, 0.06, 'sawtooth', 0.07, now !== undefined ? now + 0.04 : undefined);
    this.tone(310, 0.07, 'square', 0.08, now !== undefined ? now + 0.09 : undefined);
  }

  public healAura() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(523.25, 0.14, 'sine', 0.12, now);
    this.tone(659.25, 0.16, 'triangle', 0.11, now !== undefined ? now + 0.08 : undefined);
    this.tone(783.99, 0.2, 'sine', 0.12, now !== undefined ? now + 0.16 : undefined);
    this.tone(1046.5, 0.28, 'sine', 0.13, now !== undefined ? now + 0.24 : undefined);
  }

  public crystalShatter() {
    this.iceShatter();
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(180, 0.14, 'sawtooth', 0.15, now);
    this.tone(1120, 0.1, 'triangle', 0.11, now !== undefined ? now + 0.03 : undefined);
  }

  public chainCut() {
    const now = this.ctx ? this.ctx.currentTime : undefined;
    this.tone(1280, 0.06, 'square', 0.12, now);
    this.tone(420, 0.12, 'sawtooth', 0.11, now !== undefined ? now + 0.04 : undefined);
  }
}

export const sound = new SonicAudioEngine();



