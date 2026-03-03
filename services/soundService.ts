
class SoundService {
  private audioCtx: AudioContext | null = null;
  private currentSource: AudioBufferSourceNode | OscillatorNode | null = null;

  private init() {
    if (!this.audioCtx) {
      this.audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  private stopCurrent() {
    if (this.currentSource) {
      try {
        this.currentSource.stop();
      } catch (e) {
        // Already stopped
      }
      this.currentSource = null;
    }
  }

  playYesSound() {
    this.init();
    if (!this.audioCtx) return;

    this.stopCurrent();
    const ctx = this.audioCtx;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(120, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.4);

    gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    this.currentSource = oscillator;
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.4);

    // Subtle noise for the "soft blast"
    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.03, ctx.currentTime);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    noise.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start();
  }

  playNoSound() {
    this.init();
    if (!this.audioCtx) return;

    this.stopCurrent();
    const ctx = this.audioCtx;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Playful two-tone descending sound
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(250, ctx.currentTime);
    oscillator.frequency.setValueAtTime(200, ctx.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    this.currentSource = oscillator;
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.25);
  }
}

export const soundService = new SoundService();
