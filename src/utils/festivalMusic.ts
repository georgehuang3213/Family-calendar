import type { FestivalTheme } from './festivalTheme';

const SAMPLE_RATE = 22050;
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
 * Synthesize a gentle music-box / celesta melody into a 16-bit mono PCM WAV Blob URL.
 * Playing via an HTML5 <audio> element ensures both iPhone (even with hardware mute switch on)
 * and Android phones play reliably after a single user tap.
 */
function getOrCreateWavUrl(theme: FestivalTheme): string {
  const cached = wavUrlCache.get(theme.id);
  if (cached) return cached;

  const secPerBeat = 60 / theme.bpm;
  const totalBeats = theme.notes.reduce((sum, [, beats]) => sum + beats, 0);
  const totalSamples = Math.max(SAMPLE_RATE, Math.ceil(totalBeats * secPerBeat * SAMPLE_RATE));
  const mix = new Float32Array(totalSamples);

  const renderTone = (startSample: number, durationSamples: number, freq: number, gain: number) => {
    // Allow notes to ring softly slightly past their rhythmic step for natural music-box resonance
    const ringSamples = Math.min(Math.floor(SAMPLE_RATE * 1.4), Math.floor(durationSamples * 1.35));
    const attackSamples = Math.max(1, Math.floor(SAMPLE_RATE * 0.012));
    const twoPiF = 2 * Math.PI * freq;

    for (let i = 0; i < ringSamples; i++) {
      const idx = startSample + i;
      if (idx >= totalSamples) break;
      const t = i / SAMPLE_RATE;
      const attack = i < attackSamples ? i / attackSamples : 1;
      const decay = Math.exp(-3.4 * t);
      const shimmerDecay = Math.exp(-10 * t);

      const wave =
        Math.sin(twoPiF * t) +
        0.32 * Math.sin(twoPiF * 2 * t) * Math.exp(-5 * t) +
        0.12 * Math.sin(twoPiF * 3 * t) * shimmerDecay;

      mix[idx] += wave * attack * decay * gain;
    }
  };

  let cursorBeats = 0;
  for (const [midi, beats, harmonyMidi] of theme.notes) {
    const startSample = Math.floor(cursorBeats * secPerBeat * SAMPLE_RATE);
    const durationSamples = Math.floor(beats * secPerBeat * SAMPLE_RATE);
    if (midi > 0) {
      renderTone(startSample, durationSamples, midiToFreq(midi), 0.24);
    }
    if (harmonyMidi && harmonyMidi > 0) {
      renderTone(startSample, Math.floor(durationSamples * 1.4), midiToFreq(harmonyMidi), 0.12);
    }
    cursorBeats += beats;
  }

  // Smooth fade-in and fade-out at loop boundaries (30ms) to avoid clicks on loop restart
  const fadeSamples = Math.min(Math.floor(SAMPLE_RATE * 0.03), Math.floor(totalSamples / 10));
  for (let i = 0; i < fadeSamples; i++) {
    const factor = i / fadeSamples;
    mix[i] *= factor;
    mix[totalSamples - 1 - i] *= factor;
  }

  // Soft-clip / normalize peak to ~0.82
  let peak = 0;
  for (let i = 0; i < totalSamples; i++) {
    const abs = Math.abs(mix[i]);
    if (abs > peak) peak = abs;
  }
  const scale = peak > 0.82 ? 0.82 / peak : 1;

  const dataByteLength = totalSamples * 2;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // Bits per sample
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataByteLength, true);

  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const sample = Math.max(-1, Math.min(1, mix[i] * scale));
    view.setInt16(offset, Math.round(sample * 32767), true);
    offset += 2;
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
      el.volume = 0.55;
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
