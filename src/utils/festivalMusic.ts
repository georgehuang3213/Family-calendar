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

/**
 * Render a 44.1kHz True Stereo Acoustic Felt-Piano + Warm Pad + Hall Reverb WAV.
 * Uses phase accumulators and circular-buffer loop wraparound so every sustain tail
 * and reverb echo wraps seamlessly across the loop boundary with zero clicks.
 */
function getOrCreateWavUrl(theme: FestivalTheme): string {
  const cached = wavUrlCache.get(theme.id);
  if (cached) return cached;

  const secPerBeat = 60 / theme.bpm;
  const totalBeats = theme.steps.reduce((sum, s) => sum + s.beats, 0);
  const totalSamples = Math.max(SAMPLE_RATE, Math.ceil(totalBeats * secPerBeat * SAMPLE_RATE));

  const dryL = new Float32Array(totalSamples);
  const dryR = new Float32Array(totalSamples);

  // Felt-piano hammer-struck note with stereo string detune & natural harmonic damping
  const renderPianoNote = (
    startSample: number,
    midi: number,
    gain: number,
    pan: number // -0.5 (left) .. +0.5 (right)
  ) => {
    const freq = midiToFreq(midi);
    // Lower notes ring slightly longer than high notes
    const ringSec = Math.max(1.5, Math.min(2.9, 2.7 - (midi - 60) * 0.032));
    const ringSamples = Math.floor(ringSec * SAMPLE_RATE);
    const attackSamples = Math.floor(0.016 * SAMPLE_RATE); // Soft felt-hammer 16ms attack

    const panL = Math.cos((pan + 0.5) * (Math.PI * 0.5)) * 0.9 + 0.1;
    const panR = Math.sin((pan + 0.5) * (Math.PI * 0.5)) * 0.9 + 0.1;

    // Subtle stereo detune between L/R strings for natural acoustic richness
    const dPhase1L = (TWO_PI * freq * 0.9993) / SAMPLE_RATE;
    const dPhase1R = (TWO_PI * freq * 1.0007) / SAMPLE_RATE;
    const dPhase2 = (TWO_PI * freq * 2.0005) / SAMPLE_RATE;
    const dPhase3 = (TWO_PI * freq * 3.001) / SAMPLE_RATE;

    // Brightness scales softly with velocity and lowers for bass notes
    const bright = Math.min(0.42, Math.max(0.12, gain * 0.55));
    const decay1 = Math.exp(-(1.35 + (midi - 60) * 0.018) / SAMPLE_RATE);
    const decay2 = Math.exp(-3.8 / SAMPLE_RATE);
    const decay3 = Math.exp(-8.5 / SAMPLE_RATE);

    let p1L = 0;
    let p1R = 0;
    let p2 = 0;
    let p3 = 0;
    let env1 = 1;
    let env2 = bright;
    let env3 = bright * 0.35;

    for (let i = 0; i < ringSamples; i++) {
      const idx = (startSample + i) % totalSamples;
      const att = i < attackSamples ? 0.5 * (1 - Math.cos((Math.PI * i) / attackSamples)) : 1;
      const commonHarm = Math.sin(p2) * env2 + Math.sin(p3) * env3;
      const valL = (Math.sin(p1L) * env1 + commonHarm) * att * gain * panL;
      const valR = (Math.sin(p1R) * env1 + commonHarm) * att * gain * panR;

      dryL[idx] += valL;
      dryR[idx] += valR;

      p1L += dPhase1L;
      p1R += dPhase1R;
      p2 += dPhase2;
      p3 += dPhase3;
      env1 *= decay1;
      env2 *= decay2;
      env3 *= decay3;
    }
  };

  // Warm lush ambient pad for harmonic bed
  const renderWarmPad = (startSample: number, durationSamples: number, midi: number, gain: number) => {
    const freq = midiToFreq(midi);
    const padSamples = Math.min(Math.floor(durationSamples * 1.45), Math.floor(3.6 * SAMPLE_RATE));
    const fadeIn = Math.floor(0.28 * SAMPLE_RATE);
    const fadeOut = Math.floor(0.65 * SAMPLE_RATE);
    const dPhaseL = (TWO_PI * freq * 0.9985) / SAMPLE_RATE;
    const dPhaseR = (TWO_PI * freq * 1.0015) / SAMPLE_RATE;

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

  let cursorBeats = 0;
  for (let sIdx = 0; sIdx < theme.steps.length; sIdx++) {
    const step = theme.steps[sIdx];
    const startSample = Math.floor(cursorBeats * secPerBeat * SAMPLE_RATE);
    const durSamples = Math.floor(step.beats * secPerBeat * SAMPLE_RATE);

    if (step.chord && step.chord.length > 0) {
      // Gently roll chord notes upward like a warm pianist's left hand (36ms stagger)
      const rollSamples = Math.floor(0.036 * SAMPLE_RATE);
      for (let c = 0; c < step.chord.length; c++) {
        const noteMidi = step.chord[c];
        const noteStart = startSample + c * rollSamples;
        const pan = -0.35 + (c / Math.max(1, step.chord.length - 1)) * 0.5;
        const noteGain = c === 0 ? 0.14 : 0.095;
        renderPianoNote(noteStart, noteMidi, noteGain, pan);
      }
    }

    if (step.pad && step.pad.length > 0) {
      for (const padMidi of step.pad) {
        renderWarmPad(startSample, durSamples, padMidi, 0.038);
      }
    }

    if (step.midi && step.midi > 0) {
      const vel = step.vel ?? 0.85;
      // Stereo placement subtly follows pitch (higher notes slightly right, like sitting at a real piano)
      const pan = Math.max(-0.25, Math.min(0.32, (step.midi - 72) * 0.018));
      renderPianoNote(startSample, step.midi, 0.24 * vel, pan);
    }

    cursorBeats += step.beats;
  }

  // Stereo warm hall reverb (multi-tap cross-feedback network with 1-pole low-pass damping)
  const tap1 = Math.floor(0.037 * SAMPLE_RATE);
  const tap2 = Math.floor(0.067 * SAMPLE_RATE);
  const tap3 = Math.floor(0.113 * SAMPLE_RATE);
  const tap4 = Math.floor(0.179 * SAMPLE_RATE);

  const wetL = new Float32Array(totalSamples);
  const wetR = new Float32Array(totalSamples);

  // Two passes around the circular buffer ensure seamless reverb tail wrap at sample 0
  let lpL = 0;
  let lpR = 0;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < totalSamples; i++) {
      const i1 = (i - tap1 + totalSamples) % totalSamples;
      const i2 = (i - tap2 + totalSamples) % totalSamples;
      const i3 = (i - tap3 + totalSamples) % totalSamples;
      const i4 = (i - tap4 + totalSamples) % totalSamples;

      const reflL =
        0.34 * dryL[i1] + 0.24 * dryR[i2] + 0.18 * wetR[i3] + 0.14 * wetL[i4];
      const reflR =
        0.34 * dryR[i1] + 0.24 * dryL[i2] + 0.18 * wetL[i3] + 0.14 * wetR[i4];

      // Gentle low-pass damping so reverb sounds warm & silky
      lpL = lpL * 0.45 + reflL * 0.55;
      lpR = lpR * 0.45 + reflR * 0.55;
      wetL[i] = lpL;
      wetR[i] = lpR;
    }
  }

  const outL = new Float32Array(totalSamples);
  const outR = new Float32Array(totalSamples);
  let peak = 0;
  for (let i = 0; i < totalSamples; i++) {
    const l = dryL[i] * 0.78 + wetL[i] * 0.42;
    const r = dryR[i] * 0.78 + wetR[i] * 0.42;
    outL[i] = l;
    outR[i] = r;
    const maxSample = Math.max(Math.abs(l), Math.abs(r));
    if (maxSample > peak) peak = maxSample;
  }

  const scale = peak > 0.85 ? 0.85 / peak : 1;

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
  view.setUint16(20, 1, true); // PCM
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
      el.volume = 0.62;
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
