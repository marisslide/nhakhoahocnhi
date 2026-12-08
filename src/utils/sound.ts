// Synthesized gentle sound effects using Web Audio API (no external audio files needed)
class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    delay = 0,
    type: OscillatorType = 'sine',
    volume = 0.08
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playWelcome() {
    this.playTone(523.25, 0.16, 0, 'triangle', 0.07);
    this.playTone(659.25, 0.16, 0.09, 'triangle', 0.07);
    this.playTone(783.99, 0.24, 0.18, 'triangle', 0.08);
  }

  playSuccess() {
    this.playTone(587.33, 0.14, 0, 'sine', 0.08);
    this.playTone(783.99, 0.14, 0.08, 'sine', 0.08);
    this.playTone(1046.5, 0.28, 0.16, 'sine', 0.09);
  }

  playTryAgain() {
    this.playTone(349.23, 0.14, 0, 'sine', 0.05);
    this.playTone(311.13, 0.2, 0.1, 'sine', 0.05);
  }

  playNavigate() {
    this.playTone(523.25, 0.1, 0, 'sine', 0.045);
    this.playTone(659.25, 0.12, 0.05, 'sine', 0.045);
  }

  playComplete() {
    this.playTone(523.25, 0.14, 0, 'triangle', 0.08);
    this.playTone(659.25, 0.14, 0.09, 'triangle', 0.08);
    this.playTone(783.99, 0.14, 0.18, 'triangle', 0.08);
    this.playTone(1046.5, 0.36, 0.27, 'triangle', 0.1);
  }
}

export const soundEngine = new SoundEngine();
