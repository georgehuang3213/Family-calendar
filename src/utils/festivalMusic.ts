import type { FestivalTheme } from './festivalTheme';

const SAMPLE_RATE = 44100;
const TWO_PI = 2 * Math.PI;
const wavUrlCache = new Map<string, string>();

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function writeAscii(view: DataView, offset: number, str: string) {
  for (let i = 0; i < str.length; i++) {
    view.setUint8(offset + i, str.charCodeAt(i));
  }
}

// Deterministic fast PRNG for organic hammer noise & string pluck excitation
function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * True Schroeder Stereo Hall Reverb:
 * 4 parallel low-pass-damped comb filters + 2 series allpass diffusers,
 * run in two circular passes so the reverb tail wraps seamlessly across the loop boundary.
 */
function applySchroederReverb(dryL: Float32Array, dryR: Float32Array): { wetL: Float32Array; wetR: Float32Array } {
  const n = dryL.length;
  const combDelaysL = [1309, 1637, 1813, 1927]; // ~29.7ms, 37.1ms, 41.1ms, 43.7ms
  const combDelaysR = [1339, 1669, 1847, 1961]; // Stereo-spread prime offsets
  const combFeedbacks = [0.76, 0.74, 0.72, 0.7];
  const damp = 0.42;

  const combOutL = new Float32Array(n);
  const combOutR = new Float32Array(n);

  const runComb = (input: Float32Array, output: Float32Array, delay: number, fb: number) => {
    const buf = new Float32Array(delay);
    let idx = 0;
    let filterStore = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n; i++) {
        const delayed = buf[idx];
        filterStore = delayed * (1 - damp) + filterStore * damp;
        buf[idx] = input[i] + filterStore * fb;
        if (pass === 1) output[i] += delayed;
        idx++;
        if (idx >= delay) idx = 0;
      }
    }
  };

  for (let c = 0; c < 4; c++) {
    runComb(dryL, combOutL, combDelaysL[c], combFeedbacks[c]);
    runComb(dryR, combOutR, combDelaysR[c], combFeedbacks[c]);
  }

  // Normalize comb sum
  for (let i = 0; i < n; i++) {
    combOutL[i] *= 0.25;
    combOutR[i] *= 0.25;
  }

  // 2 series allpass diffusers for silky continuous tail
  const runAllpass = (bufInOut: Float32Array, delay: number, g: number) => {
    const buf = new Float32Array(delay);
    let idx = 0;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < n; i++) {
        const x = bufInOut[i];
        const bufOut = buf[idx];
        const y = -x + bufOut;
        buf[idx] = x + bufOut * g;
        if (pass === 1) bufInOut[i] = y;
        idx++;
        if (idx >= delay) idx = 0;
      }
    }
  };

  runAllpass(combOutL, 221, 0.5);
  runAllpass(combOutL, 75, 0.5);
  runAllpass(combOutR, 239, 0.5);
  runAllpass(combOutR, 83, 0.5);

  return { wetL: combOutL, wetR: combOutR };
}

/**
 * Render a 44.1kHz True Stereo Acoustic Grand Piano + Karplus-Strong Plucked Harp +
 * Flowing Left-Hand Arpeggio + Warm Pad + Schroeder Concert Hall Reverb WAV.
 */
function getOrCreateWavUrl(theme: FestivalTheme): string {
  const cached = wavUrlCache.get(theme.id);
  if (cached) return cached;

  const rand = mulberry32(theme.id.split('').reduce((a, c) => a + c.charCodeAt(0) * 31, 1337));
  const secPerBeat = 60 / theme.bpm;
  const totalBeats = theme.steps.reduce((sum, s) => sum + s.beats, 0);
  const totalSamples = Math.max(SAMPLE_RATE, Math.ceil(totalBeats * secPerBeat * SAMPLE_RATE));

  const dryL = new Float32Array(totalSamples);
  const dryR = new Float32Array(totalSamples);

  // 1) 12-Partial Inharmonic Felt Grand Piano Note with organic hammer felt transient
  const renderGrandPianoNote = (
    startSample: number,
    midi: number,
    gain: number,
    pan: number,
    ringBoost = 1.0
  ) => {
    const f0 = midiToFreq(midi);
    const ringSec = Math.max(1.4, Math.min(3.2, (2.8 - (midi - 60) * 0.032) * ringBoost));
    const ringSamples = Math.floor(ringSec * SAMPLE_RATE);
    const attackSamples = Math.floor(0.014 * SAMPLE_RATE);

    const panL = Math.cos((pan + 0.5) * (Math.PI * 0.5)) * 0.85 + 0.15;
    const panR = Math.sin((pan + 0.5) * (Math.PI * 0.5)) * 0.85 + 0.15;

    // Slight inharmonicity factor B realistic for medium grand piano strings
    const B = 0.00018 * Math.pow(2, (midi - 60) / 24);
    const maxPartials = midi > 78 ? 6 : midi > 64 ? 8 : 10;

    // Pre-compute partial phases, increments, and decay factors
    const phasesL = new Float64Array(maxPartials);
    const phasesR = new Float64Array(maxPartials);
    const dPhasesL = new Float64Array(maxPartials);
    const dPhasesR = new Float64Array(maxPartials);
    const pEnvs = new Float64Array(maxPartials);
    const pDecays = new Float64Array(maxPartials);

    const brightness = Math.min(0.65, Math.max(0.22, gain * 1.9));
    for (let k = 0; k < maxPartials; k++) {
      const n = k + 1;
      const freq = n * f0 * Math.sqrt(1 + B * n * n);
      if (freq > SAMPLE_RATE * 0.42) {
        pEnvs[k] = 0;
        continue;
      }
      // Unison string detuning grows gently on upper partials
      const detune = n === 1 ? 0.00045 : 0.0007 * (1 + k * 0.12);
      dPhasesL[k] = (TWO_PI * freq * (1 - detune)) / SAMPLE_RATE;
      dPhasesR[k] = (TWO_PI * freq * (1 + detune)) / SAMPLE_RATE;
      phasesL[k] = rand() * 0.3;
      phasesR[k] = phasesL[k] + (rand() - 0.5) * 0.15;

      // Natural piano harmonic rolloff (strong 1st, 2nd, 3rd; steep rolloff above)
      const amp = n === 1 ? 1.0 : brightness * Math.pow(n, -1.65);
      pEnvs[k] = amp;
      const dampRate = (1.15 + Math.pow(n, 1.38) * 0.95) * (1 + Math.max(0, midi - 60) * 0.018);
      pDecays[k] = Math.exp(-dampRate / SAMPLE_RATE);
    }

    // Soft felt-hammer thump transient (first 25ms)
    const thumpSamples = Math.floor(0.025 * SAMPLE_RATE);
    let lpNoise = 0;

    for (let i = 0; i < ringSamples; i++) {
      const idx = (startSample + i) % totalSamples;
      const att = i < attackSamples ? 0.5 * (1 - Math.cos((Math.PI * i) / attackSamples)) : 1;

      let sumL = 0;
      let sumR = 0;
      for (let k = 0; k < maxPartials; k++) {
        const e = pEnvs[k];
        if (e < 0.0004) continue;
        sumL += Math.sin(phasesL[k]) * e;
        sumR += Math.sin(phasesR[k]) * e;
        phasesL[k] += dPhasesL[k];
        phasesR[k] += dPhasesR[k];
        pEnvs[k] = e * pDecays[k];
      }

      if (i < thumpSamples) {
        const envT = (1 - i / thumpSamples) * 0.09;
        lpNoise = lpNoise * 0.85 + (rand() * 2 - 1) * 0.15;
        sumL += lpNoise * envT;
        sumR += lpNoise * envT;
      }

      dryL[idx] += sumL * att * gain * panL;
      dryR[idx] += sumR * att * gain * panR;
    }
  };

  // 2) Karplus-Strong Physical Waveguide Plucked Harp / Acoustic String
  const renderKarplusHarp = (startSample: number, midi: number, gain: number, pan: number) => {
    const freq = midiToFreq(midi);
    const delayF = SAMPLE_RATE / freq;
    const delay = Math.max(8, Math.round(delayF));
    const ringSamples = Math.floor(1.85 * SAMPLE_RATE);

    const buf = new Float32Array(delay);
    // Warm filtered excitation (soft finger pluck instead of harsh white noise)
    let lp = 0;
    for (let j = 0; j < delay; j++) {
      lp = lp * 0.72 + (rand() * 2 - 1) * 0.28;
      buf[j] = lp;
    }

    const panL = Math.cos((pan + 0.5) * (Math.PI * 0.5)) * 0.85 + 0.15;
    const panR = Math.sin((pan + 0.5) * (Math.PI * 0.5)) * 0.85 + 0.15;
    const dampCoeff = 0.9965;
    const attackSamples = Math.floor(0.008 * SAMPLE_RATE);

    let ptr = 0;
    let prev = buf[delay - 1];
    for (let i = 0; i < ringSamples; i++) {
      const curr = buf[ptr];
      const avg = 0.5 * (curr + prev) * dampCoeff;
      buf[ptr] = avg;
      prev = curr;

      const att = i < attackSamples ? i / attackSamples : 1;
      const env = att * Math.exp((-1.2 * i) / SAMPLE_RATE);
      const out = curr * env * gain;
      const idx = (startSample + i) % totalSamples;
      dryL[idx] += out * panL;
      dryR[idx] += out * panR;

      ptr++;
      if (ptr >= delay) ptr = 0;
    }
  };

  // 3) Warm Subtle Pad for sustained harmonic glue
  const renderWarmPad = (startSample: number, durationSamples: number, midi: number, gain: number) => {
    const freq = midiToFreq(midi);
    const padSamples = Math.min(Math.floor(durationSamples * 1.35), Math.floor(3.4 * SAMPLE_RATE));
    const fadeIn = Math.floor(0.32 * SAMPLE_RATE);
    const fadeOut = Math.floor(0.7 * SAMPLE_RATE);
    const dPhaseL = (TWO_PI * freq * 0.9984) / SAMPLE_RATE;
    const dPhaseR = (TWO_PI * freq * 1.0016) / SAMPLE_RATE;

    let pL = 0;
    let pR = 0;
    for (let i = 0; i < padSamples; i++) {
      const idx = (startSample + i) % totalSamples;
      let env = 1;
      if (i < fadeIn) env = 0.5 * (1 - Math.cos((Math.PI * i) / fadeIn));
      else if (i > padSamples - fadeOut) {
        const rem = padSamples - i;
        env = 0.5 * (1 - Math.cos((Math.PI * rem) / fadeOut));
      }
      dryL[idx] += Math.sin(pL) * env * gain;
      dryR[idx] += Math.sin(pR) * env * gain;
      pL += dPhaseL;
      pR += dPhaseR;
    }
  };

  // Pre-scan chord spans so flowing left-hand piano arpeggio plays smoothly across each chord's full duration
  interface ChordSpan {
    startBeat: number;
    endBeat: number;
    chord: readonly number[];
  }
  const chordSpans: ChordSpan[] = [];
  let scanBeat = 0;
  for (const step of theme.steps) {
    if (step.chord && step.chord.length > 0) {
      if (chordSpans.length > 0) {
        chordSpans[chordSpans.length - 1].endBeat = scanBeat;
      }
      chordSpans.push({ startBeat: scanBeat, endBeat: totalBeats, chord: step.chord });
    }
    scanBeat += step.beats;
  }

  // Render continuous flowing left-hand broken-chord accompaniment + subtle harp shimmer
  for (const span of chordSpans) {
    const notes = span.chord;
    const bass = notes[0];
    const fifth = notes[1] ?? bass + 7;
    const oct = notes[2] ?? bass + 12;
    const colorA = notes[3] ?? oct + 4;
    const colorB = notes[4] ?? oct + 7;
    // Flowing Yiruma-style 8th-note pattern across the chord span
    const pattern = [bass, fifth, oct, colorA, fifth, colorB, oct, fifth];
    const spanBeats = span.endBeat - span.startBeat;
    const subStepBeats = 0.5;
    const count = Math.max(1, Math.floor(spanBeats / subStepBeats));

    for (let k = 0; k < count; k++) {
      const beatPos = span.startBeat + k * subStepBeats;
      // Micro-humanization (+/- 6ms) so accompaniment breathes naturally
      const jitter = Math.floor((rand() - 0.5) * 0.012 * SAMPLE_RATE);
      const samplePos = Math.max(0, Math.floor(beatPos * secPerBeat * SAMPLE_RATE) + jitter);
      const noteMidi = pattern[k % pattern.length];
      const isDownbeat = k === 0;
      const arpGain = isDownbeat ? 0.13 : k % 2 === 0 ? 0.085 : 0.068;
      const pan = -0.35 + ((k % 4) / 3) * 0.45;
      renderGrandPianoNote(samplePos, noteMidi, arpGain, pan, isDownbeat ? 1.25 : 0.9);

      // Layer gentle Karplus-Strong harp pluck on downbeats and mid-bar accents
      if (isDownbeat || k === 4) {
        renderKarplusHarp(samplePos, noteMidi + 12, isDownbeat ? 0.055 : 0.036, pan * 0.8);
      }
    }
  }

  // Render expressive right-hand melody + warm harmonic pad
  let cursorBeats = 0;
  for (let sIdx = 0; sIdx < theme.steps.length; sIdx++) {
    const step = theme.steps[sIdx];
    const jitter = Math.floor((rand() - 0.5) * 0.01 * SAMPLE_RATE);
    const startSample = Math.max(0, Math.floor(cursorBeats * secPerBeat * SAMPLE_RATE) + jitter);
    const durSamples = Math.floor(step.beats * secPerBeat * SAMPLE_RATE);

    if (step.pad && step.pad.length > 0) {
      for (const padMidi of step.pad) {
        renderWarmPad(startSample, durSamples, padMidi, 0.026);
      }
    }

    if (step.midi && step.midi > 0) {
      const vel = step.vel ?? 0.85;
      const pan = Math.max(-0.22, Math.min(0.32, (step.midi - 72) * 0.018));
      renderGrandPianoNote(startSample, step.midi, 0.22 * vel, pan, step.beats >= 2 ? 1.2 : 1.0);
    }

    cursorBeats += step.beats;
  }

  // Apply True Schroeder Stereo Concert Hall Reverb
  const { wetL, wetR } = applySchroederReverb(dryL, dryR);

  const outL = new Float32Array(totalSamples);
  const outR = new Float32Array(totalSamples);
  let peak = 0;
  for (let i = 0; i < totalSamples; i++) {
    const l = dryL[i] * 0.76 + wetL[i] * 0.46;
    const r = dryR[i] * 0.76 + wetR[i] * 0.46;
    outL[i] = l;
    outR[i] = r;
    const m = Math.max(Math.abs(l), Math.abs(r));
    if (m > peak) peak = m;
  }

  const scale = peak > 0.86 ? 0.86 / peak : 1;

  // Encode 44.1kHz 16-bit Stereo PCM WAV
  const numChannels = 2;
  const dataByteLength = totalSamples * numChannels * 2;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataByteLength, true);

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const sL = Math.max(-1, Math.min(1, outL[i] * scale));
    const sR = Math.max(-1, Math.min(1, outR[i] * scale));
    view.setInt16(offset, Math.round(sL * 32767), true);
    view.setInt16(offset + 2, Math.round(sR * 32767), true);
    offset += 4;
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  const url = URL.createObjectURL(blob);
  wavUrlCache.set(theme.id, url);
  return url;
}

class FestivalMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private currentThemeId: string | null = null;
  private enabled = false;

  constructor() {
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
    }
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.audio) {
      const el = new Audio();
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0.65;
      el.setAttribute('playsinline', '');
      this.audio = el;
    }
    return this.audio;
  }

  private handleVisibilityChange = () => {
    if (!this.audio || !this.enabled) return;
    if (document.hidden) {
      this.audio.pause();
    } else {
      this.audio.play().catch(() => {
        // Ignore resume failure if browser requires fresh user gesture
      });
    }
  };

  async play(theme: FestivalTheme): Promise<boolean> {
    const el = this.ensureAudio();
    if (!el) return false;

    const url = getOrCreateWavUrl(theme);
    if (this.currentThemeId !== theme.id || el.src !== url) {
      el.src = url;
      el.currentTime = 0;
      this.currentThemeId = theme.id;
    }

    this.enabled = true;
    try {
      await el.play();
      return true;
    } catch {
      this.enabled = false;
      return false;
    }
  }

  async switchTheme(theme: FestivalTheme): Promise<void> {
    if (!this.enabled || !this.audio) return;
    if (this.currentThemeId === theme.id) return;
    const url = getOrCreateWavUrl(theme);
    this.audio.src = url;
    this.audio.currentTime = 0;
    this.currentThemeId = theme.id;
    try {
      await this.audio.play();
    } catch {
      // Ignore if browser blocked background play
    }
  }

  stop(): void {
    this.enabled = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }
}

export const festivalMusicPlayer = new FestivalMusicPlayer();
